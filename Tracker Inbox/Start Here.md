---
type: tracker-inbox
last_reviewed: 2026-12-03
---

# Tracker Inbox - start here

Use this folder to write items that should go into the Tracker. Nothing here reaches the Tracker until you say so.

## How to add an item
1. Create a note from **Template - Tracker Inbound** (Templates folder). Save it in this folder.
2. Fill in `tracker_scope` (Work or Personal) and `tracker_type` (task or project), then the title, owner, category, dates and status. For a task the title is `action_item`; for a project task it is `name`. If the title is left blank, the note's first heading is used. Write the detail in the Notes section.
3. When the note is ready, change `import: false` to `import: true`. No tag is needed; this flag is the only trigger.
4. In the Tracker (the web app or the desktop app), press **Import from Obsidian** on the Data page (web) or in the data buttons (desktop). The result shows as a batch.

## How to send a Tracker item to Obsidian (export)
1. Open the task (or project task) in the Tracker and press **Export to Obsidian** (in the editor on the web, or beside Modify on the desktop).
2. The note is written to the Obsidian notes folder, in a Work or Personal folder. Exporting the same item again replaces that note.
3. To change the note and bring it back, edit it in Obsidian and run Import from Obsidian as above. Leave the `tracker_id` and `tracker_scope` lines alone.
4. To keep the Tracker's version instead, export the item again.

## How the Tracker handles it
- It reads only notes with `import: true` and no `imported_on` date.
- It works on Work or Personal, whichever `tracker_scope` names. A note for the database that is not open is left alone and counted as "notes for the other tracker" in the result, so import it again with that tracker open.
- An item with no category gets the category `Obsidian`. Search for that category in the Tracker to find items that need a proper category.
- Each imported item records its origin (Obsidian) and its batch. Press **Origin** on the Tracker's grid and tick Obsidian to see them, or **Batch** to see one import.
- To add a project task, set `tracker_type: project` and fill in name, site, start_date and end_date instead of the task fields.
- New and changed items are applied straight away, as one batch. The batch summary shows what was created and changed. You can undo the whole batch (Import history and undo on the web, Obsidian batches on the desktop), but not one item at a time. To fix a single item, edit it in the Tracker.
- The only thing held back is a conflict: an item that changed in the Tracker and in the note since the last sync. Conflicts are listed for you to choose, and nothing is overwritten silently.
- After a successful import, it writes the new `tracker_id` and `imported_on` back into the note, so the same note is never imported twice.
- Updating an item: fill in its `tracker_id` (copy it from the Tracker) and set `action: update`.
- Closing an item: set `action: done`. The Tracker marks it Completed.

## Rules
- Use only the field names in the template. Unknown fields are ignored and shown in the preview.
- Owners must match the Tracker's list exactly.
- Dates must be YYYY-MM-DD.
- Do not put passwords, personal ID numbers, or client data in an item.

## Checking the inbox
- Notes waiting to import: any note here with `import: true` and an empty `imported_on`.
- Items with errors are listed in the batch summary in the Tracker, not here. Fix them in the note and import again.

## Notes
Free space for markup and annotations.
