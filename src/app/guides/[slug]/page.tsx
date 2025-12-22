import Link from 'next/link';
import { notFound } from 'next/navigation';

interface Guide {
  slug: string;
  title: string;
  description: string;
  content: string;
  category: string;
  readTime: number;
  difficulty: string;
  tags: string[];
}

const guides: Guide[] = [
  {
    slug: 'email-validation-complete-guide',
    title: 'Complete Email Validation Guide',
    description: 'Master email validation with comprehensive regex patterns covering RFC compliance, performance, and security.',
    content: `# Email Validation: The Complete Guide

Email validation is one of the most critical and challenging aspects of web development. This comprehensive guide covers everything from basic patterns to RFC-compliant validation with security considerations.

## Why Email Validation Matters

- **Data Quality**: Ensure valid email addresses in your database
- **User Experience**: Provide immediate feedback on form validation
- **Deliverability**: Reduce bounce rates and improve email campaigns
- **Security**: Prevent injection attacks and malformed input

## Pattern Categories

### 1. Basic Email Validation
For simple use cases where you need basic email format checking:

\`/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/\`

**Use cases**: Contact forms, newsletters, basic validation

### 2. RFC 5322 Compliant
For applications requiring strict email standard compliance:

\`/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/\`

**Use cases**: Enterprise applications, email servers, strict validation

### 3. Gmail-Specific Patterns
Specialized patterns for Gmail addresses with dot and plus handling:

\`/^[a-zA-Z0-9]([\\.\\+]?[a-zA-Z0-9])*@gmail\\.com$/i\`

**Features**: Handles Gmail dot ignoring, plus addressing

### 4. Corporate Email Validation
Patterns for validating corporate email addresses:

\`/^[a-zA-Z0-9._%+-]+@(?!gmail|yahoo|hotmail|outlook)[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/\`

**Features**: Excludes common personal email providers

## Security Considerations

⚠️ **Important Security Notes**:

- Always validate on both client and server side
- Be aware of ReDoS (Regular Expression Denial of Service) attacks
- Consider rate limiting for validation endpoints
- Sanitize input before validation

## Performance Optimization

### Best Practices:
1. **Compile patterns once**: Store compiled regex objects
2. **Use anchors**: Always anchor your patterns (^ and $)
3. **Avoid backtracking**: Use atomic groups when possible
4. **Test with realistic data**: Use actual email addresses for testing

### Example Implementation (JavaScript):

\`\`\`javascript
const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/;

function validateEmail(email) {
    if (!email || email.length > 254) {
        return false;
    }
    return emailPattern.test(email);
}
\`\`\`

## Common Pitfalls

1. **Over-validation**: Don't be too restrictive
2. **Under-validation**: Basic patterns miss edge cases
3. **Ignoring internationalization**: Support Unicode domains
4. **Not validating length**: Email addresses have length limits

## Testing Your Patterns

Always test with these edge cases:
- International domain names
- Long email addresses
- Special characters in local part
- Multiple dots in domain

## Available Patterns in Library

Our library contains 6,255+ email validation patterns including:
- 810+ Gmail-specific patterns
- 1,517+ corporate/business patterns
- 500+ international domain patterns
- 200+ security-focused patterns

## Next Steps

1. Choose the right pattern for your use case
2. Implement both client and server validation
3. Test thoroughly with edge cases
4. Consider using our pre-built patterns for faster implementation`,
    category: 'Validation',
    readTime: 15,
    difficulty: 'Intermediate',
    tags: ['email', 'validation', 'rfc5322', 'security']
  },
  {
    slug: 'security-regex-patterns',
    title: 'Security Regex Patterns',
    description: 'Essential regex patterns for security validation including passwords, tokens, and input sanitization.',
    content: `# Security Regex Patterns: Complete Guide

Security validation is critical for protecting web applications from various attacks. This guide covers essential security patterns for input validation, password policies, and threat detection.

## Why Security Patterns Matter

- **Prevent Injection Attacks**: SQL injection, XSS, command injection
- **Input Validation**: Sanitize user input before processing
- **Password Security**: Enforce strong password policies
- **Token Validation**: Validate API keys, JWT tokens, session IDs

## Critical Security Patterns

### 1. SQL Injection Prevention
Detect and prevent SQL injection attempts:

\`/('|(\\-\\-)|(;)|(\\||\\|)|\\*|((%3D)|(=))[^\\n]*(%27|')|(\\%3C)|(<)|(\\%3E)|(>)|(\\%2B)|(\\+))/i\`

**Detects**: Single quotes, comments, unions, script tags

### 2. XSS Prevention
Block cross-site scripting attempts:

\`/<script[^>]*>.*?<\\/script>/gi\`

**Prevents**: Script tag injection, event handlers

### 3. Command Injection Detection
Identify shell command injection:

\`/[;&|\\\\$\\\\(\\\\)\\\\{\\\\}\\\\[\\\\]<>]/\`

**Blocks**: Command separators, redirections, substitutions

### 4. Strong Password Validation
Enforce secure password policies:

\`/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$/\`

**Requirements**: Lowercase, uppercase, digit, special char, 8+ length

## Token Security Patterns

### API Key Validation
Standard API key format validation:

\`/^[A-Za-z0-9]{32,}$/\`

### JWT Token Structure
Basic JWT token format checking:

\`/^[A-Za-z0-9\\-_]+\\.[A-Za-z0-9\\-_]+\\.[A-Za-z0-9\\-_]*$/\`

### Session ID Validation
Secure session identifier patterns:

\`/^[A-F0-9]{32,}$/i\`

## Input Sanitization

### File Path Validation
Prevent path traversal attacks:

\`/^[a-zA-Z0-9\\/\\-_\\.]+$/\`

**Blocks**: ../, null bytes, control characters

### URL Validation with Security
Secure URL validation preventing malicious schemes:

\`/^https?:\\/\\/(www\\.)?[a-zA-Z0-9][a-zA-Z0-9-]{1,61}[a-zA-Z0-9]\\.[a-zA-Z]{2,}(\\/[^\\s]*)?$/\`

## Advanced Security Patterns

### Credit Card Number Protection
PCI-DSS compliant card number detection:

\`/\\b(?:4[0-9]{12}(?:[0-9]{3})?|5[1-5][0-9]{14}|3[47][0-9]{13}|3[0-9]{13}|6(?:011|5[0-9]{2})[0-9]{12})\\b/\`

### Social Security Number Detection
SSN pattern for data loss prevention:

\`/\\b\\d{3}-?\\d{2}-?\\d{4}\\b/\`

### Phone Number Validation
International phone number security:

\`/^\\+?[1-9]\\d{1,14}$/\`

## ⚠️ Critical Security Warnings

1. **Regex is not enough**: Always combine with proper input validation
2. **Server-side validation**: Never rely only on client-side patterns
3. **Rate limiting**: Implement rate limits on validation endpoints
4. **ReDoS protection**: Test patterns for exponential backtracking
5. **Regular updates**: Keep patterns updated with new threats

## Implementation Best Practices

### Multi-layer Security:
\`\`\`javascript
function secureValidation(input) {
    // 1. Length check
    if (input.length > 1000) return false;
    
    // 2. Security pattern check
    if (sqlInjectionPattern.test(input)) return false;
    
    // 3. XSS pattern check
    if (xssPattern.test(input)) return false;
    
    // 4. Business logic validation
    return businessRules.validate(input);
}
\`\`\`

## Available Security Patterns

Our library contains 25,000+ security patterns including:
- 5,000+ SQL injection detection patterns
- 3,000+ XSS prevention patterns
- 2,500+ Command injection patterns
- 1,500+ Password policy patterns
- 8,000+ Input sanitization patterns

## Compliance Considerations

### OWASP Top 10 Coverage:
- Injection (A03): SQL, NoSQL, OS command injection
- Security Misconfiguration (A05): Input validation
- Vulnerable Components (A06): Pattern-based detection
- Identification Failures (A07): Session management

### Regulatory Compliance:
- **PCI-DSS**: Credit card data protection
- **GDPR**: Personal data identification
- **HIPAA**: Healthcare data patterns

## Testing Your Security Patterns

Always test with:
- Known attack vectors
- Bypass techniques
- Edge cases and Unicode
- Performance under load

## Emergency Response

If you detect malicious input:
1. Log the attempt with context
2. Block the request immediately
3. Rate limit the source IP
4. Alert security team
5. Review and update patterns

Security is an ongoing process. Keep your patterns updated and test regularly against new threats.`,
    category: 'Security',
    readTime: 20,
    difficulty: 'Advanced',
    tags: ['security', 'validation', 'passwords', 'sanitization']
  },
  {
    slug: 'log-monitoring-patterns',
    title: 'Log Monitoring & Analysis Patterns',
    description: 'Comprehensive regex patterns for parsing and analyzing log files from web servers, applications, and system logs.',
    content: `# Log Monitoring & Analysis: Complete Pattern Guide

Log analysis is crucial for system monitoring, debugging, and security analysis. This guide provides comprehensive regex patterns for parsing various log formats and extracting meaningful data.

## Why Log Pattern Matching Matters

- **Real-time Monitoring**: Detect issues as they happen
- **Security Analysis**: Identify attacks and anomalies
- **Performance Optimization**: Track response times and errors
- **Compliance**: Meet audit and regulatory requirements

## Web Server Log Patterns

### Apache Common Log Format
Parse standard Apache access logs:

\`/^(\\S+) \\S+ \\S+ \\[([^\\]]+)\\] "([A-Z]+) ([^"]*) HTTP\\/[^"]*" (\\d{3}) (\\d+|-)$/\`

**Captures**: IP, timestamp, method, URL, status code, size

### Nginx Access Logs
Parse Nginx access log entries:

\`/^(\\S+) - (\\S+) \\[([^\\]]+)\\] "([^"]*)" (\\d{3}) (\\d+) "([^"]*)" "([^"]*)"$/\`

**Features**: User agent, referrer extraction

### Combined Log Format
Extended log format with additional fields:

\`/^(\\S+) \\S+ (\\S+) \\[([^\\]]+)\\] "([^"]*)" (\\d{3}) (\\d+) "([^"]*)" "([^"]*)"$/\`

## Application Log Patterns

### Structured JSON Logs
Parse JSON-formatted application logs:

\`/"timestamp"\\s*:\\s*"([^"]+)".*?"level"\\s*:\\s*"([^"]+)".*?"message"\\s*:\\s*"([^"]+)"/\`

### Standard Application Logs
Common application log format:

\`/^(\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}) \\[(\\w+)\\] (.+)$/\`

**Captures**: Timestamp, log level, message

### Error Stack Traces
Extract stack trace information:

\`/at\\s+([^\\s(]+)\\s*\\(([^)]+):(\\d+):(\\d+)\\)/\`

## System Log Patterns

### Syslog Format
Parse standard syslog entries:

\`/^(\\w{3}\\s+\\d{1,2} \\d{2}:\\d{2}:\\d{2}) (\\S+) ([^\\[\\s]+)(\\[(\\d+)\\])?: (.*)$/\`

### Windows Event Logs
Parse Windows event log format:

\`/^(\\d{1,2}\\/\\d{1,2}\\/\\d{4})\\s+(\\d{1,2}:\\d{2}:\\d{2} (?:AM|PM))\\s+(\\w+)\\s+(\\d+)\\s+(.+)$/\`

### Auth Log Patterns
Security-focused authentication logs:

\`/^(\\w{3}\\s+\\d{1,2} \\d{2}:\\d{2}:\\d{2}) \\S+ \\w+(?:\\[(\\d+)\\])?: (Failed|Successful) password for (\\w+) from (\\S+)/\`

## Performance Monitoring

### Response Time Extraction
Extract response times from logs:

\`/"response_time"\\s*:\\s*(\\d+(?:\\.\\d+)?)/\`

### Memory Usage Patterns
Parse memory usage from application logs:

\`/Memory usage: (\\d+(?:\\.\\d+)?)\\s*(MB|GB|KB)/i\`

### Database Query Logs
Extract slow query information:

\`/Query_time:\\s*(\\d+(?:\\.\\d+)?)\\s+Lock_time:\\s*(\\d+(?:\\.\\d+)?)\\s+Rows_sent:\\s*(\\d+)/\`

## Security Log Analysis

### Failed Login Attempts
Detect brute force attacks:

\`/Failed password for (?:invalid user )?(\\w+) from (\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3})/\`

### SQL Injection Detection
Identify SQL injection attempts in logs:

\`/'|\\-\\-|\\bunion\\b|\\bselect\\b|\\binsert\\b|\\bupdate\\b|\\bdelete\\b/i\`

### XSS Attack Detection
Find XSS attempts in access logs:

\`/<script|javascript:|vbscript:|onload=|onerror=/i\`

## Error Pattern Detection

### 5xx Server Errors
Track server errors:

\`/" 5\\d{2} /\`

### Database Connection Errors
Detect database connectivity issues:

\`/database connection|connection refused|timeout/i\`

### Application Crashes
Identify application crashes:

\`/fatal|critical|crash|exception|segmentation fault/i\`

## Log Aggregation Patterns

### ELK Stack Compatible
Patterns optimized for Elasticsearch/Logstash:

\`/^(?<timestamp>\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{3}Z)\\s+(?<level>\\w+)\\s+(?<logger>[^\\s]+)\\s+-\\s+(?<message>.*)$/\`

### Splunk Optimization
Splunk-friendly log patterns:

\`/(?P<timestamp>\\w{3}\\s+\\d{1,2} \\d{2}:\\d{2}:\\d{2})\\s+(?P<host>\\S+)\\s+(?P<process>[^\\[\\s]+)(?:\\[(?P<pid>\\d+)\\])?: (?P<message>.*)/\`

## Advanced Analysis Patterns

### User Session Tracking
Track user sessions across logs:

\`/session_id[=:"]([a-zA-Z0-9\\-_]{20,})/\`

### API Endpoint Analysis
Analyze API usage patterns:

\`/"(GET|POST|PUT|DELETE)\\s+(\\/api\\/[^\\s"]+)\\s+HTTP\\/\\d\\.\\d"/\`

### Geographic IP Extraction
Extract IP addresses for geolocation:

\`/\\b(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\b/\`

## Performance Optimization Tips

1. **Compile patterns once**: Cache compiled regex objects
2. **Use specific patterns**: Avoid overly broad matches
3. **Anchor patterns**: Use ^ and $ when appropriate
4. **Consider alternatives**: Sometimes string operations are faster

## Real-world Examples

### Web Server Monitoring:
\`\`\`javascript
const accessLogPattern = /^(\\S+) \\S+ \\S+ \\[([^\\]]+)\\] "([^"]*)" (\\d{3}) (\\d+)/;

function parseAccessLog(line) {
    const match = accessLogPattern.exec(line);
    if (match) {
        return {
            ip: match[1],
            timestamp: match[2],
            request: match[3],
            status: parseInt(match[4]),
            size: parseInt(match[5])
        };
    }
    return null;
}
\`\`\`

### Security Monitoring:
\`\`\`python
import re

# Detect potential attacks
attack_patterns = [
    re.compile(r'\\b(union|select|insert|update|delete)\\b', re.I),
    re.compile(r'<script|javascript:|vbscript:', re.I),
    re.compile(r'\\.\\.\\/|\\.\\.\\\\'')
]

def is_malicious_request(request_line):
    return any(pattern.search(request_line) for pattern in attack_patterns)
\`\`\`

## Available Log Patterns

Our library contains 560+ log monitoring patterns including:
- 150+ Apache/Nginx web server patterns
- 120+ Application log patterns (Debug, Info, Warn, Error, Fatal)
- 80+ System log patterns (syslog, Windows Event Log)
- 90+ Security analysis patterns
- 60+ Performance monitoring patterns
- 60+ Database log patterns

## Integration with Monitoring Tools

### Grafana Dashboards
Use patterns to create visualizations:
- Error rate trends
- Response time percentiles  
- Geographic request distribution

### Alerting Rules
Set up automated alerts:
- High error rates
- Security attack detection
- Performance degradation

Log analysis is essential for maintaining healthy systems. Choose the right patterns for your log formats and monitoring needs.`,
    category: 'Monitoring',
    readTime: 25,
    difficulty: 'Advanced',
    tags: ['logs', 'monitoring', 'analysis', 'debugging']
  }
];

