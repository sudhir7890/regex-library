const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

class ContinuousValidator {
  constructor() {
    this.contentDir = path.join(process.cwd(), 'content');
    this.watchMode = false;
    this.validationInterval = null;
    this.lastValidation = null;
  }

  log(message, type = 'info') {
    const timestamp = new Date().toISOString();
    const prefix = type === 'error' ? '❌' : type === 'fix' ? '🔧' : type === 'success' ? '✅' : type === 'watch' ? '👀' : 'ℹ️';
    console.log(`${prefix} [${timestamp}] ${message}`);
  }

  async runFullValidation() {
    this.log('Starting scheduled validation...', 'watch');
    
    return new Promise((resolve, reject) => {
      exec('node scripts/validator-agent.js all', { cwd: process.cwd() }, (error, stdout, stderr) => {
        if (error) {
          this.log(`Validation failed: ${error.message}`, 'error');
          reject(error);
          return;
        }
        
        // Parse results from stdout
        const lines = stdout.split('\n');
        const successLine = lines.find(line => line.includes('Success rate:'));
        
        if (successLine) {
          const successRate = successLine.match(/(\d+\.\d+)%/)?.[1];
          this.log(`Validation complete! Success rate: ${successRate}%`, 'success');
          this.lastValidation = new Date().toISOString();
        }
        
        resolve(stdout);
      });
    });
  }

  async watchContentChanges() {
    this.log('Starting file watcher for content directory...', 'watch');
    this.watchMode = true;

    // Watch for file changes
    fs.watch(this.contentDir, { recursive: false }, async (eventType, filename) => {
      if (filename && filename.endsWith('.json') && filename !== 'index.json' && !filename.startsWith('guides-')) {
        this.log(`File changed: ${filename} (${eventType})`, 'watch');
        
        // Validate the specific file
        try {
          const result = await this.validateSingleFile(filename);
          if (result.fixed) {
            this.log(`Auto-fixed issues in ${filename}`, 'fix');
            this.rebuildIfNeeded();
          }
        } catch (error) {
          this.log(`Failed to validate ${filename}: ${error.message}`, 'error');
        }
      }
    });

    this.log('File watcher active. Press Ctrl+C to stop.', 'watch');
  }

  async validateSingleFile(filename) {
    const RegexLibraryValidator = require('./validator-agent.js');
    const validator = new RegexLibraryValidator();
    return await validator.validateSingle(filename);
  }

  async rebuildIfNeeded() {
    // Check if we should trigger a rebuild
    const now = Date.now();
    const lastRebuild = this.lastRebuild || 0;
    
    // Only rebuild if it's been more than 5 minutes since last rebuild
    if (now - lastRebuild > 5 * 60 * 1000) {
      this.log('Triggering rebuild due to content changes...', 'watch');
      this.lastRebuild = now;
      
      exec('npm run build', { cwd: process.cwd() }, (error, stdout, stderr) => {
        if (error) {
          this.log(`Build failed: ${error.message}`, 'error');
        } else {
          this.log('Build completed successfully!', 'success');
        }
      });
    }
  }

  startScheduledValidation(intervalMinutes = 60) {
    this.log(`Starting scheduled validation every ${intervalMinutes} minutes...`, 'watch');
    
    this.validationInterval = setInterval(async () => {
      try {
        await this.runFullValidation();
      } catch (error) {
        this.log(`Scheduled validation failed: ${error.message}`, 'error');
      }
    }, intervalMinutes * 60 * 1000);
  }

  stopScheduledValidation() {
    if (this.validationInterval) {
      clearInterval(this.validationInterval);
      this.validationInterval = null;
      this.log('Stopped scheduled validation', 'watch');
    }
  }

