package eu.hsrw.tr.prog.vl.tdd;

import java.util.Arrays;

import org.junit.Assert;
import org.junit.Test;

public class ArrayDemoTest {

	int[] a1 = {0, 0, 0, 0};
	int[] a2 = {-10, -17, -56, -11};
	int[] a3 = {1, 2, 3, 4};
	int[] a4 = {4, 3, 1, 2};
	int[] a5 = {3, 1, 4, 2};
	int[] a6 = {0, Integer.MAX_VALUE, Integer.MIN_VALUE, -7};
	int[] a7 = {3, 9, 14, -45, 66, 2, -7, 32, 8 , -10};
	int[] a8 = new int[0];
	
	@Test
	public final void testArrayMax1() {
		Assert.assertEquals("[0, 0, 0, 0]: 0 erwartet", 0, ArrayDemo.arrayMax(a1));
	}

	@Test
	public final void testArrayMax2() {
		Assert.assertEquals("[-10, -17, -56, -11]: -10 erwartet", -10, ArrayDemo.arrayMax(a2));
	}

	@Test
	public final void testArrayMax3() {
		Assert.assertEquals("[1, 2, 3, 4]: 4 erwartet", 4, ArrayDemo.arrayMax(a3));
	}

	@Test
	public final void testArrayMax4() {
		Assert.assertEquals("[4, 3, 1, 2]: 4 erwartet", 4, ArrayDemo.arrayMax(a4));
	}

	@Test
	public final void testArrayMax5() {
		Assert.assertEquals("[3, 1, 4, 2]: 4 erwartet", 4, ArrayDemo.arrayMax(a5));
	}

	@Test
	public final void testArrayMax6() {
		Assert.assertEquals("[0, Integer.MAX_VALUE, Integer.MIN_VALUE, -7]: Integer.MAX_VALUE erwartet", Integer.MAX_VALUE, ArrayDemo.arrayMax(a6));
	}

	@Test
	public final void testArrayMax7() {	
		Assert.assertEquals("[3, 9, 14, -45, 66, 2, -7, 32, 8 , -10]: 66 erwartet", 66, ArrayDemo.arrayMax(a7));	
	}

	@Test
	public final void testArrayMax8() {
		try {
			ArrayDemo.arrayMax(a8);
			Assert.fail("Leeres Array: Keine Exception geworfen");
		} catch (Exception e) {
			Assert.assertTrue("", true);
		}
	}

/////////////////////////
	@Test
	public final void testArraySum1() {		
		Assert.assertEquals("[0, 0, 0, 0]: 0 erwartet", 0, ArrayDemo.arraySum(a1));
	}

	@Test
	public final void testArraySum2() {		
		Assert.assertEquals("[-10, -17, -56, -11]: -94 erwartet", -94, ArrayDemo.arraySum(a2));
	}

	@Test
	public final void testArraySum3() {		
		Assert.assertEquals("[1, 2, 3, 4]: 10 erwartet", 10, ArrayDemo.arraySum(a3));
	}

	@Test
	public final void testArraySum4() {		
		Assert.assertEquals("[4, 3, 1, 2]: 10 erwartet", 10, ArrayDemo.arraySum(a4));
	}

	@Test
	public final void testArraySum5() {		
		Assert.assertEquals("[3, 1, 4, 2]: 10 erwartet", 10, ArrayDemo.arraySum(a5));
	}

	@Test
	public final void testArraySum6() {		
		Assert.assertEquals("[0, Integer.MAX_VALUE, Integer.MIN_VALUE, -7]: -8", -8, ArrayDemo.arraySum(a6));
	}

	@Test
	public final void testArraySum7() {		
		Assert.assertEquals("[3, 9, 14, -45, 66, 2, -7, 32, 8, -10]: 72 erwartet", 72, ArrayDemo.arraySum(a7));
	}

	@Test
	public final void testArraySum8() {		
		Assert.assertEquals("Leeres Array: 0 erwartet", 0, ArrayDemo.arraySum(a8));		
	}

	@Test
	public final void testArrayMul() {
		int[] r1 = {0, 0, 0, 0};
		ArrayDemo.arrayMultiply(a1, 0);
		Assert.assertArrayEquals(Arrays.toString(a1) + ", 0: " + Arrays.toString(r1) + " erwartet", r1, a1);

		ArrayDemo.arrayMultiply(a1, 4);
		Assert.assertArrayEquals(Arrays.toString(a1) + ", 4: " + Arrays.toString(r1) + " erwartet", r1, a1);

		int[] r2 = {-20, -34, -112, -22};
		ArrayDemo.arrayMultiply(a2, 2);
		Assert.assertArrayEquals(Arrays.toString(a2) + ", 2: " + Arrays.toString(r1) + " erwartet", r2, a2);

		int[] r3 = {2, 4, 6, 8};
		ArrayDemo.arrayMultiply(a3, 2);
		Assert.assertArrayEquals(Arrays.toString(a3) + ", 2: " + Arrays.toString(r1) + " erwartet", r3, a3);

		// Achtung! Der vorherige Test verändert das Array a3. Es muss daher neu initialisiert werden.
		a3[0] = 1;
		a3[1] = 2;
		a3[2] = 3;
		a3[3] = 4;
		int[] r4 = {-22, -44, -66, -88};
		ArrayDemo.arrayMultiply(a3, -22);
		Assert.assertArrayEquals(Arrays.toString(a3) + ", -22: " + Arrays.toString(r1) + " erwartet", r4, a3);
	}
	
	@Test
	public final void testDoppelt() {
		int[] r1 = {6, 18, 28, -90, 132, 4, -14, 64, 16, -20};
		int[] r = ArrayDemo.doppelt(a7);
		Assert.assertArrayEquals(r1, r);		
	}
}