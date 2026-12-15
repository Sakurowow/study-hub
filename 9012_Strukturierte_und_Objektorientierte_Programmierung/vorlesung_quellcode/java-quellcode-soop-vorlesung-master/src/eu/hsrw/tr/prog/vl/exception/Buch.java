package eu.hsrw.tr.prog.vl.exception;

public class Buch {
	private int jahr; // Erscheinungsjahr

	public boolean setJahr(int jahr) {
		if (jahr > 1452) {
			this.jahr = jahr;
			return true; // Signal "gültiger Parameter"
		} else {
			return false; // Signal "ungültiger Parameter"
		}
	}
	
	public int getJahr() {
		return this.jahr;
	}
}