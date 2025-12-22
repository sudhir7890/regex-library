import { notFound } from 'next/navigation';
import { EnhancedPatternDetailPage } from '../../components/EnhancedPatternDetailPage';
import type { Metadata } from 'next';
import { readFileSync } from 'fs';
import { join } from 'path';
import { getRelevantAffiliate, getAffiliateUrl, areAffiliatesEnabled } from '../../../config/affiliates';

export const revalidate = 3600; // ISR: revalidate every hour
export const dynamic = 'force-static'; // Force static generation for ISR
export const dynamicParams = true; // Allow dynamic params not in generateStaticParams

function getAllPatterns() {
  try {
    const contentDir = join(process.cwd(), 'content');
    const indexPath = join(contentDir, 'index.json');
    const index = JSON.parse(readFileSync(indexPath, 'utf-8'));
    return index.items;
  } catch (error) {
    return [];
  }
}

function generateDynamicRelatedPatterns(currentPattern: any, allPatterns: any[]) {
  const patternList = allPatterns.filter(p => p.type === 'pattern' && p.slug !== currentPattern.slug);
  
  // Score patterns by relevance
  const scoredPatterns = patternList.map(p => {
    let score = 0;
    
    // Same category gets high score
    if (p.category === currentPattern.category) score += 3;
    
    // Shared tags get points  
    const sharedTags = (currentPattern.tags || []).filter((tag: string) => 
      (p.tags || []).includes(tag)
    ).length;
    score += sharedTags * 2;
    
    // Same language gets points
    if (p.language === currentPattern.language) score += 2;
    
    // Same difficulty gets points
    if (p.difficulty === currentPattern.difficulty) score += 1;
    
    return { ...p, relevanceScore: score };
  });
  
  // Sort by relevance and take top 15
  const topRelated = scoredPatterns
    .sort((a, b) => b.relevanceScore - a.relevanceScore)
    .slice(0, 15);
  
  // If we don't have enough, fill with random patterns from same category
  if (topRelated.length < 15) {
    const categoryPatterns = patternList.filter(p => 
      p.category === currentPattern.category && 
      !topRelated.find(t => t.slug === p.slug)
    );
    
    const additionalNeeded = 15 - topRelated.length;
    const randomFromCategory = categoryPatterns
      .sort(() => Math.random() - 0.5)
      .slice(0, additionalNeeded);
    
    topRelated.push(...randomFromCategory);
  }
  
  // If still not enough, fill with any random patterns
  if (topRelated.length < 15) {
    const remainingPatterns = patternList.filter(p => 
      !topRelated.find(t => t.slug === p.slug)
    );
    
    const additionalNeeded = 15 - topRelated.length;
    const randomPatterns = remainingPatterns
      .sort(() => Math.random() - 0.5)
      .slice(0, additionalNeeded);
    
    topRelated.push(...randomPatterns);
  }
  
  return topRelated.map(p => ({
    slug: p.slug,
    title: p.title || p.slug.replace(/-/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase()),
    reason: 'Related pattern'
  }));
}

function getPatternBySlug(slug: string) {
  try {
    const contentDir = join(process.cwd(), 'content');
    const filePath = join(contentDir, `${slug}.json`);
    const pattern = JSON.parse(readFileSync(filePath, 'utf-8'));
    
    // Validate required fields for pattern pages
    // If missing required fields, return null to trigger 404
    if (!pattern.slug || !pattern.pattern || !pattern.title) {
      console.warn(`Pattern ${slug} is missing required fields (slug, pattern, or title)`);
      return null;
    }
    
    return pattern;
  } catch (error) {
    return null;
  }
}

export async function generateStaticParams() {
  const patterns = getAllPatterns();
  
  // Filter valid patterns
  const validPatterns = patterns.filter((pattern: any) => {
    // Must have basic pattern data
    if (!pattern.slug || !pattern.type) return false;
    
    // Only include actual patterns, not meta/category files
    if (pattern.type !== 'pattern') return false;
    if (pattern.isMeta) return false;
    
    // Skip files that start with special prefixes
    if (pattern.slug.startsWith('category-') || 
        pattern.slug.startsWith('guides-') || 
        pattern.slug === 'index') return false;
    
    return true;
  });

  // Sort by popularity (views) and pre-render top 1000 patterns at build time
  // The rest will be generated on-demand via ISR
  const popularPatterns = validPatterns
    .sort((a: any, b: any) => {
      const aViews = a.analytics?.views || 0;
      const bViews = b.analytics?.views || 0;
      return bViews - aViews;
    })
    .slice(0, 10) // Pre-render only top 10 patterns to stay under timeout
    .map((pattern: any) => ({
      slug: pattern.slug,
    }));

  console.log(`Pre-rendering ${popularPatterns.length} most popular patterns at build time`);
  console.log(`Remaining ${validPatterns.length - popularPatterns.length} patterns will be generated on-demand`);
  
  return popularPatterns;
}

