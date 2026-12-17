# Grundlagen der Informatik und Computernetze (VL 05): Grammatiken formaler Sprachen

- **Video-ID:** `LhtH36_FeCg`
- **URL:** https://www.youtube.com/watch?v=LhtH36_FeCg&list=PLqIUu1-N8ToP3QLuDxn7EvKLoxeKfEXyU&index=5
- **Abschnitt:** Vorlesung 05
- **Sprache:** de (automatisch (ASR))

## Transkript

**[00:01]** ja schönen guten Morgen ich begrüße sie

**[00:04]** zur fünften Vorlesung grundlag

**[00:07]** informmatik und Computernetze ist doch

**[00:09]** die fünfte Woche aber so ungefähr

**[00:11]** jedenfalls schön dass ihr heute wieder

**[00:13]** da sind pünktlich wie immer genau heute

**[00:17]** geht's um Grammatiken das habe ich schon

**[00:19]** angeschrieben vorher noch eine kleine

**[00:23]** serviceerinnerung heute ist auch wieder

**[00:25]** der EV exam Test um 12 Uhr also auch

**[00:28]** heute können Sie wieder spunkt gewinnen

**[00:30]** also ein

**[00:31]** zusatzbonuspunkt für ihre Klausur und

**[00:35]** das wird dann um 12 Uhr

**[00:37]** freigeschaltet da jetzt halloweenwoche

**[00:39]** ist haben wir uns besonders gruselige

**[00:41]** Aufgaben ausgedacht ja und daher Lenn

**[00:44]** erstmal Fahrt geregt genau ne keine

**[00:47]** Sorge ist wie immer betrifft jetzt die

**[00:49]** Themenbereiche die jetzt auch heute dann

**[00:51]** also letzte Woche und heute in der Übung

**[00:54]** behandelt werden also nur nicht

**[00:56]** vergessen weil um 12:15 Uhr wird das

**[00:59]** wieder geschlossen

**[01:00]** also sie haben nur diese eine Chance

**[01:03]** aber viele haben sich das ganze

**[01:04]** Wochenende drauf gefreut da wollte ich

**[01:07]** sie jetzt noch mal alle

**[01:10]** erinnern genau das jetzt wie gesagt das

**[01:12]** war eine Service für

**[01:14]** [Musik]

**[01:15]** später heute geht's los mit Grammatiken

**[01:18]** und da wä sehen Sie auf der Folie schon

**[01:20]** so ein paar Hinweise wie das so

**[01:22]** funktioniert da wäre so zur Einführung

**[01:25]** vielleicht mal zu sagen warum also wir

**[01:28]** haben kennengelernt gewisse Werkzeuge

**[01:30]** mit denen wir sprachen spezifizieren

**[01:32]** können wie endliche Automaten z.B oder

**[01:35]** reguläre Ausdrücke und die sind auch

**[01:38]** tatsächlich recht praktisch das heißt

**[01:40]** aber nicht dass es noch weitere auch

**[01:42]** praktische ja Werkzeuge

**[01:44]** beschreibungsmethoden gibt und dazu

**[01:46]** gehören insbesondere die Grammatiken ein

**[01:50]** Grund warum man auch nicht aufhört mit

**[01:52]** regulären Ausdrücken oder endlichen

**[01:54]** Automaten ist dass diese Grammatiken

**[01:57]** tatsächlich etwas mehr können

**[02:00]** also es gibt Sprachen die sind nicht

**[02:02]** regulär aber auch wichtig z.B so

**[02:06]** ziemlich alle Programmiersprachen

**[02:07]** gehören dazu und auch die möchte ich

**[02:10]** natürlich beschreiben ich muss eine

**[02:11]** maschinenlesbare sundtagsbeschreibung

**[02:13]** erzeugen können damit ein Compiler so

**[02:16]** ein Programm also ein Quellcode eines

**[02:17]** Programms verarbeiten kann allein dafür

**[02:20]** brauche ich schon irgendein Tool aber

**[02:22]** auch außer von Programmiersprachen

**[02:23]** gibt's eben formale Sprachen die nicht

**[02:26]** regulär sind oder auch reguläre Sprachen

**[02:28]** für D ich aber gerne vielleicht weitere

**[02:31]** Tools zur Verfügung hätte und dazu

**[02:33]** gehören eben diese

**[02:35]** Grammatiken dabei orientiert man sich

**[02:37]** jetzt begrifflich und auch ein bisschen

**[02:39]** gedanklich so an der natürlichen Sprache

**[02:43]** aber immer Vorsicht die Analogie nicht

**[02:44]** zu weit trereiben also die sprachen über

**[02:47]** die wir sprechen sind schon wieder

**[02:49]** formale Sprachen Shen es ja schon sowas

**[02:50]** wie ganze Zahlen oder so aber wenn ich

**[02:53]** sowas schreibe wie was ist ich die

**[02:58]** Verwaltung nur mal so ein Beispiel aus

**[03:01]** dem

**[03:03]** Leben die Verwaltung arbeitet digital

**[03:06]** also als Beispiel für einen deutschen

**[03:08]** Satz es geht jetzt mehr um die äußere

**[03:10]** Form um die Syntax ne über die Semantik

**[03:13]** kann man

**[03:14]** streiten will ich aber jetzt nicht

**[03:18]** ne dann haben sie auch vielleicht in der

**[03:21]** Schule mal gelernt oder vielleicht

**[03:23]** einige von ihnen haben vielleicht auch

**[03:24]** Deutsch gar nicht als erste Sprache also

**[03:26]** nicht als Muttersprache und dann als

**[03:27]** Fremdsprache gelernt wie auch immer alle

**[03:30]** von ihnen haben Grundkenntnisse der

**[03:32]** Grammatik und dann wissen z.B deutsche

**[03:36]** Sätze kann man so bilden mit Subjekt und

**[03:38]** preddikat oder Subjekt preddikat Objekt

**[03:41]** ne also das hier wäre z.B ein

**[03:50]** Subjekt die Analyse ist natürlich auch

**[03:52]** für Computer wichtig es gibt auch so ein

**[03:53]** Teilgebiet der Informatik

**[03:56]** Computerlinguistik gleichzeitig so ein

**[03:58]** so ein overlapping ne also so ein

**[03:59]** überschneidungsgebiet auch mit der

**[04:01]** Linguistik

**[04:03]** da geht's z.B darum wie kann ein

**[04:04]** Computer einen deutschen Satz oder ein

**[04:08]** englischen Satz oder überhaupt einen

**[04:09]** Satz in natürlicher Sprache verarbeiten

**[04:11]** also verstehen Kommandos ausführen

**[04:14]** eventuell übersetzen oder auch

**[04:17]** generieren eigene Sätze und dann muss es

**[04:20]** ein Computer wissen so ein deutschen

**[04:22]** Satz kann man bilden mit Subjekt und

**[04:24]** jetzt habe ich schon angefangen

**[04:25]** schreiben hier noch

**[04:28]** Prädikat

**[04:31]** das

**[04:32]** hier komme ich schon ein bisschen

**[04:34]** schwimm es müsste ein Adverb sein

**[04:37]** ne das geht aber jetzt auch nicht mehr

**[04:39]** dem Satz das wäre dann so eine Art

**[04:40]** Wortart an der

**[04:42]** Stelle und das ist eben eine möglichke

**[04:46]** ein Satz zu bilden also Subjekt und

**[04:48]** Prädikat ich schreib das mal hier so als

**[04:50]** Struktur das kann auch sein Subjekt

**[04:52]** Prädikat Objekt ne was ich

**[04:56]** ich sehe einen Baum oder so so solche

**[05:00]** Beispiele kennen sie im Deutschen ist es

**[05:02]** grundsätzlich denkbar die Reihenfolge

**[05:05]** auch

**[05:06]** umzukehren daraus ergeben sich nicht

**[05:08]** unbedingt äh Bedeutungsunterschiede aber

**[05:12]** na

**[05:12]** ja wenn sie vielleicht rhetorisch

**[05:15]** verstärken wollen ne und im Rahmen eines

**[05:17]** Vortrages eines Aufrufs dann sagen sie

**[05:19]** digital arbeitet die Verwaltung

**[05:21]** heutzutage ne also dann kann man das

**[05:23]** dieses Adverb auch vorziehen ne bedeutet

**[05:27]** eigentlich das gleiche na ja aber

**[05:29]** vielleicht grenzt man sich ab gegenüber

**[05:30]** früher oder gegenüber einem anderen

**[05:32]** Effekt ne da gibt's so leichte

**[05:34]** bedeutungsnancen

**[05:36]** ne und da merken sie auch schon so eine

**[05:39]** Grundproblematik also wir haben zwar

**[05:41]** sowas wie grammatische Regeln aber es

**[05:43]** gibt auch dann praktisch immer Ausnahmen

**[05:46]** oder so Ambiguitäten es gibt eigentlich

**[05:48]** glaub wenn man es formaler fassen würde

**[05:51]** wä Regel fast zu viel man würde eher

**[05:53]** sowas sagen wie es gibt Muster ne und

**[05:56]** mit den Mustern kann man viele

**[05:58]** Vorkommnisse beschreiben

**[06:00]** aber spätestens so in der lyischen

**[06:01]** Sprache in der Umgangssprache oder auch

**[06:03]** in Fachsprachen wird auch von solchen

**[06:05]** Mustern sehr stark abgewichen also beim

**[06:07]** sprechen lassen wir vielleicht auch mal

**[06:09]** das Verb weg oder so ne also ich ich

**[06:12]** halte Stelle oder je nachdem wie Sie

**[06:14]** vielleicht das lustig finden vielleicht

**[06:17]** Sätze zu verkürzen um da jetzt kürzer zu

**[06:20]** sprechen oder eben na ja so ein

**[06:21]** Soziolekt an der Stelle auch wieder

**[06:23]** aufzumachen das Thema hatten wir schon

**[06:25]** im anderen Kontext ja aber solche

**[06:27]** Strukturen gibt's grundsätzlich ne aber

**[06:29]** wie gesagt manchmal kann es auch sein

**[06:31]** dass wir sowas machen wie Objekt

**[06:33]** Prädikat

**[06:34]** Subjekt ist vielleicht seltener aber

**[06:38]** lässt die deutsche Sprache grundsätzlich

**[06:41]** zu einen Baum sehe ich ne also sie merk

**[06:44]** habe ich auch wieder so ein bisschen

**[06:45]** rhetorisch ausgenutzt aber dann geht das

**[06:47]** in die andere Reihenfolge

**[06:52]** ne die Begriffe werden wir jetzt also

**[06:55]** verwenden wir werden aber sehr selten

**[06:58]** natürliche sprach betrachten also GDI so

**[07:01]** gut wie gar nicht es geht da hier um den

**[07:03]** Teil der theoretischen Informatik also

**[07:05]** beliebige sprachen aber dann formale

**[07:07]** Sprachen spezifizieren zu können aber

**[07:10]** diese

**[07:11]** Konstruktionsmethode die lassen wir uns

**[07:13]** hier durchaus ja als Vorbild gereichen

**[07:16]** ne die verwenden wir auch ne sie sehen

**[07:20]** jetzt z.B hier Satz Subjekt Prädikat

**[07:22]** Objekt ne ich studiere Informatik auf

**[07:23]** der Folie diese spitzenklammern haben

**[07:26]** sie schon kennengelernt damit kann ich

**[07:28]** einzelne Symbole bezeichnen dann z.B

**[07:31]** damit ich kein griechischen Buchstaben

**[07:33]** dafür aufmachen muss ne und

**[07:35]** ähm das gleiche Prinzip kann ich aber

**[07:37]** auch anwenden für ja beliebige

**[07:40]** zeichenvorräte sie sehen das hier wir

**[07:43]** haben so eine startvariable nennen wir

**[07:45]** das ist gleichzeitig so eine Konvention

**[07:47]** wenn nichts dabei steht Großbuchstaben

**[07:49]** sind Variablen Kleinbuchstaben nicht ne

**[07:53]** also die werden da nicht weiter ersetzt

**[07:55]** wird gleich noch formalisiert ne da kann

**[07:57]** ich sagen so eine startvariable wird

**[07:59]** eine

**[08:00]** oder es wird zZ zwei neue Variablen und

**[08:03]** ich habe jetzt schon oder gesagt zwei

**[08:05]** Regeln stehen untereinander das ist ja

**[08:08]** also nicht eindeutig in der Hinsicht ich

**[08:10]** muss aus dem was anderes machen sondern

**[08:12]** ich habe hier immer so eine Auswahl das

**[08:14]** entspricht ja auch unser grammatischen

**[08:16]** Struktur natürlich gibt's auch ganz

**[08:17]** andere Subjekte als die Verwaltung da

**[08:20]** gibt's wahrscheinlich 10tausende oder

**[08:21]** oder noch mehr mus mal anfangen zu

**[08:23]** zählen ich glaub flektierte deutsche

**[08:26]** Sprache ist so mittlerer sechsstelliger

**[08:28]** Bereich einige 100erta000 Wörter haben

**[08:30]** wir vi ich war es auch ohne flextion

**[08:32]** dann wäre es noch ein bisschen mehr also

**[08:34]** diese diese Beugung z.B bei werben

**[08:36]** kennen sie ne aber jetzt wie gesagt

**[08:39]** zurück dazu z STR kann z.B eine Ziffer

**[08:42]** sein von 1 bis 9 D kennen Sie ja schon

**[08:44]** die Idee ah das ist eine Zahl ne die

**[08:47]** soll nicht mit Null beginnen es sei es

**[08:48]** wäre die Null so eine typische

**[08:51]** Anforderung sy takaktische Anforderung

**[08:53]** ich möchte also die ganzen Zahlen oder

**[08:55]** in dem Fall die natürlichen Zahlen ich

**[08:57]** habe hier kein Vorzeichen äh ohne

**[09:00]** führende Null schreiben können da die

**[09:03]** aber beliebig lang werden können

**[09:04]** brauchen wir noch so eine Möglichkeit

**[09:06]** das irgendwie aufzupumpen ne und das

**[09:08]** Wort dann immer länger werden zu lassen

**[09:10]** das sehen Sie bei der Zeile die so etwas

**[09:13]** länger ist ne also aus z wird werden

**[09:16]** könnte werden 0z oder 1Z oder 2Z und so

**[09:20]** weiter die Schreibweise ist jetzt hier

**[09:22]** schon zusammengefasst ähm eigentlich

**[09:25]** haben wir ganz viele Regeln die wir mit

**[09:26]** so einem Pfeil untereinanders schreiben

**[09:29]** da das aber irgendwann sehr viel wird

**[09:31]** und da wir sehr auf den Fall haben dass

**[09:32]** auf der linken Seite dasselbe steht

**[09:34]** können wir das auch in eine Zeile

**[09:36]** schreiben mit dem senkrechten Strich in

**[09:38]** Analogie zu den anderen Fällen wo wir

**[09:40]** den auch schon verwendet haben wir lesen

**[09:42]** das dann oft als oder ne also aus z kann

**[09:44]** werden 0 Z oder 1Z oder 2Z oder so

**[09:47]** weiter bis

**[09:48]** 9z oder auch

**[09:51]** EPS das hätten wir auch dahinter

**[09:53]** schreiben können aber das ist jetzt hier

**[09:56]** noch mal besonders betont wenn es die

**[09:58]** letzte Regel mit dem y nicht

**[10:00]** gäbe würde ich diese Variablen wenn es

**[10:03]** nicht gerade die Null am Anfang geworden

**[10:04]** ist nie

**[10:06]** loswerden das ist ein wichtiges

**[10:08]** Grundprinzip bei Grammatiken ne wir

**[10:10]** möchten da Wörter ableiten ne durch so

**[10:12]** ein schrittweises ersetzen aber am Ende

**[10:15]** möchten wir oder müssen wir ein Wort

**[10:17]** haben was frei von Variablen ist damit

**[10:19]** wir es als Teil einer Sprache sehen

**[10:21]** alles andere wäre nur

**[10:24]** Zwischenergebnisse und wenn es die

**[10:25]** letzte Regel nicht gäbe äh dann würden

**[10:27]** wir wie gesagt das das Z nicht mehr

**[10:30]** loswerden weil das Z ja immer weiter

**[10:32]** pumpt ne immer wieder neue Ziffern

**[10:34]** erzeugt aber stehen bleibt ne aber dann

**[10:37]** klappt das dann kann ich sowohl die

**[10:38]** Zahlen die Zahl 0 die Zahlen von 1 bis 9

**[10:42]** ne aber auch belebig lange zahlen wie 42

**[10:44]** oder so

**[10:46]** bilden das ist so die Grundidee ne also

**[10:48]** sie sehen es ist die begrifflich

**[10:50]** abgeleitet von Grammatiken natürlicher

**[10:52]** Sprachen wir sprechen dann von

**[10:54]** Grammatiken formaler Sprachen und

