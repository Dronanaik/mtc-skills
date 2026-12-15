# Requirements Traceability Matrix (RTM) Template & Rubric

## 1. Risk-to-Coverage Depth Matrix

| Business Risk | Required Coverage for `FULL` Status |
|---|---|
| **Critical** | Happy Path + Negative/Validation + Boundary (BVA) + Security/Authz + Resilience/Edge |
| **High** | Happy Path + Negative/Validation + Boundary (BVA) (plus Security if auth/data sensitive) |
| **Medium** | Happy Path + Negative/Validation |
| **Low** | Happy Path (and basic validation if user input exists) |

## 2. Coverage Status Definitions

- **`FULL`**: Meets or exceeds all required coverage dimensions for its Risk tier.
- **`PARTIAL`**: Mapped to >= 1 test case, but missing one or more required dimensions (e.g., Critical requirement with only a happy-path test).
- **`UNCOVERED`**: `0` mapped test cases.

## 3. KPI Formulas

- **Strict Full Coverage (%)** = `(Count of FULL requirements / Total requirements) * 100`
- **Mapped Coverage (%)** = `((FULL + PARTIAL) / Total requirements) * 100`
- **Critical/High Risk Full Coverage (%)** = `(FULL Critical+High requirements / Total Critical+High requirements) * 100`

## 4. Release Readiness Gate

- **GO**: `Critical/High Risk Full Coverage == 100%` AND `0` uncovered requirements.
- **CONDITIONAL GO**: `Critical/High Risk Full Coverage == 100%`, with documented waivers for `Low`/`Medium` partial gaps.
- **NO-GO**: Any `Critical` or `High` requirement is `UNCOVERED` or `PARTIAL`.
