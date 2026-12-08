---
type: reference
system: Azure DevOps (boards and repos)
last_verified: 2026-12-02
verified_by: code reading (not a live check)
---

# Ref - Azure DevOps

## Organisation
- Organisation: hexagon-si-gpc (https://dev.azure.com/hexagon-si-gpc)
- Source: Dashboard\Daily_Sprint_Dashboard.py:258 (and the same line in most other scripts)

## Authentication
- Personal Access Token (PAT) in each project's config.json, line 2. Value not recorded here.
- Decision: the PAT stays in config.json. See [[00 App Index]].

## Settings per app
- ITERATION_PATH: set in config.json. It selects the sprint. Value not recorded here.
- Team and project names are read from config. Names are not URL-encoded in some places (see Known issues).

## API versions in use
| Version | Where | Source |
|---|---|---|
| 7.0 | Daily_Sprint_Dashboard.py | Dashboard\Daily_Sprint_Dashboard.py:259 |
| 7.1 | Daily_Task_Check.py, Past_Sprint_Review.py | Dashboard\Daily_Task_Check.py:467, Past_Sprint_Review.py:326 |
| 7.1-preview.1 | policy evaluations, PR review | Dashboard\PR_review.py (per review) |

## Endpoints used
- WIQL queries (work item search) via POST
- Work item read (wit/workItems)
- Work item revisions
- Iterations for a team
- Pull requests, policy evaluations, and build status (PR_review.py)

Full list not checked. Confirm before relying on it.

## Reads and writes
- Tests folder: all Azure DevOps calls are reads. Every POST is a WIQL query. No PATCH, PUT, or DELETE found.
- Other apps: not checked for writes in this pass.

## Used by
- [[Conversion - ReviewDashboard]]
- [[Dashboard - Sprint Dashboard App]]
- [[Tracking - Tracker]]
- [[Script runner - Claude Script Runner]] (loads iteration paths)
- [[Tests - Diagnostic scripts]]

## Known issues
- 2026-12-02: About 14 HTTP calls in Daily_Sprint_Dashboard.py have no timeout.
- 2026-12-02: Retry and timeout behaviour differs across copies of the client.
- 2026-12-02: Team and project names not URL-encoded in PR_review.py (names with #, ? or & will break).
- 2026-12-02: Some work item IDs and case IDs are built into queries by string formatting.

## Open questions
- Which boards and projects are in scope for each app?
- Which work item types and states does each report depend on?

## Changelog
- 2026-12-02: Note created from code reading.
