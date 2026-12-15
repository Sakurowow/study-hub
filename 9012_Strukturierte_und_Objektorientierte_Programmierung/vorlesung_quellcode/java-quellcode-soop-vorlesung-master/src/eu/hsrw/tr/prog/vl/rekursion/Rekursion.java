package eu.hsrw.tr.prog.vl.rekursion;

import java.util.Arrays;

/**
 * Diverse Methoden zur Demonstration von Rekursion.
 * @author Thomas Richter
 *
 */
public class Rekursion {

	/**
	 * Gibt die Anweisungen fuer die Zuege des Spiels Tuerme von Hanoi aus.
	 * @param n Anzahl der Scheiben
	 * @param start Name des Startplatzes
	 * @param lager Name des Zwischenlagers
	 * @param ziel Name des Zielplatzes
	 */
	public static void tuermeVonHanoi(int n, String start, String ziel, String lager) {
		// Abbruchbedingung: Wenn keine Scheibe verlegt werden soll -> mach nichts
		if (n > 0) {
			tuermeVonHanoi(n - 1, start, lager, ziel);

			System.out.println("Lege Scheibe " + n + " von " + start + " nach " + ziel);

			tuermeVonHanoi(n - 1, lager, ziel, start);
		}		
	}
	
	/**
	 * Berechnet rekursiv n!
	 * @param n n
	 * @return n!
	 */
	public static int fakultaet(int n) {
		if (n == 0) {
			return 1;
		}
		return n * fakultaet(n - 1);
	}
	
	/**
	 * Berechnet rekursiv 2^n
	 * @param n n
	 * @return 2^n
	 */
	public static int zweihoch(int n) {
		if (n == 0) {
			return 1;
		}
		return 2 * zweihoch(n - 1);
	}
	
	/**
	 * Berechnet rekursiv den größten gemeinsamen Teiler von x und y nach der
	 * Methode Turbo-Euklid
	 * 
	 * @param x x
	 * @param y y
	 * @return
	 */
	public static int ggt(int x, int y) {
		if (y == 0) {
			return x;
		}
		return ggt(y, x % y);
	}

	/**
	 * Berechnet rekursiv die n-te Fibonacci Zahl
	 * @param n n
	 * @return
	 */
	public static int fibonacci(int n) {
		if (n <= 2) {
			return 1;
		}
		return fibonacci(n - 1) + fibonacci(n - 2);
	}
	
	/**
	 * Bestimmt rekursiv, ob der übergebene String ein Palindrom ist. Ignoriert
	 * Groß-/Kleinschreibung. Liefert für Strings der Länge 0 oder 1
	 * <code>true</code> zurück.
	 * 
	 * @param s
	 * @return
	 */
	public static boolean istPalindrom(String s) {
		if (s.length() <= 1) {
			return true;
		}

		// Großbuchstaben eliminieren
		s = s.toLowerCase();
		// Sind erstes und letztes Zeichen gleich?
		if (s.charAt(0) != s.charAt(s.length() - 1)) {
			// nein -> kein Palindrom
			return false;
		}
		
		return istPalindrom(s.substring(1, s.length() - 1));
	}
	
	public static int minRekursiv(int[] a, int pos) {
		if (pos == a.length - 1) {
			return a[pos];
		}
		int minRest = minRekursiv(a, pos + 1);
		if (minRest < a[pos]) {
			return minRest;
		}
		return a[pos];
	}
	
	public static int min(int[] a) {
		return minRekursiv(a, 0);
	}
	
	public static int summeRekursiv(int[] a, int pos) {
		if (pos == a.length - 1) {
			return a[pos];
		}
		return a[pos] + summeRekursiv(a, pos + 1);
	}
	
	public static int summe(int[] a) {
		return summeRekursiv(a, 0);
	}
	
	public static int summe2(int[] a) {
		if (a.length == 0) {
			return 0;
		}
		return a[0] + summe2(Arrays.copyOfRange(a, 1, a.length));
	}
	
	
	public static void main(String[] args) {

		tuermeVonHanoi(4, "links", "rechts", "mitte");
/*		
		int[] a = {-9, 2, 7, -4, 9, 0, 0, 6, 3, 5, 2, 7, -6, 9};
		
		System.out.println(summe2(a));
/*		
		System.out.println(ggt(60, 18));
/*	
		System.out.println(istPalindrom("Otto"));
		System.out.println(istPalindrom(""));
		System.out.println(istPalindrom("hdsjkhdfk"));
/*		
		System.out.println(fibonacci(45));
/**/		
	}

}
