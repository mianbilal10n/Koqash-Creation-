import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { GIFTS_CONFIG, GiftKey } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppContext } from '../utils/whatsapp';
import { LazyImage } from './LazyImage';
import { WhatsAppButton } from './WhatsAppButton';

const GIFT_WA_CONTEXT: Record<GiftKey, WhatsAppContext> = {
  freshBouquets: 'freshBouquets',
  chocolateBouquets: 'chocolateBouquets',
  giftBaskets: 'giftBaskets',
  bakeryItems: 'bakeryItems',
};

export function GiftsShowcase() {
  const { t, lang } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="gifts"
      className="relative bg-[#FAF5EC] text-[#0B0B0B] py-20 md:py-28 border-b border-[#E6DDCB]"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#8A6B1F] mb-3">
            {t.gifts.kicker}
          </p>
          <h2
            className={`font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-medium text-[#0B0B0B] mb-4 [text-wrap:balance] ${
              lang === 'ur' ? 'font-[family-name:var(--font-urdu)] leading-[1.65]' : ''
            }`}
          >
            {t.gifts.heading}
          </h2>
          <p className="text-sm sm:text-base text-[#6B6258] leading-relaxed">{t.gifts.subtitle}</p>
        </div>

        {/* Luxury Catalog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {GIFTS_CONFIG.map((gift, idx) => {
            const copy = t.gifts.items[gift.key];
            const waCtx = GIFT_WA_CONTEXT[gift.key];

            return (
              <motion.article
                key={gift.key}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group rounded-2xl bg-white/80 border border-[#E6DDCB] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-[#B8923A] hover:shadow-[0_20px_48px_rgba(11,11,11,0.08)]"
              >
                {/* Product Photograph */}
                <div data-cursor="view" className="relative aspect-[4/3] overflow-hidden bg-[#F1DDD3]/40">
                  <LazyImage
                    src={gift.image}
                    alt={copy.title}
                    objectPosition={gift.objectPosition}
                    fallbackTitle={copy.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </div>

                {/* Product Details & Dual WhatsApp Actions (No Prices) */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                  <div>
                    <h3
                      className={`font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-medium text-[#0B0B0B] mb-2.5 ${
                        lang === 'ur' ? 'font-[family-name:var(--font-urdu)] leading-[1.7]' : ''
                      }`}
                    >
                      {copy.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#6B6258] leading-relaxed">
                      {copy.desc}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#E6DDCB]">
                    <WhatsAppButton
                      context={waCtx}
                      customMessage={`Assalam-o-Alaikum Koqash Creations! I would like to order "${copy.title}". Please share availability and customization options.`}
                      label={t.gifts.orderBtn}
                      variant="noir-gold"
                      size="sm"
                    />
                    <WhatsAppButton
                      context={waCtx}
                      customMessage={`Assalam-o-Alaikum Koqash Creations! Could I request a custom quote for "${copy.title}"?`}
                      label={t.gifts.quoteBtn}
                      variant="subtle-link"
                      showIcon={false}
                      className="text-xs sm:text-sm px-2"
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
