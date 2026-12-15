package eu.hsrw.tr.prog.vl.collections;

public class StudentExtended implements Comparable<StudentExtended> {
	public String name;     // Name
	public int mat_nr;      // Matrikelnummer
	public String gebdat;   // Geburtsdatum tt.mm.jjjj
	
	public StudentExtended(String name, int mat_nr, String gebdat) {
		this.name = name;
		this.mat_nr = mat_nr;
		this.gebdat = gebdat;
	}

	@Override
	public int compareTo(StudentExtended s) {
		try {
			String[] ta = this.gebdat.split("\\.");
			String[] sa = s.gebdat.split("\\.");
			
			// Jahr
			int diff = Integer.parseInt(ta[2]) - Integer.parseInt(sa[2]);
			if (diff != 0) {
				return diff;
			}
			
			// Monat
			diff = Integer.parseInt(ta[1]) - Integer.parseInt(sa[1]);
			if (diff != 0) {
				return diff;
			}
			
			// Tag
			return Integer.parseInt(ta[0]) - Integer.parseInt(sa[0]);

		} catch(Exception e) {
			e.printStackTrace();
		}
		return 0;
	}
	
	public String toString() {
		return "Student: (" + name + ", " + mat_nr + ", " + gebdat + ")";
	}
}