# Checks on the cities

    sh strumenti/controlli.sh <check> [city ids...]

With no city ids every city is checked (`foto` takes one city). Results go to `$OUT`, by default
`/tmp/controlli-luoghi-comuni`. Each run builds a temporary copy with a test handle: the repository is not touched.
Chrome is needed (`CHROME=/path/to/chrome`), and the software renderer it uses is slow.

| Check | What it finds |
|---|---|
| `carica` | cities that do not load or throw while playing; collectibles or an exit door out of reach |
| `cielo` | sky below the horizon and faces seen from behind, from every reachable cell (minutes per city) |
| `piani` | overlapping faces in the same plane, from the geometry |
| `tremolio` | flicker between two camera positions very close together |
| `foto` | phone-size pictures from given viewpoints, for before and after |

The lists are suspects, not certain defects: look at them with `foto` before fixing anything. Expect false alarms,
above all in hilly cities (a street going down shows sky below eye level) and from light that changes with the
viewpoint.