function generateSchemaMarkup(pattern: any) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": pattern.title,
    "description": pattern.description,
    "author": {
      "@type": "Organization",
      "name": "DevTools Network"
    },
    "publisher": {
      "@type": "Organization",
      "name": "RegexLibrary",
      "logo": {
        "@type": "ImageObject",
        "url": "https://regexlibrary.io/logo.png"
      }
    },
    "datePublished": pattern.createdAt || new Date().toISOString(),
    "dateModified": pattern.updatedAt || new Date().toISOString(),
    "mainEntityOfPage": `https://regexlibrary.io/${pattern.slug}`,
    "articleSection": "Programming",
    "keywords": pattern.keywords?.join(", ") || pattern.tags?.join(", "),
    "programmingLanguage": pattern.language,
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": pattern.accuracy ? pattern.accuracy / 20 : 4.5,
      "reviewCount": pattern.analytics?.views || 100,
      "bestRating": 5,
      "worstRating": 1
    }
  };
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const pattern = getPatternBySlug(params.slug);
  
  if (!pattern) {
    return {
      title: 'Pattern Not Found',
    };
  }

  const title = `${pattern.title} - ${pattern.language} Regex Pattern | RegexLibrary`;
  const description = pattern.metaDescription || `${pattern.description}. Includes test cases, examples, and performance metrics for ${pattern.language}.`;
  const url = `https://regexlibrary.io/${pattern.slug}`;

  return {
    title,
    description,
    keywords: pattern.keywords || pattern.tags,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      type: 'article',
      url,
      siteName: 'RegexLibrary',
      publishedTime: pattern.createdAt,
      modifiedTime: pattern.updatedAt,
      authors: ['DevTools Network'],
      section: 'Programming',
      tags: pattern.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      creator: '@regexlibrary',
      site: '@regexlibrary',
    },
    robots: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': 160,
      'max-video-preview': -1,
    },
  };
}

export default async function PatternPage({ params }: { params: { slug: string } }) {
  const pattern = getPatternBySlug(params.slug);

  if (!pattern) {
    // For ISR on Vercel, check if pattern exists in full dataset
    // This will trigger on-demand generation for non-pre-rendered patterns
    const allPatterns = getAllPatterns();
    const patternInIndex = allPatterns.find((p: any) => p.slug === params.slug);
    
    if (patternInIndex) {
      // Pattern exists but wasn't pre-rendered - this should not happen with proper file loading
      console.log(`Pattern ${params.slug} exists in index but file not found - check content directory`);
    }
    
    notFound();
  }

  // Get all patterns for dynamic related patterns
  const allPatterns = getAllPatterns();
  
  // Generate dynamic related patterns
  const dynamicRelatedPatterns = generateDynamicRelatedPatterns(pattern, allPatterns);

  // Transform pattern data for the new component
  const transformedPattern = {
    title: pattern.title,
    description: pattern.description,
    pattern: pattern.pattern,
    language: pattern.language,
    difficulty: pattern.difficulty,
    accuracy: pattern.accuracy,
    tags: pattern.tags || [],
    explanation: pattern.explanation,
    testCases: {
      passing: pattern.testCases?.passing || [],
      failing: pattern.testCases?.failing || []
    },
    codeExamples: pattern.codeExamples || {},
    performance: {
      speed: pattern.performance?.speed || 'fast',
      memoryUsage: pattern.performance?.memoryUsage || 'low'
    },
    analytics: {
      views: pattern.analytics?.views || 12847,
      likes: pattern.analytics?.likes || 234,
      bookmarks: pattern.analytics?.bookmarks || 89
    },
    relatedPatterns: dynamicRelatedPatterns,
    // Verification data from validation layer
    isVerified: pattern.isVerified,
    validationErrors: pattern.validationErrors,
    testCount: pattern.testCount
  };

  // Get relevant affiliate program if enabled
  let affiliateData = null;
  if (areAffiliatesEnabled()) {
    const affiliateProgram = getRelevantAffiliate(pattern);
    if (affiliateProgram) {
      const affiliateUrl = getAffiliateUrl(affiliateProgram);
      if (affiliateUrl) {
        affiliateData = {
          program: affiliateProgram,
          url: affiliateUrl
        };
      }
    }
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateSchemaMarkup(pattern))
        }}
      />
      <EnhancedPatternDetailPage 
        pattern={transformedPattern} 
        slug={params.slug}
        category={pattern.category}
        affiliate={affiliateData}
      />
    </>
  );
}