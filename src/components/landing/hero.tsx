import React from 'react';
import { ArrowRight, Barcode, CloudOff, FileSpreadsheet } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { BlurText } from './motion/blur-text';
import { HeroScene } from './scenes/hero-scene';

const TRUST_FACTS = [
  { icon: Barcode, label: 'Code 128 IDs' },
  { icon: CloudOff, label: 'Offline scan queue' },
  { icon: FileSpreadsheet, label: 'CSV and print' },
];

export function Hero() {
  return (
    <section
      className="bg-[#f8fafc] border-b border-slate-200 pt-6 pb-12 md:pt-12 md:pb-24 lg:min-h-[min(calc(100dvh-64px),740px)] flex items-center overflow-x-clip"
      aria-labelledby="hero-title"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col items-start min-w-0">
            <h1
              id="hero-title"
              className="text-fluid-h1 text-[#061220] max-w-[11ch]"
            >
              <BlurText text="Barcode attendance, recorded in seconds." />
            </h1>

            <p className="mt-5 text-[17px] leading-relaxed text-slate-700 max-w-[44ch] animate-hero-2">
              Scan a student ID card at the desk and save the attendance log in Philippine Standard Time.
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

            <ul
              className="mt-8 pt-6 border-t border-slate-200 w-full grid grid-cols-1 sm:grid-cols-3 gap-3 animate-hero-4"
              aria-label="Core capabilities"
            >
              {TRUST_FACTS.map((fact) => {
                const Icon = fact.icon;
                return (
                  <li key={fact.label} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                    <Icon className="w-4 h-4 text-[#976b08] shrink-0" aria-hidden="true" />
                    <span>{fact.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-6 w-full animate-hero-frame">
            <HeroScene />
          </div>
        </div>
      </Container>
    </section>
  );
}
