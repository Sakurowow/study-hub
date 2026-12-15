package eu.hsrw.tr.prog.vl.einfuehrung;

import java.util.Scanner;

/**
 * Demonstration für bedinge Anweisungen mit switch / case am Beispiel
 * der Jahreszeiten
 * 
 * @author Thomas Richter
 *
 */
public class JahreszeitenSwitch {

	public static void main(String[] args) {
		// Variable für die Monatsnummer
		int monat;
		
		// Einen Scanner initialisieren
		Scanner s;
		s = new Scanner(System.in);
		
		// Nachricht ausgeben und Zahl einlesen
		System.out.print("Bitte Monatsnummer eingeben: ");
		monat = s.nextInt();
		
		// Zwischenspeicher für die Jahreszeit
		String jahreszeit = "";
		
		// 1,  2, 12: Winter
		// 3,  4,  5: Frühling
		// 6,  7,  8: Sommer
		// 9, 10, 11: Herbst
		
		switch (monat) {
			// nach einem case ohne break wird direkt der folgende case betreten
			case 3:
			case 4:
			case 5: 
				jahreszeit = "Frühling";
				// das break beendet die Verarbeitung der switch-Anweisung, es wird 
				// hinter der schließenden Klammer } fortgefahren
				break;
			case 6:
			case 7:
			case 8: 
				jahreszeit = "Sommer";
				break;
			case 9:
			case 10:
			case 11: 
				jahreszeit = "Herbst";
				break;
			case 12:
			case 1:
			case 2: 
				jahreszeit = "Winter";
				break;
			default:
				jahreszeit = "Depp!";
				// Auch der Standardfall default sollte ein break enthalten, da er bei späterer
				// Wartung in einen case umgewandelt werden könnte. Dann kann das break nicht mehr
				// vergessen werden.
				break;
		}
		System.out.println(jahreszeit);
	}
}
