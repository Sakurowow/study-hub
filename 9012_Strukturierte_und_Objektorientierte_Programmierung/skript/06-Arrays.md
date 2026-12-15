[[_TOC_]]

# Arrays

**Java Insel:** [Arrays](http://openbook.rheinwerk-verlag.de/javainsel9/javainsel_03_007.htm#mj11a4689950bdbe50e0c6342eb22737a6)

Ein Array ist eine Zusammenfassung von Daten desselben Typs unter einem gemeinsamen Namen (Variable). Häufig verwendet man Arrays, um zusammengehörige Daten gemeinsam abzuspeichern, beispielsweise Messreihen einer Wetterstation oder Teilnehmer an einer Lehrveranstaltung.

Da alle Datensätze des Arrays unter demselben Namen ansprechbar sind, ist es notwendig, eine Möglichkeit zum Zugriff auf einzelne Werte zu schaffen. Dies geschieht durch eine Nummerierung. Die Werte sind im Array nummeriert gespeichert. Die Nummer, unter der ein Wert angesprochen (gelesen oder geschrieben) werden kann, nennt man Index.

**Achtung:** Arrayindizes sind nullbasiert. **Die Zählung der Werte in einem Array beginnt mit der Zahl 0.** Der erste Wert hat also den Index 0 und der letzte Wert den Index n - 1, wenn n die Anzahl der Werte ist.

## Einführendes Beispiel

<table>
<td>

Temperaturmesswerte einer Wetterstation:

| Uhrzeit | Temperatur |
| ------: | ---------: |
|   00:00 |       17.3 |
|   04:00 |       16.5 |
|   08:00 |       17.2 |
|   12:00 |       26.0 |
|   16:00 |       33.7 |
|   20:00 |       29.6 |

<td>

Zugehöriges Array:

| Index | Wert |
| ----: | ---: |
|     0 | 17.3 |
|     1 | 16.5 |
|     2 | 17.2 |
|     3 | 26.0 |
|     4 | 33.7 |
|     5 | 29.6 |

<td colspan=2>

In Java:

```java
// Arrays werden durch [] hinter dem Typ der Werte gekennzeichnet
double[] temperatur = {17.3, 16.5, 17.2, 26.0, 33.7, 29.6};

// Der Zugriff auf einen Wert erfolgt mit [] unter Angabe des Index
double mittagshitze = temperatur[3];

// mittagshitze enthält jetzt den Wert 26.0
```

</table>

## Deklaration und Definition
Arrays werden durch eckige Klammern hinter dem Datentyp gekennzeichnet. Damit wird festgelegt, welcher Typ im Array gespeichert werden kann. Alle Elemente des Arrays müssen denselben Typ haben.

**Allgemeine Form:**

datentyp[] name = new datentyp[Länge];

Arrays können auf verschiedene Arten deklariert und definiert werden:

```java
// Array der Länge 5 mit Ganzzahlen
// Deklaration und Initialisierung getrennt
int[] zahlen;
zahlen = new int[5];

// Array der Länge 5 mit booleschen Werten
// Deklaration mit direkter Initialisierung
boolean[] bits = new boolean[5];

// Array der Länge 5 mit Zeichen
// Deklaration mit direkter und expliziter Initialisierung
// Diese Art der Initialisierung darf nur zusammen mit der
// Deklaration erfolgen, später nicht mehr.
char[] buchstaben = {'a', 'w', 'd', 's', 'q'};
```

## Lesen und Schreiben von Daten
Auf die einzelnen Zellen (Werte) eines Arrays wird mit dem Namen des Arrays und eckigen Klammern `[]` zugegriffen. Zur Identifikation des einzelnen Wertes dient dabei dessen Index:

```java
double[] temperatur = {17.3, 16.5, 17.2, 26.0, 33.7, 29.6};

// Der Zugriff auf einen Wert erfolgt mit [] unter Angabe des Index
double mittagshitze = temperatur[3];

// Der Zelle mit dem Index 2 wird der Wert 21.3 zugewiesen
// Beachte: Die Zelle mit dem Index 2 ist der DRITTE Wert (nullbasiert)
temperatur[2] = 21.3;

// temperatur enthält jetzt {17.3, 16.5, 21.3, 26.0, 33.7, 29.6}
//                                       ^^^^
```


## Repräsentation im Speicher
Der Speicher der Java Virtual Machine ist sequenziell organisiert. Das bedeutet, dass die Speicherzellen, bei Null beginnend, aufsteigend nummeriert sind. Die Größe einer Speicherzelle entspricht dabei der Breite des Datenbusses, das sind aktuell üblicherweise 32 oder 64 bit.

Arrays sind sogenannte Referenztypen: Das Array belegt einen Speicherbereich einer festgelegten Größe (im oben gezeigten Beispiel mit den Temperaturmesswerten sechs Zellen der Größe `double`). Die Variable, unter der das Array angesprochen werden kann enthält die Nummer (auch Adresse genannt) der Speicherzelle 0 des Speicherbereiches des Arrays. Man sagt: Die Variable referenziert den Speicher des Arrays.

Beispiel mit Temperaturmesswerten:

<table>
<tr>
  <th>Codebeispiel</th>
  <th>Darstellung des Speichers</th>
</tr>
<tr>
<td>

```java
double[] temperatur = {17.3, 16.5, 17.2, 26.0, 33.7, 29.6};

double mittagshitze = temperatur[3];

// Der Variablen temp wird der Inhalt von temperatur,
// die Adresse 42, zugewiesen. Es werden keine Daten kopiert.
double[] temp = temperatur;

// temp und temperatur verweisen jetzt auf denselben Speicherbereich
// Der Zugriff erfolgt also in denselben Speicherbereich
double morgenfrische = temp[1];
```

<td>

Die Speicheradressen sind willkürlich gewählt. Es gibt keinen besonderen Zusammenhang zwischen dem Quellcode und den Adressen. Wichtig ist an dieser Stelle nur, dass die Werte des Arrays an aufeinanderfolgenden Adressen (im Beispiel 42 - 47) liegen.

| Variable oder Array-Index | Speicheradresse | Speicherinhalt |
| - | - | - |
|||  ...  |
|  0  |   **42**   |  17.3  |
|  1  |   43   |  16.5  |
|  2  |   44   |  17.2  |
|  3  |   45   |  26.0  |
|  4  |   46   |  33.7  |
|  5  |   47   |  29.6  |
|||  ...  |
|  `temperatur`  |   77   |  **42** (Referenz auf die Arraydaten) |
|  `mittagshitze`  |   78   |  26.0  |
|||  ...  |
|  `temp`  |   93   |  **42** (Referenz auf die Arraydaten)  |
|  `morgenfrische`  |   94   |  16.5  |
|||  ...  |

<tr>
</table>

## call-by-reference
Arrays unterscheiden sich grundlegend von primitiven Datentypen in Bezug auf ihre Nutzung als Methodenparameter. Wegen des ggf. großen Speicherbereiches, den ein Array belegt, wäre es sehr teuer, bei jedem Methodenaufruf den gesamten Speicherbereich zu kopieren und an die Methode zu übergeben.

Daher wird beim Methodenaufruf nur die Referenz an die Methode übergeben, so dass die Methode Vollzugriff auf den Speicherbereich des Arrays erhält. **Für Arrays gilt im Gegensatz zu primitiven Typen, dass Methoden, die ein Array als Parameter erhalten, das Original, das außerhalb der Methode angelegt wurde, verändern können.** Man spricht in diesem Zusammenhang von _call-by-reference_, da beim Aufruf die Referenz übergeben wird.

```java
// Methode erhält ein Array und ändert einen Wert
public static void tuWas(int[] a) {
  a[3] = 42;
}

public static void main(String[] args) {
  // Array anlegen und initialisieren
  int[] tmp = {5, -3, 76, 33, -16, 7};

  // Methode aufrufen
  tuWas(tmp);

  // tmp enthält jetzt die Werte {5, -3, 76, 42, -16, 7}
  //                                         ^^
  // Es wurde in der Methode also das außerhalb definierte Array verändert.
}
```

Anmerkung: Technisch gesehen findet trotzdem ein call-by-value statt, denn die Methode erhält eine Kopie der Referenz (das ist eine Zahl, s. o.). Da diese Kopie aber auf denselben Speicherbereich verweist wie das Original, hat die Methode Zugriff auf die Originaldaten.

## java.util.Arrays
Die Klasse [Arrays](https://docs.oracle.com/javase/8/docs/api/index.html?java/util/Arrays.html) der Java API enthält zahlreiche Methoden zum Umgang mit Arrays.

### Ausgabe auf der Konsole
Ein Array lässt sich auf der Konsole ausgeben, indem man dessen String-Repräsentation ausgibt. Die String-Repräsentation liefert die Methode [toString](https://docs.oracle.com/javase/8/docs/api/java/util/Arrays.html#toString-int:A-) der Klasse Arrays:

```java
import java.util.Arrays;

...

int[] a = {5, -3, 76, 33, -16, 7};

// Array ausgeben
// Ausgabe auf der Konsole: [5, -3, 76, 33, -16, 7]
System.out.println(Arrays.toString(a));

// Ohne toString wird nur die Objekt-ID des Arrays ausgegeben.
System.out.println(a);
```


### Kopieren von Arrays
Da es sich bei Arrays um Referenztypen handelt, kann eine Kopie nicht durch einfache Zuweisung der Referenz erfolgen (Erläuterung siehe oben), sondern es muss eine explizite Kopie aller Werte erfolgen.

**Beispiel Kopie "von Hand":**

```java
int[] a = {5, -3, 76, 33, -16, 7};

// zweites Array mit derselben Länge
int[] b = new int[a.length];

// Zellenweise kopieren
for (int i = 0; i < a.length; i++) {
  b[i] = a[i];
}

// das Array b ist jetzt eine echte Kopie des Arrays a
```

In der Klasse Arrays gibt es zum Kopieren von Arrays mehrere Methoden, die eine eigene Implementierung mit Schleifen obsolet machen:

* [copyOf](https://docs.oracle.com/javase/8/docs/api/java/util/Arrays.html#copyOf-int:A-int-): kopiert das gesamte Array oder einen Abschnitt, beginnend bei Index 0
* [copyOfRange](https://docs.oracle.com/javase/8/docs/api/java/util/Arrays.html#copyOfRange-int:A-int-int-): Kopiert einen frei wählbaren Abschnitt des Arrays
* Darüberhinaus gibt es in der Klasse [System](https://docs.oracle.com/javase/8/docs/api/index.html?java/lang/System.html) die Methode [arraycopy](https://docs.oracle.com/javase/8/docs/api/java/lang/System.html#arraycopy-java.lang.Object-int-java.lang.Object-int-int-), die es ebenfalls erlaubt, einen beliebigen Abschnitt zu kopieren. Die Klasse System muss nicht mittels `import` eingebunden werden.

```java
import java.util.Arrays;

...

int[] a = {5, -3, 76, 33, -16, 7};

// Array mit copyOf kopieren
// b wird eine vollständige Kopie von a
int[] b = Arrays.copyOf(a, a.length);

// Nur einen Abschnitt kopieren
// c enthält dann die Werte {76, 33, -16}
// zweiter Parameter: Beginn des Abschnitts, inklusiv
// dritter Parameter: Ende des Abschnitts, EXKLUSIV
// Achtung! Der dritte Parameter gibt den ersten Index an, der NICHT mehr in die Kopie
// übernommen wird. Bei Angabe des Index 5 wird der Wert 7 aus a nicht kopiert.
int[] c = Arrays.copyOfRange(a, 2, 5);

// denselben Abschnitt mit System.arraycopy kopieren
// Das Zielarray muss vorher angelegt werden und ausreichend groß sein.
int[] d = new int[3];
System.arraycopy(a, 2, d, 0, 3);
```

### Weitere nützliche Methoden
* [Arrays.equals](https://docs.oracle.com/javase/8/docs/api/java/util/Arrays.html#equals-int:A-int:A-): Vergleicht zwei Arrays elementweise
* [Arrays.fill](https://docs.oracle.com/javase/8/docs/api/java/util/Arrays.html#fill-int:A-int-): Weist jedem Element im Array den angegebenen Wert zu
* [Arrays.sort](https://docs.oracle.com/javase/8/docs/api/java/util/Arrays.html#sort-int:A-): Sortiert das Array aufsteigend

## Mehrdimensionale Arrays
Ein Array kann mehrere Dimensionen haben. Ein zweidimensionales Array kann beispielsweise als Matrix betrachtet werden, die aus Zeilen und Spalten aufgebaut ist. Für jede Dimension wird bei der Deklaration ein Paar eckige Klammern `[]`angegeben.

**Allgemeine Form:**

datentyp[][] name = new datentyp[Zeilen][Spalten];

datentyp[][][] name = new datentyp[Länge1][Länge2][Länge3];

usw.

**Beispiel:**

```java
int[][] m = new int[2][3];
```

erzeugt ein zweidimensionales Array mit zwei Zeilen und drei Spalten:

|  0  |  0  |  0  |
|-|-|-|
|  **0**  |  **0**  |  **0**  |

Mehrdimensionale Arrays lassen sich ebenfalls explizit initialisieren:

```java
int[][] m = {{3, 1, 7}, {6, 0, 4}};
```

erzeugt

|  3  |  1  |  7  |
|-|-|-|
|  **6**  |  **0**  |  **4**  |

Aus diesem Beispiel wird deutlich, dass es sich bei mehrdimensionalen Arrays um Arrays von Arrays handelt. Das zweidimensionale `int`-Array `m` besteht aus den beiden eindimensionalen `int`-Arrays `{3, 1, 7}` und `{6, 0, 4}`. Die eindimensionalen Teilarrays können ganz normal über ihren Index angesprochen und verwendet werden:

```java
int[][] m = {{3, 1, 7}, {6, 0, 4}};

// a verweist auf {3, 1, 7}
int[] a = m[0];

// b verweist auf {6, 0, 4}
int[] b = m[1];
```

Damit lassen sich auch mehrdimensionale Arrays definieren, deren Teilarrays nicht dieselbe Länge haben:

```java
int[][] m = {{3}, {0, 4}, {6, 9, -2}};

// ergibt ein Array der Form
// 3
// 0 4
// 6 9 -2
```

### Zugriff und Längen
Der Zugriff auf die einzelnen Werte erfolgt unter Angabe der Indizes in eckigen Klammern:

```java
int[][] m = {{3, 1, 7}, {6, 0, 4}};

// n wird der Wert 4 zugewiesen (Zeile 1, Spalte 2)
int n = m[1][2];
```

Die Länge in mehrdimensionalen Arrays wird ebenfalls mit dem Attribut `length` bestimmt:

```java
int[][] m = {{3}, {0, 4}, {6, 9, -2}};

// Array m ausgeben
for (int i = 0; i < m.length; i++) {

  // Die Länge der Einzelkomponenten kann ebenfalls mit length ermittelt werden
  for (int j = 0; j < m[i].length; j++) {

    System.out.print(m[i][j] + " ");
  }

  System.out.println();
}
```

## Grundlegende Operationen auf / mit Arrays
### Arraylänge
Arrays haben das Attribut `length`, das mit dem Punktoperator abgefragt werden kann. Es enthält die Anzahl der Werte im Array:

```java
int[] a = {2, 5, 0, -8, 9, 2, 4};

// Ausgabe: 7
System.out.println(a.length);
```

Eine Zuweisung an das Attribut `length` ist nicht möglich, da in Java wegen der Art der Organisation des Speichers eine Änderung der Arraylänge nicht zulässig ist. Sofern ein Array vergrößert werden soll, muss eine echte Kopie angelegt werden, wobei das Zielarray die neue Größe hat:

```java
import java.util.Arrays;

...

int[] a = {5, -3, 76, 33, -16, 7};

// Neues Array der Länge 10 als Kopie von a anlegen
// Durch die Zuweisung an a wird der zuvor von a belegte Speicher nach Abschluss
// der Operation freigegeben, SOFERN es keine weitere Referenz auf das Array gibt.
// copyOf füllt zusätzliche Zellen mit 0
// a enthält dann {5, -3, 76, 33, -16, 7, 0, 0, 0, 0}
a = Arrays.copyOf(a, 10);
```


### Array-Durchlauf 

Sehr häufig müssen Arrays durchlaufen werden, um eine Operation auf jedem Wert im Array auszuführen. Dafür empfiehlt sich die folgende `for`-Schleife:

```java
int[] a = new int[20];

...

// Ausgabe aller Werte im Array
for (int i = 0; i < a.length; i++) {
  System.out.println(a[i]);
}
```

Alternativ kann eine erweiterte `for`-Schleife (auch for-each oder Iteratorschleife genannt) verwendet werden:

**Allgemeine Form:**

```java

for (Arraytyp Bezeichner: Array) {
  Anweisungsblock
}
```

**Beispiel:**

```java
int[] a = new int[20];

...

// Ausgabe aller Werte im Array
for (int e : a) {
  System.out.println(e);
}
```

Bei der Verwendung der erweiterten `for`-Schleife ist zu beachten, dass auf die Elemente des Arrays nur lesend zugegriffen werden kann. Eine Zuweisung wie z. B. `e = e * 2;` an die Elemente des Arrays ist nicht möglich.

Außerdem besteht kein Zugriff auf die benachbarten Elemente eines Elements. Mit der ausformulierten `for`-Schleife aus dem ersten Beispiel könnte mit `a[i - 1]` und `a[i + 1]` beispielsweise auf den Vorgänger und den Nachfolger des Elements `a[i]`zugegriffen werden.

## Beispiele
### Minimum bestimmen

```java
int[] zahlen = {4, 0, -3, 7, 2};

// Ergebnis, wird mit erstem Wert des Arrays initialisiert
int min = zahlen[0];

// Position des Ergebnisses, wird mit erstem Index initialisiert
int minpos = 0;

// Array durchlaufen
for (int i = 0; i < zahlen.length; i++) {
  // Prüfen, ob der aktuelle Wert ein neues Minimum ist
  if (zahlen[i] < min) {
    // Minimum aktualisieren
    min = zahlen[i];
    // Position ebenfalls sichern
    minpos = i;
  }
}

System.out.println("Minimum: " + min + " an Position [" + minpos + "]");
```

### Element suchen

```java
int[] a = {4, 0, -3, 7, 2};

// gesuchter Wert
int x = 5;

// So lange weitergehen, bis entweder x gefunden oder Array komplett durchsucht
// Beachte: zuerst Länge prüfen, da sonst beim letzten Durchlauf ein zu großer
// Index geprüft wird --> IndexOutOfBoundsException
int i = 0;
while (i < a.length && a[i] != x) {
  i++;
}

// Warum wurde die Schleife verlassen?
// (i == a.length): Bis zum Ende durchgelaufen, x nicht gefunden
// sonst: x gefunden
System.out.println(x + " gefunden: " + (i != a.length));
```

### Primzahlen mit dem Sieb des Eratosthenes ausgeben

```java
// Marker für Primzahlen
boolean[] prim = new boolean[200];

// Array initialisieren
// Alle Zahlen werden vorerst als prim betrachtet: setzte auf true
Arrays.fill(prim, true);

// Vielfache der Primzahlen streichen, beginne bei 2
for (int i = 2; i < prim.length; i++) {
  // ist die aktuelle zahl eine Primzahl?
  if (prim[i]) {
    // ja, ausgeben
    System.out.print(i + " ");

    // Vielfache streichen
    for (int j = i + i; j < prim.length; j = j + i) {
      prim[j] = false;
    }
  }
}
```

### Endlicher Automat
Der endliche Automat berechnet für eine Binärzahl, ob sie durch 3 teilbar ist. Das gesamte Programm des Automaten steckt in der Zustandsübergangsfunktion im Array `delta`.

```java
import java.util.Scanner;

/**
 * Demonstration zur Implementierung endlicher Automaten in Java mit
 * einem Array für die Zustandsübergangsfunktion
 *
 * Beispiel: Teilbarkeit einer Binärzahl durch 3
 *
 * @author Thomas Richter
 *
 */
public class EndlicherAutomat {

  public static void main(String[] args) {
    // Zustandsübergangsfunktion:
    //
    //                     |       neuer Zustand nach
    // aktueller Zustand   |   Eingabe 0    |     Eingabe 1
    //                     |                |
    //           0         |       0        |         1
    //           1         |       2        |         0
    //           2         |       1        |         2
    //
    int[][] delta = {{0, 1}, {2, 0}, {1, 2}};

    // Binärzahl als String einlesen
    Scanner scan = new Scanner(System.in);
    System.out.print("Eingabe (Binärzahl): ");
    String eingabe = scan.nextLine();

    // Startzustand setzen
    int zustand = 0;

    // Eingabe zeichenweise durchgehen
    for (int i = 0; i < eingabe.length(); i++) {
      // aktuelles Zeichen der Eingabe
      char ziffer = eingabe.charAt(i);

      // neuer Zustand: Eintrag in delta
      // Zeile: aktueller Zustand
      // Spalte: Eingabe
      // ASCII-Code der Ziffer muss noch in 0 oder 1 transformiert werden
      zustand = delta[zustand][ziffer - '0'];
    }

    // eingegebene Zahl binär und dezimal ausgeben
    System.out.print(eingabe + " (dezimal " + Integer.parseInt(eingabe, 2) + ")");

    // Der Automat akzeptiert die Eingabe, wenn der Endzustand 0 ist
    System.out.println(" teilbar durch 3: " + (zustand == 0));
  }
}
```
