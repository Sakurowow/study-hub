package eu.hsrw.tr.prog.vl.arrays.sudokuextra;

/**
 * Löst 9x9 Sudokus mittels Brute Force und Backtracking: Durchprobieren von
 * oben links nach unten rechts
 * 
 * @author Thomas Richter
 * 
 */
public class SudokuSolverBruteForce {
	
	/**
	 * Testet, ob die Zahl an der Stelle ohne Verletzung der Sudokubedingung
	 * eingefügt werden kann. Die Methode ist eine Kombination der 3 Methoden
	 * {@link #zeileOK zeileOK}, {@link #spalteOK spalteOK} und {@link #blockOK
	 * blockOK}, die mit insgesamt nur einer Schleife auskommt.
	 * 
	 * @param a
	 *            9x9 Array mit dem Sudoku
	 * @param zeile
	 *            Zeile der zu prüfenden Zelle
	 * @param spalte
	 *            Spalte der zu prüfenden Zelle
	 * @param kandidat
	 *            Kandidat für die Einfügung
	 * @return false, falls die Kandidatenzahl die Sudkobedingung verletzt,
	 *         sonst true
	 */
	public static boolean kandidatOK(int[][] a, int zeile, int spalte, int kandidat) {
		// Feststellen in welchem Block wir eigentlich sind -> wir benötigen die
		// kleinste Zeile und die kleinste Spalte dieses Blocks als Offset
		int offsetZ = (zeile / 3) * 3;
		int offsetS = (spalte / 3) * 3;
		
		for (int i = 0; i < a.length; i++) {
			
			// teste Zeile, Spalte, Block, in dieser Reihenfolge
			if (Math.abs(a[zeile][i]) == kandidat
				|| Math.abs(a[i][spalte]) == kandidat
				|| Math.abs(a[offsetZ + i / 3][offsetS + i % 3]) == kandidat) {
				
				return false;
			}
		}
		return true;		
	}
	
	/**
	 * Testet, ob die Zahl bereits in der angegebenen Zeile des Sudokus vorkommt
	 * 
	 * @param a
	 *            9x9 Array mit dem Sudoku
	 * @param zeile
	 *            zu prüfende Zeile
	 * @param zahl
	 *            zu prüfende Zahl
	 * @return false, falls die Zahl vorkommt, sonst true
	 * 
	 * @deprecated  Ersetzt durch {@link #kandidatOK()}
	 */
	@Deprecated
	public static boolean zeileOK(int[][] a, int zeile, int zahl) {
		for (int i = 0; i < a.length; i++) {
			if (Math.abs(a[zeile][i]) == zahl) {
				return false;
			}
		}
		return true;
	}

	/**
	 * Testet, ob die Zahl bereits in der angegebenen Spalte des Sudokus vorkommt
	 * 
	 * @param a
	 *            9x9 Array mit dem Sudoku
	 * @param spalte
	 *            zu prüfende Spalte
	 * @param zahl
	 *            zu prüfende Zahl
	 * @return false, falls die Zahl vorkommt, sonst true
	 * 
	 * @deprecated  Ersetzt durch {@link #kandidatOK()}
	 */
	@Deprecated
	public static boolean spalteOK(int[][] a, int spalte, int zahl) {
		for (int i = 0; i < a.length; i++) {
			if (Math.abs(a[i][spalte]) == zahl) {
				return false;
			}
		}
		return true;
	}

	/**
	 * Testet, ob die Zahl bereits in dem 3x3 Block vorkommt, in dem das durch
	 * zeile und spalte festgelegte Feld liegt
	 * 
	 * @param a
	 *            9x9 Array mit dem Sudoku
	 * @param zeile
	 *            Zeile des Elements, dessen 3x3 Block getestet werden soll
	 * @param spalte
	 *            Spalte des Elements, dessen 3x3 Block getestet werden soll
	 * @param zahl
	 *            zu prüfende Zahl
	 * @return false, falls die Zahl vorkommt, sonst true
	 * 
	 * @deprecated  Ersetzt durch {@link #kandidatOK()}
	 */
	@Deprecated
	public static boolean blockOK(int[][] a, int zeile, int spalte, int zahl) {
		// Feststellen in welchem Block wir eigentlich sind -> wir benötigen die
		// kleinste Zeile und die kleinste Spalte dieses Blocks
		int minZeile = (zeile / 3) * 3;
		int minSpalte = (spalte / 3) * 3;
		
		for (int i = minZeile; i < minZeile + 3; i++) {
			for (int j = minSpalte; j < minSpalte + 3; j++) {
				if (Math.abs(a[i][j]) == zahl) {
					return false;
				}
			}
		}
		return true;
	}

