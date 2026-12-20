import { useState } from 'react';
import { Layers } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EAF0FF] text-[#101A2C] p-6 ${className}`}
      >
        <div className="w-12 h-12 rounded-2xl bg-white border border-[#D4DFF7] flex items-center justify-center mb-3">
          <Layers className="w-5 h-5 text-[#3568F5]" aria-hidden="true" />
        </div>
        {fallbackTitle && (
          <span className="text-sm font-medium text-[#475467] text-center">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
