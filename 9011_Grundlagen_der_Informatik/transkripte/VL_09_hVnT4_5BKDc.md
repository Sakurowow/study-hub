# Grundlagen der Informatik und Computernetze (VL 09): Codierung, Kompression, Lempel-Ziv-Welch (LZW)

- **Video-ID:** `hVnT4_5BKDc`
- **URL:** https://www.youtube.com/watch?v=hVnT4_5BKDc&list=PLqIUu1-N8ToP3QLuDxn7EvKLoxeKfEXyU&index=9
- **Abschnitt:** Vorlesung 09
- **Sprache:** de (automatisch (ASR))

## Transkript

**[00:00]** Ja, schönen guten Morgen.

**[00:02]** Grüße Sie zur neunten Vorlesung

**[00:04]** Grundlagen der Informatik und

**[00:05]** Kulturnetze.

**[00:07]** Auch schön heute wieder, dass viele von

**[00:09]** Ihnen gekommen sind, trotz des äh ja,

**[00:11]** furchtbaren Wetters im Moment. Einige

**[00:13]** wohl nass geworden, mich eingeschlossen.

**[00:15]** Ähm ja, heute geht's um

**[00:18]** Codierung.

**[00:19]** Wir haben darüber schon mal gesprochen

**[00:21]** im ein oder anderen Kontext, also auch

**[00:23]** der ASCII-Code ist natürlich ein Code

**[00:25]** und damit auch eine Codierung. Und dann

**[00:28]** etwas mehr im Schwerpunkt dann auch um

**[00:29]** Datenkompression.

**[00:31]** Das ist also eine besondere Form der

**[00:33]** Codierung. Da geht's dann darum,

**[00:35]** Speicherplatz zu sparen. Das soll uns

**[00:37]** heute beschäftigen.

**[00:39]** Ähm auch dazu habe ich Folien

**[00:41]** vorbereitet. Also, wie gesagt, der

**[00:43]** Begriff Codierung ist uns schon

**[00:45]** begegnet. Ähm das ist ja auch ein

**[00:46]** Alltagsbegriff. Dort allerdings oft in

**[00:50]** dem sehr starken Kontext geheime

**[00:52]** Codierung, ne?

**[00:54]** Erwähnte ich ja auch schon, bei uns ist

**[00:55]** das nicht geheim. Wir haben natürlich

**[00:57]** auch äh eine Disziplin, bei der die

**[01:00]** Sicherheit so auch dort geschnitten mit

**[01:02]** der Mathematik, dann wäre das

**[01:03]** Kryptografie. Da geht's dann tatsächlich

**[01:06]** darum, etwas wirklich geheim zu halten,

**[01:08]** zu schützen, also Sicherheitsziele wie

**[01:10]** Vertraulichkeit oder ähm Integrität von

**[01:13]** Daten zu schützen. Darum geht's aber

**[01:15]** heute nicht, ne? Da haben Sie eine

**[01:17]** eigene Vorlesung zu ähm dann in Ihrem

**[01:19]** vierten Semester, also vierten gelesenen

**[01:21]** Semester. Äh heute geht's also wirklich

**[01:23]** um Codes und da sehen Sie auch eine

**[01:25]** Definition.

**[01:27]** Letztlich ist das nur eine Funktion, ne?

**[01:29]** Wörter werden abgebildet auf Wörter und

**[01:32]** ähm

**[01:34]** wir haben halt Alphabete auf beiden

**[01:36]** Seiten und dann wird eben ein Wort über

**[01:37]** dem einen Alphabet auf ein Wort über dem

**[01:40]** anderen Alphabet abgebildet. Und bei

**[01:42]** ASCII ist es ja auch irgendwie

**[01:44]** offenkundig, ne? Da habe ich so ein

**[01:45]** Zeichen, wie das große A, ne? Und das

**[01:48]** bilde ich dann ab auf die Zahl 65

**[01:51]** oder auf den 7-Bit-String, der dann dem

**[01:54]** Wert 65 entspricht. Sie wissen, ASCII

**[01:56]** ist z.B. ein 7-Bit-Code. Ähm wir

**[01:59]** verwenden oft als 8-Bit-Code, das liegt

**[02:01]** aber eher daran, dass das 8 eine runde

**[02:03]** Zahl ist. Äh ähnlich wie Unicode, da

**[02:06]** hatten wir sogar verschiedene

**[02:07]** kennengelernt, so also Möglichkeiten,

**[02:09]** die Unicode-Zeichen dann auch

**[02:10]** abzubilden. UTF-8, UTF-16 bis UTF-32.

**[02:15]** Und ähm das sind mögliche Codes, äh die

**[02:18]** natürlich von höchster Praxisrelevanz

**[02:20]** sind.

**[02:22]** Aber es gibt noch weitere. Äh aber

**[02:24]** zunächst mal, das ist eben die

**[02:25]** allgemeine Definition, also, wie gesagt,

**[02:27]** es hat nichts mit äh lustigen

**[02:28]** Geheimagenten zu tun, wie da auf der

**[02:30]** rechten Seite abgebildet sind, ja?

**[02:32]** Sehr oft haben wir es eben damit zu tun,

**[02:34]** dass wir irgendwas auf Bits und Bytes

**[02:36]** abbilden. Ja, klar, ne? Damit es

**[02:38]** maschinenlesbar wird, damit wir es in

**[02:40]** Algorithmen einfüttern können. Ähm

**[02:42]** allgemein spricht man dann von binärer

**[02:44]** Codierung. Das kommt halt so häufig vor,

**[02:46]** dass man da einfach einen

**[02:48]** äh einzelnen Begriff gewählt hat.

**[02:50]** Ansonsten können Sie aber auch beliebig

**[02:51]** über irgendwelche Alphabete einen Code

**[02:54]** definieren. Und das ist je nach Kontext

**[02:57]** äh dann auch sehr sinnvoll und auch

**[02:58]** nicht notwendigerweise eine binäre

**[03:00]** Codierung.

**[03:02]** Ja, Kompression wird jetzt, wie gesagt,

**[03:04]** unsere Hauptanwendung für heute sein.

**[03:06]** Ähm

**[03:09]** wer kann eigentlich sagen, so in einem

**[03:10]** Satz, ne? So wie der Partywissen

**[03:11]** Informatik, was ist eigentlich

**[03:13]** Datenkompression? Was passiert da?

**[03:19]** Ja?

**[03:27]** Also, Optimierung der Speicherung,

**[03:29]** Optimierung des Speicherplatzes. Ich

**[03:31]** fasse das noch mal so zusammen, weil es

**[03:32]** soll nicht jeder hören. Was wollten Sie

**[03:33]** sagen? Äh ich hätte gesagt, dass man

**[03:35]** unnötige Daten, die man

**[03:38]** an anderer Stelle schon herauslesen

**[03:40]** kann, weglässt und dadurch den

**[03:41]** Speicherplatz verringert. Unnötige Daten

**[03:43]** weglassen, aber auch mit demselben Ziel,

**[03:45]** Speicherplatz verringern, genau. Kommt

**[03:47]** das denn vor, dass man unnötige Daten

**[03:49]** hat auf dem Computer? Ähm

**[03:52]** ich kann's noch mal als Beispiel

**[03:53]** erklären, da wird Kompression so

**[03:55]** eingesetzt, dass, wenn man an einer

**[03:57]** Stelle ein Pixel sich

**[03:59]** für die nächsten zwei Minuten nicht

**[04:01]** verändert, wird einfach nur der letzte

**[04:03]** bekannte Wert des Pixels genommen und

**[04:05]** die ganze Zeit angezeigt. Mhm. Wodurch

**[04:06]** dann, weil da noch ohne bei einem

**[04:08]** unkomprimierten Video

**[04:10]** für jeden Pixel dieser äh Farbwert

**[04:13]** gespeichert werden würde, er allerdings,

**[04:16]** wenn man's passend anwendet, nicht

**[04:17]** benötigt das.

**[04:18]** Okay, also, ich versuche noch mal ganz

**[04:19]** kurz zusammenzufassen. Ein Beispiel war

**[04:21]** jetzt Video. Ein Pixel ändert sich ja

**[04:23]** nicht unbedingt, ne? Und es gibt ein

**[04:24]** Pixel, das also, ich blauer Himmel, ne?

**[04:27]** Dann bleibt das erstmal blau, vielleicht

**[04:28]** für 30 Sekunden. Und dann wäre es

**[04:31]** sozusagen überflüssig, immer wieder zu

**[04:34]** sagen, im nächsten Frame, da ist ein

**[04:35]** blaues Pixel, im nächsten Frame, da ist

**[04:37]** ein blaues Pixel. Das kann man

**[04:38]** vermutlich geschickter machen. Genau.

**[04:40]** Das wären also so Redundanzen, die man

**[04:42]** ausnutzt und dann kann man komprimieren.

**[04:46]** Ähm der Begriff ist aber gar nicht so

**[04:48]** ohne, ne? Also, wenn Sie jetzt

**[04:49]** vorstellen, Sie haben irgendwie eine

**[04:50]** große Datei, ich deute das jetzt nur mal

**[04:52]** an durch so ein Rechteck, ne?

**[04:54]** Und

**[04:56]** dann haben Sie jetzt vielleicht ein

**[04:57]** Programm, ne? Also, Sie kennen ja

**[04:59]** wahrscheinlich sowas wie wie GZip, 7z,

**[05:01]** PKZip oder wie die alle heißen. Ist ja

**[05:03]** oft auch eine Funktion als Teil eines

**[05:05]** Dateiexplorers oder so. Will auch keine

**[05:07]** Werbung machen, gibt genug kostenlose,

**[05:09]** gute Tools. Ich schreibe einfach mal

**[05:11]** Zip, ne? Das ist wie im Englischen, da

**[05:13]** ist auch dieser Reißverschluss, man man

**[05:15]** packt irgendwas zusammen, es wird

**[05:16]** dadurch enger oder so. Das äh scheint

**[05:19]** hier irgendwie die Wortwahl mal

**[05:20]** beeinflusst zu haben. Ich habe aber nie

**[05:22]** einen Amerikaner gefragt.

**[05:24]** Oder einen Engländer.

**[05:26]** Und dann wird die Datei irgendwie

**[05:27]** kleiner. Ich deute das mal an durch ein

**[05:29]** kleineres Rechteck, ne?

**[05:31]** Ähm

**[05:32]** das ist deswegen so ein bisschen

**[05:34]** schwierig, weil äh so einfach geht's ja

**[05:37]** gar nicht, ne? Also, ich meine, wir

**[05:39]** werden einfache Algorithmen

**[05:40]** kennenlernen, aber ich kann das ja nicht

**[05:43]** einfach sagen, ich habe ein Programm,

**[05:44]** das macht aus einer großen Datei eine

**[05:46]** kleine Datei, jedenfalls, wenn es das

**[05:48]** immer täte, ne? Dann könnte ich das ja

**[05:51]** auch fortsetzen, ne? Dann kann ich das

**[05:53]** ja noch mal zippen oder so.

**[05:55]** Ne? Dann hätte ich dann irgendwie eine

**[05:57]** noch kleinere Datei.

**[05:59]** Und selbst wenn ich sage, ja, okay, das

**[06:01]** geht nur einmal, ist auch dieser Vorgang

**[06:03]** schon diskutabel, ne? Weil ähm wenn ich

**[06:06]** jetzt alle größeren Dateien zu kleineren

**[06:08]** Dateien machen kann, äh dann merken Sie,

**[06:11]** das ist ein mathematischer Widerspruch,

**[06:13]** weil es gibt ja viel mehr Bitstrings

**[06:16]** einer großen Länge, ne? Als Bitstrings

**[06:18]** einer kleineren Länge, ne? Oder auch

**[06:20]** Bytefolgen, wie auch immer, aber das ist

**[06:22]** ja irgendwie offenkundig. Ich kann ja

**[06:23]** auch nicht alle zehnstelligen Zahlen auf

**[06:26]** dreistellige Zahlen äh abbilden. Ähm ich

**[06:29]** meine, das kann ich schon, aber dann ist

**[06:30]** es nicht injektiv, ne? Also, dann kann

**[06:31]** ich das nicht rückgängig machen. Und wir

**[06:34]** erwarten ja, dass wir äh das wieder

**[06:36]** rückgängig machen können, also wieder

**[06:37]** die ganze Datei erhalten, ja?

**[06:40]** Wer kann denn das auflösen, ne? Also,

**[06:43]** zum einen kann ich das mehrfach machen

**[06:45]** und zum anderen, warum ist es dann in

**[06:48]** der Praxis doch kein Widerspruch? Warum

**[06:49]** kann ich überhaupt aus großen Dateien

**[06:51]** kleinere machen, ohne sozusagen die

**[06:54]** Mathematik zu verletzen, dass ich dann

**[06:56]** ja viel zu viele Dateien habe, die ich

**[06:58]** auf viel zu wenige abbilde?

**[07:01]** Was ist denn sozusagen die Idee? Was ist

**[07:03]** der Trick, warum das

**[07:05]** praktisch nicht weiter schwierig ist,

**[07:07]** ne? Man guckt erstmal theoretisch drauf

**[07:09]** und muss überlegen, woran es denn liegt.

**[07:14]** Kann das jemand?

**[07:16]** Trauen Sie sich ruhig, erwarte jetzt

**[07:17]** hier bestimmt keine perfekte Antwort,

**[07:19]** ja? Vielleicht kann man die

**[07:20]** Kompressionsverfahren auch wieder

**[07:21]** rückgängig anwenden kann, also, wenn man

**[07:23]** wenn man den Weg der Kompression kennt,

**[07:24]** kann man ihn auch wieder rückwärts

**[07:25]** gehen. Genau, also, es man muss die das

**[07:27]** Kompressionsverfahren grundsätzlich in

**[07:29]** beide Richtungen durchführen können, ja.

**[07:32]** Aber

**[07:34]** wie können Sie denn dann äh die

**[07:37]** diesen scheinbaren Widerspruch auflösen,

**[07:39]** dass aber aus einer großen Datei nicht

**[07:40]** immer eine kleinere werden kann, ne?

**[07:43]** Ja?

**[07:44]** Wenn man die Originaldatei

**[07:46]** hat, gibt es mehr Zeichen in der

**[07:47]** kleineren

**[07:49]** Es gibt mehr Zeichen in der kleineren

**[07:50]** von A.

**[07:51]** Das wäre tatsächlich denkbar, also, wenn

**[07:53]** wir jetzt hier z.B. sagen wir mal, also,

**[07:55]** ich mache jetzt mal ganz einfaches

**[07:56]** Beispiel, wir hätten jetzt hier, was

**[07:58]** ich, beides wäre irgendwie Unicode, hier

**[08:00]** hätten wir nur A und B drin. Und in der

**[08:02]** kleineren Datei würden wir viel mehr

**[08:04]** Zeichen verwenden. Ähm genau, das das

**[08:07]** würde gehen, also, man kann

**[08:11]** sicherlich große Dateien, die nur aus

**[08:13]** A's und B's bestehen, aus A's und B's

**[08:15]** bestehen, äh auf jeweils kleinere

**[08:18]** übersetzen, dann den Zeichenvorrat

**[08:20]** ausnutzen. Ja, allerdings ist das

**[08:23]** natürlich eine also, das Beispiel wäre

**[08:24]** soweit okay, aber können wir das

**[08:26]** allgemein

**[08:28]** Potenzial aufweisen, weil sie den

**[08:29]** Zeichenvorrat nicht gut ausnutzen?

**[08:32]** Das äh mag so sein, ne? Also, sicherlich

**[08:35]** ist das ein Teilaspekt, ja?

**[08:39]** Ich frag mal umgekehrt, vielleicht

**[08:40]** kommen wir der Lösung näher. Gibt's denn

**[08:42]** Dateien, die man nicht oder nicht gut

**[08:44]** komprimieren kann?

**[08:48]** Einige nicken jetzt, genau. Beispiele,

**[08:49]** ja?

**[08:50]** Wenn wir jetzt bei der Videodatei

**[08:52]** bleiben, wo jedes Frame letztendlich

**[08:54]** eine andere Information hat.

**[08:57]** Die kann man nicht gut komprimieren,

**[08:58]** meinen Sie, ja?

**[09:00]** Durch äh

**[09:02]** Also, sein Beispiel war eine Videodatei,

**[09:03]** wo jedes Frame eine andere Information

**[09:05]** hat, aber jetzt natürlich ist das

**[09:06]** erstmal gut komprimierbar.

**[09:08]** Das Wort lief mir jetzt nicht ganz so

**[09:10]** leicht von der Hand, ne?

**[09:12]** Und sozusagen

**[09:15]** schlecht komprimierbar. Also, zunächst

**[09:17]** haben wir festgestellt, also, Videodaten

**[09:19]** eher gut.

**[09:21]** Also, Ausnahmen gibt vielleicht immer.

**[09:24]** Also, Videodaten. Und Ihr Beispiel,

**[09:27]** Frame, wo sich alles ändert, ähm

**[09:30]** kann man das irgendwie so beschreiben

**[09:31]** mit einem Adjektiv?

**[09:34]** Oder vielleicht finden Sie andere Daten

**[09:35]** mit demselben Effekt, ne? Weil im Video

**[09:37]** ist es tatsächlich jetzt sehr schwierig,

**[09:39]** den Fall so zu beschreiben, jetzt so

**[09:41]** ganz ohne Vorkenntnisse.

**[09:44]** Aber so, wir können erstmal allgemein

**[09:45]** sammeln. Also, allgemein sind Videodaten

**[09:47]** gut komprimierbar. Ausnahmen kann man

**[09:49]** sich vorstellen. Was ist denn allgemein

**[09:51]** auch noch gut oder nicht so gut, ja?

**[09:54]** Programme sind schlecht komprimierbar.

**[09:57]** Mhm.

**[09:58]** Also, meinen Sie jetzt Maschinensprache

**[10:00]** oder Quellcode oder?

**[10:12]** Also Quellcode ist tatsächlich

**[10:13]** komprimierbar in der aller Regel.

**[10:16]** Das ist äh

**[10:18]** würde ich jetzt nicht oder würde ich

**[10:19]** jetzt sehr ungern da unten

**[10:20]** reinschreiben, wäre schon besonderer

**[10:21]** Quellcode. Also jetzt nicht so stark wie

**[10:23]** jetzt andere Beispiele die wir

**[10:25]** vielleicht haben, das ist sehr äh genau,

**[10:27]** ich würde nicht selber die die Beispiele

**[10:28]** nennen, ich wollte sie ja noch ein

**[10:29]** bisschen brainstormen lassen.

**[10:31]** Maschinensprache da schon eher, aber das

