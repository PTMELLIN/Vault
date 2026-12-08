---
type: prompts
created: 2026-12-02
---

# Prompts - Project context

Ready-to-paste prompts for reviewing exported data. Each section gives the project context, the data to export, and a prompt. Replace the {PLACEHOLDERS} before sending.

## Rules for every prompt
- Do not include PATs, session IDs, passwords, or connection strings in an export or a prompt.
- Do not include CJIS data or individual police records. Describe patterns, counts, and status, not people or case details.
- Ask for findings with the evidence (row or field name), and say what is uncertain.

---

## 1. Review Dashboard (Conversion)

**Context:** A local dashboard that runs four reports (Task Review, Capacity Review, Conversion Ticket Review, Support AZDO Compare). It pulls Azure DevOps tasks, Salesforce tickets, and Cloud Coach tasks and PTO. It is used for project health, issues and resolution tracking, and one-to-one reviews with each person on the conversion team.

**Export:** Excel snapshot from `Conversion\reports\` (for example, a Task Review or Capacity Review workbook), or the matching sheet exported to CSV. Note the report name and date.

**Prompt:**
```
Context: I run a conversion team. The data is a {REPORT_NAME} export from my Review Dashboard, dated {DATE}. It lists tasks from Azure DevOps and Cloud Coach by project and person. Cloud Coach holds project delivery tasks, timesheets, and PTO. Salesforce holds customer issue tickets.

Data: {PASTE OR ATTACH EXPORT}

Please:
1. Summarise project health by project: open tasks, overdue tasks, tasks with no estimate, and tasks with no assignee.
2. List tasks that look out of place for their phase or status, with the row reference.
3. Flag any person whose load or overdue count is much higher than the team's. Give the numbers, not conclusions about the person.
4. Note any data quality problems, such as blank fields, duplicate IDs, or dates out of order.
5. Say what you could not determine from this export.
```

---

## 2. DB Audit (Conversion Audit)

**Context:** A standalone tool that independently tests a conversion from a legacy system to the new RMS. The team builds a mapping spreadsheet with source and target details. The tool reads that spreadsheet and both systems, then reports on matches. It is a work in progress.

**Export:** The audit report (Excel or the run-history summary). Do not export the source data rows.

**Prompt:**
```
Context: I am checking a database conversion. A mapping spreadsheet lists each source table, target table, and column mapping. An audit tool compares the source and target and reports matches and mismatches. The data is the audit report from {RUN_DATE}.

Data: {PASTE OR ATTACH SUMMARY}

Please:
1. Count the matches, mismatches, and items with no link, by table.
2. List mismatches with the source and target names, the rule that failed, and the row reference.
3. Find patterns, such as one table or column type failing many times.
4. Point out anything that looks like a tool problem rather than a data problem, such as missing links or zero rows where data is expected.
5. Suggest up to three checks to add to the mapping. Do not change the mapping yourself.
```

---

## 3. Sprint Dashboard (NIBRS development team)

**Context:** A local app for reviewing the NIBRS development team. It reads Azure DevOps sprint data and Salesforce ticket data. It reports on capacity, carry-over, time-log compliance, pull requests, and task tracking. Output is an Excel workbook with snapshots and HTML pages.

**Export:** The sprint manager report workbook, or a snapshot from `Dashboard\snapshots\`. Include the sprint name and date.

**Prompt:**
```
Context: I manage a development team working in sprints in Azure DevOps. The data is the sprint report for {SPRINT_NAME} from {DATE}. It includes capacity, carry-over items, time-log compliance, and pull request status.

Data: {PASTE OR ATTACH EXPORT}

Please:
1. Summarise the sprint: planned versus completed work, carry-over count, and capacity used.
2. List carry-over items with their age in sprints and any blocking reason noted.
3. Summarise time-log compliance by person as counts and percentages, not as judgements.
4. List pull requests that have been open longest, with the age and status.
5. Note any figures that look inconsistent, such as totals that do not add up, or items counted in two sections.
```

---

## 4. Tracker (task and hours tracker)

**Context:** A personal task and hours tracker with a desktop app and a local web app. Both use the same local task databases. It tracks tasks, due dates, recurring tasks, escalations, and logged hours. Some tasks come from Salesforce.

**Export:** A CSV of tasks or hours from the tracker, with the date range. Remove any personal notes you don't want shared.

**Prompt:**
```
Context: I use a personal task and hours tracker. Tasks have a due date, status, and estimated and logged hours. Some tasks are recurring, and some come from Salesforce.

Data: {PASTE OR ATTACH EXPORT}, covering {DATE_RANGE}.

Please:
1. List overdue tasks, oldest first, with how many days overdue.
2. Compare estimated and logged hours by task and by week. Flag large gaps.
3. Find recurring tasks that were completed late, and show the gap in days.
4. Suggest which tasks look like duplicates or should be merged.
5. Note any rows with missing dates, hours, or status.
```

---

## 5. Script runner (Claude Script Runner)

**Context:** A GUI that lists the Python scripts in its folder and runs them. It also edits config and loads Azure DevOps iteration paths. It is a tool, not a report, so exports are usually run logs.

**Export:** The output of a script run, copied from the message box or saved to a text file.

**Prompt:**
```
Context: I ran {SCRIPT_NAME} from my script runner on {DATE}. Below is the output.

Data: {PASTE OUTPUT}

Please:
1. Say whether the run succeeded, and quote the line that shows it.
2. List any errors or warnings, with the line and the likely cause.
3. Say whether the output shows any data problem I should check, and what it is.
```

---

## 6. Build Launcher

**Context:** Not yet described. Its purpose is not recorded in the Vault. Add the purpose here before using it.

**Prompt:**
```
Context: {ONE-LINE PURPOSE, TO BE ADDED}

Data: {PASTE OR ATTACH EXPORT}

Please summarise what the data shows and list anything that needs my attention.
```

---

## Not included
- **Tests**: diagnostic scripts, not reports. Use the output prompt in section 5.
- **Older**: retired. Do not export from it.
- **Records (OCR)**: runs elsewhere, and these prompts must not include its data.
- **Cloud Coach and Salesforce**: used through the apps above, so there is no separate prompt.

## Changelog
- 2026-12-02: Document created from the Vault notes.
