import React from 'react';
import { CheckSquare, PlayCircle, QrCode } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Reveal } from './motion/reveal';
import { StepCloseScene, StepOpenScene, StepScanScene } from './scenes/step-scenes';

const STEPS = [
  {
    number: '01',
    icon: PlayCircle,
    caption: 'Open a class attendance session.',
    scene: <StepOpenScene />,
  },
  {
    number: '02',
    icon: QrCode,
    caption: 'Scan student IDs at the desk.',
    scene: <StepScanScene />,
  },
  {
    number: '03',
    icon: CheckSquare,
    caption: 'Close session to mark absences.',
    scene: <StepCloseScene />,
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-8 md:py-24 bg-white border-b border-slate-200"
      aria-labelledby="how-heading"
    >
      <Container>
        <h2 id="how-heading" className="text-fluid-h2 text-[#0a1c33] mb-6 md:mb-10 focus:outline-none">
          How it works.
        </h2>

        <div className="relative">
          {/* Desktop horizontal connector line */}
          <div
            className="hidden md:block absolute top-6 left-12 right-12 h-px bg-slate-200"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.number} direction="up" delayMs={index * 90}>
                  <div className="relative pl-12 md:pl-0 h-full">
                    {/* Mobile vertical timeline line */}
                    {index < STEPS.length - 1 && (
                      <div
                        className="md:hidden absolute left-5 top-12 bottom-[-24px] w-px bg-slate-200"
                        aria-hidden="true"
                      />
                    )}

                    {/* Step Badge */}
                    <div className="md:mb-4 flex items-center gap-3">
                      <div className="absolute left-0 top-0 md:static w-11 h-11 rounded-[12px] bg-[#0a1c33] text-[#deb033] font-display text-lg font-bold flex items-center justify-center shrink-0">
                        {step.number}
                      </div>
                      <Icon className="hidden md:block w-5 h-5 text-[#0e294b]" aria-hidden="true" />
                    </div>

                    <div className="p-5 bg-[#f8fafc] border border-slate-200 rounded-[12px]">
                      <p className="text-[17px] font-semibold text-[#0a1c33]">
                        {step.caption}
                      </p>
                      {step.scene}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
