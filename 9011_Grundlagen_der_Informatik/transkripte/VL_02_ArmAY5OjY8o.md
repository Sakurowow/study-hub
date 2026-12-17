# Grundlagen der Informatik und Computernetze (VL 02): Zweierkomplement, ASCII, Unicode, IEEE 754

- **Video-ID:** `ArmAY5OjY8o`
- **URL:** https://www.youtube.com/watch?v=ArmAY5OjY8o&list=PLqIUu1-N8ToP3QLuDxn7EvKLoxeKfEXyU&index=2
- **Abschnitt:** Vorlesung 02
- **Sprache:** de (automatisch (ASR))

## Transkript

**[00:00]** ja dann noch mal schönen guten Morgen

**[00:02]** ich begrüße sie zur zweiten Vorlesung

**[00:05]** grundlag der Informatik und

**[00:06]** Computernetze wir sind heute sogar etwas

**[00:08]** mehr als beim ersten Mal sehe ich mal

**[00:11]** als Zeichen steigender Motivation an und

**[00:16]** ja wir setzen da fort wo wir beim

**[00:17]** letzten Mal inhaltlich aufgehört haben

**[00:20]** da war ich ihn auch noch so ein bisschen

**[00:22]** was schuldig wir waren so ein bisschen

**[00:23]** in Zeitnot beim letzten

**[00:25]** Mal ich muss glaube ich etwas leiser

**[00:27]** noch

**[00:28]** sprechen

**[00:30]** zwar hatten wir Zahlensysteme

**[00:31]** kennengelernt und das binäre System das

**[00:34]** oktale System und auch das hexadezimale

**[00:37]** System die sich eben unterscheiden von

**[00:39]** unserem dezimalenystem untereinander

**[00:41]** sehr ähnlich sind zu unserem na ja so

**[00:44]** ein bisschen weniger ähnlich weswegen

**[00:46]** die Umrechnung ins dezimale System oder

**[00:49]** vom dezimalen System leider etwas

**[00:52]** aufwendiger ist grundsätzlich müssen sie

**[00:55]** das können das heißt nicht dass man das

**[00:57]** im späteren Berufsleben irgendwie

**[00:59]** dauernd macht ne aber Sie müssen

**[01:01]** natürlich einmal verstanden haben was

**[01:02]** grundsätzlich dabei zu tun ist und

**[01:04]** deswegen müssen sie es auch in Übungen

**[01:06]** können und na ja Zweifel auch in der

**[01:09]** Klausur es ist aber nicht super

**[01:11]** schwierig falls s es nicht überhaupt

**[01:13]** schon in der Schule hatten sind Sie in

**[01:15]** der Lage vielleicht pünklich zu kommen

**[01:17]** beim nächsten Mal ich habe sogar extra

**[01:19]** so ein schönen Zettel dahin gehängt gut

**[01:21]** also wir nehmen jetzt hier die Zahl

**[01:23]** 1000 D geht man auch eigentlich nicht

**[01:25]** hier durch wenn man schon zu spät kommt

**[01:26]** ne das ist besonders ablenkend ja okay

**[01:31]** 13 genau die Zahl 1000 ne die wollen wir

**[01:34]** jetzt umrechnen in das hecherdezimale

**[01:36]** System dazu teilen wir sie durch 16 ne

**[01:40]** das ist die Banis Basis des

**[01:42]** hexadezimalensystems und was hier halt

**[01:45]** stattfindet ist die die Teilung mit Rest

**[01:47]** ne also wenn ich 1000 durch 16 Teile das

**[01:50]** muss man nicht unbedingt im Kopf können

**[01:51]** aber wie gesagt hier geht's darum dass

**[01:53]** sie das Prinzip verstehen da kommt 62

**[01:56]** raus und ein Rest der ist hier

**[01:59]** und diese nach dieser Rest ist auch die

**[02:01]** erste hexadezimale Ziffer die kann ich

**[02:03]** mir also schon notieren ich muss dabei

**[02:05]** nur von rechts nach links notieren das

**[02:07]** ist so ganz klein bisschen

**[02:08]** kontraintuitiv vielleicht weil wir

**[02:10]** gewohnt sind immer von links nach rechts

**[02:11]** irgendwas aufzuschreiben aber das kann

**[02:14]** man sich wohl auch noch merken das ist

**[02:16]** sozusagen die letzte Ziffer dann nehme

**[02:18]** ich das ist so ein Algorithmus ne also

**[02:20]** der hat jetzt hier so eine Schleife der

**[02:22]** nimmt dann immer wieder das Ergebnis und

**[02:24]** Beginn von vorne das Ergebnis war dann

**[02:26]** 62 teile ich wieder durch 16 da kommt 3

**[02:30]** raus und ein Rest von

**[02:32]** 14 14 ist die zweitgrößte hexadezimale

**[02:36]** Ziffer also der zweitgrößte mögliche

**[02:39]** Rest beim Teilen durch 16 14 oder 15

**[02:42]** mehr geht nicht ne und das ist die

**[02:44]** Ziffer e oder der Buchstabe E wird als

**[02:46]** hexadezimale Ziffer hier verwendet ne ja

**[02:50]** den Algorithmus setze ich fort mit der

**[02:52]** Zahl

**[02:53]** 3 dann kommt Null raus das ist

**[02:55]** gleichzeitig die Abbruchbedingung das

**[02:57]** macht man natürlich nicht unendlich oft

**[02:59]** sonst würde immer nur führende Nullen

**[03:01]** produzieren die ändern zwar mathematisch

**[03:03]** nichts an der Zahl aber die helfen mir

**[03:05]** hier ja nicht weiter also 3 ung Null

**[03:08]** Rest 3 die letzte Ziffer die ich notiere

**[03:11]** ist also 3 und so komme ich dann auf die

**[03:14]** Zahl 3

**[03:16]** E8 die wiederum z.B in das binäre oder

**[03:20]** das danach z.B in das oktale System

**[03:22]** umzurechnen ist Kinder leicht das wissen

**[03:24]** sie dann eine Ziffer entspricht vier

**[03:25]** Bits hatte ich auch erwähnt beim letzten

**[03:28]** Mal das wer der Übung noch mal genauer

**[03:30]** angucken beim oktalen ist genauso da

**[03:32]** habe ich diese Tabelle auch mal

**[03:33]** hingeschrieben da muss man also nicht

**[03:34]** wirklich rechnen ne aber wenn vom

**[03:37]** dezimalen beginnt in eins dieser drei

**[03:40]** Systeme da ist tatsächlich etwas zu

**[03:42]** rechnen und das hat dann eben auch ein

**[03:45]** Gewissen Auffwand wir können vielleicht

**[03:47]** so ein Übungsbeispiel noch machen ich

**[03:49]** hatte das z.B bei der letzten oder

**[03:51]** vorletzten Klausur war das eine Aufgabe

**[03:54]** haben sie auch mal eine Ahnung was da so

**[03:56]** passiert eiglich mehr so eine Warmup

**[03:57]** Aufgabe aber ich will jetzt kein

**[03:59]** erschrecken mit was da war dann die

**[04:01]** Frage ne Affe also manche Wörter lassen

**[04:05]** sich sind geeignet auch hexadezimale

**[04:08]** Zahlen zu repräsentieren dann kann man

**[04:09]** das auch schneller visuell aufnehmen

**[04:11]** Affe plus

**[04:14]** Affe das muss man aber nicht ausrechnen

**[04:17]** die Frage war nur ist das kleiner als

**[04:20]** zwei

**[04:22]** Affe zur Basis 16

**[04:25]** ne das eine typische ja Nein Aufgabe ne

**[04:29]** also das sch ein kleiner und dann sollte

**[04:31]** man sagen quasi war da falsch das ist so

**[04:33]** ein beliebter Aufgabentyp ähnlich wie

**[04:35]** Multiple Choice aber so zum Warmup ist

**[04:37]** das ganz gut und hatten sie auch

**[04:40]** kennengelernt bei der bei der EV exam

**[04:44]** Übungs Klausur quasi die wir letzte

**[04:47]** Woche gemacht hatten also exm Übung

**[04:49]** besser gesagt zwei Klausur sollte man da

**[04:51]** nicht verwenden

**[04:52]** und das werden vielleicht einige auch

**[04:55]** sofort sehen oder jetzt gerade drüber

**[04:57]** nachdenken ganz spontan ist es wahr oder

**[04:59]** falsch

**[05:02]** war

**[05:10]** weil genau ja es ist sehr viel mehr eine

**[05:13]** Ziffer mehr macht viel aus genau das

**[05:14]** geht schon so in die Richtung manchmal

**[05:16]** versteht man Sachen intuitiv ohne sie

**[05:18]** jetzt so ganz elegant sofort

**[05:21]** mathematisch darstellen zu können wer da

**[05:23]** auch nicht schlimm man hätte sogar raten

**[05:24]** dürfen das war jetzt eine Aufgabe ohne

**[05:26]** Rechenweg wer jetzt eine einfache

**[05:28]** Begründung braucht

**[05:30]** diese Z ist ja tatsächlich sehr

**[05:32]** prominent man hat schon so eine Ahnung

**[05:33]** die Macht die Zahl doch noch mal

**[05:35]** deutlich größer wir können das nach oben

**[05:37]** abschätzen also eine vierstellige Zahl

**[05:40]** ist auf jeden Fall kleiner als eine

**[05:42]** fünfstellige alsoe ist kleiner als ein

**[05:45]** mit vier

**[05:46]** Nullen und wenn ich sowas

**[05:50]** addiere dann sehe ich sofort ja gut das

**[05:52]** ist natürlich kleiner GLE 2 mit

**[05:58]** 4ull jetzt habe ich sogar die 16

**[06:00]** weggelassen das gilt sicherlich auch für

**[06:02]** das dezimale System das gilt für jedes

**[06:04]** System wo habe ich mich verschrieben das

**[06:08]** ist gleich ja ich habe kleiner gleich

**[06:10]** gesagt aber kleiner geschrieben aber

**[06:13]** trotzdem vielen Dank alles gut das sind

**[06:15]** genau die Fehler die man der Tafel macht

**[06:16]** ne äh das ist natürlich

**[06:19]** ne also wird dominiert von der Z mit vi

**[06:22]** Nullen das geldt im zner System ne

**[06:24]** 10.000 + 10.000 ist kleiner gleich

**[06:26]** 20.000 und diese Analogie gilt eben auch

**[06:28]** immer ne sag mal binär kann man jetzt

**[06:30]** nicht sagen weil die zwei gibt's ja

**[06:32]** schon nicht mehr binären System

**[06:34]** ansonsten gilt das für alle

**[06:36]** Zahlensysteme und mit der

**[06:38]** zwischenüberlegung sehen sie ja na ja

**[06:39]** gut die zwei mit vier Nullen die ist ja

**[06:40]** noch mal viel kleiner als zwei Affe also

**[06:43]** muss das da oben auch kleiner sein ne

**[06:46]** also hier ist die Antwort

**[06:48]** ja so ist

**[06:50]** das so nach und nach werden sie so die

**[06:53]** Fähigkeit auch dann erlernen auch mit

**[06:55]** solchen anderen Zahlensystem umzugehen

**[06:57]** zumindestens sowas machen zu können wie

**[06:58]** Größen Schätzungen zu wissen wie man es

**[07:01]** umrechnet und

**[07:03]** ähnliches genau ja also wie gesagt

**[07:07]** solche Wörter wie Affe das ist manchmal

**[07:08]** auch so ein Spaß dass man dann so

**[07:10]** sprechende Wörter nimmt ne vielleicht

**[07:12]** lernt man es auch besonders gut wenn man

**[07:13]** das jetzt assoziiert mit einem süßen

**[07:15]** kleinen Tier oder so ne weiß nicht ob

**[07:17]** sie noch andere kennen was ich mal

**[07:18]** gesehen hatte aber da hat sich mir fast

**[07:20]** der Magen umgedreht war das hier

**[07:23]** ne wo jemand sagte na ja sieht fast aus

**[07:26]** wie Pferd ne aber also selbst für NRW

**[07:29]** Grundschule oder so finde ich das

**[07:31]** übertrieben man das in die Ähnlichkeit

**[07:33]** druckt ne oder weitere Tiere sind mir

**[07:36]** nicht bekannt höchstens noch das

**[07:38]** hier aber das ist natürlich jetzt

**[07:40]** sozusagen die nichtvegetarische Variante

**[07:42]** ne gib beef oder dead beef kann man auch

**[07:45]** noch machen vierzeichen ist natürlich

**[07:47]** immer schön so eine Art Magic number zu

**[07:49]** haben weil das passt dann in zwei bites

**[07:51]** ne manchmal braucht man solche Magic

**[07:53]** numbers in der Programmierung das ganz

**[07:54]** praktisch um eine Zahl irgendwo

**[07:56]** zuzuweisen wiederzufinden als Mensch ist

**[07:58]** mir nicht ganz so gut sich längere

**[08:00]** hexadezimale Zahlen zu merken deswegen

**[08:02]** sind diese sprechenden Zahlen relativ

**[08:06]** praktisch genau was mir da auch mal

**[08:08]** passiert ist das kann ich ja noch mal

**[08:10]** erzählen das war ein einer auch der

**[08:12]** ersten Übung dann irgendwie was ich

**[08:14]** letztes Jahr vorletztes Jahr oder so da

**[08:16]** hat wirklich einer gefragt ist 0 zur

**[08:19]** Basis 8 ist das

**[08:23]** kleiner als n0 zur Basis

**[08:28]** 16 das war sozusagen da die

**[08:31]** Frage und da muss ich wirklich sagen da

**[08:35]** da musste ich so ein bisschen kononance

**[08:37]** erstmal sammeln ne

**[08:39]** also weil also wie soll ich sagen man

**[08:42]** sagt ja insbesondere bei erst Semester

**[08:44]** nicht das war aber die blödeste Frage

**[08:45]** seit Gründung der Hochschule nein

**[08:47]** natürlich nicht oder so ne das ist

**[08:48]** undidaktisch das ist ist nicht

**[08:51]** respektvoll ne also das heißt man

**[08:54]** sammelt sich erstmal sagt sowas danke

**[08:56]** für diese Frage ne das interessiert

**[08:58]** vielleicht doch weitere ne können wir

**[09:00]** uns gemeinsam angucken oder so weil klar

**[09:02]** man darf im ersten Semester Fehler

**[09:04]** machen ne bei konenance hatten einige so

**[09:07]** ein bisschen reagiert Wort nicht bekannt

**[09:10]** also da merken Sie vielleicht manchmal

**[09:12]** auch es gibt so verschiedene soziolekte

**[09:14]** ne also das heißt Eltern sprechen

**[09:16]** manchmal anders als ihre Kinder oder was

**[09:18]** ich Studierende manchmal anders als

**[09:20]** Professoren ne nicht immer aber so

**[09:22]** gewisse Muster gibt's da natürlich schon

**[09:25]** und wie kann ich das von meinen Kindern

**[09:27]** also wenn sie mit einer Gruppe brechen

**[09:29]** wo alle unter 20 sind ne und jeder

**[09:31]** jemand erzählt ihn was mit ganz viel

**[09:33]** Emotionen das interessiert sie einfach

**[09:35]** nicht so sehr ne und er

**[09:37]** steigert sich da immer mehr rein ne also

**[09:39]** dann würden sie vielleicht sowas sagen

**[09:41]** wie hey brudi schön mal deine Base

**[09:43]** dicker oder so ne sie merken ich

**[09:45]** beherrsche die Sprache der Jugend ja und

**[09:49]** wenn jetzt natürlich so vier fünf

**[09:50]** gelatte Häupter ne Professoren sitzen da

**[09:53]** mit ihrem Glas Wein am Kamin ne und wenn

**[09:56]** sich dann einer so ein bisschen

**[09:57]** eschufiert ne und so bisschen lauter

**[09:59]** wird oder ähnliches die auch irgendwie

**[10:01]** zutext ist dann würde ich nicht sagen

**[10:03]** hey brudi dann sage ich vielleicht eher

**[10:05]** sowas wie konance Herr Kollege Cont Silv

**[10:09]** ne also Sil war jetzt übertrieben

**[10:12]** Ingenieure oder so ne die sollen das ja

**[10:14]** auch verstehen aber das ist wie gesagt

**[10:16]** dieser unterschiedliche Soziolekt also

**[10:18]** konon heißt so viel wie

**[10:19]** Selbstbeherrschung sozusagen Fassung

**[10:21]** bewahren das Gegenteil von ausflippen ne

**[10:23]** so dieses innere bis fün zählen oder so

**[10:26]** genau warum na null ist natürlich immer

**[10:29]** gleich null ne das ist so eine Frage wie

**[10:32]** ich habe 0 € mein Kumpel hat 0 $ wer hat

**[10:34]** mehr Geld ne das macht keinen Sinn ne

**[10:37]** also was ich ein hat das Fahrrad

**[10:39]** vergessen das andere der andere das

**[10:40]** Motorrad vergessen ne wer es jetzt

**[10:42]** schneller also das Null ist immer gleich

**[10:44]** null das gilt natürlich hier auch für

**[10:46]** alle

**[10:48]** Zahlensysteme gut wie gesagt das war

**[10:50]** noch der der kleine nachgereichte Exkurs

**[10:53]** weil wir beim letzten Mal etwas in

**[10:55]** Zeitnot waren und jetzt wollen wir hier

**[10:59]** aber weitergehen was wir jetzt auch noch

**[11:01]** brauchen ist die Darstellung der

**[11:02]** negativen Zahlen im Computer natürlich

**[11:05]** kann ich bei jeder Zahl auch einfach

**[11:09]** ein Minuszeichen davor machen ne sowohl

**[11:12]** bei hexadezimalen Zahlen ne in dem Fall

**[11:15]** wä es dann gut bei kleiner gleich

**[11:18]** stimmt's ja auch noch kann ich mir auch

**[11:19]** diese Frage stellen ne aber die Frage

**[11:22]** ist wie repräsentiere ich das im

**[11:23]** Computer ich habe da ja auch zunächst

**[11:25]** mal nur Bits ne ich kann ja nicht sagen

**[11:27]** da ist eine ull da ist eine ein und da

**[11:28]** ist

**[11:31]** bit hat wirklich nur diese zwei

**[11:32]** Möglichkeiten Gestalt anzunehmen dazu

**[11:35]** brauche ich also erstmal so eine

**[11:36]** Festlegung eine Codierung wie wir auch

**[11:39]** sagen ein ein System von von Zahlen

**[11:41]** dargestellt im Computer ne und eine

**[11:45]** Möglichkeit die sogar nahliegend ist die

**[11:47]** wird auch sogar hin und wieder verwendet

