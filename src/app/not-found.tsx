import Link from 'next/link';
import { SearchBar } from './components/SearchBar';

export default function NotFound() {
  // Sample of popular/deployed patterns to suggest
  const suggestedPatterns = [
    { slug: 'access-token-check-security', title: 'Access Token Security Validation' },
    { slug: 'email-validation-basic', title: 'Email Validation Basic' },
    { slug: 'phone-number-validation', title: 'Phone Number Validation' },
    { slug: 'url-validation', title: 'URL Validation' },
    { slug: 'password-strength', title: 'Password Strength Check' },
    { slug: 'api-key-validation', title: 'API Key Validation' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="text-center mb-12">
          <div className="text-6xl mb-6">🔍</div>
          <h1 className="text-4xl font-bold mb-4">Pattern Not Deployed</h1>
          <p className="text-xl text-muted-foreground mb-6 max-w-2xl mx-auto">
            This pattern exists in our library but isn't included in the current static deployment. 
            We're working with platform constraints while serving 9,400+ patterns.
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8 text-left max-w-2xl mx-auto">
            <h3 className="font-semibold text-blue-900 mb-2">What happened?</h3>
            <p className="text-blue-800 text-sm">
              Due to Cloudflare Pages' 20,000 file limit, we deploy a curated subset of our 38,531+ patterns. 
              This pattern exists but wasn't included in the current deployment batch.
            </p>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-4 text-center">Search for Available Patterns</h2>
          <SearchBar />
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-center">Try These Popular Patterns</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {suggestedPatterns.map((pattern) => (
              <Link
                key={pattern.slug}
                href={`/${pattern.slug}`}
                className="block p-4 border border-border rounded-lg hover:border-primary/50 hover:shadow-md transition-all bg-card"
              >
                <h3 className="font-medium text-primary hover:underline">
                  {pattern.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  /{pattern.slug}
                </p>
              </Link>
            ))}
          </div>
        </div>

        <div className="text-center space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" asChild>
              <Link href="/patterns">
                Browse All Available Patterns
              </Link>
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" variant="outline" asChild>
              <Link href="/categories">
                Browse by Category
              </Link>
            </button>
          </div>
          <div className="pt-4">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" variant="ghost" asChild>
              <Link href="/">
                ← Back to Homepage
              </Link>
            </button>
          </div>
        </div>

        <div className="mt-16 p-6 bg-muted rounded-lg">
          <h3 className="font-semibold mb-3">Need this specific pattern?</h3>
          <p className="text-muted-foreground text-sm mb-4">
            We're continuously expanding our deployed patterns. This pattern may be included in future deployments,
            or you can check our GitHub repository for the pattern file.
          </p>
          <div className="flex flex-wrap gap-2">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" size="sm" variant="outline" asChild>
              <Link href="/categories">Browse Categories</Link>
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" size="sm" variant="outline" asChild>
              <Link href="/guides">View Guides</Link>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}