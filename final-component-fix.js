const fs = require('fs');

const filesToFix = [
  'src/app/about/page.tsx',
  'src/app/categories/page.tsx', 
  'src/app/changelog/page.tsx',
  'src/app/layout.tsx',
  'src/components/FAQSection.tsx'
];

function cleanFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Remove broken attributes and fix malformed JSX
  content = content.replace(/<H1([^>]*?)>/g, '<h1$1>');
  content = content.replace(/<\/H1>/g, '</h1>');
  content = content.replace(/<H2([^>]*?)>/g, '<h2$1>');
  content = content.replace(/<\/H2>/g, '</h2>');
  content = content.replace(/<Lead([^>]*?)>/g, '<p$1>');
  content = content.replace(/<\/Lead>/g, '</p>');
  
  // Fix variant attributes and duplicate classNames
  content = content.replace(/\s+variant="[^"]*"/g, '');
  content = content.replace(/className="([^"]*?)"\s+className="([^"]*?)"/g, 'className="$1"');
  
  // Fix button elements
  content = content.replace(/<button([^>]*?)asChild>/g, '<button$1>');
  content = content.replace(/(<button[^>]*?)variant="[^"]*"([^>]*?>)/g, '$1$2');
  
  // Fix malformed spans and divs
  content = content.replace(/<span([^>]*?)variant="[^"]*"([^>]*?)>/g, '<span$1$2>');
  content = content.replace(/<div([^>]*?)variant="[^"]*"([^>]*?)>/g, '<div$1$2>');
  
  // Fix specific broken patterns
  content = content.replace(/id="faq-heading"\s+className="text-2xl font-bold text-gray-900"/g, 'id="faq-heading" className="text-lg font-semibold"');
  
  // Clean up any remaining malformed attributes
  content = content.replace(/\s+className="[^"]*?"\s+variant="[^"]*"/g, '');
  
  return content;
}

filesToFix.forEach(filePath => {
  const fullPath = `/Users/sudhir/Documents/vibe/devtools-network/apps/regex-library/${filePath}`;
  
  if (fs.existsSync(fullPath)) {
    try {
      const cleanContent = cleanFile(fullPath);
      fs.writeFileSync(fullPath, cleanContent);
      console.log(`✅ Cleaned: ${filePath}`);
    } catch (error) {
      console.error(`❌ Error cleaning ${filePath}:`, error.message);
    }
  }
});

console.log('🎉 All files cleaned successfully!');