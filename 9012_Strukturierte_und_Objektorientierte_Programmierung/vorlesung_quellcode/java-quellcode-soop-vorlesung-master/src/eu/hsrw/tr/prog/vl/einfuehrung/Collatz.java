package eu.hsrw.tr.prog.vl.einfuehrung;

import java.util.Scanner;

/**
 * Demonstration der Grundstruktur eines Java Programms
 * und grundlegender Java Konstrukte am Beispiel der 
 * Collatz-Funktion
 * 
 * @author Thomas Richter
 *
 */
public class Collatz {

	public static void main(String[] args) {
		// ganzzahlige Variable x deklarieren
		int x;
		
		// Variable scan vom Typ Scanner deklarieren
		Scanner scan;
		// Festlegen, dass scan von der Konsole einlesen soll 
		scan = new Scanner(System.in);
		
		// Nachricht auf die Konsole ausgeben
		System.out.print("natürliche Zahl eingeben: ");
		
		// der Variablen x die Eingabe von der Konsole zuweisen
		x = scan.nextInt();
		
		// ganzzahlige Variable z deklarieren
		int z;
		// der Variablen z den Wert 0 zuweisen
		z = 0;
		
		// Wiederholen so lange x ungleich 1 ist
		while (x != 1) {
			
			// testen, ob der Wert der Variablen x gerade ist
			// Bestimme den Rest von x bei Division durch 2: x % 2
			// teste, ob dieser Rest Null ist: == 0 -> dann ist x gerade
			if (x % 2 == 0) {
				// ja, x ist gerade: x halbieren
				// der Variablen x den Wert x / 2 zuweisen
				// zuerst wird die rechte Seite ausgewertet, d. h. der
				// akutelle Wert von x wird halbiert
				// danach wird das Ergebnis der Variablen auf der linken Seite
				// zugeweisen, d. h. x erhält den zuvor berechneten Wert x / 2 
				x = x / 2;
			} else {
				// x ist nicht gerade: x verdreifachen und um 1 erhöhen
				// der Variablen x den Wert 3 * x + 1 zuweisen
				x = 3 * x + 1;
			}
			
			// z um 1 erhöhen
			// der Variablen z den Wert z + 1 zuweisen
			z = z + 1;
		}
		
		// den Wert der Variablen z auf die Konsole ausgeben
		System.out.println("Anzahl der Iterationen: " + z);
	}
}
