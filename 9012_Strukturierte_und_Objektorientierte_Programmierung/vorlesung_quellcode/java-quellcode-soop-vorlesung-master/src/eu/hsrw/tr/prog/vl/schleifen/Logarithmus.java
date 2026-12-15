package eu.hsrw.tr.prog.vl.schleifen;

import java.util.Scanner;

/**
 * Beispiel für eine fußgesteuerte Schleife, mit der der ganzzahlige Logarithmus
 * zur Basis 2 berechnet werden kann.
 * 
 * @author Thomas Richter
 *
 */
public class Logarithmus {

	public static void main(String[] args) {
		// Scanner zum Einlesen von der Tastatur
		Scanner scan = new Scanner(System.in);

		// Zahl einlesen, ohne Fehlerbehandlung
		System.out.print("Zahl n eingeben: ");
		// Zahl einlesen
		int n = scan.nextInt();

		// Ergebnis!
		int log = 0;

		// (Zwischen-)speicher für das Ergebnis
		int y = n;

		// Die Schleife wird mindestens ein Mal durchlaufen
		do {
			// halbiere y
			y = y / 2;

			// Zählen, wie of halbiert wurde
			log++;

			// So lange noch halbiert werden kann
		} while (y > 1);

		// Ergebnis ausgeben
		System.out.println("log_2(" + n + ") = " + log);
	}
}
