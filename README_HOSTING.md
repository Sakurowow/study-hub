# Study Hub v10 — Einmal auf GitHub Pages hosten, immer aktuell teilen

Study Hub v10 enthält **alle 6 Fächer des 1. Semesters** (SOOP · GdI · Mathe · BWL · E-Government · MCI & Usability) inklusive eingebettetem PowerPoint-Folien-Viewer (`slides/`), Podcasts (`audio/`) und ~200 Übungen + Karteikarten je Fach.

## Auf GitHub Pages veröffentlichen (Empfohlen)
1. Neues Repository auf GitHub erstellen (z. B. `study-hub`).
2. Im Projektordner `git init`, `git add .`, `git commit -m "Study Hub v10"` und `git push` ausführen.
   - Die Datei `.gitignore` schließt automatisch alle rohen Arbeitsordner (`E-Government/`, `Mathe/`, `BWL/`, `GDI/`, `Notes/`, `Zusatz/`) und übergroße `.mp4`-Videos (> 100 MB) aus — alle für die Webseite benötigten Folien-PDFs liegen sauber benannt in `slides/` und Podcasts in `audio/`.
   - Die Datei `.nojekyll` sorgt dafür, dass GitHub Pages alle Ordner direkt und schnell ausliefert.
3. In den GitHub-Repository-Einstellungen unter **Pages** den Branch `main` und den Ordner `/ (root)` auswählen.
4. Fertig — alle Kommiliton:innen öffnen dauerhaft **denselben Link**: `https://<dein-name>.github.io/study-hub/`.

## Neue Vorlesungen oder Podcasts hinzufügen
- Neue Vorlesungs-PDF nach `slides/<fach>/` kopieren und in `subjects/<fach>/lectures.js` verlinken.
- Optional eine Podcast-MP3 (z. B. aus NotebookLM) als `audio/<vorlesungs-id>.mp3` ablegen — der integrierte Player erkennt sie automatisch.
- Oder direkt in der App unter **Update & Teilen** den 1-Klick-Chat-Prompt nutzen und das JSON einspielen.
