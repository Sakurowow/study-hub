package eu.hsrw.tr.prog.vl.debugging;

import java.util.Scanner;

/**
 * Das Programm soll die eingegebenen Zahlen aufaddieren bis die Summe 100
 * _überschreitet_. Dient zur Demonstration des Debuggers mit falscher
 * Endebedingung.
 * 
 * @author Thomas Richter
 * 
 */
public class Summe {

	public static void main(String[] args) {
		Scanner s = new Scanner(System.in);
		
		int summe = 0;
		int eingabe = 0;
		
		while (summe <= 100) {
			System.out.print("Zahl: ");
			eingabe = s.nextInt();
			
			summe = summe + eingabe;
		}
			
		System.out.println("Summe = " + summe);
	}
}
