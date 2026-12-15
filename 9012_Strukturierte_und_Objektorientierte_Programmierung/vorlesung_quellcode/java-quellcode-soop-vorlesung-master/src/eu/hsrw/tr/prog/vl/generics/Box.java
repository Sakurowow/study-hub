package eu.hsrw.tr.prog.vl.generics;

public class Box {
	
	private Object value;
	
	public Box() {}
	
	public Box(Object value) {
		this.value = value;
	}
	
	public Object get() {
		return this.value;
	}
	
	public void set(Object value) {
		this.value = value;
	}
}