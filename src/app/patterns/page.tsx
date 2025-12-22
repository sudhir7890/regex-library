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
        return null;
      }
    }).filter(Boolean);
    
    return patterns;
  } catch (error) {
    return [];
  }
}

export default async function PatternsPage() {
  const allPatterns = getAllPatterns();
  // Limit to first 100 patterns for page performance - show statistics for all
  const patterns = allPatterns.slice(0, 100);
  const categories = [...new Set(allPatterns.map((p: any) => p.category || 'general'))];
  const languages = [...new Set(allPatterns.map((p: any) => p.language || 'javascript'))];
  const difficulties = [...new Set(allPatterns.map((p: any) => p.difficulty || 'beginner'))];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-6 text-foreground">Regex Patterns</h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Browse our collection of {allPatterns.length.toLocaleString()}+ production-ready regex patterns. 
            Showing the first {patterns.length} patterns below.
          </p>
          
          <div className="flex justify-center gap-8 mb-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{allPatterns.length}</div>
              <div className="text-sm text-muted-foreground">Total Patterns</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{categories.length}</div>
              <div className="text-sm text-muted-foreground">Categories</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{languages.length}</div>
              <div className="text-sm text-muted-foreground">Languages</div>
            </div>
          </div>
        </div>

        <div className="mb-8 flex flex-wrap gap-3 justify-center">
          <span className="text-sm font-medium text-muted-foreground">Difficulties:</span>
          {(difficulties as string[]).map((difficulty: string, index: number) => (
            <span key={index} className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-muted text-muted-foreground">
              {difficulty}
            </span>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {patterns.map((pattern: any, index: number) => (
            <Link key={index} href={`/${pattern.slug}`} className="block">
              <div className="bg-card border border-border rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
                <h3 className="text-lg font-semibold mb-2 text-card-foreground">{pattern.title}</h3>
                <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{pattern.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded">
                    {pattern.category || 'general'}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">
                      {pattern.difficulty || 'beginner'}
                    </span>
                    <span className="text-xs text-muted-foreground/80">
                      {pattern.analytics?.views || 0} views
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}