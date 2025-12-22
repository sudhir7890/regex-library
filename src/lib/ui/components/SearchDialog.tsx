'use client';

import React, { useState, useEffect } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { cn } from '../utils/cn';

interface SearchResult {
  type: 'pattern' | 'category' | 'tag' | 'guide';
  title: string;
  description: string;
  url: string;
  tags?: string[];
  category?: string;
}

interface SearchDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchDialog({ isOpen, onClose }: SearchDialogProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Sample search data - in real app this would come from API/search service
  const searchData: SearchResult[] = [
    {
      type: 'pattern',
      title: 'Email Validation Strict',
      description: 'RFC 5322 compliant email validation pattern',
      url: '/email-validation-strict',
      tags: ['email', 'validation', 'rfc5322'],
      category: 'validation'
    },
    {
      type: 'pattern',
      title: 'Credit Card Number',
      description: 'Validate credit card numbers for all major providers',
      url: '/credit-card',
      tags: ['payment', 'validation', 'finance'],
      category: 'validation'
    },
    {
      type: 'pattern',
      title: 'Phone Number US',
      description: 'US phone number format validation',
      url: '/phone-number-us',
      tags: ['phone', 'validation', 'us'],
      category: 'validation'
    },
    {
      type: 'category',
      title: 'Email Patterns',
      description: 'All email-related validation patterns',
      url: '/category/email',
    },
    {
      type: 'category',
      title: 'Security Patterns',
      description: 'Security-focused validation patterns',
      url: '/category/security',
    },
    {
      type: 'guide',
      title: 'Email Validation Complete Guide',
      description: 'Everything about email validation with regex',
      url: '/guides/email-validation-complete-guide',
    }
  ];

  // Search functionality
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    setIsLoading(true);
    
    // Simulate API call delay
    const timeoutId = setTimeout(() => {
      const filtered = searchData.filter(item => {
        const searchText = `${item.title} ${item.description} ${item.tags?.join(' ') || ''} ${item.category || ''}`.toLowerCase();
        return searchText.includes(query.toLowerCase());
      });
      
      setResults(filtered);
      setIsLoading(false);
      setSelectedIndex(0);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [query]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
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
            onClose();
          }
          break;
        case 'Escape':
          onClose();
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, results, selectedIndex, onClose]);

  // Focus management
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setQuery('');
      setResults([]);
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const getResultIcon = (type: string) => {
    switch (type) {
      case 'pattern':
        return '🔧';
      case 'category':
        return '📁';
      case 'tag':
        return '🏷️';
      case 'guide':
        return '📖';
      default:
        return '📄';
    }
  };

  const getResultTypeColor = (type: string) => {
    switch (type) {
      case 'pattern':
        return 'text-blue-600 dark:text-blue-400';
      case 'category':
        return 'text-green-600 dark:text-green-400';
      case 'tag':
        return 'text-purple-600 dark:text-purple-400';
      case 'guide':
        return 'text-orange-600 dark:text-orange-400';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="fixed inset-x-4 top-[10vh] mx-auto max-w-2xl">
        <div className="bg-background border rounded-xl shadow-2xl overflow-hidden">
          {/* Search Input */}
          <div className="flex items-center border-b px-4">
            <Search className="h-5 w-5 text-muted-foreground mr-3" />
            <input
              type="text"
              placeholder="Search patterns, categories, guides..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 py-4 bg-transparent text-lg placeholder:text-muted-foreground focus:outline-none"
              autoFocus
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="p-1 hover:bg-muted rounded"
              >
                <X className="h-4 w-4" />
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 hover:bg-muted rounded ml-2"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Results */}
          <div className="max-h-96 overflow-y-auto">
            {isLoading ? (
              <div className="p-8 text-center text-muted-foreground">
                <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full mx-auto mb-2" />
                Searching...
              </div>
            ) : query && results.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground">
                <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <div className="text-lg font-medium mb-2">No results found</div>
                <div className="text-sm">
                  Try searching for "email", "validation", or "phone"
                </div>
              </div>
            ) : results.length > 0 ? (
              <div className="py-2">
                {results.map((result, index) => (
                  <a
                    key={index}
                    href={result.url}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 hover:bg-muted transition-colors group",
                      index === selectedIndex && "bg-muted"
                    )}
                    onClick={onClose}
                  >
                    <span className="text-2xl flex-shrink-0">
                      {getResultIcon(result.type)}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium group-hover:text-primary transition-colors truncate">
                          {result.title}
                        </span>
                        <span className={cn("text-xs px-2 py-0.5 rounded capitalize", getResultTypeColor(result.type))}>
                          {result.type}
                        </span>
                      </div>
                      <div className="text-sm text-muted-foreground truncate">
                        {result.description}
                      </div>
                      {result.tags && (
                        <div className="flex gap-1 mt-1">
                          {result.tags.slice(0, 3).map((tag, tagIndex) => (
                            <span key={tagIndex} className="text-xs px-1.5 py-0.5 bg-muted rounded">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                  </a>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-muted-foreground">
                <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <div className="text-lg font-medium mb-2">Start typing to search</div>
                <div className="text-sm">
                  Search across patterns, categories, tags, and guides
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          {results.length > 0 && (
            <div className="border-t px-4 py-3 text-xs text-muted-foreground">
              <div className="flex items-center justify-between">
                <span>
                  {results.length} result{results.length !== 1 ? 's' : ''} found
                </span>
                <div className="flex gap-4">
                  <span>↑↓ Navigate</span>
                  <span>⏎ Select</span>
                  <span>⎋ Close</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}