**[11:48]** aber ich zeige ihn gleich die richtigge

**[11:50]** als zweites die eine Möglichkeit wäre

**[11:53]** das erste Bit als Vorzeichen anzusehen

**[11:56]** ich kann es ja quasi abtrennen ne wenn

**[11:58]** ich jetzt z bit habe oder 16 Bit habe

**[12:00]** sage ich das Bit ganz links das soll

**[12:02]** jetzt nichts mit dem Zahlenwert zu tun

**[12:04]** haben ansonsten da steht nur fürs

**[12:06]** Vorzeichen kann ich z sagen 0 ist plus 1

**[12:09]** ist minus das

**[12:12]** geht wird aber seltenner verwendet warum

**[12:15]** es ist so mit Nachteilen behaftet z.B

**[12:17]** hat die Zahl 0 selbst dann

**[12:19]** möglicherweise auch ein Vorzeichen dann

**[12:20]** kann ich schreiben + 0 oder -0

**[12:23]** mathematisch ist das gleich die

**[12:24]** Bitmuster werden aber verschieden wenn

**[12:26]** ich d so eine vergleichsoperation mache

**[12:28]** muss ich schon überlegen also soll das

**[12:30]** dann mathematisch gleich sein oder

**[12:32]** möchte ich vielleicht für irgendwelche

**[12:34]** Anwendungen eine negative Null irgendwie

**[12:36]** abgrenzen ne also mindestens unschön

**[12:39]** weil man verschenkt ja dann auch ein

**[12:40]** Bitmuster für die Null weil es doppelt

**[12:42]** belegt ist das andere ist beim Rechnen

**[12:46]** mit den Zahlen ne wir inkrementieren

**[12:48]** oder addieren oder ähnliches

**[12:50]** ne möchte ich ja ja letztlich

**[12:52]** integrierte Schaltkreise verwenden also

**[12:54]** elektronische Leiterbahn die das dann

**[12:56]** quasi so in einem Takt automatisch

**[12:57]** machen und wenn ich dort Fälle

**[13:00]** unterscheiden muss dauert das

**[13:01]** grundsätzlich natürlich länger und es

**[13:03]** ist auch aufwendiger dann die Schaltung

**[13:05]** zu bauen und sie können sich vorstellen

**[13:08]** auch sowas für eine CPU möchte natürlich

**[13:09]** optimiert werden ne also kurz um man

**[13:12]** hätte das benutzen können aber da jemand

**[13:14]** eine bessere Idee hatte die diese

**[13:16]** Nachteile nicht hatte dann hat man sich

**[13:18]** natürlich schnell auf diese bessere Idee

**[13:19]** geeignet geeinigt und das das sogenannte

**[13:23]** zweierkplement das muss man sich nur

**[13:25]** einmal vergegenwerärtigen wie das

**[13:27]** funktioniert also die Herausforderung

**[13:29]** ist jetzt nicht mehr nur natürliche

**[13:31]** Zahlen ne 0 1 2 3 darzustellen sondern

**[13:33]** ganze Zahlen also auch -1 -2 -3 im

**[13:37]** Rahmen eines Wertebereichs nicht zu

**[13:39]** vermeiden es gibt nicht unendlich viele

**[13:41]** Bitmuster also jedenfalls nicht solche

**[13:43]** die wir speichern könnten ne und da wird

**[13:46]** erstmal festgelegt für die positiven

**[13:48]** Zahlen also jetzt hier mals Beispiel 4

**[13:50]** Bit wir können es aber sofort

**[13:51]** verallgemeinern aber 4 Bit passt gut auf

**[13:53]** eine Folie für vier bit werden die

**[13:55]** Zahlen von 0 bis 7 ne also wir haben

**[13:58]** wert te Bereich der sonst wenn wir nur

**[14:00]** positiv und null darstellen würden bis

**[14:02]** 15 ginge ne also das ist dann 2 hoch 4 1

**[14:06]** weniger wegen der Null ne also von 0 bis

**[14:08]** 15 wir reduzieren das auf knapp die

**[14:10]** Hälfte also wir sagen das geht von 0 bis

**[14:12]** 7 die a fällt also schon weg das heißt

**[14:15]** wir haben die Hälfte der Zahlen ist null

**[14:17]** oder positiv okay da ändert sich aber

**[14:20]** erstmal nichts das ist egal wir zweier

**[14:22]** Komplement nehmen oder die normale

**[14:23]** binäre Darstellung für natürliche Zahlen

**[14:25]** ist hier gleich damit auch

**[14:27]** abwärtskompatibel das ist ein wichtiges

**[14:29]** Prinzip in der Informatik ne ab der -8

**[14:34]** Entschuldigung also ab dem bittmuster

**[14:35]** 100 legen wir jetzt fest das soll aber

**[14:38]** sein die -8 das ist jetzt sozusagen die

**[14:41]** Abweichung was sonst die +8 wäre das ist

**[14:44]** jetzt die 8 und man kann sich auch

**[14:46]** vorstellen wenn Sie das später umrechnen

**[14:48]** das zweier Komplement sagt letztlich aus

**[14:50]** das Bit ganz links ne diese Potenz die

**[14:53]** höchste Potenz in dem Bitmuster die

**[14:55]** bekommt einfach ein negatives Vorzeichen

**[14:57]** ansonsten bleibt alles wie es war das

**[14:59]** heißt statt 8 haben wir jetzt -8 und

**[15:02]** wenn wir jetzt weiter inkrementieren sie

**[15:04]** sehen das ist so eine Darstellung im

**[15:05]** uhzeigersinn wird immer inkrementiert

**[15:07]** wenn ich dann dieses Bitmuster

**[15:09]** inkrementiere dann kommt da raus

**[15:11]** 1001 und das ist jetzt hier die -7 ne so

**[15:15]** lege ich es fest aber so wäre es jetzt

**[15:17]** auch schon auszurechnen mit dem Hinweis

**[15:18]** na ich habe ja -8 alle anderen Potenzen

**[15:21]** bleiben gleich -8 + 1 ist -7 und so

**[15:24]** weiter ne -6 -5 das letzte Bitmuster was

**[15:28]** sonst kurz vom Überlauf steht ne wo

**[15:31]** alles eins ist das ist hier die Zahl

**[15:33]** -1 das gilt übrigens für alle bit Größen

**[15:36]** also auch wenn s das für 8 Bit machen

**[15:38]** oder für 32 Bit ne wenn alle Bits eins

**[15:41]** sind ist das im Zweier Komplement D muss

**[15:44]** immer sagen den Kontext NAT durch

**[15:46]** herstellen im Zweier Komplement eine

**[15:48]** Darstellung der

**[15:49]** -1 und da passiert do was ganz cooles

**[15:52]** und jetzt ahnen Sie vielleicht schon

**[15:53]** warum das eine super gute Idee war das

**[15:55]** mal zu erfinden wenn sie jetzt -1

**[15:59]** inkrementieren dann geschieht zwar ein

**[16:01]** Überlauf im technischen Sinne eigentlich

**[16:03]** brauchen sie jetzt so ein fünftes bit

**[16:04]** was ganz links ist was wir dann

**[16:06]** wegwerfen ne wir machen nur so eine

**[16:08]** Notiz in irgendeinem Fleck der CPU aber

**[16:11]** letztlich geht die Information verloren

**[16:13]** das kann uns stören aber hier merken wir

**[16:15]** das stört uns überhaupt nicht weil es

**[16:18]** stimmt ne -1 inkrementiert alle Bits

**[16:20]** sind wieder 0 gibt 0 ne und das ist ja

**[16:23]** auch mathematisch richtig -1 + 1 =

**[16:27]** 0

**[16:29]** tolle Eigenschaft dieser Methode die

**[16:31]** Zahlen so so quasi kreisförmig hier

**[16:33]** anzuordnen hier gibt's aber auch einen

**[16:35]** richtigen Überlauf ne wo da mathematisch

**[16:38]** etwas schief geht das ist halt bei der

**[16:39]** Zahl 7 das ist auch das Maximum also das

**[16:41]** Positive maximum wenn ich das

**[16:44]** inkrementiere dann kommt plötzlich -8

**[16:46]** raus mathematisch unsinnig ne aber ich

**[16:49]** habe immer wie erwähnt einen begrenzten

**[16:51]** Wertebereich da muss ich dann also als

**[16:53]** Programmiererin oder wer auch immer

**[16:54]** deine Rolle einnimmt drauf achten dass

**[16:57]** ich den Werte Bereich nicht verlasse

**[16:59]** muss dann eventuell die Ergebnisse

**[17:01]** korrigieren oder das eben verhindern

**[17:03]** durch geeignete

**[17:05]** Abfragen genau wie das sogenannte zweier

**[17:08]** Komplement ist besser als diese

**[17:10]** vorzeichendarstellung hier ist die Null

**[17:11]** nebenbei auch eindeutig also auch diesen

**[17:14]** Vorteil haben wir

**[17:16]** realisiert damit sollen sie auch umgehen

**[17:19]** können äh es ist nicht hochkomplex ne

**[17:22]** wenn man schon Zahlen umrechnen kann

**[17:23]** kann man das auch ein Zweier Komplement

**[17:25]** machen die Regel ist hier bei positiven

**[17:28]** zahlen oder bei der Null ist sowieso

**[17:29]** kein Unterschied ne das haben wir schon

**[17:31]** kennengelernt wie man binäre zahlen um

**[17:34]** also wenn wie man dezimale in binäre

**[17:35]** Zahlen umrechnet ansonsten gibt's diese

**[17:38]** Regel also für negative Zeichen negative

**[17:40]** Zahlen ich merke mir kurz mal das

**[17:42]** Vorzeichen nehm es weg ne und dann würde

**[17:45]** ich die Zahl einfach invertieren und

**[17:48]** inkrementieren ne invertieren heißt alle

**[17:51]** Bits werden geflippt ne also was ein war

**[17:53]** wird 0 was ull war wird ein also auch

**[17:55]** nicht wirklich schwierig inkrementieren

**[17:57]** kennen sie schon ne wird dann also + 1

**[18:00]** gerechnet so mechanisch gesehen von

**[18:02]** rechts kommt so ein Bit was ich

**[18:03]** vielleicht überträgt bis es meine Null

**[18:05]** findet aber auch eine einfache Operation

**[18:07]** hier ist ein Beispiel eben für -6 ne ich

**[18:10]** nehme dann + 6 habe ich ein Bitmuster 0

**[18:12]** 10 100 auf dem rechten Teil Links sind

**[18:15]** noch mal vier führende Nullen ich muss

**[18:17]** ja auf 8 Bit kommen also wenn ich jetzt

**[18:19]** 8 Bit 2 Komplement als Beispiel wähle

**[18:22]** das kann ich invertieren ne dann wird

**[18:24]** dann plötzlich 111 1001 draus und noch

**[18:28]** mal inkrementieren dann gibt die letzte

**[18:30]** 1 zu n0 und die vorletzte 0 zu ein und

**[18:32]** ich bin fertig und das nun entstandene

**[18:35]** Bitmuster steht dann eben für die Zahl

**[18:37]** -6 kodiert im Zweier

**[18:40]** Komplement und warum ist das gut ich

**[18:43]** habe es beim inkrementieren ja schon

**[18:44]** erläutert ne und hier können Sie jetzt

**[18:46]** richtige Begeisterung empfinden ne

**[18:48]** addieren Sie mal -6 auf 44 ne das gibt's

**[18:51]** ja auch hier wieder so ein technischen

**[18:52]** Überlauf das passt nicht ins bid das

**[18:54]** neunte bit geht verloren das

**[18:56]** beabsichtigen wir aber so war das ja

**[18:59]** erstmal konstruiert das zweier

**[19:00]** Komplement wenn sie das machen von

**[19:02]** rechts nach links 0 + 0 ist 0 und so

**[19:04]** weiter will ich jetzt nicht alles

**[19:05]** durchgehen kommen sie letztlich auf de

**[19:07]** Bitmuster was für 38 steht und das ist

**[19:11]** natürlich nicht zufällig auch

**[19:12]** tatsächlich die korrekte Summe von was

**[19:15]** hat wir jetzt hier -8 und -6 und

**[19:20]** 44 die zurückrechnung geht übrigens

**[19:23]** genauso also wenn Sie eine Zahl haben

**[19:24]** die schon im Zweier Komplement ist und

**[19:27]** Sie sehen die ist negativ

**[19:29]** dann machen sie das gleiche sie merken

**[19:30]** sich das

**[19:31]** die ist negativ so sag das Vorzeichen

**[19:33]** kurz mal sich gemerkt und dann machen

**[19:36]** sie auch invertieren inkrementieren dann

**[19:39]** haben Sie irgendeine positive Zahl und

**[19:41]** das ist genau der Betrag dieser

**[19:43]** negativen Zahl also hier ist auch ein

**[19:45]** Beispiel wo das umgerechnet wird ne also

**[19:48]** 10 und

**[19:50]** 10 und so kommt man dann letztich auf

**[19:52]** das Bitmuster nach invertieren

**[19:54]** inkrementieren von 38 und das heißt eben

**[19:57]** die Zahl steht für die

**[20:01]** -38 werden wir dann also nicht heute

**[20:03]** aber nächste Woche in der Übung auch mal

**[20:07]** behandeln einige Zahlen kommen häufiger

**[20:10]** vor ne die sollte man im Prinzip auch im

**[20:13]** Kopf schnell umrechnen oder besser als

**[20:15]** rechnen finde ich ja immer wenn man nur

**[20:16]** hingucken muss also manche Sachen s

**[20:18]** einfach gut zu

**[20:20]** wissen hier sind so paar Beispiele also

**[20:23]** oft rifft man ja auf ganz viele Null

**[20:25]** Bits oder ganz viele ein Bits so in der

**[20:27]** gelebten axis ne und die lassen sich

**[20:30]** auch tatsächlich sehr gut umrechnen ich

**[20:31]** hatte das ja auch schon erwähnt also

**[20:33]** hier ist jetzt das Beispiel für bites ne

**[20:35]** also für acht bittige Zahlen im Zweier

**[20:38]** Komplement wenn alle Bits 1 sind könnten

**[20:41]** sie jetzt losrechnen ne also

**[20:43]** -18 + 64 + 32 und so weiter das kann man

**[20:47]** machen ist die Minute auch rum oder so

**[20:49]** ne man kann aber direkt hingucken und

**[20:51]** sagen ist -1 weil wenn alle Bits gesetzt

**[20:53]** sind ist immer -1 muss ich nicht

**[20:57]** nachrechnen oder umgekehrt wenn es ganz

**[20:59]** viele Nullen gibt ne da die Zahl 1 se

**[21:01]** Nullen und das kommt wieder eine 1 ganz

**[21:04]** links ne das steht für die -28 ganz

**[21:07]** rechts für die 1 na ja das kann wohl

**[21:09]** jeder addieren macht -127 ne also auch

**[21:13]** das kann ich kurz hingucken ganz klein

**[21:15]** bisschen rechnen ne oder wenn ich sowas

**[21:18]** habe wie Null und ganz viele Einsen ne

**[21:20]** das ist ja sowieso eine normale positive

**[21:24]** Zahl da bräuchte ich kein zweier

**[21:26]** Komplement aber da sieht man eben auch

**[21:28]** das ist eins weniger als die 128 ne oder

**[21:31]** eben sowieso das Maximum für 8 Bit

**[21:34]** größer geht's ja nicht danach wird das

**[21:36]** negative Vorzeichen kommen also ist die

**[21:39]** 127 und so weiter ne seh noch so ein

**[21:42]** paar Beispiele ganz schön ist auch zu

**[21:45]** wissen wenn ein also das vorletzte

**[21:46]** Beispiel wenn Sie viele Einsen haben

**[21:48]** aber eine Null ne dann müssen sie das

**[21:51]** auch nicht wirklich groß ausrechnen im

**[21:53]** Sinne von dass Sie für jede eins da den

**[21:55]** sommanten bestimmen dann können Sie auch

**[21:57]** einfach sagen na ja wenn es die ull

**[21:59]** nicht gäbe wä es -1 und dann fehlt hier

**[22:02]** gerade ne die ull die für die

**[22:04]** Zweierpotenz 2 auf 4 steht ne also von

**[22:07]** rechts gezählt ist es dann sozusagen das

**[22:09]** fünfte bit ne äh 2 4 ist 16 ne das heißt

**[22:13]** ich kann von -1 einfach die 16 abziehen

**[22:16]** die hier fehlt und sehe sofort das ist

**[22:18]** die

**[22:20]** -17 na ja und 10 10 10 ist immer 42 die

**[22:24]** Zahl passt im Wertebereich das eine

**[22:26]** Meldung

**[22:26]** ja

**[22:29]** stellen Sie Ihre

**[22:32]** Frage was

**[22:35]** hochgeladen sie meinen die Folien immer

**[22:38]** nach der Vorlesung also finden aktuell

**[22:41]** finden Sie die Folien von der letzten

**[22:43]** Vorlesung fehlt die habe ich jedenfalls

**[22:46]** hochgeladen manchmal kann ich ein Fehler

**[22:47]** machen aber genau Vorlesung 1 ist

**[22:49]** hochgeladen Vorlesung 2 wird dann heute

**[22:51]** abend

**[22:56]** hochgeladen leider nicht ich muss auch

**[22:58]** manchmal was korrigieren ne sie merken

**[22:59]** ja manchmal schreibe ich was falsches an

**[23:01]** oder vielleicht finden wir auch ein

**[23:02]** Fehler auf einer Folie und deswegen

**[23:05]** mache ich das immer hinterher sie müssen

**[23:07]** ansonst aber nicht alles mitschreiben

**[23:09]** sie kriegen die Folien mein

**[23:13]** Service okay jetzt wieder so eine etwas

**[23:16]** größere Flughöhe wir gucken uns noch mal

**[23:19]** so ein Bitmuster an ne das hier könnte

**[23:22]** ja z.B eine Zahl im Zweier Komplement

**[23:24]** sein das haben wir gerade kennengelernt

**[23:26]** ne was ich jetzt hier aber mal betonen

**[23:28]** möchte manchmal gibt's auch so

**[23:30]** Missverständnisse bei Studierenden die

**[23:32]** sagen ja im Speicher stehen ja

**[23:33]** hexadezimale Zahlen manchmal gibt's

**[23:35]** solche Äußerungen wo ich immer so leicht

**[23:37]** Krampf und so nein im Speicher stehen

**[23:40]** bitte nur btmuster das kann z.B sein sie

**[23:42]** finden dieses btmuster ne 10 10 10 10

**[23:46]** das mag jetzt eine Zahl sein das könnte

