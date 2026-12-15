#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DEFAULT_SKILLS_ROOT,
  PLATFORMS,
  PLATFORM_IDS,
  installSkills,
  listSkills,
  uninstallSkills,
  validateAllSkills,
} from '../src/index.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, '..', 'package.json'), 'utf8')
);

function printHelp() {
  console.log(`
${pkg.name} v${pkg.version}
${pkg.description}

Usage:
  mtc-skills <command> [options]

Commands:
  install      Install skills into one or more AI agent platforms
  uninstall    Remove installed skills from target platform(s)
  list         List all bundled skills and supported platforms
  validate     Validate bundled skills against Agent Skills standards
  help         Show this help message

Options (for install / uninstall):
  --target, -t <list>   Target platforms: ${PLATFORM_IDS.join(', ')}, all (default: all)
  --scope, -s <scope>   Installation scope: local | global (default: local)
  --skill, -k <list>    Comma-separated skill names to install (default: all)
  --symlink             Symlink instead of copying files (install only)
  --no-force            Skip existing skill directories instead of overwriting
  --dry-run             Preview actions without modifying the filesystem
  --version, -v         Print package version
  --help, -h            Show this help message

Examples:
  npx ${pkg.name} install --target claude,copilot,antigravity --scope local
  npx ${pkg.name} install --target all --scope global
  npx ${pkg.name} install --target cursor --skill manual-testcase-creator,testcase-reviewer
  npx ${pkg.name} list
  npx ${pkg.name} validate
`);
}

function parseArgs(argv) {
  const positionals = [];
  const flags = {
    target: 'all',
    scope: 'local',
    skill: undefined,
    symlink: false,
    force: true,
    dryRun: false,
    help: false,
    version: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      flags.help = true;
    } else if (arg === '--version' || arg === '-v') {
      flags.version = true;
    } else if (arg === '--symlink') {
      flags.symlink = true;
    } else if (arg === '--no-force') {
      flags.force = false;
    } else if (arg === '--force') {
      flags.force = true;
    } else if (arg === '--dry-run') {
      flags.dryRun = true;
    } else if (arg === '--target' || arg === '-t') {
      flags.target = argv[++i];
    } else if (arg.startsWith('--target=')) {
      flags.target = arg.slice('--target='.length);
    } else if (arg === '--scope' || arg === '-s') {
      flags.scope = argv[++i];
    } else if (arg.startsWith('--scope=')) {
      flags.scope = arg.slice('--scope='.length);
    } else if (arg === '--skill' || arg === '-k') {
      flags.skill = argv[++i];
    } else if (arg.startsWith('--skill=')) {
      flags.skill = arg.slice('--skill='.length);
    } else if (arg.startsWith('-')) {
      throw new Error(`Unknown option: ${arg}`);
    } else {
      positionals.push(arg);
    }
  }

  return { command: positionals[0] || 'help', flags };
}

function runList() {
  const skills = listSkills(DEFAULT_SKILLS_ROOT);
  console.log(`\nBundled Skills (${skills.length}):`);
  for (const skill of skills) {
    console.log(`  - ${skill.name}`);
    if (skill.description) {
      console.log(`      ${skill.description}`);
    }
  }

  console.log('\nSupported Platforms:');
  for (const id of PLATFORM_IDS) {
    const p = PLATFORMS[id];
    console.log(`  - ${id.padEnd(12)} ${p.name} (local: ${p.localDir}, global: ${p.globalDir})`);
  }
  console.log('');
}

function runValidate() {
  const report = validateAllSkills(DEFAULT_SKILLS_ROOT);
  console.log(`\nValidating ${report.count} skill(s) in ${report.skillsRoot}\n`);

  for (const r of report.results) {
    const icon = r.valid ? 'PASS' : 'FAIL';
    console.log(`[${icon}] ${r.skillName} (${r.wordCount} words)`);
    for (const err of r.errors) {
      console.log(`       ERROR: ${err}`);
    }
    for (const warn of r.warnings) {
      console.log(`       WARN:  ${warn}`);
    }
  }

  console.log('');
  if (!report.valid) {
    process.exitCode = 1;
  }
}

function runInstall(flags) {
  const result = installSkills({
    targets: flags.target,
    scope: flags.scope,
    skills: flags.skill,
    symlink: flags.symlink,
    force: flags.force,
    dryRun: flags.dryRun,
  });

  console.log(
    `\nInstalled ${result.skills.length} skill(s) to ${result.targets.length} platform(s) [scope: ${result.scope}]${
      flags.dryRun ? ' (DRY RUN)' : ''
    }:\n`
  );
  for (const action of result.actions) {
    console.log(`  [${action.status}] ${action.platform.padEnd(12)} ${action.skill} -> ${action.destination}`);
  }
  console.log('');
}

function runUninstall(flags) {
  const result = uninstallSkills({
    targets: flags.target,
    scope: flags.scope,
    skills: flags.skill,
    dryRun: flags.dryRun,
  });

  console.log(
    `\nUninstall summary [scope: ${result.scope}]${flags.dryRun ? ' (DRY RUN)' : ''}:\n`
  );
  for (const action of result.actions) {
    console.log(`  [${action.status}] ${action.platform.padEnd(12)} ${action.skill} (${action.destination})`);
  }
  console.log('');
}

try {
  const { command, flags } = parseArgs(process.argv.slice(2));

  if (flags.version) {
    console.log(pkg.version);
  } else if (flags.help || command === 'help') {
    printHelp();
  } else if (command === 'list') {
    runList();
  } else if (command === 'validate') {
    runValidate();
  } else if (command === 'install') {
    runInstall(flags);
  } else if (command === 'uninstall') {
    runUninstall(flags);
  } else {
    console.error(`Unknown command: "${command}". Run with --help for usage.`);
    process.exitCode = 1;
  }
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
}
