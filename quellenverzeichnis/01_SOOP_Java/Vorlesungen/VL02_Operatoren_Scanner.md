# VL 02: Operatoren & Scanner

## 1. Quellen-Herkunft & Dateistatus
- **Code-Quelle:** [`subjects/soop/lectures.js`](../../../subjects/soop/lectures.js) (`id: 'soop-vl-02'`, Skript Kap. 02–03)
- **Folien-PDF:** [`slides/soop/soop-theorie.pdf`](../../../slides/soop/soop-theorie.pdf) (vorhanden)
- **Audio-Status:** TTS `podcastScript` vorhanden (7 Min); keine physische MP3-Datei in `audio/`

## 2. Inhalt & Kernthemen
- Arithmetische Operatoren (`+`, `-`, `*`, `/`, `%`), Ganzzahldivision (`5 / 2 == 2`, `4 / 3 == 1`) und Modulo (`%`) für Teilbarkeit und Ziffernextraktion (`n % 10`, `n / 10`).
- Explizite Typumwandlung (Typecast `(int) d`, `(double) a / b`, `char` ↔ `int`).
- Eingaben mit `java.util.Scanner` (`nextInt`, `nextDouble`, `next`, `nextLine`, `next().charAt(0)`).
- **JACK-Regel:** Genau EIN `Scanner(System.in)` in `main()` und Pufferleerung (`sc.nextLine()`) nach `nextInt()`/`nextDouble()`.

## 3. Gebraucht für LERNEN
- Verstehen der Ganzzahldivisions-Falle und des Scanner-Pufferverhaltens.

## 4. Gebraucht für ÜBUNGEN & PRÜFUNGEN
- Zwingend für **Testat 1**, **Miniprojekt 1** (`Aufgabe02` Kugelvolumen `4.0 / 3.0`, `Aufgabe03` Tag→Datum) und alle Scanner-Aufgaben in `exercises.js`.
