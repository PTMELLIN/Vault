---
type: tracker-inbound
tracker_scope: Work          # Work | Personal: the database this item belongs to
tracker_type: task           # task | project (project task)
action: create               # create | update | done
tracker_id:                  # leave blank for a new item; with tracker_scope and tracker_type it identifies the item (IDs repeat across databases)
action_item:                 # task title (max 200 characters)
owner:                       # must match an owner in the Tracker's list
category: Obsidian          # Tracker category; leave as Obsidian to search and fix in the Tracker later
urgency: Medium              # High | Medium | Low
importance: Medium           # High | Medium | Low
status: Not Started          # Not Started | In Progress | Completed | Cancelled
due_date:                    # YYYY-MM-DD (tasks)
name:                        # project tasks only (tracker_type: project): the name; use this instead of action_item
site:                        # project tasks only: the site or agency, as in the Tracker
start_date:                  # project tasks only: YYYY-MM-DD
end_date:                    # project tasks only: YYYY-MM-DD
tags: [tracker]
import: false               # set to true when ready; the Tracker only reads notes marked true
imported_on:                 # filled in by the Tracker after a successful import
last_reviewed: YYYY-MM-DD
---

# Tracker item - short title

## Summary
One or two lines. This becomes the summary field in the Tracker.

## Notes
Free text. This becomes the notes field in the Tracker.

## Sub-items
- [ ] Each checkbox becomes a separate Tracker to-do when the item is a project (planned, not yet built)
