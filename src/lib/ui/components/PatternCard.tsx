import Link from 'next/link';

export function PatternCard({ pattern }: { pattern: any }) {
  return (
    <div className="p-6 border border-border rounded-lg hover:border-primary transition group">
      <div className="flex items-start justify-between mb-3">
        <Link href={`/${pattern.slug}`} className="flex-1">
          <h3 className="font-semibold group-hover:text-primary transition">
            {pattern.title}
          </h3>
        </Link>
        <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded">
          {pattern.language}
        </span>
      </div>
      
      <Link href={`/${pattern.slug}`}>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {pattern.description}
        </p>
      </Link>

      {/* Tags */}
      {pattern.tags && pattern.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {pattern.tags.slice(0, 3).map((tag: string, index: number) => (
            <Link
              key={index}
              href={`/tags/${tag}`}
              onClick={(e) => e.stopPropagation()}
              className="text-xs px-2 py-1 bg-muted hover:bg-muted/80 rounded transition-colors"
            >
              #{tag}
            </Link>
          ))}
          {pattern.tags.length > 3 && (
            <span className="text-xs px-2 py-1 text-muted-foreground">
              +{pattern.tags.length - 3}
            </span>
          )}
        </div>
      )}

      <div className="flex items-center gap-4 text-xs text-muted-foreground">
        <span>{pattern.accuracy}% accurate</span>
        <span className="capitalize">{pattern.difficulty}</span>
      </div>
    </div>
  );
}