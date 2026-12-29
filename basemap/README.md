# Grundkarte, self-hosted

Protomaps OSM extract of the Prignitz (11.20,52.80,12.50,53.40, z0-14) with a calm light and dark style. Headless Chromium saw no request beyond localhost.

## Load

```html
<script src="vendor/maplibre-gl.js"></script>
<script src="basemap/basemap.js"></script>
```

```js
const B = window.GwsBasemap;
B.load("light").then((style) => {
  map = new maplibregl.Map({ container: "map", style,
    maxBounds: B.MAX_BOUNDS, minZoom: B.MIN_ZOOM, maxZoom: B.MAX_ZOOM });
});
```

`load()` fetches `style-<theme>.json` beside `basemap.js` and makes its tile and glyph URLs absolute, braces kept. Needs http(s): `file://` cannot fetch (mock: `python3 -m http.server`). Overlay fonts: `Noto Sans Bold`, `Medium`, `Regular`, `Italic`.

## basemap.de as opt-in

```js
const AMTLICH = "https://sgx.geodatenzentrum.de/gdz_basemapde_vektor/styles/bm_web_gry.json";
(amtlich ? Promise.resolve(AMTLICH) : B.load("light")).then((s) => map.setStyle(s)); // style.load re-adds the overlay
```

## CSP

`default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data: blob:; connect-src 'self'; worker-src blob:` (CSP build of MapLibre: `worker-src 'self'`). `preview.html` runs under it without violations. The opt-in adds `https://sgx.geodatenzentrum.de` to `connect-src`.

## Choices

No POIs, shields or icons, so no sprite. German names only. Nature reserves untinted. Tracks solid, paths dashed, both from z13. Labels at least 4.5:1. Source inline, no `tiles.json`. Bold glyphs from MapLibre demotiles.

## Sizes

Tiles: 3,879 raw MVT files, 34.0 MB, 25.3 MB gzip; the z9 overview loads 1.9 MB. Glyphs: 16 files, 1.3 MB, about 0.3 MB per page. Style: 23 KB.

## Refresh

Build `20261229` (OSM 2026-12-29 04:00 UTC), `@protomaps/basemaps` 5.7.2. Master copy: `/persist/gewaesserkarte/pm/prignitz-z14.pmtiles` in the VM. Daily builds expire within days.

```sh
nix shell nixpkgs#pmtiles -c tools/basemap/pm_extract_z14.sh DATE OUT.pmtiles
python3 -I tools/basemap/pmtiles_to_dir.py OUT.pmtiles NEW_DIR   # swap in as tiles/
npm i --ignore-scripts @protomaps/basemaps@5.7.2   # in a scratch dir
node tools/basemap/build_style.mjs SCRATCH/node_modules/@protomaps/basemaps basemap DATE
tools/basemap/fetch_glyphs.sh NEW_FONT_DIR   # swap in as basemap/fonts/
```

The extract: `pmtiles extract https://build.protomaps.com/20261229.pmtiles OUT --bbox=11.20,52.80,12.50,53.40 --maxzoom=14`.
