'use client';

import { useState, useCallback, useEffect } from 'react';
import { Textarea } from './Textarea';
import {
  Play,
  CheckCircle2,
  XCircle,
  Info,
  Copy,
  Save,
  RefreshCw,
  TestTube,
  Lightbulb
} from 'lucide-react';
import { regexAnalytics } from '../lib/analytics';

interface PatternTesterProps {
  initialPattern?: string;
  patternSlug?: string;
  testCases?: {
    passing: string[];
    failing: string[];
  };
}

interface TestResult {
  input: string;
  matches: boolean;
  match?: RegExpMatchArray | null;
  error?: string;
  expected?: boolean;
}

export function PatternTester({ 
  initialPattern = '', 
  patternSlug,
  testCases 
}: PatternTesterProps) {
  // Clean up pattern - remove forward slashes and extract flags
  const cleanPattern = (rawPattern: string) => {
    if (rawPattern.startsWith('/') && rawPattern.lastIndexOf('/') > 0) {
      const lastSlash = rawPattern.lastIndexOf('/');
      const pattern = rawPattern.substring(1, lastSlash);
      const flags = rawPattern.substring(lastSlash + 1);
      return { pattern, flags };
    }
    return { pattern: rawPattern, flags: 'g' };
  };

  const { pattern: cleanedPattern, flags: extractedFlags } = cleanPattern(initialPattern);
  const [pattern, setPattern] = useState(cleanedPattern);
  const [flags, setFlags] = useState(extractedFlags || 'g');
  const [testInput, setTestInput] = useState('');
  const [bulkInput, setBulkInput] = useState('');
  const [results, setResults] = useState<TestResult[]>([]);
  const [isValid, setIsValid] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('single');

  const validatePattern = useCallback((patternStr: string, flagStr: string) => {
    try {
      new RegExp(patternStr, flagStr);
      setIsValid(true);
      setError('');
      return true;
    } catch (err) {
      setIsValid(false);
      setError(err instanceof Error ? err.message : 'Invalid pattern');
      return false;
    }
  }, []);

  useEffect(() => {
    if (pattern) {
      validatePattern(pattern, flags);
    }
  }, [pattern, flags, validatePattern]);

  const runSingleTest = () => {
    if (!pattern || !testInput) return;
    
    if (!validatePattern(pattern, flags)) return;
    
    try {
      const regex = new RegExp(pattern, flags);
      const matches = regex.test(testInput);
      const match = testInput.match(regex);
      
      const result: TestResult = {
        input: testInput,
        matches,
        match: match
      };
      
      setResults([result]);
      
      // Track testing activity
      if (patternSlug) {
        regexAnalytics.trackTest(patternSlug);
      }
    } catch (err) {
      setResults([{
        input: testInput,
        matches: false,
        error: err instanceof Error ? err.message : 'Test failed'
      }]);
    }
  };

  const runBulkTest = () => {
    if (!pattern || !bulkInput.trim()) return;
    
    if (!validatePattern(pattern, flags)) return;
    
    const inputs = bulkInput.split('\n').filter(line => line.trim());
    const testResults: TestResult[] = [];
    
    try {
      const regex = new RegExp(pattern, flags);
      
      inputs.forEach(input => {
        try {
          const matches = regex.test(input);
          const match = input.match(regex);
          
          testResults.push({
            input: input.trim(),
            matches,
            match
          });
        } catch (err) {
          testResults.push({
            input: input.trim(),
            matches: false,
            error: err instanceof Error ? err.message : 'Test failed'
          });
        }
      });
      
      setResults(testResults);
      
      // Track testing activity
      if (patternSlug) {
        regexAnalytics.trackTest(patternSlug);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Pattern execution failed');
    }
  };

  const runPredefinedTests = () => {
    if (!testCases || !pattern) return;
    
    if (!validatePattern(pattern, flags)) return;
    
    const allTests = [
      ...testCases.passing.map(input => ({ input, expected: true })),
      ...testCases.failing.map(input => ({ input, expected: false }))
    ];
    
    const testResults: TestResult[] = [];
    
    try {
      const regex = new RegExp(pattern, flags);
      
      allTests.forEach(({ input, expected }) => {
        try {
          const matches = regex.test(input);
          const match = input.match(regex);
          
          testResults.push({
            input,
            matches,
            match,
            expected
          });
        } catch (err) {
          testResults.push({
            input,
            matches: false,
            expected,
            error: err instanceof Error ? err.message : 'Test failed'
          });
        }
      });
      
      setResults(testResults);
      setActiveTab('predefined');
      
      // Track testing activity
      if (patternSlug) {
        regexAnalytics.trackTest(patternSlug);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Pattern execution failed');
    }
  };

  const copyPattern = async () => {
    try {
      const fullPattern = `/${pattern}/${flags}`;
      await navigator.clipboard.writeText(fullPattern);
      
      if (patternSlug) {
        regexAnalytics.trackCopy(patternSlug);
      }
    } catch (err) {
      console.error('Failed to copy pattern:', err);
    }
  };

  const clearResults = () => {
    setResults([]);
    setTestInput('');
    setBulkInput('');
  };

  const getSuccessRate = () => {
    if (results.length === 0) return 0;
    const correctResults = results.filter(result => {
      if (result.expected !== undefined) {
        return result.matches === result.expected;
      }
      return result.matches && !result.error;
    });
    return Math.round((correctResults.length / results.length) * 100);
  };

  return (
    <div className="space-y-6">
      {/* Pattern Input */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold" className="flex items-center gap-2">
            <TestTube className="w-5 h-5 text-green-600" />
            Regex Pattern Tester
          </h3>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-3">
              <label className="block text-sm font-medium mb-2">Pattern</label>
              <Input
                value={pattern}
                onChange={(e) => setPattern(e.target.value)}
                placeholder="Enter your regex pattern..."
                className={`font-mono ${!isValid ? 'border-red-300 bg-red-50' : 'border-green-300'}`}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Flags</label>
              <Input
                value={flags}
                onChange={(e) => setFlags(e.target.value)}
                placeholder="g, i, m..."
                className="font-mono"
                maxLength={10}
              />
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded">
              <XCircle className="w-5 h-5 text-red-600" />
              <span className="text-red-800 text-sm">{error}</span>
            </div>
          )}

          {pattern && isValid && (
            <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              <span className="text-green-800 text-sm">Pattern is valid</span>
              <code className="ml-auto font-mono text-sm bg-muted px-2 py-1 rounded border text-foreground">
                /{pattern}/{flags}
              </code>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" size="sm" variant="outline" onClick={copyPattern}>
                <Copy className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Testing Tabs */}
      <div className="space-y-4"><!-- Tabs component removed for Vercel deployment --></div>

      {/* Results */}
      {results.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold" className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                Test Results
                {activeTab === 'predefined' && (
                  <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="outline" className="ml-2">
                    Success Rate: {getSuccessRate()}%
                  </span>
                )}
              </h3>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700" size="sm" variant="outline" onClick={clearResults}>
                  <RefreshCw className="w-3 h-3 mr-1" />
                  Clear
                </button>
              </div>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {results.map((result, index) => (
                <div
                  key={index}
                  className={`p-3 rounded border ${
                    result.error 
                      ? 'bg-red-50 border-red-200'
                      : result.expected !== undefined
                        ? (result.matches === result.expected ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200')
                        : result.matches 
                          ? 'bg-green-50 border-green-200'
                          : 'bg-muted border-gray-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      {result.error ? (
                        <XCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                      ) : result.expected !== undefined ? (
                        result.matches === result.expected ? (
                          <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                        ) : (
                          <XCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                        )
                      ) : result.matches ? (
                        <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 text-gray-400 flex-shrink-0" />
                      )}
                      <code className="font-mono text-sm truncate">{result.input}</code>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {result.expected !== undefined && (
                        <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="outline" className="text-xs">
                          Expected: {result.expected ? 'Match' : 'No Match'}
                        </span>
                      )}
                      <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant={result.matches ? 'default' : 'secondary'}
                        className="text-xs"
                      >
                        {result.matches ? 'Match' : 'No Match'}
                      </span>
                    </div>
                  </div>
                  
                  {result.error && (
                    <p className="text-red-600 text-xs mt-2">Error: {result.error}</p>
                  )}
                  
                  {result.match && result.match.length > 0 && (
                    <div className="mt-2 text-xs">
                      <span className="text-muted-foreground">Matches: </span>
                      <code className="bg-muted px-2 py-1 rounded border text-foreground">
                        {JSON.stringify(result.match)}
                      </code>
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            {results.length > 0 && (
              <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded">
                <div className="flex items-start gap-2">
                  <Lightbulb className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div className="text-sm text-blue-800">
                    <p className="font-medium">Tips:</p>
                    <ul className="mt-1 space-y-1 text-xs">
                      <li>• Green results indicate successful matches</li>
                      <li>• Use different flags (g, i, m) to change matching behavior</li>
                      <li>• Test edge cases to ensure your pattern works correctly</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}