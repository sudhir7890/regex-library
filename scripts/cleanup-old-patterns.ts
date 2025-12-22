#!/usr/bin/env tsx
/**
 * Clean up old repetitive patterns, keep only unique ones
 */

import { unlinkSync, readdirSync, statSync } from 'fs';
import { join } from 'path';

async function cleanupOldPatterns() {
  const contentDir = join(process.cwd(), 'content');
  
  console.log('🧹 Cleaning up old repetitive patterns...');
  console.log('🎯 Keeping only unique patterns with meaningful names\n');
  
  // Patterns to keep (system files and unique patterns)
  const keepPatterns = [
    // System files
    /^category-/,
    /^compare-/,
    /^guides-/,
    /^cheatsheet-/,
    /^search-/,
    /^tags-/,
    /^language-/,
    /^difficulty-/,
    /^use-case-/,
    /^index\.json$/,
    /^credit-card-validation\.json$/,
    /^credit-card\.json$/,
    /^sql-injection-prevention\.json$/,
    
    // New unique patterns (with proper category prefixes)
    /^email-/,
    /^phone-/,
    /^password-/,
    /^financial-/,
    /^security-/,
    /^social-/,
    /^geographic-/,
    /^web-/,
    /^data-/,
    /^programming-/,
    /^media-/
  ];
  
  // Old repetitive patterns to remove
  const removePatterns = [
    /^creditCard-optimized-/,
    /^email-basic-/,
    /^phone-strict-/,
    /^password-advanced-/,
    /^url-international-/,
    /^ipAddress-basic-/,
    /^zipCode-strict-/,
    /^uuid-optimized-/,
    /^date-format-/,
    /^time-basic-/
  ];
  
  const files = readdirSync(contentDir).filter(f => f.endsWith('.json'));
  
  console.log(`📄 Found ${files.length} total files`);
  
  let removed = 0;
  let kept = 0;
  let totalSize = 0;
  
  for (const file of files) {
    const filePath = join(contentDir, file);
    const shouldKeep = keepPatterns.some(pattern => pattern.test(file));
    const shouldRemove = removePatterns.some(pattern => pattern.test(file));
    
    if (shouldRemove && !shouldKeep) {
      try {
        const stats = statSync(filePath);
        totalSize += stats.size;
        unlinkSync(filePath);
        removed++;
        
        if (removed % 1000 === 0) {
          console.log(`🗑️  Removed ${removed} old patterns...`);
        }
      } catch (error) {
        console.error(`❌ Failed to remove ${file}:`, error);
      }
    } else {
      kept++;
    }
  }
  
  console.log(`\n🎉 CLEANUP COMPLETE!`);
  console.log(`===================`);
  console.log(`Files removed: ${removed}`);
  console.log(`Files kept: ${kept}`);
  console.log(`Space freed: ${(totalSize / 1024 / 1024).toFixed(2)} MB`);
  console.log(`\n✅ Only unique, meaningful patterns remain!`);
  
  // Show what's left
  const remainingFiles = readdirSync(contentDir).filter(f => f.endsWith('.json'));
  const patternFiles = remainingFiles.filter(f => !f.startsWith('category-') && !f.startsWith('compare-') && !f.startsWith('guides-') && !f.startsWith('cheatsheet-') && !f.startsWith('search-') && !f.startsWith('tags-') && !f.startsWith('language-') && !f.startsWith('difficulty-') && !f.startsWith('use-case-') && f !== 'index.json');
  
  console.log(`\n📊 REMAINING PATTERNS BY CATEGORY:`);
  const categories: Record<string, number> = {};
  
  for (const file of patternFiles) {
    const category = file.split('-')[0];
    categories[category] = (categories[category] || 0) + 1;
  }
  
  Object.entries(categories)
    .sort(([,a], [,b]) => b - a)
    .forEach(([category, count]) => {
      console.log(`${category}: ${count} patterns`);
    });
  
  console.log(`\n🎯 Total unique patterns: ${patternFiles.length}`);
  console.log(`🚀 Ready for production with meaningful content!`);
}

// Run if called directly
if (require.main === module) {
  cleanupOldPatterns().catch(console.error);
}

export { cleanupOldPatterns };