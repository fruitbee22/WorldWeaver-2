# WorldWeaver 2 handover

engine-dev v0.0.4 development. Pages enabled; latest deployment and automated tests unverified. Original repository untouched. Developer spoilers allowed. Fetch only relevant files.
Static ES modules; npm test (Node 18+). index.html, ui/app.js, styles/game.css; engine/state.js/save.js schema 1, clock.js/travel.js/player.js/inventory.js. Dialogue: engine/dialogue.js, ui/dialogue.js, content/dialogue-demo.js (non-canon), content/portraits.js (empty registry). Active dialogue saved in state.dialogue. Portrait paths relative to page; never embed image data. Conditions use flags; choice next null ends, missing target rejected. No original narrative or artwork imported yet.
Next: execute tests, browser smoke test, validate imported dialogue schema and add real portrait assets. Update handover each milestone.

## v0.0.5
Farm canvas and movement, saved position, energy hidden. Permanent design: no stamina restrictions; actions cost fixed game minutes, local walking free. Legacy energy fields retained for save compatibility; do not use for new actions. Other maps and real art pending. Browser and tests unverified.

## v0.0.6
Joystick, BFS tap-to-walk, clamped following camera and zoom 1–3×; directional buttons retained. Walking free. DESIGN.md records user preferences. Browser and tests pending. Next: asset registry and object interactions.

## v0.0.7
Joystick removed per user. Arrows, tap walking, zoom retained. Farmhouse interior and adjacent/tap object interaction, bed sleep and placeholder chest. content/assets.js optional PNG registry (16px tiles, Venus 16x32). No actual art or chest storage yet. Browser/tests pending.

User's first custom 16x16 flowered grass PNG added at assets/terrain/grass_flowers_01.png. Deterministic decorative variant; base grass matched. Live preview unverified.

Base grass replaced with user's second texture; flower variant retained.

Custom path PNG added; horizontal straight tiles rotate 90 degrees; corners use original tile pending dedicated art.

## 0.0.8a
Shared procedural character renderer, direction and walking frames, optional aligned cosmetic image layers. Pixel Crawler sheets inspected but not imported yet. NPC instances and actual sheet integration pending. Tests not run.

## 0.0.8b
Pixel Crawler Body_A atlas (Anokolisa), cropped 24x36 cells, 6 columns, rows idle down/up/side then walk down/up/side. Four idle and six walk frames. Cosmetic layers use identical atlas geometry. Live testing pending.

## 0.0.9
Cropped Pixel Crawler atlas for tree, roof, wall, path and furniture. Procedural matching grass and indoor floor. Existing map and collision retained. Rendering and depth sorting require further testing. Art by Anokolisa.

## 0.0.9a
World Build Casa1 example cropped and downscaled to 64x72 for cottage preview. Existing collision and terrain unchanged; entrance alignment and live rendering need testing.

## 0.0.9b
Shared character destination frame reduced from 24x36 to 16x24; foot anchor preserved. Collision unchanged. Live test pending.

## 0.0.9c
Farm expanded to 32x24, cottage doubled, trees enlarged, paths two tiles wide, original character scale restored. Dynamic camera bounds, entrance and exit adjusted. Existing valid save positions retained; invalid positions use new spawn. Live test pending.

## 0.0.9d
Zoom range 0.4–3, step 0.3; procedural decorative flowerbeds and stepping stones at cottage. Original cottage texture unchanged. Live test pending.

## 0.0.9e
Three-tile paths and six-tile-wide cottage courtyard; procedural dirt texture and irregular edges. Live test pending.

## 0.0.9f
Default camera zoom 0.6x; live test pending.

## 0.1.0
Starter 10 turnip seeds once per save, hoe/plant/water/harvest adjacent grass, 5 minutes per action, 3 watered nights to maturity, harvest 10 XP. Plot state saved. Procedural crop graphics; tool animations and shop pending. Growth on explicit sleep only. Tests not run.

## 0.1.1
Wallet defaults to 50g for old/new saves; village-only shop, seed 5g, turnip sale 12g, quantities 1/5. Text shop only; no village map yet. Runtime tests pending.

## 0.1.2
Walkable 30x22 village, two reused cottage sprites, shop accessible adjacent to entrance, second house placeholder. Travel resets arrival position. NPCs and unique buildings pending. Runtime tests not run.

## 0.1.3
Three 40x32 district maps with walking portals, four shop facades, six residential facades, park pond and benches. Reused cottage art; non-general-store interiors and NPCs pending. Live testing pending.

