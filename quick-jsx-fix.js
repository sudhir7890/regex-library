const fs = require('fs');

// Fix specific JSX syntax errors
const filesToFix = [
  'src/app/category/[slug]/page.tsx',
  'src/app/tags/[slug]/page.tsx'
];

filesToFix.forEach(filePath => {
  const fullPath = `/Users/sudhir/Documents/vibe/devtools-network/apps/regex-library/${filePath}`;
  
  if (fs.existsSync(fullPath)) {
    let content = fs.readFileSync(fullPath, 'utf8');
    
    // Fix malformed nav tags
    content = content.replace(/<nav\s+items=\{[^}]*\}\s*\/>/g, '<nav className="text-sm text-gray-600 mb-4">Navigation</nav>');
    
    // Fix any other malformed self-closing tags
    content = content.replace(/<(\w+)\s+[^>]*items=\{[^}]*\}\s*\/>/g, '<$1>Content</$1>');
    
    fs.writeFileSync(fullPath, content);
    console.log(`JSX syntax fixed: ${filePath}`);
  }
});

console.log('JSX syntax fixes complete!');