package eu.hsrw.tr.prog.vl.methoden;

import java.util.Scanner;

public class Beispiel {

	// Methode zur Berechnung der Fakultät einer Ganzzahl n
	public static int fakultaet(int n) {
		// Zwischenergebnis
		int f = 1;

		for (int i = 1; i <= n; i++) {
			f = f * i;
		}

		// Rückgabe des Ergebnisses an den Aufrufer
		return f;
	}

	public static void main(String[] args) {
		Scanner scan = new Scanner(System.in);

		System.out.print("Geben Sie eine Zahl ein: ");
		int x = scan.nextInt();

		// Aufruf der Methode fakultaet ist Teil des Parameters von println
		System.out.println(x + "! = " + fakultaet(x));
	}
}