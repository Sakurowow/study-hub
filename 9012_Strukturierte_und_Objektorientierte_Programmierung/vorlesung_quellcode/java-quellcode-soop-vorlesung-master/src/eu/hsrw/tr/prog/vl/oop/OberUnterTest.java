package eu.hsrw.tr.prog.vl.oop;

public class OberUnterTest {

	public static void main(String[] args) {
		Unter u = new Unter();
		u.abc = true;
		u.def = 42;
		
		Ober o = u;
		o.abc = 21;
		o.def = 84;

		System.out.println(u);
	}

}
