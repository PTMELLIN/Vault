---
type: plan
project: Tracker
app_note: "[[Tracking - Tracker]]"
status: active
last_reviewed: 2026-12-04
---

# Plan - Tracker

## Goal
Keep the Tracker as a personal task and hours tracker, add reminders and tags, and harden the web app and its config handling.

## Current state
Active. Desktop and web apps share the Work and Personal databases. Connection settings and the AI choice are saved in each database (not in config.json, and not in Windows Credential Manager, which is not used at this time, decided 2026-12-04). Completed items were removed from this plan on 2026-12-04; they are documented in the app note, How to Use and the test cases. Open: Gmail and Google Docs (item 11), and the review findings in the app note.

## Planned changes
| Priority | Change | Why | Needs your input? | Status |
| -------- | ------ | --- | ----------------- | ------ |
| 11 | Personal Google (from home, free): Gmail search and Google Docs read into the vault for the question box | Asked about 2026-12-03. Personal account only, not the work account | Gmail and Docs: which route, when (see the Google options section) | Calendar is done (see the app note). Gmail and Docs not started |

## Personal Google access, free options (item 11)
Scope: your personal Google account, used from home. Not the work account, so no IT approval is involved. Nothing from Google goes to an external AI service: the question box stays on the local Ollama model (decision of 2026-12-04).

| Option | What it gives | Cost and setup | Notes |
| ------ | ------------- | -------------- | ----- |
| **A. Calendar secret iCal link** (recommended first step) | Read-only list of your events, shown in the Look-ahead beside tasks | Free. In Google Calendar settings, copy the calendar's "Secret address in iCal format". The Tracker fetches it over HTTPS | No Google Cloud project, no sign-in code. The link is a secret: anyone with it can read the calendar, so keep it in config, not in a note |
| **B. Calendar API with your own OAuth client** | Read (and later write) events through the official API | Free: a Google Cloud project, the Calendar API, and a desktop OAuth client. Within the free quota for personal use | More setup. In "Testing" status the sign-in can expire every 7 days, so it needs a re-sign-in. Worth it only if you want writes later |
| **C. Gmail, read-only search** | Search mail for the question box | Free via IMAP with an app password (needs 2-Step Verification on the account), or via the Gmail API (same sign-in issues as B) | Mail is sensitive: start with a search limited to labels or senders you choose |
| **D. Google Docs** | Doc text in the vault for the question box | Free. Download the doc as .md or .txt into the vault folder, or export it with the Drive API later | Simplest route: no API at all, and the question box already reads the vault |

**Suggested order:** A for Calendar now. D for Docs (download into the vault). B and C only if A and D are not enough.

**Checks before building A:** the link works from home only if the Tracker can reach Google (it is read-only and needs no login); events shown in the Tracker must not be pasted into external services; the secret link must not be shared.

Confirm current Google rules before building, because sign-in and API terms change.

## Other Google services for personal use (options, not started)
| Service | Possible use in the Tracker | Route | Effort | Fit |
| ------- | --------------------------- | ----- | ------ | --- |
| **Google Sheets** | Keep a to-do list in a sheet and bring it in | Download as Excel, then the desktop **Import Sync** (already supports Excel). Web import takes JSON or CSV, so download as CSV there | None to build for the desktop route | Good first step, no sign-in |
| **Google Docs / Drive** | Doc text in the vault for the question box | Download as .md or .txt into the vault, or read with the Drive API later | Low | Good first step |
| **Google Tasks** | Two-way sync of personal to-dos | Google Tasks API with your own OAuth client (same sign-in rules as option B) | High: needs a mapping, conflict rules and a sync log | Possible later. The Tracker would still need to be the system of record |
| **Gmail** | Search mail for the question box | IMAP with an app password, or the Gmail API | Medium. Mail is sensitive, and Google may restrict app passwords | Last, and optional |
| **Google Contacts** | Owner and agency names | People API (read only) | Low | Little gain: the owner list is in the Tracker already |
| **Google Keep** | Notes into the vault | No public API for personal accounts | Not practical | Skip |
| **Google Calendar (write)** | Create events from a task | Calendar API with your own OAuth client | Medium to high | Only if you want writes |

**Suggested order:** Sheets (Excel download, existing import), then Docs (download to the vault). Then decide on Tasks and Gmail.

