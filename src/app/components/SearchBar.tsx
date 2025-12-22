'use client';

import { useState, useEffect, useRef } from 'react';
import { Search, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface SearchResult {
  type: 'pattern' | 'category' | 'tag';
  title: string;
  description: string;
  url: string;
}

export function SearchBar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Sample search data
  const searchData: SearchResult[] = [
    {
      type: 'pattern',
      title: 'Email Validation Strict',
      description: 'RFC 5322 compliant email validation',
      url: '/email-validation-strict'
    },
    {
      type: 'pattern',
      title: 'Credit Card Number',
      description: 'Validate credit card numbers',
      url: '/credit-card'
    },
    {
      type: 'pattern',
      title: 'Phone Number US',
      description: 'US phone number validation',
      url: '/phone-number-us'
    },
    {
      type: 'pattern',
      title: 'Date Format',
      description: 'Date validation MM/DD/YYYY',
      url: '/date-format'
    },
    {
      type: 'pattern',
      title: 'ZIP Code',
      description: 'US ZIP code validation',
      url: '/zip-code'
    },
    {
      type: 'category',
      title: 'Email Patterns',
      description: 'Email validation patterns',
      url: '/category/email'
    },
    {
      type: 'category',
      title: 'Validation Patterns',
      description: 'Input validation patterns',
      url: '/category/validation'
    },
    {
      type: 'tag',
      title: '#email',
      description: 'Email related patterns',
      url: '/tags/email'
    },
    {
      type: 'tag',
      title: '#validation',
      description: 'Validation patterns',
      url: '/tags/validation'
    }
  ];

  // Search functionality
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setIsOpen(false);
      return;
    }

    const filtered = searchData.filter(item => {
      const searchText = `${item.title} ${item.description}`.toLowerCase();
      return searchText.includes(query.toLowerCase());
    });

    setResults(filtered);
    setIsOpen(filtered.length > 0);
    setSelectedIndex(0);
  }, [query]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setSelectedIndex(prev => Math.min(prev + 1, results.length - 1));
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSelectedIndex(prev => Math.max(prev - 1, 0));
          break;
        case 'Enter':
          e.preventDefault();
          if (results[selectedIndex]) {
            window.location.href = results[selectedIndex].url;
          }
          break;
        case 'Escape':
          setIsOpen(false);
          setQuery('');
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, results, selectedIndex]);

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getResultIcon = (type: string) => {
    switch (type) {
      case 'pattern': return '🔧';
      case 'category': return '📁';
      case 'tag': return '🏷️';
      default: return '📄';
    }
  };

  return (
    <div className="max-w-md mx-auto mb-8 relative" ref={containerRef}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search patterns, languages, or use cases..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query && setIsOpen(true)}
          className="flex h-12 w-full rounded-md border border-input bg-background pl-10 pr-3 py-2 text-lg ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        />
      </div>

      {/* Search Results Dropdown */}
      {isOpen && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-background border border-input rounded-md shadow-lg z-50 max-h-96 overflow-y-auto">
          <div className="py-2">
            {results.slice(0, 8).map((result, index) => (
              <Link
                key={index}
                href={result.url}
                className={`flex items-center gap-3 px-4 py-3 hover:bg-muted transition-colors ${
                  index === selectedIndex ? 'bg-muted' : ''
                }`}
                onClick={() => setIsOpen(false)}
              >
                <span className="text-lg">{getResultIcon(result.type)}</span>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm">{result.title}</div>
                  <div className="text-xs text-muted-foreground truncate">
                    {result.description}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground" />
              </Link>
            ))}
          </div>

          {results.length > 8 && (
            <div className="border-t px-4 py-2 text-xs text-muted-foreground">
              +{results.length - 8} more results
            </div>
          )}
        </div>
      )}
    </div>
  );
}