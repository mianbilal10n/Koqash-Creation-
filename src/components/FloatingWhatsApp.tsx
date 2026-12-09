import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl, getContextMessage, trackWhatsAppClick } from '../utils/whatsapp';

export function FloatingWhatsApp() {
  const { t, isRtl } = useLanguage();
  const [showBubble, setShowBubble] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!dismissed) {
        setShowBubble(true);
      }
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [dismissed]);

  const message = getContextMessage('floating');
  const href = buildWhatsAppUrl(message);

  const handleOpen = () => {
    trackWhatsAppClick('floating', message);
  };

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 pb-[env(safe-area-inset-bottom)]"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <AnimatePresence>
        {showBubble && !dismissed && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.94 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-w-[265px] rounded-2xl bg-[#0B0B0B] text-[#FAF5EC] border border-[#B8923A]/55 px-4 py-3 shadow-[0_14px_34px_rgba(0,0,0,0.35)]"
          >
            <button
              type="button"
              onClick={() => {
                setDismissed(true);
                setShowBubble(false);
              }}
              aria-label={t.floatingWa.dismiss}
              className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#1F1C18] border border-[#B8923A]/60 text-[#E8D5A8] flex items-center justify-center hover:bg-[#8A6B1F] hover:text-[#0B0B0B] transition-colors"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleOpen}
              className="block text-xs leading-relaxed text-[#FAF5EC] hover:text-[#E3C569] transition-colors"
            >
              {t.floatingWa.greeting}
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Official WhatsApp Green Circle (60px) with Soft Pulsing Ring, Bounce & Red '1' Badge */}
      <div className="relative animate-wa-bounce">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/35 animate-ping [animation-duration:3.2s]"
        />
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleOpen}
          aria-label={t.floatingWa.openChat}
          className="relative flex items-center justify-center w-[60px] h-[60px] rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.42)] hover:scale-105 active:scale-95 transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3C569]"
        >
          <MessageCircle className="w-7 h-7 fill-white text-white" aria-hidden="true" />
          <span
            aria-label="1 unread message prompt"
            className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-[#E11D48] text-white text-[11px] font-semibold flex items-center justify-center border-2 border-[#FAF5EC] tabular-nums"
          >
            1
          </span>
        </a>
      </div>
    </div>
  );
}
