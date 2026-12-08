# Starter prompt: Tests (diagnostic scripts)

Paste everything below the line into a new session on the other system, and replace the {PLACEHOLDERS}.

---

I am taking over a folder of **diagnostic and test scripts**. It is not a packaged app. The scripts cover Azure DevOps capacity and task reports, Salesforce case diagnostics, dump helpers, and a few one-off fixes. Each script is run on its own from the command line or an editor. Please read before you change anything.

**Project folder:** {PROJECT_ROOT}\Tests

**Key files:**
- Azure DevOps helpers: `azure_devops_capacity_report_vnext.py`, `dump_capacity.py`, `dump_iteration.py`, `dump_revisions.py`, `dump_tasks.py`, `dump_diags.py`, `get_fields.py`, `Daignose.py`, `Audit_log_Check.py`.
- Salesforce helpers: `salesforce_client.py`, `SF_TEST.py`, `SF_discovery.py`, `SF_project_tasks_by_project.py`, `SF_trace_resource_chain.py`, `sf_case_diagnostic.py`, `Eric_comments.py`.
- Capacity and tests: `Sprint_Time_Capacity_v20.py`, `test_capacity.py`, `test_capacity_rebuilt.py`.
- One-off fix: `patch_logged_hours_fix.py`.
- Sample data: `iteration.json`, `capacity_raw.json`, `dump_capacity.txt`, `Cloud Coach items in SF.txt`, `SF_Header_block.txt`.
- `config.json` holds the PAT and the Salesforce session ID. **Never paste these values. Also, `devops token.txt` and `SF_TEST.py` contain credentials or a session ID. Do not read them into a chat, and do not commit them.**

**External systems:** Azure DevOps (organisation {ADO_ORG}) and Salesforce ({SF_INSTANCE}). Per the notes, no script here writes to either system. Please check this yourself and tell me if you find a write call.

**Known issues already recorded:**
1. `test_capacity.py` has a syntax error and cannot be imported.
2. `test_capacity.py` and `test_capacity_rebuilt.py` contain no assertions, and they call Azure DevOps when imported.
3. `patch_logged_hours_fix.py` only prints a string, and it uses helpers that are not defined.
4. `SF_TEST.py` has a Salesforce session ID written into the source. I have accepted this for now, but it should move to config.

**Production versions:** several of these scripts are the production versions of code now in `Conversion\` and `Dashboard\`. Do not copy changes from here back into production without asking me.

**How I want you to work:**
1. List each script with one line on what it does and whether it calls Azure DevOps or Salesforce.
2. Confirm the read-only claim by searching for write methods (PATCH, PUT, DELETE, POST that is not a WIQL query).
3. Fix the syntax error in `test_capacity.py` only after you show me the change.
4. Never run a script that calls an external system until I confirm which environment and which credentials it uses.

**Start with:** the script list and the read-only check. Then tell me which scripts I want to keep, and which should be deleted or moved to the archive (do not delete anything without my approval).
