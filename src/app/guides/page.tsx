// Simple Typography Components
const H1 = ({ children, className = "" }) => <h1 className={`text-3xl font-bold ${className}`}>{children}</h1>;
const H2 = ({ children, className = "" }) => <h2 className={`text-2xl font-bold ${className}`}>{children}</h2>;
const Lead = ({ children, className = "" }) => <p className={`text-lg text-gray-600 ${className}`}>{children}</p>;
const PatternCard = ({ pattern, index }) => (
  <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">
    <h3 className="text-lg font-semibold mb-2">{pattern.title}</h3>
    <p className="text-sm text-gray-600 mb-3">{pattern.description}</p>
    <div className="flex justify-between items-center">
      <span className="text-xs text-gray-500">{pattern.accuracy}% accuracy</span>
      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">{pattern.difficulty}</span>
    </div>
  </div>
);
const CodeBlock = ({ children, ...props }) => <pre className="bg-gray-100 p-4 rounded-lg text-sm">{children}</pre>;
const Breadcrumb = ({ items }) => (
  <nav className="text-sm text-gray-600">
    {items?.map((item, i) => (
      <span key={i}>
        {i > 0 && " / "}
        {item.href ? <a href={item.href} className="hover:text-blue-600">{item.name}</a> : item.name}
      </span>
    ))}
  </nav>
);

import Link from 'next/link';

export const metadata = {
  title: 'Regex Guides & Tutorials - RegexLibrary',
  description: 'Learn regex with our comprehensive guides covering patterns, best practices, performance optimization, and security.',
};

const guides = [
  // High-priority anchor guides for authority building
  {
    slug: 'email-validation-complete-guide',
    title: 'Email Validation Regex – Complete Guide (JS, Python, PHP, Java, C#)',
    description: 'Comprehensive multi-language email validation guide with RFC-compliant patterns, security considerations, and production-ready examples.',
    category: 'Validation',
    difficulty: 'Intermediate',
    readTime: '25 min',
    topics: ['Email Regex', 'RFC 5322', 'Multi-Language', 'Production Ready'],
    featured: true
  },
  {
    slug: 'security-regex-patterns',
    title: 'Security Regex Patterns to Prevent Injection and XSS',
    description: 'Essential regex patterns for input validation, sanitization, and protection against injection attacks and XSS vulnerabilities.',
    category: 'Security',
    difficulty: 'Advanced',
    readTime: '22 min',
    topics: ['Security', 'XSS Prevention', 'Injection Protection', 'Input Validation'],
    featured: true
  },
  {
    slug: 'access-token-api-key-validation',
    title: 'Access Token & API Key Validation with Regex – When to Use and When to Avoid',
    description: 'Learn when regex is appropriate for token validation, security implications, and best practices for API authentication patterns.',
    category: 'Security',
    difficulty: 'Advanced',
    readTime: '18 min',
    topics: ['API Security', 'Token Validation', 'Authentication', 'Best Practices'],
    featured: true
  },
  {
    slug: 'regex-logs-monitoring',
    title: 'Regex for Logs and Monitoring – Parse, Filter, and Alert',
    description: 'Master log parsing with regex patterns for monitoring, alerting, and extracting insights from application and system logs.',
    category: 'DevOps',
    difficulty: 'Intermediate',
    readTime: '20 min',
    topics: ['Log Parsing', 'Monitoring', 'DevOps', 'System Administration'],
    featured: true
  },
  {
    slug: 'regex-performance-safety',
    title: 'Regex Performance and Safety – Avoid Catastrophic Backtracking',
    description: 'Write safe, efficient regex patterns while avoiding performance pitfalls, ReDoS vulnerabilities, and catastrophic backtracking.',
    category: 'Performance',
    difficulty: 'Advanced',
    readTime: '24 min',
    topics: ['Performance', 'ReDoS Prevention', 'Backtracking', 'Optimization'],
    featured: true
  },
  // Supporting guides
  {
    slug: 'regex-fundamentals',
    title: 'Regex Fundamentals for Beginners',
    description: 'Start your regex journey with this comprehensive introduction covering basic syntax, common patterns, and practical examples.',
    category: 'Fundamentals',
    difficulty: 'Beginner',
    readTime: '12 min',
    topics: ['Basics', 'Syntax', 'Common Patterns']
  },
  {
    slug: 'testing-regex-patterns',
    title: 'Testing and Debugging Regex Patterns',
    description: 'Master the art of testing regex patterns with comprehensive test cases, debugging techniques, and validation strategies.',
    category: 'Testing',
    difficulty: 'Intermediate',
    readTime: '14 min',
    topics: ['Testing', 'Debugging', 'Validation']
  },
  {
    slug: 'cross-language-regex',
    title: 'Cross-Language Regex Implementation',
    description: 'Learn how to implement regex patterns across different programming languages and understand their unique features.',
    category: 'Implementation',
    difficulty: 'Intermediate',
    readTime: '16 min',
    topics: ['JavaScript', 'Python', 'Java', 'PHP']
  }
];

