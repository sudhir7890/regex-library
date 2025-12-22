# RegexLibrary Team Onboarding Guide

## Welcome to RegexLibrary! 🎉

RegexLibrary is a comprehensive regex pattern library with 38,500+ patterns, serving developers worldwide with enterprise-grade performance and reliability.

## Project Overview

### Architecture
- **Frontend:** Next.js 14 with TypeScript
- **Content:** JSON-based pattern storage
- **Deployment:** Cloudflare Pages with global CDN
- **Monitoring:** Comprehensive analytics and error tracking
- **Revenue:** Affiliate program with 5 major tech partners

### Technology Stack
- **Framework:** Next.js 14.2.18
- **Language:** TypeScript 5.7+
- **Styling:** Tailwind CSS
- **Hosting:** Cloudflare Pages
- **Analytics:** Google Analytics 4 + Vercel Analytics
- **Monitoring:** Sentry + Custom dashboards

## Development Setup

### Prerequisites
```bash
# Required tools
- Node.js 18.x or higher
- PNPM package manager
- Git version control
- VS Code (recommended)
```

### Local Development
```bash
# Clone repository
git clone https://github.com/your-org/regex-library.git
cd regex-library

# Install dependencies
pnpm install

# Start development server
pnpm dev

# Open http://localhost:3000
```

### Development Workflow
1. **Create Feature Branch:** `git checkout -b feature/new-feature`
2. **Make Changes:** Follow coding standards
3. **Test Locally:** `pnpm run validate`
4. **Create PR:** Descriptive title and description
5. **Code Review:** Team review and approval
6. **Merge:** Squash and merge to main

## Project Structure

```
regex-library/
├── content/                 # Pattern data (JSON files)
├── docs/                   # Documentation
├── public/                 # Static assets
├── scripts/               # Build and utility scripts
├── src/
│   ├── app/              # Next.js app router
│   ├── components/       # React components
│   └── utils/           # Utility functions
├── config/              # Configuration files
└── packages/           # Shared packages
```

### Key Files
- **content/index.json:** Pattern index and metadata
- **src/app/[slug]/page.tsx:** Pattern detail pages
- **scripts/generation-mode.ts:** Pattern generation system
- **config/affiliates.ts:** Revenue configuration

## Content Management

### Pattern Structure
```json
{
  "slug": "email-validation",
  "title": "Email Validation Regex",
  "description": "Validates email addresses",
  "pattern": "^[\\w\\._%+-]+@[\\w\\.-]+\\.[A-Za-z]{2,}$",
  "language": "javascript",
  "category": "email",
  "difficulty": "beginner",
  "tags": ["validation", "email", "form"],
  "testCases": {
    "passing": ["user@example.com"],
    "failing": ["invalid-email"]
  },
  "codeExamples": {
    "javascript": "const regex = /pattern/;",
    "python": "import re\npattern = r'pattern'"
  }
}
```

### Content Guidelines
1. **Quality First:** All patterns must be tested and validated
2. **Clear Descriptions:** Explain what the pattern does
3. **Complete Test Cases:** Include both passing and failing examples
4. **Multiple Languages:** Provide examples in major programming languages
5. **SEO Optimization:** Use descriptive titles and meta descriptions

### Pattern Generation
```bash
# Generate new patterns
npm run gen:patterns 100

# Validate all patterns
npm run validate

# Update search index
npm run update:index
```

## Development Standards

### Code Style
- **TypeScript:** Strict mode enabled
- **ESLint:** Enforce consistent code style
- **Prettier:** Automatic code formatting
- **Components:** Functional components with hooks

### Naming Conventions
- **Files:** kebab-case (`email-validation.tsx`)
- **Components:** PascalCase (`PatternDetail`)
- **Functions:** camelCase (`validatePattern`)
- **Constants:** UPPER_SNAKE_CASE (`API_URL`)

### Testing Standards
```bash
# Run pattern validation
npm run validate:patterns

# Test build process
npm run build

# Performance testing
npm run monitor
```

### Git Workflow
```bash
# Feature development
git checkout -b feature/pattern-search-improvement
git commit -m "feat: improve search performance by 40%"
git push origin feature/pattern-search-improvement

# Bug fixes
git checkout -b fix/email-validation-edge-case
git commit -m "fix: handle edge case in email validation"

# Documentation
git checkout -b docs/update-deployment-guide
git commit -m "docs: update deployment guide with new steps"
```

## Team Roles

### Frontend Developer
- **Responsibilities:** UI/UX implementation, performance optimization
- **Skills:** React, TypeScript, Tailwind CSS, Next.js
- **Focus Areas:** User experience, accessibility, mobile responsiveness

### Content Manager
- **Responsibilities:** Pattern curation, quality assurance, SEO optimization
- **Skills:** Regex expertise, technical writing, SEO knowledge
- **Focus Areas:** Content quality, search optimization, user education

### DevOps Engineer
- **Responsibilities:** Deployment automation, monitoring, performance
- **Skills:** Cloudflare, CDN optimization, performance monitoring
- **Focus Areas:** Reliability, scalability, cost optimization

### Product Manager
- **Responsibilities:** Feature planning, user research, business metrics
- **Skills:** Analytics, user research, business strategy
- **Focus Areas:** User growth, revenue optimization, feature prioritization

## Communication

### Channels
- **Slack:** Daily communication (#regex-library)
- **GitHub:** Code reviews, issues, project planning
- **Email:** External communications, stakeholder updates
- **Meetings:** Weekly sprint planning, monthly reviews

### Documentation
- **Technical:** Code comments, README files, API docs
- **Business:** User guides, feature specifications
- **Operational:** Deployment guides, runbooks

## Resources

### Learning Materials
- [Next.js Documentation](https://nextjs.org/docs)
- [Regex Tutorial](https://regexr.com/)
- [Cloudflare Pages Docs](https://developers.cloudflare.com/pages/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

### Tools and Access
- **GitHub:** Repository access
- **Cloudflare:** Deployment dashboard
- **Google Analytics:** Usage analytics
- **Sentry:** Error monitoring
- **Slack:** Team communication

---

*Welcome to the team! We're building something amazing together.* 🚀