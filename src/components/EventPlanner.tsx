import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Calendar, Check, ChevronLeft, ChevronRight, Download, MessageCircle } from 'lucide-react';
import { BRAND_IMAGES } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { downloadEventIcs } from '../utils/helpers';
import { buildWhatsAppUrl, formatPlannerWhatsAppMessage, trackWhatsAppClick } from '../utils/whatsapp';
import { LazyImage } from './LazyImage';

const MOOD_IMAGES: Record<string, string> = {
  'Floral Dream': BRAND_IMAGES.heroFloral,
  'Golden Glow': BRAND_IMAGES.heroCelebration,
  'Pastel Minimal': BRAND_IMAGES.afterSpace,
  'Traditional Colors': BRAND_IMAGES.heroMehndi,
};

interface EventPlannerProps {
  preselectedOccasion?: string | null;
}

export function EventPlanner({ preselectedOccasion }: EventPlannerProps) {
  const { t, lang, isRtl } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const [step, setStep] = useState(1);
  const [occasion, setOccasion] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [guestCount, setGuestCount] = useState('');
  const [styleMood, setStyleMood] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [icsNotice, setIcsNotice] = useState(false);

  useEffect(() => {
    if (preselectedOccasion) {
      const matched = t.planner.occasions.find(
        (item) => item === preselectedOccasion || item.includes(preselectedOccasion)
      );
      setOccasion(matched ?? preselectedOccasion);
      setStep(1);
    }
  }, [preselectedOccasion, t.planner.occasions]);

  const todayIso = new Date().toISOString().split('T')[0];

  const validateCurrentStep = (): boolean => {
    setError('');
    if (step === 1 && !occasion) {
      setError(t.planner.errors.occasion);
      return false;
    }
    if (step === 2 && !eventDate) {
      setError(t.planner.errors.date);
      return false;
    }
    if (step === 3 && !guestCount) {
      setError(t.planner.errors.guests);
      return false;
    }
    if (step === 4 && !styleMood) {
      setError(t.planner.errors.mood);
      return false;
    }
    if (step === 5) {
      if (!fullName.trim()) {
        setError(t.planner.errors.name);
        return false;
      }
      if (!phone.trim() || phone.replace(/[^\d+]/g, '').length < 7) {
        setError(t.planner.errors.phone);
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;
    setStep((s) => Math.min(5, s + 1));
  };

  const handlePrev = () => {
    setError('');
    setStep((s) => Math.max(1, s - 1));
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateCurrentStep()) return;

    const formattedMessage = formatPlannerWhatsAppMessage({
      occasion,
      eventDate,
      guestCount,
      styleMood,
      fullName: fullName.trim(),
      phone: phone.trim(),
      notes: notes.trim(),
    });

    trackWhatsAppClick('planner', formattedMessage);
    const url = buildWhatsAppUrl(formattedMessage);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleDownloadIcs = () => {
    if (!eventDate) {
      setError(t.planner.errors.date);
      return;
    }
    downloadEventIcs({
      title: `Koqash Creations — ${occasion || 'Celebration'}`,
      dateStr: eventDate,
      description: `Planned occasion with Koqash Creations (${styleMood || 'Custom Theme'}, ${guestCount || 'TBD'}). WhatsApp: +92 300 9875485`,
    });
    setIcsNotice(true);
    window.setTimeout(() => setIcsNotice(false), 3500);
  };

  const stepMeta = t.planner.steps[step as 1 | 2 | 3 | 4 | 5];
  const progressPercent = (step / 5) * 100;

  return (
    <section
      id="planner"
      className="relative bg-[#F1DDD3]/45 text-[#0B0B0B] py-20 md:py-28 border-b border-[#E6DDCB]"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#8A6B1F] mb-3">
            {t.planner.kicker}
          </p>
          <h2
            className={`font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-medium text-[#0B0B0B] mb-4 [text-wrap:balance] ${
              lang === 'ur' ? 'font-[family-name:var(--font-urdu)] leading-[1.65]' : ''
            }`}
          >
            {t.planner.heading}
          </h2>
          <p className="text-sm sm:text-base text-[#6B6258] leading-relaxed">{t.planner.subtitle}</p>
        </div>

        {/* Inline 5-Step Card */}
        <div className="rounded-3xl bg-[#FAF5EC] border border-[#B8923A]/40 shadow-[0_24px_64px_rgba(11,11,11,0.08)] p-6 sm:p-10 lg:p-12">
          {/* Progress Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#6B6258] mb-3 tabular-nums">
              <span>
                {t.planner.stepLabel} {step} {t.planner.ofLabel} 5
              </span>
              <span className="font-medium text-[#8A6B1F]">{Math.round(progressPercent)}%</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-[#E6DDCB] overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#8A6B1F] via-[#E3C569] to-[#B8923A]"
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>

            {/* Step Indicator Dots */}
            <div className="mt-4 flex items-center justify-between gap-2">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => {
                    if (num < step) {
                      setError('');
                      setStep(num);
                    }
                  }}
                  disabled={num > step}
                  aria-label={`${t.planner.stepLabel} ${num}`}
                  className={`flex-1 h-1 rounded-full transition-colors ${
                    num <= step ? 'bg-[#B8923A]' : 'bg-[#E6DDCB]'
                  } ${num < step ? 'cursor-pointer' : 'cursor-default'}`}
                />
              ))}
            </div>
          </div>

          {/* Step Heading */}
          <div className="mb-7">
            <h3
              className={`font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-medium text-[#0B0B0B] mb-1.5 ${
                lang === 'ur' ? 'font-[family-name:var(--font-urdu)] leading-[1.7]' : ''
              }`}
            >
              {stepMeta.title}
            </h3>
            <p className="text-sm text-[#6B6258]">{stepMeta.desc}</p>
          </div>

          <form onSubmit={handleWhatsAppSubmit} noValidate>
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="min-h-[220px]"
              >
                {/* STEP 1 — OCCASION */}
                {step === 1 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                    {t.planner.occasions.map((item) => {
                      const selected = occasion === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => {
                            setOccasion(item);
                            setError('');
                          }}
                          className={`relative rounded-xl border px-4 py-4 text-sm font-medium text-start transition-all min-h-[56px] flex items-center justify-between gap-2 ${
                            selected
                              ? 'bg-[#0B0B0B] text-[#E3C569] border-[#0B0B0B] shadow-md'
                              : 'bg-white/80 text-[#0B0B0B] border-[#E6DDCB] hover:border-[#B8923A]'
                          }`}
                        >
                          <span>{item}</span>
                          {selected && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* STEP 2 — EVENT DATE */}
                {step === 2 && (
                  <div className="max-w-md space-y-5">
                    <div>
                      <label
                        htmlFor="planner-event-date"
                        className="block text-xs uppercase tracking-[0.2em] font-medium text-[#6B6258] mb-2"
                      >
                        {t.planner.form.dateLabel}
                      </label>
                      <div className="relative">
                        <input
                          id="planner-event-date"
                          type="date"
                          min={todayIso}
                          value={eventDate}
                          onChange={(e) => {
                            setEventDate(e.target.value);
                            setError('');
                          }}
                          className="w-full rounded-xl border border-[#B8923A]/50 bg-white px-4 py-3.5 text-base text-[#0B0B0B] focus:outline-none focus:border-[#0B0B0B] focus:ring-2 focus:ring-[#E3C569]/50"
                        />
                      </div>
                    </div>

                    {eventDate && (
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={handleDownloadIcs}
                          className="inline-flex items-center gap-2 rounded-full border border-[#B8923A] bg-white px-4 py-2 text-xs font-medium text-[#0B0B0B] hover:bg-[#E8D5A8]/40 transition-colors"
                        >
                          <Calendar className="w-4 h-4 text-[#8A6B1F]" aria-hidden="true" />
                          <span>{t.planner.saveDate}</span>
                        </button>
                        {icsNotice && (
                          <span className="text-xs text-[#8A6B1F] font-medium">
                            {t.planner.icsDownloaded}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* STEP 3 — GUEST COUNT */}
                {step === 3 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {t.planner.guestRanges.map((range) => {
                      const selected = guestCount === range;
                      return (
                        <button
                          key={range}
                          type="button"
                          onClick={() => {
                            setGuestCount(range);
                            setError('');
                          }}
                          className={`rounded-xl border px-4 py-4 text-sm font-medium text-start transition-all min-h-[56px] flex items-center justify-between gap-2 ${
                            selected
                              ? 'bg-[#0B0B0B] text-[#E3C569] border-[#0B0B0B] shadow-md'
                              : 'bg-white/80 text-[#0B0B0B] border-[#E6DDCB] hover:border-[#B8923A]'
                          }`}
                        >
                          <span>{range}</span>
                          {selected && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* STEP 4 — STYLE MOOD (4 VISUAL IMAGE CARDS) */}
                {step === 4 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {t.planner.moods.map((mood) => {
                      const selected = styleMood === mood.id;
                      return (
                        <button
                          key={mood.id}
                          type="button"
                          onClick={() => {
                            setStyleMood(mood.id);
                            setError('');
                          }}
                          className={`group text-start rounded-2xl border overflow-hidden transition-all flex flex-col ${
                            selected
                              ? 'border-[#0B0B0B] ring-2 ring-[#B8923A] bg-[#0B0B0B] text-[#FAF5EC]'
                              : 'border-[#E6DDCB] bg-white hover:border-[#B8923A] text-[#0B0B0B]'
                          }`}
                        >
                          <div className="relative aspect-[4/3] w-full overflow-hidden">
                            <LazyImage
                              src={MOOD_IMAGES[mood.id] || BRAND_IMAGES.heroFloral}
                              alt={mood.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            {selected && (
                              <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-[#E3C569] text-[#0B0B0B] flex items-center justify-center shadow">
                                <Check className="w-4 h-4" aria-hidden="true" />
                              </span>
                            )}
                          </div>
                          <div className="p-4">
                            <div className="font-[family-name:var(--font-display)] text-lg font-semibold mb-1">
                              {mood.title}
                            </div>
                            <p
                              className={`text-xs leading-relaxed ${
                                selected ? 'text-[#E8D5A8]' : 'text-[#6B6258]'
                              }`}
                            >
                              {mood.desc}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* STEP 5 — CONTACT DETAILS */}
                {step === 5 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="planner-name"
                        className="block text-xs uppercase tracking-[0.18em] font-medium text-[#6B6258] mb-2"
                      >
                        {t.planner.form.nameLabel} *
                      </label>
                      <input
                        id="planner-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          setError('');
                        }}
                        placeholder={t.planner.form.namePlaceholder}
                        className="w-full rounded-xl border border-[#E6DDCB] bg-white px-4 py-3 text-sm text-[#0B0B0B] focus:outline-none focus:border-[#0B0B0B] focus:ring-2 focus:ring-[#E3C569]/45"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="planner-phone"
                        className="block text-xs uppercase tracking-[0.18em] font-medium text-[#6B6258] mb-2"
                      >
                        {t.planner.form.phoneLabel} *
                      </label>
                      <input
                        id="planner-phone"
                        type="tel"
                        required
                        dir="ltr"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          setError('');
                        }}
                        placeholder={t.planner.form.phonePlaceholder}
                        className="w-full rounded-xl border border-[#E6DDCB] bg-white px-4 py-3 text-sm text-[#0B0B0B] focus:outline-none focus:border-[#0B0B0B] focus:ring-2 focus:ring-[#E3C569]/45"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label
                        htmlFor="planner-notes"
                        className="block text-xs uppercase tracking-[0.18em] font-medium text-[#6B6258] mb-2"
                      >
                        {t.planner.form.notesLabel}
                      </label>
                      <textarea
                        id="planner-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={t.planner.form.notesPlaceholder}
                        className="w-full rounded-xl border border-[#E6DDCB] bg-white px-4 py-3 text-sm text-[#0B0B0B] focus:outline-none focus:border-[#0B0B0B] focus:ring-2 focus:ring-[#E3C569]/45"
                      />
                    </div>

                    {/* Selected Summary Strip */}
                    <div className="md:col-span-2 rounded-2xl bg-[#F1DDD3]/45 border border-[#E6DDCB] p-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#0B0B0B]">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold">{occasion}</span>
                        <span aria-hidden="true">·</span>
                        <span>{eventDate}</span>
                        <span aria-hidden="true">·</span>
                        <span>{guestCount}</span>
                        <span aria-hidden="true">·</span>
                        <span>{styleMood}</span>
                      </div>

                      <button
                        type="button"
                        onClick={handleDownloadIcs}
                        className="inline-flex items-center gap-1.5 font-medium text-[#8A6B1F] hover:text-[#0B0B0B] underline-offset-4 hover:underline"
                      >
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.planner.saveDate}</span>
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Validation Error */}
            {error && (
              <p role="alert" className="mt-4 text-xs sm:text-sm font-medium text-rose-700">
                {error}
              </p>
            )}

            {/* Navigation Footer */}
            <div className="mt-8 pt-6 border-t border-[#E6DDCB] flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={handlePrev}
                disabled={step === 1}
                className="inline-flex items-center gap-2 rounded-full border border-[#E6DDCB] px-5 py-2.5 text-xs sm:text-sm font-medium text-[#0B0B0B] hover:border-[#B8923A] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} aria-hidden="true" />
                <span>{t.planner.prev}</span>
              </button>

              <div className="flex flex-wrap items-center gap-3">
                {step === 5 && eventDate && (
                  <button
                    type="button"
                    onClick={handleDownloadIcs}
                    className="inline-flex items-center gap-2 rounded-full border border-[#B8923A] bg-white px-5 py-2.5 text-xs sm:text-sm font-medium text-[#0B0B0B] hover:bg-[#E8D5A8]/40 transition-colors"
                  >
                    <Download className="w-4 h-4 text-[#8A6B1F]" aria-hidden="true" />
                    <span>{t.planner.saveDate}</span>
                  </button>
                )}

                {step < 5 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0B0B0B] text-[#E3C569] px-7 py-3 text-xs sm:text-sm font-medium border border-[#B8923A]/60 hover:bg-[#1E1A14] transition-colors min-h-[44px]"
                  >
                    <span>{t.planner.next}</span>
                    <ChevronRight
                      className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#8A6B1F] via-[#E3C569] to-[#B8923A] text-[#0B0B0B] px-7 py-3 text-xs sm:text-sm font-semibold shadow-[0_8px_24px_rgba(184,146,58,0.28)] hover:brightness-105 transition-all min-h-[44px]"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>{t.planner.submitWhatsApp}</span>
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
