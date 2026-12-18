import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { PhotoFrame } from './photo-frame';
import { ImageSlot } from './images';
import { Reveal } from './motion/reveal';
import {
  OfflineQueueThumbScene,
  PrintableRosterThumbScene,
  ScannerThumbScene,
  SessionControlThumbScene,
} from './scenes/feature-scenes';

interface FeatureCard {
  slot: ImageSlot;
  scene: React.ReactNode;
  title: string;
  caption: string;
  href: string;
  direction: 'left' | 'up' | 'right';
}

const FEATURES: FeatureCard[] = [
  {
    slot: 'howitworks-scanner',
    scene: <ScannerThumbScene />,
    title: 'USB Scanner Ready',
    caption: 'Works with standard keyboard wedge barcode scanners.',
    href: '#how-it-works',
    direction: 'left',
  },
  {
    slot: 'roles-student',
    scene: <OfflineQueueThumbScene />,
    title: 'Offline Scan Queue',
    caption: 'Saves scans locally and syncs on reconnect.',
    href: '#faq',
    direction: 'up',
  },
  {
    slot: 'roles-teacher',
    scene: <SessionControlThumbScene />,
    title: 'Session Control',
    caption: 'Open and close class muster in one click.',
    href: '#how-it-works',
    direction: 'up',
  },
  {
    slot: 'feature-roster',
    scene: <PrintableRosterThumbScene />,
    title: 'Printable Rosters',
    caption: 'Generate formatted attendance sheets and CSV exports.',
    href: '#staff',
    direction: 'right',
  },
];

export function FeatureCards() {
  return (
    <section
      id="features"
      className="py-8 md:py-24 bg-[#f1f6fc] border-b border-slate-200 overflow-x-clip"
      aria-labelledby="features-heading"
    >
      <Container>
        <h2 id="features-heading" className="text-fluid-h2 text-[#0a1c33] mb-6 md:mb-8 focus:outline-none">
          Features built for campus desks.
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
              className="w-[80vw] max-w-[310px] shrink-0 snap-start md:w-auto md:max-w-none"
            >
              <article className="h-full bg-white border border-slate-200 rounded-[12px] overflow-hidden flex flex-col card-hover hover:border-slate-400">
                <PhotoFrame
                  slot={card.slot}
                  scene={card.scene}
                  aspectClassName="aspect-[4/3]"
                  className="rounded-none border-0 border-b border-slate-200"
                />
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h3 className="text-[18px] font-bold text-[#0a1c33] leading-snug">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] text-slate-600 leading-snug">
                      {card.caption}
                    </p>
                  </div>
                  <a
                    href={card.href}
                    className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-[#0e294b] hover:text-[#1b4780] self-start rounded-[8px]"
                  >
                    <span>Learn more</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#b5820a]" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
