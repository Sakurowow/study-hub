[:arrow_backward: Zurück zur Aufgabenübersicht](https://gitlab.hsrw.eu/lv-programmierung/praktika-adventure-game/ws2627)

# Folien aus der Veranstaltung

Folien zum Adventure-Game (Spielfeld, Spielregeln, ASCII-Art und Beispiel für dieses Praktikum):

[HSRW_Adventure-Einfuehrung.pdf](uploads/2f96b6f56ae2404fe1dbd95b1dd13690/HSRW_Adventure-Einfuehrung.pdf)

# Aufgaben für die zweite Praktikumsabnahme am 12. Januar 2027

> [!note]
> **Vorstellung der Aufgaben: 15.12.2026**
>
> **Abnahme im Praktikum: 12.01.2027**

## Hinweise zu den Aufgaben

Bearbeiten Sie die Aufgaben wie in Praktikum I in Visual Studio Code mit Java :coffee: und versionieren Sie Ihre Lösung in Ihrem GitLab-Projekt. Committen und pushen Sie nach jeder Teilaufgabe mit einer passenden Commit-Nachricht.

Auf der Raumstation des Adventure-Games gibt es sieben Symbole, die an den Übergängen zwischen den Zuständen (Räumen) liegen. Für alle Aufgaben gilt die folgende Zuordnung von Index, Symbol und Kurzzeichen:

| Index | Symbol | Kurzzeichen |
| ----- | ------ | ----------- |
| 0 | Alien | A |
| 1 | Blaster | B |
| 2 | Wurmloch | W |
| 3 | Teleporter | T |
| 4 | Schott (Sicherheitsschott) | S |
| 5 | Keycard | K |
| 6 | Energiekristall | E |

Im Code können Sie die Zuordnung zum Beispiel so als Kommentar festhalten:

```java
// Alien       // 0  A
// Blaster     // 1  B
// Wurmloch    // 2  W
// Teleporter  // 3  T
// Schott      // 4  S
// Keycard     // 5  K
// Kristall    // 6  E
```

> [!important]
> Auf den Folien und in den Grafiken sind die Zustände ab **1** nummeriert. Im Array beginnt die Zählung wie in Java üblich bei **0**: Zustand 1 der Folien steht im Array an Index 0, Zustand 2 an Index 1 usw.

## Aufgabe 1: Spielfeld kodieren

Speichern Sie das verkleinerte Spielfeld von der Folie „Beispiel Praktikum II“ in einem dreidimensionalen `int`-Array ab.

![Verkleinertes Spielfeld als Graph](uploads/351916d2c4aa28782ab9c33bd57974da/praktII_graph.png)

Die Datenstruktur ist so aufgebaut:

- `gameboard[von][nach]` ist ein `int`-Array mit den Indizes aller Symbole, die auf dem Übergang von Zustand `von` zu Zustand `nach` liegen.
- `{}` (leeres Array) bedeutet: Es gibt keinen Übergang von `von` nach `nach`.
- `{0}` bedeutet: Es gibt einen Übergang, und auf ihm liegt das Symbol mit Index 0 (Alien).

Die folgende Tabelle veranschaulicht das Konzept für die ersten vier Zustände:

- Zeile 1, Spalte 2: Zustand 0 hat einen Übergang zu Zustand 1 mit Index 0. Index 0 steht für das Symbol Alien.
- Zeile 2, Spalte 4: Zustand 1 hat einen Übergang zu Zustand 3 mit Index 5. Index 5 steht für das Symbol Keycard.

| state  | state 0 | state 1 | state 2 | state 3 |
| ------ | ------- | ------- | ------- | ------- |
|    0   |   { }   |   {0}   |   { }   |   { }   |
|    1   |   { }   |   { }   |   {2}   |   {5}   |
|    2   |   {1}   |   { }   |   { }   |   { }   |
|    3   |   { }   |   { }   |   { }   |   { }   |

usw.

Ob ein Zustand Startzustand, Endzustand oder normaler Zustand ist, steht in einer **zusätzlichen letzten Zeile** des Arrays. Sie enthält für jeden Zustand genau einen Eintrag:

- `{1}` für den Startzustand
- `{2}` für einen Endzustand
- `{0}` für einen normalen Zustand

| ... | ... | ... | ... | ... | ... | ... |
| ------ | ------ | ------ | ------ | ------ | ------ | ------ |
|   -    |    {1}    |    {0}    |    {0}    |    {0}    |    {0}    |    {2}    |

Ein Spielfeld mit `n` Zuständen hat also `n + 1` Zeilen und `n` Spalten.

Hier zwei vollständige Beispiele, die wir im Praktikum am 15.12.2026 gemeinsam besprechen: `gameAFS_praII` ist das verkleinerte Spielfeld (Folie „Beispiel Praktikum II“), `gameAFS_origin` das große Spielfeld (Folie „Das Adventure-Problem“).

```java
static int[][][] gameAFS_praII = {
			{{},{0},{},{},{},{}},
			{{},{},{2},{5},{},{}},
			{{1},{},{},{},{},{}},
			{{},{},{},{},{4},{}},
			{{},{},{},{},{},{6}},
			{{},{},{},{4},{},{}},
			{{1},{0},{0},{0},{0},{2}}
	};

static int[][][] gameAFS_origin = {
			{{},{0},{},{},{},{},{},{},{},{},{},{},{1},{},{},{}},
			{{},{},{2},{1},{},{},{},{},{},{},{},{},{},{},{},{}},
			{{1},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{}},
			{{},{},{},{},{4},{},{4},{},{},{5},{3},{},{},{},{},{}},
			{{},{},{},{},{},{6},{},{},{},{},{},{},{},{},{},{}},
			{{},{},{},{4},{},{},{},{},{},{},{},{},{},{},{},{}},
			{{},{},{},{},{},{},{},{6},{},{},{},{},{},{},{},{}},
			{{},{},{},{},{},{},{},{},{1},{},{},{},{},{},{},{}},
			{{},{},{},{5},{},{},{},{},{},{},{},{},{},{},{},{}},
			{{},{},{},{0},{},{},{},{},{},{},{},{},{},{},{},{}},
			{{},{},{},{},{},{},{},{},{},{},{},{2},{},{},{},{}},
			{{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{}},
			{{},{},{},{},{},{},{},{},{},{},{},{},{},{6},{},{}},
			{{},{},{},{},{},{},{},{},{},{},{},{},{},{},{0},{}},
			{{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{4}},
			{{},{},{},{},{},{},{},{},{},{},{},{6},{},{},{},{}},
			{{1},{0},{0},{0},{0},{0},{0},{0},{0},{0},{0},{2},{0},{0},{0},{0}}
	};
```

Tipp: Suchen Sie jeden Übergang der Grafik oben im Array `gameAFS_praII` und vergleichen Sie das Symbol. So prüfen Sie, ob Sie die Kodierung verstanden haben.

## Aufgabe 2: Spielfeld ausgeben

a) Schreiben Sie ein Programm, das ein **beliebiges Spielfeld** in der Kodierung aus Aufgabe 1 als Tabelle in der Konsole ausgibt. Implementieren Sie dazu die folgende Methode:

