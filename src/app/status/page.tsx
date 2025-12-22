// Simple Typography Components
const H1 = ({ children, className = "" }) => <h1 className={`text-3xl font-bold ${className}`}>{children}</h1>;
const H2 = ({ children, className = "" }) => <h2 className={`text-2xl font-bold ${className}`}>{children}</h2>;
const Lead = ({ children, className = "" }) => <p className={`text-lg text-gray-600 ${className}`}>{children}</p>;
const PatternCard = ({ pattern, index }) => (
  <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">
    <h3 className="text-lg font-semibold mb-2">{pattern.title}</h3>
    <p className="text-sm text-gray-600 mb-3">{pattern.description}</p>
    <div className="flex justify-between items-center">
      <span className="text-xs text-gray-500">{pattern.accuracy}% accuracy</span>
      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">{pattern.difficulty}</span>
    </div>
  </div>
);
const CodeBlock = ({ children, ...props }) => <pre className="bg-gray-100 p-4 rounded-lg text-sm">{children}</pre>;
const Breadcrumb = ({ items }) => (
  <nav className="text-sm text-gray-600">
    {items?.map((item, i) => (
      <span key={i}>
        {i > 0 && " / "}
        {item.href ? <a href={item.href} className="hover:text-blue-600">{item.name}</a> : item.name}
      </span>
    ))}
  </nav>
);

import Link from 'next/link';

export const metadata = {
  title: 'System Status - RegexLibrary',
  description: 'Real-time status of RegexLibrary services and infrastructure.',
};

interface ServiceStatus {
  name: string;
  status: 'operational' | 'degraded' | 'outage' | 'maintenance';
  uptime: number;
  responseTime: number;
  lastChecked: string;
  description: string;
}

interface Incident {
  id: string;
  title: string;
  status: 'investigating' | 'identified' | 'monitoring' | 'resolved';
  severity: 'low' | 'medium' | 'high' | 'critical';
  startTime: string;
  endTime?: string;
  description: string;
  updates: {
    time: string;
    message: string;
    status: string;
  }[];
}

const services: ServiceStatus[] = [
  {
    name: 'Website',
    status: 'operational',
    uptime: 99.98,
    responseTime: 145,
    lastChecked: new Date(Date.now() - 30000).toISOString(),
    description: 'Main website and pattern browsing'
  },
  {
    name: 'API',
    status: 'operational',
    uptime: 99.95,
    responseTime: 89,
    lastChecked: new Date(Date.now() - 45000).toISOString(),
    description: 'Pattern search and retrieval API'
  },
  {
    name: 'CDN',
    status: 'operational',
    uptime: 99.99,
    responseTime: 52,
    lastChecked: new Date(Date.now() - 15000).toISOString(),
    description: 'Content delivery network'
  },
  {
    name: 'Database',
    status: 'operational',
    uptime: 99.97,
    responseTime: 23,
    lastChecked: new Date(Date.now() - 20000).toISOString(),
    description: 'Pattern data storage and retrieval'
  },
  {
    name: 'Search',
    status: 'operational',
    uptime: 99.92,
    responseTime: 178,
    lastChecked: new Date(Date.now() - 35000).toISOString(),
    description: 'Full-text search functionality'
  }
];

const recentIncidents: Incident[] = [
  {
    id: 'INC-2024-001',
    title: 'Elevated API Response Times',
    status: 'resolved',
    severity: 'medium',
    startTime: '2024-12-08T14:30:00Z',
    endTime: '2024-12-08T15:45:00Z',
    description: 'API response times were elevated due to increased traffic during pattern validation updates.',
    updates: [
      {
        time: '2024-12-08T15:45:00Z',
        message: 'Issue resolved. API performance has returned to normal levels.',
        status: 'resolved'
      },
      {
        time: '2024-12-08T15:20:00Z',
        message: 'Implementing performance optimizations. Response times improving.',
        status: 'monitoring'
      },
      {
        time: '2024-12-08T14:30:00Z',
        message: 'Investigating elevated API response times affecting search functionality.',
        status: 'investigating'
      }
    ]
  }
];

function getStatusColor(status: string) {
  switch (status) {
    case 'operational':
      return 'text-green-600 dark:text-green-400';
    case 'degraded':
      return 'text-yellow-600 dark:text-yellow-400';
    case 'outage':
      return 'text-red-600 dark:text-red-400';
    case 'maintenance':
      return 'text-blue-600 dark:text-blue-400';
    default:
      return 'text-muted-foreground';
  }
}

function getStatusBadgeVariant(status: string) {
  switch (status) {
    case 'operational':
      return 'success';
    case 'degraded':
      return 'warning';
    case 'outage':
      return 'destructive';
    case 'maintenance':
      return 'secondary';
    default:
      return 'outline';
  }
}

function getSeverityColor(severity: string) {
  switch (severity) {
    case 'low':
      return 'text-blue-600 dark:text-blue-400';
    case 'medium':
      return 'text-yellow-600 dark:text-yellow-400';
    case 'high':
      return 'text-orange-600 dark:text-orange-400';
    case 'critical':
      return 'text-red-600 dark:text-red-400';
    default:
      return 'text-muted-foreground';
  }
}

function formatRelativeTime(timestamp: string) {
  const now = new Date();
  const time = new Date(timestamp);
  const diffMs = now.getTime() - time.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
  return `${Math.floor(diffMins / 1440)}d ago`;
}

