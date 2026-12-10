// Tests for the dependency-free workbook reader and Excel-task grader (academy/engine/xlsx.mjs).
// Fixtures are written with ExcelJS, a different library, so the reader is checked against a real writer.
import test from 'node:test';
import assert from 'node:assert/strict';
import ExcelJS from 'exceljs';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { XLSX } from '../academy/engine/xlsx.mjs';
import { lessons } from '../api/_content/index.mjs';
import { publicView, gradeExcelUpload } from '../academy/engine/lessons.mjs';

const KEY = { sheet: 'Model', cells: [{ cell: 'B10', label: 'WACC', expected: 0.0831, tolerance: { abs: 0.0001 } }, { cell: 'B16', label: 'NPV', expected: 144.93, tolerance: { abs: 0.05 } }] };
const SCEN = { costOfEquity: 0.12, expectedWacc: 0.0915 };
const BLUE = { argb: 'FF0000FF' };

async function book({ sheet = 'Model', formulas = true, blueInputs = true, blueOutputs = false, wacc = 0.0831, npv = 144.93 } = {}) {
  const wb = new ExcelJS.Workbook(); const ws = wb.addWorksheet(sheet);
  ws.getCell('A2').value = 'Equity'; ws.getCell('B2').value = 600;
  ws.getCell('A3').value = 'Debt'; ws.getCell('B3').value = 400;
  if (blueInputs) { ws.getCell('B2').font = { color: BLUE }; ws.getCell('B3').font = { color: BLUE }; }
  ws.getCell('A10').value = 'WACC';
  ws.getCell('B10').value = formulas ? { formula: 'B2/(B2+B3)*0.106+B3/(B2+B3)*0.065*0.75', result: wacc } : wacc;
  ws.getCell('B16').value = formulas ? { formula: 'B10*1744.1', result: npv } : npv;
  if (blueOutputs) { ws.getCell('B10').font = { color: BLUE }; ws.getCell('B16').font = { color: BLUE }; }
  return new Uint8Array(await wb.xlsx.writeBuffer());
}

test('a correct, well-built workbook earns all 10 points', async () => {
  const r = XLSX.grade(KEY, SCEN, await XLSX.inspect(await book(), 'Model'), '9.15%');
  assert.equal(r.ok, true);
  assert.deepEqual(r.auto, { earned: 10, possible: 10 });
  assert.ok(r.excel.checks.every((c) => c.correct && c.formula));
});

test('typed numbers lose the formula, formatting and scenario-style marks', async () => {
  const r = XLSX.grade(KEY, SCEN, await XLSX.inspect(await book({ formulas: false }), 'Model'), '');
  const m = Object.fromEntries(r.excel.marks.map((x) => [x.id, x.earned]));
  assert.equal(m.accuracy, 4);
  assert.equal(m.formulas, 0);
  assert.equal(m.formatting, 1); // inputs are blue, but outputs are not formulas
  assert.equal(m.scenario, 0);
});

test('wrong values and blue outputs are marked down', async () => {
  const r = XLSX.grade(KEY, SCEN, await XLSX.inspect(await book({ npv: 120, blueOutputs: true, blueInputs: false }), 'Model'), '0.0915');
  const m = Object.fromEntries(r.excel.marks.map((x) => [x.id, x.earned]));
  assert.equal(m.accuracy, 2);
  assert.equal(m.formatting, 0);
  assert.equal(m.scenario, 1); // decimal form accepted
  assert.equal(r.excel.checks[1].note, "Value doesn't match.");
});

test('scenario answers accept percent or decimal, and reject wrong values', () => {
  assert.equal(XLSX.matchScenario('9.15%', 0.0915).correct, true);
  assert.equal(XLSX.matchScenario('9.15', 0.0915).correct, true);
  assert.equal(XLSX.matchScenario('0.0915', 0.0915).correct, true);
  assert.equal(XLSX.matchScenario('8.5%', 0.0915).correct, false);
  assert.equal(XLSX.matchScenario('45,000', 45000).correct, true);
  assert.equal(XLSX.matchScenario('', 1).answered, false);
});

test('a missing sheet gives a fix-it message with the sheet names found', async () => {
  const insp = await XLSX.inspect(await book({ sheet: 'Sheet1' }), 'Model');
  assert.equal(insp.ok, false);
  assert.match(insp.reason, /no sheet named "Model"/);
  assert.deepEqual(insp.sheetNames, ['Sheet1']);
  const ok = await XLSX.inspect(await book({ sheet: ' model ' }), 'Model');
  assert.equal(ok.ok, true, 'sheet name match ignores case and spaces');
});

