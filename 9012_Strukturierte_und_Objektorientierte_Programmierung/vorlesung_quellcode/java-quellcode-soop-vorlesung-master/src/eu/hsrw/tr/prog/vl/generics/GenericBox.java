package eu.hsrw.tr.prog.vl.generics;

public class GenericBox<T> {

	private T value;
	
	public void set(T value) {
		this.value = value;
	}
	
	public T get() {
		return this.value;
	}
	
	public String toString() {
		return "Box<" + value.getClass().getSimpleName() + "> " + value.toString();
	}
}