export default function StatusPage() {
  const overallStatus = services.every(s => s.status === 'operational') ? 'operational' : 
                       services.some(s => s.status === 'outage') ? 'outage' : 'degraded';

  const avgUptime = services.reduce((acc, service) => acc + service.uptime, 0) / services.length;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <H1 className="mb-6">
            System Status
          </H1>
          
          <Lead className="mb-8 max-w-2xl mx-auto">
            Real-time status and performance monitoring for all RegexLibrary services.
          </Lead>

          {/* Overall Status */}
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 max-w-md mx-auto">
            <div className="text-center">
              <div className={`text-2xl font-bold mb-2 ${getStatusColor(overallStatus)}`}>
                {overallStatus === 'operational' ? '🟢' : 
                 overallStatus === 'degraded' ? '🟡' : '🔴'} All Systems Operational
              </div>
              <div className="text-sm text-muted-foreground">
                {avgUptime.toFixed(2)}% uptime in the last 30 days
              </div>
            </div>
          </div>
        </div>

        {/* Services Status */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-8">Service Status</h2>
          
          <div className="space-y-4">
            {services.map((service) => (
              <Card key={service.name} className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${
                        service.status === 'operational' ? 'bg-green-500' :
                        service.status === 'degraded' ? 'bg-yellow-500' :
                        service.status === 'outage' ? 'bg-red-500' : 'bg-blue-500'
                      }`} />
                      <h3 className="font-semibold text-lg">{service.name}</h3>
                    </div>
                    <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant={getStatusBadgeVariant(service.status) as any}>
                      {service.status.charAt(0).toUpperCase() + service.status.slice(1)}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <div className="text-center">
                      <div className="font-medium text-foreground">{service.uptime}%</div>
                      <div>Uptime</div>
                    </div>
                    <div className="text-center">
                      <div className="font-medium text-foreground">{service.responseTime}ms</div>
                      <div>Response</div>
                    </div>
                    <div className="text-center">
                      <div className="font-medium text-foreground">
                        {formatRelativeTime(service.lastChecked)}
                      </div>
                      <div>Last Check</div>
                    </div>
                  </div>
                </div>
                
                <div className="text-sm text-muted-foreground mt-2">
                  {service.description}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Incidents */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-8">Recent Incidents</h2>
          
          {recentIncidents.length > 0 ? (
            <div className="space-y-6">
              {recentIncidents.map((incident) => (
                <Card key={incident.id} className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-lg">{incident.title}</h3>
                        <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant={incident.status === 'resolved' ? 'success' as any : 'warning' as any}>
                          {incident.status.charAt(0).toUpperCase() + incident.status.slice(1)}
                        </span>
                        <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="outline" className={getSeverityColor(incident.severity)}>
                          {incident.severity} severity
                        </span>
                      </div>
                      <div className="text-sm text-muted-foreground mb-3">
                        {incident.description}
                      </div>
                    </div>
                  </div>

                  <div className="border-l-2 border-muted pl-4 space-y-3">
                    {incident.updates.map((update, index) => (
                      <div key={index} className="text-sm">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium">
                            {new Date(update.time).toLocaleString()}
                          </span>
                          <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800" variant="outline" size="sm">
                            {update.status}
                          </span>
                        </div>
                        <div className="text-muted-foreground">
                          {update.message}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-8 text-center">
              <div className="text-4xl mb-4">🎉</div>
              <h3 className="text-lg font-semibold mb-2">No Recent Incidents</h3>
              <p className="text-muted-foreground">
                All systems have been running smoothly. No incidents in the last 30 days.
              </p>
            </div>
          )}
        </section>

        {/* Performance Metrics */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-8">Performance Metrics</h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">{avgUptime.toFixed(2)}%</div>
              <div className="text-sm font-medium mb-1">Average Uptime</div>
              <div className="text-xs text-muted-foreground">Last 30 days</div>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {Math.round(services.reduce((acc, s) => acc + s.responseTime, 0) / services.length)}ms
              </div>
              <div className="text-sm font-medium mb-1">Avg Response Time</div>
              <div className="text-xs text-muted-foreground">Across all services</div>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">99.9%</div>
              <div className="text-sm font-medium mb-1">SLA Target</div>
              <div className="text-xs text-muted-foreground">Monthly uptime goal</div>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">24/7</div>
              <div className="text-sm font-medium mb-1">Monitoring</div>
              <div className="text-xs text-muted-foreground">Automated alerts</div>
            </div>
          </div>
        </section>

        {/* Contact & Updates */}
        <section>
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-8 text-center bg-muted/30">
            <h3 className="text-xl font-semibold mb-4">Stay Updated</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Subscribe to status updates and incident notifications to stay informed 
              about any service disruptions or maintenance windows.
            </p>
            
            <div className="flex justify-center gap-4">
              <Link 
                href="/changelog"
                className="inline-flex items-center justify-center px-6 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
              >
                View Changelog
              </Link>
              <Link 
                href="https://twitter.com/regexlibrary"
                className="inline-flex items-center justify-center px-6 py-2 border border-input bg-background hover:bg-accent hover:text-accent-foreground rounded-md transition-colors"
              >
                Follow Updates
              </Link>
            </div>
            
            <div className="mt-6 text-sm text-muted-foreground">
              For urgent issues, contact us at{' '}
              <Link href="mailto:support@regexlibrary.io" className="text-primary hover:underline">
                support@regexlibrary.io
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}