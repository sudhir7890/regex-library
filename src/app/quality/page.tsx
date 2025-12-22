import Link from 'next/link';

export const metadata = {
  title: 'Quality & Validation - RegexLibrary',
  description: 'Learn about our quality assurance process for regex patterns including validation, testing, and verification.',
};

export default function QualityPage() {
  const stats = {
    totalPatterns: 42000,
    verifiedPatterns: 38000,
    testCases: 150000,
    avgAccuracy: 97.8
  };

  const verificationRate = Math.round((stats.verifiedPatterns / stats.totalPatterns) * 100);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-6 text-gray-900">Quality & Validation</h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Every pattern in RegexLibrary undergoes rigorous testing and validation to ensure reliability and performance.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">{verificationRate}%</div>
            <div className="text-sm text-gray-600">Verified Patterns</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">{stats.avgAccuracy}%</div>
            <div className="text-sm text-gray-600">Avg Accuracy</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">{(stats.testCases / 1000).toFixed(0)}K</div>
            <div className="text-sm text-gray-600">Test Cases</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">24/7</div>
            <div className="text-sm text-gray-600">Monitoring</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-xl font-semibold mb-4 text-gray-900">Testing Process</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm font-bold">1</span>
                <div>
                  <h4 className="font-medium text-gray-900">Automated Testing</h4>
                  <p className="text-sm text-gray-600">Every pattern runs against thousands of test cases automatically.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm font-bold">2</span>
                <div>
                  <h4 className="font-medium text-gray-900">Performance Analysis</h4>
                  <p className="text-sm text-gray-600">Patterns are benchmarked for speed and memory usage.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm font-bold">3</span>
                <div>
                  <h4 className="font-medium text-gray-900">Security Validation</h4>
                  <p className="text-sm text-gray-600">ReDoS vulnerability scanning and security analysis.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-xl font-semibold mb-4 text-gray-900">Quality Metrics</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Pattern Accuracy</span>
                  <span className="font-medium">{stats.avgAccuracy}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: `${stats.avgAccuracy}%` }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Test Coverage</span>
                  <span className="font-medium">99.2%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '99.2%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Performance Score</span>
                  <span className="font-medium">94.7%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: '94.7%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
          <h3 className="text-xl font-semibold mb-4 text-gray-900">Quality Assurance</h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Our patterns undergo continuous validation to ensure they meet the highest standards for production use.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/patterns" className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
              Browse Patterns
            </Link>
            <Link href="/guides" className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50">
              Read Guidelines
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}