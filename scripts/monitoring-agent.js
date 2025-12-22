const fs = require('fs');
const path = require('path');
const { performance } = require('perf_hooks');

class MonitoringAgent {
  constructor() {
    this.contentDir = path.join(process.cwd(), 'content');
    this.metricsDir = path.join(this.contentDir, 'metrics');
    this.logsDir = path.join(this.contentDir, 'logs');
    
    // Ensure directories exist
    [this.metricsDir, this.logsDir].forEach(dir => {
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
    });

    this.metrics = {
      content: {
        patterns: 0,
        guides: 0,
        categories: {},
        languages: {},
        difficulties: {}
      },
      quality: {
        averageAccuracy: 0,
        validationScore: 0,
        duplicates: 0,
        errors: 0
      },
      performance: {
        buildTime: 0,
        deployTime: 0,
        validationTime: 0,
        lastUpdate: null
      },
      seo: {
        totalPages: 0,
        metaDescriptions: 0,
        keywords: 0,
        sitemap: false
      },
      analytics: {
        estimatedTraffic: 0,
        searchKeywords: [],
        popularPatterns: [],
        conversionFunnels: {}
      }
    };
  }

  log(message, level = 'info', category = 'general') {
    const timestamp = new Date().toISOString();
    const logEntry = {
      timestamp,
      level,
      category,
      message,
      metrics: this.getQuickMetrics()
    };

    console.log(`📊 [${level.toUpperCase()}] ${message}`);

    // Write to log file
    const logFile = path.join(this.logsDir, `${new Date().toISOString().split('T')[0]}.json`);
    let logs = [];
    
    if (fs.existsSync(logFile)) {
      try {
        logs = JSON.parse(fs.readFileSync(logFile, 'utf-8'));
      } catch (error) {
        logs = [];
      }
    }
    
    logs.push(logEntry);
    fs.writeFileSync(logFile, JSON.stringify(logs, null, 2));
  }

  async collectContentMetrics() {
    this.log('Collecting content metrics...', 'info', 'metrics');
    const startTime = performance.now();

    try {
      const files = fs.readdirSync(this.contentDir)
        .filter(file => file.endsWith('.json') && 
                !['index.json', 'validation-report.json', 'ultra-validation-report.json', 'health-report.json'].includes(file) &&
                !file.startsWith('metrics/') && !file.startsWith('logs/'));

      this.metrics.content.patterns = 0;
      this.metrics.content.guides = 0;
      this.metrics.content.categories = {};
      this.metrics.content.languages = {};
      this.metrics.content.difficulties = {};

      let totalAccuracy = 0;
      let accuracyCount = 0;

      for (const filename of files) {
        try {
          const filePath = path.join(this.contentDir, filename);
          const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

          if (filename.startsWith('guides-')) {
            this.metrics.content.guides++;
          } else {
            this.metrics.content.patterns++;

            // Collect category metrics
            if (data.category) {
              this.metrics.content.categories[data.category] = 
                (this.metrics.content.categories[data.category] || 0) + 1;
            }

            // Collect language metrics
            if (data.language) {
              this.metrics.content.languages[data.language] = 
                (this.metrics.content.languages[data.language] || 0) + 1;
            }

            // Collect difficulty metrics
            if (data.difficulty) {
              this.metrics.content.difficulties[data.difficulty] = 
                (this.metrics.content.difficulties[data.difficulty] || 0) + 1;
            }

            // Collect accuracy metrics
            if (data.accuracy && typeof data.accuracy === 'number') {
              totalAccuracy += data.accuracy;
              accuracyCount++;
            }
          }
        } catch (error) {
          this.metrics.quality.errors++;
        }
      }

      this.metrics.quality.averageAccuracy = accuracyCount > 0 ? (totalAccuracy / accuracyCount) : 0;
      this.metrics.performance.lastUpdate = new Date().toISOString();

      const endTime = performance.now();
      this.log(`Content metrics collected in ${(endTime - startTime).toFixed(2)}ms`, 'info', 'performance');

    } catch (error) {
      this.log(`Error collecting content metrics: ${error.message}`, 'error', 'metrics');
    }
  }

