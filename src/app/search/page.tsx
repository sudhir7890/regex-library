import Link from 'next/link';

export const metadata = {
  title: 'Search Regex Patterns - RegexLibrary',
  description: 'Search through thousands of production-ready regex patterns with advanced filtering options.',
};

export default function SearchPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-6 text-gray-900">Search Patterns</h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Search through thousands of production-ready regex patterns with advanced filtering.
          </p>
        </div>

        <div className="max-w-2xl mx-auto mb-12">
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <input
              type="text"
              placeholder="Search for email validation, phone numbers, URLs..."
              className="w-full px-4 py-3 text-lg border-0 focus:outline-none focus:ring-0"
            />
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
              <div className="flex items-center gap-4 text-sm">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-gray-600">Verified only</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-gray-600">High accuracy</span>
                </label>
              </div>
              <button className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                Search
              </button>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-4">
              <h3 className="text-lg font-semibold mb-4 text-gray-900">Filters</h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Category</h4>
                  <div className="space-y-2">
                    {['Email', 'Phone', 'URL', 'Security', 'Validation'].map((category) => (
                      <label key={category} className="flex items-center gap-2 text-sm">
                        <input type="checkbox" className="rounded" />
                        <span className="text-gray-600">{category}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Language</h4>
                  <div className="space-y-2">
                    {['JavaScript', 'Python', 'Java', 'PHP'].map((language) => (
                      <label key={language} className="flex items-center gap-2 text-sm">
                        <input type="checkbox" className="rounded" />
                        <span className="text-gray-600">{language}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Difficulty</h4>
                  <div className="space-y-2">
                    {['Beginner', 'Intermediate', 'Advanced'].map((difficulty) => (
                      <label key={difficulty} className="flex items-center gap-2 text-sm">
                        <input type="checkbox" className="rounded" />
                        <span className="text-gray-600">{difficulty}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="text-gray-600 text-sm mb-4">
              Found 0 patterns matching your search
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900">Start Your Search</h3>
              <p className="text-gray-600 mb-6">
                Enter keywords, pattern types, or use cases to find the perfect regex pattern for your needs.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-w-md mx-auto">
                {[
                  'Email validation',
                  'Phone numbers', 
                  'URL validation',
                  'Credit cards',
                  'Passwords',
                  'IP addresses'
                ].map((example) => (
                  <button 
                    key={example}
                    className="px-3 py-2 text-xs bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
                  >
                    {example}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}