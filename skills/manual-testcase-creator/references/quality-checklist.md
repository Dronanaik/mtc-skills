# Manual Test Case Quality Checklist

Run this self-audit before delivering any generated test suite.

## 1. Anti-Pattern Replacement Table

| Anti-Pattern (Never Write) | High-Quality Replacement |
|---|---|
| `TC-001` (opaque ID) | `TC-AUTH-LOCKOUT-5TH-FAIL-001` (meaningful ID + 3-digit number `001`–`999`) |
| *"Verify that user can update profile email successfully"* (8 words) | *"Valid Profile Email Update"* (4 words) |
| *"Verify it works as expected"* | *"HTTP 200 returned; confirmation toast `'Profile saved'` displays; updated value persists after reload."* |
| *"Shows an error message"* | *"Inline error `'Enter a valid email address.'` appears beneath Email field; form submission is blocked."* |
| *"Fill out form and submit"* (1 compound step) | Split into atomic rows (`Step ID` 1, 2, 3, 4) with one action in `Actual` and one observable outcome in `Expected`. |
| *"Requires TC-001 to pass first"* | Move required state into explicit **Precondition**. |

## 2. Pre-Delivery Gate (Must Pass 100%)

- [ ] **Meaningful IDs (`001`–`999`)**: Every Test Case ID clearly states why the test exists and ends with a 3-digit number.
- [ ] **3–4 Word Titles**: Every Test Case Title is strictly 3 to 4 words.
- [ ] **High-Level Description**: Every test case includes a concise Test Case Description.
- [ ] **Risk-Based Priority & Test Type**: Every test case has an accurate `Priority` (`P0`–`P3`, without marking every case `P0`) and `Test Type`.
- [ ] **Exact Step Columns**: Every Test Steps table uses `Step ID | Actual | Expected` with atomic steps and observable expected outcomes.
- [ ] **Self-Contained Precondition**: Every test case has a clear Precondition with no hidden cross-test dependencies.
- [ ] **Requirement Traceability**: Every test case maps to a `Requirement ID`.
- [ ] **No Test Data Field**: No separate `Test Data` block or column is present.
- [ ] **High Coverage**: Suite covers Happy Path, Negative/Validation, Boundary, Edge/Resilience, Security/Permissions, and Accessibility where applicable.