## 0.1.4
Procedural distinct shop facades and home palettes, Rowan noncanon stationary test NPC at village 19,12, collision and tap/interact dialogue. No interiors, schedules, relationship changes or final sprite layers yet. Live testing pending.

## 0.1.5
Native modal NPC dialogue, expression-specific portrait lookup with neutral fallback, missing art hidden. Rowan test only; portrait registry empty pending original images. No live test.

## 0.1.6
Fennick replaces Rowan in market test. Ten verified portrait paths, expression preview only, noncanon lines. Live test pending.

## 0.1.7
Versioned portrait URLs, hide previous portrait during loading, black text on light dialogue buttons. Angry/sad/laughing/worried Git blob hashes match correctly labelled original ZIP. Root cause of reported display issue unconfirmed; live retest pending.

## 0.1.8
Replace portrait element on each expression; remove asynchronous visibility handlers that could leave images hidden. Live retest pending.

## 0.1.9
Fennick uses uploaded 144×216 merged sprite atlas, existing 24×36 frame renderer, left-facing side source assumed from reference. Removed placeholder rectangles. NPC remains stationary; direction and walking pose supported for future movement. Browser test pending.

## 0.2.0
Venus uses uploaded 144×216 sprite atlas with left-facing side frames; existing movement pose drives animation. Browser test pending.

## 0.2.1
Temporary plaza patrol, shared NPC module URL across renderer/collision/objects, pause near player and during player pathfinding/dialogue. Patrol resets on reload; not a canonical schedule. Runtime test pending.

## 0.2.2
Mobile tool hotbar and backpack grid; 12 visual slots minimum, unlimited inventory unchanged. Emoji placeholders, no equipment durability or capacity rules. Runtime test pending.

## 0.2.3
Saturday market prototype, day 1 Monday, 08:00–17:00, temporary stall at 16,11, test prices seeds 4g / turnips 15g. Fennick patrol unchanged; stall art and stock temporary, no canonical market dialogue. Runtime test pending.

## 0.2.4
Market stall canopy hitbox and explicit trading modal. Browser verification pending.

## 0.2.5
Collapsible developer controls for market time jump, gold and seeds. Time jump deliberately bypasses crop growth. Remove controls before release. Runtime test pending.

## 0.2.6
Pond fishing prototype, free starter rod, timing meter, three fish, 10 minutes per resolved cast, 10 XP on catch. Temporary prices and catch probabilities. Runtime test pending.

## 0.2.7
Fishing popup with water/bobber illustration, moving gold marker, fixed green target and inline catch result. Existing timing and rewards retained. Runtime test pending.

## 0.2.8
Fishing resolves immediately, closes modal and displays result toast for 2.4 seconds. Runtime test pending.

## 0.2.9
Fish journal tracks catches in save state; existing fish in inventory reveal entries but historical sold catches cannot be recovered. Runtime and save roundtrip verification pending.

## 0.3.0
Four daily renewable surface rocks in park, free test pickaxe, stone/copper/iron drops, 10 minutes and 10 XP each. Temporary art, prices and probabilities. No mine interior yet. Runtime/save testing pending.

## 0.3.1
Seven renewable park gathering nodes, free test axe, wood/berries/herbs, 5 minutes and 5 XP per action. Temporary graphics and prices; runtime/save verification pending.

## 0.3.2
Three peaceful mine floors connected to north park gate; six daily nodes each, deeper ore odds, provisional stone graphics. Runtime/save tests pending.

## 0.3.3
Farmhouse workbench at 9,2 with four material-processing recipes, 10 minutes and 5 XP each. Bars use temporary workbench recipes pending furnace. Runtime tests pending.

## 0.3.4
System modal foundation based on dialogue-dev Spring 1 save edc06167. Status, six skill placeholders, quest/relationship views, journal pointer, level 2 shop gate. No narrative save import, skill progression or quest logic yet. Time-only engine retained. Browser testing pending.

## 0.3.5
Independent skill XP for farming, fishing, gathering, mining and crafting. Husbandry and herbalism await mechanics. Threshold level*100, provisional awards. Existing saves default to level 1. Runtime tests pending.

## 0.3.6
Quest foundation: noticeboard and bakery wood delivery (10 wood from Spring 1 narrative; provisional 40g/20XP reward). Other requests pending verified requirements. Browser tests pending.

