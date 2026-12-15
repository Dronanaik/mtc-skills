# Catalog of Common Manual Test Case Smells

| # | Smell | Example (Bad) | Fix (Good) |
|---|---|---|---|
| 1 | **Opaque ID** | `TC-001` | `TC-AUTH-VALID-LOGIN-001` (self-descriptive + `001`–`999`) |
| 2 | **Long / Vague Title** | *"Verify user can update their profile email address"* | *"Valid Profile Email Update"* (3–4 words) |
| 3 | **Vague Expected** | *"Verify error appears"* | *"Inline error `'Password must be at least 8 characters'` renders below Password input; Submit stays blocked."* |
| 4 | **Compound Actual Step** | *"Open settings, change email, click Save, and refresh"* | Split into 4 atomic rows (`Step ID` 1–4) with one `Actual` action and one `Expected` outcome each. |
| 5 | **Hidden Dependency** | *"Edit the order created in TC-001"* | Add `Precondition`: *"An existing order is in `Pending` state for the signed-in user."* |
| 6 | **Defect Masking** | *"Leave email blank AND enter 3-char password"* | Split into 2 isolated negative test cases (one invalid condition per case). |
| 7 | **Missing Persistence Check** | Only checks toast `"Saved"` | Add step: *"Reload the page (`F5`) and confirm the updated value persists."* |
| 8 | **Happy-Path Tunnel Vision** | 8 positive tests, 0 negative or boundary tests | Add invalid, `min-1`/`max+1` boundary, resilience, and security cases. |
| 9 | **Missing Requirement ID** | No `REQ` or `AC` link | Map every test case to a `Requirement ID` or explicit `REQ-INFERRED-*`. |
| 10 | **Schema Bloat / Priority Inflation** | Adding unused `Test Data` columns or marking 100% of cases `P0` | Keep strictly to the 8 focused fields and assign `Priority` (`P0`–`P3`) and `Test Type` by risk/category. |
