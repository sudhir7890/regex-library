import Link from 'next/link';

export const metadata = {
  title: 'Regex Pattern Guides - RegexLibrary',
  description: 'Comprehensive guides for regex patterns including email validation, security patterns, log monitoring, and more.',
};

export default function GuidesPage() {
  return (
    <div className="min-h-screen bg-gray-900">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-6">
            Regex Pattern Guides
          </h1>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Master regex patterns with our comprehensive guides covering real-world use cases, best practices, and advanced techniques.
          </p>
        </div>

        {/* Featured Guides */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-8">Featured Guides</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-white mb-4">Email Validation</h3>
              <p className="text-gray-300 mb-4">
                Complete guide to email validation patterns covering RFC compliance, performance optimization, and security considerations.
              </p>
              <Link href="/guides/email-validation-complete-guide" className="text-green-400 hover:text-green-300">
                Read Guide →
              </Link>
            </div>

            <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-white mb-4">Security Patterns</h3>
              <p className="text-gray-300 mb-4">
                Essential regex patterns for security validation including passwords, tokens, and input sanitization.
              </p>
              <Link href="/guides/security-regex-patterns" className="text-green-400 hover:text-green-300">
                Read Guide →
              </Link>
            </div>
          </div>
        </section>

        {/* Browse Patterns CTA */}
        <section className="text-center">
          <h2 className="text-2xl font-bold text-white mb-6">Ready to Explore Patterns?</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/patterns"
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
            >
              Browse All Patterns
            </Link>
            <Link
              href="/search"
              className="bg-gray-700 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition-colors"
            >
              Search Patterns
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}