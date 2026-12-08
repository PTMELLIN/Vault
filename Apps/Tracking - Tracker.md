---
type: app
status: active
folder: Tracking
entry: Tracker.py (desktop) and Tracker_Web.py (web)
build: Tracker.spec (desktop), TrackerWeb.spec (web)
last_reviewed: 2026-12-04
---

# Tracking - Tracker

## Purpose
A task and hours tracker with two front ends that share the same databases:
- Desktop (Tracker.py): Tkinter app
- Web (Tracker_Web.py): Flask app on 127.0.0.1:5058

## How it runs
- Desktop: run Tracker.py, or Tracker.exe in the Tracking folder
- Web: run Tracker_Web.py, or TrackerWeb.exe. Open the local page in a browser.

## Components
- Tracker_Web.py: the web app. TrackerWeb.spec builds TrackerWeb.exe.
- Tracker.py: the desktop app. Tracker.spec builds Tracker.exe.
- task_review_json.py: fetches Salesforce data. The apps run it as a subprocess.
- tracker_obsidian.py, tracker_stats.py, tracker_ai.py, tracker_calendar.py, tracker_reminders.py, tracker_settings.py, tracker_backup.py: shared modules used by both apps (Obsidian sync, statistics and summaries, the local AI, the calendar, reminders, connection settings, and attachment backups).
- tests\: the automatic test scripts (run_all.py runs them all; they use copies of the databases and a temp folder).
- docs\Test cases - recent changes.md: the manual test checklist (sections A to AB) for the web app and the desktop app, to run after compiling.
- tracker_settings.json: UI state
- requirements.txt: the packages to install on a new machine (install steps are in the file's comments)
- setup_requirements.ps1: checks Python, installs requirements.txt, installs the Chromium browser for the Salesforce login (skip with -SkipChromium), and lists any package that still will not import

## Inputs
- config.json: starting values only (2026-12-04). The settings are saved in each database (app_settings) from the Settings page on the web or the Settings window on the desktop, and take effect at once. The keys read as starting values: external_source ("salesforce" or "none"), obsidian_folder, obsidian_vault, obsidian_inbox and google_calendar (ics_url). Also salesforce instance_url and api_version, and the "ollama" section (host, model, timeout_seconds). Saving in the app never changes config.json. Windows Credential Manager is not used. The unused keys (an old Azure DevOps PAT, ORG_URL, PROJECT, TEAM, ITERATION_PATH and theme settings) were removed on 2026-12-03.
- sf_last_fetch.log and sf_session.json: the Salesforce session ID is kept in sf_session.json beside config.json, not in config.json (since 2026-12-03).
- tasks.db and tasks_personal.db: the shared databases

## Outputs
- The databases, and backups of them (newest 2 of each database kept; a backup is made by itself every 30 days). Each backup also has a zip of that scope's attached files (added 2026-12-04)
- Attachments, under attachments\ beside the app (a folder for each scope). Each backup zips them too, so copy the backup zip, not only the database.
- JSON and CSV exports, Word summaries (all tasks, projects), and calendar (.ics) files, all downloaded from the browser
- Obsidian notes (weekly review and project notes) in obsidian_folder, now Vault\Tracker Notes (changed 2026-12-03)
- Obsidian task notes in obsidian_folder\Work and obsidian_folder\Personal, and activity summaries in obsidian_folder\Summaries\Work or \Personal (added 2026-12-03)
- sf_last_fetch.log (may contain response data)

## External systems
- Salesforce, through task_review_json.py
- Azure DevOps, through the PAT

## Reference
- Code docs: [Overview](file:///C:/Users/pmellin/Desktop/AI/Tracking/docs/Overview.md) and [Functions - Tracker_Web](file:///C:/Users/pmellin/Desktop/AI/Tracking/docs/Functions%20-%20Tracker_Web.md), [Functions - Tracker](file:///C:/Users/pmellin/Desktop/AI/Tracking/docs/Functions%20-%20Tracker.md), [Functions - task_review_json](file:///C:/Users/pmellin/Desktop/AI/Tracking/docs/Functions%20-%20task_review_json.md), [Functions - tracker_ai](file:///C:/Users/pmellin/Desktop/AI/Tracking/docs/Functions%20-%20tracker_ai.md)
[[Ref - Azure DevOps]], [[Ref - Salesforce]], [[Ref - Databases]], [[Ref - Records system OCR]], [[Ref - Ports and services]]

## Related apps
- [[Conversion - ReviewDashboard]]: same kind of Azure DevOps and Salesforce data
- [[Launcher - Tray Launcher]]: lists TrackerWeb.exe in its autostart setting

## Known issues
- 2026-12-02: Desktop and web apps write the same database with no coordination. Confirmed 2026-12-03. Partly addressed 2026-12-04: both wait for a busy database (30 s desktop, 10 s web). Fixed 2026-12-04 for desktop saves: 17 save and delete functions roll back all their changes on failure (all_or_nothing), and tell the user nothing was saved. WAL mode not used (decided).
- 2026-12-02: Web POST routes have no CSRF check or Host-header check. Confirmed 2026-12-03. Fixed 2026-12-04: requests must name this PC in the Host header, and a POST from another site is refused. Still no login (localhost only).
- 2026-12-02: The web app's docstring says Salesforce and sites are not in this version. Refuted 2026-12-03: the docstring now says Salesforce and the Look-ahead are in this version. Salesforce is also switchable with external_source.
- 2026-12-02: LOE is formatted to six significant digits, so hours can be displayed wrongly. Fixed 2026-12-04: 12 significant digits, both apps.
- 2026-12-02: Recurring tasks were rescheduled from the old due date. Checked 2026-12-04: both apps now count the next date from the completion day. Fixed.
- 2026-12-02: The escalation thread stops silently on unexpected errors. Review 2026-12-03: confirmed for the web app. The desktop app uses a Tk timer, not a thread, and it also stops silently. Fixed 2026-12-04 in both: errors are logged to tracker_errors.log beside the app and the check runs again.
- 2026-12-02: config.json is overwritten in place. A crash mid-write could empty it. Fixed 2026-12-03: the save writes a temp file and then replaces the original (task_review_json.py). 2026-12-04: the apps no longer write config.json at all.
- 2026-12-02: Standalone\Tracker.exe and Tracker.exe in the root have the same size. Checked 2026-12-04: the Standalone\ folder is no longer there.
- 2026-12-03 (review, high): config.json held a plain-text Salesforce session_id and unused PAT-like keys. Partly fixed 2026-12-03: the unused keys were removed and the session ID moved to sf_session.json (still plain text, in the Tracking folder). 2026-12-04: the PAT value was replaced with a placeholder in the Tracking backup config and 9 other config files in the AI folder. Still open: the token itself must be revoked and reissued in Azure DevOps.
- 2026-12-03 (new, medium): fixed 2026-12-03. The desktop app now keeps the newest 10 backups per scope (BACKUPS_KEEP=10), as the web app does.
- 2026-12-03 (review, medium, unverified): the Salesforce sign-in waits on document.cookie for "sid", which may never see an HttpOnly cookie, so the wait times out.

## Features
Web app (TrackerWeb.exe) and desktop app share the Work and Personal databases.
- **Tasks**: to-dos with urgency, importance, due date, owner, status and notes. Rank is worked out on save. Escalation for due dates and for tasks with no recent note. Full change history.
- **Sites**: groups of tasks by agency or team, with a journal per site. Salesforce pulls for each site (optional, see below).
- **Look-ahead** (also the Gantt view): a chart of the coming weeks. Under the chart, an optional read-only Calendar section from your personal calendar's secret iCal link (saved on the Settings page). Project tasks are bars coloured by status, with dependency lines and linked to-dos on their own rows. Diamonds are open to-dos due in the window. Sort by site, by most recent, or by owner. Completed project tasks can be shown. Copy as an image.
- **Projects**: project tasks with start and end dates, an owner, a predecessor, and linked to-dos. Shown as bars on the Look-ahead.
- **Search**: find tasks by text across the database.
- **Search box** (web header and desktop Tracker tab): searches the tracker, then the vault notes, then offers Ask the model and Search Google. Each task and project editor has a pre-filled Google box (agency or site plus the action item or name). Nothing goes to Google or an AI service until you press Open Google or Ask the model. Added 2026-12-04.
- **Status lights** (web header and desktop tracker tab): AI (the chosen model's server), Internet, and Vault (the Obsidian notes folder and vault are on this PC). Click a light to open Settings. Added 2026-12-04.
- **Settings** (web Settings page; desktop Settings window): the AI provider, address, key and model (Ollama on this PC by default, or an OpenAI-compatible or Anthropic service over https), and the connections: Salesforce On or Off, the personal calendar link, the Obsidian notes folder, the vault folder and the Tracker Inbox folder. Saved in each database. Added 2026-12-04.
- **Local AI review** (web, Data page): a weekly review or an upcoming-actions reply from the Ollama model on this PC (model set under "ollama" in config.json). Only item text, owner, status, dates, urgency and importance are sent, and only to 127.0.0.1. Nothing is saved. A model page lists the models installed in Ollama, with context length and timeout, and saves the choice in the database (no config edit). Desktop: the same, in an AI review window (data buttons). The model is picked from Ollama's installed list.
- **Ask the tracker and notes** (web: a box in the header on every page, and the Data page): a free-form question, checked first against the tracker's to-dos and project tasks, then against the Markdown notes in the vault (the folder above the Obsidian notes folder, or obsidian_vault in config.json; Templates and .obsidian skipped), then answered by the local model with its general knowledge labelled. Desktop: the Ask notes button in the data buttons opens the same question window, with the sources listed under the answer.
- **Quick add**: type a to-do on any page and press Enter.
- **Time**: time entries against tasks, and a timer per task.
- **Files**: attachments on a task, with thumbnails for images.
- **Reminders and Statistics**: due and overdue lists, and counts by status and owner.
- **Calendar**: an .ics file of open to-dos and project tasks.
- **Word summaries** (Data page): all tasks by due date with owner and status, and a projects document with each project's to-dos.
- **Obsidian notes**: a weekly review and a note for each project (web), written to the Obsidian notes folder set on the Settings page (Vault\Tracker Notes).
- **Obsidian sync** (web and desktop): export one task or project task to a note (Export to Obsidian), import changes from the notes and from Tracker Inbox as one batch (Import from Obsidian), undo an import batch, and write an activity summary for a date range to Summaries\ (or download it on the web). Full steps are in the How to Use guide of each app and in the vault note Tracker Inbox\Start Here.
- **Data page** (web) and data buttons (desktop): backups (the newest 2 of each database kept, each with a zip of its attached files; one made automatically every 30 days), JSON and CSV export, import with a check-only mode, and Purge completed data (preview, typed PURGE, backup first).
- **Salesforce and Cloud Coach** (optional): On or Off on the Settings page, in both apps. When off, the app shows a notice, hides Salesforce results, and the fetch buttons do nothing. Saved results stay in the database.
- **How to Use**: the in-app guide, with examples.

## Planned changes
Moved to [[Plan - Tracker]] on 2026-12-03. The planned changes, master-list ideas and review findings now live there.

## Code docs
- [Function index (generated 2026-12-04)](file:///C:/Users/pmellin/Desktop/AI/Tracking/docs/Function%20index%20-%20generated%202026-12-04.md): every top-level function in Tracker_Web.py, Tracker.py and tracker_calendar.py, with its first docstring line. Machine-built; the hand-written Functions files are older and do not cover the purge, calendar, Host/Origin, or rollback code.

## Setup guide
[SETUP.md](file:///C:/Users/pmellin/Desktop/AI/Tracking/SETUP.md): what to install, the config keys, the Google Calendar link, builds, tests, backups and troubleshooting. Written 2026-12-04 for setting the Tracker up again.

## Changelog
- 2026-12-02: Added planned change 10 (better resizing for a narrow browser side panel). Web search in a new tab was tested and removed from the planned list.
- 2026-12-02: Note created. TrackerWeb.exe rebuilt. Standalone\ folder found.
- 2026-12-02: Look-ahead and Gantt merged into one view. Old Gantt links redirect. Web search added to the editors and as a page. setup_requirements.ps1 added.
- 2026-12-02: Added Features and the future list. Gantt view, Word summaries, web search and copy text, and the Salesforce switch added to the Tracker. A requirements.txt is in the Tracking folder, and obsidian_folder is set in config.json.
- 2026-12-03: obsidian_folder changed to Vault\Tracker Notes (previously the Vault root). Note standardised.
- 2026-12-03: Two-way Obsidian integration approved (export and import for Work and Personal, tasks and project tasks, batch undo, origin and batch fields). See [[Plan - Tracker]] for the checklist and the How to Use draft.
- 2026-12-03: Origin and batch fields added to both apps through the shared module tracker_obsidian.py (migration at startup). Single-task export to Obsidian added to the web app. Import, project-task export, batch list and filters still to build.
- 2026-12-03: Single-task export to Obsidian added to the desktop app too. Web header wraps on narrow browser side panels, and the How to Use header stays at the top while scrolling.
- 2026-12-03: Web app imports from Obsidian (Data page), with conflicts held, force, a backup and transaction, an import history page and Undo batch. The inbox is read from Vault\Tracker Inbox. Desktop import, project tasks and the Origin and Batch filters still to build.
- 2026-12-03: All remaining Obsidian work built. Project tasks: web export ("Export to Obsidian" on the Projects page, named Project <n> - <name>.md), and import and batch undo in both apps (the desktop has no project screen, so it imports but does not export them). Origin and Batch filters on the grid in both apps. Items from the Excel/JSON imports now record origin Import. Tracking code docs regenerated. Tests: 9 scratch scripts, all pass.
- 2026-12-03: Desktop app imports from Obsidian ("Import from Obsidian" button), with the same rules, backup and conflicts, and an "Obsidian batches" window with Undo selected batch. Both apps: the Obsidian summary (date range, written to Summaries\ or downloaded on the web), a second row of statistics (origins, Gantt bars, Obsidian exports and imports), and the export is recorded in the Obsidian event log. Fix: an import no longer blanks LOE, repeats, predecessor or override on a changed item. Project-task import and export, and the Origin and Batch filters, still to build.
- 2026-12-03: Local AI review added to the web app (Data page): weekly review and upcoming actions through Ollama on this PC, read-only, with the model set in config.json (qwen2.5:7b to be confirmed with ollama list). Desktop not yet. Tests: test_ai_review.py, 18 checks, against a fake local server. Then a model page (Data > Choose or check the model) lists installed models, saves the model, context length and timeout in the database, and reads the model's context length from Ollama. 31 checks now. Desktop AI review window added (AI review button): same choices and reviews, run in a background thread that hands the reply back on the Tk thread. Tests: test_desktop_ai.py, 17 checks. Then a free-form question page on the web (Data page, Ask the tracker and notes): tracker first, then vault notes, then labelled general knowledge from the model. Tests: test_ai_questions.py, 21 checks.
- 2026-12-04: Ask box added to the web header, so a question can be asked from any page (the main page included). Back on the answer page returns to the page asked from; only site paths are accepted. How to Use updated. test_ai_questions.py now 25 checks. Desktop not changed.
- 2026-12-04: Off notice reworded to "External connections are off" and linked to How to Use: External connections (new section). Help headings have anchors. Tests: test_pages.py 5 checks.
- 2026-12-04: Personal calendar (item 11 in [[Plan - Tracker]]): tracker_calendar.py reads a read-only iCal link from config.json (google_calendar > ics_url) and shows the window's events under the web Look-ahead chart. Standard library only; no change to requirements.txt. Tests: test_calendar.py 23 checks. Desktop not changed.
- 2026-12-04: Ask box added to the desktop tracker tab (item 12 in [[Plan - Tracker]]): Enter or Ask opens the Ask window with the question and answers at once. Tests: test_desktop_ai.py 26 checks. Not yet checked on screen.
- 2026-12-04: Purge completed data added to the web Data page (item 17 in [[Plan - Tracker]]): closed to-dos and completed project tasks older than N days, with preview, typed PURGE, a backup first, and one transaction. Tests: test_purge.py 23 checks. Desktop not changed.
- 2026-12-04: Data page sections reordered (Obsidian, AI review, Reports, Export and import, Purge, Backups) and all collapsed. TrackerWeb.exe rebuilt (09:12).
- 2026-12-04: Data page clean-up (item 16 in [[Plan - Tracker]]): one page in sections, with collapsible Obsidian notes and Review with AI blocks. Duplicate Ask link removed. Item 13 decided: keep Ollama. Tests: test_pages.py 3 of 3; run_all.py all pass. Not yet checked in a browser; TrackerWeb.exe needs a rebuild.
- 2026-12-04: Tags on to-dos (both apps) and project tasks (web), with a saved suggestion list and a Tags filter. Copy context button for to-dos (both) and project tasks (web). Repeats: Every 3, 4 and 6 weeks; repeats count from the completion day; project tasks can repeat (web). Reminder banner for items due today or tomorrow (web and desktop). AI answers show progress with seconds, and sources link to tracker items and note files (web and desktop). Desktop: Purge completed data, and a personal calendar panel in the Look-ahead. Tests: run_all.py all pass. TrackerWeb.exe and Tracker.exe rebuilt.
- 2026-12-04: AI settings page (web Settings, opened from the AI light): Ollama (default), OpenAI-compatible and Anthropic, with address, key and model; Test connection; header lights for the AI model and the internet; one Search box (tracker, then vault notes, then Ask the model and Google). Backups in both apps: made by themselves when none exists or the newest is 30 days old; the newest 2 per database kept; no prompt on closing. Desktop Tracker.exe is one file again. Desktop brought to the web's level: status lights, Search box, Settings window. Tests: test_ai_providers.py 52 of 52; test_auto_backup.py 14 of 14; test_desktop_ai.py 35 of 35.
- 2026-12-04: Connection settings moved into each database (tracker_settings.py); config.json is only the starting value. Settings window (desktop) and Settings page (web) save at once. Desktop Salesforce buttons respect Off. Vault lamp in both apps. Windows Credential Manager not used.
- 2026-12-04: Final review. Atomic writes for notes and settings files; attachment zips in every backup (web and desktop); import takes a note's title from its first heading; desktop import result shows notes for the other tracker; a damaged tracker_settings.json is kept as .bad. Web Host and Origin rules, escalation retry, LOE precision and recurring-from-completion were already in place and are now tested. Tests: run_all.py all pass (test_robustness.py 27 of 27). Two copies of this note existed; the one in Vault\Apps is the one to keep.
- 2026-12-03: Hardening. Unused keys removed from config.json (old PAT, Azure DevOps settings, theme settings). The Salesforce session ID moved to sf_session.json. config.json saves go through a temp file. Desktop backups kept at 10 per scope, as on the web. Test scripts copied from the scratchpad to Tracking\tests (run_all.py runs them); all pass.

## Notes
Free space for markup and annotations.
