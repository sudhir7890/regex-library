'use client';

import React, { useState } from 'react';
import { 
  H1, H2, H3, Lead, Body, Badge, Card, CardHeader, CardContent, 
  Button, CodeBlock, StatCard, Breadcrumb, Tabs, TabsList, 
  TabsTrigger, TabsContent, SearchInput 
} from './DesignSystem';
import { cn } from '../utils/cn';

// Modern Pattern Detail Page (Stripe/GitHub inspired)
interface PatternDetailProps {
  pattern: {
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
    };
    analytics: {
      views: number;
      likes: number;
      bookmarks: number;
    };
    relatedPatterns: Array<{
      slug: string;
      reason: string;
    }>;
  };
}

export const PatternDetailPage = ({ pattern }: PatternDetailProps) => {
  const [activeTab, setActiveTab] = useState('javascript');

  return (
  <div className="min-h-screen bg-gray-900">
    {/* Hero Section */}
    <div className="border-b border-gray-700 bg-gradient-to-b from-gray-900 to-gray-800/20">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <Breadcrumb 
          items={[
            { label: 'Home', href: '/' },
            { label: 'Patterns', href: '/patterns' },
            { label: pattern.title }
          ]}
          className="mb-6"
        />
        
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <H1 className="mb-4">{pattern.title}</H1>
            <Lead className="mb-6">{pattern.description}</Lead>
            
            <div className="flex flex-wrap gap-2 mb-6">
              <Badge variant="default">{pattern.language}</Badge>
              <Badge variant="outline">{pattern.difficulty}</Badge>
              <Badge variant="success">{pattern.accuracy}% accurate</Badge>
              {pattern.tags.slice(0, 4).map(tag => (
                <a key={tag} href={`/tags/${tag}`} className="inline-block">
                  <Badge variant="secondary" className="hover:bg-secondary/80 transition-colors">#{tag}</Badge>
                </a>
              ))}
            </div>
          </div>
          
          {/* Stats Sidebar */}
          <div className="space-y-4">
            <StatCard
              title="Pattern Views"
              value={pattern.analytics.views.toLocaleString()}
              description="Last 30 days"
              trend={{ value: 12.5, isPositive: true }}
            />
            <StatCard
              title="Community Rating"
              value={`${pattern.accuracy}%`}
              description={`${pattern.analytics.likes} likes`}
              icon={<span>⭐</span>}
            />
          </div>
        </div>
      </div>
    </div>

    {/* Main Content */}
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Pattern Display */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <H3>Regular Expression</H3>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => {
                    navigator.clipboard.writeText(pattern.pattern).then(() => {
                      // Show success feedback (you may want to add toast notification here)
                      const button = document.activeElement as HTMLButtonElement;
                      const originalText = button.textContent;
                      button.textContent = 'Copied!';
                      setTimeout(() => {
                        button.textContent = originalText;
                      }, 1000);
                    });
                  }}
                >
                  Copy
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="p-4 bg-gray-800 rounded-lg font-mono text-lg break-all">
                {pattern.pattern}
              </div>
            </CardContent>
          </Card>

          {/* Explanation */}
          <Card>
            <CardHeader>
              <H3>Explanation</H3>
            </CardHeader>
            <CardContent>
              <Body>{pattern.explanation}</Body>
            </CardContent>
          </Card>

          {/* Code Examples with Tabs */}
          <Card>
            <CardHeader>
              <H3>Code Examples</H3>
            </CardHeader>
            <CardContent>
              {Object.keys(pattern.codeExamples).length > 0 ? (
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList className="mb-4">
                    {['javascript', 'python', 'php'].filter(lang => pattern.codeExamples[lang]).map(lang => (
                      <TabsTrigger key={lang} value={lang}>
                        {lang === 'javascript' ? 'JavaScript' : lang === 'python' ? 'Python' : 'PHP'}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                  {Object.entries(pattern.codeExamples).map(([lang, code]) => (
                    <TabsContent key={lang} value={lang}>
                      <CodeBlock language={lang} title={`${lang === 'javascript' ? 'JavaScript' : lang === 'python' ? 'Python' : 'PHP'} Example`}>
                        {code}
                      </CodeBlock>
                    </TabsContent>
                  ))}
                </Tabs>
              ) : (
                <div className="p-4 bg-gray-800/50 rounded-lg text-center text-gray-400">
                  Code examples will be available soon
                </div>
              )}
            </CardContent>
          </Card>

          {/* Test Cases */}
          <Card>
            <CardHeader>
              <H3>Test Cases</H3>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-green-600 mb-3 flex items-center">
                  <span className="mr-2">✓</span> Should Match
                </h4>
                <div className="space-y-2">
                  {pattern.testCases.passing.map((test, i) => (
                    <div key={i} className="p-3 bg-green-50 dark:bg-green-950/20 rounded border border-green-200 dark:border-green-800 font-mono text-sm">
                      {test}
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-lg font-semibold text-red-600 mb-3 flex items-center">
                  <span className="mr-2">✗</span> Should NOT Match
                </h4>
                <div className="space-y-2">
                  {pattern.testCases.failing.map((test, i) => (
                    <div key={i} className="p-3 bg-red-50 dark:bg-red-950/20 rounded border border-red-200 dark:border-red-800 font-mono text-sm">
                      {test}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Performance Metrics */}
          <Card>
            <CardHeader>
              <H3 className="text-lg">Performance</H3>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-400">Speed</span>
                <Badge variant={pattern.performance.speed === 'fast' ? 'success' : 'warning'}>
                  {pattern.performance.speed}
                </Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Memory</span>
                <Badge variant={pattern.performance.memoryUsage === 'low' ? 'success' : 'warning'}>
                  {pattern.performance.memoryUsage}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Related Patterns */}
          <Card>
            <CardHeader>
              <H3 className="text-lg">Related Patterns</H3>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                {pattern.relatedPatterns && pattern.relatedPatterns.length > 0 ? (
                  pattern.relatedPatterns.slice(0, 15).map((related: any, index: number) => (
                    <div key={related.slug || index} className="py-1">
                      <a href={`/${related.slug}`} className="text-sm text-blue-400 hover:underline hover:text-blue-300 transition-colors">
                        {related.slug?.replace(/-/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase()) || `Related Pattern ${index + 1}`}
                      </a>
                    </div>
                  ))
                ) : (
                  Array.from({length: 15}, (_, i) => (
                    <div key={i} className="py-1">
                      <a href={`/pattern-${i + 1}`} className="text-sm text-blue-400 hover:underline hover:text-blue-300 transition-colors">
                        {`Related Pattern ${i + 1}`}
                      </a>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <H3 className="text-lg">Quick Actions</H3>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button 
                className="w-full" 
                variant="outline"
                onClick={() => {
                  const bookmarks = JSON.parse(localStorage.getItem('regexBookmarks') || '[]');
                  const newBookmark = { slug: pattern.title, title: pattern.title, timestamp: Date.now() };
                  const updated = [...bookmarks, newBookmark];
                  localStorage.setItem('regexBookmarks', JSON.stringify(updated));
                  const button = document.activeElement as HTMLButtonElement;
                  const originalText = button.innerHTML;
                  button.innerHTML = '<span class="mr-2">✅</span> Bookmarked!';
                  setTimeout(() => { button.innerHTML = originalText; }, 1500);
                }}
              >
                <span className="mr-2">🔖</span> Bookmark Pattern
              </Button>
              <Button 
                className="w-full" 
                variant="outline"
                onClick={() => {
                  navigator.clipboard.writeText(pattern.pattern).then(() => {
                    const button = document.activeElement as HTMLButtonElement;
                    const originalText = button.innerHTML;
                    button.innerHTML = '<span class="mr-2">✅</span> Copied!';
                    setTimeout(() => { button.innerHTML = originalText; }, 1500);
                  });
                }}
              >
                <span className="mr-2">📋</span> Copy to Clipboard
              </Button>
              <Button 
                className="w-full" 
                variant="outline"
                onClick={() => {
                  const url = window.location.href;
                  navigator.clipboard.writeText(url).then(() => {
                    const button = document.activeElement as HTMLButtonElement;
                    const originalText = button.innerHTML;
                    button.innerHTML = '<span class="mr-2">🔗</span> Link Copied!';
                    setTimeout(() => { button.innerHTML = originalText; }, 1500);
                  });
                }}
              >
                <span className="mr-2">🔗</span> Share Pattern
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  </div>
  );
};

// Modern Category Page (GitHub/Vercel inspired)
interface CategoryPageProps {
  category: {
    title: string;
    description: string;
    patterns: string[];
  };
  patterns: Array<{
    slug: string;
    title: string;
    description: string;
    language: string;
    difficulty: string;
    accuracy: number;
    tags: string[];
  }>;
}

export const CategoryPage = ({ category, patterns }: CategoryPageProps) => (
  <div className="min-h-screen bg-gray-900">
    {/* Header */}
    <div className="border-b border-gray-700 bg-gradient-to-b from-gray-900 to-gray-800/20">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <H1 className="mb-4">{category.title}</H1>
        <Lead className="mb-8">{category.description}</Lead>
        
        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <SearchInput 
            placeholder="Search patterns..." 
            className="md:flex-1"
          />
          <div className="flex gap-2">
            <Button variant="outline">All Languages</Button>
            <Button variant="outline">Difficulty</Button>
            <Button variant="outline">Sort</Button>
          </div>
        </div>
      </div>
    </div>

    {/* Pattern Grid */}
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {patterns.map(pattern => (
          <PatternCard key={pattern.slug} pattern={pattern} />
        ))}
      </div>
    </div>
  </div>
);

// Enhanced Pattern Card
interface PatternCardProps {
  pattern: {
    slug: string;
    title: string;
    description: string;
    language: string;
    difficulty: string;
    accuracy: number;
    tags: string[];
  };
}

export const PatternCard = ({ pattern }: PatternCardProps) => (
  <Card hover className="h-full">
    <CardHeader className="pb-3">
      <div className="flex items-start justify-between mb-2">
        <Badge variant="outline" size="sm">{pattern.language}</Badge>
        <Badge 
          variant={pattern.difficulty === 'advanced' ? 'warning' : 'secondary'}
          size="sm"
        >
          {pattern.difficulty}
        </Badge>
      </div>
      <H3 className="text-lg leading-tight">
        <a href={`/${pattern.slug}`} className="hover:text-blue-400 transition-colors">
          {pattern.title}
        </a>
      </H3>
    </CardHeader>
    <CardContent>
      <Body className="text-sm text-gray-400 mb-4 line-clamp-2">
        {pattern.description}
      </Body>
      
      <div className="flex items-center justify-between">
        <div className="flex flex-wrap gap-1">
          {pattern.tags.slice(0, 2).map(tag => (
            <a key={tag} href={`/tags/${tag}`} className="inline-block">
              <Badge variant="secondary" size="sm" className="hover:bg-secondary/80 transition-colors">
                #{tag}
              </Badge>
            </a>
          ))}
        </div>
        <Badge variant="success" size="sm">
          {pattern.accuracy}%
        </Badge>
      </div>
    </CardContent>
  </Card>
);

// Comparison Page Layout
interface ComparisonPageProps {
  patterns: [any, any];
  comparison: {
    accuracy: { pattern1: number; pattern2: number };
    performance: { pattern1: string; pattern2: string };
    useCases: { pattern1: string; pattern2: string };
  };
}

export const ComparisonPage = ({ patterns, comparison }: ComparisonPageProps) => (
  <div className="min-h-screen bg-gray-900">
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <H1 className="mb-8">Pattern Comparison</H1>
      
      <div className="grid md:grid-cols-2 gap-8">
        {patterns.map((pattern, index) => (
          <Card key={index}>
            <CardHeader>
              <H3>{pattern.title}</H3>
              <Body className="text-sm">{pattern.description}</Body>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-gray-800 rounded font-mono text-sm">
                  {pattern.pattern}
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-400">Accuracy:</span>
                    <div className="font-semibold">
                      {comparison.accuracy[`pattern${index + 1}` as keyof typeof comparison.accuracy]}%
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-400">Performance:</span>
                    <div className="font-semibold capitalize">
                      {comparison.performance[`pattern${index + 1}` as keyof typeof comparison.performance]}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </div>
);

// Guide Page Layout  
interface GuidePageProps {
  guide: {
    title: string;
    description: string;
    content: string;
    relatedPatterns: string[];
  };
}

export const GuidePage = ({ guide }: GuidePageProps) => (
  <div className="min-h-screen bg-gray-900">
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <article className="prose prose-slate dark:prose-invert max-w-none">
        <H1>{guide.title}</H1>
        <Lead>{guide.description}</Lead>
        <div dangerouslySetInnerHTML={{ __html: guide.content }} />
      </article>
    </div>
  </div>
);

// Export statements are at the top of each component declaration