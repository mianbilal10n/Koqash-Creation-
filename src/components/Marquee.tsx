import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export function Marquee() {
  const { t, lang } = useLanguage();
  const items = t.marquee;

  const renderTrack = (prefix: string) => (
    <div className="flex items-center gap-8 sm:gap-12 shrink-0 px-4 sm:px-6">
      {items.map((item, idx) => (
        <React.Fragment key={`${prefix}-${idx}`}>
          <span
            className={`whitespace-nowrap transition-colors ${
              lang === 'ur'
                ? 'font-[family-name:var(--font-urdu)] text-2xl sm:text-3xl text-[#E8D5A8]/85 hover:text-[#E3C569] leading-relaxed py-2'
                : 'font-[family-name:var(--font-display)] italic text-3xl sm:text-4xl lg:text-5xl tracking-wide marquee-outline'
            }`}
          >
            {item}
          </span>
          <span aria-hidden="true" className="text-[#B8923A] text-lg select-none">
            ✦
          </span>
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <section
      id="occasions-marquee"
      aria-label="Celebration occasions"
      className="relative w-full overflow-hidden bg-[#0B0B0B] border-y border-[#B8923A]/25 py-6 sm:py-8"
    >
      <div className="flex w-max animate-marquee-slow">
        {renderTrack('a')}
        {renderTrack('b')}
      </div>
    </section>
  );
}
