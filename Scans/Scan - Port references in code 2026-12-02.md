---
type: scan
date: 2026-12-02
method: search of source code for port and bind settings (not a live scan)
result: 3 local web ports found in code
---

# Scan - Port references in code 2026-12-02

## Method
Searched the live .py files (backup and build folders excluded) for:
- bind and listen calls
- app.run calls
- port constants and environment overrides

This shows what the code is set up to use. It does not show what is actually listening when the apps run.

## Results
| Port | Found in | Notes |
|---|---|---|
| 5057 | Conversion\app.py:41, 3575 | Environment override DASH_PORT |
| 5057 | Dashboard\Sprint_Dashboard_App.py:37, 1806 | Same default as above |
| 5058 | Tracking\Tracker_Web.py:72, 4018 | |

Older copies in Older\Devops information\backup\Sprint_Dashboard_App.py also use 5057.

## Not checked
- Live listening ports. Run this in PowerShell while each app is running, then record the output in a new Scan note:

```powershell
netstat -ano | Select-String ":505[0-9]\s"
```

- Outbound connections. Run this while an app is running:

```powershell
Get-NetTCPConnection -State Established | Where-Object { $_.RemotePort -eq 443 } | Select-Object -First 20 OwningProcess, RemoteAddress
```

## Follow-up
- Compare the live results with [[Ref - Ports and services]]. Update that note if they differ.
- Confirm which app takes 5057 when both are started.

## Changelog
- 2026-12-02: Scan recorded from code search.
