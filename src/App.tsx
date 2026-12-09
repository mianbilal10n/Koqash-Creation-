import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { Marquee } from './components/Marquee';
import { BrandStatement } from './components/BrandStatement';
import { ServicesSection } from './components/ServicesSection';
import { GiftsShowcase } from './components/GiftsShowcase';
import { EventPlanner } from './components/EventPlanner';
import { GallerySection } from './components/GallerySection';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ProcessSection } from './components/ProcessSection';
import { Testimonials } from './components/Testimonials';
import { FAQSection } from './components/FAQSection';
import { InstagramSection } from './components/InstagramSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { CustomCursor } from './components/CustomCursor';

function KoqashWebsite() {
  const [preselectedOccasion, setPreselectedOccasion] = useState<string | null>(null);

  // Initialize Lenis-style smooth scrolling while preserving native browser body scroll
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#FAF5EC] text-[#0B0B0B] selection:bg-[#E3C569] selection:text-[#0B0B0B]">
        <CustomCursor />

        {/* Section 01: Premium Sticky Navbar */}
        <Navbar />

        <main>
          {/* Section 02: Cinematic Hero */}
          <HeroSection />

          {/* Section 03: Occasions Marquee */}
          <Marquee />

          {/* Section 04: Brand Statement */}
          <BrandStatement />

          {/* Section 05: Our Services */}
          <ServicesSection onSelectServiceForPlanner={(occ) => setPreselectedOccasion(occ)} />

          {/* Section 06: Gifts and Bouquets */}
          <GiftsShowcase />

          {/* Section 07: Plan My Event Interactive Planner */}
          <EventPlanner preselectedOccasion={preselectedOccasion} />

          {/* Section 08: Filterable Gallery */}
          <GallerySection />

          {/* Section 09: Before and After Transformation */}
          <BeforeAfterSlider />

          {/* Section 10: Why Choose Koqash Creations */}
          <WhyChooseUs />

          {/* Section 11: How It Works */}
          <ProcessSection />

          {/* Section 12: Testimonials */}
          <Testimonials />

          {/* Section 13: Frequently Asked Questions */}
          <FAQSection />

          {/* Section 14: Instagram Showcase */}
          <InstagramSection />

          {/* Section 15: Contact and Location */}
          <ContactSection />
        </main>

        {/* Section 16: Premium Footer */}
        <Footer />

        {/* Fixed Floating WhatsApp Conversion Button */}
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <KoqashWebsite />
    </LanguageProvider>
  );
}
