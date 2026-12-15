[:arrow_backward: Zurück zur Aufgabenübersicht](https://gitlab.hsrw.eu/lv-programmierung/skript/-/wikis/%C3%9Cbungen)
# Schleifen

## Aufgaben
### Aufgabe 1

Schreiben Sie ein Programm, das vom Benutzer eine positive Ganzzahl abfragt und die Summe der Zahlen von 1 bis zu dieser Ganzzahl ausgibt.

Beispiel der Programmausführung:
```
Zahl: 8
Summe 1 .. 8 = 36
```

### Aufgabe 2

Schreiben Sie ein Programm, das Eingaben des Benutzers entgegennimmt und diese aufaddiert. Sobald die Summe den Wert 100 überschritten hat, soll die Summe ausgegeben und das Programm beendet werden.

Beispiele des Programmablaufs (Es handelt sich um zwei verschiedene Durchläufe):
```
Zahl: 40          |   Zahl: 60
Zahl: 31          |   Zahl: 10
Zahl: 34          |   Zahl: 15
                  |   Zahl: 7000
Summe = 105       |
                  |   Summe = 7085
```

### Aufgabe 3

Schreiben Sie ein Programm, das vom Benutzer ein Intervall abfragt und alle ganzen Zahlen im gegebenen Intervall auflistet.

Beispiel der Programmausführung:
```
Untere Grenze: 3
Obere Grenze: 8
Die Reihe lautet: 3 4 5 6 7 8
```

### Aufgabe 4

Schreiben Sie ein Programm, das vom Benutzer ein Intervall abfragt und alle Zahlen dieses Intervalls ausgibt, die entweder durch 3 oder durch 4 teilbar sind, aber nicht durch beide.

Beispiel der Programmausführung:
```
Untere Grenze: 15
Obere Grenze: 31
Die Reihe lautet: 15 16 18 20 21 27 28 30
```

### Aufgabe 5

Schreiben Sie ein Programm, das vom Benutzer zwei Zahlen als Höhe und Breite eines Rechtecks abfragt und das Rechteck wie im Beispiel dargestellt ausgibt.

Beispiele der Programmausführung (Es handelt sich um zwei verschiedene Durchläufe):
```
Höhe: 3          |   Höhe: 3
Breite: 4         |   Breite: 2
                  |
****              |   **
****              |   **
****              |   **
```

### Aufgabe 6

Schreiben Sie ein Programm, das vom Benutzer zwei Zahlen als Höhe und Breite eines Rechtecks abfragt und das Rechteck wie im Beispiel dargestellt ausgibt.

Beispiele der Programmausführung (Es handelt sich um zwei verschiedene Durchläufe):
```
Höhe: 4          |   Höhe: 4
Breite: 3         |   Breite: 5
                  |
***               |   *****
* *               |   *   *
* *               |   *   *
***               |   *****
```

### Aufgabe 7

Gegeben sei die Reihe

```math
\displaystyle\sum_{i=1}^{n} \frac{1}{2i} = \frac{1}{2} + \frac{1}{4} + ... + \frac{1}{2n}
```

Schreiben Sie ein Programm, das die Zahl n vom Benutzer abfragt und die Summe ermittelt.

Beispiel der Programmausführung:
```
Zahl n: 5
Summe = 1.141666666666667
```

### Aufgabe 8

Gegeben sei die Leibnizsche Reihendarstellung der Kreiszahl $`\pi`$:

```math
\pi = 4 * ( \frac{1}{1} - \frac{1}{3} + \frac{1}{5} - \frac{1}{7} + \frac{1}{9} \mp ...)
```

Schreiben Sie ein Programm, das mit der oben genannten Formel und einer Schleife einen Näherungswert für $`\pi`$ berechnet. Das Programm soll vom Benutzer den maximalen Fehler $`\epsilon`$ abfragen und mit der Berechnung enden, sobald der im aktuellen Schleifendurchlauf berechnete Näherungswert für $`\pi`$ sich um weniger als $`\epsilon`$ vom Näherungswert des vorherigen Schleifendurchlaufs unterscheidet.

Beispiel der Programmausführung:
```
Epsilon eingeben: 0.0001
Pi = 3.1416426510898874
```

Beachten Sie, dass bei sehr kleinem $`\epsilon`$ (etwa ab < $`10^{-6}`$) die Laufzeit entsprechend der Rechenleistung Ihres Computers durchaus im Minuten- oder gar Stundenbereich liegen kann. Lassen Sie sich ggf. je Schleifendurchlauf den aktuellen Näherungswert für $`\pi`$ ausgeben, um das Programm zu beobachten.


## Musterlösung

[Lösung](https://gitlab.hsrw.eu/lv-programmierung/loesungen/loesung04/-/tree/master)

[:arrow_backward: Zurück zur Aufgabenübersicht](https://gitlab.hsrw.eu/lv-programmierung/skript/-/wikis/%C3%9Cbungen)