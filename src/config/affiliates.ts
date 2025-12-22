export interface AffiliateProgram {
  id: string;
  name: string;
  description: string;
  url: string;
  benefits: string[];
  matchCriteria: {
    language?: string[];
    category?: string[];
    tags?: string[];
    useCase?: string[];
    difficulty?: string[];
    framework?: string[];
    industry?: string[];
  };
  priority: number;
  ctaText: string;
  partner: string;
  type: 'ide' | 'hosting' | 'api' | 'database' | 'monitoring';
}

export const affiliatePrograms: AffiliateProgram[] = [
  {
    id: 'jetbrains-webstorm',
    name: 'JetBrains WebStorm',
    description: 'Professional IDE for JavaScript and TypeScript development with built-in regex testing.',
    url: process.env.AFFILIATE_JETBRAINS_WEBSTORM_URL || 'https://jetbrains.com/webstorm/?ref=regexlibrary',
    benefits: [
      'Built-in regex tester and debugger',
      'JavaScript & TypeScript intelligent coding',
      'Advanced debugging and profiling tools'
    ],
    matchCriteria: {
      language: ['javascript', 'typescript'],
      category: ['validation', 'forms', 'user-input'],
      tags: ['javascript', 'frontend', 'web'],
      useCase: ['form-validation', 'input-validation']
    },
    priority: 10,
    ctaText: 'Try WebStorm Free',
    partner: 'JetBrains',
    type: 'ide'
  },
  {
    id: 'jetbrains-datagrip',
    name: 'JetBrains DataGrip',
    description: 'Professional database IDE with powerful SQL pattern matching and data validation.',
    url: process.env.AFFILIATE_JETBRAINS_DATAGRIP_URL || 'https://jetbrains.com/datagrip/?ref=regexlibrary',
    benefits: [
      'Database schema validation patterns',
      'SQL query optimization with regex',
      'Multi-database support and analysis'
    ],
    matchCriteria: {
      language: ['sql'],
      category: ['database', 'validation'],
      tags: ['database', 'sql', 'data'],
      useCase: ['data-validation', 'database-validation']
    },
    priority: 9,
    ctaText: 'Try DataGrip Free',
    partner: 'JetBrains',
    type: 'database'
  },
  {
    id: 'vercel',
    name: 'Vercel',
    description: 'Deploy your regex validation APIs and forms instantly with Vercel\'s edge network.',
    url: process.env.AFFILIATE_VERCEL_URL || 'https://vercel.com/?utm_source=regexlibrary',
    benefits: [
      'Edge Functions for regex validation',
      'Instant global deployment',
      'Built-in security and performance'
    ],
    matchCriteria: {
      category: ['security', 'api', 'validation'],
      tags: ['security', 'api', 'validation', 'production'],
      useCase: ['api-validation', 'security-validation'],
      framework: ['nextjs', 'react']
    },
    priority: 8,
    ctaText: 'Deploy Free on Vercel',
    partner: 'Vercel',
    type: 'hosting'
  },
  {
    id: 'digitalocean',
    name: 'DigitalOcean',
    description: 'Host your regex-powered applications with reliable cloud infrastructure and monitoring.',
    url: process.env.AFFILIATE_DIGITALOCEAN_URL || 'https://digitalocean.com/?refcode=regexlibrary',
    benefits: [
      'Scalable cloud infrastructure',
      'Built-in monitoring and alerts',
      'Developer-friendly pricing'
    ],
    matchCriteria: {
      category: ['monitoring', 'production', 'security'],
      tags: ['production', 'monitoring', 'cloud', 'deployment'],
      difficulty: ['advanced', 'expert'],
      useCase: ['log-analysis', 'monitoring']
    },
    priority: 7,
    ctaText: 'Get $200 Credit',
    partner: 'DigitalOcean',
    type: 'hosting'
  },
  {
    id: 'postman',
    name: 'Postman',
    description: 'Test your regex validation APIs with Postman\'s comprehensive API testing platform.',
    url: process.env.AFFILIATE_POSTMAN_URL || 'https://postman.com/?utm_source=regexlibrary',
    benefits: [
      'API testing with regex validation',
      'Automated testing workflows',
      'Team collaboration features'
    ],
    matchCriteria: {
      category: ['api', 'validation'],
      tags: ['api', 'testing', 'validation'],
      useCase: ['api-validation']
    },
    priority: 6,
    ctaText: 'Try Postman Pro',
    partner: 'Postman',
    type: 'api'
  }
];

export function getRecommendedAffiliate(pattern: {
  language?: string;
  category?: string;
  tags?: string[];
  useCase?: string;
  difficulty?: string;
  framework?: string;
  industry?: string;
}): AffiliateProgram | null {
  const matches = affiliatePrograms.map(program => ({
    program,
    score: calculateMatchScore(pattern, program)
  }))
  .filter(match => match.score > 0)
  .sort((a, b) => b.score - a.score);

  return matches.length > 0 ? matches[0].program : null;
}

function calculateMatchScore(
  pattern: {
    language?: string;
    category?: string;
    tags?: string[];
    useCase?: string;
    difficulty?: string;
    framework?: string;
    industry?: string;
  },
  program: AffiliateProgram
): number {
  let score = 0;

  // Language match (high weight)
  if (pattern.language && program.matchCriteria.language?.includes(pattern.language)) {
    score += 50;
  }

  // Category match (high weight)
  if (pattern.category && program.matchCriteria.category?.includes(pattern.category)) {
    score += 40;
  }

  // Framework match (high weight)
  if (pattern.framework && program.matchCriteria.framework?.includes(pattern.framework)) {
    score += 35;
  }

  // Use case match (medium weight)
  if (pattern.useCase && program.matchCriteria.useCase?.includes(pattern.useCase)) {
    score += 30;
  }

  // Industry match (medium weight)
  if (pattern.industry && program.matchCriteria.industry?.includes(pattern.industry)) {
    score += 25;
  }

  // Tags match (medium weight)
  if (pattern.tags && program.matchCriteria.tags) {
    const tagMatches = pattern.tags.filter(tag => 
      program.matchCriteria.tags!.includes(tag)
    ).length;
    score += tagMatches * 10;
  }

  // Difficulty match (low weight)
  if (pattern.difficulty && program.matchCriteria.difficulty?.includes(pattern.difficulty)) {
    score += 15;
  }

  // Priority bonus
  score += program.priority;

  return score;
}