---
type: app
status: scripts
folder: Tests
entry: various
build:
last_reviewed: 2026-12-02
---

# Tests - Diagnostic scripts

## Purpose
A collection of diagnostic and test scripts, not a packaged app. They cover Azure DevOps capacity reports, Salesforce case diagnostics, dump helpers, and a few one-off fixes.

## How it runs
Each script is run on its own from the command line or an editor.

## Components
- Azure DevOps helpers: azure_devops_capacity_report_vnext.py, dump_*.py, get_fields.py, Daignose.py, Audit_log_Check.py
- Salesforce helpers: salesforce_client.py, SF_TEST.py, SF_discovery.py, SF_project_tasks_by_project.py, SF_trace_resource_chain.py, sf_case_diagnostic.py, Eric_comments.py
- Capacity and tests: Sprint_Time_Capacity_v20.py, test_capacity.py, test_capacity_rebuilt.py
- One-off fix: patch_logged_hours_fix.py

## Inputs
- config.json: PAT and session ID (accepted, see [[00 App Index]])
- Data files: iteration.json, capacity_raw.json, and others

## Outputs
- Console output
- Dump files (for example, dump_capacity.txt)

## External systems
- Azure DevOps and Salesforce, read only. No script here writes to either system.

## Reference
- Code docs: [Overview](file:///C:/Users/pmellin/Desktop/AI/Tests/docs/Overview.md) and [Functions](file:///C:/Users/pmellin/Desktop/AI/Tests/docs/Functions.md)
[[Ref - Azure DevOps]], [[Ref - Salesforce]], [[Ref - Cloud Coach]]

## Related apps
- [[Conversion - ReviewDashboard]]: the production versions of several of these scripts
- [[Dashboard - Sprint Dashboard App]]: production versions of others

## Known issues
- 2026-12-02: test_capacity.py has a syntax error and cannot be imported. Confirmed 2026-12-03 at line 603.
- 2026-12-02: test_capacity.py and test_capacity_rebuilt.py contain no assertions. Confirmed 2026-12-03 for both.
- 2026-12-02: test_capacity.py and test_capacity_rebuilt.py call Azure DevOps when imported. Review 2026-12-03: refuted for test_capacity.py, which cannot be imported. Confirmed for test_capacity_rebuilt.py.
- 2026-12-02: SF_TEST.py has a Salesforce session ID written into the source. Confirmed 2026-12-03 at line 5. The owner has accepted the session-ID handling.
- 2026-12-02: patch_logged_hours_fix.py only prints a string. Confirmed 2026-12-03. Its helpers are undefined within that file (partly confirmed).
- 2026-12-03 (review): no script here writes to Azure DevOps or Salesforce. Confirmed. The only non-WIQL POST is a read batch.
- 2026-12-03 (review): azure_devops_capacity_report_vnext.py line 77 builds a URL with //_apis, and line 159 raises NameError on tasks. Confirmed by reading.
- 2026-12-03 (review): Eric_comments.py line 20 needs a config key that config.json does not have.
- 2026-12-03 (review): the Support_AZDO_Compare.py copy breaks --mode ado and --mode sf at lines 1143 and 1148. build_comparison raises KeyError when one side is empty.

## Features
- Azure DevOps capacity and task reports and their test or dump helpers (dump_*.py, test_capacity*.py).
- Salesforce diagnostics (SF_TEST.py, salesforce_client.py, Eric_comments.py).
- A few one-off fixes (patch_logged_hours_fix.py).
- Sample data files (iteration.json, capacity_raw.json, dump files).

## Planned changes
Moved to [[Plan - Tests]] on 2026-12-03. No changes are agreed yet.

## Changelog
- 2026-12-02: Note created.
- 2026-12-03: Components section added. Note standardised.

## Notes
Free space for markup and annotations.
