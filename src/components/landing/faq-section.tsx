'use client';

import React, { useState } from 'react';
import { ChevronDown, LifeBuoy } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { cn } from '@/lib/utils';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: 'What scanner hardware works?',
    answer:
      'Any standard USB or Bluetooth keyboard wedge barcode scanner works without extra drivers.',
  },
  {
    question: 'How are duplicate scans handled?',
    answer:
      'Repeated scans for the same student on the same day are blocked with a warning.',
  },
  {
    question: 'What if a student forgot an ID?',
    answer:
      'Staff can record a manual entry from the directory with a required reason.',
  },
  {
    question: 'How is lateness calculated?',
    answer:
      'Every scan is checked against Philippine Standard Time and your saved cutoff setting.',
  },
  {
    question: 'Can attendance records be exported?',
    answer:
      'Yes. Export filtered CSV files or print formatted class rosters with signatory blocks.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-8 md:py-24 bg-[#f8fafc] border-b border-slate-200"
      aria-labelledby="faq-heading"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          {/* Left Column: Intro + Support Card */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 id="faq-heading" className="text-fluid-h2 text-[#0a1c33] focus:outline-none">
                Common questions.
              </h2>
              <p className="mt-3 text-[17px] text-slate-600 max-w-[40ch]">
                Scanner hardware, cutoff times, and class rosters.
              </p>
            </div>

            <div className="p-5 bg-white border border-slate-200 rounded-[12px] shadow-raised space-y-2.5">
              <div className="flex items-center gap-2.5">
                <div className="w-11 h-11 rounded-[12px] bg-[#fbf3d5] border border-[#deb033]/50 flex items-center justify-center shrink-0">
                  <LifeBuoy className="w-5 h-5 text-[#7d5705]" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-[#0a1c33]">
                  Still need help?
                </h3>
              </div>
              <p className="text-[15px] text-slate-600">
                Contact the campus registrar or MIS office for station accounts.
              </p>
            </div>
          </div>

          {/* Right Column: Full-width Accordion */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-[12px] px-5 sm:px-6 divide-y divide-slate-200">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              const headingId = `faq-h-${index}`;
              const panelId = `faq-p-${index}`;

              return (
                <div key={faq.question} className="py-2">
                  <button
                    type="button"
                    id={headingId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full min-h-[48px] flex items-center justify-between text-left gap-4 py-2 rounded-[8px]"
                  >
                    <span className="text-base font-semibold text-[#0a1c33]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={20}
                      className={cn(
                        'text-slate-600 transition-transform duration-240 ease-institutional shrink-0',
                        isOpen && 'rotate-180 text-[#0e294b]'
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={headingId}
                    className={cn(
                      'grid transition-[grid-template-rows] duration-240 ease-institutional faq-accordion-panel',
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-4 pt-1 text-[15px] sm:text-base text-slate-600 max-w-[60ch]">
                        {faq.answer}
                      </p>
                    </div>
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
