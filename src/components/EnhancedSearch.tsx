'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { 
  Search, 
  Filter, 
  X, 
  ChevronDown, 
  ChevronLeft, 
  ChevronRight,
  Grid,
  List,
  SlidersHorizontal
} from 'lucide-react';
import Link from 'next/link';
import { EnhancedPatternCard } from './EnhancedPatternCard';
import { 
  SearchParams, 
  SearchResults, 
  PatternSearchResult,
  buildSearchUrl, 
  parseSearchParams 
} from '../lib/search-utils';

interface EnhancedSearchProps {
  initialResults: SearchResults;
  basePath?: string;
}

export function EnhancedSearch({ initialResults, basePath = '/search' }: EnhancedSearchProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [results, setResults] = useState<SearchResults>(initialResults);
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Parse current URL parameters
  const currentParams = useMemo(() => {
    return parseSearchParams(searchParams);
  }, [searchParams]);

  // Update URL when filters change
  const updateUrl = useCallback((newParams: Partial<SearchParams>) => {
    const updatedParams = { ...currentParams, ...newParams };
    
    // Remove empty parameters
    Object.keys(updatedParams).forEach(key => {
      if (!updatedParams[key as keyof SearchParams]) {
        delete updatedParams[key as keyof SearchParams];
      }
    });

    // Reset to page 1 when filters change (except when explicitly changing page)
    if (!newParams.page) {
      delete updatedParams.page;
    }

    const url = buildSearchUrl(updatedParams, basePath);
    router.push(url, { scroll: false });
  }, [currentParams, router, basePath]);

  // Handle search query change
  const handleSearchChange = useCallback((query: string) => {
    updateUrl({ q: query || undefined });
  }, [updateUrl]);

  // Handle filter changes
  const handleFilterChange = useCallback((filterType: keyof SearchParams, value: string | undefined) => {
    updateUrl({ [filterType]: value });
  }, [updateUrl]);

  // Handle sort change
  const handleSortChange = useCallback((sortBy: string) => {
    updateUrl({ sort: sortBy });
  }, [updateUrl]);

  // Handle pagination
  const handlePageChange = useCallback((page: number) => {
    updateUrl({ page: page.toString() });
  }, [updateUrl]);

  // Clear all filters
  const clearFilters = useCallback(() => {
    router.push(basePath);
  }, [router, basePath]);

  // Check if any filters are active
  const hasActiveFilters = useMemo(() => {
    return Object.values(currentParams).some(value => value && value.toString().trim());
  }, [currentParams]);

  const sortOptions = [
    { value: 'relevance', label: 'Relevance' },
    { value: 'popularity', label: 'Popularity' },
    { value: 'accuracy', label: 'Accuracy' },
    { value: 'alphabetical', label: 'Alphabetical' },
    { value: 'newest', label: 'Newest' },
    { value: 'difficulty', label: 'Difficulty' }
  ];

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <div className="space-y-4">
        {/* Main Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
          <input
            type="text"
            placeholder="Search patterns by title, description, tags, or category..."
            value={currentParams.q || ''}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base"
          />
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
              <ChevronDown className={`h-4 w-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>

            {hasActiveFilters && (
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" variant="ghost"
                onClick={clearFilters}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
                Clear Filters
              </button>
            )}

            <div className="text-sm text-muted-foreground">
              {results.total.toLocaleString()} patterns found
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Sort */}
            <select
              value={currentParams.sort || 'relevance'}
              onChange={(e) => handleSortChange(e.target.value)}
              className="px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            {/* View Mode Toggle */}
            <div className="flex border border-border rounded-lg">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className="rounded-r-none border-0"
              >
                <Grid className="h-4 w-4" />
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                className="rounded-l-none border-0"
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2">
          {currentParams.q && (
            <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="secondary" className="flex items-center gap-1">
              Search: "{currentParams.q}"
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" variant="ghost"
                size="sm"
                className="h-4 w-4 p-0 ml-1"
                onClick={() => handleFilterChange('q', undefined)}
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
          {currentParams.category && (
            <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="secondary" className="flex items-center gap-1">
              Category: {currentParams.category}
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" variant="ghost"
                size="sm"
                className="h-4 w-4 p-0 ml-1"
                onClick={() => handleFilterChange('category', undefined)}
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
          {currentParams.language && (
            <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="secondary" className="flex items-center gap-1">
              Language: {currentParams.language}
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" variant="ghost"
                size="sm"
                className="h-4 w-4 p-0 ml-1"
                onClick={() => handleFilterChange('language', undefined)}
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
          {currentParams.difficulty && (
            <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="secondary" className="flex items-center gap-1">
              Difficulty: {currentParams.difficulty}
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" variant="ghost"
                size="sm"
                className="h-4 w-4 p-0 ml-1"
                onClick={() => handleFilterChange('difficulty', undefined)}
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
        </div>
      )}

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold" className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filter Options
            </h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Categories */}
              <div>
                <h4 className="font-medium mb-3">Categories</h4>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {results.filters.categories.slice(0, 10).map(category => (
                    <label key={category.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        checked={currentParams.category === category.value}
                        onChange={(e) => handleFilterChange('category', e.target.checked ? category.value : undefined)}
                        className="rounded border-border"
                      />
                      <span className="text-sm flex-1">{category.label}</span>
                      <span className="text-xs text-muted-foreground">({category.count})</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Languages */}
              <div>
                <h4 className="font-medium mb-3">Languages</h4>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {results.filters.languages.slice(0, 10).map(language => (
                    <label key={language.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="language"
                        checked={currentParams.language === language.value}
                        onChange={(e) => handleFilterChange('language', e.target.checked ? language.value : undefined)}
                        className="rounded border-border"
                      />
                      <span className="text-sm flex-1">{language.label}</span>
                      <span className="text-xs text-muted-foreground">({language.count})</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Difficulties */}
              <div>
                <h4 className="font-medium mb-3">Difficulty</h4>
                <div className="space-y-2">
                  {results.filters.difficulties.map(difficulty => (
                    <label key={difficulty.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="difficulty"
                        checked={currentParams.difficulty === difficulty.value}
                        onChange={(e) => handleFilterChange('difficulty', e.target.checked ? difficulty.value : undefined)}
                        className="rounded border-border"
                      />
                      <span className="text-sm flex-1">{difficulty.label}</span>
                      <span className="text-xs text-muted-foreground">({difficulty.count})</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Accuracy */}
              <div>
                <h4 className="font-medium mb-3">Minimum Accuracy</h4>
                <div className="space-y-2">
                  {results.filters.accuracyRanges.map(range => (
                    <label key={range.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="accuracy"
                        checked={currentParams.accuracy === range.value}
                        onChange={(e) => handleFilterChange('accuracy', e.target.checked ? range.value : undefined)}
                        className="rounded border-border"
                      />
                      <span className="text-sm flex-1">{range.label}</span>
                      <span className="text-xs text-muted-foreground">({range.count})</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      <div className="space-y-6">
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            <span className="ml-3 text-muted-foreground">Loading patterns...</span>
          </div>
        ) : results.patterns.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-muted-foreground text-lg mb-4">No patterns found</div>
            <p className="text-muted-foreground mb-6">
              Try adjusting your search criteria or clearing filters
            </p>
            {hasActiveFilters && (
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" onClick={clearFilters}>
                Clear All Filters
              </button>
            )}
          </div>
        ) : (
          <>
            {/* Results Grid/List */}
            <div className={
              viewMode === 'grid' 
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" 
                : "space-y-4"
            }>
              {results.patterns.map(pattern => (
                <EnhancedPatternCard 
                  key={pattern.slug} 
                  pattern={pattern}
                  viewMode={viewMode}
                />
              ))}
            </div>

            {/* Pagination */}
            {results.totalPages > 1 && (
              <div className="flex justify-center items-center gap-2">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" variant="outline"
                  onClick={() => handlePageChange(results.page - 1)}
                  disabled={results.page <= 1}
                  className="flex items-center gap-1"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </button>

                <div className="flex items-center gap-1">
                  {Array.from({ length: Math.min(5, results.totalPages) }, (_, i) => {
                    const pageNum = Math.max(1, results.page - 2) + i;
                    if (pageNum > results.totalPages) return null;

                    return (
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" key={pageNum}
                        variant={pageNum === results.page ? "default" : "outline"}
                        onClick={() => handlePageChange(pageNum)}
                        className="w-10 h-10 p-0"
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                  
                  {results.totalPages > 5 && results.page < results.totalPages - 2 && (
                    <>
                      <span className="px-2 text-muted-foreground">...</span>
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" variant="outline"
                        onClick={() => handlePageChange(results.totalPages)}
                        className="w-10 h-10 p-0"
                      >
                        {results.totalPages}
                      </button>
                    </>
                  )}
                </div>

                <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" variant="outline"
                  onClick={() => handlePageChange(results.page + 1)}
                  disabled={results.page >= results.totalPages}
                  className="flex items-center gap-1"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* Results Summary */}
            <div className="text-center text-sm text-muted-foreground">
              Showing {((results.page - 1) * results.pageSize) + 1} to{' '}
              {Math.min(results.page * results.pageSize, results.total)} of{' '}
              {results.total.toLocaleString()} patterns
            </div>
          </>
        )}
      </div>
    </div>
  );
}