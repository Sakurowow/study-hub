# VL 07: Rekursion

## 1. Quellen-Herkunft & Dateistatus
- **Code-Quelle:** [`subjects/soop/lectures.js`](../../../subjects/soop/lectures.js) (`id: 'soop-vl-07'`, Skript Kap. 07)
- **Folien-PDF:** [`slides/soop/soop-theorie.pdf`](../../../slides/soop/soop-theorie.pdf) (vorhanden)
- **Audio-Status:** TTS `podcastScript` vorhanden (6 Min); keine physische MP3-Datei in `audio/`

## 2. Inhalt & Kernthemen
- Aufbau rekursiver Methoden: Abbruchbedingung (Basisfall) vor dem Rekursionsschritt (Problemverkleinerung).
- Call-Stack, Rückweg-Berechnung, `StackOverflowError` bei fehlendem Basisfall, Endrekursion (Euklidischer ggT).
- Klassiker: Fakultät, Fibonacci, Quersumme (`n / 10`), String-Reverse, Palindrom (`substring(1, s.length() - 1)`), Türme von Hanoi.
- Array-Rekursion: Wrapper-Methode mit Index `pos` vs. `Arrays.copyOfRange`.

## 3. Gebraucht für LERNEN
- Nachvollziehen des Call-Stacks und Unterscheiden von Iteration vs. Rekursion (Laufzeit vs. Stack-Speicher).

## 4. Gebraucht für ÜBUNGEN & PRÜFUNGEN
- Relevant für **Testat 3**, **Übung 07–08** und **Rekursionsaufgaben in Probeklausuren**.
