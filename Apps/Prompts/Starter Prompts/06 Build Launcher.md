# Starter prompt: Build Launcher

Paste everything below the line into a new session on the other system, and replace the {PLACEHOLDERS}.

---

I am taking over a small Tkinter tool called **Build Launcher**. From the code, it sets a base folder, lists its subfolders, and runs saved build commands (for example "Build EXE" or "Run Web") in a new console window opened at the chosen subfolder. Each project can have several named commands. Folders can be hidden from the list in Settings. Edits to labels and commands save as you type.

**My own notes on this are incomplete.** The purpose is not yet confirmed, and I have not said whether it replaces any other app. Please confirm the purpose from the code before assuming anything.

**Project folder:** {PROJECT_ROOT}\Build_Launcher

**Key files:**
- `build_launcher.py` is the source. Build with `BuildLauncher.spec` to get `BuildLauncher.exe`. The `dist\` and `build\` folders are PyInstaller output.
- `launcher_config.json` holds three keys: `base` (the base folder), `commands` (the saved commands per project), and `hidden` (folders hidden from the list). The config is read from the same folder as the script or the `.exe`.

**Outputs:** commands run in new console windows. The tool itself writes no logs that I know of; check the code before relying on that.

**Related:** the tray launcher in the `Launcher` folder may start apps but is a separate tool. Logs for the launchers are in `_launcher_logs\`.

**Planned items (need my input):**
1. Confirm the purpose and whether it replaces any other app.
2. Save all compilation routines (I need to say which ones).

**How I want you to work:**
1. Read `build_launcher.py` and `launcher_config.json`. Tell me in plain language what it launches, how the commands are run, and what the config holds. Mention any hard-coded paths.
2. Point out anything that would break on a different machine (fixed paths, the exe location, console or shell assumptions).
3. Do not change the config or the saved commands without showing me first. Treat the saved commands as my working data.
4. Never commit anything from the `dist\` or `build\` folders.

**Start with:** the plain-language description and the list of machine-specific paths. Then ask me the questions needed to finish the planned items.
