'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { regexAnalytics } from '../../lib/analytics';

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    // Track page view on route change
    regexAnalytics.trackPageView(pathname);
  }, [pathname]);

  useEffect(() => {
    // Set up global error tracking
    const handleError = (event: ErrorEvent) => {
      // Track errors as events for debugging
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'exception', {
          description: event.message,
          fatal: false,
          page_path: pathname
        });
      }
    };

    window.addEventListener('error', handleError);
    
    return () => {
      window.removeEventListener('error', handleError);
    };
  }, [pathname]);

  return <>{children}</>;
}