package eu.hsrw.tr.prog.vl.einfuehrung;

/**
 * Demonstration der Ausgabemethoden print, println, printf
 * @author Thomas Richter
 *
 */
public class Stringausgabe {

	public static void main(String[] args) {
		
		// mit Umbruch, v1 (bevorzugt!)
		System.out.println("java");
		
		// ohne Umbruch
		System.out.print("java");

		// mit Umbruch, v2
		System.out.print("java\n");
		
		// Umbruch ohne sonstige Ausgabe
		System.out.println();
		
		// formatierte Ausgabe
		// für Format-Strings siehe Dokumentation zu java.util.Formatter
		System.out.printf("%10s\n", "Hallo");
		System.out.printf("%10s\n", "Welt");
		
		System.out.println();

		// %d ganze Zahl
		// %f float
		// %s String, negative Zahl: linksbündig
		// %c char
		System.out.printf("%-10s Betrag: %7.2f ID: %4d\n", "Meier", 34.5668, 22);
		System.out.printf("%-10s Betrag: %7.2f ID: %4d\n", "May", 0.007, 42);
		
		System.out.println();

		// Ausgabe von Zeichen (char)
		char c = 'a';
		// Zeichen a
		System.out.println(c);
		// ASCII-Code 97
		System.out.println((int)c);

		int x = c;
		// 97
		System.out.println(x);
	}
}
