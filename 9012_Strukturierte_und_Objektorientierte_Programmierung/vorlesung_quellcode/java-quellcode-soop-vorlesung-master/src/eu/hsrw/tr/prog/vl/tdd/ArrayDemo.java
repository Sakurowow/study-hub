package eu.hsrw.tr.prog.vl.tdd;

public class ArrayDemo {
	
	public static int arrayMax(int[] a) {	
		int max = a[0];
		
		for (int i = 0; i < a.length; i++) {
			if (a[i] > max) {
				max = a[i];
			}
		}
		return max;
	}

	public static int arraySum(int[] a) {
		int sum = 0;
		
		for (int i = 0; i < a.length; i++) {
			sum += a[i];
		}
		return sum;
	}
	
	public static void arrayMultiply(int[] a, int f) {
		for (int i = 0; i < a.length; i++) {
			a[i] *= f;
		}
	}
	
	public static int[] doppelt(int[] a) {
		int[] r = new int[a.length];
		
		for (int i = 0; i < a.length; i++) {
			r[i] = a[i] * 2;
		}
		
		return r;
	}
}