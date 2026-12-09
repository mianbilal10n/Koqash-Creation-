import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES_CONFIG, ServiceKey } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppContext } from '../utils/whatsapp';
import { LazyImage } from './LazyImage';
import { WhatsAppButton } from './WhatsAppButton';

const SERVICE_WA_CONTEXT: Record<ServiceKey, WhatsAppContext> = {
  birthday: 'birthday',
  bridalShower: 'bridalShower',
  babyShower: 'babyShower',
  aqiqah: 'aqiqah',
  mehndiMayun: 'mehndi',
  freshFlowers: 'freshFlowers',
};

interface ServicesSectionProps {
  onSelectServiceForPlanner?: (occasion: string) => void;
}

export function ServicesSection({ onSelectServiceForPlanner }: ServicesSectionProps) {
  const { t, lang, isRtl } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const handleExplore = (occasion: string) => {
    onSelectServiceForPlanner?.(occasion);
    const plannerEl = document.getElementById('planner');
    plannerEl?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="services"
      className="relative bg-[#0B0B0B] text-[#FAF5EC] py-20 md:py-28 border-b border-[#B8923A]/20"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#E3C569] mb-3">
              {t.services.kicker}
            </p>
            <h2
              className={`font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-medium text-[#FAF5EC] [text-wrap:balance] ${
                lang === 'ur' ? 'font-[family-name:var(--font-urdu)] leading-[1.65]' : ''
              }`}
            >
              {t.services.heading}
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#E8D5A8]/80 leading-relaxed">
            {t.services.subtitle}
          </p>
        </div>

        {/* Asymmetrical Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {SERVICES_CONFIG.map((service, idx) => {
            const copy = t.services.items[service.key];
            const isNoir = service.theme === 'noir';
            const isBlush = service.theme === 'blush';
            const isWide = service.key === 'freshFlowers';

            const cardBg = isNoir
              ? 'bg-[#141311] text-[#FAF5EC] border-[#B8923A]/35'
              : isBlush
                ? 'bg-[#F1DDD3] text-[#0B0B0B] border-[#B8923A]/40'
                : 'bg-[#FAF5EC] text-[#0B0B0B] border-[#E6DDCB]';

            const descColor = isNoir ? 'text-[#FAF5EC]/75' : 'text-[#6B6258]';
            const exploreColor = isNoir
              ? 'text-[#E3C569] hover:text-[#FAF5EC]'
              : 'text-[#8A6B1F] hover:text-[#0B0B0B]';

            return (
              <motion.article
                key={service.key}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.65, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { y: -4, transition: { duration: 0.25, ease: 'easeOut' } }
                }
                className={`group relative rounded-2xl border overflow-hidden flex flex-col justify-between transition-shadow duration-300 hover:shadow-[0_24px_48px_rgba(0,0,0,0.35)] ${cardBg} ${service.spanClass}`}
              >
                <div className={`grid ${isWide ? 'lg:grid-cols-12 items-stretch' : 'grid-cols-1'} h-full`}>
                  {/* Photography */}
                  <div
                    data-cursor="view"
                    className={`relative overflow-hidden ${
                      isWide ? 'lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:min-h-[300px]' : 'aspect-[16/10]'
                    }`}
                  >
                    <LazyImage
                      src={service.image}
                      alt={copy.title}
                      objectPosition={service.objectPosition}
                      fallbackTitle={copy.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 ${
                        isNoir
                          ? 'bg-gradient-to-t from-[#141311]/70 via-transparent to-transparent'
                          : 'bg-gradient-to-t from-black/20 via-transparent to-transparent'
                      }`}
                    />
                  </div>

                  {/* Card Content */}
                  <div
                    className={`p-6 sm:p-8 flex flex-col justify-between gap-6 ${
                      isWide ? 'lg:col-span-6 lg:p-10' : ''
                    }`}
                  >
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.26em] text-[#B8923A] font-medium block mb-2 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3
                        className={`font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-medium mb-3 ${
                          lang === 'ur' ? 'font-[family-name:var(--font-urdu)] leading-[1.7]' : ''
                        }`}
                      >
                        {copy.title}
                      </h3>
                      <p className={`text-sm sm:text-[15px] leading-relaxed ${descColor}`}>
                        {copy.desc}
                      </p>
                    </div>

                    <div
                      className={`flex flex-wrap items-center justify-between gap-3 pt-4 border-t ${
                        isNoir ? 'border-[#B8923A]/20' : 'border-[#0B0B0B]/10'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleExplore(service.plannerOccasion)}
                        className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 ${exploreColor}`}
                      >
                        <span>{t.services.explore}</span>
                        <ArrowUpRight
                          className={`w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                            isRtl ? '-scale-x-100' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <WhatsAppButton
                        context={SERVICE_WA_CONTEXT[service.key]}
                        label={t.services.inquire}
                        variant={isNoir ? 'gold-noir' : 'noir-gold'}
                        size="sm"
                      />
                    </div>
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
