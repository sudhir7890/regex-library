import Link from 'next/link';

const NETWORK_SITES = [
  { name: 'RegexLibrary', url: 'https://regexlibrary.io' },
  { name: 'CLIVault', url: 'https://clivault.dev' },
  { name: 'ErrorGraph', url: 'https://errorgraph.dev' },
  { name: 'ConfigGraph', url: 'https://configgraph.dev' },
  { name: 'SQLQueryHub', url: 'https://sqlqueryhub.dev' },
  { name: 'APICompass', url: 'https://apicompass.dev' },
  { name: 'CloudCostOptimizer', url: 'https://cloudcostoptimizer.dev' },
  { name: 'WarrantyWiki', url: 'https://warrantywiki.com' },
  { name: 'PetClaimAI', url: 'https://petclaimai.com' },
];

export function Footer({ currentSite }: { currentSite: string }) {
  const otherSites = NETWORK_SITES.filter(site => 
    !site.url.includes(currentSite)
  );

  return (
    <footer className="border-t border-border bg-muted/30 mt-20">
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        <div className="grid md:grid-cols-5 gap-8 mb-8">
          <div>
            <h3 className="font-bold mb-4 text-primary">RegexLibrary</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Production-ready regex patterns for modern developers
            </p>
            <div className="flex gap-2">
              <Link 
                href="/patterns" 
                className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded hover:bg-primary/90"
              >
                Browse Patterns
              </Link>
              <Link 
                href="/search" 
                className="text-xs border border-border px-2 py-1 rounded hover:bg-muted"
              >
                Search
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Explore</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/patterns" className="text-muted-foreground hover:text-primary transition-colors">All Patterns</Link></li>
              <li><Link href="/categories" className="text-muted-foreground hover:text-primary transition-colors">Categories</Link></li>
              <li><Link href="/guides" className="text-muted-foreground hover:text-primary transition-colors">Pattern Guides</Link></li>
              <li><Link href="/search" className="text-muted-foreground hover:text-primary transition-colors">Advanced Search</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Popular Categories</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/category/email" className="text-muted-foreground hover:text-primary transition-colors">Email Validation</Link></li>
              <li><Link href="/category/phone" className="text-muted-foreground hover:text-primary transition-colors">Phone Numbers</Link></li>
              <li><Link href="/category/url" className="text-muted-foreground hover:text-primary transition-colors">URL Patterns</Link></li>
              <li><Link href="/category/password" className="text-muted-foreground hover:text-primary transition-colors">Password Security</Link></li>
              <li><Link href="/category/date" className="text-muted-foreground hover:text-primary transition-colors">Date & Time</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/guides/email-validation-complete-guide" className="text-muted-foreground hover:text-primary transition-colors">Email Guide</Link></li>
              <li><Link href="/guides/security-regex-patterns" className="text-muted-foreground hover:text-primary transition-colors">Security Guide</Link></li>
              <li><Link href="/guides/log-monitoring-patterns" className="text-muted-foreground hover:text-primary transition-colors">Log Analysis Guide</Link></li>
              <li><Link href="/analytics" className="text-muted-foreground hover:text-primary transition-colors">Usage Analytics</Link></li>
              <li><Link href="/faq" className="text-muted-foreground hover:text-primary transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">DevTools Network</h4>
            <div className="space-y-2 text-sm">
              {otherSites.slice(0, 5).map(site => (
                <a
                  key={site.url}
                  href={site.url}
                  className="block text-muted-foreground hover:text-primary transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {site.name} →
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} DevTools Network. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}