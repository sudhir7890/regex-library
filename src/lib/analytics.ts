/**
 * RegexLibrary Analytics Integration
 * Combines privacy-first local tracking with Google Analytics 4
 * Real-time engagement tracking for regex patterns with localStorage persistence
 */

// Mock GA4 Analytics tracker for deployment
const ga4Analytics = {
  initialize: () => {},
  trackContentInteraction: (action: string, contentId: string, contentType: string, customParams?: any) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', action, {
        event_category: contentType,
        event_label: contentId,
        ...customParams
      });
    }
  },
  trackPatternTest: (patternId: string, testType: string, success: boolean, executionTime?: number) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'pattern_test', {
        event_category: 'pattern',
        event_label: patternId,
        custom_parameter_1: testType,
        custom_parameter_2: success ? 'success' : 'failure',
        custom_parameter_3: executionTime
      });
    }
  },
  trackPageView: (page: string, title?: string, customParams?: any) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('config', process.env.NEXT_PUBLIC_GA4_TRACKING_ID || 'G-XXXXXXXXXX', {
        page_title: title,
        page_location: page,
        ...customParams
      });
    }
  },
  trackSearch: (searchTerm: string, resultCount: number, filters?: any) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'search', {
        search_term: searchTerm,
        search_results: resultCount,
        ...filters
      });
    }
  },
  trackMilestone: (milestone: string, value: number) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'milestone_reached', {
        milestone_type: milestone,
        milestone_value: value
      });
    }
  },
  trackEngagement: (metrics: any) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'user_engagement', metrics);
    }
  }
};

export interface PatternAnalytics {
  views: number;
  likes: number;
  bookmarks: number;
  shares: number;
  copies: number;
  tests: number;
  lastViewed: string | null;
}

export interface UserEngagement {
  totalViews: number;
  totalLikes: number;
  totalBookmarks: number;
  totalTests: number;
  favoriteCategories: string[];
  mostUsedPatterns: string[];
  learningProgress: number;
}

export class RegexAnalyticsTracker {
  private storageKey = 'regex-library-analytics';
  private userEngagementKey = 'regex-library-user-data';
  private sessionData = {
    timeOnSite: 0,
    pagesViewed: 0,
    interactionsCount: 0,
    searchQueries: 0,
    patternsViewed: 0,
    patternsTestedCount: 0,
    categoriesExplored: new Set<string>(),
    startTime: Date.now()
  };

  constructor() {
    // Only initialize if we're in the browser
    if (typeof window !== 'undefined') {
      // Initialize analytics if not exists
      if (!this.getStoredAnalytics()) {
        localStorage.setItem(this.storageKey, JSON.stringify({}));
      }
      
      if (!this.getStoredUserData()) {
        const initialData: UserEngagement = {
          totalViews: 0,
          totalLikes: 0,
          totalBookmarks: 0,
          totalTests: 0,
          favoriteCategories: [],
          mostUsedPatterns: [],
          learningProgress: 0
        };
        localStorage.setItem(this.userEngagementKey, JSON.stringify(initialData));
      }

      // Start session tracking
      this.startSessionTracking();
    }
  }

  private getStoredAnalytics(): Record<string, PatternAnalytics> {
    if (typeof window === 'undefined') return {};
    try {
      return JSON.parse(localStorage.getItem(this.storageKey) || '{}');
    } catch {
      return {};
    }
  }

  private getStoredUserData(): UserEngagement | null {
    if (typeof window === 'undefined') return null;
    try {
      return JSON.parse(localStorage.getItem(this.userEngagementKey) || 'null');
    } catch {
      return null;
    }
  }

