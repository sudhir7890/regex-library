/**
 * Semantic color system for RegexLibrary
 * Using consistent design tokens instead of hardcoded colors
 */

export const semanticColors = {
  // Status colors
  success: {
    bg: 'bg-green-50',
    text: 'text-green-700',
    border: 'border-green-200',
    icon: 'text-green-600',
    hover: 'hover:bg-green-100'
  },
  
  error: {
    bg: 'bg-red-50',
    text: 'text-red-700', 
    border: 'border-red-200',
    icon: 'text-red-600',
    hover: 'hover:bg-red-100'
  },
  
  warning: {
    bg: 'bg-yellow-50',
    text: 'text-yellow-700',
    border: 'border-yellow-200', 
    icon: 'text-yellow-600',
    hover: 'hover:bg-yellow-100'
  },
  
  info: {
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    border: 'border-blue-200',
    icon: 'text-blue-600',
    hover: 'hover:bg-blue-100'
  },

  // Difficulty levels
  difficulty: {
    beginner: 'bg-green-100 text-green-800 border-green-200',
    intermediate: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    advanced: 'bg-red-100 text-red-800 border-red-200',
    expert: 'bg-purple-100 text-purple-800 border-purple-200'
  },

  // Performance indicators
  performance: {
    fast: 'text-green-600',
    medium: 'text-yellow-600', 
    slow: 'text-red-600',
    optimized: 'text-green-600'
  },

  // Progress colors
  progress: {
    low: 'bg-red-500',
    medium: 'bg-yellow-500', 
    high: 'bg-blue-500',
    complete: 'bg-green-500'
  }
};

export const getDifficultyColor = (difficulty: string) => {
  return semanticColors.difficulty[difficulty as keyof typeof semanticColors.difficulty] || semanticColors.difficulty.beginner;
};

export const getPerformanceColor = (speed: string) => {
  return semanticColors.performance[speed as keyof typeof semanticColors.performance] || semanticColors.performance.fast;
};

export const getProgressColor = (progress: number) => {
  if (progress < 25) return semanticColors.progress.low;
  if (progress < 50) return semanticColors.progress.medium;
  if (progress < 75) return semanticColors.progress.high;
  return semanticColors.progress.complete;
};