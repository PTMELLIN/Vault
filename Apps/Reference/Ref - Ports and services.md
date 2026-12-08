---
type: reference
system: local services
last_verified: 2026-12-02
verified_by: code reading (not a live scan)
---

# Ref - Ports and services

Local ports that the apps open. Each entry names the source, so it can be checked again after a change.

| Port | Bound to | App | Default behaviour | Source |
|---|---|---|---|---|
| 5057 | 127.0.0.1 | [[Conversion - ReviewDashboard]] | First port tried. Overridden by the DASH_PORT environment variable. Next free port used if taken. | Conversion\app.py:41, 3575 |
| 5057 | 127.0.0.1 | [[Dashboard - Sprint Dashboard App]] | First port tried. Next free port used if taken. | Dashboard\Sprint_Dashboard_App.py:37, 1806 |
| 5058 | 127.0.0.1 | [[Tracking - Tracker]] (web) | First port tried. Next free port used if taken. Opens the browser unless --no-browser is given. | Tracking\Tracker_Web.py:72, 4018 |

## Notes
- Two apps default to 5057. Whichever starts second takes the next free port, so the page address can change. This is unconfirmed until a live scan is done. See [[Scan - Port references in code 2026-12-02]].
- The desktop Tracker (Tkinter), DB Audit (Tkinter), and Script runner (Tkinter) open no network port.
- All three local web apps bind to 127.0.0.1 only. None has a login.

## Outbound connections
- HTTPS to Azure DevOps: https://dev.azure.com/hexagon-si-gpc. See [[Ref - Azure DevOps]].
- HTTPS to Salesforce: intergraph.my.salesforce.com. See [[Ref - Salesforce]].
- MS SQL connections for DB Audit. See [[Ref - Databases]].

## Open questions
- Confirm which port each app actually listens on while it is running (live scan).
- Confirm whether the SSO login step in the browser uses any other local port.

## Changelog
- 2026-12-02: Note created from code reading.
