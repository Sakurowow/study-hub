package eu.hsrw.tr.prog.vl.generics;

public class Entscheider {
	
	public static <T> T wasDenn(T a, T b) {
		if (Math.random() > 0.5) {
			return a;
		}
		return b;
	}

	public static <T, E> String wasDennNun(T a, E b) {
		if (Math.random() > 0.5) {
			return "kleiner";
		}
		return "größer";
	}	
}
