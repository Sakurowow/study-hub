package eu.hsrw.tr.prog.vl.oop.reise;

import eu.hsrw.tr.prog.vl.oop.Datum;

public class Reise {
	Datum datum;
	Ort start;
	Ort ziel;
	
	public Reise() {}
	
	public Reise(String von, String nach, int t, int m, int j) {
		this.start = new Ort(von);
		this.ziel = new Ort(nach);
		this.datum = new Datum(t, m, j);
	}
	
	public String toString() {
		return "Reise am " + this.datum + " von " + this.start + " nach " + this.ziel;
	}
}