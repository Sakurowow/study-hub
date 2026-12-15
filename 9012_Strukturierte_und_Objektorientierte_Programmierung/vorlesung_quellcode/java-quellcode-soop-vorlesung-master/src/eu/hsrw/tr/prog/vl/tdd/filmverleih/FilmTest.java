package eu.hsrw.tr.prog.vl.tdd.filmverleih;

import static org.junit.Assert.assertEquals;

import org.junit.Test;

public class FilmTest {

	@Test
	public void testLeiheEinenFilmEinenTag() {
		int preis = Film.berechneFilmPreis(1);
		assertEquals(3, preis);
	}
	
	@Test
	public void testLeiheEinenFilmZweiTage() {
		int preis = Film.berechneFilmPreis(2);
		assertEquals(3, preis);
	}

	@Test
	public void testLeiheEinenFilmDreiTage() {
		int preis = Film.berechneFilmPreis(3);
		assertEquals(5, preis);
	}

	@Test
	public void testLeiheEinenFilmZwanzigTage() {
		int preis = Film.berechneFilmPreis(20);
		assertEquals(39, preis);
	}

	@Test
	public void testLeiheEinenFilmFalscheTage() {
		int preis = Film.berechneFilmPreis(-4);
		assertEquals(0, preis);
	}
	
	@Test
	public void testLeiheZweiFilmeEinenTag() {
		int[] paket = {1, 1};
		
		int gesamt = Film.berechneGesamtpreis(paket);
		
		assertEquals(6, gesamt);
	}

	@Test
	public void testLeiheVierFilmeVieleTage() {
		int[] paket = {3, 1, 6, 10};
		
		int gesamt = Film.berechneGesamtpreis(paket);
		
		assertEquals(38, gesamt);
	}
}
