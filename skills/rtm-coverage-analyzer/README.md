# rtm-coverage-analyzer

An AI agent skill for building bidirectional **Requirements Traceability Matrices (RTM)**, measuring risk-weighted QA coverage, and surfacing uncovered requirements or orphan test cases before release sign-off.

## What It Produces

- **Coverage KPI Summary** (`FULL`, `PARTIAL`, `UNCOVERED`, and High-Risk Coverage %)
- **Bidirectional RTM Table** linking every requirement to Test Case IDs and coverage types
- **Orphan & Duplicate Test Audit**
- **Prioritized Gap Closure Backlog** ready for `manual-testcase-creator`

## Trigger Examples

- *"Build an RTM mapping these acceptance criteria to our manual test suite."*
- *"Check our test suite for uncovered requirements and coverage gaps."*
- *"Generate a QA traceability report for release sign-off."*