## 0.3.7
Relationship XP, level thresholds 50 then level*100, once-per-day Fennick greeting +5 provisional XP, editable player-to-NPC nickname. Preview expression cycling does not award XP. NPC-to-player nicknames and narrative events pending. Browser tests pending.

## 0.3.8
Ten crop definitions from Spring 1 save. Seed-specific hotbar, growth and harvest, shop stock except Moonbell, mature crop colors. Prices and growth durations provisional. Legacy plots default turnip. Browser testing pending.

## 0.3.9
Barn and coop exterior/interior maps, door interactions, persistent coop restoration. Provisional repair cost 10 wood/5 stone, 30 minutes, 25 Construction XP. Capacity 4; animals pending. Existing plots beneath new footprints may be inaccessible. Browser testing pending.

## 0.3.9a
Move barn and coop to southern farm, north-side interaction markers, preserve existing northern plots. Browser verification pending.

## 0.3.9b
Expand farm to 48x40, preserve old interior coordinates and animal buildings, move perimeter trees to new boundary, extend paths. Browser verification pending.

## 0.4.0
Spicy in barn, daily care, trust, egg production at sleep, move to restored coop at trust 3. Provisional mechanics and prices; narrative discovery, incubation and other chickens pending. Browser testing pending.

## 0.4.0a
Align barn/coop doors to south edge, whole building tap hitboxes, prioritize object interaction over farm tools. Browser confirmation pending.

## 0.4.1
Inspection registry, proximity validation, persistent discovery journal, well/pantry/stalls. Descriptions and positions provisional; no canonical clue rewards or hidden outcomes implemented. Browser testing pending.

## 0.4.1a
Enlarge well art and tap hitbox; retain original inspection coordinates. Browser verification pending.

## 0.4.2
Compost bin converts three matching plant materials into one fertiliser after 24 in-game hours. Fertiliser adds one extra growth step at next watered sleep. Workbench herbal recipes chamomile infusion and mint tea. Provisional recipes, free bin, no consumption effects or knowledge gating yet. Browser testing pending.

## 0.4.2
Weed clearing, compost bin build and 24h processing, fertiliser crafting and accelerated growth, chamomile infusion crafting. Provisional recipes, costs and effects; knowledge gating pending. Browser testing pending.

## 0.4.2a
Remove stale compost imports and duplicate UI.

## 0.4.3
Bookshelf at house (4,1), reading progress, 10min/page, recipe unlocks. All text provisional test content, not original narrative; borrowing pending. Browser pending.

## 0.4.3a
Draw bookshelf at existing interaction tile (4,1). Browser verification pending.

## 0.4.4
System Shop level2, 30 SP per player level gained, legacy balance inferred from level if absent, packages with provisional rewards. No stamina items. Browser pending.

## 0.4.5
Five local save slots, legacy save migration, save current before switching, active slot mirrored to legacy key, black System button text. Narrative integration pending. Browser testing pending.

## 0.5.0
Draw bed once over its two-tile footprint, preserving sleep interaction. Farmhouse renovation first pass; dialogue deferred.

## 0.5.1
Two 20x16 farmhouse floors with stairs, bedroom sleep, existing ground floor interactions. Provisional procedural furnishings. Browser pending.


## 0.7.3
Visual terrain overhaul only; no crop or sprinkler relocation. New ui/terrain.js, outdoor ground pass and separate tree pass. Existing custom spring grass blended into seasonal terrain. Museum remains in code; physical museum deferred. v0.7.2 Pages deployment was queued after failure; v0.7.3 browser and automated tests unverified. Next: water and bridges after checking map/save constraints.


## 0.7.4
New ui/water.js draws existing park pond Q tiles and boardwalk on existing P tiles. No map geometry, collision, fishing or save changes. Farm rivers and actual crossing bridges deferred until layout pass. Browser and automated tests pending.


## 0.7.5
Woodland renderer in ui/woodland.js replaces outdoor tree atlas pass with original seasonal pixel sprites. Existing tree tiles only; no save or collision changes. Runtime and deployment unverified. Next: farm layout planning and save backup before geometry changes.


## 0.7.6
Farm expands east; existing G tiles unchanged, three former boundary T tiles become path. New Q river tiles block movement; P bridge tiles remain walkable. Existing crop coordinates unchanged. No new fishing or animal mechanics. Browser/cache and automated tests pending.


## 0.7.6a
Version label sourced from VERSION.json in index.html; update VERSION.json on every release. Fetch failure displays Version unavailable, not a stale hardcoded version. Deployment/runtime verification pending.


