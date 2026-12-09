import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryCategoryKey, GalleryItemConfig } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppContext } from '../utils/whatsapp';
import { LazyImage } from './LazyImage';
import { WhatsAppButton } from './WhatsAppButton';

const CATEGORY_ORDER: GalleryCategoryKey[] = [
  'all',
  'birthday',
  'bridalShower',
  'babyShower',
  'aqiqah',
  'mehndiMayun',
  'floralsGifts',
];

const CATEGORY_WA_MAP: Record<GalleryCategoryKey, WhatsAppContext> = {
  all: 'gallery',
  birthday: 'birthday',
  bridalShower: 'bridalShower',
  babyShower: 'babyShower',
  aqiqah: 'aqiqah',
  mehndiMayun: 'mehndi',
  floralsGifts: 'freshBouquets',
};

export function GallerySection() {
  const { t, lang, isRtl } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<GalleryCategoryKey>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const railRef = useRef<HTMLDivElement>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredItems.length]);

  const scrollRail = (dir: 'prev' | 'next') => {
    if (!railRef.current) return;
    const amount = railRef.current.clientWidth * 0.72;
    const sign = dir === 'next' ? 1 : -1;
    railRef.current.scrollBy({
      left: isRtl ? -sign * amount : sign * amount,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const activeLightboxItem: GalleryItemConfig | null =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  return (
    <section
      id="gallery"
      className="relative bg-[#0B0B0B] text-[#FAF5EC] py-20 md:py-28 border-b border-[#B8923A]/20"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Header & Category Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#E3C569] mb-3">
              {t.gallery.kicker}
            </p>
            <h2
              className={`font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-medium text-[#FAF5EC] [text-wrap:balance] ${
                lang === 'ur' ? 'font-[family-name:var(--font-urdu)] leading-[1.65]' : ''
              }`}
            >
              {t.gallery.heading}
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#E8D5A8]/80 leading-relaxed">
            {t.gallery.subtitle}
          </p>
        </div>

        {/* Interactive Category Tabs + Category WhatsApp Inquiry */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-[#B8923A]/20">
          <div
            role="tablist"
            aria-label="Gallery categories"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORY_ORDER.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                    active
                      ? 'bg-[#E3C569] text-[#0B0B0B]'
                      : 'bg-[#171512] text-[#E8D5A8] border border-[#B8923A]/30 hover:border-[#E3C569]'
                  }`}
                >
                  {t.gallery.categories[cat]}
                </button>
              );
            })}
          </div>

          <WhatsAppButton
            context={CATEGORY_WA_MAP[activeCategory]}
            customMessage={`Assalam-o-Alaikum Koqash Creations! I viewed your "${t.gallery.categories[activeCategory]}" gallery and would love to inquire about booking a similar setup.`}
            label={t.gallery.inquireCategory}
            variant="outline-gold"
            size="sm"
          />
        </div>

        {/* DESKTOP: Horizontal Scroll Portfolio Strip with Navigation Controls */}
        <div className="hidden md:block">
          <div className="flex items-center justify-between mb-4 text-xs text-[#E8D5A8]/70">
            <span>{t.gallery.scrollHint}</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollRail('prev')}
                aria-label={t.gallery.prevImage}
                className="w-10 h-10 rounded-full border border-[#B8923A]/45 flex items-center justify-center text-[#E3C569] hover:bg-[#E3C569] hover:text-[#0B0B0B] transition-colors"
              >
                <ArrowLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail('next')}
                aria-label={t.gallery.nextImage}
                className="w-10 h-10 rounded-full border border-[#B8923A]/45 flex items-center justify-center text-[#E3C569] hover:bg-[#E3C569] hover:text-[#0B0B0B] transition-colors"
              >
                <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={railRef}
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth [scrollbar-width:thin] [scrollbar-color:#8A6B1F_#141311]"
          >
            {filteredItems.map((item, idx) => {
              const title = lang === 'ur' ? item.titleUr : item.titleEn;
              const subtitle = lang === 'ur' ? item.subtitleUr : item.subtitleEn;
              const alt = lang === 'ur' ? item.altUr : item.altEn;

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  layout={!prefersReducedMotion}
                  onClick={() => setLightboxIndex(idx)}
                  data-cursor="view"
                  className="group relative snap-start shrink-0 w-[380px] lg:w-[440px] text-start rounded-2xl overflow-hidden border border-[#B8923A]/30 bg-[#141311] focus-visible:outline-2 focus-visible:outline-[#E3C569]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <LazyImage
                      src={item.image}
                      alt={alt}
                      objectPosition={item.objectPosition}
                      fallbackTitle={title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-medium text-[#FAF5EC]">
                        {title}
                      </h3>
                      <p className="text-xs text-[#E8D5A8]/70 mt-0.5">{subtitle}</p>
                    </div>
                    <span className="text-xs uppercase tracking-[0.2em] text-[#E3C569] shrink-0">
                      {t.gallery.viewLabel}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* MOBILE: Vertical Masonry Grid */}
        <div className="md:hidden columns-1 sm:columns-2 gap-5 space-y-5">
          {filteredItems.map((item, idx) => {
            const title = lang === 'ur' ? item.titleUr : item.titleEn;
            const subtitle = lang === 'ur' ? item.subtitleUr : item.subtitleEn;
            const alt = lang === 'ur' ? item.altUr : item.altEn;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="block w-full break-inside-avoid text-start rounded-2xl overflow-hidden border border-[#B8923A]/30 bg-[#141311]"
              >
                <div className={`${item.aspectClass} w-full overflow-hidden`}>
                  <LazyImage
                    src={item.image}
                    alt={alt}
                    objectPosition={item.objectPosition}
                    fallbackTitle={title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-medium text-[#FAF5EC]">
                    {title}
                  </h3>
                  <p className="text-xs text-[#E8D5A8]/70 mt-0.5">{subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lang === 'ur' ? activeLightboxItem.titleUr : activeLightboxItem.titleEn}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-[#0B0B0B]/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label={t.gallery.closeLightbox}
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-[#181612] border border-[#B8923A]/55 text-[#FAF5EC] hover:bg-[#E3C569] hover:text-[#0B0B0B] flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="w-full max-w-4xl flex flex-col gap-5">
              <div className="relative rounded-2xl overflow-hidden border border-[#B8923A]/45 bg-[#141311] aspect-[16/10] max-h-[68vh]">
                <LazyImage
                  src={activeLightboxItem.image}
                  alt={lang === 'ur' ? activeLightboxItem.altUr : activeLightboxItem.altEn}
                  objectPosition={activeLightboxItem.objectPosition}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl text-[#FAF5EC]">
                    {lang === 'ur' ? activeLightboxItem.titleUr : activeLightboxItem.titleEn}
                  </h3>
                  <p className="text-xs text-[#E8D5A8]/75 mt-1">
                    {lang === 'ur'
                      ? activeLightboxItem.subtitleUr
                      : activeLightboxItem.subtitleEn}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    aria-label={t.gallery.prevImage}
                    className="w-10 h-10 rounded-full border border-[#B8923A]/50 text-[#FAF5EC] hover:bg-[#E3C569] hover:text-[#0B0B0B] flex items-center justify-center transition-colors"
                  >
                    <ArrowLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredItems.length)}
                    aria-label={t.gallery.nextImage}
                    className="w-10 h-10 rounded-full border border-[#B8923A]/50 text-[#FAF5EC] hover:bg-[#E3C569] hover:text-[#0B0B0B] flex items-center justify-center transition-colors"
                  >
                    <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </button>

                  <WhatsAppButton
                    context={CATEGORY_WA_MAP[activeLightboxItem.category]}
                    customMessage={`Assalam-o-Alaikum Koqash Creations! I loved "${activeLightboxItem.titleEn}" in your portfolio and would like to inquire about a similar celebration setup.`}
                    label={t.services.inquire}
                    variant="gold-noir"
                    size="sm"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
