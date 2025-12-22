import { Suspense } from 'react';
import { loadAllPatterns, searchPatterns, parseSearchParams } from '../../lib/search-utils';
import { FunctionalSearch } from '../../components/FunctionalSearch';

export const metadata = {
  title: 'Search Regex Patterns - RegexLibrary',
  description: 'Search through thousands of production-ready regex patterns with advanced filtering options.',
};

async function SearchPageContent({ searchParams }: { searchParams: any }) {
  const params = parseSearchParams(new URLSearchParams(searchParams));
  
  // Load patterns server-side
  const allPatterns = loadAllPatterns();
  const results = searchPatterns(allPatterns, params);
  
  return (
    <FunctionalSearch
      initialResults={results.patterns}
      initialTotal={results.total}
      initialFilters={results.filters}
      initialParams={params}
    />
  );
}

export default function SearchPage({ searchParams }: { searchParams: any }) {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-muted-foreground">Loading search...</p>
        </div>
      </div>
    }>
      <SearchPageContent searchParams={searchParams} />
    </Suspense>
  );
}