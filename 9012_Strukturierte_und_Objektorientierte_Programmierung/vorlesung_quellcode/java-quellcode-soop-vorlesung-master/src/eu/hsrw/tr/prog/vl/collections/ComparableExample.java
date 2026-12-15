 package eu.hsrw.tr.prog.vl.collections;

import java.util.Arrays;
import java.util.Vector;

public class ComparableExample {

	public static void main(String[] args) {
		Student s3 = new Student("Tim Tapfer", 789);
		Student s1 = new Student("Willy Wichtig", 456);
		Student s2 = new Student("Susi Sorglos", 123);
		
		Student[] s = {s1, s2, s3};
		
		Vector<Student> v = new Vector<Student>();

		for (int i = 0; i < s.length; i++) {
			
			int j = 0;
			
			for (j = 0; j < v.size(); j++) {
				if (s[i].matnr < v.get(j).matnr) {
					if (j > 0) {
						j--;
					}
					break;
				}
			}
						
			v.add(j, s[i]);
		}
		
		System.out.println(Arrays.toString(v.toArray()));
	}

}
