'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';

interface AdvancedSearchProps {
  onSearch: (query: string, filters: SearchFilters) => void;
}

interface SearchFilters {
  categories: string[];
  languages: string[];
  difficulties: string[];
  verified: boolean;
  highAccuracy: boolean;
}

export function AdvancedSearch({ onSearch }: AdvancedSearchProps) {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<SearchFilters>({
    categories: [],
    languages: [],
    difficulties: [],
    verified: false,
    highAccuracy: false
  });

  const categories = ['Email', 'Phone', 'URL', 'Security', 'Validation', 'Forms'];
  const languages = ['JavaScript', 'Python', 'Java', 'PHP', 'C#', 'Go'];
  const difficulties = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

  const handleSearch = () => {
    onSearch(query, filters);
  };

  const toggleFilter = (type: keyof Pick<SearchFilters, 'categories' | 'languages' | 'difficulties'>, value: string) => {
    setFilters(prev => ({
      ...prev,
      [type]: prev[type].includes(value)
        ? prev[type].filter(item => item !== value)
        : [...prev[type], value]
    }));
  };

  const toggleBoolean = (key: keyof Pick<SearchFilters, 'verified' | 'highAccuracy'>) => {
    setFilters(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for email validation, phone numbers, URLs..."
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
      </div>

      {/* Quick Toggles */}
      <div className="flex items-center gap-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.verified}
            onChange={() => toggleBoolean('verified')}
            className="rounded text-blue-600"
          />
          <span className="text-sm text-gray-700">Verified patterns only</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.highAccuracy}
            onChange={() => toggleBoolean('highAccuracy')}
            className="rounded text-blue-600"
          />
          <span className="text-sm text-gray-700">High accuracy (95%+)</span>
        </label>
      </div>

      {/* Categories */}
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-3">Categories</h3>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => toggleFilter('categories', category)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                filters.categories.includes(category)
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Languages */}
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-3">Languages</h3>
        <div className="flex flex-wrap gap-2">
          {languages.map((language) => (
            <button
              key={language}
              onClick={() => toggleFilter('languages', language)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                filters.languages.includes(language)
                  ? 'bg-green-100 text-green-800'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {language}
            </button>
          ))}
        </div>
      </div>

      {/* Difficulties */}
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-3">Difficulty</h3>
        <div className="flex flex-wrap gap-2">
          {difficulties.map((difficulty) => (
            <button
              key={difficulty}
              onClick={() => toggleFilter('difficulties', difficulty)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                filters.difficulties.includes(difficulty)
                  ? 'bg-purple-100 text-purple-800'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {difficulty}
            </button>
          ))}
        </div>
      </div>

      {/* Search Button */}
      <div className="pt-4">
        <button
          onClick={handleSearch}
          className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Search Patterns
        </button>
      </div>

      {/* Active Filters Summary */}
      {(filters.categories.length > 0 || filters.languages.length > 0 || filters.difficulties.length > 0 || filters.verified || filters.highAccuracy) && (
        <div className="pt-4 border-t border-gray-200">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Active filters:</h4>
          <div className="flex flex-wrap gap-1 text-xs">
            {filters.verified && (
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">Verified</span>
            )}
            {filters.highAccuracy && (
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">High Accuracy</span>
            )}
            {filters.categories.map(category => (
              <span key={category} className="bg-gray-100 text-gray-800 px-2 py-1 rounded">{category}</span>
            ))}
            {filters.languages.map(language => (
              <span key={language} className="bg-gray-100 text-gray-800 px-2 py-1 rounded">{language}</span>
            ))}
            {filters.difficulties.map(difficulty => (
              <span key={difficulty} className="bg-gray-100 text-gray-800 px-2 py-1 rounded">{difficulty}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}