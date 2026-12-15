/**
 * Beispiel 2: Methoden, Step Into / Step Out und Call Stack.
 * Berechnet n! (Fakultaet) und die Quersumme einer Zahl.
 */
public class Fakultaet {

    static int fakultaet(int n) {
        int ergebnis = 1;
        for (int i = 2; i <= n; i++) {
            ergebnis = ergebnis * i;
        }
        return ergebnis;
    }

    static int quersumme(int zahl) {
        int summe = 0;
        while (zahl > 0) {
            summe = summe + zahl % 10;
            zahl = zahl / 10;
        }
        return summe;
    }

    static void ausgeben(int zahl) {
        int f = fakultaet(zahl);
        int q = quersumme(f);
        System.out.println(zahl + "! = " + f + ", Quersumme = " + q);
    }

    public static void main(String[] args) {
        ausgeben(5);
        ausgeben(6);
    }
}
