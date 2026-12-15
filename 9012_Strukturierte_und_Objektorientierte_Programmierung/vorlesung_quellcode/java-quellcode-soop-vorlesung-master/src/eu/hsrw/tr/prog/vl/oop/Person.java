package eu.hsrw.tr.prog.vl.oop;

import java.util.GregorianCalendar;

public class Person {
	String vorname;
	String name;
	Datum gebdat;
	
	public Person() {}
	
	public Person(String vorname, String name, int tag, int monat, int jahr) {
		this.vorname = vorname;
		this.name = name;
		this.gebdat = new Datum(tag, monat, jahr);
	}
	
	/**
	 * Copykonstruktor
	 * @param p zu kopierendes Person Objekt
	 */
	public Person(Person p) {
		this.vorname = p.vorname;
		this.name = p.name;
		// Copykonstruktor von Datum aufrufen
		this.gebdat = new Datum(p.gebdat);
	}

	public int jahrgang() {
		return this.gebdat.jahr;
	}
	
	public int alter() {
		int diesesJahr = new GregorianCalendar().get(GregorianCalendar.YEAR);
		return diesesJahr - this.jahrgang();
	}
	
	public String toString() {
		return this.vorname + " " + this.name;
	}
}