'use client';

import React, { useState, useRef } from 'react';
import {
  Upload,
  FileSpreadsheet,
  AlertTriangle,
  XCircle,
  Download,
} from 'lucide-react';
import { Student } from '@/types/attendance';
import { Modal } from '@/components/ui/modal';
import { parseStudentCsv, downloadCsvFile, CsvImportResult } from '@/lib/csv';

interface ImportStudentsModalProps {
  isOpen: boolean;
  onClose: () => void;
  existingStudents: Student[];
  onCommitImport: (newStudents: Student[]) => Promise<void>;
}

export function ImportStudentsModal({
  isOpen,
  onClose,
  existingStudents,
  onCommitImport,
}: ImportStudentsModalProps) {
  const [fileName, setFileName] = useState('');
  const [importResult, setImportResult] = useState<CsvImportResult<Student> | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDownloadTemplate = () => {
    const templateContent = [
      'Student Number,Full Name,Gender,Department,Course,Year & Section,Barcode,Emergency Contact',
      'JBLCF-2026-901,Cadet Juan M. Dela Cruz,male,College of Maritime Education,BS Marine Transportation,BSMT 1-Alpha,20269010001,+63 917 111 2222',
      'JBLCF-2026-902,Cadet Maria S. Santos,female,College of Maritime Education,BS Marine Transportation,BSMT 1-Bravo,20269020002,+63 918 333 4444',
      'JBLCF-2026-903,Paolo A. Reyes,male,College of Business & Education,BS Customs Administration,BSCA 2-A,,+63 919 555 6666',
    ].join('\r\n');

    downloadCsvFile('JBLCF_Student_Import_Template.csv', templateContent);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    const reader = new FileReader();

    reader.onload = (event) => {
      const text = event.target?.result as string;
      if (!text) return;

      const result = parseStudentCsv(text, existingStudents);
      setImportResult(result);
    };

    reader.readAsText(file, 'utf-8');
  };

  const handleCommit = async () => {
    if (!importResult || importResult.valid.length === 0) return;
    setIsProcessing(true);
    await onCommitImport(importResult.valid);
    setIsProcessing(false);
    onClose();
  };

  const resetModal = () => {
    setFileName('');
    setImportResult(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={resetModal}
      title="Batch Enroll Students via CSV"
      maxWidth="xl"
    >
      <div className="space-y-4 text-xs text-slate-700">
        {/* Step 1: Upload or Download Template */}
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-slate-900 text-xs">
              Upload Standard CSV Spreadsheet
            </h3>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Ensure column headers match required student enrollment attributes.
            </p>
          </div>
          <button
            type="button"
            onClick={handleDownloadTemplate}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-100 font-semibold text-slate-700 transition-colors shrink-0 shadow-2xs"
          >
            <Download size={13} className="text-[#C99313]" />
            <span>Download CSV Template</span>
          </button>
        </div>

        {/* File Drop / Select Area */}
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-slate-300 hover:border-[#0E294B] rounded-lg p-6 text-center cursor-pointer bg-white transition-colors"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,text/csv"
            onChange={handleFileChange}
            className="hidden"
          />
          <FileSpreadsheet className="mx-auto text-slate-400 mb-2" size={32} />
          {fileName ? (
            <div className="space-y-1">
              <span className="font-bold text-slate-900 text-sm block">
                {fileName}
              </span>
              <span className="text-[11px] text-blue-700 font-medium">
                Click to choose another CSV file
              </span>
            </div>
          ) : (
            <div className="space-y-1">
              <span className="font-bold text-slate-800 text-xs block">
                Click to browse or drop student roster CSV here
              </span>
              <span className="text-[11px] text-slate-400">
                Supports UTF-8 encoded .csv files up to 10 MB
              </span>
            </div>
          )}
        </div>

        {/* Validation Result Preview (R19) */}
        {importResult && (
          <div className="space-y-3 pt-2">
            {/* Summary Counters */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-center">
                <span className="block text-xl font-bold text-emerald-800">
                  {importResult.valid.length}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-900">
                  Valid for Import
                </span>
              </div>
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-center">
                <span className="block text-xl font-bold text-amber-800">
                  {importResult.duplicates.length}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-900">
                  Duplicates (Skipped)
                </span>
              </div>
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-center">
                <span className="block text-xl font-bold text-red-800">
                  {importResult.errors.length}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-red-900">
                  Invalid / Errors
                </span>
              </div>
            </div>

            {/* Error or Duplicate List Details */}
            {(importResult.duplicates.length > 0 || importResult.errors.length > 0) && (
              <div className="max-h-36 overflow-y-auto p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1 font-mono text-[11px]">
                {importResult.duplicates.map((dup, idx) => (
                  <div key={`dup-${idx}`} className="flex items-center gap-2 text-amber-800">
                    <AlertTriangle size={12} className="shrink-0 text-amber-600" />
                    <span>Line {dup.rowNumber}: {dup.identifier} — {dup.reason}</span>
                  </div>
                ))}
                {importResult.errors.map((err, idx) => (
                  <div key={`err-${idx}`} className="flex items-center gap-2 text-red-800">
                    <XCircle size={12} className="shrink-0 text-red-600" />
                    <span>Line {err.rowNumber}: {err.reason}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Preview of First 5 Valid Rows */}
            {importResult.valid.length > 0 && (
              <div className="space-y-1.5">
                <span className="font-bold text-slate-800 text-[11px] uppercase tracking-wider block">
                  Preview ({Math.min(5, importResult.valid.length)} of {importResult.valid.length} students):
                </span>
                <div className="border border-slate-200 rounded-md overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#0A1C33] text-white text-[10px] uppercase">
                      <tr>
                        <th className="p-2">ID</th>
                        <th className="p-2">Full Name</th>
                        <th className="p-2">Section</th>
                        <th className="p-2">Department</th>
                        <th className="p-2">Gender</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {importResult.valid.slice(0, 5).map((s) => (
                        <tr key={s.id} className="hover:bg-slate-50">
                          <td className="p-2 font-mono font-bold text-[#0E294B]">{s.studentNumber}</td>
                          <td className="p-2 font-medium text-slate-900">{s.fullName}</td>
                          <td className="p-2 text-slate-600">{s.yearSection}</td>
                          <td className="p-2 text-slate-600 truncate max-w-[150px]">{s.department}</td>
                          <td className="p-2 capitalize text-slate-600">{s.gender}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Modal Action Buttons */}
        <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
          <span className="text-[11px] text-slate-500 font-mono">
            Existing enrolled: {existingStudents.length} students
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={resetModal}
              className="px-4 py-2 rounded-md border border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold text-xs"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleCommit}
              disabled={!importResult || importResult.valid.length === 0 || isProcessing}
              className="flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#0E294B] hover:bg-[#143765] text-white font-bold text-xs shadow-xs disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <Upload size={13} className="text-[#DEB033]" />
              <span>
                {isProcessing
                  ? 'Importing...'
                  : `Commit Import (${importResult?.valid.length || 0})`}
              </span>
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
