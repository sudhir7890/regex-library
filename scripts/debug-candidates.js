const fs = require('fs');
const path = require('path');

const contentDir = path.join(__dirname, '..', 'content');

// Test the candidate finding logic
const allFiles = fs.readdirSync(contentDir)
  .filter(f => f.endsWith('.json') && 
          !f.includes('-example') && 
          !f.includes('-commercial-') &&
          !f.startsWith('category-') &&
          !f.startsWith('guides-'))
  .slice(0, 20);

console.log('Sample files being processed:');
allFiles.forEach(f => console.log(f));

console.log('\nProcessing patterns...');

const patterns = [];
for (const file of allFiles) {
  try {
    const pattern = JSON.parse(fs.readFileSync(path.join(contentDir, file), 'utf8'));
    patterns.push(pattern);
    
    console.log(`${file}:`, {
      slug: pattern.slug,
      accuracy: pattern.accuracy,
      category: pattern.category,
      hasPattern: !!pattern.pattern,
      generatedAt: pattern.generatedAt
    });
  } catch (error) {
    console.log(`Error reading ${file}:`, error.message);
  }
}

// Check for a specific language variant
const testPattern = patterns[0];
if (testPattern) {
  console.log('\nTesting variant generation for:', testPattern.slug);
  
  const baseSlug = testPattern.slug
    .replace(/-(javascript|python|php|java|csharp|golang|rust|typescript|kotlin|swift|dart|ruby|scala|cpp|perl)(-\d+)?$/, '')
    .replace(/-\d+$/, '')
    .replace(/-(input-validation|form-validation|user-input)$/, '');
  
  console.log('Base slug:', baseSlug);
  
  const targetLanguages = ['typescript', 'golang', 'rust'];
  
  for (const lang of targetLanguages) {
    const newSlug = `${baseSlug}-${lang}`;
    const exists = fs.existsSync(path.join(contentDir, `${newSlug}.json`));
    console.log(`${newSlug}: ${exists ? 'EXISTS' : 'CAN CREATE'}`);
  }
}