package eu.hsrw.tr.prog.vl.schleifen;

import java.util.Scanner;

public class GGTEuklidTurbo {

	public static void main(String[] args) {
		Scanner s = new Scanner(System.in);
		
		System.out.print("Erste Zahl: ");
		int x = s.nextInt();

		System.out.print("Zweite Zahl: ");
		int y = s.nextInt();
		
		// Ausgabe vorbereiten
		String ausgabe = "ggT(" + x + ", " + y + ") = ";
		
		// So lange y ungleich 0 ist wird der Rest der Division
		// bestimmt und die Werte angepasst
		while (y != 0) {
			// Rest der Division sichern
			int temp = x % y;

			// y war vorher die kleinere Zahl und wandert nach x
			x = y;

			// der Rest muss kleiner sein als beide Zahlen -> wandert nach y
			// y wird damit wieder die kleinere Zahl
			y = temp;
		}
			
		System.out.println(ausgabe + x);
	}
}
