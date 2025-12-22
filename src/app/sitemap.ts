import { MetadataRoute } from 'next';
import { readFileSync } from 'fs';
import { join } from 'path';

function getAllPatterns() {
  try {
    const contentDir = join(process.cwd(), 'content');
    const indexPath = join(contentDir, 'index.json');
    const index = JSON.parse(readFileSync(indexPath, 'utf-8'));
    
    return index.items.map((item: any) => {
      const filePath = join(contentDir, `${item.slug}.json`);
      const pattern = JSON.parse(readFileSync(filePath, 'utf-8'));
      // Only return patterns that are not meta files
      return pattern.isMeta ? null : pattern;
    }).filter(Boolean);
  } catch (error) {
    console.error('Error loading patterns:', error);
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const patterns = getAllPatterns();

  const patternUrls = patterns
    .filter((pattern: any) => pattern.slug && pattern.slug !== 'undefined' && typeof pattern.slug === 'string')
    .map((pattern: any) => ({
      url: `https://regexlibrary.io/${pattern.slug}`,
      lastModified: pattern.lastUpdated ? new Date(pattern.lastUpdated) : new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }));

  return [
    {
      url: 'https://regexlibrary.io',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    ...patternUrls,
  ];
}