import { useEffect, useRef, useState } from 'react';
import { Layers } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

/**
 * Image wrapper with an animated skeleton shimmer while loading, smooth fade-in
 * on completion (instant for cached images), and a clean styled fallback on error.
 */
export function SafeImage({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  fallbackTitle,
  loading = 'lazy',
}: SafeImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Handle cached / already-complete images immediately so there is no flash
  useEffect(() => {
    setHasError(false);
    const el = imgRef.current;
    if (el && el.complete) {
      if (el.naturalWidth > 0) {
        setIsLoaded(true);
      } else {
        setIsLoaded(false);
      }
    } else {
      setIsLoaded(false);
    }
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#E6F7F1] text-[#101A2C] p-6 ${className}`}
      >
        <div className="w-12 h-12 rounded-2xl bg-white border border-[#C8EADF] flex items-center justify-center mb-3">
          <Layers className="w-5 h-5 text-[#0F7659]" aria-hidden="true" />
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
    <div
      className={`relative w-full h-full overflow-hidden bg-[#E6F7F1] ${wrapperClassName}`}
    >
      {/* Skeleton Shimmer Layer */}
      {!isLoaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 skeleton-shimmer flex items-center justify-center"
        >
          <img
            src="/assets/aistudio/image_d1cfaa44.png"
            alt=""
            className="w-9 h-9 object-contain opacity-25"
          />
        </div>
      )}

      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => {
          setIsLoaded(true);
          setHasError(true);
        }}
        className={`transition-opacity duration-500 ease-out ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
}