**[10:33]** das ist jetzt ein bisschen speziell, ich

**[10:35]** will nicht zu sehr in so eine

**[10:36]** Nebendiskussion, aber da sind Sie schon

**[10:38]** näher dran. Also Quellcode ist im

**[10:40]** Allgemeinen auch größer als die

**[10:41]** Maschinensprache.

**[10:43]** Äh wenn das z.B. ein Assembler wäre,

**[10:44]** wäre das ja auch wie so ein Packer, also

**[10:46]** wie also äh Packer ist dasselbe wie so

**[10:47]** ein Zipper oder eben so ein so ein

**[10:49]** Programm was komprimiert, ne?

**[10:50]** Dann kann ich es auch wieder äh

**[10:52]** disassemblieren, hätte wieder den

**[10:53]** Quellcode, aber das ist jetzt auch

**[10:55]** spezielle Sache mit der

**[10:56]** Maschinensprache, deswegen den den

**[10:58]** Exkurs machen wir mal lieber zu. Was ist

**[11:00]** denn noch schlecht komprimierbar?

**[11:02]** Vielleicht finden wir noch mehr

**[11:02]** Beispiele die jetzt für viele leicht

**[11:05]** verständlich sind, ja?

**[11:15]** Genau, dieses vorkomprimierte, vorkom

**[11:19]** das ist ja auch mal ein Wort.

**[11:20]** Vorkomprimierte Dateien schreibe ich

**[11:22]** jetzt mal.

**[11:26]** Genau, das heißt das was ich hier so

**[11:28]** geschrieben hatte, das geht tatsächlich

**[11:30]** in der Praxis

**[11:32]** nicht, also ich habe immer solche

**[11:35]** Aussagen jetzt äh

**[11:36]** das ist so sagen wir mal wieder 95 %

**[11:38]** aufwärts Aussagen, es gibt immer

**[11:40]** Ausnahmen.

**[11:42]** Oder vielleicht geht noch ein bisschen

**[11:44]** komprimierbar, aber ähm erstmal äh

**[11:47]** geht's nur einmal richtig und danach

**[11:49]** praktisch nicht mehr. Dann noch ganz

**[11:51]** ganz gering, vielleicht muss ich das

**[11:52]** Verfahren noch mal ändern, dann kann man

**[11:53]** vielleicht noch ein paar Prozent

**[11:55]** rausholen.

**[11:56]** Aber generell geht's nur einmal, also

**[11:58]** das merken wir schon mal. Genau,

**[12:00]** vorkomprimierte Daten sind schlecht

**[12:02]** komprimierbar. Kann das jemand

**[12:03]** abstrahieren, welche Eigenschaft haben

**[12:05]** denn vorkomprimierte oder allgemein

**[12:07]** komprimierte Daten äh die jetzt sich

**[12:09]** negativ auswirken auf die

**[12:10]** Komprimierbarkeit?

**[12:13]** Äh ja.

**[12:16]** Keine Redundanzen, war oben auch eine

**[12:17]** Meldung, das sammel ich das mal. Äh

**[12:19]** nein, oder hier nochmal, ja?

**[12:32]** Mhm. Also sagen wir Redundanzen sind

**[12:34]** gut, das kann man dann oben äh

**[12:36]** aufführen. Also gut im Sinne von

**[12:39]** komprimierbar, Redun- Redundanzen.

**[12:44]** Die sind oft schlecht, weil sie ja

**[12:45]** Speicherplatz verschwenden, was Sie ja

**[12:47]** auch andeuteten, ich habe manchmal sowas

**[12:49]** wie äh Dateien die irgendwie Platz

**[12:51]** verschwenden, weil sie solche

**[12:52]** Redundanzen eben haben. Als Überschrift

**[12:55]** besser kennzeichnen. Und das andere

**[12:59]** also wenig Redundanz, gut das wenn ich

**[13:01]** das jetzt hier einfach negiere ist

**[13:03]** natürlich einfach, aber ich versuche

**[13:04]** noch so ein bisschen was rauszukitzeln,

**[13:06]** ne? Ähm ist das gibt's auch bei

**[13:08]** Filmdaten, das gibt's auch bei Audio,

**[13:10]** das haben wir noch gar nicht genannt,

**[13:11]** aber äh da gilt dasselbe.

**[13:15]** Videodaten Audio, aber welche

**[13:17]** Eigenschaft von dem Audio, da ist der

**[13:19]** Begriff auch glaube ich noch geläufiger,

**[13:21]** bei Videos kommt das aber auch vor oder

**[13:23]** auch bei anderen Dateien, da gibt's da

**[13:25]** wieder einen anderen Begriff der so

**[13:26]** ähnlich ist, macht das denn schlecht

**[13:28]** komprimierbar, macht es wenig redundant,

**[13:31]** ja?

**[13:34]** Genau, das sind die beiden, also

**[13:35]** Rauschen und Zufall, also bei Audio

**[13:37]** Video sprechen wir oft von Rauschen.

**[13:40]** Es gibt auch eine allgemeine

**[13:42]** Signaltheorie und und äh

**[13:44]** Informationstheorie, ich würde da aber

**[13:45]** nicht zu tief rein, ich will nur sagen,

**[13:46]** falls da jemand Vorkenntnisse hat,

**[13:48]** vielleicht hat da jemand schon mal

**[13:49]** Nachrichtentechnik studiert, dann denkt

**[13:51]** er sich gerade oh da gibt's aber noch

**[13:52]** viel mehr, das stimmt. Aber genau, wenn

**[13:54]** etwas rauscht, ne, dann dann flackern ja

**[13:57]** auch diese Pixel, da haben wir das

**[13:58]** gerade nicht, ne, dass der dass der

**[14:00]** Himmel an einer Stelle immer denselben

**[14:01]** Blauton hat, ne, dann bewegt sich das

**[14:04]** sozusagen im Farbraum äh zufällig hin

**[14:07]** und her, ne? Das war jetzt sehr

**[14:09]** vereinfacht dargestellt das Rauschen. Äh

**[14:12]** allgemein eben Zufall oder auch

**[14:13]** pseudozufällige Daten.

**[14:19]** Genau.

**[14:20]** Also das heißt, wenn die wenn die Bytes

**[14:22]** da so wild zufällig ausgewählt

**[14:24]** erscheinen, können Sie die Datei

**[14:26]** regelmäßig nicht komprimieren. Ne, Sie

**[14:29]** werden dann den Algorithmus auch nicht

**[14:30]** finden der seinerseits herausfindet mit

**[14:33]** welchem Algorithmus diese Daten erzeugt

**[14:34]** worden sind. Wenn dann geht das

**[14:36]** natürlich. Wenn Sie z.B. die

**[14:37]** Nachkommastellen von Pi nehmen, ne? Die

**[14:40]** sind ja mit äußerem Blick Zufallszahlen,

**[14:43]** aber es sind natürlich keine

**[14:44]** Zufallszahlen, ne, weil es ist ja immer

**[14:46]** die nächste Nachkommastelle, ne? Das

**[14:49]** heißt, wenn ein ein ein so ein

**[14:50]** Packprogramm das das merken würde, okay,

**[14:52]** das ist die Nachkommastelle von Pi, dann

**[14:53]** kann man das irgendwie beschreiben, ne,

**[14:55]** dann kann man da Megabyte-weise

**[14:57]** zusammenfassen in ganz kurz, aber das

**[14:59]** ist natürlich fast nie der Fall, dass

**[15:01]** man so so ein Muster so erkennt, gerade

**[15:03]** wenn es so zufällig aussieht. Und äh

**[15:06]** also all das was zufällig,

**[15:08]** pseudozufällig ist, was rauscht, kann

**[15:10]** man nicht komprimieren. Und da merken

**[15:12]** Sie, damit wird die scheinbare

**[15:13]** Widerspruch auch aufgelöst, die

**[15:15]** allermeisten Dateien haben natürlich

**[15:17]** keine Redundanz, ne? Also wenn ich jetzt

**[15:20]** zufällig eine Datei quasi ziehe dadurch

**[15:22]** einen Münzwurf oder so, dann ist die ja

**[15:24]** genau das, ne? Äh dann enthält die

**[15:26]** zufällige Daten und dann wird sich das

**[15:29]** Packprogramm, der Zipper, das

**[15:31]** Komprimierungsprogramm dann eben die

**[15:33]** Zähne ausbeißen, ne?

**[15:35]** Das erstmal nur so als als Grundidee,

**[15:37]** dass wir wissen worüber wir sprechen.

**[15:39]** Also wir können komprimieren, aber wir

**[15:41]** brauchen dazu Voraussetzungen.

**[15:43]** Die Dateien mit denen man es aber in der

**[15:45]** Realität oft zu tun hat, haben offenbar

**[15:47]** diese Voraussetzungen, sonst würden wir

**[15:49]** das nicht dauernd anwenden. Übrigens

**[15:51]** nicht nur bei der Speicherung, auch bei

**[15:52]** der

**[15:53]** Datenübertragung ist das natürlich

**[15:55]** genauso wichtig, aber ich denke das ist

**[15:56]** Ihnen auch sofort geläufig.

**[15:58]** Okay, also hier ist das nochmal als

**[15:59]** Definition, ne? Wir können komprimieren,

**[16:01]** das nennt man Datenkompression, also

**[16:03]** letztlich ist das ein Algorithmus, ein

**[16:04]** digitales Verfahren, um Speicherplatz zu

**[16:07]** reduzieren, oder wenn wir an Übertragung

**[16:10]** denken, also Daten in Transit, dann geht

**[16:12]** es äh darum die Zeit zu verkürzen, ne?

**[16:16]** Und wie Sie schon sagten, das steht ja

**[16:18]** auf der Folie so äh Videodaten und

**[16:20]** allgemein audiovisuelle Daten sind gut

**[16:23]** komprimierbar,

**[16:25]** ne? Weil da offenbar sich dann doch

**[16:27]** einiges so wiederholt, wenn man das so

**[16:29]** pixelweise betrachtet, ne?

**[16:31]** Und äh solche Redundanzen kann man dann

**[16:33]** erkennen, da gibt's natürlich

**[16:34]** Algorithmen und dann sind die nicht so

**[16:37]** extrem riesengroß, also das das kann ja

**[16:39]** einem ganz schnell die ganze Festplatte

**[16:41]** füllen, wenn wir so mit höchster

**[16:42]** Auflösung äh stundenlang da Pixel

**[16:45]** übertragen. Ähm da gibt es also harte

**[16:47]** Anforderungen oft, dass man diese

**[16:49]** Datenmenge reduzieren muss, ne?

**[16:52]** Die neue Datei die da herauskommt, muss

**[16:56]** aber eine Repräsentation der Daten sein,

**[17:00]** ne? Das heißt, wie Sie schon sagten, es

**[17:02]** muss auch in die andere Richtung wieder

**[17:03]** gehen, ne? Also mathematisch sagen wir,

**[17:06]** das ist dann injektiv, also es muss auch

**[17:09]** ein Unzip geben, z.B. Und äh weil sonst

**[17:13]** wäre das ja auch Quatsch, ne? Also

**[17:15]** wenn ich die Datei nicht zurückholen

**[17:16]** könnte, habe ich ja nicht viel gewonnen.

**[17:18]** Die Idee ist ja, dass ich Speicherplatz

**[17:20]** spare, aber nicht, dass ich ähm Dateien

**[17:22]** verliere, ne?

**[17:24]** Ähm da wir inzwischen gerade im Bereich

**[17:26]** Audio Video aber manchmal Kompromisse

**[17:28]** machen, wurden noch diese Begriffe

**[17:30]** eingeführt, also ganz allgemein ist

**[17:32]** Komprimierung die sogenannte

**[17:34]** verlustfreie Komprimierung, ne? Das

**[17:35]** heißt beim Entkomprimieren, beim

**[17:37]** Auspacken muss ich Bit für Bit, Byte für

**[17:40]** Byte exakt die Dateien wieder kriegen,

**[17:42]** ne? Auch kein Kompromiss, also stellen

**[17:44]** Sie sich vor, das wäre Maschinensprache

**[17:45]** und ab und zu fehlt dann ein Bit oder

**[17:46]** so, das Programm wäre ja gar nicht mehr

**[17:48]** ausführbar, würde quasi sofort

**[17:50]** abstürzen, ne? Also wir erwarten, dass

**[17:53]** das hier wirklich fehlerfrei ist, dass

**[17:55]** nicht ein einziges Bit auch nur kippt.

**[17:57]** Aber das können natürlich Verfahren.

**[17:59]** Im Bereich Audio Video, ne,

**[18:02]** da muss man nicht ganz so streng sein,

**[18:04]** weil das ist ja nicht Maschinensprache

**[18:05]** die wir ausführen, sondern wir gucken ja

**[18:08]** nur oder wir hören ja nur. Und ähm dann

**[18:10]** kann man sich dadurch Daten sparen, dass

**[18:12]** wir sagen, das ist für den Menschen gut

**[18:14]** genug. Ne, oder es ist sogar für den

**[18:16]** Menschen ununterscheidbar vom Original.

**[18:19]** Das ist so das Ziel, das hat man z.B.

**[18:21]** bei bei MP3 zumindest angestrebt. Kann

**[18:24]** man lange diskutieren, ob das erzielt

**[18:25]** wurde, einige schwören ja da drauf, die

**[18:28]** hören da immer noch Unterschiede.

**[18:30]** Unter Laborbedingungen sind es dann

**[18:31]** immer sehr viel weniger,

**[18:33]** kann ich schon mal sagen. Aber das sind

**[18:35]** Diskussionen für sich, ne? Also

**[18:37]** Audiofreaks haben da sicherlich ihre

**[18:38]** Meinung. Die benutzen auch goldene

**[18:40]** Kabel, um IP-Pakete zu übertragen oder

**[18:42]** so, die äh kann ich auch nicht alle

**[18:44]** ernst nehmen in der Community. Aber ähm

**[18:47]** generell kann man natürlich dort ähm

**[18:50]** tatsächlich auch Verluste hinnehmen, ähm

**[18:54]** wenn es eben wie gesagt gut genug ist

**[18:55]** oder vielleicht die Auflösung

**[18:56]** verringern, wenn es jetzt nur ein

**[18:58]** Videotelefonat ist, brauche ich

**[19:00]** vielleicht auch nicht so viel Klarheit,

**[19:03]** wie es jetzt wäre, wenn ich einen

**[19:04]** Hollywood-Film streame, für den ich

**[19:06]** vielleicht auch gerade bezahlt habe, ne?

**[19:08]** Also das wären dann ähm erlaubte

**[19:10]** Verluste oder allgemein eben, das wäre

**[19:11]** eine verlustfreie Komprimierung, eine

**[19:13]** nicht verlustfreie, also eine

**[19:14]** verlustbehaftete Komprimierung,

**[19:16]** Entschuldigung, ja.

**[19:18]** Aber jetzt für uns ähm bis auf weiteres,

**[19:21]** wir haben noch das Kapitel

**[19:22]** Computergrafik später, wo wir da kurz

**[19:24]** reingucken, äh wollen wir jetzt alles

**[19:27]** hier verlustfrei haben. Wie gesagt, bei

**[19:29]** Grafiken kann man auch nochmal

**[19:30]** überlegen, äh je nachdem wie man die

**[19:33]** vektoriell darstellt oder rendert, äh

**[19:35]** ist es da auch möglich ähm

**[19:37]** äh einen einen Verlust hinzunehmen, ohne

**[19:39]** dass der Mensch dadurch einen Nachteil

**[19:41]** hat, ja?

**[19:42]** Genau, und diese Packprogramme habe ich

**[19:43]** hier genannt, also die heißen alle

**[19:45]** irgendwie so, ne? Zip oder RAR, TGZ, äh

**[19:48]** so ein Kommandozeilenumfeld, ne?

**[19:50]** Ähm hat glaube ich jeder schon mal

**[19:51]** benutzt. Meistens reicht da so die

**[19:54]** rechte Maustaste oder so, wenn sie eine

**[19:56]** haben und dann hat gibt's meistens so

**[19:59]** einen Menüpunkt, dass ich irgendwas im

**[20:00]** Archiv hinzufüge und der Archivierung

**[20:03]** fällt das auch oft, wobei es gefährlich

**[20:04]** ist, die

**[20:05]** Begriffe zu verwechseln, deswegen sagen

**[20:07]** wir eindeutig Datenkompression.

**[20:12]** Ja, und die einfachste Methode ist eben

**[20:15]** Die

**[20:16]** Wiederholung zu erkennen, ne, wie sie

**[20:17]** schon sagten, ein Pixel wiederholt sich

**[20:19]** immer wieder Bild für Bild, ne? Das

**[20:21]** passiert nicht nur Bild für Bild,

**[20:22]** sondern auch innerhalb eines Bildes,

**[20:24]** gerade wenn es z.B. maschinell

**[20:25]** generierte Bilder sind, wiederholt sich

**[20:27]** natürlich dauernd ein Pixel, ne? Also

**[20:31]** Das wird schon fast langweilig, wenn man

**[20:32]** das guckt, sich anschaut auf Dateiebene

**[20:34]** so weit für weit, hat man den Eindruck,

**[20:36]** da passiert ganz lange nichts, können

**[20:38]** Sie Kilobyte-weise immer wieder dieselbe

**[20:40]** Zahl lesen oder so. Und ähm Das

**[20:44]** motiviert eben so das einfachste

**[20:47]** Komprimierungsverfahren, was man sich so

**[20:48]** ausdenken kann. Das, was wir auch

**[20:50]** ansonsten als als Mensch verwenden, das

**[20:53]** wenn wir jetzt Nicht

**[20:55]** programmieren, selbst wenn wir nicht mit

**[20:57]** digitalen Systemen

**[20:58]** arbeiten, kommt das doch ja mal vor, ne,

**[21:01]** dass wir sagen, ich habe hier eine 1 mit

**[21:02]** 100 Nullen z.B., ne? Das ist dieses

**[21:05]** Beispiel auch auf der Folie, Ne, also 2

**[21:08]** hoch 100 binär, ne? Das ist eine 1 mit

**[21:11]** 100 Nullen, oder 10 hoch 100 dezimal ist

**[21:14]** eine 1 mit 100 Nullen. Und das könnte

**[21:17]** ich ausschreiben, dass ich sage, ah, das

**[21:18]** Ergebnis ist 1 0 0 0 0 0 und so weiter,

**[21:22]** könnte die 100 Nullen aufzählen, Ne? Das

**[21:25]** dauert aber nicht nur länger, sondern es

**[21:26]** würde auch mehr Speicherplatz oder, ne,

**[21:28]** wenn ich es aufschreibe, mehr mehr

