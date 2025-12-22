'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Search as SearchIcon, Filter, Grid, List, X } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { PatternSearchResult, SearchParams } from '../lib/search-utils';

interface FunctionalSearchProps {
  initialResults: PatternSearchResult[];
  initialTotal: number;
  initialFilters: any;
  initialParams: SearchParams;
}

export function FunctionalSearch({
  initialResults,
  initialTotal,
  initialFilters,
  initialParams
}: FunctionalSearchProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [results, setResults] = useState(initialResults);
  const [total, setTotal] = useState(initialTotal);
  const [isLoading, setIsLoading] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  
  // Form state
  const [query, setQuery] = useState(initialParams.q || '');
  const [filters, setFilters] = useState({
    category: initialParams.category || '',
    language: initialParams.language || '',
    difficulty: initialParams.difficulty || '',
    accuracy: initialParams.accuracy || '',
    framework: initialParams.framework || '',
    industry: initialParams.industry || ''
  });

  const updateURL = useCallback((newParams: SearchParams) => {
    const params = new URLSearchParams();
    
    Object.entries(newParams).forEach(([key, value]) => {
      if (value && value.toString().trim()) {
        params.set(key, value.toString());
      }
    });
    
    const newURL = params.toString() ? `/search?${params.toString()}` : '/search';
    router.push(newURL);
  }, [router]);

  const handleSearch = useCallback(async () => {
    setIsLoading(true);
    
    const searchParams = {
      q: query,
      ...filters,
      page: '1' // Reset to first page on new search
    };

    try {
      const response = await fetch(`/api/search?${new URLSearchParams(searchParams as any).toString()}`);
      const data = await response.json();
      
      setResults(data.patterns || []);
      setTotal(data.total || 0);
      
      updateURL(searchParams);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setIsLoading(false);
    }
  }, [query, filters, updateURL]);

  const handleFilterChange = (filterType: string, value: string) => {
    const newFilters = { ...filters, [filterType]: value };
    setFilters(newFilters);
  };

  const clearFilter = (filterType: string) => {
    handleFilterChange(filterType, '');
  };

  const clearAllFilters = () => {
    setFilters({
      category: '',
      language: '',
      difficulty: '',
      accuracy: '',
      framework: '',
      industry: ''
    });
    setQuery('');
  };

  const activeFiltersCount = Object.values(filters).filter(Boolean).length + (query ? 1 : 0);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-6 text-foreground">Search Patterns</h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Search through thousands of production-ready regex patterns with advanced filtering.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search for email validation, phone numbers, URLs..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  className="w-full pl-10 pr-4 py-3 text-lg border-0 bg-transparent focus:outline-none focus:ring-0 text-card-foreground placeholder:text-muted-foreground"
                />
              </div>
              <button
                onClick={handleSearch}
                disabled={isLoading}
                className="px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 disabled:opacity-50 transition-colors"
              >
                {isLoading ? 'Searching...' : 'Search'}
              </button>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 border border-border rounded-md hover:bg-muted transition-colors"
            >
              <Filter className="h-4 w-4" />
              Filters
              {activeFiltersCount > 0 && (
                <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                  {activeFiltersCount}
                </span>
              )}
            </button>
            
            {activeFiltersCount > 0 && (
              <button
                onClick={clearAllFilters}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Clear all filters
              </button>
            )}
            
            <span className="text-sm text-muted-foreground">
              {total.toLocaleString()} patterns found
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded ${viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}
            >
              <Grid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded ${viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Active Filters */}
        {activeFiltersCount > 0 && (
          <div className="mb-6">
            <div className="flex flex-wrap gap-2">
              {query && (
                <div className="flex items-center gap-2 px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm">
                  <span>Search: "{query}"</span>
                  <button onClick={() => setQuery('')} className="hover:text-foreground">
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )}
              
              {Object.entries(filters).map(([key, value]) => 
                value && (
                  <div key={key} className="flex items-center gap-2 px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm">
                    <span>{key}: {value}</span>
                    <button onClick={() => clearFilter(key)} className="hover:text-foreground">
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                )
              )}
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          {showFilters && (
            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-lg p-6 sticky top-4">
                <h3 className="text-lg font-semibold mb-4 text-card-foreground">Filters</h3>
                
                <div className="space-y-6">
                  {/* Category Filter */}
                  <div>
                    <h4 className="text-sm font-medium text-card-foreground mb-2">Category</h4>
                    <select
                      value={filters.category}
                      onChange={(e) => handleFilterChange('category', e.target.value)}
                      className="w-full p-2 border border-border rounded bg-background text-foreground"
                    >
                      <option value="">All Categories</option>
                      {initialFilters.categories?.slice(0, 10).map((cat: any) => (
                        <option key={cat.value} value={cat.value}>
                          {cat.label} ({cat.count})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Language Filter */}
                  <div>
                    <h4 className="text-sm font-medium text-card-foreground mb-2">Language</h4>
                    <select
                      value={filters.language}
                      onChange={(e) => handleFilterChange('language', e.target.value)}
                      className="w-full p-2 border border-border rounded bg-background text-foreground"
                    >
                      <option value="">All Languages</option>
                      {initialFilters.languages?.slice(0, 8).map((lang: any) => (
                        <option key={lang.value} value={lang.value}>
                          {lang.label} ({lang.count})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Difficulty Filter */}
                  <div>
                    <h4 className="text-sm font-medium text-card-foreground mb-2">Difficulty</h4>
                    <select
                      value={filters.difficulty}
                      onChange={(e) => handleFilterChange('difficulty', e.target.value)}
                      className="w-full p-2 border border-border rounded bg-background text-foreground"
                    >
                      <option value="">All Difficulties</option>
                      {initialFilters.difficulties?.map((diff: any) => (
                        <option key={diff.value} value={diff.value}>
                          {diff.label} ({diff.count})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Accuracy Filter */}
                  <div>
                    <h4 className="text-sm font-medium text-card-foreground mb-2">Min Accuracy</h4>
                    <select
                      value={filters.accuracy}
                      onChange={(e) => handleFilterChange('accuracy', e.target.value)}
                      className="w-full p-2 border border-border rounded bg-background text-foreground"
                    >
                      <option value="">Any Accuracy</option>
                      <option value="95">95%+</option>
                      <option value="90">90%+</option>
                      <option value="80">80%+</option>
                      <option value="70">70%+</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Results */}
          <div className={showFilters ? 'lg:col-span-3' : 'lg:col-span-4'}>
            {isLoading ? (
              <div className="text-center py-12">
                <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4" />
                <p className="text-muted-foreground">Searching patterns...</p>
              </div>
            ) : results.length === 0 ? (
              <div className="bg-card border border-border rounded-lg p-12 text-center">
                <SearchIcon className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                <h3 className="text-lg font-semibold mb-2 text-card-foreground">No patterns found</h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your search terms or filters.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className={viewMode === 'grid' 
                ? 'grid md:grid-cols-2 xl:grid-cols-3 gap-6' 
                : 'space-y-4'
              }>
                {results.map((pattern) => (
                  <Link
                    key={pattern.slug}
                    href={`/${pattern.slug}`}
                    className="block group"
                  >
                    {viewMode === 'grid' ? (
                      <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-all group-hover:border-primary/50">
                        <h3 className="text-lg font-semibold mb-2 text-card-foreground group-hover:text-primary transition-colors">
                          {pattern.title}
                        </h3>
                        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                          {pattern.description}
                        </p>
                        
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <span className="bg-muted text-muted-foreground px-2 py-1 rounded">
                              {pattern.category}
                            </span>
                            <span className="text-muted-foreground">
                              {pattern.language}
                            </span>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground">
                              {pattern.accuracy}%
                            </span>
                            <span className="text-muted-foreground/80">
                              {pattern.analytics.views.toLocaleString()} views
                            </span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-card border border-border rounded-lg p-4 hover:shadow-md transition-all group-hover:border-primary/50">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold mb-1 text-card-foreground group-hover:text-primary transition-colors">
                              {pattern.title}
                            </h3>
                            <p className="text-muted-foreground text-sm mb-2 line-clamp-1">
                              {pattern.description}
                            </p>
                            
                            <div className="flex items-center gap-3 text-xs">
                              <span className="bg-muted text-muted-foreground px-2 py-1 rounded">
                                {pattern.category}
                              </span>
                              <span className="text-muted-foreground">{pattern.language}</span>
                              <span className="text-muted-foreground">{pattern.difficulty}</span>
                            </div>
                          </div>
                          
                          <div className="text-right text-xs ml-4">
                            <div className="text-muted-foreground mb-1">
                              {pattern.accuracy}% accuracy
                            </div>
                            <div className="text-muted-foreground/80">
                              {pattern.analytics.views.toLocaleString()} views
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}