const fs = require('fs');
const path = require('path');

// Find all files with language mismatches
const contentDir = path.join(process.cwd(), 'content');
const files = fs.readdirSync(contentDir).filter(f => f.endsWith('.json') && f !== 'index.json' && !f.startsWith('guides-'));

let fixes = 0;
let mismatches = [];

files.forEach(filename => {
  try {
    const filePath = path.join(contentDir, filename);
    const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    
    // Check for language mismatches
    let needsFix = false;
    let correctLanguage = data.language;
    
    // Detect language from filename or title
    if (filename.includes('java') && !filename.includes('javascript') && data.language !== 'java') {
      correctLanguage = 'java';
      needsFix = true;
    } else if (filename.includes('python') && data.language !== 'python') {
      correctLanguage = 'python'; 
      needsFix = true;
    } else if (filename.includes('php') && data.language !== 'php') {
      correctLanguage = 'php';
      needsFix = true;
    } else if (filename.includes('csharp') && data.language !== 'csharp') {
      correctLanguage = 'csharp';
      needsFix = true;
    }
    
    // Also check title
    if (data.title) {
      if (data.title.toLowerCase().includes(' java ') && data.language !== 'java') {
        correctLanguage = 'java';
        needsFix = true;
      } else if (data.title.toLowerCase().includes(' python ') && data.language !== 'python') {
        correctLanguage = 'python';
        needsFix = true;
      } else if (data.title.toLowerCase().includes(' php ') && data.language !== 'php') {
        correctLanguage = 'php';
        needsFix = true;
      }
    }
    
    if (needsFix) {
      mismatches.push({ file: filename, current: data.language, correct: correctLanguage });
      
      // Fix the language
      data.language = correctLanguage;
      
      // Update code examples to match
      if (data.codeExamples && correctLanguage === 'java' && !data.codeExamples.java) {
        // Create Java example based on the pattern
        const pattern = data.pattern.replace(/^\/|\/[gimuy]*$/g, ''); // Remove regex delimiters
        data.codeExamples.java = `// ${data.title} - Java
import java.util.regex.Pattern;

public class RegexValidator {
    private static final Pattern pattern = Pattern.compile("${pattern}");
    
    public static boolean validate(String input) {
        if (input == null || input.trim().isEmpty()) {
            return false;
        }
        return pattern.matcher(input.trim()).find();
    }
    
    // Usage examples
    public static void main(String[] args) {
        System.out.println(validate("test-input")); // Check pattern match
    }
}`;
      }
      
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
      fixes++;
    }
  } catch (error) {
    console.log(`Error processing ${filename}: ${error.message}`);
  }
});

console.log(`Found ${mismatches.length} language mismatches:`);
mismatches.forEach(m => {
  console.log(`  ${m.file}: ${m.current} -> ${m.correct}`);
});
console.log(`Fixed ${fixes} files`);