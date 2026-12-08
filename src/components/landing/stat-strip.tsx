import React from 'react';
import { Container } from '@/components/ui/container';
import { CountUp } from './motion/count-up';

const STATS = [
  {
    value: 1,
    prefix: '',
    suffix: ':1',
    label: 'One scan saves one attendance record.',
  },
  {
    value: 2,
    prefix: '',
    suffix: ' Modes',
    label: 'Time in and time out per session.',
  },
  {
    value: 8,
    prefix: 'UTC+',
    suffix: '',
    label: 'Philippine Standard Time cutoff.',
  },
];

export function StatStrip() {
  return (
    <section
      className="py-8 md:py-14 bg-[#f1f6fc] border-b border-slate-200"
      aria-label="System highlights"
    >
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="min-w-0">
              <p className="font-display text-4xl md:text-5xl font-bold text-[#0a1c33] tracking-tight">
                <CountUp
                  to={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </p>
              <p className="mt-2 text-sm md:text-base text-slate-700">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
