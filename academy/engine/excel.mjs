// Workbook intake and inspection. Safe by construction: the file is parsed, never executed.
// IMPORTANT LABEL: this is formula inspection only. Values are the ones saved by the learner's spreadsheet app;
// they are NOT recalculated here (live recalculation is Phase 3).
import ExcelJS from 'exceljs';
import JSZip from 'jszip';
import { gradeNumeric } from './grading.mjs';

export const LIMITS = { maxBytes: 5_000_000, maxEntries: 200, maxUncompressed: 50_000_000 };
export const LABEL = 'Formula inspection only. Values are as saved by your spreadsheet app and have not been recalculated by Wave.';

export async function inspectWorkbook(buf) {
  const reject = (reason) => ({ ok: false, reason });
  if (!buf || !buf.length) return reject('Empty file.');
  if (buf.length > LIMITS.maxBytes) return reject('File is larger than 5 MB.');
  let zip;
  try { zip = await JSZip.loadAsync(buf); } catch { return reject('Not a valid .xlsx file.'); }
  const names = Object.keys(zip.files);
  if (names.length > LIMITS.maxEntries) return reject('Workbook has too many internal parts.');
  if (!names.includes('xl/workbook.xml')) return reject('Not a valid .xlsx file.');
  let total = 0;
  for (const n of names) { total += zip.files[n]._data?.uncompressedSize || 0; }
  if (total > LIMITS.maxUncompressed) return reject('Workbook expands to an unsafe size.');
  if (names.some(n => /vbaProject\.bin$/i.test(n))) return reject('Macros are not allowed. Save as .xlsx without macros.');
  if (names.some(n => /^xl\/externalLinks\//i.test(n))) return reject('External links are not allowed. Remove links to other workbooks.');
  const ct = await zip.file('[Content_Types].xml')?.async('string') || '';
  if (/macroEnabled/i.test(ct)) return reject('Macro-enabled workbooks are not allowed.');

  const wb = new ExcelJS.Workbook();
  try { await wb.xlsx.load(buf); } catch { return reject('The workbook could not be read.'); }
  const sheets = [], cells = {};
  wb.eachSheet(ws => {
    let formulas = 0, constants = 0;
    ws.eachRow({ includeEmpty: false }, row => row.eachCell({ includeEmpty: false }, c => {
      const key = `${ws.name}!${c.address}`;
      const v = c.value;
      const isF = v && typeof v === 'object' && ('formula' in v || 'sharedFormula' in v);
      if (isF) {
        formulas++;
        const res = v.result;
        cells[key] = { kind: 'formula', formula: v.formula ?? v.sharedFormula, savedValue: res && typeof res === 'object' && res.error ? { error: res.error } : (res ?? null) };
      } else if (v !== null && v !== undefined && v !== '') {
        constants++;
        cells[key] = { kind: 'constant', value: typeof v === 'object' && v.richText ? v.richText.map(t => t.text).join('') : v };
      }
    }));
    sheets.push({ name: ws.name, formulas, constants });
  });
  const errorCells = Object.entries(cells).filter(([, c]) => c.savedValue && c.savedValue.error).map(([k]) => k);
  return { ok: true, label: LABEL, sheets, cells, errorCells, formulaCount: sheets.reduce((a, s) => a + s.formulas, 0) };
}

// Deterministic part of the Excel rubric: accuracy (cell values) and formulas (live formulas, not typed numbers).
// Formatting and scenario handling stay with the rubric / reviewer; they are returned as pending.
export function gradeWorkbook(inspection, spec) {
  if (!inspection.ok) return { ok: false, reason: inspection.reason };
  const checks = spec.cells.map(t => {
    const c = inspection.cells[`${spec.sheet}!${t.cell}`];
    const saved = c?.kind === 'formula' ? c.savedValue : c?.value;
    const numeric = typeof saved === 'number';
    const correct = numeric && gradeNumeric(saved, { expected: t.expected, tolerance: t.tolerance }).correct;
    return { cell: t.cell, label: t.label, present: !!c, usedFormula: c?.kind === 'formula', correct };
  });
  const n = checks.length;
  const accuracyMarks = Math.round(4 * checks.filter(x => x.correct).length / n * 100) / 100;
  const formulaMarks = Math.round(3 * checks.filter(x => x.usedFormula).length / n * 100) / 100;
  return {
    ok: true, label: LABEL, checks,
    deterministic: { accuracy: { marks: accuracyMarks, max: 4 }, formulas: { marks: formulaMarks, max: 3 } },
    pending_review: ['formatting', 'scenario'],
    errorCells: inspection.errorCells
  };
}