**[21:30]** Papier verbrauchen, als wenn ich es

**[21:32]** einfach beschreibe.

**[21:35]** Wär's möglich, dass Sie sich nicht

**[21:36]** weiter hier drin unterhalten?

**[21:39]** Ich habe Ihre Gespräche schon seit

**[21:40]** längerem im Ohr, ne? Also wir sitzen

**[21:42]** noch ganz nah an der Tür, sonst können

**[21:43]** Sie draußen die Besprechung machen.

**[21:45]** Genau, also das wäre eine 1 mit 100

**[21:46]** Nullen und da ist die textuelle

**[21:48]** Beschreibung schon mal kürzer, ne, ohne

**[21:51]** da jetzt einen großen Algorithmus draus

**[21:53]** zu machen, als das Ausschreiben dieser

**[21:55]** vielen Nullen.

**[21:58]** Okay, also das wäre die

**[21:59]** Lauflängencodierung. Das kann ich als

**[22:01]** Algorithmus natürlich auch fassen, dass

**[22:03]** ich sage, nun folgen, was weiß ich, 10

**[22:06]** Bytes mit dem Wert 0, danach 5 Bytes mit

**[22:09]** dem Wert 255 oder so. Ich muss diese

**[22:13]** Eigenschaft, das würde ich natürlich

**[22:14]** nicht immer so in einem deutschen oder

**[22:15]** englischen Satz schreiben, diese muss

**[22:17]** ich eben möglichst geschickt oder kurz

**[22:19]** darstellen, ne? Und

**[22:21]** wenn ich das mal festgelegt habe, ne,

**[22:23]** dann besteht eine Datei nicht mehr aus

**[22:24]** einer Folge von Bytes, ne, sondern nach

**[22:27]** der Komprimierung aus einer Folge von

**[22:29]** Lauflängen.

**[22:31]** Und hier ist das mal ganz konkret, ne?

**[22:34]** Also Sie sehen, wenn die Farben bei

**[22:35]** Ihnen halbwegs auch rüberkommen, ist

**[22:36]** beim Beamer immer so eine Sache,

**[22:38]** Im Schwarz die un- ja, also in schwarzer

**[22:40]** Farbe die unkomprimierten Daten, Und

**[22:44]** die Semantik ist völlig egal. Das kann

**[22:46]** jetzt Teil einer Grafik sein, eines

**[22:47]** Audios oder vielleicht auch menschlicher

**[22:49]** Text oder so, also menschenlesbarer

**[22:51]** Text.

**[22:52]** F0 F0 F0, ne, F1 08 08 08. Was wir aber

**[22:56]** merken, hier gibt's offenbar

**[22:58]** Wiederholungen, ne?

**[23:00]** Und die Lauflängencodierung funktioniert

**[23:02]** eben so, ne, dass wir einfach sagen,

**[23:04]** dann machen wir immer paarweise eine

**[23:06]** Beschreibung, Dann schreiben wir 03 F0.

**[23:10]** 01 F1. Ich betone das jetzt so stark,

**[23:13]** damit Sie es direkt erkennen, ne? 06 08,

**[23:16]** ne? 01 05. Also da ist immer die Anzahl

**[23:19]** dazu gesagt, ne? Also statt dreimal F0

**[23:22]** zu schreiben, dass es jetzt hexadezimal

**[23:24]** ist, die Bytes können Sie ignorieren,

**[23:26]** das macht es aber einfach schöner beim

**[23:27]** Aufschreiben. Äh, da hat man immer

**[23:29]** zweistellige Werte, deswegen nimmt man

**[23:31]** das da gerne. Also statt F0 F0 F0

**[23:33]** schreibe ich 03 F0, also dreimal das

**[23:36]** Byte F0, ne? Anstatt Diese vielen Male

**[23:40]** 08, ich glaube sechs Stück sind's,

**[23:42]** genau, sechs Stück schreibe ich eben 06

**[23:45]** 08, ne?

**[23:46]** Dann habe ich auch ordentlich gespart,

**[23:48]** ne? Also ich aus sechsmal 08, also sechs

**[23:51]** Bytes habe ich zwei Bytes gemacht, also

**[23:53]** zwei Drittel gespart. Das ist schon

**[23:55]** viel. Wir merken aber auch, das

**[23:57]** Verfahren hat hier einen Nachteil. Ähm

**[24:01]** Manche Bytes kommen dann eben doch nicht

**[24:02]** als Lauflänge vor oder eben als Länge 1

**[24:05]** nur vor, wie die F1 hier im Beispiel,

**[24:08]** und dann muss ich schreiben 01 F1. Das

**[24:10]** heißt, in dem Fall verdoppelt sich sogar

**[24:13]** Die äh die Anzahl von Bytes zur

**[24:15]** Speicherung. Das Verfahren

**[24:18]** hängt also In seiner Wirksamkeit davon

**[24:21]** ab, Dass das nicht allzu häufig

**[24:23]** vorkommt, dass Bytes auch einzeln in

**[24:26]** dieser Folge sind, also eben keine Folge

**[24:27]** sind, sondern so also Einzelfolgen

**[24:29]** darstellen, ne?

**[24:31]** Und ähm

**[24:32]** Das sehen wir auch im Ergebnis, also ich

**[24:34]** habe da was gespart, ne, aber

**[24:36]** zwischendurch habe ich dann auch ein

**[24:37]** bisschen was verschwendet, ne?

**[24:40]** Es ist offenbar ein Verfahren, das jetzt

**[24:42]** Bei vielen Daten auch nicht gut

**[24:44]** funktionieren würde, selbst wenn es

**[24:45]** Redundanzen gäbe. Sie hatten auch

**[24:47]** Beispiele genannt jetzt, Wie z.B.

**[24:49]** Quellcode oder so. Da kommt natürlich

**[24:52]** selten vor, dass jetzt ein Schlüsselwort

**[24:54]** z.B. jetzt vier A's hintereinander hat

**[24:56]** oder so, ne? Also kann mal vielleicht

**[24:59]** sowas wie Space und Tab oder so, das das

**[25:01]** könnte noch was sein, was wirklich

**[25:03]** häufig hintereinander vorkommt. Der Rest

**[25:05]** aber eher nicht so. Das heißt, diese

**[25:07]** Redundanzen eines Java-Quellcodes oder

**[25:09]** so kriegt man damit wahrscheinlich nicht

**[25:11]** so gut hin, aber es ist auch, wie

**[25:12]** gesagt, das einfachste Verfahren, also

**[25:14]** das, was man sofort versteht, das können

**[25:16]** Sie ja direkt runterprogrammieren, ne,

**[25:18]** mit einem Java-Programm, Diese Bytes

**[25:20]** lesen und dann komprimiert ausgeben.

**[25:23]** Also

**[25:24]** Ja, viel einfacher kann ich es mir nicht

**[25:25]** vorstellen jedenfalls, ne?

**[25:28]** Und jetzt kann man anfangen zu

**[25:28]** optimieren. Wir machen das jetzt nicht

**[25:30]** beliebig weit, aber dass man so erkennt,

**[25:33]** was sind denn jetzt Möglichkeiten, ein

**[25:36]** Richtiges, ein komplexeres

**[25:37]** Komprimierungsverfahren hier zu

**[25:39]** konstruieren.

**[25:40]** Z.B. diese einzelnen Bytes, wenn die

**[25:43]** mich stören, kann ich auch sagen, ne,

**[25:45]** dann mache ich das auch nicht so, dass

**[25:46]** ich eben schreibe, jetzt habe ich einmal

**[25:48]** eine F1, Mach das umgekehrt, wenn ein

**[25:51]** Byte einfach so da steht, Dann ist es

**[25:53]** das Byte, ne?

**[25:55]** Und wenn es eine Lauflänge gibt von

**[25:57]** vielen Bytes, ne, das ist ja sozusagen

**[25:58]** die Hoffnung dabei, vielleicht erwische

**[26:00]** ich mal 100 oder sogar 1000 Mal dasselbe

**[26:03]** Byte, vielleicht am Anfang, am Ende

**[26:05]** einer Datei oder einer Tabelle oder so,

**[26:07]** wo die Werte plötzlich wegfallen, ne?

**[26:10]** Dann habe ich so ein Marker-Byte und das

**[26:11]** sagt eben, Achtung, jetzt kommt eine

**[26:13]** Folge, ne?

**[26:15]** Dadurch werden die Folgen natürlich

**[26:16]** länger, weil die immer mit einem

**[26:17]** Marker-Byte eingeleitet werden müssen,

**[26:20]** Aber auf der Habenseite, die einzelnen

**[26:22]** Bytes bleiben einzelne Bytes, ne?

**[26:25]** Und dann wär das die Hoffnung, dass das

**[26:27]** für typische Daten in der Realität eben

**[26:29]** einen Vorteil bringt. Beim Quellcode

**[26:31]** oder so wär das sicherlich ein großer

**[26:32]** Vorteil, ne? Dann würde man wirklich nur

**[26:34]** diese, wenn das eben Spaces z.B. sind,

**[26:37]** die da in großer Folge auftreten, würde

**[26:39]** man nur auf diese quasi jagen und die

**[26:41]** dann entsprechend verkürzen. Also hier

**[26:44]** dasselbe Beispiel mit Marker-Byte, da

**[26:46]** steht dann FF 03 F0, ne? Dieses FF ist

**[26:49]** eben Das die die Markierung, Achtung, es

**[26:51]** kommt eine Folge und dann eine Folge von

**[26:54]** dreimal F0, ne?

**[26:56]** Dann kommt F1 einfach für sich, ne? Also

**[26:58]** F1 ist F1, da wird nicht komprimiert,

**[27:00]** aber es wird auch nicht größer aufgrund

**[27:02]** irgendeines Overheads, ne? Und dann

**[27:04]** kommt wieder FF 06 08, ne? Also eine

**[27:08]** Markierung, Achtung, jetzt kommen

**[27:09]** sechsmal Äh, sechsmal kommt das Byte mit

**[27:12]** dem Wert 8, also hexadezimal 08, was

**[27:15]** aber auch sonst das die Nummer 8 wäre,

**[27:17]** ne? Und so weiter, ne? Zum Schluss sehen

**[27:19]** Sie dann noch mal FF 03 00, also am

**[27:21]** Schluss sind drei Null-Bytes, ne?

**[27:24]** Das wäre also in einigen Fällen besser,

**[27:26]** in anderen vielleicht nicht. Hier

**[27:28]** konkret in dem Beispiel war es jetzt

**[27:30]** wieder sogar ein Byte länger. Es hat

**[27:32]** sich also nicht so ganz gelohnt, ne? Es

**[27:34]** lohnt sich eben vor allem, wenn da mal

**[27:36]** eine längere Folge kommt oder so, ne?

**[27:39]** Okay, aber, ne, daran könnte man eben

**[27:41]** schrauben, man könnte das zweite

**[27:43]** identifizieren, was jetzt hier

**[27:45]** Gründe sein könnten, Redundanzen zu

**[27:47]** erkennen. Vielleicht sagt auch jemand,

**[27:49]** na, vielleicht sollte ich eher nach

**[27:50]** deutschen Wörtern oder nach nach

**[27:51]** Doppel-Bytes suchen, weil die sich eher

**[27:53]** wiederholen, ne? Es kann auch sein, wenn

**[27:55]** z.B. UTF-16 wäre, ne, dann wär's

**[27:58]** vielleicht besser, das jeweils für zwei

**[28:01]** Bytes zu machen, ne?

**[28:03]** Aber das wären eben solche Gedanken, da

**[28:05]** müsste ich mich mit den Daten weiter

**[28:06]** auseinandersetzen und so ein bisschen

**[28:07]** feilen an diesem Verfahren. Aber es ist

**[28:11]** eben

**[28:12]** eine ansonsten brauchbare Methode, Äh,

**[28:16]** leicht zu erlernen und auch äh

**[28:19]** Offenbar hier auch zu dekodieren, ne?

**[28:21]** Also ich kann auch entkomprimieren, ohne

**[28:23]** dass hier irgendwas verlustig geht,

**[28:26]** weil man ja sofort versteht,

**[28:28]** welche Zeichenfolge hier beabsichtigt

**[28:30]** war.

**[28:32]** Hier das ist mal ein Beispiel dafür,

**[28:34]** wann lohnt sich überhaupt eine

**[28:35]** Lauflängencodierung? Für Quellcode haben

**[28:37]** wir schon gesagt, eher nicht. Für

**[28:38]** Maschinensprache haben Sie jetzt auch

**[28:40]** eine gewisse Vorstellung, eher auch

**[28:42]** nicht, ne? Also was ich

**[28:43]** Opcode-Parameter, ist doch selten, dass

**[28:45]** ich das alles mal hundertmal wiederholt

**[28:47]** oder so, ne?

**[28:49]** Aber es gibt ja Grafiken, wo tatsächlich

**[28:51]** sehr wenig passiert, ne?

**[28:53]** Ich sagte vorhin schon, maschinell

**[28:54]** erstellte Grafiken, also weniger das

**[28:56]** verrauschte Foto vom Sonnenuntergang,

**[28:58]** was Sie vielleicht im Urlaub machen oder

**[28:59]** so, ne?

**[29:01]** Aber wir haben ja auch in der gerade

**[29:02]** jetzt in der digitalen Welt sehr viele

**[29:05]** so Icons, Piktogramme, also super simple

**[29:08]** Grafiken, die aber auch sehr wichtig

**[29:10]** sind, ne? Also um z.B. was ich Buttons

**[29:12]** zu beschriften oder eine Funktion eben,

**[29:14]** die ich mit dem Finger antippe, zu

**[29:15]** erkennen. Also oft haben die so eine

**[29:17]** Komplexität wie dieses Beispiel, was Sie

**[29:19]** in senkrechter Strich heißt das

**[29:21]** irgendwas, ne? Also das ist jetzt völlig

**[29:23]** abstrakter Strich, aber Sie wissen, es

**[29:25]** gibt solche Symbole, z.B. Ein- und

**[29:26]** Ausschalten ist manchmal nur so ein

**[29:27]** Strich oder so eine halbe eine halbe

**[29:29]** Rundung noch drüber, Ne, oder auch so

**[29:31]** Verkehrsschilder z.B., ne? Also wenn Sie

**[29:33]** so ein Stoppschild oder so als Grafik

**[29:36]** dann im Computer entwerfen und das

**[29:37]** pixelweise betrachten, dann sehen Sie,

**[29:39]** okay, da kommen jetzt ganz viele rote

**[29:40]** Pixel, ne? Und dann wieder ganz viele äh

**[29:43]** Weiße, ne? Manche Wort Stopp ist doch

**[29:45]** weiß, oder? Können Sie überlegen, man

**[29:47]** sieht es jeden Tag, aber äh

**[29:50]** man ist sich ja gar nicht sicher, wenn

**[29:51]** man es gerade nicht vor Augen hat, ne?

**[29:52]** Aber jedenfalls, da gibt es nicht so

**[29:53]** viele Farben und es gibt sehr große

**[29:55]** Flächen, buchstäblich groß, damit man es

**[29:58]** auch aus der Entfernung erkennt, ne?

**[30:01]** Und solche Grafiken, ne?

**[30:04]** Die kann ich tatsächlich sehr gut

**[30:05]** komprimieren. Dazu muss ich erstmal aber

**[30:07]** wissen, eine Grafik besteht aus Pixeln.

**[30:09]** Den Begriff klären wir noch mal etwas

**[30:11]** genauer, aber wie gesagt, wir haben noch

**[30:12]** mal so ein kurzes Kapitel

**[30:13]** Computergrafik.

**[30:14]** Ähm, das stelle ich jetzt also mal

**[30:16]** zurück. Jeder von Ihnen weiß aber

**[30:18]** ungefähr, was ein Pixel ist. Stellen Sie

**[30:19]** sich einfach ein kleines Quadrat vor,

**[30:21]** aus dem die Grafiken aufgebaut sind. Bis

**[30:24]** auf weiteres reicht das, ne? Und dann

**[30:26]** wird das wird so eine Grafik aufgezählt

**[30:29]** und dann hat man mal festgelegt, das

**[30:31]** macht man so ähnlich wie beim Schreiben,

**[30:32]** also von links nach rechts und von oben

**[30:34]** nach unten, so zeilenweise, ne?

**[30:36]** Und

**[30:37]** jetzt kann ich ja mal überlegen, wie

**[30:39]** kann ich so eine Grafik kodieren, wie

**[30:41]** diesen schwarzen senkrechten Strich auf

**[30:43]** gelbem Grund? Na, das ist einfach mal

**[30:45]** festgelegt, das ist ein Piktogramm, also

**[30:48]** ein kleines Icon, 128 x 128 Pixel, also

**[30:51]** wirklich klein. Na, fast alles gelbe

**[30:54]** Pixel und eben der Strich mit schwarzen

**[30:57]** Pixeln, ne?

**[30:58]** Und

**[31:00]** wir kümmern uns jetzt nicht weiter um

**[31:01]** das Grafikformat. Wir wissen aber jetzt

**[31:03]** einfach fürs fürs Kodieren, gelb ist A0

**[31:06]** und schwarz ist 00. Jedes Pixel soll

**[31:09]** jetzt hier genau ein Byte haben, ne?

**[31:11]** Sonst kann man das Verfahren aber

**[31:12]** natürlich auch abstrahieren und auch auf

**[31:14]** 16 oder 32 Bits natürlich übertragen und

**[31:16]** auch diese Pixel zählen, aber äh der

**[31:19]** Kern ist derselbe. Wir machen das jetzt

**[31:21]** mit Bytes, das haben wir jetzt auch

**[31:22]** gerade so schön eingeführt. Okay, also

**[31:24]** es gibt Bytes mit A0 und es gibt Bytes

**[31:26]** mit 00, ne? Also mit gelb und mit

**[31:28]** schwarz. Und wenn ich oben links

**[31:30]** anfange,

**[31:32]** ja, dann habe ich erstmal die erste

**[31:33]** Zeile 128 gelbe Pixel.

**[31:38]** Und dann kommen noch mal 128 gelbe

**[31:40]** Pixel, ne?

**[31:41]** Ähm, eine Festlegung, die wir treffen

**[31:43]** können bei der Lauflängenkodierung,

**[31:46]** da 00 als Lauflänge ist jetzt hier ohne

**[31:48]** Markerbyte, ne? Ähm, 00 als Lauflänge

**[31:51]** macht keinen Sinn, ne? Also zu sagen,

**[31:53]** jetzt kommen 0 mal irgendein Wert oder

**[31:56]** so, also sinnvoll ist ja nur, wenn er

**[31:57]** einmal, zweimal, dreimal oder so

