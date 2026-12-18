import React from 'react';
import { QrCode } from 'lucide-react';

export function CtaScannerScene() {
  return (
    <div data-scene="true" className="bg-[#0e294b] border border-[#1b4780] rounded-[20px] p-5 shadow-floating text-white w-full max-w-md">
      <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#143765]">
        <div className="flex items-center gap-2">
          <QrCode className="w-5 h-5 text-[#deb033]" aria-hidden="true" />
          <span className="text-sm font-semibold">Scanner Station</span>
        </div>
        <kbd className="px-2 py-0.5 rounded-[8px] bg-[#143765] border border-[#1b4780] text-xs font-mono text-[#fbf3d5]">
          F9
        </kbd>
      </div>

      <div className="mt-4 space-y-2.5 text-xs">
        <div className="flex items-center justify-between p-2.5 rounded-[12px] bg-[#0a1c33] border border-[#143765]">
          <span className="text-slate-200">Listening for scanner input</span>
          <span className="text-emerald-300 font-mono font-semibold">READY</span>
        </div>
        <div className="flex items-center justify-between px-1 text-slate-300 font-mono">
          <span>Last scan: 07:42:18 AM</span>
          <span>PHT UTC+8</span>
        </div>
      </div>
    </div>
  );
}
