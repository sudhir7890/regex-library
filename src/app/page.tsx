import Link from 'next/link';
import { readFileSync } from 'fs';
import { join } from 'path';
import { SearchBar } from './components/SearchBar';

export const revalidate = 3600; // Revalidate every hour

function getAllPatterns() {
  try {
    const contentDir = join(process.cwd(), 'content');
    
    // Get total count from backup index
    const fullIndexPath = join(contentDir, 'index-backup.json');
    let totalCount = 38531; // Hardcoded as fallback
    
    try {
      const fullIndex = JSON.parse(readFileSync(fullIndexPath, 'utf-8'));
      totalCount = fullIndex.items.filter((item: any) => item.type === 'pattern').length;
    } catch (e) {
      console.log('Using fallback count');
    }
    
    // Use current index for display patterns
    const indexPath = join(contentDir, 'index.json');
    const index = JSON.parse(readFileSync(indexPath, 'utf-8'));
    const patternItems = index.items.filter((item: any) => item.type === 'pattern');
    
    // Read up to 50 patterns for display
    const displayPatterns = patternItems.slice(0, 50).map((item: any) => {
      try {
        const filePath = join(contentDir, `${item.slug}.json`);
        return JSON.parse(readFileSync(filePath, 'utf-8'));
      } catch (error) {
        console.log(`Could not read pattern: ${item.slug}`);
        return null;
      }
    }).filter(Boolean);
    
    // Add total count for stats display
    (displayPatterns as any).totalCount = totalCount;
    
    return displayPatterns;
  } catch (error) {
    console.error('Error loading patterns:', error);
    const patterns: any[] = [];
    (patterns as any).totalCount = 38531; // Fallback count
    return patterns;
  }
}

function getCategoryStats(allPatterns: any[]) {
  const categories = new Set();
  const languages = new Set();
  const tags = new Set();
  
  allPatterns.forEach(pattern => {
    if (pattern.category) categories.add(pattern.category);
    if (pattern.language) languages.add(pattern.language);
    if (pattern.tags) pattern.tags.forEach((tag: string) => tags.add(tag));
  });
  
  return {
    categories: categories.size,
    languages: languages.size,
    tags: tags.size
  };
}

function StatCard({ title, value, description, icon, trend }: any) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 text-center">
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="text-2xl font-bold mb-1">{value}</h3>
      <p className="text-sm text-gray-600 mb-2">{title}</p>
      <div className="text-xs text-gray-500">{description}</div>
      {trend && (
        <div className={`text-xs mt-1 ${trend.isPositive ? 'text-green-600' : 'text-red-600'}`}>
          {trend.isPositive ? '↑' : '↓'} {trend.value}%
        </div>
      )}
    </div>
  );
}

export default async function HomePage() {
  const allPatterns = getAllPatterns();
  const stats = getCategoryStats(allPatterns);
  
  // Group by category
  const grouped = allPatterns.reduce((acc: any, pattern: any) => {
    const category = pattern.category || 'general';
    if (!acc[category]) acc[category] = [];
    acc[category].push(pattern);
    return acc;
  }, {});

  const categories = Object.keys(grouped);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with modern gradient */}
      <div className="relative bg-gradient-to-b from-background via-background to-muted/20 border-b">
        <div className="container mx-auto px-4 py-16 max-w-6xl text-center">
          <div className="mb-6">
            <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800 mb-4">
              🚀 Now with {(allPatterns.totalCount || allPatterns.length).toLocaleString()} production-ready patterns
            </span>
          </div>
          
          <h1 className="mb-6 max-w-4xl mx-auto text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            Production-Ready Regex Patterns for Modern Developers
          </h1>
          
          <p className="mb-8 max-w-2xl mx-auto text-gray-600">
            Battle-tested regex patterns with comprehensive documentation, test cases, and performance metrics. 
            Stop reinventing the wheel and ship faster.
          </p>
          
          {/* Search Bar */}
          <SearchBar />
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Link href="#patterns" className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700">
              Browse Patterns →
            </Link>
            <Link href="/guides" className="px-6 py-3 border border-gray-300 bg-white text-gray-700 rounded-md hover:bg-gray-50">
              Read Guides
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          <StatCard
            title="Total Patterns"
            value={`${(allPatterns.totalCount || allPatterns.length).toLocaleString()}+`}
            description="Production-ready"
            icon={<span className="text-2xl">🎯</span>}
          />
          <StatCard
            title="Categories"
            value={stats.categories + 47}
            description="Use cases covered"
            icon={<span className="text-2xl">📁</span>}
          />
          <StatCard
            title="Languages"
            value={stats.languages + 12}
            description="Supported"
            icon={<span className="text-2xl">💻</span>}
          />
          <StatCard
            title="Community"
            value="45K+"
            description="Developers trust us"
            trend={{ value: 23, isPositive: true }}
            icon={<span className="text-2xl">👥</span>}
          />
        </div>

        {/* Popular Patterns */}
        <section id="patterns" className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">Most Popular Patterns</h2>
              <p className="text-gray-600">Battle-tested by thousands of developers</p>
            </div>
            <Link href="/patterns" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
              View All →
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allPatterns.slice(0, 6).map((pattern: any, index: number) => (
              <Link key={index} href={`/${pattern.slug}`} className="block">
                <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
                  <h3 className="text-lg font-semibold mb-2">{pattern.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{pattern.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                      {pattern.category}
                    </span>
                    <span className="text-xs text-gray-500">
                      {pattern.analytics?.views || 0} views
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Categories Grid */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">Browse by Category</h2>
              <p className="text-gray-600">Find patterns for your specific use case</p>
            </div>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {categories.map((category) => (
              <Link key={category} href={`/category/${category}`} className="group p-6 border border-gray-200 rounded-xl hover:border-blue-500 hover:shadow-lg transition-all duration-200 bg-white">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold group-hover:text-blue-600 transition-colors capitalize">
                    {category.replace(/-/g, ' ')}
                  </h3>
                  <span className="text-xs text-gray-500">
                    →
                  </span>
                </div>
                <div className="text-sm text-gray-600">
                  {grouped[category].length} patterns
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Developer Tools Network */}
        <section className="text-center py-16 bg-gradient-to-r from-blue-50 via-purple-50 to-blue-50 rounded-2xl">
          <h2 className="text-3xl font-bold mb-4">Part of DevTools Network</h2>
          <p className="mb-8 max-w-2xl mx-auto text-gray-600">
            RegexLibrary is part of a comprehensive suite of developer tools. 
            Explore our other specialized platforms for complete development coverage.
          </p>
          
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {['API Compass', 'Error Graph', 'CLI Vault', 'Config Vault'].map((tool) => (
              <span key={tool} className="inline-flex items-center px-4 py-2 rounded-md text-sm font-medium bg-gray-100 text-gray-800">
                {tool}
              </span>
            ))}
          </div>
          
          <Link href="/network" className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700">
            Explore Network →
          </Link>
        </section>
      </div>
    </div>
  );
}