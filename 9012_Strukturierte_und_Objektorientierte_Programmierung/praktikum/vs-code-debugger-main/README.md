# Debugger in Visual Studio Code

Materialien zur Einheit „Debugger“ im Praktikum für SOOP (Hochschule Rhein-Waal, WS 2026/27). Hier finden Sie die Folien, die Übungsaufgaben, den Spickzettel und die Beispielprogramme.

## Inhalt

| Datei | Wofür |
| --- | --- |
| [HSRW_Debugger-Einfuehrung.pdf](HSRW_Debugger-Einfuehrung.pdf) | Folien der Einführung |
| [Spickzettel-Debugger.pdf](Spickzettel-Debugger.pdf) | Spickzettel (A4, zum Ausdrucken): Vorgehen, Tastenkürzel, Tipps |
| [Aufgabe-1-Notenrechner.md](Aufgabe-1-Notenrechner.md) | Aufgabe 1: Warum stimmt der Durchschnitt nicht? |
| [Aufgabe-2-Fehlersuche.md](Aufgabe-2-Fehlersuche.md) | Aufgabe 2: Zwei Fehler in einem Programm finden |
| [Codebeispiele/](Codebeispiele) | Programme zum Ausprobieren und für die Aufgaben |

## Voraussetzungen

- Visual Studio Code mit dem *Extension Pack for Java* (im Lehrpool bereits eingerichtet). Der Java-Debugger ist darin enthalten.
- Ein Java-Projekt mit einem `src`-Ordner, wie Sie es in der Git-Einführung angelegt haben.

## So gehen Sie vor

1. **Beispiele ausprobieren:** Kopieren Sie die Dateien aus [Codebeispiele](Codebeispiele) in den Ordner `src` Ihres Projekts. Beginnen Sie mit `Summe.java` und `Fakultaet.java`, um Breakpoints, Step Over, Step Into und den Call Stack kennenzulernen.
2. **Aufgabe 1 bearbeiten:** [Notenrechner](Aufgabe-1-Notenrechner.md). Der Code steht auf dem Aufgabenblatt und in [Codebeispiele/Notenrechner.java](Codebeispiele/Notenrechner.java).
3. **Aufgabe 2 bearbeiten:** [Fehlersuche](Aufgabe-2-Fehlersuche.md). Der Code steht ebenfalls auf dem Aufgabenblatt und in [Codebeispiele/Fehlersuche.java](Codebeispiele/Fehlersuche.java).
4. **Spickzettel nutzen:** Wenn Sie nicht weiterkommen, hilft der [Spickzettel](Spickzettel-Debugger.pdf).

Bei beiden Aufgaben gilt: Finden Sie die Ursache **mit dem Debugger**, nicht mit `System.out.println`. Überlegen Sie vorher, welchen Wert Sie erwarten.

## Die Beispielprogramme

| Datei | Thema |
| --- | --- |
| [Summe.java](Codebeispiele/Summe.java) | Schleife und Variablen verfolgen (läuft fehlerfrei) |
| [Fakultaet.java](Codebeispiele/Fakultaet.java) | Methoden, Step Into / Step Out und Call Stack (läuft fehlerfrei) |
| [Notenrechner.java](Codebeispiele/Notenrechner.java) | Aufgabe 1: enthält einen Fehler |
| [Fehlersuche.java](Codebeispiele/Fehlersuche.java) | Aufgabe 2: enthält zwei Fehler |

## Kurzüberblick Debugger

- **Breakpoint** setzen: Klick links neben die Zeilennummer (roter Punkt).
- **Starten:** über *Debug* oberhalb von `main` oder mit `F5`.
- **Steuern:** `F5` Continue, `F10` Step Over, `F11` Step Into, `Umschalt+F11` Step Out, `Umschalt+F5` Stop.
- **Ansehen:** *Variables*, *Watch* und *Call Stack* in der Debug-Ansicht.
- Der Debugger hält **vor** der markierten Zeile an, sie ist noch nicht ausgeführt.

Mehr dazu auf dem [Spickzettel](Spickzettel-Debugger.pdf).

## Debugger und Jack-Plugin

Debuggen Sie erst Ihr Programm und testen Sie es danach im Jack-Plugin ab. So erkennen Sie, **warum** ein Test fehlschlägt, statt nur zu sehen, dass er es tut.

## Fragen

Bei Fragen wenden Sie sich an Ihre Betreuenden im Praktikum oder schreiben Sie uns:
[marius.kaul@hochschule-rhein-waal.de](mailto:marius.kaul@hochschule-rhein-waal.de), [fabian.lennartz@hochschule-rhein-waal.de](mailto:fabian.lennartz@hochschule-rhein-waal.de)
