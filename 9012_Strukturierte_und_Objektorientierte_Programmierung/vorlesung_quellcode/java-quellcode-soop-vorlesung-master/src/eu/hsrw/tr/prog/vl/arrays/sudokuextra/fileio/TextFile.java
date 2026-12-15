package eu.hsrw.tr.prog.vl.arrays.sudokuextra.fileio;

import java.io.File;
import java.io.IOException;
import java.io.RandomAccessFile;

public class TextFile {

	public static String readRAFile(String path) {
		File f = new File(path);
		RandomAccessFile raf;
		String s = "";

		try {
			raf = new RandomAccessFile(f, "r");

			String line = "";

			do {
				line = raf.readLine();
				if (line != null) {
					s = s + "\n" + line;
				}
			} while (line != null);
			raf.close();

		} catch (IOException e) {
			e.printStackTrace();
			return null;
		}

		return s;
	}

	public static boolean writeRAFile(String path, String content) {
		File f = new File(path);
		RandomAccessFile raf;

		try {
			if (!f.exists()) {
				f.createNewFile();
			}

			raf = new RandomAccessFile(f, "rw");
			raf.writeChars(content);
			raf.close();

		} catch (IOException e) {
			e.printStackTrace();
			return false;
		}

		return true;
	}

	public static boolean appendRAFile(String path, String content) {
		File f = new File(path);
		RandomAccessFile raf;

		try {
			if (!f.exists()) {
				f.createNewFile();
			}

			raf = new RandomAccessFile(f, "rw");
			raf.seek(raf.length());
			raf.writeChars(content);
			raf.close();

		} catch (IOException e) {
			e.printStackTrace();
			return false;
		}

		return true;
	}

	public static boolean clearRAFile(String path) {
		File f = new File(path);
		f.delete();

		try {
			f.createNewFile();

		} catch (IOException e) {
			e.printStackTrace();
			return false;
		}

		return true;
	}
}