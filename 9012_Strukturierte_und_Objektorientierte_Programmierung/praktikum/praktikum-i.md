[:arrow_backward: Zurück zur Aufgabenübersicht](https://gitlab.hsrw.eu/lv-programmierung/praktika-adventure-game/ws2627)

# Folien aus der Veranstaltung

Folien aus der ersten Praktikumsveranstaltung:

[HSRW_Git-Einfuehrung.pdf](uploads/34611a6a3b069a93eed6ce5cfeb2adc9/HSRW_Git-Einfuehrung.pdf)

# Aufgaben für die erste Praktikumsabnahme am 10. November 2026

> [!note]
> **Vorstellung der Aufgaben: 27.10.2026**
>
> **Abnahme im Praktikum: 10.11.2026**

## Hinweise zu den Aufgaben

Git kann sowohl über die GitLab-Benutzeroberfläche, Anwendungen wie u.a. [Sourcetree][tree], als auch über die Kommandozeile genutzt werden. Grundsätzlich sind alle Varianten valide Möglichkeiten mit Git zu arbeiten und je nach Anwendungsfall gibt es unterschiedliche Gründe, die für oder gegen eine der Varianten sprechen. So besteht z.B. die Möglichkeit, dass Sie zukünftig auch auf einem Server ohne Benutzeroberfläche arbeiten müssen und auf die Kommandozeile angewiesen sind.

Dementsprechend können Sie die folgenden Aufgaben gerne nach Ihren persönlichen Vorlieben bearbeiten. Gehen Sie aber davon aus, dass bei der Praktikumsabnahme immer die Möglichkeit besteht, dass wir die zugehörigen Kommandozeilenbefehle abfragen und Sie diese gegebenenfalls auch demonstrieren sollen.

Alle Programmieraufgaben in diesem und auch in den folgenden Praktika sollen - sofern nicht anders angegeben - in Visual Studio Code mit Java :coffee: bearbeitet werden.

[tree]: <https://www.sourcetreeapp.com/>

## Aufgabe 1: Erste Schritte mit Git

Erstellen Sie entsprechend der Anleitung aus dem Praktikum und den zugehörigen Folien ein neues GitLab-Projekt in Ihrem persönlichen Namespace und geben Sie dem Projekt einen geeigneten Namen. Lesen Sie hierzu ggf. vorab die Aufgabenstellung in [Aufgabe 2](https://gitlab.hsrw.eu/lv-programmierung/praktika-adventure-game/ws2627/praktikum-i/-/wikis/home#aufgabe-2-ascii-art-input).

Dieses Projekt sollen Sie für die Bearbeitung der folgenden Aufgaben nutzen. Versuchen Sie, Änderungen fortlaufend von Ihrer lokalen Entwicklungsumgebung zu dem gerade erstellten Remote-Repository zu pushen. Nutzen Sie bitte eine `.gitignore`. Im Remote-Repository sollen lediglich die Java-Dateien, die `.gitignore` selbst und nach Belieben ein Readme liegen.

Falls Sie sich unsicher sind, finden Sie alle benötigten Befehle auf den bereitgestellten Folien.

## Aufgabe 2: ASCII Art Input

a) Arbeiten Sie mit dem `Java Scanner` um dem User die Eingabe einer ASCII-Art Grafik über die Konsole zu ermöglichen. Die Eingabe soll zeilenweise eingelesen werden und im Anschluss als Grafik ausgegeben werden.

Ihr Programm soll auf eine feste Anzahl von ASCII-Art Zeilen ausgelegt sein. Dies bedeutet, wenn Ihre Grafik z.B. aus 9 Zeilen besteht, dann benötigen Sie auch 9 Zeilen Programmcode mit einer der Scanner-Methoden (`next(), nextLine()`), um Ihre Grafik vollständig einzulesen.

Untersuchen Sie den Unterschied zwischen `next(), nextLine()` oder auch `nextDouble()`.  Welche Methode eignet sich für diese Aufgabe am besten und warum?

Beispiel:
```
Geben Sie Ihre ASCII-Art zeilenweise ein:
Geben Sie die 1. Zeile ein:
             /\   /\
Geben Sie die 2. Zeile ein:
	    |  o o  |
Geben Sie die 3. Zeile ein:
	    \ = T = /
Geben Sie die 4. Zeile ein:
	     /     \
Geben Sie die 5. Zeile ein:
      /    /      /
Geben Sie die 6. Zeile ein:
usw.
```
Ihre finale Eingabe lautet:
```
	       /\   /\
	      |  o o  |
	      \ = T = /
	       /     \
         /    /      /
        //   /      /
        \\  /      ||
         \\  _     |
          \ ______)|_) 
```

**Achtung:** Spätestens jetzt sollten Sie die Lösung einmal committen und pushen! Der Commit sollte eine passende Commit-Nachricht haben.

b) Erweitern Sie Ihre Lösung aus 2a), so dass nur ASCII-Zeichen akzeptiert werden. Die ASCII-Art Eingabe soll daraufhin überprüft werden, ob  Zeichen enthalten sind, welche nicht den 128-ASCII-Symbolen entsprechen. Für den Fall, dass die Eingabe ein solches Zeichen enthält, soll anstatt der ASCII-Art Grafik folgende Information ausgegeben werden:

_Ihre Eingabe enthält mind. ein Zeichen (fehlerhafte Eingabe: ö), das kein ASCII-Zeichen ist._

Die Ausgabe enthält also auch das falsche Zeichen, welches bei der Überprüfung gefunden worden ist.
Hinweis: Recherchieren Sie die Methode `charAt(...)` und arbeiten Sie u.a. mit der Anzahl der ASCII-Zeichen, die Ihre statische Grafik ausmacht.

Committen und pushen Sie die abgeänderte Aufgabe und vergeben Sie eine Commit-Nachricht, die die Änderungen sinnvoll beschreibt.

## Hinweise zur Praktikumsabnahme

Sie können sich für die Abnahme beispielhaft auf die folgenden Szenarien vorbereiten:
* Klonen Sie ihr Projekt an einen von uns vorgegeben Ort
* Führen Sie Änderungen an ihrem Quellcode durch und pushen Sie die Änderungen auf das Remote-Repository
* Fügen Sie Ihrem Projektordner eine neue Datei hinzu und ergänzen Sie diese in Ihrer `.gitignore`
* Führen Sie Änderungen am Remote-Repository durch und aktualisieren Sie den Status auf ihrem lokalen Repository

Sie sollten die Git-Syntax für die oben genannten Beispiele auch für die Kommandozeile beherrschen. Die obige Liste ist nicht vollständig, rechnen Sie auch mit anderen Fragen aus dem Praktikumskontext. Darüber hinaus müssen Sie selbstverständlich auch Ihren Quellcode selbst aus Aufgabe 2 erklären können.