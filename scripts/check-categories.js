const fs = require('fs');

const data = JSON.parse(fs.readFileSync('content/index.json', 'utf8'));
const categories = new Set();

data.items.forEach(item => {
  if (item.slug) {
    const parts = item.slug.split('-');
    if (parts.length > 3) {
      const category = parts.slice(0, -2).join('-').replace('access-token-check-', '');
      if (category && category !== 'input' && category !== 'validation') {
        categories.add(category);
      }
    }
  }
});

console.log('Categories found:', Array.from(categories).sort());
console.log('Total categories:', categories.size);