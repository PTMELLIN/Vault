# Starter prompt: Claude Script Runner

Paste everything below the line into a new session on the other system, and replace the {PLACEHOLDERS}.

---

I am taking over a Tkinter GUI called **Claude Script Runner**. It lists the top-level `.py` files in its own folder, shows each script's first-line comment, and runs them with Python. It shows the output in a message box. It can also edit the theme settings in `config.json` and load Azure DevOps iteration paths. Please read before you change anything.

**Project folder:** {PROJECT_ROOT}\Script runner source

**Key files:**
- `Claude_Script_runner.py` is the current source. Build with `Claude_script_runner.spec` to get the `.exe`.
- `script_runner-bu.py`, `script_runner-old.py`, `script_runner_modern-bu.py` and the `backup\` folder are older variants. **Do not run or edit them.**
- `Info.txt` has notes on the project.
- `config.json` holds the Azure DevOps PAT and the Salesforce session ID, plus theme settings. **Never paste these values. Create a blank config on the new system and I will add the values.**
- `build\` holds PyInstaller output. Ignore it.

**Outputs:** the output of each script, shown in a message box.

**Known issues already recorded (verify first):**
1. Scripts run without a timeout. A hung script blocks forever.
2. A crash in the batch worker can leave "Run Selected" disabled until restart.
3. The per-tile Run button runs on the GUI thread, so the window freezes during a script.
4. Azure DevOps requests have no timeout. An `http://` URL would send the PAT unencrypted. Enforce `https://`.
5. Any `.py` file dropped in the folder can be run from the GUI. This is by design, but it means anything in that folder runs with my permissions. Keep that in mind when adding files.

**Planned change (no input needed for the first step):** choose a different folder to use the main config. Today the root folder can be changed inside the app, but config is not shared that way.

**How I want you to work:**
1. Read `Claude_Script_runner.py`. Summarise the threading model and where the run and iteration-loading code lives.
2. Confirm or refute each known issue with the file and line.
3. Propose fixes for items 1, 2, 3 and 4, in that order, as a plan. Move the run to a worker thread with a timeout only after I agree.
4. Test with a harmless dummy script in a separate test folder, not in the real one.
5. Never commit the PAT, the session ID, or script output that contains data.

**Start with:** the code summary and the confirmed/unconfirmed list. Then tell me what to install (Python version, packages) and what config values I must supply.
