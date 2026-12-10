import test from 'node:test';
import assert from 'node:assert/strict';
import ExcelJS from 'exceljs';
import JSZip from 'jszip';
import { inspectWorkbook, gradeWorkbook } from '../academy/engine/excel.mjs';

async function make({ formulas = true } = {}) {
  const wb = new ExcelJS.Workbook(); const ws = wb.addWorksheet('Model');
  ws.getCell('B1').value = 100000; ws.getCell('B2').value = 50;
  ws.getCell('B3').value = formulas ? { formula: 'B1*B2', result: 5000000 } : 5000000;
  ws.getCell('B4').value = formulas ? { formula: 'B3-1000000', result: 4000000 } : 4000000;
  return Buffer.from(await wb.xlsx.writeBuffer());
}
const spec = { sheet: 'Model', cells: [{ cell: 'B3', label: 'Revenue', expected: 5000000 }, { cell: 'B4', label: 'Gross profit', expected: 4000000 }] };

test('formula workbook: full accuracy and formula marks, labeled as not recalculated', async () => {
  const r = gradeWorkbook(await inspectWorkbook(await make()), spec);
  assert.equal(r.ok, true);
  assert.deepEqual(r.deterministic, { accuracy: { marks: 4, max: 4 }, formulas: { marks: 3, max: 3 } });
  assert.match(r.label, /not been recalculated/);
  assert.deepEqual(r.pending_review, ['formatting', 'scenario']);
});
test('hard-coded numbers earn accuracy but no formula marks', async () => {
  const r = gradeWorkbook(await inspectWorkbook(await make({ formulas: false })), spec);
  assert.equal(r.deterministic.accuracy.marks, 4);
  assert.equal(r.deterministic.formulas.marks, 0);
});
test('wrong saved value loses accuracy', async () => {
  const wb = new ExcelJS.Workbook(); const ws = wb.addWorksheet('Model');
  ws.getCell('B3').value = { formula: 'B1*B2', result: 4000000 }; ws.getCell('B4').value = { formula: 'B3-1', result: 4000000 };
  const r = gradeWorkbook(await inspectWorkbook(Buffer.from(await wb.xlsx.writeBuffer())), spec);
  assert.equal(r.deterministic.accuracy.marks, 2);
});
test('rejects non-xlsx, empty, macros, external links, oversize', async () => {
  assert.equal((await inspectWorkbook(Buffer.from('hello'))).ok, false);
  assert.equal((await inspectWorkbook(Buffer.alloc(0))).ok, false);
  const base = await make();
  for (const [path, re] of [['xl/vbaProject.bin', /Macros/], ['xl/externalLinks/externalLink1.xml', /External links/]]) {
    const z = await JSZip.loadAsync(base); z.file(path, 'x');
    const r = await inspectWorkbook(Buffer.from(await z.generateAsync({ type: 'nodebuffer' })));
    assert.equal(r.ok, false); assert.match(r.reason, re);
  }
  assert.equal((await inspectWorkbook(Buffer.alloc(5_000_001))).ok, false);
});
test('missing cells score zero without crashing; error cells reported', async () => {
  const wb = new ExcelJS.Workbook(); const ws = wb.addWorksheet('Model');
  ws.getCell('A1').value = { formula: '1/0', result: { error: '#DIV/0!' } };
  const ins = await inspectWorkbook(Buffer.from(await wb.xlsx.writeBuffer()));
  assert.deepEqual(ins.errorCells, ['Model!A1']);
  const r = gradeWorkbook(ins, spec);
  assert.equal(r.deterministic.accuracy.marks, 0);
});
