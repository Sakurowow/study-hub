package eu.hsrw.tr.prog.vl.methoden;

/**
 * Demonstration der Abläufe beim Methodenaufruf: Mit Debugger ausführen und
 * Variable beobachten.
 * 
 * @author Thomas Richter
 *
 */
public class Methodenaufruf {

	// Methode zur Berechnung des Produkts a * b
	// Sehr umständlich! Nur zur Illustration.
	public static int produkt(int a, int b) {
		int ergebnis = a * b;

		return ergebnis;
	}

	// Methode zur Berechnung der Fakultät einer Ganzzahl n
	public static int fakultaet(int n) {
		// Zwischenergebnis
		int f = 1;

		for (int i = 1; i <= n; i++) {
			f = produkt(f, i);
		}

		// Rückgabe des Ergebnisses an den Aufrufer
		return f;
	}

	// Die Methode soll feststellen, ob die übergebene Zahl n die Ziffer ziffer
	// enthält
	// falls ja soll die Methode true zurückgeben, sonst false
	public static boolean enthaeltZiffer(int n, int ziffer) {

		// Durchlaufe die gesamte Zahl bis nichts mehr von ihr übrig ist
		while (n > 0) {

			// ist die letzte Ziffer die gesuchte?
			if (n % 10 == ziffer) {

				// wir haben festgestellt, dass die gesuchte Ziffer enthalten ist
				// ==> geben true zurück, die Methode endet sofort
				return true;
			}

			// Schneide letzte Ziffer ab
			// Merke: hier wird der Parameter n geändert, dies hat aber nur
			// lokale Auswirkungen innerhalb der Methode (call-by-value)
			n = n / 10;
		}

		// gesamte Zahl wurde geprüft, der Programmablauf ist bis hierhin
		// gekommen
		// es kann also nicht die gesuchte Ziffer enthalten gewesen sein, da die Methode
		// sonst schon verlassen worden wäre ==> Rückgabe: ziffer nicht in n enthalten
		return false;
	}

	public static void main(String[] args) {

		int x = 2;

		int y = 4;

		int p = produkt(x, y);

		System.out.println(p);

		System.out.println(fakultaet(y));

		int a = 446671;
		System.out.println("enhält 3: " + enthaeltZiffer(a, 3));

		a = 4346671;
		System.out.println("enhält 3: " + enthaeltZiffer(a, 3));
	}
}