'use client';

import { useState, useEffect } from 'react';
import { Play, Copy, RefreshCw, CheckCircle, XCircle, AlertTriangle, TestTube } from 'lucide-react';

interface PatternTesterProps {
  pattern?: string;
  title?: string;
  className?: string;
}

interface TestResult {
  input: string;
  matches: RegExpMatchArray | null;
  error?: string;
  isMatch: boolean;
}

export function PatternTester({ 
  pattern = '',
  title = 'Pattern Tester',
  className = '' 
}: PatternTesterProps) {
  const [testInput, setTestInput] = useState('');
  const [results, setResults] = useState<TestResult[]>([]);
  const [isValid, setIsValid] = useState(true);
  const [error, setError] = useState('');
  const [flags, setFlags] = useState('g');

  const testPattern = () => {
    if (!pattern) {
      setError('No pattern provided');
      return;
    }

    if (!testInput) {
      setError('Please enter test input');
      return;
    }

    try {
      const regex = new RegExp(pattern, flags);
      const inputs = testInput.split('\n').filter(line => line.trim());
      
      const newResults: TestResult[] = inputs.map(input => {
        try {
          const matches = input.match(regex);
          return {
            input: input.trim(),
            matches,
            isMatch: matches !== null,
          };
        } catch (err) {
          return {
            input: input.trim(),
            matches: null,
            isMatch: false,
            error: err instanceof Error ? err.message : 'Unknown error'
          };
        }
      });

      setResults(newResults);
      setIsValid(true);
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid regex pattern');
      setIsValid(false);
      setResults([]);
    }
  };

  const copyPattern = async () => {
    try {
      await navigator.clipboard.writeText(`/${pattern}/${flags}`);
    } catch (e) {
      console.error('Failed to copy pattern');
    }
  };

  const clearAll = () => {
    setTestInput('');
    setResults([]);
    setError('');
    setIsValid(true);
  };

  const sampleInputs = [
    'test@example.com',
    'invalid-email',
    'user.name+tag@domain.co.uk',
    'not_an_email_address'
  ];

  const addSampleInput = (input: string) => {
    setTestInput(prev => prev ? `${prev}\n${input}` : input);
  };

  useEffect(() => {
    if (pattern && testInput) {
      const timeoutId = setTimeout(testPattern, 500);
      return () => clearTimeout(timeoutId);
    }
  }, [testInput, flags]);

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Pattern Display */}
      <div className="bg-muted/30 p-4 rounded border border-border mb-4">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <code className="text-sm font-mono text-card-foreground break-all">
              /{pattern}/{flags}
            </code>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={flags}
              onChange={(e) => setFlags(e.target.value)}
              className="text-xs px-2 py-1 bg-background border border-border rounded"
            >
              <option value="g">g</option>
              <option value="gi">gi</option>
              <option value="gm">gm</option>
              <option value="gim">gim</option>
            </select>
            <button
              onClick={copyPattern}
              disabled={!pattern}
              className="p-1 border border-border rounded hover:bg-muted transition-colors disabled:opacity-50"
            >
              <Copy className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-red-600 dark:text-red-400 text-sm mb-4">
          <AlertTriangle className="h-4 w-4" />
          {error}
        </div>
      )}

      {/* Test Input */}
      <div className="space-y-4">
        <div>
          <label htmlFor="test-input" className="block text-sm font-medium text-card-foreground mb-2">
            Test your input (one per line):
          </label>
          <textarea
            id="test-input"
            value={testInput}
            onChange={(e) => setTestInput(e.target.value)}
            placeholder="Enter test strings, one per line..."
            rows={4}
            className="w-full px-3 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none bg-background text-card-foreground"
          />
        </div>
        
        <div className="flex flex-wrap gap-2">
          <span className="text-sm text-muted-foreground">Quick samples:</span>
          {sampleInputs.map((input, index) => (
            <button
              key={index}
              onClick={() => addSampleInput(input)}
              className="text-xs px-2 py-1 bg-muted text-muted-foreground rounded hover:bg-muted/80 transition-colors"
            >
              {input}
            </button>
          ))}
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={testPattern}
            disabled={!pattern || !testInput}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 disabled:opacity-50 transition-colors"
          >
            <TestTube className="h-4 w-4" />
            Test Pattern
          </button>
          
          <button
            onClick={clearAll}
            className="flex items-center gap-2 px-4 py-2 border border-border text-card-foreground rounded-md hover:bg-muted transition-colors"
          >
            <RefreshCw className="h-4 w-4" />
            Clear
          </button>
        </div>
      </div>

      {/* Results */}
      {results.length > 0 && (
        <div className="mt-6">
          <h4 className="text-sm font-medium text-card-foreground mb-3">
            Results ({results.filter(r => r.isMatch).length} of {results.length} matched)
          </h4>
          <div className="space-y-2">
            {results.map((result, index) => (
              <div key={index} className="flex items-start gap-3 p-3 border border-border rounded-lg bg-card">
                <div className="flex-shrink-0 mt-0.5">
                  {result.error ? (
                    <AlertTriangle className="h-4 w-4 text-yellow-500" />
                  ) : result.isMatch ? (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-500" />
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="font-mono text-sm break-all text-card-foreground">
                    {result.input}
                  </div>
                  
                  {result.error ? (
                    <div className="text-yellow-600 dark:text-yellow-400 text-xs mt-1">
                      Error: {result.error}
                    </div>
                  ) : result.matches ? (
                    <div className="text-green-600 dark:text-green-400 text-xs mt-1">
                      Matches: {result.matches.join(', ')}
                    </div>
                  ) : (
                    <div className="text-red-600 dark:text-red-400 text-xs mt-1">
                      No match
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}