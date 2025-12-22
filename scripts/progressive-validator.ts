#!/usr/bin/env tsx
/**
 * Progressive Validator - Validates patterns in batches with progress tracking
 */

import { readdirSync, readFileSync } from 'fs';
import { join } from 'path';
import { StructureValidator } from './validate-structure';

async function validateInBatches() {
  const contentDir = join(process.cwd(), 'content');
  const validator = new StructureValidator();
  
  // Get all pattern files
  const allFiles = readdirSync(contentDir).filter(f => 
    f.endsWith('.json') && 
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
  
  console.log(`🔍 Progressive validation of ${allFiles.length} patterns...`);
  console.log(`📊 Validating in batches of 1000 with progress reports\n`);
  
  let totalValid = 0;
  let totalInvalid = 0;
  let batchNumber = 1;
  const batchSize = 1000;
  
  for (let i = 0; i < allFiles.length; i += batchSize) {
    const batch = allFiles.slice(i, i + batchSize);
    const batchStart = Date.now();
    
    console.log(`📦 Batch ${batchNumber}: Validating patterns ${i + 1} to ${Math.min(i + batchSize, allFiles.length)}...`);
    
    let batchValid = 0;
    let batchInvalid = 0;
    
    for (const file of batch) {
      const filePath = join(contentDir, file);
      
      try {
        const content = readFileSync(filePath, 'utf-8');
        const pattern = JSON.parse(content);
        
        if (validator.validatePattern(filePath, pattern)) {
          batchValid++;
        } else {
          batchInvalid++;
        }
      } catch (error) {
        batchInvalid++;
        console.log(`❌ ${file}: JSON parse error`);
      }
    }
    
    totalValid += batchValid;
    totalInvalid += batchInvalid;
    
    const batchTime = (Date.now() - batchStart) / 1000;
    const rate = batch.length / batchTime;
    
    console.log(`✅ Batch ${batchNumber} complete: ${batchValid} valid, ${batchInvalid} invalid`);
    console.log(`⏱️  Batch time: ${batchTime.toFixed(1)}s | Rate: ${Math.round(rate)} patterns/sec`);
    console.log(`📊 Progress: ${totalValid + totalInvalid}/${allFiles.length} (${Math.round(((totalValid + totalInvalid) / allFiles.length) * 100)}%)\n`);
    
    batchNumber++;
  }
  
  // Final summary
  console.log(`🎉 PROGRESSIVE VALIDATION COMPLETE!`);
  console.log(`====================================`);
  console.log(`Total Patterns: ${allFiles.length}`);
  console.log(`Valid: ${totalValid}`);
  console.log(`Invalid: ${totalInvalid}`);
  console.log(`Success Rate: ${Math.round((totalValid / allFiles.length) * 100)}%`);
  
  if (totalInvalid === 0) {
    console.log(`\n🏆 ALL PATTERNS VALID! Production ready!`);
  } else {
    console.log(`\n⚠️  ${totalInvalid} patterns need attention`);
  }
  
  // Show sample pattern variety
  console.log(`\n🌟 PATTERN DIVERSITY SHOWCASE:`);
  const samplePatterns = allFiles.slice(0, 5).map(f => {
    try {
      const content = readFileSync(join(contentDir, f), 'utf-8');
      const pattern = JSON.parse(content);
      return `• ${pattern.title} - ${pattern.category}`;
    } catch {
      return `• ${f} - (parsing error)`;
    }
  });
  
  samplePatterns.forEach(p => console.log(p));
  console.log(`...and ${allFiles.length - 5} more unique patterns!`);
}

// Run if called directly
if (require.main === module) {
  validateInBatches().catch(console.error);
}

export { validateInBatches };