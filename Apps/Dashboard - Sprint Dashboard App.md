---
type: app
status: active
folder: Dashboard
entry: Sprint_Dashboard_App.py
build: Sprint_Dashboard_App.spec
last_reviewed: 2026-12-02
---

# Dashboard - Sprint Dashboard App

## Purpose
A local Flask app on 127.0.0.1:5057. It runs the sprint and PR reports on a schedule, keeps snapshots of the Excel workbooks, and shows them as HTML pages.

## How it runs
Run Sprint_Dashboard_App.py from source, or run Sprint_Dashboard_App.exe. Open the local page in a browser. The app runs the report scripts on a schedule and on demand.

## Components
- Sprint_Dashboard_App.py: Flask app, scheduler and routes
- Daily_Sprint_Dashboard.py: sprint manager report (capacity, carry-over, time-log compliance, Teams paste comparison)
- Daily_Task_Check.py: daily task hygiene
- Past_Sprint_Review.py: historical metrics
- PR_review.py: PR build validation
- Support_AZDO_Compare.py: Azure DevOps and Salesforce reconciliation
- Sprint_Dashboard_App.spec: PyInstaller build file

## Inputs
- config.json: PAT and session ID (accepted, see [[00 App Index]]), plus settings
- run_times.json: run durations, used for estimates

## Outputs
- Excel workbooks and their snapshots
- Local HTML pages

## External systems
- Azure DevOps (REST API)
- Salesforce, for the case comparison. The session comes from a browser login.

## Reference
- Code docs: [Overview](file:///C:/Users/pmellin/Desktop/AI/Dashboard/docs/Overview.md) and [Functions](file:///C:/Users/pmellin/Desktop/AI/Dashboard/docs/Functions.md)
[[Ref - Azure DevOps]], [[Ref - Salesforce]], [[Ref - Ports and services]]

## Related apps
- [[Conversion - ReviewDashboard]]: also listens on port 5057
- Older\Devops information: earlier versions of these scripts

## Known issues
- 2026-12-02: Daily_Sprint_Dashboard.py has about 14 HTTP calls with no timeout. A stalled call can hang a run. Confirmed 2026-12-03.
- 2026-12-02: Some failed history fetches are skipped silently. Confirmed 2026-12-03 at line 2124 (non-200 responses). Carry-over counts come out low with no flag.
- 2026-12-02: The API version differs between files (7.0 and 7.1). The Azure DevOps client is copied into three files with different retry and timeout settings. Not re-checked on 2026-12-03.
- 2026-12-02: The US daylight-saving logic is copied in two files, and one copy ignores its config setting. Not re-checked on 2026-12-03.
- 2026-12-02: config.json is opened by relative path. It works only when the app changes to its own folder first. Not re-checked on 2026-12-03.
- 2026-12-02: Port 5057 is shared with [[Conversion - ReviewDashboard]]. Review 2026-12-03: 5057 is the default for both. The Sprint Dashboard falls back to 5058 and 5059 when 5057 is taken, and the logs show it on those ports. Not a current clash.
- 2026-12-03 (review, high): config.json holds a plain-text PAT and Salesforce session ID. Support_AZDO_Compare rewrites that file. Confirmed. Values not recorded here.
- 2026-12-03 (review): Past_Sprint_Review.py line 321 passes the PAT as the username in HTTP basic auth. Confirmed by reading. Impact unverified.
- 2026-12-03 (review): Support_AZDO_Compare.py lines 1438 and 1443 raise TypeError in --mode ado and --mode sf. Confirmed. The same copy is in the Conversion folder.
- 2026-12-03 (review, medium): app startup runs tools that are meant to be on-demand or manual-first. Reported; not yet checked.
- 2026-12-03 (review, medium): Daily_Task_Check.py get_comments stops silently after 50 pages, which can give false MISS results. Reported; not yet checked.
- 2026-12-03 (review): PR_review.py retries 4xx responses. Reported; not yet checked.

## Features
- Scheduled and on-demand runs of the sprint and PR reports.
- Sprint manager report: capacity, carry-over, time-log compliance, and a Teams paste comparison (Daily_Sprint_Dashboard.py).
- Daily task hygiene check (Daily_Task_Check.py).
- Historical sprint metrics (Past_Sprint_Review.py).
- PR build validation (PR_review.py).
- Azure DevOps and Salesforce reconciliation (Support_AZDO_Compare.py).
- Excel snapshots and local HTML pages.

## Planned changes
Moved to [[Plan - Sprint Dashboard]] on 2026-12-03. The planned changes, master-list ideas and review findings now live there.

## Changelog
- 2026-12-02: Note created. Sprint_Dashboard_App.exe rebuilt.
- 2026-12-03: Scripts list moved into Components. Note standardised.

## Notes
Free space for markup and annotations.
