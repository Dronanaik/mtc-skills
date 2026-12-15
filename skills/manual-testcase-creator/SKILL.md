---
name: manual-testcase-creator
description: "Generates high-quality manual test cases with meaningful self-descriptive IDs, concise 3-4 word titles, clear descriptions, priority, test type, preconditions, requirement traceability, and atomic Step ID / Actual / Expected step tables across positive, negative, boundary, edge, security, and accessibility scenarios."
version: "1.0.0"
category: qa-testing
tags: "[qa, manual-testing, test-cases, iso-29119, traceability]"
---

# Manual Test Case Creator

## Purpose

Generate clean, execution-ready manual test cases that any QA engineer can understand at a glance and run deterministically. Every test case uses a strict, focused **8-field schema** while ensuring broad scenario coverage across happy paths, negative validations, boundaries, edge cases, security, and accessibility.

## When to Use This Skill

Activate this skill when the user asks to:
- Create or write manual test cases from a PRD, user story, Jira ticket, UI spec, API contract, or code diff.
- Expand acceptance criteria into thorough, structured QA test suites.
- Improve coverage by adding negative, boundary, edge, permission, or error-recovery test cases.

## Core Non-Negotiable Rules

1. **Strict 8-field schema**: Include only the 8 required fields — **Test Case ID**, **Test Case Title**, **Test Case Description**, **Priority**, **Test Type**, **Requirement ID**, **Precondition**, and **Test Steps** (`Step ID`, `Actual`, `Expected`). Do **not** add a separate `Test Data` section or column.
2. **Meaningful Test Case ID (`001`–`999`)**: A reader must understand why the test case exists just by reading its ID. Format: `TC-<MODULE>-<INTENT>-<NNN>` (e.g., `TC-AUTH-VALID-LOGIN-001`, `TC-AUTH-LOCKOUT-5TH-FAIL-001`, `TC-CHK-EXPIRED-PROMO-001`), where `<NNN>` is a 3-digit zero-padded number from `001` to `999`.
3. **Concise 3–4 word Test Case Title**: Keep every title crisp and scannable — strictly **3 to 4 words** summarizing the scenario (e.g., `Valid User Login`, `Unregistered Email Rejection`, `Fifth Attempt Account Lockout`).
4. **Atomic steps (`Step ID | Actual | Expected`)**: Each row in **Test Steps** represents **one** clear step (`Actual`) and **one** directly observable outcome (`Expected`). Never bundle multiple actions into one step, and never write vague outcomes like `"works as expected"` or `"shows error"`.
5. **Independent preconditions**: Every test case must state clear **Precondition** setup so it can run in any order without depending on previous tests.
6. **Mandatory coverage breadth**: Unless the user asks for a single category, cover all applicable scenario buckets from the Coverage Matrix below.

## Workflow

### Step 1: Analyze the Input & Extract Testable Scope

Read the provided PRD, user story, API spec, UI description, or code and identify:
- **Actors & Roles** (e.g., Guest, Standard User, Admin, Expired Session).
- **Inputs & Constraints** (required vs. optional fields, min/max lengths, numeric ranges, formats).
- **Business Rules & Conditional Logic** (discounts, eligibility, permissions, rate limits).
- **Workflows & State Transitions** (e.g., `Draft -> Submitted -> Approved -> Archived`).
- **Failure & Resilience Modes** (duplicate clicks, refresh mid-flow, network drop/retry, session timeout).

If any requirement is ambiguous, list **Assumptions & Open Questions** at the top of the output instead of silently guessing.

### Step 2: Plan Coverage Across Mandatory Categories

Map scenarios across every applicable bucket so the suite achieves high coverage without redundant duplicates:

| Category | What to Cover |
|---|---|
| **Happy Path / Smoke** | Primary end-to-end flows succeeding under normal conditions. |
| **Negative / Validation** | Missing required inputs, malformed formats, disallowed values, invalid actions (isolate one invalid condition per test case). |
| **Boundary Cases** | Exact lower/upper limits (`min - 1`, `min`, `max`, `max + 1`) for lengths, numbers, counts, dates, and thresholds. |
| **Edge & Resilience** | Empty/zero states, special/Unicode characters, double-click submit, page reload mid-flow, session expiry, network retry. |
| **Security & Permissions** | Unauthenticated access, unauthorized role actions, user enumeration prevention, rate limiting, input sanitization. |
| **Accessibility & UX** | Keyboard-only navigation, focus handling on validation errors, screen-reader announcements, responsive viewports. |

