import Link from 'next/link';
import { readFileSync } from 'fs';
import { join } from 'path';
import { notFound } from 'next/navigation';

interface TagPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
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
    
    const allTags = patterns.reduce((tags: Set<string>, pattern: any) => {
      if (Array.isArray(pattern.tags)) {
        pattern.tags.forEach((tag: string) => tags.add(tag));
      }
      return tags;
    }, new Set<string>());
    
    return Array.from(allTags).map((tag) => ({
      slug: tag,
    }));
  } catch (error) {
    return [];
  }
}

export async function generateMetadata({ params }: TagPageProps) {
  const tagName = params.slug.replace(/-/g, ' ');
  
  return {
    title: `#${tagName} Regex Patterns - RegexLibrary`,
    description: `Browse regex patterns tagged with ${tagName}. Find examples, test cases, and documentation.`,
  };
}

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

function getTagDescription(tag: string): string {
  const descriptions: { [key: string]: string } = {
    email: 'Email validation and processing patterns for reliable email handling.',
    validation: 'Input validation patterns to ensure data integrity and security.',
    forms: 'Form field validation patterns for robust user interfaces.',
    security: 'Security-focused patterns for input sanitization and protection.',
    'user-input': 'User input validation and sanitization patterns.',
    rfc5322: 'RFC 5322 compliant patterns for standards-based validation.',
    javascript: 'JavaScript-specific regex implementations and examples.',
    payment: 'Payment processing patterns for financial data validation.',
    finance: 'Financial data validation patterns for secure transactions.',
    web: 'Web development patterns for URLs, HTML, and web content.',
    color: 'Color code validation patterns for CSS and design systems.',
    css: 'CSS-related patterns for stylesheets and design tokens.',
    hex: 'Hexadecimal validation patterns for colors and data formats.'
  };
  return descriptions[tag] || `Patterns related to ${tag} for specialized use cases.`;
}

export default async function TagPage({ params }: TagPageProps) {
  const allPatterns = getAllPatterns();
  const tagPatterns = allPatterns
    .filter((pattern: any) => 
      Array.isArray(pattern.tags) && pattern.tags.includes(params.slug)
    )
    .slice(0, 50); // Limit to 50 patterns per tag page to avoid oversized pages

  if (tagPatterns.length === 0) {
    notFound();
  }

  const tagName = params.slug;
  const description = getTagDescription(tagName);

  const relatedTags = [...new Set(
    tagPatterns
      .flatMap((pattern: any) => pattern.tags || [])
      .filter((tag: string) => tag !== tagName)
  )] as string[];

  const categories = [...new Set(tagPatterns.map((p: any) => p.category || 'general'))] as string[];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Breadcrumbs */}
        <nav className="text-sm text-gray-600 mb-8">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/tags" className="hover:text-blue-600">Tags</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">#{tagName}</span>
        </nav>

        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium bg-blue-600 text-white mb-4">
            {tagPatterns.length} patterns
          </span>
          
          <h1 className="text-4xl font-bold mb-6 text-gray-900">
            #{tagName}
          </h1>
          
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            {description}
          </p>

          {/* Tag Stats */}
          <div className="flex justify-center gap-8 mb-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{tagPatterns.length}</div>
              <div className="text-sm text-gray-500">Patterns</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{categories.length}</div>
              <div className="text-sm text-gray-500">Categories</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{relatedTags.length}</div>
              <div className="text-sm text-gray-500">Related Tags</div>
            </div>
          </div>
        </div>

        {/* Related Tags */}
        {relatedTags.length > 0 && (
          <div className="mb-8 flex flex-wrap gap-3 justify-center">
            <span className="text-sm font-medium text-gray-500">Related Tags:</span>
            {relatedTags.slice(0, 8).map((tag: string, index: number) => (
              <Link key={index} href={`/tags/${tag}`}>
                <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800 hover:bg-gray-200 cursor-pointer">
                  #{tag}
                </span>
              </Link>
            ))}
          </div>
        )}

        {/* Patterns Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {tagPatterns.map((pattern: any, index: number) => (
            <Link key={index} href={`/${pattern.slug}`} className="block">
              <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
                <h3 className="text-lg font-semibold mb-2 text-gray-900">{pattern.title}</h3>
                <p className="text-gray-600 text-sm mb-3">{pattern.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded">
                    {pattern.category || 'general'}
                  </span>
                  <span className="text-xs text-gray-500">
                    {pattern.analytics?.views || 0} views
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Related Categories */}
        {categories.length > 0 && (
          <div className="border-t border-gray-200 pt-12">
            <h2 className="text-2xl font-bold mb-8 text-center text-gray-900">Related Categories</h2>
            
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((category: string, index: number) => (
                <Link 
                  key={index}
                  href={`/category/${category}`}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-sm text-gray-900"
                >
                  {category.replace(/-/g, ' ')} →
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}