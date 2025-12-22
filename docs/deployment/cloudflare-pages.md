# Cloudflare Pages Deployment Guide

## Quick Deploy

### One-Command Deployment
```bash
# Complete deployment pipeline
npm run production && npx wrangler pages deploy out --project-name=regexlibrary
```

## Configuration

### Build Settings
```yaml
# Cloudflare Pages Configuration
Build command: npm run production
Build output directory: out
Root directory: /
Node.js version: 18.x
```

### Environment Variables
```
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
AFFILIATE_JETBRAINS_ID=your_id
AFFILIATE_MONGODB_ID=your_id  
AFFILIATE_POSTMAN_ID=your_id
AFFILIATE_DOCKER_ID=your_id
AFFILIATE_VSCODE_ID=your_id
```

### Custom Headers (_headers file)
```
/*
  Cache-Control: public, max-age=3600, stale-while-revalidate=300
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin

/_next/static/*
  Cache-Control: public, max-age=31536000, immutable

/*.{js,css,png,jpg,jpeg,svg,woff,woff2}
  Cache-Control: public, max-age=31536000, immutable
```

### Redirects (_redirects file)
```
/patterns / 301
/pattern/* /:splat 301
```

## Performance Optimization

### CDN Configuration
- **Global Edge Network:** 275+ locations
- **Smart Routing:** Optimal performance paths
- **DDoS Protection:** Automatic mitigation
- **SSL/TLS:** Full encryption with HTTP/2

### Caching Strategy
- **HTML Pages:** 1 hour cache, stale-while-revalidate
- **Static Assets:** 1 year cache, immutable
- **API Responses:** 5 minutes cache

## Monitoring Integration

### Cloudflare Analytics
- **Core Web Vitals:** Real user monitoring
- **Traffic Analytics:** Geographic distribution
- **Security Events:** Attack monitoring
- **Performance Metrics:** Response times

### Custom Metrics
- **Pattern Views:** Page-level analytics
- **Search Performance:** Query analysis
- **Affiliate Clicks:** Revenue tracking
- **Error Rates:** Application health

---

*Cloudflare Pages provides enterprise-grade hosting with global CDN.*