package eu.hsrw.tr.prog.vl.generics;

public class GenericBoxMain {

	public static void main(String[] args) {
		GenericBox<String> b = new GenericBox<String>();
		
		b.set("2");
		
		Integer i = 3;
		
		String x = "Hallo";
		
		b.set(x);
		
		System.out.println(b);
		
		GenericBox<GenericBox<String>> db = new GenericBox<GenericBox<String>>();
		
		db.set(new GenericBox<String>());
		
		db.get().set("Hallo innere Box");
		
		System.out.println(db);
		
	}
}