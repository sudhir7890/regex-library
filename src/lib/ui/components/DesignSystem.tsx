'use client';

import React from 'react';
import { cn } from '../utils/cn';

// Design System inspired by shadcn/ui, Stripe, Vercel, and GitHub

// Typography System
interface TypographyProps {
  children: React.ReactNode;
  className?: string;
}

export const H1 = ({ children, className, ...props }: TypographyProps & React.HTMLAttributes<HTMLHeadingElement>) => (
  <h1 className={cn(
    "scroll-m-20 text-4xl font-bold tracking-tight lg:text-5xl",
    "bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent",
    className
  )} {...props}>
    {children}
  </h1>
);

export const H2 = ({ children, className, ...props }: TypographyProps & React.HTMLAttributes<HTMLHeadingElement>) => (
  <h2 className={cn(
    "scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight transition-colors first:mt-0",
    className
  )} {...props}>
    {children}
  </h2>
);

export const H3 = ({ children, className, ...props }: TypographyProps & React.HTMLAttributes<HTMLHeadingElement>) => (
  <h3 className={cn(
    "scroll-m-20 text-2xl font-semibold tracking-tight",
    className
  )} {...props}>
    {children}
  </h3>
);

export const Lead = ({ children, className, ...props }: TypographyProps & React.HTMLAttributes<HTMLParagraphElement>) => (
  <p className={cn(
    "text-xl text-muted-foreground",
    className
  )} {...props}>
    {children}
  </p>
);

export const Body = ({ children, className, ...props }: TypographyProps & React.HTMLAttributes<HTMLParagraphElement>) => (
  <p className={cn(
    "leading-7 [&:not(:first-child)]:mt-6",
    className
  )} {...props}>
    {children}
  </p>
);

// Badge System (similar to GitHub/Vercel)
interface BadgeProps {
  variant?: 'default' | 'secondary' | 'success' | 'warning' | 'destructive' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
}

export const Badge = ({ 
  variant = 'default', 
  size = 'md', 
  children, 
  className,
  ...props 
}: BadgeProps & React.HTMLAttributes<HTMLDivElement>) => {
  const baseStyles = "inline-flex items-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2";
  
  const variants = {
    default: "bg-primary text-primary-foreground hover:bg-primary/80",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80", 
    success: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    warning: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
    destructive: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
    outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground"
  };
  
  const sizes = {
    sm: "px-2 py-0.5 text-xs rounded-md",
    md: "px-2.5 py-0.5 text-sm rounded-md", 
    lg: "px-3 py-1 text-sm rounded-lg"
  };
  
  return (
    <div 
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </div>
  );
};

// Card System (Stripe/Vercel inspired)
interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  border?: boolean;
}

export const Card = ({ 
  children, 
  className, 
  hover = false,
  border = true,
  ...props 
}: CardProps & React.HTMLAttributes<HTMLDivElement>) => (
  <div 
    className={cn(
      "rounded-xl bg-card text-card-foreground shadow-sm",
      border && "border",
      hover && "transition-all duration-200 hover:shadow-md hover:shadow-muted/50",
      className
    )}
    {...props}
  >
    {children}
  </div>
);

export const CardHeader = ({ children, className, ...props }: CardProps & React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex flex-col space-y-1.5 p-6", className)} {...props}>
    {children}
  </div>
);

export const CardContent = ({ children, className, ...props }: CardProps & React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("p-6 pt-0", className)} {...props}>
    {children}
  </div>
);

export const CardFooter = ({ children, className, ...props }: CardProps & React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex items-center p-6 pt-0", className)} {...props}>
    {children}
  </div>
);

// Button System (shadcn/ui inspired)
interface ButtonProps {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  children: React.ReactNode;
  className?: string;
  asChild?: boolean;
}

export const Button = ({ 
  variant = 'default', 
  size = 'default', 
  children, 
  className,
  asChild = false,
  ...props 
}: ButtonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) => {
  const baseStyles = "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";
  
  const variants = {
    default: "bg-primary text-primary-foreground hover:bg-primary/90",
    destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
    outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    ghost: "hover:bg-accent hover:text-accent-foreground",
    link: "text-primary underline-offset-4 hover:underline"
  };
  
  const sizes = {
    default: "h-10 px-4 py-2",
    sm: "h-9 rounded-md px-3",
    lg: "h-11 rounded-md px-8",
    icon: "h-10 w-10"
  };
  
  const combinedClassName = cn(baseStyles, variants[variant], sizes[size], className);
  
  if (asChild) {
    return React.cloneElement(children as React.ReactElement, {
      className: combinedClassName,
      ...props
    });
  }
  
  return (
    <button 
      className={combinedClassName}
      {...props}
    >
      {children}
    </button>
  );
};

