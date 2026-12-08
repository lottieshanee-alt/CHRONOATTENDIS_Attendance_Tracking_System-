'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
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
      className="py-10 md:py-20 bg-white border-b border-slate-200"
      aria-labelledby="faq-heading"
    >
      <Container>
        <div className="max-w-3xl">
          <h2 id="faq-heading" className="text-fluid-h2 text-[#0a1c33] mb-6">
            Common questions.
          </h2>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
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
                        'text-slate-500 transition-transform duration-200 shrink-0',
                        isOpen && 'rotate-180 text-[#0e294b]'
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={headingId}
                      className="pb-4 pt-1 text-base text-slate-600 max-w-[60ch]"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
