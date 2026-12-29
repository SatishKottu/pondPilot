import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const MAX_PAGES = 10;
const MAX_TEXT = 100000;
const officeTypes = new Set(['docx', 'xlsx', 'pptx', 'odt', 'ods', 'odp', 'rtf']);
const imageTypes = new Set(['png', 'jpg', 'jpeg', 'webp', 'tif', 'tiff', 'gif', 'avif', 'bmp', 'heic', 'heif']);
let ocrQueue = Promise.resolve();

function reportError(message, status = 422) {
  return Object.assign(new Error(message), { status });
}

function decodeText(buffer) {
  if (buffer[0] === 0xff && buffer[1] === 0xfe) return buffer.subarray(2).toString('utf16le');
  if (buffer[0] === 0xfe && buffer[1] === 0xff) {
    const bytes = Buffer.from(buffer.subarray(2));
    if (bytes.length % 2) return '';
    return bytes.swap16().toString('utf16le');
  }
  return buffer.toString('utf8').replace(/^\uFEFF/, '');
}

function delimitedRows(text, delimiter) {
  const rows = [];
  let row = [], cell = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"') {
      if (quoted && text[i + 1] === '"') { cell += '"'; i++; }
      else if (quoted || !cell) quoted = !quoted;
      else cell += c;
    } else if (!quoted && c === delimiter) { row.push(cell.trim()); cell = ''; }
    else if (!quoted && (c === '\n' || c === '\r')) {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(cell.trim());
      if (row.some(Boolean)) rows.push(row);
      row = []; cell = '';
    } else cell += c;
  }
  row.push(cell.trim());
  if (row.some(Boolean)) rows.push(row);
  return rows;
}

function headerKey(value) {
  const s = String(value ?? '').toLowerCase().replace(/[^a-z0-9]/g, '');
  if (/^(parameter|parametername|test|testname|testparameter|characteristic|name|analyte|analysis)$/.test(s)) return 'name';
  if (/^(unit|units|uom|unitofmeasurement)$/.test(s)) return 'unit';
  if (/^(result|results|value|reading|observed|observedvalue|testresult|measuredvalue|measured)$/.test(s)) return 'value';
  if (/^(reference|referencerange|referencelimit|acceptable|acceptablelimit|desirablelimit|standard|limit)$/.test(s)) return 'reference';
  if (/^(alternate|alternatelimit|permissible|permissiblelimit|maximumlimit|otherlimit)$/.test(s)) return 'alternate';
  if (/^(method|testmethod|analysismethod|referencemethod)$/.test(s)) return 'method';
  return '';
}

function rowsToText(rows) {
  const output = [];
  let columns = null;
  for (const row of rows) {
    const cells = row.map(v => String(v ?? '').replace(/[\t\r\n]+/g, ' ').trim());
    if (!cells.some(Boolean)) continue;
    const keys = cells.map(headerKey);
    if (keys.includes('name') && keys.includes('value')) {
      columns = Object.fromEntries(keys.map((key, i) => [key, i]).filter(([key]) => key));
      continue;
    }
    if (columns) {
      const get = key => columns[key] === undefined ? '' : cells[columns[key]] || '';
      if (get('name') && get('value')) {
        output.push([get('name'), get('unit') || '-', get('value'), get('reference'), get('alternate'), get('method')].join('\t'));
        continue;
      }
    }
    output.push(cells.join('\t'));
  }
  return output.join('\n');
}

function officeRows(nodes, result = []) {
  for (const node of nodes || []) {
    if (node.type === 'row') {
      const cells = (node.children || []).filter(n => n.type === 'cell');
      if (cells.length) result.push(cells.map(cell => cell.text || ''));
    } else if (node.children) officeRows(node.children, result);
  }
  return result;
}

function jsonRows(value) {
  const records = Array.isArray(value) ? value : value?.results || value?.tests || value?.readings;
  if (Array.isArray(records)) return records.filter(r => r && typeof r === 'object');
  if (records && typeof records === 'object') return Object.entries(records).map(([name, r]) =>
    typeof r === 'object' && r !== null ? { name, ...r } : { name, value: r });
  if (value && typeof value === 'object' && !Array.isArray(value)) return [value];
  return [];
}

