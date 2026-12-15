# Example Test Suite: User Login & Account Lockout (Web UI)

- **Feature:** Email/Password Login with Account Lockout
- **Source:** `PRD-AUTH-01` (v1.2)
- **Total Test Cases:** 4

## Suite Summary

| Test Case ID | Test Case Title | Priority | Test Type | Requirement ID |
|---|---|---|---|---|
| `TC-AUTH-VALID-LOGIN-001` | Valid User Login | P0 (Critical) | Functional | `REQ-AUTH-01` |
| `TC-AUTH-UNREGISTERED-EMAIL-002` | Unregistered Email Login Rejection | P1 (High) | Security | `REQ-AUTH-02` |
| `TC-AUTH-LOCKOUT-5TH-FAIL-003` | Fifth Attempt Account Lockout | P1 (High) | Boundary | `REQ-AUTH-03` |
| `TC-AUTH-KEYBOARD-LOGIN-004` | Keyboard Only Login Flow | P2 (Medium) | Accessibility | `REQ-AUTH-04` |

## Assumptions & Open Questions
- Assumed lockout duration is 15 minutes (`REQ-AUTH-03` mentions "temporary lockout" without specifying exact duration; confirm with PM).

---

### TC-AUTH-VALID-LOGIN-001

- **Test Case ID:** `TC-AUTH-VALID-LOGIN-001`
- **Test Case Title:** Valid User Login
- **Test Case Description:** Verifies that an active registered user can authenticate with matching email and password credentials and maintain the session across a page reload.
- **Priority:** P0 (Critical)
- **Test Type:** Functional
- **Requirement ID:** `REQ-AUTH-01`
- **Precondition:** Active user account exists with zero failed login attempts, and the browser has no active session cookies.
- **Test Steps:**

| Step ID | Actual | Expected |
|---|---|---|
| 1 | Navigate to `/login`. | Login page renders with empty Email and Password fields and an enabled "Sign In" button. |
| 2 | Enter the active user's registered email in the Email field. | Email field displays the entered address with no validation error. |
| 3 | Enter the matching password in the Password field. | Password field masks the entered characters. |
| 4 | Click the "Sign In" button. | Browser navigates to `/dashboard`, top bar displays the signed-in user's email, and session cookie is set with `HttpOnly` and `Secure`. |
| 5 | Reload the page (`F5`). | User remains authenticated on `/dashboard`. |

---

### TC-AUTH-UNREGISTERED-EMAIL-002

- **Test Case ID:** `TC-AUTH-UNREGISTERED-EMAIL-002`
- **Test Case Title:** Unregistered Email Login Rejection
- **Test Case Description:** Verifies that login attempts with an unregistered email are rejected with a generic error message that does not expose account existence.
- **Priority:** P1 (High)
- **Test Type:** Security
- **Requirement ID:** `REQ-AUTH-02`
- **Precondition:** No account exists for the attempted email address, and the user is on `/login` with no active session.
- **Test Steps:**

| Step ID | Actual | Expected |
|---|---|---|
| 1 | Enter an unregistered email address in the Email field. | Email field displays the entered address. |
| 2 | Enter a password in the Password field. | Password field masks the entered characters. |
| 3 | Click the "Sign In" button. | User stays on `/login`, alert displays `"Invalid email or password."` (without revealing account non-existence), Password field clears, and no session cookie is created. |

---

### TC-AUTH-LOCKOUT-5TH-FAIL-003

- **Test Case ID:** `TC-AUTH-LOCKOUT-5TH-FAIL-003`
- **Test Case Title:** Fifth Attempt Account Lockout
- **Test Case Description:** Verifies that an account remains unlocked through 4 consecutive failed password attempts and locks immediately on the 5th consecutive failure.
- **Priority:** P1 (High)
- **Test Type:** Boundary
- **Requirement ID:** `REQ-AUTH-03`
- **Precondition:** Active user account exists with `failed_attempts = 0`, and the user is on `/login`.
- **Test Steps:**

| Step ID | Actual | Expected |
|---|---|---|
| 1 | Submit the registered email with an incorrect password 4 consecutive times. | Each attempt displays `"Invalid email or password."` and the account remains unlocked. |
| 2 | Submit the registered email with an incorrect password a 5th consecutive time. | Alert displays `"Account temporarily locked due to too many failed attempts. Try again in 15 minutes."`. |
| 3 | Immediately submit the registered email with the correct password. | Login remains blocked with the lockout message and user is not redirected to `/dashboard`. |

---

### TC-AUTH-KEYBOARD-LOGIN-004

- **Test Case ID:** `TC-AUTH-KEYBOARD-LOGIN-004`
- **Test Case Title:** Keyboard Only Login Flow
- **Test Case Description:** Verifies that keyboard-only and screen-reader users can navigate the login form in logical order and receive accessible validation error feedback.
- **Priority:** P2 (Medium)
- **Test Type:** Accessibility
- **Requirement ID:** `REQ-AUTH-04`
- **Precondition:** User is on `/login` using keyboard navigation only (no mouse or trackpad).
- **Test Steps:**

| Step ID | Actual | Expected |
|---|---|---|
| 1 | Press `Tab` repeatedly from initial page load. | Visible focus moves in order: Email input -> Password input -> "Forgot password?" link -> "Sign In" button. |
| 2 | Enter a malformed email format in Email, tab to "Sign In", and press `Enter`. | Inline error `"Enter a valid email address."` appears, linked via `aria-describedby` and announced via `role="alert"`, with focus moved to the Email field. |
