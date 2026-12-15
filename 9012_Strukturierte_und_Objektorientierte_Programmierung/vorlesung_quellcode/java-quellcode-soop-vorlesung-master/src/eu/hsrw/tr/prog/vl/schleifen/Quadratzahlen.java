package eu.hsrw.tr.prog.vl.schleifen;

/**
 * Demonstration der for-Schleife mit formatierter Ausgabe von Quadratzahlen
 * 
 * @author Thomas Richter
 *
 */
public class Quadratzahlen {

	public static void main(String[] args) {

		// for-Schleife
		for (int i = 1; i <= 100; i++) {
			// formatierte Ausgabe von i und i * i
			// Der Zeilenumbruch erfolgt mittels \n: Die nicht der Formatierung
			// dienenden Teile des Formatstrings werden einfach ausgegeben, so
			// auch der Zeilenumbruch mit \n
			System.out.printf("%3d%7d\n", i, i * i);
		}
	}
}
