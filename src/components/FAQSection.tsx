'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { FAQData, FAQItem } from '../lib/faq-generator';

interface FAQSectionProps {
  faqData: FAQData;
  patternTitle: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
}

function FAQAccordion({ items }: FAQAccordionProps) {
  const [openItems, setOpenItems] = useState<Set<number>>(new Set([0])); // First item open by default

  const toggleItem = (index: number) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index);
    } else {
      newOpenItems.add(index);
    }
    setOpenItems(newOpenItems);
  };

  const categoryColors = {
    'usage': 'border-l-blue-500 bg-blue-50 dark:bg-blue-900/20 dark:border-l-blue-400',
    'implementation': 'border-l-green-500 bg-green-50 dark:bg-green-900/20 dark:border-l-green-400',
    'troubleshooting': 'border-l-orange-500 bg-orange-50 dark:bg-orange-900/20 dark:border-l-orange-400',
    'best-practices': 'border-l-purple-500 bg-purple-50 dark:bg-purple-900/20 dark:border-l-purple-400',
    'alternatives': 'border-l-gray-500 bg-muted dark:border-l-gray-400'
  };

  const categoryIcons = {
    'usage': '🚀',
    'implementation': '⚙️',
    'troubleshooting': '🔧',
    'best-practices': '✅',
    'alternatives': '🔄'
  };

  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div 
          key={index}
          className={`border border-border rounded-lg transition-all duration-200 hover:shadow-md ${
            openItems.has(index) ? 'shadow-lg' : 'shadow-sm'
          }`}
        >
          <button
            onClick={() => toggleItem(index)}
            className={`w-full text-left p-4 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-lg transition-colors ${
              openItems.has(index) 
                ? `${categoryColors[item.category]} border-l-4` 
                : 'hover:bg-muted'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-lg" role="img" aria-label={item.category}>
                  {categoryIcons[item.category]}
                </span>
                <h4 className="text-lg font-semibold text-card-foreground pr-4">
                  {item.question}
                </h4>
              </div>
              <div className="flex-shrink-0">
                {openItems.has(index) ? (
                  <ChevronUp className="w-5 h-5 text-muted-foreground" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-muted-foreground" />
                )}
              </div>
            </div>
          </button>
          
          {openItems.has(index) && (
            <div className="px-4 pb-4">
              <div className="pt-3 border-t border-border">
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                  {item.answer}
                </p>
                <div className="mt-3">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground">
                    {item.category.replace('-', ' ')}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function FAQSection({ faqData, patternTitle }: FAQSectionProps) {
  if (!faqData || !faqData.items || faqData.items.length === 0) {
    return null;
  }

  return (
    <>
      {/* Schema.org structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqData.schemaOrg)
        }}
      />

      {/* Visible FAQ section */}
      <section className="mt-12" aria-labelledby="faq-heading">
        <div className="bg-card border border-border rounded-lg shadow-sm">
          <div className="px-6 py-4 border-b border-border">
            <div className="flex items-center space-x-3">
              <HelpCircle className="w-6 h-6 text-primary" />
              <h3 id="faq-heading" className="text-lg font-semibold text-card-foreground">
                Frequently Asked Questions
              </h3>
            </div>
            <p className="text-muted-foreground mt-2">
              Common questions and answers about implementing and using the{' '}
              <span className="font-semibold text-card-foreground">{patternTitle}</span> pattern.
            </p>
          </div>
          
          <div className="p-6">
            <FAQAccordion items={faqData.items} />
            
            {/* Call-to-action */}
            <div className="mt-8 p-4 bg-gradient-to-r from-primary/5 to-primary/10 rounded-lg border border-primary/20">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-primary text-sm font-bold">?</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-card-foreground mb-1">
                    Need more help?
                  </h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Try our interactive pattern tester above, explore related patterns, or check out our comprehensive guides.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
                      Test Pattern
                    </button>
                    <button className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 hover:bg-green-200 transition-colors dark:bg-green-900/20 dark:text-green-300 dark:hover:bg-green-900/30">
                      View Examples
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}