function jsonToText(value) {
  return jsonRows(value).map(record => {
    const normalized = Object.fromEntries(Object.entries(record).map(([key, v]) => [headerKey(key), v]).filter(([key]) => key));
    if (!normalized.name || normalized.value === undefined || typeof normalized.value === 'object') return '';
    return [normalized.name, normalized.unit || '-', normalized.value, normalized.reference || '', normalized.alternate || '', normalized.method || ''].join('\t');
  }).filter(Boolean).join('\n');
}

function markupText(text) {
  const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
  return text.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '')
    .replace(/<\/(td|th)>/gi, '\t').replace(/<\/(tr|p|div|li|row)>|<br\s*\/?>/gi, '\n')
    .replace(/<[^>]*>/g, '').replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (all, code) => {
      if (code[0] === '#') {
        const n = code[1]?.toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : Number(code.slice(1));
        return n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : all;
      }
      return entities[code.toLowerCase()] ?? all;
    });
}

async function recognizeImages(images) {
  const task = ocrQueue.then(async () => {
    const { createWorker } = await import('tesseract.js');
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'pondpilot-ocr-'));
    let worker;
    try {
      for (const code of ['eng', 'tel']) {
        fs.copyFileSync(require.resolve(`@tesseract.js-data/${code}/4.0.0_best_int/${code}.traineddata.gz`),
          path.join(directory, `${code}.traineddata.gz`));
      }
      worker = await createWorker('eng+tel', 1, { langPath: directory, cacheMethod: 'none', errorHandler: () => {} });
      const results = [];
      for (const image of images) results.push((await worker.recognize(image)).data.text);
      return results;
    } finally {
      if (worker) await worker.terminate();
      if (path.dirname(path.resolve(directory)) === path.resolve(os.tmpdir()) && path.basename(directory).startsWith('pondpilot-ocr-'))
        fs.rmSync(directory, { recursive: true, force: true });
    }
  });
  ocrQueue = task.catch(() => {});
  return task;
}

async function imagePages(buffer, ext, warnings) {
  const { default: sharp } = await import('sharp');
  if (ext === 'bmp') {
    const { default: bmp } = await import('bmp-js');
    const decoded = bmp.decode(buffer);
    const rgba = Buffer.alloc(decoded.width * decoded.height * 4);
    for (let i = 0; i < rgba.length; i += 4) {
      rgba[i] = decoded.data[i + 3]; rgba[i + 1] = decoded.data[i + 2];
      rgba[i + 2] = decoded.data[i + 1]; rgba[i + 3] = 255;
    }
    return [await sharp(rgba, { raw: { width: decoded.width, height: decoded.height, channels: 4 } }).resize({ width: 3200, height: 3200, fit: 'inside', withoutEnlargement: true }).png().toBuffer()];
  }
  const metadata = await sharp(buffer, { animated: true }).metadata();
  const count = metadata.pages || 1;
  if (count > MAX_PAGES) warnings.push(`Only the first ${MAX_PAGES} image pages were read.`);
  const images = [];
  for (let page = 0; page < Math.min(count, MAX_PAGES); page++) {
    images.push(await sharp(buffer, { page, pages: 1 }).rotate()
      .resize({ width: 3200, height: 3200, fit: 'inside', withoutEnlargement: true }).png().toBuffer());
  }
  return images;
}

async function pdfText(buffer, warnings) {
  const { PDFParse } = await import('pdf-parse');
  const parser = new PDFParse({ data: buffer });
  try {
    const result = await parser.getText();
    const pages = result.pages.map(p => ({ number: p.num, text: p.text }));
    const scans = pages.filter(p => p.text.replace(/\s/g, '').length < 25);
    if (scans.length) {
      if (scans.length > MAX_PAGES) warnings.push(`Only the first ${MAX_PAGES} scanned PDF pages were read.`);
      const shots = await parser.getScreenshot({ partial: scans.slice(0, MAX_PAGES).map(p => p.number), desiredWidth: 2200, imageDataUrl: false });
      const texts = await recognizeImages(shots.pages.map(p => Buffer.from(p.data)));
      shots.pages.forEach((shot, i) => { const page = pages.find(p => p.number === shot.pageNumber); if (page) page.text = texts[i]; });
    }
    let tables = [];
    const textPages = pages.filter(p => !scans.includes(p)).slice(0, 30).map(p => p.number);
    if (textPages.length) {
      try {
        const result = await parser.getTable({ partial: textPages });
        tables = result.pages.flatMap(p => p.tables);
      } catch { /* Plain page text remains available for review. */ }
    }
    const standardTables = tables.filter(table => table.some(row => {
      const keys = row.map(headerKey);
      return keys.includes('name') && keys.includes('value');
    }));
    return { text: [...pages.map(p => p.text), ...standardTables.map(rowsToText)].join('\n'), tables };
  } finally { await parser.destroy(); }
}

