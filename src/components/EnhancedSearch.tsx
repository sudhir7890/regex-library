'use client';

import { useState } from 'react';
import { Search, Filter, X } from 'lucide-react';

interface EnhancedSearchProps {
  onSearch?: (query: string, filters: any) => void;
  placeholder?: string;
  showFilters?: boolean;
}

export function EnhancedSearch({ 
  onSearch, 
  placeholder = "Search patterns...",
  showFilters = true 
}: EnhancedSearchProps) {
  const [query, setQuery] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [filters, setFilters] = useState({
    category: '',
    difficulty: '',
    language: '',
    verified: false
  });

  const handleSearch = () => {
    if (onSearch) {
      onSearch(query, filters);
    }
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      difficulty: '',
      language: '',
      verified: false
    });
    setShowAdvanced(false);
  };

  const categories = ['Email', 'Phone', 'URL', 'Security', 'Validation'];
  const difficulties = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];
  const languages = ['JavaScript', 'Python', 'Java', 'PHP', 'C#'];

  return (
    <div className="space-y-6">
      {/* Main Search Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-12 pr-4 py-4 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        {showFilters && (
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <Filter className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Quick Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={handleSearch}
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium"
          >
            Search
          </button>
          
          {showFilters && Object.values(filters).some(v => v) && (
            <button
              onClick={clearFilters}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 text-sm flex items-center gap-1"
            >
              <X className="h-4 w-4" />
              Clear filters
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span>Popular:</span>
          {['Email', 'Phone', 'URL'].map((term) => (
            <button
              key={term}
              onClick={() => setQuery(term)}
              className="text-blue-600 hover:underline"
            >
              {term}
            </button>
          ))}
        </div>
      </div>

      {/* Advanced Filters */}
      {showFilters && showAdvanced && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900">Advanced Filters</h3>
            <button
              onClick={() => setShowAdvanced(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                value={filters.category}
                onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Difficulty
              </label>
              <select
                value={filters.difficulty}
                onChange={(e) => setFilters(prev => ({ ...prev, difficulty: e.target.value }))}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All difficulties</option>
                {difficulties.map((diff) => (
                  <option key={diff} value={diff}>{diff}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Language
              </label>
              <select
                value={filters.language}
                onChange={(e) => setFilters(prev => ({ ...prev, language: e.target.value }))}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All languages</option>
                {languages.map((lang) => (
                  <option key={lang} value={lang}>{lang}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.verified}
                onChange={(e) => setFilters(prev => ({ ...prev, verified: e.target.checked }))}
                className="rounded text-blue-600"
              />
              <span className="text-sm text-gray-700">Verified patterns only</span>
            </label>
          </div>
        </div>
      )}
    </div>
  );
}