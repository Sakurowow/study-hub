/**
 * Beispiel 1: Schleife und Variablen verfolgen.
 * Berechnet die Summe der Zahlen von 1 bis n.
 */
public class Summe {

    public static void main(String[] args) {
        int n = 5;
        int summe = 0;

        for (int i = 1; i <= n; i++) {
            summe = summe + i;
        }

        System.out.println("Summe von 1 bis " + n + " = " + summe);
    }
}
