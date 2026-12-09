import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { KoqashLogo } from './KoqashLogo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { WhatsAppButton } from './WhatsAppButton';

export function Navbar() {
  const { t, isRtl } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navLinks = [
    { href: '#about', label: t.nav.about },
    { href: '#services', label: t.nav.services },
    { href: '#gifts', label: t.nav.gifts },
    { href: '#planner', label: t.nav.planner },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <>
      {/* Thin Scroll-Progress Line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left bg-gradient-to-r from-[#8A6B1F] via-[#E3C569] to-[#B8923A]"
      />

      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-[#FAF5EC]/85 backdrop-blur-md border-b border-[#E6DDCB] shadow-[0_8px_30px_rgba(11,11,11,0.06)]'
            : 'bg-[#FAF5EC] border-b border-[#E6DDCB]/70'
        }`}
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 h-16 md:h-[74px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Brand Zone */}
          <a
            href="#hero"
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A6B1F] rounded-full"
          >
            <KoqashLogo variant="navbar" tone="dark-text" />
          </a>

          {/* Desktop Horizontal Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-8"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 text-sm font-medium text-[#0B0B0B]/85 hover:text-[#8A6B1F] transition-colors whitespace-nowrap shrink-0 group"
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 w-0 h-[1px] bg-gradient-to-r from-[#8A6B1F] to-[#E3C569] transition-all duration-300 group-hover:w-full"
                />
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <LanguageSwitcher />
            <WhatsAppButton
              context="general"
              label={t.nav.bookWhatsApp}
              variant="noir-gold"
              size="sm"
            />
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2.5 shrink-0">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#B8923A]/45 text-[#0B0B0B] hover:bg-[#E8D5A8]/40 transition-colors"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden bg-[#FAF5EC]/98 backdrop-blur-lg border-b border-[#E6DDCB] px-6 py-6 shadow-xl"
              dir={isRtl ? 'rtl' : 'ltr'}
            >
              <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-2.5 text-base font-medium text-[#0B0B0B] hover:text-[#8A6B1F] border-b border-[#E6DDCB]/60 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="pt-3">
                  <WhatsAppButton
                    context="general"
                    label={t.nav.bookWhatsApp}
                    variant="noir-gold"
                    size="md"
                    className="w-full"
                    onAfterClick={() => setMobileOpen(false)}
                  />
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