  async generateHealthReport() {
    this.log('Generating health report...', 'info');
    
    const reportPath = path.join(this.contentDir, 'validation-report.json');
    
    if (!fs.existsSync(reportPath)) {
      this.log('No validation report found. Running validation...', 'info');
      await this.runFullValidation();
    }
    
    const report = JSON.parse(fs.readFileSync(reportPath, 'utf-8'));
    
    const health = {
      timestamp: new Date().toISOString(),
      lastValidation: this.lastValidation,
      totalFiles: report.stats.totalFiles,
      healthScore: ((report.stats.validFiles + report.stats.fixedFiles) / report.stats.totalFiles * 100).toFixed(1),
      issues: {
        totalErrors: report.errors.length,
        fixedIssues: report.fixes.length,
        commonIssues: this.analyzeCommonIssues(report.fixes)
      },
      recommendations: this.generateRecommendations(report)
    };

    const healthPath = path.join(this.contentDir, 'health-report.json');
    fs.writeFileSync(healthPath, JSON.stringify(health, null, 2));
    
    this.log('Health report saved to health-report.json', 'success');
    this.displayHealthSummary(health);
    
    return health;
  }

  analyzeCommonIssues(fixes) {
    const issueCount = {};
    
    fixes.forEach(fix => {
      const issueType = fix.split(':')[1].split('-')[1].trim();
      issueCount[issueType] = (issueCount[issueType] || 0) + 1;
    });
    
    return Object.entries(issueCount)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5)
      .map(([issue, count]) => ({ issue, count }));
  }

  generateRecommendations(report) {
    const recommendations = [];
    
    if (report.stats.errorFiles > 0) {
      recommendations.push('Run validator again to address remaining data quality issues');
    }
    
    const commonIssues = this.analyzeCommonIssues(report.fixes);
    commonIssues.forEach(({ issue, count }) => {
      if (count > 10) {
        recommendations.push(`Consider improving ${issue} validation in content generation scripts`);
      }
    });
    
    if (report.stats.fixedFiles > 50) {
      recommendations.push('High number of fixes applied - review content generation process');
    }
    
    return recommendations;
  }

  displayHealthSummary(health) {
    this.log('\n🏥 CONTENT HEALTH SUMMARY', 'success');
    this.log('='.repeat(50));
    this.log(`Total files: ${health.totalFiles}`);
    this.log(`Health score: ${health.healthScore}%`);
    this.log(`Total errors: ${health.issues.totalErrors}`);
    this.log(`Fixed issues: ${health.issues.fixedIssues}`);
    
    if (health.issues.commonIssues.length > 0) {
      this.log('\nMost common issues:');
      health.issues.commonIssues.forEach(({ issue, count }) => {
        this.log(`  ${issue}: ${count} occurrences`);
      });
    }
    
    if (health.recommendations.length > 0) {
      this.log('\nRecommendations:');
      health.recommendations.forEach(rec => {
        this.log(`  • ${rec}`);
      });
    }
  }

  stop() {
    this.stopScheduledValidation();
    this.watchMode = false;
    this.log('Continuous validator stopped', 'info');
  }
}

// CLI Interface
if (require.main === module) {
  const validator = new ContinuousValidator();
  
  const args = process.argv.slice(2);
  const command = args[0];
  
  switch (command) {
    case 'watch':
      validator.watchContentChanges().catch(console.error);
      break;
      
    case 'schedule':
      const interval = parseInt(args[1]) || 60;
      validator.startScheduledValidation(interval);
      
      // Keep process alive
      process.on('SIGINT', () => {
        validator.stop();
        process.exit(0);
      });
      break;
      
    case 'health':
      validator.generateHealthReport().catch(console.error);
      break;
      
    case 'run':
      validator.runFullValidation().catch(console.error);
      break;
      
    case 'full':
      // Watch + scheduled + health reporting
      validator.watchContentChanges();
      validator.startScheduledValidation(60);
      setInterval(() => {
        validator.generateHealthReport();
      }, 30 * 60 * 1000); // Health report every 30 minutes
      
      process.on('SIGINT', () => {
        validator.stop();
        process.exit(0);
      });
      break;
      
    default:
      console.log('Continuous RegEx Library Validator');
      console.log('Commands:');
      console.log('  watch                    - Watch for file changes and auto-validate');
      console.log('  schedule [minutes]       - Run validation every N minutes (default: 60)');
      console.log('  health                   - Generate health report');
      console.log('  run                      - Run single validation');
      console.log('  full                     - Enable all monitoring (watch + schedule + health)');
      console.log('\nExamples:');
      console.log('  node continuous-validator.js watch');
      console.log('  node continuous-validator.js schedule 30');
      console.log('  node continuous-validator.js full');
  }
}

module.exports = ContinuousValidator;