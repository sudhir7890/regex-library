import Link from 'next/link';
import { readFileSync } from 'fs';
import { join } from 'path';

export const metadata = {
  title: 'Pattern Tags - RegexLibrary',
  description: 'Browse regex patterns by tags. Find patterns related to email, validation, security, forms, and more.',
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

function getTagData(patterns: any[]) {
  const tagMap = patterns.reduce((acc: any, pattern: any) => {
    if (Array.isArray(pattern.tags)) {
      pattern.tags.forEach((tag: string) => {
        if (!acc[tag]) {
          acc[tag] = {
            name: tag,
            count: 0,
            patterns: [],
            description: getTagDescription(tag),
            color: getTagColor(tag)
          };
        }
        acc[tag].count++;
        acc[tag].patterns.push(pattern);
      });
    }
    return acc;
  }, {});

  return Object.values(tagMap).sort((a: any, b: any) => b.count - a.count);
}

function getTagDescription(tag: string): string {
  const descriptions: { [key: string]: string } = {
    email: 'Email validation and processing patterns',
    validation: 'Input validation patterns for data integrity',
    forms: 'Form field validation patterns',
    security: 'Security-focused patterns for protection',
    'user-input': 'User input validation and sanitization',
    rfc5322: 'RFC 5322 compliant patterns',
    javascript: 'JavaScript-specific implementations',
    payment: 'Payment processing patterns',
    finance: 'Financial data validation patterns',
    web: 'Web development related patterns',
    color: 'Color code validation patterns',
    css: 'CSS-related validation patterns',
    hex: 'Hexadecimal format patterns'
  };
  return descriptions[tag] || `Patterns related to ${tag}`;
}

function getTagColor(tag: string): string {
  const colors: { [key: string]: string } = {
    email: 'bg-blue-100 text-blue-800',
    validation: 'bg-green-100 text-green-800',
    forms: 'bg-purple-100 text-purple-800',
    security: 'bg-red-100 text-red-800',
    'user-input': 'bg-yellow-100 text-yellow-800',
    javascript: 'bg-orange-100 text-orange-800',
    web: 'bg-cyan-100 text-cyan-800'
  };
  return colors[tag] || 'bg-secondary text-secondary-foreground';
}

export default async function TagsPage() {
  const patterns = getAllPatterns();
  const tags = getTagData(patterns);

  const popularTags = tags.slice(0, 12);
  const allTags = tags;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <H1 className="mb-6">
            Pattern Tags
          </H1>
          
          <Lead className="mb-8 max-w-2xl mx-auto">
            Explore regex patterns organized by tags. Each tag represents a 
            specific use case, technology, or validation requirement.
          </Lead>
          
          <div className="text-sm text-muted-foreground">
            {allTags.length} tags • {patterns.length} total patterns
          </div>
        </div>

        {/* Popular Tags Cloud */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-8 text-center">Popular Tags</h2>
          
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {popularTags.map((tag: any, index: number) => (
              <Link key={index} href={`/tags/${tag.name}`} className="group">
                <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="secondary" className="px-4 py-2 text-sm hover:scale-105 hover:shadow-md cursor-pointer transition-all duration-200">
                  {tag.name}
                  <span className="ml-1 opacity-75">({tag.count})</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* All Tags Grid */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-8 text-center">All Tags</h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {allTags.map((tag: any, index: number) => (
              <Link key={index} href={`/tags/${tag.name}`} className="group block">
                <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4 h-full hover:shadow-lg transition-all duration-200 hover:border-primary/50">
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="outline" className="text-xs">
                      {tag.name}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {tag.count} patterns
                    </span>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {tag.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-primary font-medium">
                      View Patterns
                    </span>
                    <span className="text-muted-foreground group-hover:text-primary transition-colors">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Tag Categories */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-8 text-center">Tag Categories</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                <span className="text-blue-500">🔍</span>
                Validation
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                Tags for input validation and data verification patterns.
              </p>
              <div className="flex flex-wrap gap-2">
                {['validation', 'forms', 'user-input', 'security'].map((tag) => (
                  <Link key={tag} href={`/tags/${tag}`}>
                    <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="secondary" className="text-xs hover:bg-secondary/80 cursor-pointer">
                      {tag}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                <span className="text-green-500">🌐</span>
                Web Development
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                Tags for web-related patterns and technologies.
              </p>
              <div className="flex flex-wrap gap-2">
                {['web', 'css', 'javascript', 'html'].map((tag) => (
                  <Link key={tag} href={`/tags/${tag}`}>
                    <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="secondary" className="text-xs hover:bg-secondary/80 cursor-pointer">
                      {tag}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                <span className="text-purple-500">💼</span>
                Business
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                Tags for business and financial data patterns.
              </p>
              <div className="flex flex-wrap gap-2">
                {['email', 'payment', 'finance'].map((tag) => (
                  <Link key={tag} href={`/tags/${tag}`}>
                    <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="secondary" className="text-xs hover:bg-secondary/80 cursor-pointer">
                      {tag}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Browse Patterns CTA */}
        <section className="text-center">
          <h2 className="text-2xl font-bold mb-6">Can't Find What You Need?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Browse all patterns by category or search for specific use cases 
            in our comprehensive pattern library.
          </p>
          
          <div className="flex justify-center gap-4">
            <Link href="/patterns" className="inline-flex items-center justify-center px-6 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors">
              Browse All Patterns
            </Link>
            <Link href="/categories" className="inline-flex items-center justify-center px-6 py-2 border border-input bg-background hover:bg-accent hover:text-accent-foreground rounded-md transition-colors">
              View Categories
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}