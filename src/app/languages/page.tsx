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
import { readFileSync } from 'fs';
import { join } from 'path';

export const metadata = {
  title: 'Programming Languages - RegexLibrary',
  description: 'Regex pattern implementations for JavaScript, Python, Java, PHP, C#, Go, and more programming languages.',
};

interface LanguageInfo {
  name: string;
  slug: string;
  description: string;
  popularity: number;
  patternCount: number;
  features: string[];
  example: {
    title: string;
    pattern: string;
    code: string;
  };
  documentation: string;
  icon: string;
  color: string;
}

function getAllPatterns() {
  try {
    const contentDir = join(process.cwd(), 'content');
    const indexPath = join(contentDir, 'index.json');
    const index = JSON.parse(readFileSync(indexPath, 'utf-8'));
    
    const patternItems = index.items.filter((item: any) => item.type === 'pattern');
    
    const patterns = patternItems.map((item: any) => {
      try {
        const filePath = join(contentDir, `${item.slug}.json`);
        return JSON.parse(readFileSync(filePath, 'utf-8'));
      } catch (error) {
        return null;
      }
    }).filter(Boolean);
    
    return patterns;
  } catch (error) {
    return [];
  }
}

function getLanguagePatternCount(patterns: any[], language: string) {
  return patterns.filter(p => (p.language || 'javascript').toLowerCase() === language.toLowerCase()).length;
}

