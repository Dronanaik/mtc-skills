---
name: rtm-coverage-analyzer
description: "Builds bidirectional Requirements Traceability Matrices (RTM) mapping PRD requirements, user stories, or acceptance criteria to manual test case IDs, calculates risk-weighted coverage metrics, and identifies uncovered or under-tested requirements before release sign-off."
version: "1.0.0"
category: qa-testing
tags: "[qa, rtm, traceability, test-coverage, risk-analysis, iso-29119]"
---

# RTM & Coverage Analyzer

## Purpose

Guarantee **100% requirement accountability** by constructing a bidirectional **Requirements Traceability Matrix (RTM)** that links every requirement and acceptance criterion to its verifying manual test cases, exposes uncovered or shallowly tested areas, and prioritizes gap closure by business risk.

## When to Use This Skill

Activate this skill when the user asks to:
- Create a Requirements Traceability Matrix (RTM) from a PRD, Jira epic, or acceptance criteria plus a manual test suite.
- Verify whether all requirements have adequate positive, negative, and boundary test coverage.
- Identify orphan test cases (tests with no corresponding requirement) or uncovered requirements before release sign-off.
- Produce a QA coverage summary for stakeholders or compliance audits (ISO 29119 / SOC2 / HIPAA / regulated domains).

## Core Traceability Rules

1. **Forward traceability (Requirements -> Test Cases)**: Every functional and non-functional requirement (`REQ-*` / `AC-*`) must map to at least one test case. High-risk requirements (`Critical`/`High`) must have **positive + negative/boundary** coverage, not just a single happy-path check.
2. **Backward traceability (Test Cases -> Requirements)**: Every test case must map back to a valid requirement. Flag unmapped tests as **Orphan Test Cases** (either outdated tests or undocumented implicit requirements that need PM confirmation).
3. **Depth over raw count**: A requirement with 1 happy-path test and 0 negative/boundary tests is **Partially Covered**, not **Fully Covered**.
4. **Risk-weighted reporting**: Highlight uncovered **High/Critical** requirements at the very top as **Release Blockers**.

## Workflow

### Step 1: Extract the Requirements Inventory
Parse the provided PRD, user stories, Jira tickets, or API spec into atomic, numbered requirements:
- Preserve existing IDs (`REQ-001`, `AC-2`, `PROJ-142`) whenever present.
- If the input is prose without IDs, decompose it into atomic requirements (`REQ-001`, `REQ-002`, ...) and assign a **Business Risk** (`Critical`, `High`, `Medium`, `Low`).

### Step 2: Map Test Cases Bidirectionally
Inspect the manual test suite and map each `TC-*` to its corresponding `REQ-*` IDs, recording which coverage types are present per requirement:
- **Positive / Happy Path**
- **Negative / Validation**
- **Boundary / Edge**
- **Security / Permissions** (where applicable)
- **Accessibility / Non-Functional** (where applicable)

### Step 3: Classify Coverage Status
Assign each requirement a strict status (full rubric in [references/rtm-template.md](references/rtm-template.md)):
- **`FULL`**: Covered across happy path + required negative/boundary/security dimensions for its risk level.
- **`PARTIAL`**: Has at least one test case, but missing required negative, boundary, or non-functional coverage.
- **`UNCOVERED`**: Zero test cases mapped.

### Step 4: Deliver the RTM & Gap Closure Plan
Output four structured sections:
1. **Coverage KPI Summary**:
   - Total Requirements, `FULL` count & %, `PARTIAL` count & %, `UNCOVERED` count & %.
   - High/Critical Risk Coverage % (must be `100%` for release readiness).
   - Orphan Test Cases count.
2. **Bidirectional RTM Table**:
   `Req ID | Requirement Summary | Risk | Mapped TC IDs | Coverage Types (Pos/Neg/BVA/Sec/A11y) | Status | Gap Notes`
3. **Orphan & Duplicate Test Audit**: List any test cases without a valid Requirement ID or overlapping duplicate coverage.
4. **Prioritized Gap Closure Backlog**: Actionable list of missing test cases to generate next (ready to pass directly to `manual-testcase-creator`).

## Quality Standards

- Never mark a `Critical` or `High` risk requirement as `FULL` if it only has happy-path coverage.
- Keep every requirement row atomic — split compound requirements (`"User can login and reset password"`) into separate rows so partial gaps cannot hide.
- Match the structure and precision shown in [examples/sample-rtm.md](examples/sample-rtm.md).

## Bundled References & Examples

- [references/rtm-template.md](references/rtm-template.md) — Coverage status rubric, risk-to-depth matrix, and stakeholder KPI formulas.
- [examples/sample-rtm.md](examples/sample-rtm.md) — Worked RTM report with gap analysis and prioritized closure plan.
