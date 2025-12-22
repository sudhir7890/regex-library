import { EnhancedPatternCard } from '../../components/EnhancedPatternCard';
import Link from 'next/link';
import { readFileSync } from 'fs';
import { join } from 'path';

export const metadata = {
  title: 'All Regex Patterns - RegexLibrary',
  description: 'Browse our complete collection of production-ready regex patterns with examples and documentation.',
};

function getAllPatterns() {
  try {
    const contentDir = join(process.cwd(), 'content');
    const indexPath = join(contentDir, 'index.json');
    const index = JSON.parse(readFileSync(indexPath, 'utf-8'));
    
    const patternItems = index.items.filter((item: any) => item.type === 'pattern');
    
    const patterns = patternItems.map((item: any) => {
      try {
        const filePath = join(contentDir, `${item.slug}.json`);
        return JSON.parse(readFileSync(filePath, 'utf-8'));
      } catch (error) {
        console.log(`Could not read pattern: ${item.slug}`);
        return null;
      }
    }).filter(Boolean);
    
    return patterns;
  } catch (error) {
    console.error('Error loading patterns:', error);
    return [];
  }
}

export default async function PatternsPage() {
  const patterns = getAllPatterns();
  
  const categories = [...new Set(patterns.map((p: any) => p.category || 'general'))] as string[];
  const languages = [...new Set(patterns.map((p: any) => p.language || 'javascript'))] as string[];
  const difficulties = [...new Set(patterns.map((p: any) => p.difficulty || 'beginner'))] as string[];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="outline" className="mb-4">
            {patterns.length} Production-Ready Patterns
          </span>
          
          <H1 className="mb-6">
            Complete Regex Pattern Library
          </H1>
          
          <Lead className="mb-8 max-w-2xl mx-auto">
            Browse our entire collection of battle-tested regex patterns. 
            Each pattern includes examples, test cases, and performance metrics.
          </Lead>

          {/* Search Bar */}
          <div className="max-w-md mx-auto mb-8">
            <SearchInput placeholder="Search patterns, languages, or use cases..." />
          </div>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-wrap gap-4 justify-center">
          <div className="flex flex-wrap gap-2">
            <span className="text-sm font-medium text-muted-foreground">Categories:</span>
            {categories.map((category: string, index: number) => (
              <Link
                key={index}
                href={`/category/${category}`}
                className="px-3 py-1 text-sm bg-muted hover:bg-muted/80 rounded-md transition-colors"
              >
                {category}
              </Link>
            ))}
          </div>
        </div>

        {/* Patterns Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {patterns.slice(0, 50).map((pattern: any, index: number) => (
            <EnhancedPatternCard 
              key={pattern.slug || index}
              pattern={{
                slug: pattern.slug || `pattern-${index}`,
                title: pattern.title || 'Untitled Pattern',
                description: pattern.description || 'No description available',
                pattern: pattern.pattern || '/.*/',
                language: pattern.language || 'javascript',
                difficulty: pattern.difficulty || 'intermediate',
                category: pattern.category || 'general',
                tags: Array.isArray(pattern.tags) ? pattern.tags : [],
                accuracy: pattern.accuracy || 95,
                analytics: pattern.analytics || {
                  views: pattern.analytics?.views || 0,
                  likes: pattern.analytics?.likes || 0,
                  bookmarks: pattern.analytics?.bookmarks || 0,
                  shares: pattern.analytics?.shares || 0
                },
                performance: pattern.performance || {
                  speed: 'fast',
                  memoryUsage: 'low',
                  complexity: 'O(n)'
                }
              }}
            />
          ))}
        </div>

        {/* Pagination Note */}
        {patterns.length > 50 && (
          <div className="text-center py-8 border-t border-b">
            <p className="text-muted-foreground mb-4">
              Showing first 50 patterns out of {patterns.length} total patterns
            </p>
            <p className="text-sm text-muted-foreground">
              Use search above to find specific patterns, or browse by category
            </p>
          </div>
        )}

        {/* Stats */}
        <div className="text-center py-12 border-t">
          <div className="grid md:grid-cols-3 gap-8 max-w-md mx-auto">
            <div>
              <div className="text-2xl font-bold">{patterns.length}</div>
              <div className="text-sm text-muted-foreground">Total Patterns</div>
            </div>
            <div>
              <div className="text-2xl font-bold">{categories.length}</div>
              <div className="text-sm text-muted-foreground">Categories</div>
            </div>
            <div>
              <div className="text-2xl font-bold">{languages.length}</div>
              <div className="text-sm text-muted-foreground">Languages</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}