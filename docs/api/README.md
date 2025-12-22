# RegexLibrary API Documentation

## Overview

RegexLibrary provides a comprehensive API for accessing regex patterns, search functionality, and pattern validation. The API is RESTful and returns JSON responses.

## Base URL
```
https://regexlibrary.com/api
```

## Authentication

Currently, the RegexLibrary API is public and does not require authentication. Rate limiting may apply for high-volume usage.

### Rate Limits
- **Search API:** 100 requests/minute
- **Pattern API:** 1000 requests/minute
- **Validation API:** 50 requests/minute

## Endpoints

### Get Pattern by Slug

Retrieve a specific pattern by its slug identifier.

```http
GET /api/patterns/{slug}
```

#### Parameters
- **slug** (string, required): The pattern identifier

#### Response
```json
{
  "success": true,
  "data": {
    "slug": "email-validation",
    "title": "Email Validation Regex",
    "description": "Validates standard email addresses",
    "pattern": "^[\\w\\._%+-]+@[\\w\\.-]+\\.[A-Za-z]{2,}$",
    "language": "javascript",
    "category": "email",
    "difficulty": "beginner",
    "tags": ["validation", "email", "form"],
    "testCases": {
      "passing": ["user@example.com", "test.email@domain.co.uk"],
      "failing": ["invalid-email", "@domain.com", "user@"]
    },
    "codeExamples": {
      "javascript": "const regex = /^[\\w\\._%+-]+@[\\w\\.-]+\\.[A-Za-z]{2,}$/;\nregex.test('user@example.com');",
      "python": "import re\npattern = r'^[\\w\\._%+-]+@[\\w\\.-]+\\.[A-Za-z]{2,}$'\nre.match(pattern, 'user@example.com')"
    },
    "performance": {
      "timeComplexity": "O(n)",
      "spaceComplexity": "O(1)"
    },
    "isVerified": true,
    "accuracy": 95,
    "createdAt": "2023-01-15T10:30:00Z",
    "updatedAt": "2023-06-20T14:45:00Z"
  }
}
```

### Search Patterns

Search for patterns using various criteria.

```http
GET /api/search?q={query}&category={category}&language={language}&difficulty={difficulty}&limit={limit}&offset={offset}
```

#### Query Parameters
- **q** (string): Search query for pattern title, description, or tags
- **category** (string): Filter by category (email, validation, parsing, etc.)
- **language** (string): Filter by programming language (javascript, python, etc.)
- **difficulty** (string): Filter by difficulty (beginner, intermediate, advanced)
- **limit** (integer): Number of results to return (default: 20, max: 100)
- **offset** (integer): Number of results to skip (default: 0)

#### Response
```json
{
  "success": true,
  "data": {
    "patterns": [
      {
        "slug": "email-validation",
        "title": "Email Validation Regex",
        "description": "Validates standard email addresses",
        "category": "email",
        "difficulty": "beginner",
        "language": "javascript",
        "tags": ["validation", "email"],
        "accuracy": 95,
        "isVerified": true
      }
    ],
    "pagination": {
      "total": 156,
      "limit": 20,
      "offset": 0,
      "hasMore": true
    },
    "facets": {
      "categories": {
        "email": 45,
        "validation": 78,
        "parsing": 23
      },
      "languages": {
        "javascript": 98,
        "python": 87,
        "php": 65
      }
    }
  }
}
```

### Validate Pattern

Test a regex pattern against test cases.

```http
POST /api/validate
```

#### Request Body
```json
{
  "pattern": "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",
  "language": "javascript",
  "testCases": {
    "passing": ["test@example.com"],
    "failing": ["invalid-email"]
  }
}
```

#### Response
```json
{
  "success": true,
  "data": {
    "isValid": true,
    "accuracy": 100,
    "results": {
      "passing": [
        {
          "input": "test@example.com",
          "expected": true,
          "actual": true,
          "passed": true
        }
      ],
      "failing": [
        {
          "input": "invalid-email", 
          "expected": false,
          "actual": false,
          "passed": true
        }
      ]
    },
    "performance": {
      "executionTime": "0.05ms",
      "complexity": "linear"
    },
    "security": {
      "redosRisk": "low",
      "backtrackingSteps": 12
    }
  }
}
```

### Get Categories

Retrieve all available pattern categories.

```http
GET /api/categories
```