**[31:59]** vorkommt. Also nimmt man für 00 oft das

**[32:01]** Maximum, was man sonst nicht erreichen

**[32:03]** kann, also eins mehr als das sonstige

**[32:05]** Maximum, meine ich, ne? Dann sagt man

**[32:07]** bei Bytes, das ist steht dann für 256.

**[32:10]** Und das ist auch gut, dann habe ich so

**[32:11]** eine schöne runde Zahl, weil es ist ja

**[32:13]** oft eine Zweierpotenz.

**[32:15]** Okay, also da sehen Sie, 00 A0 heißt

**[32:18]** also 256

**[32:20]** gelbe Pixel.

**[32:21]** Und da dieses Quadrat jetzt auch eine

**[32:25]** Kantenlänge von 128 hat, heißt das genau

**[32:28]** zwei Zeilen, also mit zwei Bytes kann

**[32:31]** ich zwei Zeilen gelb machen.

**[32:34]** Habe ich hier gerade kein Gelb, aber ich

**[32:35]** glaube, Sie können sich das vorstellen.

**[32:38]** Ne, ein senkrechten Strich, ne?

**[32:41]** Und jetzt habe ich hier

**[32:43]** zwei Zeilen.

**[32:45]** Ne?

**[32:47]** Das ist jetzt hier mal ganz ganz

**[32:48]** einfache Skizze. Zwei Zeilen entspricht

**[32:52]** 256

**[32:54]** Pixel, ne?

**[32:56]** Und das ist unkomprimiert hier auch 256

**[32:59]** Bytes.

**[33:04]** Bei diesem Grafikformat, ne? Es gibt

**[33:06]** auch Grafikformate, wo man schon vier

**[33:07]** Byte für ein Pixel oder so, aber wie

**[33:09]** gesagt, das lernen wir jetzt heute nicht

**[33:10]** kennen, ne?

**[33:12]** Okay, das heißt, ne, mit diesem 00, was

**[33:15]** war das? F0, diese Farbe gelb, ne? A0.

**[33:18]** 00 A0 kann ich also zwei Zeilen direkt

**[33:21]** kodieren, weil da nichts passiert. Ist

**[33:23]** eine wunderbare Lauflänge, also solche

**[33:25]** Grafiken, wie gesagt, wunderbar

**[33:27]** komprimierbar mit Lauflängen. Und das

**[33:29]** kann ich noch mal machen und noch mal.

**[33:30]** Ich muss im Prinzip nur ausrechnen,

**[33:33]** wie groß denn hier oben und unten der

**[33:35]** Abstand ist. Jetzt haben wir gesagt,

**[33:36]** 128, das Ganze ist zentriert, also habe

**[33:39]** ich oben und unten 14 Pixel.

**[33:43]** Deute ich jetzt hier mal nur an, diese

**[33:45]** diese Messung. Also 14 Pixel, die mir

**[33:47]** oben und unten quasi fehlen, die nicht

**[33:50]** schwarz sind, sondern die auch gelb

**[33:51]** sind, ne?

**[33:53]** Und dann ist der Rest so ein bisschen

**[33:55]** Rechnerei, ne? Also 00 A0 00 A0 habe ich

**[33:58]** vier, noch mal habe ich sechs und so

**[34:00]** weiter. Und insgesamt brauche ich 14

**[34:03]** gelbe Zeilen, ne?

**[34:05]** Weil oben und unten 14, wie schon

**[34:07]** vorgerechnet, ne?

**[34:09]** Und dann habe ich aber bei der 15.

**[34:11]** Zeile, ne, also

**[34:13]** äh ne, also wie gesagt, wenn ich das von

**[34:15]** 0 bis 13 mache oder so, jetzt hier

**[34:16]** nichts verwechseln, aber ist auf jeden

**[34:18]** Fall eine gerade Anzahl oben oder unten,

**[34:20]** ne? Nicht, dass Sie hier so ein

**[34:21]** Off-by-one-Problem haben. Jedenfalls in

**[34:23]** der dann folgenden 15. Zeile,

**[34:26]** da geht es ja auch noch mit Gelb los,

**[34:28]** bis ich die beiden schwarzen Pixel

**[34:30]** erwische, ne? Das heißt auch noch ein

**[34:32]** bisschen Gelb, ne? Das muss ich einmal

**[34:34]** ausrechnen und äh

**[34:36]** ähm, komme ich eben auf 63 gelbe Pixel

**[34:39]** und das entspricht dann offenbar

**[34:42]** wo steht es? Äh, 3F A0. Also 3F ist

**[34:45]** offenbar die 63. Ja, kommt auch hin, 4 x

**[34:48]** 16 ist 64, genau.

**[34:50]** Ne? Also 3F A0 noch mal für die 63

**[34:52]** gelben Pixel. Dann kommt das eigentliche

**[34:55]** Objekt, ne? Das hat die Breite zwei,

**[34:57]** weil das Beispiel es einfach mal so

**[34:59]** festlegt, Breite zwei Pixel. Und da

**[35:01]** sehen Sie 0200, ne?

**[35:03]** Und das wiederholt sich, ne? Jetzt

**[35:06]** jeweils über den Rand, ne? Also 63

**[35:08]** rechts und dann Zeilenwechsel wieder 63

**[35:11]** links, ne? Also macht dann 126 oder 7E,

**[35:15]** ne?

**[35:15]** Und

**[35:17]** bis dieser ganze schwarze Streifen voll

**[35:19]** ist, ne? Also das muss ich dann

**[35:21]** sozusagen 100 mal wiederholen, immer

**[35:23]** dieser Wechsel von schwarz auf gelb. Und

**[35:25]** unten ist dasselbe wie oben, habe ich

**[35:27]** wieder 14 Zeilen gelbe Pixel und dieser

**[35:29]** Rest, ne?

**[35:31]** Wem das jetzt ein bisschen zu schnell

**[35:32]** ging, aber sagen wir mal, dass man das

**[35:34]** schnell ausrechnen kann, vielleicht mal

**[35:35]** den Taschenrechner ansonsten oder so.

**[35:37]** Ich glaube, das ist Ihnen unmittelbar

**[35:38]** klar, wenn Sie wissen, okay, eine Grafik

**[35:40]** klar, von oben links nach unten rechts

**[35:42]** werden die Pixel aufgezählt und dann

**[35:43]** muss ich halt gucken, wie oft es zu

**[35:45]** diesem Wechsel kommt zwischen gelb und

**[35:46]** schwarz, das aufzählen und dann habe ich

**[35:49]** meine Lauflängen.

**[35:50]** Und wenn ich das alles so

**[35:51]** runterschreibe, kommt man dann auf 430

**[35:55]** Bytes, ne? Also waren offenbar 215

**[35:58]** Lauflängen,

**[36:00]** ähm am schlechtesten lief das so mit den

**[36:01]** schwarzen Pixeln, weil es immer zwei

**[36:03]** waren, da kann ich nichts sparen, wenn

**[36:04]** ich sage, zweimal das Byte 0, hätte ich

**[36:08]** ja direkt 0000 schreiben können, okay,

**[36:11]** ne? Aber hat das jetzt hier nicht weiter

**[36:12]** verschlechtert, ne? Aber aufgrund dieser

**[36:15]** extrem vielen gelben Pixel war die

**[36:17]** Lauflängenkodierung hier goldrichtig.

**[36:19]** Ich habe also 430 Bytes anstatt 16384

**[36:24]** Bytes, ne? Und wenn man das mal so vor

**[36:26]** Augen sieht, merkt man, wow, das ist ja

**[36:27]** enorm. Also es ist äh ungefähr ein

**[36:29]** 32stel, ne? Also wenn Sie sagen, weniger

**[36:32]** als 512, ne? Ähm, also habe ich jetzt

**[36:35]** hier so im Kopf 97 % etwa

**[36:38]** eingespart. Also eine

**[36:40]** Wahnsinnskompression.

**[36:41]** Bei dieser Art von Daten scheint sich

**[36:43]** das sehr stark zu lohnen, ne?

**[36:45]** Das sind dann ein bisschen mehr los ist,

**[36:47]** ne? Sie haben trotzdem immer diese

**[36:48]** Lauflängen bei allem, was so

**[36:50]** piktogrammartig ist, und oft sind das ja

**[36:53]** noch viel größer, also 128 x 128 ist ja

**[36:55]** heute schon sehr wenig. Kann das Handy

**[36:57]** ja fast gar nicht mehr so darstellen,

**[36:58]** dass da noch Ihre Fingerspitze drauf

**[37:01]** passt, ne? Da hat man schnell schon mit

**[37:03]** größeren Werten zu tun, ne?

**[37:06]** Okay, also offenbar ein Beispiel, was so

**[37:08]** gewählt ist, dass die

**[37:08]** Lauflängenkodierung hier goldrichtig

**[37:10]** ist. Ne?

**[37:12]** Es bleibt aber natürlich dann die Frage,

**[37:13]** was mache ich denn mit diesem anderen

**[37:15]** Beispiel, ne? Wie wie Quellcode oder

**[37:17]** Maschinensprache oder Audio, Video,

**[37:18]** sonst, wo vielleicht auch mal

**[37:20]** zwischendurch was verrauscht ist oder wo

**[37:22]** es vielleicht äh Dinge gibt, die sich

**[37:24]** wiederholen, aber nicht so als als

**[37:27]** Lauflänge eben wiederholen, ne?

**[37:29]** Sondern sich vielleicht auch hin und her

**[37:30]** abwechseln. Das müssen wir also noch im

**[37:32]** Kopf behalten.

**[37:35]** Andere Idee, ne? Wo kann ich das noch

**[37:37]** besonders gut machen? Ähm, wenn Sie so

**[37:39]** eine Grafik wie oben rechts sehen, die

**[37:41]** ist z.B. monochrom, das hat man ja auch

**[37:43]** des Öfteren, also dass auch Bilder

**[37:45]** vielleicht zusammengesetzt sind aus

**[37:46]** monochromen Einzelfeldern oder dass ich

**[37:49]** wirklich irgendwo eine Art

**[37:50]** Schwarz-Weiß-Oberfläche habe, ne?

**[37:52]** Vielleicht auch für für also bei Fonts

**[37:55]** oder so, die werden erstmal auch

**[37:56]** definiert eben als schwarze Buchstaben

**[37:58]** auf weißem Grund, also quasi, man

**[38:00]** unterscheidet einfach diese beiden

**[38:01]** Farben. Man legt auch gar nicht

**[38:02]** unbedingt fest, dass das schwarz oder

**[38:04]** weiß ist. Das passiert dann eher, wenn

**[38:06]** Sie den den Texteditor bzw. den

**[38:08]** Wordprozessor anmachen. Und wenn ich

**[38:10]** sowas habe wie monochrome Grafiken, ne?

**[38:13]** Dann muss ich auch gar nicht mehr sagen,

**[38:15]** Achtung, jetzt kommen so viel schwarze

**[38:17]** Pixel, jetzt kommen so viel weiße Pixel

**[38:18]** und so. Ich kann ja direkt sagen, hier,

**[38:20]** Moment,

**[38:21]** wenn die schwarzen fertig sind, dann

**[38:23]** kommen natürlich weiße, weil andere habe

**[38:25]** ich ja nicht, ne? Also ich bleibe jetzt

**[38:26]** mal bei Schwarz-Weiß als Beispiel. Und

**[38:29]** wenn die weißen wieder fertig sind,

**[38:30]** kommen natürlich schwarze, ne? Das

**[38:32]** heißt, diese Information, immer jetzt

**[38:34]** kommen schwarze, jetzt kommen weiße,

**[38:35]** jetzt kommen schwarze, jetzt kommen

**[38:36]** weiße, die muss ich nicht kodieren. Die

**[38:39]** ergeben sich aus dem Kontext. Ich muss

**[38:40]** eigentlich nur sagen, was am Anfang ist,

**[38:42]** ne? Und hier z.B. kann ich anfangen mit

**[38:44]** weißen Pixeln und dann das durchzählen,

**[38:47]** ne? Das ist hier so eine Art, was weiß

**[38:48]** ich, Pacman-Gespenst oder so, würde ich

**[38:50]** hier drin noch erkennen, die Älteren

**[38:51]** finden das vielleicht auch da drin oder

**[38:53]** irgendwas anderes, ne? Dann sieht man,

**[38:55]** was weiß ich, 12 weiße Pixel, nächste

**[38:58]** Zeile noch mal drei, also macht dann 15

**[38:59]** weiße Pixel, sechs schwarze, dann noch

**[39:02]** mal fünf weiße, acht schwarze und so

**[39:04]** weiter. Und das gibt am Ende über die

**[39:06]** Lauflängen, ne? So eine Zahlenfolge, die

**[39:09]** da ganz unten rechts steht, einfach, ne?

**[39:11]** Wo 15, und so weiter. Also hier habe ich

**[39:14]** offenbar eine Möglichkeit, sehr viel

**[39:16]** einzusparen, weil es nur zwei

**[39:19]** mögliche Farbwerte gibt, ne?

**[39:21]** Und das ist natürlich gut, wenn man

**[39:22]** sowas sieht, wenn man das erkennt und

**[39:24]** dann richtig gut ausnutzt, ne? Um eben

**[39:27]** ähm, ja, diese Speichermonster auch zu

**[39:30]** vermeiden. Jetzt keine

**[39:32]** jetzt keine Anspielung auf das Gespenst,

**[39:34]** ne? Aber man kann eben durch durch

**[39:35]** schlechtes Speichern von von monochromen

**[39:38]** Grafiken oder halbwegs

**[39:40]** monochromen Grafiken sehr viel

**[39:42]** Speicherplatz verschwenden und das wäre

**[39:44]** jetzt eben so ein konkretes Beispiel,

**[39:46]** was man auch schon seit längerer Zeit so

**[39:48]** macht, solche Grafiken eben sehr sparsam

**[39:51]** zu speichern, weil sich einfach zwei

**[39:53]** Werte immer abwechseln. Dann muss ich

**[39:55]** das nur einmal sagen, was ich jetzt hier

**[39:57]** gleich abwechselt und legt dann eben

**[39:59]** los.

**[40:00]** Dann gibt es so eine Zahlenfolge.

**[40:02]** Okay, also das wäre eine weitere

**[40:03]** Modifikation der Lauflängenkodierung,

**[40:06]** um eine besondere Effizienz für eine

**[40:08]** bestimmte Art von Grafiken zu erzielen.

**[40:12]** Das versteht wohl jeder, denke ich, ne?

**[40:14]** Also, vielleicht haben einige

**[40:15]** Schwierigkeiten, die heute zum ersten

**[40:16]** Mal das Wort Pixel gehört haben, aber

**[40:18]** ich glaube, es so viele gibt es da nicht

**[40:20]** jetzt. Ach so, genau, das war schon die

**[40:21]** nächste Folie oder habe ich jetzt eine

**[40:22]** übersprungen? Nee.

**[40:24]** Ich habe nämlich gar nicht gedrückt,

**[40:25]** wohl offenbar das Touchpad erwischt, ja.

**[40:28]** Genau.

**[40:29]** Was wir bisher auch betrachtet haben,

**[40:30]** waren eben Codes, ähm

**[40:33]** auch was wir kennengelernt haben, z.B.

**[40:34]** mit ASCII, sind längenvariable Codes,

**[40:37]** also, ne, wo jedes Zeichen sieben Bit

**[40:39]** oder jedes Zeichen ein Byte äh umfasst,

**[40:42]** z.B., ne, oder bei UTF-32,

**[40:45]** äh jedes Zeichen eine Folge von vier

**[40:47]** Bytes äh einnimmt, ne?

**[40:49]** Ähm, das ist natürlich auch sinnvoll in

**[40:52]** vielen Kontexten, aber ähm man möchte

**[40:55]** sich auch mal offen halten, dass es

**[40:56]** nicht so ist, ne? Das nennen wir dann

**[40:58]** einen längenvariablen Code, also, dann

**[41:00]** hat nicht jedes äh

**[41:02]** Zeichen, nachdem ich es in die

**[41:04]** Codierungsfunktion gesteckt habe,

**[41:05]** dieselbe Länge, sondern die kann sich

**[41:07]** eben unterscheiden.

**[41:09]** Ja, und ähm das bringt aber eine

**[41:11]** Problematik mit sich, ne? Das sehen Sie

**[41:13]** z.B. oben rechts, wenn ich so was habe,

**[41:15]** wie aus A wird 0, aus J wird 1 und aus Z

**[41:18]** wird 10, ne?

**[41:20]** Dann merken Sie, das ist z.B. nicht

**[41:21]** eindeutig, ne? Dann würde aus ZZZ äh 10

**[41:26]** 10 10, wenn ich die Bits mal so

**[41:27]** aussprechen darf, ne? Aber auch aus Jazz

**[41:30]** würde 10 10 10, ne? Oder aus ZZJA würde

**[41:32]** 10 10 10, also, äh so geht es irgendwie

**[41:35]** nicht, ne? Also, wenn ich das äh

**[41:38]** längenvariabel machen, dann dann muss

**[41:40]** ich schon in der Lage sein, das auch

**[41:41]** wieder zu decodieren, ne?

**[41:43]** Das war bei gleichlangen Längen kein

**[41:45]** Problem, ne? Hier wäre es auf einmal ein

**[41:46]** Problem, weil ich kann der 1 nicht

**[41:48]** ansehen, ob das die 1 ist oder der

**[41:50]** Beginn der 10 ist, ne? Und daraus ergibt

**[41:53]** sich hier eben so eine Mehrdeutigkeit,

**[41:55]** ne?

**[41:56]** Das Problem ist natürlich auch sagen wir

**[41:57]** mal schnell zu erkennen, ne? Ähm, z.B.

**[42:00]** hat man es auch gelöst für den für den

**[42:01]** Morsecode, ne? Also, Sie wissen, es gab

**[42:04]** ja eine bedeutende Erfindung im 19.

**[42:06]** Jahrhundert,

**[42:07]** das ist sozusagen die erste Form der

**[42:09]** systematischen Datenübertragung damit

**[42:11]** Telegraph, ne? Und da hat man eben

**[42:13]** diesen Code äh entwickelt, später auch

**[42:16]** für Funknetze verwendet, ne?

**[42:18]** Und ähm

**[42:19]** da hat sich der Erfinder z.B. auch

**[42:21]** überlegt, ähm dass es ganz sinnvoll ist,

**[42:24]** dass nicht jedes Zeichen gleich lang

**[42:25]** ist, weil einige kommen ja häufiger vor,

**[42:28]** ne? Also, es ist eine sehr wichtige

**[42:30]** Idee, ne, die da auch sehr viel gespart