**[10:57]** m wir brauchen dafür eindeutige

**[10:59]** Darstellungen die dann auch später

**[11:01]** maschinenlesbar sein werden also sprich

**[11:03]** von Computern verarbeitet werden mit dem

**[11:06]** Beispiel hier zeigen wir mal so ein paar

**[11:08]** Ableitungen ne h sehen z.B die Zahl

**[11:11]** 42 kann ich durch 1 2 3 4 Anwendungen

**[11:15]** dieser Regeln erzeugen jetzt mal

**[11:18]** bisschen genauer noch hingucken ich habe

**[11:20]** ja schon im anderen Kontext mal gesagt

**[11:22]** man malt ja heutzutage sehr oft Pfeile

**[11:24]** gerade auf PowerPoint Folien ne bei uns

**[11:27]** bedeuten die aber was ganz spezielles ne

**[11:30]** also nicht nur irgend so Gedanken und da

**[11:33]** sehen sie bei den grammatischen Regeln

**[11:34]** auf der linken Seite die weiß

**[11:36]** unterlegten da ist so ein Pfeil mit

**[11:38]** einem einfachen wagerechten Strich und

**[11:40]** der steht für so eine Regel so eine

**[11:42]** Regel nennen wir auch eine Produktion ne

**[11:43]** weil man so nach und nach diese Wörter

**[11:45]** produziert grammatische Regeln

**[11:48]** grammatische Produktion Ableitungsregeln

**[11:50]** sagen wir auch und das grau unterlegte

**[11:53]** zeigt jetzt so ein Beispiel wo einzelne

**[11:55]** Wörter beispielhaft gebildet werden und

**[11:58]** damit man da nicht durcheinander gerätt

**[12:00]** ist dort ein doppelter wgerechter Strich

**[12:03]** so ähnlich wie bei daraus folgt in der

**[12:04]** Mathematik also diesem Fall verwendet

**[12:07]** man hier also das ist keine Kleinigkeit

**[12:09]** dann bitte auch richtig machen in

**[12:11]** Übungen ne damit wir uns nicht so an so

**[12:13]** vielen Kleinigkeiten aufhalten müssen

**[12:14]** die wollen es ja grundsätzlich verstehen

**[12:17]** was verstehen angeht kann ich schon mal

**[12:19]** vorwegschicken Grammatiken so als

**[12:21]** Prinzip lassen sich vergleichsweise

**[12:23]** einfach verstehen also nicht in dem

**[12:25]** Sinne von sage ich ja immer sondern würd

**[12:27]** sogar sagen einfach als reguläre

**[12:29]** Ausdrücker oder deas in der Anwendung

**[12:32]** allerdings muss man da oft sehr viel

**[12:35]** länger knobeln ich habe schon gesagt die

**[12:36]** können auch mehr und ja deswegen müssen

**[12:40]** wir das da auch noch mal ausführlich

**[12:41]** üben

**[12:42]** das Prinzip erstmal wie das Ganze

**[12:45]** aufgebaut ist diese Systematik ist hier

**[12:48]** relativ schnell erzählt ne dann seh sie

**[12:50]** weiteres Beispiel die Null wird direkt

**[12:52]** abgeleitet ne also da wird nur einmal

**[12:54]** die Regel angewandt und ich habe die

**[12:56]** Null und bin fertig also fertig bin ich

**[12:58]** immer da dann wenn alle Variablen weg

**[13:00]** sind ne diese nicht varariablen die

**[13:03]** nennen wir auch

**[13:04]** terminalzeichen Terminal im Sinne von

**[13:06]** jetzt ist Schluss oder terminale ganz

**[13:09]** kurz und ein Terminal ist hier z. 42 die

**[13:13]** 0 na ja oder auch die 7 die 7 kann ich

**[13:16]** aber nicht so wie die ull direkt

**[13:17]** ableiten da gibt's keine Regel aber ich

**[13:19]** kann ja erst zZ ableiten ne dann das Z

**[13:23]** STR durch die 7 und das Z durchs EPS

**[13:25]** ersetzen und dann erhalte ich genau die

**[13:27]** S

**[13:29]** also jetzt sozusagen nachgewiesen dass

**[13:31]** tatsächlich diese drei Zahlen zur

**[13:34]** erzeugten Sprache gehören aber ich denke

**[13:36]** das Prinzip haben sie jetzt alle auch

**[13:37]** soweit verstanden dass ich natürlich

**[13:39]** jede Zahl also jede Zahl größer gleich 0

**[13:43]** jede ganze Zahl dezimal geschrieben hier

**[13:46]** darstellen kann die Sprache ist

**[13:48]** natürlich auch unendlich

**[13:51]** groß gut das war einfach

**[13:55]** ne jetzt wird hier noch mal mathematisch

**[13:57]** formalisiert ne wahrscheinlich haben sie

**[14:00]** schon eben ganz gut verstanden die

**[14:02]** Formalisierung ist trotzdem nicht ganz

**[14:04]** unwichtig manchmal gibt's auch so

**[14:06]** Grenzfälle wo man überleg geht das kann

**[14:07]** ich das direkt kann ich das leere Wort

**[14:09]** ne kann ich das zweimal anwenden ne also

**[14:12]** in solchen Fällen wenn sie da Zweifeln

**[14:14]** am besten gar nicht googeln und sich

**[14:15]** Beispiele besorgen sondern direkt in die

**[14:18]** Definition schauen die ist dafür da

**[14:20]** Zweifelsfälle auch eindeutig zu

**[14:22]** beantworten ne ja und wie geht das so

**[14:25]** ähnlich wie bei den Automaten auch oder

**[14:26]** bei den regulären Ausdrücken zuerstmal

**[14:29]** fasse ich diese Grundstruktur zusammen

**[14:30]** das ist in dem Fall ein quadruppel also

**[14:32]** ein viertupel jetzt habe ich neu also

**[14:34]** neu im Vergleich zu Automaten Variablen

**[14:38]** ist eine Menge V von Variablen aber ich

**[14:41]** habe wieder ein Alphabet Sigma diese

**[14:43]** Ableitungsregeln Produktion genannt

**[14:45]** kommen die Menge P und S ist die

**[14:49]** startvariable ich beginne mal mit einem

**[14:50]** Start und da mache ich Ableitungsregeln

**[14:53]** bis ich ein Wort finde was nur aus

**[14:56]** terminalzeichen also nur aus Symbolen

**[14:59]** aus sigman besteht das wird nicht immer

**[15:01]** gelingen gibt nicht mal Sackgassen dann

**[15:02]** geht's nicht weiter od das kann sein es

**[15:05]** gibt überhaupt kein Wort dann ist es

**[15:06]** eben eine Beschreibung der leeren Menge

**[15:09]** das kann passieren das kann auch

**[15:11]** unabsichtlich passieren das merken sie

**[15:13]** dann in den Übungen Variablen

**[15:15]** und terminalzeichen dürfen nicht

**[15:18]** überlappen also es muss schon klar sein

**[15:20]** das ist jetzt eine Variable das ist

**[15:21]** jetzt ein Zeichen das wird jetzt hier

**[15:23]** mathematisch gefasst die Schnittmenge

**[15:24]** ist leer merkt man das ist hier schöne

**[15:27]** kurze Symbol Darstellung heißt so viel

**[15:30]** wir darf nicht überlappen ne aber welche

**[15:32]** diskutiert was ist mit Epsilon ist das

**[15:34]** jetzt hier oder da ne ne als EP ist das

**[15:37]** leere Wort aber das ist weder eine

**[15:38]** Variable ne noch ist es ein Zeichen

**[15:41]** Sigma also manche Dinge werden dann

**[15:44]** schon sehr klar also wenn man sie

**[15:46]** formalisiert meine ich ja die Menge der

**[15:48]** Produktionen das ist ja das was wir eben

**[15:50]** mit so einem Fall dargestellt haben da

**[15:52]** kommt ja immer was rein was ich dann

**[15:54]** ersetzen kann durch was anderes ne und

**[15:57]** das wird jetzt hier formal passt also

**[16:00]** statt dem Pfeil wird jetzt erstmal hier

**[16:01]** für die Definition ein paar geschrieben

**[16:03]** deswegen das kartesische Produkt ne und

**[16:06]** links vom Pfeil ist das erste Objekt aus

**[16:08]** dem Paar rechts vom Pfeil das zweite

**[16:11]** also wir könnten das auch Jes als Paar

**[16:12]** schreiben das mit dem Pfeilen ist

**[16:13]** irgendwie für Menschen leichter

**[16:15]** verständlich ne deswegen diese

**[16:16]** Schreibweise ja auf der linken Seite

**[16:19]** stehen Variablen oder auch eine Variable

**[16:22]** nur JA oder auch manchmal gemischt

**[16:25]** Variablen und Zeichen ne und deswegen

**[16:27]** steht hier v vereinigt sigσma hoch plus

**[16:31]** ne es darf nicht leer sein also die

**[16:33]** linke Seite an der Regel kann ich EP

**[16:35]** sein das macht keinen Sinn das ich sage

**[16:36]** ich ersetze EPS durch irgendwas anderes

**[16:40]** dann bräuchten wir irgendwie die ganze

**[16:42]** Struktur nicht mehr also ja es macht

**[16:45]** jedenfalls wenig Sinn auf der rechten

**[16:47]** Seite schon das hatten wir schon gesehen

**[16:48]** ne da wurde dann aus der Start aus z in

**[16:50]** dem Beispiel wurde direkt

**[16:52]** EPS deswegen steht auf der rechten Seite

**[16:54]** hoch Stern also da ist auch y drin das

**[16:57]** heißt so einfach gesagt so irgendein

**[16:59]** Wort eine wilde Mischung aus Variablen

**[17:01]** und Zeichen kann ich ersetzen durch eine

**[17:03]** andere Mischung aus Variablen und

**[17:05]** Zeichen wobei rechts nicht

**[17:06]** notwendigerweise auch Variablen stehen

**[17:08]** müssen also so kommt nach und nach auch

**[17:11]** es zustande dass das Wort tatsächlich

**[17:13]** nur noch aus terminalen also nur noch

**[17:14]** das Sigma Symbolen

**[17:16]** besteht genau das ist eine Relation ne

**[17:19]** also will es nicht zu mathematisch

**[17:21]** werden aber Unterschied Relation

**[17:23]** Funktion soweit klar auch einfach ne bei

**[17:25]** der Funktion gibt's zu jedem x genau ein

**[17:28]** y oder höchstens ein Y kann ja auch

**[17:30]** nicht definiert sein aber eben nicht

**[17:32]** zwei

**[17:34]** verschiedene kennen sie bei so einem

**[17:35]** Grafen ne wenn sie dann irgendwie auf

**[17:37]** der x-Achse da hoch gucken haben sie nur

**[17:39]** ein Treffer ne darf nicht mehrere geben

**[17:42]** also das kann man natürlich machen aber

**[17:43]** dann ist eben keine Funktion mehr dann n

**[17:46]** man eine Relation das haben wir hier

**[17:47]** auch ne allein schon weil Subjekt kann

**[17:50]** sein die Verwaltung die Studentin der

**[17:53]** Professor was wir alles so hatten am

**[17:55]** Beispielen

**[17:57]** natürlich gibt's hier Alternativen es

**[17:59]** gibt auch mehr als ein Verb und mehr als

**[18:01]** ein Objekt mehr als ein Adjektiv oder

**[18:04]** Adverb ne wenn ich das hier noch mit in

**[18:05]** die Satzstruktur bringe also kurz um das

**[18:08]** muss eine Relation sein hat man schnell

**[18:11]** verstanden denke ich ja okay wir

**[18:14]** schreiben es immer mit dem Pfeilen und

**[18:16]** damit die Schreibweise uns nicht über

**[18:17]** den Kopf wächst erinnere ich noch mal

**[18:19]** dran Großbuchstaben sind immer Variablen

**[18:22]** oder auch das mit den spitzen Klammern

**[18:23]** natürlich variable ne Kleinbuchstaben

**[18:26]** oder Ziffern oder so das sind immer

**[18:28]** Zeichen Sigma da muss ich nicht immer

**[18:30]** das Alphabet an Rand schreiben und die

**[18:32]** variablenmenge das ist eine schöne

**[18:34]** Konvention zum Üben

**[18:36]** auch gut jetzt müssen wir noch mal kurz

**[18:39]** mathematisch fassen wie das mit diesem

**[18:40]** Ableiten von Wörtern geht bisher haben

**[18:42]** nur definiert was was Variablen sind und

**[18:46]** was Produktionen sind

**[18:48]** diese schrittweise ableiten erläutern

**[18:51]** wir jetzt das diese Definition 42 ne

**[18:54]** also ich habe ein Wort u und daraus

**[18:57]** folgt dann direkt also wird direkt

**[18:59]** abgeleitet das Wort V also kleines u

**[19:01]** kleines V wann kann ich das machen das

**[19:04]** ist das Prinzip was sie alle kennen aus

**[19:06]** einem Editor oder aus aus derer

**[19:09]** Textverarbeitung find replace ne also

**[19:13]** ich kann variable ersetzen durch eine

**[19:15]** Zeichenkette z.B ne und das wird jetzt

**[19:18]** hier formalisiert weil das kann ja

**[19:19]** irgendwo im Wort sein was ich ersetze es

**[19:21]** wird ja nicht immer gleich alles ersetzt

**[19:23]** hatten wir eben ich habe schon ganz

**[19:24]** viele Ziffern jetzt wir die letzte

**[19:26]** Ziffer noch gebildet und dann noch

**[19:28]** Epsilon dann mache ich das so von links

**[19:30]** nach rechts ne kann aber auch mal anders

**[19:32]** sein das wird hier verallgemeinert also

**[19:36]** a u wird V okay unmittelbar abgeleitet

**[19:39]** wenn ich u zerlegen kann ne in so ein

**[19:42]** Präfix Mittelteil infix und

**[19:45]** Teil Postfix also Präfix infix Postfix

**[19:48]** den infix das in der gedachten Mitte das

**[19:51]** wird ersetzt also schreiben wir das hier

**[19:53]** u = XY Z und V = XY Z ne sie merken also

**[20:00]** Präfix und Postfix bleiben gleich und

**[20:02]** irgendwo in der Mitte wird was

**[20:04]** ersetzt und das darf ich dann ersetzen

**[20:07]** wenn es eine entsprechende Regel gibt

**[20:09]** also wenn y y STR eben ein paar aus P

**[20:13]** ist was wir dann wie gesagt mit Pfeilen

**[20:16]** schreiben aber hier sind wir noch ganz

**[20:17]** formal damit es einmal klar

**[20:19]** ist und jetzt auch diese sonderfäl dass

**[20:21]** jemand sagt ja Moment was heißt denn

**[20:23]** Mitte ne ist die ungefähr Mitte nein

**[20:25]** nein das ist jetzt nur eine Sprechweise

**[20:27]** ich kann irgendwo was ersetzen irgendwo

**[20:29]** ist besser als Mitte aber die

**[20:31]** Vorstellung ist vielleicht erstmal ich

**[20:33]** habe das irgendwo in der Mitte x und X

**[20:37]** und Z ne können auch beide das leere

**[20:39]** Wort sein das wird nämlich hier nicht

**[20:41]** weiter eingeschränkt ne das stehen sie

**[20:43]** nämlich da sehen sie nämlich hochstern

**[20:46]** also sprich es kann auch sein ich setze

**[20:48]** wirklich alles oder etwas was ganz links

**[20:50]** oder ganz rechts ist gibt hier keine

**[20:53]** weitere

**[20:54]** Einschränkung ist mathematisch klar

**[20:56]** gefasst Verstand haben wir es ja auch

**[20:58]** schon ne also die Beispiele waren ja

**[21:01]** eigentlich so gut wie

**[21:02]** selbsterklärend aber wenn sie mal

**[21:04]** komplexer werden wie gesagt dann schaut

**[21:06]** man die Definition okay also jetzt haben

**[21:08]** wir mathematisch gefasst also riguros

**[21:11]** festgelegt definiert wie ich aus einem

**[21:14]** Wort direkt ein anderes bilden kann da

**[21:17]** bin ich ja noch nicht notwendigerweise

**[21:19]** fertig ne ich will ja vom Start anfangen

**[21:22]** und am Ende auf ein Wort über Sigma

**[21:24]** kommen das muss ich auch noch mal

**[21:26]** mathematisch fassen das ist aber mit

**[21:29]** nachdem wir jetzt diesen Doppelpfeil

**[21:30]** hier schon mal eingeführt haben relativ

**[21:32]** einfach möglich und zwar erstmal eine

**[21:35]** abgekürzte

**[21:36]** Schreibweise ich kann was ableiten

**[21:39]** daraus kann ich wieder was ableiten

**[21:41]** daraus kann ich wieder was ableiten das

**[21:42]** kann ich nm

