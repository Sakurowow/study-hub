package eu.hsrw.tr.prog.vl.collections;

import java.util.ArrayList;
import java.util.Iterator;

/**
 * Beispiel zur Verwendung der Collections-Klassen am Beispiel ArrayList, ohne
 * Generics
 * 
 * @author Thomas Richter
 *
 */
public class ArrayListRaw {

	public static void main(String[] args) {
		ArrayList a = new ArrayList();

		a.add("Hallo");
		a.add("Welt");
		// Durchlaufen mit einfacher for-Schleife wie bei Arrays
		for (int i = 0; i < a.size(); i++) {
			// println ist ohne Cast möglich, da Object eine toString() Methode
			// hat
			System.out.println(a.get(i));
		}
		System.out.println();

		a.add("Java");
		// Durchlaufen mit for-each-Schleife
		// Ist auch bei Arrays möglich, dort kann dann jedoch nur lesend auf das
		// Element zugegriffen werden
		for (Object o : a) {
			System.out.println(o);
		}
		System.out.println();

		a.add("SE");
		// Durchlaufen mit Iterator
		Iterator it = a.iterator();
		while (it.hasNext()) {
			// Cast ist notwendig, da wir das String-Objekt haben wollen und der
			// Iterator ohne Generics nur Object zurückliefert
			String s = (String) it.next();
			System.out.println(s + " (" + s.length() + ")");
		}
	}
}
