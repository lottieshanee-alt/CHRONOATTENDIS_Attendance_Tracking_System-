import React from 'react';
import { Container } from '@/components/ui/container';
import { PhotoFrame } from './photo-frame';
import { Reveal } from './motion/reveal';

const STAFF_ACTIONS = [
  {
    title: 'Scan',
    detail: 'Read any Code 128 student ID.',
  },
  {
    title: 'Review',
    detail: 'Filter daily logs by class section.',
  },
  {
    title: 'Report',
    detail: 'Export CSV or print class rosters.',
  },
];

export function StaffSplit() {
  return (
    <section
      id="staff"
      className="py-10 md:py-20 bg-white border-b border-slate-200 overflow-x-clip"
      aria-labelledby="staff-heading"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <Reveal direction="left">
              <div className="relative pl-4 pb-4">
                <div
                  className="absolute left-0 bottom-0 right-4 top-4 rounded-[20px] bg-[#e3ecf7]"
                  aria-hidden="true"
                />
                <PhotoFrame
                  slot="howitworks-scanner"
                  aspectClassName="aspect-[4/3]"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  showLabel
                  className="relative"
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6 min-w-0">
            <Reveal direction="right">
              <h2 id="staff-heading" className="text-fluid-h2 text-[#0a1c33]">
                What staff do each period.
              </h2>

              <ul className="mt-8 space-y-5">
                {STAFF_ACTIONS.map((item) => (
                  <li
                    key={item.title}
                    className="flex items-baseline gap-4 border-b border-slate-200 pb-4 last:border-b-0 last:pb-0"
                  >
                    <span className="font-display text-xl font-bold text-[#976b08] shrink-0 w-20">
                      {item.title}
                    </span>
                    <span className="text-base text-slate-700">
                      {item.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
