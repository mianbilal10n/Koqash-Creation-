import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Award,
  Flower2,
  Gift,
  HeartHandshake,
  Instagram,
  Palette,
  Sparkles,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';

const FEATURE_ICONS = [
  HeartHandshake,
  Flower2,
  Palette,
  Gift,
  Sparkles,
  Award,
];

export function WhyChooseUs() {
  const { t, lang } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const hasFollowers = BUSINESS_CONFIG.instagramFollowers.trim().length > 0;

  return (
    <section
      id="why-choose-us"
      className="relative bg-[#0B0B0B] text-[#FAF5EC] py-20 md:py-28 border-b border-[#B8923A]/20"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Header + Optional Instagram Social Proof */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#E3C569] mb-3">
              {t.whyUs.kicker}
            </p>
            <h2
              className={`font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-medium text-[#FAF5EC] [text-wrap:balance] ${
                lang === 'ur' ? 'font-[family-name:var(--font-urdu)] leading-[1.65]' : ''
              }`}
            >
              {t.whyUs.heading}
            </h2>
          </div>

          {hasFollowers && (
            <a
              href={BUSINESS_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-sm text-[#E8D5A8] hover:text-[#E3C569] transition-colors self-start lg:self-auto"
            >
              <Instagram className="w-4 h-4 text-[#E3C569]" aria-hidden="true" />
              <span className="font-medium tabular-nums">
                {BUSINESS_CONFIG.instagramFollowers}+ {t.whyUs.followersBadge}
              </span>
            </a>
          )}
        </div>

        {/* 6 Luxury Trust Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.whyUs.features.map((feat, idx) => {
            const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
            return (
              <motion.div
                key={feat.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl bg-[#141311] border border-[#B8923A]/30 p-7 sm:p-8 hover:border-[#E3C569]/70 transition-colors"
              >
                <div className="w-11 h-11 rounded-full border border-[#B8923A]/50 bg-[#0B0B0B] flex items-center justify-center text-[#E3C569] mb-5">
                  <Icon className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
                </div>
                <h3
                  className={`font-[family-name:var(--font-display)] text-2xl font-medium text-[#FAF5EC] mb-2.5 ${
                    lang === 'ur' ? 'font-[family-name:var(--font-urdu)] leading-[1.7]' : ''
                  }`}
                >
                  {feat.title}
                </h3>
                <p className="text-sm text-[#E8D5A8]/75 leading-relaxed">{feat.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
