# Starter prompt: Tracker (task and hours tracker)

Paste everything below the line into a new session on the other system, and replace the {PLACEHOLDERS}.

---

I am taking over a personal task and hours tracker called **Tracker**. It has two front ends that share the same local databases: a Tkinter desktop app and a Flask web app on 127.0.0.1:5058. It tracks tasks (urgency, importance, due dates, owners, status, notes, change history), projects with start and end dates and predecessors, a Look-ahead/Gantt view, time entries and timers, attachments, reminders, statistics, and calendar (.ics) output. It can pull Salesforce data through an optional switch. Please read before you change anything.

**Project folder:** {PROJECT_ROOT}\Tracking

**Key files:**
- `Tracker_Web.py` is the web app. Build with `TrackerWeb.spec` to get `TrackerWeb.exe`.
- `Tracker.py` is the desktop app. Build with `Tracker.spec` to get `Tracker.exe`.
- `task_review_json.py` fetches Salesforce data. The apps run it as a subprocess.
- `tracker_settings.json` holds UI state.
- `config.json` holds the PAT and the Salesforce session ID, plus `external_source` ("salesforce" or "none") and `obsidian_folder`. **Never paste these values. Create a blank config on the new system and I will add the values.**
- `tasks.db` and `tasks_personal.db` are the shared databases. Backups are kept in `backup\`. Treat the databases as personal data: do not open them into a chat, export them, or commit them.
- `requirements.txt` lists the packages. `setup_requirements.ps1` checks Python, installs the requirements, and installs Chromium for the Salesforce login (skip with `-SkipChromium`).
- `attachments\` sits beside the app. Backups do not include it, so it must be copied separately.

**Outputs:** the databases and backups (newest 10 kept), JSON and CSV exports, Word summaries, `.ics` calendar files, and Obsidian notes written to `obsidian_folder`. `sf_last_fetch.log` may contain response data.

**Known issues already recorded (verify first):**
1. The desktop and web apps write the same database with no coordination. A save that fails partway can leave uncommitted rows.
2. Web POST routes have no CSRF or Host-header check. It is bound to localhost with no login.
3. The web app's docstring says Salesforce and sites are not in this version, but those routes are live.
4. LOE is formatted to six significant digits, so hours can be displayed wrongly.
5. Recurring tasks are rescheduled from the old due date, not the completion date, so a late completion creates an overdue occurrence.
6. The escalation thread stops silently on unexpected errors.
7. `config.json` is overwritten in place. A crash mid-write could empty it. Make it write to a temp file and rename.
8. `Standalone\Tracker.exe` and the root `Tracker.exe` have the same size. Confirm they are the same build.

**Planned changes (need my input unless noted):**
1. Windows reminders for due tasks and project starts. I need to say when and how to notify.
2. Recurring project tasks. I need to say which repeat rules.
3. Tags on tasks and project tasks. I need the tag names and where they show.
4. AI "copy context" for a task or project. It must leave out CJIS and personal details. I need to choose the fields.
5. Better resizing for a narrow browser side panel (portable machine). I need the narrowest width to support.

**Privacy rule:** nothing from this tracker goes to an outside AI or agent without my explicit approval for each use.

**How I want you to work:**
1. Read `Tracker_Web.py` and the shared database code first. Summarise the schema (tables and key columns) without printing any task content.
2. Confirm or refute each known issue with the file and line.
3. Fix the `config.json` write risk (item 7) and the database-coordination risk (item 1) only after you show me the plan.
4. Test against a copy of the database, never the real one.
5. Never commit the databases, `config.json`, attachments, or logs.

**Start with:** the schema summary and the confirmed/unconfirmed list of known issues. Then tell me what to install on the new system (run `setup_requirements.ps1`) and what config values I must supply.