```java
public static String createTable(int[][][] gameboard, int n, int currentState) {
     // Lösung
}
```

- `gameboard` ist das Spielfeld in der Kodierung aus Aufgabe 1.
- `n` ist die Anzahl der Zustände, also die Anzahl der Zeilen ohne die letzte Zeile mit Start- und Endzuständen (`n == gameboard.length - 1`).
- `currentState` ist der Zustand, in dem sich der Spieler oder die Spielerin gerade befindet. Sie brauchen den Parameter erst in Teil d).
- Die Methode gibt nichts selbst aus, sondern liefert die komplette Tabelle als `String` zurück. Die Ausgabe erfolgt danach zum Beispiel mit `System.out.println(createTable(gameAFS_praII, 6, 0));`.

Die Tabelle hat eine Zeile pro Ausgangszustand (`von`) und eine Spalte pro Zielzustand (`nach`), dazu eine Kopfzeile und eine Kopfspalte mit den Zustandsnummern. In jeder Zelle, zu der es einen Übergang gibt, steht die ASCII-Art-Grafik des Symbols; Zellen ohne Übergang bleiben leer. Achten Sie darauf, dass alle Zellen gleich breit sind, damit die Tabelle in der Konsole gerade bleibt.

Gehen Sie in Teil a) davon aus, dass zwischen zwei Zuständen höchstens ein Übergang mit genau einem Symbol existiert.

Sie können eigene ASCII-Art-Grafiken entwerfen oder die folgenden Vorschläge verwenden (je drei Zeilen):

