/**
 * SEO-Safe Faceted Search Utilities
 * Provides URL-based state management and filtering for RegexLibrary
 */

// Server-side imports - only used in server context
const fs = typeof window === 'undefined' ? require('fs') : null;
const path = typeof window === 'undefined' ? require('path') : null;

export interface SearchParams {
  q?: string;          // search query
  category?: string;   // category filter
  language?: string;   // language filter
  difficulty?: string; // difficulty filter
  accuracy?: string;   // minimum accuracy
  sort?: string;       // sort criteria
  page?: string;       // pagination
  tags?: string;       // tag filters (comma-separated)
  framework?: string;  // framework filter
  industry?: string;   // industry filter
}

export interface PatternSearchResult {
  slug: string;
  title: string;
  description: string;
  metaDescription?: string;
  pattern: string;
  language: string;
  difficulty: string;
  accuracy: number;
  category: string;
  tags: string[];
  useCase?: string;
  analytics: {
    views: number;
    likes: number;
    bookmarks?: number;
    shares?: number;
  };
  performance?: {
    speed: string;
    memoryUsage: string;
    complexity?: string;
  };
  framework?: string;
  industry?: string;
  satelliteType?: string;
  isVerified?: boolean;
  rating?: number;
  testCount?: number;
}

export interface SearchFilters {
  categories: Array<{ value: string; label: string; count: number }>;
  languages: Array<{ value: string; label: string; count: number }>;
  difficulties: Array<{ value: string; label: string; count: number }>;
  frameworks: Array<{ value: string; label: string; count: number }>;
  industries: Array<{ value: string; label: string; count: number }>;
  accuracyRanges: Array<{ value: string; label: string; count: number }>;
}

