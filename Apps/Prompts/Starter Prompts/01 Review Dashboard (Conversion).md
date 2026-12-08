# Starter prompt: Review Dashboard (Conversion)

Paste everything below the line into a new session on the other system, and replace the {PLACEHOLDERS}.

---

I am taking over a local Python project called **Review Dashboard**. Please get me started. Read before you change anything.

**What it is:** A local Flask-style dashboard that runs four report scripts (Task Review, Capacity Review, Conversion Ticket Review, Support AZDO Compare) and shows the results in a browser on localhost. It is used for project health, issue and resolution tracking, and one-to-one reviews with each team member. It keeps timestamped Excel snapshots of every run plus a run history.

**Project folder:** {PROJECT_ROOT}\Conversion

**Key files:**
- `app.py` is the entry point (web server and scheduler). Run it from source, or build with `ReviewDashboard.spec`.
- `Task_Review.py`, `Capacity_Review.py`, `Conversion_Ticket_Review.py`, `Support_AZDO_Compare.py` are the report scripts.
- `pto_bau.py`, `pto_check.py`, `pto_links.py`, `pto_trace.py` are Salesforce debugging scripts that import `Capacity_Review.py`.
- `test_dashboard.py` is the test file.
- `config.json` holds the Azure DevOps PAT, the Salesforce session ID, and `ITERATION_PATH`. **Do not paste these values into this chat or into any export. Create a new config.json on the new system with placeholders, and I will fill in the real values myself.**
- `adjustments.json`, `display_options.json`, `run_times.json` are settings and state.
- `reports\` holds the output snapshots, and `reports\history.json` holds run history.
- `backup\` holds older copies. Do not edit it.

**External systems:** Azure DevOps (REST API, organisation {ADO_ORG}), Salesforce (browser SSO login; session read from the browser; PTO fetched after the Capacity report), and Cloud Coach (a bolt-on in the same Salesforce org, namespace `cc__`). Local port: 5057.

**Known issues already recorded (verify before acting, the code may have changed since):**
1. The status match in `app.py` may drop "Incomplete" tasks from Needs Review.
2. The SSO login wait checks the cookie with `document.cookie`. If the cookie is HttpOnly, the wait always times out after 240 s.
3. Local web routes have no CSRF check. It is bound to localhost only.
4. Port 5057 is also used by the Sprint Dashboard app. They must not run together.
5. Diagnostic code with a named person and fixed dates runs on every PTO fetch (around `app.py` lines 1302 and 1345). Stale and debug-only.

**Planned changes (need my input before building):**
- Better meeting planning: show expected versus actual done. I have not yet defined "expected".
- Confirm whether "Conversion Case Review" is part of this app.

**How I want you to work:**
1. First, read `app.py` and list the report schedule, the routes, and where config is loaded. Note any relative-path assumptions (config is opened by relative path in some apps).
2. Give me a short summary of how the app runs end to end, and what you could not confirm from the code.
3. Do not change behaviour yet. For any fix, tell me the file and line, the risk, and how you would test it.
4. Never commit secrets (PAT, session ID, passwords). Keep config out of git and out of exports.
5. Ask me before any change that touches the planned items above.

**Start with:** the summary in step 2, then tell me what you need from me to run the app on this new system (Python version, packages, the config values I must supply).
