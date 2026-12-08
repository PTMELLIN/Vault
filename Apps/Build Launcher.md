---
type: app
status: unknown
folder: Build_Launcher
entry: BuildLauncher.exe (source: build_launcher.py)
build: BuildLauncher.spec
last_reviewed: 2026-12-03
---

# Build Launcher

## Purpose
Sets a base folder, lists its subfolders, and runs saved build commands (for example "Build EXE" or "Run Web") in a new console window opened at the selected subfolder. Each project can have several named commands. Confirmed from code reading on 2026-12-03. Whether it replaces any other app is still to confirm.

## How it runs
BuildLauncher.exe, or run build_launcher.py. Settings are in launcher_config.json, kept next to the script or exe.

## Components
- build_launcher.py: Tkinter source
- BuildLauncher.spec: PyInstaller build file
- build\ and dist\: PyInstaller output, not source

## Inputs
- launcher_config.json: keys base, commands and hidden

## Outputs
- Commands open in new console windows.
- No log file is recorded. The old note listed _launcher_logs\; that is not confirmed for this app.

## External systems
None recorded.

## Reference
- Code docs: [Overview](file:///C:/Users/pmellin/Desktop/AI/Build_Launcher/docs/Overview.md) and [Functions](file:///C:/Users/pmellin/Desktop/AI/Build_Launcher/docs/Functions.md)
None recorded.

## Related apps
- [[Launcher - Tray Launcher]]: a separate tool. Confirm whether the two overlap.

## Known issues
- 2026-12-03 (review): a malformed launcher_config.json crashes at startup with no visible error, because the exe is windowed. Confirmed by reading.
- 2026-12-03 (review): a build in dist\ looks for its config in dist\, not in the project folder. Confirmed by reading.
- 2026-12-03: Machine-specific paths in launcher_config.json have not been checked.

## Features
- Lists the subfolders of a base folder.
- Saved named commands per project.
- Folders can be hidden from the list in Settings.
- Edits to labels and commands save as you type.

## Planned changes
Moved to [[Plan - Build Launcher]] on 2026-12-03. The planned changes, master-list ideas and review findings now live there. The tray icon item now sits in [[Plan - Tray Launcher]].

## Changelog
- 2026-12-02: Note created. Found in scan. BuildLauncher.exe built 2026-12-01.
- 2026-12-03: Purpose filled in from code reading. Note standardised.

## Notes
Free space for markup and annotations.