const languages: LanguageInfo[] = [
  {
    name: 'JavaScript',
    slug: 'javascript',
    description: 'Modern JavaScript/ES6+ regex patterns with full Unicode support and named capture groups.',
    popularity: 95,
    patternCount: 0, // Will be calculated
    features: ['Named Capture Groups', 'Unicode Property Escapes', 'Lookbehind Assertions', 'Dotall Flag'],
    example: {
      title: 'Email Validation',
      pattern: '/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/',
      code: `const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/;
const isValid = emailRegex.test('user@example.com');
console.log(isValid); // true`
    },
    documentation: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_Expressions',
    icon: '🟨',
    color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
  },
  {
    name: 'Python',
    slug: 'python',
    description: 'Python regex patterns using the re module with comprehensive Unicode support.',
    popularity: 88,
    patternCount: 0,
    features: ['Named Groups', 'Verbose Mode', 'Unicode Categories', 'Conditional Patterns'],
    example: {
      title: 'Phone Number Extraction',
      pattern: 'r\'\\(?([0-9]{3})\\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})\'',
      code: `import re

phone_pattern = r'\\(?([0-9]{3})\\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})'
text = "Call me at (555) 123-4567"
match = re.search(phone_pattern, text)
if match:
    print(f"Found: {match.group()}")`
    },
    documentation: 'https://docs.python.org/3/library/re.html',
    icon: '🐍',
    color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
  },
  {
    name: 'Java',
    slug: 'java',
    description: 'Java regex patterns with Pattern and Matcher classes for robust string processing.',
    popularity: 75,
    patternCount: 0,
    features: ['Pattern Compilation', 'Matcher Groups', 'Scanner Integration', 'Stream Support'],
    example: {
      title: 'URL Validation',
      pattern: '^https?://[\\\\w.-]+\\\\.[a-zA-Z]{2,}(/.*)?$',
      code: `import java.util.regex.Pattern;

String urlPattern = "^https?://[\\\\w.-]+\\\\.[a-zA-Z]{2,}(/.*)?$";
Pattern pattern = Pattern.compile(urlPattern);
boolean isValid = pattern.matcher("https://example.com").matches();
System.out.println(isValid); // true`
    },
    documentation: 'https://docs.oracle.com/javase/tutorial/essential/regex/',
    icon: '☕',
    color: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300'
  },
  {
    name: 'PHP',
    slug: 'php',
    description: 'PHP regex patterns with PCRE support for web development and text processing.',
    popularity: 68,
    patternCount: 0,
    features: ['PCRE Functions', 'Named Subpatterns', 'Modifiers', 'Callback Support'],
    example: {
      title: 'HTML Tag Removal',
      pattern: '/<[^>]*>/',
      code: `<?php
$html = '<p>Hello <strong>world</strong>!</p>';
$pattern = '/<[^>]*>/';
$clean = preg_replace($pattern, '', $html);
echo $clean; // "Hello world!"
?>`
    },
    documentation: 'https://www.php.net/manual/en/book.pcre.php',
    icon: '🐘',
    color: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300'
  },
  {
    name: 'C#',
    slug: 'csharp',
    description: '.NET regex patterns with Regex class for enterprise applications.',
    popularity: 62,
    patternCount: 0,
    features: ['Compiled Regex', 'Timeouts', 'Right-to-Left', 'Assembly Generation'],
    example: {
      title: 'Credit Card Validation',
      pattern: '^[0-9]{13,19}$',
      code: `using System.Text.RegularExpressions;

string pattern = @"^[0-9]{13,19}$";
Regex regex = new Regex(pattern);
bool isValid = regex.IsMatch("4111111111111111");
Console.WriteLine(isValid); // true`
    },
    documentation: 'https://docs.microsoft.com/en-us/dotnet/standard/base-types/regular-expressions',
    icon: '🔷',
    color: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300'
  },
  {
    name: 'Go',
    slug: 'go',
    description: 'Go regex patterns with regexp package for system programming and APIs.',
    popularity: 55,
    patternCount: 0,
    features: ['RE2 Engine', 'Submatch', 'Compile Once', 'Thread Safe'],
    example: {
      title: 'IPv4 Address',
      pattern: '^(?:[0-9]{1,3}\\.){3}[0-9]{1,3}$',
      code: `package main

import "regexp"

func main() {
    pattern := \`^(?:[0-9]{1,3}\\.){3}[0-9]{1,3}$\`
    matched, _ := regexp.MatchString(pattern, "192.168.1.1")
    println(matched) // true
}`
    },
    documentation: 'https://golang.org/pkg/regexp/',
    icon: '🐹',
    color: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-300'
  },
  {
    name: 'Rust',
    slug: 'rust',
    description: 'Rust regex patterns with memory safety and performance optimization.',
    popularity: 42,
    patternCount: 0,
    features: ['Memory Safe', 'Zero Cost', 'Unicode Support', 'Compile Time'],
    example: {
      title: 'Hex Color',
      pattern: '^#?([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$',
      code: `use regex::Regex;

fn main() {
    let re = Regex::new(r"^#?([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$").unwrap();
    println!("{}", re.is_match("#FF5733")); // true
}`
    },
    documentation: 'https://docs.rs/regex/latest/regex/',
    icon: '🦀',
    color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
  }
];

