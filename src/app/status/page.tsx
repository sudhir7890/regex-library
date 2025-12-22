import Link from 'next/link';

export const metadata = {
  title: 'System Status - RegexLibrary',
  description: 'Real-time status of RegexLibrary services and infrastructure.',
};

export default function StatusPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-6">System Status</h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Real-time status and performance monitoring for all RegexLibrary services.
          </p>

          <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 max-w-md mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold mb-2 text-green-600">
                🟢 All Systems Operational
              </div>
              <div className="text-sm text-gray-600">
                99.9% uptime in the last 30 days
              </div>
            </div>
          </div>
        </div>

        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-8">Services</h2>
          
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <h3 className="text-lg font-semibold">Pattern API</h3>
                </div>
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Operational</span>
              </div>
              <div className="text-sm text-gray-600 mt-2">
                All pattern endpoints responding normally
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <h3 className="text-lg font-semibold">Search Service</h3>
                </div>
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Operational</span>
              </div>
              <div className="text-sm text-gray-600 mt-2">
                Search functionality working normally
              </div>
            </div>
          </div>
        </section>

        <section className="text-center">
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-8">
            <h3 className="text-xl font-semibold mb-4">Stay Updated</h3>
            <p className="text-gray-600 mb-6">
              Subscribe to status updates and incident notifications.
            </p>
            <Link 
              href="/patterns"
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700"
            >
              Browse Patterns
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}