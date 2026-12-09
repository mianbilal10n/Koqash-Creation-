import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MessageCircle, Palette, PartyPopper, WandSparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const STEP_ICONS = [MessageCircle, Palette, WandSparkles, PartyPopper];

export function ProcessSection() {
  const { t, lang, isRtl } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="process"
      className="relative bg-[#FAF5EC] text-[#0B0B0B] py-20 md:py-28 border-b border-[#E6DDCB] overflow-hidden"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <p className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#8A6B1F] mb-3">
            {t.process.kicker}
          </p>
          <h2
            className={`font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-medium text-[#0B0B0B] [text-wrap:balance] ${
              lang === 'ur' ? 'font-[family-name:var(--font-urdu)] leading-[1.65]' : ''
            }`}
          >
            {t.process.heading}
          </h2>
        </div>

        {/* 4 Steps Connected by Drawn Gold Line */}
        <div className="relative">
          {/* Desktop Connecting Drawn Gold SVG Line */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 40"
            preserveAspectRatio="none"
            className={`hidden lg:block absolute top-11 left-[10%] right-[10%] w-[80%] h-8 pointer-events-none ${
              isRtl ? '-scale-x-100' : ''
            }`}
          >
            <motion.path
              d="M 0 20 Q 166 2, 333 20 T 666 20 T 1000 20"
              fill="none"
              stroke="#B8923A"
              strokeWidth="1.6"
              strokeDasharray="6 6"
              initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.4, ease: 'easeInOut' }}
            />
          </svg>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {t.process.steps.map((item, idx) => {
              const Icon = STEP_ICONS[idx % STEP_ICONS.length];
              return (
                <motion.div
                  key={item.num}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center text-center px-4"
                >
                  <div className="relative w-20 h-20 rounded-full bg-[#0B0B0B] text-[#E3C569] border-2 border-[#B8923A] flex items-center justify-center shadow-[0_12px_30px_rgba(11,11,11,0.16)] mb-6">
                    <Icon className="w-7 h-7 stroke-[1.5]" aria-hidden="true" />
                    <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#E3C569] text-[#0B0B0B] text-xs font-semibold flex items-center justify-center tabular-nums border border-[#0B0B0B]">
                      {item.num}
                    </span>
                  </div>

                  <h3
                    className={`font-[family-name:var(--font-display)] text-2xl font-medium text-[#0B0B0B] mb-2.5 ${
                      lang === 'ur' ? 'font-[family-name:var(--font-urdu)] leading-[1.7]' : ''
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#6B6258] leading-relaxed max-w-[260px]">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
