import React from 'react';
import { Nav } from '@/components/landing/nav';
import { Hero } from '@/components/landing/hero';
import { StatStrip } from '@/components/landing/stat-strip';
import { StaffSplit } from '@/components/landing/staff-split';
import { FeatureCards } from '@/components/landing/feature-cards';
import { HowItWorks } from '@/components/landing/how-it-works';
import { FaqSection } from '@/components/landing/faq-section';
import { CtaBand } from '@/components/landing/cta-band';
import { Footer } from '@/components/landing/footer';

export default function LandingPage() {
  return (
    <>
      <Nav />
      <main id="main-content" className="flex-1 overflow-x-clip">
        <Hero />
        <StatStrip />
        <StaffSplit />
        <FeatureCards />
        <HowItWorks />
        <FaqSection />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
