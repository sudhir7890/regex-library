'use client';

import { useState } from 'react';
import { ExternalLink, X, Star, Check } from 'lucide-react';
import type { AffiliateProgram } from '../../config/affiliates';

interface AffiliateBlockProps {
  program: AffiliateProgram;
  url: string;
  className?: string;
}

export function AffiliateBlock({ program, url, className = '' }: AffiliateBlockProps) {
  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed || !url) {
    return null;
  }

  return (
    <div className={`bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200 rounded-lg ${className}`}>
      <div className="p-6 pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-900">Recommended Tool</span>
            <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-white border border-gray-300 text-gray-700">Sponsored</span>
          </div>
          <button
            onClick={() => setIsDismissed(true)}
            className="text-gray-500 hover:text-gray-700 p-1 -mt-1 -mr-1"
            aria-label="Dismiss"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div className="px-6 pb-6 pt-0">
        <div className="space-y-3">
          {/* Program Header */}
          <div>
            <h4 className="font-semibold text-blue-900 mb-1">{program.label}</h4>
            <p className="text-sm text-blue-800 leading-relaxed">
              {program.description}
            </p>
          </div>

          {/* Benefits */}
          {program.benefits && program.benefits.length > 0 && (
            <div className="space-y-1">
              {program.benefits.slice(0, 3).map((benefit, index) => (
                <div key={index} className="flex items-center gap-2 text-xs text-blue-800">
                  <Check className="w-3 h-3 text-blue-600 flex-shrink-0" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          )}

          {/* CTA Button */}
          <div className="pt-2">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors w-full justify-center"
            >
              <span>{program.cta}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}