Google's sign-in, quota and app-password rules change, so check them before building anything in the API rows.

## Ideas moved from the master list
- "TRACKER APP" (heading only, no detail). Items 1–4 above came from the Future potential changes list.

## Review findings to act on
From the code review of 2026-12-03. Details are in the [[Tracking - Tracker]] note.
- config.json: unused PAT-like keys removed and the Salesforce session ID moved to sf_session.json (2026-12-03). 2026-12-04: the PAT value was replaced with a placeholder in the 10 local config files that held it (Tracking backup and the other AI project folders). Still open: the token itself must be revoked in Azure DevOps and reissued where an app needs it (apps using those configs will fail until then). The session ID is still plain text.
- Fixed 2026-12-04: web requests must name this PC in the Host header, and a change (POST) from another site is refused (Origin check). Tests: test_security.py.
- Fixed 2026-12-04: desktop saves are all-or-nothing. Seventeen save and delete functions are wrapped (all_or_nothing in Tracker.py): a failure rolls back every change, puts the current task back, logs to tracker_errors.log, and tells you nothing was saved. Tests: test_desktop_rollback.py 11 of 11.
- Decided 2026-12-04: no WAL mode. Both apps wait for a busy database (30 s desktop, 10 s web) instead of failing at once. Both apps still write the same files with no other coordination, which is accepted for one user.
- config.json saves are now atomic (2026-12-03).
- Fixed 2026-12-04: the escalation check (web and desktop) logs any error to tracker_errors.log and runs again, so it no longer stops silently.
- Fixed 2026-12-04: LOE keeps 12 significant digits (was six), in both apps.

## Open questions
- Reminder timing and method? (Item 1)
- Which repeat rules for recurring project tasks? (Item 2)
- Tag names and where they appear? (Item 3)
- Which fields go into the AI copy-context? (Item 4)
- Item 11: Gmail and Google Docs later: which route, and is Gmail wanted at all? (Item 11)
- Item 11: should the calendar also show on the desktop app? (Item 11)
- Items 14 and 15 were both headed "AI returns". They are now "AI returns (progress)" and "AI returns (links)". Is that the right split? (Items 14, 15)

