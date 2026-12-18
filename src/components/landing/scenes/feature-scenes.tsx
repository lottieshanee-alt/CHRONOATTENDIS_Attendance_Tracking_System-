import React from 'react';
import { CheckCircle2, CloudOff, Play, Printer, RefreshCw } from 'lucide-react';

export function ScannerThumbScene() {
  return (
    <div className="w-full h-full bg-[#f1f6fc] p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono font-semibold text-[#0e294b]">USB HID Wedge</span>
        <span className="px-2 py-0.5 rounded-[8px] bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
          &lt; 50ms burst
        </span>
      </div>
      <div className="my-auto bg-white border border-slate-200 rounded-[12px] p-3 flex items-center justify-between gap-2 shadow-raised">
        <div className="flex items-center gap-0.5 h-7" aria-hidden="true">
          {[2, 1, 3, 1, 2, 2, 1, 3, 1, 2, 1, 2].map((w, i) => (
            <span key={i} className="bg-[#0a1c33] h-full inline-block" style={{ width: `${w * 2}px`, marginRight: '2px' }} />
          ))}
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800">
          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
          Verified
        </span>
      </div>
    </div>
  );
}

export function OfflineQueueThumbScene() {
  return (
    <div className="w-full h-full bg-[#fffdf5] p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#7d5705]">
          <CloudOff className="w-3.5 h-3.5" aria-hidden="true" />
          Offline Queue
        </span>
        <span className="px-2 py-0.5 rounded-[8px] bg-[#fbf3d5] border border-[#deb033] text-[#7d5705] text-xs font-mono font-semibold">
          3 queued
        </span>
      </div>
      <div className="my-auto bg-white border border-slate-200 rounded-[12px] p-3 flex items-center justify-between shadow-raised">
        <span className="text-xs font-medium text-[#0a1c33]">Saved on device</span>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0e294b]">
          <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
          Auto-sync
        </span>
      </div>
    </div>
  );
}

export function SessionControlThumbScene() {
  return (
    <div className="w-full h-full bg-[#e3ecf7] p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-[#0a1c33]">BSMT 2-Alpha</span>
        <span className="text-xs font-mono text-slate-700">07:45 AM</span>
      </div>
      <div className="my-auto bg-white border border-slate-200 rounded-[12px] p-3 flex items-center justify-between shadow-raised">
        <span className="text-xs font-semibold text-[#0a1c33]">Session Control</span>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[8px] bg-[#0a1c33] text-[#fbf3d5] text-xs font-semibold">
          <Play className="w-3 h-3 text-[#deb033]" aria-hidden="true" />
          Open
        </span>
      </div>
    </div>
  );
}

export function PrintableRosterThumbScene() {
  return (
    <div className="w-full h-full bg-[#f1f6fc] p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-[#0a1c33]">Class Sheet</span>
        <Printer className="w-4 h-4 text-[#0e294b]" aria-hidden="true" />
      </div>
      <div className="my-auto bg-white border border-slate-200 rounded-[12px] p-3 space-y-2 shadow-raised">
        <div className="flex justify-between text-xs text-slate-700 border-b border-slate-200 pb-1">
          <span>Present: 24</span>
          <span>Late: 2</span>
          <span>Absent: 1</span>
        </div>
        <div className="flex justify-between text-xs font-mono text-slate-600 pt-1">
          <span>Prepared by ____</span>
          <span>Noted by ____</span>
        </div>
      </div>
    </div>
  );
}
