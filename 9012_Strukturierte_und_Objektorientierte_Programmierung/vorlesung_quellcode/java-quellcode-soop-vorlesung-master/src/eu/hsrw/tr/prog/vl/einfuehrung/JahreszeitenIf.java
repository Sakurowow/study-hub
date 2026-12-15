package eu.hsrw.tr.prog.vl.einfuehrung;

import java.util.Scanner;

/**
 * Demonstration für bedinge Anweisungen mit if / else am Beispiel
 * der Jahreszeiten
 * 
 * @author Thomas Richter
 *
 */
public class JahreszeitenIf {

	public static void main(String[] args) {
		// Variable für die Monatsnummer
		int monat;
		
		// Einen Scanner initialisieren
		Scanner s;
		s = new Scanner(System.in);
		
		// Nachricht ausgeben und Zahl einlesen
		System.out.print("Bitte Monatsnummer eingeben: ");
		monat = s.nextInt();
		
		// 1,  2, 12: Winter
		// 3,  4,  5: Frühling
		// 6,  7,  8: Sommer
		// 9, 10, 11: Herbst
		if (monat >= 3 && monat <= 5) {
			System.out.println("Frühling");
		}
		else if (monat >= 6 && monat <= 8) {
			System.out.println("Sommer");
		}
		else if (monat >= 9 && monat <= 11) {
			System.out.println("Herbst");
		}
		else if (monat == 1 || monat == 2 || monat == 12) {
			System.out.println("Winter");
		}
		else {
			System.out.println("Fehler");
		}
	}
}