**[23:49]** auch eine positive Zahl sein die einfach

**[23:51]** natürlich ausgedrückt also ohne zweier

**[23:53]** Komplement dann ist auch größer als

**[23:56]** 128 jetzt kann negative Zahl im Zweier

**[23:58]** Komplement sein ne irgendwo ist auch

**[24:00]** ausgerechnet dann wäre es die -86 da

**[24:03]** müsste ich jetzt auch ein bisschen

**[24:04]** rechnen es könnte aber auch ein Zeichen

**[24:06]** sein ne vielleicht in irgendeem Alphabet

**[24:09]** das gibt's z.B bei Lettin 1 ne da sehen

**[24:11]** sie dieses Zeichen verwendet man sehr

**[24:13]** selten das sogenannte weibliche

**[24:15]** ordnungszeichen gibt's auch Unicode ne

**[24:17]** den wir gleich kennenlernen also was ein

**[24:20]** Bitmuster bedeutet hängt immer von dem

**[24:23]** Kontext ab mit dem sie das Lesen ne sie

**[24:26]** können aber niemals sagen ich habe hier

**[24:28]** ein Bit das enthält genau diesen

**[24:29]** Buchstaben oder enthält genau diese Zahl

**[24:32]** das muss ihn mal klar werden ne also

**[24:34]** alle Bits müssen diesen Wert 0 oder 1

**[24:37]** annehmen und dann kann ich ein Kontext

**[24:39]** herstellen mit einer Bedeutung dann kann

**[24:41]** ich auch von Information sprechen bis

**[24:43]** dahin sind einfach nur Daten ne

**[24:45]** irgendwelche gespeicherten

**[24:49]** Bits jetzt fehlt uns als letztes noch

**[24:51]** für die Zahlen wir haben es auch kurz in

**[24:53]** letzten Vorlesung schon gemacht dass wir

**[24:55]** auch gebrochene Zahlen darstellen

**[24:57]** möchten verklar ein Computer kann nicht

**[24:59]** nur mit ganzen Zahlen rechnen er muss

**[25:01]** auch sowas wie ein halb oder ein Drittel

**[25:03]** oder ähnliches darstellen können

**[25:06]** vermutlich nicht alle reellen Zahlen sie

**[25:08]** wissen es gibt schon unendlich viele

**[25:10]** Brüche es gibt noch mal mehr also

**[25:12]** überabzelbar viele reelle Zahlen wenn

**[25:16]** ich im Speicher darstelle werde ich die

**[25:18]** also immer irgendwo mal abschneiden

**[25:19]** müssen runden müssen wir sagen

**[25:21]** approximieren das ist okay ne da kann

**[25:24]** man sich erstmal mit anfreunden aber wie

**[25:26]** mache ich das ne also wie kann ich jetzt

**[25:28]** sowas wie 2,25 oder so darstellen im

**[25:32]** Speicher als dezimale Zeichenkette oder

**[25:35]** so mit irgendwelchen ziffernchacs eher

**[25:38]** nicht ne also könnte ich machen aber das

**[25:39]** das wäre Speicherplatz verschwenden und

**[25:42]** besonders gut rechnen kann man mit

**[25:44]** Zeichenketten auch nicht also sprich ich

**[25:46]** brauch da sowas ähnliches wie das zweier

**[25:48]** Komplement also ein bittmuster was die

**[25:50]** Zahl eindeutig repräsentiert und was

**[25:52]** auch gut fürs rechnen geeignet ist und

**[25:54]** auch das gibt's natürlich ne und no das

**[25:57]** lernen sie eben kennen im Rahmen des

**[25:58]** ersten Semesters die sogenannten

**[26:01]** kleidkommazahlen hier schon mal der

**[26:03]** Hinweis manchmal werden Dinge

**[26:04]** unglücklich übersetzt im englischen

**[26:06]** heißt es floating point die Übersetzung

**[26:08]** to float gleiten ist also Gleitkommazahl

**[26:11]** es hat sich aber eingebürgert schon in

**[26:13]** der vorinternetzeit dass Menschen gesagt

**[26:15]** haben Fließkommazahl so so eine leicht

**[26:18]** unscharf Übersetzung es ist ja nicht

**[26:20]** beliebig falsch weil ob das Komma

**[26:22]** gleitet oder fließt na ja also gleiten

**[26:24]** passt besser aber na ja man merkt sich

**[26:27]** sofort dass es ein falsches Wort ist ähm

**[26:30]** das ging aber soweit vielleicht haben es

**[26:31]** einige von ihnen sogar in der Schule

**[26:32]** gelernt und der fließkommerzahl es haben

**[26:35]** leider auch Autoren verwendet und dann

**[26:36]** war es auch mal wahrscheinlich irgendeem

**[26:38]** Schulbuch gelandet oder so das kriegt

**[26:40]** man also heute nicht mehr so ganz raus

**[26:42]** ähm sie müssten also beide Wörter kennen

**[26:45]** damit Sie immer jemanden verstehen aber

**[26:47]** wenn sie selber benutzen sagen sie

**[26:49]** gewöhnen sich an Gleitkommazahl dass sie

**[26:52]** gleich einen richtigen Begriff verwenden

**[26:54]** und dieses Komma gleiten lassen das

**[26:56]** kennen Sie auch aus der Schule am

**[26:58]** stärksten glaube ich verwendet man es im

**[27:00]** Physikunterricht da hat man es ja

**[27:01]** manchmal mit sehr großen Zahlen zu tun

**[27:04]** hier ist ja so ein Beispiel wie Gewicht

**[27:05]** des Mondes oder Gewicht der Erde oder

**[27:07]** sowas ne das braucht man auch manchmal

**[27:09]** wenn man sowas ausrechnen will wie

**[27:11]** irgendwie Beschleunigung oder ne wie

**[27:13]** schwer bin ich auf irgendeinem Planeten

**[27:14]** die Formel ist gar nicht so schwierig ne

**[27:16]** aber dann brauchen Sie solche solche

**[27:18]** wpperzahlen wo irgendwas eine ein mit 30

**[27:21]** Null oder noch mehr drin vorkommt wo man

**[27:24]** schon oft gar nicht weiß wie die

**[27:25]** gesprochen werden ne da muss man schon

**[27:26]** eine Weile überlegen ne Milliarden

**[27:28]** Millionen Billionen Billiarden und so

**[27:29]** und das irgendwie abzählen ne braucht

**[27:32]** man aber nicht macht man auch nicht ne

**[27:34]** weil dafür gibt's diese schöne

**[27:35]** Darstellung mit Exponent und Basis ne

**[27:38]** also die Masse des Mondes gibt man dann

**[27:40]** eben an mit 7,346 X 10 27 kg ne weniger

**[27:45]** als die Hälfte wusst du das auswendig

**[27:47]** nehme ich an ne ab klar sowas kann man

**[27:48]** dann auch nachschauen also letztlich

**[27:51]** eine eine 7 ne mit 10 22 ist es also

**[27:55]** eine 7 danach folgen noch äh 22 weitere

**[28:00]** Ziffern die gehen natürlich jetzt hier

**[28:02]** verloren es ist eine Approximation

**[28:04]** bereits jetzt hier obwohl es gar keine

**[28:06]** gebrochene Zahl ist so wie es da steht

**[28:08]** aber so genau brauche ich auch die Masse

**[28:10]** des Mondes nicht ne oder wer sich ein

**[28:12]** bisschen auskenn in der Physik es macht

**[28:13]** auch keinen Sinn die Masse des Mondes

**[28:15]** Gramm genau anzugeben also erstmal

**[28:17]** kennen wir die nicht so genau und dann

**[28:19]** fallen da dauernd Meteoroiden drauf ne

**[28:21]** das heißt es ändert sich auch ständig ne

**[28:23]** das wä also eine völlig sinnfreie

**[28:26]** Genauigkeit ne und für die meisten

**[28:28]** Rechnungen genügen mir jetzt hier

**[28:30]** vielleicht 3 4 5 Ziffern und dann kann

**[28:32]** ich das so schön angeben so handlich ne

**[28:34]** 7,3 x 10 22

**[28:36]** z.B und dasselbe gilt auch für sehr

**[28:39]** kleine Zahlen das ist of in der Physik

**[28:41]** so dann hat man vielleicht ein Produkt

**[28:42]** von ein riesengoßen Zahl und von ein

**[28:44]** super kleinen Zahl mit klein ist jetzt

**[28:46]** nicht negativ gemeint sondern nahe bei

**[28:47]** Null ne z. das Gewicht eines Elektrons

**[28:51]** ne wusste ich jetzt auch nicht mehr

**[28:52]** auswendig dann 9 x 10- 31 es wäre 0,00

**[28:57]** ull und dann folgen 31 Nullen und dann

**[28:59]** kommt 9 1009 Kilogramm ne also klar so

**[29:03]** so ein Kilo ist auch erstmal hohes

**[29:05]** Gewicht ne und Elektron ist doch

**[29:07]** verschwindend klein deswegen diese

**[29:09]** irsinig kleine Zahl ne merk mal wenn man

**[29:12]** das multipliziert oder so da kommt man

**[29:13]** vielleicht irgendwann wie bei dies

**[29:15]** Physikaufgaben man hatte diese

**[29:16]** wpperzahlen rechnet irgendwas am Ende

**[29:18]** kommt was raus wie 2,50 oder so da

**[29:20]** wusste man auch die Formel stimmte wohl

**[29:22]** weil der Wert war am Ende wieder ganz

**[29:25]** verträglich also dieses diese Erkenntnis

**[29:28]** verwenden wir eben auch für gebrochene

**[29:30]** Zahlen im Computer ne da können wir auch

**[29:33]** diese sehr großen und diese sehr kleinen

**[29:35]** im Sinne von sehr nah bei Null liegenden

**[29:36]** Zahlen darstellen mit Computern rechnet

**[29:39]** man natürlich auch viele Dinge ne aus

**[29:40]** Wirtschaft aus Physik ne aus

**[29:42]** Ingenieurwissenschaft die sind ja nicht

**[29:44]** nur für sich da der gewisse Unterschied

**[29:47]** ist nur wir nehmen natürlich nicht die

**[29:48]** Basis 10 ne Basis 10 ist für Menschen ne

**[29:52]** diese unvollkommenen Wesen ne dieses

**[29:54]** Konstruktion eines Computers nur unnötig

**[29:56]** schwierig machen da nehmen wir duale

**[29:59]** Zahlen man kann das aber auch machen ne

**[30:02]** mit 1,011 irgendwie mal 2 hoch irgendwas

**[30:06]** das ist mathematisch gar nicht weiter

**[30:08]** aufwendig n das muss ih eben klar sein

**[30:11]** und mit dieser Idee ist es schon geboren

**[30:14]** ne wir speichern also eine sogenannte

**[30:16]** Mantisse das sind dann die Ziffern nach

**[30:18]** dem Komma ein Exponenten und müssen uns

**[30:23]** auf die Basis einigen die ist also immer

**[30:25]** zwei die müssen wir da nicht speichern

**[30:27]** und

**[30:28]** dann können wir sogenannte Kommazahlen

**[30:30]** darstellen da brauche ich jetzt mal

**[30:32]** einen ganz kleinen Exkurs ich habe beim

**[30:34]** letzten Mal leider etwas ungenau gesagt

**[30:36]** das viel mir erst ein als ich das Video

**[30:37]** geschnitten habe viel mir erst auf da

**[30:39]** habe ich gesagt die meisten also

**[30:42]** Deutschland ist ja eigentlich nicht so

**[30:43]** die Ausnahme wir benutzen das Komma die

**[30:45]** Amerikaner den Punkt ne

**[30:47]** und hab so angedeutet ne eigentlich nur

**[30:50]** Deutschland ein paar andere wenige

**[30:51]** Länder das war gar nicht richtig da habe

**[30:53]** ich sozusagen Deutschland Unrecht getan

**[30:57]** hier ist meine weltdarstellung ne also

**[31:00]** alle in grün dargestellten Länder

**[31:02]** benutzen das Komma ne und die blau

**[31:04]** dargestellten Länder den Punkt es gibt

**[31:06]** noch so komische Ausnahmen wie die

**[31:07]** Schweiz die benutzen irgendwie beides

**[31:09]** damit wir immer die Preise nicht richtig

**[31:11]** lesen können forstregel Kost immer alles

**[31:13]** das Doppelte oder so

**[31:15]** und natürlich noch Länder die jetzt halt

**[31:17]** irgendwie ein anderes System haben klar

**[31:18]** also hier ist das speziell sieht man bei

**[31:20]** den arabischen Ländern ja keine Frage

**[31:23]** sind das eventuell auch die Länder die

**[31:25]** immer Millionen und Millionen

**[31:26]** verwechseln

**[31:27]** das sind auch die Amerikaner

**[31:29]** genau

**[31:31]** darf genau ne also das ist in dem

**[31:34]** amerikanischen sagt man ja Million

**[31:35]** billion trillion und übersetzt hieße das

**[31:37]** Millionen Milliarde Billionen also

**[31:39]** trillion ist dann Billionen genau das

**[31:41]** ist das ist ein weiterer Grund weswegen

**[31:43]** diese gleitkommadarstellung super ist

**[31:45]** 109 weiß jeder das ist eine Milliarde

**[31:48]** dann können Sie die auch meinetwegen

**[31:50]** billion aussprechen guter Hinweis diese

**[31:53]** Unterschiede gibt's auch noch die

**[31:54]** Stimmen glaube ich aber nicht ganz mit

**[31:55]** diesen kommaunterschieden überein ich

**[31:57]** meine sogar auch im England also UK

**[32:00]** sagen die nehmen die andere Tausender

**[32:04]** Potenzen also dass die die haben sowas

**[32:06]** wie bilarde oder so auch wörtlich aber

**[32:08]** jetzt lehne ich mich gerade aus dem

**[32:10]** Fenster ich guck's noch mal nach

**[32:12]** nurfalls korrigiere ich mich nächste

**[32:14]** Woche ne genau und da sehen sie es sind

**[32:16]** tatsächlich sehr viele Länder die das

**[32:17]** Komma verwenden aber die coolen Länder

**[32:21]** sind blau auf Sicht der Informatik

**[32:23]** diejenigen die die Informationstechnik

**[32:25]** vorangebracht haben das war natürlich

**[32:28]** vor allem erstmal USA gerade wo vieles

**[32:30]** entwickelt wurde 50er 60er 70er Jahre

**[32:33]** war die USA eben schon führend die

**[32:35]** zusecomuter hatten irgendwann ausgedient

**[32:37]** ne es gab noch nix Dorf und andere aber

**[32:39]** trotzdem so die das ganze Silicon Valley

**[32:42]** die die die die

**[32:44]** hbleitertechnik alles diese Bausteine

**[32:46]** aus denen sich Computer zusammensetzen

**[32:48]** Netzwerke alles in den Vereinigten

**[32:51]** Staaten entstanden die Wissenschaft ist

**[32:53]** sowieso auch ziemlich Englisch ne

**[32:55]** manchmal lohnt es sich ja auch sich auf

**[32:56]** Begriff zu einigen und heute ist eben

**[32:58]** Englisch die Wissenschaftssprache und

**[33:02]** hinzu kommt noch sie sehen auch Indien

**[33:04]** und China ist dabei das heißt sind

**[33:06]** vielleicht gar nicht so viele Länder

**[33:07]** aber mit Indien China und den

**[33:09]** Vereinigten Staaten ist das schon mal

**[33:11]** ein ziemlich großer head count ich glaub

**[33:14]** man es aufwert hätten die blauen Länder

**[33:15]** also auch die Mehrheit nicht dass das

**[33:17]** demokratisch entschieden würde die USA

**[33:19]** haben es einfach festgelegt weil sie die

**[33:20]** Computer gebaut haben aber sie hätten es

**[33:22]** vielleicht sogar auch demokratisch

**[33:23]** abstimmen können und dann trotzdem

**[33:25]** gewonnen ne okay also es gibt viele

**[33:27]** Länder dies dieses Komma verwenden wir

**[33:29]** in der Informatik wenn wir mit Rechnern

**[33:31]** sprechen gerade so Programmiersprachen

**[33:34]** benutzen dann auch den Punkt wir in der

**[33:36]** Wissenschaft wir in der informati

**[33:37]** benutzen den Punkt es gibt so weniger

**[33:39]** Ausnahmen so im Consumer Bereich z Excel

**[33:42]** ne die Mutter aller Probleme aber Excel

**[33:44]** können Sie wirklich auf landestypische

**[33:47]** Einstellungen da können sie sagen ich

**[33:48]** hätte gern Deutschland Euro oder ich

**[33:50]** hätte gern US doollar und dann ändert

**[33:52]** sich plötzlich auch Komma und Punkt ne

**[33:54]** das heißt intern wird es geh ich mal

**[33:56]** geht stark davon a ich will es hoffen

**[33:58]** intern wird schon immer gleich

**[33:59]** gespeichert aber die Darstellung für den

**[34:01]** Nutzer dann wird aus sein Komma

**[34:04]** plötzlich ein Punkt oder umgekehrt ne da

**[34:06]** kann man es umstellen führt aber auch zu

**[34:08]** Problem beim Copy und Paste mit Excel

**[34:10]** Sheets ne gerade so in Konzernen also wo

**[34:13]** es z.B englische als auch deutsche

**[34:15]** Mitarbeiter gibt BW amerikanische als

**[34:17]** europäische wenn die dann hin und her

**[34:19]** kopieren mit text into Excel und raus

**[34:22]** gibt es manchmal schwerwiegende Probleme

**[34:24]** hatte ich auch schon bei einer

**[34:25]** Kollaboration das dann plötzlich eine

**[34:27]** Zeichenkette erkannt wurde weil da ein

**[34:29]** Punkt war und dann sind sie da am

**[34:30]** nachfriemeln deswegen aber wer Excel in

**[34:32]** der Wissenschaft benutzt der macht

**[34:34]** sowieso ein

**[34:36]** Fehler gut so viel zu dem Exkurs jetzt

**[34:40]** wollen wir gebrochene Zahlen speichern

**[34:42]** im Computer wie immer sagt man sich

**[34:45]** hätte ich gerne eine Anzahl bites die

**[34:47]** ich mir dafür reserviere häufig ist z.B

**[34:49]** sowas wie 32 byites eins ist ein

**[34:51]** bisschen wenig jetzt für die gebrochene

**[34:53]** Zahl in ein Bit kriegt man ja gerade mal

**[34:55]** 256 ganz gze Zahlen rein ne aber wenn

**[34:58]** ich vier bites nehme habe ich 32 Bits

**[35:01]** die kann ich so ein bisschen aufteilen

