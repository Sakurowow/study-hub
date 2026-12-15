package eu.hsrw.tr.prog.vl.tdd.filmverleih;

public class Film {

	public static int berechneFilmPreis(int tage) {
		int preis = 0;
		
		if (tage <= 0) {
			preis = 0;
		} else if (tage == 1 || tage == 2) {
			preis = 3;
		} else {
			preis = 3 + 2 * (tage - 2);
		}
		
		return preis;
	}

	public static int berechneGesamtpreis(int[] paket) {
		int gesamt = 0;
		
		for (int i = 0; i < paket.length; i++) {
			gesamt = gesamt + berechneFilmPreis(paket[i]);
		}
		return gesamt;
	}
}
