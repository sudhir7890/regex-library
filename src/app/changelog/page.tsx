import Link from 'next/link';

export const metadata = {
  title: 'Changelog - RegexLibrary',
  description: 'Stay up to date with new patterns, features, and improvements to RegexLibrary.',
};

interface ChangelogEntry {
  version: string;
  date: string;
  type: 'major' | 'minor' | 'patch';
  changes: {
    type: 'added' | 'improved' | 'fixed' | 'removed';
    description: string;
  }[];
}

const changelogEntries: ChangelogEntry[] = [
  {
    version: '2.1.0',
    date: '2024-12-10',
    type: 'minor',
    changes: [
      {
        type: 'added',
        description: 'New copy-to-clipboard functionality with toast notifications'
      },
      {
        type: 'added',
        description: 'Comprehensive tag system for better pattern organization'
      },
      {
        type: 'added',
        description: 'Enhanced search functionality across all patterns'
      },
      {
        type: 'improved',
        description: 'Better mobile responsiveness for pattern cards'
      },
      {
        type: 'improved',
        description: 'Faster page load times with optimized static generation'
      }
    ]
  },
  {
    version: '2.0.0',
    date: '2024-12-01',
    type: 'major',
    changes: [
      {
        type: 'added',
        description: 'Complete redesign with modern UI and improved navigation'
      },
      {
        type: 'added',
        description: 'New pattern categories for better organization'
      },
      {
        type: 'added',
        description: 'Performance metrics and accuracy ratings for all patterns'
      },
      {
        type: 'added',
        description: 'Multi-language support with JavaScript, Python, and Java examples'
      },
      {
        type: 'improved',
        description: 'Enhanced pattern testing with comprehensive test cases'
      },
      {
        type: 'improved',
        description: 'Better documentation with usage examples'
      }
    ]
  },
  {
    version: '1.5.2',
    date: '2024-11-15',
    type: 'patch',
    changes: [
      {
        type: 'fixed',
        description: 'Email validation pattern edge case with international domains'
      },
      {
        type: 'fixed',
        description: 'Phone number validation for US numbers with extensions'
      },
      {
        type: 'improved',
        description: 'Better error messages for invalid pattern matches'
      }
    ]
  },
  {
    version: '1.5.0',
    date: '2024-11-01',
    type: 'minor',
    changes: [
      {
        type: 'added',
        description: 'New credit card validation patterns for all major providers'
      },
      {
        type: 'added',
        description: 'Social Security Number validation pattern'
      },
      {
        type: 'added',
        description: 'Enhanced URL extraction patterns for web content'
      },
      {
        type: 'improved',
        description: 'Password strength validation with customizable requirements'
      }
    ]
  },
  {
    version: '1.4.1',
    date: '2024-10-15',
    type: 'patch',
    changes: [
      {
        type: 'fixed',
        description: 'IPv4 address validation pattern allowing leading zeros'
      },
      {
        type: 'fixed',
        description: 'Hex color validation pattern case sensitivity'
      },
      {
        type: 'improved',
        description: 'Better pattern performance for large text processing'
      }
    ]
  }
];

function getChangeIcon(type: string) {
  switch (type) {
    case 'added':
      return '✨';
    case 'improved':
      return '🚀';
    case 'fixed':
      return '🐛';
    case 'removed':
      return '🗑️';
    default:
      return '📝';
  }
}

function getChangeColor(type: string) {
  switch (type) {
    case 'added':
      return 'text-green-600 dark:text-green-400';
    case 'improved':
      return 'text-blue-600 dark:text-blue-400';
    case 'fixed':
      return 'text-orange-600 dark:text-orange-400';
    case 'removed':
      return 'text-red-600 dark:text-red-400';
    default:
      return 'text-muted-foreground';
  }
}

function getVersionBadgeVariant(type: string) {
  switch (type) {
    case 'major':
      return 'destructive';
    case 'minor':
      return 'default';
    case 'patch':
      return 'secondary';
    default:
      return 'outline';
  }
}

export default function ChangelogPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-16">
          <H1 className="mb-6">
            Changelog
          </H1>
          
          <Lead className="mb-8 max-w-2xl mx-auto">
            Stay up to date with new patterns, features, and improvements. 
            We continuously enhance RegexLibrary based on user feedback and industry best practices.
          </Lead>
          
          <div className="flex justify-center gap-4 text-sm text-muted-foreground">
            <span>📧 Subscribe to updates</span>
            <span>•</span>
            <Link href="/status" className="text-primary hover:underline">
              System Status
            </Link>
            <span>•</span>
            <Link href="https://github.com/regexlibrary" className="text-primary hover:underline">
              GitHub Releases
            </Link>
          </div>
        </div>

        {/* Changelog Entries */}
        <div className="space-y-12">
          {changelogEntries.map((entry, index) => (
            <div key={entry.version} className="relative">
              {/* Timeline connector */}
              {index < changelogEntries.length - 1 && (
                <div className="absolute left-8 top-16 w-0.5 h-full bg-border -z-10" />
              )}
              
              <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-4 h-4 bg-primary rounded-full" />
                  <div className="flex items-center gap-3">
                    <h2 className="text-2xl font-bold">v{entry.version}</h2>
                    <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant={getVersionBadgeVariant(entry.type) as any}>
                      {entry.type}
                    </span>
                  </div>
                  <div className="text-muted-foreground text-sm ml-auto">
                    {new Date(entry.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </div>
                </div>

                <div className="space-y-3 ml-8">
                  {entry.changes.map((change, changeIndex) => (
                    <div key={changeIndex} className="flex items-start gap-3">
                      <span className="text-lg" role="img" aria-label={change.type}>
                        {getChangeIcon(change.type)}
                      </span>
                      <div className="flex-1">
                        <span className={`text-sm font-medium capitalize ${getChangeColor(change.type)}`}>
                          {change.type}:
                        </span>
                        <span className="ml-2 text-sm text-muted-foreground">
                          {change.description}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Archive Notice */}
        <div className="mt-16 text-center">
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-8 bg-muted/30">
            <h3 className="text-lg font-semibold mb-4">Looking for Older Versions?</h3>
            <p className="text-muted-foreground mb-6">
              View complete release history and detailed technical changelogs on our GitHub repository.
            </p>
            <div className="flex justify-center gap-4">
              <Link 
                href="https://github.com/regexlibrary/releases"
                className="inline-flex items-center justify-center px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-sm"
              >
                View All Releases →
              </Link>
              <Link 
                href="/status"
                className="inline-flex items-center justify-center px-4 py-2 border border-input bg-background hover:bg-accent hover:text-accent-foreground rounded-md transition-colors text-sm"
              >
                System Status
              </Link>
            </div>
          </div>
        </div>

        {/* Release Schedule */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-8 text-center">Release Schedule</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">Weekly</div>
              <div className="text-sm font-medium mb-2">Patch Releases</div>
              <div className="text-xs text-muted-foreground">
                Bug fixes and minor improvements
              </div>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">Monthly</div>
              <div className="text-sm font-medium mb-2">Minor Releases</div>
              <div className="text-xs text-muted-foreground">
                New patterns and features
              </div>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">Quarterly</div>
              <div className="text-sm font-medium mb-2">Major Releases</div>
              <div className="text-xs text-muted-foreground">
                Significant updates and redesigns
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}