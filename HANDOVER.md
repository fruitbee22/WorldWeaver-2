# WorldWeaver 2 handover

Branch: engine-dev. Version 0.0.1 development; not deployed or runtime tested.
Read this first; fetch only relevant files. Original WorldWeaver-RPG remains untouched. Developer spoilers allowed.

Entry: index.html; UI: ui/app.js; CSS: styles/game.css; state: engine/state.js; saves: engine/save.js. Tests: npm test (Node 18+). Serve through HTTP, not file://. Native ES modules, no dependencies. Save schema 1; local storage plus JSON backup. Never embed portraits; use external image files and stable IDs. Keep narrative data separate from engine. Unknown story outcomes stay pending.

Next: execute tests and browser smoke test, then calendar/time/location systems. Deploy only tested releases. Update handover after each milestone.