test('non-xlsx, empty and oversized files are rejected safely', async () => {
  assert.equal((await XLSX.inspect(new Uint8Array(), 'Model')).ok, false);
  assert.match((await XLSX.inspect(new TextEncoder().encode('a,b,c\n1,2,3'), 'Model')).reason, /isn't an \.xlsx/);
  assert.match((await XLSX.inspect(new Uint8Array(3_000_000).fill(1), 'Model')).reason, /2\.5 MB/);
});

test('a workbook with a macro part is rejected', async () => {
  const bytes = await book();
  const files = [['[Content_Types].xml', '<Types/>'], ['xl/workbook.xml', '<workbook/>'], ['xl/vbaProject.bin', 'x']];
  // Build a tiny zip by reusing the starter writer's zip through a starter, then check the reader on a crafted file.
  const insp = await XLSX.inspect(craftZip(files), 'Model');
  assert.equal(insp.ok, false); assert.match(insp.reason, /Macros/);
  assert.ok(bytes.length > 0);
});

test('the starter workbook opens in ExcelJS and has the yellow answer cells and labels', async () => {
  const bytes = XLSX.starter({ sheet: 'Model', title: 'Day 95: WACC', cells: [{ cell: 'B10', label: 'WACC (decimal)' }, { cell: 'B16', label: 'Project NPV' }, { cell: 'C16', label: 'IRR' }] });
  const wb = new ExcelJS.Workbook(); await wb.xlsx.load(Buffer.from(bytes));
  const ws = wb.getWorksheet('Model');
  assert.ok(ws, 'sheet exists');
  assert.equal(ws.getCell('A10').value, 'WACC (decimal)');
  assert.match(String(ws.getCell('A16').value), /Project NPV in B16; IRR in C16/);
  assert.equal(ws.getCell('B10').fill.fgColor.argb, 'FFFFF2CC');
  const insp = await XLSX.inspect(bytes, 'Model');
  assert.equal(insp.ok, true);
  assert.equal(insp.cells.A10.value, 'WACC (decimal)');
});

test('files saved by LibreOffice are read correctly (different writer, compressed parts)', { skip: !existsSync('/usr/bin/soffice') }, async () => {
  const dir = mkdtempSync(join(tmpdir(), 'xl-'));
  const src = join(dir, 'in.xlsx'); writeFileSync(src, await book());
  const out = join(dir, 'out');
  execFileSync('soffice', ['--headless', '--calc', '--convert-to', 'xlsx', '--outdir', out, src], { stdio: 'ignore', timeout: 90000 });
  const bytes = new Uint8Array(readFileSync(join(out, 'in.xlsx')));
  const r = XLSX.grade(KEY, SCEN, await XLSX.inspect(bytes, 'Model'), '9.15%');
  assert.equal(r.ok, true);
  assert.equal(r.excel.marks.find((m) => m.id === 'accuracy').earned, 4, 'LibreOffice recalculates and saves results');
  assert.equal(r.excel.marks.find((m) => m.id === 'formulas').earned, 3);
  assert.equal(r.excel.marks.find((m) => m.id === 'formatting').earned, 2, 'blue font survives the round trip');
});

test('every lesson with an Excel key exposes cell labels but never expected values', () => {
  for (const l of Object.values(lessons)) {
    const c = l.components.find((x) => x.type === 'excel'); if (!c) continue;
    const pub = publicView(l).components.find((x) => x.type === 'excel');
    const json = JSON.stringify(pub);
    assert.ok(!json.includes('"expected'), `${l.id} leaks an expected value`);
    if (c.xlsxKey) assert.deepEqual(pub.xlsx.cells.map((x) => x.cell), c.xlsxKey.cells.map((x) => x.cell));
  }
});

test('the full lesson path grades a real lesson end to end', async () => {
  const l = lessons.d095; const k = l.components.find((c) => c.type === 'excel').xlsxKey;
  const wb = new ExcelJS.Workbook(); const ws = wb.addWorksheet('Model');
  ws.getCell('B2').value = 600; ws.getCell('B2').font = { color: BLUE };
  for (const c of k.cells) ws.getCell(c.cell).value = { formula: 'B2*1', result: c.expected };
  const r = await gradeExcelUpload(l, new Uint8Array(await wb.xlsx.writeBuffer()), '');
  assert.equal(r.auto.earned, 9, 'all but the unanswered scenario mark');
});

// Minimal stored-zip writer for crafted fixtures.
function craftZip(files) {
  const enc = new TextEncoder(); const chunks = []; const cds = []; let off = 0;
  const le = (n, s) => { const a = new Uint8Array(s); for (let i = 0; i < s; i++) a[i] = (n >>> (8 * i)) & 255; return a; };
  for (const [n, t] of files) {
    const nb = enc.encode(n), d = enc.encode(t);
    const h = [le(0x04034b50, 4), le(20, 2), le(0, 2), le(0, 2), le(0, 4), le(0, 4), le(d.length, 4), le(d.length, 4), le(nb.length, 2), le(0, 2), nb, d];
    cds.push([le(0x02014b50, 4), le(20, 2), le(20, 2), le(0, 2), le(0, 2), le(0, 4), le(0, 4), le(d.length, 4), le(d.length, 4), le(nb.length, 2), le(0, 2), le(0, 2), le(0, 2), le(0, 2), le(0, 4), le(off, 4), nb]);
    for (const x of h) { chunks.push(x); off += x.length; }
  }
  const cdStart = off; let cdLen = 0; for (const c of cds) for (const x of c) { chunks.push(x); cdLen += x.length; }
  chunks.push(le(0x06054b50, 4), le(0, 2), le(0, 2), le(files.length, 2), le(files.length, 2), le(cdLen, 4), le(cdStart, 4), le(0, 2));
  const out = new Uint8Array(chunks.reduce((a, c) => a + c.length, 0)); let p = 0; for (const c of chunks) { out.set(c, p); p += c.length; } return out;
}