**[35:02]** ne wie funktioniert das ich brauche ein

**[35:05]** Standard wir näheren uns hier mal diesem

**[35:07]** Standard zunächst mal in dem gelben

**[35:09]** Bereich sehen Sie wie man das noch mal

**[35:11]** umrechnet also hier zu eränderung 1,11

**[35:14]** zu Basis 2 ist 1 dreiv oder eben 1,75

**[35:17]** weil ein halb und ein Viertel steht hier

**[35:19]** nach dem Komma ne so kann man das

**[35:21]** Rechnen und ich kann auch negative

**[35:24]** Zahlen ausdrücken 0,0 das ist der wie

**[35:27]** Null ne auch kein Problem ich habe

**[35:29]** möglicherweise eine periodische Zahl die

**[35:31]** kann ich im Zweifel irgendwie

**[35:32]** abschneiden vielleicht nicht nur

**[35:34]** abschneiden auch ein bisschen runden

**[35:35]** aber auch dafür gibt's Regel ne so ganz

**[35:38]** im Detail wie gerundet wird in den

**[35:40]** Standards will ich auch nicht

**[35:41]** einsteigen das wäre irgendwann

**[35:43]** undidaktisch ne sie wollen das

**[35:44]** Grundprinzip kennenlernen und dann muss

**[35:47]** ich noch wissen ich kann das Komma

**[35:48]** gleiten lassen das kennen wir schon wie

**[35:51]** gesagt aus der Physik oder so mit dem

**[35:53]** dezimalen System aus der Schule aber es

**[35:55]** geht genauso mit binären Zahlen z.B

**[36:01]** 101,1 mal 2 hoch 3 also zuur Basis 2 und

**[36:04]** dann mal 2 hoch 3 mal 8 aber es ist eben

**[36:07]** Basis hoch 3 ne ist dasselbe wie 1,001

**[36:11]** zu Basis 2 x 2 hoch 5 warum na wenn das

**[36:15]** Komma um zwei Stellen nach links gleitet

**[36:17]** muss ich damit das Gleichheitszeichen

**[36:19]** aufrechtterhalten werden kann den

**[36:21]** Exponenten um zwe erhöhen wie bei

**[36:24]** dezimalenzahlen wo ich sagen kann ne

**[36:26]** also 1,6 Millionen ist dasselbe wie

**[36:30]** 1600 Tausender ne also mal no d spricht

**[36:35]** man nicht so schön aus ne aber ist ein

**[36:36]** einfaches Prinzip also gleit das Komma

**[36:39]** nach links muss ich ein Exponenten also

**[36:40]** erhöhen git das Komma nach rechts da wir

**[36:43]** die Zahl ja größer muss ich den

**[36:45]** Exponenten um entsprechende Anzahl

**[36:47]** Stellen vermindern und dann bleibt die

**[36:49]** Zahl auch wieder

**[36:51]** gleich damit wir die darstellen können

**[36:53]** können wir hier was sehr schönes

**[36:55]** ausnutzen also binäre Zahlen haben nicht

**[36:57]** eine wunderbare Eigenschaft sie bestehen

**[36:59]** nur aus 1 und 0 das heißt auch ich kann

**[37:03]** alle binären zahlen also alle

**[37:05]** gebrochenen binären Zahlen mit Ausnahme

**[37:06]** der Null die fällt jetzt hier raus aber

**[37:08]** alle anderen haben irgendwo ein eins ein

**[37:11]** Bit ne also links oder rechts vom Komma

**[37:13]** und dann kann ich das Komma ja so

**[37:15]** schieben dass links vom Komma nur diese

**[37:17]** erste ein ist das geht immer wie g bis

**[37:20]** auf die Ausnahme Null für alle anderen

**[37:22]** Zahlen geht das ne das NN mal die

**[37:24]** normierte Darstellung ich bringe die

**[37:26]** also in diese Form plus- 1 Komma was wir

**[37:30]** jetzt hier als Punkt schreiben wohl

**[37:32]** gemerkt mathematisch Komma plus- 1 Komma

**[37:35]** und dann kommen diese mantisen Witz dann

**[37:38]** muss ich auch diese ein gar nicht

**[37:39]** speichern weil da ist ja immer eine ein

**[37:41]** für die Null machen wir wie gesagt eine

**[37:43]** Ausnahme das wird dann im Standard so

**[37:45]** festgelegt dass ein bestimmter Exponent

**[37:47]** steht D für eine Repräsentation der Null

**[37:49]** das sage ich nur dass ich jetzt keiner

**[37:50]** irgendwie Sorgen und die Null macht dass

**[37:52]** die da irgendwie vergessen wurde

**[37:54]** unterdrückt wird oder so ne natürlich

**[37:55]** gibt da technische Lösung okay ich kann

**[37:58]** also diese matissenbit speichern den

**[38:00]** Exponenten speichern das Vorzeichen

**[38:02]** speichern und fertig ist die Zahl wenn

**[38:05]** ich jetzt sowas habe wie 32 Bits ne okay

**[38:07]** eins ist Vorzeichen habe ich noch 31

**[38:09]** Bits dann muss ich nur noch so ein

**[38:11]** tradeof finden wie viel für Exponenten

**[38:13]** vielleicht 7 8 9 10 und wie viel für die

**[38:17]** Mantisse ne vielleicht 20 bis

**[38:19]** 25 dazu kann man nürlich ir eine Meinung

**[38:21]** entwickeln man kann viele Experten

**[38:23]** fragen das ist letztlich auch so

**[38:24]** geschehen hat man gefragt Chemiker und

**[38:27]** andere gitkommerazahlen haben eine

**[38:29]** enorme Bedeutung übrigens auch im KI

**[38:31]** Bereich bis heute da haben wir diese

**[38:32]** riesigen tensormatrizen mit ganz viel

**[38:34]** gleidkommer zahlen also das ist ja eine

**[38:38]** weitere Herausforderung heute die dann

**[38:40]** alle zu speichern und kurz um die

**[38:43]** Diskussion führt immer zu einem Ergebnis

**[38:46]** und das Ergebnis ist dann optimalerweise

**[38:48]** ein Standard und darauf hat man sich mal

**[38:51]** irgendwann geeinigt weil natürlich

**[38:53]** wollen sie das zahlen die ein Computer

**[38:55]** berechnet vom anderen dann weiter

**[38:56]** verarbeitet werden können dann wäre

**[38:58]** schlecht wenn der größeren Exponenten

**[39:00]** zulässt oder so ne solche Standards sind

**[39:03]** oft isostards ne das haben Sie schon mal

**[39:06]** ISO irgendwo gelesen in Deutschland

**[39:08]** gibt's auch diese dinen standandards z.B

**[39:10]** wie wie großes Papier din4 oder so da

**[39:13]** wird im Standard auch festgelegt wie

**[39:15]** viel Zentimeter das eben hat und hier

**[39:18]** ist es ähnlich eine Besonderheit ist in

**[39:20]** Amerika wird auch viel standardisiert

**[39:22]** von

**[39:24]** II sie merken das kann man schlecht

**[39:26]** sprechen das ist die Vereinigung der

**[39:28]** Elektroingenieure und dann später hat

**[39:30]** man eben auch die ganze Computertechnik

**[39:31]** Informatik mit hinzug genommen so ein

**[39:33]** bisschen ähnlich wie der deutsche VDE

**[39:35]** oder VDI gibt's glaube ich auch ne also

**[39:38]** eigentlich fast so eine Art

**[39:40]** Berufsverband aber die sind eben auch

**[39:41]** tätig als Normungsinstitut und deswegen

**[39:44]** gibt's viele von diesen sogenannten iple

**[39:46]** e Standards so wird's also gesprochen

**[39:48]** weil selbst Amerikaner ist

**[39:50]** II sehr unglücklich zu sprechen im

**[39:53]** längeren Satz iple e geht dann schneller

**[39:56]** also dreifach e heißt es dann übersetzt

**[39:58]** also da gibt eben ilee 754 und noch mal

**[40:00]** erweiterten oder geänderten Standard

**[40:02]** 754r wir sagen einfach kurz IEE 754 ist

**[40:05]** der Standard für kleidkommazahlen und

**[40:08]** dann ist es festgelegt der Standard ist

**[40:10]** recht groß und da gibt's wie immer auch

**[40:12]** viele besondere Ausnahmen die fast

**[40:14]** niemand auf der Welt beherrscht ne außer

**[40:16]** den drei Leuten die den Standard

**[40:17]** mitgeschrieben haben oder so aber das

**[40:19]** Wichtige ist das was dieser Tabelle

**[40:21]** steht sind die ersten beiden Zeilen das

**[40:24]** Verwenden eben auch gängige

**[40:25]** Programmiersprachen z.B Java was sie ja

**[40:27]** auch lernen jetzt im ersten Semester

**[40:29]** später vielleicht noch andere Sprachen

**[40:31]** natürlich können Sie in Java gebrochene

**[40:33]** Zahlen darstellen und dann wählen Sie

**[40:36]** z.B Single oder double als Datentyp ich

**[40:40]** glaube in Java heißen die anders ich

**[40:41]** habe immer so viele Programmiersprachen

**[40:43]** gleichzeitig im Kopf dass ich das dann

**[40:44]** auch vergesse ist es float und double in

**[40:46]** Java ja genau vielen Dank war nur 90%

**[40:49]** sicher zuletzt habe ich auch mehr mit

**[40:50]** pipen gemacht oder so jedenfalls das ist

**[40:53]** einmal für 32 Bit einmal für 64 Bit ne

**[40:55]** also für für 4 Bytes oder für 8 Bytes

**[40:58]** und der Standard legt dann einfach nur

**[41:00]** fest ja wie viel davon ist Mantisse wie

**[41:01]** viel ist Exponent und da hat man eben

**[41:04]** mal gesagt bit 8 Bit ist ein guter

**[41:06]** Exponent bei 4 Bytes ne und dann bleiben

**[41:09]** noch 23 Bit für die Mantisse ne also für

**[41:12]** die Genauigkeit sozusagen und bei 64 Bit

**[41:16]** hat man gesagt 11 bit Exponent mehr

**[41:18]** brauchen wir eigentlich nicht und der

**[41:20]** Rest ist dann hier noch viel genauere

**[41:24]** Mantisse daraus ergibt sich ein Wert des

**[41:26]** Exponenten ne der ist eben oben also in

**[41:29]** der vorletzten Tabellenspalte

**[41:31]** beschrieben ne also von -126 bis 127

**[41:35]** GTR da sehen sie da sind also ein paar

**[41:38]** Werte reserviert worden da geht's unter

**[41:41]** anderem um die Darstellung der Null man

**[41:43]** hat noch so ein paar andere so notte

**[41:44]** number haben Sie vielleicht schon mal

**[41:45]** gesehen also es gibt da so ein paar

**[41:46]** Ausnahmen aber wie gesagt ich will nicht

**[41:48]** zu tief einsteigen sonst geht diese

**[41:50]** grundmessage verloren wir haben einen

**[41:52]** Standard der legt einfach fest wie viel

**[41:55]** Exponenten mantisen bit es gibt ein

**[41:56]** Vorzeichenbit gibt es und dann kann ich

**[41:59]** die Zahl darstellen was muss der

**[42:00]** Standard noch machen die Reihenfolge

**[42:02]** festlegen wenn sie so ein so ein

**[42:05]** Information so eine so so ein Datum

**[42:07]** bekommen also ganz links ist das

**[42:09]** Vorzeichen dann folgen die acht

**[42:11]** exponentenbits also jetzt hier im Fall

**[42:13]** von 32 Bit und der Rest ist dann die

**[42:16]** Mantisse irgendeine Reihenfolge muss man

**[42:18]** festlegen die ist allerdings auch

**[42:20]** sinnvoll ist also letztlich willkürlich

**[42:22]** aber dann wählt man natürlich

**[42:23]** willkürlich etwas was technisch gute

**[42:24]** Eigenschaften hat das werden sie Übung

**[42:27]** auch noch mal kennenlernen leider gibt's

**[42:29]** hier eine aus didaktischer Sicht blöde

**[42:32]** Ausnahme technisch ist sie natürlich

**[42:33]** gerechtfertigt wir hatten ja gerade

**[42:35]** vorher das zweier Komplement

**[42:36]** kennengelernt der Exponent kann ja auch

**[42:39]** positiv oder Null oder negativ sein es

**[42:42]** böte sich also an den Exponenten einfach

**[42:44]** in diesen acht Bits im Zweier Komplement

**[42:46]** zu speichern jetzt wissen wir gerade wie

**[42:47]** es geht macht man

**[42:50]** nichtich hier waren die technischen

**[42:52]** Gründe so stark so zwingend dass man

**[42:54]** gesagt hat ah das ist ist jetzt eine

**[42:56]** Ausnahme da wollen wir ausnahsweise mal

**[42:58]** nicht das zweier Komplement nehmen

**[43:00]** also ich kann es schon mal so ein

**[43:01]** bisschen tesern das kommt eine Übung

**[43:03]** noch mal dran dadurch dass hier eine

**[43:04]** andere Codierung gewählt wird ist es

**[43:06]** super einfach die Zahlen zu

**[43:08]** vergleichen der Exponent wird also

**[43:11]** anders gespeichert und zwar wird die

**[43:12]** Basis auf 127 aufadidiert also wie gilt

**[43:16]** jetzt für die erste Zeile

**[43:18]** das heißt wenn z.B die Basis 1 ist wenn

**[43:20]** ich sowas habe ne wie 1 x 2 hoch 1 das

**[43:23]** wä jetzt die Darstellung von 1 von der

**[43:26]** Zahl 2 ne also dann ist die Basis 1 dann

**[43:29]** speichere ich dort keine 1 ich speichere

**[43:30]** die

**[43:31]** 128 wenn es die -1 wäre speicher ich die

**[43:34]** 126 ne also ich muss die Basis wieder

**[43:37]** abziehen beim rückrechnen diese

**[43:40]** Basiswert

**[43:42]** 127 nicht zu verwechseln mit der Basis 2

**[43:45]** von der Zahl wie gesagt das ist jetzt so

**[43:47]** ein bisschen unglücklich ich hätte es

**[43:48]** manchmal gerne dass so Standards viel

**[43:50]** einfacher noch wären damit man sie

**[43:52]** leichter vermitteln kann aber ja die

**[43:54]** denen ja technischen Herausforderungen

**[43:57]** und Optimierungen deswegen gibt's hier

**[43:59]** mal so eine Ausnahme der Exponent wird

**[44:01]** also auf 127 addiert und dann einfach

**[44:03]** als ganze Zahl

**[44:05]** gespeichert kann man sich aber auch

**[44:07]** merken reicht das schon tatsächlich

**[44:10]** reicht das also jetzt haben sie den

**[44:11]** Standard schon kennengelernt sie müssen

**[44:13]** nicht diese vielen h Seiten lesen wie

**[44:15]** gesagt da werden viele andere

**[44:16]** Kleinigkeiten noch geregelt wir machen

**[44:18]** das mal eben ne das wäre auch ich will

**[44:21]** sie nicht erschrecken aber wie beim

**[44:22]** letzten Mal schon gesagt Angst ist ein

**[44:24]** super Motivator manche Dinge müssen Sie

**[44:26]** einfach können im Laufe des Semesters

**[44:28]** das kommt z.B manchmal in der Klausur

**[44:30]** dran von wegen ich will sie nicht

**[44:32]** erschrecken aber das ist der Grund warum

**[44:33]** ich jetzt kurz die triggerwarnung

**[44:35]** ausgesprochen habe also 2,25 umrechnen

**[44:39]** in i 754 wä so eine klausuraugabe dann

**[44:42]** rechnen sie da 5 bis 10 Minuten und

**[44:44]** tragen das Bitmuster ein auf dem PC sie

**[44:47]** wissen ja es ist eine Klausur am PC

**[44:48]** vorher rechnen Sie es auf Papier aus

**[44:51]** z.B wie geht das wie immer sage ich ist

**[44:54]** ganz einfach ne die 2 ist 10 ein viel

**[44:58]** ist01 ne hat wir letzte Woche geklärt

**[45:00]** also

**[45:02]** 10,01 das wird jetzt noch normiert das

**[45:04]** heißt das Komma wird so geschupst dass

**[45:07]** links davon nur eine ein steht geht hier

**[45:09]** schnell ich muss es nur um eins nach

**[45:10]** links schieben dann habe ich

**[45:13]** 1,001 ja mal 2 ho 1 ne das muss ich

**[45:17]** natürlich jetzt merken das ist mein

**[45:19]** Exponent wenn da keine wenn da kein

**[45:21]** Exponent steht dann kann man sich immer

**[45:23]** vorstellen da steht mal 2 ho 0 20 ist 1

**[45:26]** ne mal 1 tut nichts ne das ist das was

**[45:29]** man weglassen kann jetzt schreibt man es

**[45:31]** künstlich hin zumindestens in Gedanken

**[45:33]** damit ich die 0 inkrementieren kann um

**[45:35]** auf die 1 zu kommen also Komma 1 nach

**[45:37]** links heißt 0 muss um ein erhöht werden

**[45:40]** also mal 2 ho 1 ja 1,001 Z Basis 2 x 2 1

**[45:45]** ist jetzt die normierte Darstellung

**[45:47]** diese Zahl kann ich jetzt damit in diese

**[45:50]** al i74 Darstellung überführen das

**[45:53]** Vorzeichenbit ist 0 weil ull ist positiv

**[45:56]** 1 ist negativ die Zahl ist positiv ne

**[45:59]** nichts zu tun ull ist übrigens hier

**[46:01]** tatsächlich auch doppelt besetzt aber im

**[46:03]** Zweifel hat ull ein positives Vorzeichen

**[46:06]** wenn sie jetzt überlegen beim Umrechnen

**[46:08]** okay dann kommt der Exponent und

**[46:12]** der Exponent ist hier 1 wie gesagt der

**[46:15]** wird aber nicht gespeichert und zweier

**[46:17]** Komplement der wird auf 127 addiert und

**[46:19]** dann gespeichert die Zahl 128 der kann

**[46:22]** ich es aber auch schnell ansehen ist die

**[46:23]** 1 mit 7 null das sind also die nächsten

**[46:26]** acht Bits ne jetzt habe ich neun von 32

**[46:30]** Bits bereits da ausgefüllt zum Schluss

**[46:32]** kommt noch die

**[46:34]** Manesse und jetzt sehen sie auch warum

**[46:36]** es z.B eine gute Idee ist diese Matisse

**[46:39]** genauso zu codieren wie sie hier codiert

**[46:41]** wird weil wir haben ja ein Problem noch

**[46:43]** zu lösen das hatte ich jetzt noch nicht