## Changelog
- 2026-12-03: Plan note created. Planned changes and master-list ideas moved here from the app note and the master list.
- 2026-12-03: Two-way Obsidian integration designed and approved. Build checklist and How to Use draft added. Export layout approved: one note per item. Build not started.
- 2026-12-03: Step 1 (schema) written in `tracker_obsidian.py` and called from both apps at startup. Tested on copies of both databases: origin and batch added, existing items set to Manual, import_batches created, safe to re-run. Export, import, UI and How to Use still to build.
- 2026-12-03: Single-task export added to the web app: an Export to Obsidian button in the task editor writes one note per task into the Obsidian folder, under Work or Personal. How to Use updated. Tested on a database copy (11 checks). Desktop app, import, batch list and filters still to build.
- 2026-12-03: Single-task export added to the desktop app: Export to Obsidian button beside Modify and Delete, using the same shared module. Desktop How to Use updated. Web header now wraps on narrow browser side panels, and the How to Use header stays at the top while scrolling. Layout checked by reading the rendered page, not in a browser. Import, project-task export, batch list and filters still to build.
- 2026-12-03: Final build. Project-task export (web, Projects page) and import with batch undo (both apps; the desktop has no project screen, so it does not export them). Origin and Batch filters on the grid (both apps). Items from the Excel and JSON imports record origin Import. Conflicts, unchanged notes and the batch list cover project tasks too. Code docs regenerated. Nine test scripts pass on database copies. Only the exe rebuilds remain, and those are yours to run.
- 2026-12-03: Desktop import built (Import from Obsidian and Obsidian batches with undo), tested on a copy of tasks.db: 19 checks, using the real functions from Tracker.py. Desktop export is now logged. Desktop Statistics gained the second row (origins, Gantt bars, Obsidian exports and imports). Web and desktop: Obsidian summary for a date range (Summaries\ folder, and download on the web), 13 checks. Fix found by testing: an import of a changed note no longer blanks LOE, repeats, predecessor or override, because the note does not carry them. Still to build: project-task import and export, Origin and Batch grid filters, and regenerating the Tracking code docs.
- 2026-12-03: Web import built. Data page button Import from Obsidian reads the scope's export folder and the Tracker Inbox. Exported notes are matched by tracker_id and compared with a fingerprint (export_hash) written at export, so an unchanged note is left alone. Changed notes apply; notes whose task also changed in the Tracker since the export are held as conflicts (force: true applies the note). Inbound notes (import: true) create or update tasks, and are marked with imported_on. Each import is one transaction with a backup first, and is listed on the import history page with Undo batch (cancels created tasks, restores changed ones). Tested on database copies: 20 import checks, 2 page checks, 2 inbox checks. Still to build: desktop import, project-task import and export, Origin and Batch grid filters.
- 2026-12-03: Google integration added to the future list as item 11 (Calendar first, read-only; Gmail and Google Docs later). Not started; needs IT approval for the work account.
- 2026-12-03: Hardening (items 1 to 4 of the next-steps list). Unused keys removed from config.json and the Salesforce session ID moved to sf_session.json. config.json saves are atomic. Desktop backups kept at 10 per scope. Test scripts moved to Tracking\tests with run_all.py; all pass.
- 2026-12-04: Typos fixed in items 12 to 15. Statuses set for 12 to 15. Item 12 done: an Ask box in the web header on every page (the main page included), with Back returning to the page asked from. How to Use updated. Tests: test_ai_questions.py 25 of 25 (4 new header and Back checks); run_all.py all pass. Desktop not changed.
- 2026-12-04: Item 13 decided: keep Ollama, so nothing leaves the PC. Item 16 added: Data page clean-up, planned (not built). See the clean-up plan above the ideas section.
- 2026-12-04: Decisions recorded for items 1 to 8 (see "Decisions 2026-12-04"). Google Docs and Gmail dropped for now. No code built for these yet.
- 2026-12-04: Data page reordered and every section collapsed: Obsidian notes, Review with AI, Reports, Export and import (opens after an import), Purge completed data, Backups and files. How to Use updated. Tests: test_pages.py 6 of 6. TrackerWeb.exe rebuilt and in the root (09:12).
- 2026-12-04: Browser check (Playwright, test copy): Data page sections and anchors, the Look-ahead calendar section with two events, /help#external-connections, and the off notice link. No page errors. Last "external pulls" wording replaced. New generated function index: docs\Function index - generated 2026-12-04.md (565 functions); the hand-written Functions files were not rewritten, since no generator exists. TrackerWeb.exe rebuilt to dist\ because the root copy is running; move it once the running copy is closed.
- 2026-12-04: Decisions: desktop saves roll back on failure (built, all_or_nothing wrapper on 17 functions, test_desktop_rollback.py 11 of 11). No WAL mode. No in-app view of tracker_errors.log. Tracker.exe rebuilt into the root at 09:01. Full suite passes.
- 2026-12-04: Review findings fixed: Host and Origin checks on the web app; escalation checks (web and desktop) log errors and keep running; LOE 12 significant digits (both apps); busy-database wait (30 s desktop). Errors are logged to tracker_errors.log. Tests: test_security.py 20 checks. Rebuilt TrackerWeb.exe and Tracker.exe, both in the root (2026-12-04, 08:48 for TrackerWeb).
- 2026-12-04: The "Salesforce is off" notice is now "External connections are off", linking to a new How to Use section, External connections (what is on or off, how to switch Salesforce and the calendar on or off, what you see). Help headings now have anchors (/help#slug). The Look-ahead and Data labels use the same wording. Tests: test_pages.py 5 of 5 (2 new); run_all.py all pass.
- 2026-12-04: Setup guide written at Tracking\SETUP.md (first start, what to install, config keys, Google Calendar link, builds, tests, backups, troubleshooting). Other Google services options added to this plan.
- 2026-12-04: Item 11 Calendar built (option A): tracker_calendar.py reads a private iCal link from config.json (google_calendar > ics_url) with the standard library only. Read-only section under the web Look-ahead chart, cached 15 minutes, link never shown. Single, all-day and repeating events; cancelled and edited instances skipped. How to Use and manual cases O1 to O6 added. Tests: test_calendar.py 23 of 23 (new); run_all.py all pass. Not on the desktop. Note: installing the icalendar package was blocked in this session, so the reader is written without it.
- 2026-12-04: Item 10 confirmed done by you. Item 11 reframed for personal, free use from home; options A to D written up. PAT value replaced with a placeholder in 10 local config files (the token still needs revoking in Azure DevOps).
- 2026-12-04: Item 12 extended to the desktop app: an Ask box on the tracker tab's filter row. Enter or Ask opens the Ask window with the question filled in and answers at once; an empty box opens the window. Desktop How to Use updated. Tests: test_desktop_ai.py 26 of 26 (5 new); run_all.py all pass. Manual cases M14 and M15 added. Desktop layout not yet checked on screen.
- 2026-12-04: Item 12 completed: browser check (Playwright, test copy) of the header at 1400 px and 480 px, and the Ask then Back flow. Manual test cases M1 (updated), M11 to M13 added in docs\Test cases - recent changes.md.
- 2026-12-04: Item 17 built: Purge completed data on the web Data page (preview, typed PURGE, backup first, one transaction, attachment files deleted after commit). Removes closed to-dos and completed project tasks older than the chosen days. How to Use updated. Tests: test_purge.py 23 of 23 (new); run_all.py all pass. Not run on the real database; desktop not changed.
- 2026-12-04: Item 16 built: the Data page is one page with sections (Backups and files, Reports), and collapsible Obsidian notes and Review with AI sections. Import moved up under Backups. The duplicate Ask link is removed (the header box covers it). How to Use updated. Tests: test_pages.py 3 of 3 (1 new); run_all.py all pass. Not yet checked in a browser.
- 2026-12-04: Items 14 and 15 built (AI progress and links). The Ask page now runs the answer in the background and shows each step with seconds taken; sources link to tracker rows and note files; item numbers in answers link. Desktop Ask window shows the same progress and clickable sources. Tests: test_ai_questions.py 35 of 35 (7 new); test_desktop_ai.py 26 of 26.
- 2026-12-04: Item 1 built: in-app reminder banner (web: every page; desktop: above the tracker tab) for to-dos due today or tomorrow and project tasks starting then. Assumption to confirm: project tasks use their start date. Shared rules in tracker_reminders.py. Tests: test_reminders_repeats.py 23 of 23 (with item 2).
- 2026-12-04: Item 2 built: Every 3, 4 and 6 weeks added to the Repeats list in both apps; project tasks now have Repeats (web); repeats count from the day the task was completed (both kinds, both apps). Assumption: N is chosen from the list (3, 4, 6 weeks), not typed. Existing to-do repeats now count from completion, which fixes the known issue.
- 2026-12-04: Item 8 built on the desktop: Purge completed data (preview, typed PURGE, backup first, one change; to-dos with attachments are kept because the desktop does not hold attachment files), and a read-only personal calendar list at the bottom of the Look-ahead window. Shared calendar rows in tracker_calendar.py (web uses them too). Tests: test_desktop_purge.py 22 of 22.

## Notes
Free space for markup and annotations.

## Robustness backlog (final review 2026-12-04)
Built on 2026-12-04 and removed from this list: atomic writes for notes and settings; a damaged tracker_settings.json is kept as .bad; attachment zips in every backup (web and desktop); import takes the title from the note's first heading; the other-scope count is shown on the desktop import result; the web Host and Origin rules (already in place, now tested); escalation errors are logged and retried (already in place); LOE shows full precision (already in place); recurring to-dos repeat from the completion date (already in place); a failed write no longer leaves a temporary file.

Still open:

| # | Item | Why | Size | Status |
|---|---|---|---|---|
| 1 | Remove the old Azure DevOps PAT from `backup\config.json` (and any copy) and revoke it | Finding 1: the PAT is still in that file | Small. You action | Open |
| 2 | Test Purge completed data on a copy of the database before first real use | Not yet tried on the real database | Small. You action | Open |
| 3 | Two apps write one SQLite file with no coordination | A save that fails partway can leave rows uncommitted. Busy timeout is 30 s. Needs one writer or a lock on the file | Large | Open |
| 4 | Long-run test of the escalation and reminder checks | Behaviour over days is untested | Medium | Open |
| 5 | Test a busy database (lock held by the other app) during a save | Behaviour under a lock is not tested | Small | Open |
| 6 | Gmail and Google Docs (item 11 above) | Not started | Medium | Open |
