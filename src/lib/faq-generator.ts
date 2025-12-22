/**
 * Dynamic FAQ Generation System for SEO Optimization
 * Generates relevant FAQ content for pattern pages based on:
 * - Pattern slug and category
 * - Language-specific queries
 * - High-value keyword mappings
 * - Common developer questions
 */

export interface FAQItem {
  question: string;
  answer: string;
  category: 'usage' | 'implementation' | 'troubleshooting' | 'best-practices' | 'alternatives';
}

export interface FAQData {
  items: FAQItem[];
  schemaOrg: any; // Schema.org structured data
}

// High-value keyword mappings for popular patterns
const HIGH_VALUE_KEYWORDS = {
  'email-validation': [
    'email regex validation',
    'validate email address',
    'email format checker',
    'regex email pattern'
  ],
  'password-validation': [
    'password strength regex',
    'strong password validation',
    'password complexity rules'
  ],
  'phone-number': [
    'phone number validation',
    'mobile number regex',
    'international phone format'
  ],
  'url-validation': [
    'url regex pattern',
    'validate web address',
    'link validation regex'
  ],
  'ip-address': [
    'ip address validation',
    'regex for ip',
    'validate ip address format'
  ],
  'sql-injection': [
    'prevent sql injection',
    'sql injection detection',
    'secure database queries'
  ],
  'xss-prevention': [
    'prevent xss attacks',
    'cross site scripting protection',
    'sanitize user input'
  ]
};

// Common question templates organized by category
const QUESTION_TEMPLATES = {
  usage: [
    'How to use {pattern} in {language}?',
    'What is the best way to implement {pattern}?',
    'When should I use {pattern} for {category}?',
    'How to validate {category} using {pattern}?'
  ],
  implementation: [
    'How to implement {pattern} in {language}?',
    'What are the code examples for {pattern}?',
    'How to integrate {pattern} with {framework}?',
    'Best practices for {pattern} implementation?'
  ],
  troubleshooting: [
    'Why is my {pattern} not working?',
    'Common {pattern} errors and solutions?',
    'How to debug {pattern} issues?',
    'What are the limitations of {pattern}?'
  ],
  'best-practices': [
    'What are the best practices for {pattern}?',
    'How to optimize {pattern} performance?',
    'Security considerations for {pattern}?',
    'How to test {pattern} thoroughly?'
  ],
  alternatives: [
    'What are alternatives to {pattern}?',
    'How does {pattern} compare to other solutions?',
    'When not to use {pattern}?',
    'What are the pros and cons of {pattern}?'
  ]
};

// Answer templates based on pattern properties
const ANSWER_TEMPLATES = {
  usage: {
    general: 'This {difficulty} level {category} pattern is designed for {useCase}. It provides {accuracy}% accuracy with {performance} performance. The pattern {pattern} can be used to validate {category} in production applications.',
    language: 'To use this pattern in {language}, implement it as shown in our code examples. The pattern is optimized for {language} applications and includes proper error handling and validation logic.',
    framework: 'This pattern integrates well with popular {language} frameworks. Check our implementation examples for specific framework integration patterns and best practices.'
  },
  implementation: {
    code: 'Implementation involves using the regex pattern {pattern} with proper validation logic. Our code examples show production-ready implementations in {language} with comprehensive error handling.',
    testing: 'Test this pattern using our provided test cases including {passingCount} passing examples and {failingCount} failing cases. This ensures proper validation behavior in your application.',
    validation: 'The pattern includes built-in validation with {accuracy}% accuracy based on {testCount} test cases. Follow our examples for proper input sanitization and error handling.'
  },
  troubleshooting: {
    common: 'Common issues include incorrect escaping, case sensitivity, and input sanitization. Ensure your input is properly trimmed and formatted before applying the regex pattern.',
    performance: 'If experiencing performance issues, consider the pattern complexity {complexity}. Our optimized version provides {performance} performance with minimal memory usage.',
    accuracy: 'With {accuracy}% accuracy, this pattern handles most common cases. For edge cases or specialized requirements, consider using additional validation layers.'
  }
};

/**
 * Generates FAQ content for a pattern based on its properties
 */
