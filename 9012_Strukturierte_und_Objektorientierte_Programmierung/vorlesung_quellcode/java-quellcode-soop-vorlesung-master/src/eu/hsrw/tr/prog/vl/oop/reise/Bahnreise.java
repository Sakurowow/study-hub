package eu.hsrw.tr.prog.vl.oop.reise;

public class Bahnreise extends Reise {
	String zug;

	public Bahnreise() {
	}

	public Bahnreise(String von, String nach, int t, int m, int j) {
		super(von, nach, t, m, j);
	}

	public String toString() {
		return "Bahn-" + super.toString();
	}

	/**
	 * Hilfsmethode zur Demonstration des Aufrufs der überschriebenen Methode
	 * Reise.toString() von AUSSEN. Für ein Objekt der Klasse Bahnreise kann die
	 * Methode toString() der Klasse Reise nicht aufgerufen werden. Dies ist nur
	 * möglich, wenn INNERHALB der Klasse Bahnreise mit super.toString()
	 * gearbeitet wird. Diese Methode liefert über einen Umweg das Ergebnis des
	 * Aufrufs super.toString() zurück.
	 * 
	 * ACHTUNG!!! Das ist ein rein akademisches Beispiel. Falls so etwas
	 * benötigt wird, ist wahrscheinlich der objektorientierte Entwurf
	 * fehlerhaft.
	 * 
	 * @return Den Rückgabewert von super.toString()
	 */
	public String superToString() {
		return super.toString();
	}
}