**[21:43]** machen das ist SAS was typisches in der

**[21:46]** Mathematik ne also es wird dann

**[21:48]** schrittweise bis ich fertig bin

**[21:51]** durchgeführt das n kann auch groß sein

**[21:53]** also selbst in praktischen Beispielen

**[21:55]** kann das mal sein dass das Größenordnung

**[21:57]** einige 100 hat jetzt vielleicht nicht

**[21:59]** der Übung sonst werden sie so schnell

**[22:00]** fertig aber bei Real verwendeten

**[22:03]** Grammatiken sogar einige Tausend

**[22:06]** ableitungsschritte und dann sagen wir

**[22:08]** okay das kann ich nm machen und wir

**[22:09]** schreiben das dann kurz mit

**[22:12]** mit dem sternoperator ne aus w0 wird

**[22:15]** also WN diese nschritte kann ich so

**[22:17]** zusammenfassen einer Schreibweise es

**[22:19]** gibt hier nschritte und dann kommt du zu

**[22:22]** WN und wenn es das gibt schreibe ich ne

**[22:24]** daraus wird abgeleitet das Wort

**[22:26]** WN und damit man das nicht verwechselt

**[22:29]** mit der direkten

**[22:31]** Ableitung schreiben wir eben so ein

**[22:33]** sternoperator dran na ja und dann haben

**[22:37]** wir es auch schon immer dann wenn ich

**[22:39]** die Variable losgeworden bin also mit

**[22:42]** anderen Worten immer dann wenn mein WN

**[22:44]** ne aus dem Startzustand entsteht durch

**[22:47]** nchritte und keine Variable mehr enthält

**[22:51]** dann gehört es zur erzeugten

**[22:54]** Sprache jetzt wieder achtung hier hat

**[22:56]** sich eben eine sprechwe we is

**[22:58]** eingebürgert die jetzt auch in den

**[22:59]** Definitionen zuug Grunde gelegt wird

**[23:02]** also eine Grammatik erzeugt eine Sprache

**[23:06]** ein endlicher Automat erkennt eine

**[23:09]** Sprache und beim regulären Ausdruck

**[23:11]** haben wir gesagt dem regulären Ausdruck

**[23:13]** wird eine Sprache

**[23:14]** zugeordnet ist nicht meine Idee ne aber

**[23:17]** es hat sich so entwickelt letzt sich

**[23:18]** drei verschiedene wben für denselben

**[23:20]** Sachverhalt wir beschreiben Sprache mit

**[23:23]** so einem Werkzeug deswegen dürfen Sie

**[23:25]** grundsätzlich auch beschreiben sagen so

**[23:27]** als Begriff sollten aber nach

**[23:30]** Möglichkeit es sauber bezeichnen und es

**[23:32]** auch kennen ne also die Grammatik

**[23:34]** erzeugt eine Sprache das ist halt so

**[23:36]** eine Vorstellung weil ich ja immer

**[23:37]** wieder diese Regeln anwenden kann dann

**[23:39]** wächst diese Menge immer weiter mit den

**[23:41]** Zwischenergebnissen ne und am Ende bin

**[23:43]** ich fertig hat eine ganze Sprache

**[23:44]** erzeugt eine formale

**[23:47]** Sprache gut aber ansonsten ein

**[23:50]** beschreibungswerkzeug ne was auch eine

**[23:52]** praktisch wichtige Bedeutung hat also

**[23:54]** auch hier gilt es hat wichtige

**[23:55]** Implikation in theoretischen Informatik

**[23:57]** aber es wird auch praktisch genutzt weil

**[24:00]** wir

**[24:00]** z.B praktische Sprachen wie

**[24:02]** Programmiersprachen

**[24:03]** Auszeichnungssprachen oder ähnliche die

**[24:05]** können wir nicht mit dem regulären

**[24:07]** Ausdruck beschreiben allein sowas wie

**[24:09]** Klammer auf Klammer auf Klammer auf und

**[24:11]** dann Klammer zu Klammer zu Klammer zu

**[24:13]** oder so das kann regulärer Ausdruck

**[24:15]** nicht prüfen ne ob da jetzt wirklich die

**[24:18]** Anzahl

**[24:20]** übereinstimmt okay hier haben es erstmal

**[24:23]** definiert und jetzt brauchen wir mal

**[24:25]** noch mal ein paar Beispiele damit

**[24:28]** ja auch anwendbar erscheint und ihn so

**[24:30]** ein bisschen Fleisch und Blut übergeht

**[24:32]** eins zeig noch der Folie und dann machen

**[24:35]** wir auch mal welche direkt an der Tafel

**[24:37]** hier ist ein beliebtes Beispiel also

**[24:40]** erstmal die Grammatik steht oben in der

**[24:42]** Zeile als

**[24:43]** viertupel also erstmal ganz in Ruhe

**[24:45]** gucken das ist so ein bisschen

**[24:46]** verwirrend weil die Symbole sind hier

**[24:48]** einmal Symbole und einmal semantisch

**[24:50]** gemeinte Symbole aber das kriegt man hin

**[24:53]** insbesondere wenn man sich vorstellt was

**[24:55]** was soll die Grammatik machen die soll

**[24:57]** solche Terme ne algebraische Terme wie 5

**[25:02]** Quadrat in Klammern + 1 hoch 3 oder

**[25:05]** irgendwie sowas ne das kann ich ja

**[25:07]** schreiben das das kennen wir schon so

**[25:09]** aus mit hoch oder so sagen wir mal seit

**[25:12]** der sechsten Klasse oder so da gibt's

**[25:14]** Regeln ne also für eine geöffnete

**[25:15]** Klammer brauch ich eine geschlossene

**[25:16]** Klammer die Reihenfolge ist auch nicht

**[25:18]** ganz unwichtig ne und das sind letzlich

**[25:21]** Syntaxregeln mit den Grundrechenarten

**[25:24]** machen wir das hier und dazu brauch ich

**[25:26]** eine startvari

**[25:28]** die heißt jetzt hier einfach mal e also

**[25:30]** wir nennen die meistens s die wird als

**[25:32]** letztes bezeichnet man darf sie aber

**[25:34]** auch e nennen dann ist unser s jetzt

**[25:36]** hier ein E ist jetzt hier nicht ganz

**[25:38]** zufällig weil im englischen expression

**[25:41]** im deutschen der Term ne der

**[25:42]** mathematische term okay also e ist meine

**[25:46]** startvariable dann sehen Sie das Sigma

**[25:49]** das ist hier ja quasi in der Mitte das

**[25:52]** besteht dann eben aus dem kleinen a okay

**[25:55]** und dann Klammer auf Klammer zu und die

**[25:57]** Grund Rechenarten die jetzt hier

**[25:59]** symbolisiert wurden durch plus minus

**[26:02]** Asterisk ne also Sternzeichen aus dem

**[26:05]** aski z.B und den Slash den man ja auch

**[26:09]** in vielen Programmiersprachen verwendet

**[26:11]** um zu dividieren wie auch der Stern zum

**[26:14]** multiplizieren oft verwendet

**[26:16]** wird man könnte jetzt auch noch die

**[26:18]** Ziffern von 0 bis 9 und so weiter

**[26:20]** einfügen ähm damit das Beispiel hier

**[26:24]** handhabbar bleibt machen wir das alles

**[26:26]** mit dem kleinen a in der Realität würde

**[26:29]** man danach noch für das kleine a sowas

**[26:31]** machen was S vorher gemacht haben z.B

**[26:33]** für positive und negative ganze Zahlen

**[26:35]** oder auch Kommazahlen oder so diese

**[26:38]** Terme zulassen aber es ist schön wenn

**[26:41]** Beispiele so auf einen Blick erkennbar

**[26:43]** bleiben dann lernt man das besser okay

**[26:45]** wir machen Terme über kleine as warum

**[26:47]** auch nicht so ein Term sehen Sie z.B

**[26:49]** dann ja oben Mitte rechts ne also

**[26:52]** erzeugtes Wort A + A in Klammern mal A-

**[26:56]** a in Klammern Teil durch ich kann auch

**[26:58]** doppelt Klammern hilft meistens nichts

**[27:00]** aber es ist syntaktisch erlaubt das wäre

**[27:03]** ein erzeugtes Wort das ist also in

**[27:06]** dieser Sprache l von G nach der

**[27:08]** Definition eben haben wir gesagt l von

**[27:11]** G diese Produktionen also die diese

**[27:14]** Ableitungsregeln die kann ich kurz oder

**[27:16]** lang schreiben sie sehen ausführlich

**[27:19]** sozusagen jetzt in der in der Linken Box

**[27:22]** ne also aus der stvariablen e kann ein

**[27:25]** kleines a werden oder darus kann werden

**[27:28]** e ob e ob ist also Symbol was dann

**[27:31]** später für die Operation offenbar

**[27:33]** verwendet wird so ein bisschen

**[27:35]** beschreibende Sprache ne aus e kann

**[27:37]** werden ein geklammertes E und die vier

**[27:40]** Operationen werden dann eben auch

**[27:41]** zugelassen ne plus minus Stern und Slash

**[27:46]** um es konkret zu sagen was jetzt hier

**[27:48]** die vier Grundrechenarten eben nur

**[27:50]** symbolisiert Semantik spielt jetzt eh

**[27:51]** keine Rolle wir beschreiben ja nur eine

**[27:53]** Sprache kürzer kann ich so schreiben wie

**[27:55]** es da unten steht ne äh indem ich halt

**[27:59]** diese senkrechten Striche verwende dann

**[28:01]** ist das schön kompakt und es gibt dafür

**[28:04]** auch eine maschinenlesbare Variante die

**[28:06]** sieht so ähnlich aus zeige ich auch noch

**[28:07]** auf einer Folie das nur vorweg dass sie

**[28:10]** jetzt merken sie lernen hier durchaus

**[28:11]** auch was äh was praktisch verwendet

**[28:14]** wird gut funktioniert es na ja wir

**[28:18]** machen es mal beispielhaft und merken ob

**[28:20]** das Tool irgendwie geeignet ist also das

**[28:23]** Wort steht jetzt oben rechts was wir

**[28:25]** erzeugen wollen die Produktion in der

**[28:27]** Kurzschreibweise habe ich hier auch die

**[28:28]** Folie kopiert ja und dann geht's los ne

**[28:31]** jetzt sehen sie diesen doppelten Pfeil

**[28:33]** also ich meine den Pfeil mit dem

**[28:34]** doppelten wahgerechten Strich ne mit E

**[28:37]** muss ich anfangen ist die startvariable

**[28:39]** da mache ich erstmal daraus e ob e ne

**[28:43]** das kann ich wiederholen e ob e ob e

**[28:45]** also wurde nirgendwo gefordert dass ich

**[28:47]** äh erst Klammern setzen muss und dann

**[28:50]** eine Operation mache ne also letztlich

**[28:53]** ist das wie gesagt find and replace das

**[28:55]** können Sie fast wörtlich nehmen äh mehr

**[28:57]** macht man da nicht man ersetzt wirklich

**[28:59]** was ganz stumpf man macht eher ein

**[29:02]** Fehler wenn man anfängt nachzudenken ob

**[29:04]** es sinnvoll jetzt was zu ersetzen oder

**[29:05]** so weil die Syntax muss ja klar

**[29:08]** beschrieben sein also wenn man irgendwas

**[29:10]** machen kann was sie nicht wollen müssen

**[29:12]** sie an den Regeln arbeiten aber nicht

**[29:14]** die Anwendung der Regeln versuchen zu

**[29:16]** beschränken ne okay dann setze ich

**[29:18]** klammern um e ob e ne dann ersetze ich

**[29:21]** mal ein großes e also die Variable e

**[29:24]** durch das kleine a auch das darf ich ne

**[29:27]** das andere auch schließlich das jetzt

**[29:30]** die ja die drittletzte Zeile ersetze ich

**[29:33]** die Operation durch das Plussymbol weil

**[29:36]** ich es kann ne und die zweite Operation

**[29:39]** durch das

**[29:41]** malsymbol und das kann ich noch ein paar

**[29:44]** mal weiter machen man erkennt diese

**[29:47]** diese Schritte damit die Folie aber

**[29:49]** nicht überläuft fassen wir mal die

**[29:51]** verbliebenen Schritte zusammen deswegen

**[29:53]** sehen Sie Pfeil nach rechts hoch Stern

**[29:55]** ne ist dann A+ Klammern mal A- ein

**[29:58]** Klammern durch doppelt geklammertes a ne

**[30:01]** das kann ich hier also durch weiteres

**[30:03]** erweitern der Variable e auch offenbar

**[30:09]** hinkriegen einfach nur so ein Beispiel

**[30:11]** aber jetzt erkennen sie auch so ein paar

**[30:12]** Strukturen z.B warum klappt das mit den

**[30:15]** Klammern ja immer wenn ich eine Klammer

**[30:17]** aufinzu hinzufügen möchte habe ich zwar

**[30:20]** eine Regel D anwenden kann die zwingt

**[30:23]** mich aber dazu auch eine geschlossene

**[30:25]** Klammer hinzuzufügen und die muss auch

**[30:28]** rechts davon sein also die muss dazu

**[30:32]** passen das ist ja also die Konstruktion

**[30:34]** durch dieses findentry place bekomme ich

**[30:36]** diese diese klammerhierarchien sauber

**[30:38]** hin und diese Hierarchien das kennen sie

**[30:41]** aus allen Programmiersprachen das müssen

**[30:43]** nicht unbedingt Klammern sein also die

**[30:45]** gibt's natürlich auch die runden die

**[30:46]** geschweiften und so weiter die praktisch

**[30:48]** immer paarweise auftauchen also z

**[30:51]** mestens meine Programmiersprachen Wüste

**[30:52]** ich auf ein noch nicht meine

**[30:54]** Ausnahme aber auch andere Strukturen

**[30:56]** sowas wie die begin und End hat man

**[30:58]** manchmal in

**[30:59]** Programmiersprachen also Kopf und Fuß

**[31:01]** von irgendeiner Deklaration oder so auch

**[31:04]** das kann ich dann so erzeugen ne dass es

**[31:06]** eine richtigen Reihenfolge ist dass das

**[31:08]** eine nur auftaucht wenn das andere auch

**[31:10]** da ist und so weiter und diese Vorübung

**[31:13]** dafür sind eben solche

**[31:15]** Klammern und das kriegen sie beim

**[31:17]** Automaten nicht hin da können sie zwar

**[31:20]** gucken ob erst geöffnete Klammern kommen

**[31:22]** und dann geschlossene

**[31:23]** Klammern aber das mit dem abzählen wird

**[31:26]** schon schwierig ne also kriegen keine

**[31:28]** Automaten hin der beliebige Anzahlen von

**[31:30]** Klammern verarbeiten kann dazu fehlt ihm

**[31:33]** auch das RAM ne also zwar diese Zustände

**[31:36]** aber also sie kriegen vielleicht ein

**[31:37]** Automaten hin der so bis 10 zählen kann

**[31:40]** ne und Zeh geöffnete Klammern noch

**[31:41]** verarbeiten kann aber dann nehmen sie

**[31:43]** halt ein Wort mit elf klammere Ebenen

**[31:44]** und dann versagt da dann merken sie okay

**[31:47]** das Spiel kann ich zwar beliebig treiben

**[31:49]** aber ich kann kein Automaten angeben der

**[31:51]** das immer hinkriegt ich habe das jetzt

**[31:53]** nur begründet das ist noch kein

**[31:55]** mathematischer Beweis äh aber dafür wäre

**[31:58]** diese GDI Vorlesung auch nicht geeignet

**[32:01]** dass wir alles noch

**[32:03]** durchbeweisen aber ich glaube man kriegt

**[32:04]** schon ganz gutes Gefühl dafür ne okay

**[32:06]** das mit den Klammern das geht hier sehr

**[32:08]** leicht und mit Automaten tatsächlich

**[32:11]** nicht ne also jedenfalls nicht in

**[32:13]** beliebiger Tiefe in der Praxis

**[32:16]** vielleicht kein großes Problem

**[32:17]** Taschenrechner meistens auch so eine

**[32:18]** maximale Anzahl von klammerebenen ja

**[32:21]** aber wir wollen natürlich in

**[32:23]** theoretischen Informatik allgemein sagen

**[32:25]** kann ich bestimmte Sprachen erzeugen

**[32:27]** oder nicht und jetzt haben sie

**[32:29]** zumindestens schon mal die Idee dass

**[32:31]** Grammatiken wirklich mehr

**[32:34]** können weil ich so ein bisschen gemein

**[32:36]** war habe ich hier einen Fehler

**[32:37]** untergebracht ich gebe aufen zu der ist

**[32:40]** aus Versehen mal passiert aber es ein

**[32:41]** sehr schöner didaktisch wertvoller

**[32:43]** Fehler deswegen habe ich ihn haben wir

**[32:45]** schon wei ich vor dre Jahren mal

