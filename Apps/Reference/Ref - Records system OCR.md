---
type: reference
system: Records system (OCR)
last_verified: 2026-12-02
verified_by: code reading (not a live check)
---

# Ref - Records system (OCR)

Confirmed by the owner on 2026-12-02.

**Scope boundary:** The Records application runs elsewhere. The owner builds the tools here to support it. These tools do not connect to CJIS data.

**Records** is the main application. It is a police reporting system. It is called by many names, but is typically called Records. The code refers to it as OCR.

What the apps know about it so far:

## Where OCR appears
- **Database tables.** The ERD data dictionary lists tables with the OCR_ prefix, such as OCR_NIB_FIELD_METADATA. Conversion Audit\erd_columns.py:575. See [[Ref - Data dictionary ERD]].
- **Task names.** Task filters look for tasks whose names contain "OCR" together with "Cutover" or "Workshop". Tracking\task_review_json.py:43-46.
- **Phase name.** The Salesforce task scripts take a phase option, and "OCR" is used as an example value. Older\Devops information\backup\SF_project_tasks_by_project.py:89.

## Apps that touch it
- [[Conversion Audit - DBAudit]] (database tables)
- [[Tracking - Tracker]] (task filters)

## Known issues
- None recorded for this system specifically.

## Open questions
- Database detail for the OCR tables: deferred, not needed for current work.
- Whether the Cutover and Workshop task names are the only ones that matter.

## Changelog
- 2026-12-02: Note created from code reading. Needs your confirmation.
