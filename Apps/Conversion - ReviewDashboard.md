---
type: app
status: active
folder: Conversion
entry: app.py
build: ReviewDashboard.spec
last_reviewed: 2026-12-02
---

# Conversion - ReviewDashboard

## Purpose
A local dashboard that runs four report scripts (Task Review, Capacity Review, Conversion Ticket Review, Support AZDO Compare) and serves the results in a browser. It keeps timestamped Excel snapshots of each run.

## How it runs
Run app.py from source, or run ReviewDashboard.exe. Reports run on startup, hourly, or on demand, depending on the tool. The results are shown on a local page.

## Components
- app.py: entry point and local web server
- Task_Review.py, Capacity_Review.py, Conversion_Ticket_Review.py, Support_AZDO_Compare.py: the report scripts
- pto_bau.py, pto_check.py, pto_links.py, pto_trace.py: Salesforce debugging scripts that import Capacity_Review.py
- test_dashboard.py: tests
- ReviewDashboard.spec: PyInstaller build file

## Inputs
- config.json: PAT and session ID (accepted, see [[00 App Index]]), ITERATION_PATH, and other settings
- adjustments.json, display_options.json, run_times.json

## Outputs
- reports\ folder: timestamped Excel snapshots
- reports\history.json

## External systems
- Azure DevOps (REST API)
- Salesforce: PTO fetch after Capacity runs. The session comes from a browser SSO login.

## Reference
- Code docs: [Overview](file:///C:/Users/pmellin/Desktop/AI/Conversion/docs/Overview.md) and [Functions](file:///C:/Users/pmellin/Desktop/AI/Conversion/docs/Functions.md)
[[Ref - Azure DevOps]], [[Ref - Salesforce]], [[Ref - Cloud Coach]], [[Ref - Ports and services]]

## Related apps
- [[Tracking - Tracker]]: separate app, same kind of data
- Older\Devops information: earlier copies of several of these scripts
- [[Tests - Diagnostic scripts]]: production versions of several of these scripts live here

## Known issues
- 2026-12-02: Local web routes have no CSRF check. Bound to localhost only. Confirmed 2026-12-03 for the /run route.
- 2026-12-02: app.py status match dropping "Incomplete" tasks. Refuted on review 2026-12-03.
- 2026-12-02: SSO login wait may time out. Review 2026-12-03: the dashboard patches this wait at run time. The original check was not confirmed as broken.
- 2026-12-02: Port 5057 is shared with [[Dashboard - Sprint Dashboard App]]. Review 2026-12-03: 5057 is the default for both. The Sprint Dashboard falls back to 5058 and 5059 when 5057 is taken, and the logs show it on those ports. Not a current clash, but they should not start together without a check.
- 2026-12-03 (review): config.json holds a plain-text PAT and Salesforce session ID. Confirmed. Values not recorded here.
- 2026-12-03 (review): Capacity_Review.py:2487 checks 'Remaining Hours', but the column is Remaining_Hours, so the historical filter does nothing. Confirmed.
- 2026-12-03 (review): Capacity_Review.py:2516 validation always returns an empty result. Confirmed.
- 2026-12-03 (review): app.py PTO diagnostics run extra Salesforce queries on every fetch, and hard-code a named person and fixed dates (around lines 1302 and 1345). Confirmed.
- 2026-12-03 (review): Support_AZDO_Compare.py lines 1438 and 1443 pass url_col to finalize_sheet, which does not accept it, so --mode ado and --mode sf raise TypeError. Confirmed. The same copy is in the Dashboard folder.

## Features
- Four reports: Task Review, Capacity Review, Conversion Ticket Review, and Support AZDO Compare.
- Timestamped Excel snapshots of each run, and a run history.
- Local page that shows the results, with subsections for focused reporting.
- Salesforce PTO fetch after the Capacity report runs.
- Support for one-to-one reviews and project health reporting (described in the App Index).

## Planned changes
Moved to [[Plan - Review Dashboard]] on 2026-12-03. The planned changes, master-list ideas and review findings now live there.

## Changelog
- 2026-12-02: Note created. ReviewDashboard.exe rebuilt.
- 2026-12-03: Components section added. Note standardised.

## Notes
Free space for markup and annotations.
