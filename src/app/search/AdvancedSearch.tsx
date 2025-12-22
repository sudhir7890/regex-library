'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Search, Filter, X, ChevronDown } from 'lucide-react';

interface Pattern {
  slug: string;
  title: string;
  description: string;
  language: string;
  difficulty: string;
  accuracy: number;
  tags: string[];
  category: string;
  analytics: {
    views: number;
    likes: number;
  };
}

interface SearchFilters {
  query: string;
  languages: string[];
  difficulties: string[];
  categories: string[];
  minAccuracy: number;
  sortBy: 'relevance' | 'popularity' | 'accuracy' | 'title';
  sortOrder: 'asc' | 'desc';
}

const LANGUAGES = ['javascript', 'python', 'java', 'php', 'csharp', 'ruby', 'go', 'rust'];
const DIFFICULTIES = ['beginner', 'intermediate', 'advanced'];
const CATEGORIES = ['email', 'password', 'phone', 'url', 'date', 'credit-card', 'security', 'file', 'network'];
const SORT_OPTIONS = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'popularity', label: 'Popularity' },
  { value: 'accuracy', label: 'Accuracy' },
  { value: 'title', label: 'Alphabetical' }
];

export function AdvancedSearch() {
  const [patterns, setPatterns] = useState<Pattern[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    languages: [],
    difficulties: [],
    categories: [],
    minAccuracy: 0,
    sortBy: 'relevance',
    sortOrder: 'desc'
  });
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    loadPatterns();
  }, []);

  const loadPatterns = async () => {
    try {
      setLoading(true);
      
      // Simulate loading patterns from API or static files
      // In production, this would fetch from your content API
      const mockPatterns: Pattern[] = Array.from({ length: 50 }, (_, i) => ({
        slug: `pattern-${i}`,
        title: `Pattern ${i + 1}: ${CATEGORIES[i % CATEGORIES.length]} validation`,
        description: `Advanced ${CATEGORIES[i % CATEGORIES.length]} validation pattern for production applications`,
        language: LANGUAGES[i % LANGUAGES.length],
        difficulty: DIFFICULTIES[i % DIFFICULTIES.length],
        accuracy: 85 + Math.floor(Math.random() * 15),
        tags: ['validation', 'regex', CATEGORIES[i % CATEGORIES.length]],
        category: CATEGORIES[i % CATEGORIES.length],
        analytics: {
          views: Math.floor(Math.random() * 10000),
          likes: Math.floor(Math.random() * 500)
        }
      }));
      
      setPatterns(mockPatterns);
    } catch (error) {
      console.error('Failed to load patterns:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredPatterns = useMemo(() => {
    let result = patterns;

    // Text search
    if (filters.query) {
      const query = filters.query.toLowerCase();
      result = result.filter(pattern =>
        pattern.title.toLowerCase().includes(query) ||
        pattern.description.toLowerCase().includes(query) ||
        pattern.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // Language filter
    if (filters.languages.length > 0) {
      result = result.filter(pattern => filters.languages.includes(pattern.language));
    }

    // Difficulty filter
    if (filters.difficulties.length > 0) {
      result = result.filter(pattern => filters.difficulties.includes(pattern.difficulty));
    }

    // Category filter
    if (filters.categories.length > 0) {
      result = result.filter(pattern => filters.categories.includes(pattern.category));
    }

    // Accuracy filter
    if (filters.minAccuracy > 0) {
      result = result.filter(pattern => pattern.accuracy >= filters.minAccuracy);
    }

    // Sorting
    result.sort((a, b) => {
      let comparison = 0;
      
      switch (filters.sortBy) {
        case 'popularity':
          comparison = b.analytics.views - a.analytics.views;
          break;
        case 'accuracy':
          comparison = b.accuracy - a.accuracy;
          break;
        case 'title':
          comparison = a.title.localeCompare(b.title);
          break;
        case 'relevance':
        default:
          // Simple relevance: combine views, likes, and accuracy
          const scoreA = a.analytics.views * 0.001 + a.analytics.likes * 0.1 + a.accuracy;
          const scoreB = b.analytics.views * 0.001 + b.analytics.likes * 0.1 + b.accuracy;
          comparison = scoreB - scoreA;
          break;
      }

      return filters.sortOrder === 'asc' ? comparison * -1 : comparison;
    });

    return result;
  }, [patterns, filters]);

  const updateFilter = <K extends keyof SearchFilters>(
    key: K,
    value: SearchFilters[K]
  ) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const toggleArrayFilter = <K extends keyof Pick<SearchFilters, 'languages' | 'difficulties' | 'categories'>>(
    key: K,
    value: string
  ) => {
    setFilters(prev => ({
      ...prev,
      [key]: prev[key].includes(value)
        ? prev[key].filter(item => item !== value)
        : [...prev[key], value]
    }));
  };

  const clearFilters = () => {
    setFilters({
      query: '',
      languages: [],
      difficulties: [],
      categories: [],
      minAccuracy: 0,
      sortBy: 'relevance',
      sortOrder: 'desc'
    });
  };

  const hasActiveFilters = 
    filters.query ||
    filters.languages.length > 0 ||
    filters.difficulties.length > 0 ||
    filters.categories.length > 0 ||
    filters.minAccuracy > 0;

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
        <input
          type="text"
          placeholder="Search patterns by title, description, or tags..."
          value={filters.query}
          onChange={(e) => updateFilter('query', e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Filter Toggle */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center space-x-2 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white hover:bg-gray-700 transition-colors"
        >
          <Filter className="h-4 w-4" />
          <span>Filters</span>
          <ChevronDown className={`h-4 w-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
        </button>

        <div className="flex items-center space-x-4">
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center space-x-2 px-3 py-1 text-sm text-gray-400 hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
              <span>Clear Filters</span>
            </button>
          )}
          
          <select
            value={`${filters.sortBy}-${filters.sortOrder}`}
            onChange={(e) => {
              const [sortBy, sortOrder] = e.target.value.split('-') as [typeof filters.sortBy, typeof filters.sortOrder];
              updateFilter('sortBy', sortBy);
              updateFilter('sortOrder', sortOrder);
            }}
            className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm"
          >
            {SORT_OPTIONS.map(option => (
              <React.Fragment key={option.value}>
                <option value={`${option.value}-desc`}>{option.label} (High to Low)</option>
                <option value={`${option.value}-asc`}>{option.label} (Low to High)</option>
              </React.Fragment>
            ))}
          </select>
        </div>
      </div>

      {/* Advanced Filters */}
      {showFilters && (
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Languages */}
            <div>
              <h3 className="text-sm font-medium text-gray-300 mb-3">Languages</h3>
              <div className="space-y-2">
                {LANGUAGES.map(language => (
                  <label key={language} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={filters.languages.includes(language)}
                      onChange={() => toggleArrayFilter('languages', language)}
                      className="rounded border-gray-600 bg-gray-700 text-blue-500 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-300 capitalize">{language}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Difficulties */}
            <div>
              <h3 className="text-sm font-medium text-gray-300 mb-3">Difficulty</h3>
              <div className="space-y-2">
                {DIFFICULTIES.map(difficulty => (
                  <label key={difficulty} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={filters.difficulties.includes(difficulty)}
                      onChange={() => toggleArrayFilter('difficulties', difficulty)}
                      className="rounded border-gray-600 bg-gray-700 text-blue-500 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-300 capitalize">{difficulty}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div>
              <h3 className="text-sm font-medium text-gray-300 mb-3">Categories</h3>
              <div className="space-y-2">
                {CATEGORIES.map(category => (
                  <label key={category} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={filters.categories.includes(category)}
                      onChange={() => toggleArrayFilter('categories', category)}
                      className="rounded border-gray-600 bg-gray-700 text-blue-500 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-300 capitalize">{category}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Accuracy */}
            <div>
              <h3 className="text-sm font-medium text-gray-300 mb-3">Minimum Accuracy</h3>
              <input
                type="range"
                min="0"
                max="100"
                value={filters.minAccuracy}
                onChange={(e) => updateFilter('minAccuracy', parseInt(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>0%</span>
                <span>{filters.minAccuracy}%</span>
                <span>100%</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-gray-300">
            {loading ? 'Loading...' : `Found ${filteredPatterns.length} patterns`}
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-gray-800 rounded-lg p-6 animate-pulse">
                <div className="h-4 bg-gray-700 rounded mb-4"></div>
                <div className="h-3 bg-gray-700 rounded mb-2"></div>
                <div className="h-3 bg-gray-700 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        ) : filteredPatterns.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 text-lg mb-4">No patterns found</div>
            <p className="text-gray-500">
              Try adjusting your search criteria or clearing filters
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPatterns.map(pattern => (
              <PatternCard key={pattern.slug} pattern={pattern} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}