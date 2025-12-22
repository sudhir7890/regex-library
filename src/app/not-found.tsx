import Link from 'next/link';

export default function NotFound() {
  const suggestedPatterns = [
    { slug: 'email-validation-basic', title: 'Email Validation Basic' },
    { slug: 'phone-number-validation', title: 'Phone Number Validation' },
    { slug: 'url-validation', title: 'URL Validation' },
    { slug: 'password-strength', title: 'Password Strength Check' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="text-center mb-12">
          <div className="text-6xl mb-6">🔍</div>
          <h1 className="text-4xl font-bold mb-4 text-gray-900">Pattern Not Found</h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            The regex pattern you're looking for might not be deployed yet, or the URL might be incorrect.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
            <h3 className="text-lg font-semibold mb-4 text-gray-900">Try These Instead</h3>
            <div className="space-y-2">
              {suggestedPatterns.map((pattern) => (
                <Link
                  key={pattern.slug}
                  href={`/${pattern.slug}`}
                  className="block p-2 text-blue-600 hover:bg-blue-50 rounded"
                >
                  {pattern.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
            <h3 className="text-lg font-semibold mb-4 text-gray-900">Quick Actions</h3>
            <div className="space-y-3">
              <Link href="/" className="block w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                Browse All Patterns
              </Link>
              <Link href="/categories" className="block w-full px-4 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50">
                View Categories
              </Link>
              <Link href="/search" className="block w-full px-4 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50">
                Search Patterns
              </Link>
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="text-gray-600 mb-4">Need a specific pattern that doesn't exist?</p>
          <Link href="/contribute" className="text-blue-600 hover:underline">
            Request a new pattern →
          </Link>
        </div>
      </div>
    </div>
  );
}