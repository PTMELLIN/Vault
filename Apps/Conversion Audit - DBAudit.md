---
type: app
status: active
folder: Conversion Audit
entry: dbaudit_gui.py
build: DBAudit.spec
last_reviewed: 2026-12-02
---

# Conversion Audit - DBAudit

## Purpose
Reconciliation audit between a legacy source (MS SQL, or a CSV/XML folder) and the target database. It checks the mapping workbook against the target, and writes Word and Excel reports with run history. It runs as an independent test: it checks whether source and target match, using the mapping spreadsheet.

## How it runs
Run dbaudit_gui.py from source, or run DBAudit.exe. Pick the mapping workbook, the source and target, and run the audit. Use Check mapping to validate the workbook alone.

## Components
- dbaudit_gui.py: Tkinter GUI
- dbaudit.py: the checks and report writers
- mapping_check.py: validates the mapping workbook against the live target catalog
- dbaudit_snapshot.py: caches catalog snapshots
- dbaudit_history.py: run history and comparisons
- erd_*.py: data dictionaries of parent and child link tables. erd_update.py installs a new dictionary release.
- target_links_export.sql: read-only catalog export
- DBAudit.spec: PyInstaller build file

## Inputs
- Mapping workbook (its Source Filter column is used in source queries)
- audit_config.example.yaml: template for settings
- Database connections. Passwords are kept in memory only.

## Outputs
- Word and Excel reports in the output folder
- Run history in the history folder

## External systems
- MS SQL source and target databases

## Reference
- Code docs: [Overview](file:///C:/Users/pmellin/Desktop/AI/Conversion%20Audit/docs/Overview.md) and [Functions](file:///C:/Users/pmellin/Desktop/AI/Conversion%20Audit/docs/Functions.md)
[[Ref - Databases]], [[Ref - Data dictionary ERD]], [[Ref - Records system OCR]]

## Related apps
- files\ subfolder: an older copy of dbaudit.py and dbaudit_gui.py. Do not use.

## Known issues
- 2026-12-02: The Source Filter text from the workbook is run as SQL on the source database. Read-only use is not enforced. Confirmed 2026-12-03 at dbaudit.py 938–941 and 653–670. The earlier line reference (around 599) was wrong.
- 2026-12-02: Catalog results are keyed by table name only, ignoring schema. Confirmed 2026-12-03: dbaudit_snapshot.py:74. The source lookup also ignores the mapped schema (dbaudit.py 776–782).
- 2026-12-02: Failed database queries are skipped silently, so links can come back as "no link". Confirmed 2026-12-03 at dbaudit.py 1303, 1403, 1455 and 1471.
- 2026-12-02: Check mapping and Debug run on the GUI thread and can write to the same output folder as a running audit. Not re-checked on 2026-12-03.
- 2026-12-02: A failed audit can mask its own error in the history record. Review 2026-12-03: setup and discovery failures never reach the history, and aborted runs carry no reason (dbaudit.py 3142–3149 and 3217–3240). Confirmed.
- 2026-12-03 (review): after the audit has been marked complete, the source check reads a hard-coded "Mappings" sheet with no error handling (dbaudit.py 3041–3049, 3308 and 3325). Confirmed by reading. The pandas error it would raise is unverified.
- 2026-12-02: A URL template typed with a password may be saved in plaintext to the GUI settings file. Review 2026-12-03: refuted for the password field. The URL-template case is unverified.

## Features
- Reconciliation of a legacy source (MS SQL, or a folder of CSV or XML) against the target database.
- Check mapping: validates the mapping workbook against the live target catalog, without a full run.
- Word and Excel reports for each audit, with run history and comparisons between runs.
- Catalog snapshots, so repeat runs do not query the target each time.
- Data dictionary (ERD) link tables, with erd_update.py to install a new release.

## Planned changes
Moved to [[Plan - DB Audit]] on 2026-12-03. The planned changes, master-list ideas and review findings now live there.

## Changelog
- 2026-12-02: Note created. DBAudit.exe rebuilt.
- 2026-12-03: Components section moved up with the standard sections. Note standardised.

## Notes
Free space for markup and annotations.
