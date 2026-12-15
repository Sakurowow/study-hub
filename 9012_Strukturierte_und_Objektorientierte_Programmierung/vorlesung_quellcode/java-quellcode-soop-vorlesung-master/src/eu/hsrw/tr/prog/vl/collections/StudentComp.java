package eu.hsrw.tr.prog.vl.collections;


public class StudentComp extends Student implements Comparable<StudentComp> {

	public StudentComp(String name, int matnr) {
		super(name, matnr);
	}

	public int compareTo(StudentComp x) {
		return this.matnr - x.matnr;
	}
}