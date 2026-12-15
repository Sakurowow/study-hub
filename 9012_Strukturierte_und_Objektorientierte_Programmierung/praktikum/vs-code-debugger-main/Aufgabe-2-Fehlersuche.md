# Debugger-Aufgabe 2: Fehlersuche

Das Programm soll

- die Summe aller **geraden** Zahlen von 1 bis 10 berechnen (erwartet: **30**),
- die **größte** Zahl eines Feldes finden (erwartet: **9**).

Beide Ausgaben sind falsch. Finden Sie die zwei Fehler **mit dem Debugger**.

## Code

Legen Sie eine Datei `Fehlersuche.java` an:

```java
public class Fehlersuche {

    static int summeGerade(int bis) {
        int summe = 0;
        for (int i = 1; i < bis; i++) {
            if (i % 2 == 0) {
                summe = summe + i;
            }
        }
        return summe;
    }

    static int maximum(int[] werte) {
        int max = 0;
        for (int i = 0; i < werte.length; i++) {
            if (werte[i] < max) {
                max = werte[i];
            }
        }
        return max;
    }

    public static void main(String[] args) {
        System.out.println("Summe gerader Zahlen bis 10: " + summeGerade(10));

        int[] zahlen = {4, 9, 2, 7};
        System.out.println("Maximum: " + maximum(zahlen));
    }
}
```

## Aufgaben

1. Setzen Sie einen Breakpoint in `summeGerade` auf die Zeile `summe = summe + i;` und starten Sie den Debugger. Mit **Continue** (F5) springen Sie zum nächsten Durchlauf. Welche Werte von `i` werden aufsummiert? Fehlt eine Zahl?
2. Setzen Sie einen Breakpoint in `maximum` auf die Zeile `if (werte[i] < max)`. Beobachten Sie `max` und `werte[i]` im Bereich *Variables*. Wann wird `max` geändert?
3. Beheben Sie beide Fehler und prüfen Sie die Ausgaben.

## Zusatzaufgabe

Setzen Sie einen **bedingten Breakpoint** (Rechtsklick auf den roten Punkt, *Edit Breakpoint*, Ausdruck) mit der Bedingung `i == 8` und prüfen Sie, ob die Schleife diese Zahl erreicht.
