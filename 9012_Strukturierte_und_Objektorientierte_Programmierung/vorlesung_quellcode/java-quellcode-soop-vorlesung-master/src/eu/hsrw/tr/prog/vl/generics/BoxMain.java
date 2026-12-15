package eu.hsrw.tr.prog.vl.generics;

public class BoxMain {

	public static void main(String[] args) {
		Box b = new Box();

		b.set("Hallo");
		String s = (String) b.get();
		System.out.println(s);
/**/
		b.set(42);
		int x = (Integer) b.get();
		System.out.println(x);
/**/
		Regal r = new Regal();
		r.leftBox = new Box("hallo");
		r.rightBox = new Box(42);
		// Wir müssen wissen, welcher Typ in welcher Box des Regals liegt.
		s = (String) r.leftBox.get();
		x = (Integer) r.rightBox.get();

/**/
		StringBox sb = new StringBox();
		sb.set("Hallo StringBox");
		System.out.println(sb.get());
/**/
		IntBox ib = new IntBox();
		// Warum funktioniert das Folgende?
		// Es wird die überladene Methode set() aus Box aufgerufen
		// --> unerwünschtes Verhalten, da der falsche Typ gespeichert werden
		// kann
		ib.set("Hallo IntBox");
		// Jetzt wird die Methode set() aus IntBox aufgerufen
		ib.set(42);
		// Die Ausgabe funktioniert, da die Methode Box.get() Object liefert und die
		// toString()-Methode den korrekten Integer-Wert ausgibt (Autoboxing).
		System.out.println(ib.get());
		// Das funktioniert nicht mehr, weil die Typen nicht kompatibel sind
		// (Object und int)
		@SuppressWarnings("unused")
		int y = 10;
		//
		// Funktioniert nicht: int z = ib.get() + y;
		//
/**/
	}
}