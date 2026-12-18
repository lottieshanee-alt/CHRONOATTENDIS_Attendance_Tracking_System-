import React from 'react';
import { ArrowRight, FileSpreadsheet, ListFilter, QrCode } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Reveal } from './motion/reveal';
import { RosterScene } from './scenes/roster-scene';

const STAFF_ACTIONS = [
  {
    num: '01',
    icon: QrCode,
    title: 'Scan',
    detail: 'Read any Code 128 student ID at the desk.',
  },
  {
    num: '02',
    icon: ListFilter,
    title: 'Review',
    detail: 'Filter daily attendance logs by class section.',
  },
  {
    num: '03',
    icon: FileSpreadsheet,
    title: 'Report',
    detail: 'Export sanitized CSV files or print class rosters.',
  },
];

export function StaffSplit() {
  return (
    <section
      id="staff"
      className="py-8 md:py-20 bg-white border-b border-slate-200 overflow-x-clip"
      aria-labelledby="staff-heading"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <Reveal direction="left">
              <RosterScene />
            </Reveal>
          </div>

          <div className="lg:col-span-6 min-w-0 flex flex-col justify-center">
            <Reveal direction="right">
              <h2 id="staff-heading" className="text-fluid-h2 text-[#0a1c33] focus:outline-none">
                How staff use it.
              </h2>

              <ul className="mt-6 divide-y divide-slate-200 border-t border-b border-slate-200">
                {STAFF_ACTIONS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.title} className="py-4 flex items-start gap-4">
                      <span className="font-mono text-xs font-bold text-[#976b08] bg-[#fbf3d5] px-2 py-1 rounded-[8px] shrink-0 mt-0.5">
                        {item.num}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4 text-[#0e294b] shrink-0" aria-hidden="true" />
                          <span className="font-semibold text-[17px] text-[#0a1c33]">
                            {item.title}
                          </span>
                        </div>
                        <p className="mt-1 text-[17px] text-slate-600 leading-snug">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  );
                })}
                <li className="py-3">
                  <a
                    href="#how-it-works"
                    className="min-h-[44px] inline-flex items-center gap-2 text-base font-semibold text-[#0e294b] hover:text-[#1b4780] link-underline rounded-[8px]"
                  >
                    <span>See the full workflow</span>
                    <ArrowRight className="w-4 h-4 text-[#b5820a]" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
