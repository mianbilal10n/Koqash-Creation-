import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, ExternalLink, Instagram, MapPin, Navigation, Phone } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { copyTextToClipboard } from '../utils/helpers';
import { WhatsAppButton } from './WhatsAppButton';
import { WhatsAppQRCode } from './WhatsAppQRCode';

export function ContactSection() {
  const { t, lang } = useLanguage();
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const handleCopy = async (value: string) => {
    const ok = await copyTextToClipboard(value);
    if (ok) {
      setToastMsg(`${t.contact.copiedToast} ${value}`);
      window.setTimeout(() => setToastMsg(null), 2800);
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-[#FAF5EC] text-[#0B0B0B] py-20 md:py-28 border-b border-[#E6DDCB]"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl mb-14">
          <p className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#8A6B1F] mb-3">
            {t.contact.kicker}
          </p>
          <h2
            className={`font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-medium text-[#0B0B0B] mb-4 [text-wrap:balance] ${
              lang === 'ur' ? 'font-[family-name:var(--font-urdu)] leading-[1.65]' : ''
            }`}
          >
            {t.contact.heading}
          </h2>
          <p className="text-sm sm:text-base text-[#6B6258] leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Info & Conversion Actions */}
          <div className="lg:col-span-6 rounded-3xl bg-white/85 border border-[#E6DDCB] p-6 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-semibold text-[#0B0B0B]">
                  {BUSINESS_CONFIG.businessName}
                </h3>
                <p className="text-xs uppercase tracking-[0.24em] text-[#8A6B1F] mt-1">
                  {BUSINESS_CONFIG.city}
                </p>
              </div>

              <dl className="space-y-5 text-sm">
                {/* Phone & WhatsApp */}
                <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#E6DDCB]">
                  <div>
                    <dt className="text-xs uppercase tracking-[0.2em] text-[#6B6258] mb-1">
                      {t.contact.phoneLabel} · {t.contact.whatsappLabel}
                    </dt>
                    <dd
                      dir="ltr"
                      className="text-base sm:text-lg font-medium text-[#0B0B0B] tabular-nums"
                    >
                      {BUSINESS_CONFIG.displayNumber} / {BUSINESS_CONFIG.formattedWhatsApp}
                    </dd>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(BUSINESS_CONFIG.displayNumber)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E6DDCB] bg-[#FAF5EC] px-3.5 py-1.5 text-xs font-medium text-[#0B0B0B] hover:border-[#B8923A] transition-colors shrink-0"
                  >
                    <Copy className="w-3.5 h-3.5 text-[#8A6B1F]" aria-hidden="true" />
                    <span>{t.contact.copyPhoneBtn}</span>
                  </button>
                </div>

                {/* Studio Address */}
                <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#E6DDCB]">
                  <div className="max-w-sm">
                    <dt className="text-xs uppercase tracking-[0.2em] text-[#6B6258] mb-1">
                      {t.contact.addressLabel}
                    </dt>
                    <dd className="text-sm sm:text-base text-[#0B0B0B] leading-relaxed">
                      {BUSINESS_CONFIG.fullAddress}
                    </dd>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(BUSINESS_CONFIG.fullAddress)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E6DDCB] bg-[#FAF5EC] px-3.5 py-1.5 text-xs font-medium text-[#0B0B0B] hover:border-[#B8923A] transition-colors shrink-0"
                  >
                    <Copy className="w-3.5 h-3.5 text-[#8A6B1F]" aria-hidden="true" />
                    <span>{t.contact.copyAddressBtn}</span>
                  </button>
                </div>

                {/* Instagram */}
                {BUSINESS_CONFIG.instagramUsername && (
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <dt className="text-xs uppercase tracking-[0.2em] text-[#6B6258] mb-1">
                        {t.contact.instagramLabel}
                      </dt>
                      <dd>
                        <a
                          href={BUSINESS_CONFIG.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#0B0B0B] hover:text-[#8A6B1F] transition-colors"
                        >
                          <Instagram className="w-4 h-4 text-[#8A6B1F]" aria-hidden="true" />
                          <span dir="ltr">{BUSINESS_CONFIG.instagramUsername}</span>
                        </a>
                      </dd>
                    </div>
                  </div>
                )}
              </dl>

              {/* Action Buttons Row */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <WhatsAppButton
                  context="general"
                  label={t.contact.chatBtn}
                  variant="gold-noir"
                  size="md"
                />

                <a
                  href={BUSINESS_CONFIG.callUrl}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0B0B0B] bg-[#0B0B0B] text-[#E3C569] px-5 py-2.5 text-xs md:text-sm font-medium hover:bg-[#1E1A14] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.contact.callBtn}</span>
                </a>

                <a
                  href={BUSINESS_CONFIG.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B8923A]/60 bg-[#FAF5EC] text-[#0B0B0B] px-5 py-2.5 text-xs md:text-sm font-medium hover:bg-[#E8D5A8]/40 transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                >
                  <Navigation className="w-4 h-4 text-[#8A6B1F] shrink-0" aria-hidden="true" />
                  <span>{t.contact.directionsBtn}</span>
                </a>
              </div>
            </div>

            {/* Desktop WhatsApp QR Code */}
            <WhatsAppQRCode />
          </div>

          {/* Right Google Maps Embed + Architectural Fallback Card */}
          <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-[#B8923A]/45 bg-[#0B0B0B] relative min-h-[380px] lg:min-h-[480px] flex flex-col justify-between">
            {/* Fallback Architectural Location Backdrop (visible if iframe blocked offline) */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#241D12_0%,#0B0B0B_75%)] p-8 flex flex-col items-center justify-center text-center">
              <div className="w-14 h-14 rounded-full border border-[#B8923A]/55 flex items-center justify-center text-[#E3C569] mb-4">
                <MapPin className="w-6 h-6" aria-hidden="true" />
              </div>
              <p className="font-[family-name:var(--font-display)] text-2xl text-[#FAF5EC] mb-2">
                {BUSINESS_CONFIG.businessName}
              </p>
              <p className="text-sm text-[#E8D5A8]/80 max-w-xs mb-6">
                {t.contact.mapFallbackTitle}
              </p>
              <a
                href={BUSINESS_CONFIG.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#E3C569] text-[#0B0B0B] px-5 py-2.5 text-xs font-semibold"
              >
                <span>{t.contact.mapOpenLink}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Embedded Google Map */}
            <iframe
              title="Koqash Creations Faisalabad Map"
              src={BUSINESS_CONFIG.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="relative z-10 w-full h-full min-h-[380px] lg:min-h-[480px] border-0"
              allowFullScreen
            />
          </div>
        </div>
      </div>

      {/* Copy Confirmation Toast */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[90] flex items-center gap-2 rounded-full bg-[#0B0B0B] text-[#E3C569] border border-[#B8923A] px-5 py-3 text-xs sm:text-sm font-medium shadow-2xl"
          >
            <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
