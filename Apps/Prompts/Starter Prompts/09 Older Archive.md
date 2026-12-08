# Starter prompt: Older (archive)

Paste everything below the line into a new session on the other system, and replace the {PLACEHOLDERS}.

---

This is my **archive** folder of retired copies and backups. Nothing in it is run. Please treat it as reference only and **do not change, delete, or run anything here** unless I ask you to.

**Project folder:** {PROJECT_ROOT}\Older

**Contents:**
- `Devops information\`: earlier versions of the Devops scripts, including `Capacity_Review.py`, `Conversion_Ticket_Review.py`, `Support_AZDO_Compare.py`, `Task Review.py`, an old `Claude_script_runner.exe`, and some data files (Excel, CSV, JSON, logs).
- `Devops information\backup\`: about 57 older script versions, executables, and state files, including several Daily_* and Claude_* variants.

**What I may ask you to do:**
1. Find which current production file a given archived script was copied from, and say how it differs.
2. Pull a specific function or setting from an old version, so I can compare it with the current code.
3. Suggest which items are safe to delete, with reasons. Do not delete them yourself.

**Rules:**
- Do not run any `.exe` or `.py` here.
- Do not commit anything from this folder. Some of it contains data files that may name people or cases.
- Compare by reading. Quote the file and line for each difference.

**Start with:** a short inventory: the number of distinct scripts, which ones match the current production folders, and which ones look unique. Then ask what you would like to compare.