	/**
	 * Löst das übergebene 9x9 Sudoku mittels Brute Force und Backtracking: Es
	 * wird mit dem Feld oben links begonnen und dann spalten- und
	 * zeilenweise nach rechts unten gearbeitet. Als erster Wert wird die 1
	 * versucht. Falls der Versuch einen Konflikt auslöst, wird die Zahl immer
	 * weiter erhöht, bis entweder kein Konflikt mehr auftritt oder die Zahl 10
	 * erreicht wurde. Falls 10 erreicht wurde konnte kein passender Eintrag
	 * gefunden werden, das Problem muss also schon weiter vorn liegen. Es wird
	 * um ein Feld zurückgegangen und dort die nächsthöhere Zahl versucht. Ggf.
	 * sind sehr viele Rücksprünge erforderlich, da viele Kombinationen
	 * durchprobiert werden müssen.
	 * 
	 * @param a
	 *            zu lösendes Sudoku als 9x9 Array
	 */
	public static void solve(int[][] a) {
		// wir beginnen oben links und gehen nach unten rechts durch		
		// Nummer des Feldes: 0..80
		int feld = 0;
		// zähle die Rücksprünge
		int rueckspruenge = 0;
		
		while (feld <= 80) {
			// Zeile und Spalte aus der Nummer des Feldes bestimmen
			int zeile = feld / 9;
			int spalte = feld % 9;
			
			// Es werden nur Felder bearbeitet, die nicht negativ sind.
			// negative Zahlen sind die Startbelegung -> überspringen
			if (a[zeile][spalte] >= 0) {

				// Versuche, eine Zahl im Feld a[zeile][spalte] einzubauen
				// Beginne mit der aktuellen Zahl + 1: anfangs 0 + 1
				int zahl = a[zeile][spalte] + 1;

				// testen, ob die Zahl einen Sudoku-Fehler verursacht
				// bei Fehler: Zahl erhöhen
				while (!kandidatOK(a, zeile, spalte, zahl)) {
					zahl++;
				}

				// Warum sind wir aus der Schleife rausgekommen?
				if (zahl < 10) {
					// zahl < 10 hat keinen Fehler verursacht -> eintragen
					a[zeile][spalte] = zahl;
					// weiterrücken zum nächsten Feld
					feld++;

				} else {
					// zahl == 10 -> keine passende Zahl gefunden -> zurückgehen
					// Feld auf 0 zurücksetzen damit der Test nicht verfälscht wird
					a[zeile][spalte] = 0;

					// Wir dürfen nicht auf ein Feld mit negativem Eintrag
					// zurückspringen, da die negativen Zahlen die Startbelegung
					// kennzeichnen -> Zurück bis Inhalt nicht mehr negativ
					do {
						feld--;
						rueckspruenge++;
					} while (a[feld / 9][feld % 9] < 0);					
				}

			} else {
				// Zahl war negativ -> weiterrücken
				feld++;
			}
		}
		System.out.println("Rücksprünge: " + rueckspruenge);
	}
	
	public static void printSudoku(int[][] a) {
		System.out.println("\n----------------------");
		
		for (int i = 0; i < a.length; i++) {
			System.out.print("|");
			for (int j = 0; j < a[i].length; j++) {
				System.out.print(Math.abs(a[i][j]) + " ");
				if (j % 3 == 2) {
					System.out.print("|");
				}
			}
			if (i % 3 == 2) {
				System.out.print("\n----------------------");
			}
			System.out.println();
		}
	}
	
	public static void main(String[] args) {
		
		int[][] sudokuLeer = new int[9][9];

		int[][] sudokuSchnell = {
				{  0,  0, -5,  0,  0,  0,  0, -6,  0,},
				{  0,  0, -8, -7,  0,  0,  0,  0,  0,},
				{  0,  0,  0,  0, -3,  0,  0,  0, -9,},
				{  0,  0,  0,  0,  0, -6,  0,  0,  0,},
				{  0,  0, -3,  0,  0,  0,  0,  0, -7,},
				{  0,  0,  0, -5,  0,  0,  0, -4,  0,},
				{  0, -9,  0,  0,  0, -1,  0,  0,  0,},
				{  0, -6,  0,  0,  0,  0, -7,  0,  0,},
				{  0,  0,  0,  0,  0, -5,  0,  0, -8,},
		};

		int[][] sudokuLangsam = {
				{  0,  0,  0,  0,  0,  0,  0,  0,  0,},
				{  0,  0,  0,  0,  0,  0, -9, -6,  0,},
				{ -5, -8,  0,  0, -3,  0,  0,  0,  0,},
				{  0, -7,  0,  0,  0, -5,  0,  0,  0,},
				{  0,  0, -3,  0,  0,  0,  0,  0,  0,},
				{  0,  0,  0, -6,  0,  0, -1,  0, -5,},
				{  0,  0,  0,  0,  0,  0,  0, -7,  0,},
				{ -6,  0,  0,  0,  0, -4,  0,  0,  0,},
				{  0,  0, -9,  0, -7,  0,  0,  0, -8,},
		};

		int[][] sudoku = sudokuSchnell;
//		int[][] sudoku = sudokuLangsam;
		
		printSudoku(sudoku);
		
		solve(sudoku);
		
		printSudoku(sudoku);
	}
}