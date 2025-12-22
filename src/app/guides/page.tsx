import Link from 'next/link';

export const metadata = {
  title: 'Regex Pattern Guides - RegexLibrary',
  description: 'Comprehensive guides for regex patterns including email validation, security patterns, log monitoring, and more.',
};

export default function GuidesPage() {
  const guides = [
    {
      slug: 'email-validation-complete-guide',
      title: 'Complete Email Validation Guide',
      description: 'Master email validation with comprehensive regex patterns covering RFC compliance, performance, and security. Includes 6,255+ patterns and real-world examples.',
      category: 'Validation',
      readTime: 15,
      difficulty: 'Intermediate',
      tags: ['email', 'validation', 'rfc5322', 'security'],
      patternCount: '6,255+'
    },
    {
      slug: 'security-regex-patterns',
      title: 'Security Regex Patterns',
      description: 'Essential regex patterns for security validation including passwords, tokens, and input sanitization. Covers 25,000+ security patterns with OWASP compliance.',
      category: 'Security',
      readTime: 20,
      difficulty: 'Advanced', 
      tags: ['security', 'validation', 'passwords', 'sanitization'],
      patternCount: '25,000+'
    },
    {
      slug: 'log-monitoring-patterns',
      title: 'Log Monitoring & Analysis Patterns',
      description: 'Comprehensive regex patterns for parsing and analyzing log files from web servers, applications, and system logs. Includes 560+ specialized patterns.',
      category: 'Monitoring',
      readTime: 25,
      difficulty: 'Advanced',
      tags: ['logs', 'monitoring', 'analysis', 'debugging'],
      patternCount: '560+'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium bg-primary/10 text-primary mb-4">
            📚 {guides.length} Comprehensive Guides Available
          </span>
          <h1 className="text-4xl font-bold text-card-foreground mb-6">
            Regex Pattern Guides
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Master regex patterns with our comprehensive guides covering real-world use cases, best practices, and advanced techniques.
            Over 31,000+ patterns covered across all guides.
          </p>
        </div>

        {/* All Guides */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-card-foreground mb-8">Complete Guide Collection</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {guides.map((guide, index) => (
              <div key={index} className="bg-card border border-border rounded-lg shadow-sm p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-2 mb-4">
                  <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-primary/10 text-primary">
                    {guide.category}
                  </span>
                  <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-muted text-muted-foreground">
                    {guide.difficulty}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {guide.readTime} min read
                  </span>
                </div>
                
                <h3 className="text-xl font-semibold text-card-foreground mb-3">{guide.title}</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {guide.description}
                </p>
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium text-primary">
                    {guide.patternCount} patterns
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {guide.tags.slice(0, 2).map((tag, tagIndex) => (
                      <span key={tagIndex} className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                <Link 
                  href={`/guides/${guide.slug}`} 
                  className="inline-flex items-center text-primary hover:text-primary/80 font-medium"
                >
                  Read Complete Guide →
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Browse Patterns CTA */}
        <section className="text-center bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 rounded-2xl border border-border p-8">
          <h2 className="text-2xl font-bold text-card-foreground mb-6">Ready to Explore Patterns?</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Put your knowledge to use with our extensive pattern library. Search, browse, and implement production-ready regex patterns.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/patterns"
              className="bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors"
            >
              Browse All Patterns
            </Link>
            <Link
              href="/search"
              className="bg-card border border-border text-card-foreground px-6 py-3 rounded-lg hover:bg-muted transition-colors"
            >
              Search Patterns
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}