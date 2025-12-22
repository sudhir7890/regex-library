#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('Creating representative index for categories...');

const contentDir = path.join(process.cwd(), 'content');
const fullIndex = JSON.parse(fs.readFileSync(path.join(contentDir, 'index.json'), 'utf-8'));

// Group by category based on actual file content
const categoryGroups = {};
const representativePatterns = [];

// Sample patterns from different categories
const targetCategories = [
  'email', 'phone', 'url', 'credit-card', 'password', 'date', 
  'address', 'api-key', 'security', 'network', 'bank-account', 
  'social-security', 'zip-code', 'currency', 'time', 'ipv4', 
  'ipv6', 'uuid', 'hex-color', 'domain'
];

let totalAdded = 0;

// Add patterns from each target category
for (const category of targetCategories) {
  const categoryPatterns = fullIndex.items.filter(item => {
    if (item.slug.includes(category)) return true;
    // Also check actual file content for category field
    try {
      const filePath = path.join(contentDir, `${item.slug}.json`);
      if (fs.existsSync(filePath)) {
        const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
        return data.category === category;
      }
    } catch (e) {}
    return false;
  });
  
  // Add up to 20 patterns per category
  const toAdd = categoryPatterns.slice(0, 20);
  representativePatterns.push(...toAdd);
  totalAdded += toAdd.length;
  
  if (toAdd.length > 0) {
    console.log(`${category}: ${toAdd.length} patterns`);
  }
}

// Add some additional random patterns to reach ~500 total
const remaining = fullIndex.items.filter(item => 
  !representativePatterns.find(p => p.slug === item.slug)
);
const additionalCount = Math.min(500 - totalAdded, remaining.length);
representativePatterns.push(...remaining.slice(0, additionalCount));

console.log(`Total patterns in representative index: ${representativePatterns.length}`);

// Create representative index
const representativeIndex = { items: representativePatterns };
fs.writeFileSync(
  path.join(contentDir, 'index-representative.json'), 
  JSON.stringify(representativeIndex, null, 2)
);

console.log('Representative index created successfully!');