# Manual Test Case 8-Field Schema

This reference defines the exact 8 fields, ID naming rules, Priority rubric, Test Type taxonomy, and formatting standards used across all generated manual test cases.

## 1. The 8 Required Fields

| # | Field | Required | Rules & Format |
|---:|---|---|---|
| 1 | **Test Case ID** | Yes | Self-descriptive ID ending in a 3-digit number `001`–`999`: `TC-<MODULE>-<INTENT>-<NNN>`. |
| 2 | **Test Case Title** | Yes | Concise overview strictly **3 to 4 words** (e.g., `Valid User Login`, `Expired Promo Code Rejection`). |
| 3 | **Test Case Description** | Yes | 1–2 sentence high-level overview explaining what behavior and risk are verified. |
| 4 | **Priority** | Yes | Risk-based execution urgency: `P0 (Critical)`, `P1 (High)`, `P2 (Medium)`, `P3 (Low)`. |
| 5 | **Test Type** | Yes | Primary category: `Functional`, `Negative`, `Boundary`, `Edge`, `Security`, `Accessibility`, `Usability`, `Integration`. |
| 6 | **Requirement ID** | Yes | Traceability link to PRD/Jira/AC (e.g., `REQ-AUTH-01`, `AC-2`, or `REQ-INFERRED-1`). |
| 7 | **Precondition** | Yes | Concrete starting state (user role, system state, starting screen) required before Step 1. |
| 8 | **Test Steps** | Yes | Markdown table with exact columns: `Step ID \| Actual \| Expected`. |

> **Note:** Do not include a separate `Test Data` field or column.

## 2. Meaningful Test Case ID Convention (`001`–`999`)

A reviewer or tester should immediately know **why** a test case exists just by reading its ID:

`TC-<MODULE>-<SCENARIO-INTENT>-<NNN>`

- `<MODULE>`: 2–6 uppercase letters for the feature area (`AUTH`, `CART`, `CHK`, `PROF`, `PAY`).
- `<SCENARIO-INTENT>`: 1–3 short uppercase hyphenated words describing the exact scenario (`VALID-LOGIN`, `EMPTY-EMAIL`, `LOCKOUT-5TH-FAIL`, `EXPIRED-PROMO`, `KEYBOARD-NAV`).
- `<NNN>`: Zero-padded 3-digit number from `001` to `999`.

## 3. 3–4 Word Title Guidelines

- Count words carefully: strictly **3 to 4 words**.
- Capture the scenario + intent without filler words (`"Verify that the user can..."`).
- **Good**: `Valid User Login` (3), `Unregistered Email Login Rejection` (4), `Duplicate Checkout Idempotency Check` (4).
- **Bad**: `Login` (too short), `Verify that an active user can successfully log into the web dashboard` (too long).

## 4. Priority Rubric

- **P0 (Critical)**: Core revenue, authentication, data integrity, or release-blocker smoke paths. Run on every build.
- **P1 (High)**: Primary user journeys, key validation rules, major negative and security paths. Run on every release candidate.
- **P2 (Medium)**: Secondary flows, boundary conditions, non-critical edge cases, accessibility checks.
- **P3 (Low)**: Rare edge cases, minor UX polish, low-impact cosmetic checks.

## 5. Test Type Values

- `Functional` — Happy path and core business logic flows.
- `Negative` — Invalid inputs, missing required fields, disallowed actions.
- `Boundary` — Exact limit checks (`min - 1`, `min`, `max`, `max + 1`).
- `Edge` — Empty states, concurrency, double-submit, reload/retry, session expiry.
- `Security` — Authn/authz, privilege escalation, rate limiting, sanitization.
- `Accessibility` — Keyboard navigation, focus management, ARIA/screen-reader feedback.
- `Usability` — Responsive layout, clear feedback, UX ergonomics.
- `Integration` — Cross-service or third-party API interactions.

## 6. Test Steps Table Rules (`Step ID | Actual | Expected`)

- **`Step ID`**: Sequential integers (`1`, `2`, `3`, ...).
- **`Actual`**: One atomic action performed by the user or client, written in active imperative voice (`Navigate`, `Enter`, `Click`, `Send`, `Reload`).
- **`Expected`**: One directly observable outcome (exact UI message/intent, redirect URL, HTTP status code, state persistence, or disabled/enabled control state).
