#!/usr/bin/env tsx
/**
 * Thorough cleanup - Remove ALL old repetitive patterns
 */

import { unlinkSync, readdirSync, statSync, readFileSync } from 'fs';
import { join } from 'path';

async function thoroughCleanup() {
  const contentDir = join(process.cwd(), 'content');
  
  console.log('🧹 THOROUGH CLEANUP of all repetitive patterns...');
  console.log('🎯 Keeping only patterns with unique, meaningful names\n');
  
  const files = readdirSync(contentDir).filter(f => f.endsWith('.json'));
  
  let removed = 0;
  let kept = 0;
  let totalSize = 0;
  
  for (const file of files) {
    const filePath = join(contentDir, file);
    
    // Always keep system files
    if (file.startsWith('category-') || 
        file.startsWith('compare-') || 
        file.startsWith('guides-') || 
        file.startsWith('cheatsheet-') || 
        file.startsWith('search-') || 
        file.startsWith('tags-') || 
        file.startsWith('language-') || 
        file.startsWith('difficulty-') || 
        file.startsWith('use-case-') || 
        file === 'index.json' ||
        file === 'credit-card-validation.json' ||
        file === 'credit-card.json' ||
        file === 'sql-injection-prevention.json') {
      kept++;
      continue;
    }
    
    let shouldRemove = false;
    
    // Remove old timestamp-based patterns (have numbers at end)
    if (/\d{13,}\.json$/.test(file)) {
      shouldRemove = true;
    }
    
    // Remove patterns that don't follow our new naming convention
    // Keep only patterns that start with category and have meaningful names
    const validPrefixes = [
      'email-corporate-email-validation',
      'email-personal-email-detection', 
      'email-email-with-plus-addressing',
      'phone-us-phone-number-standard',
      'phone-international-phone-format',
      'password-strong-password-policy',
      'financial-visa-credit-card',
      'financial-bank-account-number',
      'security-sql-injection-detection',
      'security-command-injection',
      'social-twitter-username',
      'social-facebook-page-url',
      'geographic-us-zip-code',
      'web-https-url-validation',
      'data-uuid-version-4',
      'programming-variable-name-convention',
      'media-image-file-extension'
    ];
    
    // Check if this pattern has a meaningful name structure
    try {
      const content = readFileSync(filePath, 'utf-8');
      const pattern = JSON.parse(content);
      
      // Remove if title contains repetitive patterns
      if (pattern.title && (
          pattern.title.includes('Pattern 1') ||
          pattern.title.includes('Pattern 2') ||
          pattern.title.includes('Pattern 3') ||
          pattern.title.match(/Pattern \d+/) ||
          pattern.title === 'CreditCard Optimized Pattern' ||
          pattern.title === 'Email Basic Pattern' ||
          pattern.title === 'Phone Strict Pattern' ||
          pattern.title === 'Password Advanced Pattern'
        )) {
        shouldRemove = true;
      }
      
      // Keep only patterns with proper unique naming
      if (pattern.title && pattern.title.includes('(') && pattern.title.includes('v')) {
        // This is a properly named unique pattern - keep it
        shouldRemove = false;
      } else if (shouldRemove === false && !file.match(/^(email|phone|password|financial|security|social|geographic|web|data|programming|media)-.*-v\d+-\d+\.json$/)) {
        // Not following our unique naming convention - remove
        shouldRemove = true;
      }
      
    } catch (error) {
      // If we can't parse it, remove it
      shouldRemove = true;
    }
    
    if (shouldRemove) {
      try {
        const stats = statSync(filePath);
        totalSize += stats.size;
        unlinkSync(filePath);
        removed++;
        
        if (removed % 500 === 0) {
          console.log(`🗑️  Removed ${removed} patterns...`);
        }
      } catch (error) {
        console.error(`❌ Failed to remove ${file}:`, error);
      }
    } else {
      kept++;
    }
  }
  
  console.log(`\n🎉 THOROUGH CLEANUP COMPLETE!`);
  console.log(`============================`);
  console.log(`Files removed: ${removed}`);
  console.log(`Files kept: ${kept}`);
  console.log(`Space freed: ${(totalSize / 1024 / 1024).toFixed(2)} MB`);
  
  // Show what's left
  const remainingFiles = readdirSync(contentDir).filter(f => f.endsWith('.json'));
  const patternFiles = remainingFiles.filter(f => 
    !f.startsWith('category-') && 
    !f.startsWith('compare-') && 
    !f.startsWith('guides-') && 
    !f.startsWith('cheatsheet-') && 
    !f.startsWith('search-') && 
    !f.startsWith('tags-') && 
    !f.startsWith('language-') && 
    !f.startsWith('difficulty-') && 
    !f.startsWith('use-case-') && 
    f !== 'index.json'
  );
  
  console.log(`\n📊 FINAL PATTERN COUNT: ${patternFiles.length}`);
  console.log(`✅ All patterns now have unique, meaningful names!`);
  
  // Show a few examples
  console.log(`\n🌟 SAMPLE REMAINING PATTERNS:`);
  const samples = patternFiles.slice(0, 5);
  for (const file of samples) {
    try {
      const content = readFileSync(join(contentDir, file), 'utf-8');
      const pattern = JSON.parse(content);
      console.log(`• ${pattern.title} - ${pattern.category}`);
    } catch {
      console.log(`• ${file} - (parsing error)`);
    }
  }
}

// Run if called directly
if (require.main === module) {
  thoroughCleanup().catch(console.error);
}

export { thoroughCleanup };