## 0.7.6b
Map cache identifiers refreshed in main renderer, movement and farming imports; live browser verification pending. East opening at x47, y14–16.


## 0.7.6c
State-aware farm connector preserves occupied grass tiles until cleared. Zoom minimum 0.15; canvas capped to map bounds. Browser verification pending.


## 0.7.6d
East connector now three tiles wide, matching bridge. Existing plot/sprinkler protection retained. Browser verification pending.


## 0.7.6e
Internal tree wall broken into groves around x47–51; outer boundaries unchanged, connector preserved. Occupied new tree tiles stay grass. Browser testing pending.


## 0.7.6f
Annotated screenshot approximated by woodland polygons and shrub ellipses in maps.js. U shrubs rendered by woodland.js, nonwalkable under existing movement rules. East path x64 extends to y38; no new exit. Existing occupied grass protected. Browser verification pending.


## 0.7.6g
Woodland row bounds enable two-pass player-relative depth rendering. NPC depth sorting not changed. Browser verification pending.


## 0.7.7
Shared exterior renderer in ui/buildings.js; barn and coop now use it. Existing cottage sprite retained; bespoke sprites, interiors and building depth sorting remain pending. No collision or save changes. Browser verification pending.


## 0.7.7a
Exterior silhouettes varied by building type; original map footprints retained. Procedural artwork, browser testing pending.


## 0.7.8
Grass PNG assets in assets/environment/grass loaded by terrain.js; 64px source scaled to existing 16px logical tiles. Plain grass dominates, decorative variants sparse. Existing fallback and autumn/winter palettes retained. Transition textures not yet used; seams and browser rendering pending verification.


## 0.7.9
Woodland renderer loads uploaded tree and shrub PNGs, scales proportionally to 44–50 logical pixels for trees and 17 for shrubs, anchors at tile base. Existing procedural fallback and player depth passes retained. Special fruit trees, saplings and logs reserved for later mechanics. No save or map changes. Browser testing pending.


## 0.7.9a
Woodland uses mixed coordinate hash, seasonal pools, 38–55px tree heights and offsets within existing tiles. Map layout and collision unchanged; visual test pending.


## 0.8.0
Path PNG pack present in assets/environment/paths (72 files). Terrain renderer uses dirt and cobble 3x3 autotiles with quadrant selection, retaining fallback. Bridges, decals and stone assets reserved for later. No collision or save changes. Visual seams and deployment pending verification.


## 0.8.0a
Village P tiles use stone autotiles; rotate center texture per coordinate, preserve oriented grass edges. No map or save changes. Visual seams pending testing.


## 0.8.1
Farm artwork in assets/buildings/farm; drawFarmAsset preserves aspect ratio and anchors to existing base. Farmhouse, barn, coop and well integrated with fallback. Shipping bin not yet integrated; verify interaction alignment and collision visually before further changes.


## 0.8.1a
Farmhouse width 160, barn 192, coop 88 logical px; farmhouse source label masked at render time. Footprints expanded conservatively to avoid path/well/crop conflicts; existing occupied plots remain accessible. Door alignment and visual overlap require browser testing.


## 0.8.2
28 plaza PNGs verified in assets/buildings/market_plaza. Four shop sprites drawn at existing footprints with aspect ratio preserved; preliminary decorative sprites are visual only. Door alignment and visual testing pending. Next: relocate shops around northern residential lane, add fountain and stalls with collision.


## 0.8.2a
Village canvas uses 3x backing resolution with logical camera and tap coordinates preserved. Buildings in front of player render after player. NPC-specific depth sorting, damaged source art and door alignment remain pending. Weather particles may appear finer in village. Browser testing pending.


## 0.8.2b
Front-door paths added without relocating shops. Bakery door x28, tailor x32. Dark backing behind blacksmith lettering and bakery chalkboard is a provisional renderer repair, not a source PNG edit; visual alignment pending.


## 0.8.2c
Bakery asset cache-busted; temporary backing removed. Door column 29, continuous path rows 9–11. Browser visual verification pending.


## 0.8.2d
Bakery image cache key now matches replacement blob revision 357dbe97112c. Deployment and visual verification pending.


## 0.8.3
Village map 40x32; blacksmith northwest, bakery and store northeast, tailor southwest. Existing residential and park exits retained. Door and NPC coordinates updated. Fountain, stalls and decoration collision pending. Browser testing required.


