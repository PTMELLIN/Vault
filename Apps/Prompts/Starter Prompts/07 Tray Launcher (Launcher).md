# Starter prompt: Tray Launcher

Paste everything below the line into a new session on the other system, and replace the {PLACEHOLDERS}.

---

I am taking over a Windows system-tray launcher called **Tray Launcher**. The source is `dashboard_tray.pyw`. It uses `pystray` and Pillow to put an icon in the tray, which launches my dashboard apps from one place. It starts apps listed in an autostart setting, finds each app's port (from fixed hints, or from the app's startup output), and can open each app in a browser. Please read before you change anything.

**Project folder:** {PROJECT_ROOT}\Launcher

**Key files:**
- `dashboard_tray.pyw` is the whole app. It runs with no console window.
- The apps it starts live in sibling folders of the same root: `Conversion\ReviewDashboard.exe`, `Dashboard\Sprint_Dashboard_App.exe`, `Tracking\TrackerWeb.exe` (the autostart list).
- `_launcher_logs\settings.json` holds the autostart list. `_launcher_logs\` also holds the per-app logs.
- `PORT_HINTS` in the script maps a subfolder name to a fixed port. Leave a folder out and its port is read from the app's startup output.

**Machine-specific item:** `ROOT` is hard-coded to a fixed Windows path. On a new system this must be changed or made relative. Please point to every place this assumption appears.

**Planned change (needs my input):** a tray icon for launching. I need to say which builds it should start. The autostart list is the first answer.

**Known risks to check (not yet recorded in the notes):**
- Ports are shared across apps. The Review Dashboard and the Sprint Dashboard both use 5057. Check the launcher does not start both.
- The launcher starts `.exe` files directly. Confirm that a rebuilt `.exe` in a different folder is still picked up.

**How I want you to work:**
1. Read `dashboard_tray.pyw`. Summarise start, stop, port discovery, and the menu items.
2. List every hard-coded path and port.
3. Propose the changes needed to run it on a new system with a relative root. Show me the plan before editing.
4. Test with a dummy executable in a temp folder, not the real apps.
5. Never commit the log files, which may contain app output.

**Start with:** the summary and the list of hard-coded paths and ports. Then ask me which apps the new system should autostart.
