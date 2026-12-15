**ACHTUNG! Diese Seite befindet sich aktuell in der Überarbeitung.**

[[_TOC_]]

# Objektorientierte Programmierung
In der objektorientierten Programmierung werden - abweichend vom imperativen Ansatz - Daten und die zugehörigen Funktionen in Objekten aneinander gebunden. Dies entspricht unserer Wahrnehmung der realen Welt und erlaubt es, Softwaresysteme auf der Basis der von ihnen zu verarbeitenden fachlichen Objekte der realen Welt zu entwerfen.

Beim imperativen Ansatz wird eine Funktionalität - beispielsweise in Form einer Methode - implementiert und die Daten werden der Methode als Parameter übergeben:

```java
// Aufruf einer Methode, die das Maximum von a zurückliefert.
// Der konkrete Typ von a ist in diesem Beispiel unerheblich.
max(a);
```

Beim objektorientierten Ansatz werden demgegenüber die Daten eines Objektes sowie die zugehörigen Funktionalitäten definiert und eine bestimmte Funktionalität wird auf diesem Objekt ausgeführt:

```java
// Anweisung an das Objekt a, seine Methode max auszuführen
a.max();
```

Der Methodenaufruf liefert entweder ein Ergebnis zurück oder ändert den Status des Objekts.

## Status eines Objekts

Unter dem Status (oder auch Zustand) eines Objekts wird die Gesamtheit aller aktuellen Werte seiner Daten verstanden. Falls ein Objekt zwei Ganzzahlen und eine Zeichenkette als Attribute (so nennt man die Daten eines Objekts) enthält, könnte sein aktueller Zustand beispielsweise (17, 42, "Java") oder (-5, 466, "EGK77-32/17") sein, sofern den drei Attributen die entsprechenden Werte zugewiesen wurden.

## Java Insel

