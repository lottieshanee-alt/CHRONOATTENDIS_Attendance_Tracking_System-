import React from 'react';
import { PlayCircle, QrCode, CheckSquare } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Reveal } from './motion/reveal';

const STEPS = [
  {
    number: '01',
    icon: PlayCircle,
    caption: 'Open a class attendance session.',
  },
  {
    number: '02',
    icon: QrCode,
    caption: 'Scan student IDs at the desk.',
  },
  {
    number: '03',
    icon: CheckSquare,
    caption: 'Close session to mark absences.',
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-10 md:py-20 bg-white border-b border-slate-200"
      aria-labelledby="how-heading"
    >
      <Container>
        <h2 id="how-heading" className="text-fluid-h2 text-[#0a1c33] mb-6 md:mb-10">
          Three steps per session.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.number} direction="up" delayMs={index * 90}>
                <div className="p-6 bg-[#f8fafc] border border-slate-200 rounded-[12px] h-full">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-display text-3xl font-bold text-[#976b08]">
                      {step.number}
                    </span>
                    <Icon className="w-6 h-6 text-[#0e294b]" aria-hidden="true" />
                  </div>
                  <p className="text-base font-medium text-[#0a1c33]">
                    {step.caption}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