**[46:45]** erwähnt das wurde h so ganz nebenbei

**[46:47]** erschlagen aber man muss es mal erwähnen

**[46:48]** dass sie auch merken was was so

**[46:50]** schiefgehen kann bei der

**[46:51]** Standardisierung ich hatte vorhin so

**[46:53]** nebenbei gesagt so ein Bit ist wed ull

**[46:56]** oder 1 es kann nicht plus oder minus

**[46:58]** sein ein Bit kann auch nicht leer sein

**[47:00]** sie können nicht sagen liebes RAM mach

**[47:03]** erstmal aus allen bit ein Space ich

**[47:04]** überlege mir jetzt ob die ull oder ein

**[47:06]** werden das geht nicht ne also wenn Sie

**[47:08]** das irgendwie einschalten initialisieren

**[47:10]** wie auch immer mit stromversorgen sind

**[47:12]** da Nullen und Einsen drin und sonst

**[47:13]** nichts wir brauchen aber nicht 23 Bits

**[47:17]** für die Mantisse ne wir haben ja hier

**[47:19]** nur drei Bits

**[47:20]** 001 was machen wir mit den anderen wir

**[47:23]** lassen die einfach auf Null

**[47:26]** und das ist auch gut so weil Nullen die

**[47:29]** nach dem Komma folgen am Schluss der

**[47:31]** Zahl sozusagen haben kein mathematischen

**[47:34]** Effekt also nur um das einmal

**[47:37]** aufzuschreiben das die Zahl 1,1 ist in

**[47:40]** jedem System dieselbe wie

**[47:43]** 1,10 das sind also folgende Nullen die

**[47:46]** kann ich hinschreiben oder auch nicht

**[47:48]** die machen nichts die die Zahl bleibt

**[47:50]** gleich ne deswegen ist das hier gut

**[47:51]** gemacht in dem Standard die die Null

**[47:54]** Bits die dann übrig bleiben die können

**[47:56]** auch übrig bleiben die ändern den Wert

**[47:58]** nicht es gibt auch diese führende Nullen

**[48:00]** ne das können sie ich kann es auch schon

**[48:01]** eine Zahl so schreiben 07 das ist

**[48:04]** dieselbe Zahl wie 7 ne das kommt im

**[48:06]** anderen Kontext vor dass wir sagen

**[48:07]** führende Nullen können wir ignorieren

**[48:09]** z.B ne weil die mathematisch eben keine

**[48:12]** Bedeutung haben hier haben es aber nur

**[48:14]** mit diesen folgenden Nullen zu tun und

**[48:16]** da gilt das aber auch nur ganz rechts

**[48:17]** nach dem Komma wo die kein Unterschied

**[48:20]** machen also das passt hier wird also die

**[48:22]** Zahl codiert

**[48:24]** 1,001

**[48:26]** ne wie gesagt die kann ich ignorieren

**[48:27]** die folgenden Nullen es bleibt die Zahl

**[48:30]** die letztlich zwe Viertel in unserem

**[48:32]** System

**[48:33]** darstellt so wird die also codiert war

**[48:37]** nicht wirklich schwierig man muss sich

**[48:38]** das nur mal merken mit der Reihenfolge

**[48:40]** und dann kann man loslegen ich glaube

**[48:42]** ich hat ein der Klausur sogar diese

**[48:44]** Grafik die sie da sehen im weiteren

**[48:45]** Sinne auch angegeben also ich habe noch

**[48:47]** nicht mal von ihnen erwartet also von

**[48:49]** ihren Vorgängern erwartet dass die dann

**[48:52]** ganz genau wissen dass Exponent kommt

**[48:54]** und dann man tisse oder so aber das

**[48:56]** Umrechnen an sich das muss man eben

**[48:58]** verstanden

**[48:59]** haben gut jetzt haben s aber erstmal

**[49:02]** genug über Zahlen nicht dass es nicht

**[49:03]** noch viele weitere Standards gäbe aber

**[49:05]** wir wollen ja so ein bisschen aufbauen

**[49:07]** jetzt s Sie schon mal in der Lage

**[49:09]** positive ganze Zahlen die Null negative

**[49:12]** ganze Zahlen darzustellen und auch

**[49:14]** gebrochene zahlen und sogar ein Standard

**[49:17]** kennengelernt also mehrere wenn wir das

**[49:19]** zweier Komplement noch h zunehmen wie

**[49:21]** man das im Computer

**[49:23]** repräsentiert können wir an dieses

**[49:25]** Teilthema erstmal ein Haken machen die

**[49:28]** Übungen werden da jaazu noch kommen dass

**[49:29]** sie das so ein bisschen auch

**[49:30]** kennenlernen hier als zwischenschman ich

**[49:33]** sagemer ich beobachte gerne Informatik

**[49:36]** im Alltag das ist so ein schönes

**[49:38]** Beispiel wenn Sie übrigens auch so ein

**[49:39]** Beispiel mal irgendwo sehen oder finden

**[49:40]** schicken Sie es mir ruhig zu die werden

**[49:42]** immer so schnell alt ne das ist aber

**[49:44]** jetzt gar nicht so super alt hier war

**[49:46]** eine wetterveuersage irgendwo in Amerika

**[49:48]** in der Nähe von Omaha wie man sieht ne

**[49:50]** und mitten in der wetterfsage kam dieses

**[49:52]** Fensterchen hoch ne möchten Sie auf

**[49:54]** Windows ze upgraden ne also natürlich in

**[49:58]** dem Moment sehr peinlich vor allem

**[49:59]** konnte keiner mehr die Wetterkarte sehen

**[50:01]** und die nette junge Dame konnte das

**[50:03]** Fenster nicht schließen weil sie einfach

**[50:04]** nur vor diesem Bildschirm tanzt also

**[50:06]** mehr macht so eine Ansagerin da wohl

**[50:07]** nicht ne und es dauerte da ein bisschen

**[50:09]** bis die Regie die die Maus gefunden

**[50:11]** hatte und diesen Knopf gedrückt hatte ne

**[50:13]** also dem Kontext natürlich lustig und

**[50:15]** harmlos aber stellen sich mal vor sie

**[50:17]** fahren irgendwie rückwärts mit dem 40

**[50:19]** Tonner haben so ein Display wo sie nach

**[50:20]** hinten gucken und dann geht dann

**[50:22]** plötzlich zum Fenster auf und sie sehen

**[50:23]** da nichts mehr und sie haben keine Maus

**[50:24]** um das wegz klicken oder so dann wäre

**[50:27]** das mindestens ärgerlich wenn ich sogar

**[50:29]** gefährlich ne weil sie ja dann sofort in

**[50:31]** die Eisen gehen müssten ja genau also

**[50:33]** wie gesagt hier war es noch halbwegs

**[50:35]** lustig dass sowas nicht passiert ne

**[50:38]** daran müssen sie später mal in der

**[50:40]** Zukunft arbeiten ne wir brauchen hier

**[50:42]** genaue

**[50:44]** wetterfeuersagen okay zurück zu den

**[50:46]** Speicherzellen hat eben schon mal

**[50:49]** erwähnt ne also so bittmuster kann alles

**[50:51]** Mögliche bedeuten das hier kann z.B die

**[50:53]** Zahl 42 sein

**[50:56]** ja oder auch gar keine Zahl ne das ist

**[50:59]** also das Thema was ich jetzt anschneiden

**[51:01]** möchte wir brauchen natürlich bei

**[51:03]** informatikgrundlagen nicht nur die

**[51:05]** Möglichkeit Zahlen darzustellen die sind

**[51:07]** schon super wichtig ne also das Rechnen

**[51:09]** mit Zahlen ist ein wesentlicher

**[51:11]** Bestandteil von vielen Algorithmen nicht

**[51:13]** immer unbedingt so komplex große Zahlen

**[51:15]** oder stark gebrochene oder so aber viele

**[51:18]** Algorithmen wenn es so eine vorschleife

**[51:21]** ist oder sowas die man eben bis 10 zählt

**[51:22]** also viele Algorithmen haben mit Zahlen

**[51:25]** zu T

**[51:26]** aber eben Zeichen brauchen wir auch ne

**[51:28]** sei es nur um mit den Menschen zu

**[51:31]** kommunizieren wir möchten natürlich auch

**[51:33]** vielleicht mal unser Alphabet

**[51:35]** repräsentieren im Computer ne oder

**[51:38]** weitere Symbole Satzzeichen oder was

**[51:41]** anderes irgendwie textuell darstellen

**[51:44]** emojis ne kam später auch auf ne zu

**[51:47]** Beginn allerdings weniger ne am Anfang

**[51:50]** wo man so richtig die Standardisierung

**[51:52]** begonnen hatte da gehen wir jetzt zurück

**[51:55]** zurü 60 Jahre zurück ungefähr also in

**[51:58]** den 60er Jahren war das gleichzeitig

**[52:00]** auch der ASK Coach wurde damals aus der

**[52:03]** Taufe gehoben ein amerikanischer

**[52:05]** Standard kann man sagen also aski steht

**[52:08]** für American Standard code information

**[52:11]** interchange der ist jetzt also gut

**[52:13]** später wurde letztlich auch ist auch

**[52:14]** aufgegangen internationalen Standards

**[52:16]** aber der wurde jetzt speziell mal in

**[52:18]** Amerika gebraucht ne zu der Zeit hatten

**[52:22]** Computer eben so eine gewisse Maturität

**[52:24]** erreicht in der nächsten Vorlesung oder

**[52:26]** übernächsten sehen wir auch diese

**[52:28]** historische Entwicklung mal kurz ne

**[52:30]** deswegen nur so viel in den 60er Jahren

**[52:34]** wurden populär bekannt oder vielleicht

**[52:36]** auch erstmals gebaut bei einigen

**[52:38]** Herstellern sogenannte Terminals ne also

**[52:41]** das waren so Bildschirme mit einer

**[52:42]** Tastatur dran wo man eben einen Rechner

**[52:44]** benutzen konnte vorher war das wirklich

**[52:46]** nur Lochkarte Lämpchen oder irgendwie

**[52:48]** sowas und jetzt tatsächlich Terminals

**[52:51]** dazu brauch dafür brauchte ich natürlich

**[52:52]** eine Darstellung dieser Zeichen ich hat

**[52:54]** so eine Tast ähnlich wie bei der

**[52:56]** Schreibmaschine und man braucht dann ein

**[52:58]** Code mit Code ist übrigens hier in dem

**[53:01]** praktischen Kontext nur gemeint jedes

**[53:03]** Zeichen bekommt eine Nummer also ein

**[53:05]** Code ist einfach eine Abbildung ne von

**[53:07]** einem Zeichen oder Wortvorrat in ein

**[53:09]** anderen eine andere Menge ne es hat

**[53:12]** nichts mit geheim zu tun das das liest

**[53:15]** man manchmal oder hört man manchmal wenn

**[53:16]** Journalisten über irgendwas berichten da

**[53:18]** ich it Sicherheit ja als Schwerpunkt

**[53:20]** habe habe ich da so ein besonderes

**[53:21]** offenes Ohr und habe ich schon mal so

**[53:23]** Formulierungen gehört weil der das wer

**[53:26]** ich ih nicht vor der Reporter war kein

**[53:27]** Informatiker der kann sich nicht mit

**[53:28]** allen Themen auskennen und der sagte

**[53:30]** dann sowas wie ja als erstes hatten die

**[53:33]** Hacker den geheimen amerikanischen aski

**[53:36]** Code gehackt und die Nummer

**[53:37]** herausgefunden oder so ne nein der ASK

**[53:42]** Code wird nicht gehackt ne also das wäre

**[53:44]** so wenn ich sag der Hacke hat das

**[53:45]** lateinische Alphabet gehackt und

**[53:47]** festgestellt das vorletzte Zeichen ist y

**[53:50]** also das kann man auch einfach

**[53:52]** nachgucken ne ist kein Geheimnis so ist

**[53:55]** ist auch mit diesem aski Code also ein

**[53:57]** Code ist wie gesagt eine Abbildung kein

**[53:59]** Geheimcode ne das Wort gibt's sowieso

**[54:01]** nur außerhalb der Informatik der

**[54:03]** Geheimcode

**[54:05]** wir sprechen einfach von Codierung und

**[54:09]** ja man hatte wie gesagt eigentlich so so

**[54:11]** ein Bid ungefähr um um diese codezeichen

**[54:15]** durchzunummerieren man hatte eine

**[54:16]** gewisse Anforderung ne Amerikaner

**[54:19]** sollten Texte tauschen können also

**[54:20]** sprich die englische Sprache sollte

**[54:22]** codiert werden können ein paar

**[54:24]** Satzzeichen ein paar Sonderzeichen auch

**[54:26]** damit man programmieren konnte also auch

**[54:28]** Programmiersprachen sind grundsätzlich

**[54:30]** alle in aski aus also s nicht ausführbar

**[54:33]** also sind codierbar ne also

**[54:35]** Computerprogramme in praktisch allen

**[54:37]** Programmiersprachen kann ich auch mit

**[54:38]** aski codieren man nimmt natürlich heute

**[54:41]** größeren Zeichensatz damit man direkt

**[54:43]** gewisse Zeichen reinschreiben kann dann

**[54:44]** nicht irgendwie mit einer Sequenz

**[54:46]** umcodieren muss aber die Grundidee ist

**[54:48]** eben mit aski habe ich alles zahlen

**[54:51]** Großbuchstaben Kleinbuchstaben

**[54:53]** Satzzeichen und die sonderzahl Zeichen

**[54:55]** insbesondere zum programmieren oder zum

**[54:57]** wissenschaftlichen Rechnen ne man hat

**[55:00]** allerdings gar nicht das ganze bit dabei

**[55:03]** ausgenutzt man wollte nur die ersten

**[55:05]** sieben Bits nutzen weil das achte bit

**[55:07]** war zu der Zeit sehr praktisch als als

**[55:10]** prüfsumm bit ne weil die Daten auch

**[55:12]** übertragen wurden und da konn ich immer

**[55:14]** bei jeder Übertragung gucken ob ob da

**[55:15]** was schief gegangen ist andererseit so

**[55:18]** ein bisschen traurig dass man sich

**[55:20]** gleich die Hälfte weggenommen hat dieses

**[55:23]** Vorrats weil irgendwann be dieser

**[55:25]** Entscheidung war natürlich auch klar die

**[55:27]** Amerikaner das kann man ih nicht

**[55:28]** vorwerfen die gucken auf ihre Sprache

**[55:31]** die wussten auch dass wir Deutschen z.B

**[55:33]** noch drei kleine und drei große Umlaute

**[55:35]** und SZ haben dann haben die Schweden

**[55:37]** noch das Arm mit dem Kringel und die

**[55:40]** Franzosen noch axraph und axoneg und

**[55:42]** circonflex und so weiter das hätte eh

**[55:45]** nicht alles da reingepasst also wir sind

**[55:48]** in

**[55:49]** Amerika keine Umlaute ne der Code war

**[55:52]** fertig und sogar das erste Viertel der

**[55:55]** kurodzeichen sind auch keine Zeichen

**[55:57]** ähm das war allerdings äh nicht um die

**[56:00]** zu verschenken sondern man brauchte auch

**[56:02]** steuerinformation sie müssen sich

**[56:04]** vorstellen es gab diese Terminals und

**[56:06]** auch Drucker also das war so die

**[56:08]** Herausforderung ich schreib was der

**[56:10]** Computer führt vielleicht aus und später

**[56:11]** druckt de Ergebnis aus ne und äh ein

**[56:15]** Drucker hat man da so angesehen wie wie

**[56:17]** eine elektrische Schreibmaschine ich

**[56:19]** denke fast alle von ihnen haben wir mal

**[56:20]** Schreibmaschine zumindest mal gesehen od

**[56:22]** vielleicht sogar mal als Kind irgendwie

**[56:23]** mal drauf rumgehauen ne

**[56:25]** da gibt's so ein Prinzip dass ich eine

**[56:27]** Taste drücke dann bewegt sich so ein

**[56:28]** Wagen oder das Papier in die andere

**[56:30]** Richtung je nachdem wie man das baut und

**[56:32]** irgendwann gibt's auch so ein Bing ne da

**[56:34]** weiß ich die Zeile ist gleich zu Ende

**[56:35]** jetzt muss ich Silbentrennung machen

**[56:36]** mach so eine Handbewegung ne und dann

**[56:38]** wird also ihrre Sicht so und dann wird

**[56:41]** der Wagen zurückgeschoben und ich kann

**[56:43]** wieder links die nächste Zeile schreiben

**[56:45]** und das wurde hier alles mitgesteuert ne

**[56:47]** also der Wagen Rücklauf das Vorziehen

**[56:50]** des Papi um eine Zeile ich konnte also

**[56:52]** auch sagen ich überschreib noch mal die

**[56:54]** Zeit so kann man sogar manche

**[56:55]** Sonderzeichen mit konstruieren dass man

**[56:57]** die Zeichen noch mal überdruckt hat ja

**[57:00]** oder auch das ganze Papier auswerfen

**[57:01]** also next page ne für all sowas braucht

**[57:04]** man Zeichen Tabulatoren ne für Tabellen

**[57:07]** ne das sind diese ersten beiden Spalten

**[57:09]** alle kenne ich auch nicht viele davon

**[57:12]** werden glaube ich auch seit Jahrzehnten

**[57:14]** nicht mehr wirklich benutzt ne aber

**[57:16]** damals war das eben gerade mit dieser

**[57:18]** Technologie die man da vor Augen hatte

**[57:20]** wichtig

**[57:22]** dass man wirklich ja 32 nicht druckbar

**[57:25]** Steuerzeichen hier noch untergebracht

**[57:27]** hat auch so schöne gimmiics wie z.B das

**[57:30]** Zeichen 7 ist do s ja genau das habe ich

**[57:32]** noch kennengelernt meine homecputerzeit

**[57:34]** das heißt Bell auf Deutsch also wenn man

**[57:37]** das jetzt ausschreibt mit 2 l auf

**[57:38]** Deutsch Klingel und das war die Funktion

**[57:41]** sie konnten an Ihren Drucker eine sie

**[57:42]** schicken dann macht er haben sie

**[57:44]** gefunden also kan sein sie haben vi

**[57:46]** mehrere Drucker irgendwo einer hat

**[57:48]** Papierstau und dann wollen sie gucken wo

**[57:49]** steht der eigentlich schicken sie ihben

**[57:51]** S und er klingelt so wie heute

**[57:53]** Handyfinder oder oder so ne also auch

**[57:55]** solche Funktion beim Terminal ähnlich

**[57:57]** konnen sie ne macht das plich bing bing

