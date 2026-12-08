---
type: reference
system: Cloud Coach (Salesforce managed package)
last_verified: 2026-12-02
verified_by: code reading (not a live check)
---

# Ref - Cloud Coach

Cloud Coach is a Salesforce add-on (bolt-on). It holds project delivery tasks, timesheets, and PTO for some of the team. The apps read its data. Confirmed by the owner on 2026-12-02.

## Object names
- Objects use the cc__<Object>__c pattern. Examples named in Tests\SF_discovery.py: cc__Project__c, cc__Task__c. These are examples from the script, not confirmed against the org.
- Resource records, resource summaries, and resource requests (for PTO) are used by the Conversion app. Exact object names to confirm.

## Current use
- Listing tasks assigned to individual projects, so the owner can review them and spot issues.

## What the apps rely on
- **Planned hours** = Estimated hours divided by business days in the task. This matches the Cloud Coach Gantt. Conversion\Capacity_Review.py:1481, 2838.
- **Exclude from Load** flag on an assignment. Cloud Coach does not load these, so the apps skip them. Conversion\app.py:445.
- **PTO** is kept as Resource Requests. The Conversion app fetches it after each capacity run. Conversion\app.py:1051. A comment in the same file notes that Resource Summaries also hold PTO (app.py:1193).
- **Phases and icons**: task review logic looks for tasks in a phase where someone is assigned, and for an icon that marks them in Cloud Coach. Conversion\Task_Review.py:416.

## Apps that use it
- [[Conversion - ReviewDashboard]] (capacity, task review, PTO)
- [[Tests - Diagnostic scripts]] (discovery and PTO check scripts)

## Known issues
- 2026-12-02: The "Exclude from Load" rule is applied in one place. Confirm it matches the Cloud Coach setting.
- 2026-12-02: PTO data is in two places (resource requests and resource summaries). Confirm which one is the source of truth.

## Open questions
- Exact object and field names in the org (run the discovery script with --all and record the output in a Scan note).
- Which Cloud Coach views the team uses to plan.

## Changelog
- 2026-12-02: Note created from code reading.
