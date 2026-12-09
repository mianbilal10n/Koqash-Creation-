import React, { useId } from 'react';
import { BUSINESS_CONFIG } from '../config/businessConfig';

interface KoqashLogoProps {
  variant?: 'navbar' | 'hero' | 'footer';
  tone?: 'dark-text' | 'light-text';
  shimmer?: boolean;
  className?: string;
}

/**
 * Reusable Koqash Creations Brand Emblem & Wordmark.
 * Visual reference: Black circular emblem, hand-painted gold brush ring,
 * flowing gold script "kc" with long swash tail, "Koqash Creations" wordmark,
 * and "DECOR · FLORALS · GIFTS" tagline.
 */
export function KoqashLogo({
  variant = 'navbar',
  tone = 'dark-text',
  shimmer = false,
  className = '',
}: KoqashLogoProps) {
  const uid = useId().replace(/:/g, '');
  const gradId = `kc-gold-${uid}`;
  const ringGradId = `kc-ring-${uid}`;

  const emblemSize =
    variant === 'footer' ? 'w-20 h-20' : variant === 'hero' ? 'w-16 h-16' : 'w-10 h-10';

  const wordmarkColor = tone === 'light-text' ? 'text-[#FAF5EC]' : 'text-[#0B0B0B]';
  const taglineColor = tone === 'light-text' ? 'text-[#E8D5A8]' : 'text-[#6B6258]';

  return (
    <span
      className={`inline-flex items-center gap-3 shrink-0 select-none ${
        variant === 'footer' ? 'flex-col text-center gap-4' : ''
      } ${className}`}
      dir="ltr"
    >
      {/* Black Circular Emblem with Hand-Painted Gold Brush Ring & Flowing "kc" Script */}
      <span
        className={`relative inline-flex items-center justify-center rounded-full bg-[#0B0B0B] shadow-[0_4px_20px_rgba(11,11,11,0.28)] shrink-0 ${emblemSize}`}
        aria-hidden="true"
      >
        {shimmer && (
          <span className="pointer-events-none absolute -inset-1 rounded-full bg-[radial-gradient(circle,rgba(227,197,105,0.28)_0%,transparent_70%)] blur-sm" />
        )}
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <defs>
            <linearGradient id={gradId} x1="10%" y1="10%" x2="90%" y2="90%">
              <stop offset="0%" stopColor="#8A6B1F" />
              <stop offset="35%" stopColor="#E3C569" />
              <stop offset="68%" stopColor="#B8923A" />
              <stop offset="100%" stopColor="#E3C569" />
            </linearGradient>
            <linearGradient id={ringGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E3C569" />
              <stop offset="45%" stopColor="#8A6B1F" />
              <stop offset="75%" stopColor="#E3C569" />
              <stop offset="100%" stopColor="#B8923A" />
            </linearGradient>
          </defs>

          {/* Deep Noir Disc */}
          <circle cx="60" cy="60" r="57" fill="#0B0B0B" />

          {/* Hand-painted layered gold brush rings */}
          <path
            d="M 60 6 C 92 6, 114 29, 114 60 C 114 91, 90 114, 59 114 C 28 114, 6 91, 6 60 C 6 29, 30 7, 60 6"
            fill="none"
            stroke={`url(#${ringGradId})`}
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.95"
          />
          <path
            d="M 63 9 C 91 10, 111 32, 110 61 C 109 89, 87 110, 58 110 C 31 110, 11 89, 10 61"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeDasharray="36 6 18 5 44 8"
            opacity="0.72"
          />

          {/* Flowing gold script "kc" with long elegant swash tail */}
          {/* 'k' ascender & loop */}
          <path
            d="M 33 73 C 36 57, 43 37, 46 28 C 47 24, 43 24, 41 29 C 38 38, 34 59, 32 74"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="3.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* 'k' bowl & diagonal kick */}
          <path
            d="M 37 58 C 43 50, 52 45, 55 48 C 57 51, 49 58, 42 59 C 48 61, 51 69, 56 71 C 60 73, 64 69, 67 64"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="2.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* 'c' curve */}
          <path
            d="M 85 52 C 80 46, 70 47, 66 56 C 62 65, 66 74, 76 74 C 82 74, 88 70, 92 64"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="3.1"
            strokeLinecap="round"
          />
          {/* Long elegant swash tail sweeping beneath kc */}
          <path
            d="M 22 83 C 38 91, 67 91, 88 80 C 95 76, 99 71, 95 68"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="2.1"
            strokeLinecap="round"
            opacity="0.92"
          />
        </svg>
      </span>

      {/* Wordmark & Optional Tagline */}
      {variant === 'navbar' ? (
        <span
          className={`font-[family-name:var(--font-display)] text-xl md:text-[22px] font-semibold tracking-tight whitespace-nowrap ${wordmarkColor}`}
        >
          {BUSINESS_CONFIG.businessName}
        </span>
      ) : variant === 'footer' ? (
        <span className="flex flex-col items-center gap-1.5">
          <span
            className={`font-[family-name:var(--font-script)] text-4xl md:text-5xl leading-none gold-foil-text ${
              shimmer ? 'gold-foil-shimmer' : ''
            }`}
          >
            {BUSINESS_CONFIG.businessName}
          </span>
          <span className={`text-[11px] uppercase tracking-[0.32em] font-medium ${taglineColor}`}>
            {BUSINESS_CONFIG.tagline}
          </span>
        </span>
      ) : (
        <span className="flex flex-col items-start">
          <span
            className={`font-[family-name:var(--font-script)] text-3xl leading-none gold-foil-text ${
              shimmer ? 'gold-foil-shimmer' : ''
            }`}
          >
            {BUSINESS_CONFIG.businessName}
          </span>
          <span className={`text-[10px] uppercase tracking-[0.28em] mt-1 ${taglineColor}`}>
            {BUSINESS_CONFIG.tagline}
          </span>
        </span>
      )}
    </span>
  );
}
