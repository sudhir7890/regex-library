#!/usr/bin/env tsx
/**
 * GENERATION-ONLY INTERFACE
 * No coding allowed - pure content generation
 */

import { generatePatterns } from './generate-optimized';
import { validateStructures } from './validate-structure';
import { readFileSync } from 'fs';
import { join } from 'path';

// Check system lock
function checkSystemLock() {
  try {
    const lockFile = readFileSync(join(process.cwd(), '.system-lock.json'), 'utf-8');
    const lock = JSON.parse(lockFile);
    
    if (!lock.locked || lock.mode !== 'GENERATION_ONLY') {
      throw new Error('System not properly locked for generation');
    }
    
    console.log('🔒 System locked for generation mode');
    console.log('📊 Current patterns: ' + lock.totalPatterns);
    return lock;
  } catch (error) {
    console.error('❌ System lock validation failed:', error);
    process.exit(1);
  }
}

// Available commands in generation mode
const commands = {
  async generate(count: number = 1000) {
    const lock = checkSystemLock();
    console.log('🚀 Generating ' + count + ' patterns...');
    
    await generatePatterns(count);
    
    // Update lock file with new count
    const updatedLock = { ...lock, totalPatterns: lock.totalPatterns + count };
    require('fs').writeFileSync(
      join(process.cwd(), '.system-lock.json'),
      JSON.stringify(updatedLock, null, 2)
    );
    
    console.log('✅ Generation complete! Total patterns: ' + updatedLock.totalPatterns);
  },

  async validate() {
    checkSystemLock();
    console.log('🔍 Validating all patterns...');
    
    const isValid = await validateStructures();
    
    if (isValid) {
      console.log('✅ All patterns validated successfully!');
    } else {
      console.log('❌ Validation failed - run repair script');
    }
  },

  async status() {
    const lock = checkSystemLock();
    console.log('📊 SYSTEM STATUS');
    console.log('================');
    console.log('Mode: ' + lock.mode);
    console.log('Patterns: ' + lock.totalPatterns);
    console.log('Locked: ' + (lock.locked ? '✅' : '❌'));
    console.log('Version: ' + lock.version);
    console.log('Next phase: ' + lock.nextPhase);
  },

  help() {
    console.log('🎯 GENERATION MODE COMMANDS');
    console.log('============================');
    console.log('npm run gen:patterns [count]  - Generate patterns (default: 1000)');
    console.log('npm run gen:validate          - Validate all patterns');
    console.log('npm run gen:status            - Show system status');
    console.log('npm run gen:help              - Show this help');
    console.log('');
    console.log('⚠️  NO CODING ALLOWED IN GENERATION MODE');
    console.log('Focus: Pure content generation only!');
  }
};

// CLI interface
const command = process.argv[2];
const arg = process.argv[3];

switch (command) {
  case 'generate':
    commands.generate(arg ? parseInt(arg) : 1000);
    break;
  case 'validate':
    commands.validate();
    break;
  case 'status':
    commands.status();
    break;
  case 'help':
  default:
    commands.help();
    break;
}