/* Verified 255 Flashcards for Grundlagen der Informatik (VL 01–14 + EvaExam) */
const GDI_FLASHCARDS = [
  {
    "id": "fc-gdi-001",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Bits, Bytes & Datenmengen",
    "difficulty": "Leicht",
    "front": "Wofür steht die Abkürzung Bit?",
    "back": "Binary Digit — kleinste Informationseinheit (2 Zustände: 0 oder 1).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-002",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Bits, Bytes & Datenmengen",
    "difficulty": "Leicht",
    "front": "Wie viele Zustände können b Bits darstellen?",
    "back": "Genau 2^b verschiedene Zustände.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-003",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Bits, Bytes & Datenmengen",
    "difficulty": "Leicht",
    "front": "Wie viele verschiedene Zustände hat 1 Byte (8 Bit)?",
    "back": "2^8 = 256 Zustände (Werte 0 bis 255 — Fangfrage: NICHT 255 Zustände!).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-004",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Bits, Bytes & Datenmengen",
    "difficulty": "Leicht",
    "front": "Wie viele Bits umfasst ein Nibble?",
    "back": "4 Bits (= 16 Zustände = exakt 1 Hexadezimalziffer).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-005",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Bits, Bytes & Datenmengen",
    "difficulty": "Leicht",
    "front": "Was ist der Unterschied zwischen kB (SI) und KiB (IEC)?",
    "back": "1 kB = 10^3 = 1.000 Bytes (Dezimalpräfix); 1 KiB = 2^10 = 1.024 Bytes (Binärpräfix).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-006",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Bits, Bytes & Datenmengen",
    "difficulty": "Leicht",
    "front": "Wie viele Bytes sind 1 MiB bzw. 1 GiB?",
    "back": "1 MiB = 2^20 = 1.048.576 Bytes; 1 GiB = 2^30 = 1.073.741.824 Bytes.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-007",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Bits, Bytes & Datenmengen",
    "difficulty": "Leicht",
    "front": "Wie viele GiB sind 1 TiB?",
    "back": "1024 GiB = 1 TiB (Faktor 2^10 = 1024 pro IEC-Stufe).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-008",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Bits, Bytes & Datenmengen",
    "difficulty": "Mittel",
    "front": "Wie viele Bits braucht man, um n verschiedene Zustände zu speichern?",
    "back": "mindestens ceil(log_2(n)) Bits.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-009",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Bits, Bytes & Datenmengen",
    "difficulty": "Mittel",
    "front": "Warum zeigt eine gekaufte „2-TB-SSD“ im Betriebssystem oft nur ca. 1,82 TiB an?",
    "back": "Hersteller rechnen dezimal (2·10^12 Bytes), das OS rechnet binär in TiB (2·2^40 Bytes) -> ca. 9,09 % Differenz.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-010",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Bits, Bytes & Datenmengen",
    "difficulty": "Mittel",
    "front": "Ist der prozentuale Verlust bei 500 GB vs. 500 GiB derselbe wie bei 2 TB vs. 2 TiB?",
    "back": "Nein! Bei GB/GiB fehlen ca. 6,87 %, bei TB/TiB ca. 9,09 %.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-011",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Bits, Bytes & Datenmengen",
    "difficulty": "Leicht",
    "front": "Was ist der Unterschied zwischen Datum (Daten) und Information?",
    "back": "Daten sind maschinenlesbare Bitmuster; erst durch Interpretation/Kontext entsteht Information.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-012",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Bits, Bytes & Datenmengen",
    "difficulty": "Mittel",
    "front": "Was kann das einzelne Byte 1010 1010_2 bedeuten (Greveler-Klassiker)?",
    "back": "Ohne Kontext mehrdeutig: 170 (unsigned), -86 (8-Bit 2K), Latin-1 'ª' (U+00AA) oder ein Farb-/Befehlsbyte.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-013",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Bits, Bytes & Datenmengen",
    "difficulty": "Leicht",
    "front": "Was sind die Potenzen 2^0 bis 2^10?",
    "back": "1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-014",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Bits, Bytes & Datenmengen",
    "difficulty": "Mittel",
    "front": "Wie viel ist 2^16?",
    "back": "65.536 (z.B. Code Points in der Unicode BMP).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-015",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Bits, Bytes & Datenmengen",
    "difficulty": "Mittel",
    "front": "Wie viel ist 2^20 und 2^30 ungefähr?",
    "back": "2^20 ≈ 1 Million (1.048.576); 2^30 ≈ 1 Milliarde (1.073.741.824).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-016",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Bits, Bytes & Datenmengen",
    "difficulty": "Leicht",
    "front": "Was beschreibt das Zitat von Edsger W. Dijkstra aus gdi_01?",
    "back": "„Computer Science is no more about computers than astronomy is about telescopes.“",
    "isCustom": false
  },
  {
    "id": "fc-gdi-017",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Bits, Bytes & Datenmengen",
    "difficulty": "Leicht",
    "front": "Was ist ein Algorithmus (nach al-Chwarazmi / gdi_01)?",
    "back": "Eine exakte Handlungsvorschrift zur Lösung eines Problems (Abstraktion eines Programms).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-018",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Bits, Bytes & Datenmengen",
    "difficulty": "Leicht",
    "front": "Was ist eine Datei aus Sicht der Informatik (gdi_02)?",
    "back": "Eine Folge von Bytes (seltener Bits) plus Metadaten (Name, Länge, Rechte, Datum).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-019",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Bits, Bytes & Datenmengen",
    "difficulty": "Leicht",
    "front": "Was bildet eine Struktur aus Verzeichnissen und Unterverzeichnissen?",
    "back": "Einen Dateibaum (unter Linux mit Wurzelverzeichnis /).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-020",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Bits, Bytes & Datenmengen",
    "difficulty": "Leicht",
    "front": "Wofür steht der Linux/Bash-Befehl ls -al?",
    "back": "Listet alle Dateien inkl. versteckter (.datei) mit Rechten, Größe und Zeitstempel auf.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-021",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Bits, Bytes & Datenmengen",
    "difficulty": "Leicht",
    "front": "Wofür nutzt man den Bash-Befehl seq 1 100000 > datei.txt?",
    "back": "Erzeugt eine Textdatei mit den Zahlen 1 bis 100.000 (eine Zahl pro Zeile).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-022",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Bits, Bytes & Datenmengen",
    "difficulty": "Mittel",
    "front": "Was ändert sich bei touch notizen.txt, wenn die Datei schon existiert?",
    "back": "Der Zeitstempel (Änderungsdatum) wird aktualisiert; Inhalt und Dateigröße bleiben unverändert.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-023",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Bits, Bytes & Datenmengen",
    "difficulty": "Mittel",
    "front": "Welche Größenordnung hat 1 Terabyte (SI) vs. 1 Tebibyte (IEC)?",
    "back": "1 TB = 10^12 Bytes (1 Billion); 1 TiB = 2^40 = 1.099.511.627.776 Bytes.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-024",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Bits, Bytes & Datenmengen",
    "difficulty": "Leicht",
    "front": "Welches Betriebssystem nutzt SI-Präfixe (kB, MB, GB) konsequent als 10er-Potenzen?",
    "back": "macOS (ab Mac OS X 10.6) sowie Linux-Tools je nach Option (--block-size=KB vs. K).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-025",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Bits, Bytes & Datenmengen",
    "difficulty": "Mittel",
    "front": "Was passiert beim Inkrementieren eines 8-Bit-Unsigned-Bytes von 1111 1111 (255) + 1?",
    "back": "Überlauf (Wrap-around) auf 0000 0000 (0).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-026",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Bits, Bytes & Datenmengen",
    "difficulty": "Leicht",
    "front": "Wie viel Informationsgehalt hat DNA laut gdi_01 pro Basenpaar?",
    "back": "2 Bit pro Basenpaar (4 mögliche Basen: A, C, G, T -> log_2(4) = 2 Bit).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-027",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Bits, Bytes & Datenmengen",
    "difficulty": "Leicht",
    "front": "Was bedeutet der Bash-Befehl pwd bzw. cd ..?",
    "back": "pwd zeigt das aktuelle Arbeitsverzeichnis; cd .. wechselt eine Ebene nach oben.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-028",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Bits, Bytes & Datenmengen",
    "difficulty": "Leicht",
    "front": "Wie macht man ein Bash-Skript skript.sh ausführbar?",
    "back": "chmod +x skript.sh (danach ./skript.sh oder direkt bash skript.sh).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-029",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Bits, Bytes & Datenmengen",
    "difficulty": "Mittel",
    "front": "Was sind die SI-Präfixe für 10^-3, 10^-6, 10^-9 und 10^-12?",
    "back": "Milli (m), Mikro (µ), Nano (n), Piko (p).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-030",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme (Binär, Oktal, Hex)",
    "difficulty": "Leicht",
    "front": "Welche Ziffern umfasst das Dualsystem (Basis 2)?",
    "back": "{0, 1}.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-031",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme (Binär, Oktal, Hex)",
    "difficulty": "Leicht",
    "front": "Welche Ziffern umfasst das Oktalsystem (Basis 8)?",
    "back": "{0, 1, 2, 3, 4, 5, 6, 7} (8 und 9 gibt es NICHT!).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-032",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme (Binär, Oktal, Hex)",
    "difficulty": "Leicht",
    "front": "Welche Ziffern umfasst das Hexadezimalsystem (Basis 16)?",
    "back": "0–9 sowie A=10, B=11, C=12, D=13, E=14, F=15.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-033",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme (Binär, Oktal, Hex)",
    "difficulty": "Leicht",
    "front": "Wie viele Bits fasst man für eine Oktal- bzw. Hexadezimalziffer zusammen?",
    "back": "Oktal = 3 Bits (von rechts); Hexadezimal = 4 Bits (von rechts).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-034",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme (Binär, Oktal, Hex)",
    "difficulty": "Leicht",
    "front": "Welchen Dezimalwert hat 101010_2?",
    "back": "32 + 8 + 2 = 42.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-035",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme (Binär, Oktal, Hex)",
    "difficulty": "Leicht",
    "front": "Welchen Dezimalwert hat 0xFF?",
    "back": "15·16 + 15 = 255 (binär 1111 1111).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-036",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme (Binär, Oktal, Hex)",
    "difficulty": "Leicht",
    "front": "Welchen Dezimalwert hat 0x10?",
    "back": "16 (und 10_8 = 8, 10_2 = 2).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-037",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme (Binär, Oktal, Hex)",
    "difficulty": "Mittel",
    "front": "Wie rechnet man eine Dezimalzahl ins Binär-, Oktal- oder Hexsystem um?",
    "back": "Wiederholte Division durch die Basis mit Rest bis Quotient 0; Reste von unten nach oben notieren.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-038",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme (Binär, Oktal, Hex)",
    "difficulty": "Mittel",
    "front": "Was ist 1000_10 in Hexadezimal (gdi_01)?",
    "back": "0x3E8 (1000 = 16·62 + 8; 62 = 16·3 + 14[E]; 3 = 16·0 + 3).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-039",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme (Binär, Oktal, Hex)",
    "difficulty": "Mittel",
    "front": "Was ist 0x21A0 in Binär und Oktal (gdi_01)?",
    "back": "Binär: 0010 0001 1010 0000_2; in 3er-Gruppen: 020640_8.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-040",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme (Binär, Oktal, Hex)",
    "difficulty": "Leicht",
    "front": "Was bedeuten Präfix 0x oder Suffix h (z.B. 0x41 oder 41h)?",
    "back": "Kennzeichnung einer Hexadezimalzahl (Basis 16).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-041",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme (Binär, Oktal, Hex)",
    "difficulty": "Leicht",
    "front": "Ändern führende Nullen den Wert einer Zahl im Stellenwertsystem?",
    "back": "Nein (z.B. 00101_2 = 101_2 = 5).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-042",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme (Binär, Oktal, Hex)",
    "difficulty": "Mittel",
    "front": "Woran erkennt man bei einer Binärzahl, dass sie gerade bzw. ungerade ist?",
    "back": "Letztes Bit (LSB) = 0 -> gerade; letztes Bit = 1 -> ungerade.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-043",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme (Binär, Oktal, Hex)",
    "difficulty": "Mittel",
    "front": "Woran erkennt man, dass eine positive Binärzahl durch 4 bzw. durch 8 teilbar ist?",
    "back": "Durch 4 (=2^2): endet auf 00. Durch 8 (=2^3): endet auf 000.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-044",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme (Binär, Oktal, Hex)",
    "difficulty": "Mittel",
    "front": "Was bewirkt ein Linksshift um 1 Bit (<< 1) bzw. Rechtsshift um 1 Bit (>> 1) bei positiven Binärzahlen?",
    "back": "<< 1 entspricht Multiplikation mit 2; >> 1 entspricht ganzzahliger Division durch 2.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-045",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme (Binär, Oktal, Hex)",
    "difficulty": "Mittel",
    "front": "Welchen Dezimalwert hat die Oktalzahl 3051_8 (gdi_01)?",
    "back": "3·512 + 0·64 + 5·8 + 1 = 1536 + 40 + 1 = 1577.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-046",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme (Binär, Oktal, Hex)",
    "difficulty": "Mittel",
    "front": "Welchen Dezimalwert hat 1111_2, 11111_2 und allgemein n Einsen?",
    "back": "15, 31, allgemein 2^n - 1.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-047",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme (Binär, Oktal, Hex)",
    "difficulty": "Mittel",
    "front": "Wie lautet die Formel für die Folge a_0 = 1_2, a_1 = 11_2, a_2 = 111_2, ... (Üb 00)?",
    "back": "Rekursiv: a_{i+1} = 2·a_i + 1; Explizit: a_i = 2^(i+1) - 1.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-048",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme (Binär, Oktal, Hex)",
    "difficulty": "Mittel",
    "front": "Welche Zahl ist größer: 1000_2 oder 10_16 (EVA-Fangfrage)?",
    "back": "10_16 = 16 ist größer als 1000_2 = 8!",
    "isCustom": false
  },
  {
    "id": "fc-gdi-049",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme (Binär, Oktal, Hex)",
    "difficulty": "Mittel",
    "front": "Was ist 0xA · 0x10 binär (Üb 00)?",
    "back": "0xA0 = 1010 0000_2 (= 160_10).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-050",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme (Binär, Oktal, Hex)",
    "difficulty": "Mittel",
    "front": "Wie wandelt man einen Dezimalbruch (z.B. 0,75) ins Binärsystem um?",
    "back": "Wiederholt mit 2 multiplizieren; der Vorkommateil (0 oder 1) ergibt die nächste Binär-Nachkommastelle.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-051",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme (Binär, Oktal, Hex)",
    "difficulty": "Mittel",
    "front": "Was ist 1,75 im Binärsystem?",
    "back": "1,11_2 (= 1 + 1/2 + 1/4).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-052",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme (Binär, Oktal, Hex)",
    "difficulty": "Mittel",
    "front": "Was ist 10,5 im Binärsystem?",
    "back": "1010,1_2 (= 8 + 2 + 0,5).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-053",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme (Binär, Oktal, Hex)",
    "difficulty": "Mittel",
    "front": "Was ist -2,875 im Binärsystem?",
    "back": "-10,111_2 (= -(2 + 0,5 + 0,25 + 0,125)).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-054",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme (Binär, Oktal, Hex)",
    "difficulty": "Mittel",
    "front": "Ist 0,5_10 im Binärsystem periodisch (EVA-Fangfrage)?",
    "back": "Nein! 0,5_10 = 0,1_2 ist endlich. 0,1_10 hingegen ist binär periodisch!",
    "isCustom": false
  },
  {
    "id": "fc-gdi-055",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme (Binär, Oktal, Hex)",
    "difficulty": "Schwer",
    "front": "Welche kleinste positive Zahl endet binär, dezimal und hexadezimal auf mind. drei Nullen (Üb 00)?",
    "back": "kgV(8, 1000, 4096) = 512.000 (hex 0x7D000).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-056",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme (Binär, Oktal, Hex)",
    "difficulty": "Leicht",
    "front": "Welchen Wert hat 0xA12D im Dezimalsystem (gdi_01)?",
    "back": "10·4096 + 1·256 + 2·16 + 13 = 41.261.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-057",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme (Binär, Oktal, Hex)",
    "difficulty": "Leicht",
    "front": "Wie viel ist 1_2 + 1_8 + 1_10 + 1_16 (Üb 00)?",
    "back": "1 + 1 + 1 + 1 = 4_10 = 100_2.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-058",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zweierkomplement & IEEE-754",
    "difficulty": "Leicht",
    "front": "Welchen Vorteil hat das Zweierkomplement gegenüber reiner Vorzeichendarstellung?",
    "back": "Eindeutige Null (kein +0/-0) und Addition ohne Fallunterscheidung durch Ignorieren des Überlaufs.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-059",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zweierkomplement & IEEE-754",
    "difficulty": "Leicht",
    "front": "Wie erkennt man im Zweierkomplement, ob eine Zahl negativ ist?",
    "back": "Am höchstwertigen Bit (MSB, ganz links): 0 = nicht-negativ, 1 = negativ.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-060",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zweierkomplement & IEEE-754",
    "difficulty": "Leicht",
    "front": "Wie lautet die Regel zum Bilden des Zweierkomplements einer negativen Zahl?",
    "back": "Betrag binär schreiben -> alle Bits invertieren -> 1 addieren.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-061",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zweierkomplement & IEEE-754",
    "difficulty": "Leicht",
    "front": "Welcher Wertebereich gilt für ein b-Bit-Zweierkomplement?",
    "back": "[ -(2^(b-1)), 2^(b-1) - 1 ].",
    "isCustom": false
  },
  {
    "id": "fc-gdi-062",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zweierkomplement & IEEE-754",
    "difficulty": "Leicht",
    "front": "Welcher Wertebereich gilt im 8-Bit-Zweierkomplement?",
    "back": "-128 (1000 0000) bis +127 (0111 1111).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-063",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zweierkomplement & IEEE-754",
    "difficulty": "Leicht",
    "front": "Welcher Wert ist 1111 1111 im 8-Bit-Zweierkomplement (und in jeder Bitbreite nur Einsen)?",
    "back": "Immer -1!",
    "isCustom": false
  },
  {
    "id": "fc-gdi-064",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zweierkomplement & IEEE-754",
    "difficulty": "Mittel",
    "front": "Was ist 1000 0001 im 8-Bit-Zweierkomplement (Schnellrechen-Trick)?",
    "back": "-128 + 1 = -127.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-065",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zweierkomplement & IEEE-754",
    "difficulty": "Mittel",
    "front": "Was ist 1110 1111 im 8-Bit-Zweierkomplement (Schnellrechen-Trick)?",
    "back": "-1 - 16 = -17 (Bit 2^4 fehlt).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-066",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zweierkomplement & IEEE-754",
    "difficulty": "Mittel",
    "front": "Welcher Wert ist 1111 1010 im 8-Bit-Zweierkomplement?",
    "back": "-6 (invertiert 0000 0101, +1 = 0000 0110 = 6).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-067",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zweierkomplement & IEEE-754",
    "difficulty": "Mittel",
    "front": "Welcher Wert ist 1101 1010 im 8-Bit-Zweierkomplement?",
    "back": "-38 (invertiert 0010 0101, +1 = 0010 0110 = 38).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-068",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zweierkomplement & IEEE-754",
    "difficulty": "Mittel",
    "front": "Welcher Wert ist 1100 0000 im 8-Bit-Zweierkomplement?",
    "back": "-64 (= -128 + 64).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-069",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zweierkomplement & IEEE-754",
    "difficulty": "Mittel",
    "front": "Welche Größenordnung haben die extremsten Zahlen im 32-Bit-Zweierkomplement?",
    "back": "ca. ±2,1 Milliarden (-2.147.483.648 bis +2.147.483.647).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-070",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zweierkomplement & IEEE-754",
    "difficulty": "Mittel",
    "front": "Was passiert mit dem Überlaufbit (Carry aus dem MSB) bei der Addition im Zweierkomplement?",
    "back": "Es wird ignoriert (z.B. -6 + 44 = (1) 0010 0110 = +38).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-071",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zweierkomplement & IEEE-754",
    "difficulty": "Leicht",
    "front": "Aus welchen 3 Feldern besteht eine IEEE-754-Gleitkommazahl?",
    "back": "Vorzeichen V, Exponent E (mit Bias) und Mantisse M.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-072",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zweierkomplement & IEEE-754",
    "difficulty": "Leicht",
    "front": "Wie sind die 32 Bits bei IEEE-754 Single Precision aufgeteilt?",
    "back": "1 Bit Vorzeichen (V), 8 Bit Exponent (E), 23 Bit Mantisse (M).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-073",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zweierkomplement & IEEE-754",
    "difficulty": "Leicht",
    "front": "Wie sind die 64 Bits bei IEEE-754 Double Precision aufgeteilt?",
    "back": "1 Bit Vorzeichen (V), 11 Bit Exponent (E), 52 Bit Mantisse (M).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-074",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zweierkomplement & IEEE-754",
    "difficulty": "Leicht",
    "front": "Welcher Bias B gilt bei IEEE-754 Single (32 Bit) bzw. Double (64 Bit)?",
    "back": "Single: Bias = 127; Double: Bias = 1023.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-075",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zweierkomplement & IEEE-754",
    "difficulty": "Mittel",
    "front": "Warum verwendet IEEE-754 beim Exponenten einen Bias statt Zweierkomplement?",
    "back": "Um negative Exponenten als vorzeichenlose Binärzahlen (0..255) zu speichern und Vergleiche zu vereinfachen.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-076",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zweierkomplement & IEEE-754",
    "difficulty": "Mittel",
    "front": "Was bedeutet „Normalisierung zur Basis 2“ bei IEEE-754?",
    "back": "Die Zahl wird als (±1,m_1 m_2 ...)_2 · 2^e geschrieben; die führende 1 vor dem Komma wird implizit weggelassen (Hidden Bit).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-077",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zweierkomplement & IEEE-754",
    "difficulty": "Mittel",
    "front": "Wie lautet das Vorzeichenbit V für positive bzw. negative Zahlen in IEEE-754?",
    "back": "V = 0 für positiv (+), V = 1 für negativ (-).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-078",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zweierkomplement & IEEE-754",
    "difficulty": "Schwer",
    "front": "Berechne V, E, M in IEEE-754 (32 Bit) für 2,25.",
    "back": "2,25 = 10,01_2 = 1,001_2·2^1 -> V=0, E=1+127=128 (10000000), M=00100000000000000000000.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-079",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zweierkomplement & IEEE-754",
    "difficulty": "Schwer",
    "front": "Berechne V, E, M in IEEE-754 (32 Bit) für -10,5.",
    "back": "10,5 = 1010,1_2 = 1,0101_2·2^3 -> V=1, E=3+127=130 (10000010), M=01010000000000000000000.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-080",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zweierkomplement & IEEE-754",
    "difficulty": "Schwer",
    "front": "Welche Werte von E sind in IEEE-754 (32 Bit) für Sonderfälle (0, ∞, NaN) reserviert?",
    "back": "E = 0 (Null / denormalisiert) und E = 255 (±∞ / NaN). Normaler Bereich: -126 <= e <= 127.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-081",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zweierkomplement & IEEE-754",
    "difficulty": "Mittel",
    "front": "Warum kann 0,1_10 in IEEE-754 nicht exakt gespeichert werden?",
    "back": "0,1_10 = 0,0001100110011..._2 ist ein unendlicher periodischer Binärbruch und muss gerundet werden.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-082",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zweierkomplement & IEEE-754",
    "difficulty": "Mittel",
    "front": "Was ist 0,00101_2 normiert zur Basis 2?",
    "back": "1,01_2 · 2^(-3) (Komma um 3 Stellen nach rechts -> Exponent -3 -> E = 124).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-083",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zweierkomplement & IEEE-754",
    "difficulty": "Mittel",
    "front": "Was bedeutet normierte dezimale Gleitkommadarstellung (Üb 02)?",
    "back": "Genau eine Ziffer ungleich 0 vor dem Komma, z.B. 5010,1 = 5,0101 · 10^3.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-084",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zweierkomplement & IEEE-754",
    "difficulty": "Mittel",
    "front": "Welcher Wertebereich gilt im 16-Bit-Zweierkomplement?",
    "back": "-32.768 bis +32.767 (-2^15 bis 2^15 - 1).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-085",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zweierkomplement & IEEE-754",
    "difficulty": "Mittel",
    "front": "Was ist 0010 1010 im 8-Bit-Zweierkomplement?",
    "back": "+42 (führende 0 -> identisch zur normalen Binärzahl!).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-086",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "ASCII, Unicode, UTF-8 & UTF-16",
    "difficulty": "Leicht",
    "front": "Wofür steht ASCII und wie viele Bits nutzt es?",
    "back": "American Standard Code for Information Interchange; 7 Bit (128 Zeichen: 0..127).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-087",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "ASCII, Unicode, UTF-8 & UTF-16",
    "difficulty": "Leicht",
    "front": "Welche ASCII-Codes haben '0'..'9', 'A'..'Z' und 'a'..'z'?",
    "back": "'0' = 48 (0x30), 'A' = 65 (0x41), 'a' = 97 (0x61).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-088",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "ASCII, Unicode, UTF-8 & UTF-16",
    "difficulty": "Leicht",
    "front": "Warum reichte 7-Bit-ASCII international nicht aus?",
    "back": "Es fehlen deutsche Umlaute (ä, ö, ü, ß), € und internationale Schriften.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-089",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "ASCII, Unicode, UTF-8 & UTF-16",
    "difficulty": "Leicht",
    "front": "Was ist ISO 8859-1 (Latin-1)?",
    "back": "Eine 8-Bit-ASCII-Erweiterung für westeuropäische Sprachen (enthält Umlaute, aber z.B. kein € und keine griech. Buchstaben).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-090",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "ASCII, Unicode, UTF-8 & UTF-16",
    "difficulty": "Leicht",
    "front": "Was ist die Kernidee von Unicode?",
    "back": "Jedes abstrakte Zeichen der Welt bekommt eine eindeutige Nummer (Code Point, z.B. U+20AC).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-091",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "ASCII, Unicode, UTF-8 & UTF-16",
    "difficulty": "Mittel",
    "front": "Was ist die Basic Multilingual Plane (BMP) in Unicode?",
    "back": "Ebene 0 (U+0000 bis U+FFFF, 65.536 Code Points) mit den meisten gebräuchlichen Schriftsystemen.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-092",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "ASCII, Unicode, UTF-8 & UTF-16",
    "difficulty": "Mittel",
    "front": "Wo liegen Emojis wie U+1F602 in Unicode?",
    "back": "In der Supplementary Multilingual Plane (SMP, oberhalb von U+FFFF).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-093",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "ASCII, Unicode, UTF-8 & UTF-16",
    "difficulty": "Mittel",
    "front": "Unterstützt Unicode Glyphen (Schriftarten/Stile)?",
    "back": "Nein! Unicode kodiert nur abstrakte Zeichen, nicht deren grafische Gestaltung.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-094",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "ASCII, Unicode, UTF-8 & UTF-16",
    "difficulty": "Leicht",
    "front": "Was bedeutet UTF?",
    "back": "Unicode Transformation Format (z.B. UTF-8, UTF-16, UTF-32) — konkrete Byte-Kodierung von Unicode-Codepoints.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-095",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "ASCII, Unicode, UTF-8 & UTF-16",
    "difficulty": "Leicht",
    "front": "Wie erkennt man in UTF-8 ein 1-Byte-Zeichen (ASCII)?",
    "back": "Das höchste Bit (MSB) ist 0: Muster 0xxxxxxx (Codepoints 0..127).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-096",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "ASCII, Unicode, UTF-8 & UTF-16",
    "difficulty": "Mittel",
    "front": "Wie lautet das Bitmuster für ein 2-Byte-Zeichen in UTF-8?",
    "back": "110xxxxx 10xxxxxx (11 Nutzbits -> U+0080 bis U+07FF).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-097",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "ASCII, Unicode, UTF-8 & UTF-16",
    "difficulty": "Mittel",
    "front": "Wie lautet das Bitmuster für ein 3-Byte-Zeichen in UTF-8?",
    "back": "1110xxxx 10xxxxxx 10xxxxxx (16 Nutzbits -> U+0800 bis U+FFFF).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-098",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "ASCII, Unicode, UTF-8 & UTF-16",
    "difficulty": "Mittel",
    "front": "Wie lautet das Bitmuster für ein 4-Byte-Zeichen in UTF-8?",
    "back": "11110xxx 10xxxxxx 10xxxxxx 10xxxxxx (21 Nutzbits -> ab U+10000, z.B. Emojis).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-099",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "ASCII, Unicode, UTF-8 & UTF-16",
    "difficulty": "Leicht",
    "front": "Woran erkennt man in UTF-8 ein Folgebyte?",
    "back": "Die höchsten beiden Bits sind immer 10 (10xxxxxx).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-100",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "ASCII, Unicode, UTF-8 & UTF-16",
    "difficulty": "Leicht",
    "front": "Woran erkennt man beim Startbyte in UTF-8 die Gesamtlänge der Byte-Sequenz?",
    "back": "An der Anzahl der führenden 1-Bits vor der ersten 0 (110... = 2B, 1110... = 3B, 11110... = 4B).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-101",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "ASCII, Unicode, UTF-8 & UTF-16",
    "difficulty": "Schwer",
    "front": "Codiere 'è' (U+00E8) in UTF-8 und UTF-16 (Probeklausur).",
    "back": "U+00E8 = 1110 1000_2 -> 2 Bytes UTF-8: 11000011 10101000 = C3 A8. UTF-16: 00 E8.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-102",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "ASCII, Unicode, UTF-8 & UTF-16",
    "difficulty": "Schwer",
    "front": "Codiere das Euro-Zeichen '€' (U+20AC) in UTF-8 (Üb 03).",
    "back": "20AC = 0010 0000 1010 1100 -> 3 Bytes: 11100010 10000010 10101100 = E2 82 AC.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-103",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "ASCII, Unicode, UTF-8 & UTF-16",
    "difficulty": "Schwer",
    "front": "Dekodiere die UTF-8-Folge E2 B4 B0 (gdi_02).",
    "back": "11100010 10110100 10110000 -> Nutzbits 0010 110100 110000 = 2D30_16 (U+2D30).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-104",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "ASCII, Unicode, UTF-8 & UTF-16",
    "difficulty": "Mittel",
    "front": "Wie viele Bytes belegt ein Zeichen in UTF-32?",
    "back": "Immer fest 4 Bytes (32 Bit).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-105",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "ASCII, Unicode, UTF-8 & UTF-16",
    "difficulty": "Mittel",
    "front": "Wie viele Bytes belegt ein Zeichen in UTF-16?",
    "back": "2 Bytes für BMP-Zeichen (U+0000..U+FFFF); 4 Bytes (Surrogate Pair) für Zeichen darüber.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-106",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "ASCII, Unicode, UTF-8 & UTF-16",
    "difficulty": "Leicht",
    "front": "Warum bleiben bei Codierungsfehlern (Mojibake) oft nur englische Buchstaben/Zahlen lesbar?",
    "back": "Weil die ersten 128 Zeichen (ASCII) in UTF-8, Latin-1 und vielen Codepages identisch codiert sind.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-107",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "ASCII, Unicode, UTF-8 & UTF-16",
    "difficulty": "Leicht",
    "front": "Was bedeuten CR und LF in ASCII?",
    "back": "Steuerzeichen für Zeilenende: CR = Carriage Return (0x0D), LF = Line Feed (0x0A).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-108",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "ASCII, Unicode, UTF-8 & UTF-16",
    "difficulty": "Mittel",
    "front": "Welcher Code Point steht für das ASCII-Leerzeichen (Space)?",
    "back": "32 dezimal = 0x20.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-109",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "ASCII, Unicode, UTF-8 & UTF-16",
    "difficulty": "Mittel",
    "front": "Welcher Vorteil macht UTF-8 zum Standard im Web (<meta charset=\"UTF-8\">)?",
    "back": "Abwärtskompatibel zu ASCII, platzsparend bei lateinischen Texten, deckt ganz Unicode ab.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-110",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "ASCII, Unicode, UTF-8 & UTF-16",
    "difficulty": "Mittel",
    "front": "Was zeigt die Codepage 437?",
    "back": "Eine historische, nicht standardisierte 8-Bit-MS-DOS-Erweiterung mit Rahmen-/Blockgrafikzeichen.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-111",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "ASCII, Unicode, UTF-8 & UTF-16",
    "difficulty": "Mittel",
    "front": "Was enthält die Supplementary Ideographic Plane (SIP) in Unicode?",
    "back": "Ausschließlich selten verwendete chinesische, japanische und koreanische Schriftzeichen.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-112",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "ASCII, Unicode, UTF-8 & UTF-16",
    "difficulty": "Leicht",
    "front": "Werden einmal vergebene Unicode-Zeichen jemals wieder entfernt?",
    "back": "Nein — damit langfristige Lesbarkeit von Dokumenten garantiert bleibt.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-113",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Kompression (RLE, LZW) & Grafik",
    "difficulty": "Leicht",
    "front": "Was ist formal eine Codierung c: Σ+ -> Π+ (gdi_09)?",
    "back": "Eine injektive (eindeutig umkehrbare, verlustfreie) Abbildung von Wörtern des Quellenalphabets ins Codealphabet.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-114",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Kompression (RLE, LZW) & Grafik",
    "difficulty": "Leicht",
    "front": "Was ist der Unterschied zwischen verlustfreier und verlustbehafteter Kompression?",
    "back": "Verlustfrei (ZIP, PNG, RLE, LZW): exakte Rekonstruktion; verlustbehaftet (JPEG, MP3): kontrollierter Informationsverlust.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-115",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Kompression (RLE, LZW) & Grafik",
    "difficulty": "Leicht",
    "front": "Wie funktioniert Lauflängenkodierung (Run-Length Encoding, RLE)?",
    "back": "Aufeinanderfolgende gleiche Werte werden als Paar (Anzahl, Wert) gespeichert.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-116",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Kompression (RLE, LZW) & Grafik",
    "difficulty": "Mittel",
    "front": "Wofür steht die Anzahl 0x00 in der erweiterten Byte-RLE aus gdi_09?",
    "back": "Da eine Wiederholungsanzahl 0 unsinnig ist, wird 0x00 oft als 256 interpretiert.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-117",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Kompression (RLE, LZW) & Grafik",
    "difficulty": "Mittel",
    "front": "Wann lohnt sich ein Markerbyte (z.B. 0xFF) bei RLE?",
    "back": "Wenn häufig einzelne, sich nicht wiederholende Werte auftreten — nur echte Läufe bekommen das Markerbyte.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-118",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Kompression (RLE, LZW) & Grafik",
    "difficulty": "Mittel",
    "front": "Wie wird das Markerbyte (z.B. 0xFF) codiert, wenn es selbst als Nutzdatenbyte auftritt?",
    "back": "Durch Verdopplung (0xFF 0xFF), damit es beim Dekodieren nicht als Zähl-Marker missverstanden wird.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-119",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Kompression (RLE, LZW) & Grafik",
    "difficulty": "Schwer",
    "front": "Komprimiere 03 03 03 03 03 ff 01 mit Markerbyte ff (gdi_09).",
    "back": "ff 05 03 ff ff 01.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-120",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Kompression (RLE, LZW) & Grafik",
    "difficulty": "Schwer",
    "front": "Wie viele Bytes belegen 1000 Nullbytes bei Byte-RLE ohne Markerbyte (Probeklausur)?",
    "back": "8 Bytes (4 Paare à 2 Bytes: 256+256+256+232 bzw. 255+255+255+235).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-121",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Kompression (RLE, LZW) & Grafik",
    "difficulty": "Mittel",
    "front": "Warum ist RLE bei Schwarz-Weiß-Bildern (binäres Alphabet) besonders kompakt?",
    "back": "Es müssen nur die Lauflängen gespeichert werden, weil die Farben sich zwingend abwechseln.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-122",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Kompression (RLE, LZW) & Grafik",
    "difficulty": "Leicht",
    "front": "Was unterscheidet Blockcodes von längenvariablen Codes?",
    "back": "Blockcodes haben feste Codewortlänge; längenvariable Codes nutzen kurze Muster für häufige Symbole.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-123",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Kompression (RLE, LZW) & Grafik",
    "difficulty": "Mittel",
    "front": "Was ist ein präfixfreier Code?",
    "back": "Kein Codewort ist der Anfang (Präfix) eines anderen Codeworts -> eindeutig ohne Trennzeichen decodierbar.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-124",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Kompression (RLE, LZW) & Grafik",
    "difficulty": "Mittel",
    "front": "Was ist die Grundidee der Entropie-Codierung (z.B. Huffman)?",
    "back": "Häufige Symbole erhalten kurze Bitmuster, seltene Symbole lange Bitmuster.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-125",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Kompression (RLE, LZW) & Grafik",
    "difficulty": "Mittel",
    "front": "Wie arbeitet LZW (Lempel-Ziv-Welch)?",
    "back": "Wörterbuchbasiertes One-Pass-Verfahren (Input 8-Bit, Output 12-Bit-Kürzel für max. 4096 Einträge); Wörterbuch wird beim Decodieren rekonstruiert.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-126",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Kompression (RLE, LZW) & Grafik",
    "difficulty": "Leicht",
    "front": "Was ist der Vorteil von One-Pass bei LZW?",
    "back": "Die Eingabe muss nur einmal gelesen und nicht komplett gepuffert werden.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-127",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Kompression (RLE, LZW) & Grafik",
    "difficulty": "Leicht",
    "front": "Was ist ein Pixel?",
    "back": "Picture Element — kleinste adressierbare Einheit einer Rastergrafik.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-128",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Kompression (RLE, LZW) & Grafik",
    "difficulty": "Leicht",
    "front": "Was unterscheidet Rastergrafik (Bitmap) von Vektorgrafik (SVG)?",
    "back": "Rastergrafik speichert Farbwerte je Pixel (feste Auflösung); Vektorgrafik speichert geometrische Formen (verlustfrei skalierbar).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-129",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Kompression (RLE, LZW) & Grafik",
    "difficulty": "Leicht",
    "front": "Wie viele Bytes belegt 1 Pixel in 24-Bit bzw. 32-Bit TrueColor?",
    "back": "24-Bit (RGB): 3 Bytes (16,7 Mio. Farben). 32-Bit: 4 Bytes (+ 8 Bit Alpha-Transparenz).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-130",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Kompression (RLE, LZW) & Grafik",
    "difficulty": "Mittel",
    "front": "Berechne den Speicherbedarf von HDTV (1920 × 1080) in 32-Bit TrueColor (gdi_10).",
    "back": "1920 · 1080 · 4 = 8.294.400 Bytes = 8.100 KiB ≈ 7,91 MiB.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-131",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Kompression (RLE, LZW) & Grafik",
    "difficulty": "Mittel",
    "front": "Berechne den Speicherbedarf von 512 × 512 Pixel in 32-Bit TrueColor (Probeklausur).",
    "back": "512 · 512 · 4 = 1.048.576 Bytes = 1.024 KiB = 1 MiB.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-132",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Kompression (RLE, LZW) & Grafik",
    "difficulty": "Leicht",
    "front": "Welche Farben sind #FF0000, #00FF00, #0000FF, #FFFF00, #FF00FF, #00FFFF?",
    "back": "Rot, Grün, Blau, Gelb, Magenta, Cyan (additive RGB-Farbmischung).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-133",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Kompression (RLE, LZW) & Grafik",
    "difficulty": "Leicht",
    "front": "Welche Eigenschaften hat GIF?",
    "back": "1–8 Bit Palette (max. 256 Farben), LZW-verlustfrei, unterstützt Animationen & 1 transparente Farbe.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-134",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Kompression (RLE, LZW) & Grafik",
    "difficulty": "Leicht",
    "front": "Welche Eigenschaften hat PNG?",
    "back": "Verlustfrei (Deflate), echter Alpha-Kanal (8/16 Bit), bis 48-Bit Echtfarben, keine Animationen.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-135",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Kompression (RLE, LZW) & Grafik",
    "difficulty": "Mittel",
    "front": "Wie komprimiert JPEG und welche Artefakte entstehen bei starker Kompression?",
    "back": "Verlustbehaftet via Diskrete Kosinustransformation (DCT) auf Blöcken -> Blockartefakte & Ringe an harten Kanten.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-136",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Kompression (RLE, LZW) & Grafik",
    "difficulty": "Leicht",
    "front": "Auf welcher Metasprache basiert SVG?",
    "back": "XML (Extensible Markup Language — hierarchische Baumstruktur aus Start-/Endtags).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-137",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Kompression (RLE, LZW) & Grafik",
    "difficulty": "Mittel",
    "front": "Was ist eine Bézierkurve in SVG?",
    "back": "Eine parametrisierte Kurve mit Kontrollpunkten (kubisch: C mit 2 Kontrollpunkten; quadratisch: 1 Kontrollpunkt).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-138",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Kompression (RLE, LZW) & Grafik",
    "difficulty": "Mittel",
    "front": "Wie überdecken sich Elemente in einer SVG-Datei?",
    "back": "Nach ihrer Reihenfolge im Dokument (spätere Elemente überdecken frühere).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-139",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Kompression (RLE, LZW) & Grafik",
    "difficulty": "Leicht",
    "front": "Welche Auflösung hat UHD (4K 16:9) bzw. HDTV (Full HD)?",
    "back": "HDTV: 1920 × 1080; UHD: 3840 × 2160.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-140",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Formale Sprachen, DEA, NEA & Regex",
    "difficulty": "Leicht",
    "front": "Was ist ein Alphabet Σ in der Theoretischen Informatik?",
    "back": "Eine nichtleere, endliche Menge von Zeichen.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-141",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Formale Sprachen, DEA, NEA & Regex",
    "difficulty": "Leicht",
    "front": "Was bezeichnet Σ* und was ist ε?",
    "back": "Σ* ist die Menge aller endlichen Wörter über Σ inklusive des leeren Wortes ε (|ε| = 0).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-142",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Formale Sprachen, DEA, NEA & Regex",
    "difficulty": "Leicht",
    "front": "Was ist der Unterschied zwischen A* und A+?",
    "back": "A* enthält ε (n >= 0 Wiederholungen); A+ schließt 0 Wiederholungen aus (n >= 1).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-143",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Formale Sprachen, DEA, NEA & Regex",
    "difficulty": "Leicht",
    "front": "Was ist eine formale Sprache L über Σ?",
    "back": "Jede Teilmenge L ⊆ Σ* (auch ∅ oder {ε} sind Sprachen — Achtung: ∅ ≠ {ε}!).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-144",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Formale Sprachen, DEA, NEA & Regex",
    "difficulty": "Leicht",
    "front": "Aus welchem 5-Tupel besteht ein DEA (Deterministischer Endlicher Automat)?",
    "back": "M = (S, Σ, δ, s_0, F): Zustände S, Alphabet Σ, totale Funktion δ: S×Σ -> S, Startzustand s_0, Endzustände F ⊆ S.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-145",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Formale Sprachen, DEA, NEA & Regex",
    "difficulty": "Mittel",
    "front": "Wann akzeptiert ein DEA ein Wort w?",
    "back": "Genau dann, wenn δ*(s_0, w) ∈ F (nach vollständigem Lesen von w liegt er in einem Endzustand).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-146",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Formale Sprachen, DEA, NEA & Regex",
    "difficulty": "Mittel",
    "front": "Was ist ein „toter Zustand“ (Fangzustand) in einem DEA?",
    "back": "Ein Nicht-Endzustand, aus dem alle Übergänge für jedes Zeichen wieder in ihn selbst führen.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-147",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Formale Sprachen, DEA, NEA & Regex",
    "difficulty": "Mittel",
    "front": "Worin unterscheidet sich ein NEA formal von einem DEA?",
    "back": "Bei einem NEA bildet δ auf die Potenzmenge P(S) ab (0, 1 oder mehrere Folgezustände pro Zeichen).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-148",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Formale Sprachen, DEA, NEA & Regex",
    "difficulty": "Mittel",
    "front": "Wann akzeptiert ein NEA ein Wort w?",
    "back": "Wenn MINDESTENS EIN möglicher Pfad in einem Endzustand endet: δ*(S_0, w) ∩ F ≠ ∅.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-149",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Formale Sprachen, DEA, NEA & Regex",
    "difficulty": "Mittel",
    "front": "Können NEAs mehr Sprachen erkennen als DEAs (Fangfrage)?",
    "back": "Nein! DEA, NEA und Kleene-Regex sind äquivalent — sie erkennen exakt die Klasse der regulären Sprachen.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-150",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Formale Sprachen, DEA, NEA & Regex",
    "difficulty": "Leicht",
    "front": "Welche Elemente darf ein regulärer Ausdruck nach Kleene enthalten?",
    "back": "Nur ∅, ε, Zeichen aus Σ, Konkatenation (αβ), Alternative (α|β) und Kleene-Stern (α)*.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-151",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Formale Sprachen, DEA, NEA & Regex",
    "difficulty": "Mittel",
    "front": "Warum darf man im strengen Kleene-Ausdruck NICHT +, ? oder [0-9] schreiben?",
    "back": "Das sind technische Regex-Erweiterungen. Bei Kleene schreibt man statt a+ immer aa* und statt [0-9] (0|1|...|9).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-152",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Formale Sprachen, DEA, NEA & Regex",
    "difficulty": "Leicht",
    "front": "Welche Sprache beschreibt (0|1)*1 über {0, 1}?",
    "back": "Alle ungeraden Bitstrings (alle Wörter, die auf 1 enden).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-153",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Formale Sprachen, DEA, NEA & Regex",
    "difficulty": "Leicht",
    "front": "Welche Sprache beschreibt (0|1)*0(0|1)*?",
    "back": "Alle Bitstrings, die mindestens eine 0 enthalten.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-154",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Formale Sprachen, DEA, NEA & Regex",
    "difficulty": "Mittel",
    "front": "Welche Sprache beschreibt (aa)*?",
    "back": "Alle Wörter aus a mit gerader Länge: {ε, aa, aaaa, ...} = {a^(2n) : n ∈ ℕ}.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-155",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Formale Sprachen, DEA, NEA & Regex",
    "difficulty": "Mittel",
    "front": "Wie drückt man „mindestens ein a“ in Kleene-Syntax aus?",
    "back": "aa* (oder a*a).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-156",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Formale Sprachen, DEA, NEA & Regex",
    "difficulty": "Mittel",
    "front": "Wie drückt man „alle positiven durch 8 teilbaren Binärzahlen ohne führende Nullen“ aus?",
    "back": "1(0|1)*000 (bzw. inkl. 0: 0 | 1(0|1)*000).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-157",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Formale Sprachen, DEA, NEA & Regex",
    "difficulty": "Schwer",
    "front": "Wie drückt man „Prüfungsnoten {1,0; 1,3; 1,7; 2,0; 2,3; 2,7; 3,0; 3,3; 3,7; 4,0; 5,0}“ kompakt aus?",
    "back": "((1|2|3),(0|3|7)|(4|5),0).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-158",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Formale Sprachen, DEA, NEA & Regex",
    "difficulty": "Mittel",
    "front": "Welche Sprache akzeptiert ein DEA, bei dem nur s_0 Endzustand ist und alle Kanten zu einem toten Zustand s_1 führen?",
    "back": "L = {ε} (nur das leere Wort!).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-159",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Formale Sprachen, DEA, NEA & Regex",
    "difficulty": "Mittel",
    "front": "Wie viele Zustände braucht ein NEA minimal für „vorletztes Bit ist 0“?",
    "back": "Nur 3 Zustände: s0 (Schleife 0,1) --0--> s1 --0,1--> s2 (Endzustand).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-160",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Formale Sprachen, DEA, NEA & Regex",
    "difficulty": "Schwer",
    "front": "Wie viele Zustände braucht ein NEA für „Länge >= 5, 2. Bit = 0 und vorletztes Bit = 0“ (Probeklausur)?",
    "back": "6 Zustände (s0->s1->s2->s3[Schleife 0,1]->s4->s5): garantiert mind. 1 Zwischenbit!",
    "isCustom": false
  },
  {
    "id": "fc-gdi-161",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Formale Sprachen, DEA, NEA & Regex",
    "difficulty": "Mittel",
    "front": "Warum ist L = {a^n b^n : n >= 1} NICHT regulär?",
    "back": "Ein endlicher Automat hat nur endlich viele Zustände und kann nicht beliebig hoch zählen.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-162",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Formale Sprachen, DEA, NEA & Regex",
    "difficulty": "Leicht",
    "front": "Was ist der Unterschied zwischen ∅ und {ε}?",
    "back": "∅ ist die leere Sprache (0 Wörter); {ε} enthält genau 1 Wort, nämlich das leere Wort.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-163",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Formale Sprachen, DEA, NEA & Regex",
    "difficulty": "Mittel",
    "front": "Was ergibt A · ∅ für jede Sprache A?",
    "back": "∅ (leere Sprache). Hingegen ergibt A · {ε} = A.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-164",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Formale Sprachen, DEA, NEA & Regex",
    "difficulty": "Leicht",
    "front": "Was ist der Unterschied zwischen {a, b} (Menge) und (a, b) (Tupel)?",
    "back": "In Mengen ist die Reihenfolge egal; Tupel sind geordnet und erlauben Wiederholungen.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-165",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Formale Sprachen, DEA, NEA & Regex",
    "difficulty": "Mittel",
    "front": "Was bedeutet L(γ) bei einem regulären Ausdruck γ?",
    "back": "Die durch γ induktiv definierte formale Sprache (Menge aller passenden Wörter).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-166",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Formale Sprachen, DEA, NEA & Regex",
    "difficulty": "Leicht",
    "front": "Wann heißen zwei endliche Automaten äquivalent?",
    "back": "Wenn sie exakt dieselbe Sprache L(A1) = L(A2) akzeptieren.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-167",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Grammatiken & Turingmaschinen",
    "difficulty": "Leicht",
    "front": "Aus welchem 4-Tupel besteht eine formale Grammatik G?",
    "back": "G = (V, Σ, P, S): Variablen V, Terminale Σ (V ∩ Σ = ∅), Produktionen P, Startvariable S ∈ V.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-168",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Grammatiken & Turingmaschinen",
    "difficulty": "Leicht",
    "front": "Was bedeutet u => v bzw. u =>* v bei Grammatiken?",
    "back": "=> ist ein einzelner Ableitungsschritt; =>* ist eine Folge von 0 oder mehr Ableitungsschritten.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-169",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Grammatiken & Turingmaschinen",
    "difficulty": "Mittel",
    "front": "Was zeichnet eine kontextfreie Grammatik (Chomsky Typ 2) aus?",
    "back": "Auf der linken Seite jeder Produktionsregel steht genau EINE Variable (Nichtterminal), z.B. S -> aSb.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-170",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Grammatiken & Turingmaschinen",
    "difficulty": "Mittel",
    "front": "Was zeichnet eine reguläre Grammatik (Chomsky Typ 3) aus?",
    "back": "Rechts steht nur ε, ein/mehrere Terminale oder Terminale gefolgt von höchstens einer Variable.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-171",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Grammatiken & Turingmaschinen",
    "difficulty": "Mittel",
    "front": "Wie lautet die Chomsky-Hierarchie von klein nach groß?",
    "back": "Typ 3 (regulär) ⊂ Typ 2 (kontextfrei) ⊂ Typ 1 (kontextsensitiv) ⊂ Typ 0 (allgemein).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-172",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Grammatiken & Turingmaschinen",
    "difficulty": "Mittel",
    "front": "Gib eine Grammatik für L = {a^i b^i : i >= 1} an.",
    "back": "S -> ab | aSb (kontextfrei, Typ 2).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-173",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Grammatiken & Turingmaschinen",
    "difficulty": "Mittel",
    "front": "Gib eine Grammatik für {w ∈ {a,b}* : w enthält genau ein a} an.",
    "back": "S -> BaB, B -> bB | ε.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-174",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Grammatiken & Turingmaschinen",
    "difficulty": "Schwer",
    "front": "Welche Sprache erzeugt S -> B0B | 0, B -> 1B | 1?",
    "back": "L = {0} ∪ {1^i 0 1^k : i, k >= 1}.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-175",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Grammatiken & Turingmaschinen",
    "difficulty": "Leicht",
    "front": "Wofür steht BNF bzw. EBNF?",
    "back": "(Erweiterte) Backus-Naur-Form — Metasprache zur Spezifikation kontextfreier Grammatiken.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-176",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Grammatiken & Turingmaschinen",
    "difficulty": "Leicht",
    "front": "Wer entwarf 1936 das mathematische Rechnermodell der Turingmaschine?",
    "back": "Alan Turing.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-177",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Grammatiken & Turingmaschinen",
    "difficulty": "Leicht",
    "front": "Aus welchem 7-Tupel besteht eine Turingmaschine M?",
    "back": "M = (S, Σ, Γ, δ, s_0, #, F): Zustände, Eingabealphabet Σ ⊆ Γ, Arbeitsalphabet Γ, δ, Start s_0, Blank #, Endzustände F.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-178",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Grammatiken & Turingmaschinen",
    "difficulty": "Leicht",
    "front": "Was bedeuten die 5 Komponenten einer TM-Anweisung (s, a, s', b, m)?",
    "back": "In Zustand s bei Zeichen a -> gehe in Zustand s', schreibe b, bewege Kopf m ∈ {L, R, -}.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-179",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Grammatiken & Turingmaschinen",
    "difficulty": "Mittel",
    "front": "Wann akzeptiert eine Turingmaschine ein Eingabewort w?",
    "back": "Wenn sie beginnend bei s_0 w in endlich vielen Schritten einen Endzustand s ∈ F erreicht.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-180",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Grammatiken & Turingmaschinen",
    "difficulty": "Mittel",
    "front": "Was passiert, wenn eine TM in eine Endlosschleife gerät oder kein Befehl definiert ist?",
    "back": "Das Wort wird NICHT akzeptiert (bzw. Funktionswert ist undefiniert).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-181",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Grammatiken & Turingmaschinen",
    "difficulty": "Mittel",
    "front": "Was ist eine Konfiguration einer Turingmaschine (z.B. a s_1 ba)?",
    "back": "Momentaufnahme aus Bandinhalt links vom Kopf, aktuellem Zustand s und Bandinhalt ab Kopfposition.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-182",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Grammatiken & Turingmaschinen",
    "difficulty": "Mittel",
    "front": "Wie funktioniert eine rechnende TM für f(n) = n mod 4 auf binären Zahlen (gdi_06)?",
    "back": "Sie läuft ans rechte Ende, lässt nur die letzten beiden Bits stehen und überschreibt alle Ziffern davor mit #.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-183",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Grammatiken & Turingmaschinen",
    "difficulty": "Mittel",
    "front": "Wie funktioniert eine TM für f(n) = n + 1 auf binären Zahlen?",
    "back": "Ans rechte Ende laufen, von rechts nach links: 0 -> 1 & STOP; 1 -> 0 & weiter links; am linken # -> 1 & STOP.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-184",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Grammatiken & Turingmaschinen",
    "difficulty": "Mittel",
    "front": "Wie funktioniert eine TM für f(n) = 2n auf binären Zahlen (Üb 06)?",
    "back": "Ans rechte Ende (#) laufen und eine 0 anhängen (außer bei Eingabe 0 -> bleibt 0).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-185",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Grammatiken & Turingmaschinen",
    "difficulty": "Mittel",
    "front": "Wie funktioniert eine TM für f(n) = n / 2 für gerade n (Üb 06)?",
    "back": "Letzte Ziffer prüfen: ist sie 0, durch # ersetzen; bei 1 (ungerade) undefiniert/nicht anhalten.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-186",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Grammatiken & Turingmaschinen",
    "difficulty": "Mittel",
    "front": "Was besagt die Church-Turing-These?",
    "back": "Die Klasse der Turing-berechenbaren Funktionen stimmt mit der Klasse der intuitiv berechenbaren Funktionen überein.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-187",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Grammatiken & Turingmaschinen",
    "difficulty": "Mittel",
    "front": "Warum lässt sich die Church-Turing-These nicht mathematisch beweisen?",
    "back": "Weil der Begriff „intuitiv berechenbar“ nicht formal-mathematisch definiert ist.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-188",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Grammatiken & Turingmaschinen",
    "difficulty": "Mittel",
    "front": "Was unterscheidet eine entscheidbare von einer semi-entscheidbaren Sprache?",
    "back": "Entscheidbar: TM hält immer (1 oder 0). Semi-entscheidbar: bei w ∈ L hält sie mit 1, sonst ggf. Endlosschleife.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-189",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Grammatiken & Turingmaschinen",
    "difficulty": "Mittel",
    "front": "Was ist das Halteproblem H und ist es entscheidbar?",
    "back": "H = {w#w' : TM M_w hält auf Eingabe w'}. Satz: Das Halteproblem ist NICHT entscheidbar!",
    "isCustom": false
  },
  {
    "id": "fc-gdi-190",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Grammatiken & Turingmaschinen",
    "difficulty": "Schwer",
    "front": "Mit welcher Beweistechnik wird die Unentscheidbarkeit des speziellen Halteproblems H' gezeigt?",
    "back": "Widerspruchsbeweis (Diagonalisierung): Konstruktion einer Maschine M', die endlos läuft, falls M sagt sie hält.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-191",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Grammatiken & Turingmaschinen",
    "difficulty": "Mittel",
    "front": "Was bedeutet „Turing-vollständig“ (Üb 08 / xkcd 505)?",
    "back": "Ein System/eine Sprache kann jede Funktion berechnen, die auch eine universelle Turingmaschine berechnen kann.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-192",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Grammatiken & Turingmaschinen",
    "difficulty": "Mittel",
    "front": "Wie prüft eine TM, ob das erste und letzte Zeichen eines Wortes über {a,b} gleich sind (gdi_06)?",
    "back": "Sie merkt sich das erste Zeichen im Zustand (s1 für a, s2 für b), läuft ans Ende (#), geht 1 Schritt links und vergleicht.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-193",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "CPU, Stack, UPN & Assembler",
    "difficulty": "Leicht",
    "front": "Aus welchen Hauptkomponenten besteht die Von-Neumann-Architektur?",
    "back": "Rechenwerk (ALU), Steuerwerk, gemeinsamer Speicher (Befehle + Daten), Ein-/Ausgabe und Bussystem.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-194",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "CPU, Stack, UPN & Assembler",
    "difficulty": "Leicht",
    "front": "Worin unterscheidet sich die Harvard-Architektur von Von-Neumann?",
    "back": "Harvard trennt Befehls- und Datenspeicher physisch (getrennte Busse).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-195",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "CPU, Stack, UPN & Assembler",
    "difficulty": "Leicht",
    "front": "Wie heißen die 3 Phasen des Befehlszyklus einer CPU?",
    "back": "Fetch (Befehl holen), Decode (decodieren), Execute (ausführen).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-196",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "CPU, Stack, UPN & Assembler",
    "difficulty": "Leicht",
    "front": "Wofür steht der Befehlszähler (Program Counter / IP)?",
    "back": "Speichert die Speicheradresse des nächsten auszuführenden Maschinenbefehls.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-197",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "CPU, Stack, UPN & Assembler",
    "difficulty": "Leicht",
    "front": "Was ist der Unterschied zwischen RAM und ROM?",
    "back": "RAM ist flüchtig (Arbeitsspeicher); ROM ist nichtflüchtig (nur lesbar; Varianten PROM, EPROM, EEPROM/Flash).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-198",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "CPU, Stack, UPN & Assembler",
    "difficulty": "Leicht",
    "front": "Was ist ein Opcode und was ist ein Mnemonic?",
    "back": "Opcode = binäre Nummer eines Maschinenbefehls; Mnemonic = Kürzel im Assembler (z.B. MOV, ADD, JMP).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-199",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "CPU, Stack, UPN & Assembler",
    "difficulty": "Leicht",
    "front": "Sind Assemblersprachen portabel zwischen verschiedenen CPU-Typen?",
    "back": "Nein — Assembler ist stets spezifisch für eine Prozessorarchitektur.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-200",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "CPU, Stack, UPN & Assembler",
    "difficulty": "Leicht",
    "front": "Wie lautet die Argumentreihenfolge beim Übungsassembler (Schweighauser)?",
    "back": "Immer: BEFEHL Ziel, Quelle (z.B. MOV A, B kopiert B nach A).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-201",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "CPU, Stack, UPN & Assembler",
    "difficulty": "Leicht",
    "front": "Was ist der Unterschied zwischen MOV A, 100 und MOV A, [100]?",
    "back": "MOV A, 100 lädt die Konstante 100; MOV A, [100] lädt den Inhalt der RAM-Adresse 100.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-202",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "CPU, Stack, UPN & Assembler",
    "difficulty": "Leicht",
    "front": "Auf welchem Register operieren MUL und DIV im Übungsassembler?",
    "back": "Immer implizit auf Register A (z.B. MUL 5 -> A := A * 5; DIV B -> A := A / B).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-203",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "CPU, Stack, UPN & Assembler",
    "difficulty": "Leicht",
    "front": "Ab welcher RAM-Adresse liegt das 24-Zeichen-Display im Übungsassembler?",
    "back": "Ab Adresse 232 bis 255 (ASCII-Zeichen).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-204",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "CPU, Stack, UPN & Assembler",
    "difficulty": "Mittel",
    "front": "Wie gibt man eine Ziffer 0..9 in Register A auf dem Display (232) aus?",
    "back": "ADD A, '0' (bzw. ADD A, 48) und dann MOV [232], A.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-205",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "CPU, Stack, UPN & Assembler",
    "difficulty": "Mittel",
    "front": "Wie wandelt man einen ASCII-Kleinbuchstaben in Register A in einen Großbuchstaben um?",
    "back": "SUB A, 32 (nach Prüfung 'a' <= A <= 'z').",
    "isCustom": false
  },
  {
    "id": "fc-gdi-206",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "CPU, Stack, UPN & Assembler",
    "difficulty": "Leicht",
    "front": "Was setzen Rechenoperationen und CMP für bedingte Sprünge?",
    "back": "Die Flag-Register Z (Zero-Flag) und C (Carry-Flag).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-207",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "CPU, Stack, UPN & Assembler",
    "difficulty": "Leicht",
    "front": "Wann springen JMP, JE, JNE, JNZ, JC und JBE?",
    "back": "JMP = unbedingt; JE = gleich; JNE = ungleich; JNZ = Z==FALSE; JC = Carry; JBE = <=.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-208",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "CPU, Stack, UPN & Assembler",
    "difficulty": "Leicht",
    "front": "Nach welchem Prinzip arbeiten Stack und Queue?",
    "back": "Stack = LIFO (PUSH, POP, Peek); Queue = FIFO (Enqueue, Dequeue).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-209",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "CPU, Stack, UPN & Assembler",
    "difficulty": "Mittel",
    "front": "Was passiert beim Befehl PUSH bzw. POP mit dem Stackpointer SP?",
    "back": "PUSH schreibt an [SP] und dekrementiert SP; POP liest und inkrementiert SP.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-210",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "CPU, Stack, UPN & Assembler",
    "difficulty": "Mittel",
    "front": "Sind die Werte nach POP im RAM noch vorhanden (EVA-Fangfrage!)?",
    "back": "Ja! POP erhöht nur den SP — das Byte im RAM wird nicht gelöscht, sondern erst beim nächsten PUSH überschrieben.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-211",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "CPU, Stack, UPN & Assembler",
    "difficulty": "Mittel",
    "front": "Was bewirken CALL und RET im Assembler?",
    "back": "CALL legt die aktuelle Rücksprungadresse (IP) auf den Stack und springt ins Unterprogramm; RET holt IP vom Stack und springt zurück.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-212",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "CPU, Stack, UPN & Assembler",
    "difficulty": "Schwer",
    "front": "Was passiert, wenn man 10 Elemente von einem Stack in eine Queue und wieder zurück in den Stack schiebt?",
    "back": "Die Reihenfolge im Stack ist danach genau umgekehrt!",
    "isCustom": false
  },
  {
    "id": "fc-gdi-213",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "CPU, Stack, UPN & Assembler",
    "difficulty": "Leicht",
    "front": "Wofür steht UPN (Umgekehrte Polnische Notation) und wer erfand die Polnische Notation?",
    "back": "Postfix-Notation ohne Klammern (z.B. 3 4 + 2 *); Jan Łukasiewicz.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-214",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "CPU, Stack, UPN & Assembler",
    "difficulty": "Mittel",
    "front": "Berechne den UPN-Term: 2 20 * 2 + und 3 7 2 * *.",
    "back": "Beide ergeben 42! ((2*20)+2 = 42 und 3*(7*2) = 42).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-215",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "CPU, Stack, UPN & Assembler",
    "difficulty": "Mittel",
    "front": "Was ergibt x OR 1001_2 = 0000_2 (Anzahl 4-Bit-Lösungen)?",
    "back": "0 Lösungen (weil 1 OR x immer 1 bleibt!).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-216",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "CPU, Stack, UPN & Assembler",
    "difficulty": "Mittel",
    "front": "Wie viele 4-Bit-Strings erfüllen x AND 1001_2 = 0000_2 bzw. x XOR 1001_2 = 0000_2?",
    "back": "AND: 4 Lösungen (0xx0 -> 2^2 = 4). XOR: genau 1 Lösung (1001).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-217",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "CPU, Stack, UPN & Assembler",
    "difficulty": "Mittel",
    "front": "Was ergibt 42 << 2 (Linksshift um 2 Bits)?",
    "back": "42 · 4 = 168 (00101010 -> 10101000).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-218",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "CPU, Stack, UPN & Assembler",
    "difficulty": "Mittel",
    "front": "Warum braucht man in einem Unterprogramm PUSH A am Anfang und POP A vor RET?",
    "back": "Um den ursprünglichen Wert von Register A zu sichern und für den Aufrufer wiederherzustellen.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-219",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "CPU, Stack, UPN & Assembler",
    "difficulty": "Leicht",
    "front": "Was macht die Anweisung DB im Übungsassembler?",
    "back": "Define Byte: legt eine Konstante, ein Zeichen oder einen String direkt im RAM ab.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-220",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "CPU, Stack, UPN & Assembler",
    "difficulty": "Leicht",
    "front": "Was macht der Befehl HLT im Assembler?",
    "back": "Hält die Ausführung der CPU an (Halt).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-221",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "KI & LLM (VL 11)",
    "difficulty": "Leicht",
    "front": "Wie lautet die hierarchische Taxonomie von KI, ML, DL und LLMs?",
    "back": "KI ⊇ ML ⊇ DL ⊇ LLM (LLMs sind riesige Deep-Learning-Modelle auf Textdaten).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-222",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "KI & LLM (VL 11)",
    "difficulty": "Mittel",
    "front": "Welche 3 Schritte durchläuft das Training eines neuronalen Netzes (Supervised Learning)?",
    "back": "1. Forward Pass (Vorhersage), 2. Loss Function (Fehlervergleich mit Wahrheit), 3. Backpropagation (Gewichtsanpassung).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-223",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "KI & LLM (VL 11)",
    "difficulty": "Mittel",
    "front": "Welche zwei Hauptprobleme hatten Recurrent Neural Networks (RNNs) vor dem Transformer?",
    "back": "1. Bottleneck / Langzeit-Vergessen (ganzer Satz in einen Context Vector gequetscht), 2. Sequentielle Verarbeitung -> keine GPU-Parallelisierung.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-224",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "KI & LLM (VL 11)",
    "difficulty": "Leicht",
    "front": "Welches Paper von 2017 (Google Brain) führte die Transformer-Architektur ein?",
    "back": "„Attention is All You Need“ — ermöglichte massive Parallelisierung auf GPUs und lange Kontexte.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-225",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "KI & LLM (VL 11)",
    "difficulty": "Leicht",
    "front": "Welches Kernkonzept steckt hinter einem Large Language Model (LLM)?",
    "back": "Next Token Prediction (probabilistisches Modell statt Datenbank): Berechnet Wahrscheinlichkeiten für das nächste Token.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-226",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "KI & LLM (VL 11)",
    "difficulty": "Mittel",
    "front": "Warum nutzen moderne LLMs Subword-Tokenization (z.B. BPE) statt ganzer Wörter?",
    "back": "Löst das Out-of-Vocabulary-(OOV-)Problem bei neuen/zusammengesetzten Wörtern & Tippfehlern und hält das Vokabular kompakt (Faustregel: 1 Token ≈ 0,75 Wörter / 4 Zeichen).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-227",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "KI & LLM (VL 11)",
    "difficulty": "Mittel",
    "front": "Warum sind Dense Vectors (Embeddings) dem One-Hot-Encoding überlegen?",
    "back": "One-Hot-Vektoren sind riesig und stehen alle orthogonal (90°) zueinander. Embeddings sind kompakte Float-Vektoren im semantischen Raum (z.B. König − Mann + Frau ≈ Königin).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-228",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "KI & LLM (VL 11)",
    "difficulty": "Mittel",
    "front": "Wie ist der 3D-Input-Tensor eines LLMs aufgebaut?",
    "back": "[Batch_Size, Sequence_Length, Embedding_Dimension] (z.B. 4 Sätze × 128 Tokens × 768 Dimensionen).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-229",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "KI & LLM (VL 11)",
    "difficulty": "Mittel",
    "front": "Wie misst man semantische Ähnlichkeit zwischen zwei Embedding-Vektoren a und b?",
    "back": "Kosinus-Ähnlichkeit: Sim(a, b) = cos(θ) = (a · b) / (||a|| · ||b||). Kleiner Winkel = hohe Ähnlichkeit.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-230",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "KI & LLM (VL 11)",
    "difficulty": "Mittel",
    "front": "Was sind Logits und welche Aufgabe hat die Softmax-Funktion am Ende eines LLMs?",
    "back": "Logits sind die rohen Scores pro Vokabular-Token aus dem Unembedding-Layer. Softmax wandelt sie in eine Wahrscheinlichkeitsverteilung (Werte 0..1, Summe = 1) um.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-231",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "KI & LLM (VL 11)",
    "difficulty": "Mittel",
    "front": "Wie wird aus einem Pre-trained LLM („Auto-Complete“) ein dialogfähiger Assistent?",
    "back": "Durch Supervised Fine-Tuning (SFT: Instruktion -> perfekte Antwort) und RLHF (Reinforcement Learning from Human Feedback: Ranking durch Menschen).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-232",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "KI & LLM (VL 11)",
    "difficulty": "Leicht",
    "front": "Was bedeutet der Begriff „Emergenz“ (vs. „stochastische Papageien“) bei LLMs?",
    "back": "Emergenz: Ab großer Parameter-/Datenmenge („Scale is all you need“) entstehen sprunghaft unprogrammierte Fähigkeiten (Logik, Code). Kritik: nur Musterreproduktion („stochastische Papageien“).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-233",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Computernetze: OSI & Layer 1–2",
    "difficulty": "Leicht",
    "front": "Nenne alle 7 Schichten des ISO-OSI-Modells von unten (1) nach oben (7).",
    "back": "1 Bitübertragung (Physical), 2 Sicherung (Data Link), 3 Vermittlung (Network), 4 Transport, 5 Sitzung/Kommunikation (Session), 6 Darstellung (Presentation), 7 Anwendung (Application).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-234",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Computernetze: OSI & Layer 1–2",
    "difficulty": "Mittel",
    "front": "Wichtige Fangfrage bei Durchsatz: Bedeutet 100 MBit/s Zweier- oder Zehnerpotenzen?",
    "back": "IMMER Zehnerpotenzen (100 MBit/s = 10^8 Bit/s)! Bei Datenübertragungsraten werden nie Zweierpotenzen verwendet.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-235",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Computernetze: OSI & Layer 1–2",
    "difficulty": "Mittel",
    "front": "Wie hoch ist die Mindestlatenz über einen geostationären Satelliten (36.000 km Höhe)?",
    "back": "240 ms: Hin- und Rückweg = 72.000 km; 72.000 km / 300.000 km/s = 0,24 s = 240 ms.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-236",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Computernetze: OSI & Layer 1–2",
    "difficulty": "Mittel",
    "front": "Was ist der Unterschied zwischen Bit/s und Baud sowie wozu dient Manchester-Codierung?",
    "back": "Baud ist die Symbolrate (Signaländerungen/s), nicht Bit/s. Manchester-Codierung ist selbstsynchronisierend (Pegelsprung innerhalb jedes Bits löst Taktproblem).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-237",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Computernetze: OSI & Layer 1–2",
    "difficulty": "Mittel",
    "front": "Wie lang ist eine MAC-Adresse, was kodieren die ersten 24 Bit und wie lautet die Broadcast-MAC?",
    "back": "48 Bit (Layer 2); erste 24 Bit = Hersteller; Broadcast-MAC = FF-FF-FF-FF-FF-FF.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-238",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Computernetze: OSI & Layer 1–2",
    "difficulty": "Schwer",
    "front": "Warum endet die Ethernet-Präambel (7× 0x55) auf das SFD-Byte 0xD5?",
    "back": "Bytes werden seriell vom LSB aufwärts gesendet: 0x55 -> 10101010, 0xD5 -> 10101011. Das Ende „...1011“ signalisiert synchronisiert den Start der Ziel-MAC-Adresse.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-239",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Computernetze: OSI & Layer 1–2",
    "difficulty": "Mittel",
    "front": "Wie unterscheiden sich Ethernet (IEEE 802.3) und WLAN (IEEE 802.11) bei Kollisionen?",
    "back": "Ethernet (Halbduplex): CSMA/CD (Collision Detection) — heute Vollduplex-Switche. WLAN: CSMA/CA (Collision Avoidance) + RTS/CTS gegen versteckte Endgeräte.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-240",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Computernetze: OSI & Layer 1–2",
    "difficulty": "Mittel",
    "front": "Auf welchen OSI-Schichten arbeiten Hub, Bridge, Switch und Router?",
    "back": "Hub/Repeater: Layer 1 (Halbduplex, Signalregenerator). Bridge & Switch: Layer 2 (MAC-Adressen, eigene Kollisionsdomänen). Router: Layer 3 (IP, Routing).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-241",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Computernetze: OSI & Layer 1–2",
    "difficulty": "Mittel",
    "front": "Was ist der Unterschied zwischen Cut-Through und Store-and-Forward bei Switches?",
    "back": "Cut-Through leitet schon nach Lesen der Ziel-MAC schnell weiter; Store-and-Forward liest und prüft (CRC) den ganzen Frame erst (höhere Latenz, filtert defekte Frames).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-242",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Computernetze: OSI & Layer 1–2",
    "difficulty": "Mittel",
    "front": "Probeklausur-Falle: Wozu führt das Ersetzen eines Hubs durch einen Switch regelmäßig?",
    "back": "Zu einem höheren Durchsatz pro Teilnehmer (und Wegfall von Kollisionen im Vollduplex) — NICHT zwingend zu geringerer Latenz!",
    "isCustom": false
  },
  {
    "id": "fc-gdi-243",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Computernetze: IP, TCP & Protokolle",
    "difficulty": "Mittel",
    "front": "Wie berechnet man Netzadresse, Host-Teil und max. Host-Anzahl bei IPv4/CIDR (z.B. /27)?",
    "back": "Netzadresse = IP AND Maske; Host-Teil = IP AND (NOT Maske). Max. Hosts = 2^(32−n) − 2 (bei /27: 2^5 − 2 = 30, da Netzadresse und Broadcast reserviert sind).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-244",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Computernetze: IP, TCP & Protokolle",
    "difficulty": "Mittel",
    "front": "Welche Änderungen nimmt ein Router (ohne NAT) beim Weiterleiten eines Pakets vor?",
    "back": "Er ersetzt die Layer-2-MAC-Adresse (für den nächsten Hop) und vermindert den TTL-Wert — Ziel-IP und TCP-Port bleiben unverändert!",
    "isCustom": false
  },
  {
    "id": "fc-gdi-245",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Computernetze: IP, TCP & Protokolle",
    "difficulty": "Mittel",
    "front": "Wie funktioniert IP-Fragmentierung mit MTU, MF-Flag und Fragment Offset (FO)?",
    "back": "Ist Paket > MTU, wird Nutzlast geteilt: MF=1 bei weiteren Fragmenten, MF=0 beim letzten; FO zählt in 8-Byte-Schritten ab 0 (z.B. ab Byte 512 -> FO = 64).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-246",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Computernetze: IP, TCP & Protokolle",
    "difficulty": "Leicht",
    "front": "Wozu dient ARP (Address Resolution Protocol) und wie arbeitet es?",
    "back": "Interface zwischen Layer 2 & 3: ermittelt MAC-Adresse zu bekannter IP per Layer-2-Broadcast („Who-has ...?“); Antwort per Unicast und Speicherung im ARP-Cache.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-247",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Computernetze: IP, TCP & Protokolle",
    "difficulty": "Leicht",
    "front": "Nenne die zwei in VL 14 behandelten privaten IPv4-Netze (RFC 1918) und die 4 DHCP-Schritte.",
    "back": "Privat (RFC 1918): 10.0.0.0/8 und 192.168.0.0/16 (nicht öffentlich geroutet). DHCP (RFC 2131): 1. Discovery (Broadcast), 2. Offer, 3. Request, 4. Acknowledge (DORA).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-248",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Computernetze: IP, TCP & Protokolle",
    "difficulty": "Mittel",
    "front": "Wie definiert sich eine TCP-Verbindung (4-Tupel) und wie läuft der Drei-Wege-Handshake ab?",
    "back": "4-Tupel: (Quell-IP, Quell-Port, Ziel-IP, Ziel-Port). 3-Wege-Handshake: 1. SYN (seq=x), 2. SYN-ACK (ack=x+1, seq=y), 3. ACK (ack=y+1, seq=x+1).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-249",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Computernetze: IP, TCP & Protokolle",
    "difficulty": "Leicht",
    "front": "Worin unterscheiden sich TCP (RFC 793), UDP (RFC 768) und ICMP (RFC 792)?",
    "back": "TCP: verbindungsorientiert, zuverlässig, Reihenfolge, Flusskontrolle. UDP: verbindungslos, unzuverlässig, verzögerungsarm (Telefonie, DNS). ICMP: Diagnose/Fehler (Ping, Traceroute).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-250",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Computernetze: IP, TCP & Protokolle",
    "difficulty": "Leicht",
    "front": "Ordne die Standard-TCP-Ports zu: SSH, FTP (Data/Ctrl), SMTP, HTTP, POP3, IMAP.",
    "back": "FTP-Data: 20, FTP-Ctrl: 21, SSH: 22, SMTP: 25, HTTP: 80, POP3: 110, IMAP: 143 (Low Ports < 1024 benötigen Systemprivilegien).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-251",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Computernetze: IP, TCP & Protokolle",
    "difficulty": "Mittel",
    "front": "Wozu dient MIME bei E-Mails und wie arbeitet Base64?",
    "back": "SMTP überträgt klassisch nur 7-Bit-ASCII. MIME ergänzt Content-Types sowie quoted-printable (=FC für ü) und Base64 (wandelt 3×8 Bit in 4×6 Bit aus 64 ASCII-Zeichen).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-252",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "EvaExam-Fallen & Bash",
    "difficulty": "Schwer",
    "front": "EvaExam-Falle: Was ergibt MOV A, 10011b; MUL 2; ADD A, 255; ADD A, 5 im 8-Bit-Assembler?",
    "back": "A = 42! 10011b = 19 -> *2 = 38 -> +255 = 293 mod 256 = 37 (8-Bit-Überlauf entspricht -1!) -> +5 = 42!",
    "isCustom": false
  },
  {
    "id": "fc-gdi-253",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "EvaExam-Fallen & Bash",
    "difficulty": "Mittel",
    "front": "EvaExam-Falle: Kann ein DEA ohne Zustände existieren oder ein NEA unendlich viele Zustände haben?",
    "back": "Beides FALSCH! Ein DEA hat immer mindestens einen Startzustand s0 (also nie 0 Zustände), und jeder endliche Automat (DEA wie NEA) hat stets ENDLICH viele Zustände.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-254",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "EvaExam-Fallen & Bash",
    "difficulty": "Mittel",
    "front": "EvaExam-Falle: Welche Datenmenge haben 1000 Festplatten mit je 1 GiB?",
    "back": "Weniger als 1 TiB! (1 TiB = 1024 GiB, also sind 1000 GiB < 1 TiB, aber größer als 1000 GB).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-255",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "EvaExam-Fallen & Bash",
    "difficulty": "Leicht",
    "front": "Was ist der Unterschied zwischen > und >> sowie zwischen rm -r und rmdir in der Bash?",
    "back": "> überschreibt eine Datei (ohne Rückfrage), >> hängt an. rmdir löscht nur leere Verzeichnisse; rm -r löscht Verzeichnisse rekursiv samt Inhalt (ohne Papierkorb!).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-256",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Computergrafik & Kompression",
    "difficulty": "Mittel",
    "front": "Wie berechnet sich der unkomprimierte Speicherbedarf eines 100×100-Bildes mit 256-Farben-Palette (je 8 Bit R, G, B, Alpha)?",
    "back": "10.000 Pixel × 1 Byte (8-Bit-Index) + 256 × 4 Bytes (Palette = 1.024 B) = 11.024 Bytes.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-257",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Computergrafik & Kompression",
    "difficulty": "Schwer",
    "front": "Wie viele Läufe/Bytes braucht einfache RLE ohne Escape-Byte (0x00 = 256) für ein 16×16-schwarzes Quadrat mittig auf 100×100 weiß?",
    "back": "65 Läufe × 2 Bytes = 130 Bytes (4242 weiß = 17, 15×(16 schwarz + 84 weiß) = 30, 16 schwarz = 1, 4242 weiß = 17).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-258",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Computergrafik & Kompression",
    "difficulty": "Mittel",
    "front": "Wie groß ist ein komplett schwarzes 100×100-Bild per RLE (0x00 = 256) vs. Worst-Case ohne gleiche Nachbarpixel?",
    "back": "Komplett schwarz: 10.000 = 39×256 + 16 -> 40 Läufe = 80 Bytes. Worst-Case: 10.000 × 2 = 20.000 Bytes (Verdopplung!).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-259",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Computergrafik & Kompression",
    "difficulty": "Mittel",
    "front": "Warum liefert `head -c 10000 /dev/urandom | gzip | wc -c` mehr als 10.000 Bytes?",
    "back": "Zufallsdaten haben maximale Entropie (nicht komprimierbar) — durch gzip-Header und -Footer wird die Ausgabe sogar größer als 10.000 Bytes.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-260",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Computergrafik & Kompression",
    "difficulty": "Mittel",
    "front": "Wie animiert man in reinem SVG (SMIL) ein blinzelndes Auge ohne JavaScript?",
    "back": "Mit `<animate attributeName=\"ry\" values=\"15;15;0;15\" keyTimes=\"0;0.9;0.95;1\" dur=\"4s\" repeatCount=\"indefinite\"/>` auf der Pupille.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-261",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme & Hexspeak",
    "difficulty": "Mittel",
    "front": "Was ergibt `0xC0DE00 / (0xFF + 0x01)` und `0x10000 - 0x4111`?",
    "back": "`0xC0DE` (Division durch 0x100 = 256 verschiebt um 2 Hex-Stellen) und `0xBEEF` (Hexspeak!).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-262",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme & Hexspeak",
    "difficulty": "Mittel",
    "front": "Was ist die Magic Number am Anfang jeder kompilierten Java-`.class`-Datei?",
    "back": "`0xCAFEBABE` (4 Bytes Hexspeak-Header).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-263",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme & Hexspeak",
    "difficulty": "Mittel",
    "front": "Was ergibt `0x6 · 0xA + 0x6` und `(0xF0)^2` im Hexadezimalsystem?",
    "back": "`0x42` (6·10+6 = 66 = 4·16+2) und `0xE100` (15^2 = 225 = 0xE1, mal 16^2 = 0xE100).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-264",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme & Hexspeak",
    "difficulty": "Leicht",
    "front": "Was ergibt `777_8 + 1_8` und `1234_8 · 2` im Oktalsystem?",
    "back": "`1000_8` und `2470_8` (4·2 = 8 = 10_8 -> Übertrag 1, 3·2+1 = 7).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-265",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Hardware & CPU",
    "difficulty": "Mittel",
    "front": "Wie weit kommt Licht in der Zeit, die eine 2,4-GHz-CPU für die Summe von 11 Integern (1 Takt pro Addition) braucht?",
    "back": "10 Additionen = 10 Takte -> `10 / (2,4·10^9) s ≈ 4,167 ns` -> `3·10^8 m/s · 4,167 ns = 1,25 m`.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-266",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme & Kryptographie",
    "difficulty": "Mittel",
    "front": "Wie viele Dezimalstellen hat die RSA-Zahl `2^2048`?",
    "back": "`⌊2048 · log10(2)⌋ + 1 = 617` Dezimalstellen (Speicherbedarf: 256 Bytes bzw. 2049 Bits für exakt `2^2048`).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-267",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Zahlensysteme & Kryptographie",
    "difficulty": "Leicht",
    "front": "Wie viele Bits hat maximal das Produkt zweier 1024-Bit-Zahlen?",
    "back": "Maximal `1024 + 1024 = 2048` Bits.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-268",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Computergrafik & Hardware",
    "difficulty": "Mittel",
    "front": "Wie viel Video-RAM braucht ein 1-Chip-Computer für `256 × 192` Pixel (4 Bit/Pixel) + 16-Farben-Palette aus `2^12` Farben?",
    "back": "Palette: `16 × 12 Bit = 24 Bytes`; Pixel: `256 × 192 × 0,5 B = 24.576 Bytes (24 KiB)` -> Gesamt: `24.600 Bytes`.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-269",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Computergrafik & Hardware",
    "difficulty": "Schwer",
    "front": "Wie kann ein Retro-Computer mit 16-Farben-Hardwarepalette dennoch mehr als 16 Farben gleichzeitig bei 50 Hz darstellen?",
    "back": "Durch Raster-Interrupt (zeilenweises Umschalten der Palette während des Bildaufbaus) oder Temporal Dithering.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-270",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Computergrafik & Kompression",
    "difficulty": "Leicht",
    "front": "Welches Element erzeugt in SVG abgerundete Ecken bei einem Rechteck?",
    "back": "Das Attribut `rx` (und optional `ry`) am `<rect>`-Element.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-271",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "UPN & Stack",
    "difficulty": "Mittel",
    "front": "Welchen Wert hat der UPN-Ausdruck `2 100 4 20 10 / * - +`?",
    "back": "94 (`20/10 = 2 -> 4*2 = 8 -> 100-8 = 92 -> 2+92 = 94`).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-272",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "UPN & Stack",
    "difficulty": "Mittel",
    "front": "Wie lautet der Infix-Ausdruck `z + 1 / ((a+b)*(c+d))` in UPN?",
    "back": "`z 1 a b + c d + * / +`",
    "isCustom": false
  },
  {
    "id": "fc-gdi-273",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Rekursion & Berechenbarkeit",
    "difficulty": "Schwer",
    "front": "Was passiert in Java beim Aufruf der Ackermann-Funktion `f(4, 2)`?",
    "back": "Sofortiger `StackOverflowError` (und Integer-Überlauf), da `f(4,2) = 2^65536 - 3` (~19.729 Dezimalstellen) hyperexponentiell wächst.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-274",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Reguläre Ausdrücke",
    "difficulty": "Mittel",
    "front": "Welche Besonderheiten müssen bei einem technischen Regex für deutsche KFZ-Kennzeichen berücksichtigt werden?",
    "back": "Umlaute (`ÄÖÜ`), Saison/H/E-Suffixe sowie Behörden-/Bund-Kürzel (`BD`, `BP`, `BW`, `THW`, `Y`, `X`) ohne regulären Mittelbuchstaben.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-275",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Kompression (LZW)",
    "difficulty": "Mittel",
    "front": "Wie viele 12-Bit-Codezeichen und welche Einsparung ergibt LZW für `Info1Info2Info3Info4abaabaaabaaaabaaabaaInformatik` (50 ASCII-Zeichen = 400 Bits)?",
    "back": "30 12-Bit-Codezeichen = 360 Bits -> 10 % Einsparung.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-276",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "Kompression (Entropie)",
    "difficulty": "Schwer",
    "front": "Warum sinkt die Gesamteinsparung bei präfixfreier Entropie-Codierung von `\"Wettbewerbsstress\"` von 80,88 % (nur Daten: 52 statt 272 Bits) auf 39,71 %?",
    "back": "Weil die Häufigkeits-/Codetabelle als Meta-Information (`7 × 16 Bit = 112 Bits`) mitgespeichert werden muss (`52 + 112 = 164 Bits`).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-277",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "EvaExam-Original (Kompression & Grafik)",
    "difficulty": "Leicht",
    "front": "Was garantiert eine verlustfreie Komprimierung?",
    "back": "Sie ermöglicht die identische Wiederherstellung der unkomprimierten Originaldatei.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-278",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "EvaExam-Original (Kompression & Grafik)",
    "difficulty": "Leicht",
    "front": "Welche Farbe beschreibt der RGB-Wert `(FF, 00, FF)`?",
    "back": "Magenta bzw. helles Purpur (Rot max + Blau max, Grün 0).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-279",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "EvaExam-Original (Kompression & Grafik)",
    "difficulty": "Mittel",
    "front": "Wie lautet die RLE-Codierung (Anzahl, Byte) für ein komplett schwarzes `12 × 12`-Pixel-Bild (`00` = schwarz)?",
    "back": "`90 00` (144 Pixel = `0x90`, Farbwert `00`).",
    "isCustom": false
  },
  {
    "id": "fc-gdi-280",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "EvaExam-Original (Kompression & Grafik)",
    "difficulty": "Mittel",
    "front": "Welches Muster erzeugt die RLE-Folge `30 00 04 ff 08 00 04 ff 08 00 04 ff 08 00 04 ff 38 00` auf einem `12 × 12`-Raster?",
    "back": "Ein `4 × 4` weißes Quadrat (16 weiße Pixel) in den Zeilen 5–8, Spalten 1–4 auf schwarzem Grund.",
    "isCustom": false
  },
  {
    "id": "fc-gdi-281",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "EvaExam-Original (Kompression & Grafik)",
    "difficulty": "Mittel",
    "front": "Welches Wort ergibt die präfixfreie Bitfolge `101001100010000100010000001001` mit `s=1, i=01, m=001, a=0001, l=00001, b=00000`?",
    "back": "`simsalabim`",
    "isCustom": false
  },
  {
    "id": "fc-gdi-282",
    "subjectId": "gdi",
    "subjectName": "Grundlagen der Informatik",
    "topic": "EvaExam-Original (Kompression & Grafik)",
    "difficulty": "Leicht",
    "front": "Was passiert in SVG, wenn `<circle fill=\"yellow\"/>` vor `<path stroke=\"blue\"/>` steht?",
    "back": "Es wird eine blaue Kurve vor einem gelben Kreis dargestellt (SVG zeichnet Elemente in Dokumentreihenfolge).",
    "isCustom": false
  }
];
