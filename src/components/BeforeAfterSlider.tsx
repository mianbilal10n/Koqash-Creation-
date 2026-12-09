import React, { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { BRAND_IMAGES } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';

export function BeforeAfterSlider() {
  const { t, lang } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(52);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, raw));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 4));
    }
  };

  return (
    <section
      id="transformation"
      className="relative bg-[#FAF5EC] text-[#0B0B0B] py-20 md:py-28 border-b border-[#E6DDCB]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#8A6B1F] mb-3">
            {t.beforeAfter.kicker}
          </p>
          <h2
            className={`font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-medium text-[#0B0B0B] mb-4 [text-wrap:balance] ${
              lang === 'ur' ? 'font-[family-name:var(--font-urdu)] leading-[1.65]' : ''
            }`}
          >
            {t.beforeAfter.heading}
          </h2>
          <p className="text-sm sm:text-base text-[#6B6258] leading-relaxed">
            {t.beforeAfter.subtitle}
          </p>
        </div>

        {/* Comparison Viewport */}
        <div
          ref={containerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative aspect-[4/3] md:aspect-[16/10] w-full rounded-3xl overflow-hidden border border-[#B8923A]/45 shadow-[0_24px_60px_rgba(11,11,11,0.12)] select-none touch-pan-y cursor-ew-resize"
          dir="ltr"
        >
          {/* RIGHT (Base Layer): Decorated Luxury Space */}
          <img
            src={BRAND_IMAGES.afterSpace}
            alt={t.beforeAfter.afterLabel}
            referrerPolicy="no-referrer"
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* LEFT (Clipped Overlay): Empty Space */}
          <div
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            className="absolute inset-0"
          >
            <img
              src={BRAND_IMAGES.beforeSpace}
              alt={t.beforeAfter.beforeLabel}
              referrerPolicy="no-referrer"
              draggable={false}
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Labels */}
          <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-[#0B0B0B]/80 backdrop-blur-sm text-[#FAF5EC] px-3.5 py-1.5 text-xs font-medium border border-[#B8923A]/40">
            {t.beforeAfter.beforeLabel}
          </span>
          <span className="pointer-events-none absolute top-4 right-4 rounded-full bg-[#0B0B0B]/85 backdrop-blur-sm text-[#E3C569] px-3.5 py-1.5 text-xs font-medium border border-[#E3C569]/50">
            {t.beforeAfter.afterLabel}
          </span>

          {/* Vertical Divider Line + Accessible Drag Handle */}
          <div
            style={{ left: `${position}%` }}
            className="absolute inset-y-0 -translate-x-1/2 flex items-center justify-center"
          >
            <div className="w-[2px] h-full bg-gradient-to-b from-[#E3C569] via-[#FAF5EC] to-[#E3C569] shadow-[0_0_12px_rgba(227,197,105,0.8)]" />
            <div
              role="slider"
              tabIndex={0}
              aria-label={t.beforeAfter.dragInstruction}
              aria-valuemin={4}
              aria-valuemax={96}
              aria-valuenow={Math.round(position)}
              onKeyDown={handleKeyDown}
              className="absolute w-11 h-11 rounded-full bg-[#0B0B0B] text-[#E3C569] border-2 border-[#E3C569] shadow-[0_8px_24px_rgba(0,0,0,0.4)] flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3C569]"
            >
              <MoveHorizontal className="w-5 h-5" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
