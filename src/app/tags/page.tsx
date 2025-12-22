import Link from 'next/link';

export const metadata = {
  title: 'Pattern Tags - RegexLibrary',
  description: 'Browse regex patterns by tags and keywords to find exactly what you need.',
};

export default function TagsPage() {
  const popularTags = [
    { name: 'email', count: 15420, description: 'Email validation patterns' },
    { name: 'validation', count: 12800, description: 'Input validation patterns' },
    { name: 'security', count: 8900, description: 'Security-focused patterns' },
    { name: 'phone', count: 7200, description: 'Phone number patterns' },
    { name: 'url', count: 6500, description: 'URL validation patterns' },
    { name: 'javascript', count: 5800, description: 'JavaScript implementations' },
    { name: 'forms', count: 4200, description: 'Form validation patterns' },
    { name: 'api', count: 3800, description: 'API-related patterns' }
  ];

  const allTags = [
    'email', 'validation', 'security', 'phone', 'url', 'javascript', 'forms', 'api',
    'password', 'credit-card', 'date', 'time', 'number', 'text', 'color', 'css',
    'html', 'json', 'xml', 'csv', 'markdown', 'regex', 'pattern', 'match'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-6 text-gray-900">Pattern Tags</h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Browse regex patterns by tags and keywords. Find exactly what you need for your specific use case.
          </p>
        </div>

        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-8 text-gray-900">Most Popular Tags</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularTags.map((tag) => (
              <Link
                key={tag.name}
                href={`/tags/${tag.name}`}
                className="group block bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600">
                    #{tag.name}
                  </h3>
                  <span className="text-xs text-gray-500">
                    {tag.count.toLocaleString()}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{tag.description}</p>
                <div className="mt-4 text-sm font-medium text-blue-600 group-hover:text-blue-700">
                  View patterns →
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-8 text-gray-900">All Tags</h2>
          
          <div className="bg-white rounded-lg border border-gray-200 p-8">
            <div className="flex flex-wrap gap-3">
              {allTags.map((tag) => (
                <Link
                  key={tag}
                  href={`/tags/${tag}`}
                  className="inline-flex items-center px-3 py-2 rounded-lg text-sm font-medium bg-gray-100 text-gray-800 hover:bg-blue-100 hover:text-blue-800 transition-colors"
                >
                  #{tag}
                </Link>
              ))}
            </div>
            
            <div className="mt-8 pt-6 border-t border-gray-200 text-center">
              <p className="text-gray-600 mb-4">
                Can't find the tag you're looking for?
              </p>
              <div className="flex justify-center gap-4">
                <Link href="/search" className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                  Search Patterns
                </Link>
                <Link href="/contribute" className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50">
                  Request Pattern
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}