/* Self-hosted basemap of the Gewässerkarte (Protomaps OSM extract of the Prignitz, z0-14).
   Classic script: defines window.GwsBasemap. The style files keep their tile and glyph URLs relative
   to themselves; MapLibre needs absolute ones (its worker cannot resolve relative URLs), so load()
   fetches the style and rewrites them. Needs http(s): browsers block fetch() from file://. */
(function () {
  "use strict";

  const SCRIPT = document.currentScript && document.currentScript.src;
  const HERE = new URL(".", SCRIPT || location.href);

  // new URL() percent-encodes the braces of {z}/{x}/{y} and {fontstack}/{range}; MapLibre needs them literal
  const abs = (rel, base) => new URL(rel, base).href.replace(/%7B/gi, "{").replace(/%7D/gi, "}");

  function absolutize(style, styleUrl, opts) {
    const s = structuredClone(style);
    const o = opts || {};
    for (const src of Object.values(s.sources)) {
      if (src.tiles) src.tiles = o.tiles ? [abs(o.tiles, location.href)] : src.tiles.map((t) => abs(t, styleUrl));
    }
    if (s.glyphs) s.glyphs = o.glyphs ? abs(o.glyphs, location.href) : abs(s.glyphs, styleUrl);
    if (typeof s.sprite === "string") s.sprite = abs(s.sprite, styleUrl);
    return s;
  }

  /* theme: "light" | "dark". opts.tiles / opts.glyphs: URL templates (relative to the page) when the
     tiles or fonts live elsewhere than ../tiles/ and fonts/ beside the style. */
  async function load(theme, opts) {
    const url = new URL("style-" + (theme || "light") + ".json", HERE);
    const res = await fetch(url);
    if (!res.ok) throw new Error("basemap style " + url + ": HTTP " + res.status);
    return absolutize(await res.json(), url, opts);
  }

  window.GwsBasemap = {
    load,
    absolutize,
    // the extract: no tiles outside it, overzoomed above z14
    BOUNDS: [[11.2, 52.8], [12.5, 53.4]],
    MAX_BOUNDS: [[10.9, 52.65], [12.8, 53.55]],
    MIN_ZOOM: 8,
    MAX_ZOOM: 17,
    ATTRIBUTION: "© OpenStreetMap-Mitwirkende · Protomaps",
  };
})();
