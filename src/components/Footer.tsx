import React from 'react';
import { Instagram, MapPin, Phone } from 'lucide-react';
import { BUSINESS_CONFIG, SERVICES_CONFIG } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl, getContextMessage, trackWhatsAppClick, WhatsAppContext } from '../utils/whatsapp';
import { KoqashLogo } from './KoqashLogo';

const SERVICE_CONTEXTS: Record<string, WhatsAppContext> = {
  birthday: 'birthday',
  bridalShower: 'bridalShower',
  babyShower: 'babyShower',
  aqiqah: 'aqiqah',
  mehndiMayun: 'mehndi',
  freshFlowers: 'freshFlowers',
};

export function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: '#about', label: t.nav.about },
    { href: '#services', label: t.nav.services },
    { href: '#gifts', label: t.nav.gifts },
    { href: '#planner', label: t.nav.planner },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <footer className="relative bg-[#0B0B0B] text-[#FAF5EC] pt-20 pb-12 overflow-hidden">
      {/* Delicate Gold Floral Line Art Ornament */}
      <div aria-hidden="true" className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 mb-14">
        <div className="flex items-center justify-center gap-4">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#B8923A]/45 to-[#B8923A]/70" />
          <svg viewBox="0 0 80 28" className="w-20 h-7 text-[#E3C569]" fill="none">
            <path
              d="M 4 14 C 20 14, 30 6, 40 14 C 50 22, 60 14, 76 14"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path
              d="M 32 13 C 35 4, 45 4, 48 13 C 42 16, 38 16, 32 13 Z"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <circle cx="40" cy="20" r="1.8" fill="currentColor" />
          </svg>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#B8923A]/45 to-[#B8923A]/70" />
        </div>
      </div>

      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Top Script Identity Lockup */}
        <div className="flex flex-col items-center text-center mb-16">
          <KoqashLogo variant="footer" tone="light-text" shimmer />
        </div>

        {/* Multi-Column Links & Studio Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#B8923A]/20">
          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.25em] font-semibold text-[#E3C569] mb-4">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E8D5A8]/80">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:text-[#E3C569] transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Links */}
          <div className="lg:col-span-4">
            <h3 className="text-xs uppercase tracking-[0.25em] font-semibold text-[#E3C569] mb-4">
              {t.footer.servicesTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E8D5A8]/80">
              {SERVICES_CONFIG.map((service) => {
                const title = t.services.items[service.key].title;
                const ctx = SERVICE_CONTEXTS[service.key] ?? 'general';
                const msg = getContextMessage(ctx);
                return (
                  <li key={service.key}>
                    <a
                      href={buildWhatsAppUrl(msg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackWhatsAppClick(ctx, msg)}
                      className="hover:text-[#E3C569] transition-colors"
                    >
                      {title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.25em] font-semibold text-[#E3C569] mb-4">
              {t.footer.connectTitle}
            </h3>

            <div className="flex items-start gap-3 text-sm text-[#E8D5A8]/85">
              <MapPin className="w-4 h-4 text-[#E3C569] shrink-0 mt-1" aria-hidden="true" />
              <span>{BUSINESS_CONFIG.fullAddress}</span>
            </div>

            <div className="flex items-center gap-3 text-sm text-[#E8D5A8]/85">
              <Phone className="w-4 h-4 text-[#E3C569] shrink-0" aria-hidden="true" />
              <a
                href={buildWhatsAppUrl(getContextMessage('general'))}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('general', getContextMessage('general'))}
                dir="ltr"
                className="hover:text-[#E3C569] transition-colors tabular-nums"
              >
                {BUSINESS_CONFIG.formattedWhatsApp} ({BUSINESS_CONFIG.displayNumber})
              </a>
            </div>

            {BUSINESS_CONFIG.instagramUsername && (
              <div className="flex items-center gap-3 text-sm text-[#E8D5A8]/85">
                <Instagram className="w-4 h-4 text-[#E3C569] shrink-0" aria-hidden="true" />
                <a
                  href={BUSINESS_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="hover:text-[#E3C569] transition-colors"
                >
                  {BUSINESS_CONFIG.instagramUsername}
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Closing Urdu Blessing & Copyright */}
        <div className="pt-10 flex flex-col items-center text-center gap-4">
          <p
            dir="rtl"
            lang="ur"
            className="font-[family-name:var(--font-urdu)] text-xl sm:text-2xl text-[#E3C569] leading-loose"
          >
            {t.footer.blessing}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-[#E8D5A8]/60">
            <span>
              © {currentYear} {BUSINESS_CONFIG.businessName}
            </span>
            <span aria-hidden="true">·</span>
            <span>{t.footer.rights}</span>
            <span aria-hidden="true">·</span>
            <span>{t.footer.craftNote}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
