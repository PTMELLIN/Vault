---
type: plan
project: Sprint Dashboard
app_note: "[[Dashboard - Sprint Dashboard App]]"
status: active
last_reviewed: 2026-12-03
---

# Plan - Sprint Dashboard

## Goal
Make the Sprint Dashboard faster to use for the team (filters, sorting, fix summaries) and fix the reporting faults found in the review.

## Current state
Working app that runs sprint and PR reports on a schedule. Several known faults and some report-specific changes are not yet described.

## Planned changes
| Priority | Change | Why | Needs your input? | Status |
|---|---|---|---|---|
| 1 | Grids: multiple filters and sorts in one step (now one at a time) | Future potential changes list | No | Planned |
| 2 | Look for completed tasks and stories with a fix summary | Future potential changes list | Yes: which fields hold the fix summary | Planned |
| 3 | Past sprint review changes (no detail yet) | Future potential changes list | Yes: what to change | Planned |
| 4 | PR review changes (no detail yet) | Future potential changes list | Yes: what to change | Planned |
| 5 | Daily task check changes (no detail yet) | Future potential changes list | Yes: what to change | Planned |
| 6 | Support AZDO compare changes (no detail yet) | Future potential changes list | Yes: what to change | Planned |
| 7 | "SCHEDULE_REVIEW": confirm which script or app it refers to | Not clear from the Vault | Yes | Planned |
| 8 | "SF_CC_PROJECT TASKS": confirm which app it refers to | Not clear from the Vault | Yes | Planned |

## Ideas moved from the master list
- "Multiple filters or sort on grids must click and add 1 at a time" (item 1)
- "Look for completed task/stories with fix summary, etc?" (item 2)
- "Sprint Dashboard" (heading only, no detail)
- "PAST SPRINT REVIEW CHANGES" (item 3)
- "PR Review" (item 4)
- "DAILY TASK CHECK" (item 5)
- "SCHEDULE_REVIEW" (item 7)
- "SUPPORT AZDO Compare" (item 6)
- "SF_CC_PROJECT TASKS" (item 8)

## Review findings to act on
From the code review of 2026-12-03. Details are in the [[Dashboard - Sprint Dashboard App]] note.
- config.json holds a plain-text PAT and session ID. Past_Sprint_Review.py line 321 passes the PAT as the username in HTTP basic auth.
- Support_AZDO_Compare.py lines 1438 and 1443: --mode ado and --mode sf raise TypeError.
- Daily_Sprint_Dashboard.py has about 14 HTTP calls with no timeout.
- Some failed history fetches are skipped silently (line 2124), so carry-over counts come out low.
- Daily_Task_Check.py get_comments stops after 50 pages, which can give false MISS results.
- App startup runs tools that are meant to be on-demand or manual-first.
- PR_review.py retries 4xx responses.

## Open questions
- Which fields hold the fix summary? (Item 2)
- What should change in the past-sprint, PR, daily-check and AZDO-compare reports? (Items 3–6)
- Which script or app is "SCHEDULE_REVIEW" and "SF_CC_PROJECT TASKS"? (Items 7–8)

## Changelog
- 2026-12-03: Plan note created. Planned changes and master-list ideas moved here from the app note and the master list.

## Notes
Free space for markup and annotations.