// Input System
interface InputProps {
  className?: string;
}

export const Input = ({ className, ...props }: InputProps & React.InputHTMLAttributes<HTMLInputElement>) => (
  <input
    className={cn(
      "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
      className
    )}
    {...props}
  />
);

// Search Input (GitHub/Vercel style)
interface SearchInputProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export const SearchInput = ({ 
  placeholder = "Search...", 
  value, 
  onChange, 
  className,
  ...props 
}: SearchInputProps & React.InputHTMLAttributes<HTMLInputElement>) => (
  <div className={cn("relative", className)}>
    <svg 
      className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
      xmlns="http://www.w3.org/2000/svg" 
      fill="none" 
      viewBox="0 0 24 24" 
      stroke="currentColor"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      className={cn(
        "flex h-10 w-full rounded-md border border-input bg-background pl-10 pr-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className
      )}
      {...props}
    />
  </div>
);

// Code Block (similar to GitHub/Stripe)
interface CodeBlockProps {
  children: string;
  language?: string;
  title?: string;
  showLineNumbers?: boolean;
  className?: string;
}

export const CodeBlock = ({ 
  children, 
  language, 
  title, 
  showLineNumbers = false, 
  className 
}: CodeBlockProps) => (
  <div className={cn("rounded-lg border bg-muted/30", className)}>
    {title && (
      <div className="flex items-center justify-between border-b px-4 py-2">
        <span className="text-sm font-medium">{title}</span>
        {language && (
          <Badge variant="outline" size="sm">{language}</Badge>
        )}
      </div>
    )}
    <pre className="overflow-x-auto p-4">
      <code className="text-sm font-mono">{children}</code>
    </pre>
  </div>
);

// Stats/Metrics Cards (Vercel style)
interface StatCardProps {
  title: string;
  value: string | number;
  description?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  icon?: React.ReactNode;
  className?: string;
}

export const StatCard = ({ 
  title, 
  value, 
  description, 
  trend, 
  icon, 
  className 
}: StatCardProps) => (
  <Card className={cn("p-6", className)}>
    <div className="flex items-center justify-between space-y-0 pb-2">
      <H3 className="text-sm font-medium tracking-tight">{title}</H3>
      {icon && <div className="text-muted-foreground">{icon}</div>}
    </div>
    <div>
      <div className="text-2xl font-bold">{value}</div>
      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
        {trend && (
          <span className={cn(
            "flex items-center",
            trend.isPositive ? "text-green-600" : "text-red-600"
          )}>
            {trend.isPositive ? "↗" : "↘"} {Math.abs(trend.value)}%
          </span>
        )}
        {description && <span>{description}</span>}
      </div>
    </div>
  </Card>
);

// Navigation Breadcrumbs
interface BreadcrumbProps {
  items: Array<{
    label: string;
    href?: string;
  }>;
  className?: string;
}

export const Breadcrumb = ({ items, className }: BreadcrumbProps) => (
  <nav className={cn("flex items-center space-x-1 text-sm text-muted-foreground", className)}>
    {items.map((item, index) => (
      <div key={index} className="flex items-center space-x-1">
        {index > 0 && <span>/</span>}
        {item.href ? (
          <a href={item.href} className="hover:text-foreground transition-colors">
            {item.label}
          </a>
        ) : (
          <span className="text-foreground font-medium">{item.label}</span>
        )}
      </div>
    ))}
  </nav>
);

// Tab System (VS Code inspired)
interface TabsProps {
  value: string;
  onValueChange: (value: string) => void;
  children: React.ReactNode;
  className?: string;
}

export const Tabs = ({ value, onValueChange, children, className }: TabsProps) => (
  <div className={cn("w-full", className)}>
    {children}
  </div>
);

interface TabsListProps {
  children: React.ReactNode;
  className?: string;
}

export const TabsList = ({ children, className }: TabsListProps) => (
  <div className={cn(
    "inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground",
    className
  )}>
    {children}
  </div>
);

interface TabsTriggerProps {
  value: string;
  children: React.ReactNode;
  className?: string;
}

export const TabsTrigger = ({ value, children, className }: TabsTriggerProps) => (
  <button className={cn(
    "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm",
    className
  )}>
    {children}
  </button>
);

interface TabsContentProps {
  value: string;
  children: React.ReactNode;
  className?: string;
}

export const TabsContent = ({ children, className }: TabsContentProps) => (
  <div className={cn(
    "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
    className
  )}>
    {children}
  </div>
);

export default {
  H1, H2, H3, Lead, Body,
  Badge, Card, CardHeader, CardContent, CardFooter,
  Button, Input, SearchInput, CodeBlock, StatCard,
  Breadcrumb, Tabs, TabsList, TabsTrigger, TabsContent
};