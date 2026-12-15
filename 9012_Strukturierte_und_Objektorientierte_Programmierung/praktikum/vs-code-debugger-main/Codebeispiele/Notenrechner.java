/**
 * Beispiel 3 (Aufgabe): Der Durchschnitt stimmt nicht - warum?
 * Erwartet: 2.5, ausgegeben wird etwas anderes.
 */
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
