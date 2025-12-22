// Quick test of FAQ generation functionality
const { generateEnhancedFAQ } = require('./src/lib/faq-generator');

// Test pattern data
const testPattern = {
  slug: 'email-validation-javascript',
  title: 'Email Validation Javascript',
  category: 'email',
  language: 'javascript',
  difficulty: 'intermediate',
  useCase: 'form-validation',
  pattern: '/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/',
  accuracy: 95,
  testCount: 1500,
  performance: { speed: 'fast', complexity: 'O(n)' },
  testCases: {
    passing: ['user@example.com', 'test@domain.org'],
    failing: ['invalid@', 'not-email']
  },
  tags: ['email', 'validation', 'regex']
};

console.log('Testing FAQ Generation...');
try {
  const faq = generateEnhancedFAQ('email-validation-javascript', testPattern);
  
  console.log('\n✅ Generated FAQ Items:', faq.items.length);
  faq.items.forEach((item, index) => {
    console.log(`\n${index + 1}. ${item.question}`);
    console.log(`   Category: ${item.category}`);
    console.log(`   Answer: ${item.answer.substring(0, 100)}...`);
  });

  console.log('\n✅ Schema.org Structure Generated');
  console.log('Schema Type:', faq.schemaOrg['@type']);
  console.log('FAQ Count:', faq.schemaOrg.mainEntity.length);
  
  console.log('\n🎉 FAQ Generation Test Passed!');
} catch (error) {
  console.error('❌ FAQ Generation Failed:', error.message);
}