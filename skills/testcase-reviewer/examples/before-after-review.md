# Worked Example: Before & After QA Test Case Review

## Original (Weak) Test Case

> **TC-1: Test profile update**
> 1. Login and go to profile page, change name and email to invalid values and click save.
> 2. Expected: System handles it gracefully and shows error.

---

## QA Review Scorecard

- **Overall Score:** `25 / 100` — **Verdict: FAIL (Rework Required)**

| Dimension | Score | Notes |
|---|---:|---|
| Meaningful ID & 3–4 Word Title | 3 / 15 | `TC-1` is opaque and not 3 digits (`001`–`999`). |
| Clear Description & Precondition | 3 / 15 | Missing both Test Case Description and Precondition. |
| Step Atomicity (`Step ID` / `Actual`) | 4 / 20 | Single mega-step combines 4 distinct actions. |
| Observable Outcomes (`Expected`) | 3 / 20 | `"handles it gracefully and shows error"` is untestable. |
| Coverage Breadth | 10 / 20 | Masks two distinct validation defects in one test. |
| Traceability, Priority, Test Type & Hygiene | 2 / 10 | Missing `Requirement ID`, `Priority`, and `Test Type`. |

### Key Findings
- **[Critical] `TC-1` Step 1 — Defect Masking**: Combines invalid name and invalid email in one test; split into two isolated negative tests (`TC-PROF-INVALID-EMAIL-001`, `TC-PROF-INVALID-NAME-002`).
- **[Major] `TC-1` — Opaque ID & Missing Fields**: Rename to a meaningful ID with 3-digit suffix, add `Test Case Description`, `Priority`, `Test Type`, `Precondition`, and `Requirement ID`.
- **[Major] `TC-1` Step 2 — Vague Expected**: Replace `"handles it gracefully"` with exact inline error text, ARIA state, and persistence check.

---

## Refactored Test Case (8-Field Schema)

### TC-PROF-INVALID-EMAIL-001

- **Test Case ID:** `TC-PROF-INVALID-EMAIL-001`
- **Test Case Title:** Invalid Profile Email Rejection
- **Test Case Description:** Verifies that submitting a malformed email address on the profile settings page is blocked with an inline validation error and leaves the saved email unchanged.
- **Priority:** P1 (High)
- **Test Type:** Negative
- **Requirement ID:** `REQ-PROF-02`
- **Precondition:** User is authenticated with a valid saved Display Name and Email, and is currently on `/settings/profile`.
- **Test Steps:**

| Step ID | Actual | Expected |
|---|---|---|
| 1 | Clear the Email field and enter a malformed email without a valid domain. | Email field displays the malformed input while Display Name remains unchanged. |
| 2 | Click the "Save Changes" button. | Inline error `"Enter a valid email address."` appears beneath the Email field (`aria-invalid="true"`), and no success toast is shown. |
| 3 | Reload `/settings/profile` (`F5`). | Email field still displays the user's original persisted email address. |
