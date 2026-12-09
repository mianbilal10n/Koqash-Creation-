import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

/**
 * Desktop-only luxury circular cursor that expands to a "View" label
 * when hovering elements marked with data-cursor="view".
 * Automatically disabled on touch devices, narrow screens, or reduced motion.
 */
export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const { t } = useLanguage();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<'default' | 'view' | 'interactive'>('default');

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { stiffness: 420, damping: 32, mass: 0.4 });
  const smoothY = useSpring(cursorY, { stiffness: 420, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') {
      setEnabled(false);
      return;
    }

    const mqPointer = window.matchMedia('(pointer: fine)');
    const mqWidth = window.matchMedia('(min-width: 1024px)');
    const check = () => setEnabled(mqPointer.matches && mqWidth.matches);
    check();

    mqPointer.addEventListener('change', check);
    mqWidth.addEventListener('change', check);
    return () => {
      mqPointer.removeEventListener('change', check);
      mqWidth.removeEventListener('change', check);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-cursor="view"]')) {
        setMode('view');
      } else if (target?.closest('a, button, input, select, textarea, [role="button"]')) {
        setMode('interactive');
      } else {
        setMode('default');
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, visible, cursorX, cursorY]);

  if (!enabled || !visible) return null;

  const size = mode === 'view' ? 68 : mode === 'interactive' ? 38 : 24;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: size,
        height: size,
        backgroundColor:
          mode === 'view'
            ? 'rgba(11, 11, 11, 0.88)'
            : mode === 'interactive'
              ? 'rgba(227, 197, 105, 0.16)'
              : 'rgba(227, 197, 105, 0.06)',
        borderColor: mode === 'view' ? '#E3C569' : 'rgba(184, 146, 58, 0.72)',
      }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-none fixed top-0 left-0 z-[70] rounded-full border flex items-center justify-center backdrop-blur-[1px]"
    >
      {mode === 'view' && (
        <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-[#E3C569]">
          {t.gallery.viewLabel}
        </span>
      )}
    </motion.div>
  );
}