  async collectQualityMetrics() {
    this.log('Collecting quality metrics...', 'info', 'quality');

    try {
      // Check for validation reports
      const validationReportPath = path.join(this.contentDir, 'ultra-validation-report.json');
      if (fs.existsSync(validationReportPath)) {
        const report = JSON.parse(fs.readFileSync(validationReportPath, 'utf-8'));
        this.metrics.quality.validationScore = report.qualityScore || 0;
        this.metrics.quality.duplicates = report.rejections?.filter(r => r.includes('duplicate')).length || 0;
        this.metrics.quality.errors = report.errors?.length || 0;
      }

      // Check for health report
      const healthReportPath = path.join(this.contentDir, 'health-report.json');
      if (fs.existsSync(healthReportPath)) {
        const health = JSON.parse(fs.readFileSync(healthReportPath, 'utf-8'));
        this.metrics.quality.validationScore = health.healthScore || this.metrics.quality.validationScore;
      }

    } catch (error) {
      this.log(`Error collecting quality metrics: ${error.message}`, 'error', 'quality');
    }
  }

  async collectPerformanceMetrics() {
    this.log('Collecting performance metrics...', 'info', 'performance');

    try {
      // Check build output size
      const outDir = path.join(process.cwd(), 'out');
      if (fs.existsSync(outDir)) {
        const buildStats = this.calculateDirectorySize(outDir);
        this.metrics.performance.buildSize = buildStats.size;
        this.metrics.seo.totalPages = buildStats.htmlFiles;
      }

      // Check for deployment stats
      const deployStatsPath = path.join(process.cwd(), 'deployment-stats.json');
      if (fs.existsSync(deployStatsPath)) {
        const stats = JSON.parse(fs.readFileSync(deployStatsPath, 'utf-8'));
        this.metrics.performance.buildTime = stats.build_time;
        this.metrics.performance.deployTime = stats.deploy_time;
      }

    } catch (error) {
      this.log(`Error collecting performance metrics: ${error.message}`, 'error', 'performance');
    }
  }

  async collectSEOMetrics() {
    this.log('Collecting SEO metrics...', 'info', 'seo');

    try {
      let metaDescriptionCount = 0;
      let keywordCount = 0;

      const files = fs.readdirSync(this.contentDir)
        .filter(file => file.endsWith('.json') && !file.startsWith('guides-') && 
                !['index.json', 'validation-report.json', 'ultra-validation-report.json', 'health-report.json'].includes(file));

      for (const filename of files) {
        try {
          const filePath = path.join(this.contentDir, filename);
          const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

          if (data.metaDescription && data.metaDescription.length >= 120) {
            metaDescriptionCount++;
          }

          if (data.keywords && Array.isArray(data.keywords) && data.keywords.length >= 5) {
            keywordCount++;
          }
        } catch (error) {
          // Skip invalid files
        }
      }

      this.metrics.seo.metaDescriptions = metaDescriptionCount;
      this.metrics.seo.keywords = keywordCount;

      // Check for sitemap
      const sitemapPath = path.join(process.cwd(), 'out', 'sitemap.xml');
      this.metrics.seo.sitemap = fs.existsSync(sitemapPath);

    } catch (error) {
      this.log(`Error collecting SEO metrics: ${error.message}`, 'error', 'seo');
    }
  }

