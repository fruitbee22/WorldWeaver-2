# WorldWeaver 2 — handover

Status: foundation planning; no playable release yet.
Target: v0.0.1.
Original repository fruitbee22/WorldWeaver-RPG remains untouched.

Read this file first in every new development chat. Fetch only files relevant to the current task; never fetch binary portraits as text.

Architecture: static mobile-first HTML/CSS, native JavaScript ES modules, versioned local saves with export/import, separate content JSON and image assets. No embedded base64 portraits, no client-side secrets. Dialogue uses stable node IDs, conditions and explicit effects; unknown outcomes stay pending. Developer spoilers allowed; gameplay reveals content only when unlocked.

Next: create engine-dev from main, establish entry page, state and save modules, smoke tests, then enable Pages for tested releases. Keep original narrative and artwork for later migration. Update this handover after each milestone. Do not claim a release until tested.
