# @dronal/manual-testcase-creator-skills

Industry-standard AI agent skills for generating, reviewing, and tracing **high-quality manual test cases** with clean atomic steps and broad scenario coverage.

Zero runtime dependencies · Pure Node.js ESM (`>= 18`) · Compatible with **Claude Code**, **GitHub Copilot**, **OpenAI Codex**, **Antigravity / Gemini**, **Cursor**, and **OpenCode**.

---

## Focused 8-Field Manual Test Case Schema

Every generated and reviewed test case adheres strictly to these 8 fields (no `Test Data` bloat):

1. **Test Case ID** — Meaningful, self-descriptive ID ending with a 3-digit number `001`–`999` (e.g., `TC-AUTH-VALID-LOGIN-001`, `TC-AUTH-LOCKOUT-5TH-FAIL-003`)
2. **Test Case Title** — Concise **3 to 4 word** overview (e.g., `Valid User Login`)
3. **Test Case Description** — High-level overview of what is verified
4. **Priority** — Risk-based execution priority (`P0 (Critical)`, `P1 (High)`, `P2 (Medium)`, `P3 (Low)`)
5. **Test Type** — Scenario category (`Functional`, `Negative`, `Boundary`, `Edge`, `Security`, `Accessibility`, `Usability`, `Integration`)
6. **Requirement ID** — Traceability link (`REQ-*` / `AC-*`)
7. **Precondition** — Concrete starting state before Step 1
8. **Test Steps** — Atomic table with **`Step ID`**, **`Actual`**, and **`Expected`**

---

## Included Skills (3-Skill QA Pipeline)

Each skill works standalone or chains together as an end-to-end QA workflow:

| # | Skill | Role | What It Delivers |
|---:|---|---|---|
| 1 | `manual-testcase-creator` | **Authoring Engine** | Generates manual test cases in the 8-field schema with atomic `Step ID \| Actual \| Expected` tables and broad coverage (Happy Path, Negative, Boundary, Edge/Resilience, Security, Accessibility). |
| 2 | `testcase-reviewer` | **QA Quality Gate** | Audits manual test suites against a 100-point rubric, flags test smells (opaque IDs, long titles, vague `Expected` outcomes, compound steps, defect masking), and rewrites failing cases. |
| 3 | `rtm-coverage-analyzer` | **Traceability & Gap Closure** | Builds a bidirectional Requirements Traceability Matrix (RTM), computes risk-weighted coverage KPIs, and lists uncovered/under-tested requirements. |

---

## Quick Start

### Option 1: Install via the built-in npm CLI

```bash
# Install all 3 skills into your current project for all supported platforms
npx @dronal/manual-testcase-creator-skills install --target all --scope local

# Install for specific platforms only (claude, copilot, codex, antigravity, cursor, opencode)
npx @dronal/manual-testcase-creator-skills install --target claude,opencode,antigravity --scope local

# Install globally across all projects
npx @dronal/manual-testcase-creator-skills install --target all --scope global

# Install a subset of skills
npx @dronal/manual-testcase-creator-skills install --target claude --skill manual-testcase-creator,testcase-reviewer

# List bundled skills and platform directories
npx @dronal/manual-testcase-creator-skills list

# Validate all bundled skills
npx @dronal/manual-testcase-creator-skills validate
```

### Option 2: Install via the open Agent Skills CLI

```bash
npx skills add drona/manual-testcase-creator-skills
```

---

## Supported Agent Platforms

| Platform Flag | Agent | Local Path | Global Path |
|---|---|---|---|
| `claude` | Claude Code | `.claude/skills/` | `~/.claude/skills/` |
| `copilot` | GitHub Copilot | `.github/skills/` | `~/.copilot/skills/` |
| `codex` | OpenAI Codex | `.codex/skills/` | `~/.codex/skills/` |
| `antigravity` (alias: `gemini`) | Antigravity / Gemini | `.gemini/skills/` | `~/.gemini/config/skills/` |
| `cursor` | Cursor | `.cursor/skills/` | `~/.cursor/skills/` |
| `opencode` | OpenCode | `.opencode/skills/` | `~/.config/opencode/skills/` |

---

## Recommended Agent Workflow

1. **Generate execution-ready test cases**: *"Use `manual-testcase-creator` to write manual test cases for this PRD covering happy path, negative, boundary, edge, security, and accessibility."*
2. **Run the quality gate**: *"Use `testcase-reviewer` to score this test suite and rewrite any test case scoring below 90."*
3. **Verify requirement traceability**: *"Use `rtm-coverage-analyzer` to map all PRD requirements to our test cases and flag any uncovered high-risk requirements."*

---

## Local Development & Publishing

```bash
# Validate all SKILL.md files (frontmatter, word counts, relative links)
npm run validate

# Run unit & CLI installer tests
npm test

# Run full pre-publish check
npm run check

# Preview exact files included in the npm tarball
npm pack --dry-run

# Publish scoped package publicly to npm
npm publish --access public
```

---

## License

MIT
