const fs = require('fs');

// Simple fix for broken JSX exports  
function fixJSXFile(filePath) {
    if (!fs.existsSync(filePath)) {
        console.log(`File not found: ${filePath}`);
        return;
    }
    
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Add missing import for h1, h2, etc components
    if (!content.includes('// Simple Typography Components')) {
        content = `// Simple Typography Components
const H1 = ({ children, className = "" }) => <h1 className={\`text-3xl font-bold \${className}\`}>{children}</h1>;
const H2 = ({ children, className = "" }) => <h2 className={\`text-2xl font-bold \${className}\`}>{children}</h2>;
const Lead = ({ children, className = "" }) => <p className={\`text-lg text-gray-600 \${className}\`}>{children}</p>;
const PatternCard = ({ pattern, index }) => (
  <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">
    <h3 className="text-lg font-semibold mb-2">{pattern.title}</h3>
    <p className="text-sm text-gray-600 mb-3">{pattern.description}</p>
    <div className="flex justify-between items-center">
      <span className="text-xs text-gray-500">{pattern.accuracy}% accuracy</span>
      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">{pattern.difficulty}</span>
    </div>
  </div>
);
const CodeBlock = ({ children, ...props }) => <pre className="bg-gray-100 p-4 rounded-lg text-sm">{children}</pre>;
const Breadcrumb = ({ items }) => (
  <nav className="text-sm text-gray-600">
    {items?.map((item, i) => (
      <span key={i}>
        {i > 0 && " / "}
        {item.href ? <a href={item.href} className="hover:text-blue-600">{item.name}</a> : item.name}
      </span>
    ))}
  </nav>
);

` + content;
    }
    
    fs.writeFileSync(filePath, content);
    console.log(`Fixed JSX: ${filePath}`);
}

// Fix critical files
const filesToFix = [
    '/Users/sudhir/Documents/vibe/devtools-network/apps/regex-library/src/app/guides/page.tsx',
    '/Users/sudhir/Documents/vibe/devtools-network/apps/regex-library/src/app/languages/page.tsx', 
    '/Users/sudhir/Documents/vibe/devtools-network/apps/regex-library/src/app/status/page.tsx',
    '/Users/sudhir/Documents/vibe/devtools-network/apps/regex-library/src/components/EnhancedPatternDetailPage.tsx'
];

filesToFix.forEach(fixJSXFile);
console.log('JSX fixes completed');