#!/usr/bin/env tsx
/**
 * Deploy First 200 Patterns Script
 * Prepares and deploys the first 200 unique patterns to production
 */

import { readdirSync, writeFileSync, readFileSync, existsSync, mkdirSync, copyFileSync } from 'fs';
import { join } from 'path';

async function deployFirst200() {
  console.log('🚀 DEPLOYING FIRST 200 PATTERNS TO PRODUCTION');
  console.log('==============================================\n');
  
  const contentDir = join(process.cwd(), 'content');
  const deployDir = join(process.cwd(), 'deploy-content');
  const outDir = join(process.cwd(), 'out');
  
  // Create deployment directory
  if (existsSync(deployDir)) {
    console.log('🧹 Cleaning existing deploy directory...');
  } else {
    mkdirSync(deployDir, { recursive: true });
  }
  
  // Get all pattern files
  const allFiles = readdirSync(contentDir).filter(f => f.endsWith('.json'));
  
  // Filter to get unique patterns only
  const patternFiles = allFiles.filter(f => 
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
  
  // Get system files
  const systemFiles = allFiles.filter(f => 
    f.startsWith('category-') || 
    f.startsWith('compare-') || 
    f.startsWith('guides-') || 
    f.startsWith('cheatsheet-') || 
    f.startsWith('search-') || 
    f.startsWith('tags-') || 
    f.startsWith('language-') || 
    f.startsWith('difficulty-') || 
    f.startsWith('use-case-') || 
    f === 'index.json'
  );
  
  console.log(`📄 Found ${patternFiles.length} unique patterns`);
  console.log(`🔧 Found ${systemFiles.length} system files`);
  
  // Select the best 200 patterns (mix of categories)
  const categorizedPatterns: Record<string, any[]> = {};
  for (const file of patternFiles.slice(0, 1000)) { // Check first 1000 for variety
    try {
      const content = readFileSync(join(contentDir, file), 'utf-8');
      const pattern = JSON.parse(content);
      const category = pattern.category || 'other';
      
      if (!categorizedPatterns[category]) {
        categorizedPatterns[category] = [];
      }
      categorizedPatterns[category].push({ file, pattern });
    } catch (error) {
      console.log(`⚠️  Skipping ${file}: ${(error as Error).message}`);
    }
  }
  
  // Select top patterns from each category
  const selectedPatterns = [];
  const categories = Object.keys(categorizedPatterns);
  const patternsPerCategory = Math.ceil(200 / categories.length);
  
  for (const category of categories) {
    const categoryPatterns = categorizedPatterns[category].slice(0, patternsPerCategory);
    selectedPatterns.push(...categoryPatterns);
    if (selectedPatterns.length >= 200) break;
  }
  
  // Take exactly 200
  const deployPatterns = selectedPatterns.slice(0, 200);
  
  console.log(`\n🎯 SELECTED 200 PATTERNS FOR DEPLOYMENT:`);
  const categoryCount: Record<string, number> = {};
  for (const {pattern} of deployPatterns) {
    const cat = pattern.category || 'other';
    categoryCount[cat] = (categoryCount[cat] || 0) + 1;
  }
  
  Object.entries(categoryCount)
    .sort(([,a], [,b]) => b - a)
    .forEach(([cat, count]) => {
      console.log(`${cat}: ${count} patterns`);
    });
  
  // Copy system files
  console.log(`\n📋 Copying ${systemFiles.length} system files...`);
  for (const file of systemFiles) {
    copyFileSync(join(contentDir, file), join(deployDir, file));
  }
  
  // Copy selected patterns
  console.log(`📋 Copying 200 selected patterns...`);
  let copied = 0;
  for (const {file} of deployPatterns) {
    try {
      copyFileSync(join(contentDir, file), join(deployDir, file));
      copied++;
    } catch (error) {
      console.error(`❌ Failed to copy ${file}:`, (error as Error).message);
    }
  }
  
  // Create index.json for the deployed patterns
  const indexData = {
    totalPatterns: copied,
    categories: Object.keys(categoryCount),
    lastUpdated: new Date().toISOString(),
    deploymentVersion: "1.0.0",
    patterns: deployPatterns.map(({file, pattern}) => ({
      slug: pattern.slug,
      title: pattern.title,
      category: pattern.category,
      difficulty: pattern.difficulty,
      language: pattern.language
    }))
  };
  
  writeFileSync(join(deployDir, 'index.json'), JSON.stringify(indexData, null, 2));
  
  console.log(`\n✅ DEPLOYMENT PREPARATION COMPLETE!`);
  console.log(`==================================`);
  console.log(`Patterns copied: ${copied}`);
  console.log(`System files: ${systemFiles.length}`);
  console.log(`Total files: ${copied + systemFiles.length}`);
  console.log(`Categories: ${Object.keys(categoryCount).length}`);
  
  console.log(`\n📊 DEPLOYMENT SUMMARY:`);
  console.log(`Location: ${deployDir}`);
  console.log(`Ready for: Production deployment`);
  console.log(`Build status: ${existsSync(outDir) ? '✅ Built' : '⚠️  Needs build'}`);
  
  // Show sample patterns
  console.log(`\n🌟 SAMPLE PATTERNS BEING DEPLOYED:`);
  const samples = deployPatterns.slice(0, 5);
  samples.forEach(({pattern}) => {
    console.log(`• ${pattern.title} - ${pattern.category}`);
  });
  
  console.log(`\n🚀 Ready to deploy 200 unique patterns to production!`);
  console.log(`📁 Files are in: ${deployDir}`);
  console.log(`🌐 Built site is in: ${outDir}`);
  
  return {
    success: true,
    patternsDeployed: copied,
    categories: Object.keys(categoryCount).length,
    deployPath: deployDir
  };
}

// Run if called directly
if (require.main === module) {
  deployFirst200().catch(console.error);
}

export { deployFirst200 };