**[42:32]** hat dann an Übertragungszeit später, ne?

**[42:35]** Im Englischen z.B. ähnlich wie im

**[42:37]** Deutschen ist das E äh der häufigste

**[42:39]** Buchstabe. Deswegen wird E mit dem

**[42:42]** Zeichen kurz, ne? Sie wissen, es gibt es

**[42:44]** lang und kurz, also letztlich, wie lange

**[42:45]** man so diesen Taster drückt. Und ähm da

**[42:48]** waren jetzt keine Computer beteiligt,

**[42:49]** das war immer ein Mensch, der mit seinem

**[42:51]** Zeigefinger das gemacht hat. Und einmal

**[42:53]** kurz ist sozusagen das das kürzeste

**[42:55]** Denkbare, also in in Zeiteinheiten das

**[42:58]** Kürzeste überhaupt, ne? Äh das hat man

**[43:00]** natürlich fürs E genommen, ne? Oder was

**[43:03]** auch noch häufig ist, ist N, das ist

**[43:04]** dann so ein lang kurz.

**[43:06]** O ist äh schon vergleichsweise weniger

**[43:09]** häufig, ne? Da hat man schon lang lang

**[43:11]** lang genommen, ne? Und ähm

**[43:14]** ja, so nach und nach eben diesen Code

**[43:16]** aufgebaut, ne? Ähm, kann nicht konnte

**[43:18]** jetzt nicht jede Entscheidung da

**[43:19]** nachvollziehen, aber ähm

**[43:22]** er hatte offenbar auch äh Textfragmente

**[43:24]** für ausgewertet, wo dann dieser Code

**[43:27]** sich als äh gut geeignet dargestellt

**[43:29]** hat. Allerdings, wenn Sie genau drauf

**[43:31]** gucken, merken Sie hier, Moment,

**[43:33]** das ist ja das Gleiche wie oben rechts,

**[43:35]** ne? Aber oben rechts war ja offenkundig

**[43:37]** unsinnig. Der Morsecode hat äh Bestand,

**[43:40]** also wurde damals sehr stark benutzt, im

**[43:42]** Prinzip wird er bis heute benutzt. Der

**[43:44]** Anwendungsbereich ist nur weggefallen

**[43:46]** aufgrund von vielen digitalen Systemen,

**[43:47]** aber

**[43:48]** äh ich glaube,

**[43:50]** wer Kapitän ist oder so, glaube ich,

**[43:51]** muss auch heute noch morsen können,

**[43:53]** äh das kann man ja auch mit mit

**[43:55]** Scheinwerfern machen, also auch mit

**[43:56]** anderen Übertragungsmöglichkeiten.

**[43:58]** Da ist er schon noch wichtig, ne? Sie

**[44:00]** wissen, dieses SOS, ne? Also, kurz kurz

**[44:02]** kurz lang lang lang kurz kurz kurz, äh

**[44:04]** das kommt eben auch daher und äh das

**[44:07]** wäre sogar gut, wenn das jeder kennt,

**[44:08]** das können Sie auch mit dem

**[44:09]** Autoscheinwerfer machen, wenn Sie

**[44:10]** irgendwo in Not sind, ja?

**[44:12]** Und äh deswegen musste man hier dieses

**[44:14]** Problem lösen, ähm

**[44:17]** weil einmal kurz kann eben ein E sein,

**[44:19]** einmal kurz kann auch sein, das ist ein

**[44:22]** I, ne? Also, aber es ist ein

**[44:23]** Unterschied, ob es EE oder ein I ist,

**[44:26]** ne?

**[44:27]** Wissen Sie, wie man das macht? Das steht

**[44:28]** schon auf der Folie, dann kann ich es

**[44:29]** auch direkt verraten.

**[44:33]** Ich glaube, steht nicht da. Wie löst man

**[44:34]** das Problem beim Morsen?

**[44:37]** Die Folie nicht vor Augen, aber sonst

**[44:38]** sagen Sie es direkt, ja?

**[44:41]** Durch Pausen, genau. Also, ein relativ

**[44:43]** einfacher Gedanke. Zwischen bei zwischen

**[44:45]** zwei Buchstaben macht der Mensch eben

**[44:47]** eine kurze Pause, übrigens extrem kurz,

**[44:50]** ne? Also, das was man gerade so mit den

**[44:52]** Muskeln machen kann und später hört, ne?

**[44:54]** Aber tatsächlich kann Mensch bei

**[44:56]** regelmäßigen Mustern auch sehr kurze

**[44:58]** Pausen heraushören. Will jetzt nicht

**[45:00]** schätzen, aber ich muss sagen,

**[45:02]** vielleicht Zehntelsekundenpausen oder

**[45:03]** so, aber auf jeden Fall extrem kurz, wo

**[45:05]** man sonst denken würde, wow, das klingt

**[45:07]** so maschinell, aber das können auch

**[45:09]** Menschen. Aber da müssen Sie jetzt mal

**[45:10]** Profifunker fragen, was da so aktuelle

**[45:12]** Werte sind. Gibt wahrscheinlich nicht

**[45:14]** mehr allzu viele hauptberufliche Morser

**[45:17]** heutzutage, da sind die Werte

**[45:18]** wahrscheinlich auch wieder angewachsen.

**[45:20]** Also, der Morsecode ist eben kein

**[45:22]** binärer Code äh in irgendeiner Hinsicht,

**[45:24]** ne? Es sind drei Zeichen, ne? Also,

**[45:27]** kurz, lang und Pause, sonst könnte man

**[45:30]** hier nicht decodieren und die Buchstaben

**[45:32]** wieder gewinnen, ne?

**[45:33]** Das äh muss man wissen und äh macht aber

**[45:36]** auch ansonsten keinen Sinn, ne? Sonst

**[45:38]** hätte man diesen Unsinn wie oben rechts,

**[45:40]** wo man ja auf einen Blick sieht, das

**[45:41]** kann ja gar nicht klappen.

**[45:44]** Okay, also Codes können längenvariabel

**[45:46]** sein, aber dann muss ich äh stärker

**[45:49]** drauf achten, dass diese Injektivität

**[45:51]** eben gewährleistet ist, also, dass ich

**[45:53]** sie umkehren kann, die Funktion, und die

**[45:56]** Originaldaten auch unverfälscht wieder

**[45:58]** erhalte.

**[46:01]** Das kriegen wir aber hin,

**[46:03]** das auch hier steht. Dazu eignen sich

**[46:05]** Trennzeichen, ne? Also, Trennzeichen ist

**[46:06]** das, was die Pause wäre im Morsecode,

**[46:08]** ich bin mir nicht ganz sicher, ob das

**[46:10]** Wort Pause steht eben nicht da, ne? Und

**[46:12]** ähm wenn kein Zeichen der Beginn eines

**[46:15]** anderen Zeichens ist, dann ist offenbar

**[46:17]** diese Injektivität erfüllt, ne? Dann

**[46:19]** kann ich das nicht verwechseln, dann

**[46:21]** weiß ich sofort, okay, hier ist ein

**[46:22]** Zeichen, das ist fertig,

**[46:24]** ne? Das kann nicht Präfix eines anderen

**[46:26]** Zeichens sein, ich kann es also

**[46:27]** rausschreiben, deswegen heißt es auch

**[46:29]** präfixfreie Codierung, also, das ist

**[46:31]** eine positive Eigenschaft, die macht uns

**[46:34]** das Decodieren viel einfacher und auch

**[46:36]** in dem Fall macht sie es auch eindeutig,

**[46:39]** ne? Es gibt auch nicht präfixfreie

**[46:41]** eindeutige Codes, aber dann brauche ich

**[46:43]** eben

**[46:44]** äh ja, komplexere Strategien beim

**[46:46]** Decodieren.

**[46:49]** Genau. Was wir eben beim Morsecode schon

**[46:51]** gesehen hatten, ne, das E ist häufig,

**[46:52]** deswegen hat das E ein kurzes Codewort,

**[46:55]** ne? Äh das ist natürlich eine allgemeine

**[46:57]** Eigenschaft, die wir äh bei Dateien oder

**[47:00]** bei anderen Komprimierungs- äh Objekten

**[47:02]** eben auch ausnutzen möchten, ne? Das

**[47:05]** nennt man dann auch diese

**[47:06]** Entropie-Eigenschaft, ne? Also, manche

**[47:07]** Dinge sind häufiger oder man sagt, die

**[47:10]** die Wahrscheinlichkeit, dass sie

**[47:11]** auftreten, ist geringer, ne? Und andere

**[47:13]** sind eben seltener, ne? Und ähm

**[47:17]** das kann ich eben bei einem nicht

**[47:18]** längen- äh fixen Code, also bei einem

**[47:21]** längenvariablen Code ausnutzen. Dann

**[47:23]** gebe ich natürlich Dinge, die häufiger

**[47:25]** sind, kurze Codewörter, ne? Und das äh

**[47:28]** muss wohl effizienter sein, als wenn ich

**[47:30]** es umgekehrt machen würde, also habe ich

**[47:31]** damit schon die Möglichkeit zu

**[47:33]** komprimieren, ne? Das ist so die Idee.

**[47:35]** Wir hatten das bei den Nummernschildern

**[47:36]** schon gesehen, deswegen haben die

**[47:37]** Großstädte einen Buchstaben,

**[47:41]** weil die sind sehr häufig, diese

**[47:42]** Nummernschilder, ne? Und dann habe ich

**[47:44]** auch mehr Platz für die Unterscheidung

**[47:46]** der einzelnen Fahrzeuge, ne? Also, der

**[47:49]** Gedanke liegt da sehr nahe, da würde man

**[47:50]** vielleicht jetzt gar nicht von Entropie

**[47:52]** sprechen, ne? Aber das ist letztlich die

**[47:54]** die gleiche Konstruktion, ne? Also,

**[47:56]** häufig vorkommende Nummernschilder haben

**[47:59]** dann eben einen entsprechend kurzen äh

**[48:01]** städtischen Code, ne? Oder oder

**[48:03]** Kreiscode,

**[48:04]** bis auf diese Ausnahmen, die Hamburger

**[48:06]** usw.,

**[48:07]** die unbedingt zwei Buchstaben haben

**[48:08]** wollten, ne?

**[48:09]** Und das ergibt ja direkt ein

**[48:10]** Komprimierungsverfahren, ich kann

**[48:12]** einfach sagen, ich mache das präfixfrei,

**[48:14]** das häufigste Zeichen bekommt das 1-Bit,

**[48:17]** also hier geht es jetzt, wohlgemerkt, um

**[48:18]** Bits, nicht um Bytes, ne? Das 1-Bit, das

**[48:20]** zweithäufigste Zeichen, ne, bekommt das

**[48:22]** 01, diese Bitfolge,

**[48:25]** ne? Das dritthäufigste Zeichen 001 und

**[48:27]** so weiter, ne?

**[48:29]** Und ähm damit hat dann später jedes

**[48:32]** Zeichen wirklich eine andere Länge. Na

**[48:34]** gut, beim letzten kann ich das noch

**[48:35]** machen, dass äh wenn ich damit aufhöre,

**[48:38]** muss ich am Ende keine 1 mehr

**[48:39]** dranschreiben, dann kann ich auch nur

**[48:40]** Nullen nehmen, es bleibt dann

**[48:41]** präfixfrei, das ist hier noch so die

**[48:44]** extremste Optimierung, die man noch

**[48:45]** machen kann. Davon abgesehen, bis auf

**[48:48]** diese Nullfolge haben wirklich alle

**[48:49]** diese Zeichen dann eine verschiedene

**[48:51]** Bitlänge. Und wenn ich das dann

**[48:53]** speichere in der Datei, muss ich auch

**[48:54]** später diese Bits da wieder

**[48:55]** rausschneiden, ne? Weil die sind jetzt

**[48:57]** nicht genau auf Bytegrenzen. Das ist

**[49:00]** also arbeitsaufwendig für CPU oder

**[49:03]** andere beteiligte Komponenten, aber für

**[49:06]** manche Daten ist das schon eine sehr

**[49:09]** gute Komprimierung. Und die Idee hatten

**[49:11]** Sie ja auch schon, ne, vorhin, also,

**[49:12]** vielleicht habe ich so einen

**[49:13]** Unicode-Text, wo aber nur ganz wenige

**[49:15]** Zeichen vorkommen, da muss ich ja nicht

**[49:17]** immer 16 Bit da rausschreiben, also

**[49:19]** UTF-16 ist ja häufig, wie bei

**[49:21]** Java-Quellcode z.B., sondern kann ich

**[49:23]** oft nur so eine Handvoll Bits eben

**[49:24]** rausschreiben, weil das die häufigen

**[49:26]** Zeichen sind, die vorkommen. Genau das,

**[49:28]** ne? Das wäre eben diese

**[49:30]** Entropiecodierung.

**[49:32]** Das sehen Sie auch an einem Beispiel,

**[49:33]** genau, das Wort eliminierte, ne?

**[49:36]** Da steht dann 1 für das E 001 für das L,

**[49:40]** ne? Jetzt muss ich mal gucken, danach

**[49:41]** kommt 01 für das I und so weiter. Das

**[49:45]** heißt, man macht erst eine

**[49:46]** Häufigkeitstabelle

**[49:48]** und dann kann man diese Bits so

**[49:49]** rausschreiben.

**[49:51]** Und hat ein auch leicht verständliches,

**[49:53]** leicht programmierbares,

**[49:55]** relativ gutes Komprimierungsverfahren.

**[49:58]** Es hat hier so einen praktischen

**[49:59]** Nachteil, ich muss die ganze Datei

**[50:02]** erstmal auswerten. Muss ein größerer

**[50:04]** Teil davon, damit das sinnvoll ist und

**[50:07]** die Häufigkeiten bestimmen, ne? Und muss

**[50:09]** dem Empfänger, also dem, also wenn das

**[50:11]** zur Datenübertragung ist, ne, dem

**[50:13]** Empfänger dann auch diese

**[50:13]** Häufigkeitstabelle geben, ne? Und

**[50:16]** dann die komprimierte Datei, ne?

**[50:19]** Also, das heißt, ich muss die Daten

**[50:21]** zweimal verarbeiten. Das ist hier eine

**[50:23]** Eigenschaft,

**[50:24]** die ist nicht optimal, ne? Wundert

**[50:26]** vielleicht einige, weil sie denken, ja,

**[50:28]** wie soll es denn sonst gehen? Ich muss

**[50:29]** erstmal die Daten angucken und dann

**[50:30]** komprimieren. Und da kann ich schon

**[50:33]** verraten, nein. Tatsächlich gibt es da

**[50:35]** eine geniale Erfindung, dass es jemand

**[50:37]** in einem Schritt geschafft hat, ne? Das

**[50:39]** lernen wir auch gleich kennen, ne?

**[50:41]** Aber das ist eben, wie gesagt, ein

**[50:42]** häufiges Element von

**[50:44]** Komprimierungsverfahren.

**[50:46]** Dass man die Entropie, ja, also die

**[50:48]** Wahrscheinlichkeit, dass ein bestimmtes

**[50:50]** Symbol eben auftritt, insbesondere, wenn

**[50:52]** es sehr selten auftritt oder häufig

**[50:53]** auftritt, dass man das ausnutzt bei der

**[50:57]** Erstellung eines längenvariablen Codes.

**[51:00]** Wir machen sowas Ähnliches auch einmal

**[51:02]** in Übungsaufgabe, dass Sie es mal

**[51:03]** durchgespielt haben. Aber ich glaube,

**[51:05]** das ist jetzt nicht intellektuell

**[51:07]** herausfordernd, ne? Eine

**[51:08]** Häufigkeitstabelle zu machen, aber nur,

**[51:10]** dass Sie es eben einmal verstehen und es

**[51:12]** auch mal abschätzen können.

**[51:15]** Aber dann jetzt auch heute das

**[51:16]** eigentliche Verfahren. Sie merken, das

**[51:18]** habe ich hier auch schon so ein bisschen

**[51:19]** vorbereitet, ne?

**[51:21]** Diese Buchstaben LZW kommen wieder vor.

**[51:23]** Es gab da eben verschiedenste Ideen beim

**[51:26]** Komprimieren. Ein paar haben wir quasi

**[51:27]** selbst entwickelt, fast on the fly

**[51:29]** entwickelt, wie Lauflängenkodierung.

**[51:30]** Kommt eigentlich irgendwie jeder drauf,

**[51:32]** schon aufgrund der natürlichen Sprache,

**[51:34]** dass man irgendwie sagt, jetzt zehnmal

**[51:35]** ein X, jetzt 20 mal ein Y und so. Aber

**[51:38]** es gibt auch aufwendigere Algorithmen

**[51:40]** und das hier war so gewisser Durchbruch.

**[51:43]** Das ist ein so toller Algorithmus, also

**[51:45]** der wurde so in zwei Hälften erfunden,

**[51:46]** kann man sagen. Zuerst hatten zwei

**[51:48]** Erfinder, also Lempel und Ziv, einen

**[51:50]** Algorithmus entwickelt, ich glaube so

**[51:51]** Ende der 70er. Und Welch hat den dann

**[51:55]** Anfang der 80er Ja,

**[51:59]** doch, müsste ziemlich genauso sein.

**[52:01]** Noch mal weiterentwickelt, also hat den

**[52:03]** sozusagen noch mal getunt, ne? Und

**[52:06]** daraus ergab sich ein Gesamtverfahren,

**[52:07]** was man heute nach allen drei benennt,

**[52:09]** weil es jetzt hier nicht sinnvoll ist,

**[52:11]** einzelne Erfinder herauszuheben. Die

**[52:13]** Anteile sind jetzt alle drei bedeutsam,

**[52:15]** deswegen das Verfahren nach Lempel, Ziv

**[52:17]** und Welch und kurz LZW.

**[52:21]** Das ist also ein

**[52:21]** Komprimierungsverfahren, das jetzt

**[52:23]** erstmal für beliebige Daten, also das

**[52:25]** muss jetzt nicht unbedingt sowas sein

**[52:27]** mit mit langen Lauflängen, oder mit mit

**[52:30]** anderen Eigenschaften, die wir eben

**[52:31]** herausgestellt hatten über den

**[52:32]** Piktogrammen oder so, sondern erstmal

**[52:35]** ein Verfahren, was sich auf Bytefolgen

**[52:37]** z.B. stürzt, ne?

**[52:39]** Ähm

**[52:41]** Das ist eben auch hier ein möglicher

**[52:42]** Parameter. Man kann es auch mit statt

**[52:45]** acht Bitfolgen mit 16 Bit oder anderen

**[52:47]** machen.

**[52:48]** Bevor Sie das aber verwirrt,

**[52:50]** wir würden es, so wird es auch praktisch

