package eu.hsrw.tr.prog.vl.arrays.sudokuextra.fileio;

public class TextFileMain {

	public static void main(String[] args) {
		String file1 = "test.txt";
		
		String content1 = "Hallo Welt\nHallo Java";
		
		System.out.println(TextFile.writeRAFile(file1, content1));
		
		System.out.println(TextFile.readRAFile(file1));
		
		TextFile.clearRAFile(file1);
		
		TextFile.appendRAFile(file1, "Das ist ein Text\nmit\nzwei Umbrüchen und Umlaut");

	}
}