import { useEffect, useRef, useState } from 'react';

interface MenuImageProps {
  src: string | null;
  alt: string;
  itemName: string;
  categoryLabel: string;
  aspectClass?: string;
  eager?: boolean;
  tone?: 'light' | 'dark';
}

export default function MenuImage({
  src,
  alt,
  itemName,
  categoryLabel,
  aspectClass = 'aspect-[4/3]',
  eager = true,
  tone = 'light',
}: MenuImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setHasError(false);
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true);
    } else {
      setIsLoaded(false);
    }
  }, [src]);

  const isDark = tone === 'dark';
  const showImage = Boolean(src && !hasError);

  return (
    <div
      className={`relative w-full overflow-hidden ${aspectClass} ${
        isDark ? 'bg-pandan-mid text-porcelain' : 'bg-sage-mist text-pandan-deep'
      }`}
    >
      {/* Geometric BarQ placeholder sits underneath while loading or as fallback */}
      <div
        className="flex h-full w-full flex-col justify-between p-4"
        aria-hidden={showImage && isLoaded ? 'true' : undefined}
        aria-label={!showImage ? alt : undefined}
      >
        <div className="flex items-center justify-end">
          <span
            className={`text-[11px] font-semibold tracking-wide uppercase ${
              isDark ? 'text-pandan-muted' : 'text-roast-muted'
            }`}
          >
            {categoryLabel}
          </span>
        </div>

        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0 space-y-1.5">
            <div
              className={`h-px w-10 ${
                isDark ? 'bg-jahe-brass/60' : 'bg-gula-aren/50'
              }`}
              aria-hidden="true"
            />
            <p className="font-display text-base font-bold leading-snug tracking-tight line-clamp-2">
              {itemName}
            </p>
            <p
              className={`text-xs ${
                isDark ? 'text-pandan-muted/80' : 'text-roast-muted'
              }`}
            >
              BarQ Kitchen &amp; Bar
            </p>
          </div>

          <span
            className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border ${
              isDark
                ? 'border-pandan-muted/30 bg-pandan-deep/60 text-jahe-brass'
                : 'border-pandan-deep/15 bg-porcelain text-pandan-deep'
            }`}
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
              <rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.75" />
              <path d="M8.5 12H15.5" stroke="#C25E24" strokeWidth="1.75" strokeLinecap="round" />
              <circle cx="16" cy="8" r="1.5" fill="currentColor" />
            </svg>
          </span>
        </div>
      </div>

      {showImage && (
        <img
          ref={imgRef}
          src={src!}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-out group-hover:scale-[1.03] ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
