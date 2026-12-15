# Übungsblatt 09: Rekursion, UPN, KFZ-Regex, LZW & Entropie

- **Titel:** Übungsblatt 09: Rekursion, UPN, KFZ-Regex, LZW & Entropie (`gdi-u9`)
- **Quellen-Herkunft & Dateistatus:**
  - Original-PDF (vorhanden): [gdi-ueb-09.pdf](../../../slides/gdi/gdi-ueb-09.pdf) (2 Seiten)
  - Code-Quelle: [gdi-data.js](../../../subjects/gdi/gdi-data.js) (`GDI_SHEETS`, `gdi-u9`, Aufgaben `gdi-221` bis `gdi-225`)
  - Verknüpfte Vorlesung: `gdi-vl-09` in [lectures.js](../../../subjects/gdi/lectures.js) (`extraPdfs`)
- **Inhalt & Kernthemen:**
  - **Aufg. 1 (UPN):** `2 100 4 20 10 / * - +` mit Stack berechnen (`94`), Infix `z + 1 / ((a+b)*(c+d))` in UPN (`z 1 a b + c d + * / +`).
  - **Aufg. 2 (Ackermann):** `f(0,0)=1`, `f(1,2)=4`, `f(2,1)=5`; `f(4,2)` in Java -> `StackOverflowError` (hyperexponentielles Wachstum `2^65536 - 3`).
  - **Aufg. 3 (KFZ-Regex):** Technischer Regex für deutsche KFZ-Kennzeichen inkl. Umlaute, H/E-Suffixe, kommunaler Fahrzeuge und Bund (`BD`, `BP`, `BW`, `THW`, `Y`, `X`).
  - **Aufg. 4 (LZW):** `Info1Info2Info3Info4abaabaaabaaaabaaabaaInformatik` (`50` ASCII = `400 Bits`) -> `30` 12-Bit-Codes (`360 Bits`, `10 %` Einsparung).
  - **Aufg. 5 (Entropie):** Präfixfreie Codierung von `"Wettbewerbsstress"` (`17 × 16 = 272 Bits`) -> `52 Bits` Daten (`80,88 %`) + `112 Bits` Meta-Info = `164 Bits` (`39,71 %` Gesamteinsparung).
- **Gebraucht für LERNEN:** Vertiefung von UPN, Rekursion, Regex, LZW und Entropie-Codierung.
- **Gebraucht für ÜBUNGEN & PRÜFUNGEN:** Direktes Training für Kompressions- und UPN-Aufgaben.
