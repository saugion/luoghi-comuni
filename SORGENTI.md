# Luoghi Comuni sources

The `main` branch is the public site. The `sorgenti` branch holds the sources of the working version.

`index.html` is generated from `src/`: do not edit it by hand.

    sh strumenti/costruisci.sh

**Adding a street or a city?** Read [CITY-GUIDE.md](CITY-GUIDE.md).

Checks on the built cities: `sh strumenti/controlli.sh` (see `strumenti/controlli/README.md`).

## Layout

- `src/motore/`: the game engine, numbered in start-up order.
- `src/speciali/`: the special weapon of each city, what it throws and what counts as in view (`vista.js`). The combo is in `src/motore/25-combo.js`.
- `src/figurine/`: the sticker album. List of stickers, the collection saved in the browser, screen and sharing.
- `src/arcade/`: Arcade mode (map, route, the journey saved in the browser).
- `src/menu/`: start screen, city cards, the map of Italy, privacy note, sharing.
- `src/sfida/`: the daily challenge.
- `src/cultura/`: "Conosci la città", the serious card of a city. To add a city, add its entry in `testi.js`.
- `src/app/`: installing the game and playing offline (with `sw.js`).
- `supabase/`: tables and functions of the leaderboards.
- `src/citta/<name>/`: data, 3D graphics and plan of each city.
- `src/main.js`: the list of modules. Order matters: each part builds on the ones above it.
- `src/stato.js`: what several modules change during the game (`stato.something`).
- Each module does its start-up work in `avvia()`. `prepara()` publishes the functions that other modules replace.

## Models and voices

The game downloads the compressed models in `models/` and only the voices of the city (`models/voci-<city>.json`).
The originals are in `modelli-originali/`, which does not go to the site.
After adding or regenerating a model, put it uncompressed in `models/` (voices: add them to
`modelli-originali/voci.json`) and run `sh strumenti/comprimi.sh`. Decoding is in `src/motore/03c-modelli.js`.

The sticker pictures (`figurine/`) are photos of the models: after adding one to `src/figurine/elenco.js`,
run `sh strumenti/figurine.sh` (`--tutte` remakes them all).

`sculta/` holds the 3D models and the voices, with their generators.
`src/motore/32-contorno.js` lays ground (or a river) beyond the edge of the map for the cities that have `contorno`.
The old chain of patches is in the history of this branch (commit 76fd568).
