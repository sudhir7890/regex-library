import Link from 'next/link';
import { notFound } from 'next/navigation';

interface Guide {
  slug: string;
  title: string;
  description: string;
  content: string;
  category: string;
  readTime: number;
  difficulty: string;
  tags: string[];
}

const guides: Guide[] = [
  {
    slug: 'email-validation-complete-guide',
    title: 'Complete Email Validation Guide',
    description: 'Master email validation with comprehensive regex patterns covering RFC compliance, performance, and security.',
    content: 'Email validation is one of the most common use cases for regular expressions...',
    category: 'Validation',
    readTime: 15,
    difficulty: 'Intermediate',
    tags: ['email', 'validation', 'rfc5322', 'security']
  },
  {
    slug: 'security-regex-patterns',
    title: 'Security Regex Patterns',
    description: 'Essential regex patterns for security validation including passwords, tokens, and input sanitization.',
    content: 'Security in web applications often relies on proper input validation...',
    category: 'Security',
    readTime: 20,
    difficulty: 'Advanced',
    tags: ['security', 'validation', 'passwords', 'sanitization']
  }
];

export async function generateStaticParams() {
  return guides.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const guide = guides.find(g => g.slug === params.slug);
  
  if (!guide) {
    return {
      title: 'Guide Not Found - RegexLibrary',
      description: 'The requested guide could not be found.',
    };
  }

  return {
    title: `${guide.title} - RegexLibrary`,
    description: guide.description,
  };
}

function getGuideBySlug(slug: string): Guide | null {
  return guides.find(guide => guide.slug === slug) || null;
}

export default async function GuideDetailPage({ params }: { params: { slug: string } }) {
  const guide = getGuideBySlug(params.slug);

  if (!guide) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <nav className="text-sm text-gray-600 mb-8">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/guides" className="hover:text-blue-600">Guides</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{guide.title}</span>
        </nav>

        <article>
          <header className="mb-12">
            <div className="flex items-center gap-2 mb-4">
              <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-blue-100 text-blue-800">
                {guide.category}
              </span>
              <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800">
                {guide.difficulty}
              </span>
              <span className="text-sm text-gray-500">
                {guide.readTime} min read
              </span>
            </div>
            
            <h1 className="text-4xl font-bold mb-4 text-gray-900">{guide.title}</h1>
            <p className="text-lg text-gray-600 mb-6">{guide.description}</p>
            
            <div className="flex flex-wrap gap-2">
              {guide.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/tags/${tag}`}
                  className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-700 hover:bg-gray-200"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          </header>

          <div className="prose max-w-none">
            <div className="bg-white rounded-lg border border-gray-200 p-8">
              <div className="whitespace-pre-wrap text-gray-900 leading-relaxed">
                {guide.content}
              </div>
              
              <div className="mt-8 pt-6 border-t border-gray-200">
                <p className="text-gray-600 text-sm">
                  This guide provides comprehensive patterns and best practices. 
                  For specific implementations, check our pattern library.
                </p>
                <div className="flex gap-3 mt-4">
                  <Link href="/patterns" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                    Browse Patterns
                  </Link>
                  <Link href="/guides" className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50">
                    More Guides
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}