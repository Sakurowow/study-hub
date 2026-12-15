package eu.hsrw.tr.prog.vl.methoden;

public class F {

	// Methoden mit dem gleichen Namen, aber
	// unterschiedlicherParameterliste ==> unterschiedlicher Signatur

	// leere Methode, funktionslos
	public static void f() {
	}

	// Rückgabe der Summe 1 + 2 + .. + n
	// Achtung! keine effiziente Implementierung
	// Besser wäre return (n * (n + 1)) / 2;
	public static int f(int n) {
		int s = 0;
		for (int i = 1; i <= n; i++) {
			s = s + i;
		}
		return s;
	}
	
	// Rückgabe a + b
	public static int f(int a, int b) {
		return a + b;
	}

	// Verwendung der verschiedenen Methoden
	public static void main(String[] args) {

		// Variable namens f
		int f = 7;

		f = f(f);

		f = f(f, f);

		// beliebige Schachtelung von Methodenaufrufen ist möglich
		f = f(f(f, f), f(f(f), f));

		System.out.println(f);
	}
}