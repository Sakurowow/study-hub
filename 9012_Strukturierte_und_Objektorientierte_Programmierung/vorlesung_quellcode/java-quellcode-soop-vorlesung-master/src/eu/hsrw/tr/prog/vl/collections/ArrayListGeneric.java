package eu.hsrw.tr.prog.vl.collections;

import java.util.ArrayList;
import java.util.Iterator;

/**
 * Beispiel zur Verwendung der Collections-Klassen am Beispiel ArrayList, mit
 * Generics
 * 
 * @author Thomas Richter
 *
 */
public class ArrayListGeneric {

	public static void main(String[] args) {
		ArrayList<String> a = new ArrayList<>();
		
		a.add("Hallo");
		a.add("Welt");

		for (int i = 0; i < a.size(); i++) {
			System.out.println(a.get(i));
		}
		System.out.println();
		
		a.add("Java");
		for (Object o: a) {
			System.out.println(o);
		}
		System.out.println();
		
		a.add("SE");
		Iterator<String> it = a.iterator();
		while (it.hasNext()) {
			String s = it.next();
			System.out.println(s + " (" + s.length() + ")");
		}		
	}
}
