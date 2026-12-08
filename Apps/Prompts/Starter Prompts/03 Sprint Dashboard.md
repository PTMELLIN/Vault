# Starter prompt: Sprint Dashboard

Paste everything below the line into a new session on the other system, and replace the {PLACEHOLDERS}.

---

I am taking over a Python app called **Sprint Dashboard**. It is a local Flask app for reviewing a development team that works in sprints. It runs sprint and PR reports on a schedule and on demand, keeps Excel snapshots, and shows the results as HTML pages on localhost. Please read before you change anything.

**Project folder:** {PROJECT_ROOT}\Dashboard

**Entry point:** `Sprint_Dashboard_App.py` (served on 127.0.0.1:5057). Build with `Sprint_Dashboard_App.spec` to get the `.exe`.

**Report scripts it runs:**
- `Daily_Sprint_Dashboard.py`: sprint manager report (capacity, carry-over, time-log compliance, Teams paste comparison).
- `Daily_Task_Check.py`: daily task hygiene.
- `Past_Sprint_Review.py`: historical sprint metrics.
- `PR_review.py`: PR build validation.
- `Support_AZDO_Compare.py`: Azure DevOps and Salesforce reconciliation.

**Other files:**
- `config.json` holds the Azure DevOps PAT and the Salesforce session ID, plus settings. **Never paste these values into a chat or an export. Set up a blank config on the new system, and I will add the real values.**
- `run_times.json` stores run durations used for estimates.
- `*.xlsx` files are the workbooks and snapshots. `*.log` files are run logs.
- `backup\` is an older copy. Do not edit it.

**External systems:** Azure DevOps (organisation {ADO_ORG}, REST API) and Salesforce (browser login; the session is read from the browser).

**Known issues already recorded (verify first; some files changed after the review):**
1. `Daily_Sprint_Dashboard.py` has about 14 HTTP calls with no timeout. A stalled call can hang a run.
2. Some failed history fetches are skipped silently, so carry-over and "at start" counts can come out low with no flag.
3. The Azure DevOps API version differs between files (7.0 and 7.1). The client is copied into three files with different retry and timeout settings.
4. The US daylight-saving logic is copied in two files, and one copy ignores its config setting.
5. `config.json` is opened by relative path, so it only works if the app changes to its own folder first.
6. Port 5057 is also used by the Review Dashboard app. They must not run together.

**Planned changes (need my input before building):**
1. Grids: allow multiple filters and sorts in one step (today it is one at a time). No input needed; this is the first thing to do.
2. Look for completed tasks and stories that have a fix summary. I need to say which fields hold it.
3. Changes to Past Sprint Review, PR Review, Daily Task Check, and Support AZDO Compare. I have not described them yet.
4. "SCHEDULE_REVIEW" and "SF_CC_PROJECT TASKS" on the future list. I have not confirmed which script each one means.

**How I want you to work:**
1. Read `Sprint_Dashboard_App.py` first, then the scheduler and the routes. Summarise how a run starts, what it writes, and where it serves pages.
2. Confirm or refute each known issue with the file and line.
3. Suggest one shared Azure DevOps client with a single API version and timeouts, but do not change the files yet. Show me the plan first.
4. Use an isolated test or dry run where you can. Do not write to Azure DevOps.
5. Never commit the PAT, the session ID, or report data that names people.

**Start with:** the run-flow summary and the list of confirmed and unconfirmed known issues. Then list what I must supply on the new system (Python version, packages, config values).
