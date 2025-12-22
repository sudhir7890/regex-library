interface AffiliateBlockProps {
  title: string;
  description: string;
  link: string;
  partner: string;
  className?: string;
}

export function AffiliateBlock({
  title,
  description,
  link,
  partner,
  className = ''
}: AffiliateBlockProps) {
  return (
    <div className={`bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200 rounded-lg ${className}`}>
      <div className="p-6 pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg">💼</span>
            <div>
              <h3 className="font-semibold text-gray-900">{title}</h3>
              <p className="text-sm text-gray-600 mt-1">{description}</p>
            </div>
          </div>
          <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-blue-100 text-blue-800">
            Partner
          </span>
        </div>
      </div>
      
      <div className="px-6 pb-6">
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors"
        >
          Learn More
          <span className="ml-2">→</span>
        </a>
        
        <div className="mt-3 text-xs text-gray-500">
          Partnership with {partner}
        </div>
      </div>
    </div>
  );
}