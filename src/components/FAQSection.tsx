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
    'usage': 'border-l-blue-500 bg-blue-50',
    'implementation': 'border-l-green-500 bg-green-50',
    'troubleshooting': 'border-l-orange-500 bg-orange-50',
    'best-practices': 'border-l-purple-500 bg-purple-50',
    'alternatives': 'border-l-gray-500 bg-gray-50'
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
          className={`border border-gray-200 rounded-lg transition-all duration-200 hover:shadow-md ${
            openItems.has(index) ? 'shadow-lg' : 'shadow-sm'
          }`}
        >
          <button
            onClick={() => toggleItem(index)}
            className={`w-full text-left p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-lg transition-colors ${
              openItems.has(index) 
                ? `${categoryColors[item.category]} border-l-4` 
                : 'hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-lg" role="img" aria-label={item.category}>
                  {categoryIcons[item.category]}
                </span>
                <h4 className="text-lg font-semibold text-gray-900 pr-4">
                  {item.question}
                </h4>
              </div>
              <div className="flex-shrink-0">
                {openItems.has(index) ? (
                  <ChevronUp className="w-5 h-5 text-gray-600" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-600" />
                )}
              </div>
            </div>
          </button>
          
          {openItems.has(index) && (
            <div className="px-4 pb-4">
              <div className="pt-3 border-t border-gray-200">
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {item.answer}
                </p>
                <div className="mt-3">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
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
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <HelpCircle className="w-6 h-6 text-blue-600" />
              <h3 className="text-lg font-semibold" id="faq-heading" className="text-2xl font-bold text-gray-900">
                Frequently Asked Questions
              </h3>
            </div>
            <p className="text-gray-600 mt-2">
              Common questions and answers about implementing and using the{' '}
              <span className="font-semibold">{patternTitle}</span> pattern.
            </p>
          </div>
          
          <div className="p-6">
            <FAQAccordion items={faqData.items} />
            
            {/* Call-to-action */}
            <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 text-sm font-bold">?</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-gray-900 mb-1">
                    Need more help?
                  </h4>
                  <p className="text-sm text-gray-600 mb-3">
                    Try our interactive pattern tester above, explore related patterns, or check out our comprehensive guides.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 hover:bg-blue-200 transition-colors">
                      Test Pattern
                    </button>
                    <button className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 hover:bg-green-200 transition-colors">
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