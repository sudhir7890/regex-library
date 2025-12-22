#!/usr/bin/env tsx

/**
 * Regex Pattern Validation Layer
 * 
 * This script validates all non-meta patterns by:
 * 1. Loading patterns from content/index.json
 * 2. Testing each pattern against its test cases in declared languages
 * 3. Writing verification status back to JSON files
 * 4. Updating accuracy based on test results
 */

import * as fs from 'fs';
import * as path from 'path';

interface TestCases {
  passing: string[];
  failing: string[];
}

interface Pattern {
  slug: string;
  title: string;
  pattern: string;
  language: string;
  testCases: TestCases;
  accuracy?: number;
  isVerified?: boolean;
  validationErrors?: string[];
  isMeta?: boolean;
}

interface ValidationResult {
  slug: string;
  isVerified: boolean;
  validationErrors: string[];
  accuracy: number;
  passedTests: number;
  totalTests: number;
}

const contentDir = path.join(process.cwd(), 'content');
const indexPath = path.join(contentDir, 'index.json');

// Supported language validators
const LANGUAGE_VALIDATORS = {
  javascript: (pattern: string, input: string): boolean => {
    try {
      // Remove leading/trailing slashes and flags
      const cleanPattern = pattern.replace(/^\/|\/[gimuy]*$/g, '');
      const regex = new RegExp(cleanPattern);
      return regex.test(input);
    } catch (error) {
      throw new Error(`Invalid JavaScript regex: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  },

  python: (pattern: string, input: string): boolean => {
    // Note: This simulates Python regex behavior in Node.js
    // In a real implementation, you might use a Python subprocess
    try {
      // Convert Python-style pattern to JavaScript-compatible
      let jsPattern = pattern.replace(/^r["']|["']$/g, ''); // Remove r"" wrapper
      jsPattern = jsPattern.replace(/\\\\/g, '\\'); // Handle escaped backslashes
      const regex = new RegExp(jsPattern);
      return regex.test(input);
    } catch (error) {
      throw new Error(`Invalid Python regex: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  },

  php: (pattern: string, input: string): boolean => {
    try {
      // Remove PHP delimiters and flags
      const cleanPattern = pattern.replace(/^\/|\/[gimuy]*$/g, '');
      const regex = new RegExp(cleanPattern);
      return regex.test(input);
    } catch (error) {
      throw new Error(`Invalid PHP regex: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  },

  java: (pattern: string, input: string): boolean => {
    // Java regex is very similar to JavaScript
    try {
      const cleanPattern = pattern.replace(/^\/|\/[gimuy]*$/g, '');
      const regex = new RegExp(cleanPattern);
      return regex.test(input);
    } catch (error) {
      throw new Error(`Invalid Java regex: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  },

  csharp: (pattern: string, input: string): boolean => {
    // C# regex is very similar to JavaScript
    try {
      const cleanPattern = pattern.replace(/^\/|\/[gimuy]*$/g, '');
      const regex = new RegExp(cleanPattern);
      return regex.test(input);
    } catch (error) {
      throw new Error(`Invalid C# regex: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
};

function getAllPatterns(): Pattern[] {
  try {
    const index = JSON.parse(fs.readFileSync(indexPath, 'utf-8'));
    
    return index.items
      .map((item: any) => {
        try {
          const filePath = path.join(contentDir, `${item.slug}.json`);
          const pattern = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
          return pattern.isMeta ? null : pattern;
        } catch (error) {
          console.error(`Error loading pattern ${item.slug}:`, error instanceof Error ? error.message : 'Unknown error');
          return null;
        }
      })
      .filter(Boolean);
  } catch (error) {
    console.error('Error loading patterns:', error);
    return [];
  }
}

function validatePattern(pattern: Pattern): ValidationResult {
  const errors: string[] = [];
  let passedTests = 0;
  let totalTests = 0;

  // Validate required fields
  if (!pattern.pattern) {
    errors.push('Missing pattern field');
  }
  
  if (!pattern.language) {
    errors.push('Missing language field');
  }

  if (!pattern.testCases) {
    errors.push('Missing testCases field');
    return {
      slug: pattern.slug,
      isVerified: false,
      validationErrors: errors,
      accuracy: 0,
      passedTests: 0,
      totalTests: 0
    };
  }

  // Get validator for the pattern's language
  const validator = LANGUAGE_VALIDATORS[pattern.language as keyof typeof LANGUAGE_VALIDATORS];
  if (!validator) {
    errors.push(`Unsupported language: ${pattern.language}`);
    return {
      slug: pattern.slug,
      isVerified: false,
      validationErrors: errors,
      accuracy: 0,
      passedTests: 0,
      totalTests: 0
    };
  }

  try {
    // Test passing cases - should all match
    const passingCases = pattern.testCases.passing || [];
    const failingCases = pattern.testCases.failing || [];
    
    totalTests = passingCases.length + failingCases.length;

    // Test passing cases
    for (const testCase of passingCases) {
      try {
        const result = validator(pattern.pattern, testCase);
        if (result === true) {
          passedTests++;
        } else {
          errors.push(`Passing test failed: "${testCase}" should match but doesn't`);
        }
      } catch (error) {
        errors.push(`Error testing passing case "${testCase}": ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    }

    // Test failing cases
    for (const testCase of failingCases) {
      try {
        const result = validator(pattern.pattern, testCase);
        if (result === false) {
          passedTests++;
        } else {
          errors.push(`Failing test failed: "${testCase}" should not match but does`);
        }
      } catch (error) {
        errors.push(`Error testing failing case "${testCase}": ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    }

  } catch (error) {
    errors.push(`Pattern compilation error: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }

  const accuracy = totalTests > 0 ? Math.round((passedTests / totalTests) * 100) : 0;
  const isVerified = errors.length === 0 && passedTests === totalTests;

  return {
    slug: pattern.slug,
    isVerified,
    validationErrors: errors,
    accuracy,
    passedTests,
    totalTests
  };
}

function writeValidationResults(pattern: Pattern, result: ValidationResult): void {
  try {
    const filePath = path.join(contentDir, `${pattern.slug}.json`);
    
    // Update pattern with validation results
    const updatedPattern = {
      ...pattern,
      isVerified: result.isVerified,
      validationErrors: result.validationErrors,
      accuracy: result.accuracy
    };

    fs.writeFileSync(filePath, JSON.stringify(updatedPattern, null, 2));
  } catch (error) {
    console.error(`Error writing validation results for ${pattern.slug}:`, error instanceof Error ? error.message : 'Unknown error');
  }
}

function main(): void {
  console.log('🔍 Starting pattern validation...\n');

  const patterns = getAllPatterns();
  console.log(`Found ${patterns.length} patterns to validate\n`);

  const results: ValidationResult[] = [];
  const failedPatterns: string[] = [];

  let processed = 0;
  for (const pattern of patterns) {
    processed++;
    process.stdout.write(`\rValidating patterns... ${processed}/${patterns.length}`);

    const result = validatePattern(pattern);
    results.push(result);

    if (!result.isVerified) {
      failedPatterns.push(pattern.slug);
    }

    writeValidationResults(pattern, result);
  }

  console.log('\n\n📊 Validation Results:');
  console.log('=====================================');

  const totalPatterns = results.length;
  const verifiedPatterns = results.filter(r => r.isVerified).length;
  const failedPatternsCount = totalPatterns - verifiedPatterns;

  console.log(`Total Patterns: ${totalPatterns}`);
  console.log(`Verified Patterns: ${verifiedPatterns} (${Math.round((verifiedPatterns / totalPatterns) * 100)}%)`);
  console.log(`Failed Patterns: ${failedPatternsCount} (${Math.round((failedPatternsCount / totalPatterns) * 100)}%)`);

  if (failedPatterns.length > 0) {
    console.log('\n❌ Failed Pattern Slugs:');
    failedPatterns.slice(0, 20).forEach(slug => {
      console.log(`   - ${slug}`);
    });
    if (failedPatterns.length > 20) {
      console.log(`   ... and ${failedPatterns.length - 20} more`);
    }
  }

  // Write summary report
  const report = {
    timestamp: new Date().toISOString(),
    totalPatterns,
    verifiedPatterns,
    failedPatterns: failedPatternsCount,
    failedPatternSlugs: failedPatterns,
    accuracy: {
      average: Math.round(results.reduce((sum, r) => sum + r.accuracy, 0) / totalPatterns),
      above90: results.filter(r => r.accuracy >= 90).length,
      above95: results.filter(r => r.accuracy >= 95).length,
      perfect: results.filter(r => r.accuracy === 100).length
    }
  };

  fs.writeFileSync(
    path.join(process.cwd(), 'validation-report.json'),
    JSON.stringify(report, null, 2)
  );

  console.log('\n✅ Validation complete!');
  console.log(`📄 Report saved to: validation-report.json`);

  if (failedPatternsCount > 0) {
    console.log(`\n⚠️  ${failedPatternsCount} patterns failed validation`);
    process.exit(1);
  } else {
    console.log('\n🎉 All patterns validated successfully!');
    process.exit(0);
  }
}

if (require.main === module) {
  main();
}