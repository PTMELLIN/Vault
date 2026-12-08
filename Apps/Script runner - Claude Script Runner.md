---
type: app
status: active
folder: Script runner source
entry: Claude_Script_runner.py
build: Claude_script_runner.spec
last_reviewed: 2026-12-02
---

# Script runner - Claude Script Runner

## Purpose
A Tkinter GUI that lists the top-level .py files in its folder, shows each script's first-line comment, and runs them with Python. It can also edit config.json and load Azure DevOps iteration paths.

## How it runs
Run Claude_Script_runner.py, or Claude_script_runner.exe. Change the root folder from inside the app if needed.

## Components
- Claude_Script_runner.py: current source
- Claude_script_runner.spec: PyInstaller build file
- Info.txt: notes on the project
- script_runner-bu.py, script_runner-old.py, script_runner_modern-bu.py: older variants, backups. Do not run them.
- backup\: older copies. build\: PyInstaller output.

## Inputs
- config.json: PAT and session ID (accepted, see [[00 App Index]]), plus theme settings

## Outputs
- Output from each script, shown in a message box

## External systems
- Azure DevOps, to load iteration paths

## Reference
- Code docs: [Overview](file:///C:/Users/pmellin/Desktop/AI/Script%20runner%20source/docs/Overview.md) and [Functions](file:///C:/Users/pmellin/Desktop/AI/Script%20runner%20source/docs/Functions.md)
[[Ref - Azure DevOps]]

## Related apps
- Any .py file in this folder can be run from the GUI, including the variants above.

## Known issues
- 2026-12-02: Scripts run without a timeout. A hung script blocks forever. Confirmed 2026-12-03.
- 2026-12-02: A crash in the batch worker can leave Run Selected disabled until restart. Confirmed 2026-12-03 that the batch worker has no exception handling. The trigger is unverified.
- 2026-12-02: The per-tile Run button runs on the GUI thread, so the window freezes during a script. Confirmed 2026-12-03.
- 2026-12-02: Azure DevOps requests have no timeout. Confirmed 2026-12-03. ORG_URL is never checked for https, so an http:// URL would send the PAT unencrypted (line 773).
- 2026-12-02: Any .py file dropped in the folder can be run from the GUI. Confirmed 2026-12-03 as by design.
- 2026-12-03 (review, high): update_iteration_tail (line 431) corrupts config.json when ITERATION_PATH is empty, and still reports success. Confirmed by reading, not by running.
- 2026-12-03 (review): the PAT is shown in plain text in the editor and stored in config.json. The spec bundles config.json into the exe. Contents of the exe not verified.

## Features
- Lists the top-level .py files in its folder, with each script's first-line comment.
- Runs one script, or a selection of scripts, and shows the output.
- Per-tile Run button.
- Edits config.json theme settings, and loads Azure DevOps iteration paths.
- Root folder can be changed inside the app.

## Planned changes
Moved to [[Plan - Script Runner]] on 2026-12-03. The planned changes, master-list ideas and review findings now live there.

## Changelog
- 2026-12-02: Note created.
- 2026-12-03: Components section added. Note standardised.

## Notes
Free space for markup and annotations.
