'use client';

import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { useToast } from './Toast';

interface CopyButtonProps {
  text: string;
  label?: string;
  showIcon?: boolean;
  className?: string;
}

export function CopyButton({ 
  text, 
  label = 'Copy code',
  showIcon = true,
  className 
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const { addToast } = useToast();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      
      addToast({
        type: 'success',
        title: 'Copied to clipboard!',
        description: 'Pattern copied successfully',
        duration: 2000
      });
      
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      addToast({
        type: 'error',
        title: 'Failed to copy',
        description: 'Please try again or copy manually',
        duration: 3000
      });
    }
  };

  return (
    <button
      onClick={copy}
      className={`p-2 rounded-lg hover:bg-muted transition-colors flex items-center gap-2 ${className || ''}`}
      aria-label={label}
      title={copied ? 'Copied!' : label}
    >
      {showIcon && (
        <>
          {copied ? (
            <Check className="h-4 w-4 text-green-600" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
        </>
      )}
      {label && !showIcon && (
        <span className="text-sm">{copied ? 'Copied!' : 'Copy'}</span>
      )}
    </button>
  );
}