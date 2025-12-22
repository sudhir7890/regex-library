import Link from 'next/link';
import { readFileSync } from 'fs';
import { join } from 'path';
import { notFound } from 'next/navigation';

interface CategoryPageProps {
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
    
    const categories = [...new Set(patterns.map((p: any) => p.category || 'general'))];
    
    return categories.map((category) => ({
      slug: category,
    }));
  } catch (error) {
    return [];
  }
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const categoryName = params.slug.replace(/-/g, ' ');
  const title = `${categoryName.charAt(0).toUpperCase() + categoryName.slice(1)} Regex Patterns`;
  
  return {
    title: `${title} - RegexLibrary`,
    description: `Browse ${categoryName} regex patterns with examples, test cases, and documentation.`,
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

function getCategoryDescription(category: string): string {
  const descriptions: { [key: string]: string } = {
    email: 'Email address validation and parsing patterns for reliable email handling in your applications.',
    validation: 'Input validation patterns to ensure data integrity and security in forms and user interfaces.',
    forms: 'Common form field validation patterns for creating robust user registration and data entry forms.',
    security: 'Security-focused patterns for input sanitization, injection prevention, and data validation.',
    'user-input': 'User input validation patterns to handle and sanitize data from various input sources.',
    rfc5322: 'RFC 5322 compliant patterns for standards-based email validation and processing.',
    general: 'General purpose regex patterns for common text processing and validation tasks.',
    payment: 'Payment processing patterns for credit cards, bank accounts, and financial data validation.',
    web: 'Web development patterns for URLs, HTML tags, CSS selectors, and web-specific validation.',
    formatting: 'Data formatting and parsing patterns for structured text processing and conversion.'
  };
  return descriptions[category] || 'Specialized regex patterns for specific use cases and requirements.';
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const allPatterns = getAllPatterns();
  const categoryPatterns = allPatterns
    .filter((pattern: any) => 
      (pattern.category || 'general') === params.slug
    )
    .slice(0, 50); // Limit to 50 patterns per category page to avoid oversized pages

  if (categoryPatterns.length === 0) {
    notFound();
  }

  const categoryName = params.slug.replace(/-/g, ' ');
  const categoryTitle = categoryName.charAt(0).toUpperCase() + categoryName.slice(1);
  const description = getCategoryDescription(params.slug);

  const difficulties = [...new Set(categoryPatterns.map((p: any) => p.difficulty || 'beginner'))] as string[];
  const languages = [...new Set(categoryPatterns.map((p: any) => p.language || 'javascript'))] as string[];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Breadcrumbs */}
        <nav className="text-sm text-gray-400 mb-8">
          <Link href="/" className="hover:text-white">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/categories" className="hover:text-white">Categories</Link>
          <span className="mx-2">/</span>
          <span className="text-white">{categoryTitle}</span>
        </nav>

        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium bg-green-600 text-white mb-4">
            {categoryPatterns.length} patterns
          </span>
          
          <h1 className="text-4xl font-bold mb-6 text-white">
            {categoryTitle} Regex Patterns
          </h1>
          
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            {description}
          </p>

          {/* Category Stats */}
          <div className="flex justify-center gap-8 mb-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">{categoryPatterns.length}</div>
              <div className="text-sm text-gray-400">Patterns</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">{difficulties.length}</div>
              <div className="text-sm text-gray-400">Difficulties</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">{languages.length}</div>
              <div className="text-sm text-gray-400">Languages</div>
            </div>
          </div>
        </div>

        {/* Filter Tags */}
        <div className="mb-8 flex flex-wrap gap-3 justify-center">
          <span className="text-sm font-medium text-gray-400">Difficulties:</span>
          {difficulties.map((difficulty: string, index: number) => (
            <span key={index} className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-700 text-gray-300">
              {difficulty}
            </span>
          ))}
        </div>

        {/* Patterns Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {categoryPatterns.map((pattern: any, index: number) => (
            <Link key={index} href={`/${pattern.slug}`} className="block">
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 hover:bg-gray-750 transition-colors">
                <h3 className="text-lg font-semibold mb-2 text-white">{pattern.title}</h3>
                <p className="text-gray-300 text-sm mb-3">{pattern.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs bg-green-600 text-white px-2 py-1 rounded">
                    {pattern.difficulty || 'beginner'}
                  </span>
                  <span className="text-xs text-gray-400">
                    {pattern.analytics?.views || 0} views
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Related Categories */}
        <div className="border-t border-gray-700 pt-12">
          <h2 className="text-2xl font-bold mb-8 text-center text-white">Related Categories</h2>
          
          <div className="flex flex-wrap gap-3 justify-center">
            {['validation', 'security', 'forms', 'general', 'email'].map((cat) => (
              cat !== params.slug && (
                <Link 
                  key={cat}
                  href={`/category/${cat}`}
                  className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors text-sm text-white"
                >
                  {cat.replace(/-/g, ' ')} →
                </Link>
              )
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}