---
type: reference
system: Data dictionary (ERD) for the target database
last_verified: 2026-12-02
verified_by: code reading (not a live check)
---

# Ref - Data dictionary ERD

The Conversion Audit folder holds a data dictionary for the target database. I reviewed these files on 2026-12-02. I did not create them.

## Files
| File | What it holds |
|---|---|
| Conversion Audit\erd_columns.py | Column dictionary: table name, then each column with its type and whether it is nullable. Example table: OCR_NIB_FIELD_METADATA (line 575). |
| Conversion Audit\erd_links.py | Parent and child link tables, the relationships between tables. |
| Conversion Audit\erd_links_pdf.py | Produces a PDF of the links. |
| Conversion Audit\erd_update.py | Installs a new dictionary release. |
| Conversion Audit\schema_delta_live.xlsx | Schema changes between the dictionary and the live database. Not reviewed yet. |

## Attachments
- Put exported PDFs or the ERD image in the Attachments folder, and link them here. None are attached yet.

## Used by
- [[Conversion Audit - DBAudit]] (checks the mapping against the target)

## Known issues
- None recorded for the dictionary itself.

## Open questions
- Is erd_columns.py generated from the live database, or written by hand? If generated, record the command and date.
- How often is the dictionary refreshed?
- What does schema_delta_live.xlsx compare, and when was it last run?

## Changelog
- 2026-12-02: Note created from code reading.
