# How to add a street or a city

Rules and checks learned while building and fixing the cities. It is not a changelog: when a bug teaches
something new, change the rule here. For the layout of the project see [SORGENTI.md](SORGENTI.md).

Game texts are in Italian. Internal guides are in English.

## 1. Before building

- **Follow the real city** (Saul's rule): the plan, the monuments and the street furniture match reality as far as the
  game allows. Do not invent things the city does not have, even when the gameplay would like them. Check the plan on
  a real map or aerial view and each monument on photos, and say what could not be checked.
- Enclose a monument with `recinto()` (`src/citta/arredo.js`): post-and-chain modules, a post on every corner, any size. Keep it just inside the solid cells.
- **Get the plan approved first.** It lists what you shoot, the foes, the 7 things to collect, the exit monument,
  the typical hazard, the special weapon and the city's *Sfida del giorno* rule.
- **No bosses.**
- The hazard and the challenge rule are a difficulty typical of that city, not a generic limit.
- The game is played for 5 minutes, for a laugh. Never frustrating to finish: be generous with ammunition.
- Start from the real street map (we used the ArcGIS `World_Street_Map` export) and draw it north up.
- Every city has its own things: house fronts, paving, signs, furnishings, landmarks. Washing hangs only where it
  is typical (Napoli, Palermo, Bari, Genova, Cagliari, Roma). Flower boxes are for Roma, Bolzano and Venezia.

## 2. The plan (streets, squares, monuments)

The plan is a grid of cells, drawn in `build()` with `pen()` from `src/citta/piante/01-comune.js`
(`rect`, `street`, `portico`), then coloured with `skin()` and populated with `furnish()`.
`src/citta/bolzano/01-dati.js` is a complete, recent example.

| Cell | Meaning |
|---|---|
| `.` `q` `=` | open: street, square, the third kind of floor |
| `p` | under a portico (covered) |
| `B` | bridge, walkable |
| `W` | water |
| `Z` | footprint of a monument |
| `M`, `X` | by habit a monument wall and the exit door |
| other letters | walls; each city says in `ht` / `wh` how tall each one is |

Rules for a new or changed street:

- `A`, `B`, `G` and `W` mean something to the engine: a wall given one of these letters is not drawn.
- A `street()` drawn after a `Z` rectangle cuts into the monument and the player walks inside it. After any change,
  check every `Z` footprint.
- Keep a street on both flanks of a big monument where the real town has one.
- A monument with a model (`mdl`) gets no house front next to it. If the model does not fill its cells you see into
  the block: add the letter to the city's `backs`. The opposite is also a bug: model cells with no geometry look open
  and cannot be walked.
- A new walkable cell type must be added to the wall-face test in `buildWorld` (`src/motore/06-render-base.js`).
- A rectangle of streets or a square can end up closed by houses on every side. `controlli.sh carica` fails when
  something to collect, or the exit door, cannot be reached on foot.
- `rect(x0, y0, x1, y1)` includes the last cell: a water plane or anything drawn over it ends at `x1 + 1`, `y1 + 1`,
  or a strip of sky shows. A kerb on the water's edge reaches below the water.
- Roads and tram rails that reach the edge of town end in an underpass, never in a house
  (`underpass` in `src/motore/20-monumenti.js`).
- The ground must not end in the void: set `contorno`. A river needs a visible far bank, or it reads as the sea
  (`contorno: {acqua, sponde}`, see `citta/bolzano/07-sponde.js`). The sea needs boats and glitter.
- After moving walls, check that shop signs, graffiti, camera views (`menu`, `views`) and the postcard view still
  point at something.

## 3. Solid things

- Whatever is drawn between shin and chest height stops the player. The finished city is scanned once
  (`src/motore/12-collisioni.js`). **Anything added to the world after that scan must be passed to `hitScan()`**,
  or the player walks through it.
- Nothing solid in front of a door. In a square only one cell deep, the monument goes to one side. A landmark that is
  both a plan cell and a model is moved in both places.
- Extras and crowds must never trap the player: a shot, or pushing for a moment, clears them.
- Low rubbish can be jumped in every city: its model sets `userData.salta`. Walls and bins never.
- Everything on the ground is solid, or it is not there. Characters must not be walk-through.

## 4. Walls and façades

- A covered way (`p` cells) with no `vaultH` needs `portici: 1.5` and open arches from `arcoPortico()`: at the default
  height of 1 heads go into the ceiling, and a house front used as `ARCH` is a door you walk through.
- The plan only draws walls along streets. Anything set on top of a tall block (merlons, a roof) or a block taller than
  its neighbours needs its own walls, and so does a rock with water beside it, down to the water.
- No two faces of different colour may lie on the same plane: they flicker while walking. House bodies are drawn by
  `corpo()` in `src/citta/arredo.js`, which keeps its sides off the front.
- Climbing plants only on whole three-cell houses (`f.intera`), or they stick out into the sky at corners.
- A tall house whose ground picture is a plaque or graffiti continues with windows above it, never a blank wall.
- Walls are double sided: you must never see through the back of a house.
- A wall in `full` shows one picture from the ground to its top: draw it 64 px per cell **both ways**
  (`64 x 64*ht`), or doors and windows are stretched tall and thin. Compare every door with a person (1.2 cells).
- Small details do not impress. What reads is light, building heights, paving, a landmark, climbers. Draw plants
  as textures, not as tiny boxes. Washing is thin cloth.

The street dressing of a city is one call, `installa(id, style)` from `src/motore/30-strada.js`; the header of that
file lists what `style` may contain. Shared pieces (windows, lanterns, arches, washing, domes, towers) are in
`src/citta/arredo.js`.

A great front with many doors and windows is better drawn whole, in the measures of a photo, and cut into one
slice per cell (`facciata` in `src/citta/laquila/01-dati.js`): drawn cell by cell, its doors come out narrow and tall.
Set the height in `ht` / `wh` from the photo's width to height ratio.

## 5. Foes, people and objects

- Ground foes are the behaviours listed in `ground()` (`citta/bologna-napoli/01-dati.js`); all others fly.
  Flying foes are moved from under a roof to the nearest open sky at the start (`newGame`), because they could not
  get out and shots would not reach them.
- A city with high vaults must give `vaultH(x,y)`, or shots die at normal portico height.
- When redrawing a character, keep the trait people recognise it by. All characters share the body in
  `sculta/personaggi.py`; in game `arm_l` points forward. A raised prop needs a bigger scale, because models are
  scaled by total height.
- Meshes added in `C.onNew` are wiped by `buildEnts`: add them in `onRender`.

### The special weapon

- It takes every foe the player can see when it is fired (on screen, near enough to be drawn, `DISEGNO`, not behind
  a wall), and they fall even if they move afterwards. `inquadrati()` in `src/speciali/vista.js` is the list: never
  cap it by count. Foes too far to be seen or out of view, behind the player included, are spared.
- Its effect is seen travelling to them and to the end of the street or square (`fondo()`): no foe just vanishes.
  A new way of hitting gets the targets and that length, grows or speeds up with them, and ends within a few seconds.
- A low thing hides nobody that can be seen over it: give any new solid cell its height in `wh`, or, for a low
  monument standing on `Z` cells (a fountain, a ruin), list its block in the city's `bassi`.

- Model, prop and sprite names are shared by every city: search `models/` and `SP` before naming a new one, or the
  build overwrites another city's figure.

## 6. Hills

One set of rules for every city. The city only gives its heights:

    rilievo: {verso: [x, y], da, a, alto}        // optional: riva, fianco, primo, case

The full rules are in the headers of `src/motore/28-rilievo.js` and `29-case.js`. In short:

- The game stays flat and only the picture moves. **Only the street slopes.** Houses, porticoes, pillars and
  monuments are level and upright, on a stone base that reaches the street. Never stretch or shear a picture.
- The street never covers a door, window or sign. Porticoes are never too low.
- People stand upright, vehicles lie on the road, the camera tilts with the street.
- Keep slopes under about 0.4 per cell and wide monuments on flat ground, or the bases get very tall.
- A monument you walk round or look into (a theatre, an arch) goes on flat ground: on a slope its plinth hides it, and
  splitting it into blocks that follow the street leaves it jagged. Move where the slope starts instead.
- Before modelling a real monument, look at photos of it, and check which way it faces: an arch must span the lane,
  not run along it.
- Water and far banks stay level while the street climbs.
- A wall taller than its neighbour shows its side: give its letter a colour in `rilievo.case.fianchi`, or it is grey.
- A face seen from below (the underside of a cornice) must point down: built the other way round it is not drawn, and
  its front hangs in the air. Look up at the roofs from the street to check.
- Things added after the build use `appoggia()`; fixed props merged into one mesh set `userData.fermi`.
- On ice you can still always climb, without jumping: slower but steady.

## 7. Everything a new city must be registered in

The code goes in `src/citta/<name>/`, imported in `src/main.js` before `motore/16-difficolta.js` (the street style
goes with the other `*-strada.js` imports). Order matters.

| Where | What |
|---|---|
| `src/citta/<name>/` | data and plan, `CGLB.<id>` (the models it loads), `SCRITTE`, `INK`, `SKYF`, `ENVG`, street style |
| `src/citta/<name>/` | a `COLS` entry for every foe, the shot and the bolt, a `WAKE` sound for every foe: a missing one stops the game mid-play, and `carica` does not see it |
| `src/motore/13-casualita.js` | `FULL`, if the full-health pickup is not `sp` |
| `src/motore/21-cartolina.js` | the line on the postcard and, if needed, `VEDUTE` |
| `src/speciali/speciali.js` | the special weapon |
| `src/menu/schede.js`, `src/menu/cartina.js` | the card and the position of the name on the map |
| `src/arcade/percorso.js` | the stop on the Arcade journey |
| `src/sfida/regole.js` | the challenge rule and its place in `GIRO` |
| `src/figurine/elenco.js` | four stickers, then `sh strumenti/figurine.sh`. Never rename `img` once published |
| `strumenti/comprimi.mjs` | the city in `CITY`, so its voices are split out |
| `supabase/classifica.sql` | the city id in the check, or its scores are rejected |
| `supabase/arcade.sql`, `combo.sql` | the maximum number of stops |
| `README.md` | the city and special tables, the sticker count (in Italian) |
| `sculta/<name>/` | model and voice generators |

The SQL changes must also be applied to the live database when the city is published.

### The city counter

The number of cities comes from `PERCORSO` in `src/arcade/percorso.js`.

- **Follows by itself** after a build: the page description and share tags, the Arcade texts and the map.
- **One command:** `sh strumenti/anteprima.sh` draws `anteprima-<number>.jpg`, the picture shown when the link is
  shared. The build fails without it. Commit the new picture.
- **By hand:** the Arcade maximum in `supabase/arcade.sql` and `combo.sql` (and on the live database), the city id
  list in `classifica.sql`, the tables, the sticker count and the "from Palermo to ..." line in `README.md`, and any
  launch text or video that states the number.

## 8. Models and voices

- `bash sculta/<name>/build.sh`, then `sh strumenti/comprimi.sh`. We use `sculta-3d@0.4.7`; 0.5.0 gives different
  models.
- Every spoken line needs a recorded clip (`voci_gen.py`, merged into `modelli-originali/voci.json`); compression
  fails on a clip that belongs to no city. There is no speech synthesis fallback.
- With mbrola, `it4` is a female voice. For men use `it3`, pitch 55 or lower.
- Pick lines with `frase(list)` from `src/motore/03-voci.js`, never `pick`, so none is heard twice in a row.

## 9. Checks before showing it

Build with `sh strumenti/costruisci.sh`. Never edit `index.html` by hand. For tests, expose `window.DBG` in a
temporary copy of `src/main.js`.

- The new city loads, and all the others still do, with no page errors.
- Phone-size screenshots at street level: along every lane and portico, both directions, near trees, lamps and
  stalls, looking up too. A test camera has no collisions: only place it on cells the player can reach.
- No sky where a wall should be, no floating or see-through things, no covered doors, HUD texts not overlapping.
- Flicker is checked **in motion** (two renders 1 cm apart), and overlapping coplanar faces by geometry. Shadows
  refresh every 2 or 3 frames: render three times before comparing.
- Play through: collect the 7 things and reach the exit. Run `update()` and `render3d` for some minutes, because
  freezes can appear only later (rain, flood, hazards).
- Phone speed: add `?fps` to the link and try it on a real phone.

The automatic checks are one command (see [strumenti/controlli/README.md](strumenti/controlli/README.md)):

    sh strumenti/controlli.sh <carica|cielo|piani|tremolio|foto> [city ids...]

## 10. Showing and publishing

- Show the result as before and after pictures from the same viewpoint.
- `sorgenti` is the working branch and `main` is the public site. **Publish to `main` only when the owner says so.**
  Keep `vercel.json` from `sorgenti`, and commit `offline.json` together with `index.html`.
