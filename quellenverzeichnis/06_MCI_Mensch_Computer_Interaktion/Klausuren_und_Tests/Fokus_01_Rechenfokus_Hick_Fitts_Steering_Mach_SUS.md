# Fokus-Modul 01 (`mci-p1`): Rechen-Fokus (Hick, Fitts, Steering, Mach & SUS)

- **Quellen-Herkunft & Dateistatus:**
  - Code-Quelle: [mci-data.js](../../../subjects/mci/mci-data.js) (`getProjects()`, `id: 'mci-p1'`)
  - Prüfungs-Hinweis: `getExamGroups()` und `getKlausuren()` sind in MCI leer (`[]`, Testat-Fach); `mci-p1` bündelt alle quantitativen Schwerpunktaufgaben.

## Inhalt & Kernthemen
- **Hick-Hyman-Gesetz:** `RT = a + b · log2(n)` (a ≈ 50 ms, b ≈ 150 ms).
- **Fitts’ Law:** `MT = a + b · log2(D/W + 1)` (W = Zielbreite in Bewegungsrichtung, logarithmisch; macOS `W → ∞` → 50 ms vs. Windows 321 ms).
- **Steering Law:** `T = a + b · (W / H)` (W = Pfadlänge, H = Kanalhöhe, linear!).
- **Mach’sche Bänder:** Stufenkante mit 10 % lateraler Hemmung (`80/80/88 | 8/16/16`).
- **SUS-Score:** `(Σ(Pos−1) + Σ(5−Neg)) × 2,5` (0–100, Ø ≈ 68).

## Gebraucht für LERNEN
- Sicheres Beherrschen aller MCI-Formeln und Variablenfallen.

## Gebraucht für ÜBUNGEN & PRÜFUNGEN
- Zugeordnete Aufgaben: `mci-74`, `mci-114`, `mci-119`, `mci-120`, `mci-122`, `mci-123`, `mci-170`.
