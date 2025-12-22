const fs = require('fs');
const path = require('path');

// Color mapping from hardcoded to semantic
const colorMappings = {
  // Background colors
  'bg-red-50': 'bg-red-50',
  'bg-red-100': 'bg-red-100', 
  'bg-red-500': 'bg-destructive',
  'bg-red-600': 'bg-destructive/90',

  'bg-green-50': 'bg-green-50',
  'bg-green-100': 'bg-green-100',
  'bg-green-500': 'bg-green-600',
  'bg-green-600': 'bg-green-600',
  'bg-green-700': 'bg-green-700',

  'bg-yellow-50': 'bg-yellow-50',
  'bg-yellow-100': 'bg-yellow-100',
  'bg-yellow-500': 'bg-yellow-600',

  'bg-blue-50': 'bg-blue-50',
  'bg-blue-100': 'bg-blue-100',
  'bg-blue-500': 'bg-primary',

  'bg-purple-50': 'bg-purple-50',
  'bg-purple-100': 'bg-purple-100',

  // Text colors
  'text-red-600': 'text-destructive',
  'text-red-700': 'text-destructive',
  'text-red-800': 'text-destructive',

  'text-green-600': 'text-green-600',
  'text-green-700': 'text-green-700', 
  'text-green-800': 'text-green-800',

  'text-yellow-600': 'text-yellow-600',
  'text-yellow-700': 'text-yellow-700',
  'text-yellow-800': 'text-yellow-800',

  'text-blue-600': 'text-primary',
  'text-blue-800': 'text-primary',

  'text-purple-600': 'text-purple-600',
  'text-purple-700': 'text-purple-700',
  'text-purple-800': 'text-purple-800',

  // Border colors
  'border-red-200': 'border-red-200',
  'border-red-300': 'border-destructive',

  'border-green-200': 'border-green-200',
  'border-green-300': 'border-green-300',

  'border-yellow-200': 'border-yellow-200',
  'border-purple-200': 'border-purple-200',

  // Hover colors
  'hover:bg-red-50': 'hover:bg-destructive/10',
  'hover:bg-red-600': 'hover:bg-destructive/90',
  'hover:text-red-600': 'hover:text-destructive',
  'hover:border-red-200': 'hover:border-destructive',

  'hover:bg-green-50': 'hover:bg-green-50',
  'hover:bg-green-700': 'hover:bg-green-700',
  'hover:text-green-600': 'hover:text-green-600',
  'hover:border-green-200': 'hover:border-green-200',

  'hover:bg-purple-50': 'hover:bg-purple-50',
  'hover:text-purple-600': 'hover:text-purple-600',
  'hover:border-purple-200': 'hover:border-purple-200',

  'hover:text-green-600': 'hover:text-green-600',
};

// Files to process
const filesToProcess = [
  'src/components/AnalyticsDashboard.tsx',
  'src/components/EnhancedPatternCard.tsx', 
  'src/components/EnhancedPatternDetailPage.tsx',
  'src/components/PatternTester.tsx',
];

console.log('🎨 Fixing hardcoded colors in RegexLibrary components...\n');

filesToProcess.forEach(filePath => {
  const fullPath = path.join(process.cwd(), filePath);
  
  if (!fs.existsSync(fullPath)) {
    console.log(`⚠️  File not found: ${filePath}`);
    return;
  }

  let content = fs.readFileSync(fullPath, 'utf-8');
  let changed = false;

  Object.entries(colorMappings).forEach(([oldColor, newColor]) => {
    if (content.includes(oldColor)) {
      content = content.replace(new RegExp(oldColor, 'g'), newColor);
      changed = true;
      console.log(`  ✅ ${oldColor} → ${newColor}`);
    }
  });

  if (changed) {
    fs.writeFileSync(fullPath, content);
    console.log(`🎯 Updated: ${filePath}\n`);
  } else {
    console.log(`✨ Already clean: ${filePath}\n`);
  }
});

console.log('🎉 Color fixing complete!');