export default async function LanguagesPage() {
  const patterns = getAllPatterns();
  
  // Update pattern counts
  const languagesWithCounts = languages.map(lang => ({
    ...lang,
    patternCount: getLanguagePatternCount(patterns, lang.slug)
  }));

  const popularLanguages = languagesWithCounts.sort((a, b) => b.popularity - a.popularity).slice(0, 4);
  const allLanguages = languagesWithCounts.sort((a, b) => b.patternCount - a.patternCount);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <H1 className="mb-6">
            Programming Languages
          </H1>
          
          <Lead className="mb-8 max-w-2xl mx-auto">
            Regex pattern implementations across popular programming languages. 
            Each pattern is optimized for the specific features and syntax of each language.
          </Lead>
          
          <div className="text-sm text-muted-foreground">
            {allLanguages.length} languages • {patterns.length} total patterns
          </div>
        </div>

        {/* Popular Languages */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-8 text-center">Most Popular Languages</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularLanguages.map((language) => (
              <Link key={language.slug} href={`/language/${language.slug}`} className="group">
                <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 h-full hover:shadow-lg transition-all duration-200 hover:border-primary/50 text-center">
                  <div className="text-4xl mb-4">{language.icon}</div>
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {language.name}
                  </h3>
                  <div className="text-sm text-muted-foreground mb-3">
                    {language.patternCount} patterns available
                  </div>
                  <div className="text-xs">
                    <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="secondary" className={language.color}>
                      {language.popularity}% popularity
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* All Languages */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-8">All Languages</h2>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {allLanguages.map((language) => (
              <Card key={language.slug} className="p-6 hover:shadow-lg transition-all duration-200">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{language.icon}</span>
                    <div>
                      <h3 className="text-xl font-semibold">{language.name}</h3>
                      <div className="text-sm text-muted-foreground">
                        {language.patternCount} patterns
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="outline" className={language.color}>
                    {language.popularity}%
                  </span>
                </div>

                <p className="text-muted-foreground text-sm mb-4">
                  {language.description}
                </p>

                <div className="mb-4">
                  <h4 className="font-medium mb-2 text-sm">Key Features:</h4>
                  <div className="flex flex-wrap gap-1">
                    {language.features.map((feature, index) => (
                      <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" key={index} variant="secondary" className="text-xs">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="font-medium mb-2 text-sm">{language.example.title} Example:</h4>
                  <CodeBlock 
                    language={language.slug}
                    className="text-xs"
                  >
                    {language.example.code}
                  </CodeBlock>
                </div>

                <div className="flex items-center justify-between">
                  <Link 
                    href={`/language/${language.slug}`}
                    className="text-sm text-primary hover:underline"
                  >
                    View {language.patternCount} Patterns →
                  </Link>
                  <Link 
                    href={language.documentation}
                    className="text-xs text-muted-foreground hover:text-foreground"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Documentation
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Language Comparison */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-8 text-center">Language Comparison</h2>
          
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-2">Language</th>
                    <th className="text-left p-2">Engine</th>
                    <th className="text-left p-2">Unicode</th>
                    <th className="text-left p-2">Lookbehind</th>
                    <th className="text-left p-2">Named Groups</th>
                    <th className="text-left p-2">Patterns</th>
                  </tr>
                </thead>
                <tbody>
                  {allLanguages.slice(0, 6).map((lang) => (
                    <tr key={lang.slug} className="border-b last:border-0">
                      <td className="p-2">
                        <div className="flex items-center gap-2">
                          <span>{lang.icon}</span>
                          <span className="font-medium">{lang.name}</span>
                        </div>
                      </td>
                      <td className="p-2 text-muted-foreground">
                        {lang.slug === 'javascript' ? 'V8/SpiderMonkey' :
                         lang.slug === 'python' ? 'PCRE' :
                         lang.slug === 'java' ? 'java.util.regex' :
                         lang.slug === 'go' ? 'RE2' :
                         lang.slug === 'rust' ? 'regex' : 'PCRE'}
                      </td>
                      <td className="p-2">
                        <span className="text-green-600">✓ Full</span>
                      </td>
                      <td className="p-2">
                        <span className={lang.slug === 'go' ? 'text-red-600' : 'text-green-600'}>
                          {lang.slug === 'go' ? '✗ No' : '✓ Yes'}
                        </span>
                      </td>
                      <td className="p-2">
                        <span className="text-green-600">✓ Yes</span>
                      </td>
                      <td className="p-2 font-medium">
                        {lang.patternCount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Contributing */}
        <section>
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-8 text-center bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5">
            <h3 className="text-xl font-semibold mb-4">Missing Your Language?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              We're always looking to add support for more programming languages. 
              Contribute patterns for your favorite language and help expand our library.
            </p>
            
            <div className="flex justify-center gap-4">
              <Link 
                href="/contribute"
                className="inline-flex items-center justify-center px-6 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
              >
                Contribute Patterns
              </Link>
              <Link 
                href="/guides/language-implementation"
                className="inline-flex items-center justify-center px-6 py-2 border border-input bg-background hover:bg-accent hover:text-accent-foreground rounded-md transition-colors"
              >
                Implementation Guide
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}