import React, { useRef } from 'react';
import { motion, MotionValue, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { BRAND_IMAGES } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { LazyImage } from './LazyImage';

function ScrollWord({
  word,
  progress,
  range,
  disabled,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  disabled: boolean;
}) {
  const opacity = useTransform(progress, range, [0.28, 1]);
  if (disabled) {
    return <span className="inline-block me-[0.26em] text-[#0B0B0B]">{word}</span>;
  }
  return (
    <motion.span style={{ opacity }} className="inline-block me-[0.26em] text-[#0B0B0B]">
      {word}
    </motion.span>
  );
}

export function BrandStatement() {
  const { t, lang, isRtl } = useLanguage();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'center 0.45'],
  });

  const words = t.brandStatement.paragraph.split(/\s+/);

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative bg-[#FAF5EC] text-[#0B0B0B] py-20 md:py-28 border-b border-[#E6DDCB] overflow-hidden"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Typography Column */}
          <div className="lg:col-span-7 relative">
            <p className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#8A6B1F] mb-4">
              {t.brandStatement.kicker}
            </p>

            <h2
              className={`font-[family-name:var(--font-display)] text-3xl sm:text-5xl lg:text-[3.35rem] font-medium text-[#0B0B0B] leading-[1.12] [text-wrap:balance] mb-8 ${
                lang === 'ur' ? 'font-[family-name:var(--font-urdu)] leading-[1.65]' : ''
              }`}
            >
              {t.brandStatement.heading}
            </h2>

            {/* Progressive Word Highlighting Paragraph */}
            <p
              className={`text-lg sm:text-2xl leading-[1.65] font-light ${
                lang === 'ur' ? 'font-[family-name:var(--font-urdu)] leading-[2.2]' : ''
              }`}
            >
              {lang === 'ur' ? (
                <span>{t.brandStatement.paragraph}</span>
              ) : (
                words.map((word, idx) => {
                  const start = idx / words.length;
                  const end = Math.min(1, start + 2.2 / words.length);
                  return (
                    <ScrollWord
                      key={`${word}-${idx}`}
                      word={word}
                      progress={scrollYProgress}
                      range={[start, end]}
                      disabled={prefersReducedMotion}
                    />
                  );
                })
              )}
            </p>

            {/* Delicate Self-Drawing Floral Line Art */}
            <div className="mt-10 flex items-center gap-4">
              <svg
                viewBox="0 0 260 44"
                className={`w-56 h-10 text-[#B8923A] ${isRtl ? '-scale-x-100' : ''}`}
                fill="none"
                aria-hidden="true"
              >
                <motion.path
                  d="M 4 24 C 55 24, 90 12, 132 22 C 165 30, 200 18, 254 22"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 1.5, ease: 'easeInOut' }}
                />
                <motion.path
                  d="M 118 20 C 122 8, 136 6, 140 18 C 130 22, 122 22, 118 20 Z"
                  stroke="currentColor"
                  strokeWidth="1.1"
                  initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 1.2, delay: 0.4 }}
                />
                <motion.path
                  d="M 142 23 C 148 35, 162 34, 164 22 C 154 19, 146 20, 142 23 Z"
                  stroke="currentColor"
                  strokeWidth="1.1"
                  initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 1.2, delay: 0.55 }}
                />
              </svg>
              <span className="text-xs tracking-[0.2em] uppercase text-[#6B6258]">
                {t.brandStatement.archCaption}
              </span>
            </div>
          </div>

          {/* Arch-Shaped Floral Photography Column */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[420px]"
            >
              {/* Outer Gold Hairline Arch */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 arch-mask border border-[#B8923A]/45"
              />
              <div
                data-cursor="view"
                className="relative aspect-[3/4] arch-mask overflow-hidden border border-[#E6DDCB] bg-[#0B0B0B] shadow-[0_24px_60px_rgba(11,11,11,0.12)]"
              >
                <LazyImage
                  src={BRAND_IMAGES.heroFloral}
                  alt={t.brandStatement.archCaption}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
