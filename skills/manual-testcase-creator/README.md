# manual-testcase-creator

An AI agent skill for generating high-quality, execution-ready manual test cases using a focused **8-field schema** and comprehensive scenario coverage.

## Focused 8-Field Schema

1. **Test Case ID** — Meaningful, self-descriptive ID ending in a 3-digit number `001`–`999` (e.g., `TC-AUTH-VALID-LOGIN-001`)
2. **Test Case Title** — Concise 3 to 4 word overview
3. **Test Case Description** — High-level overview of what is verified
4. **Priority** — Risk-based execution priority (`P0 (Critical)`, `P1 (High)`, `P2 (Medium)`, `P3 (Low)`)
5. **Test Type** — Scenario category (`Functional`, `Negative`, `Boundary`, `Edge`, `Security`, `Accessibility`, `Usability`, `Integration`)
6. **Requirement ID** — Traceability link (`REQ-*` / `AC-*`)
7. **Precondition** — Required starting state before Step 1
8. **Test Steps** — Atomic table with `Step ID`, `Actual`, and `Expected`

## Trigger Examples

- *"Create manual test cases for this user story and acceptance criteria."*
- *"Write a full QA test suite for the password reset flow including negative and boundary cases."*
- *"Generate manual test cases from this API spec."*

## Works Best With

- `testcase-reviewer` — Run afterward to audit and score test suite quality.
- `rtm-coverage-analyzer` — Run afterward to build a Requirements Traceability Matrix and detect uncovered requirements.
