import React from 'react';

export function StepOpenScene() {
  return (
    <div data-scene="true" className="mt-4 p-3 rounded-[12px] bg-white border border-slate-200 flex items-center justify-between gap-2 text-xs">
      <span className="font-semibold text-[#0a1c33]">BSMT 2-Alpha</span>
      <span className="px-2 py-0.5 rounded-[8px] bg-[#0a1c33] text-[#fbf3d5] font-medium">
        Open • 07:45 AM
      </span>
    </div>
  );
}

export function StepScanScene() {
  return (
    <div data-scene="true" className="mt-4 p-3 rounded-[12px] bg-white border border-slate-200 flex items-center justify-between gap-2 text-xs">
      <span className="font-mono text-slate-700">ID 2026-0412</span>
      <span className="px-2 py-0.5 rounded-[8px] bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold">
        07:41 AM PHT
      </span>
    </div>
  );
}

export function StepCloseScene() {
  return (
    <div data-scene="true" className="mt-4 p-3 rounded-[12px] bg-white border border-slate-200 flex items-center justify-between gap-2 text-xs">
      <span className="font-semibold text-[#0a1c33]">Session Closed</span>
      <span className="font-mono text-slate-700">24P • 2L • 1A</span>
    </div>
  );
}
