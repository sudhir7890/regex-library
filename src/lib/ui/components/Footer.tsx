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
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold mb-4">DevTools Network</h3>
            <p className="text-sm text-muted-foreground">
              Production-ready tools and patterns for developers
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-muted-foreground hover:text-foreground">Home</Link></li>
              <li><Link href="/categories" className="text-muted-foreground hover:text-foreground">Categories</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-foreground">About</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-semibold mb-4">Other Sites in Network</h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {otherSites.slice(0, 6).map(site => (
                <a
                  key={site.url}
                  href={site.url}
                  className="text-muted-foreground hover:text-primary transition"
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