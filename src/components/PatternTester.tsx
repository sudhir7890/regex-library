'use client';

import { useState, useEffect } from 'react';
import { Play, Copy, RefreshCw, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';

interface PatternTesterProps {
  defaultPattern?: string;
  defaultFlags?: string;
  className?: string;
}

interface TestResult {
  input: string;
  matches: RegExpMatchArray | null;
  error?: string;
  isMatch: boolean;
}

export function PatternTester({ 
  defaultPattern = '', 
  defaultFlags = 'g',
  className = '' 
}: PatternTesterProps) {
  const [pattern, setPattern] = useState(defaultPattern);
  const [flags, setFlags] = useState(defaultFlags);
  const [testInput, setTestInput] = useState('');
  const [results, setResults] = useState<TestResult[]>([]);
  const [isValid, setIsValid] = useState(true);
  const [error, setError] = useState('');

  const testPattern = () => {
    if (!pattern) {
      setError('Please enter a pattern');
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

  const copyPattern = () => {
    navigator.clipboard.writeText(`/${pattern}/${flags}`);
  };

  const clearAll = () => {
    setPattern('');
    setFlags('g');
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
  }, [pattern, flags, testInput]);

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Pattern Input */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold">Regex Pattern</h3>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pattern
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">/</span>
                <input
                  type="text"
                  value={pattern}
                  onChange={(e) => setPattern(e.target.value)}
                  placeholder="Enter your regex pattern"
                  className={`w-full pl-6 pr-12 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    !isValid ? 'border-red-300' : 'border-gray-300'
                  }`}
                />
                <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500">/{flags}</span>
              </div>
            </div>
            
            <div className="w-24">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Flags
              </label>
              <input
                type="text"
                value={flags}
                onChange={(e) => setFlags(e.target.value)}
                placeholder="gim"
                className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-red-600 text-sm">
              <AlertTriangle className="h-4 w-4" />
              {error}
            </div>
          )}

          <div className="flex items-center gap-3">
            <button
              onClick={testPattern}
              disabled={!pattern || !testInput}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
            >
              <Play className="h-4 w-4" />
              Test
            </button>
            
            <button
              onClick={copyPattern}
              disabled={!pattern}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 disabled:text-gray-400 transition-colors"
            >
              <Copy className="h-4 w-4" />
              Copy
            </button>
            
            <button
              onClick={clearAll}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
            >
              <RefreshCw className="h-4 w-4" />
              Clear
            </button>
          </div>
        </div>
      </div>

      {/* Test Input */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold">Test Input</h3>
          <p className="text-sm text-gray-600 mt-1">Enter text to test (one per line)</p>
        </div>
        <div className="p-6 space-y-4">
          <textarea
            value={testInput}
            onChange={(e) => setTestInput(e.target.value)}
            placeholder="Enter test strings, one per line..."
            rows={6}
            className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          />
          
          <div className="flex flex-wrap gap-2">
            <span className="text-sm text-gray-600">Quick samples:</span>
            {sampleInputs.map((input, index) => (
              <button
                key={index}
                onClick={() => addSampleInput(input)}
                className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
              >
                {input}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      {results.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold">Results</h3>
            <p className="text-sm text-gray-600 mt-1">
              {results.filter(r => r.isMatch).length} of {results.length} inputs matched
            </p>
          </div>
          <div className="p-6">
            <div className="space-y-3">
              {results.map((result, index) => (
                <div key={index} className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg">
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
                    <div className="font-mono text-sm break-all">
                      {result.input}
                    </div>
                    
                    {result.error ? (
                      <div className="text-yellow-600 text-xs mt-1">
                        Error: {result.error}
                      </div>
                    ) : result.matches ? (
                      <div className="text-green-600 text-xs mt-1">
                        Matches: {result.matches.join(', ')}
                      </div>
                    ) : (
                      <div className="text-red-600 text-xs mt-1">
                        No match
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}