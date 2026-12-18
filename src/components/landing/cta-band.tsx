import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { CtaScannerScene } from './scenes/cta-scene';

export function CtaBand() {
  return (
    <section
      className="relative py-8 md:py-16 bg-[#061220] text-white border-b border-[#143765] overflow-visible"
      aria-labelledby="cta-heading"
    >
      {/* Subtle 9% solid-color dot pattern (zero gradients) */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.09] pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <pattern id="cta-dots" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.5" fill="#ffffff" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#cta-dots)" />
      </svg>

      <Container className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <h2 id="cta-heading" className="text-fluid-h2 text-white">
            Ready for morning muster.
          </h2>
          <p className="text-[17px] text-slate-200 max-w-[44ch]">
            Sign in to open a class session, scan student IDs, and export daily attendance rosters.
          </p>
          <div className="pt-2">
            <Button href="/login" variant="gold" size="lg">
              <span>Access terminal</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5 lg:-mt-20 flex justify-start lg:justify-end">
          <CtaScannerScene />
        </div>
      </Container>
    </section>
  );
}
