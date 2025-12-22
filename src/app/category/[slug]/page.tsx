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
  const categoryPatterns = allPatterns.filter((pattern: any) => 
    (pattern.category || 'general') === params.slug
  );

  if (categoryPatterns.length === 0) {
    notFound();
  }

  const categoryName = params.slug.replace(/-/g, ' ');
  const categoryTitle = categoryName.charAt(0).toUpperCase() + categoryName.slice(1);
  const description = getCategoryDescription(params.slug);

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Categories', href: '/categories' },
    { label: categoryTitle }
  ];

  const difficulties = [...new Set(categoryPatterns.map((p: any) => p.difficulty || 'beginner'))] as string[];
  const languages = [...new Set(categoryPatterns.map((p: any) => p.language || 'javascript'))] as string[];

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Breadcrumbs */}
        <div className="mb-8">
          <Breadcrumb items={breadcrumbItems} />
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="outline" className="mb-4">
            {categoryPatterns.length} patterns
          </span>
          
          <H1 className="mb-6">
            {categoryTitle} Regex Patterns
          </H1>
          
          <Lead className="mb-8 max-w-2xl mx-auto">
            {description}
          </Lead>

          {/* Category Stats */}
          <div className="flex justify-center gap-8 mb-8">
            <div className="text-center">
              <div className="text-2xl font-bold">{categoryPatterns.length}</div>
              <div className="text-sm text-gray-400">Patterns</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{difficulties.length}</div>
              <div className="text-sm text-gray-400">Difficulties</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{languages.length}</div>
              <div className="text-sm text-gray-400">Languages</div>
            </div>
          </div>
        </div>

        {/* Filter Tags */}
        <div className="mb-8 flex flex-wrap gap-3 justify-center">
          <span className="text-sm font-medium text-gray-400">Difficulties:</span>
          {difficulties.map((difficulty: string, index: number) => (
            <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" key={index} variant="secondary" className="text-xs">
              {difficulty}
            </span>
          ))}
        </div>

        {/* Patterns Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {categoryPatterns.map((pattern: any, index: number) => (
            <PatternCard 
              key={pattern.slug || index}
              pattern={{
                slug: pattern.slug || `pattern-${index}`,
                title: pattern.title || 'Untitled Pattern',
                description: pattern.description || 'No description available',
                language: pattern.language || 'javascript',
                difficulty: pattern.difficulty || 'intermediate',
                accuracy: pattern.accuracy || 95,
                tags: Array.isArray(pattern.tags) ? pattern.tags : []
              }}
            />
          ))}
        </div>

        {/* Related Categories */}
        <div className="border-t pt-12">
          <h2 className="text-2xl font-bold mb-8 text-center">Related Categories</h2>
          
          <div className="flex flex-wrap gap-3 justify-center">
            {['validation', 'security', 'forms', 'general', 'email'].map((cat) => (
              cat !== params.slug && (
                <Link
                  key={cat}
                  href={`/category/${cat}`}
                  className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors text-sm"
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