```
Alien (0)    Blaster (1)   Wurmloch (2)   Teleporter (3)

  \_/        ,__            .--.           ____
 (o.o)       [==]=-        ( () )          ||||
  /"\         ||            '--'          (____)

Schott (4)   Keycard (5)   Energiekristall (6)

 |=||=|      +---+           /\
 |=||=|      |# =|          <**>
 |=||=|      +---+           \/
```

> [!tip]
> Ein Backslash `\` und ein Anführungszeichen `"` müssen in einem Java-String maskiert werden: `"\\"` bzw. `"\""`.

Zum Testen können Sie das Spielfeld `gameAFS_praII` aus Aufgabe 1 verwenden. **Für die Abnahme müssen Sie live ein neues Spielfeld aus GitLab holen, und zwar mit den im Praktikum vorgestellten `git`-Befehlen auf der Kommandozeile.** Ihre Methode `createTable` muss dieses Spielfeld ausgeben können, ohne dass Sie sie dafür anpassen.

b) Passen Sie Ihre Lösung aus a) so an, dass zwischen zwei Zuständen auch **mehrere Symbole** auf einem Übergang liegen können. Sie müssen dafür keine neuen ASCII-Art-Grafiken erstellen: Es reicht, jedes Symbol mit seinem Kurzzeichen (A, B, W, T, S, K, E) in die Zelle zu schreiben, zum Beispiel `A B` für Alien und Blaster.

Mehrere Symbole auf einem Übergang sind **alternative Optionen**: Wer den Übergang durchläuft, wählt genau eine davon aus. Liegen zum Beispiel Alien und Blaster auf dem Übergang von Zustand 0 zu Zustand 1, entscheidet der Spieler oder die Spielerin beim Zug, ob er oder sie dem Alien begegnet oder den Blaster einsammelt. Ihre Tabelle muss deshalb alle Optionen eines Übergangs anzeigen, damit man sich entscheiden kann. Die Auswahl selbst setzen Sie im Konsolenspiel in Aufgabe 3 um.

Zum Testen ändern Sie Ihr Array aus Aufgabe 1: Setzen Sie den Eintrag von Zustand 0 zu Zustand 1 auf `{0,1}` (Alien und Blaster).

c) Überlegen Sie sich, wie Sie zusätzlich den **Start- und den Endzustand** anzeigen können, und ergänzen Sie Ihre Lösung aus b). Die Information steht in der letzten Zeile des Arrays (siehe Aufgabe 1). Die Darstellung ist Ihnen überlassen, im Beispiel unten steht sie als eigene Zeile unter der Tabelle.

d) Heben Sie den Zustand `currentState` hervor, in dem sich der Spieler oder die Spielerin gerade befindet, und ergänzen Sie Ihre Lösung aus c). Auch hier ist die Darstellung frei, zum Beispiel mit einem Pfeil `-->` vor der Zeilennummer.

Hier ein Beispiel für eine solche Tabelle mit dem Spielfeld `gameAFS_praII`. Der Spieler steht gerade in Zustand 4 (im Array: Index 3); die letzte Zeile zeigt Startzustand (1) und Endzustand (2):

![Spielfeld gameAFS_praII als Tabelle in der Konsole](uploads/84f8632e7005ee32db2b095c9cdb0fe4/praktII_spielfeld.png)

## Aufgabe 3: Einfaches Konsolenspiel

Zur Erinnerung die Spielregeln für **Level 1** (siehe Folien):

- **Start:** Das Spiel beginnt im Startzustand.
- **Ziel:** Einen Endzustand erreichen.
- **Kristall-Regel:** Man muss mindestens zwei Energiekristalle einsammeln.
- **Schott-Regel:** Durch ein Schott kommt man nur, wenn man vorher eine Keycard gefunden hat. Eine Keycard darf beliebig oft verwendet werden.
- **Alien-Regel:** Trifft man auf ein Alien, muss man einen Blaster besitzen oder unmittelbar danach durch ein Wurmloch fliehen.

Aliens, Energiekristalle und Keycards sind unerschöpflich.

a) Entwerfen Sie ein Konzept für die **Game-Loop** in Level 1, also den Ablauf, der sich bei jedem Spielzug wiederholt. Orientieren Sie sich dabei an diesen Fragen:

- Wie startet das Spiel in der Konsole?
- Welche Aufforderungen werden an den Spieler oder die Spielerin gestellt?
- Wann soll das Spiel beendet werden?

Sie können Ihr Konzept zum Beispiel als Ablaufdiagramm, als Pseudocode oder als Abschnitt in Ihrem Readme festhalten. Zur Orientierung einige Anforderungen an das System:

- Ungültige Züge werden nicht erlaubt, und der Spieler oder die Spielerin wird darüber informiert (Beispiel: Ein Zug von Zustand 1 nach Zustand 6, obwohl es keinen solchen Übergang gibt).
- Hat der Spieler oder die Spielerin gewonnen, beendet das System das Spiel und gibt `Winner` in der Konsole aus.
- Der Spieler oder die Spielerin weiß immer, in welchem Zustand er oder sie sich gerade befindet.

b) Implementieren Sie Ihr Konzept aus a). Lesen Sie die Eingaben mit `Scanner` ein, den Sie aus Vorlesung und Übung kennen. Prüfen Sie jede Eingabe auf Zulässigkeit (zum Beispiel Text statt Zahl, Zustand außerhalb des Spielfelds, kein Übergang vorhanden) und informieren Sie den Spieler oder die Spielerin über fehlerhafte Eingaben.

Liegen auf dem gewählten Übergang mehrere Symbole (siehe Aufgabe 2b), fragt das Spiel nach, welche Option gewählt wird, und prüft auch diese Eingabe. Es gilt dann nur das gewählte Symbol für die Spielregeln.

Für die Abnahme muss das große Spielfeld `gameAFS_origin` bereits im Programm geladen sein (siehe Aufgabe 1 und 2). Das Spiel soll aber für **beliebige Spielfelder** in der Kodierung aus Aufgabe 1 funktionieren.

c) Ergänzen Sie Ihr Konzept (falls noch nicht geschehen) um eine visuelle Komponente: Geben Sie nach jedem gültigen Spielzug die Tabelle aus Aufgabe 2 aus und heben Sie dabei den aktuellen Zustand hervor. Ergänzen Sie Ihre Implementierung aus b).

## Hinweise zur Praktikumsabnahme

- Halten Sie Ihr Projekt im aktuellen Stand in GitLab bereit. Während der Abnahme holen Sie ein neues Spielfeld mit `git`-Befehlen auf der Kommandozeile (siehe Aufgabe 2a).
- Sie müssen Ihren Quellcode aus allen drei Aufgaben erklären können, insbesondere die Datenstruktur und die Methode `createTable`.
- Rechnen Sie auch mit Fragen zu den Spielregeln und zu Git aus Praktikum I.

## Optionale Erweiterungen

Wer mehr ausprobieren möchte, kann das Konsolenspiel freiwillig erweitern. Die folgenden Ideen sind **nicht Teil der Abnahme**; suchen Sie sich aus, was Sie interessiert.

**Spiel**

- **Inventar:** Zeigen Sie jederzeit an, was der Spieler oder die Spielerin gerade besitzt (Energiekristalle, Keycards, Blaster).
- **Weitere Regelsätze:** Implementieren Sie die Spielregeln für Level 2, 3 und 4 von den Folien.
- **Schwierigkeitsgrad:** Lassen Sie beim Spielstart auswählen, mit welchem Level (Regelsatz) gespielt wird.
- **Highscore:** Zählen Sie die Züge und merken Sie sich das beste Ergebnis, also den Sieg mit den wenigsten Zügen.

**Spielfelder**

- **Spielfeld aus einer Datei laden:** Lesen Sie das Spielfeld aus einer Textdatei ein, statt es fest im Code zu hinterlegen. Das Dateiformat legen Sie selbst fest.
- **Spielfeld-Editor:** Lassen Sie in der Konsole ein eigenes Spielfeld anlegen, also Zustände, Übergänge mit Symbolen sowie Start- und Endzustand.

**Komfort und Darstellung**

- **ASCII-Animationen:** Spielen Sie beim Durchlaufen eines Übergangs eine kleine Animation ab, zum Beispiel ein Alien, das auftaucht, oder ein Wurmloch, das sich dreht.
- **Farbige Ausgabe:** Heben Sie zum Beispiel den aktuellen Zustand oder die Symbole farbig hervor. Recherchieren Sie dazu ANSI-Escape-Codes; das Terminal in Visual Studio Code unterstützt sie.
- **Zugverlauf und Rückgängig:** Zeigen Sie die bisherigen Züge an und erlauben Sie, den letzten Zug rückgängig zu machen.
- **Spielstand speichern und laden:** Speichern Sie den aktuellen Zustand und das Inventar in einer Datei, damit man später weiterspielen kann.