export interface SearchResults {
  patterns: PatternSearchResult[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  filters: SearchFilters;
  activeFilters: SearchParams;
}

const ITEMS_PER_PAGE = 24;
const MAX_PAGE_SIZE = 48;

/**
 * Load all patterns from the content directory
 */
export function loadAllPatterns(): PatternSearchResult[] {
  if (typeof window !== 'undefined') {
    // Client-side: return empty array, patterns should be loaded server-side
    return [];
  }

  try {
    if (!fs || !path) {
      console.warn('File system not available on client side');
      return [];
    }

    const contentDir = path.join(process.cwd(), 'content');
    const indexPath = path.join(contentDir, 'index.json');
    
    if (!fs.existsSync(indexPath)) {
      console.warn('Index file not found, returning empty patterns array');
      return [];
    }

    const index = JSON.parse(fs.readFileSync(indexPath, 'utf-8'));
    const patternItems = index.items.filter((item: any) => item.type === 'pattern');
    
    const patterns: PatternSearchResult[] = patternItems.map((item: any) => {
      try {
        const filePath = path.join(contentDir, `${item.slug}.json`);
        const pattern = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
        
        return {
          slug: pattern.slug,
          title: pattern.title,
          description: pattern.description,
          metaDescription: pattern.metaDescription,
          pattern: pattern.pattern,
          language: pattern.language,
          difficulty: pattern.difficulty,
          accuracy: pattern.accuracy || 0,
          category: pattern.category,
          tags: pattern.tags || [],
          useCase: pattern.useCase,
          analytics: {
            views: pattern.analytics?.views || 0,
            likes: pattern.analytics?.likes || 0,
            bookmarks: pattern.analytics?.bookmarks || 0,
            shares: pattern.analytics?.shares || 0
          },
          performance: pattern.performance,
          framework: pattern.framework,
          industry: pattern.industry,
          satelliteType: pattern.satelliteType,
          isVerified: pattern.isVerified,
          rating: pattern.rating,
          testCount: pattern.testCount
        };
      } catch (error) {
        console.warn(`Failed to load pattern ${item.slug}:`, error);
        return null;
      }
    }).filter(Boolean);

    return patterns;
  } catch (error) {
    console.error('Failed to load patterns:', error);
    return [];
  }
}

/**
 * Generate available filters based on pattern data
 */
export function generateFilters(patterns: PatternSearchResult[]): SearchFilters {
  const categoryCount = new Map<string, number>();
  const languageCount = new Map<string, number>();
  const difficultyCount = new Map<string, number>();
  const frameworkCount = new Map<string, number>();
  const industryCount = new Map<string, number>();
  const accuracyRangeCount = new Map<string, number>();

  patterns.forEach(pattern => {
    // Count categories
    categoryCount.set(pattern.category, (categoryCount.get(pattern.category) || 0) + 1);
    
    // Count languages
    languageCount.set(pattern.language, (languageCount.get(pattern.language) || 0) + 1);
    
    // Count difficulties
    difficultyCount.set(pattern.difficulty, (difficultyCount.get(pattern.difficulty) || 0) + 1);
    
    // Count frameworks
    if (pattern.framework) {
      frameworkCount.set(pattern.framework, (frameworkCount.get(pattern.framework) || 0) + 1);
    }
    
    // Count industries
    if (pattern.industry) {
      industryCount.set(pattern.industry, (industryCount.get(pattern.industry) || 0) + 1);
    }
    
    // Count accuracy ranges
    const accuracyRange = getAccuracyRange(pattern.accuracy);
    accuracyRangeCount.set(accuracyRange, (accuracyRangeCount.get(accuracyRange) || 0) + 1);
  });

  return {
    categories: Array.from(categoryCount.entries())
      .map(([value, count]) => ({ 
        value, 
        label: formatCategoryLabel(value), 
        count 
      }))
      .sort((a, b) => b.count - a.count),
    
    languages: Array.from(languageCount.entries())
      .map(([value, count]) => ({ 
        value, 
        label: formatLanguageLabel(value), 
        count 
      }))
      .sort((a, b) => b.count - a.count),
    
    difficulties: Array.from(difficultyCount.entries())
      .map(([value, count]) => ({ 
        value, 
        label: formatDifficultyLabel(value), 
        count 
      }))
      .sort((a, b) => getDifficultyOrder(a.value) - getDifficultyOrder(b.value)),
    
    frameworks: Array.from(frameworkCount.entries())
      .map(([value, count]) => ({ 
        value, 
        label: formatFrameworkLabel(value), 
        count 
      }))
      .sort((a, b) => b.count - a.count),
    
    industries: Array.from(industryCount.entries())
      .map(([value, count]) => ({ 
        value, 
        label: formatIndustryLabel(value), 
        count 
      }))
      .sort((a, b) => b.count - a.count),
    
    accuracyRanges: Array.from(accuracyRangeCount.entries())
      .map(([value, count]) => ({ 
        value, 
        label: formatAccuracyLabel(value), 
        count 
      }))
      .sort((a, b) => parseFloat(b.value) - parseFloat(a.value))
  };
}

/**
 * Search and filter patterns based on parameters
 */
export function searchPatterns(
  patterns: PatternSearchResult[], 
  params: SearchParams = {}
): SearchResults {
  let filteredPatterns = [...patterns];

  // Text search
  if (params.q) {
    const query = params.q.toLowerCase().trim();
    filteredPatterns = filteredPatterns.filter(pattern =>
      pattern.title.toLowerCase().includes(query) ||
      pattern.description.toLowerCase().includes(query) ||
      pattern.tags.some(tag => tag.toLowerCase().includes(query)) ||
      pattern.category.toLowerCase().includes(query) ||
      pattern.language.toLowerCase().includes(query)
    );
  }

  // Category filter
  if (params.category) {
    filteredPatterns = filteredPatterns.filter(pattern => 
      pattern.category === params.category
    );
  }

  // Language filter
  if (params.language) {
    filteredPatterns = filteredPatterns.filter(pattern => 
      pattern.language === params.language
    );
  }

  // Difficulty filter
  if (params.difficulty) {
    filteredPatterns = filteredPatterns.filter(pattern => 
      pattern.difficulty === params.difficulty
    );
  }

  // Framework filter
  if (params.framework) {
    filteredPatterns = filteredPatterns.filter(pattern => 
      pattern.framework === params.framework
    );
  }

  // Industry filter
  if (params.industry) {
    filteredPatterns = filteredPatterns.filter(pattern => 
      pattern.industry === params.industry
    );
  }

  // Accuracy filter
  if (params.accuracy) {
    const minAccuracy = parseFloat(params.accuracy);
    filteredPatterns = filteredPatterns.filter(pattern => 
      pattern.accuracy >= minAccuracy
    );
  }

  // Tag filter
  if (params.tags) {
    const tags = params.tags.split(',').map(t => t.trim().toLowerCase());
    filteredPatterns = filteredPatterns.filter(pattern =>
      tags.some(tag => 
        pattern.tags.some(patternTag => 
          patternTag.toLowerCase().includes(tag)
        )
      )
    );
  }

  // Sorting
  const sortBy = params.sort || 'relevance';
  filteredPatterns = sortPatterns(filteredPatterns, sortBy, params.q);

  // Pagination
  const page = Math.max(1, parseInt(params.page || '1', 10));
  const pageSize = ITEMS_PER_PAGE;
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedPatterns = filteredPatterns.slice(startIndex, endIndex);

  // Generate filters for the current result set
  const filters = generateFilters(patterns); // Use all patterns for filter counts

  return {
    patterns: paginatedPatterns,
    total: filteredPatterns.length,
    page,
    pageSize,
    totalPages: Math.ceil(filteredPatterns.length / pageSize),
    filters,
    activeFilters: params
  };
}

/**
 * Sort patterns by various criteria
 */
function sortPatterns(
  patterns: PatternSearchResult[], 
  sortBy: string, 
  query?: string
): PatternSearchResult[] {
  return patterns.sort((a, b) => {
    switch (sortBy) {
      case 'popularity':
        return (b.analytics.views + b.analytics.likes * 10) - (a.analytics.views + a.analytics.likes * 10);
      
      case 'accuracy':
        return b.accuracy - a.accuracy;
      
      case 'alphabetical':
        return a.title.localeCompare(b.title);
      
      case 'newest':
        return new Date(b.analytics.views).getTime() - new Date(a.analytics.views).getTime(); // Approximate
      
      case 'difficulty':
        return getDifficultyOrder(a.difficulty) - getDifficultyOrder(b.difficulty);
      
      case 'relevance':
      default:
        // Relevance scoring combines multiple factors
        const scoreA = calculateRelevanceScore(a, query);
        const scoreB = calculateRelevanceScore(b, query);
        return scoreB - scoreA;
    }
  });
}

/**
 * Calculate relevance score for search ranking
 */
function calculateRelevanceScore(pattern: PatternSearchResult, query?: string): number {
  let score = 0;

  // Base score from analytics
  score += pattern.analytics.views * 0.001;
  score += pattern.analytics.likes * 0.1;
  score += pattern.accuracy * 0.1;

  // Verified patterns get bonus
  if (pattern.isVerified) {
    score += 10;
  }

  // Query matching bonus
  if (query) {
    const lowerQuery = query.toLowerCase();
    
    // Title match (highest weight)
    if (pattern.title.toLowerCase().includes(lowerQuery)) {
      score += 50;
      
      // Exact title match gets extra bonus
      if (pattern.title.toLowerCase() === lowerQuery) {
        score += 100;
      }
    }

    // Category match
    if (pattern.category.toLowerCase().includes(lowerQuery)) {
      score += 30;
    }

    // Tag match
    if (pattern.tags.some(tag => tag.toLowerCase().includes(lowerQuery))) {
      score += 20;
    }

    // Language match
    if (pattern.language.toLowerCase().includes(lowerQuery)) {
      score += 15;
    }

    // Description match (lower weight)
    if (pattern.description.toLowerCase().includes(lowerQuery)) {
      score += 5;
    }
  }

  return score;
}

/**
 * Generate SEO-friendly search URL
 */
export function buildSearchUrl(params: SearchParams, basePath = '/search'): string {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value && value.toString().trim()) {
      searchParams.set(key, value.toString());
    }
  });

  const queryString = searchParams.toString();
  return queryString ? `${basePath}?${queryString}` : basePath;
}

