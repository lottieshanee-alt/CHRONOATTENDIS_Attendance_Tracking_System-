import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';

export function CtaBand() {
  return (
    <section
      className="relative py-10 md:py-20 bg-[#061220] text-white border-b border-[#143765] overflow-hidden"
      aria-labelledby="cta-heading"
    >
      {/* Subtle 5% solid-color dot pattern (zero gradients) */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.05] pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <pattern id="cta-dots" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.5" fill="#ffffff" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#cta-dots)" />
      </svg>

      <Container className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <h2 id="cta-heading" className="text-fluid-h2 text-white">
          Ready for morning muster.
        </h2>

        <Button href="/login" variant="gold" size="lg" className="shrink-0 self-start sm:self-auto">
          <span>Access terminal</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Button>
      </Container>
    </section>
  );
}
