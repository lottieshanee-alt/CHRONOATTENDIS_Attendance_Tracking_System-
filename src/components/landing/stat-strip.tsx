import React from 'react';
import { ArrowLeftRight, Clock, FileSpreadsheet, ShieldCheck } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { CountUp } from './motion/count-up';

const STATS = [
  {
    icon: ShieldCheck,
    numericValue: 1,
    prefix: '',
    suffix: ' : 1',
    displayText: null,
    label: '1 scan = 1 record',
  },
  {
    icon: ArrowLeftRight,
    numericValue: null,
    prefix: '',
    suffix: '',
    displayText: 'In & Out',
    label: 'Time in and time out',
  },
  {
    icon: Clock,
    numericValue: 8,
    prefix: 'UTC+',
    suffix: '',
    displayText: null,
    label: 'PHT (UTC+8) clock',
  },
  {
    icon: FileSpreadsheet,
    numericValue: null,
    prefix: '',
    suffix: '',
    displayText: 'CSV + Print',
    label: 'CSV and print',
  },
];

export function StatStrip() {
  return (
    <section
      className="relative z-10 -mt-6 md:-mt-12 pb-6 md:pb-12"
      aria-label="System highlights"
    >
      <Container>
        <div className="bg-white border border-slate-200 rounded-[12px] shadow-raised p-4 sm:p-6 md:p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="flex items-start gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-[12px] bg-[#fbf3d5] border border-[#deb033]/50 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#7d5705]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-2xl sm:text-3xl font-bold text-[#0a1c33] leading-tight">
                      {stat.numericValue !== null ? (
                        <CountUp
                          to={stat.numericValue}
                          prefix={stat.prefix}
                          suffix={stat.suffix}
                        />
                      ) : (
                        stat.displayText
                      )}
                    </p>
                    <p className="mt-1 text-sm sm:text-[15px] text-slate-600">
                      {stat.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