**[57:59]** bing oder so wenn es diese Zahl Sieben

**[58:01]** liest ne das geht übrigens auch noch bis

**[58:03]** heute das nervt bis heute kann man fast

**[58:04]** sagen genau die sind also abzuziehen

**[58:08]** dann bleiben noch

**[58:09]** na ja so knapp 90 Zeichen oder so und

**[58:14]** das hat eben noch gereicht um die

**[58:15]** wichtigsten Zeichen

**[58:17]** unterzubringen man schreibt das auf

**[58:19]** texadezimal da sehen sie auch schon

**[58:21]** diese Tabellendarstellung also

**[58:23]** zweiziffrig also für bit reichen sowieso

**[58:25]** zwei Ziffern

**[58:27]** das die erste Ziffer geht von 0 bis 7 ne

**[58:30]** weil wie gesagt man benutzt du das halbe

**[58:31]** bit das erste Bit ist also immer null

**[58:34]** und die zweite Ziffer entsprechend 0 bis

**[58:37]** F und dann kann ich z sagen das Zeichen

**[58:39]** 200 Hex ist das bacee oder das Zeichen

**[58:43]** 41 Hex ist das große a ne also ein paar

**[58:47]** Sachen weiß man irgendwann auswendig ja

**[58:49]** genau 41 das große A 61 das kleine a 30

**[58:54]** ne die Ziffer Null die könnte man

**[58:56]** auswendig wissen dann kann man sehr

**[58:57]** schnell von Hand codieren oder

**[58:58]** irgendwelche Fehler mal diebagen oder so

**[59:00]** dafür sind Kenntnisse von aski auch gut

**[59:03]** geeignet der ist zwar 60 Jahre alt der

**[59:05]** Code aber hier gibt's eine gewisse

**[59:09]** Aufwärtskompatibilität zu heutigen Codes

**[59:11]** ne das heißt mit dieser Interpretation

**[59:14]** wird ask bis heute benutzt und bis heute

**[59:16]** leiden wir auch darunter dass diese

**[59:18]** Umlaute da nicht drin sind glaub die

**[59:20]** Erfahrung haben wir alle schon mal

**[59:21]** gemacht z.B bekommen sieine email das

**[59:25]** wirklich reale E-Mail die ich jetzt erst

**[59:27]** V paar Jahren mal bekommen habe als die

**[59:28]** Folie gemacht habe da oben rechts ne und

**[59:32]** da ist irgendwas schief gegangen da hat

**[59:33]** jemand ein Text irgendwie aus dem PDF in

**[59:35]** die Mail kopiert eine Copy und Paste GLB

**[59:38]** der Absender hat ein Apple gehabt jetzt

**[59:41]** nicht nur die Anspielung ich weiß

**[59:42]** zufällig von wem die Mail kam und da

**[59:45]** sehen sie dann auf einem Blick okay

**[59:47]** codierungsproblem die Umlaute sind

**[59:49]** zerstört hier gibt's sogar noch so

**[59:51]** Seiteneffekte da wo man Umlaut war ist

**[59:52]** meistens noch ist manchmal noch das

**[59:54]** benach ch be Zeichen mit Fratze gegangen

**[59:57]** ne das schöne ist da sind wir mit der

**[01:00:00]** Sprache Deutsch aber noch privilegiert

**[01:00:01]** wir können die Texte im allgemeinen noch

**[01:00:03]** lesen ne da gibt's andere Sprachen sind

**[01:00:06]** praktisch alle Zeichen kaputt die sind

**[01:00:08]** da nicht so privilegiert ne aber wir

**[01:00:10]** merken ja okay das Wort Prüfung da oben

**[01:00:13]** da fehlt offenbar das Ü oder musste ne

**[01:00:16]** das SZ hat auch zur Zerstörung der

**[01:00:18]** nachbarzeichen geführt u und T da

**[01:00:21]** entstand dann ein unbekanntes Zeichen

**[01:00:22]** und schreibt der Computer manchmal sowas

**[01:00:24]** wie den schwarzen Balken beim

**[01:00:25]** Fragezeichen oder so oder hier ein

**[01:00:27]** cararo ne oder das Wort Ergänzung oder

**[01:00:30]** könnte ne also man kann das noch lesen

**[01:00:32]** die ASK Zeichen bleiben stehen sofern

**[01:00:34]** sie nicht zerstört worden sind ne aber

**[01:00:37]** natürlich gibt saubere Lösungen dafür

**[01:00:39]** mit aski kann man auch durchaus ein

**[01:00:41]** bisschen Grafik machen solche einfachen

**[01:00:43]** Zeichnungen und das wurde auch benutzt

**[01:00:46]** noch mindestens mal bisschen die 90er

**[01:00:48]** bei RFCs Ken ich z.B noch ne weil das

**[01:00:51]** schöne ist wenn ich so eine einfache

**[01:00:53]** Zeichnung mit aski machen kann kann dann

**[01:00:55]** brauch ich mir keine Gedanken machen wie

**[01:00:56]** der Empfänger irgendwie die Grafik da

**[01:00:58]** rauskriegt ne sowas wie ein grafikanhang

**[01:01:01]** oder solche Geschichten

**[01:01:03]** machen ja viele Dinge unnötig komplex ne

**[01:01:05]** wenn ich einfach nur Text übertragen

**[01:01:07]** möchte deswegen wurden eben viele

**[01:01:09]** Diagramme so mit askzeichen gemacht und

**[01:01:13]** das geht soweit dass es sogar aski Art

**[01:01:15]** gibt also Menschen die Kunst mit

**[01:01:18]** askzeichen machen ist vielleicht nicht

**[01:01:20]** immer so 100% ernst gemeint od

**[01:01:22]** vielleicht so ein nebenhobby manchmal

**[01:01:23]** von irgend so Nerd ne aber durchaus auch

**[01:01:26]** bekannte Künstler die sich da mal

**[01:01:28]** ausprobiert haben und dann ja mit

**[01:01:30]** askzeichen irgendwas gestaltet

**[01:01:33]** haben z. so ein coolen Schriftzug ne wie

**[01:01:36]** jetzt Informatik rein Wahl oder

**[01:01:41]** so ansonsten hat wir die Herausforderung

**[01:01:44]** also wir in Europa freuten uns über die

**[01:01:47]** amerikanische Computertechnik ich tue

**[01:01:49]** jetzt mal so als ob ich dabei war aber

**[01:01:50]** aski war noch vor meiner Geburt ne ne

**[01:01:53]** und so nach und nach nachdem auch klar

**[01:01:56]** wurde es gibt eine pcrevolution und ganz

**[01:01:58]** viele Computer werden auch in

**[01:02:00]** Mitteleuropa

**[01:02:01]** eingesetzt brauchten wir also die

**[01:02:04]** Möglichkeit wie können wir denn jetzt

**[01:02:05]** unsere Umlaute oder ne die können Sie

**[01:02:08]** etwas leiser sein da oben ich muss schon

**[01:02:10]** wieder lauter werden also wenn sich

**[01:02:12]** unterhalten wollen gerne am besten in

**[01:02:14]** der Bibliothek hallo Sie bitte auch ne

**[01:02:17]** der Raum ist nicht zum sich unterhalten

**[01:02:19]** da okay genau wie gesagt ansonsten da

**[01:02:21]** ist eine Tür gerne draußen sprechen

**[01:02:23]** genau also also wir brauchten auch

**[01:02:25]** Zeichen für unsere Umlaute und wie

**[01:02:27]** gesagt die anderen europäischen Nachbarn

**[01:02:30]** für ihre

**[01:02:31]** Sonderzeichen die erste Idee ist

**[01:02:33]** natürlich ach die Amerikaner waren ja

**[01:02:35]** nicht super unfreundlich die haben ja

**[01:02:36]** nur das halbe bid benutzt also haben uns

**[01:02:38]** ja ein Bit noch gelassen das heißt ja

**[01:02:40]** noch mal 128 Zeichen die sie gar nicht

**[01:02:43]** verwendet haben für aski und an denen

**[01:02:46]** hat man sich natürlich dann als erstes

**[01:02:47]** vergriffen und gesagt dort passen doch

**[01:02:50]** einige Sonderzeichen rein ne z.B

**[01:02:52]** deutsche Umlaute ne also insbesondere

**[01:02:55]** deutsch französisch sagen wir mal

**[01:02:57]** nordeuropäisch die teilen sich ja zum

**[01:02:59]** Teil solche Sonderzeichen und spanisch

**[01:03:02]** italienisch das das kriegt man da rein

**[01:03:04]** sind gar nicht so viele ne und

**[01:03:07]** dementsprechend so sind auch einige

**[01:03:09]** Hersteller vorgegangen

**[01:03:11]** die Standardisierung war etwas langsam

**[01:03:14]** und dann hatten wir auch so ein Effekt

**[01:03:16]** dass es eine Marktmacht gibt

**[01:03:17]** insbesondere von Microsoft ne die sind

**[01:03:20]** da manchmal recht reist und sagen ach

**[01:03:21]** wenn eh alle Microsoft Produkte

**[01:03:23]** verwenden dann legen wir einfach fest

**[01:03:24]** wie Umlaute codiert werden und dann sind

**[01:03:26]** die halt mit uns kompatibel oder nicht

**[01:03:28]** ne waren auch viele User erstmal

**[01:03:30]** zufrieden ne weil ihre Mailempfänger

**[01:03:32]** oder ihre worddateiempfänger hatten ja

**[01:03:34]** auch ein Microsoft Produkt und dann

**[01:03:36]** hat's funktioniert ist aber so ein

**[01:03:37]** bisschen gefährlich weil man es da nicht

**[01:03:39]** in der Hand hat wenn die mal was ändern

**[01:03:41]** und dann zwangsweise vielleicht den Code

**[01:03:43]** ändern oder so bei Microsoft nannte sich

**[01:03:45]** das dann codeepage und dann sehen sie so

**[01:03:47]** ein Ausschnitt aus einer Codepage ne wo

**[01:03:50]** dann z.B die deutschen Umlaute unter

**[01:03:52]** anderem ne zusammen mit anderen in

**[01:03:54]** Europa verbreiteten Sonderzeichen da

**[01:03:56]** eincodiert worden sind für größere Wert

**[01:03:59]** alss einbeit hat man sogar so grafische

**[01:04:00]** Elemente da konnte man so verschiedene

**[01:04:02]** Grautöne schraffieren das waren dann

**[01:04:04]** schon die etwas besseren Grafiken bevor

**[01:04:07]** es Grafikkarten gab die dann richtige

**[01:04:09]** Pixelgrafiken machen konnten das da

**[01:04:11]** merken sie so ein bisschen diese diese

**[01:04:13]** Zwischenstufen die Grafikkarten die

**[01:04:15]** ersten das werden wir auch nächste Woche

**[01:04:17]** noch genauer machen die war no super

**[01:04:18]** teuer deseswegen äh in den 80ern

**[01:04:21]** insbesondere sehr viele Grafiken so aus

**[01:04:23]** Zeichen letztlich zusammengesetzt wurden

**[01:04:25]** ne genau das war diese codeepage äh wie

**[01:04:28]** gesagt nicht standardisiert und äh

**[01:04:31]** dementsprechend auch weil es proprietär

**[01:04:34]** war wurden auch nicht wirklich alle

**[01:04:35]** Interessen dann berücksichtigt dann

**[01:04:37]** fallen da auch manchmal Sprachen

**[01:04:38]** herunter oder es entspricht vielleicht

**[01:04:40]** nicht so linguistischen Überlegungen wie

**[01:04:42]** man das genau einsortiert ne äh die ISO

**[01:04:47]** also der die Standardisierung die

**[01:04:48]** weltweite hat sich natürlich auch damit

**[01:04:49]** beschäftigt und hatte letztlich einen

**[01:04:51]** eigenen echten Standard herausgebracht

**[01:04:53]** und gesagt sagt okay wir brauchen so das

**[01:04:56]** für die verschiedenen Regionen weil die

**[01:04:58]** die Zeichen diese zusätzlichen 100

**[01:05:00]** Zeichen reichen nicht für alle dann

**[01:05:02]** machen wir einfach sowas wie Nordeuropa

**[01:05:05]** Mitteleuropa Westeuropa Osteuropa und

**[01:05:07]** dann später auch verschiedene Regionen

**[01:05:09]** in Asien und die bekommen alle sozusagen

**[01:05:11]** eine eigene codeepage für diese Zeichen

**[01:05:14]** größer gleich

**[01:05:15]** 128 das ist dann diese isonorm ne z.B

**[01:05:19]** Latin one das ist die jetzt für unsere

**[01:05:21]** Region geläufige da werden bis heute

**[01:05:24]** auch noch viele Webseiten mit codiert ne

**[01:05:27]** gewonnen hat aber letztlich der

**[01:05:29]** sogenannte Unicode den wir auch gleich

**[01:05:30]** noch mal kennengelernt kennenlernen

**[01:05:32]** werden da ist halt die Idee ist ja super

**[01:05:35]** dass ihr alle ihre eure Zeichen habt und

**[01:05:37]** die da unterbringen wollt aber lass uns

**[01:05:39]** doch mal für alle Zukunft das Problem

**[01:05:41]** erschlagen ne macht nicht so kurze

**[01:05:43]** bittmuster wo dann irgendwas nicht mehr

**[01:05:45]** reinpasst sonder macht mal so richtig

**[01:05:49]** zukunftskompatibel und wir machen ein

**[01:05:51]** Code wo jede spracheusagen alle fök ne

**[01:05:54]** alle

**[01:05:56]** Menschengruppen die da ein gemeinsames

**[01:05:58]** Alphabet also bezieht sich wie gesagt

**[01:05:59]** auch auf Satzzeichen wichtige Symbole

**[01:06:01]** haben die können das da alle

**[01:06:03]** unterbringen ist das standardisiert und

**[01:06:04]** wird nie wieder geändert und der Code

**[01:06:07]** Raum ist so groß dass wir auch zukünftig

**[01:06:09]** immer wieder was reintun können ne das

**[01:06:12]** ist so die Idee Unicode die ist ja in

**[01:06:13]** den 90er Jahren ausgearbeitet worden so

**[01:06:16]** die erste Idee war glaub ich so 88 od

**[01:06:18]** das erste paper da von Xerox die das

**[01:06:20]** vorgeschlagen haben wurde auch erst so

**[01:06:22]** ein bisschen belächelt weil viele zeich

**[01:06:24]** heißt natürlich auch der Rechner muss

**[01:06:25]** die alle grafisch darstellen er braucht

**[01:06:26]** dafür auch entsprechend Speicher ähm

**[01:06:30]** aber da schlägt irgendwann wieder

**[01:06:31]** morsches Gesetz ne heute kann das jedes

**[01:06:34]** Handy und Unicode hat sich

**[01:06:36]** durchgesetzt aber was genau steckt jetzt

**[01:06:39]** dahinter hier sehen Sie z.B diese

**[01:06:43]** Zwischenstufe ne diese isolettin one

**[01:06:46]** das war sozusagen die genormte

**[01:06:48]** Darstellung von europäischen

**[01:06:50]** Sonderzeichen also zu Beginn europäisch

**[01:06:53]** ähm mit Nummern ne die noch in ein Bit

**[01:06:56]** passen also größer sind als askzeichen

**[01:06:58]** aber kleiner gleich 255 sind ne und dann

**[01:07:01]** ergeben sich hier solche Tabellen sie

**[01:07:02]** sehen oben immer den aski Bereich und

**[01:07:06]** unten den den ja den ISO Bereich ne auch

**[01:07:09]** dort werden die ersten zwei Zeilen hier

**[01:07:12]** unbelegt wo die Sonderzeichen sind hat

**[01:07:14]** gewisse

**[01:07:15]** kompatibilitätsgründe und dann hat man

**[01:07:17]** genug Platz ne z.B für das deutsche Ö

**[01:07:19]** oder für das SZ ne oder für dieses

**[01:07:22]** skandinavische ö ne mit diesem Slash auf

**[01:07:25]** dem auf der runden Darstellung und so

**[01:07:28]** weiter ich räume auch ein ich weiß gar

**[01:07:30]** nicht wie alle diese Buchstaben

**[01:07:31]** ausgesprochen werden aber man hat sie

**[01:07:33]** schon mal gesehen das reicht für viele

**[01:07:36]** aber nicht für alle ne das merken sie

**[01:07:38]** schon also einige von ihnen kommen denke

**[01:07:39]** ich auch aus Regionen familiär haben sie

**[01:07:41]** da zumindestens auch die Fähigkeiten

**[01:07:43]** andere Schriftzeichen zu lesen die

**[01:07:45]** fehlen dann dort das wusste man

**[01:07:47]** natürlich damals auch also Latin one

**[01:07:49]** sozusagen Westeuropa erstmal zuerst da

**[01:07:51]** gehören wir auch dazu bei dieser Zählung

**[01:07:53]** dann gibt's noch Mittel

**[01:07:56]** südnorduropa na ja dann braucht man

**[01:07:57]** natürlich auch die anderen

**[01:07:58]** Zeichensysteme ne sie wissen in Russland

**[01:08:00]** wird kürilisch verwendet in Griechenland

**[01:08:03]** eben das griechische Alphabet und so

**[01:08:06]** weiter und auch die hat man mit

**[01:08:07]** reingenommen dann konnte man eben auch

**[01:08:10]** türkisch und nordisch und Thai und

**[01:08:12]** später noch baltisch keltisch und so

**[01:08:15]** weiter damit reinnehmen also eigentlich

**[01:08:18]** eine ganz nette Sache aber ein großer

**[01:08:20]** Nachteil ist hier sie können nicht

**[01:08:22]** wechseln also sie entscheiden ich habe

**[01:08:25]** hier einen Text oder eine Datei die ist

**[01:08:27]** codiert in Latin

**[01:08:29]** one Webseite sie wissen das ist so ein

**[01:08:31]** Auszeichnungssprache HTML und dann ist

**[01:08:33]** eben alles in Lettin one aber mitten im

**[01:08:36]** Text können sie nicht sagen jetzt

**[01:08:38]** zitiere ich vielleicht mal ein

**[01:08:39]** kyillisches Wort also ein russisches

**[01:08:41]** Wort in kyillischer Codierung oder so

**[01:08:44]** sie konnten also nicht umschalten das

**[01:08:46]** wusste man auch aber da war dieses so

**[01:08:49]** what ne sei froh dass du Umlaute hast ne

**[01:08:51]** und so viel RAM gab es auch noch nicht

**[01:08:54]** in den 80er ne also deswegen hauptsache

**[01:08:57]** ihr könnt damit arbeiten ne und dann

**[01:08:59]** können deutsche mit deutschen Kollegen

