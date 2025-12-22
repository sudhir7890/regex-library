/**
 * Affiliate Program Configuration for RegexLibrary
 * 
 * High-value developer tool affiliate programs with contextual targeting
 * based on pattern categories and use cases.
 */

export interface AffiliateProgram {
  id: string;
  label: string;
  description: string;
  envVarName: string;
  priority: number;
  match: (pattern: any) => boolean;
  cta: string;
  benefits: string[];
}

export const AFFILIATE_PROGRAMS: AffiliateProgram[] = [
  {
    id: 'jetbrains-webstorm',
    label: 'JetBrains WebStorm',
    description: 'Professional IDE for JavaScript, TypeScript, and web development with advanced regex testing and debugging tools.',
    envVarName: 'AFFILIATE_JETBRAINS_WEBSTORM_URL',
    priority: 1,
    cta: 'Try WebStorm Free',
    benefits: [
      'Built-in regex tester with live validation',
      'JavaScript & TypeScript intelligence',
      'Advanced debugging and profiling',
      'Git integration and code quality tools'
    ],
    match: (pattern: any) => {
      return (
        pattern.language === 'javascript' ||
        pattern.category === 'web' ||
        pattern.tags?.includes('javascript') ||
        pattern.tags?.includes('typescript') ||
        pattern.useCase === 'form-validation'
      );
    }
  },
  
  {
    id: 'jetbrains-datagrip',
    label: 'JetBrains DataGrip',
    description: 'Professional database IDE with powerful regex pattern matching for SQL queries and data validation.',
    envVarName: 'AFFILIATE_JETBRAINS_DATAGRIP_URL',
    priority: 2,
    cta: 'Try DataGrip Free',
    benefits: [
      'Database regex pattern testing',
      'SQL query optimization',
      'Multiple database support',
      'Data export and migration tools'
    ],
    match: (pattern: any) => {
      return (
        pattern.category === 'database' ||
        pattern.tags?.includes('sql') ||
        pattern.tags?.includes('database') ||
        pattern.description?.toLowerCase().includes('database') ||
        pattern.description?.toLowerCase().includes('query')
      );
    }
  },

  {
    id: 'vercel',
    label: 'Vercel',
    description: 'Deploy your regex validation APIs instantly with Vercel\'s edge functions and global CDN.',
    envVarName: 'AFFILIATE_VERCEL_URL',
    priority: 3,
    cta: 'Deploy Free',
    benefits: [
      'Edge functions for regex processing',
      'Global CDN with instant deployment',
      'Automatic HTTPS and scaling',
      'Integration with popular frameworks'
    ],
    match: (pattern: any) => {
      return (
        pattern.category === 'security' ||
        pattern.category === 'api' ||
        pattern.tags?.includes('security') ||
        pattern.tags?.includes('api') ||
        pattern.useCase === 'api-validation' ||
        pattern.description?.toLowerCase().includes('api')
      );
    }
  },

  {
    id: 'digitalocean',
    label: 'DigitalOcean',
    description: 'Deploy regex processing applications with DigitalOcean\'s developer-friendly cloud infrastructure.',
    envVarName: 'AFFILIATE_DIGITALOCEAN_URL',
    priority: 4,
    cta: 'Start Building',
    benefits: [
      'Simple cloud hosting for regex apps',
      'Managed databases and containers',
      'Scalable compute resources',
      '$200 free credit for new users'
    ],
    match: (pattern: any) => {
      return (
        pattern.difficulty === 'advanced' ||
        pattern.category === 'monitoring' ||
        pattern.tags?.includes('logs') ||
        pattern.tags?.includes('monitoring') ||
        pattern.description?.toLowerCase().includes('production') ||
        pattern.description?.toLowerCase().includes('server')
      );
    }
  },

  {
    id: 'postman',
    label: 'Postman',
    description: 'Test and document regex validation APIs with Postman\'s collaborative API development platform.',
    envVarName: 'AFFILIATE_POSTMAN_URL',
    priority: 5,
    cta: 'Try Postman Free',
    benefits: [
      'API testing with regex validation',
      'Automated testing workflows',
      'Team collaboration tools',
      'API documentation generation'
    ],
    match: (pattern: any) => {
      return (
        pattern.category === 'api' ||
        pattern.tags?.includes('api') ||
        pattern.tags?.includes('validation') ||
        pattern.useCase?.includes('validation') ||
        pattern.description?.toLowerCase().includes('endpoint') ||
        pattern.description?.toLowerCase().includes('request')
      );
    }
  }
];

/**
 * Gets the most relevant affiliate program for a given pattern
 * @param pattern Pattern data object
 * @returns Best matching affiliate program or null
 */
export function getRelevantAffiliate(pattern: any): AffiliateProgram | null {
  const matchingPrograms = AFFILIATE_PROGRAMS.filter(program => program.match(pattern));
  
  if (matchingPrograms.length === 0) {
    return null;
  }
  
  // Return program with highest priority (lowest number = highest priority)
  return matchingPrograms.sort((a, b) => a.priority - b.priority)[0];
}

/**
 * Gets affiliate URL from environment variables
 * @param program Affiliate program configuration
 * @returns URL or null if not configured
 */
export function getAffiliateUrl(program: AffiliateProgram): string | null {
  if (typeof window !== 'undefined') {
    // Client-side: URLs should be passed through props, not accessed directly
    return null;
  }
  
  return process.env[program.envVarName] || null;
}

/**
 * Checks if affiliates are enabled globally
 */
export function areAffiliatesEnabled(): boolean {
  return process.env.DISABLE_AFFILIATES !== 'true';
}