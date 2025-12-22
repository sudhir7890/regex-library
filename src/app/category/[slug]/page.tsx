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
    .sort((a: any, b: any) => {
      // Sort by accuracy first, then by views for better pattern discovery
      const accuracyDiff = (b.accuracy || 85) - (a.accuracy || 85);
      if (accuracyDiff !== 0) return accuracyDiff;
      return (b.analytics?.views || 0) - (a.analytics?.views || 0);
    })
    .slice(0, 500); // Increased limit to show many more patterns per category

  if (categoryPatterns.length === 0) {
    notFound();
  }

  const categoryName = params.slug.replace(/-/g, ' ');
  const categoryTitle = categoryName.charAt(0).toUpperCase() + categoryName.slice(1);
  const description = getCategoryDescription(params.slug);

  const difficulties = [...new Set(categoryPatterns.map((p: any) => p.difficulty || 'beginner'))] as string[];
  const languages = [...new Set(categoryPatterns.map((p: any) => p.language || 'javascript'))] as string[];

  // Get total pattern count for this category from all patterns
  const totalCategoryPatterns = allPatterns.filter((pattern: any) => 
    (pattern.category || 'general') === params.slug
  ).length;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Breadcrumbs */}
        <nav className="text-sm text-muted-foreground mb-8">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/categories" className="hover:text-primary">Categories</Link>
          <span className="mx-2">/</span>
          <span className="text-card-foreground">{categoryTitle}</span>
        </nav>

        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium bg-primary text-primary-foreground mb-4">
            {totalCategoryPatterns.toLocaleString()} patterns total
            {categoryPatterns.length < totalCategoryPatterns && ` (showing top ${categoryPatterns.length})`}
          </span>
          
          <h1 className="text-4xl font-bold mb-6 text-card-foreground">
            {categoryTitle} Regex Patterns
          </h1>
          
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            {description}
          </p>

          {/* Category Stats */}
          <div className="flex justify-center gap-8 mb-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{totalCategoryPatterns.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Total Patterns</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{difficulties.length}</div>
              <div className="text-sm text-muted-foreground">Difficulties</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{languages.length}</div>
              <div className="text-sm text-muted-foreground">Languages</div>
            </div>
          </div>
        </div>

        {/* Filter Tags */}
        <div className="mb-8 flex flex-wrap gap-3 justify-center">
          <span className="text-sm font-medium text-muted-foreground">Difficulties:</span>
          {difficulties.map((difficulty: string, index: number) => (
            <span key={index} className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-muted text-muted-foreground">
              {difficulty}
            </span>
          ))}
        </div>

        {/* Pattern Count Information */}
        {categoryPatterns.length < totalCategoryPatterns && (
          <div className="mb-6 text-center">
            <div className="inline-flex items-center px-4 py-2 bg-blue-50 border border-blue-200 rounded-md text-sm text-blue-800 dark:bg-blue-900/20 dark:border-blue-700 dark:text-blue-300">
              <span>Showing {categoryPatterns.length} of {totalCategoryPatterns.toLocaleString()} patterns (sorted by accuracy and popularity)</span>
            </div>
          </div>
        )}

        {/* Patterns Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {categoryPatterns.map((pattern: any, index: number) => (
            <Link key={index} href={`/${pattern.slug}`} className="block">
              <div className="bg-card border border-border rounded-lg p-6 hover:bg-muted transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-semibold text-card-foreground">{pattern.title}</h3>
                  {pattern.accuracy >= 95 && (
                    <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                      Verified
                    </span>
                  )}
                </div>
                <p className="text-muted-foreground text-sm mb-3">{pattern.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded">
                    {pattern.difficulty || 'beginner'}
                  </span>
                  <div className="flex items-center gap-2">
                    {pattern.accuracy && (
                      <span className="text-xs text-muted-foreground">
                        {pattern.accuracy}% accuracy
                      </span>
                    )}
                    <span className="text-xs text-muted-foreground">
                      {(pattern.analytics?.views || 0).toLocaleString()} views
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Related Categories */}
        <div className="border-t border-border pt-12">
          <h2 className="text-2xl font-bold mb-8 text-center text-card-foreground">Related Categories</h2>
          
          <div className="flex flex-wrap gap-3 justify-center">
            {['email', 'password', 'financial', 'phone', 'security', 'url', 'date', 'network'].map((cat) => (
              cat !== params.slug && (
                <Link 
                  key={cat}
                  href={`/category/${cat}`}
                  className="px-4 py-2 bg-card border border-border hover:bg-muted rounded-lg transition-colors text-sm text-card-foreground"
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