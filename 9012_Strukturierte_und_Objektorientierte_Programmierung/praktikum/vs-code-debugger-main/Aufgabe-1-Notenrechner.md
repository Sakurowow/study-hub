# Debugger-Aufgabe 1: Notenrechner

Das folgende Programm soll den Durchschnitt von vier Noten (1, 2, 3, 4) berechnen. Erwartet wird **2.5**, ausgegeben wird aber ein anderer Wert.

Finden Sie die Ursache **mit dem Debugger**, nicht mit `System.out.println`.

## Code

Legen Sie eine Datei `Notenrechner.java` an:

```java
public class Notenrechner {

    static double durchschnitt(int summe, int anzahl) {
        double schnitt = summe / anzahl;
        return schnitt;
    }

    static String bewertung(double schnitt) {
        if (schnitt <= 1.5) {
            return "sehr gut";
        } else if (schnitt <= 2.5) {
            return "gut";
        } else if (schnitt <= 3.5) {
            return "befriedigend";
        } else {
            return "ausreichend oder schlechter";
        }
    }

    public static void main(String[] args) {
        int note1 = 1;
        int note2 = 2;
        int note3 = 3;
        int note4 = 4;

        int summe = note1 + note2 + note3 + note4;
        double schnitt = durchschnitt(summe, 4);

        System.out.println("Durchschnitt: " + schnitt);
        System.out.println("Bewertung: " + bewertung(schnitt));
    }
}
```

## Aufgaben

1. Setzen Sie einen Breakpoint in der Zeile `int summe = ...` und starten Sie das Programm im Debugger.
2. Gehen Sie mit **Step Over** (F10) weiter. Welchen Wert hat `summe` im Bereich *Variables*?
3. Gehen Sie mit **Step Into** (F11) in die Methode `durchschnitt`. Welche Werte haben `summe` und `anzahl`?
4. Gehen Sie eine Zeile weiter. Welchen Wert hat `schnitt` jetzt? Woran liegt das?
5. Beheben Sie den Fehler und prüfen Sie das Ergebnis erneut im Debugger.

## Zusatzfrage

Geben Sie im Bereich *Watch* den Ausdruck `summe / anzahl` und `(double) summe / anzahl` ein. Was fällt auf?
