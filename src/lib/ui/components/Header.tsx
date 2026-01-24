'use client';

import Link from 'next/link';
import { Moon, Sun, Menu, Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SearchDialog } from './SearchDialog';

export function Header({ siteName, tagline }: { siteName: string; tagline: string }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark'); // Default to dark mode
  const [mounted, setMounted] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Always default to dark mode unless explicitly stored as light
    const stored = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const initial = stored || 'dark';
    setTheme(initial);
    
    // Apply the dark class when in dark mode
    if (initial === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, []);

  // Global search shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Apply appropriate class
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  };

  if (!mounted) return null;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 h-14 flex items-center justify-between max-w-7xl">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition cursor-pointer">
          <span className="font-bold text-xl">{siteName}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/patterns" className="text-sm font-medium hover:text-primary transition cursor-pointer">
            Patterns
          </Link>
          <Link href="/categories" className="text-sm font-medium hover:text-primary transition cursor-pointer">
            Categories
          </Link>
          <Link href="/guides" className="text-sm font-medium hover:text-primary transition cursor-pointer">
            Guides
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          {/* Search Button */}
          <button
            onClick={() => setSearchOpen(true)}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-sm bg-muted hover:bg-muted/80 rounded-lg transition-colors border cursor-pointer"
            aria-label="Search patterns"
          >
            <Search className="h-4 w-4" />
            <span className="text-muted-foreground">Search...</span>
            <kbd className="hidden lg:inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
              <span className="text-xs">⌘</span>K
            </kbd>
          </button>
          
          {/* Mobile Search */}
          <button
            onClick={() => setSearchOpen(true)}
            className="sm:hidden p-2 rounded-lg hover:bg-muted transition cursor-pointer"
            aria-label="Search"
          >
            <Search className="h-5 w-5" />
          </button>
          
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-muted transition cursor-pointer"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          </button>
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-muted transition cursor-pointer"
            aria-label="Toggle mobile menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
      
      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <nav className="container mx-auto px-4 py-4 max-w-7xl">
            <div className="flex flex-col gap-4">
              <Link 
                href="/patterns" 
                className="text-sm font-medium hover:text-primary transition cursor-pointer py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Patterns
              </Link>
              <Link 
                href="/categories" 
                className="text-sm font-medium hover:text-primary transition cursor-pointer py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Categories
              </Link>
              <Link 
                href="/guides" 
                className="text-sm font-medium hover:text-primary transition cursor-pointer py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Guides
              </Link>
            </div>
          </nav>
        </div>
      )}
      
      {/* Search Dialog */}
      <SearchDialog isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}