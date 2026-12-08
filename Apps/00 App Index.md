# App Index

Last full scan: 2026-12-02

| App                  | Folder               | Entry point                           | Status  | Last built | Note                                     |
| -------------------- | -------------------- | ------------------------------------- | ------- | ---------- | ---------------------------------------- |
| Review Dashboard     | Conversion           | app.py / ReviewDashboard.exe          | Active  | 2026-12-02 | [[Conversion - ReviewDashboard]]         |
| DB Audit             | Conversion Audit     | dbaudit_gui.py / DBAudit.exe          | Active  | 2026-12-02 | [[Conversion Audit - DBAudit]]           |
| Sprint Dashboard     | Dashboard            | Sprint_Dashboard_App.py / .exe        | Active  | 2026-12-02 | [[Dashboard - Sprint Dashboard App]]     |
| Tracker (desktop)    | Tracking             | Tracker.py / Tracker.exe              | Active  | 2026-11-10 | [[Tracking - Tracker]]                   |
| Tracker (web)        | Tracking             | Tracker_Web.py / TrackerWeb.exe       | Active  | 2026-12-02 | [[Tracking - Tracker]]                   |
| Claude Script Runner | Script runner source | Claude_Script_runner.py / .exe        | Active  | 2026-10-23 | [[Script runner - Claude Script Runner]] |
| Build Launcher       | Build_Launcher       | build_launcher.py / BuildLauncher.exe | Active  | 2026-12-01 | [[Build Launcher]]                       |
| Test scripts         | Tests                | Various (not an app)                  | Scripts | n/a        | [[Tests - Diagnostic scripts]]           |
| Archive              | Older                | n/a                                   | Retired | n/a        | [[Older - Archive]]                      |
| Tray Launcher        | Launcher             | dashboard_tray.pyw                    | Unknown | n/a        | [[Launcher - Tray Launcher]]             |
## Purpose

| App                  |                                                                                                                                                                                                                                                                                                                                                                                             |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Review Dashboard     | A PY EXE/Flask app that reviews the data conversion teams activities to report on projects, issues and resolution tracking as well as gives statists on project health and  allows for me to have 1-1 with each person as well as report data up.  Connects to Salesforce for tickets, and Cloud Coach for tasks.  Has many subsections for focused reporting that run off the main web app |
| DB Audit             | A standalone application I am building to independently test conversion from a legacy system to the new RMS.  The team develops a mapping XLS shheet to give source/targes information, this reads that and both systems to give reproting on matches.  Still a work in progress                                                                                                            |
| Sprint Dashboard     | A PY EXE/Flask app that reviews  my NIBRS development team.  Connects to AZDO for sprint information and Salesforce for ticket data Has many subsections for focused reporting that run off the main web app, including tasks tracking for compliance, PR (Pull Request)                                                                                                                    |
| Tracker (desktop)    |                                                                                                                                                                                                                                                                                                                                                                                             |
| Tracker (web)        |                                                                                                                                                                                                                                                                                                                                                                                             |
| Claude Script Runner |                                                                                                                                                                                                                                                                                                                                                                                             |
| Build Launcher       |                                                                                                                                                                                                                                                                                                                                                                                             |
| Test scripts         |                                                                                                                                                                                                                                                                                                                                                                                             |
| Archive              |                                                                                                                                                                                                                                                                                                                                                                                             |
## Features and future changes
- Each app note has a **Features** section (what it does now) and a **Planned changes** table (what is next, and whether it needs your input).
- Each project has a plan note in `Vault\Planning\` (for example [[Plan - Tracker]]). It holds the planned changes, the ideas moved from the master list, the review findings to act on, and open questions. The app note links to it.
- [[Future potential changes to projects]] is now a master index that points to the plan notes. Add new ideas to the project's plan note.

## Cross-project changes
| Idea | From | Needs your input? | Status |
| --- | --- | --- | --- |
| Use yesterday's login instead of signing in again each day | Future potential changes list ("Overall") | Yes: which login, and is it allowed | Planned |

## Status key
- **Active**: used now
- **Backup**: kept for reference, not run
- **Retired**: moved to Older\ or removed; do not change
- **Scripts**: loose scripts, not a packaged app
- **Unknown**: needs your input

## Decisions
- 2026-12-02: The Vault is a local copy. Obsidian Sync is not used.
- 2026-12-02: The Records application runs elsewhere. These tools do not connect to CJIS data.
- 2026-12-02: Database detail is deferred. Conversion Audit is an independent source-to-target test using a mapping spreadsheet.
- 2026-12-02: The PAT and Salesforce session ID stay in each project's `config.json`. The session ID is refreshed at login, so it is kept as is. Owner decision.
- 2026-12-03: The code review flagged plain-text PATs and session IDs in several `config.json` files as high priority, and flagged a PAT passed as a username in one script. The decision above is the owner's and still stands. Revisit it before the next fix.

## Reference
- [[Ref - Ports and services]]
- [[Ref - Azure DevOps]]
- [[Ref - Salesforce]]
- [[Ref - Cloud Coach]]
- [[Ref - Records system OCR]]
- [[Ref - Databases]]
- [[Ref - Data dictionary ERD]]

## Scans
- [[Scan - Port references in code 2026-12-02]]

## Folder map
- Conversion\: Review Dashboard and its report scripts
- Conversion Audit\: migration reconciliation tool
- Dashboard\: sprint and PR reporting, with its Flask app
- Tracking\: task and hours tracker (desktop and web)
- Script runner source\: GUI that runs the scripts in its folder
- Tests\: diagnostic and test scripts
- Build_Launcher\: launcher for the builds (purpose to confirm)
- Older\: retired copies and backups. Do not change.
- Vault\: this Obsidian vault (layout below)

## Root folder guide
- [AI folder README](file:///C:/Users/pmellin/Desktop/AI/README.md): what each file and folder at the root is for. It sits outside the vault, so this link opens it in the default app.

## Vault layout
- `00 App Index.md`: this home page
- `Apps\`: one note per app, plus the Older archive note
- `Reference\`: systems and databases used by the apps
- `Scans\`: dated code scans
- `Planning\`: one plan note per project, plus the master index
- `Prompts\`: prompt notes, and `Prompts\Starter Prompts\` (one starter prompt per project)
- `Templates\`: the app note template
- `Notes\`: general notes, inbox and canvases
- `Career\`: job hunting and recruitment. Start at [[00 Career Home]].
- `Tracker Inbox\`: notes written in Obsidian to import into the Tracker. Start at [[Start Here]].
- `Tracker Notes\`: weekly review and project notes written by the Tracker (set by `obsidian_folder` in Tracking\config.json)

## Vault decisions
- 2026-12-03: Vault reorganised into the folders above for app generation and general notes. Code folders were not moved.
