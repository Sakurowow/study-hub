package eu.hsrw.tr.prog.vl.collections;

/**
 * Hilfsklasse fuer Demonstrationen.
 * 
 * @author Christine Oellers
 * @author Thomas Richter
 *
 */
public class Student {
	public String name;
	public int matnr;

	public Student(String name, int matnr) {
		this.name = name;
		this.matnr = matnr;
	}

	public String toString() {
		return "(Student: name = " + name + "; matnr = " + matnr + ")";
	}
}
