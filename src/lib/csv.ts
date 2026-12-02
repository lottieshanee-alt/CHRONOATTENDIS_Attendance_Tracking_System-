import { formatTimePHT, getManilaDateKey } from './time';
import { AttendanceRecord, Student } from '../types/attendance';

export interface CsvColumn<T> {
  header: string;
  accessor: (item: T) => string | number | boolean | null | undefined;
}

/**
 * Sanitizes a single cell value for CSV export:
 * 1. Converts null/undefined to empty string
 * 2. Neutralizes spreadsheet formula injection (=, +, -, @, tab, CR)
 * 3. Escapes internal double quotes by doubling them ("" -> """")
 * 4. Wraps cell in double quotes
 */
export function sanitizeCsvCell(raw: string | number | boolean | null | undefined): string {
  if (raw === null || raw === undefined) {
    return '""';
  }

  let str = String(raw);

  // Guard against formula injection in Excel / Google Sheets
  const formulaChars = ['=', '+', '-', '@', '\t', '\r'];
  if (formulaChars.some((char) => str.startsWith(char))) {
    str = `'${str}`;
  }

  // Escape double quotes
  const escaped = str.replace(/"/g, '""');
  return `"${escaped}"`;
}

/**
 * Converts a dataset to a safe, Excel-compatible CSV string with UTF-8 BOM.
 */
export function toCsv<T>(columns: CsvColumn<T>[], data: T[]): string {
  const headerRow = columns.map((c) => sanitizeCsvCell(c.header)).join(',');
  const dataRows = data.map((row) =>
    columns.map((c) => sanitizeCsvCell(c.accessor(row))).join(',')
  );

  // \uFEFF is UTF-8 Byte Order Mark (BOM) ensuring Excel displays UTF-8 (e.g. ñ, á) correctly
  return `\uFEFF${[headerRow, ...dataRows].join('\r\n')}`;
}

/**
 * Default CSV columns for Attendance Records.
 * Includes both ISO 8601 timestamp and Manila 12-hour formatted display time.
 */
export const ATTENDANCE_RECORD_CSV_COLUMNS: CsvColumn<AttendanceRecord>[] = [
  { header: 'Student ID', accessor: (r) => r.studentNumber },
  { header: 'Full Name', accessor: (r) => r.studentName },
  { header: 'Section', accessor: (r) => r.yearSection },
  { header: 'Department', accessor: (r) => r.department },
  { header: 'Gender', accessor: (r) => r.gender },
  { header: 'Timestamp (ISO 8601)', accessor: (r) => r.timestamp },
  { header: 'Time (PHT)', accessor: (r) => formatTimePHT(r.timestamp) },
  { header: 'Gate / Station', accessor: (r) => r.scannerLocation },
  { header: 'Status', accessor: (r) => r.status.toUpperCase() },
  { header: 'Verification Method', accessor: (r) => r.verificationMethod },
  { header: 'Manual Reason', accessor: (r) => r.manualReason || '' },
];

/**
 * Triggers a client-side file download for a CSV string.
 */
/**
 * Filters attendance records within an inclusive Manila date range [startDate, endDate].
 */
export function filterRecordsByDateRange(
  records: AttendanceRecord[],
  startDate: string, // YYYY-MM-DD
  endDate: string    // YYYY-MM-DD
): AttendanceRecord[] {
  if (!startDate && !endDate) return records;
  return records.filter((r) => {
    const key = getManilaDateKey(r.timestamp);
    if (startDate && key < startDate) return false;
    if (endDate && key > endDate) return false;
    return true;
  });
}

export interface CsvImportResult<T> {
  valid: T[];
  duplicates: { rowNumber: number; identifier: string; reason: string }[];
  errors: { rowNumber: number; reason: string; rawRow: string }[];
  totalRows: number;
}

/**
 * Parses raw CSV text into a 2D array of string cells, handling quotes and line breaks.
 */
export function parseCsvToRows(csvText: string): string[][] {
  // Strip UTF-8 BOM if present
  const clean = csvText.startsWith('\uFEFF') ? csvText.slice(1) : csvText;
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentCell = '';
  let insideQuotes = false;

  for (let i = 0; i < clean.length; i++) {
    const char = clean[i];
    const nextChar = clean[i + 1];

    if (insideQuotes) {
      if (char === '"') {
        if (nextChar === '"') {
          currentCell += '"';
          i++; // skip escaped quote
        } else {
          insideQuotes = false;
        }
      } else {
        currentCell += char;
      }
    } else {
      if (char === '"') {
        insideQuotes = true;
      } else if (char === ',') {
        currentRow.push(currentCell.trim());
        currentCell = '';
      } else if (char === '\r') {
        if (nextChar === '\n') {
          i++;
        }
        currentRow.push(currentCell.trim());
        if (currentRow.some((c) => c.length > 0)) {
          rows.push(currentRow);
        }
        currentRow = [];
        currentCell = '';
      } else if (char === '\n') {
        currentRow.push(currentCell.trim());
        if (currentRow.some((c) => c.length > 0)) {
          rows.push(currentRow);
        }
        currentRow = [];
        currentCell = '';
      } else {
        currentCell += char;
      }
    }
  }

  // Push final trailing cell/row
  if (currentCell.length > 0 || currentRow.length > 0) {
    currentRow.push(currentCell.trim());
    if (currentRow.some((c) => c.length > 0)) {
      rows.push(currentRow);
    }
  }

  return rows;
}

/**
 * Pure function parsing and validating student directory CSV imports (R19).
 */
export function parseStudentCsv(
  csvText: string,
  existingStudents: Student[]
): CsvImportResult<Student> {
  const rows = parseCsvToRows(csvText);

  if (rows.length < 2) {
    return {
      valid: [],
      duplicates: [],
      errors: [{ rowNumber: 1, reason: 'CSV file is empty or missing data rows.', rawRow: '' }],
      totalRows: 0,
    };
  }

  // Normalize header names
  const headers = rows[0].map((h) => h.toLowerCase().replace(/[^a-z0-9]/g, ''));
  const getColIdx = (...aliases: string[]) => {
    return headers.findIndex((h) => aliases.some((a) => h.includes(a)));
  };

  const idIdx = getColIdx('studentnumber', 'studentid', 'studentno', 'id', 'number');
  const nameIdx = getColIdx('fullname', 'name', 'studentname');
  const genderIdx = getColIdx('gender', 'sex');
  const deptIdx = getColIdx('department', 'dept', 'college');
  const courseIdx = getColIdx('course', 'program');
  const sectionIdx = getColIdx('section', 'yearsection', 'yrsection');
  const barcodeIdx = getColIdx('barcode', 'code');
  const phoneIdx = getColIdx('emergency', 'phone', 'contact');

  if (idIdx === -1 || nameIdx === -1) {
    return {
      valid: [],
      duplicates: [],
      errors: [
        {
          rowNumber: 1,
          reason: 'Missing required header columns: "Student Number" and "Full Name" must be present.',
          rawRow: rows[0].join(','),
        },
      ],
      totalRows: rows.length - 1,
    };
  }

  const existingIds = new Set(existingStudents.map((s) => s.studentNumber.toLowerCase().trim()));
  const existingBarcodes = new Set(existingStudents.map((s) => s.barcode.trim()));
  const parsedIds = new Set<string>();

  const valid: Student[] = [];
  const duplicates: { rowNumber: number; identifier: string; reason: string }[] = [];
  const errors: { rowNumber: number; reason: string; rawRow: string }[] = [];

  for (let r = 1; r < rows.length; r++) {
    const row = rows[r];
    const rowNumber = r + 1; // 1-based index matching spreadsheet editor lines
    const rawRow = row.join(',');

    const studentNumber = row[idIdx]?.trim();
    const fullName = row[nameIdx]?.trim();

    if (!studentNumber) {
      errors.push({ rowNumber, reason: 'Student Number is blank.', rawRow });
      continue;
    }
    if (!fullName) {
      errors.push({ rowNumber, reason: 'Full Name is blank.', rawRow });
      continue;
    }

    const lowerId = studentNumber.toLowerCase();
    if (existingIds.has(lowerId)) {
      duplicates.push({
        rowNumber,
        identifier: studentNumber,
        reason: 'Student number already registered in directory.',
      });
      continue;
    }
    if (parsedIds.has(lowerId)) {
      duplicates.push({
        rowNumber,
        identifier: studentNumber,
        reason: 'Duplicate student number within import file.',
      });
      continue;
    }

    parsedIds.add(lowerId);

    // Gender parsing
    const rawGender = genderIdx >= 0 ? row[genderIdx]?.trim().toLowerCase() : '';
    const gender: 'male' | 'female' = rawGender.startsWith('f') ? 'female' : 'male';

    const department =
      (deptIdx >= 0 && row[deptIdx]?.trim()) || 'College of Maritime Education';
    const course =
      (courseIdx >= 0 && row[courseIdx]?.trim()) || 'BS Marine Transportation';
    const yearSection =
      (sectionIdx >= 0 && row[sectionIdx]?.trim()) || 'BSMT 1-Alpha';

    let barcode = (barcodeIdx >= 0 && row[barcodeIdx]?.trim()) || '';
    if (!barcode) {
      barcode = `2026${Date.now().toString().slice(-4)}${String(r).padStart(3, '0')}`;
    }

    if (existingBarcodes.has(barcode)) {
      errors.push({
        rowNumber,
        reason: `Barcode ${barcode} conflicts with an existing enrolled student.`,
        rawRow,
      });
      continue;
    }

    const emergencyContact = phoneIdx >= 0 ? row[phoneIdx]?.trim() : '';

    valid.push({
      id: `s-${Date.now()}-${r}`,
      studentNumber,
      fullName,
      barcode,
      gender,
      department,
      course,
      yearSection,
      emergencyContact,
      isActive: true,
    });
  }

  return {
    valid,
    duplicates,
    errors,
    totalRows: rows.length - 1,
  };
}

/**
 * Triggers a client-side file download for a CSV string.
 */
export function downloadCsvFile(filename: string, csvContent: string): void {
  if (typeof window === 'undefined') return;

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename.endsWith('.csv') ? filename : `${filename}.csv`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

