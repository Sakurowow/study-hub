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
public class UeberschreibenMain {

	public static void main(String[] args) {

		// Objekt vom Typ 
		Ueberschreiben u = new Ueberschreiben();
		
		System.out.println(u.toString());

		// Versuch, toString() von Object aufzurufen:
		// System.out.println(u.super.toString()); // funktioniert nicht
		
		System.out.println(u.superToString());
	}
}