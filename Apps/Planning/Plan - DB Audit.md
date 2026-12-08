---
type: plan
project: DB Audit
app_note: "[[Conversion Audit - DBAudit]]"
status: active
last_reviewed: 2026-12-03
---

# Plan - DB Audit

## Goal
Make the DB Audit a trustworthy source-to-target test: safe to run against real databases, with failures recorded instead of hidden.

## Current state
Work in progress. Runs reconciliation and writes Word and Excel reports with history. Several safety and error-handling gaps are confirmed (see Review findings).

## Planned changes
| Priority | Change | Why | Needs your input? | Status |
|---|---|---|---|---|
| 1 | "Conversion Audit" on the future list has no detail yet | Future potential changes list | Yes: what to change | Planned |

## Ideas moved from the master list
- "CONVERSION AUDIT" (no detail given; now item 1 above)

## Review findings to act on
From the code review of 2026-12-03. Details are in the [[Conversion Audit - DBAudit]] note.
- The Source Filter from the mapping workbook runs as raw SQL with no read-only check (dbaudit.py 938–941, 653–670).
- The post-audit source check reads a hard-coded "Mappings" sheet with no error handling (dbaudit.py 3041–3049).
- Setup and discovery failures never reach the run history (dbaudit.py 3142–3149, 3217–3240).
- The catalogue is keyed by table name only, and the source lookup ignores the mapped schema.
- Failed queries are skipped silently.

## Open questions
- What should change in the audit? (Item 1 has no detail yet.)
- Should the Source Filter be restricted to read-only statements?

## Changelog
- 2026-12-03: Plan note created. Planned changes and master-list ideas moved here from the app note and the master list.

## Notes
Free space for markup and annotations.