export function generateFAQ(pattern: {
  slug: string;
  title: string;
  category: string;
  language: string;
  difficulty: string;
  useCase: string;
  pattern: string;
  accuracy: number;
  testCount?: number;
  performance?: { speed: string; complexity?: string };
  testCases?: { passing: string[]; failing: string[] };
  tags: string[];
}): FAQData {
  const { slug, title, category, language, difficulty, useCase, accuracy, testCount, performance, testCases } = pattern;

  const faqs: FAQItem[] = [];

  // Generate 3-5 questions using template system
  const patternName = title.toLowerCase();
  const passingCount = testCases?.passing?.length || 0;
  const failingCount = testCases?.failing?.length || 0;

  // 1. Primary usage question
  const usageQuestion = QUESTION_TEMPLATES.usage[0]
    .replace('{pattern}', patternName)
    .replace('{language}', language)
    .replace('{category}', category);

  const usageAnswer = ANSWER_TEMPLATES.usage.general
    .replace('{difficulty}', difficulty)
    .replace('{category}', category)
    .replace('{useCase}', useCase)
    .replace('{accuracy}', accuracy.toString())
    .replace('{performance}', performance?.speed || 'good')
    .replace('{pattern}', pattern.pattern);

  faqs.push({
    question: usageQuestion,
    answer: usageAnswer,
    category: 'usage'
  });

  // 2. Implementation question
  const implQuestion = QUESTION_TEMPLATES.implementation[0]
    .replace('{pattern}', patternName)
    .replace('{language}', language);

  const implAnswer = ANSWER_TEMPLATES.implementation.code
    .replace('{pattern}', pattern.pattern)
    .replace('{language}', language);

  faqs.push({
    question: implQuestion,
    answer: implAnswer,
    category: 'implementation'
  });

  // 3. Best practices question
  const practicesQuestion = QUESTION_TEMPLATES['best-practices'][0]
    .replace('{pattern}', patternName);

  const practicesAnswer = `For optimal results with this ${difficulty} ${category} pattern, follow these best practices: validate input before processing, handle edge cases properly, and test thoroughly using our ${passingCount} test cases. Consider performance implications and implement proper error handling for production use.`;

  faqs.push({
    question: practicesQuestion,
    answer: practicesAnswer,
    category: 'best-practices'
  });

  // 4. Troubleshooting question (if accuracy < 100%)
  if (accuracy < 100) {
    const troubleQuestion = QUESTION_TEMPLATES.troubleshooting[0]
      .replace('{pattern}', patternName);

    const troubleAnswer = ANSWER_TEMPLATES.troubleshooting.accuracy
      .replace('{accuracy}', accuracy.toString());

    faqs.push({
      question: troubleQuestion,
      answer: troubleAnswer,
      category: 'troubleshooting'
    });
  }

  // 5. High-value keyword question (for popular patterns)
  const keywordBase = slug.split('-')[0] + '-' + slug.split('-')[1];
  const keywords = HIGH_VALUE_KEYWORDS[keywordBase as keyof typeof HIGH_VALUE_KEYWORDS];
  
  if (keywords && keywords.length > 0) {
    const keywordQuestion = `How to ${keywords[0].replace('regex ', '').replace(' regex', '')} effectively?`;
    const keywordAnswer = `This pattern is specifically designed for ${keywords[0]} with high accuracy. It handles common edge cases and provides production-ready validation for ${category} applications. Use our code examples and test cases for reliable implementation.`;

    faqs.push({
      question: keywordQuestion,
      answer: keywordAnswer,
      category: 'usage'
    });
  }

  // Generate Schema.org structured data
  const schemaOrg = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return { items: faqs, schemaOrg };
}

/**
 * Gets high-priority keywords for SEO optimization
 */
export function getHighPriorityKeywords(slug: string): string[] {
  const keywordBase = slug.split('-')[0] + '-' + slug.split('-')[1];
  return HIGH_VALUE_KEYWORDS[keywordBase as keyof typeof HIGH_VALUE_KEYWORDS] || [];
}

/**
 * Generates FAQ for specific high-value patterns with enhanced content
 */
