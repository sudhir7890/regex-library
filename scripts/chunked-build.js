#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

class ChunkedBuilder {
  constructor() {
    this.contentDir = path.join(process.cwd(), 'content');
    this.chunkSize = 10000; // Build 10K patterns at a time
  }

  async buildInChunks() {
    console.log('🚀 Starting chunked build for full 38K+ pattern deployment...\n');
    
    // Read current index
    const indexPath = path.join(this.contentDir, 'index.json');
    const fullIndex = JSON.parse(fs.readFileSync(indexPath, 'utf-8'));
    const totalPatterns = fullIndex.items.length;
    
    console.log(`📊 Total patterns to build: ${totalPatterns.toLocaleString()}`);
    
    // Calculate chunks
    const chunks = Math.ceil(totalPatterns / this.chunkSize);
    console.log(`📦 Building in ${chunks} chunks of ${this.chunkSize} patterns each\n`);
    
    for (let i = 0; i < chunks; i++) {
      const start = i * this.chunkSize;
      const end = Math.min(start + this.chunkSize, totalPatterns);
      const chunkItems = fullIndex.items.slice(start, end);
      
      console.log(`🔨 Building chunk ${i + 1}/${chunks}: patterns ${start + 1}-${end} (${chunkItems.length} patterns)`);
      
      // Create temporary index for this chunk
      const chunkIndex = { items: chunkItems };
      fs.writeFileSync(indexPath, JSON.stringify(chunkIndex, null, 2));
      
      try {
        // Build this chunk
        execSync('npm run build', { stdio: 'inherit', timeout: 300000 }); // 5 min timeout
        console.log(`✅ Chunk ${i + 1} completed successfully\n`);
        
        // Check output size
        const { execSync: exec } = require('child_process');
        const pageCount = exec('find out -name "*.html" | wc -l').toString().trim();
        console.log(`📄 Total pages built so far: ${pageCount}\n`);
        
      } catch (error) {
        console.error(`❌ Chunk ${i + 1} failed:`, error.message);
        // Continue with next chunk
        continue;
      }
    }
    
    // Restore full index
    fs.writeFileSync(indexPath, JSON.stringify(fullIndex, null, 2));
    console.log('🎉 Chunked build complete! Full index restored.');
  }
}

// Run if called directly
if (require.main === module) {
  const builder = new ChunkedBuilder();
  builder.buildInChunks().catch(console.error);
}