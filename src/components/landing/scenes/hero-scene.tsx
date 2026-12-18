'use client';

import React from 'react';
import { CheckCircle2, Clock, QrCode, ShieldCheck } from 'lucide-react';
import { Reveal } from '../motion/reveal';

const SAMPLE_ROWS = [
  { id: '2026-0412', name: 'Cadet Dela Cruz, J.', section: 'BSMT 2-Alpha', time: '07:42 AM', status: 'Present' },
  { id: '2026-0198', name: 'Cadet Alcantara, M.', section: 'BSMT 2-Alpha', time: '07:48 AM', status: 'Late' },
  { id: '2026-0305', name: 'Cadet Bautista, R.', section: 'BSME 1-Bravo', time: '07:39 AM', status: 'Present' },
  { id: '2026-0519', name: 'Cadet Villanueva, L.', section: 'BSME 1-Bravo', time: '11:55 AM', status: 'Time Out' },
];

export function HeroScene() {
  return (
    <div data-scene="true" className="relative w-full pt-3 pb-6 sm:pl-4 sm:pr-3">
      {/* Back offset layer for spatial depth */}
      <div
        className="hidden sm:block absolute left-0 right-6 top-6 bottom-0 rounded-[20px] bg-[#e3ecf7] border border-slate-200"
        aria-hidden="true"
      />

      {/* Main Product Scene Card */}
      <div className="relative bg-white border border-slate-200 rounded-[20px] shadow-floating overflow-hidden">
        {/* Top Terminal Bar */}
        <div className="bg-[#0a1c33] text-white px-4 py-3 flex items-center justify-between gap-2 border-b border-[#143765]">
          <div className="flex items-center gap-2 min-w-0">
            <QrCode className="w-4 h-4 text-[#deb033] shrink-0" aria-hidden="true" />
            <span className="text-xs font-semibold truncate">
              Morning Muster • BSMT 2-Alpha
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[8px] bg-[#143765] text-[#fbf3d5] text-xs font-medium shrink-0">
            <ShieldCheck className="w-3.5 h-3.5 text-[#deb033]" aria-hidden="true" />
            Session Open
          </span>
        </div>

        {/* Mini Roster Content */}
        <div className="p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-600 pb-2 border-b border-slate-200">
            <span className="font-semibold text-[#0a1c33]">Officer: Capt. Roberto M. Sian</span>
            <span className="font-mono">07:45 AM Cutoff</span>
          </div>

          <ul className="space-y-2" aria-label="Sample attendance log preview">
            {SAMPLE_ROWS.map((row, idx) => (
              <li
                key={row.id}
                className={`${idx === 3 ? 'hidden sm:flex' : 'flex'} items-center justify-between gap-3 p-2.5 rounded-[12px] bg-[#f8fafc] border border-slate-200`}
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0a1c33] truncate">
                    {row.name}
                  </p>
                  <p className="text-xs text-slate-600 font-mono">
                    {row.id} • {row.section}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="hidden sm:inline text-xs font-mono text-slate-600">
                    {row.time}
                  </span>
                  <span
                    className={
                      row.status === 'Present'
                        ? 'px-2.5 py-1 rounded-[8px] text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : row.status === 'Late'
                          ? 'px-2.5 py-1 rounded-[8px] text-xs font-semibold bg-[#fbf3d5] text-[#7d5705] border border-[#deb033]'
                          : 'px-2.5 py-1 rounded-[8px] text-xs font-semibold bg-[#e3ecf7] text-[#0e294b] border border-slate-300'
                    }
                  >
                    {row.status}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          {/* Code 128 Barcode Strip Footer */}
          <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-3">
            <div className="flex items-center gap-0.5 h-6" aria-hidden="true">
              {[3, 1, 2, 1, 4, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 2, 1].map((w, i) => (
                <span
                  key={i}
                  className="bg-[#0a1c33] h-full inline-block"
                  style={{ width: `${w * 2}px`, marginRight: i % 2 === 0 ? '2px' : '1px' }}
                />
              ))}
            </div>
            <span className="text-xs font-mono text-slate-600">
              Code 128 • Asia/Manila
            </span>
          </div>
        </div>
      </div>

      {/* Floating Chip 1: Top-right Scan Success */}
      <Reveal
        direction="up"
        delayMs={180}
        className="hidden sm:block absolute -top-1 right-0 z-10"
      >
        <div className="inline-flex items-center gap-2.5 bg-white border border-slate-200 rounded-[12px] px-3.5 py-2.5 shadow-floating">
          <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
          <div>
            <p className="text-xs font-bold text-[#0a1c33] leading-tight">ID 2026-0412</p>
            <p className="text-xs text-slate-600 leading-tight mt-0.5">Time In, 07:42 AM</p>
          </div>
        </div>
      </Reveal>

      {/* Floating Chip 2: Bottom-left Late Cutoff Flag */}
      <Reveal
        direction="up"
        delayMs={300}
        className="hidden sm:block absolute bottom-1 -left-2 z-10"
      >
        <div className="inline-flex items-center gap-2.5 bg-[#fffdf5] border border-[#deb033] rounded-[12px] px-3.5 py-2 shadow-floating">
          <Clock className="w-4 h-4 text-[#976b08] shrink-0" aria-hidden="true" />
          <div>
            <p className="text-xs font-bold text-[#7d5705] leading-tight">Late Recorded</p>
            <p className="text-xs text-slate-700 leading-tight mt-0.5">Past 07:45 AM PHT</p>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