**[32:46]** entdeckt auf einer ähnlichen Folie wo

**[32:48]** ich diesen Term auch hatte habe ich aber

**[32:50]** drin gelassen eine Regelanwendung ist

**[32:54]** falsch auch ganz gut wenn sie mitdenken

**[32:56]** und nicht immer alles

**[32:58]** glauben wer sieht das also hier ist

**[33:01]** immer diese doppelte Pfeil nach unten

**[33:03]** und einer Stelle habe ich eine Regel

**[33:05]** angewandt die es nicht

**[33:07]** gibt es ist jetzt ein verzeihbarer

**[33:09]** Fehler weil ich muss es umstellen nur

**[33:11]** dann schimmt's wieder also ich habe

**[33:13]** jetzt keinen wirklichen Widerspruch hier

**[33:15]** erzeugt also das Wort was am Ende

**[33:17]** erzeugt wird kann ich auch erzeugen

**[33:20]** trotzdem wer sieht die Stelle hab

**[33:23]** komisch dass hierim ein paar Minuten

**[33:24]** wieder Feedback anfängt wer sieht die

**[33:27]** Stelle wo ich ja geschummelt oder

**[33:31]** geschlurt

**[33:33]** habe kann ja mal passieren

**[33:37]** ja sagen Sie mal von oben die Zeile also

**[33:40]** oder welcher Pfeil ist es der erste der

**[33:42]** zweite

**[33:43]** dritte der zweite Pfeil genau sehr gut

**[33:48]** wir haben wir gesagt auch die Klammern

**[33:49]** ja jetzt verstehe ich auch das was Sie

**[33:51]** mitteilen wollten ich habe hier einfach

**[33:53]** Klammern drum gemacht was zwar Sinn

**[33:56]** ergibt bei Termen aber das war nicht der

**[33:58]** Punkt ich muss eine Regel finden ne ich

**[34:01]** darf nicht einfach mach Sachen machen

**[34:02]** die ich für sinnvoll erachte und es gibt

**[34:05]** keine Regel die aus e ob e ein

**[34:07]** geklammertes E ob e macht ich darf nur

**[34:11]** ein E Klammern aber nicht ein E ob e

**[34:13]** Klammern ich könnteich so eine Regel

**[34:15]** hinzufügen die wbe obsolet also das

**[34:17]** macht man da nicht also wenn macht man

**[34:19]** Regeln so minimal ne dass man sie

**[34:22]** verbessert auch das

**[34:24]** Verständnis es wäre nicht falsch

**[34:27]** überflüssige Regeln einzufügen wenn die

**[34:29]** nichts ändern aber sie können sich

**[34:31]** vorstellen dass man das nürlich

**[34:32]** vermeiden möchte das Regelwerk soll ja

**[34:34]** nicht irgendwie aufgeblasen sein genau

**[34:37]** und das hätte ich eben zuerst machen

**[34:38]** müssen ich hätte zuerst das E Klammern

**[34:40]** müssen und danach die Operation und das

**[34:43]** ersetzen durch kleines a und so weiter

**[34:45]** durchführen

**[34:46]** ne das kann man natürlich reparieren das

**[34:49]** machen sie auch eine Übungsaufgabe das

**[34:51]** will ich jetzt nicht direkt verraten das

**[34:54]** gucken wir uns noch mal an aber find ich

**[34:57]** sehr schönen Fehler

**[34:59]** ja wie gesagt das das Regelwerk muss ja

**[35:02]** für sich stehen und wir dürfen uns nicht

**[35:04]** blenden lassen von dem was wir als

**[35:06]** Sprache erzeugen wollen weil ein

**[35:09]** Computer wird später auch wörtlich

**[35:10]** nehmen wenn sie dann them erzeugen die

**[35:13]** er nicht nachvollziehen kann haben sie

**[35:14]** ein Syntaxfehler das habe ich aber

**[35:16]** natürlich auch kommentiert sie sehen es

**[35:18]** genau der Pfeil an der Stelle den ihre

**[35:19]** kommunatorin auch zurecht angemeckert

**[35:22]** hatte also hier hat sich der Fehler

**[35:24]** eingeschlichen das mit den Lam mann muss

**[35:27]** man irgendwie vorziehen und darüber

**[35:29]** können Sie dann wenn Sie die

**[35:30]** Übungsaufgaben bearbeiten mal in Ruhe

**[35:35]** nachdenken

**[35:36]** okay ein Beispiel noch auf der Folie und

**[35:39]** dann machen wir das noch mal in der

**[35:41]** Tafel genau so jetzt haben sie so eine

**[35:43]** typische formale Sprache die kennen Sie

**[35:45]** auch das ist eine reguläre Sprache dafür

**[35:47]** haben sie schon reguläre Ausdrücke

**[35:49]** Ausdrücke und endliche Automaten

**[35:51]** erstellt sogar nicht deterministische

**[35:53]** haben wir z mü be eine Variante dieser

**[35:56]** Sprache auch mal erstellt also a und BS

**[36:00]** erst die a dann die BS Anzahl beliebig

**[36:04]** allerdings nicht leer s sehen das

**[36:07]** Element n plus also mindestens ein a

**[36:09]** mindestens ein B habe

**[36:11]** ich wer jetzt noch so ein bisschen

**[36:13]** erstmal stolpert also es wäre gut wenn

**[36:16]** Sie die Sprache erstmal verstanden haben

**[36:17]** hier L1 also z.B

**[36:21]** ABB das ist Element von L1 oder jetzt

**[36:25]** nennen Sie weitere Beispiele nicht zu

**[36:26]** lang ich will nicht stundenlang

**[36:28]** schreiben weiteres Element dieser

**[36:30]** Sprache so ein bisschen Interaktion

**[36:33]** ja AAB meinen

**[36:36]** sie dürfen ja auch mehr a als B

**[36:42]** sein also die meisten haben eben genickt

**[36:45]** die ich so gesehen habe einer hat den

**[36:46]** Kopf geschüttelt ich will jetzt hier

**[36:47]** niemanden herausgreifen aber die

**[36:49]** Schwarmintelligenz spricht dafür ne also

**[36:51]** einzelne Menschen machen ja weniger

**[36:52]** Fehler als das war ein schlechtes

**[36:55]** Beispiel aber sagen wir mal die Mehrheit

**[36:56]** hat meist ist recht nicht immer aber

**[36:58]** diese Flüchtigkeitsfehler die kann man

**[37:00]** durch Schwarmintelligenz ganz gut

**[37:02]** rausfiltern das ist eigentlich immer

**[37:04]** eine Minderheit genau hier gibt's keine

**[37:06]** Bedingung das hatten wir manchmal in der

**[37:07]** Aufgabe deswegen haben das wohl welche

**[37:09]** verwechselt aber das ist

**[37:11]** erlaubt wie ist das mit 3

**[37:16]** A

**[37:20]** ja genau eine falsche Aussage kann ich

**[37:23]** aber schnell reparieren es gibt dieses

**[37:24]** Symbol auch durchgestrichen ach das ein

**[37:27]** bisschen hässlich geworden ein

**[37:28]** senkrechter Strich sorry stand schräg

**[37:30]** zur Tafel nicht Element

**[37:34]** von

**[37:38]** genau und wie ist mit meinem beliebten

**[37:40]** Gegenbeispiel aber ist das hier auch ein

**[37:43]** Gegenbeispiel oder ist das

**[37:45]** drin

**[37:46]** ja

**[37:49]** weil genau a vor den BS ich darf die

**[37:52]** nicht durcheinander mischen es reicht

**[37:53]** auch nicht wenn ein a vom ersten B ist

**[37:56]** anders gesagt wenn ich erstmal zu den BS

**[37:58]** gekommen bin muss ich aufhören ich kann

**[38:00]** kein gibt kein zurück mehr zu einem a

**[38:03]** oder zu meheren a okay jetzt haben wir

**[38:06]** die Sprache erstmal verstanden die ist

**[38:07]** ja höchst simpel einfach sortierte

**[38:09]** Wörter über ab also zeichenweise

**[38:12]** sortiert und nicht leer also mindestens

**[38:14]** ein a mindestens ein B ist jetzt gemeint

**[38:16]** mit nicht leer und das mache ich so aus

**[38:19]** S wird

**[38:20]** ab Konvention ich erinnere noch mal

**[38:23]** Großbuchstaben sind Variablen also aus S

**[38:25]** mache ich zwei Variablen ab da ist noch

**[38:28]** nicht so viel gewonnen aber man sieht

**[38:29]** schon die Struktur a okay das große a

**[38:31]** wird wahrscheinlich ne für die Kleinen a

**[38:33]** gleich stehen muss ich nicht so machen

**[38:35]** aber es natürlich sinnvoll das

**[38:37]** erleichtert den Menschen die Validierung

**[38:39]** an der Grammatik und da sehen sie das

**[38:41]** typische anwachsen das nennt man auch so

**[38:43]** so von links anwachsen lassen das ähnelt

**[38:46]** dieser Verarbeitung im endlichen

**[38:47]** Automaten wo ich das Wort ja auch so von

**[38:49]** links nach rechts durchgehe da gibt's

**[38:51]** hier

**[38:52]** offenbar eine Möglichkeit das zu

**[38:54]** übersetzen ne in die Richtung geht es

**[38:57]** auch in der rückrichtung leider nicht

**[38:59]** deswegen sind Grammatiken ja auch

**[39:01]** mächtiger ne aber a a kann ich also

**[39:03]** großa kann ich eben machen klein a oder

**[39:05]** klein a groß

**[39:06]** a so habe ich mindestens ein A oder ich

**[39:10]** fange an das

**[39:11]** aufzupumpen und dasselbe mit dem BS

**[39:13]** mindestens ein B ja oder ich lass die

**[39:15]** Variable drin und kann das auch hier

**[39:18]** aufpumpen dann kann ich sowohl die A als

**[39:20]** auch die BS aufpumpen ich könnte das

**[39:22]** sogar abwechselnd machen

**[39:25]** irgendwie aber auch egal wie ich es

**[39:27]** mache egal in welcher Reihenfolge ich

**[39:29]** die Regeln immer wieder anwende die a

**[39:31]** stehen links und die B stehen

**[39:34]** rechts jetzt fehlt ja allerdings das

**[39:36]** Epsilon ist das denn richtig oder habe

**[39:39]** ich hier auch ein Fehler drin gelassen

**[39:40]** was meinen Sie ich habe jetzt hier nicht

**[39:42]** so eine Regel wie aus A wird Epsilon

**[39:44]** oder aus irgendwas anderem wird EPS kann

**[39:47]** ich die wirklich

**[39:49]** weglassen ja ja mit dem B oder mit dem a

**[39:53]** beendet wird steht ja a oder a

**[40:00]** ja genau ich fass mal kurz zusammen oder

**[40:03]** jetzt meinen Worten zusammen ich brauche

**[40:05]** es nicht ne weil ich kann jeweils die

**[40:07]** Variable eliminieren durch ein kleines a

**[40:09]** oder ein kleines B und dann bin ich am

**[40:11]** Ende also im positiven Sinne dann habe

**[40:14]** ich das Wort D stehen was ich erzeugen

**[40:15]** will z.B

**[40:17]** ABB und 3 A kann ich eben nicht erzeugen

**[40:20]** weil ich habe das große B und es gibt ja

**[40:23]** eben keine Regel dass A dem großen B ein

**[40:25]** S wird das heißt ich muss das kleine B

**[40:27]** nehmen mindestens einmal deswegen kann

**[40:30]** ich das Wort auch nicht erzeugen und das

**[40:32]** ist ja auch gut so definiert wurde die

**[40:34]** Sprache auch so dass die nicht aus

**[40:36]** Wörtern besteht die nicht mindestens

**[40:38]** beide Buchstaben enthalten gut und

**[40:41]** Beispiel sehen Sie noch wie ich ABB

**[40:43]** erzeugen

**[40:45]** kann das haben sie glaube ich verstanden

**[40:47]** okay das wollen wir jetzt mal anwenden

**[40:49]** jetzt wissen Sie wie es geht jetzt

**[40:50]** nehmen wir mal ein bisschen

**[40:51]** praktischeres Beispiel da können wir

**[40:52]** auch schön die Schwarmintelligenz

**[40:54]** verwenden einen schönen Nummer Plan und

**[40:57]** zwar nehmen wir mal die KFZ

**[41:01]** nummernchilder also startvariable nennen

**[41:03]** wir jetzt hier mal KFZ ich schreib das

**[41:06]** mal einfach so ja denken und sprechen

**[41:09]** erst das K

**[41:14]** KFZ wer sich jetzt wundert

**[41:17]** kommt das S her meinetwegen ma ich erst

**[41:18]** eine Regel das S wird variablentausch ne

**[41:24]** KFZ ist nicht unbedingt

**[41:26]** andererseits sieht man sofort okay ich

**[41:28]** muss die Variable tauschen und jetzt

**[41:30]** habe ich hier sowas was mit KFZ

**[41:33]** beginnt wie sieht denn so Nummernschild

**[41:35]** aus haben Sie mal ein Beispiel sie

**[41:36]** können Ihr Nummernschild sagen oder wenn

**[41:39]** i das jetzt privacymäßig zu gefährlich

**[41:41]** erscheint V 100 Leuten die Nummernschild

**[41:43]** zu verraten können sich eins ausdenken

**[41:45]** aber W ein Beispiel für ein KFZ

**[41:47]** Nummernschild

**[41:51]** ja ja nenn erstmal nur Beispiel nicht

**[41:54]** gleich die

**[41:55]** syntaxbeschreibung

**[41:57]** Mo

**[42:00]** K ich mach das mal mit dem Strich der

**[42:02]** wird bei digitalen Eingaben oft

**[42:04]** verwendet also früher hat man sogar

**[42:06]** mitdiktiert mokk was ist das kreiswesel

**[42:09]** oder m oder hat echt m hat eiges nor mal

**[42:12]** ein Schild ja cool hätte ich Dir nicht

**[42:16]** zugetraut und da fehlen noch zahlen was

**[42:18]** sagten sie 1 2 3 oder so

**[42:21]** ne zu spät genau also das wä jetzt ein

**[42:24]** Beispiel ne also nicht alle

**[42:26]** Nummernschilder sehen so aus jetzt für

**[42:28]** diejenigen die noch nichts hatten in der

**[42:30]** Hinsicht keine Kenntnisse zum Autofahren

**[42:32]** ich glaube die kann man aber hier

**[42:34]** wirklich an einer Hand abzählen wenn

**[42:36]** überhaupt okay das muss das irgendwie

**[42:40]** klar ne ich habe hier ein ich habe es

**[42:43]** noch mal nachgeguckt dafür gibt's echt

**[42:44]** ein Fachwort ich glaub das nennt sich

**[42:47]** Unterscheidungszeichen oder unter und

**[42:50]** das hier ist

**[42:52]** dann Nummern Nummernblock oder also

**[42:54]** jedenfalls komischerweise Buchstaben

**[42:56]** gehören auch zu dem was dann irgendwie

**[42:57]** Nummern heißt aber ist egal wir müssen

**[43:00]** jetzt auch nicht amtliche Bezeichnung

**[43:01]** dafür kennen die jetzt irgendwie schon

**[43:03]** vorm Zweiten Weltkrieg mal eingeführt

**[43:05]** worden sind jetzt ist alles

**[43:07]** digital wir werden es wohl nicht genau

**[43:09]** hinkriegen wissen ja auch nicht welche

**[43:10]** Nummernschilder schon vergeben sind und

**[43:12]** keiner kennt glaube ich alle deutschen

**[43:14]** Landkreise und Städte mit ihren

**[43:16]** Abkürzungen auswendig und wenn es jemand

**[43:18]** auswendig kennt kanine lustige

**[43:21]** Partyspiele machen aber es wird auch

**[43:23]** irgendwann langweilig kann ich sagen ne

**[43:26]** ähm aber wir können so eine Obermenge

**[43:28]** schon mal machen

**[43:29]** genau

**[43:32]** okay jetzt haben wir diese drei

**[43:34]** Bestandteile mit dem Strich da helfe ich

**[43:36]** mal wir nennen das erste Mal K für Kreis

**[43:41]** ne dann kommt ein Strich den können wir

**[43:43]** schon mal schreiben und dann kommt

**[43:46]** dieser unterscheider nennen wir mal u

**[43:49]** warum

**[43:50]** nicht und dann noch äh die Zahlen äh

**[43:56]** mgen Z lieber für Ziffern n für Nummer

**[43:59]** oder so ja ne mal n für Nummer so also

**[44:02]** ich hab jetzt nch drei Variablen ersetzt

**[44:04]** damit wir diese drei Blöcke einzeln uns

**[44:06]** überlegen können das war jetzt noch

**[44:08]** meine Arbeit das jetzt auch nichts

**[44:10]** offizielles also ist jetzt so ein

