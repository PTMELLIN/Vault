---
type: plan
project: Tests
app_note: "[[Tests - Diagnostic scripts]]"
status: scripts
last_reviewed: 2026-12-03
---

# Plan - Tests

## Goal
Keep the diagnostic scripts useful and honest: working ones kept, broken ones fixed or retired, and no credentials in source.

## Current state
A folder of diagnostic scripts, not an app. No planned changes have been agreed.

## Planned changes
| Priority | Change | Why | Needs your input? | Status |
|---|---|---|---|---|
| | (none agreed yet) | | | |

## Ideas moved from the master list
- None. This folder is not on the master list.

## Review findings to act on
From the code review of 2026-12-03. Details are in the [[Tests - Diagnostic scripts]] note.
- test_capacity.py line 603 is a syntax error, so it cannot be imported.
- SF_TEST.py line 5 has a Salesforce session ID written into the source.
- azure_devops_capacity_report_vnext.py line 159 raises NameError on tasks.
- Eric_comments.py line 20 needs a config key that config.json does not have.
- The Support_AZDO_Compare copy breaks --mode ado and --mode sf.

## Open questions
- Which scripts should be kept, moved to the archive, or deleted?

## Changelog
- 2026-12-03: Plan note created with no planned changes.

## Notes
Free space for markup and annotations.
