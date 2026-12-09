import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Plus } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function FAQSection() {
  const { t, lang } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative bg-[#FAF5EC] text-[#0B0B0B] py-20 md:py-28 border-b border-[#E6DDCB]"
    >
      <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#8A6B1F] mb-3">
            {t.faq.kicker}
          </p>
          <h2
            className={`font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-medium text-[#0B0B0B] [text-wrap:balance] ${
              lang === 'ur' ? 'font-[family-name:var(--font-urdu)] leading-[1.65]' : ''
            }`}
          >
            {t.faq.heading}
          </h2>
        </div>

        {/* Accessible Accordion */}
        <div className="divide-y divide-[#E6DDCB] border-y border-[#E6DDCB]">
          {t.faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const btnId = `faq-trigger-${idx}`;

            return (
              <div key={item.q} className="py-5">
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-start py-1 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A6B1F] rounded"
                  >
                    <span
                      className={`font-[family-name:var(--font-display)] text-xl sm:text-2xl font-medium text-[#0B0B0B] group-hover:text-[#8A6B1F] transition-colors ${
                        lang === 'ur' ? 'font-[family-name:var(--font-urdu)] leading-[1.8]' : ''
                      }`}
                    >
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`w-8 h-8 rounded-full border border-[#B8923A]/50 flex items-center justify-center shrink-0 text-[#8A6B1F] transition-transform duration-300 ${
                        isOpen ? 'rotate-45 bg-[#0B0B0B] text-[#E3C569] border-[#0B0B0B]' : ''
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 pb-1 text-sm sm:text-base text-[#6B6258] leading-relaxed max-w-3xl">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
