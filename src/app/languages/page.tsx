import Link from 'next/link';

export const metadata = {
  title: 'Programming Languages - RegexLibrary',
  description: 'Regex pattern implementations for JavaScript, Python, Java, PHP, C#, Go, and more programming languages.',
};

export default function LanguagesPage() {
  const languages = [
    { name: 'JavaScript', count: 15000, icon: '🟨' },
    { name: 'Python', count: 12000, icon: '🐍' },
    { name: 'Java', count: 8000, icon: '☕' },
    { name: 'PHP', count: 6000, icon: '🐘' },
    { name: 'C#', count: 5000, icon: '🔷' },
    { name: 'Go', count: 3000, icon: '🐹' },
    { name: 'Rust', count: 2500, icon: '🦀' },
    { name: 'Ruby', count: 2000, icon: '💎' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-6">Programming Languages</h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Regex pattern implementations across multiple programming languages with language-specific optimizations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {languages.map((language) => (
            <div key={language.name} className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 text-center">
              <div className="text-4xl mb-4">{language.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{language.name}</h3>
              <div className="text-sm text-gray-600 mb-3">
                {language.count.toLocaleString()} patterns
              </div>
            </div>
          ))}
        </div>

        <section className="mt-16 text-center">
          <h3 className="text-xl font-semibold mb-4">Missing Your Language?</h3>
          <p className="text-gray-600 mb-6">
            We're always looking to add support for more programming languages.
          </p>
          <Link 
            href="/patterns"
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700"
          >
            Browse All Patterns
          </Link>
        </section>
      </div>
    </div>
  );
}