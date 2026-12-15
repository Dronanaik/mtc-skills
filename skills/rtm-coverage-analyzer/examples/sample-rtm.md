# Example RTM Report: User Login & Lockout (`PRD-AUTH-01`)

## 1. Coverage KPI Summary

| Metric | Value | Gate Target |
|---|---:|---:|
| Total Requirements | 5 | — |
| **FULL** Coverage | 3 (60%) | >= 90% |
| **PARTIAL** Coverage | 1 (20%) | <= 10% |
| **UNCOVERED** | 1 (20%) | 0% |
| **Critical/High Risk FULL Coverage** | **50.0%** (2 / 4) | **100%** |
| Orphan Test Cases | 0 | 0 |
| **Release Readiness Verdict** | **NO-GO** | **GO** |

## 2. Bidirectional RTM Table

| Requirement ID | Requirement Summary | Risk | Mapped Test Case IDs | Pos | Neg | BVA | Sec | A11y | Status | Gap Notes |
|---|---|---|---|:-:|:-:|:-:|:-:|:-:|:-:|---|
| `REQ-AUTH-01` | Active user authenticates with valid email/password and persists session | Critical | `TC-AUTH-VALID-LOGIN-001` | Y | N | N | N | N | **PARTIAL** | Missing wrong-password & session-expiry tests |
| `REQ-AUTH-02` | Reject unregistered email without revealing account existence | High | `TC-AUTH-UNREGISTERED-EMAIL-002` | — | Y | — | Y | — | **FULL** | Covers negative path + anti-enumeration |
| `REQ-AUTH-03` | Lock account on 5th consecutive failed password attempt | Critical | `TC-AUTH-LOCKOUT-5TH-FAIL-003` | — | Y | Y | Y | — | **FULL** | Covers 4 vs. 5 boundary + post-lockout block |
| `REQ-AUTH-04` | Keyboard-only navigation and screen-reader error announcement | Medium | `TC-AUTH-KEYBOARD-LOGIN-004` | Y | Y | — | — | Y | **FULL** | Covers Tab order + `aria-describedby` alert |
| `REQ-AUTH-05` | Rate-limit login requests to 20/min per IP (`HTTP 429`) | High | *(none)* | N | N | N | N | — | **UNCOVERED** | **Release blocker** — zero test cases mapped |

## 3. Prioritized Gap Closure Backlog

1. **`REQ-AUTH-05` (`UNCOVERED` — Blocker)**: Add `TC-AUTH-RATE-LIMIT-429-005` (*Login Rate Limit Exceeded*) verifying the 21st request within 60 seconds returns `HTTP 429 Too Many Requests` with a `Retry-After` header.
2. **`REQ-AUTH-01` (`PARTIAL` — High)**: Add `TC-AUTH-WRONG-PASSWORD-006` (*Wrong Password Login Rejection*) and `TC-AUTH-EXPIRED-SESSION-007` (*Expired Session Login Redirect*).
