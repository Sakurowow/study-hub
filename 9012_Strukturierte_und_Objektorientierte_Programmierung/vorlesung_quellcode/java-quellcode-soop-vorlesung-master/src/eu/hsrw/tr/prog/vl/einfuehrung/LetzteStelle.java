package eu.hsrw.tr.prog.vl.einfuehrung;

import java.util.Scanner;

/**
 * Ausgabe der letzten Stelle einer eingegebenen natürlichen Zahl als Zahlwort
 * @author Thomas Richter
 *
 */

public class LetzteStelle {

	public static void main(String[] args) {
		// Variable für die Zahl
		int zahl;
		
		// Einen Scanner initialisieren
		Scanner s;
		s = new Scanner(System.in);
		
		// Nachricht ausgeben und Zahl einlesen
		System.out.print("Bitte Zahl eingeben: ");
		zahl = s.nextInt();
		
		// Zwischenspeicher für das Zahlwort
		String zahlwort = "";
		
		// letzte Stelle der Zahl entscheidet über das Zahlwort
		switch (zahl % 10) {
			case 0:
				zahlwort = "null";
				break;
			case 1:
				zahlwort = "eins";
				break;
			case 2: 
				zahlwort = "zwei";
				break;
			case 3:
				zahlwort = "drei";
				break;
			case 4:
				zahlwort = "vier";
				break;
			case 5: 
				zahlwort = "fünf";
				break;
			case 6:
				zahlwort = "sechs";
				break;
			case 7:
				zahlwort = "sieben";
				break;
			case 8: 
				zahlwort = "acht";
				break;
			case 9:
				zahlwort = "neun";
				break;
			default:
				break;
		}
		System.out.println(zahlwort);
	}
}
