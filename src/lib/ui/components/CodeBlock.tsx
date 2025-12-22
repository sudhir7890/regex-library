import { CopyButton } from './CopyButton';

export function CodeBlock({
  code,
  language,
  filename,
}: {
  code: string;
  language: string;
  filename?: string;
}) {
  return (
    <figure className="relative my-6 rounded-lg border border-border overflow-hidden group">
      {filename && (
        <figcaption className="flex items-center justify-between bg-muted px-4 py-2 text-sm border-b border-border">
          <span className="font-mono text-muted-foreground">{filename}</span>
          <CopyButton text={code} />
        </figcaption>
      )}
      <div className="overflow-x-auto text-sm">
        <pre className="p-4 bg-muted/50 text-sm">
          <code className={`language-${language}`}>{code}</code>
        </pre>
      </div>
      {!filename && (
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition">
          <CopyButton text={code} />
        </div>
      )}
    </figure>
  );
}