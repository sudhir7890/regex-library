#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('Creating deployment subset within Cloudflare limits...');

const outDir = path.join(process.cwd(), 'out');
const subsetDir = path.join(process.cwd(), 'out-subset');

// Create subset directory
if (fs.existsSync(subsetDir)) {
  fs.rmSync(subsetDir, { recursive: true });
}
fs.mkdirSync(subsetDir, { recursive: true });

// Copy essential files first
const essentialDirs = ['_next', 'about', 'categories', 'guides', 'patterns', 'quality'];
const essentialFiles = ['index.html', 'robots.txt', 'sitemap.xml', '_headers', '_redirects'];

let fileCount = 0;
const maxFiles = 19000; // Leave room for pattern files

// Copy essential files and directories
for (const item of essentialFiles) {
  const srcPath = path.join(outDir, item);
  const destPath = path.join(subsetDir, item);
  
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
    fileCount++;
    console.log(`Copied: ${item}`);
  }
}

// Copy essential directories
for (const dir of essentialDirs) {
  const srcPath = path.join(outDir, dir);
  const destPath = path.join(subsetDir, dir);
  
  if (fs.existsSync(srcPath)) {
    fs.cpSync(srcPath, destPath, { recursive: true });
    const dirFiles = countFilesRecursive(destPath);
    fileCount += dirFiles;
    console.log(`Copied directory: ${dir} (${dirFiles} files)`);
  }
}

// Get all pattern HTML files
const patternFiles = [];
const getAllPatterns = (dir) => {
  const items = fs.readdirSync(dir);
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory() && !essentialDirs.includes(item) && item !== '_next' && !item.startsWith('.')) {
      if (fs.existsSync(path.join(fullPath, 'index.html'))) {
        patternFiles.push({
          dir: item,
          path: fullPath,
          size: stat.size
        });
      }
    }
  }
};

getAllPatterns(outDir);

console.log(`Found ${patternFiles.length} pattern directories`);
console.log(`Current file count: ${fileCount}`);

// Calculate how many patterns we can include
const filesPerPattern = 2; // index.html + directory
const availableSpace = maxFiles - fileCount;
const maxPatterns = Math.floor(availableSpace / filesPerPattern);

console.log(`Can include up to ${maxPatterns} patterns`);

// Sort patterns to prioritize high-value categories
const priorityCategories = ['email', 'phone', 'url', 'password', 'credit-card', 'api-key', 'security'];
const sortedPatterns = patternFiles.sort((a, b) => {
  const aPriority = priorityCategories.some(cat => a.dir.includes(cat)) ? 1 : 0;
  const bPriority = priorityCategories.some(cat => b.dir.includes(cat)) ? 1 : 0;
  return bPriority - aPriority;
});

// Copy top patterns
let copiedPatterns = 0;
for (const pattern of sortedPatterns) {
  if (copiedPatterns >= maxPatterns) break;
  
  const destPath = path.join(subsetDir, pattern.dir);
  fs.cpSync(pattern.path, destPath, { recursive: true });
  copiedPatterns++;
  
  if (copiedPatterns % 1000 === 0) {
    console.log(`Copied ${copiedPatterns} patterns...`);
  }
}

// Copy some category pages
const categoryPath = path.join(outDir, 'category');
if (fs.existsSync(categoryPath)) {
  const destCategoryPath = path.join(subsetDir, 'category');
  fs.mkdirSync(destCategoryPath, { recursive: true });
  
  const categories = fs.readdirSync(categoryPath);
  for (const cat of categories.slice(0, 20)) { // Limit to 20 categories
    const srcCatPath = path.join(categoryPath, cat);
    const destCatPath = path.join(destCategoryPath, cat);
    if (fs.statSync(srcCatPath).isDirectory()) {
      fs.cpSync(srcCatPath, destCatPath, { recursive: true });
    }
  }
}

const finalCount = countFilesRecursive(subsetDir);
console.log(`\nDeployment subset created:`);
console.log(`- Total files: ${finalCount}`);
console.log(`- Patterns included: ${copiedPatterns}`);
console.log(`- Within Cloudflare limit: ${finalCount <= 20000 ? 'YES' : 'NO'}`);

function countFilesRecursive(dir) {
  let count = 0;
  const items = fs.readdirSync(dir);
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    if (stat.isFile()) {
      count++;
    } else if (stat.isDirectory()) {
      count += countFilesRecursive(fullPath);
    }
  }
  return count;
}