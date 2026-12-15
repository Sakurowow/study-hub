package eu.hsrw.tr.prog.vl.oop;

public class PersonStudentTest {

	public static void main(String[] args) {
		Person p = new Person("Susi", "Sommer", 14, 5, 1989);
		
		System.out.println(p + " ist " + p.alter() + " Jahre alt.");
		
		Student s = new Student("Willy", "Wacker", 17, 6, 1996, "MuKI", 2014);


		
		
/**/
		// Compilerfehler
		// s = p;
		
		// Laufzeitfehler
		// s = (Student) p;
	
		Person p2 = s;
		
		// Durch dynamisches Binden wird die korrekte Methode (aus der Klasse
		// Student) gewählt
		System.out.println(p2.jahrgang());
		
		// p2 explizit auf Student casten
		System.out.println(((Student) p2).fach);
		
		// Copykonstruktor
		Student s2 = new Student(s);
		System.out.println(s);
		System.out.println(s2);
/**/
	}
}
