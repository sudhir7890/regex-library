// Simple Typography Components
const H1 = ({ children, className = "" }) => <h1 className={`text-3xl font-bold ${className}`}>{children}</h1>;
const H2 = ({ children, className = "" }) => <h2 className={`text-2xl font-bold ${className}`}>{children}</h2>;
const Lead = ({ children, className = "" }) => <p className={`text-lg text-gray-600 ${className}`}>{children}</p>;
const PatternCard = ({ pattern, index }) => (
  <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">
    <h3 className="text-lg font-semibold mb-2">{pattern.title}</h3>
    <p className="text-sm text-gray-600 mb-3">{pattern.description}</p>
    <div className="flex justify-between items-center">
      <span className="text-xs text-gray-500">{pattern.accuracy}% accuracy</span>
      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">{pattern.difficulty}</span>
    </div>
  </div>
);
const CodeBlock = ({ children, ...props }) => <pre className="bg-gray-100 p-4 rounded-lg text-sm">{children}</pre>;
const Breadcrumb = ({ items }) => (
  <nav className="text-sm text-gray-600">
    {items?.map((item, i) => (
      <span key={i}>
        {i > 0 && " / "}
        {item.href ? <a href={item.href} className="hover:text-blue-600">{item.name}</a> : item.name}
      </span>
    ))}
  </nav>
);

'use client';

