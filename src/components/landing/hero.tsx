import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { PhotoFrame } from './photo-frame';
import { BlurText } from './motion/blur-text';
import { Reveal } from './motion/reveal';

export function Hero() {
  return (
    <section
      className="py-8 md:py-16 lg:py-20 bg-white border-b border-slate-200 overflow-x-clip"
      aria-labelledby="hero-title"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col items-start min-w-0">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#976b08] mb-4 animate-hero-1">
              JBLCF Bacolod
            </span>

            <h1
              id="hero-title"
              className="text-fluid-h1 text-[#061220] max-w-[14ch]"
            >
              <BlurText text="Barcode attendance, recorded in seconds." />
            </h1>

            <p className="mt-5 text-fluid-body text-slate-700 max-w-[46ch] animate-hero-2">
              Scan a student ID card and save the attendance log in Philippine Standard Time.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4 animate-hero-3">
              <Button href="/login" variant="primary" size="lg">
                <span>Sign in</span>
                <ArrowRight className="w-4 h-4 text-[#deb033]" aria-hidden="true" />
              </Button>

              <a
                href="#how-it-works"
                className="min-h-[44px] px-3 inline-flex items-center text-base font-semibold text-[#0e294b] hover:text-[#1b4780] link-underline rounded-[8px]"
              >
                See how it works
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 w-full">
            <div className="relative animate-hero-frame">
              <PhotoFrame
                slot="hero-campus"
                aspectClassName="aspect-[4/3] sm:aspect-[4/5] md:aspect-[5/4]"
                sizes="(max-width: 1024px) 100vw, 48vw"
                priority
                showLabel
              >
                {/* Solid scrim for text legibility */}
                <div
                  className="absolute inset-0 bg-[#061220]/55 pointer-events-none"
                  aria-hidden="true"
                />

                <Reveal
                  direction="up"
                  delayMs={200}
                  className="absolute top-4 right-4 left-4 sm:left-auto sm:w-auto"
                >
                  <div className="inline-flex items-center gap-2.5 bg-white border border-slate-200 rounded-[12px] px-3.5 py-2.5 shadow-floating">
                    <CheckCircle2
                      className="w-5 h-5 text-emerald-700 shrink-0"
                      aria-hidden="true"
                    />
                    <div className="text-left">
                      <p className="text-xs font-bold text-[#0a1c33] leading-tight">
                        ID 2026-0412
                      </p>
                      <p className="text-xs text-slate-600 leading-tight mt-0.5">
                        Time In, 07:42 AM
                      </p>
                    </div>
                  </div>
                </Reveal>
              </PhotoFrame>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
