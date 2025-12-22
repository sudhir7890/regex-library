#!/usr/bin/env tsx
/**
 * Production Scaling Script
 * Generate 10,000 patterns systematically
 */

import { generatePatterns } from './generate-optimized';

async function scaleToProduction() {
  console.log('🚀 SCALING TO 10,000 PATTERNS');
  console.log('================================');
  console.log('Target: 10,000 patterns in batches of 1000');
  console.log('Expected cost: <$10 total');
  console.log('Expected time: 2-4 hours\n');

  const batches = [
    { name: 'Security Patterns', count: 1000, priority: 'high' },
    { name: 'Email & Forms', count: 1000, priority: 'high' }, 
    { name: 'Validation Core', count: 1000, priority: 'high' },
    { name: 'International', count: 1000, priority: 'medium' },
    { name: 'Framework Specific', count: 1000, priority: 'medium' },
    { name: 'Language Variants', count: 1000, priority: 'medium' },
    { name: 'Performance Optimized', count: 1000, priority: 'medium' },
    { name: 'Edge Cases', count: 1000, priority: 'low' },
    { name: 'Industry Specific', count: 1000, priority: 'low' },
    { name: 'Advanced Features', count: 1000, priority: 'low' }
  ];

  let totalGenerated = 0;
  const startTime = Date.now();

  for (const batch of batches) {
    console.log(`\n📦 Starting: ${batch.name} (${batch.count} patterns)`);
    
    try {
      await generatePatterns(batch.count);
      totalGenerated += batch.count;
      
      const elapsed = (Date.now() - startTime) / 1000 / 60; // minutes
      const rate = totalGenerated / elapsed;
      const remaining = (10000 - totalGenerated) / rate;
      
      console.log(`✅ ${batch.name} complete!`);
      console.log(`📊 Progress: ${totalGenerated}/10,000 (${Math.round(totalGenerated/100)}%)`);
      console.log(`⏱️  Rate: ${Math.round(rate)} patterns/min`);
      console.log(`🕐 ETA: ${Math.round(remaining)} minutes remaining`);
      
    } catch (error) {
      console.error(`❌ ${batch.name} failed:`, error);
      console.log('🔄 Continuing with next batch...');
    }
    
    // Pause between large batches
    if (batch.count >= 1000) {
      console.log('⏱️  Cooling down for 30 seconds...');
      await new Promise(resolve => setTimeout(resolve, 30000));
    }
  }

  const totalTime = (Date.now() - startTime) / 1000 / 60;
  console.log('\n🎉 PRODUCTION SCALING COMPLETE!');
  console.log('=================================');
  console.log(`Total patterns: ${totalGenerated}`);
  console.log(`Total time: ${Math.round(totalTime)} minutes`);
  console.log(`Average rate: ${Math.round(totalGenerated / totalTime)} patterns/min`);
  console.log(`Ready for 100 patterns/day publishing schedule!`);
}

// Run if called directly
if (require.main === module) {
  scaleToProduction().catch(console.error);
}

export { scaleToProduction };