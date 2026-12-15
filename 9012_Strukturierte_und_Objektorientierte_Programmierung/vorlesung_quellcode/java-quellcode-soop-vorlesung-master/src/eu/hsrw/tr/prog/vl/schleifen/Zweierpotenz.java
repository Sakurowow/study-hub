package eu.hsrw.tr.prog.vl.schleifen;

import java.util.Scanner;

/**
 * Demonstration einer einfachen while-Schleife mittels Berechnung der
 * Zweierpotenz der Eingabe
 * 
 * @author Thomas Richter
 *
 */
public class Zweierpotenz {

	public static void main(String[] args) {
		// Scanner zum Einlesen von der Tastatur
		Scanner scan = new Scanner(System.in);

		// Zahl einlesen, ohne Fehlerbehandlung
		System.out.print("Zahl n eingeben: ");
		// Exponent
		int n = scan.nextInt();

		// Schleifenzähler
		int i = 1;

		// (Zwischen-)speicher für das Ergebnis
		int y = 1;

		// Falls eine Zahl < 1 für n eingegeben wird, wird die Schleife nie betreten.
		// Das kann durchaus erwünschtes Verhalten des Programms sein.
		while (i <= n) {
			y = y * 2;
			i++;
		}
		// Ergebnis ausgeben
		System.out.println("2^" + n + " = " + y);
	}
}
