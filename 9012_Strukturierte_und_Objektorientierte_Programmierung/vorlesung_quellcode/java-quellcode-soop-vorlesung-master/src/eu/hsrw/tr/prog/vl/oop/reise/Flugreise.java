package eu.hsrw.tr.prog.vl.oop.reise;

public class Flugreise extends Reise {
	String flug;
	String mahlzeit;
	
	public Flugreise() {}
	
	public Flugreise(String von, String nach, int t, int m, int j) {
		super(von, nach, t, m, j);
	}
	
	public String toString() {
		return "Flug-" + super.toString();
	}
}
