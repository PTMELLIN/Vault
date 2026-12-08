---
type: plan
project: Tray Launcher
app_note: "[[Launcher - Tray Launcher]]"
status: active
last_reviewed: 2026-12-03
---

# Plan - Tray Launcher

## Goal
Start the dashboard apps from one tray icon, on any machine, without restarting one app by killing another.

## Current state
Windows tray icon that starts the apps in its autostart list. Root path is hard-coded, and the restart logic has a confirmed fault.

## Planned changes
| Priority | Change | Why | Needs your input? | Status |
|---|---|---|---|---|
| 1 | Tray icon for launching builds | Future potential changes list ("Launcher"), and Build Launcher item | Yes: which builds it should start | Planned |
| 2 | Make ROOT relative, not fixed | Needed for a new machine | No | Planned |

## Ideas moved from the master list
- "Launcher (Tray icon for launching)" (item 1 above)

## Review findings to act on
From the code review of 2026-12-03. Details are in the [[Launcher - Tray Launcher]] note.
- stop() kills whatever process listens on the app's port (dashboard_tray.pyw lines 222–229). High priority.
- PORT_HINTS is empty, and its keys do not match the folder names, so the duplicate-port guard never runs.
- A corrupt settings.json is treated as empty and then overwritten on the next save.

## Open questions
- Which builds should the tray icon start? The autostart list is the first answer.

## Changelog
- 2026-12-03: Plan note created. Planned changes and master-list idea moved here from the app note and the master list.

## Notes
Free space for markup and annotations.
