/* Basemap preview. ?theme=dark switches the style, ?label=1 adds one overlay-like label in
   Noto Sans Bold (the font the app's overlay uses), #zoom/lat/lon sets the view. */
(async function () {
  "use strict";

  const q = new URLSearchParams(location.search);
  const theme = q.get("theme") === "dark" ? "dark" : "light";
  const status = document.getElementById("status");
  const B = window.GwsBasemap;
  const root = document.documentElement;

  root.dataset.csp = "0";
  document.addEventListener("securitypolicyviolation", (e) => {
    root.dataset.csp = String(Number(root.dataset.csp) + 1);
    status.textContent = "CSP: " + e.violatedDirective + " " + e.blockedURI;
  });

  const style = await B.load(theme);
  const map = new maplibregl.Map({
    container: "map",
    style,
    hash: true,
    center: [11.85, 53.1],
    zoom: 9,
    minZoom: B.MIN_ZOOM,
    maxZoom: B.MAX_ZOOM,
    maxBounds: B.MAX_BOUNDS,
    attributionControl: { compact: false },
  });
  map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
  map.addControl(new maplibregl.ScaleControl({ unit: "metric" }), "bottom-left");

  const errors = [];
  map.on("error", (e) => {
    errors.push(String((e.error && e.error.message) || e.error || e));
    status.textContent = "Fehler: " + errors[errors.length - 1];
  });

  map.on("load", () => {
    if (q.get("label") === "1") {
      const c = map.getCenter();
      map.addSource("probe", { type: "geojson", data: { type: "Point", coordinates: [c.lng, c.lat] } });
      map.addLayer({
        id: "probe",
        type: "symbol",
        source: "probe",
        layout: { "text-field": "Gnevsdorfer Vorfluter – „Probe“", "text-font": ["Noto Sans Bold"], "text-size": 13 },
        paint: { "text-color": "#0c2a4d", "text-halo-color": "#fff", "text-halo-width": 2 },
      });
    }
  });

  map.on("idle", () => {
    root.dataset.idle = "1";
    root.dataset.errors = String(errors.length);
  });
  window.__map = map;
})();
