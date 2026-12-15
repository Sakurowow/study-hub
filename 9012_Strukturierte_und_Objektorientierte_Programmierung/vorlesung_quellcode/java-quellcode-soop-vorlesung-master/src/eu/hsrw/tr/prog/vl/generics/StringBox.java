package eu.hsrw.tr.prog.vl.generics;

public class StringBox extends Box {
	
	// Hier funktioniert der Rückgabetyp String, weil String eine Unterklasse
	// von Object ist. In der Oberklasse hat get() den Rückgabetyp Object.
	public String get() {
		return (String) (super.get());
	}

	public void set(String s) {
		super.set(s);
	}
}