package eu.hsrw.tr.prog.vl.oop;

public class Mitarbeiter extends Person {

	// Personalnummer
	private String personalNr;
	
	// Konstruktoren
	public Mitarbeiter() {}
	
	public Mitarbeiter(String vorname, String nachname, int t, int m, int j, String personalNr) {
		super(vorname, nachname, t, m, j);
		this.personalNr = personalNr;
	}

	public Mitarbeiter(Mitarbeiter mitarbeiter) {
		super(mitarbeiter);
		this.personalNr = mitarbeiter.personalNr;
	}

	// Getter
	// public Attributtyp get_A_ttributname()
	public String getPersonalNr() {
		return this.personalNr;
	}
	
	// Setter
	// public void set_A_ttributname(Attributtyp parameter)
	public void setPersonalNr(String personalNr) {
		this.personalNr = personalNr;
	}
/**/	
	// toString
	public String toString() {
		// Vorname Name (Matrikelnummer)
		return super.toString() + " (" + this.personalNr + ")";
	}
/**/
}
