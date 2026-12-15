# Übungsblatt 10: Computergrafik, Kompression & Hexspeak

- **Titel:** Übungsblatt 10: Computergrafik, Kompression & Hexspeak (`gdi-u10`)
- **Quellen-Herkunft & Dateistatus:**
  - Original-PDF (vorhanden): [gdi-ueb-10.pdf](../../../slides/gdi/gdi-ueb-10.pdf) (WS 2026/27, Prof. Dr.-Ing. U. Greveler / Fabian Lennartz, 4 Seiten)
  - Code-Quelle: [gdi-data.js](../../../subjects/gdi/gdi-data.js) (`GDI_SHEETS`, `gdi-u10`, Aufgaben `gdi-209` bis `gdi-220`)
  - Verknüpfte Vorlesung: `gdi-vl-10` in [lectures.js](../../../subjects/gdi/lectures.js) (`extraPdfs`)
- **Inhalt & Kernthemen:**
  - **Aufg. 1:** `100 × 100` Pixel mit 256-Farben-Palette (`11.024 Bytes`), RLE ohne Escape (`65 Läufe = 130 Bytes` für `16×16` Quadrat, `80 Bytes` komplett schwarz, `20.000 Bytes` Worst-Case), `gzip`-Entropie (`/dev/zero` vs. `/dev/urandom`).
  - **Aufg. 2:** SVG im Texteditor (`<rect rx>`, 6 `<circle>`, `<text>`, Bézier-`<path>`, SMIL-`<animate>` für blinzelnde Pupille).
  - **Aufg. 3:** Hexspeak (`0xC0DE`, `0xAFFE`, `0xBEEF`, `0xF00D`, `0xCAFFE`, `0xDEAD`, `0xABBA`, Java `.class` `0xCAFEBABE`), Kopfrechnen Hex/Binär/Oktal, CPU-Lichtweg (`1,25 m` bei `2,4 GHz`), RSA `2^2048` (`617` Dezimalstellen), Produkt zweier `1024-Bit`-Zahlen (`2048 Bits`).
  - **Aufg. 4:** Video-RAM & RAMDAC (`256 × 192` @ 4 Bit + 16-Farben-Palette = `24.600 Bytes`), >16 Farben @ 50 Hz per Raster-Interrupt oder Temporal Dithering.
- **Gebraucht für LERNEN:** Vertiefung von VL 09/10 (RLE, Entropie, SVG, Grafikspeicher) und Zahlensystemen.
- **Gebraucht für ÜBUNGEN & PRÜFUNGEN:** Direktes Training für Rechenaufgaben zu RLE, TrueColor/Paletten und Hexadezimalzahlen.
