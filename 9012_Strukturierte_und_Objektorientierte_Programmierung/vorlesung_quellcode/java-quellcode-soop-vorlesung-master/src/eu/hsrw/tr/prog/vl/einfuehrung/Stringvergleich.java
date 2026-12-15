package eu.hsrw.tr.prog.vl.einfuehrung;

/**
 * Demonstration der Vergleichsoperatoren mit Strings
 * @author Thomas Richter
 *
 */
public class Stringvergleich {

	public static void main(String[] args) {
		String a = "java";
		String b = "java";
		
		// true
		System.out.println("a == b: " + (a == b));
		
		String c = new String("java");
		String d = new String("java");
		
		// false
		System.out.println("c == d: " + (c == d));
		
		// true
		System.out.println("c.equals(d): " + c.equals(d));
		
		// true, die \ sind sog. Escape-Zeichen, sie schützen das
		// folgende Anführungszeichen ", so dass dieses als Teil der
		// Zeichenkette interpretiert und ausgegeben wird. Sonst würde es
		// das Ende der Zeichenkette kennzeichnen.
		System.out.println("c.equals(\"java\"): " + c.equals("java"));
	}
}
