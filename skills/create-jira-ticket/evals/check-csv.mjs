#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const EXPECTED_HEADER = ['Summary', 'Issue Type', 'Description', 'HOF Ticket Category', 'Impact', 'Acceptance Criteria'];
const CATEGORIES = ['Service', 'Lights On', 'Framework', 'Efficiency Improvement'];
const IMPACTS = ['Very High', 'High', 'Medium', 'Low', 'Very Low'];

export function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  let i = 0;

  while (i < text.length) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') {
        field += '"';
        i += 2;
        continue;
      }
      if (ch === '"') {
        inQuotes = false;
        if (i + 1 < text.length && ![',', '\r', '\n'].includes(text[i + 1])) {
          throw new Error(`Unexpected character after closing quote at character ${i + 1}`);
        }
      } else {
        field += ch;
      }
      i += 1;
      continue;
    }
    if (ch === '"') {
      if (field.length > 0) throw new Error(`Quote inside unquoted field at character ${i}`);
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\r' && text[i + 1] === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
      i += 1;
    } else if (ch === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
    i += 1;
  }

  if (inQuotes) throw new Error('Unclosed quoted field');
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

export function checkCsv(text, expected) {
  const failures = [];
  const content = text.startsWith('\uFEFF') ? text.slice(1) : text;

  let rows;
  try {
    rows = parseCsv(content);
  } catch (error) {
    return [`CSV does not parse: ${error.message}`];
  }

  const [header, ...records] = rows;
  if (!header) return ['CSV is empty'];

  if (header.length < EXPECTED_HEADER.length || EXPECTED_HEADER.some((name, index) => header[index] !== name)) {
    failures.push(`Header is "${header.join(',')}", expected it to start with "${EXPECTED_HEADER.join(',')}"`);
  }
  if (records.length !== 1) failures.push(`Expected exactly 1 ticket record, found ${records.length}`);

  records.forEach((record, index) => {
    if (record.length !== header.length) {
      failures.push(`Record ${index + 1} has ${record.length} columns, header has ${header.length}`);
    }
  });

  const record = records[0];
  if (record) {
    const values = Object.fromEntries(header.map((name, index) => [name, record[index] ?? '']));
    ['Summary', 'Issue Type', 'Description', 'Acceptance Criteria'].forEach((name) => {
      if (!values[name]?.trim()) failures.push(`${name} is empty`);
    });
    if (!CATEGORIES.includes(values['HOF Ticket Category'])) {
      failures.push(`HOF Ticket Category "${values['HOF Ticket Category']}" is not one of: ${CATEGORIES.join(', ')}`);
    }
    if (!IMPACTS.includes(values.Impact)) {
      failures.push(`Impact "${values.Impact}" is not one of: ${IMPACTS.join(', ')}`);
    }
    if (expected) {
      Object.entries(expected).forEach(([name, value]) => {
        if (values[name] !== value) failures.push(`${name} does not match the agreed draft`);
      });
    }
  }

  return failures;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [csvPath, expectedPath] = process.argv.slice(2);
  if (!csvPath) {
    console.error('Usage: node check-csv.mjs <ticket.csv> [expected.json]');
    process.exit(2);
  }
  const expected = expectedPath ? JSON.parse(readFileSync(expectedPath, 'utf8')) : undefined;
  const failures = checkCsv(readFileSync(csvPath, 'utf8'), expected);
  if (failures.length) {
    failures.forEach((failure) => console.error(`FAIL: ${failure}`));
    process.exit(1);
  }
  console.log('PASS');
}