* [Klassen und Objekte](http://openbook.rheinwerk-verlag.de/javainsel/javainsel_03_001.html#dodtp394ff2f8-9134-4eb3-a6b4-469ed4572a74)

* [Eigene Klassen schreiben](http://openbook.rheinwerk-verlag.de/javainsel/javainsel_05_001.html#dodtp44e7828f-b21f-41d3-9c25-d36ace6e35b4)

## Themen 

* Klasse
* Referenzvariable
* Abstraktion
* Kapselung
* Vererbung
* Polymorphie
* this / super
* `null` Referenz
* Copy Konstruktor
  * `clone()`
  * Serialisierung ([JavaWorld](https://www.javaworld.com/article/2077578/learn-java/java-tip-76--an-alternative-to-the-deep-copy-technique.html))
* Klassenvariable
* Statische Methode
* ToDo
  * 3 Prinzipien der OOP
  * Zugriff auf Objekte: Variable, Arrayelement, Methodenrückgabe, ...
  * Vorlesungsbeispiele einbauen
  * Interfaces
  * Abstrakte Klassen

## Klasse
Klassen sind Schablonen für Objekte. In der Klasse wird definiert, aus welchen Komponenten (Attribute, Methoden, Konstruktoren) die Objekte dieser Klasse bestehen. Mit einer Klasse wird also ein Datentyp definiert. Von diesem Typ lassen sich wiederum Instanzen bilden, die Objekte. Jedes erzeugte Objekt verfügt über alle Attribute, die in der zugehörigen Klasse deklariert sind und kann alle Methoden aufrufen, die in dieser Klasse definiert wurden.

**Allgemeine Form:**

_Sichtbarkeitsmodifikator class Klassenname {...}_

**Beispiel:**

Die Klasse Datum definiert ein Datum bestehend aus Tag, Monat und Jahr als Ganzzahlen sowie einer Methode `toString`, welche das Datum als Zeichenkette mit Punkten (.) getrennt zurückliefert:

```java
public class Datum {

  int tag;
  int monat;
  int jahr;

  public String toString() {
    return tag + "." + monat + "." + jahr;
  }
}
```

### Objekte
Objekte sind Instanzen von Klassen, also die im Programm tatsächlich verwendeten, Daten enthaltenden Exemplare.

### Attribute

### Methoden

### Konstruktoren

### Klassenvariable


**Definition:**

Eine Klasse ist eine Schablone für das Erzeugen einer beliebigen Anzahl gleichartiger Objekte und umfasst die gemeinsamen Attribute und Methoden der Objekte.

* selbst-definierte Datentypen.
* können verschiedene bestehende Datentypen zu einem neuen, übergeordnetem Datentyp zusammenfassen.
* können nicht nur Daten, sondern insbesondere Daten und die darauf arbeitenden Operationen zusammenfassen.



## Objekte

**Definition:**

Ein Objekt ist eine Instanz (ein Exemplar) einer Klasse. Es wird bei Bedarf aus der Klasse abgeleitet.

Ein Objekt besteht aus **Attributen** und **Methoden**.

### Attribut

Attribute sind "Behälter" für Werte, die den internen Objektzustand mitbestimmen.

### Methoden

Eine Methode ist eine Funktion eines Objektes, die nicht unbedingt von außen sichtbar sein muss. Die Menge aller Methoden bildet die Schnittstelle eines Objektes.

**Beispiel:**

Bücher in einer Bibliothek können sehr verschieden sein.<br>
Dennoch haben alle Bücher gleiche Eigenschaften (_Attribute_) und _Methoden_.
* _Attribute_: Autoren, Titel, Verlag, Erscheinungsjahr, Seitenanzahl, ...
* _Methoden_: ausleihen, zurückgeben, vormerken, verlängern, ...

### Erzeugen und Verwenden von Objekten

* Erzeugung von Objekten (Instanziierung) mit Schlüsselwort `new`

```java
Buch javaLehrbuch = new Buch("Müller, Peter", "Java Grundlagen", 1999);
Konto konto1 = new Konto("12345", "Meier, Fred");
```

* Zugriff auf Objektmethoden und öffentliche Attribute mit Punktnotation

```java
javaLehrbuch.setJahr(2000);
konto1.setGuthaben(42000);
kontonummer = konto1.getKontonr();
```

Ein explizites Zerstören eines Objektes nach der Verwendung ist nicht notwendig.


### Getter- / Setter-Methoden

Der direkte Zugriff auf die Attribute eines Objektes wird üblicherweise nicht zugelassen, sondern die Attribute als `private` deklariert. Statt des Direktzugriffs wird über speziell dafür vorgesehene Methoden auf die Attribute zugegriffen. Man nennt die lesende Methode Getter und die schreibende Methode Setter. Mittels Gettern und Settern lässt sich die Sichtbarkeit für Lese- und Schreiboperationen getrennt steuern (z. B. `private` für den Setter um Schreiben zu verhindern und `public` für den Getter um Lesen zu erlauben) oder es lassen sich zusätzliche Operationen ausführen, wie z. B. einen Zugriffszähler im Getter inkrementieren. Getter und Setter müssen die Objekt-Eigenschaften formulieren und die Werte der Variablen zurückliefern. Die Struktur der Methoden folgt einer allgemein üblichen Konvention.

Auch wenn es zum Entwicklungszeitpunkt (noch) keine Anforderungen im Hinblick auf verschiedene Sichtbarkeiten für Lesen / Schreiben oder zusätzliche Operationen gibt, sollten Attribute grundsätzlich immer private deklariert und Getter / Setter verwendet werden falls nicht zwingende und gut durchdachte Gründe dagegen sprechen. Dadurch werden spätere Änderungen erheblich erleichtert, da der Code, der die Klasse nutzt, dann bereits die Getter und Setter verwendet und nur die betreffende Klasse geändert werden muss. Man vermeidet damit größeren Änderungs- sowie zusätzlichen Testaufwand.

**Allgemeine Form:**

```java
// Getter - lesender Zugriff
datentyp getAttributname() {
  return this.attributname;
}

// Setter - schreibender Zugriff
void setAttributname(datentyp attributname) {
  this.attributname = attributnamename;
}
```
Üblicherweise werden die Parameternamen der Settermethoden so gewählt, dass sie dem Attributnamen entsprechen. Dadurch wird die Verwendung von `this` bei der Zuweisung erzwungen und es kann nicht zu Verwechslungen kommen.

**Beispiel:**

```java
class Rechteck {
  private double laenge;
  private double breite;

void setLaenge(double laenge) {
  this.laenge = laenge;
}
double getLaenge() {
  return this.laenge;
}

void setBreite(double breite) {
  this.breite = breite;
}
double getBreite() {
  return this.breite;
}
```

## Referenzvariable

In primitiven Datentypen werden in den Variablen unmittelbar die Werte (Zahlen, Zeichen,...) gespeichert.

Strings, Arrays und Objekte sind hingegen **Referenztypen**. Sie werden nicht als Ganzen in einer Variablen gespeichert. In der Variablen steht vielmehr die Speicheradresse, unter der die Objektdaten zugreifbar sind. Daher spricht man auf von **Referenzvariablen**.
* In Java ist die Speicheradresse nicht auslesbar.
* Der Default-Wert von Referenzvariablen ist `null`.

### Objektzugriffe

**Allgemeine Form:**

_Typ referenzvariable;_
<br>_referenzvariable = new Typ();_

**Beispiele:**

```java
Rechteck r1;          // Referenzvariable r1 ist vom Typ Rechteck
r1 = new Rechteck();  // r1 verweist auf ein Objekt vom Typ Rechteck
r1.laenge = 5;
r1.breite = 2;
r1 = null;            // Objekt nicht mehr benutzbar
```

```java
   // Direkte Instanziierung
Kreis k1 = new Kreis();
k1.radius = 1.42;
```

```java
Dreieck d1 = new Dreieck();
Dreieck d2 = new Dreieck();
Dreieck d3 = new Dreieck();
d1.a = 5.1;
d1.b = 6.8;
d1.c = 2;
d2 = d1;
d3.b = d1.a;
d2 = null;
```

## Methoden und Parameter

Um Daten in eine Methode zu übergeben, werden diese in die Parameterliste des Methodenaufrufs geschrieben.

Inhalt der Parameterliste:
* Typen der Parameter, die der Methode übergeben werden müssen.
* Namen, unter denen sie in der Methode angesprochen werden.

**Ablauf eines Methodenaufrufs:**

1. Parameter auswerten <br> Paramterübergabe: übergebenen Werte werden den Methodenparametern automatisch zugewiesen.
2. Rumpf ausführen <br> Der Rumpf der aufgerufenen Methode wird ausgeführt.
3. Ergebnis zurückgeben <br> Die Ausführung des Methodenrumpfs liefert einen Ergebniswert zurück, der dem Rückgabedatentyp entspricht. Eine `return`-Anweisung beendet Methodenausführungen und gibt den Wert zurück. Es können auch mehrere `return`-Anweisungen verwendet werden.

**Beispiel:**

Parameterübergabe per Wert

| | aufrufender Teil | `methode(int innen)` | aussen | innen |
| - | - | - | - | - |
| 1. |  `int aussen = 42;`  |    |  42  |    |
| 2. |  `methode(aussen);`  |    |  _42_  |  42  |
| 3. |    |  `innen = 84;`  |  _42_  |  84  |
| 4. |    |    |  42  |    |

* beim Aufrufen einer Methode werden die Parameterwerte vom aufrufenden Programmteil in die Methode kopiert.
* _Wertänderungen der Parameter in der Methode wirken sich nicht auf Werte außerhalb der Methode aus!_

Parameterübergabe per Referenz

* beim Aufrufen einer Methode werden die Verweise auf die Objekte vom aufrufenden Teil in die Methode kopiert, nicht die Objekte selbst.
* _Veränderungen der Objekte in der Methode wirken sich außerhalb der Methode aus!_


### Überladen von Methoden

Die Implementierung von Methoden mit gleichem Rückgabetyp und Methodenname, aber unterschiedlicher Parameterliste, nennt man _Überladen_. Dadurch ergibt sich die Möglichkeit, unterschiedliche Methodenverhalten in Abhängigkeit von den gegebenen Parametern zu definieren.

**Beispiel:**

```java
public int verlaengern(int tage) {
  ...
  leihFrist = leihFrist + tage;
  ...
}
public int verlaengern() {
  ...
  leihFrist = leihFrist + Standartwert;
  ...
}
```

## Konstruktoren

Zur Objekterzeugung gibt es besondere Methoden, die sogenannten Konstruktoren. Dabei wird zwischen dem Default-Konstruktor und parametrisierbaren Konstruktoren unterschieden. \\
Es müssen jedoch keine Objekte explizit gelöscht werden. Das Java-System erkennt automatisch, dass ein Objekt nicht mehr von einer Variable direkt oder indirekt erreichbar ist und der Garbage-Collector sammelt diese auf.

Mit dem Schlüsselwort `new` und dem Aufruf eines Konstruktors werden Objekte erzeugt.

**Allgemeine Form:**

_Klassenname variablenamen = new Klassenname();_<br>_Klassenname variablenamen = new Klassenname( wert1, wert2, ... );_<br>_Klassenname variablenamen = new Klassenname( wert );_

### Default-Konstruktor
Jede Klasse hat immer einen Konstruktor, auch wenn er nicht explizit implementiert wurde. (Default-Konstruktur)

**Allgemeine Form:**

```java
public class Klassenname {

  datentyp attribut;
  public Klassenname() {
  }
}
```

### Parametrisierte Konstruktoren
Parametrisierte Konstruktoren werden häufig für die Initialisierung von Attributen beim Erzeugen eines Objektes genutzt und können, wie Methoden, überladen werden.<br>
_Wenn ein parametrisierter Konstruktor definiert wurde, muss der Konstruktor ohne Parameter explizit definiert werden!_

**Allgemeine Form:**

```java
public class Klassenname {
  datentyp attribut;
  public Klassenname() {
  }
// Parametrisierte Konstruktor
  public Klassenname(datentyp d) {
  this.attribut = d;
  }
}
```

### Copy-Konstruktor
Der Copy-Konstruktor erlaubt es, typgleiche Objekte als Parameter zu übergeben. So lässt sich ein Objekt mit den Werten des Übergebenen instanziieren.

**Allgemeine Form:**

```java
public class Klassenname {
  datentyp attribut;
  public Klassenname() {
  }
// Copy-Konstruktor
  public Klassenname(Klassenname k) {
  this.attribut = k.attribut;
  }
}
```

## Gültigkeitsbereich von Bezeichnern

Es besteht bei großen Programmen ein Problem, da verschiedene Ebenen erkennbar sind und überall Bezeichner benötigt werden.

Die Ebenen eines Java-Programms sind hierarchisch angeordnet:
1. Dateien xxx.java
2. Klassendeklarationen _(Klassennamen, Konstruktoren)_
3. Methodendeklarationen _(Namen von Methoden, formalen Parametern, lokalen Variablen)_
4. Schleifen _(Variablen zur Steuerung von Schleifen, Namen von Anweisungen)_

Die Gültigkeitsbereiche orientieren sich an syntaktischen Kontext/Struktur:

* Alle Bezeichner müssen vereinbart werden.
  * Jede Vereinbarung wird dem Block zugeordnet, in der sie geschrieben ist.
  * Bei mehreren verschachtelten Blöcken, gehört die Vereinbarung zum innersten Block.

* Vereinbarung vor Benutzung.
  * Ein Bezeichner kann erst nach seiner Vereinbarung verwendet werden.
  * Ausnahmen: Klassen und Methoden innerhalb des gleichen Blocks.

* Gültigkeit bis an das Ende des Blocks, welcher die Vereinbarung enthält.
  * Ein Bezeichner gilt nur bis zu der schließenden geschweiften Klammer des betreffenden Blocks.

* Namensgleiche Bezeichner in einem inneren Block überdecken die aus einem äußeren Block.

* In einem Block müssen alle Bezeichner verschieden sein.
  * Bezeichner im selben Block müssen verschiedene Namen aufweisen, damit man sie unterscheiden kann.
  * Ausnahmen: [Überladen von Methoden](https://gitlab.hsrw.eu/lvprogrammierung/lv-programmierung/-/wikis/Vorlesung/Skript/Java/08.-Objektorientierte-Programmierung#%C3%BCberladen-von-methoden) und verschiedenartige Programmelemente _(Klassen, Methoden,Variablen)_

## Erweiterung einer Klasse

Die ursprüngliche Idee für die Klassenbildung war, eine Einheit aus Daten und Methoden zu bilden und dies in einer Informationsstruktur mit einem engen Bezug zur Problemstellung darzustellen.

In Java lassen sich allgemeine und spezielle Eigenschaften durch Ober- und Unterklassen darstellen, wobei gemeinsame/allgemeine Eigenschaften (Variablen/Methoden) in Oberklassen definiert werden.

**Begriffe:**

_Unterklasse_: Eine Klasse, die erweitert. <br>
_Oberklasse_: Eine Klasse, die erweitert wird. <br>
_Extension einer Klasse_: Die Menge aller Objekte einer Klasse und all ihrer Unterklassen. <br>
_Vererbung_: Das Konzept der Erweiterung von Klassen.

**Beispiel:**

_Eine Reise, Bahnreise, Flugreise_

```java
public class Reise {
  DatumsTyp datum;
  Ort start, ziel;
}
```

```java
public class Bahnreise extends Reise {
  ZugTyp zug;
}
```

```java
public class Flugreise extends Reise {
  FlugzeugTyp flugzeug;
}
```

* Die Klasse Reise ist die Oberklasse von Flugreise und Bahnreise.
* Die Klassen Flugreise und Bahnreise heißen Erweiterung der Klasse Reise.

### Zuweisungskompatibilität

Der Zugriff auf Objekte erfolgt über Verweis-Variablen.
* Objekte der Unterklasse sind auch Objekte der Oberklasse: <br>
   `Bahnreise extends Reise`
* Variable haben aber einen deklarierten Typ und verweisen auf Objekte ihres Typs: <br>
   `Bahnreise b; Reise r;`<br>
   `Bahnreise b = new Bahnreise();`
* Es ist jedoch auch erlaubt, dass Variablen auf Objekte ihrer jeweiligen Unterklassen verweisen: <br>
   `r = b;`

Welche Attribute stehen dann in dieser Situation zur Verfügung?

#### Widening
Ein Objekt von einer Oberklasse her zu betrachten, wird Widening genannt. <br>
Dadruch sind die speziellen Eigenschaften der Unterklassen nicht mehr sichtbar (implizite Typ-Anpassung):

```java
Bahnreise b = new Bahnreise();
Flugreise f = new Flugreise();
Reise r = f;
... r.flugzeugtyp ...   // unzulässig.
```

#### Narrowing
Ein Objekt von einer Unterklasse her zu betrachten, wird Narrowing genannt. <br>
Dabei muss die Typanpassung explizit angegeben werden:

```java
Bahnreise b;
b = (Bahnreise) r;
```

Der Effekt ist eine Typüberprüfung zur Laufzeit: <br>
Bevor die Zuweisung vollendet wird, geschieht die Überprüfung, ob das aktuelle Objekt r vom Typ Bahnreise oder eine Unterklasse davon ist.

Mit `instanceof` kann ein expliziter Test auf Klassenzugehörigkeit formuliert werden:

```java
if (r instanceof Flugreise) {
  f = (Flugreise) r; ...
} else if (r instanceof Bahnreise) {
  b = (Bahnreise) r; ...
} else {
  System.out.println("r verweist auf ein Objekt" + " unbekannten Typs.");
}
```

**Beispiele:**

 * `Bahnreise bahn1 = new Bahnreise();` <br>
   _legal_: Variable vom Typ Bahnreise erhält Referenz auf Bahnreise Instanz
 * `Bahnreise bahn2 = new Flugreise();` <br>
   _illegal_: Bahnreise hat keine Vererbungsbeziehung zu Flugreise.
 * `Reise reise = new Bahnreise();` <br>
    _legal_: reise hat aber keinen Zugriff auf Bahnreise-spezifische Elemente. (Widening)
 * `Bahnreise bahn3 = new Reise();` <br>
   _illegal_: In Reise sind nicht alle Elemente deklariert, die für Bahnreise benötigt werden.
 * `Bahnreise bahn4 = reise;` <br>
   _illegal_: zur Compile-Zeit nicht erkennbar, ob es zur Laufzeit noch passt.
 * `Bahnreise bahn5 = (Bahnreise) reise;` <br>
   _legal_: Narrowing.

## Erzeugung von Objekten

Welche Rolle spielen Ober- und Unterklassen bei der Erzeugung von Objekten? <br>
`new` liefert ein neues Objekt der jeweiligen Klasse, dabei werden die Konstruktoren aller Oberklassen aufgerufen.

**Konstruktor-Aufrufreihenfolge:**

1. Konstruktor der Oberklasse
   - rekursive Wiederholung bis zum leeren Konstruktor von _Object_, der zuerst ausgeführt wird.
2. Konstruktoren der Attribute in der Reihenfolge ihrer Deklaration.
3. Rumpf des Konstruktors.

_Begründung_: Bei Instanziierung eines Objektes muss es möglich sein, auf Attribute der Oberklasse und auf die eigenen Attribute zuzugreifen.


### this(...) & super(...)

Mit `this(...)` kann ein Konstruktor innerhalb der Klasse benutzt werden. <br>
Mit `super(...)` können Konstruktoren der Oberklassen benutzt werden.

Bedingungen:
* `this(...)` oder `super(...)` müssen als erste ausführbare Anweisung in einem Konstruktor erscheinen.
* `this(...)` und `super(...)` schließen sich gegenseitig aus.

**Beispiel:**

```java
class Punkt2D {
  int x, y;
  Punkt2D() {
    // this(0,0) ruft den zweiten Konstruktor mit den Werten 0 und 0 auf
    this(0, 0);
  }
  Punkt2D(int x, int y) {
    this.x = x;
    this.y = y;
  }
}
```

```java
class Punkt3D extends Punkt2D {
  int z;
  Punkt3D() {
    // this(0,0,0) ruft den zweiten Konstruktor mit den Werten 0 und 0 auf
    this(0, 0, 0);
  }
  Punkt3D(int x, int y, int z) {
    // super(x,y) ruft den zweiten Konstruktor aus der Klasse Punkt2D auf
    super(x, y);
    this.z = z;
  }
}
```

## Verdecken und Überschreiben

Die Verwendung von identischen Namen in einer Erweiterung muss geregelt sein. Deshalb gilt:
 * Bei Variablen: <br>
   Deklaration in Unterklasse _verdeckt_ die Deklaration in der Oberklasse. <br>
   Beim Verdecken von Variablen ist (zunächst) nur die aktuelle Unterklassen-Variable sichtbar.

```java
class Ober {
  // int abc ist durch boolean abc verdeckt.
  int abc;
}
```

```java
class Unter extends Ober {
  boolean abc;
}
```

Die verdeckten Variablen einer Oberklasse können mittels einer Variable des Typs der Oberklasse sichtbar gemacht werden.

```java
Unter U = new Unter();
Ober O = U;
O.abc = 2;
U.abc = true;
```
* Bei Methoden: <br>
  Deklaration in Unterklasse _überschreibt_ die Deklaration in der Oberklasse. <br>
  Methoden sind identisch, wenn der Methodenkopf identisch ist. Es wird immer die speziellste Version einer Methode aufgerufen. Dieses Prinzip nennt man _Späte Bindung_.

```java
class Ober {
  int b(boolean x) {
    if (x) {
      return 0;
    }
    return 42;
  }
}
```

```java
class Ober {
  int b(boolean y) {
    if (y) {
      return 22;
    }
    return 1;
  }
}
```
Die überschriebene Methode lässt sich durch den Selbstverweis `super.` aus Sicht der Oberklasse aufrufen.

```java
class Ober {
  int b(boolean y) {
    return super.b(y);
  }
}
```

## Verwendung einer Erweiterung

Die Erweiterungskonzepte für Methoden in Java: _statisch_ und _dynamisch_
* Statische Erweiterung von Methoden (Überschreiben): <br>
   -Methodenkopf identisch in Ober- und Unterklasse. <br>
   -Späte Bindung.
* Dynamische Erweiterung:<br>
   -Es wird einer Methode der Oberklasse aus dem Rumpf einer Methode der Unterklasse aufgerufen.<br>
   -Benutzung des Selbstverweises `super.xx(yy)`.


### Anonyme Erweiterung

Wenn von einer Unterklasse nur ein Objekt benötigt wird, kann man einer sogenannte einmalige (anonyme) Erweiterung benutzen.

**Beispiel:**

```java
class Ober {
  int tuWas(int a) {
    return a * a;
  }
}
```

```java
...
Ober o = new Ober() {
  int tuwas(int a) {
// Spezielle, einmalige Erweiterung:
    return a + 42;
  }
};
...
```

## Beziehungen zwischen Klassen

Es gibt verschiedene Formen der Beziehung zwischen Klassen.
1. Statische Erweiterung (benannt oder anonym)<br>
    Methode der Oberklasse wird überschrieben.

2. Dynamische Erweiterung <br>
    Rückgriff auf Methode der Oberklasse mit `super.`.

3. Benutzt-Beziehung<br>
    Ein Objekt vom Typ X benutzt ein Objekt vom Typ Y:

```java
public class X {
// Referenzvariable ermöglicht Benutzt-Beziehung
  Y y;
  public void def() {
// Benutzt-Beziehung zu einem neuen Objekt Y
    y = new Y();
    y.abc();
    y.test();
  }
}
```

4. Erweiterung durch Delegation <br>
   Die Eigenschaften einer Klasse werden von einer anderen Klasse importiert und dann an spezifischen Stellen speziell erweitert:

```java
class Speziell {
  Allgemein temp;

  public Speziell() {
    temp = new Allgemein();
  }
  void abc() {
    ...
// Delegation an Allgemein.
    temp.abc();
    ...
  }
}
```
Vorteil: Eigenschaften können währen der Laufzeit geändert und allgemeine Strukturen können spezialisiert werden.