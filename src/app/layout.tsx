import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { AnalyticsProvider } from './components/AnalyticsProvider';
import { Header } from '../lib/ui/components/Header';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['400', '500', '600'], // Only load needed weights
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500'], // Reduce weights for code examples
});

export const metadata: Metadata = {
  title: {
    default: 'RegexLibrary - 10,000+ Production-Ready Regex Patterns',
    template: '%s | RegexLibrary',
  },
  description: '10,000+ battle-tested regex patterns for email validation, phone numbers, URLs, dates, and more. Includes test cases, performance metrics, and code examples for JavaScript, Python, and PHP.',
  keywords: ['regex', 'regular expressions', 'patterns', 'validation', 'javascript', 'python', 'php', 'email validation', 'phone number', 'url validation', 'date format', 'credit card', 'security'],
  authors: [{ name: 'DevTools Network' }],
  creator: 'DevTools Network',
  publisher: 'DevTools Network',
  metadataBase: new URL('https://regexlibrary.io'),
  alternates: {
    canonical: 'https://regexlibrary.io',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://regexlibrary.io',
    title: 'RegexLibrary - 10,000+ Production-Ready Regex Patterns',
    description: '10,000+ battle-tested regex patterns with test cases, performance metrics, and code examples. Used by 47k+ developers worldwide.',
    siteName: 'RegexLibrary',
    images: [
      {
        url: 'https://regexlibrary.io/og-image.png',
        width: 1200,
        height: 630,
        alt: 'RegexLibrary - Production-Ready Regex Patterns',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RegexLibrary - 10,000+ Production-Ready Regex Patterns',
    description: 'Battle-tested regex patterns with test cases and examples. Used by 47k+ developers.',
    creator: '@regexlibrary',
    site: '@regexlibrary',
    images: ['https://regexlibrary.io/twitter-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.GOOGLE_VERIFICATION_CODE || '',
    other: {
      'msvalidate.01': process.env.BING_VERIFICATION_CODE || '',
    },
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.ico' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      { url: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Apply dark mode immediately to prevent flash
              try {
                const theme = localStorage.getItem('theme') || 'dark';
                if (theme === 'dark') {
                  document.documentElement.classList.add('dark');
                }
              } catch (e) {
                // Default to dark mode if localStorage fails
                document.documentElement.classList.add('dark');
              }
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        <div>
          {/* Network Navigation */}
          <div className="bg-muted border-b">
            <div className="container mx-auto px-4">
              <div className="flex items-center justify-between h-10 text-sm">
                <div className="flex items-center gap-6">
                  <span className="text-muted-foreground">DevTools Network:</span>
                  <a href="https://regex-library.pages.dev" className="text-primary font-medium">Regex Library</a>
                  <a href="https://cli-vault.pages.dev" className="hover:text-primary">CLI Vault</a>
                  <a href="https://error-graph.pages.dev" className="hover:text-primary">Error Graph</a>
                  <a href="https://api-compass.pages.dev" className="hover:text-primary">API Compass</a>
                  <span className="text-muted-foreground">+5 more</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-muted-foreground">Last updated: 3 min ago</span>
                </div>
              </div>
            </div>
          </div>

          <Header siteName="RegexLibrary" tagline="Battle-tested regex patterns" />
          <main className="min-h-screen">
            {children}
          </main>
      
      {/* Production Footer */}
      <footer className="bg-muted border-t mt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold mb-4">Regex Library</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="/patterns" className="text-muted-foreground hover:text-foreground">Browse Patterns</a></li>
                <li><a href="/categories" className="text-muted-foreground hover:text-foreground">Categories</a></li>
                <li><a href="/languages" className="text-muted-foreground hover:text-foreground">Languages</a></li>
                <li><a href="/dashboard" className="text-muted-foreground hover:text-foreground">Your Dashboard</a></li>
                <li><a href="/contributors" className="text-muted-foreground hover:text-foreground">Contributors</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">DevTools Network</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="https://cli-vault.pages.dev" className="text-muted-foreground hover:text-foreground">CLI Vault</a></li>
                <li><a href="https://error-graph.pages.dev" className="text-muted-foreground hover:text-foreground">Error Graph</a></li>
                <li><a href="https://api-compass.pages.dev" className="text-muted-foreground hover:text-foreground">API Compass</a></li>
                <li><a href="https://sql-query-hub.pages.dev" className="text-muted-foreground hover:text-foreground">SQL Query Hub</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Resources</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="/quality" className="text-muted-foreground hover:text-foreground">Quality & Validation</a></li>
                <li><a href="/guides" className="text-muted-foreground hover:text-foreground">Guides</a></li>
                <li><a href="/api" className="text-muted-foreground hover:text-foreground">API Documentation</a></li>
                <li><a href="/changelog" className="text-muted-foreground hover:text-foreground">Changelog</a></li>
                <li><a href="/status" className="text-muted-foreground hover:text-foreground">Status Page</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Community</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="/discord" className="text-muted-foreground hover:text-foreground">Discord (12k members)</a></li>
                <li><a href="/github" className="text-muted-foreground hover:text-foreground">GitHub</a></li>
                <li><a href="/newsletter" className="text-muted-foreground hover:text-foreground">Newsletter</a></li>
                <li><a href="/contribute" className="text-muted-foreground hover:text-foreground">Contribute</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t mt-8 pt-8 flex justify-between items-center text-sm text-muted-foreground">
            <div>© 2024 DevTools Network. Used by 47k+ developers worldwide.</div>
            <div className="flex gap-4">
              <a href="/privacy">Privacy</a>
              <a href="/terms">Terms</a>
              <a href="/security">Security</a>
            </div>
          </div>
        </div>
      </footer>
        </div>
    </body>
    </html>
  );
}