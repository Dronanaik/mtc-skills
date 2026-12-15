---
name: testcase-reviewer
description: "Audits existing or AI-generated manual test cases against the 8-field quality standard (meaningful 3-digit Test Case ID, 3-4 word Title, Description, Priority, Test Type, Requirement ID, Precondition, and atomic Step ID / Actual / Expected steps) and broad coverage criteria, producing an objective scorecard and rewrites for failing cases."
version: "1.0.0"
category: qa-testing
tags: "[qa, test-review, quality-gate, manual-testing, traceability]"
---

# Manual Test Case Reviewer

## Purpose

Act as a strict **QA Lead Quality Gate** for manual test suites. Audit test cases for meaningful IDs (`001`–`999`), concise 3–4 word titles, clear high-level descriptions, risk-based priority, accurate test type, independent preconditions, requirement traceability, atomic `Step ID | Actual | Expected` rows, and comprehensive coverage — then deliver an objective scorecard and corrected rewrites.

## When to Use This Skill

Activate this skill when the user asks to:
- Review, audit, or critique an existing manual test suite.
- Improve the quality, clarity, or coverage of AI-generated or legacy manual test cases.
- Verify that a test suite follows the 8-field schema and is execution-ready before QA sign-off.
- Identify missing negative, boundary, edge, security, or accessibility scenarios.

## Core Audit Dimensions (100-Point Rubric)

Score every test suite across six weighted dimensions (full criteria in [references/review-rubric.md](references/review-rubric.md)):

| Dimension | Weight | What Passes |
|---|---:|---|
| **1. Meaningful ID & 3–4 Word Title** | 15 | Self-descriptive ID ending in `001`–`999` (`TC-<MOD>-<INTENT>-<NNN>`) + crisp 3–4 word title. |
| **2. Clear Description & Precondition** | 15 | High-level Test Case Description + self-contained Precondition with zero hidden dependencies on other tests. |
| **3. Step Atomicity (`Step ID` / `Actual`)** | 20 | Exact `Step ID | Actual | Expected` columns; one clear imperative action per row; zero compound mega-steps. |
| **4. Observable Outcomes (`Expected`)** | 20 | Directly verifiable UI messages, redirects, HTTP status codes, or state persistence — zero vague assertions. |
| **5. Coverage Breadth** | 20 | Happy Path + Negative/Validation + Boundary (`min-1`, `min`, `max`, `max+1`) + Edge/Resilience + Security/Accessibility where applicable. |
| **6. Traceability, Priority, Test Type & Hygiene** | 10 | Every test case has a valid `Requirement ID`, realistic risk-based `Priority` (`P0`–`P3`), accurate `Test Type`, and no unnecessary `Test Data` section/column. |

**Release Gate Verdict:**
- **90–100 (PASS — Ready for Execution)**: Minor polish only.
- **75–89 (CONDITIONAL PASS)**: Fix flagged Major findings before execution.
- **< 75 (FAIL — Rework Required)**: Critical ambiguity or major coverage holes; rewrite before running.

## Workflow

### Step 1: Inventory the Suite
Read the submitted test cases (and requirements/PRD if provided) and record:
- Total test cases, modules covered, and distribution across Happy Path, Negative, Boundary, Edge, Security, and Accessibility.
- Any requirements or acceptance criteria with zero mapped test cases.

### Step 2: Detect Test Case Smells
Inspect each test case systematically against [references/common-smells.md](references/common-smells.md):
- **Opaque IDs**: `TC-001` instead of a self-descriptive ID like `TC-AUTH-VALID-LOGIN-001`.
- **Bloated or Fragment Titles**: Titles outside the **3 to 4 word** target.
- **Vague Expected Outcomes**: `"works correctly"`, `"shows error"`, `"handles gracefully"`.
- **Compound Steps**: Multiple distinct user actions packed into a single `Actual` row.
- **Test Coupling**: Step 1 assumes a prior test case already created state or logged in.
- **Defect Masking**: Combining 2+ invalid conditions in one negative test case.
- **Priority Inflation**: Marking every test case `P0 (Critical)` instead of differentiating by business risk.
- **Schema Bloat**: Including an unwanted `Test Data` section/column instead of keeping to the 8 focused fields.

### Step 3: Produce the QA Review Report

Structure the review output clearly:

1. **Executive Verdict & Scorecard**: Overall score (`/100`), gate verdict (`PASS` / `CONDITIONAL PASS` / `FAIL`), and per-dimension breakdown table.
2. **Findings by Severity**:
   - **Critical Findings** (untestable steps, missing core security/data-integrity coverage, wrong expected behavior).
   - **Major Findings** (opaque IDs, titles not 3–4 words, vague `Expected` outcomes, missing `Precondition`, defect masking, missing boundary/negative coverage).
   - **Minor Findings** (minor phrasing polish, inconsistent ID formatting).
   Every finding MUST cite the exact `Test Case ID` and `Step ID`.
3. **Missing Coverage Recommendations**: Specific new test cases to add (with suggested meaningful `Test Case ID`, 3–4 word title, and `Requirement ID`).
4. **Refactored Test Cases**: Rewrite failing test cases into the exact 8-field schema (`Test Case ID`, `Test Case Title`, `Test Case Description`, `Priority`, `Test Type`, `Requirement ID`, `Precondition`, `Test Steps: Step ID | Actual | Expected`).

### Step 4: Verify Rewrites
Confirm every rewritten test case satisfies 100% of the rubric and introduces zero new smells.

## Quality Standards

- **Be specific and actionable**: Quote the exact weak phrase and show the concrete replacement.
- **Preserve domain intent**: Never silently alter business rules; flag ambiguous requirements as open questions.
- **Match the output style** demonstrated in [examples/before-after-review.md](examples/before-after-review.md).

## Bundled References & Examples

- [references/review-rubric.md](references/review-rubric.md) — Detailed 100-point scoring matrix and severity definitions.
- [references/common-smells.md](references/common-smells.md) — Catalog of common manual test case anti-patterns with before/after fixes.
- [examples/before-after-review.md](examples/before-after-review.md) — Worked QA audit showing a weak test case scored and rewritten to the 8-field standard.