const quickTips = [
  {
    title: 'Use Non-Capturing Groups',
    description: 'Use (?:...) instead of (...) when you don\'t need to capture the matched text.',
    example: '(?:https?|ftp)://\\S+'
  },
  {
    title: 'Prefer Character Classes',
    description: 'Use [0-9] instead of \\d for better cross-platform compatibility.',
    example: '[0-9]{3}-[0-9]{3}-[0-9]{4}'
  },
  {
    title: 'Anchor Your Patterns',
    description: 'Use ^ and $ to ensure the entire string matches your pattern.',
    example: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$'
  },
  {
    title: 'Be Specific with Quantifiers',
    description: 'Use specific quantifiers like {2,10} instead of + when possible.',
    example: '^[A-Za-z]{2,50}$'
  }
];

export default function GuidesPage() {
  return (
    <div className="min-h-screen bg-gray-900">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <H1 className="mb-6">
            Regex Guides & Tutorials
          </H1>
          
          <Lead className="mb-8 max-w-2xl mx-auto">
            Master regular expressions with our comprehensive guides covering everything 
            from basics to advanced optimization and security best practices.
          </Lead>
        </div>

        {/* Featured Guides */}
        <section className="mb-16">
          <H2 className="mb-8">Featured Guides</H2>
          
          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            {guides.filter(guide => guide.featured).slice(0, 2).map((guide) => (
              <Link key={guide.slug} href={`/guides/${guide.slug}`} className="group block">
                <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 h-full hover:shadow-lg transition-all duration-200 hover:border-primary/50">
                  <div className="flex items-start justify-between mb-4">
                    <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="outline">{guide.category}</span>
                    <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="secondary" className="text-xs">
                      {guide.difficulty}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {guide.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4 line-clamp-3">
                    {guide.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {guide.topics.map((topic) => (
                      <span key={topic} className="text-xs px-2 py-1 bg-muted rounded">
                        {topic}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{guide.readTime} read</span>
                    <span className="group-hover:text-primary transition-colors">
                      Read Guide →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* All Guides Grid */}
        <section className="mb-16">
          <H2 className="mb-8">All Guides</H2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {guides.map((guide) => (
              <Link key={guide.slug} href={`/guides/${guide.slug}`} className="group block">
                <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 h-full hover:shadow-lg transition-all duration-200">
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="outline" className="text-xs">{guide.category}</span>
                    <span className="text-xs text-muted-foreground">{guide.readTime}</span>
                  </div>
                  
                  <h3 className="font-semibold mb-3 group-hover:text-primary transition-colors">
                    {guide.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {guide.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="secondary" className="text-xs">
                      {guide.difficulty}
                    </span>
                    <span className="text-sm text-muted-foreground group-hover:text-primary transition-colors">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Quick Tips */}
        <section className="mb-16">
          <H2 className="mb-8">Quick Tips</H2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {quickTips.map((tip, index) => (
              <Card key={index} className="p-6">
                <h3 className="font-semibold mb-3">{tip.title}</h3>
                <p className="text-muted-foreground text-sm mb-3">{tip.description}</p>
                <code className="text-xs bg-muted px-2 py-1 rounded font-mono">
                  {tip.example}
                </code>
              </div>
            ))}
          </div>
        </section>

        {/* Learning Path */}
        <section className="mb-16">
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-8 bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5">
            <div className="text-center">
              <H2 className="mb-6">Recommended Learning Path</H2>
              
              <div className="max-w-4xl mx-auto">
                <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-8">
                  <div className="flex flex-col items-center text-center p-4">
                    <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="outline" className="mb-2">Step 1</span>
                    <h3 className="font-medium mb-1">Fundamentals</h3>
                    <p className="text-sm text-muted-foreground">Learn basic syntax and common patterns</p>
                  </div>
                  
                  <div className="text-muted-foreground">→</div>
                  
                  <div className="flex flex-col items-center text-center p-4">
                    <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="outline" className="mb-2">Step 2</span>
                    <h3 className="font-medium mb-1">Practice</h3>
                    <p className="text-sm text-muted-foreground">Apply patterns to real-world problems</p>
                  </div>
                  
                  <div className="text-muted-foreground">→</div>
                  
                  <div className="flex flex-col items-center text-center p-4">
                    <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="outline" className="mb-2">Step 3</span>
                    <h3 className="font-medium mb-1">Advanced Topics</h3>
                    <p className="text-sm text-muted-foreground">Master performance and security</p>
                  </div>
                </div>
                
                <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" asChild>
                  <Link href="/guides/regex-fundamentals">
                    Start Learning →
                  </Link>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Browse Patterns CTA */}
        <section className="text-center">
          <H2 className="mb-6">Ready to Use Regex Patterns?</H2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Browse our collection of production-ready regex patterns with examples, 
            test cases, and performance metrics.
          </p>
          
          <div className="flex justify-center gap-4">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" asChild>
              <Link href="/patterns">
                Browse All Patterns
              </Link>
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" variant="outline" asChild>
              <Link href="/categories">
                View Categories
              </Link>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}