const fs = require('fs');

const files = fs.readdirSync('content')
  .filter(f => f.endsWith('.json') && 
              !f.includes('-example') && 
              !f.includes('-commercial-') &&
              !f.startsWith('category-') &&
              !f.startsWith('guides-') &&
              !f.startsWith('cheatsheet-'))
  .slice(0, 10);

console.log('Sample files:', files);
console.log('Total files found:', fs.readdirSync('content')
  .filter(f => f.endsWith('.json') && 
              !f.includes('-example') && 
              !f.includes('-commercial-') &&
              !f.startsWith('category-') &&
              !f.startsWith('guides-') &&
              !f.startsWith('cheatsheet-')).length);

// Also check what types of patterns we have
const allFiles = fs.readdirSync('content').filter(f => f.endsWith('.json')).slice(0, 20);
console.log('\nFirst 20 JSON files:', allFiles);