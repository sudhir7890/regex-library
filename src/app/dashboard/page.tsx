import { AnalyticsDashboard } from '../../components/AnalyticsDashboard';

export const metadata = {
  title: 'Your Analytics Dashboard - RegexLibrary',
  description: 'Track your regex learning progress, bookmarked patterns, and usage statistics.',
};

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <AnalyticsDashboard />
      </div>
    </div>
  );
}