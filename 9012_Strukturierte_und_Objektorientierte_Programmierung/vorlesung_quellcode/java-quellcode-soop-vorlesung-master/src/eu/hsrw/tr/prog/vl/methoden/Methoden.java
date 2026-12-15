package eu.hsrw.tr.prog.vl.methoden;

import java.util.Scanner;

/**
 * Demonstration der Deklaration und Verwendung von Methoden
 * 
 * @author Thomas Richter
 *
 */
public class Methoden {


	// Ausgabe(!!!) der Zeichenkette "hallo" auf der Konsole
	public static void schreibeHallo() {
		System.out.println("hallo");
	}
	
	// Ausgabe(!!!) von Sternen entsprechend des Wertes des Parameters n
	public static void schreibeSterne (int n) {
		
		// die Initialisierung könnte auch lauten i = 0 und die Bedingung wäre dann i < n
		for (int i = 1; i <= n; i++) {
			System.out.print("*");
		}
	}

	// Rückgabe(!!!) der Fakultät des Parameters n (n!)
	public static int fakultaet(int n) {
		int f = 1;
		for (int i = 1; i <= n; i++) {
			f = f * i;
		}
		return f;
	}

/**/
	
	
	// Rückgabe des größten gemeinsamen Teilers der beiden Parameter
	public static int ggT(int x, int y) {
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

	    // größter gemeinsamer Teiler steht in x
	    return x;
	}
/**/
	
	public static void main(String[] args) {

		schreibeHallo();

		schreibeSterne(3);
		System.out.println();
		
		int n = 6;
		schreibeSterne(n);
		System.out.println();

		int m = fakultaet(4);
		
		schreibeSterne(m - 10);
		System.out.println();
		
		schreibeSterne(fakultaet(3));
		System.out.println();

/**/		
		Scanner scan = new Scanner(System.in);
		System.out.print("erste Zahl: ");
		int x = scan.nextInt();

		System.out.print("zweite Zahl: ");
		int y = scan.nextInt();
		
		System.out.println("ggT(" + x + ", " + y + ") = " + ggT(x, y));
/**/
	}
}