**[52:52]** meistens gemacht, tatsächlich als

**[52:53]** Bytefolge sehen. Also, es liest Bytes

**[52:55]** ein.

**[52:57]** Eine Besonderheit ist, schreibt aber

**[52:59]** nicht Bytes raus, also mittelbar

**[53:02]** natürlich schon, eine Datei besteht

**[53:03]** immer aus Bytes. Aber die einzelnen

**[53:05]** codierten Zeichen haben immer die Länge

**[53:07]** 12 Bit.

**[53:09]** Das heißt,

**[53:10]** also er macht aus einem Byte auf jeden

**[53:12]** Fall auch etwas, was dann 12 Bit hat,

**[53:15]** wenn es einzeln codiert wird. Oder, und

**[53:17]** das ist hier schon mal die erste Idee,

**[53:18]** um sich diesem Algorithmus zu nähern,

**[53:20]** ne, wenn man eine ganze Folge von Bytes

**[53:22]** codieren kann, dann bekommt sie auch 12

**[53:25]** Bits, ne?

**[53:26]** Das heißt, also für einzelne Bytes lohnt

**[53:28]** sich das gar nicht. Der Algorithmus

**[53:30]** versucht also, wenn wir hier so ein

**[53:32]** bisschen vermenschlichen, versucht also

**[53:34]** Folgen von Bytes zu finden und gibt

**[53:37]** denen dann Codewörter der Länge 12 Bit,

**[53:40]** ne? Wir wissen ja, es gibt gar nicht so

**[53:41]** viele, also 4096 verschiedene

**[53:43]** Möglichkeiten, 12 Bit anzuordnen, ne?

**[53:46]** Das heißt, da kommen die normalen Bytes

**[53:48]** schon mal rein, wenn er keine keine

**[53:51]** Länge, keine Folge findet, ne? Aber dann

**[53:54]** hat er noch mal fast 4000 eben

**[53:57]** Kurzzeichen für irgendwelche längeren

**[53:58]** Folgen, ne? Das können Sie sich

**[54:00]** vorstellen, wir codieren z.B. einen

**[54:01]** deutschen Text, der jetzt irgendwie als,

**[54:04]** sagen wir mal, UTF-8 vorliegt oder so.

**[54:06]** Dann haben wir natürlich auch solche

**[54:07]** Wörter, die sich wiederholen. Es gibt

**[54:09]** z.B. viele Wörter im Deutschen, die

**[54:10]** haben drei Buchstaben und sind häufig,

**[54:12]** wie und, der, die, das, ne?

**[54:15]** Und die findet z.B. dieser Algorithmus

**[54:17]** auf eine bestimmte Art und Weise, ne,

**[54:19]** und dann würde er für das Wort und,

**[54:22]** sogar für Space und Space, was ja beim

**[54:25]** und gar nicht so selten ist, dass vorher

**[54:27]** und nachher ein Space kommt, ne? Also,

**[54:29]** für diese fünf Zeichen würde er dann ein

**[54:31]** Codewort finden, sodass dann im weiteren

**[54:34]** Verlauf immer nur 12 Bit für das

**[54:36]** deutsche Wort und, sogar mit den beiden

**[54:37]** Spaces, benutzt wird, ne?

**[54:40]** Das ist so eine Idee. Allerdings, Sie

**[54:42]** wissen, es ist ein einfacher

**[54:43]** Algorithmus, der kann nicht denken, der

**[54:45]** der kann kein Deutsch oder der kann die

**[54:47]** Sprachen unterscheiden, jedenfalls nicht

**[54:49]** sein Ziel hier. Der muss das irgendwie

**[54:51]** so machen, dass das immer funktioniert,

**[54:53]** auch mit Grafikdaten, ne?

**[54:55]** Auch mit

**[54:57]** Quellcodes, auch mit Maschinensprache.

**[55:00]** Und erstaunlicherweise ist da was

**[55:01]** gelungen, was

**[55:02]** für viele Arten von Daten sehr gut

**[55:05]** funktioniert. Wieder, es ist ein

**[55:06]** einfacher Algorithmus, ne? Aber er hat

**[55:09]** jetzt so eine Komplexität, dass er nicht

**[55:10]** so einfach ist wie eine

**[55:11]** Lauflängenkodierung, aber er passt auf

**[55:13]** eine Folie.

**[55:15]** Gut, dem wollen wir uns jetzt einmal

**[55:17]** nähern und dann machen wir es auch

**[55:18]** gleich mit diesem Beispiel.

**[55:21]** Erstmal, wie wie funktioniert so ein

**[55:22]** Algorithmus, also speziell jetzt dieser

**[55:24]** hier, ne?

**[55:25]** Ich hatte ja schon gesagt, er soll 12

**[55:27]** Bitwerte schreiben, acht Bitwerte lesen.

**[55:30]** Also, alle acht Bitwerte, die es sowieso

**[55:33]** gibt, also sprich alle Bytes, bekommen

**[55:35]** schon mal auch ihren gleichnamigen 12

**[55:37]** Bitwert, ne? Also, dann setzt man

**[55:39]** einfach die ersten vier Bit null, ne,

**[55:42]** und dann ist z.B. das große A im ASCII,

**[55:44]** da wissen Sie, das ist irgendwie eine

**[55:45]** 00100001

**[55:47]** oder so. Ich habe die Anzahl Nullen

**[55:48]** jetzt nur geschätzt, ne? Da kann ich ja

**[55:50]** einfach noch mal vier Nullen davor

**[55:52]** setzen, dann ist es immer noch das große

**[55:53]** A, habe ich in 12 Bit. Da ist noch

**[55:56]** nichts gewonnen.

**[55:58]** Es wird sogar länger um 50 %, ne? Aber

**[56:00]** das kann man ja machen in der Hoffnung,

**[56:02]** dass man gleich einen guten Trick hat,

**[56:04]** alles andere zu kürzen. Aber okay, also

**[56:06]** ich kann jedes Zeichen, was ich in acht

**[56:07]** Bit darstellen kann, auch mit vier

**[56:09]** führenden Nullen dann, zusätzlichen

**[56:11]** führenden Nullen vielleicht, mit 12 Bit

**[56:13]** darstellen. Das ist dieser Schritt eins.

**[56:15]** Alle Zeichen werden erstmal in so ein

**[56:16]** Wörterbuch eingetragen,

**[56:18]** ne? Also, hier gibt es ein Wörterbuch

**[56:19]** oder so, nennt man es auch manchmal

**[56:20]** Mustertabelle.

**[56:22]** Da stehen dann diese

**[56:23]** späteren Folgen drin, also wie das

**[56:25]** deutsche Wort und, also auch nicht nur

**[56:27]** drei Buchstaben. Er versucht noch viel

**[56:29]** längere Folgen zu finden, dass er

**[56:31]** irgendwann sowas auch hat wie mit

**[56:32]** freundlichen Grüßen oder so, also ganze

**[56:35]** Wortgruppen, ne? Okay, dann geht dieser

**[56:38]** Algorithmus die Datei durch, Zeichen für

**[56:41]** Zeichen, also, wenn Sie so wollen, von

**[56:43]** Anfang bis Ende, von links nach rechts,

**[56:45]** ne?

**[56:46]** Er holt immer ein Zeichen,

**[56:48]** guckt, ob es in seinem Wörterbuch, in

**[56:50]** seinem Lexikon steht, ne? Also, ob die

**[56:53]** Zeichenfolge da schon drin steht. Wenn

**[56:55]** ja, ist gut. Wenn nicht, schreibt er das

**[56:58]** raus und addiert im Wörterbuch schon mal

**[57:00]** eine Folge von zwei Zeichen, nämlich das

**[57:02]** Zeichen und das folgende. Ist nicht

**[57:04]** schlimm, wenn Sie das nicht sofort

**[57:05]** verstehen, am Beispiel wird es gleich

**[57:07]** klarer, ne?

**[57:08]** Und nach jedem Zeichen, was er eben

**[57:10]** rausschreibt, hat er einen neuen Eintrag

**[57:12]** im Wörterbuch, ne?

**[57:14]** Hängt also, Sie sehen es in Schritt 4,

**[57:16]** das neue Wort ans Lexikon an, merkt sich

**[57:18]** das letzte Zeichen und geht zurück zu

**[57:20]** Schritt zwei. Das ist also eine quasi

**[57:23]** Endlosschleife, die endet aber dann,

**[57:26]** wenn die Eingabe stockt, also, wenn er

**[57:28]** das letzte Zeichen gelesen hat, dann

**[57:30]** endet der Algorithmus hier in

**[57:32]** natürlicher Weise, nämlich wenn es keine

**[57:33]** Zeichen mehr vorhanden sind.

**[57:36]** Okay, aber das muss man etwas

**[57:36]** präzisieren, man kriegt vielleicht so

**[57:38]** eine Grundidee, okay, er liest Zeichen

**[57:39]** für Zeichen, er baut ein Wörterbuch

**[57:41]** dabei auf, aber wie dann jetzt genau,

**[57:45]** ne? Und da sehen Sie hier, wie ich schon

**[57:46]** sagte, es passt auf eine Folie. Das ist

**[57:49]** hier ein Pseudocode, ne? Also, liest

**[57:50]** sich so ähnlich vielleicht wie wie Java

**[57:52]** oder so, aber es ist mehr für den

**[57:54]** Menschen gedacht oder exakt für den

**[57:56]** Menschen gedacht. Also, links ist

**[57:58]** Codieren, rechts ist Decodieren,

**[58:00]** Entpacken. Es reicht also, wenn Sie die

**[58:02]** die linke Hälfte mal genau betrachten.

**[58:05]** Und

**[58:06]** das mache ich hier auch gleich mit

**[58:07]** diesem Beispiel werten, ne?

**[58:09]** Okay, also, wie geht das noch mal? Ich

**[58:11]** habe so eine Tabelle mit allen 256

**[58:13]** Bytes. Ja, das ist erstmal nicht weiter

**[58:16]** schwierig, die muss ich noch nicht mal

**[58:17]** speichern, das sind ja immer alle Bytes

**[58:18]** hintereinander, ne? Dann fange ich an

**[58:21]** mit einem leeren String, da steht dann

**[58:22]** Musterdoppelpunkt gleich leeres Muster.

**[58:25]** Und da sehen Sie so eine while-Schleife.

**[58:26]** Solange noch Zeichen folgen, lese ich

**[58:30]** das nächste Zeichen und schaue, ob es in

**[58:32]** der Mustertabelle schon existiert, ne?

**[58:34]** Ansonsten trage ich es in der

**[58:36]** Mustertabelle ein und mache weiter,

**[58:39]** wobei das Zeichen noch mal angehängt

**[58:41]** wird, ne?

**[58:43]** Wie das genau geht,

**[58:45]** ich nehme mal vorsichtshalber den Zettel

**[58:46]** mit, weil man, wenn ich mich nämlich

**[58:48]** jetzt einmal vertue an der Tafel, sind

**[58:50]** alle Folgeschritte falsch, ne?

**[58:52]** Das ist jetzt unser String, den wollen

**[58:53]** wir jetzt komprimieren. Den habe ich im

**[58:55]** Prinzip übernommen aus Wikipedia, aus

**[58:58]** gutem Grunde, ne? Wenn Sie das nämlich

**[59:00]** zu Hause mal nachrechnen wollen, auch

**[59:03]** vielleicht, wenn ich mich jetzt irgendwo

**[59:04]** vertue gleich, der Wikipedia-Artikel ist

**[59:06]** so schlecht nicht und da finden Sie

**[59:08]** genau das Beispiel. Ich habe auch einen

**[59:10]** Link auf so einen Online-Codierer, Sie

**[59:11]** können beliebige andere Strings auch

**[59:13]** nehmen, aber es ist immer gut, so ein

**[59:15]** quasi amtliches Beispiel zu haben. Und

**[59:17]** das ist schon seit vielen Jahren

**[59:18]** unverändert im Kapitel, das nutze ich

**[59:21]** dann gerne, ne?

**[59:22]** Okay, also, das ergibt letztlich so eine

**[59:24]** Tabelle, ne? Der gefundene Eintrag.

**[59:28]** Ich schreib es hier einmal relativ

**[59:30]** ausführlich, gefundener Eintrag, wie

**[59:31]** nennen wir das hier Ausgabe.

**[59:36]** Und rechts in die Tabelle, also die hat

**[59:37]** nur drei Spalten, da sind dann die neuen

**[59:39]** Wörterbuchzeichen, da schreibe ich jetzt

**[59:41]** hier neuer Eintrag.

**[59:43]** Haben Sie dieselbe Terminologie wie auch

**[59:45]** in dem

**[59:47]** Beispielartikel, ne?

**[59:49]** Okay, also ich lese jetzt hier los, ich

**[59:52]** bin jetzt an Algorithmus, ich lese ein

**[59:53]** L. Mein Wörterbuch ist quasi leer, also

**[59:56]** sind jetzt erstmal nur alle Zeichen drin

**[59:58]** von 0 bis 255, also ein Byte sind auch

**[01:00:00]** alle ASCII-Zeichen oder so, ne? Ähm

**[01:00:03]** Das heißt, okay, ich lese ein L.

**[01:00:07]** Und ich gebe dieses L aus, in meinem

**[01:00:10]** Wörterbuch sind noch keine

**[01:00:11]** Zeichenfolgen, ne? Aber jetzt geht's

**[01:00:13]** eben direkt schon los. Ich gucke denn,

**[01:00:16]** ich gucke nach, was denn gekommen wäre,

**[01:00:18]** ne? Also das Wort, was ich noch nicht im

**[01:00:20]** Wörterbuch äh im Wörter

**[01:00:22]** Wörterbuch, ja. Das Wort, was ich noch

**[01:00:24]** nicht im Wörterbuch hatte, war hier LZ.

**[01:00:28]** Ne?

**[01:00:29]** Also, immer das, was mir jetzt gerade

**[01:00:31]** fehlt, schreibe ich einfach ins

**[01:00:32]** Wörterbuch, ohne auch nur ahnen zu

**[01:00:34]** können, ob ich das jemals brauche, weil

**[01:00:36]** klar, ein Algorithmus kann jetzt nicht

**[01:00:37]** wirklich vorausschauen,

**[01:00:39]** ne? Ich habe ja vorhin schon verraten,

**[01:00:40]** wir brauchen am besten Algorithmus, der

**[01:00:42]** nicht zweimal durch die Daten gehen

**[01:00:44]** muss, das macht dieser, ne? Deswegen

**[01:00:47]** schaut er auch nicht voraus, sondern

**[01:00:49]** schreibt er stumpf rein, ne? Also, das

**[01:00:52]** ist der Eintrag LZ im Wörterbuch und der

**[01:00:54]** bekommt das erste freie Code äh

**[01:00:57]** den Index, ne? Und das ist also 256.

**[01:01:02]** Wie gesagt, er schreibt 12-Bit-Werte,

**[01:01:04]** das heißt also, er hat ein Byte gelesen

**[01:01:07]** und anderthalb Byte geschrieben, also

**[01:01:09]** noch ist gar nichts komprimiert, aber

**[01:01:11]** die Hoffnung ist natürlich, dass dieses

**[01:01:12]** Wörterbuch sich auszahlt, ne?

**[01:01:15]** Aber vielleicht sollten wir das hier

**[01:01:16]** nochmal hinschreiben, also das sind

**[01:01:17]** Bytes, also 8 Bit.

**[01:01:20]** Und das hier sind 12-Bit-Werte.

**[01:01:27]** Und dadurch, dass wir eben noch freie

**[01:01:30]** 12-Bit-Werte haben, können wir jetzt LZ

**[01:01:31]** festlegen als erstes Zeichen 256, ne?

**[01:01:35]** Weil die anderen haben wir für die

**[01:01:36]** natürlichen

**[01:01:38]** Bytes, die wir lesen, schon reserviert.

**[01:01:40]** Okay.

**[01:01:41]** Haben wir gemacht. Jetzt lesen wir ein

**[01:01:43]** Z.

**[01:01:45]** Ich gucke erstmal nicht auf den Zettel,

**[01:01:46]** aber sonst können Sie auch gerne Stopp

**[01:01:47]** sagen, wenn ich einen Fehler mache, dann

**[01:01:48]** vergleiche ich das mit dem Zettel. Auch

**[01:01:50]** das Z geben wir aus, ne? Weil ZW war

**[01:01:55]** nicht im Wörterbuch.

**[01:01:58]** Und das ist jetzt die 257.

**[01:02:03]** Also hier wird das immer inkrementiert,

**[01:02:04]** da merken Sie ja, das brauche ich ja

**[01:02:05]** eigentlich auch nicht speichern, das

**[01:02:06]** Wörterbuch ergibt sich ja, ne? Aber ich

**[01:02:08]** schreibe es ja einmal deutlich hin,

**[01:02:09]** damit wir es lesen können, ne?

**[01:02:11]** Ausgegeben wird tatsächlich auch nur das

**[01:02:14]** hier, ne? Also ein Wörterbuch wird zu

**[01:02:15]** keinem Zeitpunkt ausgegeben, ne? Das

**[01:02:17]** heißt, beim Codieren, beim beim Packen,

**[01:02:21]** erstelle ich das Wörterbuch und beim

**[01:02:23]** Entpacken auch, ne? Also der erstellt es

**[01:02:26]** auch on the fly, ne?

**[01:02:28]** Okay.

**[01:02:30]** Jetzt kommt ein W und WL ist nicht im

**[01:02:32]** Wörterbuch, also kann ich das W nur

**[01:02:34]** ausgeben, ne? Das merken Sie, jetzt habe

**[01:02:36]** ich schon 36 Bits verbraucht, ne? War

**[01:02:39]** noch nicht so gut, weil ich habe äh 24

**[01:02:41]** Bits gelesen, wenn ich das so umrechne,

**[01:02:44]** aber kommt wahrscheinlich noch, ne? Und

**[01:02:45]** WL

**[01:02:47]** ist im Wörterbuch für 258.

**[01:02:54]** Gut, warum nicht, ne? So, jetzt geht's

**[01:02:56]** aber rund, jetzt käme wieder ein L, aber

**[01:02:58]** wenn wir vorausschauen, sehen wir, ah,

**[01:03:00]** LZ ist schon im Wörterbuch, LZ7 ist

**[01:03:03]** nicht im Wörterbuch, aber LZ ist super,

**[01:03:05]** ne? Das heißt, ich kann das hier lesen,

**[01:03:07]** LZ, jetzt auf einmal zwei Bytes und kann

**[01:03:10]** die in einem Zeichen ausgeben, nämlich

**[01:03:12]** als 256.

