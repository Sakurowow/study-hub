/**
 * Beispiel 4 (Aufgabe): Zwei Fehler verstecken sich in diesem Programm.
 * Es soll die Summe aller geraden Zahlen von 1 bis 10 berechnen (erwartet: 30)
 * und die groesste Zahl eines Feldes finden (erwartet: 9).
 */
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