async function officeDocument(buffer, ext) {
  const { parseOffice } = await import('officeparser');
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'pondpilot-office-'));
  try {
    const filename = path.join(directory, 'report.' + ext);
    fs.writeFileSync(filename, buffer);
    return await parseOffice(filename, { extractAttachments: true });
  } finally {
    if (path.dirname(path.resolve(directory)) === path.resolve(os.tmpdir()) && path.basename(directory).startsWith('pondpilot-office-'))
      fs.rmSync(directory, { recursive: true, force: true });
  }
}

export async function extractReport(buffer, filename) {
  const ext = String(filename).toLowerCase().split('.').pop();
  const warnings = [];
  let text = '';
  let tables = [];
  try {
    if (ext === 'pdf') ({ text, tables } = await pdfText(buffer, warnings));
    else if (imageTypes.has(ext)) text = (await recognizeImages(await imagePages(buffer, ext, warnings))).join('\n');
    else if (ext === 'doc') {
      const { default: WordExtractor } = await import('word-extractor');
      text = (await new WordExtractor().extract(buffer)).getBody();
    } else if (['xls', 'xlsb', 'xlsm'].includes(ext)) {
      const { default: XLSX } = await import('xlsx');
      const workbook = XLSX.read(buffer, { type: 'buffer' });
      text = workbook.SheetNames.map(name => rowsToText(XLSX.utils.sheet_to_json(workbook.Sheets[name], {
        header: 1, raw: false, defval: '', blankrows: false
      }))).join('\n');
    }
    else if (officeTypes.has(ext)) {
      const ast = await officeDocument(buffer, ext);
      const rows = officeRows(ast.content);
      if (rows.length) tables = [rows];
      text = ast.toText();
      if (rows.length) text = rowsToText(rows) + '\n' + text;
      if (!rows.length && text.replace(/\s/g, '').length < 25) {
        const images = (ast.attachments || []).filter(a => a.type === 'image' && imageTypes.has(a.extension?.toLowerCase()));
        if (images.length > MAX_PAGES) warnings.push(`Only the first ${MAX_PAGES} embedded images were read.`);
        const pages = [];
        for (const image of images.slice(0, MAX_PAGES))
          pages.push(...await imagePages(Buffer.from(image.data, 'base64'), image.extension.toLowerCase(), warnings));
        if (pages.length) text = (await recognizeImages(pages)).join('\n');
      }
    } else {
      const decoded = decodeText(buffer);
      if (ext === 'json') text = jsonToText(JSON.parse(decoded)) || decoded;
      else if (['html', 'htm', 'xml'].includes(ext)) {
        const plain = markupText(decoded);
        const lines = plain.split(/\r?\n/).map(line => line.replace(/\t+$/, ''));
        text = rowsToText(lines.map(line => line.split('\t')));
      } else if (['csv', 'tsv'].includes(ext)) text = rowsToText(delimitedRows(decoded, ext === 'csv' ? ',' : '\t'));
      else {
        if (decoded.includes('\0') || (decoded.match(/\uFFFD/g) || []).length > Math.max(2, decoded.length / 50))
          throw reportError('This file format could not be read locally. Save it as PDF, Word (.docx), Excel (.xlsx), an image or text.');
        text = decoded;
      }
    }
  } catch (error) {
    if (error.status) throw error;
    throw Object.assign(reportError('This report could not be read. Check that it is not password-protected or damaged, or save a copy as PDF, image or text.'), { cause: error });
  }
  if (text.length > MAX_TEXT) { text = text.slice(0, MAX_TEXT); warnings.push('The extracted text was shortened. Split large reports into smaller files.'); }
  if (!text.trim()) warnings.push('No readable text was found. Try a clearer scan or enter the readings manually.');
  return { text, warnings, tables };
}
