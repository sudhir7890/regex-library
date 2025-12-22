const fs = require('fs');
const path = require('path');

const contentDir = path.join(process.cwd(), 'content');

// Get all JSON files except index.json
const files = fs.readdirSync(contentDir)
  .filter(file => file.endsWith('.json') && file !== 'index.json');

console.log('Found', files.length, 'pattern files');

// Read each file and get basic info
const items = files.map(file => {
  try {
    const filePath = path.join(contentDir, file);
    const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    
    // Skip meta files and ensure required fields exist
    if (data.isMeta || !data.slug || !data.pattern || !data.title) {
      return null;
    }
    
    // Include all valid patterns for full scale deployment
    // Skip only if explicitly marked as invalid or test data
    if (data.isTestData === true || data.isInvalid === true) {
      return null;
    }
    
    return {
      type: 'pattern',
      slug: data.slug,
      title: data.title,
      url: '/' + data.slug
    };
  } catch (error) {
    console.error('Error reading', file, ':', error.message);
    return null;
  }
}).filter(Boolean);

console.log('Successfully processed', items.length, 'items');

// Write updated index
const index = { items };
fs.writeFileSync(path.join(contentDir, 'index.json'), JSON.stringify(index, null, 2));
console.log('Updated index.json with', items.length, 'items');