import Link from 'next/link';

interface CommandProps {
  slug: string;
  title: string;
  description: string;
  command: string;
  category: string;
  difficulty: string;
  riskLevel: string;
  osCompatibility: {
    linux?: string;
    macos?: string;
    windows?: string;
  };
  tags: string[];
}

export function CommandCard({ command }: { command: CommandProps }) {
  const getRiskColor = (level: string) => {
    switch (level) {
      case 'safe': return 'bg-green-500/10 text-green-500';
      case 'low': return 'bg-green-500/10 text-green-500';
      case 'moderate': return 'bg-yellow-500/10 text-yellow-500';
      case 'high': return 'bg-red-500/10 text-red-500';
      default: return 'bg-gray-500/10 text-gray-500';
    }
  };

  const getOSIcon = (os: string) => {
    switch (os) {
      case 'linux': return '🐧';
      case 'macos': return '🍎';
      case 'windows': return '🪟';
      default: return '💻';
    }
  };

  return (
    <div className="p-6 border border-border rounded-lg hover:border-primary transition group bg-card">
      <div className="flex items-start justify-between mb-3">
        <Link href={`/${command.slug}`} className="flex-1">
          <h3 className="font-semibold group-hover:text-primary transition text-lg">
            {command.title}
          </h3>
        </Link>
        <span className={`text-xs px-2 py-1 rounded ${getRiskColor(command.riskLevel)}`}>
          {command.riskLevel}
        </span>
      </div>
      
      <Link href={`/${command.slug}`}>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {command.description}
        </p>
      </Link>

      {/* Command Preview */}
      <div className="mb-4 p-3 bg-muted rounded font-mono text-sm overflow-x-auto">
        <code className="text-primary">{command.command}</code>
      </div>

      {/* OS Compatibility */}
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs text-muted-foreground">Compatible:</span>
        {Object.keys(command.osCompatibility).map((os) => (
          <span key={os} className="text-sm" title={`${os}: ${command.osCompatibility[os as keyof typeof command.osCompatibility]}`}>
            {getOSIcon(os)}
          </span>
        ))}
      </div>

      {/* Tags */}
      {command.tags && command.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {command.tags.slice(0, 3).map((tag: string, index: number) => (
            <Link
              key={index}
              href={`/tags/${tag}`}
              className="text-xs px-2 py-1 bg-muted hover:bg-muted/80 rounded transition-colors"
            >
              #{tag}
            </Link>
          ))}
          {command.tags.length > 3 && (
            <span className="text-xs px-2 py-1 text-muted-foreground">
              +{command.tags.length - 3}
            </span>
          )}
        </div>
      )}

      <div className="flex items-center gap-4 text-xs text-muted-foreground">
        <span className="capitalize">{command.category}</span>
        <span className="capitalize">{command.difficulty}</span>
      </div>
    </div>
  );
}