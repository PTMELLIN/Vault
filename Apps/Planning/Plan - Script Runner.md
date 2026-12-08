---
type: plan
project: Script Runner
app_note: "[[Script runner - Claude Script Runner]]"
status: active
last_reviewed: 2026-12-03
---

# Plan - Script Runner

## Goal
Make the Script Runner safe to use: scripts that hang or fail do not freeze or disable the window, and config cannot be corrupted.

## Current state
Active GUI that runs the Python scripts in its folder. Several robustness faults are confirmed (see Review findings).

## Planned changes
| Priority | Change | Why | Needs your input? | Status |
|---|---|---|---|---|
| 1 | Choose different folders to use the main config | Future potential changes list | No | Planned |

## Ideas moved from the master list
- "SCRIPT RUNNER: Add ability to look at different directories to use main config" (item 1 above)

## Review findings to act on
From the code review of 2026-12-03. Details are in the [[Script runner - Claude Script Runner]] note.
- update_iteration_tail (line 431) corrupts config.json when ITERATION_PATH is empty, and still reports success. High priority.
- The PAT is shown in plain text in the editor and stored in config.json. The spec bundles config.json into the exe.
- Azure DevOps calls and the tile Run button run on the GUI thread, with no timeout. The window freezes.
- ORG_URL is never checked for https, so the PAT can be sent over plain http.
- A failure in the batch worker leaves Run Selected disabled until restart.

## Open questions
- Should scripts run with a timeout? If so, how long?
- Should the GUI keep running a script that is hung, or stop it?

## Changelog
- 2026-12-03: Plan note created. Planned change and master-list idea moved here from the app note and the master list.

## Notes
Free space for markup and annotations.
