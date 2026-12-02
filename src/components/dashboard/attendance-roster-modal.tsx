'use client';

import React, { useMemo, useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  ColumnDef,
  flexRender,
  SortingState,
} from '@tanstack/react-table';
import { AttendanceRecord } from '@/types/attendance';
import {
  Search,
  ArrowUpDown,
  Download,
  ChevronLeft,
  ChevronRight,
  Printer,
  Calendar,
  Filter,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  toCsv,
  ATTENDANCE_RECORD_CSV_COLUMNS,
  downloadCsvFile,
  filterRecordsByDateRange,
} from '@/lib/csv';
import { formatDatePHT, formatTimePHT, getManilaDateKey } from '@/lib/time';
import { Modal } from '@/components/ui/modal';

interface AttendanceRosterModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: AttendanceRecord[];
}

export function AttendanceRosterModal({
  isOpen,
  onClose,
  data,
}: AttendanceRosterModalProps) {
  const [globalFilter, setGlobalFilter] = useState('');
  const [sorting, setSorting] = useState<SortingState>([]);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sectionFilter, setSectionFilter] = useState<string>('all');
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');

  // Extract unique sections for dropdown
  const uniqueSections = useMemo(() => {
    const set = new Set<string>();
    data.forEach((r) => {
      if (r.yearSection) set.add(r.yearSection);
    });
    return Array.from(set).sort();
  }, [data]);

  // Date range & status filtering (R17)
  const filteredData = useMemo(() => {
    let result = data;

    // Apply date range filter
    if (startDate || endDate) {
      result = filterRecordsByDateRange(result, startDate, endDate);
    }

    // Apply status filter
    if (statusFilter !== 'all') {
      result = result.filter((item) => item.status === statusFilter);
    }

    // Apply section filter
    if (sectionFilter !== 'all') {
      result = result.filter((item) => item.yearSection === sectionFilter);
    }

    return result;
  }, [data, startDate, endDate, statusFilter, sectionFilter]);

  // Compute summary KPI metrics for the filtered subset (R17)
  const stats = useMemo(() => {
    const valid = filteredData.filter((r) => !r.voidedAt);
    const present = valid.filter((r) => r.status === 'present').length;
    const late = valid.filter((r) => r.status === 'late').length;
    const absent = valid.filter((r) => r.status === 'absent').length;
    const excused = valid.filter((r) => r.status === 'excused').length;
    const total = valid.length;
    const rate =
      total > 0
        ? Math.round(((present + late + excused) / total) * 100)
        : 100;

    return { total, present, late, absent, excused, rate };
  }, [filteredData]);

  // Preset date filters
  const applyPreset = (preset: 'today' | '7days' | '30days' | 'all') => {
    const today = getManilaDateKey(new Date());
    if (preset === 'today') {
      setStartDate(today);
      setEndDate(today);
    } else if (preset === '7days') {
      const d = new Date();
      d.setDate(d.getDate() - 7);
      setStartDate(getManilaDateKey(d));
      setEndDate(today);
    } else if (preset === '30days') {
      const d = new Date();
      d.setDate(d.getDate() - 30);
      setStartDate(getManilaDateKey(d));
      setEndDate(today);
    } else {
      setStartDate('');
      setEndDate('');
    }
  };

  const columns = useMemo<ColumnDef<AttendanceRecord>[]>(
    () => [
      {
        accessorKey: 'studentNumber',
        header: 'Student ID',
        cell: (info) => (
          <span className="font-mono font-semibold text-slate-900">
            {info.getValue() as string}
          </span>
        ),
      },
      {
        accessorKey: 'studentName',
        header: 'Cadet / Student Full Name',
        cell: (info) => (
          <div className="font-medium text-slate-900">
            {info.getValue() as string}
          </div>
        ),
      },
      {
        accessorKey: 'yearSection',
        header: 'Section',
        cell: (info) => (
          <span className="font-semibold text-[#0E294B]">
            {info.getValue() as string}
          </span>
        ),
      },
      {
        accessorKey: 'timestamp',
        header: 'Date & Time (PHT)',
        cell: (info) => {
          const val = info.getValue() as string;
          return (
            <div className="font-mono text-xs text-slate-600">
              <span className="font-semibold text-slate-800 block">
                {formatDatePHT(val)}
              </span>
              <span className="text-[11px] text-slate-500">{formatTimePHT(val)}</span>
            </div>
          );
        },
      },
      {
        accessorKey: 'scannerLocation',
        header: 'Gate / Station',
        cell: (info) => (
          <span className="text-xs text-slate-600 truncate max-w-[140px] block">
            {(info.getValue() as string) || 'Gate 1 Turnstile'}
          </span>
        ),
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: (info) => {
          const status = (info.getValue() as string) || 'present';
          const isVoided = Boolean(info.row.original.voidedAt);

          if (isVoided) {
            return (
              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-500 border border-slate-300">
                VOIDED
              </span>
            );
          }

          return (
            <span
              className={cn(
                'px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border',
                status === 'present'
                  ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                  : status === 'late'
                    ? 'bg-amber-100 text-amber-900 border-amber-300'
                    : status === 'absent'
                      ? 'bg-red-100 text-red-900 border-red-300'
                      : 'bg-blue-100 text-blue-900 border-blue-300'
              )}
            >
              {status}
            </span>
          );
        },
      },
    ],
    []
  );

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: filteredData,
    columns,
    state: {
      globalFilter,
      sorting,
    },
    onGlobalFilterChange: setGlobalFilter,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
  });

  // Client-side CSV Download with formula injection defense and BOM (H2, R17)
  const handleExportCSV = () => {
    const csvContent = toCsv(ATTENDANCE_RECORD_CSV_COLUMNS, filteredData);
    const dateRangeLabel =
      startDate && endDate ? `${startDate}_to_${endDate}` : 'All_Time';
    const fileName = `JBLCF_Attendance_Report_${dateRangeLabel}.csv`;
    downloadCsvFile(fileName, csvContent);
  };

  // Institutional Print Report View with Letterhead & Signatories (R18)
  const handlePrintOfficialReport = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const rangeLabel =
      startDate && endDate
        ? `${startDate} to ${endDate}`
        : startDate
          ? `From ${startDate}`
          : endDate
            ? `Until ${endDate}`
            : 'All Historical Records';

    const sectionLabel = sectionFilter === 'all' ? 'All Sections' : sectionFilter;
    const statusLabel = statusFilter === 'all' ? 'All Statuses' : statusFilter.toUpperCase();

    const tableRows = filteredData
      .map((r, i) => {
        return `
        <tr>
          <td>${i + 1}</td>
          <td style="font-family: monospace; font-weight: bold;">${r.studentNumber}</td>
          <td>${r.studentName}</td>
          <td>${r.yearSection}</td>
          <td>${formatDatePHT(r.timestamp)} ${formatTimePHT(r.timestamp)}</td>
          <td style="text-transform: uppercase; font-weight: bold;">${r.status}</td>
          <td>${r.scannerLocation || 'Turnstile'}</td>
        </tr>
      `;
      })
      .join('');

    printWindow.document.write(`
      <html>
        <head>
          <title>Institutional Attendance Report - JBLCF-Bacolod</title>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; padding: 30px; color: #0A1C33; font-size: 11px; }
            .header { text-align: center; border-bottom: 2px solid #0E294B; padding-bottom: 12px; margin-bottom: 16px; }
            .inst { font-size: 15px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.05em; color: #0E294B; }
            .subinst { font-size: 11px; color: #475569; margin-top: 2px; }
            .title { font-size: 14px; font-weight: bold; text-transform: uppercase; margin-top: 8px; color: #976b08; }
            .meta-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; background: #F8FAFC; border: 1px solid #E2E8F0; padding: 10px; border-radius: 6px; margin-bottom: 16px; font-size: 11px; }
            .stat-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; margin-bottom: 16px; text-align: center; }
            .stat-box { border: 1px solid #CBD5E1; padding: 8px; border-radius: 4px; background: #FFF; }
            .stat-num { font-size: 14px; font-weight: bold; display: block; color: #0E294B; }
            .stat-lbl { font-size: 9px; text-transform: uppercase; color: #64748B; font-weight: bold; }
            table { width: 100%; border-collapse: collapse; margin-bottom: 30px; font-size: 10px; }
            th { background: #0E294B; color: #FFF; text-align: left; padding: 6px 8px; text-transform: uppercase; font-size: 9px; }
            td { padding: 5px 8px; border-bottom: 1px solid #E2E8F0; }
            tr { page-break-inside: avoid; }
            .signatory-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-top: 40px; page-break-inside: avoid; }
            .sign-box { border-top: 1px solid #0E294B; padding-top: 6px; text-align: center; }
            .sign-title { font-size: 10px; color: #475569; text-transform: uppercase; }
            .sign-name { font-size: 11px; font-weight: bold; margin-top: 2px; color: #0A1C33; }
            @media print { button { display: none; } }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="inst">John B. Lacson Colleges Foundation – Bacolod</div>
            <div class="subinst">Alijis, Bacolod City • Academic Affairs &amp; Maritime Registry</div>
            <div class="title">Official Attendance and Registry Ledger</div>
          </div>
          <div class="meta-grid">
            <div><strong>Date Coverage:</strong> ${rangeLabel}</div>
            <div><strong>Academic Section:</strong> ${sectionLabel}</div>
            <div><strong>Status Scope:</strong> ${statusLabel}</div>
            <div><strong>Report Generated:</strong> ${formatDatePHT(new Date())}</div>
            <div><strong>Total Log Entries:</strong> ${filteredData.length} records</div>
            <div><strong>System:</strong> ChronoAttendis Barcode Tracking</div>
          </div>
          <div class="stat-grid">
            <div class="stat-box"><span class="stat-num">${stats.rate}%</span><span class="stat-lbl">Attendance Rate</span></div>
            <div class="stat-box"><span class="stat-num">${stats.present}</span><span class="stat-lbl">Present</span></div>
            <div class="stat-box"><span class="stat-num">${stats.late}</span><span class="stat-lbl">Late</span></div>
            <div class="stat-box"><span class="stat-num">${stats.absent}</span><span class="stat-lbl">Absent</span></div>
            <div class="stat-box"><span class="stat-num">${stats.total}</span><span class="stat-lbl">Total Checked</span></div>
          </div>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Student ID</th>
                <th>Full Name</th>
                <th>Section</th>
                <th>Date &amp; Time (PHT)</th>
                <th>Status</th>
                <th>Gate / Station</th>
              </tr>
            </thead>
            <tbody>
              ${tableRows || '<tr><td colspan="7" style="text-align: center; padding: 20px;">No attendance records found.</td></tr>'}
            </tbody>
          </table>
          <div class="signatory-grid">
            <div class="sign-box">
              <div class="sign-title">Prepared By:</div>
              <div class="sign-name">Duty Faculty / Registrar Officer</div>
            </div>
            <div class="sign-box">
              <div class="sign-title">Noted &amp; Verified By:</div>
              <div class="sign-name">Dean, College of Maritime Education</div>
            </div>
            <div class="sign-box">
              <div class="sign-title">Approved By:</div>
              <div class="sign-name">College Administrator</div>
            </div>
          </div>
          <script>window.onload = function() { window.print(); };</script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Official Attendance Roster & Date-Range Ledger"
      maxWidth="4xl"
    >
      <div className="space-y-4 text-xs">
        {/* Date-Range and Quick Range Presets (R17) */}
        <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center gap-1.5">
                <Calendar size={14} className="text-slate-500" />
                <span className="font-semibold text-slate-700">From:</span>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="px-2 py-1 bg-white border border-slate-300 rounded font-mono text-xs focus:outline-none focus:ring-1 focus:ring-[#0E294B]"
                />
              </div>

              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-slate-700">To:</span>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="px-2 py-1 bg-white border border-slate-300 rounded font-mono text-xs focus:outline-none focus:ring-1 focus:ring-[#0E294B]"
                />
              </div>
            </div>

            {/* Quick Presets */}
            <div className="flex items-center gap-1">
              <span className="text-[11px] font-semibold text-slate-400 mr-1">
                Presets:
              </span>
              <button
                type="button"
                onClick={() => applyPreset('today')}
                className="px-2 py-0.5 rounded border border-slate-200 bg-white hover:bg-slate-100 text-[11px] text-slate-700 font-medium"
              >
                Today
              </button>
              <button
                type="button"
                onClick={() => applyPreset('7days')}
                className="px-2 py-0.5 rounded border border-slate-200 bg-white hover:bg-slate-100 text-[11px] text-slate-700 font-medium"
              >
                7 Days
              </button>
              <button
                type="button"
                onClick={() => applyPreset('30days')}
                className="px-2 py-0.5 rounded border border-slate-200 bg-white hover:bg-slate-100 text-[11px] text-slate-700 font-medium"
              >
                30 Days
              </button>
              <button
                type="button"
                onClick={() => applyPreset('all')}
                className="px-2 py-0.5 rounded border border-slate-200 bg-white hover:bg-slate-100 text-[11px] text-slate-700 font-medium"
              >
                All Time
              </button>
            </div>
          </div>

          {/* Secondary Filters Bar: Section, Status, Actions */}
          <div className="pt-2 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap">
              <Filter size={13} className="text-slate-400" />
              {/* Section Selector */}
              <select
                value={sectionFilter}
                onChange={(e) => setSectionFilter(e.target.value)}
                className="px-2 py-1 bg-white border border-slate-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-[#0E294B]"
              >
                <option value="all">All Sections ({uniqueSections.length})</option>
                {uniqueSections.map((sec) => (
                  <option key={sec} value={sec}>
                    {sec}
                  </option>
                ))}
              </select>

              {/* Status Filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-2 py-1 bg-white border border-slate-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-[#0E294B]"
              >
                <option value="all">All Statuses</option>
                <option value="present">Present</option>
                <option value="late">Late</option>
                <option value="absent">Absent</option>
              </select>
            </div>

            {/* Print and CSV Export Action Buttons (H2, R17, R18) */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrintOfficialReport}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-xs font-semibold shadow-2xs transition-colors shrink-0"
                title="Print official JBLCF-Bacolod institutional report with letterhead and signatories"
              >
                <Printer size={13} className="text-[#0E294B]" />
                <span>Print Report</span>
              </button>

              <button
                type="button"
                onClick={handleExportCSV}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0E294B] hover:bg-[#143765] text-white text-xs font-bold shadow-2xs transition-colors shrink-0"
                title="Download verified CSV roster with formula protection & UTF-8 BOM"
              >
                <Download size={13} className="text-[#DEB033]" />
                <span>Export CSV ({filteredData.length})</span>
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Metric Tiles for Filtered Date Range (R17) */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
          <div className="p-2.5 bg-blue-50/70 border border-blue-200 rounded-md">
            <span className="block text-base font-bold text-[#0E294B]">
              {stats.rate}%
            </span>
            <span className="text-[10px] font-semibold uppercase text-blue-900">
              Attendance Rate
            </span>
          </div>
          <div className="p-2.5 bg-emerald-50/70 border border-emerald-200 rounded-md">
            <span className="block text-base font-bold text-emerald-800">
              {stats.present}
            </span>
            <span className="text-[10px] font-semibold uppercase text-emerald-800">
              Present
            </span>
          </div>
          <div className="p-2.5 bg-amber-50/70 border border-amber-200 rounded-md">
            <span className="block text-base font-bold text-amber-800">
              {stats.late}
            </span>
            <span className="text-[10px] font-semibold uppercase text-amber-800">
              Late
            </span>
          </div>
          <div className="p-2.5 bg-red-50/70 border border-red-200 rounded-md">
            <span className="block text-base font-bold text-red-800">
              {stats.absent}
            </span>
            <span className="text-[10px] font-semibold uppercase text-red-800">
              Absent
            </span>
          </div>
          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-md">
            <span className="block text-base font-bold text-slate-800">
              {stats.total}
            </span>
            <span className="text-[10px] font-semibold uppercase text-slate-600">
              Total Scans
            </span>
          </div>
        </div>

        {/* Search Input Bar */}
        <div className="relative">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={globalFilter ?? ''}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder="Search across all columns (name, ID, section, gate)..."
            aria-label="Filter roster records"
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#0E294B]"
          />
        </div>

        {/* Responsive Table Container */}
        <div className="border border-slate-200 rounded-md overflow-x-auto max-h-[380px]">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-[#0A1C33] text-white font-semibold uppercase tracking-wider text-[11px] sticky top-0 z-10">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className="px-3.5 py-2.5 font-bold cursor-pointer select-none whitespace-nowrap hover:bg-[#143765] transition-colors"
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      <div className="flex items-center gap-1.5">
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                        <ArrowUpDown size={11} className="text-slate-400" />
                      </div>
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className="divide-y divide-slate-200 font-mono text-slate-700 bg-white">
              {table.getRowModel().rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="p-8 text-center text-slate-400 font-sans text-xs"
                  >
                    No attendance records found matching current criteria.
                  </td>
                </tr>
              ) : (
                table.getRowModel().rows.map((row) => (
                  <tr
                    key={row.id}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-3.5 py-2.5">
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        <div className="p-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs text-slate-600 rounded-md">
          <div>
            Showing{' '}
            <strong className="text-slate-900">
              {table.getRowModel().rows.length}
            </strong>{' '}
            of <strong className="text-slate-900">{filteredData.length}</strong>{' '}
            records
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              aria-label="Previous page"
              className="p-1.5 rounded border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="font-mono text-xs">
              Page {table.getState().pagination.pageIndex + 1} of{' '}
              {table.getPageCount() || 1}
            </span>
            <button
              type="button"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              aria-label="Next page"
              className="p-1.5 rounded border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
