const fs = require('fs');

const filesToFix = [
  'src/app/about/page.tsx',
  'src/app/categories/page.tsx', 
  'src/app/category/[slug]/page.tsx',
  'src/app/changelog/page.tsx',
  'src/app/guides/[slug]/page.tsx',
  'src/app/layout.tsx',
  'src/app/not-found.tsx',
  'src/app/page.tsx',
  'src/app/patterns/page.tsx',
  'src/app/quality/page.tsx',
  'src/app/search/AdvancedSearch.tsx',
  'src/app/search/page.tsx',
  'src/app/tags/[slug]/page.tsx',
  'src/app/tags/page.tsx',
  'src/components/AffiliateBlock.tsx',
  'src/components/EnhancedPatternCard.tsx',
  'src/components/EnhancedSearch.tsx',
  'src/components/FAQSection.tsx',
  'src/components/PatternTester.tsx'
];

filesToFix.forEach(filePath => {
  const fullPath = `/Users/sudhir/Documents/vibe/devtools-network/apps/regex-library/${filePath}`;
  
  if (fs.existsSync(fullPath)) {
    let content = fs.readFileSync(fullPath, 'utf8');
    
    // Remove any component injection comments and broken code
    content = content.replace(/\/\/ Simple Typography Components[\s\S]*?^(?=import|export|'use|function|const|interface)/m, '');
    
    // Fix broken component attributes and malformed JSX
    content = content.replace(/" variant="[^"]*" className="/g, '" className="');
    content = content.replace(/className="([^"]*)" variant="[^"]*"/g, 'className="$1"');
    content = content.replace(/variant="[^"]*" /g, '');
    
    // Fix any remaining broken component syntax
    content = content.replace(/<(\w+)\s+([^>]*?)\s+className="([^"]*?)"\s+([^>]*?)>/g, '<$1 className="$3" $2$4>');
    
    // Remove any duplicate className declarations
    content = content.replace(/className="([^"]*?)"\s+className="([^"]*?)"/g, 'className="$1 $2"');
    
    // Fix any broken component closing tags
    content = content.replace(/<\/(\w+)>\s*<\/(\w+)>/g, '</$1>');
    
    // Replace custom components with standard HTML elements
    content = content.replace(/<H1([^>]*)>/g, '<h1$1>');
    content = content.replace(/<\/H1>/g, '</h1>');
    content = content.replace(/<H2([^>]*)>/g, '<h2$1>');
    content = content.replace(/<\/H2>/g, '</h2>');
    content = content.replace(/<Lead([^>]*)>/g, '<p$1>');
    content = content.replace(/<\/Lead>/g, '</p>');
    content = content.replace(/<PatternCard[^>]*>/g, '<div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">');
    content = content.replace(/<\/PatternCard>/g, '</div>');
    content = content.replace(/<CodeBlock([^>]*)>/g, '<pre$1>');
    content = content.replace(/<\/CodeBlock>/g, '</pre>');
    content = content.replace(/<Breadcrumb([^>]*)>/g, '<nav$1>');
    content = content.replace(/<\/Breadcrumb>/g, '</nav>');
    
    fs.writeFileSync(fullPath, content);
    console.log(`Comprehensive fix applied: ${filePath}`);
  }
});

console.log('All comprehensive fixes applied!');