**[01:09:00]** Texte austauschen Griechen mit Griechen

**[01:09:02]** na ja und untereinander sollen die

**[01:09:04]** Englisch reden oder irgendwie das

**[01:09:05]** Problem anders lösen aber jedenfalls

**[01:09:07]** nicht mit einer gemeinsamen Datei ne das

**[01:09:09]** hat er schlecht nicht mehr reingepasst

**[01:09:11]** das war also aus heutiger Sicht W

**[01:09:14]** vielleicht sagen ein ein vernünftiger

**[01:09:16]** zwischenstatus aber sicherlich nicht die

**[01:09:18]** Lösung des Problems dass Menschen eben

**[01:09:20]** mehr Zeichen haben als nur das

**[01:09:22]** lateinische Alphabet ne wir haben auch

**[01:09:25]** immer noch das Problem mit deutschen

**[01:09:26]** Satzzeichen sie wissen vielleicht in

**[01:09:28]** Deutschland gibt also im Deutschen gibt

**[01:09:29]** es z.B öffnende und schließende

**[01:09:31]** Anführungszeichen die sehen anders aus

**[01:09:34]** als in Frankreich oder in England oder

**[01:09:36]** so ne und das hier wird alles hier super

**[01:09:39]** stark vereinfacht auf solche Zeichen die

**[01:09:41]** dann so ähnlich aussehen ne spricht eben

**[01:09:44]** auch für diesen

**[01:09:46]** Unicode gut den gab's dann auch den

**[01:09:49]** benutzen wir heute richtiges

**[01:09:51]** Erfolgsrezept ne und hier ist mal so

**[01:09:53]** richtig in die follen gegangen und

**[01:09:55]** gesagt alle Zeichen sollen da rein ja

**[01:09:58]** wie viel braucht man da eigentlich so

**[01:09:59]** okay alle Zeichen alle Satzzeichen

**[01:10:02]** wichtige Symbole ne und

**[01:10:05]** 16

**[01:10:06]** Bit gerade so ne also man kriegt

**[01:10:09]** wahrscheinlich hin mit 65 000 Zeichen

**[01:10:11]** wenn man so ein bisschen sparsam codiert

**[01:10:13]** aber da war ja früh die Aussage nicht

**[01:10:15]** schon wieder ne wir wollen nicht so ein

**[01:10:17]** Problem haben dann kommt dann irgendwie

**[01:10:19]** das nächste Volk was vielleicht dessen

**[01:10:21]** Schriftsprache vielleicht gerade

**[01:10:22]** wiedererkannt wird dann passt das nicht

**[01:10:23]** mehr rein das ist wieder so

**[01:10:25]** diskriminierend ne ist wieder nur

**[01:10:26]** englisch deutsch und so weiter drin aber

**[01:10:28]** vielleicht fehlt dann eine berbersprache

**[01:10:30]** oder so ne also macht so richtig viel

**[01:10:33]** Platz es kommt auch mal was neues z. das

**[01:10:35]** Eurosymbol war nicht von Anfang an drin

**[01:10:37]** im Unicode das musste später also auch

**[01:10:40]** hzugefügt werden deswegen gibt's nicht

**[01:10:42]** nur 65 000 Zeichen also diese 2 hoch 16

**[01:10:46]** steckt natürlich dahinter sondern man

**[01:10:49]** hat Planes der Größe 65 000 und es gibt

**[01:10:53]** viele von diesen Planes theoretisch

**[01:10:55]** könnte man hier sogar auf alle 2 hoch 32

**[01:10:57]** gehen dann wären es 4 Milliarden Zeichen

**[01:11:00]** das ist aber mit Verlaub viel zu viel

**[01:11:04]** zukunftskompatibel ist cool aber man

**[01:11:06]** braucht nicht so viel Zeichen wie es

**[01:11:07]** Menschen gibt oder so das macht keinen

**[01:11:09]** Sinn

**[01:11:11]** heute ist es so dass gute 100.000

**[01:11:14]** Zeichen sind sind da drin normiert und

**[01:11:16]** selbst wenn man noch die aktuellen

**[01:11:18]** Vorschläge da so großzügig dazu adert

**[01:11:21]** die Menschheit hat einfach nur ein pa

**[01:11:23]** 100000 Zeichen vorgebracht so toll sind

**[01:11:26]** wir auch nicht ne das heißt mehr braucht

**[01:11:28]** man nicht ne auch wenn man noch emoji

**[01:11:31]** und so weiterhin zunimmt ne die diese

**[01:11:34]** Plans halt genannt die wichtigste ist

**[01:11:36]** halt die die hier auch ganz vorne

**[01:11:37]** dargestellt ist dort sind so die die

**[01:11:39]** wesentlichen sprachen alle drin nicht so

**[01:11:42]** ganz diese historischen Zeichen es gibt

**[01:11:44]** wir in China und Japan da gibt's auch

**[01:11:46]** historische Alphabete mit tausende von

**[01:11:48]** Zeichen we man die Alphabet nennt aber

**[01:11:50]** jedenfalls die passen dann auch nicht

**[01:11:52]** mehr rein

**[01:11:53]** die vordere das ist eben diese basic

**[01:11:55]** plane also Bmp und die nächste SMP da

**[01:11:58]** kommen z.B die ganzen emojis rein und

**[01:12:01]** für diese vielen asiatischen Zeichen für

**[01:12:04]** die wir da ja oft auch so Japaner und

**[01:12:06]** Chinesen bewundern ne diese so so schön

**[01:12:08]** bildhaft Aussehen dafür gibt's dann auch

**[01:12:10]** noch die SIP wo die auch noch alle ihre

**[01:12:13]** aus meiner Sicht historischen Zeichen

**[01:12:15]** reinpacken den genauen Status überblicke

**[01:12:17]** ich da auch nicht ne das ist natürlich

**[01:12:19]** auch ein Gebiet für sich und insgesamt

**[01:12:22]** hat man zugelassen bis le 17 ples wenn

**[01:12:25]** man unbedingt will das sind weit über 1

**[01:12:27]** Million C 1,1 Millionen codeeps nennt

**[01:12:30]** man das also dieses Slots soo man

**[01:12:31]** Zeichen codieren könnte und wie man das

**[01:12:34]** auch hin und her rechnet das müsste

**[01:12:35]** eigentlich für die nächsten 100 Jahre

**[01:12:37]** locker reichen aber falls es irgendwas

**[01:12:39]** gibt kann mal seine politische

**[01:12:41]** Entscheidung und plötzlich haben wir

**[01:12:42]** irgendwie 100000 neue Zeichen fragen Sie

**[01:12:44]** mich nicht was aber können sie irg sein

**[01:12:46]** Fiction Roman schreiben vielleicht jeder

**[01:12:48]** noch sein Familienwappen oder so ne dann

**[01:12:50]** wäre auch wieder Platz da gibt's auch so

**[01:12:53]** da schlägt man eben vor ne was weiß ich

**[01:12:55]** ich bin Angehöriger einer Kultur oder

**[01:12:57]** habt die untersucht hier 30 neue Zeichen

**[01:13:00]** kurze Beschreibung und dann gibt's ein

**[01:13:02]** Gremium dass da gewisse Kriterien hat

**[01:13:04]** und dann sagen die irgendwann prima ist

**[01:13:06]** drin ne du hast die codeepints ne was

**[01:13:08]** ich 150.000 bis 15020 oder so und dann

**[01:13:12]** sind die für immer da drin die kommen

**[01:13:14]** auch nicht mehr raus selbst wenn ein

**[01:13:15]** Fehler passiert diese Kompatibilität ist

**[01:13:18]** ja so heilig dass man sagt bei ein

**[01:13:20]** Fehler dann macht man es woanders noch

**[01:13:22]** mal neu dann S halt fehlerhafte Zeichen

**[01:13:24]** drin sind so sorgfältig dass das im

**[01:13:27]** Prinzip nicht passiert höchstens bei der

**[01:13:29]** Systematik gab mal so Diskussionen

**[01:13:31]** bisschen zu der Aussage dass vielleicht

**[01:13:33]** doch ein Fehlerchen passiert das ist

**[01:13:36]** eben dieser

**[01:13:38]** unicodeu gerne die kann ich die so

**[01:13:42]** verstehen wie so eine Tabelle auf deror

**[01:13:45]** ja genau das ist einfach durchnummeriert

**[01:13:49]** 2 16 also 65000 Zeichen und die könnte

**[01:13:52]** ich auch quadratisch darstellen ne als

**[01:13:54]** 256 x

**[01:13:56]** 256 nee das wariß nicht die Größen

**[01:13:58]** Ordnung oder jetzt habe ich mich gerade

**[01:14:00]** vertan also wissen was ich meine ne also

**[01:14:02]** ich kann die als als Tabelle darstellen

**[01:14:04]** ne sind natürlich mehr als

**[01:14:09]** im ich mal kurz rechnen ja doch genau

**[01:14:11]** das ist es wä 256 x 256 hat doch

**[01:14:14]** gestimmt ja sehen Sie ich kam da etwas

**[01:14:17]** durcheinander weil da gibt's auch ein

**[01:14:18]** paar reservierte Bereiche äh aber ja das

**[01:14:21]** ist das was ich vorher dargestellt habe

**[01:14:23]** nur viel viel größer als z.B bei Latin

**[01:14:25]** one ja da drin ist übrigens auch aski

**[01:14:28]** die ersten also bei 0 bis 127 hat man

**[01:14:31]** direkt reserviert ne und gesagt da

**[01:14:34]** kommen die askzeichen mit ihren

**[01:14:36]** gewohnten Nummern also da gibt's eine

**[01:14:38]** Kompatibilität sie können also ein

**[01:14:40]** Unicode Text auch umgekehrt sie können

**[01:14:42]** ask Text auch grundsätzlich als Unicode

**[01:14:44]** Text auffassen das wäre jetzt nicht

**[01:14:46]** falsch die nächsten 128 da hat man

**[01:14:49]** übrigens Latin one genommen das ist

**[01:14:52]** politisch schon ein bisschen hart im

**[01:14:54]** Prinzip hat man gesagt Westeuropa ist

**[01:14:57]** nach Amerika das wichtigste also kriegen

**[01:14:59]** die die nächsten Nummern irgendein

**[01:15:01]** musste man ja wählen und letin one war

**[01:15:04]** auch der erste letin Standard also hat

**[01:15:06]** man das noch reingenommen das ist

**[01:15:07]** sozusagen gut für uns Deutsche oder gut

**[01:15:10]** für uns West und Mitteleuropäer ne die

**[01:15:13]** anderen mussten es irgendwie so

**[01:15:14]** hinnehmen aber na ja so wie Bein

**[01:15:16]** Vorwahlen ein Land musste die eins

**[01:15:18]** bekommen ne für die internationale

**[01:15:19]** Vorwahl welches Land ist es genau USA ne

**[01:15:23]** wir haben die 49 USA hat die 1 einer

**[01:15:25]** musste sie bekommen dafür haben sie auch

**[01:15:27]** mehr oder weniger das Telefon erfunden

**[01:15:29]** aber da werden noch einige Italiener

**[01:15:31]** wieder sprechen gut dahin zurück also

**[01:15:34]** die ersten Nummern sind eben klar und

**[01:15:36]** ansonsten habe ich beliebig viel Platz

**[01:15:38]** und ein kremium was das eben

**[01:15:43]** entscheidet was wir dann noch haben ist

**[01:15:45]** die Herausforderung wie kann ich jetzt

**[01:15:47]** dann Unicode Zeichen irgendwie im

**[01:15:49]** Speicher oder in einer Datei

**[01:15:51]** darstellen die nahliegenste Form wä zu

**[01:15:54]** sagen na ja wenn die mal bis zu 32 Bit

**[01:15:57]** haben können ne dann nehme ich einfach

**[01:15:59]** immer vier bites für ein

**[01:16:01]** Zeichen das könnte man auch machen das

**[01:16:03]** nennt sich UTF 32 ne und dann sind immer

**[01:16:06]** vier bites ein Zeichen die halt diesen

**[01:16:08]** codeepoint enthalten das funktioniert

**[01:16:10]** gut das ist klar es versteht jeder aber

**[01:16:13]** es ist ein bisschen großzügig ne weil

**[01:16:16]** die meisten Zeichen jetzt z.B HTML oder

**[01:16:18]** so die meisten Zeichen sind eh aus aski

**[01:16:20]** noch vielleicht plus ein paar ltin one

**[01:16:22]** also laut oder sowas das heißt die

**[01:16:25]** meisten Zeichen passen ja in ein BTE und

**[01:16:26]** dann benutze ich hier gleich 4 BTE das

**[01:16:29]** wurde also als unschön angesehen als

**[01:16:32]** verschwenderisch ne sie sehen z.B das

**[01:16:34]** Ausrufezeichen UTF 32 ne das ist ASG 21

**[01:16:38]** also 21 Hex oder dezimal 33 ne das würde

**[01:16:42]** jetzt mit 0 b 0 by 0 BTE 21 dargestellt

**[01:16:45]** werden ne ja fand man unschön ne also

**[01:16:50]** kommt die Forderung auf könnte man nicht

**[01:16:53]** Standard vorsehen den müssen ja nicht

**[01:16:54]** alle verwenden aber wir in Amerika wir

**[01:16:57]** in Europa die wir ne in Texten irgendwie

**[01:17:00]** und in in Programmiersprachen in

**[01:17:02]** Codierungen 95% oder mehr dann doch

**[01:17:05]** eigentlich nur ein Bit brauchen oder

**[01:17:07]** vielleicht sogar nur aski brauchen wir

**[01:17:09]** könnten das vielleicht mal irgendwie

**[01:17:10]** kürzer machen ne für die anderen Zeichen

**[01:17:13]** verabreden wir das natürlich wie wie man

**[01:17:15]** die darstellt aber die meisten möchten

**[01:17:17]** wir bitte in einem bit darstellen das

**[01:17:19]** ist die Idee von UTF8 ne also nicht

**[01:17:22]** verwechseln manchmal habe ich schon so

**[01:17:24]** Missverständnisse mitbekommen dass

**[01:17:25]** jemand sagte Unicode gibt's in der

**[01:17:27]** Variante 8 oder 32 nein nein nein also

**[01:17:31]** es gibt den Unicode dort sind alle

**[01:17:33]** Symbole drin da gibt sozusagen dickes

**[01:17:36]** Buch wo die alle abstrakt beschrieben

**[01:17:38]** sind briürigens wirklich nur abstrakt

**[01:17:39]** keine Glyphen also die grafische

**[01:17:41]** Darstellung ist da nicht beschrieben in

**[01:17:44]** in verschiedenen Details also da ist z.

**[01:17:46]** das Lateinische große a drin aber da ist

**[01:17:49]** nicht a in Times New Roman oder mit oder

**[01:17:51]** ohne Serifen oder irgendwie sowas oder

**[01:17:53]** im Fettdruck ne sondern wirklich nur das

**[01:17:54]** a die abstrakte Idee eines A's sozusagen

**[01:17:58]** ne

**[01:17:59]** das wür es auch noch mal einholen aber

**[01:18:01]** das war eine wichtige Entscheidung

**[01:18:03]** übrigens welches zeichenforrat ist nicht

**[01:18:05]** reingekommen was mich persönlich ärgert

**[01:18:08]** weiß dass jemand von

**[01:18:09]** ihnen da gibt's halt so Gremium und die

**[01:18:11]** sagen auch manchmal

**[01:18:13]** nein

**[01:18:15]** Klingonisch genau also wurde

**[01:18:17]** vorgeschlagen vom klingen language

**[01:18:18]** Institute sehr schön beschrieben und die

**[01:18:21]** haben einfach gesagt nö wer weiß und so

**[01:18:23]** weiter und Copyright und überhaupt äh

**[01:18:25]** spaßnasen machen wir nicht und so ne und

**[01:18:27]** haben Klingonisch rausgelassen ne das

**[01:18:29]** die Entscheidung war irgendwann 2001

**[01:18:31]** wurde auch nie revidiert also kein

**[01:18:33]** Wunder wenn im nächsten

**[01:18:34]** intergalaktischen krieg ne die

**[01:18:35]** isozentrale zerstört wird von den

**[01:18:37]** Klingonen also das kann man ihnen glaube

**[01:18:39]** ich nicht übel nehmen dass sie hier

**[01:18:41]** diskriminiert worden sind aber zurück zu

**[01:18:44]** UTF8 ich möchte also aski Zeichen und

**[01:18:47]** ein paar mehr noch mit einem bit

**[01:18:50]** darstellen kann man machen dann ist das

**[01:18:52]** Ausrufe Zeichen jetzt nur noch 21 und

**[01:18:54]** ein Bit dann brauche ich nur eine

**[01:18:56]** Verabredung was mache ich denn wenn ein

**[01:18:59]** Zeichen in der binären Darstellung so ca

**[01:19:02]** 16 Bit hat oder sogar noch größer ist ne

**[01:19:04]** also weiter hinten steht in den pls oder

**[01:19:07]** so das passt ja nicht mehr rein und

**[01:19:10]** dafür gibt's dann eben so eine

**[01:19:12]** Übereinkunft so ein paar Bits am Anfang

**[01:19:14]** zeigen eben an achtung jetzt kommt eine

**[01:19:16]** Beit Folge ist natürlich viel mehr

**[01:19:18]** Arbeit an sowas zurückzurechnen aber der

**[01:19:20]** Speicherplatz der da gespart wird ist

**[01:19:23]** enorm ein Kompromiss den man z. in Java

**[01:19:27]** verwendet ist UTF 16 man sagt ja 4 bes

**[01:19:30]** ist ein bisschen viel da aber praktisch

**[01:19:33]** alle Zeichen die wir verwenden in zwei

**[01:19:35]** bites passen noch mehr als bei UTF8 also

**[01:19:37]** da haben wir eine viel höhere

**[01:19:38]** Trefferquote dann nehmen wir einfach

**[01:19:40]** zwei bites nennen das UTF 16 ne und dann

**[01:19:44]** brauchen wir fast nie so eine Sequenz

**[01:19:46]** mit mit wo es dann doch mal nicht

**[01:19:47]** reinpasst initiieren

**[01:19:49]** dann kommt das schneller hin die die

**[01:19:51]** Vorstellung dann arbeitet äh der S

**[01:19:55]** wissen ja Java wir z interpretiert als

**[01:19:56]** bitecode dann arbeitet der Interpreter

**[01:19:58]** vielleicht ein bisschen schneller als

**[01:19:59]** mit UTF8 ne ob sich das immer wirklich

**[01:20:02]** so gezeitigt hat weiß ich nicht aber das

