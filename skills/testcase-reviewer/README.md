# testcase-reviewer

An AI agent skill that acts as a **QA Lead Quality Gate**, auditing manual test suites against the **8-field schema** and coverage standards with an objective 100-point rubric and concrete rewrites.

## What It Catches

- Opaque Test Case IDs (missing meaningful intent or 3-digit `001`–`999` suffix)
- Titles outside the 3–4 word overview rule
- Vague `Expected` outcomes (`"works properly"`, `"shows error"`)
- Compound `Actual` steps and missing `Precondition` setup
- Defect masking (multiple invalid conditions combined in one test)
- Missing negative, boundary, resilience, security, and accessibility coverage

## Trigger Examples

- *"Review these manual test cases and score their quality."*
- *"Audit our QA test suite for missing boundary and negative scenarios."*
- *"Refactor these legacy test cases to our 8-field format."*
