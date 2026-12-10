// Dependency-free .xlsx reader, grader and starter-file writer for the Analyst Lab Excel task.
// Runs the same in browsers and Node 18+ (uses the built-in DecompressionStream).
// Safety: the file is parsed as data and never executed. Macros, external links, oversized files and zip bombs are rejected.
// Values are the results the learner's spreadsheet app saved with the file. They are not recalculated here.
// Everything lives inside one object so the preview build can inline it without name clashes.
import { gradeNumeric, parseNumber } from './grading.mjs';

export const XLSX = (() => {
  const LIMITS = { maxBytes: 2_500_000, maxEntries: 300, maxUncompressed: 60_000_000 };
  const LABEL = 'Checked from the values your spreadsheet app saved in the file. Wave does not recalculate the workbook.';
  const td = new TextDecoder('utf-8');
  const u16 = (b, o) => b[o] | (b[o + 1] << 8);
  const u32 = (b, o) => (b[o] | (b[o + 1] << 8) | (b[o + 2] << 16) | (b[o + 3] << 24)) >>> 0;
  const fail = (reason) => ({ ok: false, reason });
  const ent = (s) => s.replace(/&(lt|gt|amp|quot|apos|#\d+|#x[0-9a-f]+);/gi, (m, e) => {
    const k = e.toLowerCase();
    if (k === 'lt') return '<'; if (k === 'gt') return '>'; if (k === 'amp') return '&'; if (k === 'quot') return '"'; if (k === 'apos') return "'";
    const n = k[1] === 'x' ? parseInt(k.slice(2), 16) : parseInt(k.slice(1), 10);
    return Number.isFinite(n) ? String.fromCodePoint(n) : m;
  });
  const attrs = (s) => { const o = {}; for (const m of s.matchAll(/([\w:]+)\s*=\s*"([^"]*)"/g)) o[m[1]] = ent(m[2]); return o; };

  async function inflateRaw(bytes) {
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }

  // ---- zip directory ----
  function directory(b) {
    let eocd = -1;
    for (let i = b.length - 22; i >= Math.max(0, b.length - 65557); i--) if (u32(b, i) === 0x06054b50) { eocd = i; break; }
    if (eocd < 0) return null;
    const count = u16(b, eocd + 10), cdSize = u32(b, eocd + 12), cdOff = u32(b, eocd + 16);
    if (cdOff + cdSize > b.length) return null;
    const out = new Map(); let p = cdOff;
    for (let i = 0; i < count; i++) {
      if (p + 46 > b.length || u32(b, p) !== 0x02014b50) return null;
      const method = u16(b, p + 10), comp = u32(b, p + 20), size = u32(b, p + 24), nl = u16(b, p + 28), el = u16(b, p + 30), cl = u16(b, p + 32), lho = u32(b, p + 42);
      const name = td.decode(b.subarray(p + 46, p + 46 + nl));
      out.set(name, { method, comp, size, lho });
      p += 46 + nl + el + cl;
    }
    return out;
  }
  async function readEntry(b, e) {
    if (e.lho + 30 > b.length || u32(b, e.lho) !== 0x04034b50) throw new Error('bad entry');
    const start = e.lho + 30 + u16(b, e.lho + 26) + u16(b, e.lho + 28);
    const data = b.subarray(start, start + e.comp);
    if (data.length !== e.comp) throw new Error('truncated');
    const raw = e.method === 0 ? data : e.method === 8 ? await inflateRaw(data) : null;
    if (!raw) throw new Error('unsupported compression');
    if (raw.length > e.size + 1024) throw new Error('size mismatch');
    return td.decode(raw);
  }

  // ---- workbook parts ----
  function parseShared(xml) {
    if (!xml) return [];
    return [...xml.matchAll(/<si\b[^>]*>([\s\S]*?)<\/si>/g)].map((m) => ent([...m[1].matchAll(/<t\b[^>]*>([\s\S]*?)<\/t>/g)].map((t) => t[1]).join('')));
  }
  function isBlue(color) {
    if (!color) return false;
    if (color.rgb) {
      const h = color.rgb.slice(-6); const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), bl = parseInt(h.slice(4, 6), 16);
      return bl >= 150 && bl - r >= 80 && bl - g >= 40;
    }
    return color.theme === '4' || color.theme === '8'; // accent 1 and its variants are blue in the default Office theme
  }
  function parseStyles(xml) {
    if (!xml) return [];
    const fontsXml = (xml.match(/<fonts\b[^>]*>([\s\S]*?)<\/fonts>/) || [])[1] || '';
    const fonts = [...fontsXml.matchAll(/<font\b[^>]*?(?:\/>|>([\s\S]*?)<\/font>)/g)].map((m) => {
      const c = (m[1] || '').match(/<color\b([^>]*?)\/?>/); return isBlue(c ? attrs(c[1]) : null);
    });
    const xfsXml = (xml.match(/<cellXfs\b[^>]*>([\s\S]*?)<\/cellXfs>/) || [])[1] || '';
    return [...xfsXml.matchAll(/<xf\b([^>]*?)(?:\/>|>[\s\S]*?<\/xf>)/g)].map((m) => !!fonts[+(attrs(m[1]).fontId || 0)]);
  }
  function parseSheet(xml, shared, blueXf) {
    const cells = {};
    for (const m of xml.matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const a = attrs(m[1]), inner = m[2] || '';
      if (!a.r) continue;
      const addr = a.r.toUpperCase();
      const formula = /<f\b/.test(inner);
      const vRaw = (inner.match(/<v>([\s\S]*?)<\/v>/) || [])[1];
      let value = null, error = null;
      if (a.t === 'e') error = vRaw ? ent(vRaw) : '#ERROR';
      else if (a.t === 's') value = vRaw != null ? shared[+vRaw] ?? null : null;
      else if (a.t === 'inlineStr') value = ent([...inner.matchAll(/<t\b[^>]*>([\s\S]*?)<\/t>/g)].map((t) => t[1]).join(''));
      else if (a.t === 'str') value = vRaw != null ? ent(vRaw) : null;
      else if (a.t === 'b') value = vRaw === '1';
      else if (vRaw != null && vRaw !== '') value = Number(vRaw);
      if (value === null && !formula && !error) continue;
      cells[addr] = { formula, value, error, blue: !!blueXf[+(a.s || 0)] };
    }
    return cells;
  }

  // Reads one sheet (by name, case-insensitive) and returns its cells.
  async function inspect(bytes, sheetName) {
    if (!(bytes instanceof Uint8Array)) bytes = new Uint8Array(bytes || []);
    if (!bytes.length) return fail('The file is empty.');
    if (bytes.length > LIMITS.maxBytes) return fail('The file is larger than 2.5 MB. Remove images or extra sheets and try again.');
    if (u32(bytes, 0) !== 0x04034b50) return fail('That isn\'t an .xlsx file. In Excel or Google Sheets, save or download it as .xlsx.');
    const dir = directory(bytes);
    if (!dir || !dir.has('xl/workbook.xml')) return fail('That isn\'t a readable .xlsx file. Save it again as .xlsx and retry.');
    if (dir.size > LIMITS.maxEntries) return fail('The workbook has too many internal parts.');
    let total = 0; for (const e of dir.values()) { if (e.size === 0xffffffff || e.comp === 0xffffffff) return fail('The workbook is too large to check.'); total += e.size; }
    if (total > LIMITS.maxUncompressed) return fail('The workbook expands to an unsafe size.');
    const names = [...dir.keys()];
    if (names.some((n) => /vbaProject\.bin$/i.test(n))) return fail('Macros aren\'t allowed. Save the file as a normal .xlsx without macros.');
    if (names.some((n) => /^xl\/externalLinks\//i.test(n))) return fail('The workbook links to another file. Remove external links and try again.');
    try {
      const get = async (n) => (dir.has(n) ? readEntry(bytes, dir.get(n)) : null);
      const ct = (await get('[Content_Types].xml')) || '';
      if (/macroEnabled/i.test(ct)) return fail('Macro-enabled workbooks aren\'t allowed. Save as a normal .xlsx.');
      const wb = await get('xl/workbook.xml'), rels = (await get('xl/_rels/workbook.xml.rels')) || '';
      const relMap = {}; for (const m of rels.matchAll(/<Relationship\b([^>]*?)\/?>/g)) { const a = attrs(m[1]); relMap[a.Id] = a.Target; }
      const sheets = [...wb.matchAll(/<sheet\b([^>]*?)\/?>/g)].map((m) => { const a = attrs(m[1]); return { name: a.name, rid: a['r:id'] }; });
      const want = String(sheetName || '').trim().toLowerCase();
      const hit = sheets.find((s) => s.name.trim().toLowerCase() === want);
      if (!hit) return { ok: false, reason: `There's no sheet named "${sheetName}". Rename the sheet with your model to ${sheetName}.`, sheetNames: sheets.map((s) => s.name) };
      let target = relMap[hit.rid] || ''; target = target.startsWith('/') ? target.slice(1) : 'xl/' + target.replace(/^\.\//, '');
      const xml = await get(target); if (!xml) return fail('The sheet could not be read.');
      const shared = parseShared(await get('xl/sharedStrings.xml'));
      const blueXf = parseStyles(await get('xl/styles.xml'));
      const cells = parseSheet(xml, shared, blueXf);
      return { ok: true, label: LABEL, sheet: hit.name, sheetNames: sheets.map((s) => s.name), cells, formulaCount: Object.values(cells).filter((c) => c.formula).length };
    } catch (e) {
      return fail('The workbook could not be read. Save it again as .xlsx and retry.');
    }
  }

  // Scenario answers may be typed as 9.15% or 0.0915 for a rate.
  function matchScenario(input, expected) {
    const s = String(input ?? '').trim(); if (!s) return { answered: false, correct: false };
    const v = parseNumber(s); if (!Number.isFinite(v)) return { answered: true, correct: false };
    const tries = /%\s*$/.test(s) ? [v / 100] : Math.abs(expected) < 1 && Math.abs(v) >= 1 ? [v, v / 100] : [v];
    const tolerance = Math.abs(expected) < 1 ? { abs: 0.0005 } : { rel: 0.005, abs: 0.01 };
    return { answered: true, correct: tries.some((x) => gradeNumeric(x, { expected, tolerance, points: 1 }).correct), value: v };
  }
  const round2 = (x) => Math.round(x * 100) / 100;

  // key: {sheet, cells:[{cell,label,expected,tolerance?}]}. scen: scenarioKey or null. Returns marks for the 10-point rubric.
  function grade(key, scen, insp, scenarioInput) {
    if (!insp.ok) return { ok: false, reason: insp.reason, sheetNames: insp.sheetNames };
    const checks = key.cells.map((t) => {
      const c = insp.cells[t.cell.toUpperCase()];
      const numeric = c && typeof c.value === 'number';
      const correct = !!(numeric && gradeNumeric(c.value, { expected: t.expected, tolerance: t.tolerance, points: 1 }).correct);
      let note = '';
      if (!c) note = 'Cell is empty.';
      else if (c.error) note = `Shows ${c.error}.`;
      else if (c.formula && c.value == null) note = 'Formula has no saved result. Open the file in Excel or Google Sheets, then save or download it again.';
      else if (!numeric) note = 'Not a number.';
      else if (!correct) note = 'Value doesn\'t match.';
      return { cell: t.cell, label: t.label, expected: t.expected, value: c?.value ?? null, formula: !!c?.formula, correct, note };
    });
    const n = checks.length;
    const acc = round2(4 * checks.filter((x) => x.correct).length / n);
    const fx = round2(3 * checks.filter((x) => x.formula).length / n);
    const anyBlueInput = Object.values(insp.cells).some((c) => !c.formula && typeof c.value === 'number' && c.blue);
    const outputsBlack = checks.every((x) => { const c = insp.cells[x.cell.toUpperCase()]; return c && c.formula && !c.blue; });
    const fmt = (anyBlueInput ? 1 : 0) + (outputsBlack ? 1 : 0);
    let sc = 0, scNote;
    const expKey = scen && Object.keys(scen).find((k) => k.startsWith('expected'));
    if (expKey) {
      const m = matchScenario(scenarioInput, scen[expKey]);
      sc = m.correct ? 1 : 0;
      scNote = !m.answered ? 'Enter the result of the scenario change to earn this mark.' : m.correct ? 'Your scenario result matches.' : 'The scenario result doesn\'t match. Check that the output is a formula linked to the input you changed.';
    } else {
      sc = checks.every((x) => x.formula) ? 1 : 0;
      scNote = sc ? 'Every checked output is a live formula, so it responds to the inputs.' : 'Outputs need to be formulas that respond to the inputs.';
    }
    const marks = [
      { id: 'accuracy', earned: acc, max: 4, note: `${checks.filter((x) => x.correct).length} of ${n} checked cells match.` },
      { id: 'formulas', earned: fx, max: 3, note: `${checks.filter((x) => x.formula).length} of ${n} checked cells are formulas.` },
      { id: 'formatting', earned: fmt, max: 2, note: `${anyBlueInput ? 'Blue input cells found.' : 'No numbers in blue font found. Color your typed inputs blue.'} ${outputsBlack ? 'Checked outputs are formulas in a non-blue font.' : 'Checked outputs should be formulas in black, not blue.'}` },
      { id: 'scenario', earned: sc, max: 1, note: scNote },
    ];
    const earned = round2(marks.reduce((a, m) => a + m.earned, 0));
    return { ok: true, componentId: 'excel', auto: { earned, possible: 10 }, excel: { label: LABEL, sheet: insp.sheet, checks, marks, scenarioAnswer: scenarioInput ?? '' } };
  }

  // Turns expectedClosingCash into "closing cash" for the scenario prompt.
  const ACR = { npv: 'NPV', irr: 'IRR', ear: 'EAR', cagr: 'CAGR', wacc: 'WACC', ebitda: 'EBITDA', ebit: 'EBIT', pv: 'PV', fcf: 'FCF', fcff: 'FCFF', eps: 'EPS', roe: 'ROE', ltv: 'LTV', cac: 'CAC', dso: 'DSO', dol: 'DOL', eoq: 'EOQ', mirr: 'MIRR', xnpv: 'XNPV', ytm: 'YTM', ytw: 'YTW', dscr: 'DSCR', tvpi: 'TVPI', moic: 'MOIC', ke: 'cost of equity', tv: 'terminal value', ev: 'enterprise value', nwc: 'NWC', cfo: 'CFO', fifo: 'FIFO', sl: 'straight-line', terp: 'TERP', tla: 'TLA', mezz: 'mezzanine', cogs: 'COGS', q4: 'Q4', eaa: 'EAA' };
  function scenarioLabel(scen) {
    const k = scen && Object.keys(scen).find((x) => x.startsWith('expected')); if (!k) return null;
    const words = k.slice(8).replace(/([a-z])([A-Z0-9])/g, '$1 $2').replace(/([0-9])([A-Z])/g, '$1 $2').split(' ');
    return words.map((w, i) => { const lw = w.toLowerCase(); if (ACR[lw]) return ACR[lw]; if (/^[A-Z]$/.test(w) && i > 0) return `(${w})`; return lw; }).join(' ').replace(/\s+\(/g, ' (').replace('LTV CAC', 'LTV/CAC ratio');
  }

  // ---- starter workbook writer (stored zip, no compression) ----
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = (b) => { let c = 0xffffffff; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  function zip(files) {
    const enc = new TextEncoder(), parts = [], central = []; let off = 0;
    const le = (n, size) => { const a = new Uint8Array(size); for (let i = 0; i < size; i++) a[i] = (n >>> (8 * i)) & 0xff; return a; };
    for (const [name, text] of files) {
      const nb = enc.encode(name), data = enc.encode(text), crc = crc32(data);
      const head = [le(0x04034b50, 4), le(20, 2), le(0, 2), le(0, 2), le(0, 2), le(0x21, 2), le(crc, 4), le(data.length, 4), le(data.length, 4), le(nb.length, 2), le(0, 2), nb];
      central.push([le(0x02014b50, 4), le(20, 2), le(20, 2), le(0, 2), le(0, 2), le(0, 2), le(0x21, 2), le(crc, 4), le(data.length, 4), le(data.length, 4), le(nb.length, 2), le(0, 2), le(0, 2), le(0, 2), le(0, 2), le(0, 4), le(off, 4), nb]);
      for (const h of head) { parts.push(h); off += h.length; } parts.push(data); off += data.length;
    }
    const cdStart = off; let cdLen = 0;
    for (const c of central) for (const h of c) { parts.push(h); cdLen += h.length; }
    parts.push(le(0x06054b50, 4), le(0, 2), le(0, 2), le(files.length, 2), le(files.length, 2), le(cdLen, 4), le(cdStart, 4), le(0, 2));
    const total = parts.reduce((a, p) => a + p.length, 0), out = new Uint8Array(total); let p = 0;
    for (const part of parts) { out.set(part, p); p += part.length; }
    return out;
  }
  const xmlEsc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const colNum = (c) => [...c].reduce((a, ch) => a * 26 + ch.charCodeAt(0) - 64, 0);
  const colName = (n) => { let s = ''; while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; };

  // spec: {sheet, cells:[{cell,label}], title}. Returns the bytes of a .xlsx file.
  function starter({ sheet = 'Model', cells = [], title = '' }) {
    const grid = {}; // row -> col -> {v, s}
    const put = (row, col, v, s) => { (grid[row] ||= {})[col] = { v, s }; };
    put(1, 1, title, 1);
    put(2, 1, 'Build your model on this sheet. Type inputs in blue and use formulas for every calculated number.', 3);
    put(3, 1, 'The checker reads the yellow cells, so keep your answers in them. Save as .xlsx before you upload.', 3);
    const byRow = {};
    for (const c of cells) { const m = c.cell.toUpperCase().match(/^([A-Z]+)(\d+)$/); if (!m) continue; (byRow[+m[2]] ||= []).push({ col: colNum(m[1]), label: c.label, addr: m[0] }); }
    for (const [row, list] of Object.entries(byRow)) {
      list.sort((a, b) => a.col - b.col);
      const keyCols = new Set(list.map((x) => x.col));
      for (const x of list) put(+row, x.col, null, 2);
      if (list.length === 1 && list[0].col > 1) put(+row, list[0].col - 1, list[0].label, 4);
      else if (!keyCols.has(1)) put(+row, 1, list.map((x) => `${x.label} in ${x.addr}`).join('; '), 4);
    }
    const rows = Object.keys(grid).map(Number).sort((a, b) => a - b).map((r) => {
      const cs = Object.keys(grid[r]).map(Number).sort((a, b) => a - b).map((c) => {
        const { v, s } = grid[r][c], ref = colName(c) + r;
        if (v === null) return `<c r="${ref}" s="${s}"/>`;
        if (typeof v === 'number') return `<c r="${ref}" s="${s}"><v>${v}</v></c>`;
        return `<c r="${ref}" s="${s}" t="inlineStr"><is><t xml:space="preserve">${xmlEsc(v)}</t></is></c>`;
      }).join('');
      return `<row r="${r}">${cs}</row>`;
    }).join('');
    const sheetXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><cols><col min="1" max="1" width="44" customWidth="1"/><col min="2" max="8" width="15" customWidth="1"/></cols><sheetData>${rows}</sheetData></worksheet>`;
    const styles = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="4"><font><sz val="11"/><name val="Arial"/></font><font><b/><sz val="12"/><name val="Arial"/></font><font><sz val="11"/><color rgb="FF0000FF"/><name val="Arial"/></font><font><i/><sz val="10"/><color rgb="FF666666"/><name val="Arial"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFFFF2CC"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FFBF9000"/></left><right style="thin"><color rgb="FFBF9000"/></right><top style="thin"><color rgb="FFBF9000"/></top><bottom style="thin"><color rgb="FFBF9000"/></bottom><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="6"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="0" fontId="0" fillId="2" borderId="1" xfId="0" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
    return zip([
      ['[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'],
      ['_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
      ['xl/workbook.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="${xmlEsc(sheet)}" sheetId="1" r:id="rId1"/></sheets></workbook>`],
      ['xl/_rels/workbook.xml.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
      ['xl/worksheets/sheet1.xml', sheetXml],
      ['xl/styles.xml', styles],
    ]);
  }

  return { LIMITS, LABEL, inspect, grade, scenarioLabel, starter, matchScenario };
})();
