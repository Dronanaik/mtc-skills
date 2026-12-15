import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  PLATFORM_IDS,
  installSkills,
  listSkills,
  resolveTargets,
  uninstallSkills,
} from '../src/index.mjs';

test('listSkills discovers all 3 bundled skills', () => {
  const skills = listSkills();
  const names = skills.map((s) => s.name);
  assert.deepEqual(names, [
    'manual-testcase-creator',
    'rtm-coverage-analyzer',
    'testcase-reviewer',
  ]);
});

test('resolveTargets supports all, aliases, and throws on unknown platforms', () => {
  assert.deepEqual(resolveTargets('all'), [...PLATFORM_IDS]);
  assert.ok(PLATFORM_IDS.includes('opencode'));
  assert.deepEqual(resolveTargets('claude,gemini,opencode'), ['claude', 'antigravity', 'opencode']);
  assert.throws(() => resolveTargets('unknown-tool'), /Unknown target platform/);
});

test('installSkills and uninstallSkills work cleanly in local and global scopes', () => {
  const tmpProject = fs.mkdtempSync(path.join(os.tmpdir(), 'mtc-proj-'));
  const tmpHome = fs.mkdtempSync(path.join(os.tmpdir(), 'mtc-home-'));

  try {
    // Local install for two platforms and two skills
    const localRes = installSkills({
      targets: 'claude,antigravity',
      scope: 'local',
      skills: 'manual-testcase-creator,testcase-reviewer',
      cwd: tmpProject,
    });

    assert.equal(localRes.actions.length, 4);
    assert.ok(
      fs.existsSync(path.join(tmpProject, '.claude/skills/manual-testcase-creator/SKILL.md'))
    );
    assert.ok(
      fs.existsSync(path.join(tmpProject, '.gemini/skills/testcase-reviewer/SKILL.md'))
    );

    // Non-force install skips existing directories
    const skipRes = installSkills({
      targets: 'claude',
      scope: 'local',
      skills: 'manual-testcase-creator',
      force: false,
      cwd: tmpProject,
    });
    assert.equal(skipRes.actions[0].status, 'skipped');

    // Global install using symlink for copilot & opencode
    const globalRes = installSkills({
      targets: 'copilot,opencode',
      scope: 'global',
      skills: 'rtm-coverage-analyzer',
      symlink: true,
      homeDir: tmpHome,
    });
    const symlinkPath = path.join(tmpHome, '.copilot/skills/rtm-coverage-analyzer');
    const opencodeSymlinkPath = path.join(tmpHome, '.config/opencode/skills/rtm-coverage-analyzer');
    assert.equal(globalRes.actions[0].status, 'symlinked');
    assert.equal(globalRes.actions[1].status, 'symlinked');
    assert.equal(fs.lstatSync(symlinkPath).isSymbolicLink(), true);
    assert.equal(fs.lstatSync(opencodeSymlinkPath).isSymbolicLink(), true);

    // Uninstall removes local copies
    const rmRes = uninstallSkills({
      targets: 'claude,antigravity',
      scope: 'local',
      skills: 'manual-testcase-creator,testcase-reviewer',
      cwd: tmpProject,
    });
    assert.ok(rmRes.actions.every((a) => a.status === 'removed'));
    assert.equal(
      fs.existsSync(path.join(tmpProject, '.claude/skills/manual-testcase-creator')),
      false
    );
  } finally {
    fs.rmSync(tmpProject, { recursive: true, force: true });
    fs.rmSync(tmpHome, { recursive: true, force: true });
  }
});
