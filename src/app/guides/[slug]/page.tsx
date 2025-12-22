import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { readFileSync } from 'fs';
import { join } from 'path';

export const revalidate = 3600;

const GUIDE_SLUGS = [
  // High-priority anchor guides for authority
  'email-validation-complete-guide',
  'security-regex-patterns',
  'access-token-api-key-validation',
  'regex-logs-monitoring',
  'regex-performance-safety',
  // Additional supporting guides
  'regex-fundamentals',
  'testing-regex-patterns',
  'cross-language-regex'
];

export async function generateStaticParams() {
  return GUIDE_SLUGS.map((slug) => ({
    slug,
  }));
}

function getGuideBySlug(slug: string) {
  try {
    const contentDir = join(process.cwd(), 'content');
    const filePath = join(contentDir, `guides-${slug}.json`);
    return JSON.parse(readFileSync(filePath, 'utf-8'));
  } catch (error) {
    return null;
  }
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const guide = getGuideBySlug(params.slug);
  
  if (!guide) {
    return {
      title: 'Guide Not Found',
    };
  }

  const title = `${guide.title} - Regex Guide | RegexLibrary`;
  const description = guide.description || `Comprehensive guide on ${guide.title.toLowerCase()}.`;

  return {
    title,
    description,
    alternates: {
      canonical: `https://regexlibrary.io/guides/${params.slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'article',
      url: `https://regexlibrary.io/guides/${params.slug}`,
      siteName: 'RegexLibrary',
    },
  };
}

export default async function GuidePage_Dynamic({ params }: { params: { slug: string } }) {
  const guide = getGuideBySlug(params.slug);

  if (!guide) {
    notFound();
  }

  return <GuidePage guide={guide} />;
}