**[01:03:19]** Und jetzt merken Sie auch, warum ich

**[01:03:20]** hier mehr Bits brauche, ne?

**[01:03:22]** Ähm weil ich gebe auch hier immer nur

**[01:03:24]** ein Zeichen aus, aber ich brauche ja

**[01:03:26]** auch meinen Zeichenvorrat für die

**[01:03:27]** Wörterbucheinträge, ne? Deswegen also

**[01:03:29]** hier 12 Bit statt 8 Bit. Das wäre

**[01:03:31]** natürlich ein Parameter, ich könnte

**[01:03:33]** vielleicht auch mal sagen, nimm doch mal

**[01:03:34]** 14 oder nimm 16, hast du zwei Bytes.

**[01:03:37]** Und je nach Datenart könnte sich das

**[01:03:39]** auch lohnen, ne? Aber wir bleiben jetzt

**[01:03:41]** bei einem Beispiel, sonst würden Sie

**[01:03:43]** unnötig verwirrt werden. Und ins

**[01:03:45]** Wörterbuch kommt jetzt das, was hier

**[01:03:46]** gefehlt hat, das war also LZ7.

**[01:03:51]** Ne? Und wie gesagt, das kommt immer

**[01:03:52]** stumpf ins Wörterbuch, selbst wenn wir

**[01:03:55]** ahnen, dass wir es nie wieder brauchen

**[01:03:56]** oder so, wissen wir hier sowieso nicht,

**[01:03:58]** ne? Aber der Algorithmus trifft sonst

**[01:04:01]** keine Entscheidungen.

**[01:04:04]** Nicht seine Aufgabe. Okay, aber jetzt

**[01:04:06]** hat sich schon mal ein bisschen gelohnt,

**[01:04:07]** noch nicht in Summe, aber in dem

**[01:04:09]** Beispiel haben wir jetzt 16 Bits gelesen

**[01:04:12]** und 12 Bits geschrieben, also ein

**[01:04:13]** bisschen was gespart, ne?

**[01:04:15]** Okay, jetzt haben wir also bis LZ hier

**[01:04:17]** gelesen und jetzt käme eben 7 und 78 ist

**[01:04:20]** noch nicht im Wörterbuch, jetzt gucke

**[01:04:21]** ich nur einmal, dass es stimmt, ja,

**[01:04:23]** sieht gut aus.

**[01:04:25]** Wir lesen 7, also gemeint ist sozusagen

**[01:04:28]** das ASCII-Zeichen 7, können Sie sich

**[01:04:29]** vorstellen, das Byte 7 oder

**[01:04:31]** UTF-8 7, wie auch immer, äh und dann

**[01:04:35]** muss er 78 als Folge

**[01:04:38]** ins Wörterbuch schreiben und das wäre

**[01:04:39]** dann die 260.

**[01:04:44]** Okay, danach 8, weil 8L gibt's noch

**[01:04:47]** nicht im Wörterbuch.

**[01:04:50]** Jetzt kommt, das ist wahrscheinlich so

**[01:04:51]** der Punkt, wo die Hälfte von Ihnen etwa

**[01:04:53]** den Algorithmus drauf hat, ne?

**[01:04:55]** Andere überlegen noch, was habe ich

**[01:04:57]** vorher alles erzählt, was war wichtig

**[01:04:58]** oder so. Aber das kommt ähm

**[01:05:02]** ist auch eine, also ich will damit nicht

**[01:05:04]** drohen, aber ich will das fairerweise

**[01:05:05]** auch sagen, das ist auch eine typische

**[01:05:06]** Klausuraufgabe, dass man mal was damit

**[01:05:08]** LZW codiert oder decodiert oder so.

**[01:05:11]** Vielleicht nicht so ein super langes

**[01:05:12]** String, weil, ne, in der Klausur wollen

**[01:05:14]** wir mehr als ein Thema prüfen, aber ähm

**[01:05:17]** das das kann man eigentlich ganz gut

**[01:05:19]** lernen und ist auch gut, so ein paar

**[01:05:20]** Verfahren wirklich auch äh mal

**[01:05:22]** durchgespielt zu haben, um das auch

**[01:05:24]** einschätzen zu können, was machen die

**[01:05:25]** mit einer bestimmten Art von Daten.

**[01:05:27]** Okay, und der neue Ein, nee,

**[01:05:29]** Entschuldigung, das war falsch.

**[01:05:31]** Er schreibt 8, der neue Eintrag ist 8L

**[01:05:34]** und 261.

**[01:05:36]** Immer wenn man anfängt zu reden, macht

**[01:05:38]** man Fehler.

**[01:05:39]** Genau. So, jetzt habe ich die 8

**[01:05:41]** ausgegeben, ah, jetzt sehen wir, LZ

**[01:05:42]** kennen wir schon, LZ7 kennen wir auch

**[01:05:44]** schon, er kann jetzt wirklich drei auf

**[01:05:46]** einmal lesen.

**[01:05:50]** LZ7,

**[01:05:52]** weil LZ7 haben wir schon im Wörterbuch,

**[01:05:54]** 259, können wir jetzt hier ausgeben.

**[01:05:57]** Jetzt hat sich's also mal so richtig

**[01:05:59]** gelohnt.

**[01:06:02]** Ne? Und der neue Eintrag ist dann äh wo

**[01:06:05]** waren wir jetzt? Bei diesem LZ, ne?

**[01:06:07]** LZ77.

**[01:06:13]** Ja, wenn ich einen Fehler mache,

**[01:06:14]** beschweren Sie sich sofort, bevor es

**[01:06:16]** einer falsch abschreibt. Einmal gucke

**[01:06:18]** ich jetzt wieder, weil es ist, wie

**[01:06:20]** gesagt, wenn man danach ist ja auch

**[01:06:21]** alles falsch, wenn man Fehler macht,

**[01:06:22]** aber sieht gut aus, LZ77 und

**[01:06:27]** 262 stimmt auch noch, also ich habe mich

**[01:06:29]** hier auch nicht verzählt,

**[01:06:30]** ja.

**[01:06:35]** 7L hatten wir noch nicht, ne, hatten wir

**[01:06:36]** noch nicht, genau.

**[01:06:38]** So, das heißt, jetzt kommt, einen mache

**[01:06:39]** ich noch, 7.

**[01:06:42]** Die 7 wird ausgegeben, weil 7L gab's

**[01:06:45]** noch nicht im Wörterbuch, ne? Wenn ich

**[01:06:47]** das einmal so hoch gehe, hatte irgendwie

**[01:06:49]** so ein Déjà-vu, aber es gab's wirklich

**[01:06:51]** noch nicht.

**[01:06:52]** Und das wäre jetzt 263.

**[01:06:56]** Okay, und das mache ich nach und nach so

**[01:06:58]** weiter und jetzt müssen Sie sich so ein

**[01:06:59]** bisschen vorstellen, in der Realität

**[01:07:02]** hätten Sie ja auch eine Datei, die hat

**[01:07:03]** nicht jetzt irgendwie 20 Bytes oder 30

**[01:07:05]** Bytes, sondern vielleicht Kilobytes oder

**[01:07:08]** sogar Megabytes, dann wird dieses

**[01:07:10]** Wörterbuch auch voll, ne? Und wenn das

**[01:07:12]** z.B. ein Quellcode war, dann sind

**[01:07:14]** natürlich irgendwann im Wörterbuch alle

**[01:07:16]** Java, also zumindest alle von Ihnen

**[01:07:18]** verwendeten, mehr als einmal verwendeten

**[01:07:20]** Schlüsselwörter auch drin.

**[01:07:23]** Also das ist sowas wie begin und end

**[01:07:25]** oder case oder, ne, was Sie da alles

**[01:07:27]** haben, ähm oder in deutschen Texten, wie

**[01:07:30]** gesagt, dann alle kurzen Wörter auf

**[01:07:32]** jeden Fall drin, ne? Der, die, das und

**[01:07:34]** oder nicht. Ich, du, er, sie, es, ne?

**[01:07:36]** Also

**[01:07:37]** all das, was in Texten also äh quasi

**[01:07:39]** unvermeidbar ist, häuf, also

**[01:07:41]** häufigerweise vorkommt, ne? All das

**[01:07:43]** wandert natürlich ins Wörterbuch, ne?

**[01:07:45]** Und ähm wenn es dann später wieder

**[01:07:47]** benutzt wird, brauche ich jedes Mal nur

**[01:07:49]** 12 Bits, ne? Dann für ganze Wörter, für

**[01:07:51]** ganze Wörter mit Space, dann für Wörter

**[01:07:53]** hintereinander, ne? Wie dieses mit

**[01:07:55]** freundlichen Grüßen. Wenn ich z.B. ein

**[01:07:57]** E-Mail-Archiv komprimiere, dann landet

**[01:08:00]** sicherlich sowas wie sehr geehrter Herr,

**[01:08:01]** sehr geehrte Frau und so weiter, ne?

**[01:08:03]** Also alle Wortgruppen, die sich dann in

**[01:08:06]** so einem Archiv unweigerlich

**[01:08:07]** wiederholen, vielleicht sogar

**[01:08:08]** hundertfach wiederholen, alle die

**[01:08:10]** wandern ins Wörterbuch und können dann

**[01:08:13]** sehr kurz, also immer mit 12 Bits, mit

**[01:08:15]** einem Codezeichen ausgegeben werden, ne?

**[01:08:18]** Das ist die der Erfindung, ne?

**[01:08:21]** Und wie gesagt, ein tolles

**[01:08:22]** Komprimierungsverfahren,

**[01:08:24]** also toll deswegen, weil, ne, also ich

**[01:08:27]** muss nur einmal durch den Text

**[01:08:28]** durchgehen, das ist schon mal gut. Muss

**[01:08:30]** ich nicht zweimal lesen, das ist so bei

**[01:08:32]** sehr großen Archiven oder großen Dateien

**[01:08:34]** äh wäre es schon ein Problem, dann

**[01:08:36]** nochmal zurückzuspringen, nochmal zu

**[01:08:38]** lesen. Also das ist cool. Und was auch

**[01:08:40]** cool ist, ne? Weiß nicht, ob Sie sich so

**[01:08:42]** begeistern können für technische

**[01:08:44]** Eigenschaften von Algorithmen,

**[01:08:46]** wahrscheinlich kann man es dann vor

**[01:08:47]** allem, wenn man vorher die kennengelernt

**[01:08:49]** hatte. Wir haben ja nicht nur hier

**[01:08:51]** gelesen, wir haben ja sofort

**[01:08:52]** geschrieben. Das heißt, der Algorithmus

**[01:08:54]** ist in der Lage, nicht nur zu

**[01:08:56]** komprimieren, sondern beim Lesen der

**[01:08:57]** Daten direkt die komprimierten Daten

**[01:08:59]** wieder auszugeben. Das ist eine schöne

**[01:09:01]** Eigenschaft für Daten, die ich auch

**[01:09:03]** übertrage, ne? Also dann passt ja eine

**[01:09:05]** bestimmte Anzahl von Bytes passen so ein

**[01:09:06]** IP-Paket, das kommt auch noch im letzten

**[01:09:09]** Kapitel der Vorlesung Netzwerke dann,

**[01:09:11]** ne?

**[01:09:11]** Das heißt, während ich die Datei lese

**[01:09:13]** und komprimiere, kann ich auch schon

**[01:09:14]** anfangen, sie aufs Netzwerk zu legen und

**[01:09:17]** zum Empfänger zu übertragen. Ne? Ähm ich

**[01:09:20]** muss da nur einmal durchgehen, ich kann

**[01:09:21]** sofort rausschreiben, ich muss mir auch

**[01:09:23]** nicht merken, was ich schon gelesen

**[01:09:24]** habe, merken muss ich mir natürlich,

**[01:09:27]** während ich komprimiere das Wörterbuch,

**[01:09:29]** aber ansonsten ist das so fire and

**[01:09:31]** forget, ne? Also, ich schreibe die

**[01:09:33]** Ausgabe und muss nicht wissen, was ich

**[01:09:35]** vorher schon alles gelesen habe, ne? Nur

**[01:09:37]** die Position

**[01:09:39]** in dieser Datei, ne? Und eben das

**[01:09:42]** aktuelle Wörterbuch. Und wenn die

**[01:09:44]** Übertragung zu Ende ist, wenn ich Datei

**[01:09:46]** dann geschrieben habe, kann ich das

**[01:09:47]** Wörterbuch auch löschen. Der Empfänger

**[01:09:49]** braucht das nicht, weil der Empfänger

**[01:09:51]** auch

**[01:09:53]** der bekommt ja dann das hier, dann kann

**[01:09:54]** er sich auch LZ und ZW und so weiter ins

**[01:09:57]** Wörterbuch schreiben, ne? Das heißt, er

**[01:10:00]** braucht es nicht explizit, weil er es

**[01:10:01]** beim Dekodieren

**[01:10:04]** auch erhält, ne? Also, er generiert sich

**[01:10:07]** sein Wörterbuch on the fly, ne?

**[01:10:09]** Und

**[01:10:10]** wenn man das so zusammenbringt, merkt

**[01:10:12]** man, ja, okay, das ist wirklich

**[01:10:14]** eine gute Eigenschaft, ne? Viele

**[01:10:16]** Algorithmen, die sich spontan ausgedacht

**[01:10:18]** hätten, hätten wahrscheinlich nicht alle

**[01:10:20]** diese guten Eigenschaften auf einmal,

**[01:10:21]** ja?

**[01:10:27]** Genau, also in diesem Fall wäre es so,

**[01:10:28]** sofern wir jetzt hier keine Modifikation

**[01:10:30]** eintragen, wenn das Wörterbuch voll ist,

**[01:10:32]** dann gibt's keine Zeichen mehr. Dann

**[01:10:34]** haben wir nur noch das Wörterbuch und

**[01:10:36]** arbeiten damit weiter, ne?

**[01:10:38]** Jetzt kann man sich durch Modifikation

**[01:10:40]** überlegen, dass er vielleicht ab einer

**[01:10:41]** bestimmten Größe sagt, dann macht er

**[01:10:42]** noch ein größeres Wörterbuch, vielleicht

**[01:10:43]** irgendeine Markierung. Man kann an jedem

**[01:10:45]** Algorithmus feilen, aber erstmal in der

**[01:10:47]** Grundform nach 4096 Einträgen Schluss,

**[01:10:51]** ja?

**[01:10:56]** Also, aber auch bei deutschen Texten

**[01:10:57]** wissen Sie, da gibt's auch sehr viele

**[01:10:58]** Wörter, die häufig vorkommen, ne? Und äh

**[01:11:02]** solche sowas wie Grundwortschatz oder

**[01:11:04]** so, sagt man ja schon 1000 Wörter. Also,

**[01:11:05]** bei den meisten Sprachen haben Sie dort

**[01:11:07]** schon den Grundwortschatz drin mit so

**[01:11:09]** einem Wörterbuch, äh

**[01:11:11]** bei aller Vorsicht der Vereinfachung,

**[01:11:13]** weil ja noch andere Zeichen dazu kommen,

**[01:11:14]** wie Satzteile oder äh Satzzeichen oder

**[01:11:16]** so. Auch die wandern natürlich hier alle

**[01:11:18]** ins Wörterbuch, ne?

**[01:11:20]** Ähm, aber ja, das ist so eine

**[01:11:22]** Begrenzung.

**[01:11:24]** Genau, also so funktioniert das. Ähm

**[01:11:28]** auch das machen wir mal als Übung, würde

**[01:11:29]** ich Ihnen auch stark empfehlen, dass Sie

**[01:11:31]** sowohl das Wikipedia-Beispiel noch mal

**[01:11:32]** durchgehen, wenn Sie auch wenn Sie jetzt

**[01:11:34]** hier vielleicht Schwierigkeiten hatten,

**[01:11:35]** das sofort zu verstehen, noch mal ganz

**[01:11:37]** in Ruhe und dann ansonsten sich dann

**[01:11:39]** noch mal weitere Beispiele vielleicht

**[01:11:40]** selbst generieren. Den Link habe ich

**[01:11:42]** schon bei Moodle eingestellt. Da habe

**[01:11:44]** ich jetzt einfach irgendeine Webseite

**[01:11:45]** genommen, die auch LZ77 macht, also ich

**[01:11:48]** sag das deswegen dazu, weil manche

**[01:11:49]** dieser Webseiten ähm

**[01:11:52]** die kenne ich nicht weiter, ne? Also

**[01:11:54]** weiß ich nicht, was da sonst für ein

**[01:11:55]** Produkt oder sonst was beworben wird,

**[01:11:57]** deswegen immer Vorsicht mit diesen

**[01:11:58]** Links, aber zumindestens der

**[01:12:00]** LZW-Komprimierer

**[01:12:02]** und Dekomprimierer, der da abgebildet

**[01:12:03]** ist, der macht das echt ganz schön, ne?

**[01:12:06]** Genau, das Beispiel hatte ich hier noch

**[01:12:08]** mal auf der Folie, aber ich hatte es

**[01:12:09]** vorher angeschrieben, die Zeit genutzt.

**[01:12:11]** Hier sehen Sie noch mal ein Beispiel,

**[01:12:12]** das schreibe ich jetzt aber nicht an die

**[01:12:13]** Tafel, das würde langweilig werden. Ähm

**[01:12:16]** hier mal für Noten, dass Sie jetzt

**[01:12:17]** einfach nur merken, damit kann ich auch

**[01:12:19]** also es geht nicht nur um Texte oder

**[01:12:21]** Maschinensprache oder Grafiken. Hier ist

**[01:12:23]** mal quasi eine vektorisierte Musik, also

**[01:12:25]** wirklich als äh ne C D E äh und so

**[01:12:28]** weiter, also äh Sie kennen so eine

**[01:12:30]** Dur-Tonleiter oder ähnliches, ne? Und

**[01:12:32]** ähm damit das Beispiel einfach gehalten

**[01:12:34]** ist, ist jetzt aber die Länge, ne? Sie

**[01:12:36]** wissen ja normalerweise, wenn Sie so

**[01:12:37]** eine MIDI-Datei haben, ist immer ein Ton

**[01:12:39]** und die Länge, wie lange gespielt wird.

**[01:12:41]** Und dann welches Instrument er da

**[01:12:43]** ähm äh an der Stelle versucht

**[01:12:46]** nachzuahmen. Wir haben uns jetzt hier

**[01:12:48]** beschränkt mal einfach auf die ähm auf

**[01:12:50]** die Noten selbst, ne? Und dann kennt das

**[01:12:52]** jeder, Bruder Jakob oder Frère Jacques,

**[01:12:54]** ne? Das ist dann C D E C am Anfang und

