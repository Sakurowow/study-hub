package eu.hsrw.tr.prog.vl.schleifen;

import java.util.Scanner;

/**
 * Demonstration einer einfachen while-Schleife mittels Summierung von
 * Benutzereingaben
 * 
 * @author Thomas Richter
 *
 */
public class Summierer {

	public static void main(String[] args) {

		// Eingabe
		int x;

		// (Zwischen-)speicher für das Ergebnis
		int summe = 0;
		
		// Scanner zum Einlesen von der Tastatur
		Scanner scan = new Scanner(System.in);
		
		// Zahl einlesen, ohne Fehlerbehandlung
		System.out.print("Zahl eingeben: ");
		x = scan.nextInt();
		
		// So lange keine 0 eingegeben wurde
		while (x != 0) {
			// Eingabe aufsummieren
			summe = summe + x;
			
			// Nächste Eingabe
			System.out.print("Nächste Zahl eingeben: ");
			x = scan.nextInt();
		}
		
		// Ergebnis ausgeben
		System.out.println("Summe: " + summe);
	}
}
