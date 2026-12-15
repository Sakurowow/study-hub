package eu.hsrw.tr.prog.vl.schleifen;

import java.util.Scanner;

public class GGTEuklid {

	public static void main(String[] args) {
		Scanner s = new Scanner(System.in);
		
		System.out.print("Erste Zahl: ");
		int x = s.nextInt();

		System.out.print("Zweite Zahl: ");
		int y = s.nextInt();
		
		// Ausgabe vorbereiten
		String ausgabe = "ggT(" + x + ", " + y + ") = ";
		
		// So lange die Zahlen ungleich sind wird die kleinere von
		// der größeren subtrahiert
		while (x != y) {
			if (x > y) {
				x = x - y;
			} else {
				y = y - x;
			}
		}
			
		System.out.println(ausgabe + x);
	}
}
