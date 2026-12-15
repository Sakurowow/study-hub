package eu.hsrw.tr.prog.vl.oop;

import java.util.ArrayList;

public class MitarbeiterStudentTest {

	public static void main(String[] args) {
		
		Mitarbeiter m1 = new Mitarbeiter("Matilde", "Meier", 31, 5, 1968, "Q682756");
		
		Student s1 = new Student("Susi", "Sonne", 26, 6, 1998, "MuKI", 2017);
		
		Mitarbeiter m2 = new Mitarbeiter("Horst", "Schmidt", 27, 6, 1962, "P7236874");
		
		Student s2 = new Student("Willy", "Wacker", 13, 9, 1999, "eGov", 2017);

		Mitarbeiter m3 = new Mitarbeiter(m2);
		
		
		Person[] mitglieder = new Person[4];
		
		mitglieder[0] = m1;
		mitglieder[1] = s1;
		mitglieder[2] = m2;
		mitglieder[3] = s2;

		// Liste aller Personen, mit ihren spezifischen Attributen
		for (int i = 0; i < mitglieder.length; i++) {
			System.out.println(mitglieder[i]);
		}	
		
	}
}
