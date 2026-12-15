package eu.hsrw.tr.prog.vl.exception;

public class Bibliothek {

	Buch[] buecher;

	public int zahlDerNeuerscheinungen(int jahr) {
		if (jahr > 1452) {
			int anzahl = 0;

			// zähle in jahr erschienene Bücher
			for (Buch b : buecher) {
				if (b.getJahr() == jahr) {
					anzahl++;
				}
			}
			return anzahl;

		} else {
			return -1; // Signal "ungültiger Parameter"
		}
	}

	public int zahlDerNeuerscheinungenEx(int jahr) throws UngueltigesJahrException {
		if (jahr > 1452) {
			int anzahl = 0;

			// zähle in jahr erschienene Bücher
			for (Buch b : buecher) {
				if (b.getJahr() == jahr) {
					anzahl++;
				}
			}
			return anzahl;
		} else {
			 // Fehlersignal
			throw new UngueltigesJahrException("Das Jahr "	+ jahr
					+ " liegt vor der Erfindung des Buchdrucks mit beweglichen Lettern.");
		}
	}

}
