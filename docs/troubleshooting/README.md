# RegexLibrary Troubleshooting Guide

## Common Issues

### Build Failures

#### Problem: Next.js Build Errors
```bash
Error: Page "/[slug]" is missing "generateStaticParams()" so it cannot be used with "output: export" config.
```

**Solution:**
```typescript
// Ensure generateStaticParams is properly implemented
export async function generateStaticParams() {
  const patterns = getAllPatterns();
  return patterns.map((pattern) => ({
    slug: pattern.slug,
  }));
}
```

#### Problem: TypeScript Compilation Errors
```bash
'error' is of type 'unknown'
```

**Solution:**
```typescript
// Add proper error type checking
catch (error) {
  throw new Error(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
}
```

#### Problem: Memory Issues During Build
```bash
FATAL ERROR: Ineffective mark-compacts near heap limit
```

**Solution:**
```bash
# Increase Node.js memory limit
NODE_OPTIONS="--max-old-space-size=8192" npm run build

# Or use build optimization
npm run build -- --max-workers 2
```

### Pattern Validation Issues

#### Problem: Pattern Validation Failures
```bash
❌ Pattern validation failed: Invalid regex syntax
```

**Solution:**
```bash
# Check pattern syntax
npm run validate:single pattern-slug

# Fix common regex issues
# 1. Escape special characters: \\. \\+ \\* \\? \\[ \\] \\( \\)
# 2. Check for balanced parentheses
# 3. Verify character class syntax
```

#### Problem: Test Cases Not Matching
```bash
❌ Test case failed: "test@example.com" should match but doesn't
```

**Solution:**
1. **Verify Pattern:** Test pattern in regex tester
2. **Check Flags:** Ensure correct flags (i, g, m)
3. **Escape Issues:** Verify proper escaping in JSON
4. **Language Differences:** Account for language-specific regex features

### Performance Issues

#### Problem: Slow Page Loading
**Symptoms:** Page load times > 3 seconds

**Diagnosis:**
```bash
# Check Core Web Vitals
npm run monitor

# Analyze bundle size
ANALYZE=true npm run build

# Check CDN cache status
curl -I https://regexlibrary.com/pattern-slug
```

**Solutions:**
1. **CDN Cache:** Verify cache headers are set correctly
2. **Image Optimization:** Ensure images are optimized
3. **Bundle Analysis:** Remove unused dependencies
4. **Code Splitting:** Implement dynamic imports

#### Problem: Search Performance Issues
**Symptoms:** Search takes > 1 second

**Solutions:**
```javascript
// Implement search optimization
const optimizedSearch = useMemo(() => {
  return debounce(searchFunction, 300);
}, []);

// Add search indexing
const searchIndex = lunr(function() {
  this.field('title', { boost: 10 });
  this.field('description', { boost: 5 });
  this.field('tags');
});
```

### Deployment Issues

#### Problem: Cloudflare Pages Build Fails
```bash
Build failed with exit code 1
```

**Diagnosis:**
1. Check build logs in Cloudflare dashboard
2. Verify environment variables are set
3. Test build locally with production config

**Solutions:**
```bash
# Local production build test
NODE_ENV=production npm run build

# Check environment variables
echo $AFFILIATE_JETBRAINS_ID

# Verify dependencies
pnpm install --frozen-lockfile
```

#### Problem: 404 Errors on Deployed Site
**Symptoms:** Pages return 404 that work locally

**Solutions:**
1. **Static Export:** Verify `output: 'export'` in next.config.js
2. **Trailing Slashes:** Ensure `trailingSlash: true` is set
3. **Route Generation:** Check generateStaticParams is working
4. **File Structure:** Verify files are generated in /out directory

### Affiliate Link Issues

#### Problem: Affiliate Links Not Tracking
**Symptoms:** No conversion data in analytics

**Diagnosis:**
```bash
# Check tracking implementation
console.log(window.regexLibraryTracking);

# Verify analytics configuration
curl -s "https://regexlibrary.com" | grep "gtag"
```

**Solutions:**
1. **Analytics Setup:** Verify Google Analytics 4 is configured
2. **Tracking Code:** Check custom event tracking implementation
3. **Cookie Consent:** Ensure tracking works with consent
4. **Attribution:** Verify attribution window settings

### Content Issues

#### Problem: Missing Pattern Data
```bash
Pattern 'email-validation' not found
```

**Solutions:**
```bash
# Rebuild content index
npm run update:index

# Verify file exists
ls -la content/email-validation.json

# Check JSON syntax
node -e "console.log(JSON.parse(require('fs').readFileSync('content/email-validation.json')))"
```

#### Problem: Search Not Finding Patterns
**Solutions:**
1. **Index Update:** Run `npm run update:index`
2. **Search Logic:** Check search algorithm implementation
3. **Content Format:** Verify pattern metadata is correct
4. **Case Sensitivity:** Check for case-sensitive search issues

## Performance Monitoring

### Core Web Vitals Issues

#### FCP (First Contentful Paint) > 1.8s
**Solutions:**
- Enable resource preloading
- Optimize critical CSS
- Remove render-blocking resources
- Use service worker caching

#### LCP (Largest Contentful Paint) > 2.5s
**Solutions:**
- Optimize hero images
- Preload critical resources
- Remove unnecessary third-party scripts
- Optimize server response times

#### CLS (Cumulative Layout Shift) > 0.1
**Solutions:**
- Specify image dimensions
- Reserve space for ads/embeds
- Avoid inserting content above viewport
- Use CSS containment

### Memory Issues

#### Problem: High Memory Usage
**Symptoms:** Build process runs out of memory

**Solutions:**
```bash
# Monitor memory usage
node --inspect scripts/memory-monitor.js

# Optimize large objects
# Implement garbage collection hints
# Use streaming for large files
```

## Error Recovery

### Automatic Recovery
```bash
# Health check script
#!/bin/bash
if ! curl -f https://regexlibrary.com/api/health; then
  echo "Site down, triggering recovery..."
  # Implement recovery procedures
fi
```

### Manual Recovery Steps
1. **Check Status:** Verify site accessibility
2. **Review Logs:** Check error logs and analytics
3. **Test Locally:** Reproduce issue in development
4. **Deploy Fix:** Implement and deploy solution
5. **Verify:** Confirm issue is resolved

### Rollback Procedures
```bash
# Emergency rollback
npx wrangler pages deployment list --project-name=regexlibrary
npx wrangler pages deployment promote <previous-deployment-id>

# Verify rollback
curl -I https://regexlibrary.com
```

## Getting Help

### Log Analysis
```bash
# Application logs
tail -f logs/application.log

# Error logs
grep "ERROR" logs/*.log

# Performance logs
tail -f logs/performance.log
```

### Support Channels
1. **GitHub Issues:** Technical problems with detailed reproduction steps
2. **Team Slack:** Internal support and quick questions  
3. **Documentation:** Check existing guides and tutorials
4. **Community:** Regex community forums and Stack Overflow

### Escalation Process
1. **Level 1:** Self-service via documentation
2. **Level 2:** Team support via Slack/GitHub
3. **Level 3:** Senior engineer consultation
4. **Level 4:** External expert consultation

---

*When in doubt, check the logs and test locally first!* 🔍