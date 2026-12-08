import React from 'react';
import { Container } from '@/components/ui/container';
import { PhotoFrame } from './photo-frame';
import { ImageSlot } from './images';
import { Reveal } from './motion/reveal';

interface FeatureCard {
  slot: ImageSlot;
  title: string;
  caption: string;
  direction: 'left' | 'up' | 'right';
}

const FEATURES: FeatureCard[] = [
  {
    slot: 'howitworks-scanner',
    title: 'USB Scanner Ready',
    caption: 'Works with standard keyboard wedge barcode scanners.',
    direction: 'left',
  },
  {
    slot: 'roles-student',
    title: 'Offline Scan Queue',
    caption: 'Saves scans locally and syncs on reconnect.',
    direction: 'up',
  },
  {
    slot: 'roles-teacher',
    title: 'Session Control',
    caption: 'Open and close class muster in one click.',
    direction: 'up',
  },
  {
    slot: 'feature-roster',
    title: 'Printable Rosters',
    caption: 'Generate formatted attendance sheets and CSV exports.',
    direction: 'right',
  },
];

export function FeatureCards() {
  return (
    <section
      id="features"
      className="py-10 md:py-20 bg-[#f8fafc] border-b border-slate-200 overflow-x-clip"
      aria-labelledby="features-heading"
    >
      <Container>
        <h2 id="features-heading" className="text-fluid-h2 text-[#0a1c33] mb-8">
          Built for campus stations.
        </h2>

        <div
          tabIndex={0}
          role="region"
          aria-label="Campus station features"
          className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 md:grid md:grid-cols-2 lg:grid-cols-4 md:overflow-visible md:pb-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b5820a] rounded-[12px]"
        >
          {FEATURES.map((card, idx) => (
            <Reveal
              key={card.title}
              direction={card.direction}
              delayMs={idx * 80}
              className="w-[78vw] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none"
            >
              <article className="h-full bg-white border border-slate-200 rounded-[12px] overflow-hidden card-hover hover:border-slate-400">
                <PhotoFrame
                  slot={card.slot}
                  aspectClassName="aspect-[4/3]"
                  sizes="(max-width: 768px) 78vw, (max-width: 1024px) 46vw, 23vw"
                  className="rounded-none border-0 border-b border-slate-200"
                />
                <div className="p-4">
                  <h3 className="text-base font-bold text-[#0a1c33]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">
                    {card.caption}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
