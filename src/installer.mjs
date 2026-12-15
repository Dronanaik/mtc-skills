import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getPlatformDir, resolveTargets } from './platforms.mjs';
import { parseFrontmatter } from './validator.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const PACKAGE_ROOT = path.resolve(__dirname, '..');
export const DEFAULT_SKILLS_ROOT = path.join(PACKAGE_ROOT, 'skills');

/**
 * List available skills bundled in the package.
 */
export function listSkills(skillsRoot = DEFAULT_SKILLS_ROOT) {
  if (!fs.existsSync(skillsRoot)) return [];

  return fs
    .readdirSync(skillsRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((entry) => {
      const skillDir = path.join(skillsRoot, entry.name);
      const skillMdPath = path.join(skillDir, 'SKILL.md');
      let description = '';
      if (fs.existsSync(skillMdPath)) {
        const { frontmatter } = parseFrontmatter(fs.readFileSync(skillMdPath, 'utf8'));
        description = frontmatter?.description || '';
      }
      return {
        name: entry.name,
        path: skillDir,
        description,
      };
    });
}

function selectSkills(available, requestedSkills) {
  if (!requestedSkills || requestedSkills.length === 0) {
    return available;
  }

  const requested = Array.isArray(requestedSkills)
    ? requestedSkills
    : String(requestedSkills)
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

  const byName = new Map(available.map((s) => [s.name, s]));
  const selected = [];
  const missing = [];

  for (const name of requested) {
    if (byName.has(name)) {
      selected.push(byName.get(name));
    } else {
      missing.push(name);
    }
  }

  if (missing.length > 0) {
    throw new Error(
      `Unknown skill(s): ${missing.join(', ')}. Available: ${available.map((s) => s.name).join(', ')}`
    );
  }

  return selected;
}

/**
 * Install selected skills into one or more AI agent platform directories.
 */
export function installSkills({
  targets = 'all',
  scope = 'local',
  skills,
  symlink = false,
  force = true,
  dryRun = false,
  cwd = process.cwd(),
  homeDir,
  skillsRoot = DEFAULT_SKILLS_ROOT,
} = {}) {
  const platformIds = resolveTargets(targets);
  const available = listSkills(skillsRoot);
  const selected = selectSkills(available, skills);
  const actions = [];

  for (const platformId of platformIds) {
    const destBase = getPlatformDir(platformId, { scope, cwd, homeDir });

    for (const skill of selected) {
      const destPath = path.join(destBase, skill.name);
      const exists = fs.existsSync(destPath) || isSymlink(destPath);

      if (exists && !force) {
        actions.push({
          platform: platformId,
          skill: skill.name,
          destination: destPath,
          status: 'skipped',
          reason: 'already exists (pass --force to overwrite)',
        });
        continue;
      }

      if (!dryRun) {
        fs.mkdirSync(destBase, { recursive: true });
        if (exists) {
          fs.rmSync(destPath, { recursive: true, force: true });
        }
        if (symlink) {
          fs.symlinkSync(skill.path, destPath, 'dir');
        } else {
          fs.cpSync(skill.path, destPath, { recursive: true });
        }
      }

      actions.push({
        platform: platformId,
        skill: skill.name,
        destination: destPath,
        status: dryRun ? 'dry-run' : symlink ? 'symlinked' : 'copied',
      });
    }
  }

  return {
    scope,
    targets: platformIds,
    skills: selected.map((s) => s.name),
    actions,
  };
}

/**
 * Uninstall selected skills from one or more AI agent platform directories.
 */
export function uninstallSkills({
  targets = 'all',
  scope = 'local',
  skills,
  dryRun = false,
  cwd = process.cwd(),
  homeDir,
  skillsRoot = DEFAULT_SKILLS_ROOT,
} = {}) {
  const platformIds = resolveTargets(targets);
  const available = listSkills(skillsRoot);
  const selected = selectSkills(available, skills);
  const actions = [];

  for (const platformId of platformIds) {
    const destBase = getPlatformDir(platformId, { scope, cwd, homeDir });

    for (const skill of selected) {
      const destPath = path.join(destBase, skill.name);
      const exists = fs.existsSync(destPath) || isSymlink(destPath);

      if (!exists) {
        actions.push({
          platform: platformId,
          skill: skill.name,
          destination: destPath,
          status: 'not-found',
        });
        continue;
      }

      if (!dryRun) {
        fs.rmSync(destPath, { recursive: true, force: true });
      }

      actions.push({
        platform: platformId,
        skill: skill.name,
        destination: destPath,
        status: dryRun ? 'dry-run-remove' : 'removed',
      });
    }
  }

  return {
    scope,
    targets: platformIds,
    skills: selected.map((s) => s.name),
    actions,
  };
}

function isSymlink(targetPath) {
  try {
    return fs.lstatSync(targetPath).isSymbolicLink();
  } catch {
    return false;
  }
}