  private saveAnalytics(analytics: Record<string, PatternAnalytics>): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.storageKey, JSON.stringify(analytics));
    }
  }

  private saveUserData(userData: UserEngagement): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.userEngagementKey, JSON.stringify(userData));
    }
  }

  private updateUserEngagement(type: string, patternSlug: string, category?: string): void {
    const userData = this.getStoredUserData();
    if (!userData) return;

    // Update totals
    switch (type) {
      case 'view':
        userData.totalViews++;
        break;
      case 'like':
        userData.totalLikes++;
        break;
      case 'bookmark':
        userData.totalBookmarks++;
        break;
      case 'test':
        userData.totalTests++;
        break;
    }

    // Update most used patterns
    if (!userData.mostUsedPatterns.includes(patternSlug)) {
      userData.mostUsedPatterns.unshift(patternSlug);
      userData.mostUsedPatterns = userData.mostUsedPatterns.slice(0, 20); // Keep top 20
    }

    // Update favorite categories
    if (category && !userData.favoriteCategories.includes(category)) {
      userData.favoriteCategories.unshift(category);
      userData.favoriteCategories = userData.favoriteCategories.slice(0, 10); // Keep top 10
    }

    // Calculate learning progress (0-100 based on engagement)
    userData.learningProgress = Math.min(100, 
      Math.floor((userData.totalViews * 0.1 + userData.totalLikes * 2 + userData.totalTests * 1.5) / 10)
    );

    this.saveUserData(userData);
  }

  trackView(patternSlug: string, category?: string, patternData?: any): void {
    this.sessionData.patternsViewed++;
    this.sessionData.interactionsCount++;
    
    const analytics = this.getStoredAnalytics();
    
    if (!analytics[patternSlug]) {
      analytics[patternSlug] = {
        views: 0,
        likes: 0,
        bookmarks: 0,
        shares: 0,
        copies: 0,
        tests: 0,
        lastViewed: null
      };
    }
    
    analytics[patternSlug].views++;
    analytics[patternSlug].lastViewed = new Date().toISOString();
    
    this.saveAnalytics(analytics);
    this.updateUserEngagement('view', patternSlug, category);

    // Track with GA4
    ga4Analytics.trackContentInteraction('view', patternSlug, 'pattern', {
      content_category: category || 'general',
      custom_parameter_6: patternData?.difficulty || 'intermediate',
      custom_parameter_7: patternData?.language || 'javascript',
      custom_parameter_8: patternData?.useCase || 'validation'
    });

    // Track category exploration
    if (category) {
      this.sessionData.categoriesExplored.add(category);
    }

    this.checkMilestones();
  }

  trackLike(patternSlug: string, category?: string): boolean {
    this.sessionData.interactionsCount++;
    
    const analytics = this.getStoredAnalytics();
    
    if (!analytics[patternSlug]) {
      analytics[patternSlug] = {
        views: 0,
        likes: 0,
        bookmarks: 0,
        shares: 0,
        copies: 0,
        tests: 0,
        lastViewed: null
      };
    }
    
    const wasLiked = analytics[patternSlug].likes > 0;
    
    if (wasLiked) {
      analytics[patternSlug].likes--;
    } else {
      analytics[patternSlug].likes++;
      this.updateUserEngagement('like', patternSlug, category);
    }
    
    this.saveAnalytics(analytics);

    // Track with GA4
    ga4Analytics.trackContentInteraction('like', patternSlug, 'pattern', {
      content_category: category || 'general',
      event_label: wasLiked ? 'unlike' : 'like'
    });

    this.checkMilestones();
    return !wasLiked; // Return new like state
  }

  trackBookmark(patternSlug: string, category?: string): boolean {
    const analytics = this.getStoredAnalytics();
    
    if (!analytics[patternSlug]) {
      analytics[patternSlug] = {
        views: 0,
        likes: 0,
        bookmarks: 0,
        shares: 0,
        copies: 0,
        tests: 0,
        lastViewed: null
      };
    }
    
    const wasBookmarked = analytics[patternSlug].bookmarks > 0;
    
    if (wasBookmarked) {
      analytics[patternSlug].bookmarks--;
    } else {
      analytics[patternSlug].bookmarks++;
      this.updateUserEngagement('bookmark', patternSlug, category);
    }
    
    this.saveAnalytics(analytics);
    return !wasBookmarked; // Return new bookmark state
  }

  trackShare(patternSlug: string, platform?: string): void {
    const analytics = this.getStoredAnalytics();
    
    if (!analytics[patternSlug]) {
      analytics[patternSlug] = {
        views: 0,
        likes: 0,
        bookmarks: 0,
        shares: 0,
        copies: 0,
        tests: 0,
        lastViewed: null
      };
    }
    
    analytics[patternSlug].shares++;
    this.saveAnalytics(analytics);
    
    // Track in user engagement
    this.updateUserEngagement('share', patternSlug);
  }

  trackCopy(patternSlug: string): void {
    const analytics = this.getStoredAnalytics();
    
    if (!analytics[patternSlug]) {
      analytics[patternSlug] = {
        views: 0,
        likes: 0,
        bookmarks: 0,
        shares: 0,
        copies: 0,
        tests: 0,
        lastViewed: null
      };
    }
    
    analytics[patternSlug].copies++;
    this.saveAnalytics(analytics);
  }

  trackTest(patternSlug: string, category?: string, testResult?: { success: boolean; executionTime?: number; testType?: 'single' | 'bulk' | 'interactive' }): void {
    this.sessionData.patternsTestedCount++;
    this.sessionData.interactionsCount++;
    
    const analytics = this.getStoredAnalytics();
    
    if (!analytics[patternSlug]) {
      analytics[patternSlug] = {
        views: 0,
        likes: 0,
        bookmarks: 0,
        shares: 0,
        copies: 0,
        tests: 0,
        lastViewed: null
      };
    }
    
    analytics[patternSlug].tests++;
    this.saveAnalytics(analytics);
    this.updateUserEngagement('test', patternSlug, category);

    // Track with GA4
    ga4Analytics.trackPatternTest(
      patternSlug, 
      testResult?.testType || 'single', 
      testResult?.success !== false, 
      testResult?.executionTime
    );

    // Track first test milestone
    if (this.sessionData.patternsTestedCount === 1) {
      ga4Analytics.trackMilestone('first_test', 1);
    }

    this.checkMilestones();
  }

  // New GA4-enhanced tracking methods
  trackPageView(page: string, title?: string): void {
    this.sessionData.pagesViewed++;
    
    ga4Analytics.trackPageView(page, title, {
      user_type: this.inferUserType(),
      experience_level: this.getExperienceLevel(),
      tool_preference: 'gui'
    });

    // Track category exploration
    const categoryMatch = page.match(/\/category\/([^\/]+)/);
    if (categoryMatch) {
      this.sessionData.categoriesExplored.add(categoryMatch[1]);
    }

    this.checkMilestones();
  }

  trackSearch(searchTerm: string, resultCount: number, filters?: any): void {
    this.sessionData.searchQueries++;
    this.sessionData.interactionsCount++;

    ga4Analytics.trackSearch(searchTerm, resultCount, filters);
    this.checkMilestones();
  }

  trackPatternValidation(patternSlug: string, validationResult: { isValid: boolean; errorMessage?: string }): void {
    this.sessionData.interactionsCount++;

    ga4Analytics.trackContentInteraction('test', patternSlug, 'pattern', {
      event_category: 'pattern_validation',
      event_label: validationResult.isValid ? 'valid' : 'invalid',
      custom_parameter_9: validationResult.errorMessage || 'success'
    });
  }

  getPatternAnalytics(patternSlug: string): PatternAnalytics {
    const analytics = this.getStoredAnalytics();
    return analytics[patternSlug] || {
      views: 0,
      likes: 0,
      bookmarks: 0,
      shares: 0,
      copies: 0,
      tests: 0,
      lastViewed: null
    };
  }

  isPatternLiked(patternSlug: string): boolean {
    const analytics = this.getPatternAnalytics(patternSlug);
    return analytics.likes > 0;
  }

  isPatternBookmarked(patternSlug: string): boolean {
    const analytics = this.getPatternAnalytics(patternSlug);
    return analytics.bookmarks > 0;
  }

  getUserEngagement(): UserEngagement {
    return this.getStoredUserData() || {
      totalViews: 0,
      totalLikes: 0,
      totalBookmarks: 0,
      totalTests: 0,
      favoriteCategories: [],
      mostUsedPatterns: [],
      learningProgress: 0
    };
  }

  getBookmarkedPatterns(): string[] {
    const analytics = this.getStoredAnalytics();
    return Object.keys(analytics).filter(slug => analytics[slug].bookmarks > 0);
  }

  getLikedPatterns(): string[] {
    const analytics = this.getStoredAnalytics();
    return Object.keys(analytics).filter(slug => analytics[slug].likes > 0);
  }

  getMostViewedPatterns(limit: number = 10): Array<{slug: string, views: number}> {
    const analytics = this.getStoredAnalytics();
    return Object.entries(analytics)
      .filter(([_, data]) => data.views > 0)
      .sort(([, a], [, b]) => b.views - a.views)
      .slice(0, limit)
      .map(([slug, data]) => ({ slug, views: data.views }));
  }

  exportUserData(): string {
    const analytics = this.getStoredAnalytics();
    const userData = this.getStoredUserData();
    
    return JSON.stringify({
      analytics,
      userData,
      exportDate: new Date().toISOString(),
      version: '1.0'
    }, null, 2);
  }

  clearAllData(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(this.storageKey);
      localStorage.removeItem(this.userEngagementKey);
      
      // Reinitialize
      localStorage.setItem(this.storageKey, JSON.stringify({}));
      const initialData: UserEngagement = {
        totalViews: 0,
        totalLikes: 0,
        totalBookmarks: 0,
        totalTests: 0,
        favoriteCategories: [],
        mostUsedPatterns: [],
        learningProgress: 0
      };
      localStorage.setItem(this.userEngagementKey, JSON.stringify(initialData));
    }
  }

  // Session tracking and helper methods
  private startSessionTracking(): void {
    // Track engagement every 30 seconds
    setInterval(() => {
      this.updateSessionMetrics();
    }, 30000);

    // Track on page unload
    window.addEventListener('beforeunload', () => {
      this.trackSessionEnd();
    });
  }

  private updateSessionMetrics(): void {
    this.sessionData.timeOnSite = Math.floor((Date.now() - this.sessionData.startTime) / 1000);

    ga4Analytics.trackEngagement({
      timeOnSite: this.sessionData.timeOnSite,
      pagesViewed: this.sessionData.pagesViewed,
      interactionsCount: this.sessionData.interactionsCount,
      searchQueries: this.sessionData.searchQueries,
      patternsViewed: this.sessionData.patternsViewed
    });
  }

  private trackSessionEnd(): void {
    const sessionDuration = Math.floor((Date.now() - this.sessionData.startTime) / 1000);
    
    ga4Analytics.trackEngagement({
      timeOnSite: sessionDuration,
      pagesViewed: this.sessionData.pagesViewed,
      interactionsCount: this.sessionData.interactionsCount,
      searchQueries: this.sessionData.searchQueries,
      patternsViewed: this.sessionData.patternsViewed
    });
  }

  private inferUserType(): 'developer' | 'student' | 'enterprise' | 'hobbyist' {
    const { patternsViewed, categoriesExplored } = this.sessionData;
    
    if (categoriesExplored.has('email') && categoriesExplored.has('security')) {
      return 'developer';
    } else if (categoriesExplored.has('basic') || categoriesExplored.has('learning')) {
      return 'student';
    } else if (patternsViewed > 25) {
      return 'enterprise';
    }
    
    return 'hobbyist';
  }

  private getExperienceLevel(): 'beginner' | 'intermediate' | 'advanced' | 'expert' {
    const { patternsViewed, patternsTestedCount, categoriesExplored } = this.sessionData;
    
    if (patternsViewed > 50 && patternsTestedCount > 20) return 'expert';
    if (patternsViewed > 20 && categoriesExplored.size > 5) return 'advanced';
    if (patternsViewed > 10) return 'intermediate';
    
    return 'beginner';
  }

  private checkMilestones(): void {
    const { patternsViewed, patternsTestedCount, categoriesExplored, searchQueries } = this.sessionData;

    if (patternsViewed === 1) {
      ga4Analytics.trackMilestone('first_pattern', 1);
    }

    if (patternsTestedCount === 1) {
      ga4Analytics.trackMilestone('first_test', 1);
    }

    if (patternsViewed === 50) {
      ga4Analytics.trackMilestone('power_user', patternsViewed);
    }

    if (categoriesExplored.size === 5) {
      ga4Analytics.trackMilestone('category_explorer', categoriesExplored.size);
    }

    if (searchQueries === 10) {
      ga4Analytics.trackMilestone('search_expert', searchQueries);
    }
  }
}

// Global analytics instance
export const regexAnalytics = new RegexAnalyticsTracker();

// Hook for React components
export function useRegexAnalytics(patternSlug?: string) {
  const getPatternData = () => {
    if (!patternSlug) return null;
    return regexAnalytics.getPatternAnalytics(patternSlug);
  };

  const isLiked = patternSlug ? regexAnalytics.isPatternLiked(patternSlug) : false;
  const isBookmarked = patternSlug ? regexAnalytics.isPatternBookmarked(patternSlug) : false;

  return {
    analytics: regexAnalytics,
    patternData: getPatternData(),
    isLiked,
    isBookmarked,
    userEngagement: regexAnalytics.getUserEngagement()
  };
}