**[01:20:05]** war so eine Überlegung quasi eine

**[01:20:06]** Kompromisslösung weil UTF8 dann doch ein

**[01:20:08]** bisschen kurz war ein bisschen

**[01:20:12]** eurozentrisch und dafür gibt's eine

**[01:20:15]** Regel wie man das mit UTF 8 macht ne die

**[01:20:18]** sollten Sie auch bitte einmal

**[01:20:19]** kennenlernen die passt aber auch auf

**[01:20:21]** eine Tafel ne und ein Grund warum sie

**[01:20:23]** das Kennenlernen ist nicht weil sie

**[01:20:25]** später beruflich Bitz hin und her

**[01:20:27]** schieben werden also da bin ich mir

**[01:20:28]** relativ sicher das macht niemand von

**[01:20:30]** ihnen ganz kleine Minderheit aber dann

**[01:20:32]** auch einem anderen Kontext ne sondern

**[01:20:35]** weil es auch mal wichtig ist zu

**[01:20:36]** verstehen wie man sowas machen kann wie

**[01:20:39]** kann ich denn einen Code der viel größer

**[01:20:40]** ist als ein Bit ne also wo acht Bits

**[01:20:43]** einfach nicht ausreichen wie kann ich

**[01:20:45]** den denn so speichern äh dass das

**[01:20:47]** trotzdem eindeutig codiert und wir sagen

**[01:20:50]** auch ein eindeutig also auch eindeutig

**[01:20:52]** decodiert wird das ist ja schon wichtig

**[01:20:55]** und es darf auch nicht beliebig komplex

**[01:20:57]** sein ich will ja nicht so ein

**[01:20:58]** Algorithmus haben der mir dann die halbe

**[01:20:59]** Rechenzeit klaut ne und diese Idee

**[01:21:02]** verfolgt sie des öfteren mal in der

**[01:21:04]** Informatik irgendwas so eindeutig

**[01:21:05]** abzubilden und hier sehen Sie wie man

**[01:21:07]** das geschafft hat für Unicode ne weil

**[01:21:10]** erstmal habe ich ja Zeichen die können

**[01:21:12]** tatsächlich bis zu 32 Bit haben

**[01:21:14]** theoretisch ne viele kommen mit 8 Bit

**[01:21:17]** aus wie geht das also wir gucken uns die

**[01:21:20]** Dekodierung an die ist einfach zu

**[01:21:21]** verstehen wenn man die verstanden hat

**[01:21:23]** dann wüsste man auch wie man codiert ne

**[01:21:25]** also ich empfange jetzt so eine UTF8

**[01:21:27]** beitfolge und will mir die Zeichen da

**[01:21:29]** herausholen ich will die darstellen auf

**[01:21:31]** dem Bildschirm also das was wir jetzt

**[01:21:32]** machen macht ihr Browser jeden Tag i

**[01:21:34]** kriegt diese beitfolge otf8 kodierte

**[01:21:36]** Webseite und stellt die da ist das

**[01:21:39]** höchste bit des ersten bites eine Null

**[01:21:41]** das ist der Hauptgewinn dann habe ich

**[01:21:43]** ein ganz normales aski Zeichen also wenn

**[01:21:45]** ich das erste Bit lese das erste Bit ist

**[01:21:48]** 0 eine Zahl von 0 bis 127 sehe ich okay

**[01:21:51]** ein

**[01:21:51]** askizeichen prima ich bin fertig ich

**[01:21:53]** gucke meine askgwelle schreib es auf dem

**[01:21:55]** Bildschirm gut ist im anderen Fall ist

**[01:21:59]** es eine Eins okay ist das höchste bet

**[01:22:02]** also eine Eins ne dann handelt es sich

**[01:22:04]** um ein Unicode Zeichen mit einer wie es

**[01:22:06]** da steht ne zeichennummer größer ist als

**[01:22:08]** 127 ne und dann muss ich wissen wie

**[01:22:12]** lange ist denn diese Folge von bites die

**[01:22:14]** ich jetzt betrachten muss oder möchte ne

**[01:22:17]** und es kann eben sein das Zeichen ist so

**[01:22:20]** weit hinten dass es äh noch nicht ein

**[01:22:22]** zwei oder ein drei sondern dass ich

**[01:22:24]** wirklich vier bites brauche manchmal

**[01:22:26]** aber auch nur drei und manchmal genügend

**[01:22:28]** zwei das wird einfach im ersten bit

**[01:22:31]** dargestellt mit der Anzahl ein Bits

**[01:22:34]** habenmer schon gesagt das erste muss n

**[01:22:35]** ein sein das wä es eh aski wenn da jetzt

**[01:22:38]** zwei ein Bits vorkommen ne dann ist eine

**[01:22:40]** Folge von 2 byes 3 ein Bits 3 byes ne

**[01:22:44]** und ja 41 Bits 4 byes wer jetzt ganz

**[01:22:47]** genau rechn sagt Moment aber dann fehlen

**[01:22:49]** ja vielleicht noch Witz wenn das eine

**[01:22:50]** super hohe Zahl ist da kann ich sagen

**[01:22:52]** kann nicht sein wir haben e nur eine

**[01:22:54]** Million unicord Zeichen wie gesagt in 17

**[01:22:57]** pls nicht alle 4 Milliarden vorgesehen

**[01:23:00]** sonst müsste man hier vielleicht sogar

**[01:23:01]** wirklich eine Sequenz 5 aber wird die

**[01:23:03]** nächsten 100 Jahre nicht passieren

**[01:23:04]** können wir ignorieren okay also D haben

**[01:23:07]** wir eine Folge dann wird noch festgelegt

**[01:23:09]** die Folge bites die beginnen alle mit 10

**[01:23:12]** das ist genau genommen überflüssig das

**[01:23:13]** bräuchte ich jetzt nicht für die

**[01:23:14]** Dekodierung da wird wirklich Platz

**[01:23:16]** verschenkt es ist aber sehr praktisch

**[01:23:18]** wenn ich ne irgendwo algorithmisch mal

**[01:23:20]** reinspringe Mitten einen Text ne ich

**[01:23:22]** will nicht immer von links nach rechts

**[01:23:24]** alles lesen vielleicht hat er irgendwie

**[01:23:25]** 100 gigab oder so da kann ich mitten

**[01:23:29]** reinspringen wenn ich dann sehe okay Bit

**[01:23:31]** ist 10 dann ist es Teil einer solchen

**[01:23:33]** Folge das ist schon die ganze Regel und

**[01:23:36]** da sehen sie so ein Beispiel das was rot

**[01:23:38]** und blau rot und schwarz dargestellt ist

**[01:23:41]** also sie kriegen diese drei Bytes E2 B4

**[01:23:44]** B0 also zuerst kriegen sie das E2 by

**[01:23:47]** gucken da rein und sagen oh schon mal

**[01:23:49]** kein askzeichen das erste wir ist ein ne

**[01:23:51]** und dann sehen Sie 1 10 beginnt es ne

**[01:23:55]** das E das E ist Nummer die 14 ne 1 10 10

**[01:23:59]** okay also habe ich eine Folge von drei

**[01:24:00]** bites kann ich die nächsten beiden

**[01:24:01]** direkt mitlesen und gibt noch keine

**[01:24:04]** Ausgabe bis jetzt ne okay E2 B4 B0 lese

**[01:24:08]** ich dann insgesamt mit den drei Bytes

**[01:24:10]** und dann weiß ich okay die ersten drei

**[01:24:12]** Bytes Bits Entschuldigung die rot

**[01:24:14]** dargestellt sind die war eine

**[01:24:15]** Dekodierung für die Länge die kann ich

**[01:24:17]** also streichen und bei den beiden

**[01:24:19]** folgebites die 100 10 heißt nur

**[01:24:23]** vollgebeit ne die kann ich in Gedanken a

**[01:24:25]** streichen alles was übrig bleibt das ist

**[01:24:28]** ein Bitmuster und das gibt den codepoint

**[01:24:31]** an das ist alles ich muss nur diese Bits

**[01:24:34]** sozusagen aus den drei byites so

**[01:24:36]** nebeneinander kleben und einmal auslesen

**[01:24:39]** und da komme ich hier auf die Zahl

**[01:24:41]** dezimal z.B

**[01:24:43]** 11568 ne oder hexadezimal

**[01:24:45]** 2d30 dann schaue ich meine große Unicode

**[01:24:49]** Grafikdatei wie das Zeichen denn genau

**[01:24:51]** aussieht und da sehen sie wie es

**[01:24:53]** aussieht das ist das Zeichen ja ein

**[01:24:56]** tiffernack Schriftzeichen ne weiß nicht

**[01:24:59]** wer von ihnen schon mal mit berban in

**[01:25:00]** Nordafrika gesprochen hat die würden das

**[01:25:02]** vielleicht benutzen also nach meiner

**[01:25:04]** besten Kenntnis gehört das in diese

**[01:25:06]** Region in diese Sprache das habe ich

**[01:25:08]** natürlich auch mal irgendwo gelesen und

**[01:25:10]** so sieht's aus sowas rundes ähnlich wie

**[01:25:13]** unser o ne aber natürlich zu

**[01:25:14]** unterscheiden eine ganz andere Sprache

**[01:25:16]** wie unser

**[01:25:18]** ne das geht also auch obwohl UTF8 ne

**[01:25:22]** Zeichen sehr kurz darstellt kann ich

**[01:25:24]** beliebig große beliebig seltene ist auch

**[01:25:27]** die Idee bei einer guten Codierung ne

**[01:25:29]** häufige Zeichen ne kleines codwort

**[01:25:31]** seltene Zeichen großes codwort das macht

**[01:25:34]** insgesamt meine Datei schön klein ne

**[01:25:38]** kann ich das eben so codieren bzw

**[01:25:42]** decodieren das hatten wir auch mal in

**[01:25:44]** einer Klausur oder so drin aber da war

**[01:25:46]** es nicht ganz so komplex das Beispiel

**[01:25:48]** aber dass S mal ein Zeichen da aus

**[01:25:49]** diesem Bitz da rausgefummelt haben

**[01:25:54]** gut abschließend noch dazu auch emoji

**[01:25:58]** werden codiert ne hier ist es aber mal

**[01:26:00]** wichtig etwas

**[01:26:02]** festzuhalten im Unicode sind wirklich

**[01:26:05]** nur abstrakte Zeichen ich hatte schon

**[01:26:06]** erwähnt ein Beispiel von verschiedene

**[01:26:08]** Schriftarten ne wie Fettdruck oder oder

**[01:26:11]** times and Roman oder ähnliches das gilt

**[01:26:13]** übrigens auch für die emoji also

**[01:26:15]** festgelegt ist z.B für diese cotenummer

**[01:26:17]** ich habe ein grinsendes Gesicht mit

**[01:26:18]** lächelnden Augen und da so eine einfache

**[01:26:20]** Strichzeichnung ist Auchter damit sie da

**[01:26:22]** versteht ne wie sie das grafisch

**[01:26:25]** darstellen das ist dann auch die Aufgabe

**[01:26:27]** oft eines Herstellers eines Geräts oder

**[01:26:29]** einer Software wie

**[01:26:31]** Textverarbeitungssoftware oder Display

**[01:26:33]** darstellungssoftware für irgende Zweck

**[01:26:35]** oder so und was Sie rechts sehen sind

**[01:26:37]** täich nicht sechs verschiedene emoji

**[01:26:39]** sondern sechs Mal dasselbe emoji in der

**[01:26:43]** Darstellung von verschiedenen

**[01:26:44]** Herstellern der Code steht auch drüber

**[01:26:46]** also diese 05 ist das Gesicht mit

**[01:26:49]** Freudentränen ne und so sieht das aus

**[01:26:52]** sie können das auch mal vergleichen wenn

**[01:26:54]** z.B ein Windows Phone haben obwohl das

**[01:26:56]** haben eich nur wenige ältere Menschen

**[01:26:58]** oder haben Android und und Apple phone

**[01:27:00]** oder so halten das Nebeneinander dann

**[01:27:02]** merken sie dass diese emoji manchmal

**[01:27:04]** verschieden aussehen und nach so maor

**[01:27:05]** Release Wechsel gibt's vielleicht mal

**[01:27:07]** neue dann sind die so ein bisschen

**[01:27:08]** aufgehübscht ne ist auch eine gewisse

**[01:27:11]** Gefahr

**[01:27:12]** wen man damit ja auch manchmal

**[01:27:14]** Information

**[01:27:15]** transportiert wenn z sagen ja ich komme

**[01:27:17]** vom Zahnarzt alles super und benutzen

**[01:27:19]** dieses emoji weil der auch so schöne

**[01:27:20]** weiße Zähne zeigt dann kann es sein der

**[01:27:23]** Empfänger sieht gar keine weißen Zähne

**[01:27:25]** und versteht diese Anspielung überhaupt

**[01:27:26]** nicht ne oder denkt man hat ihn alle

**[01:27:28]** Zähne gezogen das wäre also nicht so

**[01:27:31]** schön

**[01:27:33]** ähm also insbesondere jungere jüngere

**[01:27:35]** Leute benutzen ja solche emojis also

**[01:27:37]** eher ihre Generation als meine

**[01:27:39]** vielleicht ne

**[01:27:41]** ich hat

**[01:27:42]** jetzt auch mal das habe ichich gestern

**[01:27:44]** mal gemacht weil oft auch behauptet wird

**[01:27:46]** auch von ihrer Generation sozusagen V

**[01:27:48]** Vertretern man kann damit sehr kurz

**[01:27:50]** etwas darstellen ne also eine Emotion

**[01:27:52]** ganz kurz in ein Symbol packen

**[01:27:55]** da ist auch was dran ne man könnte ja

**[01:27:57]** auch überlegen der Schule macht man das

**[01:27:59]** ja teilweise soas wie Grundschule dass

**[01:28:01]** dass so lächelndes Gesicht auch

**[01:28:03]** verwendet wird ne Null Fehler im Diktat

**[01:28:05]** oder so das wäre nürlich so eine Eins zu

**[01:28:07]** Eins Zuordnung von Noten z.B emoji das

**[01:28:09]** geht noch aber könnte ich auch mehr

**[01:28:11]** dimensionale Dinge ne also komplexere

**[01:28:13]** Ausdrücke ich hat das jetzt mal mit AI

**[01:28:16]** macht man heute also mit konkret hier

**[01:28:17]** mit Chat gpt4 einfach mal gefragt welche

**[01:28:20]** emoji wären denn geeignet studentis

**[01:28:22]** Arbeiten zu bewerten also weil das oft

**[01:28:24]** so eine Anforderung für mich als Prüfer

**[01:28:26]** ich krieg eine Mail bitte ein kurzen

**[01:28:28]** Eindruck ist mein Expos gut ne oder ist

**[01:28:30]** mein Praktikumsbericht akzeptabel mir

**[01:28:33]** genügt einfach ein Wort oder ein ein

**[01:28:35]** emoji ne ich habe es bisher nicht

**[01:28:38]** gemacht also nicht mit emoji meine ich

**[01:28:40]** ne und fand aber ganz interessant also

**[01:28:44]** wie gesagt durch durch diese ai habe ich

**[01:28:46]** eine Art neutralen Blick auf das

**[01:28:48]** Problem der sagt dann z.B ja diese

**[01:28:51]** Arbeit ist on das würde man also positiv

**[01:28:53]** verstehen oder eine Juwel wenn sie sehr

**[01:28:55]** gut ist ein Keks für deine Mühe ich weiß

**[01:28:58]** wenn Sie das als positiv sehen oder so

**[01:29:00]** mittelgut sie schicken mir eine Arbeit

**[01:29:02]** ich schicken Keks zurück od großartige

**[01:29:05]** Leistung okay das versteht man noch

**[01:29:07]** interessant sowas wie ein Gehirn also er

**[01:29:09]** hat jetzt gesagt dieses Symbol für

**[01:29:11]** Gehirn heißt sehr gut

**[01:29:13]** durchdacht ich dachte aber auch also

**[01:29:15]** wenn ich jetzt jemanden was schcken

**[01:29:16]** Krieg ein Gehirn zurück könte auch

**[01:29:18]** heißen da war alles drin nur nicht fehlt

**[01:29:21]** bisschen intelligen oder so ne also oder

**[01:29:23]** dieser Detektiv also er hat das hier

**[01:29:25]** interpretiert mit gut recherchiert man

**[01:29:28]** könnte aber auch sagen so mit der Lupe

**[01:29:30]** wo ist der Inhalt ne also wo ist der Bus

**[01:29:33]** mit den Leuten die das interessiert ne

**[01:29:34]** also ist ein bisschen schwieriger ne

**[01:29:37]** also es ist noch nicht ausreichend stark

**[01:29:40]** etabliert würde ich sagen aber man

**[01:29:42]** könnte es tun

**[01:29:44]** ich hat auch schon mal überlegt man

**[01:29:46]** könnte so ein Maries wonder schreiben

**[01:29:47]** wir kriegen z.B sehr viele Rundschreiben

**[01:29:49]** so aus Ministerien müssen wir eigentlich

**[01:29:51]** nur zu K nehmen oder so ob man so ein

**[01:29:53]** Autoresponder schreibt dass sie sich

**[01:29:55]** einfach nur freuen dass es angekommen

**[01:29:56]** ist diesen lächelen codehaufen oder so

**[01:29:58]** ne also kämt das so an wie ja vielen

**[01:30:00]** Dank das freut mich immer Ihre

**[01:30:01]** Mitteilung zu haben oder könnte man es

**[01:30:03]** noch anders interpretieren also hier hat

**[01:30:06]** man auf jeden Fall eine große

**[01:30:08]** Variationsbreite im Moment würde ich

**[01:30:10]** sagen es ist noch nicht geeignet so

**[01:30:13]** Feedbackgespräche zu ersetzen oder etwas

**[01:30:15]** längere Texte ne aber vielleicht mal

**[01:30:18]** hier die Zeit ist jetzt eh auch gleich

**[01:30:19]** um wer von ihnen hätte gerne so eine

**[01:30:22]** schnelle Rückmeldung auch von

**[01:30:23]** Professorin Professoren per emoji zu

**[01:30:26]** studentischen Arbeiten

**[01:30:29]** Handzeichen okay dann sind wir noch im

**[01:30:30]** Konsens hat sich jetzt gar keiner

**[01:30:32]** getraut genau wäre sogar die Gefahr dass

**[01:30:35]** es vielleicht respektlos rüberkmt genau

**[01:30:37]** alles weitere schauen wir uns in Übung

**[01:30:39]** noch mal an erstmal vielen Dank für

**[01:30:41]** heute wir sehen uns heute

**[01:30:45]** Nachmittag

