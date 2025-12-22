import Link from 'next/link';

export const metadata = {
  title: 'About RegexLibrary - Production-Ready Regex Patterns',
  description: 'Learn about RegexLibrary, our mission to provide developers with battle-tested regex patterns, and how we ensure quality and performance.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-16">
          <H1 className="mb-6">
            About RegexLibrary
          </H1>
          
          <Lead className="mb-8 max-w-2xl mx-auto">
            We provide developers with production-ready regex patterns that are 
            battle-tested, documented, and optimized for real-world applications.
          </Lead>
        </div>

        {/* Mission Section */}
        <section className="mb-16">
          <H2 className="mb-6">Our Mission</H2>
          <div className="prose prose-lg max-w-none text-muted-foreground">
            <p className="mb-6">
              Regular expressions are powerful but can be complex and error-prone. RegexLibrary 
              was created to solve this problem by providing a comprehensive collection of 
              tested, documented, and optimized regex patterns for common use cases.
            </p>
            <p className="mb-6">
              Every pattern in our library has been thoroughly tested against edge cases, 
              performance benchmarked, and validated by the developer community. We believe 
              in saving developers time while ensuring reliability and security.
            </p>
          </div>
        </section>

        {/* Features Grid */}
        <section className="mb-16">
          <H2 className="mb-8">What Makes Us Different</H2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
              <div className="mb-4">
                <span className="text-2xl">🧪</span>
                <h3 className="font-semibold text-lg mt-2">Battle-Tested</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                Every pattern is tested against thousands of real-world examples 
                and edge cases to ensure reliability in production environments.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
              <div className="mb-4">
                <span className="text-2xl">📚</span>
                <h3 className="font-semibold text-lg mt-2">Well Documented</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                Comprehensive documentation with examples, explanations, and 
                usage guidelines for each pattern.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
              <div className="mb-4">
                <span className="text-2xl">⚡</span>
                <h3 className="font-semibold text-lg mt-2">Performance Optimized</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                All patterns are benchmarked and optimized for performance, 
                with alternatives provided for different use cases.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
              <div className="mb-4">
                <span className="text-2xl">🔒</span>
                <h3 className="font-semibold text-lg mt-2">Security First</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                Security considerations are built into our patterns, helping 
                prevent common vulnerabilities like ReDoS attacks.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
              <div className="mb-4">
                <span className="text-2xl">🌍</span>
                <h3 className="font-semibold text-lg mt-2">Multi-Language</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                Patterns are provided with implementations for popular 
                programming languages including JavaScript, Python, and Java.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
              <div className="mb-4">
                <span className="text-2xl">📊</span>
                <h3 className="font-semibold text-lg mt-2">Accuracy Metrics</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                Each pattern includes accuracy ratings and performance metrics 
                to help you choose the right solution for your needs.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="mb-16">
          <H2 className="mb-8">By The Numbers</H2>
          
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-sm text-muted-foreground">Regex Patterns</div>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">10+</div>
              <div className="text-sm text-muted-foreground">Categories</div>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">95%+</div>
              <div className="text-sm text-muted-foreground">Avg Accuracy</div>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">1000+</div>
              <div className="text-sm text-muted-foreground">Test Cases</div>
            </div>
          </div>
        </section>

        {/* Quality Process */}
        <section className="mb-16">
          <H2 className="mb-8">Our Quality Process</H2>
          
          <div className="space-y-6">
            <div className="flex gap-4">
              <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="outline" className="shrink-0 mt-1">1</span>
              <div>
                <h3 className="font-semibold mb-2">Pattern Creation</h3>
                <p className="text-muted-foreground text-sm">
                  Patterns are created based on real-world requirements and industry standards.
                </p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="outline" className="shrink-0 mt-1">2</span>
              <div>
                <h3 className="font-semibold mb-2">Extensive Testing</h3>
                <p className="text-muted-foreground text-sm">
                  Each pattern is tested against hundreds of positive and negative test cases.
                </p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="outline" className="shrink-0 mt-1">3</span>
              <div>
                <h3 className="font-semibold mb-2">Performance Analysis</h3>
                <p className="text-muted-foreground text-sm">
                  Patterns are benchmarked for performance and checked for potential ReDoS vulnerabilities.
                </p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="outline" className="shrink-0 mt-1">4</span>
              <div>
                <h3 className="font-semibold mb-2">Community Review</h3>
                <p className="text-muted-foreground text-sm">
                  Patterns undergo peer review and community feedback before publication.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Part of DevTools Network */}
        <section className="mb-16">
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-8 bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5">
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-4">Part of DevTools Network</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                RegexLibrary is part of the DevTools Network, a comprehensive suite of 
                developer tools designed to accelerate development and improve code quality.
              </p>
              
              <div className="flex flex-wrap justify-center gap-3 mb-6">
                {['API Compass', 'Error Graph', 'CLI Vault', 'Config Vault', 'SQL Query Hub'].map((tool) => (
                  <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" key={tool} variant="secondary" className="px-3 py-1">
                    {tool}
                  </span>
                ))}
              </div>
              
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" variant="outline" asChild>
                <Link href="/">
                  Explore More Tools →
                </Link>
              </button>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="text-center">
          <H2 className="mb-6">Get In Touch</H2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Have suggestions for new patterns or improvements? We'd love to hear from you.
            Join our community and help us build better tools for developers.
          </p>
          
          <div className="flex justify-center gap-4">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" asChild>
              <Link href="/patterns">
                Browse Patterns
              </Link>
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" variant="outline" asChild>
              <Link href="/guides">
                Read Guides
              </Link>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}