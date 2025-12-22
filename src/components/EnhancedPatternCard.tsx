import Link from 'next/link';

interface Pattern {
  slug: string;
  title: string;
  description: string;
  category: string;
  difficulty: string;
  language: string;
  accuracy: number;
  tags: string[];
  analytics: {
    views: number;
    likes: number;
  };
}

interface EnhancedPatternCardProps {
  pattern: Pattern;
  viewMode?: 'grid' | 'list';
  className?: string;
  showTags?: boolean;
}

export function EnhancedPatternCard({
  pattern,
  viewMode = 'grid',
  className = '',
  showTags = true
}: EnhancedPatternCardProps) {
  const difficultyColors: Record<string, string> = {
    beginner: 'bg-green-100 text-green-800',
    intermediate: 'bg-yellow-100 text-yellow-800',
    advanced: 'bg-red-100 text-red-800',
    expert: 'bg-purple-100 text-purple-800'
  };

  if (viewMode === 'list') {
    return (
      <Link href={`/${pattern.slug}`} className={`block group ${className}`}>
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-lg transition-all duration-200 hover:border-blue-500">
          <div className="p-6">
            <div className="flex items-start gap-6">
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2 group-hover:text-blue-600 transition-colors">
                  {pattern.title}
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {pattern.description}
                </p>
                
                <div className="flex items-center gap-3 text-xs">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full font-medium ${difficultyColors[pattern.difficulty] || 'bg-gray-100 text-gray-800'}`}>
                    {pattern.difficulty}
                  </span>
                  <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded-full">
                    {pattern.category}
                  </span>
                  <span className="text-gray-500">
                    {pattern.language}
                  </span>
                  <span className="text-gray-500">
                    {pattern.analytics.views} views
                  </span>
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-sm font-medium text-green-600 mb-1">
                  {pattern.accuracy}% accuracy
                </div>
                <div className="text-xs text-gray-500">
                  {pattern.analytics.likes} likes
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/${pattern.slug}`} className={`block group ${className}`}>
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-lg transition-all duration-200 hover:border-blue-500">
        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-lg font-semibold group-hover:text-blue-600 transition-colors line-clamp-2">
              {pattern.title}
            </h3>
            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ml-2 ${difficultyColors[pattern.difficulty] || 'bg-gray-100 text-gray-800'}`}>
              {pattern.difficulty}
            </span>
          </div>
          
          <p className="text-gray-600 text-sm mb-4 line-clamp-3">
            {pattern.description}
          </p>
          
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                {pattern.category}
              </span>
              <span className="text-gray-500 text-xs">
                {pattern.language}
              </span>
            </div>
            <div className="flex items-center gap-3 text-xs text-gray-500">
              <span>{pattern.analytics.views} views</span>
              <span className="text-green-600 font-medium">{pattern.accuracy}%</span>
            </div>
          </div>
          
          {showTags && pattern.tags.length > 0 && (
            <div className="mt-3 pt-3 border-t border-gray-100">
              <div className="flex flex-wrap gap-1">
                {pattern.tags.slice(0, 3).map((tag, index) => (
                  <span 
                    key={index} 
                    className="inline-flex items-center px-1.5 py-0.5 rounded text-xs bg-gray-100 text-gray-700"
                  >
                    #{tag}
                  </span>
                ))}
                {pattern.tags.length > 3 && (
                  <span className="text-xs text-gray-500">
                    +{pattern.tags.length - 3} more
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}