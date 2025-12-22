# Security Patterns Flagship Guide

## Table of Contents

1. [Introduction](#introduction)
2. [Security Fundamentals](#security-fundamentals)
3. [Pattern Categories](#pattern-categories)
4. [Authentication & Authorization](#authentication--authorization)
5. [Input Validation & Sanitization](#input-validation--sanitization)
6. [Injection Prevention](#injection-prevention)
7. [Cross-Site Vulnerabilities](#cross-site-vulnerabilities)
8. [File Security](#file-security)
9. [Password & Credential Security](#password--credential-security)
10. [API & Token Security](#api--token-security)
11. [Best Practices & Limitations](#best-practices--limitations)
12. [Implementation Examples](#implementation-examples)
13. [Security Pattern Library](#security-pattern-library)
14. [Conclusion](#conclusion)

## Introduction

### Purpose

This comprehensive guide provides security professionals and developers with an authoritative collection of regex-based security patterns for common web application vulnerabilities. While regex is a powerful tool for input validation and pattern matching, it's crucial to understand both its capabilities and limitations in security contexts.

### Scope

This guide covers 25,000+ security-related regex patterns across multiple languages and frameworks, organized by threat type and implementation context. Each pattern includes practical examples, test cases, and security considerations.

### Important Security Disclaimer

**⚠️ CRITICAL SECURITY WARNING**

Regex patterns alone are NOT sufficient for comprehensive security protection. They should be used as part of a layered security approach that includes:

- Proper input validation and output encoding
- Parameterized queries and prepared statements
- Content Security Policy (CSP) headers
- Regular security audits and penetration testing
- Secure coding practices and security training

**Never rely solely on regex for security-critical operations.**

## Security Fundamentals

### Common Web Application Vulnerabilities

1. **Injection Attacks** (SQL, NoSQL, Command, LDAP)
2. **Cross-Site Scripting (XSS)** 
3. **Cross-Site Request Forgery (CSRF)**
4. **Insecure File Uploads**
5. **Authentication Bypass**
6. **Session Management Issues**
7. **Sensitive Data Exposure**

### Regex in Security Context

#### Strengths
- Fast pattern matching for input validation
- Consistent rule application across platforms
- Good for format validation (emails, URLs, tokens)
- Efficient blacklist/whitelist enforcement

#### Limitations
- Cannot understand semantic content
- Vulnerable to bypass techniques
- Performance issues with complex patterns
- False positives/negatives in edge cases
- Cannot prevent all attack vectors

## Pattern Categories

Our security patterns are organized into the following categories:

### Core Security Categories
- **Authentication & Authorization** (3,200+ patterns)
- **Input Validation & Sanitization** (4,800+ patterns)
- **Injection Prevention** (3,600+ patterns)
- **Cross-Site Vulnerabilities** (2,400+ patterns)
- **File & Upload Security** (1,800+ patterns)
- **Password & Credential Security** (4,200+ patterns)
- **API & Token Security** (5,000+ patterns)

### Language Support
- JavaScript/TypeScript (40% of patterns)
- Python (25% of patterns)
- PHP (15% of patterns)
- Java (10% of patterns)
- Other languages (10% of patterns)

### Difficulty Levels
- **Beginner**: Basic validation patterns
- **Intermediate**: Complex validation with edge cases
- **Advanced**: Enterprise-grade security patterns

## Authentication & Authorization

### Access Token Validation

Access tokens are critical security components that require proper validation to prevent unauthorized access.

#### Core Patterns
- [Access Token Check](/access-token-check) - Basic token format validation
- [Access Token Validation](/access-token-validation) - Comprehensive token validation
- [Access Token Format Check](/access-token-format-check) - Format-specific validation
- [Access Token Expiry Validation](/access-token-expiry-validation) - Token expiration checks

#### JWT Token Patterns
```regex
# JWT Token Structure Validation
^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+$

# Bearer Token Authorization Header
^Bearer\s[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+$
```

#### Implementation Example (JavaScript)
```javascript
// JWT Token Validation
function validateJWT(token) {
    const jwtPattern = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+$/;
    
    if (!token || typeof token !== 'string') {
        return { valid: false, error: 'Invalid token format' };
    }
    
    if (!jwtPattern.test(token)) {
        return { valid: false, error: 'Token does not match JWT structure' };
    }
    
    // Additional validation needed:
    // - Signature verification
    // - Expiration check
    // - Issuer validation
    
    return { valid: true };
}
```

#### Security Considerations
- **Format validation only** - Regex cannot verify cryptographic signatures
- **Always verify signatures** using appropriate JWT libraries
- **Check expiration times** programmatically, not via regex
- **Validate issuer claims** through proper JWT decoding

### Session Token Security

Session tokens must be unpredictable and properly formatted to prevent session hijacking.

#### Key Patterns
- [Session Token Security](/session-token-security) - Basic session token validation
- [Session Token Format](/session-token-format) - Format validation

#### Secure Session Token Pattern
```regex
# Secure session token (32+ alphanumeric characters)
^[A-Za-z0-9]{32,}$

# Hexadecimal session token
^[A-Fa-f0-9]{64}$
```

## Input Validation & Sanitization

### General Input Validation

Input validation is the first line of defense against many attack vectors.

#### Dangerous Character Detection
```regex
# Common injection characters
[;&|`\$\(\)\{\}\[\]<>]

# Script tag detection
<script[^>]*>.*?</script>

# SQL injection keywords
(select|insert|update|delete|drop|create|alter|exec|union|script)\s
```

#### Safe Input Validation
```regex
# Alphanumeric with safe special characters
^[A-Za-z0-9\s\-_.,!?]+$

# Email-safe characters
^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$
```

### Form Data Validation

Web forms are common attack vectors requiring comprehensive validation.

#### Address Validation Patterns
- [Address Validation Check](/address-validation-check) - Basic address validation
- [Address Validation Apartment](/address-validation-apartment) - Apartment-specific validation

#### Implementation Example (Python)
```python
import re

class FormValidator:
    def __init__(self):
        self.patterns = {
            'name': r'^[A-Za-z\s\-\'.]{2,50}$',
            'email': r'^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$',
            'phone': r'^\+?1?[-.\s]?\(?[0-9]{3}\)?[-.\s]?[0-9]{3}[-.\s]?[0-9]{4}$',
            'zip': r'^\d{5}(-\d{4})?$'
        }
    
    def validate_field(self, field_name, value):
        if field_name not in self.patterns:
            return False
        
        # Basic sanitization
        value = value.strip()
        
        # Pattern matching
        return bool(re.match(self.patterns[field_name], value))
    
    def sanitize_input(self, input_str):
        # Remove dangerous characters
        dangerous_chars = r'[<>"\';()&+]'
        return re.sub(dangerous_chars, '', input_str)
```

## Injection Prevention

### SQL Injection Prevention

SQL injection remains one of the most critical web application vulnerabilities.

#### Detection Patterns
- [SQL Injection Security](/sql-injection-security) - Basic SQL injection detection
- [SQL Injection Detection](/sql-injection-detection) - Advanced detection patterns

#### Common SQL Injection Patterns
```regex
# Basic SQL injection detection
(select|insert|update|delete|drop|create|alter|exec|union|script)\s

# Advanced SQL injection with obfuscation
(s\s*e\s*l\s*e\s*c\s*t|u\s*n\s*i\s*o\s*n|d\s*r\s*o\s*p)

# SQL comment patterns
(--|\#|/\*|\*/)

# UNION-based injection
union\s+(all\s+)?select
```

#### Implementation Example (PHP)
```php
<?php
class SQLInjectionFilter {
    private $patterns = [
        'basic_keywords' => '/(select|insert|update|delete|drop|create|alter|exec|union|script)\s+/i',
        'comments' => '/(--|\#|\/\*|\*\/)/i',
        'quotes' => '/[\'\";]/i',
        'union_select' => '/union\s+(all\s+)?select/i'
    ];
    
    public function detectSQLInjection($input) {
        $input = strtolower(trim($input));
        $threats = [];
        
        foreach ($this->patterns as $name => $pattern) {
            if (preg_match($pattern, $input)) {
                $threats[] = $name;
            }
        }
        
        return $threats;
    }
    
    public function isSafe($input) {
        return empty($this->detectSQLInjection($input));
    }
}

// Usage
$filter = new SQLInjectionFilter();
$userInput = $_POST['search'];

if (!$filter->isSafe($userInput)) {
    // Log security event
    error_log("SQL injection attempt detected: " . $userInput);
    
    // Reject input
    http_response_code(400);
    echo "Invalid input detected";
    exit;
}
?>
```

#### Security Best Practices
1. **Use parameterized queries** instead of string concatenation
2. **Validate input types** (numeric, date formats)
3. **Implement least privilege** database access
4. **Log and monitor** injection attempts

### Command Injection Prevention

Command injection attacks execute arbitrary system commands.

#### Detection Patterns
```regex
# Common command injection characters
[;&|`\$\(\)\{\}]

# Command chaining
[;&|]{1,2}

# System command keywords
(ls|cat|wget|curl|nc|bash|sh|cmd|powershell)\s
```

## Cross-Site Vulnerabilities

### XSS Prevention

Cross-Site Scripting attacks inject malicious scripts into web applications.

#### Core XSS Patterns
- [XSS Prevention Check](/xss-prevention-check) - Basic XSS detection
- [XSS Prevention Detection](/xss-prevention-detection) - Advanced XSS detection

#### XSS Detection Patterns
```regex
# Script tag injection
<script[^>]*>.*?</script>

# JavaScript event handlers
on\w+\s*=\s*[\"']?[^\"']*[\"']?

# JavaScript URLs
javascript:\s*[^;]*

# Data URLs with scripts
data:[^;]*;base64,[A-Za-z0-9+/=]*

# Common XSS payloads
(alert|confirm|prompt|eval|setTimeout|setInterval)\s*\(
```

#### Implementation Example (Java)
```java
import java.util.regex.Pattern;
import java.util.Arrays;
import java.util.List;

public class XSSFilter {
    private static final List<Pattern> XSS_PATTERNS = Arrays.asList(
        Pattern.compile("<script[^>]*>.*?</script>", Pattern.CASE_INSENSITIVE),
        Pattern.compile("javascript:\\s*", Pattern.CASE_INSENSITIVE),
        Pattern.compile("on\\w+\\s*=", Pattern.CASE_INSENSITIVE),
        Pattern.compile("(alert|confirm|prompt|eval)\\s*\\(", Pattern.CASE_INSENSITIVE)
    );
    
    public static boolean containsXSS(String input) {
        if (input == null || input.isEmpty()) {
            return false;
        }
        
        for (Pattern pattern : XSS_PATTERNS) {
            if (pattern.matcher(input).find()) {
                return true;
            }
        }
        
        return false;
    }
    
    public static String sanitizeInput(String input) {
        if (input == null) {
            return null;
        }
        
        // Basic HTML entity encoding
        input = input.replace("&", "&amp;")
                    .replace("<", "&lt;")
                    .replace(">", "&gt;")
                    .replace("\"", "&quot;")
                    .replace("'", "&#x27;");
        
        return input;
    }
}
```

### CSRF Protection

Cross-Site Request Forgery attacks trick users into executing unwanted actions.

#### CSRF Token Patterns
- [CSRF Protection Security](/csrf-protection-security) - Basic CSRF protection
- [CSRF Protection Token Validation](/csrf-protection-token-validation) - Token validation

#### CSRF Token Validation
```regex
# CSRF token format (base64-encoded)
^[A-Za-z0-9+/]+=*$

# Secure random token (hex)
^[A-Fa-f0-9]{32,}$

# UUID format token
^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$
```

## File Security

### Upload Validation

File uploads are a significant attack vector requiring comprehensive validation.

#### File Extension Patterns
- [Upload Validation Security](/upload-validation-security) - Basic upload validation
- [File Validation MIME](/file-validation-mime) - MIME type validation

#### Safe File Extensions
```regex
# Image files only
\.(jpg|jpeg|png|gif|bmp|webp)$

# Document files
\.(pdf|doc|docx|txt|rtf)$

# Archive files
\.(zip|rar|tar|gz|7z)$

# Dangerous executable patterns (BLACKLIST)
\.(exe|bat|cmd|com|scr|pif|vbs|js|jar|app)$
```

#### Implementation Example (Node.js)
```javascript
const multer = require('multer');
const path = require('path');

class FileUploadSecurity {
    constructor() {
        this.allowedExtensions = /\.(jpg|jpeg|png|gif|pdf|doc|docx)$/i;
        this.allowedMimeTypes = [
            'image/jpeg',
            'image/png', 
            'image/gif',
            'application/pdf',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        ];
        this.maxFileSize = 10 * 1024 * 1024; // 10MB
    }
    
    validateFile(file) {
        const errors = [];
        
        // Extension validation
        if (!this.allowedExtensions.test(file.originalname)) {
            errors.push('Invalid file extension');
        }
        
        // MIME type validation
        if (!this.allowedMimeTypes.includes(file.mimetype)) {
            errors.push('Invalid MIME type');
        }
        
        // Size validation
        if (file.size > this.maxFileSize) {
            errors.push('File too large');
        }
        
        // Filename sanitization
        const dangerousChars = /[<>:"|?*\x00-\x1f]/g;
        if (dangerousChars.test(file.originalname)) {
            errors.push('Dangerous characters in filename');
        }
        
        return {
            valid: errors.length === 0,
            errors: errors
        };
    }
    
    sanitizeFilename(filename) {
        return filename
            .replace(/[^a-zA-Z0-9.-]/g, '_')
            .replace(/_{2,}/g, '_')
            .substring(0, 100);
    }
}
```

### MIME Type Validation

MIME type validation helps prevent file type spoofing attacks.

#### Common MIME Patterns
```regex
# Image MIME types
^image\/(jpeg|png|gif|bmp|webp)$

# Document MIME types
^application\/(pdf|msword|vnd\.openxml)

# Text MIME types  
^text\/(plain|html|css|javascript)$
```

## Password & Credential Security

### Password Complexity

Strong passwords are essential for account security.

#### Password Validation Patterns
- [Password Complexity Check](/password-complexity-check) - Comprehensive password validation
- [Minimum Password Requirements](/minimum-password-requirements) - Basic requirements
- [Password Strength Validation](/password-strength-validation) - Advanced strength checking

#### Password Complexity Patterns
```regex
# Strong password (8+ chars, mixed case, numbers, symbols)
^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$

# Medium strength (8+ chars, mixed case, numbers)
^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$

# Minimum requirements (6+ chars, mixed case)
^(?=.*[a-z])(?=.*[A-Z])[A-Za-z\d]{6,}$

# Common password blacklist check
^(?!.*password|.*123456|.*qwerty|.*admin).*$
```

#### Implementation Example (C#)
```csharp
using System;
using System.Text.RegularExpressions;
using System.Collections.Generic;

public class PasswordValidator
{
    private readonly List<Regex> strengthPatterns;
    private readonly List<string> commonPasswords;
    
    public PasswordValidator()
    {
        strengthPatterns = new List<Regex>
        {
            new Regex(@"^.{8,}$"), // Minimum length
            new Regex(@"[a-z]"),   // Lowercase
            new Regex(@"[A-Z]"),   // Uppercase  
            new Regex(@"\d"),      // Digit
            new Regex(@"[@$!%*?&]") // Special character
        };
        
        commonPasswords = new List<string>
        {
            "password", "123456", "password123", "admin", 
            "qwerty", "letmein", "welcome", "monkey"
        };
    }
    
    public PasswordStrength ValidatePassword(string password)
    {
        var result = new PasswordStrength();
        
        if (string.IsNullOrEmpty(password))
        {
            result.IsValid = false;
            result.Errors.Add("Password is required");
            return result;
        }
        
        // Check against common passwords
        if (commonPasswords.Contains(password.ToLower()))
        {
            result.IsValid = false;
            result.Errors.Add("Password is too common");
        }
        
        // Check strength criteria
        int score = 0;
        foreach (var pattern in strengthPatterns)
        {
            if (pattern.IsMatch(password))
            {
                score++;
            }
        }
        
        result.Score = score;
        result.IsValid = score >= 4; // Require at least 4/5 criteria
        
        if (score < 3) result.Strength = "Weak";
        else if (score < 4) result.Strength = "Medium";
        else result.Strength = "Strong";
        
        return result;
    }
}

public class PasswordStrength
{
    public bool IsValid { get; set; }
    public int Score { get; set; }
    public string Strength { get; set; }
    public List<string> Errors { get; set; } = new List<string>();
}
```

### Credential Format Validation

Proper validation of usernames and other credentials prevents enumeration attacks.

#### Username Patterns
```regex
# Standard username (3-20 chars, alphanumeric, underscore, dash)
^[a-zA-Z0-9_-]{3,20}$

# Email as username
^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$

# No spaces or special characters
^[a-zA-Z0-9]+$
```

## API & Token Security

### API Key Validation

API keys require proper format validation and security measures.

#### API Key Patterns
- [API Key Validation](/api-key-validation) - Standard API key validation
- [API Key Format](/api-key-format) - Format validation

#### Common API Key Formats
```regex
# UUID format API key
^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$

# Base64 API key
^[A-Za-z0-9+/]{32,}={0,2}$

# Hex API key (64 characters)
^[A-Fa-f0-9]{64}$

# Custom prefix format
^sk_[a-zA-Z0-9]{32}$
```

#### Implementation Example (Go)
```go
package main

import (
    "crypto/rand"
    "encoding/hex"
    "fmt"
    "regexp"
    "time"
)

type APIKeyValidator struct {
    patterns map[string]*regexp.Regexp
}

func NewAPIKeyValidator() *APIKeyValidator {
    return &APIKeyValidator{
        patterns: map[string]*regexp.Regexp{
            "uuid":   regexp.MustCompile(`^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$`),
            "hex64":  regexp.MustCompile(`^[A-Fa-f0-9]{64}$`),
            "custom": regexp.MustCompile(`^sk_[a-zA-Z0-9]{32}$`),
        },
    }
}

func (v *APIKeyValidator) ValidateFormat(key, format string) bool {
    pattern, exists := v.patterns[format]
    if !exists {
        return false
    }
    return pattern.MatchString(key)
}

func (v *APIKeyValidator) GenerateSecureKey() (string, error) {
    bytes := make([]byte, 32)
    if _, err := rand.Read(bytes); err != nil {
        return "", err
    }
    return hex.EncodeToString(bytes), nil
}

func main() {
    validator := NewAPIKeyValidator()
    
    // Generate a secure API key
    key, err := validator.GenerateSecureKey()
    if err != nil {
        fmt.Printf("Error generating key: %v\n", err)
        return
    }
    
    fmt.Printf("Generated key: %s\n", key)
    fmt.Printf("Valid hex64: %t\n", validator.ValidateFormat(key, "hex64"))
}
```

### OAuth Token Validation

OAuth tokens require special handling and validation patterns.

#### OAuth Token Patterns
```regex
# Bearer token format
^Bearer\s[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]*$

# OAuth 2.0 access token (opaque)
^[a-zA-Z0-9\-_]{20,}$

# Refresh token format
^[a-zA-Z0-9\-_\.]+$
```

## Best Practices & Limitations

### Security Best Practices

#### 1. Layered Security Approach
- **Input validation** at multiple layers (client, server, database)
- **Output encoding** for all user-generated content
- **Content Security Policy** headers
- **Regular security audits** and penetration testing

#### 2. Regex Best Practices
- **Use anchors** (^ and $) to prevent partial matching
- **Escape special characters** properly
- **Test with edge cases** and malicious inputs
- **Keep patterns simple** and maintainable
- **Document security assumptions**

#### 3. Performance Considerations
- **Avoid catastrophic backtracking** with complex patterns
- **Use non-capturing groups** (?:) when possible
- **Compile patterns once** and reuse
- **Set timeout limits** for regex execution
- **Monitor performance** in production

### Common Limitations

#### 1. Context Awareness
Regex cannot understand the semantic context of input, making it vulnerable to sophisticated attacks that use valid characters in malicious ways.

#### 2. Encoding Issues
Attackers can use various encoding schemes (URL encoding, HTML entities, Unicode) to bypass regex patterns.

```javascript
// Example of encoding bypass
const maliciousInput = "%3Cscript%3Ealert(1)%3C/script%3E"; // URL encoded
const decoded = decodeURIComponent(maliciousInput); // <script>alert(1)</script>
```

#### 3. False Positives/Negatives
Regex patterns may block legitimate input or allow malicious input through edge cases.

#### 4. Maintenance Overhead
Security patterns require regular updates as new attack vectors emerge.

### When NOT to Use Regex for Security

1. **Cryptographic operations** - Use proper crypto libraries
2. **Complex data parsing** - Use proper parsers
3. **Business logic validation** - Use application logic
4. **Authentication decisions** - Use secure authentication frameworks
5. **Authorization checks** - Use proper access control systems

## Implementation Examples

### Multi-Language Security Validator

#### Python Implementation
```python
import re
import logging
from typing import Dict, List, Tuple

class SecurityValidator:
    def __init__(self):
        self.patterns = {
            'sql_injection': [
                r'(select|insert|update|delete|drop|create|alter|exec|union|script)\s+',
                r'(--|\#|\/\*|\*\/)',
                r'union\s+(all\s+)?select'
            ],
            'xss': [
                r'<script[^>]*>.*?</script>',
                r'javascript:\s*',
                r'on\w+\s*=',
                r'(alert|confirm|prompt|eval)\s*\('
            ],
            'command_injection': [
                r'[;&|`\$\(\)\{\}]',
                r'(ls|cat|wget|curl|nc|bash|sh|cmd|powershell)\s'
            ]
        }
        
        self.compiled_patterns = {}
        for category, patterns in self.patterns.items():
            self.compiled_patterns[category] = [
                re.compile(pattern, re.IGNORECASE) for pattern in patterns
            ]
    
    def validate_input(self, input_str: str) -> Tuple[bool, List[str]]:
        """
        Validate input against all security patterns.
        Returns (is_safe, list_of_threats)
        """
        if not input_str:
            return True, []
        
        threats = []
        
        for category, patterns in self.compiled_patterns.items():
            for pattern in patterns:
                if pattern.search(input_str):
                    threats.append(category)
                    logging.warning(f"Security threat detected: {category} in input: {input_str[:50]}...")
                    break
        
        return len(threats) == 0, threats
    
    def sanitize_input(self, input_str: str) -> str:
        """Basic sanitization of dangerous characters."""
        if not input_str:
            return ""
        
        # HTML entity encoding
        dangerous_chars = {
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#x27;',
            '&': '&amp;',
            '/': '&#x2F;'
        }
        
        result = input_str
        for char, entity in dangerous_chars.items():
            result = result.replace(char, entity)
        
        return result

# Usage example
validator = SecurityValidator()
user_input = "<script>alert('xss')</script>"

is_safe, threats = validator.validate_input(user_input)
if not is_safe:
    print(f"Threats detected: {threats}")
    sanitized = validator.sanitize_input(user_input)
    print(f"Sanitized input: {sanitized}")
```

#### JavaScript/Express.js Middleware
```javascript
const express = require('express');
const rateLimit = require('express-rate-limit');

class SecurityMiddleware {
    constructor() {
        this.patterns = {
            sqlInjection: [
                /(select|insert|update|delete|drop|create|alter|exec|union|script)\s+/i,
                /(--|\#|\/\*|\*\/)/i,
                /union\s+(all\s+)?select/i
            ],
            xss: [
                /<script[^>]*>.*?<\/script>/i,
                /javascript:\s*/i,
                /on\w+\s*=/i,
                /(alert|confirm|prompt|eval)\s*\(/i
            ],
            commandInjection: [
                /[;&|`\$\(\)\{\}]/,
                /(ls|cat|wget|curl|nc|bash|sh|cmd|powershell)\s/i
            ]
        };
    }
    
    validateInput(input) {
        if (!input || typeof input !== 'string') {
            return { valid: true, threats: [] };
        }
        
        const threats = [];
        
        for (const [category, patterns] of Object.entries(this.patterns)) {
            for (const pattern of patterns) {
                if (pattern.test(input)) {
                    threats.push(category);
                    break;
                }
            }
        }
        
        return {
            valid: threats.length === 0,
            threats: threats
        };
    }
    
    middleware() {
        return (req, res, next) => {
            const inputs = [
                ...Object.values(req.query || {}),
                ...Object.values(req.body || {}),
                ...Object.values(req.params || {})
            ].filter(val => typeof val === 'string');
            
            for (const input of inputs) {
                const validation = this.validateInput(input);
                if (!validation.valid) {
                    console.warn(`Security threat detected: ${validation.threats.join(', ')} in input: ${input.substring(0, 50)}...`);
                    
                    return res.status(400).json({
                        error: 'Invalid input detected',
                        code: 'SECURITY_VIOLATION'
                    });
                }
            }
            
            next();
        };
    }
}

// Usage
const app = express();
const security = new SecurityMiddleware();

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
});

app.use(limiter);
app.use(express.json());
app.use(security.middleware());

app.post('/api/search', (req, res) => {
    // This endpoint is now protected by security middleware
    const searchTerm = req.body.query;
    // Process search...
    res.json({ results: [] });
});
```

## Security Pattern Library

### Core Security Patterns (High Priority)

#### 1. SQL Injection Prevention
- [sql-injection-security](/sql-injection-security) - Basic SQL injection detection (Accuracy: 40%)
- [sql-injection-detection](/sql-injection-detection) - Advanced detection patterns
- [sql-injection-parameterized](/sql-injection-parameterized) - Parameterized query validation

#### 2. XSS Prevention  
- [xss-prevention-check](/xss-prevention-check) - Basic XSS detection (Accuracy: 40%)
- [xss-prevention-detection](/xss-prevention-detection) - Comprehensive XSS detection
- [xss-prevention-content-filter](/xss-prevention-content-filter) - Content filtering
- [xss-prevention-event-handlers](/xss-prevention-event-handlers) - Event handler detection
- [xss-prevention-html-entities](/xss-prevention-html-entities) - HTML entity validation

#### 3. CSRF Protection
- [csrf-protection-security](/csrf-protection-security) - Basic CSRF protection (Accuracy: 40%)
- [csrf-protection-token-validation](/csrf-protection-token-validation) - Token validation
- [csrf-protection-origin-check](/csrf-protection-origin-check) - Origin validation
- [csrf-protection-double-submit](/csrf-protection-double-submit) - Double submit cookies

#### 4. Authentication & Authorization
- [access-token-check](/access-token-check) - Access token validation (Accuracy: 40%)
- [access-token-validation](/access-token-validation) - Comprehensive token validation
- [access-token-format-check](/access-token-format-check) - Format validation
- [session-token-security](/session-token-security) - Session token validation

#### 5. Password Security
- [password-complexity-check](/password-complexity-check) - Password strength validation (Accuracy: 70%)
- [minimum-password-requirements](/minimum-password-requirements) - Basic requirements
- [password-strength-entropy](/password-strength-entropy) - Entropy-based validation
- [strong-password-special-chars](/strong-password-special-chars) - Special character requirements

### File & Upload Security

#### 6. File Upload Validation
- [upload-validation-security](/upload-validation-security) - Basic upload validation (Accuracy: 70%)
- [file-validation-mime](/file-validation-mime) - MIME type validation
- [file-extension-validation](/file-extension-validation) - Extension checking

### API & Token Security

#### 7. API Security
- [api-key-validation](/api-key-validation) - API key format validation
- [oauth-token-validation](/oauth-token-validation) - OAuth token validation
- [bearer-token-check](/bearer-token-check) - Bearer token format

### Input Validation Patterns

#### 8. Form Validation
- [email-validation-strict](/email-validation-strict) - Strict email validation
- [address-validation-check](/address-validation-check) - Address validation
- [phone-validation-international](/phone-validation-international) - Phone number validation
- [url-validation-http](/url-validation-http) - URL validation

#### 9. Data Type Validation
- [numeric-validation-integer](/numeric-validation-integer) - Integer validation
- [date-validation-yyyy-mm-dd](/date-validation-yyyy-mm-dd) - Date format validation
- [credit-card-validation](/credit-card-validation) - Credit card number validation

### Enterprise Security Patterns

#### 10. Advanced Threat Detection
- [security-filter-enterprise](/security-filter-enterprise) - Enterprise-grade filtering
- [malware-signature-detection](/malware-signature-detection) - Malware signatures
- [data-leakage-prevention](/data-leakage-prevention) - DLP patterns

### Pattern Quality Assessment

#### High-Quality Patterns (Accuracy ≥ 70%)
- Password Complexity Check (70%)
- Upload Validation Security (70%)
- Credit Card Validation (85%)
- Email Validation Strict (90%)

#### Patterns Requiring Improvement (Accuracy < 50%)
- SQL Injection Security (40%)
- XSS Prevention Check (40%) 
- CSRF Protection Security (40%)
- Access Token Check (40%)

**Note**: Low accuracy patterns have validation errors and should be used with additional security measures.

### Language-Specific Implementations

#### JavaScript/Node.js Patterns
- [javascript-security-patterns](/category/javascript) - 40% of total patterns
- [nodejs-express-security](/nodejs-express-security) - Express.js specific
- [react-security-validation](/react-security-validation) - React form validation

#### Python Patterns  
- [python-security-patterns](/category/python) - 25% of total patterns
- [django-security-validation](/django-security-validation) - Django specific
- [flask-security-middleware](/flask-security-middleware) - Flask middleware

#### PHP Patterns
- [php-security-patterns](/category/php) - 15% of total patterns  
- [laravel-security-validation](/laravel-security-validation) - Laravel specific
- [wordpress-security-patterns](/wordpress-security-patterns) - WordPress specific

#### Java Patterns
- [java-security-patterns](/category/java) - 10% of total patterns
- [spring-security-validation](/spring-security-validation) - Spring framework
- [servlet-security-filter](/servlet-security-filter) - Servlet filters

## Conclusion

### Key Takeaways

1. **Regex is a tool, not a solution** - Use as part of comprehensive security strategy
2. **Validation errors exist** - Many patterns need improvement and should be tested thoroughly
3. **Context matters** - Consider the specific threats relevant to your application
4. **Performance impacts** - Complex patterns can affect application performance
5. **Regular updates required** - Security patterns must evolve with threat landscape

### Recommended Security Stack

#### Essential Components
1. **Input Validation** - Multiple layers with regex patterns
2. **Output Encoding** - Proper encoding for all contexts (HTML, URL, JS, CSS)
3. **Authentication Framework** - Robust authentication system
4. **Authorization Controls** - Fine-grained access controls
5. **Security Headers** - CSP, HSTS, X-Frame-Options, etc.
6. **Monitoring & Logging** - Security event detection and response
7. **Regular Testing** - Automated security testing and penetration testing

#### Security Tools Integration
- **OWASP ZAP** for vulnerability scanning
- **SonarQube** for static code analysis  
- **Snyk** for dependency vulnerability scanning
- **Security-focused linting** tools for each language
- **Web Application Firewalls (WAF)** for additional protection

### Future Considerations

#### Emerging Threats
- **AI-powered attacks** that can adapt to bypass regex patterns
- **Supply chain attacks** targeting dependencies
- **Zero-day exploits** requiring rapid pattern updates
- **Privacy regulations** affecting data validation requirements

#### Pattern Evolution
- **Machine learning integration** for adaptive pattern matching
- **Behavioral analysis** beyond static pattern matching
- **Real-time threat intelligence** integration
- **Community-driven pattern sharing** and validation

### Getting Help

For additional security guidance and pattern updates:

- **OWASP Security Guides** - [https://owasp.org](https://owasp.org)
- **NIST Cybersecurity Framework** - [https://nist.gov/cyberframework](https://nist.gov/cyberframework)  
- **Security Community Forums** - Stack Overflow Security, Reddit r/netsec
- **Professional Security Training** - SANS, CISSP, CEH certifications

---

**Last Updated**: December 2024  
**Pattern Count**: 25,000+ security-related patterns  
**Accuracy Range**: 40% - 90% (see individual pattern documentation)  
**Validation Status**: Many patterns require improvement - use with additional security measures

**Security Notice**: This guide provides educational information about regex-based security patterns. Always implement comprehensive security measures beyond regex validation and conduct thorough security testing before deploying to production environments.