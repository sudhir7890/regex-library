'use client';

import { useEffect, useState } from 'react';
import {
  Copy,
  Share2,
  TestTube,
  Eye,
  Code,
  CheckCircle2,
  XCircle,
  Star,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';
import { FAQSection } from './FAQSection';
import { regexAnalytics } from '../lib/analytics';
import { generateEnhancedFAQ } from '../lib/faq-generator';
import { AffiliateBlock } from './AffiliateBlock';
import { getRecommendedAffiliate } from '../config/affiliates';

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
  isVerified?: boolean;
  validationErrors?: string[];
  testCount?: number;
}

interface EnhancedPatternDetailPageProps {
  pattern: PatternData;
  slug: string;
  category?: string;
  affiliate?: any;
}

const difficultyColors = {
  beginner: 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/20 dark:text-green-300 dark:border-green-700',
  intermediate: 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-300 dark:border-yellow-700',
  advanced: 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/20 dark:text-red-300 dark:border-red-700',
  expert: 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/20 dark:text-purple-300 dark:border-purple-700'
};

export function EnhancedPatternDetailPage({ 
  pattern, 
  slug,
  category,
  affiliate 
}: EnhancedPatternDetailPageProps) {
  const [activeCodeTab, setActiveCodeTab] = useState(Object.keys(pattern.codeExamples)[0] || 'javascript');

  // Get recommended affiliate based on pattern metadata
  const recommendedAffiliate = getRecommendedAffiliate({
    language: pattern.language,
    category: category,
    tags: pattern.tags,
    useCase: category,
    difficulty: pattern.difficulty
  });

  // Generate FAQ data for SEO
  const faqData = generateEnhancedFAQ(slug, {
    slug,
    title: pattern.title,
    category: category || 'general',
    language: pattern.language,
    difficulty: pattern.difficulty,
    useCase: category || 'general',
    pattern: pattern.pattern,
    accuracy: pattern.accuracy,
    testCount: pattern.testCount,
    performance: pattern.performance,
    testCases: pattern.testCases,
    tags: pattern.tags
  });

  useEffect(() => {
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
            <span className="text-card-foreground">{pattern.title}</span>
          </div>

          <h1 className="text-4xl font-bold mb-4">{pattern.title}</h1>
          
          <p className="text-lg text-muted-foreground mb-6 max-w-3xl">{pattern.description}</p>

          {/* Meta badges */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            {pattern.isVerified && (
              <span className="inline-flex items-center px-3 py-1.5 rounded-md text-xs font-medium bg-green-100 text-green-800 border border-green-200 dark:bg-green-900/20 dark:text-green-300 dark:border-green-700">
                <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />
                {pattern.accuracy >= 95 ? 'Premium Verified' : pattern.accuracy >= 90 ? 'Verified Pattern' : 'Quality Checked'}
              </span>
            )}
            
            <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium border ${difficultyColors[pattern.difficulty as keyof typeof difficultyColors]}`}>
              {pattern.difficulty}
            </span>
            <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-muted text-muted-foreground">{pattern.language}</span>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{pattern.accuracy}%</span>
              {pattern.accuracy >= 95 && <span className="text-xs text-green-600 font-medium ml-1">Excellent</span>}
              {pattern.accuracy >= 90 && pattern.accuracy < 95 && <span className="text-xs text-blue-600 font-medium ml-1">Great</span>}
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Eye className="w-4 h-4" />
              <span>{pattern.analytics.views.toLocaleString()}</span>
            </div>
            {pattern.testCount && pattern.testCount > 5 && (
              <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-700">
                <TestTube className="w-3 h-3 mr-1" />
                {pattern.testCount} Tests
              </span>
            )}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {pattern.tags.map((tag, index) => (
              <Link
                key={index}
                href={`/tags/${tag}`}
                className="inline-block"
              >
                <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800 hover:bg-gray-200 transition-colors">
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
            <div className="bg-card border border-border rounded-lg shadow-sm">
              <div className="px-6 py-4 border-b border-border">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Code className="w-5 h-5 text-green-600" />
                  Regex Pattern
                </h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  <div className="bg-gray-100 p-4 rounded border">
                    <code className="text-lg font-mono text-card-foreground break-all">
                      {pattern.pattern}
                    </code>
                  </div>
                  
                  <div className="flex gap-2">
                    <button 
                      onClick={handleCopy} 
                      className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                    >
                      <Copy className="w-4 h-4 mr-2" />
                      Copy Pattern
                    </button>
                    <button 
                      onClick={handleShare}
                      className="inline-flex items-center px-4 py-2 border border-gray-300 bg-card text-card-foreground rounded-md hover:bg-muted"
                    >
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Explanation */}
            <div className="bg-card border border-border rounded-lg shadow-sm">
              <div className="px-6 py-4 border-b border-border">
                <h3 className="text-lg font-semibold">How it Works</h3>
              </div>
              <div className="p-6">
                <p className="text-card-foreground leading-relaxed">{pattern.explanation}</p>
              </div>
            </div>

            {/* Pattern Tester */}
            <div className="bg-card border border-border rounded-lg shadow-sm">
              <div className="px-6 py-4 border-b border-border">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <TestTube className="w-5 h-5 text-green-600" />
                  Test This Pattern
                </h3>
              </div>
              <div className="p-6">
                <div className="text-center py-8 text-muted-foreground">
                  Pattern tester temporarily disabled for deployment.
                  <br />
                  <span className="text-sm">Use the test cases below to validate the pattern.</span>
                </div>
              </div>
            </div>

            {/* Test Cases */}
            <div className="bg-card border border-border rounded-lg shadow-sm">
              <div className="px-6 py-4 border-b border-border">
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
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Verification Status */}
            {pattern.isVerified && (
              <div className="bg-card border border-border rounded-lg shadow-sm">
                <div className="px-6 py-4 border-b border-border">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    Verification Status
                  </h3>
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span className="text-sm">Accuracy: {pattern.accuracy}%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span className="text-sm">Test Cases: {pattern.testCount}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span className="text-sm">Documentation Complete</span>
                  </div>
                  {pattern.accuracy >= 95 && (
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span className="text-sm font-medium text-green-700">Premium Quality</span>
                    </div>
                  )}
                  <div className="mt-3 pt-3 border-t border-border">
                    <p className="text-xs text-muted-foreground">
                      This pattern has been verified for production use with comprehensive testing.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Performance Metrics */}
            <div className="bg-card border border-border rounded-lg shadow-sm">
              <div className="px-6 py-4 border-b border-border">
                <h3 className="text-lg font-semibold">Performance</h3>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Speed</span>
                  <span className="text-sm font-medium capitalize">{pattern.performance.speed}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Memory Usage</span>
                  <span className="text-sm font-medium capitalize">{pattern.performance.memoryUsage}</span>
                </div>
                {pattern.performance.complexity && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Complexity</span>
                    <span className="text-sm font-medium capitalize">{pattern.performance.complexity}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Recommended Tools */}
            {recommendedAffiliate && (
              <AffiliateBlock affiliate={recommendedAffiliate} />
            )}

            {/* Related Patterns */}
            {pattern.relatedPatterns.length > 0 && (
              <div className="bg-card border border-border rounded-lg shadow-sm">
                <div className="px-6 py-4 border-b border-border">
                  <h3 className="text-lg font-semibold">Related Patterns</h3>
                </div>
                <div className="p-6">
                  <div className="space-y-3">
                    {pattern.relatedPatterns.slice(0, 5).map((related, index) => (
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
          </div>
        </div>

        {/* FAQ Section for SEO */}
        <FAQSection faqData={faqData} patternTitle={pattern.title} />
      </div>
    </div>
  );
}