import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS_CONFIG } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';

export function Testimonials() {
  const { t, lang, isRtl } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  // Strictly hide empty testimonial cards until genuine reviews are supplied
  const validTestimonials = TESTIMONIALS_CONFIG.filter(
    (item) => item.quote.trim().length > 0 && item.author.trim().length > 0
  );

  const hasReviews = validTestimonials.length > 0;
  const activeReview = hasReviews ? validTestimonials[index % validTestimonials.length] : null;

  return (
    <section
      id="testimonials"
      className="relative bg-[#F1DDD3]/40 text-[#0B0B0B] py-20 md:py-24 border-b border-[#E6DDCB]"
    >
      <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#8A6B1F] mb-3">
          {t.testimonials.kicker}
        </p>
        <h2
          className={`font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-medium text-[#0B0B0B] mb-10 [text-wrap:balance] ${
            lang === 'ur' ? 'font-[family-name:var(--font-urdu)] leading-[1.65]' : ''
          }`}
        >
          {t.testimonials.heading}
        </h2>

        {hasReviews && activeReview ? (
          <div className="relative rounded-3xl bg-[#FAF5EC] border border-[#B8923A]/40 p-8 sm:p-12 shadow-[0_20px_50px_rgba(11,11,11,0.06)]">
            <Quote className="w-9 h-9 text-[#B8923A] mx-auto mb-6 opacity-70" aria-hidden="true" />
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={activeReview.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="font-[family-name:var(--font-display)] italic text-2xl sm:text-3xl text-[#0B0B0B] leading-relaxed mb-6"
              >
                “{activeReview.quote}”
              </motion.blockquote>
            </AnimatePresence>
            <div className="text-sm font-medium text-[#0B0B0B]">{activeReview.author}</div>
            {activeReview.occasion && (
              <div className="text-xs uppercase tracking-[0.2em] text-[#8A6B1F] mt-1">
                {activeReview.occasion}
              </div>
            )}

            {validTestimonials.length > 1 && (
              <div className="mt-8 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setIndex((i) => (i - 1 + validTestimonials.length) % validTestimonials.length)
                  }
                  aria-label="Previous testimonial"
                  className="w-10 h-10 rounded-full border border-[#B8923A]/50 flex items-center justify-center hover:bg-[#0B0B0B] hover:text-[#E3C569] transition-colors"
                >
                  <ChevronLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIndex((i) => (i + 1) % validTestimonials.length)}
                  aria-label="Next testimonial"
                  className="w-10 h-10 rounded-full border border-[#B8923A]/50 flex items-center justify-center hover:bg-[#0B0B0B] hover:text-[#E3C569] transition-colors"
                >
                  <ChevronRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-3xl bg-[#FAF5EC] border border-[#E6DDCB] px-6 py-10 sm:px-12 sm:py-12 max-w-2xl mx-auto">
            <Quote className="w-8 h-8 text-[#B8923A] mx-auto mb-4 opacity-75" aria-hidden="true" />
            <h3
              className={`font-[family-name:var(--font-display)] text-2xl font-medium text-[#0B0B0B] mb-2.5 ${
                lang === 'ur' ? 'font-[family-name:var(--font-urdu)] leading-[1.7]' : ''
              }`}
            >
              {t.testimonials.emptyTitle}
            </h3>
            <p className="text-sm text-[#6B6258] leading-relaxed mb-6">
              {t.testimonials.emptyDesc}
            </p>
            <WhatsAppButton
              context="general"
              customMessage="Assalam-o-Alaikum Koqash Creations! I would love to share a note / feedback from our recent celebration."
              label={t.testimonials.emptyCta}
              variant="noir-gold"
              size="sm"
            />
          </div>
        )}
      </div>
    </section>
  );
}
