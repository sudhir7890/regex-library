#!/usr/bin/env node

/**
 * Vercel Deployment Readiness Check
 * Validates configuration for ISR deployment
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 RegexLibrary Vercel Deployment Check\n');

const checks = [];

// Check 1: Next.js config
try {
  const nextConfigPath = path.join(process.cwd(), 'next.config.js');
  const nextConfig = fs.readFileSync(nextConfigPath, 'utf8');
  
  if (nextConfig.includes("output: 'export'")) {
    checks.push({ name: 'Next.js Config', status: '❌', message: 'Static export still enabled - remove for ISR' });
  } else {
    checks.push({ name: 'Next.js Config', status: '✅', message: 'ISR configuration ready' });
  }
} catch (error) {
  checks.push({ name: 'Next.js Config', status: '❌', message: 'next.config.js not found' });
}

// Check 2: Package.json scripts
try {
  const packagePath = path.join(process.cwd(), 'package.json');
  const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
  
  if (packageJson.scripts['build:vercel'] && packageJson.scripts['deploy:vercel']) {
    checks.push({ name: 'Package Scripts', status: '✅', message: 'Vercel scripts configured' });
  } else {
    checks.push({ name: 'Package Scripts', status: '⚠️', message: 'Missing Vercel scripts' });
  }
} catch (error) {
  checks.push({ name: 'Package Scripts', status: '❌', message: 'package.json error' });
}

// Check 3: Vercel config
try {
  const vercelConfigPath = path.join(process.cwd(), 'vercel.json');
  if (fs.existsSync(vercelConfigPath)) {
    checks.push({ name: 'Vercel Config', status: '✅', message: 'vercel.json configured' });
  } else {
    checks.push({ name: 'Vercel Config', status: '⚠️', message: 'vercel.json missing (optional)' });
  }
} catch (error) {
  checks.push({ name: 'Vercel Config', status: '⚠️', message: 'vercel.json check failed' });
}

// Check 4: ISR Pattern page
try {
  const patternPagePath = path.join(process.cwd(), 'src/app/[slug]/page.tsx');
  const patternPage = fs.readFileSync(patternPagePath, 'utf8');
  
  const hasRevalidate = patternPage.includes('export const revalidate');
  const hasDynamicParams = patternPage.includes('export const dynamicParams = true');
  
  if (hasRevalidate && hasDynamicParams) {
    checks.push({ name: 'ISR Configuration', status: '✅', message: 'Pattern pages configured for ISR' });
  } else {
    checks.push({ name: 'ISR Configuration', status: '❌', message: 'Missing ISR configuration' });
  }
} catch (error) {
  checks.push({ name: 'ISR Configuration', status: '❌', message: 'Pattern page not found' });
}

// Check 5: Content directory
try {
  const contentDir = path.join(process.cwd(), 'content');
  const files = fs.readdirSync(contentDir);
  const patternFiles = files.filter(f => f.endsWith('.json') && !f.includes('index'));
  
  if (patternFiles.length > 1000) {
    checks.push({ 
      name: 'Pattern Content', 
      status: '✅', 
      message: `${patternFiles.length.toLocaleString()} pattern files found` 
    });
  } else {
    checks.push({ 
      name: 'Pattern Content', 
      status: '⚠️', 
      message: `Only ${patternFiles.length} pattern files found` 
    });
  }
} catch (error) {
  checks.push({ name: 'Pattern Content', status: '❌', message: 'Content directory not accessible' });
}

// Check 6: FAQ System
try {
  const faqGenPath = path.join(process.cwd(), 'src/lib/faq-generator.ts');
  const faqCompPath = path.join(process.cwd(), 'src/components/FAQSection.tsx');
  
  if (fs.existsSync(faqGenPath) && fs.existsSync(faqCompPath)) {
    checks.push({ name: 'FAQ System', status: '✅', message: 'FAQ components ready' });
  } else {
    checks.push({ name: 'FAQ System', status: '❌', message: 'FAQ system incomplete' });
  }
} catch (error) {
  checks.push({ name: 'FAQ System', status: '❌', message: 'FAQ system check failed' });
}

// Display results
console.log('📋 Deployment Readiness Report\n');
checks.forEach(check => {
  console.log(`${check.status} ${check.name}: ${check.message}`);
});

// Summary
const passed = checks.filter(c => c.status === '✅').length;
const warnings = checks.filter(c => c.status === '⚠️').length;
const failed = checks.filter(c => c.status === '❌').length;

console.log('\n📊 Summary');
console.log(`✅ Passed: ${passed}`);
console.log(`⚠️ Warnings: ${warnings}`);
console.log(`❌ Failed: ${failed}`);

if (failed === 0) {
  console.log('\n🚀 Ready for Vercel deployment!');
  console.log('Next steps:');
  console.log('1. Run: npm run build:vercel');
  console.log('2. Deploy: npm run deploy:vercel');
  console.log('3. Or follow DEPLOYMENT_VERCEL.md for GitHub integration');
} else {
  console.log('\n⚠️ Fix issues before deploying');
  console.log('See DEPLOYMENT_VERCEL.md for configuration help');
}