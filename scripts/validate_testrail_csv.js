// scripts/validate_testrail_csv.js — validates TestRail CSV files for manual-test-case-generator skill
const fs = require('fs');
const path = require('path');

const REQUIRED_COLUMNS = [
  'Section Hierarchy',
  'Title',
  'Preconditions',
  'Steps',
  'Expected Result',
  'Priority',
  'Type',
];

const VALID_PRIORITIES = new Set(['Low', 'Medium', 'High', 'Critical']);
const VALID_TYPES = new Set([
  'Acceptance',
  'Accessibility',
  'Automated',
  'Compatibility',
  'Destructive',
  'Functional',
  'Other',
  'Performance',
  'Regression',
  'Security',
  'Smoke',
  'Usability',
]);

console.log('🚀 [QA AUTOMATION]: Starting TestRail CSV validation...');

const filePath = process.argv[2];

if (!filePath || !fs.existsSync(filePath)) {
  console.error(`❌ ERROR: File not found: ${filePath || '(no path provided)'}`);
  process.exit(1);
}

function parseCsvRows(content) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < content.length; i++) {
    const char = content[i];
    const next = content[i + 1];

    if (inQuotes) {
      if (char === '"' && next === '"') {
        field += '"';
        i++;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        field += char;
      }
      continue;
    }

    if (char === '"') {
      inQuotes = true;
    } else if (char === ',') {
      row.push(field);
      field = '';
    } else if (char === '\n' || (char === '\r' && next === '\n')) {
      row.push(field);
      field = '';
      if (row.length > 1 || row[0] !== '') {
        rows.push(row);
      }
      row = [];
      if (char === '\r') i++;
    } else if (char !== '\r') {
      field += char;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows;
}

const content = fs.readFileSync(filePath, 'utf8');
const rows = parseCsvRows(content);

if (rows.length < 2) {
  console.error('❌ VALIDATION FAILED: CSV must contain a header row and at least one test case.');
  process.exit(1);
}

const header = rows[0].map((h) => h.trim());
const missingColumns = REQUIRED_COLUMNS.filter((col) => !header.includes(col));

if (missingColumns.length > 0) {
  console.error(`❌ VALIDATION FAILED: Missing required columns: [${missingColumns.join(', ')}]`);
  process.exit(1);
}

const colIndex = Object.fromEntries(REQUIRED_COLUMNS.map((col) => [col, header.indexOf(col)]));
const errors = [];
const titles = new Set();

for (let i = 1; i < rows.length; i++) {
  const row = rows[i];
  const line = i + 1;

  if (row.every((cell) => !cell || !cell.trim())) continue;

  const title = (row[colIndex.Title] || '').trim();
  if (!title) {
    errors.push(`Row ${line}: Title is empty`);
    continue;
  }

  if (titles.has(title)) {
    errors.push(`Row ${line}: Duplicate Title "${title}"`);
  }
  titles.add(title);

  const section = (row[colIndex['Section Hierarchy']] || '').trim();
  if (!section) {
    errors.push(`Row ${line}: Section Hierarchy is empty`);
  }

  const steps = (row[colIndex.Steps] || '').trim();
  if (!steps) {
    errors.push(`Row ${line}: Steps is empty`);
  } else if (!/^\d+\.\s/.test(steps) && !/^\d+\.\s/m.test(steps)) {
    errors.push(`Row ${line}: Steps should be a numbered list (e.g. "1. ...")`);
  }

  const expected = (row[colIndex['Expected Result']] || '').trim();
  if (!expected) {
    errors.push(`Row ${line}: Expected Result is empty`);
  }

  const priority = (row[colIndex.Priority] || '').trim();
  if (!VALID_PRIORITIES.has(priority)) {
    errors.push(`Row ${line}: Invalid Priority "${priority}" (use Low, Medium, High, Critical)`);
  }

  const type = (row[colIndex.Type] || '').trim();
  if (!VALID_TYPES.has(type)) {
    errors.push(`Row ${line}: Invalid Type "${type}"`);
  }
}

if (titles.size === 0) {
  errors.push('No test cases found (only header row present)');
}

if (errors.length > 0) {
  console.error('❌ VALIDATION FAILED:');
  errors.forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
}

console.log(
  `✅ SUCCESS: File '${path.basename(filePath)}' is valid — ${titles.size} test case(s), all required columns present.`
);
