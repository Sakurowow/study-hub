package eu.hsrw.tr.prog.vl.schleifen;

import java.util.Scanner;

public class GGTBruteForce {

	public static void main(String[] args) {
		Scanner s = new Scanner(System.in);
		
		System.out.print("Erste Zahl: ");
		int x = s.nextInt();

		System.out.print("Zweite Zahl: ");
		int y = s.nextInt();
		
		// Teiler initialisieren
		int teiler = x;
		if (y < x) {
			teiler = y;
		}
		
		// Beginnend bei kleinerer Zahl testen, ob x und y durch
		// teiler teilbar sind. Wenn nicht: teiler verkleinern
		while (x % teiler != 0 || y % teiler != 0) {
			teiler--;
		}
			
		System.out.println("ggT(" + x + ", " + y + ") = " + teiler);
	}
}
