/** @type {import('next').NextConfig} */
const nextConfig = {
    // Vercel ISR deployment - no static export needed
    trailingSlash: true,
    
    // Performance optimizations
    compress: true,
    swcMinify: true,
    poweredByHeader: false,
    
    // Transpile shared UI package
    transpilePackages: ['@devtools/ui'],
    
    // Enable image optimization for Vercel
    images: { 
      remotePatterns: [
        {
          protocol: 'https',
          hostname: '*.regexlibrary.io',
        },
        {
          protocol: 'https', 
          hostname: '*.vercel.app',
        }
      ]
    },
    
    // Experimental features for performance
    experimental: {
      optimizePackageImports: ['@devtools/ui', 'lucide-react'],
    },
    
    // Bundle analysis (run with ANALYZE=true npm run build)
    ...(process.env.ANALYZE === 'true' && {
      webpack: (config) => {
        const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
        config.plugins.push(
          new BundleAnalyzerPlugin({
            analyzerMode: 'static',
            openAnalyzer: false,
          })
        );
        return config;
      },
    }),
    
    // Redirects for SEO (now works with Vercel deployment)
    async redirects() {
      return [
        {
          source: '/patterns',
          destination: '/',
          permanent: true,
        },
      ];
    },
  };
  
  module.exports = nextConfig;