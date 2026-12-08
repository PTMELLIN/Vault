# Starter prompts for each project

One prompt per project folder under `Desktop\AI`. Use them to start work on the same project on another system.

## How to use
1. Open the prompt file for the project.
2. Copy everything below the `---` line.
3. Replace `{PROJECT_ROOT}`, `{ADO_ORG}`, `{SF_INSTANCE}` and any other `{PLACEHOLDER}` with your own values.
4. Paste it into a new session on the other system, and attach or paste the source files you want reviewed.

## Rules that apply to every prompt
- The prompts never include the PAT, the Salesforce session ID, passwords, or connection strings. Each project's `config.json` must be recreated on the new system with your own values.
- Copy the code, not the databases, attachments, or report data. The Tracker databases and the archive data files hold personal or case data.
- Nothing from the CJIS or Records system goes into any prompt.

## Index
| # | Prompt | Folder | Entry point |
|---|---|---|---|
| 01 | [Review Dashboard](01%20Review%20Dashboard%20(Conversion).md) | Conversion | app.py |
| 02 | [DB Audit](02%20DB%20Audit%20(Conversion%20Audit).md) | Conversion Audit | dbaudit_gui.py |
| 03 | [Sprint Dashboard](03%20Sprint%20Dashboard.md) | Dashboard | Sprint_Dashboard_App.py |
| 04 | [Tracker](04%20Tracker%20(Tracking).md) | Tracking | Tracker.py, Tracker_Web.py |
| 05 | [Claude Script Runner](05%20Script%20Runner%20(Claude%20Script%20Runner).md) | Script runner source | Claude_Script_runner.py |
| 06 | [Build Launcher](06%20Build%20Launcher.md) | Build_Launcher | build_launcher.py |
| 07 | [Tray Launcher](07%20Tray%20Launcher%20(Launcher).md) | Launcher | dashboard_tray.pyw |
| 08 | [Tests (diagnostic scripts)](08%20Tests%20-%20Diagnostic%20Scripts.md) | Tests | various |
| 09 | [Older (archive)](09%20Older%20Archive.md) | Older | none (reference only) |

Not given their own prompt: `Vault` (the Obsidian notes, which hold the project notes these prompts were built from), `_launcher_logs` (logs), and the loose files in the root (`PR review.py`, `Z-ADO_Report_base.py`, `Sample prompt.txt`). The root `Sample prompt.txt` is a request for a PR-check script and can be turned into its own prompt if you want one.
