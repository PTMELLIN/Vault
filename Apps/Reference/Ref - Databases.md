---
type: reference
system: Databases (SQL and local)
last_verified: 2026-12-02
verified_by: code reading (not a live check)
---

# Ref - Databases

## MS SQL (Conversion Audit)
Purpose: an independent test that source and target match, using a mapping spreadsheet. Database detail is deferred and not needed for current work.
- Source: a legacy MS SQL database, or a folder of CSV or XML files.
- Target: the new database. Catalog exported with target_links_export.sql (read-only).
- Connections are set in the DB Audit GUI. Passwords stay in memory only.
- Server and database connections are set up ad hoc for each local environment. They are not recorded in the Vault.
- Used by: [[Conversion Audit - DBAudit]].

## Local SQLite (Tracking)
- tasks.db: the main task database
- tasks_personal.db: personal tasks
- Both the desktop and the web Tracker read and write these files.
- Location: Tracking\ folder. Confirm the exact location.
- Used by: [[Tracking - Tracker]].

## Excel and JSON outputs (not databases)
- Conversion\reports\: Excel snapshots and history.json
- Dashboard\snapshots\ and snapshots_support\: Excel snapshots
- Used by: [[Conversion - ReviewDashboard]], [[Dashboard - Sprint Dashboard App]].

## Known issues
- 2026-12-02: Tracker desktop and web write the same SQLite files with no coordination. A save that fails partway can leave uncommitted rows.
- 2026-12-02: DB Audit's catalog results ignore schema, so same-named tables in different schemas can merge. See [[Conversion Audit - DBAudit]].

## Open questions
- Whether the SQLite files are backed up.

## Changelog
- 2026-12-02: Note created from code reading.
