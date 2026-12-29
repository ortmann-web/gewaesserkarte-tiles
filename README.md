# gewaesserkarte-tiles

Basemap of the angling map on angelverein-elbe-havel.de: vector tiles (MVT, zoom 0 to 14) of the
Prignitz cut from a Protomaps build of OpenStreetMap, and the map styles.

- `tiles/{z}/{x}/{y}.mvt`: the tiles, served as static files by the site.
- `basemap/`: styles (light, dark), glyphs and `basemap.js`.

## License

The tiles are derived from OpenStreetMap: © OpenStreetMap contributors, available under the
[Open Database License (ODbL) 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The map shows
this attribution. Protomaps basemap schema and styles: BSD-3-Clause / CC0 as published by
Protomaps. Fonts: Noto Sans, SIL Open Font License 1.1.
