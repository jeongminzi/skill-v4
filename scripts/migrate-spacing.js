#!/usr/bin/env node
/**
 * migrate-spacing.js — rewrite hardcoded px/rem spacing & text sizes to tokens.
 *
 * Usage:
 *   pnpm run migrate:spacing            # dry-run
 *   pnpm run migrate:spacing -- --apply # actually write changes
 */

const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const SCAN_GLOBS = ['app/consumer', 'app/business', 'app/admin', 'app/feedback-admin'];
const EXTS = new Set(['.tsx', '.jsx', '.ts', '.js']);
const SKIP_SUFFIXES = ['.test.tsx', '.test.jsx', '.spec.tsx', '.spec.jsx'];
const SKIP_DIRS = new Set(['node_modules', 'components', 'foundations']);

const PX_TO_STEP = {
  '0px':  '0',
  '4px':  '1',
  '8px':  '2',
  '12px': '3',
  '16px': '4',
  '20px': '5',
  '24px': '6',
  '32px': '8',
  '40px': '10',
  '48px': '12',
  '64px': '16',
};

const PREFIXES = [
  'p', 'pt', 'pr', 'pb', 'pl', 'px', 'py',
  'm', 'mt', 'mr', 'mb', 'ml', 'mx', 'my',
  'gap', 'gap-x', 'gap-y',
  'top', 'right', 'bottom', 'left', 'inset',
  'space-x', 'space-y',
];

const spacingMap = {};
for (const prefix of PREFIXES) {
  for (const [px, step] of Object.entries(PX_TO_STEP)) {
    spacingMap[`${prefix}-[${px}]`] = `${prefix}-[var(--space-${step})]`;
  }
}

// Text sizes — the draft uses text-[Npx] heavily. Map to standard Tailwind tokens.
const TEXT_SIZE_MAP = {
  'text-[7px]':  'text-[10px]',  // round up — too small for any reader
  'text-[8px]':  'text-[10px]',
  'text-[9px]':  'text-[10px]',
  'text-[10px]': 'text-[10px]',  // keep as-is (legitimate small label)
  'text-[11px]': 'text-[11px]',  // keep as-is
  'text-[13px]': 'text-[13px]',  // keep as-is (between sm/base)
  'text-[15px]': 'text-base',
};
Object.assign(spacingMap, TEXT_SIZE_MAP);

function* walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name.startsWith('.')) continue;
      yield* walk(full);
    } else if (EXTS.has(path.extname(entry.name))) {
      if (SKIP_SUFFIXES.some((s) => entry.name.endsWith(s))) continue;
      yield full;
    }
  }
}

function migrateFile(filePath, apply) {
  const original = fs.readFileSync(filePath, 'utf8');
  let updated = original;
  const changes = [];

  for (const [oldVal, newVal] of Object.entries(spacingMap)) {
    if (oldVal === newVal) continue;
    if (!updated.includes(oldVal)) continue;
    const escaped = oldVal.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(?<![\\w-])${escaped}(?![\\w-])`, 'g');
    const matches = updated.match(re);
    if (!matches) continue;
    updated = updated.replace(re, newVal);
    changes.push({ from: oldVal, to: newVal, count: matches.length });
  }

  if (!changes.length) return null;
  if (apply) fs.writeFileSync(filePath, updated, 'utf8');
  return { file: path.relative(ROOT, filePath), changes };
}

function main() {
  const apply = process.argv.includes('--apply');
  const reports = [];

  for (const root of SCAN_GLOBS) {
    const dir = path.join(ROOT, root);
    for (const file of walk(dir)) {
      const report = migrateFile(file, apply);
      if (report) reports.push(report);
    }
  }

  if (!reports.length) {
    console.log('No hardcoded spacing values matched the migration map.');
    return;
  }

  console.log(`## Spacing Migration ${apply ? '(applied)' : '(dry-run)'}\n`);
  for (const { file, changes } of reports) {
    console.log(`**${file}**`);
    for (const { from, to, count } of changes) {
      console.log(`  - ${from} → ${to}  (${count})`);
    }
    console.log('');
  }
  const totalChanges = reports.reduce((acc, r) => acc + r.changes.reduce((a, c) => a + c.count, 0), 0);
  const verb = apply ? 'Applied' : 'Would apply';
  console.log(`${verb} ${totalChanges} replacements across ${reports.length} file${reports.length === 1 ? '' : 's'}.`);
  if (!apply) console.log('\nRe-run with `--apply` to write the changes.');
}

main();
