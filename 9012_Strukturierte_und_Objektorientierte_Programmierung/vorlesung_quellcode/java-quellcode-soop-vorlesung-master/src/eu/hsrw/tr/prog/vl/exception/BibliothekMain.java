package eu.hsrw.tr.prog.vl.exception;

import java.util.Scanner;

public class BibliothekMain {

	public static void main(String[] args) {

		Bibliothek uniBib = new Bibliothek();

		Scanner scan = new Scanner(System.in);
		System.out.print("Suchjahr: ");
		int suchJahr = scan.nextInt();

		int anzahlNeue = uniBib.zahlDerNeuerscheinungen(suchJahr);
		switch (anzahlNeue) {
		case -1:
			System.out.println("Ungültiges Suchjahr.");
			break;
		case 0:
			System.out.println("Keine Buecher gefunden.");
			break;
		default:
			System.out.println(anzahlNeue + " Buecher gefunden.");
			System.out.println("Buchliste anzeigen?");
			break;
		}
	}
}