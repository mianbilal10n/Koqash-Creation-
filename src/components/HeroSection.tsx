import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowDown, CalendarHeart } from 'lucide-react';
import { HERO_SLIDES } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { KoqashLogo } from './KoqashLogo';
import { WhatsAppButton } from './WhatsAppButton';
import { MagneticButton } from './MagneticButton';

export function HeroSection() {
  const { t, lang, isRtl } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  // Deterministic drifting gold dust particles
  const particles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${(i * 19 + 7) % 94}%`,
        top: `${(i * 23 + 11) % 88}%`,
        size: (i % 3) + 2,
        duration: 6 + (i % 5) * 1.4,
        delay: (i % 4) * 0.8,
      })),
    []
  );

  // Soft amber bokeh lights
  const bokehOrbs = useMemo(
    () => [
      { id: 'b1', top: '14%', left: '10%', size: 160, opacity: 0.16 },
      { id: 'b2', top: '26%', left: '82%', size: 220, opacity: 0.14 },
      { id: 'b3', top: '68%', left: '16%', size: 190, opacity: 0.12 },
      { id: 'b4', top: '72%', left: '78%', size: 150, opacity: 0.18 },
    ],
    []
  );

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[88vh] lg:min-h-[92vh] w-full overflow-hidden bg-[#0B0B0B] text-[#FAF5EC] flex flex-col justify-between"
    >
      {/* Layered Crossfading Parallax Photography */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: bgY }}
        className="absolute inset-0 pointer-events-none"
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={HERO_SLIDES[activeSlide].id}
            src={HERO_SLIDES[activeSlide].image}
            alt={lang === 'ur' ? HERO_SLIDES[activeSlide].altUr : HERO_SLIDES[activeSlide].altEn}
            initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.06 }}
            animate={{ opacity: 0.62, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </AnimatePresence>

        {/* Measured Luxury Noir Scrim for WCAG AA Contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B]/80 via-[#0B0B0B]/58 to-[#0B0B0B]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,#0B0B0B_95%)] opacity-80" />
      </motion.div>

      {/* Soft Bokeh Fairy Lights */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {bokehOrbs.map((orb) => (
          <div
            key={orb.id}
            style={{
              top: orb.top,
              left: orb.left,
              width: orb.size,
              height: orb.size,
              opacity: orb.opacity,
            }}
            className="absolute rounded-full bg-[radial-gradient(circle,#E3C569_0%,rgba(184,146,58,0.18)_45%,transparent_72%)] blur-xl"
          />
        ))}
      </div>

      {/* Drifting Gold Dust Particles */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {particles.map((p) => (
            <motion.span
              key={p.id}
              style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
              animate={{
                y: [-16, 16, -16],
                x: [-8, 10, -8],
                opacity: [0.25, 0.85, 0.25],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute rounded-full bg-[#E3C569] shadow-[0_0_8px_rgba(227,197,105,0.85)]"
            />
          ))}
        </div>
      )}

      {/* Subtle Film Grain */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 film-grain opacity-35" />

      {/* Main Content */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: contentY }}
        className="relative z-10 mx-auto max-w-[1320px] w-full px-4 sm:px-6 lg:px-8 pt-12 pb-16 md:pt-16 md:pb-20 flex-1 flex flex-col items-center justify-center text-center"
      >
        {/* Shimmering Brand Emblem */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 flex flex-col items-center gap-3"
        >
          <KoqashLogo variant="hero" tone="light-text" shimmer />
        </motion.div>

        {/* Unboxed Tags */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-[11px] sm:text-xs uppercase tracking-[0.34em] text-[#E3C569] font-medium mb-4"
        >
          {t.hero.tags}
        </motion.p>

        {/* Primary Display Headline with Flowing Gold Script Accent */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="font-[family-name:var(--font-display)] text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-[#FAF5EC] max-w-4xl [text-wrap:balance] leading-[1.08]"
        >
          {t.hero.headlineLead}{' '}
          <motion.span
            initial={prefersReducedMotion ? false : { opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
            transition={{ duration: 1.1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className={`inline-block gold-foil-text gold-foil-shimmer ${
              lang === 'ur'
                ? 'font-[family-name:var(--font-urdu)] text-3xl sm:text-5xl lg:text-6xl px-2 leading-relaxed'
                : 'font-[family-name:var(--font-script)] text-6xl sm:text-7xl lg:text-[5.5rem] px-2 leading-[0.95]'
            }`}
          >
            {t.hero.headlineAccent}
          </motion.span>
        </motion.h1>

        {/* Urdu Signature Line */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.32 }}
          dir="rtl"
          lang="ur"
          className="mt-5 font-[family-name:var(--font-urdu)] text-lg sm:text-xl text-[#E8D5A8] leading-loose"
        >
          {t.hero.urduLine}
        </motion.p>

        {/* Supporting Editorial Description */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-4 max-w-2xl text-sm sm:text-base text-[#FAF5EC]/85 leading-relaxed"
        >
          {t.hero.description}
        </motion.p>

        {/* Two Primary Conversion CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className={`mt-9 flex flex-wrap items-center justify-center gap-4 ${
            isRtl ? 'flex-row-reverse' : ''
          }`}
        >
          <MagneticButton>
            <a
              href="#planner"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#8A6B1F] via-[#E3C569] to-[#B8923A] px-7 py-3.5 text-sm font-medium text-[#0B0B0B] shadow-[0_8px_28px_rgba(227,197,105,0.28)] hover:brightness-105 transition-all whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <CalendarHeart className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.hero.ctaPrimary}</span>
            </a>
          </MagneticButton>

          <MagneticButton>
            <WhatsAppButton
              context="general"
              label={t.hero.ctaSecondary}
              variant="outline-gold"
              size="lg"
            />
          </MagneticButton>
        </motion.div>

        {/* Minimal Slide Switcher & Location Anchor */}
        <div className="mt-10 flex items-center gap-4 text-xs text-[#E8D5A8]/75">
          <span>{t.hero.locationLabel}</span>
          <span aria-hidden="true">·</span>
          <div className="flex items-center gap-2" role="tablist" aria-label="Hero backdrop slides">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={activeSlide === idx}
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setActiveSlide(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeSlide === idx
                    ? 'w-7 bg-[#E3C569]'
                    : 'w-2 bg-[#E8D5A8]/35 hover:bg-[#E8D5A8]/65'
                }`}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Elegant Scroll Cue */}
      <div className="relative z-10 pb-6 flex justify-center">
        <a
          href="#occasions-marquee"
          className="inline-flex flex-col items-center gap-1.5 text-[11px] uppercase tracking-[0.28em] text-[#E8D5A8]/80 hover:text-[#E3C569] transition-colors"
        >
          <span>{t.hero.scrollCue}</span>
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </motion.span>
        </a>
      </div>
    </section>
  );
}
