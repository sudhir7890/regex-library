#!/usr/bin/env node

/**
 * Check for broken JSON files and potential 404 issues
 * This script validates all JSON files and checks for missing required fields
 */

const fs = require('fs');
const path = require('path');

const contentDir = path.join(__dirname, '../content');
const indexPath = path.join(contentDir, 'index.json');

// Required fields for pattern pages
const REQUIRED_FIELDS = ['slug', 'pattern', 'title'];

function checkJSONFiles() {
  console.log('🔍 Checking JSON files for issues...\n');

  // Read index
  let index;
  try {
    index = JSON.parse(fs.readFileSync(indexPath, 'utf-8'));
  } catch (error) {
    console.error('❌ Failed to read index.json:', error.message);
    process.exit(1);
  }

  const items = index.items || [];
  const files = fs.readdirSync(contentDir)
    .filter(f => f.endsWith('.json') && f !== 'index.json')
    .map(f => f.replace('.json', ''));

  const slugs = new Set(items.map(i => i.slug));
  const fileSet = new Set(files);

  // Check for missing files
  const missingFiles = items.filter(i => !fileSet.has(i.slug));
  
  // Check for broken JSON
  const brokenJSON = [];
  const missingFields = [];
  const invalidPatterns = [];

  files.forEach(file => {
    const filePath = path.join(contentDir, `${file}.json`);
    try {
      const content = fs.readFileSync(filePath, 'utf-8');
      
      if (!content.trim()) {
        brokenJSON.push({ file, error: 'Empty file' });
        return;
      }

      const parsed = JSON.parse(content);
      
      // Check if it's in index and is a pattern
      const indexItem = items.find(i => i.slug === file);
      if (indexItem && indexItem.type === 'pattern') {
        // Check required fields
        const missing = REQUIRED_FIELDS.filter(field => !parsed[field]);
        if (missing.length > 0) {
          missingFields.push({ file, slug: parsed.slug || file, missing });
        }

        // Check if pattern field is valid
        if (parsed.pattern && typeof parsed.pattern === 'string') {
          try {
            // Try to create a regex from the pattern
            const patternStr = parsed.pattern.replace(/^\/|\/[gimuy]*$/g, '');
            new RegExp(patternStr);
          } catch (e) {
            invalidPatterns.push({ file, slug: parsed.slug || file, error: e.message });
          }
        }
      }
    } catch (error) {
      brokenJSON.push({ file, error: error.message.split('\n')[0] });
    }
  });

  // Report results
  console.log('📊 Summary:');
  console.log(`   Total items in index: ${items.length}`);
  console.log(`   Total JSON files: ${files.length}`);
  console.log(`   Missing files: ${missingFiles.length}`);
  console.log(`   Broken JSON: ${brokenJSON.length}`);
  console.log(`   Missing required fields: ${missingFields.length}`);
  console.log(`   Invalid patterns: ${invalidPatterns.length}\n`);

  if (missingFiles.length > 0) {
    console.log('❌ Files in index but missing from filesystem:');
    missingFiles.slice(0, 20).forEach(m => {
      console.log(`   - ${m.slug} (type: ${m.type || 'unknown'})`);
    });
    if (missingFiles.length > 20) {
      console.log(`   ... and ${missingFiles.length - 20} more`);
    }
    console.log();
  }

  if (brokenJSON.length > 0) {
    console.log('❌ Broken JSON files:');
    brokenJSON.slice(0, 20).forEach(b => {
      console.log(`   - ${b.file}: ${b.error}`);
    });
    if (brokenJSON.length > 20) {
      console.log(`   ... and ${brokenJSON.length - 20} more`);
    }
    console.log();
  }

  if (missingFields.length > 0) {
    console.log('⚠️  Files missing required fields (will cause 404 or errors):');
    missingFields.slice(0, 20).forEach(m => {
      console.log(`   - ${m.slug || m.file}: missing ${m.missing.join(', ')}`);
    });
    if (missingFields.length > 20) {
      console.log(`   ... and ${missingFields.length - 20} more`);
    }
    console.log();
  }

  if (invalidPatterns.length > 0) {
    console.log('⚠️  Files with invalid regex patterns:');
    invalidPatterns.slice(0, 20).forEach(i => {
      console.log(`   - ${i.slug || i.file}: ${i.error}`);
    });
    if (invalidPatterns.length > 20) {
      console.log(`   ... and ${invalidPatterns.length - 20} more`);
    }
    console.log();
  }

  // Files not in index (won't cause 404s but might be orphaned)
  const extraFiles = Array.from(fileSet).filter(f => !slugs.has(f));
  if (extraFiles.length > 0) {
    console.log('ℹ️  Files not in index (won\'t cause 404s):');
    extraFiles.slice(0, 10).forEach(e => {
      console.log(`   - ${e}`);
    });
    if (extraFiles.length > 10) {
      console.log(`   ... and ${extraFiles.length - 10} more`);
    }
    console.log();
  }

  // Final status
  const hasIssues = missingFiles.length > 0 || brokenJSON.length > 0 || missingFields.length > 0;
  
  if (hasIssues) {
    console.log('❌ Issues found! Some pages may return 404 or display errors.');
    console.log('\n💡 Recommendations:');
    if (missingFiles.length > 0) {
      console.log('   - Remove missing files from index.json or create the missing files');
    }
    if (brokenJSON.length > 0) {
      console.log('   - Fix broken JSON files or remove them from index.json');
    }
    if (missingFields.length > 0) {
      console.log('   - Add missing required fields to JSON files or remove from index.json');
      console.log('   - Required fields for patterns: slug, pattern, title');
    }
    process.exit(1);
  } else {
    console.log('✅ All files are valid! No issues found.');
    process.exit(0);
  }
}

checkJSONFiles();