#### Response
```json
{
  "success": true,
  "data": [
    {
      "slug": "email",
      "name": "Email Validation",
      "description": "Patterns for validating email addresses",
      "patternCount": 45,
      "icon": "mail"
    },
    {
      "slug": "validation",
      "name": "Input Validation",
      "description": "General input validation patterns",
      "patternCount": 78,
      "icon": "check-circle"
    }
  ]
}
```

### Get Languages

Retrieve supported programming languages.

```http
GET /api/languages
```

#### Response
```json
{
  "success": true,
  "data": [
    {
      "code": "javascript",
      "name": "JavaScript",
      "patternCount": 98,
      "syntax": "ECMAScript"
    },
    {
      "code": "python",
      "name": "Python",
      "patternCount": 87,
      "syntax": "PCRE"
    }
  ]
}
```

## Error Handling

### Error Response Format
```json
{
  "success": false,
  "error": {
    "code": "PATTERN_NOT_FOUND",
    "message": "The requested pattern could not be found",
    "details": {
      "slug": "invalid-pattern",
      "suggestions": ["email-validation", "phone-validation"]
    }
  }
}
```

### Error Codes

| Code | Description | HTTP Status |
|------|-------------|-------------|
| PATTERN_NOT_FOUND | Pattern slug not found | 404 |
| INVALID_QUERY | Search query is malformed | 400 |
| RATE_LIMITED | Too many requests | 429 |
| VALIDATION_ERROR | Pattern validation failed | 400 |
| INTERNAL_ERROR | Server error | 500 |

## SDKs and Libraries

### JavaScript/TypeScript
```bash
npm install @regexlibrary/js-sdk
```

```javascript
import { RegexLibrary } from '@regexlibrary/js-sdk';

const client = new RegexLibrary();

// Get a pattern
const pattern = await client.getPattern('email-validation');

// Search patterns
const results = await client.search({
  query: 'email',
  category: 'validation',
  limit: 10
});

// Validate pattern
const validation = await client.validate({
  pattern: '^[a-zA-Z]+$',
  language: 'javascript',
  testCases: {
    passing: ['hello'],
    failing: ['123']
  }
});
```

### Python
```bash
pip install regexlibrary-python
```

```python
from regexlibrary import RegexLibrary

client = RegexLibrary()

# Get a pattern
pattern = client.get_pattern('email-validation')

# Search patterns
results = client.search(
    query='email',
    category='validation',
    limit=10
)

# Validate pattern
validation = client.validate(
    pattern=r'^[a-zA-Z]+$',
    language='python',
    test_cases={
        'passing': ['hello'],
        'failing': ['123']
    }
)
```

## Webhooks

Subscribe to pattern updates and new additions.

### Webhook Events
- **pattern.created**: New pattern added
- **pattern.updated**: Existing pattern modified
- **pattern.verified**: Pattern passed verification
- **category.created**: New category added

### Webhook Payload
```json
{
  "event": "pattern.created",
  "timestamp": "2023-12-21T10:30:00Z",
  "data": {
    "slug": "new-pattern",
    "title": "New Pattern Title",
    "category": "validation",
    "language": "javascript"
  }
}
```

## Usage Examples

### Pattern Library Integration
```javascript
// Fetch patterns for form validation
async function loadValidationPatterns() {
  const response = await fetch('/api/search?category=validation&language=javascript');
  const { data } = await response.json();
  
  return data.patterns.map(pattern => ({
    name: pattern.title,
    regex: new RegExp(pattern.pattern),
    testCases: pattern.testCases
  }));
}
```

### Real-time Pattern Testing
```javascript
// Test user input against pattern
async function testPattern(patternSlug, userInput) {
  const pattern = await fetch(`/api/patterns/${patternSlug}`).then(r => r.json());
  const regex = new RegExp(pattern.data.pattern);
  
  return {
    matches: regex.test(userInput),
    pattern: pattern.data.pattern,
    explanation: pattern.data.explanation
  };
}
```

## Changelog

### v1.0.0 (2023-12-21)
- Initial API release
- Pattern retrieval endpoints
- Search functionality
- Pattern validation
- Category and language endpoints

### Upcoming Features
- **GraphQL API**: Flexible query interface
- **Real-time Updates**: WebSocket API for live pattern updates
- **Advanced Search**: Semantic search with AI
- **Pattern Analytics**: Usage statistics and recommendations

---

*For API support, please contact our development team or create an issue on GitHub.*