### Step 3: Author Test Cases Using the 8-Field Schema

Follow [references/testcase-schema.md](references/testcase-schema.md) strictly for every test case:

```markdown
### TC-AUTH-VALID-LOGIN-001

- **Test Case ID:** `TC-AUTH-VALID-LOGIN-001`
- **Test Case Title:** Valid User Login
- **Test Case Description:** Verifies that an active registered user can sign in with correct email and password credentials and persist the authenticated session across a page reload.
- **Priority:** P0 (Critical)
- **Test Type:** Functional
- **Requirement ID:** `REQ-AUTH-01`
- **Precondition:** Active user account exists, account is not locked, and browser has no active session cookies.
- **Test Steps:**

| Step ID | Actual | Expected |
|---|---|---|
| 1 | Navigate to `/login`. | Login page renders with empty Email and Password fields and an enabled "Sign In" button. |
| 2 | Enter the registered email in the Email field. | Email field displays the entered address with no validation error. |
| 3 | Enter the matching password in the Password field. | Password field masks the entered characters. |
| 4 | Click the "Sign In" button. | User is redirected to `/dashboard`, header shows the signed-in user's identity, and an `HttpOnly` `Secure` session cookie is set. |
| 5 | Reload the browser page. | User remains authenticated on `/dashboard`. |
```

### Step 4: Include a Suite Summary Table

At the top of every generated test suite, include:
1. **Suite Index Table**: `Test Case ID | Test Case Title | Priority | Test Type | Requirement ID`
2. **Assumptions & Open Questions**: Any gaps or ambiguities discovered in the specification.

### Step 5: Self-Audit Against the Quality Checklist

Before delivering the suite, verify every test case against [references/quality-checklist.md](references/quality-checklist.md):
- Every **Test Case ID** is self-descriptive and ends with a 3-digit number (`001`–`999`).
- Every **Test Case Title** is strictly **3 to 4 words**.
- Every **Test Case Description** clearly states the high-level purpose of the test.
- Every **Test Steps** table uses exactly `Step ID | Actual | Expected` with atomic steps and observable expected outcomes.
- Every test case has a risk-based **Priority** (`P0`–`P3`) and accurate **Test Type** (`Functional`, `Negative`, `Boundary`, `Edge`, `Security`, `Accessibility`, `Usability`, `Integration`).
- Every test case has a concrete **Precondition** and a **Requirement ID**.
- No `Test Data` section or column is included.

For formal scoring and gap analysis, chain with `testcase-reviewer` and `rtm-coverage-analyzer`.

## Quality Standards

- **Imperative step voice**: Start every `Actual` step with a clear action verb (`Navigate`, `Enter`, `Select`, `Click`, `Submit`, `Send`, `Reload`).
- **Observable outcomes**: State exact UI messages/intent, navigation URLs, HTTP status codes, or state persistence in `Expected`.
- **Worked Examples**: Match the exact format and rigor of [examples/login-auth-suite.md](examples/login-auth-suite.md) and [examples/checkout-api-suite.md](examples/checkout-api-suite.md).

## Bundled References & Examples

- [references/testcase-schema.md](references/testcase-schema.md) — Exact 8-field specification, meaningful ID naming rules (`001`–`999`), Priority rubric, Test Type values, and 3–4 word title guidelines.
- [references/quality-checklist.md](references/quality-checklist.md) — Pre-delivery QA self-audit checklist and anti-pattern replacements.
- [examples/login-auth-suite.md](examples/login-auth-suite.md) — Gold-standard Web UI test suite example using the 8-field schema.
- [examples/checkout-api-suite.md](examples/checkout-api-suite.md) — Gold-standard API test suite example using the 8-field schema.
