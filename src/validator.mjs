import fs from 'node:fs';
import path from 'node:path';

const REQUIRED_FRONTMATTER_FIELDS = ['name', 'description'];
const RECOMMENDED_SECTIONS = ['When to Use', 'Workflow', 'Quality'];

/**
 * Parse simple YAML frontmatter delimited by `---` at the top of a Markdown file.
 */
export function parseFrontmatter(markdown) {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return { frontmatter: null, body: markdown };
  }

  const rawYaml = match[1];
  const body = match[2];
  const frontmatter = {};

  for (const line of rawYaml.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const colonIdx = trimmed.indexOf(':');
    if (colonIdx === -1) continue;

    const key = trimmed.slice(0, colonIdx).trim();
    let value = trimmed.slice(colonIdx + 1).trim();

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    frontmatter[key] = value;
  }

  return { frontmatter, body };
}

/**
 * Count words in Markdown content (excluding code blocks for fair prose measurement).
 */
export function countWords(text) {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

/**
 * Extract relative Markdown links like `[label](references/file.md)`.
 */
export function extractRelativeLinks(markdown) {
  const links = [];
  const regex = /\[[^\]]*\]\(([^)]+)\)/g;
  let match;
  while ((match = regex.exec(markdown)) !== null) {
    const target = match[1].trim().split('#')[0];
    if (
      !target ||
      target.startsWith('http://') ||
      target.startsWith('https://') ||
      target.startsWith('mailto:') ||
      target.startsWith('#')
    ) {
      continue;
    }
    links.push(target);
  }
  return links;
}

/**
 * Validate a single skill directory against Agent Skills & Anthropic best practices.
 */
export function validateSkillDir(skillDir) {
  const skillName = path.basename(skillDir);
  const errors = [];
  const warnings = [];

  const skillFile = path.join(skillDir, 'SKILL.md');
  if (!fs.existsSync(skillFile)) {
    return {
      skillName,
      skillDir,
      valid: false,
      wordCount: 0,
      errors: ['Missing required SKILL.md file.'],
      warnings: [],
    };
  }

  const raw = fs.readFileSync(skillFile, 'utf8');
  const { frontmatter, body } = parseFrontmatter(raw);
  const wordCount = countWords(body);

  if (!frontmatter) {
    errors.push('SKILL.md is missing YAML frontmatter delimited by `---`.');
  } else {
    for (const field of REQUIRED_FRONTMATTER_FIELDS) {
      if (!frontmatter[field] || !frontmatter[field].trim()) {
        errors.push(`Missing required frontmatter field: "${field}".`);
      }
    }

    if (frontmatter.name && frontmatter.name !== skillName) {
      errors.push(
        `Frontmatter name "${frontmatter.name}" does not match directory name "${skillName}".`
      );
    }

    if (frontmatter.name && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(frontmatter.name)) {
      errors.push(`Frontmatter name "${frontmatter.name}" must be lowercase kebab-case.`);
    }

    if (frontmatter.description) {
      if (frontmatter.description.length < 40) {
        warnings.push('Frontmatter description is very short (< 40 chars); add clearer trigger context.');
      }
      if (/^(use this skill|you should|run this)/i.test(frontmatter.description)) {
        errors.push(
          'Frontmatter description should use third-person framing (e.g., "Generates..." or "This skill should be used when..."), not second-person imperative.'
        );
      }
    }
  }

  if (wordCount < 300) {
    warnings.push(`SKILL.md body is short (${wordCount} words); ensure workflow instructions are thorough.`);
  } else if (wordCount > 5000) {
    errors.push(`SKILL.md body exceeds 5,000-word limit (${wordCount} words). Move details to references/.`);
  } else if (wordCount > 2500) {
    warnings.push(`SKILL.md body is ${wordCount} words (ideal progressive-disclosure target: <= 2,000 words).`);
  }

  for (const section of RECOMMENDED_SECTIONS) {
    const headingRegex = new RegExp(`^##+\\s+.*${section}`, 'im');
    if (!headingRegex.test(body)) {
      warnings.push(`Recommended section heading matching "${section}" not found.`);
    }
  }

  // Verify relative links inside SKILL.md resolve to existing files
  for (const relLink of extractRelativeLinks(body)) {
    const resolved = path.resolve(skillDir, relLink);
    if (!fs.existsSync(resolved)) {
      errors.push(`Broken relative link in SKILL.md: "${relLink}".`);
    }
  }

  // Verify README.md exists for human discoverability
  if (!fs.existsSync(path.join(skillDir, 'README.md'))) {
    warnings.push('Missing README.md for human-facing skill overview.');
  }

  return {
    skillName,
    skillDir,
    valid: errors.length === 0,
    wordCount,
    errors,
    warnings,
  };
}

/**
 * Discover and validate all skills inside a skills root directory.
 */
export function validateAllSkills(skillsRoot) {
  if (!fs.existsSync(skillsRoot)) {
    throw new Error(`Skills directory not found: ${skillsRoot}`);
  }

  const entries = fs
    .readdirSync(skillsRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .sort((a, b) => a.name.localeCompare(b.name));

  const results = entries.map((entry) => validateSkillDir(path.join(skillsRoot, entry.name)));
  const valid = results.length > 0 && results.every((r) => r.valid);

  return {
    skillsRoot,
    valid,
    count: results.length,
    results,
  };
}