**[01:12:57]** das wird jetzt hier auch so mit diesem

**[01:12:58]** Verfahren mal eben komprimiert, ne? Am

**[01:13:02]** Anfang gibt's noch keine Ersparnis, da

**[01:13:04]** wird das Wörterbuch aufgebaut. Aber auch

**[01:13:06]** in der Musik gibt es eben tatsächlich

**[01:13:09]** typische äh Tonfolgen, also äh ne, es

**[01:13:13]** gibt auch Dinge, die empfinden wir als

**[01:13:14]** harmonisch und andere nicht, ne? Und ähm

**[01:13:18]** dementsprechend ergibt sich hier auch

**[01:13:19]** sogar relativ schnell dann schon ähm die

**[01:13:22]** erste Gelegenheit dann auch äh

**[01:13:24]** Wörter aus dem Wörterbuch wirklich zu

**[01:13:26]** verwenden, ne? Und ähm ja, ist einmal

**[01:13:28]** ein weiteres Beispiel, aber dann sehen

**[01:13:30]** Sie hier schon im also ab der Hälfte

**[01:13:32]** etwa ähm

**[01:13:35]** kann er schon sehr viele Dinge ausgeben,

**[01:13:37]** äh die im Wörterbuch stehen. Zum Schluss

**[01:13:39]** hin gibt er fast nur noch

**[01:13:40]** Wörterbucheinträge aus, also offenbar

**[01:13:43]** scheint sich bei Musik oder jedenfalls

**[01:13:44]** bei so einer sehr recht einfachen Musik,

**[01:13:45]** so ein Kinderlied äh äh dann sehr

**[01:13:47]** schnell etwas zu wiederholen. Aber gut,

**[01:13:49]** das ist ja auch bei Musik ein wichtiger

**[01:13:51]** Punkt, dass man da dann solche sich

**[01:13:52]** wiederholende Motive hat, ne?

**[01:13:55]** Aber Sie können das komprimieren, Sie

**[01:13:56]** brauchen keine Ahnung von diesen Daten

**[01:13:58]** zu haben. Der Komprimierer wird auch nie

**[01:14:00]** wissen,

**[01:14:01]** was soll er auch mit Wissen anfangen, äh

**[01:14:03]** dass das hier Musikdaten sind, ne? Es

**[01:14:05]** können ja auch Messwerte sein oder

**[01:14:06]** irgendwas anderes, ne?

**[01:14:08]** Er wird es immer eintragen, ja?

**[01:14:10]** Jetzt steht da schon hinten als Hinweis,

**[01:14:12]** wie ist das eigentlich mit den

**[01:14:13]** Lauflängen, ne?

**[01:14:15]** Was ich können Sie sich das Verfahren

**[01:14:17]** jetzt schon so im Kopf vorstellen? Wie

**[01:14:19]** gut wäre das eigentlich

**[01:14:21]** bei unserer Grafik, die wir hatten mit

**[01:14:23]** diesen vielen gelben Punkten, ne? Sie

**[01:14:25]** müssen jetzt nicht die ganze Grafik vor

**[01:14:26]** Augen haben, aber

**[01:14:28]** ist dieses Verfahren denn auch gut, wenn

**[01:14:30]** ich sowas habe wie Hunderte von Pixeln

**[01:14:32]** in derselben Farbe?

**[01:14:35]** Also, wäre die Frage, oder sollte ich

**[01:14:37]** lieber für sowas dann doch lieber

**[01:14:38]** gucken, dass er Lauflängencodierung

**[01:14:40]** macht und für andere Dinge dann eben LZW

**[01:14:42]** macht?

**[01:14:44]** Hätten Sie dazu direkt eine Idee?

**[01:14:48]** Ja?

**[01:14:53]** Genau, er würde einen Eintrag im

**[01:14:54]** Wörterbuch erstellen bei jedem neuen

**[01:14:55]** Pixel, aber das ist jetzt kein

**[01:14:58]** Gegenargument, weil das macht das

**[01:14:59]** Verfahren sowieso. Ne?

**[01:15:01]** Bei jeder Ausgabe

**[01:15:03]** wird ein neuer Eintrag im Wörterbuch

**[01:15:05]** erstellt. Das macht er hier sozusagen

**[01:15:07]** stur, egal, ob das sinnvoll ist oder

**[01:15:08]** nicht, ja?

**[01:15:10]** Das Wörterbuch wird dadurch vielleicht

**[01:15:12]** ein bisschen komisch, wenn jetzt ganz

**[01:15:13]** viele gelbe Pixel oder so hintereinander

**[01:15:15]** kommen.

**[01:15:16]** Ja? Ansonsten würde es dann

**[01:15:17]** funktionieren, würde es dann wirklich

**[01:15:18]** komprimiert werden, ja?

**[01:15:22]** Würde funktionieren, sagen Sie? Mhm.

**[01:15:28]** Genau, ich habe dann plötzlich sehr

**[01:15:29]** viele Folgen von gelben Pixeln im

**[01:15:31]** Wörterbuch, ne?

**[01:15:32]** Aber es würde auch funktionieren, ne?

**[01:15:34]** Oder meint jemand, nee, nee, da hat er

**[01:15:36]** sich jetzt vertan?

**[01:15:38]** Wenn jetzt wirklich nur gelbe Pixel

**[01:15:39]** kommen, dann funktioniert es ja doch

**[01:15:40]** nicht, weil oder so? Traut sich jemand

**[01:15:42]** ein Argument zu, ja?

**[01:15:51]** Das Wörterbuch wird schnell voll, genau,

**[01:15:53]** also ähm das ist ein Argument, aber da

**[01:15:55]** möchte ich Sie erinnern, äh der

**[01:15:57]** Algorithmus, wie gesagt, wenn er erstmal

**[01:15:59]** hier 4000 ähm äh Ausgaben getätigt hat,

**[01:16:04]** ne? Äh dann ist das Wörterbuch sowieso

**[01:16:06]** voll, ne? Also, das heißt, da müsste ich

**[01:16:08]** eventuell, wenn ich wenn ich jetzt mit

**[01:16:10]** großen Grafiken zu tun habe, überlegen,

**[01:16:12]** ob jetzt vielleicht der Parameter 12

**[01:16:15]** Bit, ne, der jetzt hier die 4096

**[01:16:17]** erzeugt, ob der anzupassen wäre, ne?

**[01:16:19]** Aber da haben Sie natürlich insoweit

**[01:16:20]** Recht, das wäre hier eine Überlegung, ob

**[01:16:22]** das passt. Mhm.

**[01:16:24]** Aber jedenfalls beide hatten jetzt

**[01:16:26]** erstmal gesagt, ansonsten würde es aber

**[01:16:27]** funktionieren, ne? Das Wörterbuch sieht

**[01:16:29]** zwar komisch aus, aber die Lauflängen

**[01:16:31]** ähm ne, die treten dann hier eben auch

**[01:16:34]** auf. Und genauso ist es auch, aber das

**[01:16:36]** machen wir jetzt nicht mit Zettel und

**[01:16:38]** Stift, sondern könnte ich Ihnen auch

**[01:16:40]** diesen Simulator mal zeigen. Habe ich

**[01:16:42]** ihn hier?

**[01:16:44]** So.

**[01:16:47]** Ich hoffe mal, wahrscheinlich ist es

**[01:16:48]** WLAN jetzt zwischendurch wieder

**[01:16:49]** unterbrochen, aber ich hatte es vorhin

**[01:16:50]** schon mal verbunden. Mal gucken. So, das

**[01:16:53]** ist eben einer, den habe ich tatsächlich

**[01:16:54]** so gegoogelt,

**[01:16:56]** ähm ja, den können Sie sich mal

**[01:16:57]** angucken. Sollte diese Seite jetzt aber

**[01:17:00]** mal offline gehen, so kurz vor der

**[01:17:01]** Klausur und Sie kriegen einen

**[01:17:02]** Riesenschreck, also Sie finden da auch

**[01:17:04]** ein Dutzend andere Treffer. Der war

**[01:17:06]** jetzt besonders gut, weil er auch so

**[01:17:08]** unsere Schreibweisen und diese 12 Bit

**[01:17:10]** und alles voreingestellt hat, ne?

**[01:17:13]** Aber jetzt können wir das hier mal

**[01:17:15]** testen, erstmal ob es klappt.

**[01:17:18]** Ähm also, ich nehme mal eben noch die

**[01:17:19]** Folie mit dem LZW, da haben Sie es

**[01:17:21]** gerade so vor Augen.

**[01:17:23]** Das markiere ich jetzt mal, ich weiß

**[01:17:24]** nicht, ob Sie es sehen. Äh nee, jetzt

**[01:17:26]** sehen Sie es natürlich auch nicht mehr.

**[01:17:28]** Was ich jetzt nicht sehe, ist, ich

**[01:17:29]** markiere auf der Folie diesen String

**[01:17:32]** und versuche in die Zwischenablage zu

**[01:17:34]** schrei ah, aus irgendeinem Grund.

**[01:17:37]** Ich hasse das.

**[01:17:39]** Irgendeinen Grund kann ich nicht mit

**[01:17:40]** Doppelklick markieren, aber zum Glück

**[01:17:41]** ging's. So, und jetzt bin ich hier in

**[01:17:45]** dem Browser.

**[01:17:47]** Ja, das hat geklappt.

**[01:17:50]** Okay, er nimmt nicht das Wort Enter,

**[01:17:52]** also die Taste Enter, sondern ich muss

**[01:17:53]** hier klicken.

**[01:17:56]** Ah, es klappt ohne Netzwerkverbindung,

**[01:17:58]** wow. So, und jetzt sehen Sie auch

**[01:18:00]** compressed, also er hat ausgegeben LZW,

**[01:18:02]** dann 256, dann 78, 259, ne? Genau wie

**[01:18:07]** wir auch. Ne? Er schreibt das jetzt hier

**[01:18:09]** nur in eckigen Klammern in eine Zeile

**[01:18:11]** und nicht als Tabelle, aber das ist der

**[01:18:12]** einzige Unterschied. Ähm also, er macht

**[01:18:14]** es ansonsten genauso wie wir auch, ne?

**[01:18:17]** Und ähm

**[01:18:19]** er sagt uns noch, er hat dann von 256

**[01:18:21]** bis 271 das Wörterbuch voll geschrieben,

**[01:18:24]** ne? Dann hat man so einen Wert, wie groß

**[01:18:26]** das Wörterbuch gefunden äh äh gewachsen

**[01:18:28]** ist äh bei der Gelegenheit, ne?

**[01:18:31]** Okay, jetzt können wir zu unserem

**[01:18:32]** Beispiel zurückkehren. Jetzt haben wir

**[01:18:34]** schwarze und gelbe Pixel. Ich kann das

**[01:18:36]** ja einfach mal durch kleine G's machen,

**[01:18:38]** ne? Jetzt kommen ganz viele gelbe Pixel.

**[01:18:41]** Ich zähle die jetzt auch nicht, das ist

**[01:18:43]** jetzt mehr so ein Beispiel. Sagen wir

**[01:18:44]** mal, und jetzt haben wir drei schwarze,

**[01:18:46]** mal ein bisschen breiter, SSS. Jetzt

**[01:18:49]** kommen wieder ganz viele gelbe.

**[01:18:52]** Ne?

**[01:18:53]** Und wieder drei schwarze und noch mal

**[01:18:55]** ein paar gelbe. Das wäre jetzt nur mal

**[01:18:56]** sowas haben, was so ungefähr der

**[01:18:57]** Struktur entspricht, ohne es jetzt

**[01:18:59]** gezählt zu haben. Wollte nur wissen,

**[01:19:01]** kommt er allgemein damit zurecht oder

**[01:19:02]** ist das jetzt irgendwie so ganz

**[01:19:04]** unglücklich, ne? Zum Beispiel bei

**[01:19:05]** Lauflängencodierung haben wir gesehen,

**[01:19:07]** das wäre unglücklich für die deutsche

**[01:19:09]** Sprache, ne? Weil selten ein Buchstabe

**[01:19:12]** sich wiederholt. Ich meine, es gibt

**[01:19:13]** solche Wörter wie Aal oder so, ne, mit

**[01:19:15]** zwei A's, aber die muss man schon

**[01:19:17]** suchen, ne, in so einem langen Text, ne?

**[01:19:20]** Wie wäre es denn hier umgekehrt? So,

**[01:19:22]** jetzt gucken wir mal.

**[01:19:24]** Und da sehen wir tatsächlich, das ist

**[01:19:26]** sehr gut gelaufen. Ja, und zwar hat er

**[01:19:28]** direkt rausgeschrieben 256, 257, 258.

**[01:19:31]** Also, da sieht man auch, das ist

**[01:19:33]** offenbar diese Folge, bis es zu diesen

**[01:19:35]** schwarzen Pixeln kommt, das ist immer

**[01:19:37]** eins höher,

**[01:19:39]** weil genau das passiert. Im Wörterbuch

**[01:19:40]** steht da nämlich äh GG, ne? Ich was

**[01:19:44]** haben wir zahlen, also zwei G's, drei

**[01:19:46]** G's, vier, fünf, sechs, sieben G's, acht

**[01:19:48]** G's, ne? Also, da kommt immer das

**[01:19:50]** nächste Wort, wo noch einmal G dahinter

**[01:19:52]** geschrieben wird. Und das kann er dann

**[01:19:54]** auch verwenden, ne? Das heißt, beim

**[01:19:56]** Rausschreiben kann er, nachdem das

**[01:19:57]** erstmal im Wörterbuch steht, kann er

**[01:19:59]** sofort rausschreiben zwei, danach drei,

**[01:20:02]** danach direkt auf vier, ne? Das heißt,

**[01:20:04]** mit jedem weiteren Zeichen hat er ein

**[01:20:06]** Wort, was ein Byte länger ist. Das

**[01:20:08]** Verfahren ist also tatsächlich für

**[01:20:10]** Lauflängen auch sehr gut, ne? Es ist

**[01:20:13]** jetzt nicht so gut wie ein reines

**[01:20:14]** Lauflängenverfahren,

**[01:20:16]** weil da guckt er eben sofort jemand in

**[01:20:18]** die Zukunft, ne? Aber so nach und nach

**[01:20:20]** wird er sich ja alle Lauflängen eines

**[01:20:22]** Zeichens bis bis 100 in unserem Beispiel

**[01:20:25]** oder bis 128 oder 256 oder was wir da

**[01:20:27]** eben hatten, bei unserer einfachen

**[01:20:30]** Grafik, die wird er sich alle im

**[01:20:31]** Wörterbuch eben holen und dann

**[01:20:33]** schlagartig immer mit einem 12-Bit-Wort,

**[01:20:35]** ne? Rausschreiben können, ne?

**[01:20:38]** Und daraus ergibt sich hier eben diese

**[01:20:40]** besondere Struktur, dass er dann immer

**[01:20:41]** das nächste Codewort nimmt, also immer

**[01:20:43]** ein Zeichen mehr unterbringt, ne? Und

**[01:20:46]** das wird erst durchbrochen, wenn das

**[01:20:47]** erste S kommt, ne?

**[01:20:49]** Und dann noch mal, als das zweite S kam

**[01:20:52]** und wenn wir jetzt hier noch weiter

**[01:20:53]** gemacht hätten, ne, weiter zeigt das

**[01:20:55]** jetzt hier nicht an. Irgendwann hätte er

**[01:20:57]** auch zwei Buchstaben S dann im

**[01:20:58]** Wörterbuch gefunden, aber soweit sind

**[01:21:00]** wir jetzt hier nicht mehr gekommen, ne?

**[01:21:02]** Aber das dekompress ist also hier

**[01:21:04]** genauso gut gegangen.

**[01:21:06]** Und er hat jetzt auch nur

**[01:21:08]** hier das aufgeschrieben bis 287.

**[01:21:11]** Das kommt mir fast ein bisschen wenig

**[01:21:12]** vor. Es kann sein, dass er hier nur

**[01:21:13]** einen Teil ausgibt, weil das jetzt wie

**[01:21:16]** gesagt mehr so eine Debug-Ausgabe ist,

**[01:21:17]** für jemanden, der vielleicht seine

**[01:21:19]** Ergebnisse mit Zettel ja einmal

**[01:21:21]** überprüfen möchte, ja.

**[01:21:23]** So gut kann ich das tun, ich habe es ja

**[01:21:24]** nicht programmiert. Es war wie gesagt

**[01:21:25]** einfach nur eine Google-Suche nach einem

**[01:21:27]** LZW-Verfahren.

**[01:21:29]** Ansonsten gefällt mir die Seite, also

**[01:21:30]** jetzt dieser

**[01:21:31]** dieser einfache Eingabemechanismus ganz

**[01:21:33]** gut. Es gibt hier nur einen ganz blöden

**[01:21:36]** Nachteil, die haben Welch falsch

**[01:21:38]** geschrieben, ne? Ich bin doch ziemlich

**[01:21:39]** sicher, dass Lempel-Ziv-Welch,

**[01:21:42]** also es wird Welch gesprochen, aber

**[01:21:43]** schreibt sich mit CH. Ist ein bisschen

**[01:21:45]** schade, weil bei einer

**[01:21:46]** englischsprachigen Seite hätte man

**[01:21:47]** gedacht, die machen einen Fehler

**[01:21:48]** vielleicht weniger häufig, aber

**[01:21:50]** vielleicht hat auch einer rausgehört und

**[01:21:51]** dachte irgendwie an Waliser, an Wales

**[01:21:54]** oder so, also Welsh people. Weiß ich

**[01:21:56]** nicht, aber das ist ja jedenfalls ein

**[01:21:57]** Schreibfehler. Ähm,

**[01:22:00]** ansonsten funktioniert das wie gesagt

**[01:22:02]** hier ganz gut. Ja,

**[01:22:05]** das wäre auch schon alles soweit dazu.

**[01:22:07]** Heute schenke ich Ihnen mal ein paar

**[01:22:08]** Minuten zum Schluss hin, aber bedenken

**[01:22:10]** Sie, Sie haben auch heute wieder die

**[01:22:11]** Möglichkeit, Sonderpunkte zu erwischen

**[01:22:13]** mit dem EvaExam-Test,

**[01:22:16]** ne?

**[01:22:17]** Wenn jetzt jemand keinen Rechner hat

**[01:22:18]** oder nicht online gehen kann, um den zu

**[01:22:20]** machen, dann bitte jetzt auch gleich

**[01:22:21]** noch bei Herrn Lennartz melden, dann

**[01:22:23]** schließen wir ein Labor für Sie auf. Ja,

**[01:22:25]** ansonsten viel Erfolg und wir sehen uns

**[01:22:27]** gleich in der Übung.

