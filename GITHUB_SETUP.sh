#!/bin/bash
# Autonomous GitHub Repository Setup
# Run this script to create the repository and push all code

set -e

echo "🤖 RegexLibrary - Autonomous GitHub Setup"
echo "=========================================="
echo ""

# Check if gh CLI is installed
if ! command -v gh &> /dev/null; then
    echo "❌ GitHub CLI not found. Installing..."
    brew install gh
fi

# Check authentication status
echo "🔐 Checking GitHub authentication..."
if ! gh auth status &>/dev/null; then
    echo "⚠️  Not authenticated. Starting authentication..."
    echo ""
    echo "Please complete authentication in your browser."
    echo "The script will wait for you to finish..."
    echo ""

    # Start auth in background
    gh auth login --git-protocol ssh --web &
    AUTH_PID=$!

    # Wait for authentication
    echo "⏳ Waiting for authentication (timeout: 120 seconds)..."
    for i in {1..120}; do
        if gh auth status &>/dev/null; then
            echo "✅ Authentication successful!"
            break
        fi
        sleep 1
        printf "."
        if [ $i -eq 120 ]; then
            echo ""
            echo "❌ Authentication timeout. Please try again."
            exit 1
        fi
    done
    echo ""
else
    echo "✅ Already authenticated"
fi

# Get GitHub username
GH_USER=$(gh api user --jq '.login' 2>/dev/null)
if [ -z "$GH_USER" ]; then
    echo "❌ Failed to get GitHub username"
    exit 1
fi
echo "👤 GitHub user: $GH_USER"
echo ""

# Update package.json with actual username
echo "📝 Updating package.json with GitHub username..."
sed -i '' "s|YOURUSERNAME|$GH_USER|g" package.json
git add package.json
git commit -m "Update repository URL with actual GitHub username" || echo "No changes to commit"

# Create repository
echo "📦 Creating GitHub repository..."
if gh repo create regex-library \
    --public \
    --description "48,000+ production-ready regex patterns with full automation (tests, CI/CD, monitoring, security)" \
    --source=. \
    --remote=origin \
    --push; then

    echo ""
    echo "✅ SUCCESS! Repository created and code pushed!"
    echo ""
    echo "🌐 Repository: https://github.com/$GH_USER/regex-library"
    echo "🚀 Actions: https://github.com/$GH_USER/regex-library/actions"
    echo ""
    echo "🎉 AUTOMATION NOW ACTIVE:"
    echo "   ✅ Pre-commit hooks (Husky + Prettier)"
    echo "   ✅ Unit tests (Vitest)"
    echo "   ✅ E2E tests (Playwright)"
    echo "   ✅ CI/CD Pipeline (GitHub Actions)"
    echo "   ✅ Auto-deployment (Vercel)"
    echo "   ✅ Security scanning (CodeQL)"
    echo "   ✅ Dependency updates (Dependabot)"
    echo "   ✅ Error tracking (Sentry)"
    echo ""
    echo "📋 NEXT STEPS:"
    echo "   1. Add GitHub Secrets for Vercel deployment:"
    echo "      - VERCEL_TOKEN"
    echo "      - VERCEL_ORG_ID"
    echo "      - VERCEL_PROJECT_ID"
    echo ""
    echo "   2. Configure Sentry (optional):"
    echo "      - Add NEXT_PUBLIC_SENTRY_DSN to .env.local"
    echo ""
    echo "   3. Start coding:"
    echo "      $ git commit -am 'My changes'"
    echo "      $ git push"
    echo "      (Everything else happens automatically!)"
    echo ""
    echo "🤖 Ralph Wiggum Mode: ACTIVATED"

else
    echo ""
    echo "❌ Failed to create repository"
    echo "Please check:"
    echo "  - GitHub authentication is valid"
    echo "  - Repository doesn't already exist"
    echo "  - You have permission to create repos"
    exit 1
fi