**[44:11]** bisschen aus dem Dialog entstanden und

**[44:13]** im Zweifel machen wir eben eine

**[44:15]** Obermenge okay kümmer kümmern wir uns

**[44:17]** erstmal um Kreise kreisfreie Städte

**[44:20]** Großstädte und so mal aufpassen wen man

**[44:22]** da beleidigt wenn man da irgendwie eine

**[44:23]** Kategorie

**[44:24]** fallen lässt tatsächlich wurde es ja

**[44:26]** noch mal liberalisiert also es gab eine

**[44:28]** größere Menge in Deutschland die hat

**[44:30]** sich wahnsinnig darüber gefreut dass sie

**[44:32]** jetzt sowas wie watat für Bochum

**[44:34]** Wattenscheid wieder verwenden können

**[44:36]** weil die mussten jahrelang Jahrzehnte

**[44:38]** lang Bochum nehmen und jetzt war wieder

**[44:39]** wattenschid erlaubt und das hat manchen

**[44:42]** wirklich so einen inneren

**[44:43]** Bundesparteitag beschert oder so ne und

**[44:46]** warum nicht ne also wenn die Politik

**[44:48]** Menschen glücklich machen kann mit einem

**[44:50]** watat ein

**[44:52]** nummernchild warum nicht

**[44:54]** okay muss mal ernst nehmen ne also

**[44:57]** Volkes Wille was wird jetzt aus diesem

**[45:01]** K wie sieht den das aus also

**[45:06]** kann das einer erstmal so verbal

**[45:08]** beschreiben ja ist mindestens ein

**[45:12]** Buchstabe da um kreiszugen mindestens

**[45:15]** ein Buchstabe wir sammeln mal okay wie

**[45:17]** viel denn maximal ja 3 ein bis 3 ist das

**[45:22]** Konsens geht auch zwei ja haben wir

**[45:26]** schon Beispiel ja genau das übrigens

**[45:29]** Codierung haben wir jetzt noch nicht

**[45:30]** gemacht das kommt ein spätere Vorlesung

**[45:32]** hier auch so ein Prinzip die größer die

**[45:34]** Stadt desto kleiner ist dieser Teil den

**[45:36]** wir jetzt mit K bezeichnet haben ne das

**[45:39]** macht auch Sinn ne also häufig

**[45:42]** vorkommende Dinge kleines codwort also

**[45:45]** selten vorkommende Dinge großes codwort

**[45:47]** deswegen haben großstätdte ein Zeichen

**[45:50]** in der Regel es gibt natürlich hier

**[45:52]** Ausnahmen zum einen gibt's eben keine

**[45:54]** Stadt die mit Y anfängt dann hat sich

**[45:56]** das die Bundeswehr gekrallt ne und dann

**[45:58]** gibt SAS wie hanselstadt Hamburg oder ne

**[46:00]** also solche haha also Ausnahmen die halt

**[46:04]** irgendwie auch historisch wichtig waren

**[46:05]** sonst haben die nämlich ein schlechtes

**[46:06]** Gefühl wenn die ihr zweites h da nicht

**[46:08]** bekommen hätten ja okay drei Buchstaben

**[46:12]** die können wir mal ja B haben wir noch

**[46:14]** nicht gemacht nennen wir mal ein

**[46:16]** Buchstabe oder zwei

**[46:20]** Buchstaben oder drei

**[46:24]** Buchstaben

**[46:28]** okay dann machen wir das direkt mal mit

**[46:30]** den

**[46:32]** Buchstaben welche sind das denn ja

**[46:36]** Latein griechisch

**[46:38]** kurorillisch japanisch chinesisch was

**[46:40]** haben wir da so ja lateinis Alphabet

**[46:44]** mitlauten oh mit Umlauten große oder

**[46:46]** kleine alles groß alles groß das jetzt

**[46:49]** ein bisschen blöd weil ich sonst immer

**[46:51]** sage ne Großbuchstaben sind

**[46:53]** ja ma ich es mit äh mit dieser

**[46:59]** Konvention gerade beim a das besonders

**[47:02]** das ist jetzt doppelt doof

**[47:03]** sorry wie sie merken habe ich die Übung

**[47:05]** jetzt noch nicht irgendwie

**[47:07]** vorgeschrieben aber ich glaube wenn ich

**[47:09]** jetzt weiterschreibe wird's klar ne das

**[47:10]** sind einzelne

**[47:12]** characterter die meisten

**[47:14]** Programmiersprachen kennen das dass das

**[47:16]** jetzt so ein bisschen wie ein aussieht

**[47:18]** ist natürlich blöd aber ich kann ja

**[47:20]** gleich noch

**[47:22]** mal deutlich machen und

**[47:26]** ich schreib jetzt nicht hier alle wie

**[47:28]** viel sind eigentlich lateinische

**[47:29]** Buchstaben ohne

**[47:31]** Umlaute sagen sie weiß keiner ja genau

**[47:35]** 26 so die übliche

**[47:37]** Zählung tatsächlich die alten Römer

**[47:40]** hatten nicht so viele die konnten un

**[47:42]** nicht unterscheiden ich weiß gar nicht

**[47:43]** warum wahrscheinlich weil man eine Runde

**[47:44]** un nicht so gut meißeln kann oder so die

**[47:47]** hatten noch andere

**[47:49]** Herausforderung

**[47:51]** Z genau bisschen schöner mal machen hier

**[47:55]** ja jetzt nehmen wir noch die Umlaute wie

**[47:57]** viele sind das gibt's auch SZ was meinen

**[48:00]** sie ja

**[48:03]** die es gibt kein SZ auf der linken

**[48:06]** Seite gibt ja Städte die so ein SZ

**[48:09]** haben Gießen z.bpiel aber gut das jetzt

**[48:15]** GI was wird klein

**[48:20]** geschrieben ich glaub

**[48:22]** das das sieht so aus aber das das hat

**[48:24]** eher was mit der maschinenerkennbarkeit

**[48:26]** zu tun in der Eindeutigkeit das übrigens

**[48:28]** also da kann man eine ganze Vorlesung

**[48:30]** drüber halten wie diese Zeichen auf den

**[48:32]** Nummernschildern aussehen da brauchen

**[48:33]** sie nur wenige Prozent eines Symbols und

**[48:36]** können den Rest rekonstruieren das ist

**[48:38]** so ein extra Fond sozusagen dafür

**[48:41]** hergestellt worden dass sie auch ein

**[48:43]** maximal verschmutztes Nummernschild noch

**[48:45]** dekodieren können das istich auch eine

**[48:48]** informatische Fragestellung aber wir

**[48:49]** können nicht alles auf einmal

**[48:51]** behandeln aber gedachtermaß ist

**[48:54]** tatsächlich schon großer Buch auch wenn

**[48:56]** der sehr klein aussieht haben sie recht

**[48:57]** ne mit diesen Punkten so ich stell das

**[49:00]** mal so da aber den Font wollte ich jetzt

**[49:03]** hier nicht weiter thematisieren

**[49:05]** also und

**[49:08]** schreibe jetzt mal ein bisschen

**[49:09]** unnatürlich groß damit das auch die

**[49:12]** Kollegen der letzten Reihe erkennen

**[49:14]** können

**[49:19]** Ö

**[49:22]** so ja halbwegs gerade ich habe keine

**[49:25]** Wasserwage und keine Hilfslinien

**[49:27]** deswegen wird man manchmal so schief

**[49:28]** genau A bis Z öö also wären das dann 29

**[49:32]** verschiedene Zeichen hat da schon jemand

**[49:34]** irgendwie ein Widerspruch vielleicht ist

**[49:36]** ihm doch eine Stadt mit S eingefallen

**[49:38]** oder mit dänischem Ö oder irgendwie

**[49:42]** sowas okay ja aber jetzt nicht alles

**[49:44]** immer googelenn und Vorlesen ne

**[49:46]** versuchen wir mal Schwarmintelligenz und

**[49:48]** ich die Hälfte von ih hat der locker

**[49:49]** Führerschein wahrscheinlich sogar mehr

**[49:51]** und sie sehen ja solche Nummernschilder

**[49:53]** als Vater weiß ich das man mit Kindern

**[49:55]** auf der der Autobahn gerne dieses Spiel

**[49:56]** macht also nicht gerne aber damit die

**[49:58]** nicht quengeln so ah guck mal Nummer

**[50:01]** Schild wo die wohl herkommen sag mal

**[50:04]** ne dauert ein bisschen immer bis zur

**[50:06]** nächsten Raststätte okay jetzt haben wir

**[50:09]** also den Teil links vom Strich ne also

**[50:11]** das hier ist ich mach's mal ganz

**[50:13]** deutlich

**[50:14]** hier so da ist das Minus gemeint als

**[50:18]** character

**[50:19]** ne weiß gar nicht das so hilfreich war

**[50:21]** jetzt habe ich mal damit angefangen gut

**[50:24]** jetzt haben wir noch diese unter

**[50:25]** cheidungsbuchstaben und die Nummern wie

**[50:28]** viele Buchstaben gibt's

**[50:33]** denn also sie haben ein Beispiel mit

**[50:36]** zweien sind das immer zwei können das

**[50:38]** mehr können das weniger sein einfach so

**[50:41]** ihre Lebenserfahrung ist jetzt auch

**[50:42]** nicht schlimm wenn sie was Falsches

**[50:44]** sagen oder so ja einer oder zwei einer

**[50:47]** oder zwei oder gibt's auch drei viicht

**[50:51]** gibt's ja einlich im Raum hat jemand

**[50:52]** drei Buchstaben nach dem gedachten minus

**[50:54]** also nach diesem Abstand

**[50:56]** nee aber einer gibt's ja so bei

**[50:58]** Motorräder macht man auch oft nur einen

**[51:00]** ne weil da so wenig Platz ist und jetzt

**[51:03]** nehmen wir mal da für L für letter oder

**[51:05]** so ein L oder 2

**[51:09]** l oder kann ich hier auch das B nehmen

**[51:11]** ist ist derselbe

**[51:13]** Zeichenvorrat oh jetzt jetzt s ich

**[51:16]** tatsächlich wieder sowas wie manche

**[51:17]** nickt manche schüttelt den Kopf mal kurz

**[51:19]** überlegen sind das auch die lateinischen

**[51:21]** Buchstaben auf der rechten

**[51:24]** Seite soweit klar können Umlaute

**[51:27]** Vorkommen auf der rechten Seite was

**[51:29]** meinen Sie sie meinen

**[51:32]** nein kennt do keiner ein Beispiel genau

**[51:36]** so ist es glaube ich auch also ich bin

**[51:38]** da so ein bisschen vorsichtig weil

**[51:39]** tatsächlich wird daran geschraubt ich

**[51:41]** habe jetzt auch gelesen glaube ich

**[51:42]** letzten Monat od diesen Monat jetzt kann

**[51:44]** man München auch MOC schreiben statt m

**[51:47]** ich weiß gar nicht in welchen Fällen ob

**[51:48]** den die Zahlen ausgegangen sind aber es

**[51:50]** gibt da immer wieder so Änderungen die

**[51:52]** die fast niemand weiß die Leute in

**[51:54]** München wissen das wahrscheinlich ne ich

**[51:56]** war da höchst überrascht okay also eins

**[51:58]** oder zwei Zeichen und dort tatsächlich

**[52:02]** nur das Alphabet ja jetzt habe ich

**[52:04]** angefangen mus wieder so machen

**[52:06]** a also gemeint ist jetzt nicht das L

**[52:09]** sondern wieder character oder

**[52:13]** B

**[52:15]** oder so

**[52:17]** weiter bis Z das Z einheitlich

**[52:21]** so

**[52:23]** okay wie wie viele Zahlen gibt's

**[52:31]** denn die Zahlen haben wir mit n

**[52:34]** angefangen jetzt können wir sagen aus n

**[52:36]** wird Ziffern also es gibt offenbar ein

**[52:39]** Beispiel mit drei Ziffern ich frag

**[52:40]** wieder ganz naiv sind immer drei wer

**[52:44]** sagt direkt von bis

**[52:45]** ja ein bis

**[52:48]** 4 Konsens okay dann brauchen wir das

**[52:51]** jetzt auch nicht überdiskutieren eine

**[52:53]** Ziffer oder zwei

**[52:57]** oder

**[52:59]** 3 oder

**[53:04]** 4 dann 0 bis

**[53:07]** 9 auch am

**[53:10]** Anfang ah jetzt merke ich also eben dann

**[53:14]** am Anfang gibt's denn sowas auch wie

**[53:18]** 023 die führende Null haben schon genug

**[53:21]** eingeholt wie ist es denn jetzten

**[53:23]** Beispiel kann ich das

**[53:25]** 007 wenn ich irgendwie keine Ahnung CSI

**[53:29]** mer oder

**[53:30]** so

**[53:32]** ja er sagt nein kennt jemand

**[53:36]** Gegenbeispiel

**[53:40]** ja

**[53:42]** [Musik]

**[53:45]** aha ganz viele Verwaltungs also

**[53:47]** angehende verwaltungsinformatiker innen

**[53:50]** hier also nach meinem besten Wissen

**[53:52]** gibt's eine Regel das ist verboten aber

**[53:55]** wie gesagt vielleicht hat s jetzt auch

**[53:56]** mal geändert wir haben gewisse

**[53:58]** nummernknappheit manchmal dann gibt es

**[54:00]** auch Erleichterungen ne gut wir bleiben

**[54:03]** mal bei meinem Wissen wenn jetzt keiner

**[54:04]** direkt den Paragrafen mir nennt der das

**[54:06]** ändert zum nächsten Ersten oder so also

**[54:09]** das wäre verboten das wäre so

**[54:13]** Gegenbeispiel so 1 2

**[54:16]** 3 ja was mache ich jetzt ja das vom

**[54:21]** ersten Beispiel dass man

**[54:24]** erstehen

**[54:29]** wir können das erste ja z STR

**[54:33]** nennen jetzt ein bisschen doof weil

**[54:35]** jetzt habe ich mit diesen Strich ein

**[54:36]** bisschen viel gemacht auf der Tafel aber

**[54:38]** haben wir auf Mathematik ne zZ und Z ist

**[54:41]** jetzt

**[54:43]** ohne also z ist jetzt die ull nicht eben

**[54:48]** also die 1 oder die 2 oder die 3 oder so

**[54:52]** weiter die ne und Z ist dann jetzt kann

**[54:58]** ich sogar abkürzen sagen ist z STR oder

**[54:59]** Null aber das wä jetzt didaktisch unklug

**[55:03]** auch nicht gerade elegant machen wir so

**[55:06]** okay es beginnt also mit 1 bis 9 es kann

**[55:10]** weitergehen mit 0 bis 9 insgesamt bis zu

**[55:14]** vier Ziffern wurden jetzt hier

**[55:16]** aufgerufen insgesamt haben wir natürlich

**[55:18]** eine Obermenge wie schon gesagt nicht

**[55:20]** alle alle Buchstabenfolgen gibt es als

**[55:23]** Kreis oder Stadt ne und wie yk zu x

**[55:26]** gibt's doch auch was denn das ist ist

**[55:28]** auch Bundeswehr oder irgendwie NATO oder

**[55:30]** keine Ahnung ich glaube das habe ich

**[55:32]** auch bei Militärfahrzeugen

**[55:35]** gesehen ja manchmal so andere Ausnahmen

**[55:38]** es gibt noch ein zwei berühmte Ausnahmen

**[55:40]** die können wir vielleicht noch mal

**[55:41]** nennen da sind sie wieder bei

**[55:42]** partywissen

**[55:46]** ja

**[55:48]** diplomatenfahrzeug diplomatenfahrzeuge

**[55:50]** haben eine

**[55:53]** Null ja mit berühmter Ausnahme wie

**[55:57]** heißen was ist denn der berühmteste

**[55:59]** Diplomat im weitesten Sinne in

**[56:00]** Deutschland der der auch die Botschafter

**[56:03]** er

**[56:05]** nennt ich habe es irgendwo gehört

**[56:08]** Präsident genau der tsächlich 01 das

**[56:10]** finde ich auch ziemlich cool dass die

**[56:12]** wirk Informatiker am Werk oder so ne

**[56:15]** also die Nummer eins in der Informatik

**[56:17]** bekommt natürlich die Null also wir

**[56:19]** zählen ja am Zweifel ab der Null also

**[56:21]** der Bundespräsident hat wenn sich da

**[56:23]** jetzt nicht was geändert hat

**[56:25]** 01 der hat auch so viel Begleitung die

**[56:28]** müssen das nicht aus Sicherheitsgründen

**[56:29]** ändern also wenn man sieht ja sofort da

**[56:31]** fährt der Bundespräsident weil unser

**[56:33]** eins wird ja nicht von 20

**[56:35]** Polizeimotorrädern begleitet also

**[56:37]** höchstens verfolgt oder so aber nicht

