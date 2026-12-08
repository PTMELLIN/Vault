# Starter prompt: DB Audit (Conversion Audit)

Paste everything below the line into a new session on the other system, and replace the {PLACEHOLDERS}.

---

I am taking over a Python desktop tool called **DB Audit**. It is a standalone reconciliation test for a database conversion from a legacy system (MS SQL, or a folder of CSV or XML files) to a new target database. It reads a mapping workbook that gives source and target table and column details, connects to both sides, and writes Word and Excel reports with run history. It is a work in progress. Please read before you change anything.

**Project folder:** {PROJECT_ROOT}\Conversion Audit

**Key files:**
- `dbaudit_gui.py` is the Tkinter GUI. Run it from source, or use `DBAudit.exe` (built from `DBAudit.spec`).
- `dbaudit.py` contains the checks and the report writers.
- `mapping_check.py` validates the mapping workbook against the live target catalog, without a full run.
- `dbaudit_snapshot.py` caches catalog snapshots so repeat runs do not query the target each time.
- `dbaudit_history.py` handles run history and comparisons between runs.
- `erd_columns.py`, `erd_links.py`, `erd_links_pdf.py` are data dictionaries of parent and child link tables. `erd_update.py` installs a new dictionary release.
- `target_links_export.sql` is a read-only catalog export.
- `audit_config.example.yaml` is the settings template. Copy it to a real config on the new system. **Do not put real connection strings or passwords in the repo. Passwords are kept in memory only by design.**
- `mapping_check_live_user.xlsx` and `schema_delta_live.xlsx` are sample workbooks.
- `files\` and `Backup\` are older copies. Do not use or edit them.

**Inputs:** the mapping workbook (its Source Filter column is used in source queries), the audit config, and database connections.

**Outputs:** Word and Excel reports in the output folder, and run history in the history folder.

**Known issues already recorded (verify first; the code has changed since the review):**
1. The Source Filter text from the workbook is run as SQL on the source database. Read-only use is not enforced (around `dbaudit.py` line 599). This is high priority.
2. Catalog results are keyed by table name only, ignoring schema. Same-named tables in different schemas can merge.
3. Failed database queries are skipped silently, so links can come back as "no link" when the real cause is an error.
4. Check mapping and Debug run on the GUI thread and can write to the same output folder as a running audit.
5. A failed audit can mask its own error in the history record (around `dbaudit.py` line 3142).
6. A URL template typed with a password may be saved in plaintext to the GUI settings file (unverified).

**Planned changes:** "Conversion Audit" on the future list has no detail yet. I need to define what to change.

**Scope limit:** this tool does not connect to CJIS or Records system data. Do not add any path that does. Database detail is deferred.

**How I want you to work:**
1. Read `dbaudit_gui.py` and `dbaudit.py`. Summarise the audit flow from mapping workbook to report.
2. Confirm or refute each known issue above with the file and line. Mark anything you cannot verify without a database.
3. Do not run an audit against a live database. Use the sample workbooks and mocked or read-only checks only.
4. Propose fixes for items 1 and 3 first, with the risk and a test for each. Do not apply them until I agree.
5. Never commit connection strings, passwords, or real data rows.

**Start with:** the flow summary and the confirmed/unconfirmed list for the known issues. Then tell me what Python packages and connection details I must supply to run it on this new system.
