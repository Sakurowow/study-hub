package eu.hsrw.tr.prog.vl.schleifen;

import java.util.Scanner;

/**
 * Demonstration der drei wesentlichen Schleifentypen mittels Berechnung der
 * Fakultät der Eingabe
 * 
 * @author Thomas Richter
 *
 */
public class Fakultaet {

	public static void main(String[] args) {
		// Scanner zum Einlesen von der Tastatur
		Scanner scan = new Scanner(System.in);

		// Zahl einlesen, ohne Fehlerbehandlung
		System.out.print("Zahl n eingeben: ");
		int n = scan.nextInt();

		// Zwischenspeicher für das Ergebnis; Produkte werden mit 1
		// initialisiert.
		int f = 1;

		// for-Schleife
		for (int i = 1; i <= n; i++) {
			f = f * i;
		}

		System.out.println("for-Schleife: " + n + "! = " + f);

		// Schleifenzähler
		int i = 1;

		// while-Schleife
		f = 1;
		while (i <= n) {
			f = f * i;
			i++;
		}

		System.out.println("while-Schleife: " + n + "! = " + f);

		// do-while-Schleife
		f = 1;
		i = 1;
		do {
			f = f * i;
			i++;
		} while (i <= n);

		System.out.println("do-while-Schleife: " + n + "! = " + f);
	}
}
