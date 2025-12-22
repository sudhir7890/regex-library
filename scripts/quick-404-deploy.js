#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('Creating quick deployment with 404 fix...');

// Use the representative index for faster build
const contentDir = path.join(process.cwd(), 'content');
const fullIndex = JSON.parse(fs.readFileSync(path.join(contentDir, 'index-backup.json'), 'utf-8'));
const repIndex = JSON.parse(fs.readFileSync(path.join(contentDir, 'index-representative.json'), 'utf-8'));

// Temporarily use representative index
fs.writeFileSync(path.join(contentDir, 'index.json'), JSON.stringify(repIndex, null, 2));

try {
  console.log('Building with representative index...');
  execSync('npm run build', { stdio: 'inherit' });
  
  console.log('Creating deployment subset...');
  execSync('node scripts/create-deployment-subset.js', { stdio: 'inherit' });
  
  console.log('Deploying...');
  execSync('npx wrangler pages deploy out-subset --project-name=regexlibrary', { stdio: 'inherit' });
  
} finally {
  // Restore full index
  fs.writeFileSync(path.join(contentDir, 'index.json'), JSON.stringify(fullIndex, null, 2));
  console.log('Full index restored');
}