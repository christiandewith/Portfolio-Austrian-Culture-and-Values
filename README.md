# A Semester in Dornbirn 🇦🇹

A travel-journal portfolio for the course *Austrian Culture & Values*. One Dutch student, one semester in Vorarlberg, eleven pins on a hand-drawn-ish map, and a worrying amount of Käsespätzle.

**Built with:** HTML, CSS, vanilla JS, [d3](https://d3js.org) for the map, and memories.

## Running it

No build step, no install. Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8123
```

Everything (including the map data in `vendor/`) lives locally, so it works on train wifi, school wifi, and no wifi.

## What's inside

| Thing | What it does |
|-------|--------------|
| `index.html` | The page: hero, daily-life notes, NL vs AT showdown, photo wall, luggage tags |
| `script.js` | The interactive map. All places and stories live in the `PLACES` array at the top |
| `style.css` | Vintage atlas styling. Cream paper, terracotta pins, one airmail stripe |
| `images/` | Web-sized photos. The full-resolution originals hide in `images/originals/` (don't delete!) |
| `vendor/` | Local copies of d3, topojson and the country shapes |

## Adding a place

Add an entry to `PLACES` in `script.js` with coordinates, a story, and photos. The pin, the route from Dornbirn and the photo-wall entries appear on their own. Blue pins are reserved for home.

## Lore

The map spent its early life secretly projecting the **entire planet** because one polygon was wound counterclockwise instead of clockwise. Nobody noticed for weeks. The Caribbean was technically on the map the whole time.

---

Made in Dornbirn. Christian, 2026.
