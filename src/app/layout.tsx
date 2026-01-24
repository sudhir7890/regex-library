import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { Footer } from '../lib/ui/components/Footer';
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
                  <a href="https://regex-library.pages.dev" className="text-primary font-medium cursor-pointer">Regex Library</a>
                  <a href="https://cli-vault.pages.dev" className="hover:text-primary cursor-pointer">CLI Vault</a>
                  <a href="https://error-graph.pages.dev" className="hover:text-primary cursor-pointer">Error Graph</a>
                  <a href="https://api-compass.pages.dev" className="hover:text-primary cursor-pointer">API Compass</a>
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
      
      <Footer currentSite="regexlibrary" />
        </div>
    </body>
    </html>
  );
}