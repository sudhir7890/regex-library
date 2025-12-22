#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Create a minimal index for quick homepage build
const contentDir = path.join(process.cwd(), 'content');
const indexPath = path.join(contentDir, 'index.json');

// Read current full index
const fullIndex = JSON.parse(fs.readFileSync(indexPath, 'utf-8'));
console.log(`Full pattern count: ${fullIndex.items.length}`);

// Create minimal index with just first 100 patterns for quick build
const quickIndex = {
  items: fullIndex.items.slice(0, 100)
};

// Backup original
fs.writeFileSync(path.join(contentDir, 'index-full.json'), JSON.stringify(fullIndex, null, 2));

// Write quick index 
fs.writeFileSync(indexPath, JSON.stringify(quickIndex, null, 2));

try {
  console.log('Building with quick index...');
  execSync('npm run build', { stdio: 'inherit' });
  
  console.log('Deploying...');
  execSync('npx wrangler pages deploy out --project-name=regexlibrary', { stdio: 'inherit' });
  
} finally {
  // Restore full index
  fs.writeFileSync(indexPath, JSON.stringify(fullIndex, null, 2));
  console.log('Full index restored');
}