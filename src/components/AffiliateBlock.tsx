'use client';

import { useState } from 'react';
import { X, ExternalLink, Star } from 'lucide-react';
import { AffiliateProgram } from '../config/affiliates';

interface AffiliateBlockProps {
  affiliate: AffiliateProgram;
  className?: string;
}

export function AffiliateBlock({ affiliate, className = '' }: AffiliateBlockProps) {
  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed) {
    return null;
  }

  const handleClick = () => {
    // Track affiliate click for analytics
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'affiliate_click', {
        affiliate_id: affiliate.id,
        affiliate_name: affiliate.name,
        affiliate_type: affiliate.type
      });
    }
  };

  return (
    <div className={`bg-gradient-to-br from-primary/5 via-primary/10 to-primary/5 border border-primary/20 rounded-lg relative ${className}`}>
      {/* Dismiss Button */}
      <button
        onClick={() => setIsDismissed(true)}
        className="absolute top-3 right-3 p-1 hover:bg-background/20 rounded-full transition-colors"
        aria-label="Dismiss recommendation"
      >
        <X className="h-4 w-4 text-muted-foreground" />
      </button>

      <div className="p-6">
        {/* Header */}
        <div className="flex items-start gap-3 mb-4">
          <Star className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-card-foreground">{affiliate.name}</h3>
              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-primary/10 text-primary">
                Sponsored
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {affiliate.description}
            </p>
          </div>
        </div>

        {/* Benefits */}
        <div className="mb-4">
          <div className="space-y-2">
            {affiliate.benefits.slice(0, 3).map((benefit, index) => (
              <div key={index} className="flex items-start gap-2">
                <span className="text-primary text-xs mt-1">✓</span>
                <span className="text-sm text-muted-foreground">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div>
          <a
            href={affiliate.url}
            target="_blank"
            rel="noopener noreferrer sponsored"
            onClick={handleClick}
            className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-md hover:bg-primary/90 transition-colors"
          >
            <span>{affiliate.ctaText}</span>
            <ExternalLink className="h-4 w-4" />
          </a>
          
          <div className="mt-3 text-xs text-muted-foreground text-center">
            Partnership with {affiliate.partner}
          </div>
        </div>
      </div>
    </div>
  );
}