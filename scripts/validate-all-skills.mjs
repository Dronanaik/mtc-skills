#!/usr/bin/env node

import { DEFAULT_SKILLS_ROOT, validateAllSkills } from '../src/index.mjs';

const report = validateAllSkills(DEFAULT_SKILLS_ROOT);

console.log(`Validating ${report.count} skill(s) in ${report.skillsRoot}\n`);

let totalErrors = 0;
let totalWarnings = 0;

for (const result of report.results) {
  totalErrors += result.errors.length;
  totalWarnings += result.warnings.length;
  const status = result.valid ? 'PASS' : 'FAIL';
  console.log(`[${status}] ${result.skillName} (${result.wordCount} words)`);

  for (const err of result.errors) {
    console.log(`  ERROR: ${err}`);
  }
  for (const warn of result.warnings) {
    console.log(`  WARN:  ${warn}`);
  }
}

console.log(
  `\nSummary: ${report.count} skill(s), ${totalErrors} error(s), ${totalWarnings} warning(s).`
);

if (!report.valid) {
  process.exit(1);
}