export function generateEnhancedFAQ(slug: string, pattern: any): FAQData {
  try {
    // Generate base FAQ for all patterns
    const baseFAQ = generateFAQ(pattern);
    
    // Add category-specific enhanced questions for relevant patterns
    if (slug.includes('security') || pattern.category?.includes('security') || pattern.tags?.includes('security')) {
      baseFAQ.items.push({
        question: 'What security considerations should I keep in mind?',
        answer: 'When implementing security patterns, remember that regex alone is not sufficient. Always combine with proper input sanitization, output encoding, and additional security layers. This pattern helps detect potential threats but should be part of a comprehensive security strategy.',
        category: 'best-practices'
      });
    }

    if (slug.includes('email') || pattern.category?.includes('email') || pattern.tags?.includes('email')) {
      baseFAQ.items.push({
        question: 'Does this pattern comply with RFC standards?',
        answer: `This email validation pattern provides ${pattern.accuracy}% accuracy for common use cases. While it handles most standard email formats, for strict RFC compliance in enterprise applications, consider additional validation layers or specialized email validation libraries.`,
        category: 'implementation'
      });

      baseFAQ.items.push({
        question: 'How does this pattern handle international email addresses?',
        answer: 'This pattern supports most international email formats including Unicode domains and special characters commonly used in email addresses. For comprehensive international email validation, combine this pattern with proper encoding checks and domain validation.',
        category: 'implementation'
      });
    }

    if (slug.includes('password') || pattern.category?.includes('password') || pattern.tags?.includes('password')) {
      baseFAQ.items.push({
        question: 'What password strength does this pattern enforce?',
        answer: `This password validation pattern enforces ${pattern.difficulty} security requirements. It validates complexity rules while maintaining usability. For enhanced security, combine with additional entropy checks and breach detection.`,
        category: 'best-practices'
      });

      baseFAQ.items.push({
        question: 'Can users bypass this password validation?',
        answer: 'Client-side regex validation should always be paired with server-side validation. This pattern provides immediate user feedback but must be enforced on the backend for true security.',
        category: 'troubleshooting'
      });
    }

    if (slug.includes('phone') || pattern.category?.includes('phone') || pattern.tags?.includes('phone')) {
      baseFAQ.items.push({
        question: 'Does this pattern support international phone formats?',
        answer: 'This phone validation pattern supports common international formats including country codes and various formatting styles. For complete international phone validation, consider using specialized phone number libraries alongside this pattern.',
        category: 'implementation'
      });
    }

    if (slug.includes('url') || pattern.category?.includes('url') || pattern.tags?.includes('url')) {
      baseFAQ.items.push({
        question: 'What URL schemes does this pattern support?',
        answer: 'This URL validation pattern supports HTTP, HTTPS, and common schemes. It validates domain structure and basic URL format while handling most real-world URL variations encountered in web applications.',
        category: 'implementation'
      });
    }

    // Add performance-related FAQ for complex patterns
    if (pattern.difficulty === 'advanced' || pattern.difficulty === 'expert') {
      baseFAQ.items.push({
        question: 'What are the performance considerations for this pattern?',
        answer: `This ${pattern.difficulty} pattern has ${pattern.performance?.speed || 'good'} performance characteristics. For high-volume applications, consider pattern compilation, input length limits, and caching to optimize performance. Our benchmarks show reliable performance across various input sizes.`,
        category: 'best-practices'
      });
    }

    // Add testing-related FAQ
    baseFAQ.items.push({
      question: 'How can I test this pattern thoroughly?',
      answer: `Use our ${pattern.testCount || 5} test cases as a starting point, including ${pattern.testCases?.passing?.length || 0} positive and ${pattern.testCases?.failing?.length || 0} negative examples. For production use, extend testing with edge cases specific to your application's requirements and real user data.`,
      category: 'implementation'
    });

    // Update schema.org data with all FAQ items
    baseFAQ.schemaOrg.mainEntity = baseFAQ.items.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }));

    return baseFAQ;
  } catch (error) {
    console.error('Error generating FAQ:', error);
    // Return empty FAQ if generation fails
    return {
      items: [],
      schemaOrg: {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": []
      }
    };
  }
}