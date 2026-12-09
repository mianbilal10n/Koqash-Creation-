import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Instagram } from 'lucide-react';
import { BUSINESS_CONFIG, INSTAGRAM_TILES } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { LazyImage } from './LazyImage';

export function InstagramSection() {
  const { t, lang } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  // Hide entire section if Instagram handle is empty
  if (!BUSINESS_CONFIG.instagramUsername.trim()) {
    return null;
  }

  return (
    <section
      id="instagram"
      className="relative bg-[#0B0B0B] text-[#FAF5EC] py-20 md:py-28 border-b border-[#B8923A]/20"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#E3C569] mb-3">
              {t.instagram.kicker}
            </p>
            <h2
              className={`font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-medium text-[#FAF5EC] [text-wrap:balance] ${
                lang === 'ur' ? 'font-[family-name:var(--font-urdu)] leading-[1.65]' : ''
              }`}
            >
              {t.instagram.heading}
            </h2>
            <p className="text-sm text-[#E8D5A8]/75 mt-2">{t.instagram.subtitle}</p>
          </div>

          <a
            href={BUSINESS_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#8A6B1F] via-[#E3C569] to-[#B8923A] px-6 py-3 text-xs sm:text-sm font-semibold text-[#0B0B0B] shadow-[0_8px_24px_rgba(184,146,58,0.24)] hover:brightness-105 transition-all whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.instagram.followBtn}</span>
          </a>
        </div>

        {/* Editable Instagram Tile Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {INSTAGRAM_TILES.map((tile, idx) => {
            const caption = lang === 'ur' ? tile.captionUr : tile.captionEn;
            return (
              <motion.a
                key={tile.id}
                href={BUSINESS_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="view"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group relative aspect-[3/4] rounded-2xl overflow-hidden border border-[#B8923A]/30 bg-[#141311]"
              >
                <LazyImage
                  src={tile.image}
                  alt={tile.altEn}
                  objectPosition={tile.objectPosition}
                  fallbackTitle={caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/85 via-[#0B0B0B]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <span className="text-xs font-medium text-[#E3C569] leading-snug">
                    {caption}
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
