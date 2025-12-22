import Link from 'next/link';
import { readFileSync } from 'fs';
import { join } from 'path';

export const metadata = {
  title: 'Pattern Categories - RegexLibrary',
  description: 'Browse regex patterns organized by categories like validation, security, forms, and more.',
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

function getCategoryData(patterns: any[]) {
  const categoryMap = patterns.reduce((acc: any, pattern: any) => {
    const category = pattern.category || 'general';
    if (!acc[category]) {
      acc[category] = {
        name: category,
        count: 0,
        patterns: [],
        description: getCategoryDescription(category),
        icon: getCategoryIcon(category)
      };
    }
    acc[category].count++;
    acc[category].patterns.push(pattern);
    return acc;
  }, {});

  return Object.values(categoryMap);
}

function getCategoryDescription(category: string): string {
  const descriptions: { [key: string]: string } = {
    email: 'Email address validation and parsing patterns',
    validation: 'Input validation patterns for forms and user data',
    forms: 'Common form field validation patterns',
    security: 'Security-focused patterns for sanitization and validation',
    'user-input': 'User input validation and sanitization patterns',
    rfc5322: 'RFC 5322 compliant patterns for email validation',
    general: 'General purpose regex patterns for common use cases',
    payment: 'Payment processing and credit card validation patterns',
    web: 'Web development patterns for URLs, HTML, and CSS',
    formatting: 'Data formatting and parsing patterns'
  };
  return descriptions[category] || 'Collection of specialized regex patterns';
}

function getCategoryIcon(category: string): string {
  const icons: { [key: string]: string } = {
    email: '📧',
    validation: '✅',
    forms: '📝',
    security: '🔒',
    'user-input': '⌨️',
    rfc5322: '📋',
    general: '🔧',
    payment: '💳',
    web: '🌐',
    formatting: '📄'
  };
  return icons[category] || '📂';
}

export default async function CategoriesPage() {
  const patterns = getAllPatterns();
  const categories = getCategoryData(patterns);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <H1 className="mb-6">
            Pattern Categories
          </H1>
          
          <Lead className="mb-8 max-w-2xl mx-auto">
            Explore regex patterns organized by use case and domain. 
            Find exactly what you need for your specific requirements.
          </Lead>
        </div>

        {/* Categories Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category: any) => (
            <Link
              key={category.name}
              href={`/category/${category.name}`}
              className="group block"
            >
              <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 h-full hover:shadow-lg transition-all duration-200 hover:border-primary/50">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{category.icon}</span>
                  <h3 className="font-semibold text-lg group-hover:text-primary transition-colors capitalize">
                    {category.name.replace(/-/g, ' ')}
                  </h3>
                </div>
                
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                  {category.description}
                </p>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-primary">
                    {category.count} patterns
                  </span>
                  <span className="text-muted-foreground group-hover:text-primary transition-colors">
                    →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Popular Categories */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-8 text-center">Most Popular Categories</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {categories
              .sort((a: any, b: any) => b.count - a.count)
              .slice(0, 4)
              .map((category: any) => (
                <Link
                  key={category.name}
                  href={`/category/${category.name}`}
                  className="group block"
                >
                  <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 hover:shadow-lg transition-all duration-200">
                    <div className="flex items-start gap-4">
                      <span className="text-3xl">{category.icon}</span>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors capitalize">
                          {category.name.replace(/-/g, ' ')}
                        </h3>
                        <p className="text-muted-foreground text-sm mb-3">
                          {category.description}
                        </p>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="font-medium text-primary">
                            {category.count} patterns
                          </span>
                          <span className="text-muted-foreground">
                            View examples →
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}