  async generateAnalytics() {
    this.log('Generating analytics insights...', 'info', 'analytics');

    try {
      // Estimate traffic based on pattern count and quality
      const baseTrafficPerPattern = 100; // Monthly visits per pattern
      this.metrics.analytics.estimatedTraffic = 
        this.metrics.content.patterns * baseTrafficPerPattern * 
        (this.metrics.quality.averageAccuracy / 100);

      // Generate popular categories
      const sortedCategories = Object.entries(this.metrics.content.categories)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 5);

      this.metrics.analytics.popularCategories = sortedCategories.map(([category, count]) => ({
        category,
        count,
        percentage: ((count / this.metrics.content.patterns) * 100).toFixed(1)
      }));

      // Generate language distribution
      this.metrics.analytics.languageDistribution = Object.entries(this.metrics.content.languages)
        .map(([language, count]) => ({
          language,
          count,
          percentage: ((count / this.metrics.content.patterns) * 100).toFixed(1)
        }))
        .sort((a, b) => b.count - a.count);

    } catch (error) {
      this.log(`Error generating analytics: ${error.message}`, 'error', 'analytics');
    }
  }

  calculateDirectorySize(dirPath) {
    let totalSize = 0;
    let htmlFiles = 0;

    function calculateSize(currentPath) {
      const stats = fs.statSync(currentPath);
      
      if (stats.isFile()) {
        totalSize += stats.size;
        if (currentPath.endsWith('.html')) {
          htmlFiles++;
        }
      } else if (stats.isDirectory()) {
        const files = fs.readdirSync(currentPath);
        files.forEach(file => {
          calculateSize(path.join(currentPath, file));
        });
      }
    }

    try {
      calculateSize(dirPath);
    } catch (error) {
      // Directory doesn't exist or permission error
    }

    return {
      size: totalSize,
      sizeFormatted: this.formatBytes(totalSize),
      htmlFiles
    };
  }

  formatBytes(bytes, decimals = 2) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  }

  getQuickMetrics() {
    return {
      patterns: this.metrics.content.patterns,
      guides: this.metrics.content.guides,
      quality: this.metrics.quality.averageAccuracy,
      validation: this.metrics.quality.validationScore
    };
  }

  generateAlerts() {
    const alerts = [];

    // Quality alerts
    if (this.metrics.quality.averageAccuracy < 90) {
      alerts.push({
        level: 'warning',
        category: 'quality',
        message: `Average pattern accuracy is ${this.metrics.quality.averageAccuracy.toFixed(1)}% (target: 90%+)`
      });
    }

    if (this.metrics.quality.errors > 50) {
      alerts.push({
        level: 'error',
        category: 'quality',
        message: `High number of validation errors: ${this.metrics.quality.errors}`
      });
    }

    // Content alerts
    if (this.metrics.content.patterns < 5000) {
      alerts.push({
        level: 'info',
        category: 'content',
        message: `Pattern count is ${this.metrics.content.patterns} (target: 10,000+)`
      });
    }

    // SEO alerts
    const seoCompleteness = (this.metrics.seo.metaDescriptions / this.metrics.content.patterns) * 100;
    if (seoCompleteness < 95) {
      alerts.push({
        level: 'warning',
        category: 'seo',
        message: `Only ${seoCompleteness.toFixed(1)}% of patterns have proper meta descriptions`
      });
    }

    return alerts;
  }

  async runFullMonitoring() {
    this.log('🚀 Starting comprehensive monitoring scan...', 'info', 'monitoring');
    const startTime = performance.now();

    try {
      await this.collectContentMetrics();
      await this.collectQualityMetrics();
      await this.collectPerformanceMetrics();
      await this.collectSEOMetrics();
      await this.generateAnalytics();

      const alerts = this.generateAlerts();
      
      // Generate comprehensive report
      const report = {
        timestamp: new Date().toISOString(),
        metrics: this.metrics,
        alerts,
        summary: {
          totalPatterns: this.metrics.content.patterns,
          totalGuides: this.metrics.content.guides,
          qualityScore: this.metrics.quality.validationScore,
          averageAccuracy: this.metrics.quality.averageAccuracy,
          estimatedTraffic: this.metrics.analytics.estimatedTraffic,
          buildSize: this.metrics.performance.buildSize
        }
      };

      // Save metrics
      const metricsFile = path.join(this.metricsDir, `monitoring-${new Date().toISOString().split('T')[0]}.json`);
      fs.writeFileSync(metricsFile, JSON.stringify(report, null, 2));

      // Save latest metrics
      fs.writeFileSync(path.join(this.metricsDir, 'latest.json'), JSON.stringify(report, null, 2));

      const endTime = performance.now();
      const duration = ((endTime - startTime) / 1000).toFixed(2);

      this.log(`✅ Monitoring scan complete in ${duration}s`, 'info', 'monitoring');
      this.displaySummary(report);
      
      if (alerts.length > 0) {
        this.displayAlerts(alerts);
      }

      return report;

    } catch (error) {
      this.log(`❌ Monitoring scan failed: ${error.message}`, 'error', 'monitoring');
      throw error;
    }
  }

  displaySummary(report) {
    console.log('\n📊 MONITORING SUMMARY');
    console.log('='.repeat(50));
    console.log(`📄 Total Patterns: ${report.summary.totalPatterns.toLocaleString()}`);
    console.log(`📚 Total Guides: ${report.summary.totalGuides}`);
    console.log(`🏆 Quality Score: ${report.summary.qualityScore}%`);
    console.log(`📈 Avg Accuracy: ${report.summary.averageAccuracy.toFixed(1)}%`);
    console.log(`🔍 Est. Monthly Traffic: ${report.summary.estimatedTraffic.toLocaleString()} visits`);
    console.log(`💾 Build Size: ${this.formatBytes(report.summary.buildSize)}`);

    console.log('\n🌟 TOP CATEGORIES:');
    report.metrics.analytics.popularCategories?.forEach((cat, i) => {
      console.log(`  ${i + 1}. ${cat.category}: ${cat.count} patterns (${cat.percentage}%)`);
    });

    console.log('\n💻 LANGUAGE DISTRIBUTION:');
    report.metrics.analytics.languageDistribution?.slice(0, 5).forEach((lang, i) => {
      console.log(`  ${i + 1}. ${lang.language}: ${lang.count} patterns (${lang.percentage}%)`);
    });
  }

  displayAlerts(alerts) {
    console.log('\n🚨 ALERTS & RECOMMENDATIONS');
    console.log('='.repeat(50));
    
    const grouped = alerts.reduce((acc, alert) => {
      acc[alert.level] = acc[alert.level] || [];
      acc[alert.level].push(alert);
      return acc;
    }, {});

    ['error', 'warning', 'info'].forEach(level => {
      if (grouped[level]) {
        const emoji = level === 'error' ? '❌' : level === 'warning' ? '⚠️' : 'ℹ️';
        console.log(`\n${emoji} ${level.toUpperCase()}:`);
        grouped[level].forEach(alert => {
          console.log(`  • ${alert.message}`);
        });
      }
    });
  }

  // Continuous monitoring mode
  async startContinuousMonitoring(intervalMinutes = 30) {
    this.log(`🔄 Starting continuous monitoring (every ${intervalMinutes} minutes)...`, 'info', 'monitoring');

    const runMonitoring = async () => {
      try {
        await this.runFullMonitoring();
      } catch (error) {
        this.log(`Continuous monitoring error: ${error.message}`, 'error', 'monitoring');
      }
    };

    // Run immediately
    await runMonitoring();

    // Set up interval
    setInterval(runMonitoring, intervalMinutes * 60 * 1000);
  }
}

module.exports = MonitoringAgent;

// CLI Interface
if (require.main === module) {
  const monitor = new MonitoringAgent();
  
  const command = process.argv[2];
  
  switch (command) {
    case 'run':
      monitor.runFullMonitoring().catch(console.error);
      break;
    case 'continuous':
      const interval = parseInt(process.argv[3]) || 30;
      monitor.startContinuousMonitoring(interval).catch(console.error);
      break;
    case 'content':
      monitor.collectContentMetrics().then(() => {
        console.log('Content metrics collected');
      }).catch(console.error);
      break;
    default:
      console.log('RegexLibrary Monitoring Agent');
      console.log('Commands:');
      console.log('  run                    - Run full monitoring scan');
      console.log('  continuous [minutes]   - Start continuous monitoring');
      console.log('  content               - Collect content metrics only');
      console.log('\nExample: node monitoring-agent.js run');
  }
}