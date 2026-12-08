---
type: plan
project: Review Dashboard
app_note: "[[Conversion - ReviewDashboard]]"
status: active
last_reviewed: 2026-12-03
---

# Plan - Review Dashboard

## Goal
Make the Review Dashboard a reliable tool for team health reporting and one-to-one reviews, with correct filters and validation.

## Current state
Working app that runs four reports and keeps Excel snapshots. Several report filters and validation are broken (see Review findings).

## Planned changes
| Priority | Change | Why | Needs your input? | Status |
|---|---|---|---|---|
| 1 | Better meeting planning: expected done versus actual | Future potential changes list | Yes: what "expected" should mean | Planned |
| 2 | Confirm whether "Conversion Case Review" is part of this app | Future potential changes list lists it as its own item | Yes | Planned |

## Ideas moved from the master list
- "CONVERSION DASHBORD APP: better plannning for meetings to confirm expected done vs actual" (now item 1 above)
- "CONVERSION CASE REVIEW" (now item 2 above)

## Review findings to act on
From the code review of 2026-12-03. Details are in the [[Conversion - ReviewDashboard]] note.
- Capacity_Review.py:2487 filter checks the wrong column name, so the historical filter does nothing.
- Capacity_Review.py:2516 validation always returns an empty result.
- Support_AZDO_Compare.py lines 1438 and 1443: --mode ado and --mode sf raise TypeError.
- config.json holds a plain-text PAT and session ID. Fix needs the owner's decision (see [[00 App Index]]).
- app.py PTO diagnostics run extra Salesforce queries on every fetch and hard-code a person and dates.

## Open questions
- What does "expected done" mean for the meeting view?
- Is Conversion Case Review part of this app or a separate tool?

## Changelog
- 2026-12-03: Plan note created. Planned changes and master-list ideas moved here from the app note and the master list.

## Notes
Free space for markup and annotations.
