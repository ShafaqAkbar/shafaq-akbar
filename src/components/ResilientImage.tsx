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
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1D1333] via-[#140D24] to-[#0A0612] border border-[#D946EF]/25 text-[#A89BBF] select-none ${className}`}
      >
        <Layers className="w-6 h-6 mb-2 opacity-60" strokeWidth={1.5} />
        {(fallbackLabel || alt) && (
          <span className="text-xs uppercase tracking-widest px-4 text-center line-clamp-2">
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
