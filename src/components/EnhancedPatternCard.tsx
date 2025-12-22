'use client';

import Link from 'next/link';
import { 
  Eye, 
  Heart, 
  Bookmark, 
  Star, 
  CheckCircle2, 
  AlertCircle, 
  Zap, 
  Clock,
  Code,
  Tag
} from 'lucide-react';
import { PatternSearchResult } from '../lib/search-utils';

interface EnhancedPatternCardProps {
  pattern: PatternSearchResult;
  viewMode?: 'grid' | 'list';
  showCategory?: boolean;
  className?: string;
}

export function EnhancedPatternCard({ 
  pattern, 
  viewMode = 'grid', 
  showCategory = true, 
  className = '' 
}: EnhancedPatternCardProps) {
  const difficultyColors = {
    beginner: 'bg-green-100 text-green-800 border-green-200',
    intermediate: 'bg-yellow-100 text-yellow-800 border-yellow-200', 
    advanced: 'bg-orange-100 text-orange-800 border-orange-200',
    expert: 'bg-red-100 text-red-800 border-red-200'
  };

  const performanceIcons = {
    fast: <Zap className="w-4 h-4 text-green-600" />,
    optimized: <Zap className="w-4 h-4 text-green-600" />,
    medium: <Clock className="w-4 h-4 text-yellow-600" />,
    slow: <Clock className="w-4 h-4 text-red-600" />
  };

  const getAccuracyColor = (accuracy: number) => {
    if (accuracy >= 95) return 'text-green-600';
    if (accuracy >= 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getAccuracyIcon = (accuracy: number) => {
    if (accuracy >= 95) return <CheckCircle2 className="w-4 h-4 text-green-600" />;
    if (accuracy >= 80) return <AlertCircle className="w-4 h-4 text-yellow-600" />;
    return <AlertCircle className="w-4 h-4 text-red-600" />;
  };

  if (viewMode === 'list') {
    return (
      <Link href={`/${pattern.slug}`} className={`block group ${className}`}>
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-lg transition-all duration-200 hover:border-primary/50">
          <div className="p-6 p-6">
            <div className="flex items-start gap-6">
              {/* Pattern Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg group-hover:text-primary transition-colors truncate">
                      {pattern.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mt-1 line-clamp-2">
                      {pattern.description}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-2 shrink-0">
                    {pattern.isVerified && (
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    )}
                    {pattern.rating && (
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span className="text-sm font-medium">{pattern.rating.toFixed(1)}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  {showCategory && (
                    <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="outline" className="capitalize">
                      {pattern.category.replace(/-/g, ' ')}
                    </span>
                  )}
                  
                  <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="outline" className="capitalize">
                    {pattern.language}
                  </span>
                  
                  <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="outline" 
                    className={`capitalize ${difficultyColors[pattern.difficulty as keyof typeof difficultyColors] || ''}`}
                  >
                    {pattern.difficulty}
                  </span>
                  
                  <div className="flex items-center gap-1 px-2 py-1 bg-muted rounded text-xs">
                    {getAccuracyIcon(pattern.accuracy)}
                    <span className={getAccuracyColor(pattern.accuracy)}>
                      {pattern.accuracy}% accuracy
                    </span>
                  </div>

                  {pattern.performance && (
                    <div className="flex items-center gap-1 px-2 py-1 bg-muted rounded text-xs">
                      {performanceIcons[pattern.performance.speed as keyof typeof performanceIcons]}
                      <span className="capitalize">{pattern.performance.speed}</span>
                    </div>
                  )}
                </div>

                {/* Tags */}
                {pattern.tags && pattern.tags.length > 0 && (
                  <div className="flex items-center gap-2 mb-3">
                    <Tag className="w-4 h-4 text-muted-foreground" />
                    <div className="flex flex-wrap gap-1">
                      {pattern.tags.slice(0, 5).map((tag, index) => (
                        <span key={index} className="text-xs px-2 py-1 bg-muted rounded text-muted-foreground">
                          {tag}
                        </span>
                      ))}
                      {pattern.tags.length > 5 && (
                        <span className="text-xs px-2 py-1 bg-muted rounded text-muted-foreground">
                          +{pattern.tags.length - 5} more
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Pattern Preview */}
                <div className="bg-muted p-3 rounded font-mono text-sm truncate">
                  {pattern.pattern}
                </div>
              </div>

              {/* Stats */}
              <div className="text-center space-y-2 shrink-0">
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Eye className="w-4 h-4" />
                  <span>{pattern.analytics.views.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Heart className="w-4 h-4" />
                  <span>{pattern.analytics.likes.toLocaleString()}</span>
                </div>
                {pattern.analytics.bookmarks && (
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Bookmark className="w-4 h-4" />
                    <span>{pattern.analytics.bookmarks.toLocaleString()}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  // Grid view (default)
  return (
    <Link href={`/${pattern.slug}`} className={`block group ${className}`}>
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm h-full hover:shadow-lg transition-all duration-200 hover:border-primary/50">
        <div className="p-6 p-6 flex flex-col h-full">
          {/* Header */}
          <div className="flex items-start justify-between gap-2 mb-3">
            <h3 className="font-semibold text-lg group-hover:text-primary transition-colors line-clamp-2 flex-1">
              {pattern.title}
            </h3>
            
            <div className="flex items-center gap-1 shrink-0">
              {pattern.isVerified && (
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              )}
              {pattern.rating && (
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-medium">{pattern.rating.toFixed(1)}</span>
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          <p className="text-muted-foreground text-sm mb-4 flex-1 line-clamp-3">
            {pattern.description}
          </p>

          {/* Badges */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {showCategory && (
              <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="outline" className="text-xs capitalize">
                {pattern.category.replace(/-/g, ' ')}
              </span>
            )}
            
            <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="outline" className="text-xs capitalize">
              {pattern.language}
            </span>
            
            <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="outline" 
              className={`text-xs capitalize ${difficultyColors[pattern.difficulty as keyof typeof difficultyColors] || ''}`}
            >
              {pattern.difficulty}
            </span>
          </div>

          {/* Pattern Preview */}
          <div className="bg-muted p-3 rounded font-mono text-xs mb-4 truncate">
            {pattern.pattern}
          </div>

          {/* Footer Stats */}
          <div className="flex items-center justify-between mt-auto pt-3 border-t">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                {getAccuracyIcon(pattern.accuracy)}
                <span className={getAccuracyColor(pattern.accuracy)}>
                  {pattern.accuracy}%
                </span>
              </div>
              
              {pattern.performance && (
                <div className="flex items-center gap-1">
                  {performanceIcons[pattern.performance.speed as keyof typeof performanceIcons]}
                  <span className="capitalize">{pattern.performance.speed}</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Eye className="w-4 h-4" />
                <span>{pattern.analytics.views > 999 ? `${Math.round(pattern.analytics.views / 1000)}k` : pattern.analytics.views}</span>
              </div>
              <div className="flex items-center gap-1">
                <Heart className="w-4 h-4" />
                <span>{pattern.analytics.likes > 999 ? `${Math.round(pattern.analytics.likes / 1000)}k` : pattern.analytics.likes}</span>
              </div>
            </div>
          </div>

          {/* Tags */}
          {pattern.tags && pattern.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-3 pt-3 border-t">
              {pattern.tags.slice(0, 3).map((tag, index) => (
                <span key={index} className="text-xs px-2 py-1 bg-muted rounded text-muted-foreground">
                  {tag}
                </span>
              ))}
              {pattern.tags.length > 3 && (
                <span className="text-xs px-2 py-1 bg-muted rounded text-muted-foreground">
                  +{pattern.tags.length - 3}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}