**[56:40]** nicht wirklich begleitet und das geht

**[56:42]** glaube ich so weiter ist es nicht 02 der

**[56:44]** Kanzler oder

**[56:45]** so mein es gibt jedenfalls und 11 gibt's

**[56:48]** auch das ist glaube ich

**[56:50]** Bundestagspräsidentin oder so und ja das

**[56:53]** sind so paar Sondernummer ne das können

**[56:56]** wir aber relativ einfach hier noch genau

**[56:59]** das können wir uns ja mal kurz zur

**[57:00]** Aufgabe machen diese

**[57:04]** Ausnahmen ach so genau bevor wir dazu

**[57:07]** kommen es gibt noch eine andere wichtige

**[57:09]** Ausnahme

**[57:12]** ja ach soo das mit dem E am Ende oder h

**[57:15]** oder so da kann ich aber schon mal

**[57:16]** Abwinken die gibt's nur einmal eine

**[57:18]** Datenbank das weiß ich zufällig weil ich

**[57:21]** ein Elektrofahrzeug habe ich wollte

**[57:23]** extra eine Firma Nürnberg anmelden weil

**[57:26]** ich hätte gern gehabt äh dieses

**[57:31]** Nummernschild einfach so eine

**[57:32]** fanbeziehung aber es war schon weg es

**[57:35]** war zwar ohne e weg aber dann bekommt

**[57:37]** man es auch nicht mit E das gibt's nur

**[57:40]** einmal die Eltern werden es vielleicht

**[57:42]** erkennen also ansonsten ist das wie

**[57:45]** gesagt wir lassen mal das mit dem E und

**[57:47]** dem H Weg einfach äh weil ich will das

**[57:50]** Beispiel nicht zu sehr aufpumpen aber

**[57:52]** sie haben natürlich Recht das wä eine

**[57:53]** Ausnahme ne ich meinte tslich das Schema

**[57:55]** wie hier es gibt eine Ausnahme in jeder

**[57:57]** Stadt und Kreis und kreisfreistadt und

**[57:59]** so weiter

**[58:05]** ja genau für Behördenfahrzeuge also dann

**[58:08]** gibt's auch sowas wie ist Wesel nicht

**[58:10]** wes oder

**[58:12]** so das geht auch und das ist dann die

**[58:16]** Müllabfuhr oder die Feuerwehr oder

**[58:19]** typische Fahrzeuge der öffentlichen Hand

**[58:21]** und oft kriegt der Bürgermeister auch

**[58:23]** die die ein oder so ich weiß nicht ob

**[58:25]** das jetzt hier so ist und in dem Fall

**[58:26]** der der Landrat

**[58:29]** äh kann man sagen dann schnappt er sich

**[58:31]** ist sozusagen der kleine Bundespräsident

**[58:33]** von Wesel oder so kriegt da auch die

**[58:35]** erste Nummer und das geht irgendwie

**[58:37]** nicht mit der Null soweit ich weiß aber

**[58:40]** ja das muss aber noch wissen das sehen

**[58:42]** Sie auch bei Polizei ne da ist dann oft

**[58:44]** also entweder das wie ist das eigentlich

**[58:47]** entweder die Hauptstadt des Bundeslandes

**[58:48]** oder ich glaube un steh ein NRW Strich

**[58:50]** ne genau das ist unterschiedlich von

**[58:52]** Land zu Land okay

**[58:55]** also das müssen wir noch unterbringen

**[58:57]** wie kann ich das denn hier patchen dass

**[59:00]** jetzt auch hier der Landrat und die

**[59:01]** müllabfuh ihre Nummernschilder bekommen

**[59:04]** wo muss ich da eine Änderung

**[59:07]** machen

**[59:17]** ja das wä eine Möglichkeit ja also oben

**[59:22]** einfach K n ich überlege gerade ob es

**[59:25]** noch eine schönere gibt es gibt eine

**[59:28]** andere Möglichkeit da muss die Tafel

**[59:29]** nicht verschieben

**[59:32]** ja

**[59:34]** genau das leere Wort meinen sie ne genau

**[59:38]** das kann ich machen beide Antworten

**[59:40]** waren richtig ne nicht dass jetzt jemand

**[59:41]** denkt der hat das falsch gesagt oder so

**[59:44]** aber jetzt komme ich auch dran Tafel

**[59:47]** schon hochgeschoben habe ja genau also

**[59:49]** kann auch verschwinden und jetzt haben

**[59:51]** wir den landrad das Kreises Wesel oder

**[59:54]** Landrat ich weiß gerade gar nicht vorher

**[59:56]** war es ein Landrat bei der Öffnung der

**[59:57]** Hochschule war der Landrat da das weiß

**[59:59]** ich noch kann mich noch an Details Seer

**[01:00:02]** Rede erinnern aber das ist jetzt keine

**[01:00:04]** Geschichte für aufgezeichnete Vorlesung

**[01:00:07]** so genau also habe ich dann Ziffern und

**[01:00:09]** Buchstaben und

**[01:00:12]** ähm ja den Bundespräsidenten und das

**[01:00:16]** vielleicht dann einfacher wenn es da eh

**[01:00:18]** nur so eine Handvoll Ausnahmen gibt

**[01:00:20]** können wir mal direkt

**[01:00:23]** reinschreiben K son können wir sagen

**[01:00:28]** oder

**[01:00:30]** Bundespräsident

**[01:00:32]** oder Kanzler ne und wenn es da jetzt ich

**[01:00:35]** glaube das geht nur bis Außenministerin

**[01:00:37]** und noch ihr Staatssekretär oder so kann

**[01:00:41]** man die direkt reinschreiben ansonsten

**[01:00:42]** müss man die Liste machen dies

**[01:00:44]** Diplomaten

**[01:00:46]** genau so haben wir jetzt eine ziemlich

**[01:00:49]** vollständige Obermenge ne wie gesagt bis

**[01:00:52]** auf diese Freak Ausnahmen wo einzelne

**[01:00:53]** Ämter eben eben so ein Nummernschild

**[01:00:55]** bekommen

**[01:00:56]** haben sie wissen vielleicht manche

**[01:00:59]** Buchstaben sind auch verboten worden und

**[01:01:00]** manche Kombination z.B diese Nazi

**[01:01:02]** Buchstaben Abkürzungen so wie SA und SS

**[01:01:05]** die kann man z.B nicht

**[01:01:06]** nehmen jfalls nicht ein NRW ich mit

**[01:01:09]** Sachsen oder bayernn ist aber ich glaube

**[01:01:11]** selbst da ist das nicht erlaubt ja

**[01:01:15]** genau also kann man so ein

**[01:01:17]** Wunschkennzeichen noch angeben das

**[01:01:19]** machen ja auch viele bezahlen sogar Geld

**[01:01:20]** dafür okay wenn ich das bekommen hätte

**[01:01:22]** ich vielleicht auch Geld dafür bezahlt

**[01:01:24]** sogar viel Geld aber

**[01:01:27]** ja dann sind aber wie gesagt manche

**[01:01:29]** Abkürzungen verboten weil man irgendwie

**[01:01:31]** Sorge hat ich glaube auch dieses mit 81

**[01:01:33]** 88 das ist ja auch so eine codeartige

**[01:01:37]** Abkürzung von Neonazis damit die sich

**[01:01:39]** damit nicht schmücken können hat man

**[01:01:41]** eben manche Kombinationen verboten alle

**[01:01:44]** kenne ich aber auch nicht wahrscheinlich

**[01:01:46]** andere verbotene Organisationen die so

**[01:01:48]** eine typische Abkürzung haben auch also

**[01:01:50]** wahrscheinlich sowas wie wie KKK oder

**[01:01:52]** nehme ich auch an aber das wissen

**[01:01:54]** vielleicht die arbeitet jemand in der

**[01:01:55]** Straßenverkehrsbehörde und weiß es genau

**[01:01:57]** okay die Person hat jetzt aber keine

**[01:01:59]** Lust das alles aufzuzählen oder so ja da

**[01:02:02]** gibt's jedenfalls solche Regeln und ein

**[01:02:04]** längeres Dokument wo das alles drin

**[01:02:06]** steht ja okay wir können also die KFZ

**[01:02:10]** nummernzeichen tatsächlich in so eine

**[01:02:12]** Grammatik packen ne und dann können wir

**[01:02:14]** das mit einer Maschine auch auswerten ne

**[01:02:16]** und wenn sie dann was ich auf der

**[01:02:17]** Webseite so geht ja tatsächlich ne also

**[01:02:19]** man gibt sein Wunschkennzeichen ein

**[01:02:22]** bezahlt Geld ich weiß gar man der

**[01:02:25]** Webseite oder später das weiß ich jetzt

**[01:02:26]** schon nicht mehr ist zu lange her

**[01:02:28]** jedenfalls dann geht dieses dieses

**[01:02:31]** Regelwerk los und dann sagt man ihn das

**[01:02:33]** ist nicht möglich ne gibt auch Leute die

**[01:02:35]** die hätten dann vielleicht ger fünf

**[01:02:37]** Zeichen oder fünf Ziffern oder

**[01:02:39]** so und auch das muss man natürlich dann

**[01:02:42]** ablehnen das geht da

**[01:02:44]** nicht okay das jetzt eine mögliche

**[01:02:49]** Anwendung jetzt hier noch mal ein kurzes

**[01:02:51]** akademisches Beispiel weil wir können

**[01:02:53]** nicht jedes Mal Viertelstunde schon

**[01:02:54]** diskutieren aber das war wie gesagt so

**[01:02:56]** ein richtiges reallif Beispiel was sogar

**[01:02:58]** Sinn macht jetzt hier noch mal a und BS

**[01:03:01]** aber im Gegensatz zu L1 was wir vorher

**[01:03:03]** hatten haben wir jetzt gleich viele A's

**[01:03:06]** und BS ne also das ist das was der

**[01:03:09]** Automat nicht kann ne zählen also

**[01:03:12]** jedenfalls kann er nur so viel zählen

**[01:03:14]** wie er Zustände hat danach ist er durch

**[01:03:16]** mit einer Grammatik geht das egal ob es

**[01:03:19]** jetzt 10 oder 1000 as sind ne Hauptsache

**[01:03:23]** sind gleich viele a BS jetzt ist hier in

**[01:03:25]** dem Beispiel auch gefordert das leere

**[01:03:27]** Wort ist nicht gemeint also mindestens

**[01:03:29]** ab und dann eben

**[01:03:31]** aabb 3AS 3bs und so weiter unendlich

**[01:03:35]** groß das geht mit zwei Regeln die könnt

**[01:03:38]** ich sogar in eine Zeile schreiben ne

**[01:03:39]** also aus S wird ab oder das S wird

**[01:03:43]** ASB das nennt man auch dieses aufpumpen

**[01:03:46]** in der Mitte dann wachsen von links a

**[01:03:49]** und von rechts BS aber es ist immer

**[01:03:50]** Sorten rein ne also die geraten nicht

**[01:03:53]** durcheinander

**[01:03:56]** und fertig bin ich frage dazu gerne ja

**[01:04:00]** kann man bei der dritten Zeile dieses S

**[01:04:04]** in der Mitte ASB kann man das nicht auch

**[01:04:06]** vor das a setzen deutlich zu

**[01:04:09]** machen na

**[01:04:12]** ja schreib das mal an das ist eine gute

**[01:04:16]** Frage ich kann sagen die Antwort ist

**[01:04:18]** schon mal nein dann kann ich mal

**[01:04:20]** nachdenken sie

**[01:04:23]** meinten

**[01:04:24]** das hier ja also das ist durchaus eine

**[01:04:29]** Grammatik aber die Sprache ist eine

**[01:04:32]** andere kann man jemand ein Wort nennen

**[01:04:35]** was diese Grammatik erzeugt und diese

**[01:04:37]** nicht ja die Sprache K jetzt ab Erze

**[01:04:43]** genau oder ich mach mal ich habe gerade

**[01:04:46]** Spaß dran mach mal drei auch das hier

**[01:04:48]** wäre Element von L2 Strich sage ich

**[01:04:51]** jetzt mal weil die unterscheidet sich ja

**[01:04:53]** genau also sie dürften das schon aber

**[01:04:55]** tatsächlich erzeugen sie dann a und BS

**[01:04:57]** hintereinander ne find and replace s

**[01:05:00]** ersetzen dieses s durch SAB dann steht

**[01:05:04]** da

**[01:05:05]** aber SAB ab

**[01:05:09]** ne oder auch wenn Sie es direkt ersetzen

**[01:05:11]** würde dann ab ab

**[01:05:13]** stehen also wie gesagt das auch eine

**[01:05:16]** sinnvolle Sprache auch gleich viele as

**[01:05:18]** und BS hier wä jetzt immer abwechselnd

**[01:05:20]** hier ist immer sortiert

**[01:05:23]** ne

**[01:05:25]** also ist wirklich wichtig wo das S steht

**[01:05:27]** ja und

**[01:05:29]** ja aber denn das diesen Fehler oder

**[01:05:31]** diesen muss das das Konzept ja erstmal

**[01:05:33]** so nach und nach verstehen

**[01:05:36]** das machen viele falsch das merkt man

**[01:05:38]** auch in der Übung da kann ich auch so

**[01:05:40]** den leichten Tipp geben sie merken das

**[01:05:42]** sind sehr schöne kurze Beispiele die

**[01:05:44]** sind wunderbar Klausur geeignet also in

**[01:05:47]** der Klausur kann ich ja schlecht sagen

**[01:05:48]** geben Sie ein Regelwerk für die

**[01:05:49]** deutschen KFZ Kennzeichen dann habe ich

**[01:05:51]** nur eine Klausuraufgabe und irgendein

**[01:05:53]** Freak hat dann die 1,0 der alle

**[01:05:55]** Ausnahmen auswendig kennt oder so das

**[01:05:57]** wäre keine sinnvolle Klausur ne so das

**[01:05:59]** wä eine Freak Show im doppelten

**[01:06:01]** Wortsinne ähm aber sowas geht natürlich

**[01:06:04]** ne dass sie zi D vi Regeln nur haben und

**[01:06:07]** hier sogar mit zweien ähm das wäre also

**[01:06:09]** eine typische

**[01:06:11]** Klausuraufgabe ja okay also so wie es

**[01:06:14]** auf der Folie steht ist es richtig so

**[01:06:16]** wäre es quasi falsch seid dann ich meine

**[01:06:19]** jetzt wirklich die Sprache wo a und BS

**[01:06:21]** immer abwechselnd

**[01:06:23]** sind

**[01:06:24]** sehr

**[01:06:27]** schön also keine Sorge die Uhr da oben

**[01:06:30]** links die geht falsch verstehe zwar

**[01:06:32]** nicht wie das sein kann weil das eine

**[01:06:34]** Funkuhr ist und das langwellensignal

**[01:06:36]** sollte eentlich bis kein blindfort

**[01:06:37]** reichen

**[01:06:40]** aber ist sie ganz stehenblieben ja ah

**[01:06:43]** okay vorhin hatte sie ja so halbwegs die

**[01:06:45]** richtige Zeit ist der Vorteil bei

**[01:06:47]** stehengebliebenen Uhr ne zweimal am Tag

**[01:06:49]** gehen so richtig aber ja jetzt habe ich

**[01:06:51]** nicht so drauf geachtet okay als ich re

**[01:06:54]** hat ungefähr

**[01:06:55]** gestimmt okay dann erklärt sich das auch

**[01:06:58]** also klar wenn die Batterie leer ist

**[01:06:59]** dann nützt ih die Langwelle auch nichts

**[01:07:01]** mehr so viel Energie kann die nicht aus

**[01:07:03]** dem aus dem ter

**[01:07:07]** ziehen

**[01:07:09]** gut ich habe schon gesagt Grammatiken

**[01:07:11]** können mehr

**[01:07:12]** ähm ich kann aber auch

**[01:07:15]** ähm das wäre so ein Beispiel ich kann

**[01:07:17]** tatsächlich auch reguläre Sprachen durch

**[01:07:19]** eine Grammatik beschreiben

**[01:07:21]** m wir unterscheiden dann Grammatik je

**[01:07:24]** nachdem wie viel sie können und dafür

**[01:07:26]** gibt es eine Hierarchie diesm sehr

**[01:07:28]** bekannt geworden von L komski der ist

**[01:07:32]** tatsächlich Linguist als auch

**[01:07:34]** Informatiker vielleicht W man heute

**[01:07:35]** sagen computerlinguist ne also hat sich

**[01:07:38]** auch mit mit echten Sprachen also mit

**[01:07:41]** natürlichen Sprachen beschäftigt aber

**[01:07:44]** schon sehr früh eben auch solche Regeln

**[01:07:47]** untersucht und angewandt und

**[01:07:48]** formalisiert die wir heute für formale

**[01:07:51]** Sprachen verwenden und deswegen heiß die

