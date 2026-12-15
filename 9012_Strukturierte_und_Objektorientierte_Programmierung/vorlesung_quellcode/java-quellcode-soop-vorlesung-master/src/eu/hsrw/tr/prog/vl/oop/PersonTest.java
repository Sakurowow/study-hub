package eu.hsrw.tr.prog.vl.oop;

public class PersonTest {

	public static void main(String[] args) {
		Person p = new Person("Susi", "Sommer", 16, 7, 1997);
		
		Person t = p;
		
		t.gebdat.jahr--;
		
		System.out.println(p + " ist " + p.alter() + " Jahre alt.");
	}

}
