import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';

export function WhatsAppQRCode() {
  const { t } = useLanguage();
  const [svgMarkup, setSvgMarkup] = useState<string>('');

  useEffect(() => {
    let active = true;
    QRCode.toString(BUSINESS_CONFIG.whatsappUrl, {
      type: 'svg',
      width: 128,
      margin: 1,
      color: {
        dark: '#0B0B0B',
        light: '#FAF5EC',
      },
    })
      .then((svg) => {
        if (active) setSvgMarkup(svg);
      })
      .catch(() => {
        if (active) setSvgMarkup('');
      });

    return () => {
      active = false;
    };
  }, []);

  if (!svgMarkup) return null;

  return (
    <div className="hidden md:flex items-center gap-4 rounded-2xl border border-[#B8923A]/45 bg-[#FAF5EC] p-4 shadow-sm">
      <div
        className="w-24 h-24 rounded-xl overflow-hidden border border-[#E6DDCB] bg-[#FAF5EC] shrink-0 [&>svg]:w-full [&>svg]:h-full"
        aria-label={`QR code linking to ${BUSINESS_CONFIG.whatsappUrl}`}
        dangerouslySetInnerHTML={{ __html: svgMarkup }}
      />
      <div className="min-w-0">
        <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#0B0B0B]">
          {t.contact.qrTitle}
        </p>
        <p className="text-xs text-[#6B6258] mt-0.5">{t.contact.qrSubtitle}</p>
        <p dir="ltr" className="text-xs font-medium text-[#8A6B1F] mt-2 tabular-nums">
          {BUSINESS_CONFIG.formattedWhatsApp}
        </p>
      </div>
    </div>
  );
}
