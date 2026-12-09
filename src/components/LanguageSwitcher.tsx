import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language selector"
      dir="ltr"
      className={`inline-flex items-center rounded-full border border-[#B8923A]/45 bg-[#FAF5EC]/80 p-0.5 shrink-0 ${className}`}
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`px-2.5 py-1 rounded-full text-[11px] font-medium tracking-wider transition-colors whitespace-nowrap shrink-0 ${
          lang === 'en'
            ? 'bg-[#0B0B0B] text-[#E3C569]'
            : 'text-[#6B6258] hover:text-[#0B0B0B]'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('ur')}
        aria-pressed={lang === 'ur'}
        className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 font-[family-name:var(--font-urdu)] leading-none ${
          lang === 'ur'
            ? 'bg-[#0B0B0B] text-[#E3C569]'
            : 'text-[#6B6258] hover:text-[#0B0B0B]'
        }`}
      >
        اردو
      </button>
    </div>
  );
}
