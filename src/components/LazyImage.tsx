import React, { useState } from 'react';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

/**
 * Resilient image loader with blur-to-sharp reveal, no-referrer policy,
 * and styled Noir Gold Script CSS fallback container (Zero-Broken-Image Policy).
 */
export function LazyImage({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  priority = false,
  fallbackTitle,
}: LazyImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#0B0B0B] via-[#1B1712] to-[#2B2214] text-[#E8D5A8] p-6 text-center ${className}`}
      >
        <svg
          className="w-10 h-10 mb-3 text-[#B8923A] opacity-80"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="1.2" />
          <path
            d="M24 12 C27 18, 30 21, 36 24 C30 27, 27 30, 24 36 C21 30, 18 27, 12 24 C18 21, 21 18, 24 12 Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
        <span className="font-[family-name:var(--font-display)] text-lg tracking-wide text-[#E3C569]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={() => setErrored(true)}
      style={{ objectPosition }}
      className={`transition-[filter,opacity,transform] duration-700 ease-out ${
        loaded ? 'blur-0 opacity-100' : 'blur-md opacity-85'
      } ${className}`}
    />
  );
}
