package eu.hsrw.tr.prog.vl.oop;

/**
 * Demonstration, dass überschriebene Methoden von außen nur mit Unterstützung
 * der Klasse aufgerufen werden können. toString() der Klasse Object kann für
 * ein Objekt des Typs Ueberschreiben nur aufgerufen werden, wenn die Klasse
 * Ueberschreiben eine entsprechende Wrappermethode - superToString() -
 * bereitstellt. Dieses Entwurfsmuster ist in der Regel nicht sinnvoll, da die
 * Klasse die Methode ja überschreibt, um die zusätzliche Fachlichkeit zu
 * implementieren. Falls es doch erforderlich erscheint, ist der Entwurf der
 * Klassenhierarchie meist fehlerhaft.
 * 
 * @author Thomas Richter
 *
 */
public class Ueberschreiben {

	public String toString() {
		return "Klasse Überschreiben";
	}

	/**
	 * Wrappermethode für Object.toString()
	 * 
	 * @return Der Rückgabewert von toString() aus der Klasse Object
	 */
	public String superToString() {
		return super.toString();
	}
}