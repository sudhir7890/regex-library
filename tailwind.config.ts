import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/ui/src/**/*.{js,ts,jsx,tsx}',
    // Emergency safelist to ensure core classes are never purged
  ],
  safelist: [
    // Layout
    'container', 'mx-auto', 'px-4', 'py-2', 'py-4', 'py-6', 'py-8', 'py-12', 'py-16',
    'max-w-6xl', 'max-w-7xl', 'max-w-4xl', 'max-w-2xl', 'max-w-md',
    // Grid & Flex
    'grid', 'flex', 'grid-cols-1', 'grid-cols-2', 'grid-cols-3', 'grid-cols-4',
    'md:grid-cols-2', 'md:grid-cols-3', 'md:grid-cols-4', 'lg:grid-cols-3', 'lg:grid-cols-4', 'xl:grid-cols-4',
    'flex-col', 'flex-row', 'items-center', 'justify-center', 'justify-between', 'gap-2', 'gap-3', 'gap-4', 'gap-6', 'gap-8',
    // Typography
    'text-xl', 'text-2xl', 'text-3xl', 'text-4xl', 'text-5xl', 'text-sm', 'text-xs', 'text-lg',
    'font-bold', 'font-semibold', 'font-medium', 'tracking-tight',
    'text-center', 'text-balance', 'leading-7',
    // Colors & Backgrounds
    'bg-background', 'bg-card', 'bg-muted', 'bg-primary', 'bg-secondary', 'bg-accent',
    'text-foreground', 'text-muted-foreground', 'text-primary', 'text-primary-foreground',
    'text-card-foreground', 'text-secondary-foreground', 'text-accent-foreground',
    'bg-gradient-to-b', 'bg-gradient-to-r', 'bg-gradient-to-br', 'from-background', 'via-background', 'to-muted/20',
    'from-primary/5', 'via-primary/10', 'to-primary/5', 'from-foreground', 'to-foreground/70',
    'bg-clip-text', 'text-transparent',
    // Borders & Radius
    'border', 'border-b', 'border-border', 'border-input', 'border-primary/50',
    'rounded-md', 'rounded-lg', 'rounded-xl', 'rounded-2xl',
    // Spacing
    'mb-2', 'mb-4', 'mb-6', 'mb-8', 'mb-16', 'mt-2', 'mt-6',
    'p-6', 'px-2', 'px-3', 'px-4', 'px-8', 'py-1', 'py-2', 'py-1.5',
    // Position & Layout
    'sticky', 'top-0', 'z-50', 'relative', 'absolute', 'left-3', 'top-1/2', '-translate-y-1/2',
    'min-h-screen', 'h-10', 'h-11', 'h-12', 'h-14', 'w-full', 'w-10', 'w-5', 'h-4', 'h-5',
    // States & Interactions
    'hover:opacity-80', 'hover:text-primary', 'hover:bg-primary/90', 'hover:bg-accent', 'hover:text-accent-foreground',
    'hover:bg-muted', 'hover:bg-secondary/80', 'hover:shadow-lg', 'hover:border-primary/50',
    'transition', 'transition-colors', 'transition-all', 'duration-200', 'duration-150',
    'focus-visible:outline-none', 'focus-visible:ring-2', 'focus-visible:ring-ring', 'focus-visible:ring-offset-2',
    // Responsive
    'sm:flex-row', 'sm:grid-cols-2', 'md:flex', 'md:hidden', 'hidden',
    // Shadow & Effects
    'shadow-sm', 'shadow-lg', 'shadow-md', 'backdrop-blur-sm',
    // Display
    'inline-flex', 'block', 'overflow-hidden',
  ],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};

export default config;