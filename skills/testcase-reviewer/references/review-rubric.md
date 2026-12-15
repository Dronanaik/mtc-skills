# Manual Test Case Review Rubric (100 Points)

## Scoring Breakdown

### 1. Meaningful ID & 3–4 Word Title (0–15 pts)
- **13–15**: Every ID clearly communicates scenario intent and ends in `001`–`999`; every title is strictly 3–4 words.
- **8–12**: Minor title word-count drift (5–6 words) or slightly generic ID segments.
- **0–7**: Opaque numeric IDs (`TC-001`) or verbose/unclear titles.

### 2. Clear Description & Precondition (0–15 pts)
- **13–15**: Concise high-level Test Case Description + complete, self-contained Precondition with zero cross-test ordering dependencies.
- **8–12**: Description or Precondition present but missing role or initial state detail.
- **0–7**: Missing Description/Precondition or tests depend on earlier test cases.

### 3. Step Atomicity — `Step ID` & `Actual` (0–20 pts)
- **18–20**: Uses exact `Step ID | Actual | Expected` columns; one clear imperative action per row.
- **12–17**: Minor compound steps (2 actions merged) in a few cases.
- **0–11**: Multi-action paragraphs, ambiguous UI references, or wrong step columns.

### 4. Observable Outcomes — `Expected` (0–20 pts)
- **18–20**: Every row states a concrete, verifiable outcome (exact message/intent, HTTP code, redirect, UI state, persistence).
- **12–17**: Most rows verifiable, with 1–2 generic `"error shown"` assertions.
- **0–11**: Relies on `"works as expected"`, `"handles gracefully"`, or omits outcomes.

### 5. Coverage Breadth (0–20 pts)
- **18–20**: Balanced coverage across Happy Path, Negative/Validation, Boundary (`min-1`, `min`, `max`, `max+1`), Edge/Resilience, Security, and Accessibility.
- **12–17**: Good happy + negative coverage, but missing boundary or resilience/security checks.
- **0–11**: Happy-path only or heavy duplication of the same scenario.

### 6. Traceability, Priority, Test Type & Schema Hygiene (0–10 pts)
- **9–10**: Every test case links to a valid `Requirement ID`, has realistic risk-based `Priority` (`P0`–`P3`) and accurate `Test Type`, and stays strictly within the 8 focused fields (no `Test Data` bloat).
- **5–8**: Occasional missing `Requirement ID`, `Priority`, or `Test Type`, or minor extra fields.
- **0–4**: No requirement links, priority inflation (all `P0`), or inconsistent schema.

## Finding Severity Definitions
- **Critical**: Makes a test case unexecutable, tests the wrong behavior, or leaves a critical security/data-integrity risk uncovered.
- **Major**: Opaque ID, title not 3–4 words, vague `Expected` outcome, missing `Precondition`, defect masking, or missing boundary/negative coverage.
- **Minor**: Minor phrasing polish or formatting inconsistency.