import { useEffect, useState } from 'react';
import {
  Copy,
  Heart,
  Bookmark,
  Share2,
  TestTube,
  Eye,
  Code,
  CheckCircle2,
  XCircle,
  Clock,
  Zap,
  Star,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';
import { PatternTester } from './PatternTester';
import { AffiliateBlock } from './AffiliateBlock';
import { FAQSection } from './FAQSection';
import { regexAnalytics } from '../lib/analytics';
import { generateEnhancedFAQ } from '../lib/faq-generator';
import type { AffiliateProgram } from '../../config/affiliates';

interface PatternData {
  title: string;
  description: string;
  pattern: string;
  language: string;
  difficulty: string;
  accuracy: number;
  tags: string[];
  explanation: string;
  testCases: {
    passing: string[];
    failing: string[];
  };
  codeExamples: Record<string, string>;
  performance: {
    speed: string;
    memoryUsage: string;
    complexity?: string;
  };
  analytics: {
    views: number;
    likes: number;
    bookmarks: number;
    shares?: number;
  };
  relatedPatterns: Array<{
    slug: string;
    title: string;
    reason?: string;
  }>;
  // Verification fields added by validation layer
  isVerified?: boolean;
  validationErrors?: string[];
  testCount?: number;
}

interface EnhancedPatternDetailPageProps {
  pattern: PatternData;
  slug: string;
  category?: string;
  affiliate?: {
    program: AffiliateProgram;
    url: string;
  } | null;
}

const difficultyColors = {
  beginner: 'bg-green-100 text-green-800 border-green-200',
  intermediate: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  advanced: 'bg-red-100 text-red-800 border-red-200',
  expert: 'bg-purple-100 text-purple-800 border-purple-200'
};

const performanceIcons = {
  fast: <Zap className="w-4 h-4 text-green-600" />,
  optimized: <Zap className="w-4 h-4 text-green-600" />,
  medium: <Clock className="w-4 h-4 text-yellow-600" />,
  slow: <Clock className="w-4 h-4 text-red-600" />
};

export function EnhancedPatternDetailPage({ 
  pattern, 
  slug,
  category,
  affiliate 
}: EnhancedPatternDetailPageProps) {
  const [activeCodeTab, setActiveCodeTab] = useState(Object.keys(pattern.codeExamples)[0] || 'javascript');

  // Generate FAQ data for SEO
  const faqData = generateEnhancedFAQ(slug, {
    slug,
    title: pattern.title,
    category: category || 'general',
    language: pattern.language,
    difficulty: pattern.difficulty,
    useCase: category || 'general', // Use category as use case
    pattern: pattern.pattern,
    accuracy: pattern.accuracy,
    testCount: pattern.testCount,
    performance: pattern.performance,
    testCases: pattern.testCases,
    tags: pattern.tags
  });

  useEffect(() => {
    // Track page view
    regexAnalytics.trackView(slug, category);
  }, [slug, category]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(pattern.pattern);
      regexAnalytics.trackCopy(slug);
    } catch (error) {
      console.error('Failed to copy pattern:', error);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: pattern.title,
        text: pattern.description,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
    regexAnalytics.trackShare(slug);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Link href="/patterns" className="hover:text-green-600">
              Patterns
            </Link>
            <ArrowRight className="w-4 h-4" />
            <span className="capitalize">{category}</span>
            <ArrowRight className="w-4 h-4" />
            <span className="text-foreground">{pattern.title}</span>
          </div>

          <H1 className="mb-4">{pattern.title}</H1>
          
          <Lead className="mb-6 max-w-3xl">{pattern.description}</Lead>

          {/* Meta badges */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            {/* Verification Badge - only show for verified patterns with high accuracy */}
            {pattern.isVerified && pattern.accuracy >= 90 && (
              <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" className="bg-green-100 text-green-800 border border-green-200 hover:bg-green-200">
                <CheckCircle2 className="w-3 h-3 mr-1" />
                Verified Pattern
              </span>
            )}
            
            <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="outline" 
              className={difficultyColors[pattern.difficulty as keyof typeof difficultyColors]}
            >
              {pattern.difficulty}
            </span>
            <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="secondary">{pattern.language}</span>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{pattern.accuracy}%</span>
              {pattern.testCount && (
                <span className="text-xs text-muted-foreground ml-1">
                  ({pattern.testCount} tests)
                </span>
              )}
            </div>
            <div className="flex items-center gap-1">
              {performanceIcons[pattern.performance.speed as keyof typeof performanceIcons]}
              <span className="text-sm capitalize">{pattern.performance.speed}</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Eye className="w-4 h-4" />
              <span>{pattern.analytics.views}</span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {pattern.tags.map((tag, index) => (
              <Link
                key={index}
                href={`/tags/${tag}`}
                className="inline-block"
              >
                <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="secondary" className="hover:bg-secondary/80 transition-colors">
                  {tag}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Pattern and Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Pattern Display */}
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold" className="flex items-center gap-2">
                  <Code className="w-5 h-5 text-green-600" />
                  Regex Pattern
                </h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  <div className="bg-muted p-4 rounded border">
                    <code className="text-lg font-mono text-foreground break-all">
                      {pattern.pattern}
                    </code>
                  </div>
                  
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" onClick={handleCopy} className="bg-green-600 hover:bg-green-700">
                      <Copy className="w-4 h-4 mr-2" />
                      Copy Pattern
                    </button>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" variant="outline" onClick={handleShare}>
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Explanation */}
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold">How it Works</h3>
              </div>
              <div className="p-6">
                <p className="text-foreground leading-relaxed">{pattern.explanation}</p>
              </div>
            </div>

            {/* Pattern Tester */}
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold" className="flex items-center gap-2">
                  <TestTube className="w-5 h-5 text-green-600" />
                  Test This Pattern
                </h3>
              </div>
              <div className="p-6">
                <PatternTester
                  initialPattern={pattern.pattern}
                  patternSlug={slug}
                  testCases={pattern.testCases}
                />
              </div>
            </div>

            {/* Test Cases */}
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold">Test Cases</h3>
              </div>
              <div className="p-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-green-700 mb-3 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" />
                      Should Match ({pattern.testCases.passing.length})
                    </h4>
                    <div className="space-y-2">
                      {pattern.testCases.passing.map((test, index) => (
                        <div key={index} className="p-2 bg-green-50 border border-green-200 rounded">
                          <code className="text-sm font-mono text-green-800">{test}</code>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-red-700 mb-3 flex items-center gap-2">
                      <XCircle className="w-4 h-4" />
                      Should Not Match ({pattern.testCases.failing.length})
                    </h4>
                    <div className="space-y-2">
                      {pattern.testCases.failing.map((test, index) => (
                        <div key={index} className="p-2 bg-red-50 border border-red-200 rounded">
                          <code className="text-sm font-mono text-red-800">{test}</code>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Code Examples */}
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold">Code Examples</h3>
              </div>
              <div className="p-6">
                <div className="space-y-4"><!-- Tabs component removed for Vercel deployment --></div>
              </div>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Performance Metrics */}
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold">Performance</h3>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Speed</span>
                  <div className="flex items-center gap-1">
                    {performanceIcons[pattern.performance.speed as keyof typeof performanceIcons]}
                    <span className="text-sm font-medium capitalize">{pattern.performance.speed}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Memory Usage</span>
                  <span className="text-sm font-medium capitalize">{pattern.performance.memoryUsage}</span>
                </div>
                
                {pattern.performance.complexity && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Complexity</span>
                    <code className="text-sm font-mono">{pattern.performance.complexity}</code>
                  </div>
                )}
              </div>
            </div>

            {/* Verification Information */}
            {pattern.isVerified && (
              <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h3 className="text-lg font-semibold" className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    Verification Status
                  </h3>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Accuracy</span>
                    <span className="text-sm font-medium text-green-600">{pattern.accuracy}%</span>
                  </div>
                  
                  {pattern.testCount && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Tests Run</span>
                      <span className="text-sm font-medium">{pattern.testCount}</span>
                    </div>
                  )}
                  
                  <div className="pt-2 border-t">
                    <p className="text-xs text-muted-foreground">
                      Automatically tested across multiple languages using passing and failing cases.
                    </p>
                    <Link 
                      href="/quality" 
                      className="text-xs text-green-600 hover:text-green-700 underline mt-1 inline-block"
                    >
                      Learn about our validation process →
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Recommended Tools (Affiliate) */}
            {affiliate && (
              <div className="space-y-2">
                <AffiliateBlock 
                  program={affiliate.program}
                  url={affiliate.url}
                />
              </div>
            )}

            {/* Related Patterns */}
            {pattern.relatedPatterns.length > 0 && (
              <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h3 className="text-lg font-semibold">Related Patterns</h3>
                </div>
                <div className="p-6">
                  <div className="space-y-3">
                    {pattern.relatedPatterns.slice(0, 8).map((related, index) => (
                      <Link
                        key={index}
                        href={`/${related.slug}`}
                        className="block p-3 border rounded hover:bg-muted transition-colors"
                      >
                        <p className="font-medium text-sm">{related.title}</p>
                        <p className="text-xs text-muted-foreground">{related.reason || 'Similar pattern'}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Quick Actions */}
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold">Quick Actions</h3>
              </div>
              <div className="p-6 space-y-3">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" variant="outline" 
                  className="w-full justify-start"
                  onClick={() => regexAnalytics.trackLike(slug, category)}
                >
                  <Heart className="w-4 h-4 mr-2" />
                  Like This Pattern
                </button>
                
                <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" variant="outline" 
                  className="w-full justify-start"
                  onClick={() => regexAnalytics.trackBookmark(slug, category)}
                >
                  <Bookmark className="w-4 h-4 mr-2" />
                  Save to Collection
                </button>
                
                <Link href="/dashboard" className="block">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" variant="outline" className="w-full justify-start">
                    <Eye className="w-4 h-4 mr-2" />
                    View Analytics
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section for SEO */}
        <FAQSection faqData={faqData} patternTitle={pattern.title} />
      </div>
    </div>
  );
}