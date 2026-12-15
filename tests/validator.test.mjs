import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  DEFAULT_SKILLS_ROOT,
  parseFrontmatter,
  validateAllSkills,
  validateSkillDir,
} from '../src/index.mjs';

test('validateAllSkills passes for all bundled skills with zero errors', () => {
  const report = validateAllSkills(DEFAULT_SKILLS_ROOT);
  assert.equal(report.count, 3);
  assert.equal(report.valid, true, JSON.stringify(report.results, null, 2));

  for (const result of report.results) {
    assert.equal(result.errors.length, 0, `${result.skillName} had errors: ${result.errors}`);
    assert.ok(result.wordCount >= 300, `${result.skillName} word count too low: ${result.wordCount}`);
    assert.ok(result.wordCount <= 5000, `${result.skillName} word count too high: ${result.wordCount}`);
  }
});

test('validateSkillDir flags broken relative links and second-person descriptions', () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'mtc-val-'));
  const skillDir = path.join(tmpRoot, 'bad-skill');
  fs.mkdirSync(skillDir, { recursive: true });

  fs.writeFileSync(
    path.join(skillDir, 'SKILL.md'),
    `---
name: bad-skill
description: "Use this skill to test broken links."
---

# Bad Skill

See [missing doc](references/does-not-exist.md).
`
  );

  try {
    const result = validateSkillDir(skillDir);
    assert.equal(result.valid, false);
    assert.ok(result.errors.some((e) => e.includes('third-person')));
    assert.ok(result.errors.some((e) => e.includes('Broken relative link')));
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});

test('parseFrontmatter extracts quoted YAML fields cleanly', () => {
  const parsed = parseFrontmatter(`---
name: sample-skill
description: "Generates sample output."
version: "1.0.0"
---
# Body
`);
  assert.equal(parsed.frontmatter.name, 'sample-skill');
  assert.equal(parsed.frontmatter.description, 'Generates sample output.');
  assert.equal(parsed.frontmatter.version, '1.0.0');
  assert.match(parsed.body, /# Body/);
});