## 0.8.3a
Pond Q and vegetation T/U behind bakery/store and along plaza edge. Existing collision blocks these tiles. Pond uses existing procedural water renderer, no boardwalk. Narrow gap limits pond width; visual testing pending.

### 0.8.3b
Garden annex extends east of shops to retain existing coordinates. Bench interaction opens leisure menu; fishing uses existing pond minigame. Sprite alignment and browser testing pending.

### 0.8.3c
Garden paths retain walkable P tiles but render grass and individual procedural stones. Added trees and shrubs to original pond pocket. Visual testing pending.

### 0.8.3c
Garden path is now grass with procedural stepping stones; original pond area has additional seasonal trees. Visual testing pending.

### 0.8.3d
Village pond uses sprite only; collision unchanged. Visual verification pending.

### 0.8.3e
Decorative foliage anchors in ui/woodland.js; no collision changes. Browser visual validation pending.

### 0.8.3f
Village-only ground shadows and duplicate tree suppression; collision unchanged. Visual validation pending.

### 0.8.3g
Targeted visual tree suppression between bakery and store; collision unchanged; verify in browser.

### 0.8.3h
Restore 0.8.3f foliage density; background pass precedes grid trees. Verify marked overlap visually.

### 0.8.4
Store layout defined in content/store.js; furniture renderer ui/store.js. Existing shop inventory reused. Browser testing and sprite alignment pending.

### 0.8.5
NPC activities use destination maps and waypoint routes. Social bubbles are ambient, not canon dialogue. Browser testing pending.

### 0.8.5
NPC socialTick uses local NPC pairs and cooldowns. Park routines 17:00–19:00. Schedule transitions currently relocate NPCs rather than simulate inter-map travel. Browser testing pending.

0.8.5a: NPC movement no longer pauses for proximity alone. Two-tile Manhattan NPC spacing; fallback sidesteps; browser verification pending.

0.8.5b: optional npcState field, schema unchanged. Old saves initialise once. NPC autosave writes current active game state to existing autosave key; manual slots remain explicit snapshots. Browser testing pending.

0.8.5c: personalities registry in content/npcs.js with default profile for future NPCs. Leisure pauses are temporary, not persisted. No new sprites. Browser testing pending.

0.8.5d: paired meeting targets, two-tile spacing, 20-second timeout, six-second alternating conversation, cooldown. Meetings are transient. Browser verification pending.

0.8.5e: parkLeisure registry, Bram at (13,20) beside tree grove, Fennick at (20,16) with procedural bench. Existing standing sprites lowered for temporary seated appearance; dedicated poses pending. Browser testing pending.

0.8.5f: hobby targets Bram (13,26), Fennick (23,19), both verified grass in park map. Visual testing pending.

0.8.5g: provisional ambient hobby lines, not canonical story dialogue; no relationship rewards or time cost. Browser testing pending.

0.8.6: 8x9 excavation grid, 18+6*tier blocks per cave session, 3–12 base minutes, existing stone/copper/iron items. Cave gate transition resets session; closing modal does not. Browser testing pending.

0.8.6a: explicit cave exit returns to park mine entrance arrival tile (19,3), resets excavation, saves state. No extra time cost. Browser verification pending.

0.8.6b: rare blocks below first three rows; amethyst floors 2–3, ruby floor 3 only. Existing sessions preserved. Browser tests pending.

0.8.7: excavation schema v2 replaces old finite sessions on next open; inventory preserved. Top-row clearance shifts grid and damage indices. Ruby depth 25+, amethyst 12+, quartz 6+. Browser tests pending.

0.8.7a: 28% neighbor vein propagation when eligible; new rows only for existing sessions. Partial hits avoid full world redraw. Browser testing pending.

0.8.8: market park only, Saturday 8–17. Three travelling stall placeholders plus existing Fennick stall; full NPCs and collision/visual testing pending. Provisional stock/prices.

0.8.8a: verified all four PNGs on engine-dev. Existing stall interaction coordinates retained; visual overlap and collision still need browser testing.

0.8.8b: market square x22–36 y19–30; visual paving only, existing walkable terrain preserved. Stalls at (24,23),(32,23),(24,29),(32,29). Merchant placeholders beside stalls, collision and visual testing pending.

0.8.8c: visual paving map now supplies connected P neighbors; merchant body-a uses existing character renderer. Resource interactions/collision remain unchanged; browser verification pending.

0.8.8d: merchant idle cycles four standing frames at 350ms per frame using existing world redraw loop; browser verification pending.

