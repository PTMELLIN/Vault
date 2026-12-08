---
type: app
status: unknown
folder: Launcher
entry: dashboard_tray.pyw
build:
last_reviewed: 2026-12-03
---

# Launcher - Tray Launcher

## Purpose
A Windows system-tray icon that starts the dashboard apps from one place. It starts the apps listed in its autostart setting, finds each app's port, and can open an app in the browser. Confirmed from code reading on 2026-12-03. Whether it should start the Build Launcher or other builds is still to confirm.

## How it runs
Run dashboard_tray.pyw. It runs with no console window. Autostart list is in _launcher_logs\settings.json.

## Components
- dashboard_tray.pyw: the whole app. Uses pystray and Pillow for the tray icon.

## Inputs
- _launcher_logs\settings.json: key autostart, a list of .exe paths relative to the root
- PORT_HINTS in the script: optional fixed port per subfolder name

## Outputs
- _launcher_logs\: per-app logs, which may contain app output

## External systems
None.

## Reference
- Code docs: [Overview](file:///C:/Users/pmellin/Desktop/AI/Launcher/docs/Overview.md) and [Functions](file:///C:/Users/pmellin/Desktop/AI/Launcher/docs/Functions.md)
None recorded.

## Related apps
- [[Conversion - ReviewDashboard]], [[Dashboard - Sprint Dashboard App]], [[Tracking - Tracker]]: the apps it autostarts
- [[Build Launcher]]: a separate tool. Confirm whether the two overlap.

## Known issues
- 2026-12-03: ROOT is hard-coded to a fixed Windows path. Must change or become relative on a new machine. Confirmed.
- 2026-12-03 (review, high): stop() kills whatever process is listening on the app's port (dashboard_tray.pyw lines 222–229). Restarting one app can kill another. Confirmed by reading.
- 2026-12-03 (review): PORT_HINTS is empty, and its example keys (conversion, sprint) do not match the folder names (Conversion, Dashboard). The duplicate-port guard therefore never runs. Confirmed by reading.
- 2026-12-03 (review): load_settings treats a corrupt settings.json as empty, and the next save overwrites it. Confirmed by reading.
- 2026-12-03: Port 5057 is shared with the Review Dashboard. Review 2026-12-03: the Sprint Dashboard falls back to 5058 and 5059, so the clash is not current. Check the launcher only if the port layout changes.
- 2026-12-03: Confirm that a rebuilt .exe in a different folder is still picked up. Not yet checked.

## Features
- Tray icon with start of the autostart apps.
- Port discovery from PORT_HINTS, or from each app's startup output.
- Logs per app in _launcher_logs\.

## Planned changes
Moved to [[Plan - Tray Launcher]] on 2026-12-03. The planned changes, master-list ideas and review findings now live there.

## Changelog
- 2026-12-03: Note created from code reading.

## Notes
Free space for markup and annotations.
