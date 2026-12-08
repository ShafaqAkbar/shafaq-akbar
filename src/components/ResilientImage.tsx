import { useEffect, useState, type ImgHTMLAttributes } from 'react';
import { Layers } from 'lucide-react';

interface ResilientImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
}

export function ResilientImage({
  fallbackLabel,
  className = '',
  alt = '',
  onError,
  ...rest
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [rest.src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel || 'Portfolio media'}
        className={`flex flex-col items-center justify-center bg-[#1A1815] border border-[#F5F2EB]/15 text-[#A8A298] select-none ${className}`}
      >
        <Layers className="w-5 h-5 mb-2 opacity-60" strokeWidth={1.5} />
        {(fallbackLabel || alt) && (
          <span className="text-xs tracking-wide px-4 text-center line-clamp-2">
            {fallbackLabel || alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
      onError={(e) => {
        setHasError(true);
        onError?.(e);
      }}
      {...rest}
    />
  );
}
