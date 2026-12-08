---
type: plan
project: Build Launcher
app_note: "[[Build Launcher]]"
status: active
last_reviewed: 2026-12-03
---

# Plan - Build Launcher

## Goal
Decide what the Build Launcher is for, then save compilation routines so they run without retyping.

## Current state
Tkinter tool that runs saved build commands in a console window for each project folder. Purpose confirmed from code; whether it replaces any other app is still open.

## Planned changes
| Priority | Change | Why | Needs your input? | Status |
|---|---|---|---|---|
| 1 | Confirm whether it replaces any app | Unknown | Yes | Planned |
| 2 | Save all compilation routines | Future potential changes list ("Build_Launcher") | Yes: which routines | Planned |

The tray icon for launching builds was on this list. It now sits in [[Plan - Tray Launcher]].

## Ideas moved from the master list
- "Build_Launcher (saves all compilation routind)" (item 2 above)

## Review findings to act on
From the code review of 2026-12-03. Details are in the [[Build Launcher]] note.
- A malformed launcher_config.json crashes at startup with no visible error, because the exe is windowed.
- A build in dist\ looks for its config in dist\, not in the project folder.

## Open questions
- Does it replace any other app, such as the Tray Launcher?
- Which compilation routines should it save?

## Changelog
- 2026-12-03: Plan note created. Planned changes and master-list idea moved here from the app note and the master list.

## Notes
Free space for markup and annotations.
