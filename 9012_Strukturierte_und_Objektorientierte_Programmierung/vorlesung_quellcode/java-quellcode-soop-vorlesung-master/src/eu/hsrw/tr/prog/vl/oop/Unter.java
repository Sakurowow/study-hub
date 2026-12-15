package eu.hsrw.tr.prog.vl.oop;

/**
 * Demonstration verdeckte Attribute
 * 
 * @author Thomas Richter
 *
 */
public class Unter extends Ober {
	boolean abc;
	
	int def;
	
	public String toString() {
		return super.toString() +  ", (Unter.abc = " + this.abc + ", Unter.def = " + this.def + ")";
	}

}