**[01:07:54]** komm die komske

**[01:07:56]** Hierarchie und zwar also Grammatiken

**[01:07:59]** dürfen ja erstmal alles ne also wir

**[01:08:01]** haben ja gesagt ich ersetze etwas durch

**[01:08:03]** was anderes ne ich kann mich aber auch

**[01:08:05]** beschränken und z.B sagen auf der linken

**[01:08:09]** Seite soll bitte immer nur eine Variable

**[01:08:11]** sein und das ist auch der häufigste

**[01:08:13]** Anwendungsfall das nennen wir eine

**[01:08:15]** kontextfreie Grammatik das ist auch

**[01:08:17]** gleich das erste Beispiel genau ganz

**[01:08:19]** oben wenn auf der linken Seite einer

**[01:08:21]** Regel immer nur sowas steht wie S oder B

**[01:08:23]** oder V also jetzt die Großbuchstaben

**[01:08:25]** wenn das unsere Variablen sind und sonst

**[01:08:28]** nichts ne also kein Kontext ne keine

**[01:08:30]** weiteren Zeichen links und rechts von

**[01:08:32]** der Variable so kommt dieser Begriff

**[01:08:34]** Zustande dann sprechen wir von einer

**[01:08:36]** kontextfreien

**[01:08:38]** Grammatik das heißt wir beschränken uns

**[01:08:41]** wir können jetzt auch nicht mehr alle

**[01:08:43]** Sprachen damit

**[01:08:45]** erzeugen später kommt noch nicht

**[01:08:47]** kontextfrei Grammatiken aber erstmal auf

**[01:08:48]** den Begriff oben konzentrieren also ist

**[01:08:51]** jetzt wirklich weniger als alle

**[01:08:53]** Grammatiken es ist aber immer noch mehr

**[01:08:55]** als endliche Automaten

**[01:08:58]** das hier ist ja auch ein Beispiel für

**[01:09:00]** eine kontextfreie Grammatik weil auf der

**[01:09:02]** linken Seite steht nur das S als

**[01:09:05]** startvariable aber das ist eine

**[01:09:07]** sinnvolle Einschränkung die meisten

**[01:09:08]** Sprachen in dem man in der Informatik zu

**[01:09:10]** tun hat sind kontextfrei ja oder sogar

**[01:09:13]** regulär was gleich noch mal hier

**[01:09:15]** hinzukommt

**[01:09:17]** ne okay also das sind kontextfreie

**[01:09:19]** Grammatiken es gibt aber Fälle da

**[01:09:21]** reichen die eben nicht und da kann ich

**[01:09:23]** z.B so machen wie aus S wird ABC das

**[01:09:26]** wäre noch erlaubt das wäre noch

**[01:09:27]** kontextfrei aber auch die zweite Regel

**[01:09:30]** in dem Beispiel aus klein a groß a wird

**[01:09:32]** klein a klein a da wird also jetzt

**[01:09:35]** speziell gefordert ich darf die Variable

**[01:09:38]** nur dann ersetzen wenn links davon ein

**[01:09:42]** terminalzeichen ein bestimmtes

**[01:09:43]** terminalzeichen

**[01:09:44]** steht eine solche Regel ist durchaus

**[01:09:47]** statthaft ne wir hatten es ja vorhin

**[01:09:49]** mathematisch gefasst da stand nur drin

**[01:09:51]** irgendeine Mischung aus Terminal blen

**[01:09:54]** wird ersetzt ne dann kann ich eben auch

**[01:09:56]** solche spezialisierten Regeln machen

**[01:09:58]** oder ich kann umsortieren erlauben ne

**[01:10:00]** aus CB wird BC das ist z.B ganz

**[01:10:04]** praktisch wenn ich wenn ich hier so ein

**[01:10:07]** Beispiel hätte das nicht nur aus as und

**[01:10:09]** BS besteht sondern aus a und BS und CS

**[01:10:12]** und die sollen auch in der gleichen

**[01:10:14]** Anzahl sein ne dann kann ich das nicht

**[01:10:17]** so leicht aufpumpen ne ich kannwar sagen

**[01:10:19]** es entsteht immer ein A und ein BC auf

**[01:10:21]** der rechten Seite aber dann stimmt die

**[01:10:23]** reihfolge nicht dann brauche ich so eine

**[01:10:25]** Regel zum umsortieren also das nur mal

**[01:10:27]** als Tipp das ist tatsächlich äh

**[01:10:30]** ja weiteres Tool ist ne ja wenn ich

**[01:10:33]** solche Regeln verwende sprechen wir von

**[01:10:36]** der nichtkontextfreien Grammatik das

**[01:10:39]** wird auch noch mal Unterschieden aber

**[01:10:40]** das würde jetzt zu weit gehen das machen

**[01:10:41]** sie eher in der mastervorlesung zu

**[01:10:43]** theoretischen Informatik also das ist

**[01:10:45]** dann Typ 0 und Typ 1 und was die beiden

**[01:10:47]** Typen noch mal unterscheidet wie gesagt

**[01:10:49]** das würde heute zu weit gehen für Sie

**[01:10:51]** interessanter ist noch die einschrkung

**[01:10:53]** reguläre Grammatik das ist also die

**[01:10:56]** weitestmögliche Einschränkung gemäß

**[01:10:58]** dieser Hierarchie und das ist nicht

**[01:11:00]** zufällig der Name regulär der hier

**[01:11:02]** wieder auftaucht sondern das ist dann

**[01:11:05]** ein Werkzeug was genauso mächtig ist wie

**[01:11:08]** reguläre Ausdrücke oder endliche

**[01:11:09]** Automaten das gilt auch in beide

**[01:11:11]** Richtungen also aus ein regulären

**[01:11:13]** Grammatik kann ich immer auch ein

**[01:11:14]** Automaten bauen und

**[01:11:17]** umgekehrt und bei der regulären chrmatik

**[01:11:20]** sehen Sie die Einschränkung also es muss

**[01:11:22]** kontextfrei sein so wieso also auf der

**[01:11:24]** linken Seite nur eine Variable und ne

**[01:11:27]** jetzt kommt noch eine Einschränkung für

**[01:11:28]** die rechte Seite dort ist nur erlaubt

**[01:11:31]** das lehere Wort

**[01:11:33]** terminalzeichen oder ne das ist das

**[01:11:36]** Maximum terminalzeichen gefolgt von

**[01:11:38]** einer einzigen Variablen die muss dann

**[01:11:41]** auch immer recht stehen das ist mit

**[01:11:42]** gefolg gemeint ne und häufige Beispiele

**[01:11:45]** ist eben sowas wie aus S wird klein a

**[01:11:47]** groß a oder aus Groß a wird klein a groß

**[01:11:50]** a oder klein B groß

**[01:11:52]** B und wer so ein bisschen Fantasie hat

**[01:11:54]** merkt ah das sieht jetzt wieder so aus

**[01:11:56]** wie so ein Automat ne das Wort wird so

**[01:11:58]** von links nach rechts erkannt ne so

**[01:12:01]** macht das die Grammatik nur dass die das

**[01:12:03]** Wort eben baut von links nach rechts ne

**[01:12:06]** und mit dieser Einschränkung ist man

**[01:12:08]** eben exakt so mächtig wie auch die

**[01:12:09]** endlichen aus endlichen Automaten oder

**[01:12:11]** regulären Ausdrücke deswegen heißt es

**[01:12:14]** reguläre

**[01:12:16]** Grammatik okay die Begriffe sollten Sie

**[01:12:19]** also drauf haben wie gesagt das mit dem

**[01:12:22]** Typ 0 und Typ 1 da brauchen sich keinen

**[01:12:24]** Kop machen ne Seidn sie wollen jetzt

**[01:12:27]** schon den Stoff aus der aus einer

**[01:12:29]** massveranstaltung kennen oder späteres

**[01:12:31]** wmodul

**[01:12:32]** zur theoretischen Informatik ist aber

**[01:12:35]** eher selten ne aber wie gesagt

**[01:12:37]** kontextfreie Grammatik kennen und die

**[01:12:39]** Einschränkung reguläre Grammatik kennen

**[01:12:42]** das werden wir auch

**[01:12:45]** anwenden ist aber auch schön

**[01:12:47]** überschaubar also auf der linken Seite

**[01:12:49]** eine Variable mehr steckt da nicht

**[01:12:50]** dahinter hinter

**[01:12:52]** kontextfrei

**[01:12:55]** gut Richtung Abschluss schon heute ich

**[01:12:58]** habe ja gesagt Grammatiken sollen auch

**[01:13:00]** maschinenlesbar sein so wie wir es jetzt

**[01:13:03]** angeschrieben haben ist das aber noch

**[01:13:04]** sehr mathematisch ne könnte man jetzt

**[01:13:07]** irgendwie machen tatsächlich ist der

**[01:13:08]** Pfeil von links nach rechts ist

**[01:13:10]** zumindest ein aski auch kein Zeichen

**[01:13:12]** müssen wir schon irgendwie modellieren

**[01:13:13]** mit minus und größer oder so aber kurz

**[01:13:16]** um es gibt natürlich hier auch eine

**[01:13:18]** Variante so ähnlich wie bei den

**[01:13:22]** technischen regulär ausdrücken ne hat

**[01:13:25]** sich hier auch so eine Form

**[01:13:26]** herausgebildet die wurde auch speziell

**[01:13:28]** mal dazu geschaffen um die syntaxs von

**[01:13:31]** Programmiersprachen zu beschreiben das

**[01:13:33]** ist diese bakusnauer Form oder kurz

**[01:13:37]** BNF und das sehen Sie hier also da wo es

**[01:13:40]** vor allem blau ist ne also im unteren

**[01:13:41]** Bereich ne da sehen sie so eine BNF für

**[01:13:44]** eine deutsche

**[01:13:46]** Postanschrift das wäre so eine typische

**[01:13:48]** Beschreibung für irgend so ein

**[01:13:49]** Datenbankfeld was auch auf de Etikett

**[01:13:51]** gedruckt wird ne also ne für die Post

**[01:13:53]** oder für DHL oder oh jetzt habe ich ein

**[01:13:56]** Produktnamen genannt

**[01:13:57]** oder Unternehmen mit Konkurrenten

**[01:14:00]** genannt was ist der hauptdhl Konkurrent

**[01:14:01]** UPS z.B genau jetzt ist schon wieder

**[01:14:04]** neutral also Postanschrift für

**[01:14:07]** für ja zu übermittelnde Pakete oder

**[01:14:10]** Briefe dafür gibt's natürlich auch

**[01:14:12]** Standards ne weil es z.B Länder gibt wo

**[01:14:14]** halt DHL vielleicht ein Partner hat und

**[01:14:16]** dann übergibt das paket dhl vielleicht

**[01:14:19]** auch an UPS oder andere das heißt die

**[01:14:21]** sollten irgendwie kompatibel sein und

**[01:14:24]** das unterscheidet sich natürlich von

**[01:14:26]** Land zu Land das wissen sie in Amerika

**[01:14:28]** wir z die Hausnummer links geschrieben

**[01:14:30]** warum auch immer bei uns halt nicht da

**[01:14:33]** sind Postanschrift ist hier quasi die

**[01:14:35]** die

**[01:14:36]** startvariable also ich definiere jetzt

**[01:14:38]** die Syntax einer Postanschrift und da

**[01:14:41]** sehen sie das wird unterteilt in ein

**[01:14:43]** personenteil Straße und

**[01:14:45]** Stadt und der personenteil hat z.B ein

**[01:14:48]** titelteil ne ein Namensteil und dann end

**[01:14:52]** ofline ne also jetzt BTE in die nächste

**[01:14:55]** Zeile also auch sowas wird hier

**[01:14:56]** technisch natürlich genau ausgeführt es

**[01:14:59]** hat uns vorher so ein bisschen weniger

**[01:15:00]** interessiert weil wir mehr diesen

**[01:15:02]** Gedanken da beschrieben haben aber jetzt

**[01:15:04]** sind wir mitten in der Technik und da

**[01:15:06]** muss natürlich auch klar sein darf diese

**[01:15:08]** ganze Adresse in einer Zeile stehen oder

**[01:15:10]** eben nicht ne und da wäre der Wunsch ne

**[01:15:13]** wenn sie sich die Praxis vorstellen nee

**[01:15:15]** bitte Straße und danach vielleicht die

**[01:15:18]** die Postleitzahl oder so bitte der

**[01:15:20]** nächsten Zeile ne da gibt es schon so

**[01:15:22]** ein Usus und den hätten wir auch gerne

**[01:15:24]** auf diesen Etiketten ne deswegen steht

**[01:15:26]** sowas wie end of line auch hier mit

**[01:15:28]** dabei der Tittel ne also ich Doktor oder

**[01:15:31]** so der kann auch leer sein

**[01:15:34]** da gibt's ja auch so gewisse Varianten

**[01:15:35]** manchmal steht dann noch sowas drin wie

**[01:15:37]** ein Epsilon oder hier ist das einfach

**[01:15:39]** dann steht da nichts ne also ein Titel

**[01:15:41]** oder nichts ne in dieser Schreibweise da

**[01:15:45]** gibt also gewisse Dialekte bei der

**[01:15:47]** Schreibweise manche machen auch statt

**[01:15:49]** Doppelpunkt Doppelpunkt gleich auch nur

**[01:15:51]** ein gleich oder so ne also

**[01:15:53]** da müssen sie halt gucken wenn Sie mit

**[01:15:55]** dem konkreten System arbeiten wie dieser

**[01:15:57]** beschreibungsdialekt

**[01:15:59]** arbeitet na ja und Namensteil ist eben

**[01:16:02]** Vorname und Nachname oder vielleicht

**[01:16:03]** noch so ein initial sehen sie ne ein

**[01:16:06]** bisschen amerikanisch auch geprägt da

**[01:16:08]** gibt's ja dieses Alfred e Neumann oder

**[01:16:10]** so also e Punkt dann geschrieben also

**[01:16:13]** praktisch jeder Amerikaner hat ja so ein

**[01:16:14]** abgekürzten mittelnamen und in

**[01:16:17]** Deutschland gibt das nur bei Johannes B

**[01:16:20]** Kerner glaube ich der einzige der

**[01:16:22]** jedenfalls ein F so ein älterer

**[01:16:24]** Fernsehmoderator oder Talkmaster genau

**[01:16:27]** Straße Straßenname und so weiter stad

**[01:16:29]** Postleitzahl und da auch immer die neuen

**[01:16:32]** Zeilen so jetzt kommt wir wieder mal

**[01:16:34]** eine profifrage das Beispiel habe ich

**[01:16:36]** tatsächlich glaub steht sogar irgendwo

**[01:16:37]** da aus Wikipedia geklaut ist aber so ein

**[01:16:40]** standardbeispiel also ich glaube auch

**[01:16:42]** Wikipedia hat es irgendwo

**[01:16:44]** hergenommen was fällt ihn denn auf wenn

**[01:16:47]** sie auf blaue Schriftarten achten es ist

**[01:16:50]** nicht alles blau genau wie kommt es dazu

**[01:16:54]** warum sind nicht alle diese

**[01:16:55]** Schlüsselwörter könnt man auch so nennen

**[01:16:57]** also diese in spitzen Klammern die

**[01:16:59]** eingeklammerten Symbole warum sind die

**[01:17:02]** nicht alle blau es hat nicht so viel zu

**[01:17:04]** tun jetzt mit mit BNF oder so aber man

**[01:17:08]** sollte solche Fragen vielleicht mal

**[01:17:09]** klären wenn die ein schon ins Auge

**[01:17:11]** Leuchten ist auch Wikipedia Artikel

**[01:17:12]** immer noch schon mal bellegt ob ich da

**[01:17:14]** mal ein Kommentar schreibe oder versuche

**[01:17:16]** selbst zu

**[01:17:17]** korrigieren weil ich fand es nicht

**[01:17:19]** besonders schön wer sieht den Effekt

**[01:17:21]** oder Effekt sieht jeder Weg kann ihn

**[01:17:23]** erklären

**[01:17:30]** ja genau sie halten Umlaute das heißt

**[01:17:34]** hier ist wieder mal ein schönes Beispiel

**[01:17:35]** ich hat das ja erwähnt vor ich weiß

**[01:17:37]** nicht zi D Wochen als wir be aski und

**[01:17:39]** Unicode und so weiter gesprochen haben

**[01:17:41]** bis heute holt uns das ein manche

**[01:17:43]** glauben das ja kaum das ist wieder mal

**[01:17:45]** so ein Beispiel wenn da deutscher Umlaut

**[01:17:48]** im Schlüsselwort ist funktioniert das

**[01:17:49]** sünchagsh highighlighting nicht weil da

**[01:17:52]** wieder mal irgendeiner was programmiert

**[01:17:53]** hat und hat dann nur gedacht an oder nur

**[01:17:55]** getestet mit askzeichen bzw lateinischen

