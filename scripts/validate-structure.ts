#!/usr/bin/env tsx
/**
 * JSON Structure Validation Script
 * Ensures all patterns have consistent structure and complete data
 */

import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';

interface PatternSchema {
  slug: string;
  title: string;
  description: string;
  metaDescription: string;
  pattern: string;
  language: string;
  difficulty: string;
  useCase: string;
  category: string;
  tags: string[];
  accuracy: number;
  testCount: number;
  rating: number;
  createdAt: string;
  updatedAt: string;
  lastUpdated: string;
  explanation: string;
  codeExamples: {
    javascript: string;
    python: string;
    php: string;
  };
  testCases: {
    passing: string[];
    failing: string[];
  };
  performance: {
    speed: string;
    memoryUsage: string;
  };
  analytics: {
    views: number;
    likes: number;
    bookmarks: number;
  };
  relatedPatterns: any[];
  keywords: string[];
  semanticKeywords: string[];
}

class StructureValidator {
  private requiredFields: (keyof PatternSchema)[] = [
    'slug', 'title', 'description', 'metaDescription', 'pattern',
    'language', 'difficulty', 'useCase', 'category', 'tags',
    'accuracy', 'testCount', 'rating', 'createdAt', 'updatedAt',
    'lastUpdated', 'explanation', 'codeExamples', 'testCases',
    'performance', 'analytics', 'relatedPatterns', 'keywords',
    'semanticKeywords'
  ];

  private errors: string[] = [];
  private warnings: string[] = [];

  validatePattern(filePath: string, pattern: any): boolean {
    const fileName = filePath.split('/').pop();
    let isValid = true;

    // Check required fields
    for (const field of this.requiredFields) {
      if (!(field in pattern)) {
        this.errors.push(`${fileName}: Missing required field '${field}'`);
        isValid = false;
      }
    }

    // Validate specific field types and values
    if (pattern.slug && typeof pattern.slug !== 'string') {
      this.errors.push(`${fileName}: slug must be string`);
      isValid = false;
    }

    if (pattern.tags && !Array.isArray(pattern.tags)) {
      this.errors.push(`${fileName}: tags must be array`);
      isValid = false;
    }

    if (pattern.accuracy && (typeof pattern.accuracy !== 'number' || pattern.accuracy < 0 || pattern.accuracy > 100)) {
      this.errors.push(`${fileName}: accuracy must be number between 0-100`);
      isValid = false;
    }

    if (pattern.codeExamples) {
      const requiredLangs = ['javascript', 'python', 'php'];
      for (const lang of requiredLangs) {
        if (!pattern.codeExamples[lang]) {
          this.warnings.push(`${fileName}: Missing ${lang} code example`);
        }
      }
    }

    if (pattern.testCases) {
      if (!pattern.testCases.passing || !Array.isArray(pattern.testCases.passing)) {
        this.errors.push(`${fileName}: testCases.passing must be array`);
        isValid = false;
      }
      if (!pattern.testCases.failing || !Array.isArray(pattern.testCases.failing)) {
        this.errors.push(`${fileName}: testCases.failing must be array`);
        isValid = false;
      }
    }

    // Validate regex pattern
    if (pattern.pattern) {
      try {
        new RegExp(pattern.pattern.replace(/^\/|\/[gimuy]*$/g, ''));
      } catch (e) {
        this.errors.push(`${fileName}: Invalid regex pattern: ${pattern.pattern}`);
        isValid = false;
      }
    }

    return isValid;
  }

  validateAllPatterns(contentDir: string): { valid: number; invalid: number; total: number } {
    const files = readdirSync(contentDir).filter(f => f.endsWith('.json') && !f.startsWith('category-') && !f.startsWith('compare-') && !f.startsWith('guides-') && !f.startsWith('cheatsheet-') && !f.startsWith('search-') && !f.startsWith('tags-') && !f.startsWith('language-') && !f.startsWith('difficulty-') && !f.startsWith('use-case-') && f !== 'index.json');
    
    let valid = 0;
    let invalid = 0;

    console.log(`🔍 Validating ${files.length} pattern files...\n`);

    for (const file of files) {
      const filePath = join(contentDir, file);
      
      try {
        const content = readFileSync(filePath, 'utf-8');
        const pattern = JSON.parse(content);
        
        if (this.validatePattern(filePath, pattern)) {
          valid++;
          console.log(`✅ ${file}`);
        } else {
          invalid++;
          console.log(`❌ ${file}`);
        }
      } catch (error) {
        invalid++;
        this.errors.push(`${file}: JSON parse error - ${error}`);
        console.log(`❌ ${file} (Parse Error)`);
      }
    }

    return { valid, invalid, total: files.length };
  }

  printReport(): void {
    console.log('\n📊 VALIDATION REPORT');
    console.log('====================');
    
    if (this.errors.length === 0) {
      console.log('✅ All patterns have consistent structure!');
    } else {
      console.log(`❌ Found ${this.errors.length} errors:`);
      this.errors.forEach(error => console.log(`   • ${error}`));
    }

    if (this.warnings.length > 0) {
      console.log(`\n⚠️  Found ${this.warnings.length} warnings:`);
      this.warnings.forEach(warning => console.log(`   • ${warning}`));
    }
  }

  getStructureTemplate(): PatternSchema {
    return {
      slug: "pattern-slug",
      title: "Pattern Title",
      description: "Pattern description",
      metaDescription: "SEO meta description",
      pattern: "/regex/flags",
      language: "javascript",
      difficulty: "intermediate",
      useCase: "form-validation",
      category: "validation",
      tags: ["tag1", "tag2"],
      accuracy: 95,
      testCount: 1000,
      rating: 4.5,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      lastUpdated: new Date().toISOString(),
      explanation: "Pattern explanation",
      codeExamples: {
        javascript: "// JavaScript code",
        python: "# Python code",
        php: "<?php // PHP code ?>"
      },
      testCases: {
        passing: ["valid1", "valid2"],
        failing: ["invalid1", "invalid2"]
      },
      performance: {
        speed: "fast",
        memoryUsage: "low"
      },
      analytics: {
        views: 1000,
        likes: 50,
        bookmarks: 20
      },
      relatedPatterns: [],
      keywords: ["keyword1", "keyword2"],
      semanticKeywords: ["semantic1", "semantic2"]
    };
  }
}

async function validateStructures() {
  const contentDir = join(process.cwd(), 'content');
  const validator = new StructureValidator();
  
  const results = validator.validateAllPatterns(contentDir);
  validator.printReport();
  
  console.log(`\n📈 SUMMARY`);
  console.log(`Total patterns: ${results.total}`);
  console.log(`Valid: ${results.valid}`);
  console.log(`Invalid: ${results.invalid}`);
  console.log(`Success rate: ${Math.round((results.valid / results.total) * 100)}%`);
  
  if (results.invalid > 0) {
    console.log(`\n🔧 Structure template available with --template flag`);
    return false;
  }
  
  console.log(`\n✅ All patterns ready for production!`);
  return true;
}

// CLI interface
if (require.main === module) {
  const args = process.argv.slice(2);
  
  if (args.includes('--template')) {
    const validator = new StructureValidator();
    console.log(JSON.stringify(validator.getStructureTemplate(), null, 2));
  } else {
    validateStructures().catch(console.error);
  }
}

export { StructureValidator, validateStructures };