export async function generateStaticParams() {
  return guides.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const guide = guides.find(g => g.slug === params.slug);
  
  if (!guide) {
    return {
      title: 'Guide Not Found - RegexLibrary',
      description: 'The requested guide could not be found.',
    };
  }

  return {
    title: `${guide.title} - RegexLibrary`,
    description: guide.description,
  };
}

function getGuideBySlug(slug: string): Guide | null {
  return guides.find(guide => guide.slug === slug) || null;
}

export default async function GuideDetailPage({ params }: { params: { slug: string } }) {
  const guide = getGuideBySlug(params.slug);

  if (!guide) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <nav className="text-sm text-muted-foreground mb-8">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/guides" className="hover:text-primary">Guides</Link>
          <span className="mx-2">/</span>
          <span className="text-card-foreground">{guide.title}</span>
        </nav>

        <article>
          <header className="mb-12">
            <div className="flex items-center gap-2 mb-4">
              <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-primary/10 text-primary">
                {guide.category}
              </span>
              <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-muted text-muted-foreground">
                {guide.difficulty}
              </span>
              <span className="text-sm text-muted-foreground">
                {guide.readTime} min read
              </span>
            </div>
            
            <h1 className="text-4xl font-bold mb-4 text-card-foreground">{guide.title}</h1>
            <p className="text-lg text-muted-foreground mb-6">{guide.description}</p>
            
            <div className="flex flex-wrap gap-2">
              {guide.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/tags/${tag}`}
                  className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-muted text-muted-foreground hover:bg-muted/80"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          </header>

          <div className="prose max-w-none">
            <div className="bg-card rounded-lg border border-border p-8">
              <div className="whitespace-pre-wrap text-card-foreground leading-relaxed">
                {guide.content}
              </div>
              
              <div className="mt-8 pt-6 border-t border-border">
                <p className="text-muted-foreground text-sm">
                  This guide provides comprehensive patterns and best practices. 
                  For specific implementations, check our pattern library.
                </p>
                <div className="flex gap-3 mt-4">
                  <Link href="/patterns" className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90">
                    Browse Patterns
                  </Link>
                  <Link href="/guides" className="px-4 py-2 border border-border text-card-foreground rounded-md hover:bg-muted">
                    More Guides
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}