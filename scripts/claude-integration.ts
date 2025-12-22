#!/usr/bin/env tsx
/**
 * Claude API Integration for Pattern Generation
 * Uses Claude Code's API for high-quality pattern generation
 */

interface ClaudeResponse {
  content: string;
  usage?: {
    input_tokens: number;
    output_tokens: number;
  };
}

class ClaudeAPI {
  private baseURL = 'https://api.anthropic.com/v1/messages';
  private apiKey: string;
  
  constructor() {
    this.apiKey = process.env.ANTHROPIC_API_KEY || '';
    if (!this.apiKey) {
      console.log('⚠️  No ANTHROPIC_API_KEY found, using mock responses for testing');
    }
  }

  async generatePatterns(prompt: string): Promise<ClaudeResponse> {
    if (!this.apiKey) {
      // Mock response for testing
      return this.mockResponse(prompt);
    }

    try {
      const response = await fetch(this.baseURL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': this.apiKey,
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: 'claude-3-5-sonnet-20241022',
          max_tokens: 8000,
          messages: [{
            role: 'user',
            content: prompt
          }]
        })
      });

      if (!response.ok) {
        throw new Error(`Claude API error: ${response.status}`);
      }

      const data = await response.json();
      
      return {
        content: data.content[0].text,
        usage: data.usage
      };
    } catch (error) {
      console.error('❌ Claude API call failed:', error);
      return this.mockResponse(prompt);
    }
  }

  private mockResponse(prompt: string): ClaudeResponse {
    // Count patterns requested from prompt
    const patternCount = (prompt.match(/\d+\./g) || []).length;
    
    // Generate mock JSON response
    const patterns = Array.from({length: patternCount}, (_, i) => {
      const types = ['email-validation', 'password-strength', 'url-validation', 'phone-number', 'date-format'];
      const type = types[i % types.length];
      
      return {
        slug: `${type}-${i + 1}`,
        title: `${type.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} ${i + 1}`,
        pattern: `/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/`,
        language: 'javascript',
        difficulty: ['beginner', 'intermediate', 'advanced'][i % 3],
        description: `Advanced ${type.replace(/-/g, ' ')} pattern with comprehensive validation`,
        tags: [type.split('-')[0], 'validation', 'production'],
        accuracy: 95 + Math.floor(Math.random() * 5)
      };
    });

    return {
      content: JSON.stringify(patterns, null, 2),
      usage: {
        input_tokens: Math.floor(prompt.length / 4),
        output_tokens: patterns.length * 100
      }
    };
  }
}

export { ClaudeAPI };