'use client';

import React, { useState, useEffect } from 'react';
import {
  Search,
  Volume2,
  VolumeX,
  Scan,
  Clock,
  Menu,
  WifiOff,
  RefreshCw,
} from 'lucide-react';
import { cn, formatTime } from '@/lib/utils';
import {
  MOCK_ACADEMIC_TERM,
  MOCK_CAMPUS_NAME,
  MOCK_CAMPUS_LOCATION,
} from '@/lib/mock-data';

interface HeaderProps {
  scannerReady?: boolean;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  onOpenScannerStation: () => void;
  onOpenExportDialog?: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onOpenMobileMenu?: () => void;
  isOnline?: boolean;
  queuedCount?: number;
  onSync?: () => void;
}

export function Header({
  scannerReady = true,
  audioEnabled,
  onToggleAudio,
  onOpenScannerStation,
  searchQuery,
  onSearchChange,
  onOpenMobileMenu,
  isOnline = true,
  queuedCount = 0,
  onSync,
}: HeaderProps) {
  const [currentDate, setCurrentDate] = useState<Date | null>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setCurrentDate(new Date()));
    const interval = setInterval(() => {
      setCurrentDate(new Date());
    }, 1000);
    return () => {
      cancelAnimationFrame(frame);
      clearInterval(interval);
    };
  }, []);

  return (
    <header className="sticky top-0 bg-white border-b border-slate-200 px-4 sm:px-6 py-2.5 sm:py-0 sm:h-20 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shrink-0 z-20 pt-[max(10px,env(safe-area-inset-top))] sm:pt-0">
      {/* Row 1: Mobile Menu Toggle + Page Title + Quick Actions on mobile */}
      <div className="flex items-center justify-between gap-3 min-w-0">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-md border border-slate-200 text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E294B] shrink-0"
          >
            <Menu size={20} aria-hidden="true" />
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-base md:text-lg font-bold text-[#0A1C33] tracking-tight line-clamp-2 sm:truncate">
                Attendance Operations
              </h1>
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-[#E3ECF7] text-[#0E294B] border border-[#CBD5E1] shrink-0">
                {MOCK_ACADEMIC_TERM}
              </span>
            </div>
            <p className="hidden sm:block text-xs text-slate-500 font-medium truncate">
              {MOCK_CAMPUS_NAME} ({MOCK_CAMPUS_LOCATION})
            </p>
          </div>
        </div>

        {/* Mobile quick controls (Audio + Scanner) */}
        <div className="flex sm:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleAudio}
            className={cn(
              'min-w-[44px] min-h-[44px] rounded-md border flex items-center justify-center',
              audioEnabled
                ? 'border-slate-200 bg-slate-50 text-slate-700'
                : 'border-amber-200 bg-amber-50 text-amber-700'
            )}
            aria-label={audioEnabled ? 'Mute scanner audio' : 'Enable scanner audio'}
          >
            {audioEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>

          <button
            type="button"
            onClick={onOpenScannerStation}
            className="min-w-[44px] min-h-[44px] px-3 rounded-md bg-[#0E294B] text-white flex items-center justify-center"
            aria-label="Open Barcode Scanner Station"
          >
            <Scan size={18} className="text-[#DEB033]" />
          </button>
        </div>
      </div>

      {/* Row 2 (mobile) / Right Controls (sm+) */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0 w-full sm:w-auto">
        {/* Online / Offline Sync State Indicator (R4) */}
        <div className="hidden sm:flex items-center">
          {!isOnline ? (
            <div
              title="Device is currently offline. All turnstile scans are queued locally in browser storage."
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-amber-50 border border-amber-300 text-amber-800 text-xs font-semibold"
            >
              <WifiOff size={14} className="text-amber-600" />
              <span>Offline ({queuedCount} queued)</span>
            </div>
          ) : queuedCount > 0 ? (
            <button
              type="button"
              onClick={onSync}
              title="Click to flush and synchronize local queued records"
              className="min-h-[44px] sm:min-h-[36px] flex items-center gap-1.5 px-2.5 py-1 rounded bg-blue-50 border border-blue-300 text-blue-800 text-xs font-semibold hover:bg-blue-100 transition-colors"
            >
              <RefreshCw size={13} className="text-blue-600 animate-spin" />
              <span>Sync {queuedCount} Queued</span>
            </button>
          ) : (
            <div
              title="Connected. Scans recorded to local store."
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-emerald-50/80 border border-emerald-200 text-emerald-800 text-xs font-semibold"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Online</span>
            </div>
          )}
        </div>

        {/* Real-time Institutional PHT Clock */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-50 border border-slate-200 text-xs font-mono text-slate-700">
          <Clock size={14} className="text-[#0E294B]" />
          <span className="font-semibold text-slate-900">
            {currentDate ? formatTime(currentDate) : '--:--:-- --'}
          </span>
          <span className="text-slate-500">PHT</span>
        </div>

        {/* Global Search Bar */}
        <div className="relative flex-1 sm:w-48 md:w-64">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search ID, name, section..."
            aria-label="Search student ID, cadet name, or section"
            className="w-full min-h-[44px] sm:min-h-[38px] pl-9 pr-3 py-1.5 text-base sm:text-xs bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#0E294B] focus:border-[#0E294B] transition-colors"
          />
        </div>

        {/* Audio Feedback Button (sm+) */}
        <button
          type="button"
          onClick={onToggleAudio}
          className={cn(
            'hidden sm:flex min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] rounded-md border text-xs font-medium transition-colors items-center justify-center',
            audioEnabled
              ? 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              : 'border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100'
          )}
          title={audioEnabled ? 'Hardware Beep: Enabled' : 'Hardware Beep: Muted'}
          aria-label={audioEnabled ? 'Mute scanner audio' : 'Enable scanner audio'}
        >
          {audioEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>

        {/* Barcode Scanner Modal Launch Button (sm+) */}
        <button
          type="button"
          onClick={onOpenScannerStation}
          className="hidden sm:flex min-h-[44px] sm:min-h-[38px] items-center gap-2 px-3 py-1.5 rounded-md bg-[#0E294B] hover:bg-[#143765] text-white text-xs font-semibold shadow-sm transition-colors border border-[#0A1C33]"
          title={scannerReady ? 'Scanner listener active' : 'Scanner listener offline'}
        >
          <Scan size={14} className="text-[#DEB033]" aria-hidden="true" />
          <span className="font-mono">F9 / SCAN</span>
        </button>
      </div>
    </header>
  );
}
