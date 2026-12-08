---
type: reference
system: Salesforce (Intergraph org)
last_verified: 2026-12-02
verified_by: code reading (not a live check)
---

# Ref - Salesforce

The main Salesforce application is used for customer issue tracking (cases). Cloud Coach is a bolt-on in the same org. Confirmed by the owner on 2026-12-02.

## Instance
- Host: intergraph.my.salesforce.com
- Source: Tests\SF_TEST.py:5 (corrected 2026-12-03 from line 6)

## Authentication
- Browser SSO login. The scripts open a browser, wait for the login, and read the session ID from the browser.
- The session ID is stored in each project's config.json, line 12, and refreshed by the scripts at login (Conversion\Capacity_Review.py:155, Dashboard\Support_AZDO_Compare.py:530). Value not recorded here.
- Decision: the session ID stays in config.json. See [[00 App Index]].
- Known issue: the login wait checks document.cookie for "sid=". If the cookie is HttpOnly the check can never succeed, so the wait times out after 240 seconds. Unverified (depends on the cookie flag).

## Used by
| App | What it reads | Source |
|---|---|---|
| [[Conversion - ReviewDashboard]] | PTO after capacity runs (Cloud Coach); task queries; case comparison | Conversion\app.py, Task_Review.py |
| [[Tracking - Tracker]] | Salesforce task data via task_review_json.py | Tracking\task_review_json.py |
| [[Dashboard - Sprint Dashboard App]] | Support case data for the Azure DevOps comparison | Dashboard\Support_AZDO_Compare.py |
| [[Tests - Diagnostic scripts]] | Object discovery, case diagnostics, task reports | Tests\SF_*.py |

## Objects and fields
- Cloud Coach objects use the cc__ namespace. See [[Ref - Cloud Coach]].
- Standard objects used: Cases (case number matched in Support comparison). Field names not listed here yet.

## Reads and writes
- Tests folder: read-only queries per review.
- Other apps: not fully checked for writes.

## Known issues
- 2026-12-02: SSO cookie check may never succeed (see above). Unverified.
- 2026-12-02: Case numbers matched by substring in some places. A short key can match a longer reference.
- 2026-12-02: Diagnostic code with a named person and fixed dates runs on every PTO fetch in the Conversion app (app.py around lines 1302 and 1345). Stale and debug-only.

## Open questions
- Full list of objects and fields each app uses.
- Whether the session ID can be read without a browser login.

## Changelog
- 2026-12-02: Note created from code reading.
