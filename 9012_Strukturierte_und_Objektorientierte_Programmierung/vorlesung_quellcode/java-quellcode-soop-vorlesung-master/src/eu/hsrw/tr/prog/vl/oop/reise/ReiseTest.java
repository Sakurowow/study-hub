package eu.hsrw.tr.prog.vl.oop.reise;

public class ReiseTest {

	public static void main(String[] args) {
		Reise r1 = new Reise("Moers", "Kamp-Lintfort", 15, 12, 2015);
		
		Bahnreise b1 = new Bahnreise("Kleve", "Kamp-Lintfort", 15, 12, 2015);

		Flugreise f1 = new Flugreise("Weeze", "London", 15, 12, 2015);

		System.out.println(r1);
		System.out.println(b1);
		// Überschriebene Methode aufrufen
		System.out.println(b1.superToString());
		System.out.println(f1);
	}
}
