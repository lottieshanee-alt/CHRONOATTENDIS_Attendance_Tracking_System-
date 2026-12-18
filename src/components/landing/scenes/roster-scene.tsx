import React from 'react';
import { Download, Filter, Printer } from 'lucide-react';

const ROSTER_LOGS = [
  { id: '2026-0412', name: 'Cadet Dela Cruz, J.', gate: 'Room 204', time: '07:42:11 AM', badge: 'Present' },
  { id: '2026-0198', name: 'Cadet Alcantara, M.', gate: 'Room 204', time: '07:48:03 AM', badge: 'Late' },
  { id: '2026-0305', name: 'Cadet Bautista, R.', gate: 'Room 204', time: '07:40:27 AM', badge: 'Present' },
];

export function RosterScene() {
  return (
    <div data-scene="true" className="relative pl-4 pb-4">
      <div
        className="absolute left-0 bottom-0 right-4 top-4 rounded-[20px] bg-[#e3ecf7] border border-slate-200"
        aria-hidden="true"
      />
      <div className="relative bg-white border border-slate-200 rounded-[20px] shadow-raised overflow-hidden">
        <div className="px-4 py-3 bg-[#f1f6fc] border-b border-slate-200 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-[#0e294b]" aria-hidden="true" />
            <span className="text-xs font-semibold text-[#0a1c33]">
              Section: BSMT 2-Alpha
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-[8px] bg-white border border-slate-200 text-xs font-medium text-[#0e294b]">
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              CSV
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-[8px] bg-[#0e294b] text-white text-xs font-medium">
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              Print
            </span>
          </div>
        </div>

        <div className="p-4 space-y-2.5">
          {ROSTER_LOGS.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 p-3 rounded-[12px] border border-slate-200 bg-white"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#0a1c33] truncate">{item.name}</p>
                <p className="text-xs text-slate-600 font-mono">
                  {item.id} • {item.gate}
                </p>
              </div>
              <div className="text-right shrink-0">
                <span
                  className={
                    item.badge === 'Present'
                      ? 'inline-block px-2 py-0.5 rounded-[8px] text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'inline-block px-2 py-0.5 rounded-[8px] text-xs font-semibold bg-[#fbf3d5] text-[#7d5705] border border-[#deb033]'
                  }
                >
                  {item.badge}
                </span>
                <p className="text-xs font-mono text-slate-600 mt-1">{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
