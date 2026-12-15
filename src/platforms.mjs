import os from 'node:os';
import path from 'node:path';

/**
 * Registry of supported AI agent platforms and their local/global skill roots.
 */
export const PLATFORMS = Object.freeze({
  claude: {
    id: 'claude',
    name: 'Claude Code',
    localDir: '.claude/skills',
    globalDir: path.join(os.homedir(), '.claude', 'skills'),
  },
  copilot: {
    id: 'copilot',
    name: 'GitHub Copilot',
    localDir: '.github/skills',
    globalDir: path.join(os.homedir(), '.copilot', 'skills'),
  },
  codex: {
    id: 'codex',
    name: 'OpenAI Codex',
    localDir: '.codex/skills',
    globalDir: path.join(os.homedir(), '.codex', 'skills'),
  },
  antigravity: {
    id: 'antigravity',
    name: 'Antigravity / Gemini',
    localDir: '.gemini/skills',
    globalDir: path.join(os.homedir(), '.gemini', 'config', 'skills'),
  },
  cursor: {
    id: 'cursor',
    name: 'Cursor',
    localDir: '.cursor/skills',
    globalDir: path.join(os.homedir(), '.cursor', 'skills'),
  },
  opencode: {
    id: 'opencode',
    name: 'OpenCode',
    localDir: '.opencode/skills',
    globalDir: path.join(os.homedir(), '.config', 'opencode', 'skills'),
  },
});

export const PLATFORM_IDS = Object.freeze(Object.keys(PLATFORMS));

const ALIASES = Object.freeze({
  gemini: 'antigravity',
  agy: 'antigravity',
  'claude-code': 'claude',
  'github-copilot': 'copilot',
});

/**
 * Resolve a comma-separated list or array of target names into canonical platform IDs.
 * Supports "all" and common aliases (e.g., "gemini" -> "antigravity").
 */
export function resolveTargets(input) {
  const rawList = Array.isArray(input)
    ? input
    : String(input || 'all')
        .split(',')
        .map((item) => item.trim().toLowerCase())
        .filter(Boolean);

  if (rawList.length === 0 || rawList.includes('all')) {
    return [...PLATFORM_IDS];
  }

  const resolved = new Set();
  const unknown = [];

  for (const token of rawList) {
    const canonical = ALIASES[token] || token;
    if (PLATFORMS[canonical]) {
      resolved.add(canonical);
    } else {
      unknown.push(token);
    }
  }

  if (unknown.length > 0) {
    throw new Error(
      `Unknown target platform(s): ${unknown.join(', ')}. Supported: ${PLATFORM_IDS.join(', ')}, all`
    );
  }

  return [...resolved];
}

/**
 * Return the absolute installation directory for a platform and scope.
 */
export function getPlatformDir(platformId, { scope = 'local', cwd = process.cwd(), homeDir } = {}) {
  const platform = PLATFORMS[platformId];
  if (!platform) {
    throw new Error(`Unknown platform: ${platformId}`);
  }

  if (scope === 'global') {
    if (homeDir) {
      const relativeToHome = path.relative(os.homedir(), platform.globalDir);
      return path.join(homeDir, relativeToHome);
    }
    return platform.globalDir;
  }

  if (scope === 'local') {
    return path.resolve(cwd, platform.localDir);
  }

  throw new Error(`Invalid scope "${scope}". Expected "local" or "global".`);
}
