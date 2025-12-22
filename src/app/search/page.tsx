import { Suspense } from 'react';
import { EnhancedSearch } from '../../components/EnhancedSearch';
import { loadAllPatterns, searchPatterns } from '../../lib/search-utils';

export const revalidate = 3600; // ISR: revalidate every hour

export const metadata = {
  title: 'Advanced Regex Pattern Search - RegexLibrary',
  description: 'Search through 41,000+ production-ready regex patterns with advanced filtering by language, difficulty, category, and more.',
  keywords: ['regex search', 'pattern finder', 'regular expression search', 'filter patterns', 'regex library search']
};

export default async function SearchPage() {
  // Load all patterns server-side for ISR
  const allPatterns = loadAllPatterns();
  
  // Create initial search results
  const initialResults = searchPatterns(allPatterns, {});
  
  const pageTitle = 'Advanced Pattern Search';
  const pageDescription = `Search through ${allPatterns.length.toLocaleString()}+ production-ready regex patterns. Advanced filtering by language, difficulty, category, and more.`;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <H1 className="mb-6">
            {pageTitle}
          </H1>
          
          <Lead className="mb-8 max-w-3xl mx-auto">
            {pageDescription}
          </Lead>

          {/* Search Stats */}
          <div className="flex justify-center gap-8 text-sm text-muted-foreground">
            <div>
              <span className="font-semibold text-foreground">{allPatterns.length.toLocaleString()}</span>
              <span className="ml-1">Total Patterns</span>
            </div>
            <div>
              <span className="font-semibold text-foreground">{initialResults.total.toLocaleString()}</span>
              <span className="ml-1">Available</span>
            </div>
          </div>
        </div>

        {/* Search Interface */}
        <Suspense fallback={
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            <span className="ml-3 text-muted-foreground">Loading search interface...</span>
          </div>
        }>
          <EnhancedSearch initialResults={initialResults} />
        </Suspense>
      </div>
    </div>
  );
}