/**
 * Parse search parameters from URL
 */
export function parseSearchParams(searchParams: URLSearchParams): SearchParams {
  return {
    q: searchParams.get('q') || undefined,
    category: searchParams.get('category') || undefined,
    language: searchParams.get('language') || undefined,
    difficulty: searchParams.get('difficulty') || undefined,
    accuracy: searchParams.get('accuracy') || undefined,
    sort: searchParams.get('sort') || undefined,
    page: searchParams.get('page') || undefined,
    tags: searchParams.get('tags') || undefined,
    framework: searchParams.get('framework') || undefined,
    industry: searchParams.get('industry') || undefined
  };
}

// Helper functions

function getAccuracyRange(accuracy: number): string {
  if (accuracy >= 95) return '95';
  if (accuracy >= 90) return '90';
  if (accuracy >= 80) return '80';
  if (accuracy >= 70) return '70';
  if (accuracy >= 60) return '60';
  return '0';
}

function formatCategoryLabel(category: string): string {
  return category.split('-').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ');
}

function formatLanguageLabel(language: string): string {
  const languageMap: { [key: string]: string } = {
    javascript: 'JavaScript',
    typescript: 'TypeScript',
    python: 'Python',
    java: 'Java',
    csharp: 'C#',
    cpp: 'C++',
    php: 'PHP',
    ruby: 'Ruby',
    go: 'Go',
    rust: 'Rust',
    swift: 'Swift',
    kotlin: 'Kotlin',
    scala: 'Scala'
  };
  return languageMap[language] || language.charAt(0).toUpperCase() + language.slice(1);
}

function formatDifficultyLabel(difficulty: string): string {
  return difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
}

function formatFrameworkLabel(framework: string): string {
  const frameworkMap: { [key: string]: string } = {
    react: 'React',
    vue: 'Vue.js',
    angular: 'Angular',
    spring: 'Spring',
    django: 'Django',
    express: 'Express.js',
    laravel: 'Laravel',
    rails: 'Ruby on Rails'
  };
  return frameworkMap[framework] || framework.charAt(0).toUpperCase() + framework.slice(1);
}

function formatIndustryLabel(industry: string): string {
  const industryMap: { [key: string]: string } = {
    healthcare: 'Healthcare',
    financial: 'Financial Services',
    government: 'Government',
    education: 'Education',
    ecommerce: 'E-commerce',
    energy: 'Energy',
    legal: 'Legal'
  };
  return industryMap[industry] || industry.charAt(0).toUpperCase() + industry.slice(1);
}

function formatAccuracyLabel(range: string): string {
  return `${range}%+`;
}

function getDifficultyOrder(difficulty: string): number {
  const order: { [key: string]: number } = {
    beginner: 1,
    intermediate: 2,
    advanced: 3,
    expert: 4
  };
  return order[difficulty] || 5;
}