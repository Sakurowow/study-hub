package eu.hsrw.tr.prog.vl.generics;

public class IntBox extends Box {

	// Hier funktioniert der Rückgabetyp int NICHT, weil int KEINE Unterklasse
	// von Object ist. In der Oberklasse hat get() den Rückgabetyp Object. Daher
	// muss die Methode zum Auslesen des Boxinhalts einen anderen Namen
	// erhalten. Wir wählen getInt(), jeder andere Name ist auch möglich.
	// Funktioniert nicht:

//	public int get() {
//		return ((Integer) super.get()).intValue();
//	}

	public int getInt() {
		return ((Integer) super.get()).intValue();
	}

	public void set(int i) {
		super.set(new Integer(i));
	}
}