0.8.8e: player collision and trade proximity share market helpers; NPC routing and tap-to-approach still need browser verification.

0.8.8f: reading bench and hobby destination moved to (15,19); visual check pending.

0.8.8g: tree anchors (24,18),(29,18),(34,18), shrubs between; decoration sprites pending upload and alignment. Visual check pending.

0.8.8h: all 12 decoration PNGs registered; pink bunting, lantern and wisteria selected for three market trees. Alignment estimated from sprite bounds; visual tuning pending.

0.8.9: northeast lake and walkable dock tiles; market untouched. Procedural water and timber, browser and existing-position migration testing pending.

0.8.9a: lake bridge uses walkable P tiles; pond art clipped to water footprint; landscaping follows annotated screenshot approximately. Browser alignment pending.

0.8.9b: separate shore sprites drawn after dock; water uses interior crop of pond art. Visual alignment and crop need browser verification; collision unchanged.

0.9.0: editor manages lake shore sprites and new decorations only, not baked terrain, trees or stalls. Two render layers, separate localStorage, export JSON. Browser testing pending.

0.9.0a: camera independent of player position in park editor; existing zoom controls retained. Browser touch testing pending.

0.9.0b: removed cropped pond image and procedural park lilies/reeds; clean procedural water restored, editable decorations retained. Browser check pending.

0.9.0c: editor UI only; saved layout key unchanged. Fullscreen browser support and mobile layout need visual testing.

0.9.1: local terrain overrides shared by mapFor and movement; protected border and existing structural tiles. Hardcoded buildings, stalls, fixtures, docks and NPC routes not yet editable. Browser tests pending.

0.9.1a: existing terrain tile drag in sprite selection mode. Seasonal tree variant may change with coordinate. Fixed fixtures still pending.

0.9.1b: select sprites mode supports deletion of interior tree/shrub/path tiles. Border protected. Select trunk/base tile, not canopy. Browser testing pending.

0.9.2: replaces pond_garden decorations in lake bounds only, preserves other decorations and terrain, backs up previous park layout under ww-park-layout-backup-091b. Visual alignment untested.

0.9.2a: park terrain overrides x22–36 y1–16 reset once, backed up; decoration layout unchanged. Visual test pending.

0.9.2b: copy layout exports current location, decorations and terrain without modifying saved data. Mobile clipboard testing pending.

0.9.3: content/park-layout.js stores exact exported 39 decorations and 38 terrain overrides. Existing local layouts take precedence. Browser testing pending.

0.9.4: smith mineral sales with single/all buttons; market stock extended to quartz, amethyst and ruby. Fossils and relics unchanged. Browser testing pending.

0.9.4a: Saturday mineral prices rebalanced; Bram unchanged.

0.9.4b: targeted one-time terrain migration for 28,15 and 33,17; other edits untouched. Browser verification pending.

0.9.4c: updated park default terrain from latest export; local layouts preserved. Browser testing pending.

0.9.5: all interior terrain types editable; fixed rendered buildings, scripted objects and dock geometry remain separate. Painting under player remains blocked. Browser testing pending.

0.9.5a: clear original grove x8–10 y6–10, targeted local migration. Visual confirmation pending.

0.9.5b: cache bust terrain dependency chain and retry targeted migration; visual verification pending.

0.9.5c: removed park wood, berry and herb nodes; decorative vegetation and inventory unchanged. Foraging nodes currently have no replacement location. Browser testing pending.

0.9.5c: park wood, berry and herb nodes removed; no replacement gathering locations added. Fishing, insects and archaeology unchanged. Browser testing pending.

0.9.6: cobbled square already rendered permanently; four perimeter decorative benches added, no event scheduling or bench interactions yet. Existing local layouts retained. Browser testing pending.

0.9.7: Rowan, deer-kin, 29, gentle patient absent-minded; merchant sprite renderer uses uploaded frames. Walking and dialogue not wired yet; browser animation and alignment testing pending.

0.9.7a: Rowan enlarged 50%, same bottom anchor; visual verification pending.

0.9.8: Venus v2 uses 48px canvas matching Rowan, legacy fallback retained. Hoe, plant, water and harvest show 850ms action poses. Other expressions and activities not wired yet. Browser verification pending.

0.9.8a: Venus canvas 36 world pixels, Rowan unchanged; visual verification pending.

0.9.8b: repaired sprite upload present, cache keys refreshed; visual verification pending. Scale unchanged.