**[01:18:00]** klein oder Großbuchstaben hat aber nie

**[01:18:02]** getestet mit ja deutschen Umlauten und

**[01:18:06]** deswegen ist hier Straße Straßenname und

**[01:18:08]** so weiter viel mehr gibt's nicht also

**[01:18:10]** die beiden

**[01:18:11]** dann nicht blau dargestellt ne könnte

**[01:18:14]** man jetzt korrigierenem man das SZ z.B

**[01:18:17]** ersetzt also gibt's ja die Konvention

**[01:18:18]** als zweifaches s z.B sieht so ein

**[01:18:21]** bisschen hässlich aus straßennam oder so

**[01:18:23]** aber dann wäre zumindestens das

**[01:18:25]** highlighting wieder okay ist ja nur ein

**[01:18:27]** Variablen Name also da dürfte ich ja

**[01:18:29]** jetzt auch andere Begriffe

**[01:18:32]** verwenden ja oder wer Lust hat kann man

**[01:18:34]** beim Wikipedia Artikel das korrigieren

**[01:18:36]** oder vielleicht ein anderes syntax

**[01:18:37]** highlighting Tool da irgendwie anziehen

**[01:18:39]** oder so ist ja schon seit Jahren so

**[01:18:41]** hässlich zu

**[01:18:43]** sehen okay also das ist die Bakus Nauer

**[01:18:46]** Form ne

**[01:18:48]** und ich glaube die wurde von Wirt selbst

**[01:18:51]** also ist der Erfinder von Pascal Pascal

**[01:18:53]** ist eine Programmiersprache die aber

**[01:18:55]** speziell für die Lehr an Schulen und

**[01:18:57]** Hochschulen mal entwickelt worden war ne

**[01:19:00]** weil die besonders schön strukturiert

**[01:19:02]** ist letztlich haben diese Konzepte aber

**[01:19:04]** praktisch alle überlebt ne also das

**[01:19:07]** sieht man auch in Java oder pyen oder

**[01:19:09]** anderen jetzt echten modernen

**[01:19:11]** Programmiersprachen die jetzt nicht nur

**[01:19:12]** für Lehrzwecke entwickelt worden sind

**[01:19:14]** und also ist so ein Pionier der

**[01:19:16]** Informatik und der hat Hal Pascal und

**[01:19:18]** extra noch die

**[01:19:19]** syntaxbeschreibungssprache auch

**[01:19:21]** mitentwickelt weil er so merkte D das

**[01:19:22]** braucht man jetzt ne es wird ja nach mir

**[01:19:24]** noch weitere programmiersprachenerfinder

**[01:19:27]** geben als man das dann verwendet hat

**[01:19:30]** merkte man ja es ist ja schön aber wir

**[01:19:32]** hätten gerne noch ein paar

**[01:19:33]** Vereinfachungen ne so ähnlich wie bei

**[01:19:35]** den regulären Ausdrücken wir hätten

**[01:19:37]** vielleicht gerne sowas wie optional oder

**[01:19:40]** beleb ich viele Wiederholungen ne und

**[01:19:42]** das nennt sich dann die ebnf die

**[01:19:44]** erweiterte

**[01:19:45]** bakusnauerform das hat man auf einen

**[01:19:47]** Blick verstanden sie sehen das hier grün

**[01:19:49]** unterlegt ne jetzt am Beispiel für Zahl

**[01:19:51]** bei der Zahl gibt's z.B ein Minuszeichen

**[01:19:55]** syntaktisch optional also es hat nürlich

**[01:19:57]** eine Bedeutung aber es gibt Zahlen mit

**[01:19:59]** Minuszeichen oder Zahlen wo ich das

**[01:20:01]** Minuszeichen weglasse ne und da sehen

**[01:20:04]** sie das hier mit den eckigen Klammern

**[01:20:06]** das heißt hier Option ne also entweder

**[01:20:09]** Epson oder das was da drin steht ne

**[01:20:12]** und dann kommt eine Ziffer außer Null

**[01:20:15]** dasselbe Prinzip wie hier z die Ziffer

**[01:20:18]** außer ull und dann kommen beliebig viele

**[01:20:21]** Ziffern bei Nummernschildern nicht

**[01:20:22]** beliebig viele hab wir gesagt maximal äh

**[01:20:26]** vier insgesamt genau jetzt hier für die

**[01:20:28]** syntaxdefinition tatsächlich beliebig

**[01:20:30]** viele Ziffern und dafür gibt's die

**[01:20:33]** geschweiften Klammern das ist also

**[01:20:35]** sozusagen der sternoperator den wir auch

**[01:20:37]** von regulären Ausdrücken kennen

**[01:20:40]** den gibt es hier in der er weiterten

**[01:20:42]** busnuerform da werden einfach

**[01:20:44]** geschweifte Klammern gemacht

**[01:20:46]** also geschrieben und dann brauche ich

**[01:20:48]** keine Regel um das weiter aufzupumpen

**[01:20:50]** kann das schön in einer Zeile schreiben

**[01:20:52]** na ja die einzige Ausnahme ist natürlich

**[01:20:54]** die Zahl ull weil die Zahl ull beginnt

**[01:20:56]** mit einer Null also das nennt man ja

**[01:20:58]** nicht führende Null weil es ist ja nur

**[01:21:00]** eine Ziffer da deswegen heißt es oder

**[01:21:02]** Null da sehen S auch das sehr schön ne

**[01:21:05]** die Null jetzt hier in Anführungszeichen

**[01:21:07]** also hier ist dann auch eine

**[01:21:08]** Zeichenkette gemeint so ähnlich wie bei

**[01:21:10]** uns ne also das heißt wenn sie mal

**[01:21:13]** Grammatiken verwenden also insbesondere

**[01:21:15]** diese kontextfreien Grammatiken um eine

**[01:21:19]** syntaxdefinition vorzunehmen die dann

**[01:21:21]** von der Maschine entgegen wird dann

**[01:21:23]** werden sie irgendein Interface haben in

**[01:21:25]** dieser Anwendung und das wird dann sehr

**[01:21:27]** of die ebnf sein oder halt so ein

**[01:21:30]** Dialekt mit dialek immer gemeint so

**[01:21:31]** kleinere Abweichung vielleicht noch so

**[01:21:33]** ein paar extra Symbole die jemand

**[01:21:35]** spendiert hat weil das vielleicht

**[01:21:37]** besonders toll ist in seiner Umgebung ne

**[01:21:39]** aber ja also die Bakus nauerform mit

**[01:21:42]** gewissen Erweiterungen wir sagen dann

**[01:21:43]** kurz die

**[01:21:44]** ebnf also so werden diese kontextfreien

**[01:21:48]** chramatiken dann für die Maschine

**[01:21:51]** codiert

**[01:21:53]** und so eine Beschreibung gibt's dann

**[01:21:54]** eben auch z.B für Java oder für HTML

**[01:21:58]** oder für XML oder für JavaScript ganz

**[01:22:00]** schlimme Sprachen nicht lernen aber

**[01:22:02]** jedenfalls für weitere tatsächlich in

**[01:22:05]** der Realität verwendeten

**[01:22:09]** Programmiersprachen gut abschließ machen

**[01:22:11]** wir jetzt noch dazu eine Übung jetzt

**[01:22:13]** keinen neuen Stoff also heute war es ein

**[01:22:14]** bisschen relaxed

**[01:22:17]** ja wer gibt mir denn da für eine

**[01:22:19]** Grammatik an alle Wörter über

**[01:22:23]** unser Standard akademisches Beispiel die

**[01:22:25]** genau ein a enthalten we ich jetzt die

**[01:22:29]** Tafel nicht noch hoch und runterschieben

**[01:22:30]** will mache ich hier mal Abgrenzung

**[01:22:33]** schreib das mal hier vielleicht mit root

**[01:22:35]** hin für die Übung rot komm malch ganz

**[01:22:38]** gut lesen ne ich gucke mal die letzte

**[01:22:41]** Reihe wo immer die Experten sitzen was

**[01:22:43]** kleine Schrift angeht ja genau ja wer

**[01:22:46]** sagt mir die Regeln ich ma den Anfang

**[01:22:48]** dass Sie wissen worauf hinaus

**[01:22:51]** will aus es wird

**[01:22:54]** ja ja

**[01:22:57]** bitte also großes

**[01:23:01]** a kleines a großes

**[01:23:05]** a genau enthält genau ein a ja ist das

**[01:23:08]** fertig oder kommen noch mehr regeln Ja

**[01:23:11]** sagen sieig

**[01:23:19]** weiter nicht schlimm wenn es falsch ist

**[01:23:21]** dann habe ich noch was diskutieren ja

**[01:23:23]** sagen s

**[01:23:24]** einfach wür ich sagen von A nach B also

**[01:23:29]** groß B oder klein

**[01:23:31]** B

**[01:23:34]** okay und jetzt brauchen wir noch was für

**[01:23:37]** die BS ne sonst wärden wir die nicht

**[01:23:40]** los so viel verrate ich mal also ohne

**[01:23:43]** bregel haben wir die leere Menge ne weil

**[01:23:45]** dann haben wir immer eine Variable

**[01:23:51]** drin klein

**[01:24:01]** so habe ich sie korrekt verstanden ja

**[01:24:07]** cool ja dann NH es mal ein

**[01:24:10]** vielversprechendes

**[01:24:11]** Zwischenergebnis also war jetzt erstmal

**[01:24:14]** sein Wurf ich habe ja gesagt ich erwarte

**[01:24:15]** keine perfekten Antworten jetzt wie ein

**[01:24:17]** Übung also aus S wird kleiner groß da

**[01:24:20]** sehen wir schon mal guter danke weil ich

**[01:24:23]** habe auf jeden Fall das kleine a und ich

**[01:24:26]** kann es nicht weiter

**[01:24:27]** aufpumpen ich habe genau ein kleines a

**[01:24:30]** das entspricht auch dieser Bedingung

**[01:24:32]** also das gemik haben wir schon mal

**[01:24:35]** drin danach wechsel ich nämlich auf B

**[01:24:38]** und dann kann ich BS

**[01:24:39]** aufpumpen okay welche Wörter fehlen mir

**[01:24:46]** ja genau z.B ist jetzt nicht BA drin

**[01:24:50]** oder BB oder so also das W jetzt jeweils

**[01:24:55]** ein Widerspruch das mache ich mal hier

**[01:24:56]** mit dem

**[01:24:57]** Doppelpfeil also mit diesem blitzpfeil

**[01:25:00]** meine ich

**[01:25:01]** ne die Wörter sind nicht in der

**[01:25:03]** erzeugten Sprache die Wörter entsprechen

**[01:25:06]** aber der Vorgabe ne also ich habe jetzt

**[01:25:08]** eine echte Teilmenge erzeugt für

**[01:25:11]** Zwischenergebnis gar nicht schlecht ich

**[01:25:13]** habe aber nicht so viele Wörter da waren

**[01:25:15]** man schon einig weil die enthalten alle

**[01:25:16]** nur ein a aber das ist halt zu streng

**[01:25:19]** dass die Sprache aller Wörter die mit

**[01:25:21]** einem kleinen a anfängt und dann

**[01:25:23]** beliebig viele BS

**[01:25:24]** hat mindestens eins

**[01:25:28]** auch genau ne das wä ein weiteres

**[01:25:31]** Gegenbeispiel z.B

**[01:25:34]** a müsste auch drin sein ne enthält genau

**[01:25:38]** ein a kann ich aber hier nicht erzeugen

**[01:25:40]** in ihrer Regel kommt immer so ein B vor

**[01:25:44]** okay ab vielleicht können wir das ja

**[01:25:45]** einfach patchen also bei Software

**[01:25:47]** spricht von patchen aber wir können das

**[01:25:49]** hier anwenden möglichst kleine änder

**[01:25:56]** [Musik]

**[01:26:02]** ter können Sie Frage noch etwas lauter

**[01:26:05]** so in einem Satz Stellen

**[01:26:08]** bitte ja die das Sigma meinen sie genau

**[01:26:11]** über ab

**[01:26:18]** ja also in der Definition enthält genau

**[01:26:21]** ein dar auch hinten stehen ne enthält

**[01:26:24]** heißt ja nicht enthält an einer

**[01:26:25]** bestimmten Stelle ne also von daher

**[01:26:27]** klare Frage klare Antwort ja darf

**[01:26:29]** überall stehen ja indem wir bei S

**[01:26:33]** ergänzen ist entweder klein groß a oder

**[01:26:37]** groß a KLE gr

**[01:26:40]** a die der Mitte

**[01:26:44]** oder gro a KLE

**[01:26:50]** a mhm

**[01:26:54]** schon mal eine coole Idee ne das heißt

**[01:26:56]** jetzt noch nicht dass alles richtig sein

**[01:26:58]** muss

**[01:26:59]** aber jetzt können wir die a also das das

**[01:27:02]** kleine a kann jetzt überall sein ne

**[01:27:04]** Anfang Mitte Ende ne Präfix infix

**[01:27:07]** Postfix haben wir alle

**[01:27:11]** Fälle man kann das weiter verbessern

**[01:27:13]** aber ich versuch's mal ich weiß melden

**[01:27:15]** sich gerade einige damit wir aber alle

**[01:27:16]** so mitnehmen welches Wort fehlt jetzt

**[01:27:19]** z.B welches Wort kann ich noch nicht

**[01:27:22]** erzeugen obwohl es nach Definition in

**[01:27:25]** die Menge muss erstmal wieder ein

**[01:27:26]** Gegenbeispiel finden damit uns alle

**[01:27:28]** Folgen können ja der

**[01:27:31]** her z.B genau das ist immer noch falsch

**[01:27:34]** also die beiden kriegen wir jetzt hin ne

**[01:27:36]** also das hier wäre jetzt okay Streich

**[01:27:39]** den Pall mal durch das hier wäre immer

**[01:27:41]** noch widersprüchlich ne okay wie können

**[01:27:45]** wir das

**[01:27:47]** Reparieren ja wir könen

**[01:27:51]** bei

**[01:27:55]** das wäre möglich ne oder

**[01:27:58]** EP oder

**[01:28:03]** EP jetzt geht's

**[01:28:07]** auch jetzt kann ich die großen BS die

**[01:28:09]** Variable B kann ich eliminieren mit dem

**[01:28:11]** Epson da kann das a sogar ganz alleine

**[01:28:14]** stehen

**[01:28:16]** bleiben ich glaube sogar jetzt haben wir

**[01:28:18]** eine richtige Lösung ich sag das als

**[01:28:20]** Vermutung weil mit so direkt davor steht

**[01:28:23]** irgendein Fall übersieht man leicht aber

**[01:28:26]** müsste Stimmen ich habe immer ein

**[01:28:27]** kleines a drin es kann überall sein die

**[01:28:29]** BS können links und rechts wachsen jetzt

**[01:28:32]** sagen wahrscheinlich welche auch das

**[01:28:33]** geht aber eleganter und ne brauche ich

**[01:28:36]** denn wirklich so viele

**[01:28:39]** Variablen Lösung ist Lösung ne also über

**[01:28:42]** Eleganz kann man streiten aber

**[01:28:44]** äh ich kann ihn sagen nicht jede

**[01:28:47]** maschinenlesbare Beschreibung hat

**[01:28:49]** höchste Eleganz und das ganze Internet

**[01:28:52]** läuft damit ne oder ich find es auch

**[01:28:54]** nicht so elegant dass der halbe deutsche

**[01:28:56]** Mittelstand auf

**[01:28:57]** Excel skriipten oder so basiert ne aber

**[01:29:00]** was willst du machen aber nur um das

**[01:29:04]** aufzugreifen welche Regeln sind denn

**[01:29:06]** obsolet in der ersten

**[01:29:07]** Zeile

**[01:29:11]** ja genau die sind also nicht falsch aber

**[01:29:14]** obsolet

**[01:29:16]** ne mach mal den Strich mit weg dass

**[01:29:18]** jeder so klar wird also jetzt genügt es

**[01:29:21]** hier zu sag links und rechts vom a kann

**[01:29:23]** was sein das kann auch leer sein jetzt

**[01:29:25]** merken sie ah dann brauch ich kein a

**[01:29:27]** mehr dann geht das mit BS das stimmt ne

**[01:29:29]** also für den Übungseffekt war das jetzt

**[01:29:32]** ganz gut gut jetzt haben wir noch eine

**[01:29:35]** halbe Minute da ma ich jetzt kein neues

**[01:29:36]** Beispiel denken Sie dran also erstens in

**[01:29:39]** der Mensa essen nicht vergessen und dann

**[01:29:40]** um 12 Uhr den Sonderpunkt sich holen und

**[01:29:43]** danach sehen wir uns Übung bis dahin wün

**[01:29:46]** schon mal ein gruselige

**[01:29:49]** [Musik]

**[01:29:50]** Halloween

