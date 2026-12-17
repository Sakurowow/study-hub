# Grundlagen der Informatik und Computernetze (VL 11): Computernetze, ISO/OSI-Modell

- **Video-ID:** `2U1WDx5oV1k`
- **URL:** https://www.youtube.com/watch?v=2U1WDx5oV1k&list=PLqIUu1-N8ToP3QLuDxn7EvKLoxeKfEXyU&index=11
- **Abschnitt:** Vorlesung 11
- **Sprache:** de (automatisch (ASR))

## Transkript

**[00:02]** Ja, schönen guten Morgen. Ich begrüße

**[00:03]** Sie zur 11. Vorlesung Grundlagen der

**[00:07]** Informatik und Computernetze und heute

**[00:09]** geht's auch um Computernetze.

**[00:11]** Äh, ist also nicht nur Bestandteil des

**[00:13]** Titels. Ich hatte das schon angekündigt,

**[00:14]** bei Datenkompression haben wir uns auch

**[00:16]** schon ein bisschen vorbereitet auf

**[00:17]** Datenübertragung.

**[00:19]** Und darum soll es heute gehen. Noch

**[00:22]** nicht so ganz konkret in alle möglichen

**[00:23]** Protokolle, weil man muss das

**[00:25]** grundlegende Konzept natürlich auch

**[00:27]** verstehen. Ähm, und das zieht sich jetzt

**[00:30]** auch über mehr als eine Vorlesung.

**[00:32]** Also, das Kapitel Computernetze ist dann

**[00:34]** das letzte Kapitel, was dann mehrere

**[00:36]** Abschnitte umfasst. Ja. Heute geht's

**[00:39]** also vor allem um Begriffe und auch um

**[00:40]** das grundlegende Modell dahinter.

**[00:44]** Einige werden es wie immer schon kennen,

**[00:45]** für andere ist es neu. Nichtsdestotrotz

**[00:48]** ist es eben Bestandteil hier dieser

**[00:50]** Grundlagen-Ausbildung.

**[00:52]** Herzlich willkommen.

**[00:54]** Genau, die Tür am besten leise zufallen

**[00:55]** lassen.

**[00:57]** Ähm, erstmal wieder zur Begriffs-

**[00:59]** bildung. Ähm, wir sprechen von

**[01:00]** Computernetzen. Sie haben wahrscheinlich

**[01:02]** auch schon mal gehört Netzwerke, im

**[01:05]** Englischen Network, ne? Um das einmal

**[01:07]** aufzulösen.

**[01:09]** Wir haben hier wieder so einen Fall von

**[01:10]** einer komischen Übersetzung oder einer

**[01:13]** naheliegenden Fehlübersetzung, die sich

**[01:15]** aber irgendwann durchsetzt.

**[01:17]** Und dann ist irgendwann so ein Punkt

**[01:18]** erreicht, wo es auch keinen Sinn mehr

**[01:19]** macht zu sagen, das ist aber falsch

**[01:21]** übersetzt oder der Begriff ist nicht

**[01:23]** ganz korrekt. Wenn alle so sagen, ne?

**[01:27]** So ähnlich wie bei der Gleitkommazahl,

**[01:29]** ne, die viele als Fließkommazahl

**[01:30]** bezeichnen, weil Floating und Fließen,

**[01:32]** das ist so naheliegend, ne? Und das

**[01:34]** Gehirn nimmt da manchmal die falsche

**[01:37]** Vokabel. Also, es ist so, im Deutschen

**[01:40]** war es mal so,

**[01:41]** das Netzwerk war das, was die Fischerei

**[01:45]** betraf, ne? Also, diese großen äh

**[01:47]** Netzwerke, diese Fisch- Netze, äh die

**[01:50]** man z.B. ausgeworfen hatte mehr, um

**[01:53]** verschieden große Fische damit zu

**[01:54]** fangen, also, je nachdem, wie groß die

**[01:56]** Maschen waren. Und im Englischen

**[01:58]** sinnigerweise war das aber Net. Also,

**[02:01]** deutschen Netzwerk war im Englischen

**[02:03]** Net, ne?

**[02:04]** Und Computernetze ähm ist deswegen im

**[02:07]** Englischen Network und bei uns aber

**[02:10]** Netze, ne? Da aber Network und Netzwerk

**[02:13]** wahrscheinlich sogar auch etymologisch

**[02:14]** zusammenhängen, ähm auch wenn es jetzt

**[02:16]** verschiedene Begriffe waren, so ähnlich

**[02:18]** klingen, sagen wir im Deutschen

**[02:21]** inzwischen auch Computernetzwerke, ne?

**[02:24]** Ganz korrekt ist es Computernetze, äh

**[02:26]** die Begriffe werden jetzt letztlich

**[02:28]** synonym verwendet.

**[02:30]** Ähm, der Rest ist dann vielleicht eine

**[02:31]** interessante Party-Diskussion,

**[02:33]** was Sie lieber mögen, ne? Aber ja.

**[02:36]** Offiziell eben Computernetze, so heißt

**[02:38]** auch die Veranstaltung im weiteren

**[02:40]** Verlauf des Studiums.

**[02:41]** Im Englischen Computer Networks. Genau.

**[02:44]** Also, es geht darum, verschiedene

**[02:45]** Computer zusammenzuschalten, ne? Und ähm

**[02:49]** da hat man sich mit beschäftigt, also,

**[02:51]** die ersten Ideen schon, glaube Ende der

**[02:52]** 50er, also, genau, da gab es auch schon

**[02:55]** ähm

**[02:56]** so eine theoretische Beschreibung, wie

**[02:58]** sowas aussehen könnte. Einflussreiche

**[03:00]** Publikation, die nannten das dann gleich

**[03:02]** so Konzept für ein intergalaktisches

**[03:04]** Computernetzwerk, ne?

**[03:06]** Und einige der Protagonisten waren auch

**[03:08]** später beteiligt beim Aufbau der echten

**[03:11]** Computernetze.

**[03:12]** Und das ging sehr langsam aus heutiger

**[03:15]** Zeit. Wenn man diese explosionsartige

**[03:17]** Vergrößerung des Internets, das war

**[03:20]** überhaupt nicht absehbar. Also, weder

**[03:22]** dass aus diesen Technologien mal ein

**[03:24]** Internet wird, noch dass überhaupt eine

**[03:26]** relevante Anzahl von Computern da

**[03:27]** vernetzt wird. Ähm, aber es ist eben so,

**[03:30]** ne? Am Anfang ist alles eine neue Idee.

**[03:34]** Es war noch teuer, es gab wenige sehr

**[03:35]** große Computer dann in 60er Jahren,

**[03:37]** darüber haben wir auch schon gesprochen.

**[03:39]** Und die wollte man dann aber eben

**[03:41]** vernetzen.

**[03:43]** Und zwar ist es dann erstmal so gewesen,

**[03:46]** also, man braucht dann erstmal eine

**[03:47]** grundlegende Idee, also, was will man

**[03:49]** eigentlich hier vernetzen? Geht's darum

**[03:51]** vielleicht äh hier was zu berechnen und

**[03:54]** eine Stadt weiter es auszudrucken

**[03:56]** oder hier einen Monitor zu haben und der

**[03:58]** Computer ist eine Stadt weiter und ich

**[03:59]** bedien den dann. Ähm, das waren alles

**[04:02]** denkbare Konzepte, ne, die auch soweit

**[04:04]** untersucht worden sind. Oder soll sollen

**[04:07]** die Computer wirklich miteinander

**[04:08]** sprechen, ne? Und äh dann braucht man

**[04:10]** dafür vielleicht auch einen

**[04:11]** Anwendungsfall.

**[04:12]** Äh, sehr früh war das quasi sinnfrei,

**[04:15]** ne? Wir hatten diese sehr wenigen, sehr

**[04:16]** teuren Computer an einem Ort, die gerade

**[04:19]** so die Aufgabe lösen konnten, warum

**[04:21]** sollten die noch mit dem anderen

**[04:22]** Computer sprechen, ne? Ähm

**[04:25]** aber, ne, als dann ein paar mehr wurden

**[04:27]** und insbesondere die Forschungsgemeinde

**[04:29]** dann merkte, wir wir können hier durch

**[04:31]** Kooperation einiges erreichen, dann gab

**[04:33]** es natürlich solche Ideen und ähm die

**[04:36]** anfänglichen Applikationen dafür war

**[04:38]** letztlich, Dateien zu übertragen oder

**[04:40]** eben E-Mails, ne? Also, die E-Mail war

**[04:42]** dadurch sozusagen geboren worden, ne?

**[04:45]** Ähm, es war wie immer sehr teuer äh und

**[04:47]** ähm

**[04:49]** das US-Militär hat mal wieder geholfen

**[04:51]** an der Stelle. Ähm, und hat da ja drei,

**[04:54]** vier Hochschulen am Anfang, also,

**[04:56]** bekannte amerikanische Universitäten da

**[04:58]** finanziert, ne? Verbunden wurde so über

**[05:01]** Telefonleitungen, ne?

**[05:03]** Kann das hier mal skizzieren. Also,

**[05:05]** machen wir das mal so.

**[05:12]** Kann man das erkennen?

**[05:15]** Die Vereinigten Staaten von Amerika.

**[05:18]** Genau.

**[05:19]** War jetzt Freihand, ne? Also.

**[05:22]** Genau. So sehen die aus, ne? Also, Sie

**[05:24]** sehen Texas, Florida und äh großer

**[05:26]** Salzsee, keine Ahnung. Und äh da gibt es

**[05:29]** eben bekannte Institutionen, wie z.B.

**[05:32]** ungefähr hier, also, Amerikaner werden

**[05:34]** wahrscheinlich jetzt aufschreien bei der

**[05:35]** Genauigkeit, wahrscheinlich so, wenn ich

**[05:37]** jetzt Düsseldorf und Rom vertausche,

**[05:38]** aber ungefähr hier ist dann Stanford.

**[05:44]** Da gibt es eben eine berühmte

**[05:45]** Hochschule,

**[05:48]** das wissen die Kenner, die drei besten

**[05:49]** Hochschulen der Welt, ne? Harvard,

**[05:51]** Stanford, Kamplinsford, nein, das ist

**[05:54]** wäre leicht übertrieben, ne? Also,

**[05:56]** gehören sicher, also, wir gehören wohl

**[05:58]** zu den drei besten Hochschulen des

**[06:00]** Niederrheins, ne? Das kann man sagen.

**[06:02]** Ja, es gibt nur zwei, ne? Aber

**[06:05]** wir gehören dazu, ne? Also.

**[06:08]** Und wir nehmen ja auch nicht jeden, von

**[06:09]** daher können Sie auch stolz sein.

**[06:12]** Also, genau genommen nehmen wir im

**[06:13]** Moment jeden, weil wir keinen NC haben,

**[06:14]** ne? Aber nicht jeder schafft es, sich

**[06:16]** rechtzeitig zu bewerben oder nicht jeder

**[06:18]** findet den Weg, ne?

**[06:19]** Von daher, der Elite-Begriff ist immer

**[06:21]** dehnbar, Sie gehören auf jeden Fall

**[06:22]** dazu, ne?

**[06:23]** Also, da wäre Stanford.

**[06:25]** Und äh

**[06:27]** etwas weiter südlich, äh Santa Barbara,

**[06:30]** die Hochschule.

**[06:33]** University of California at Santa

**[06:35]** Barbara oder so ähnlich, die Abkürzung

**[06:36]** wäre dann UCSB.

**[06:38]** Und ähm dann gibt es noch Los Angeles.

**[06:44]** Weiß gar nicht, wie nah das jetzt an

**[06:45]** Mexiko ist oder so, aber, ne, ist auf

**[06:47]** jeden Fall alles hier an dieser Küste,

**[06:49]** also, an der sogenannten Westküste.

**[06:51]** University California at Los Angeles,

**[06:53]** UCLA, ne? UCLA.

**[06:56]** Diese drei Hochschulen wollte man

**[06:57]** verbinden. Man wollte auch so ein

**[06:59]** bisschen von der Küste auch weg und da

**[07:00]** gibt es ja hier

**[07:02]** Wüste und in der Wüste ist Utah.

**[07:06]** Und in Utah äh ist auch eine Hochschule.

**[07:10]** Und alle vier sind tatsächlich so, na

**[07:12]** ja, das Wort Elite kann man jetzt

**[07:13]** beliebig ausdehnen, aber es sind schon

**[07:15]** sehr bekannte Universitäten, also, ich

**[07:17]** meine, klar, Stanford ist ja so

**[07:18]** weltbekannt, ist eine ja privat äh

**[07:22]** äh letztlich verfasste Hochschule, die

**[07:24]** die anderen beiden sind staatlich, aber

**[07:26]** gehören auch noch, also, mindestens eine

**[07:27]** gehört zur Ivy League, ne? Also, auch

**[07:29]** noch zu den besten. Bei Utah ist der

**[07:31]** aktuelle Status gerade nicht klar, da

**[07:33]** war ich jetzt auch noch nie gewesen. Ich

**[07:34]** weiß nur, dass da sehr viele Mormonen

**[07:36]** sind und keiner Alkohol trinkt, ja.

**[07:38]** Okay, und das hat man dann, das war ich

**[07:40]** meiner

**[07:44]** anderen Farbe so verbunden.

**[07:49]** Das war sozusagen der Beginn des

**[07:50]** Internets. Genau genommen, ups, ja,

**[07:52]** genau genommen, der Beginn des ARPANET

**[07:54]** und das ist so ein Vorläufer des

**[07:56]** Internets, ne?

**[07:57]** Und ja, da steht es ja genau, wurde '83

**[07:59]** auch umgestellt auf das

**[08:00]** Internetprotokoll,

**[08:01]** äh aber erstmal war das die Idee.

**[08:04]** Und das war schon so ein bisschen

**[08:05]** revolutionär. Zum einen, wie gesagt,

**[08:07]** etwas teuer, deswegen ist gut, dass es

**[08:09]** Militär mal wieder mitfinanziert hat.

**[08:11]** Und dann gab es jetzt nicht wirklich

**[08:12]** Leitungen und Sie wissen, die USA ist

**[08:14]** groß, ne? Also, im Vergleich zu

**[08:16]** Deutschland äh riesig, ne? Und so eine

**[08:18]** Strecke, ne? Also, ja, ich will es

**[08:20]** lieber nicht schätzen oder so, ob das

**[08:22]** jetzt Berlin-Dresden wäre oder weiter,

**[08:24]** aber es ist schon eine ordentliche

**[08:25]** Strecke. Und ähm

**[08:28]** was man schon hatte,

**[08:30]** was hatte man denn wohl schon? Womit

**[08:31]** konnte man Computer vernetzen, ohne

**[08:33]** jetzt irgendwie 500 km zu baggern, weil

**[08:36]** das ist ja ein Jahrzehntes Projekt. Ja?

**[08:40]** Genau, man hatte Telefonleitungen. Äh,

**[08:42]** das war eine alte Technologie, aber die

**[08:44]** war schon ziemlich cool, ne? Ähm, da

**[08:46]** konnte man nämlich Leitungen schalten.

**[08:49]** Äh, man konnte äh man hatte viele

**[08:51]** Leitungen zwischen den Standorten, also,

**[08:53]** jedenfalls zwischen großen Standorten.

**[08:55]** Und diese Vermittlungstechnologie war äh

**[08:57]** ja schon paar Jahrzehnte alt, war

**[08:59]** zuverlässig. Und dann hat man sich

**[09:01]** einfach Telefonleitungen bedient, am

**[09:03]** Anfang mit 50 Bits pro Sekunde.

**[09:06]** Das würde heute noch nicht mal reichen,

**[09:08]** um sich Ping-Signale zuzusenden mit

**[09:09]** irgendwie Spaß. Aber ja, man muss ja mal

**[09:12]** irgendwie klein anfangen. Und es wurde

**[09:14]** natürlich dann auch irgendwann etwas

**[09:16]** mehr, ne?

**[09:18]** Genau, das ist auch bemerkenswert, also,

**[09:20]** weil Telefonie, also, jedenfalls damals,

**[09:22]** heute ist das ja alles digitalisiert,

**[09:24]** aber dann war erst das Internet da und

**[09:26]** später wurde Telefonie sozusagen

**[09:28]** umgestellt. Ähm, Telefonie, wie gesagt,

**[09:31]** mit geschalteten äh Leitungen und einer

**[09:34]** rein analogen Übertragung, ne? Also,

**[09:36]** damals, ne? Und das ich kann mich auch

**[09:38]** noch erinnern, also, wir hatten zufällig

**[09:39]** Verwandte in Amerika, ne? Als ich dann

**[09:42]** ja, als ich äh Grundschüler war, so in

**[09:44]** dem Alter, das war bei mir jetzt, als

**[09:45]** ich äh Ende der 70er, Anfang der 80er.

**[09:49]** Und dann hatte man telefoniert mit der

**[09:50]** Tante aus Amerika, also, nicht einfach

**[09:52]** so, das wurde vorher verabredet, weil

**[09:54]** ich Ich nicht, hat irgendwie sowas wie 5

**[09:56]** Mark die Minute gekostet oder noch mehr,

**[09:58]** also irre teuer.

**[09:59]** Besser ist, die Tante ruft an.

**[10:02]** Und

**[10:03]** ähm

**[10:04]** diese diese Leitung, das hörte man so

**[10:06]** richtig, das klang so ein bisschen wie

**[10:07]** so ein altes Mittelwellenradio oder so,

**[10:09]** oder Kurzwellenradio, also sehr

**[10:11]** verrauscht, und man hörte noch andere,

**[10:13]** ne, also die die Leitungen waren nah

**[10:15]** beieinander, die haben miteinander

**[10:16]** eingestrahlt. Das heißt, sie haben mit

**[10:18]** ihrer Tante in Amerika telefoniert und

**[10:21]** dabei noch so drei, vier, fünf andere

**[10:22]** Gespräche im Ohr gehabt, die also

**[10:24]** irgendwie physikalischen Nähe verlegt

**[10:26]** waren, also man hatte kein besonderes

**[10:28]** Gefühl von Vertraulichkeit dabei, ne,

**[10:31]** aber das war halt die Technik, aber

**[10:32]** andererseits war es cool. Und dadurch,

**[10:33]** dass es

**[10:35]** also in dem Moment physisch geschaltete

**[10:36]** analoge Leitungskette war, es gab keine

**[10:39]** Latenz, ne, ich meine klar, ein Signal

**[10:41]** so halb um die Erde braucht natürlich

**[10:42]** schon ein bisschen, aber also im

**[10:44]** Vergleich zu heute war die Latenz quasi

**[10:46]** null,

**[10:47]** weil das Signal so direkt rüber ging,

**[10:48]** ne, nicht erst in Pakete zerteilt wurde,

**[10:51]** worüber wir auch gleich sprechen.

**[10:53]** Genau. Also letztlich hat man jetzt hier

**[10:56]** 1, 2, 3, 4 Telefonleitungen und eine

**[10:59]** coole Idee schon dabei umgesetzt, das

**[11:01]** ist auch so eine der definierenden Ideen

**[11:03]** des ARPANET.

**[11:05]** Ähm wir haben jetzt zwei Strecken

**[11:07]** zwischen zwei Orten, ne, also wir können

**[11:09]** sagen im Uhrzeigersinn oder gegen

**[11:10]** Uhrzeigersinn äh Daten weiterleiten. Das

**[11:14]** heißt, wir haben hier eine gewisse

**[11:15]** Robustheit.

**[11:17]** Und das wollte man natürlich später

**[11:18]** weiter vermaschen, wie man sagt, ne,

**[11:20]** also weitere Querverbindungen auch zu zu

**[11:22]** mehr Städten. Da ist man auch recht

**[11:24]** schnell mal in die andere Küste

**[11:25]** gegangen, ne. Äh und

**[11:27]** das Prinzip eben aufrechterhalten. Es

**[11:29]** gibt nicht die eine Route zum Ziel, ne,

**[11:31]** sondern je nachdem, was gerade mal gut

**[11:33]** funktioniert, äh was nicht ausgefallen

**[11:35]** ist, wo es vielleicht auch wenig Stau

**[11:36]** gibt,

**[11:38]** die Strecke nimmt man, ne.

**[11:40]** Und damit ist das Ganze erhöht

**[11:42]** fehlertolerant, ne.

**[11:43]** Nicht gerade hochverfügbar oder so, ne,

**[11:45]** also heute hat man noch mal andere

**[11:47]** Ansprüche, aber wie gesagt, man hat ja

**[11:49]** mal erstmal klein anfangen wollen, ja.

**[11:52]** Da gibt's auch so dieses Gerücht, ne,

**[11:53]** das Internet wurde mal vom Militär

**[11:55]** gebaut, damit es auch nach dem

**[11:56]** Atombombenangriff noch funktioniert. Das

**[11:59]** ist falsch, also stark übertrieben

**[12:01]** könnte man auch sagen. Und was will man

**[12:03]** auch machen, wenn sie jetzt eine

**[12:04]** Atombombe auf Utah werfen, also

**[12:07]** ne.

**[12:07]** Aber ähm tatsächlich diese

**[12:09]** Ausfallsicherheit, ne, das ist ja schon

**[12:12]** auch wichtig für militärische Anwendung,

**[12:14]** aber auch für sonstige wissenschaftliche

**[12:15]** oder wirtschaftliche äh äh Anwendungen,

**[12:18]** die war von Anfang an mitgedacht und ähm

**[12:21]** weil hier schon Bestandteil, ne.

**[12:24]** Aber es ging nicht um Atomkriege,

**[12:27]** die hätten tatsächlich auch aufgrund

**[12:28]** dieser EMP-Blitze dabei

**[12:30]** sehr starke Auswirkungen auf

**[12:31]** Computertechnik, ich glaube, da machen

**[12:33]** sich keine Sorgen mehr um so ein paar

**[12:35]** Leiterbahnen, sondern

**[12:37]** um alles andere.

**[12:38]** Genau, also wie gesagt, das waren die

**[12:40]** ersten Dienste, E-Mail und

**[12:41]** Dateiübertragung.

**[12:44]** Und die

**[12:46]** wesentlich oder sagen wir mal eine

**[12:47]** wesentliche Idee, die das hier so

**[12:49]** möglich gemacht hatte, die jetzt

**[12:51]** sozusagen auch den Unterschied zur

**[12:53]** analogen Telefonnetz-

**[12:55]** Struktur hier wesentlich ausmacht, ähm

**[12:58]** das ist das sogenannte Packet Switching,

**[13:00]** ne, also das ist etwas, wenn wir heute

**[13:02]** über vernetzte Computer sprechen, ist

**[13:04]** das natürlich völlig bei uns in Fleisch

**[13:06]** und Blut übergegangen, dass wir Daten in

**[13:09]** Pakete zerlegen, auf eine Reise schicken

**[13:11]** und am Ende wieder zusammensetzen.

**[13:14]** Aber das war eben neu, ne, also auf den

**[13:16]** Gedanken muss man erstmal kommen. Den

**[13:18]** Spruch werden Sie noch öfters hören im

**[13:19]** Laufe des Studiums, ne, aber irgendeiner

**[13:22]** hatte mal so eine Idee und

**[13:24]** das mal publiziert und andere

**[13:25]** festgestellt, jo, so könnte man das

**[13:28]** machen. Und das ist eben

**[13:29]** Paketvermittlung, also im Englischen

**[13:31]** Packet Switching, und die die Geburt der

**[13:33]** Datenpakete. Sie sehen doch schon diese

**[13:36]** einfache Animation, ne, also drei Pakete

**[13:39]** von einem Absender zum Empfänger, ne,

**[13:42]** über verschiedene Vermittlungsstellen,

**[13:45]** also jetzt hier als als Nodes bezeichnet

**[13:48]** und ähm

**[13:50]** da könnte es auch mal zu verschiedenen

**[13:51]** Wegen kommen, ne, und dabei kann auch

**[13:54]** die Reihenfolge durcheinander gewirbelt

**[13:55]** werden, ne. Das passiert zwar selten,

**[13:58]** aber allein dadurch, dass es passieren

**[13:59]** kann, ne,

**[14:01]** muss ich das natürlich berücksichtigen,

**[14:02]** ne.

**[14:03]** Und ähm

**[14:05]** hier habe ich zwar jetzt eine höhere

**[14:06]** Latenz, der Begriff kommt gleich noch

**[14:08]** mal ganz direkt, ne,

**[14:10]** weil diese einzelnen Zwischenknoten

**[14:12]** natürlich das Paket auch aufnehmen und

**[14:14]** dann vielleicht erstmal schauen, ne,

**[14:16]** kann ich das direkt weitergeben oder ist

**[14:18]** da gerade Stau, ist die Leitung frei

**[14:20]** oder gestört oder so, ne. Das kostet

**[14:23]** natürlich alles Zeit, auch heute noch,

**[14:25]** ne, also es waren super schnelle,

**[14:26]** hochgezüchtete Komponenten, ne, die

**[14:29]** können Entscheidungen in Nanosekunden

**[14:31]** treffen und Pakete in Millisekunden auch

**[14:33]** auf die Leitung legen, aber das addiert

**[14:35]** sich natürlich, ne.

**[14:37]** Und ja, da war die analoge Leitung

**[14:39]** sozusagen unschlagbar, aber jetzt sehen

**[14:42]** Sie, kann ich Pakete übertragen, hier

**[14:45]** muss ich zwar jetzt vielleicht vier

**[14:46]** Telefonleitungen reservieren, aber auch

**[14:49]** nur diese vier, ne. Muss aber nicht

**[14:51]** jedes Mal, wenn einer sagt, oh, ich

**[14:52]** schick mal eine E-Mail an den Kollegen

**[14:54]** in Utah, in dem Moment wieder eine neue

**[14:56]** Leitung reservieren oder so, bis diese

**[14:58]** Übertragung durch ist, ne. Hätte man

**[15:00]** vielleicht bei Hunderten von

**[15:01]** Mitarbeitern dann plötzlich auch, ne, zu

**[15:03]** Peakzeiten vielleicht plötzlich mehrere

**[15:05]** Dutzend Leitungen reserviert. Nein,

**[15:07]** nein, es sind wirklich immer nur diese

**[15:08]** vier Leitungen, ne, also bei dieser

**[15:11]** einfachen Grafik jetzt. Und der Rest

**[15:13]** wird eben verwaltet, ne.

**[15:15]** Also mehr Verwaltungsaufwand, ich habe

**[15:17]** Warteschlangen, ich habe Latenzen, aber

**[15:20]** ich habe eben die stabile Möglichkeit,

**[15:21]** Daten zu übertragen, vielleicht nicht so

**[15:23]** völlig synchron, ne, also das kann halt

**[15:26]** so ein bisschen dauern, da muss man mal

**[15:27]** gucken, was was ein bisschen dauern

**[15:28]** heißt und ob das bei der Anwendung noch

**[15:30]** passt.

**[15:31]** Bei einer interaktiven Anwendung ist

**[15:33]** natürlich irgendwann auch Schluss, ne,

**[15:35]** Sie wollen ja nicht einen Tastendruck

**[15:36]** machen und eine Minute warten, bis Sie

**[15:38]** ein Ergebnis sehen, ne.

**[15:39]** Obwohl so viele Telekom-Kunden kennen

**[15:41]** das vielleicht, ne.

**[15:43]** Okay, also diese Datenpakete werden

**[15:44]** gesandt und da sehen Sie, was die so

**[15:46]** ganz allgemein ausmachen, ne, die

**[15:48]** brauchen Adressen, ne, also von A nach

**[15:51]** B, das heißt, der Empfänger muss

**[15:53]** irgendwie vom Absender bezeichnet werden

**[15:56]** und ähm da man regelmäßig ja auch

**[15:58]** Antworten ermöglicht oder erwartet, wie

**[16:01]** sei es nur eine Bestätigung, hat man

**[16:03]** eben eine Absenderadresse und eine

**[16:04]** Empfängeradresse oder Quell- und

**[16:05]** Zieladresse sagt man auch, ne.

**[16:07]** Und ähm na ja, ansonsten die eigentliche

**[16:10]** Übermittlung, die Länge wird vielleicht

**[16:11]** vorangeschickt, ne, dass der Empfänger

**[16:13]** sich so ein bisschen vorbereiten kann,

**[16:16]** er will das Datenpaket ja vielleicht

**[16:17]** irgendwie so bitweise lesen und dann hat

**[16:19]** er erstmal die Länge und weiß noch, was

**[16:20]** kommt, ne.

**[16:21]** Sie merken, so ein paar technische

**[16:22]** Details braucht man.

**[16:24]** Ja, man braucht eine Nummer, das zeigt

**[16:25]** ja schon diese einfache Grafik, weil

**[16:27]** ohne Nummer können Sie es nicht mehr in

**[16:28]** der richtigen Reihenfolge

**[16:29]** zusammensetzen, ne.

**[16:31]** Also in gewisser Weise ist das das

**[16:32]** Minimum.

**[16:34]** Die verschiedenen Protokolle, die

**[16:36]** paketorientierte Vermittlung

**[16:37]** unterstützen, ähm haben dann vielleicht

**[16:39]** noch weitere Felder, ne, z.B. um Staus

**[16:42]** leichter aufzulösen, ne, oder um Dienste

**[16:44]** zu unterscheiden, das kommt noch, ne,

**[16:46]** deswegen, Sie merken, es ist so

**[16:47]** schrittweise. Wir wollen erstmal die

**[16:49]** Grundideen vermitteln, ne, und das ist

**[16:51]** eben die Grundidee Paketvermittlung, ne.

**[16:54]** Eigenständige Einheiten von

**[16:55]** Datenpaketen,

**[16:57]** ne, also eine coole Idee, aber es hat

**[16:59]** natürlich, wie wir dann so sagen,

**[17:00]** ingenieurwissenschaftlich so einen

**[17:01]** Rattenschwanz an Folgeproblemen, was

**[17:03]** ist, wie groß kann so ein Paket sein,

**[17:05]** ne, ich habe schon gesagt, bitweise

**[17:06]** okay, aber

**[17:07]** mit 10 Bits, 100 Bits oder ein Kilobyte

**[17:10]** oder mehr, ne, und

**[17:12]** da muss man sich dann irgendwie drauf

**[17:13]** einigen, weil es bringt ja nichts, wenn

**[17:15]** eine Node mehr kann als eine andere

**[17:18]** und das Paket dann verlustig geht,

**[17:21]** und dieses Netz wuchs, weil es war ein

**[17:24]** voller Erfolg, also jedenfalls für die

**[17:26]** Anwender. Die Anwenderinnen und Anwender

**[17:28]** waren letztlich Wissenschaftler, also

**[17:31]** Forscher, im weiteren Sinne auch

**[17:32]** Militärs, ne, aber das Militär hat hier

**[17:35]** eben dieses Netz für die Hochschulen,

**[17:37]** mit den Hochschulen entwickelt, ne. Und

**[17:40]** also '69 sozusagen die Geburtsstunde

**[17:42]** ARPANET, ne, und ein paar Jahre später

**[17:45]** wurde auch das Internetprotokoll, also

**[17:47]** das kurz IP und zusammen mit TCP, das

**[17:50]** kommt noch im Detail, ne, nennen wir das

**[17:52]** auch TCP/IP-Protokoll.

**[17:54]** Das ARPANET wurde aber noch nicht sofort

**[17:56]** umgestellt, wie schon gesagt, ne.

**[17:58]** Aber da waren erstmal so wesentliche

**[17:59]** Ideen.

**[18:01]** Was auch in die Zeit fällt, ist eben äh

**[18:04]** die Programmiersprache C und

**[18:09]** noch fortlebt in Linux und äh man kann

**[18:12]** sagen, heute auch die Basis der

**[18:13]** Serversysteme im Internet darstellt,

**[18:15]** also auch in der Hinsicht ein voller

**[18:17]** Erfolg, ne. Und C als Programmiersprache

**[18:20]** hat es eben ermöglicht, dass dieses

**[18:22]** UNIX-System auf ja verschiedene Hardware

**[18:25]** portiert werden konnte.

**[18:27]** Und diese Kommunikation dessen, was wir

**[18:29]** heute Internet nennen, also

**[18:31]** das wurde eben auch in Software

**[18:32]** gegossen, konnte man dadurch sehr gut

**[18:34]** auf andere Systeme übertragen, sozusagen

**[18:36]** mal auf dem anderen System kompilieren,

**[18:38]** ein bisschen anpassen, dann lief hier

**[18:40]** UNIX und da UNIX und

**[18:42]** ja, die konnten miteinander sprechen.

**[18:44]** Das erleichtert so eine Entwicklung

**[18:46]** natürlich ungemein, ne, weil natürlich

**[18:48]** hat jeder Hersteller, es gab so große

**[18:50]** Hersteller wie IBM oder Digital oder

**[18:52]** andere, die haben vielleicht eine Idee,

**[18:54]** wie man ein Computernetz macht und sagt,

**[18:56]** ja, wir bauen euch das, ne, dann haben

**[18:57]** wir überall IBM-Geräte und IBM-Leitungen

**[18:59]** und IBM-Modems und so. Die hätten das

**[19:02]** vielleicht auch hinbekommen, wenn man

**[19:03]** denen sagt, ne, kriegst du irgendwie

**[19:05]** eine Milliarde Dollar oder so, äh macht

**[19:07]** das mal bitte für die Regierung, aber

**[19:09]** dann, ne, dann haben sie so eine Art

**[19:11]** Vendor Lock-in und sie sind auch nur so

**[19:12]** gut, wie IBM es halt hinkriegt, ne.

**[19:15]** Und hier war die Struktur von Anfang an

**[19:17]** eben anders, was auch Teil der

**[19:19]** Erfolgsgeschichte des Internets ist, ne,

**[19:22]** also ähm ja, es waren eben ganz

**[19:25]** verschiedene Systeme und

**[19:26]** zusammengehalten wurden sie eben vor

**[19:28]** allem von ähnlichen oder gleichen

**[19:30]** Betriebssystemen und

**[19:31]** Programmierumgebungen.

**[19:34]** Ja, TCP/IP-Protokoll, wie gesagt, und da

**[19:36]** sehen Sie diese langsame Entwicklung,

**[19:38]** also '81, ne, also 12 Jahre, nachdem das

**[19:42]** mal der Grundstein gelegt wurde, ähm mit

**[19:45]** diesen vier vernetzten Hochschulstätten

**[19:48]** oder oder Hochschulen, äh gab es erst

**[19:50]** 200, ca. 200 Rechner in dem Arpanet,

**[19:54]** also in 12 Jahren 200 Rechner, das ist

**[19:56]** jetzt nicht so beeindruckend.

**[19:58]** Also, was ich Netzwerkadmin heute, der

**[19:59]** schließt an einem Tag vielleicht 200

**[20:01]** Rechner an, ne, wenn er da irgend was im

**[20:02]** Gebäude bezieht oder so. Ne, und ja, das

**[20:06]** hat so ein bisschen gedauert, aber

**[20:07]** bedenken Sie eben auch, diese Rechner

**[20:10]** waren große, fette Rechner.

**[20:13]** Dann auch vielen Terminals

**[20:14]** angeschlossen, der Begriff kommt auch

**[20:16]** gleich noch mal, ne, und

**[20:18]** die waren auch teuer und wertvoll und

**[20:20]** wurden sowieso von vielen Personen

**[20:21]** gewartet, sozusagen rund um die Uhr, ne,

**[20:24]** und das war deswegen so eine andere

**[20:26]** Hausnummer, ne. Heute ist ja quasi jeder

**[20:29]** Schalter am Internet, jeder Fernseher,

**[20:31]** jedes Mobiltelefon, ne. Und damals

**[20:33]** natürlich noch nicht, also, es gab ja

**[20:35]** noch keine digitalen Fernseher oder

**[20:37]** Mobiltelefone, ja.

**[20:39]** Okay, dann ging das weiter, es gab

**[20:40]** Computer, Supercomputer, auch die wurden

**[20:42]** dann vernetzt, ne, dann macht es

**[20:43]** irgendwie Sinn, dann kann man Daten

**[20:45]** vielleicht austauschen von einem

**[20:46]** Supercomputer zum anderen, der irgendwas

**[20:47]** besser kann, der eine kann vielleicht

**[20:49]** besser integrieren und der andere

**[20:50]** Floating Point oder so, ne.

**[20:52]** Und dann merkte man, jetzt wuchs es doch

**[20:54]** ein bisschen, 400.000 Rechner Anfang der

**[20:56]** 90er. Und diese Explosion setzte

**[20:59]** letztlich ja ein mit der Erfindung des

**[21:01]** WWW, also World Wide Web, das, was Sie

**[21:04]** mit dem Browser machen, ist das WWW.

**[21:07]** Und das brachte ja letztlich das

**[21:08]** Internet zum normalen Menschen. Weil

**[21:10]** auch hier gilt, wir hatten das auch

**[21:12]** schon bei der Hardware-Entwicklung

**[21:13]** gesehen, bis dahin haben eigentlich nur

**[21:16]** Ingenieure und Informatiker das Internet

**[21:18]** benutzt, ne. Vielleicht noch Physiker,

**[21:20]** Mathematiker und so weiter, aber

**[21:21]** eben schon Spezialisten und praktisch

**[21:23]** auch nur Forscher, das merkte man auch

**[21:25]** so an der Grundstruktur, ne, also alle

**[21:27]** hatten dann so eine öffentliche Adresse,

**[21:29]** also als dann IP eingeführt wurde und

**[21:31]** jeder konnte mit jedem reden. Sicherheit

**[21:33]** war noch überhaupt kein Thema, warum

**[21:35]** sollte ein Forscher den anderen ärgern,

**[21:36]** man arbeitet doch sowieso zusammen, ne.

**[21:40]** Und so wurde das völlig offen und aus

**[21:42]** heutiger Sicht fast ein bisschen naiv

**[21:44]** entwickelt und zusammengeschaltet.

**[21:46]** Und jetzt plötzlich wurde es

**[21:48]** kommerzialisiert, ganz normale Menschen

**[21:51]** wollten eben auch ins Internet, fanden

**[21:52]** das irgendwie schön, da Informationen

**[21:54]** abzurufen, Suchmaschinen zu bedienen,

**[21:56]** ne. Und

**[21:58]** dann wurde diese Struktur natürlich auch

**[21:59]** sehr stark belastet.

**[22:01]** Die war erstmal nicht so dafür gedacht,

**[22:03]** dass da gleich Millionen Menschen

**[22:04]** mitmachen. Aber ging dann fix, also 95

**[22:06]** dann 6 Millionen Rechner vernetzt. Und

**[22:09]** heute kann man das nicht mehr so richtig

**[22:10]** zählen, weil die Struktur auch so

**[22:12]** ziemlich verwuchert ist. Die Adressen

**[22:14]** sind auch knapp geworden, deswegen ist

**[22:16]** da viele so private Bereiche, das ist so

**[22:18]** ein Fachbegriff.

**[22:19]** Noch begibt, ne, aber ist auf jeden Fall

**[22:21]** über eine Milliarde.

**[22:23]** Und im Prinzip ist jeder Mensch, der

**[22:26]** jetzt

**[22:27]** Land ist, ne, was gewisse

**[22:29]** Entwicklungsmöglichkeiten bietet, ne,

**[22:30]** also Strom, Wasser, Ausbildung und eben

**[22:33]** Computertechnik,

**[22:34]** ist jeder Mensch dann online, also acht

**[22:38]** von zehn, wie auch immer, es gibt ja

**[22:39]** immer welche, die sind noch zu jung oder

**[22:41]** zu alt oder kriegen es einfach nicht

**[22:43]** gebacken, ne, aber ansonsten in den

**[22:45]** entwickelten Ländern sind wir sozusagen

**[22:47]** alle online, ne.

**[22:48]** Und das stammt immer aus dieser Zeit,

**[22:50]** hier, also die Ausdehnung 1974 sehen

**[22:52]** Sie, ne, also da ist auch die andere

**[22:53]** Küste erschlossen. Und aber es sind vor

**[22:57]** allem diese Küstenstreifen, aber bei

**[22:59]** aller Vorsicht der Vereinfachung,

**[23:00]** Amerika besteht auch vor allem aus

**[23:02]** Küstenstreifen und Texas, ne, der Rest

**[23:05]** ist so ein bisschen vernachlässigbar.

**[23:07]** Sorry für alle, die jetzt aus

**[23:08]** irgendwelchen Flyover States vielleicht

**[23:10]** kommen oder da

**[23:12]** Verwandte haben, aber so nennen das

**[23:14]** tatsächlich Amerikaner, die Flyover

**[23:15]** States, ne, wo man nur drüber fliegt,

**[23:17]** wenn man an die andere Küste möchte.

**[23:20]** Ist, glaube ich, ein bisschen

**[23:20]** despektierlich.

**[23:23]** Muss ich aufpassen, wenn ich mal einen

**[23:24]** Vortrag in den USA halte, darf ich das,

**[23:25]** glaube ich, nicht so sagen, ja.

**[23:27]** Gut, die Begriffe hatte ich schon

**[23:29]** teilweise genannt,

**[23:30]** es gibt hier zwei Arten von

**[23:32]** Geschwindigkeiten.

**[23:34]** Und die muss man auch bitte

**[23:35]** auseinanderhalten,

**[23:37]** Sie hören das ja manchmal von von

**[23:38]** Nachbarn oder Kollegen oder so, die

**[23:40]** sagen, das Netz ist langsam, ne.

**[23:43]** Und

**[23:44]** damit ist meistens eins von diesen

**[23:46]** beiden gemeint.

**[23:48]** Manchmal ist auch nur Netflix langsam

**[23:50]** oder der Gameserver oder so, ne, aber

**[23:53]** also wir sprechen von Latenz,

**[23:56]** das ist sozusagen die Zeit, die ein

**[23:58]** Datenpaket braucht vom Empfänger, vom

**[24:02]** Absender zum Empfänger, so rum, ne.

**[24:05]** Man misst meistens auch diese Round Trip

**[24:06]** Time, also hin und zurück, ne,

**[24:08]** um da so einen festen Wert zu haben, ne.

**[24:11]** Und

**[24:12]** je mehr Vermittlungsstellen Sie haben,

**[24:14]** je langsamer die sind, ne, oder je mehr

**[24:17]** Staualgorithmen da zwischendurch laufen

**[24:20]** müssen, ne, weil irgendwas vielleicht

**[24:21]** verstopft ist oder nicht prioritär

**[24:23]** übermittelt werden kann, desto höher die

**[24:25]** Latenz.

**[24:28]** Wird eben oft verwechselt mit dem

**[24:29]** Durchsatz, ne, also klar, bei

**[24:31]** Computerbild steht da nur

**[24:32]** Internetgeschwindigkeit oder so, ne,

**[24:34]** damit meinen die meistens Durchsatz, ne.

**[24:37]** Wobei die Gamer eigentlich mehr auf

**[24:40]** Latenz aus sind, ne. Das korreliert so

**[24:42]** ein bisschen, ne, deswegen ist

**[24:44]** vielleicht auch nicht schlimm, wenn man

**[24:45]** es mal verwechselt, ne, aber Durchsatz

**[24:47]** ist sozusagen das, was pro Zeiteinheit

**[24:49]** rüber geht. Und dann jetzt hier wieder

**[24:51]** die nächste Besonderheit, wir hatten ja

**[24:53]** schon über Bits und Bytes gesprochen und

**[24:54]** über Zehner- und über Zweierpotenzen und

**[24:57]** diese Problematik, dass wir auf

**[24:58]** Zweierpotenzen meinen und Zehnerpotenzen

**[25:00]** sagen.

**[25:01]** Um dem noch mal eine Komplexität

**[25:03]** hinzuzufügen,

**[25:05]** bei Computernetzen sprechen wir immer

**[25:08]** von Zehnerpotenzen und meinen auch

**[25:09]** Zehnerpotenzen, ne, also Kilobits sind

**[25:12]** dort bitte 1000 Bits, ne.

**[25:15]** Wie ein Physiker es auch so gewollt

**[25:17]** hätte, also 1000 Bits pro Sekunde, ne,

**[25:19]** oder eine Million Bits pro Sekunde, das

**[25:21]** wäre ein Megabit, ne, also.

**[25:23]** Das ist damit Durchsatz gemeint, was ich

**[25:25]** also pro Zeiteinheit übertragen kann.

**[25:28]** Und

**[25:30]** um das plastisch darzustellen, ne, Sie

**[25:32]** können ja z.B. eine Festplatte auch mit

**[25:33]** dem Auto transportieren, ne, dann haben

**[25:36]** Sie eine extrem hohe Latenz, vielleicht

**[25:38]** eine Stunde oder so, bis Sie da

**[25:39]** angekommen sind. Aber wenn Sie einen

**[25:41]** Kofferraum voller Festplatten haben,

**[25:42]** können Sie da durchaus 100 Terabyte oder

**[25:44]** so reintun.

**[25:45]** Sowas passiert auch z.B. wenn

**[25:49]** wenn ein Rechenzentrum platzt ist oder

**[25:50]** ein Serverraum platzt ist und Sie müssen

**[25:52]** ein Backup transferieren,

**[25:55]** dann kann es sein, dass der Durchsatz

**[25:56]** nicht hoch genug ist, dort vielleicht

**[25:58]** eine Woche, wenn Sie das so ein bisschen

**[25:59]** ausrechnen, dann ist es besser, Sie

**[26:01]** sagen, ne, lieber Praktikant, heute

**[26:04]** darfst du mal Firmenwagen fahren, ne,

**[26:06]** pack mal den Kofferraum voller

**[26:07]** Festplatten und bring die mal zum

**[26:09]** Rechenzentrum oder so oder hol die vom

**[26:10]** Rechenzentrum, wir brauchen das Backup,

**[26:12]** ne.

**[26:13]** Das ist kein Witz, das kommt immer

**[26:15]** wieder vor, also jedenfalls in diesen

**[26:17]** Katastrophenszenarien bzw. auch wenn man

**[26:19]** mal einen Umzug hat,

**[26:20]** von von Räumen oder einen Fehler gemacht

**[26:22]** hat oder so,

**[26:24]** dann kann man das so übertragen, also

**[26:25]** das wäre maximale Latenz, aber ein ganz

**[26:27]** ordentlicher Durchsatz, ja.

**[26:30]** Und ansonsten sehen Sie jetzt hier so

**[26:32]** typische Durchsätze von gewissen

**[26:35]** Standards, ne, also dieses

**[26:36]** Funkuhrsignal,

**[26:37]** ne, also wenn hier eine Batterie drin

**[26:39]** wäre oder eine geladene Batterie drin

**[26:41]** wäre, würde diese Uhr z.B. ein

**[26:43]** Funkuhrsignal empfangen und sich dann

**[26:45]** stellen. Und

**[26:48]** das ist ein

**[26:49]** altes Protokoll, man braucht jetzt auch

**[26:51]** nicht so viel Durchsatz, dort wird

**[26:53]** tatsächlich mit einem Bit pro Sekunde

**[26:55]** gearbeitet, ne, und dieses DCF77-Signal,

**[26:59]** ne, und damit funktionieren diese

**[27:01]** Funkuhren weltweit, ne. Und da braucht

**[27:03]** es so eine Minute, bis so ein

**[27:05]** nennen wir das ruhig mal Datenpaket

**[27:07]** übertragen ist. Und wenn Sie Pech haben,

**[27:10]** sind Sie natürlich gerade so am am

**[27:12]** Anfang dieser Minute schon gewesen, als

**[27:13]** Sie die Uhr einschalten, also im Maximum

**[27:16]** 2 Minuten bei einer perfekten

**[27:18]** Übertragung. Na ja, und da die auch

**[27:20]** nicht immer perfekt ist, kann es schon

**[27:21]** mal ein paar Minuten dauern,

**[27:23]** bis sich so eine Funkuhr wieder gestellt

**[27:24]** hat, ja.

**[27:25]** Also das ist ein Beispiel für was sehr

**[27:27]** langsames, ein Bit pro Sekunde, ne.

**[27:30]** Ne, oder diese sehr alten und kleinen

**[27:32]** und energieschwachen Sonden, die wir so

**[27:34]** in den Weltraum schießen, ne.

**[27:35]** Klar, die brauchen jetzt, da sitzt ja

**[27:38]** keiner drin, der im Internet surft oder

**[27:39]** so, es geht da mehr so Steuersignale

**[27:41]** bzw. die muss da vielleicht mal ein Foto

**[27:44]** oder ein paar Messwerte zurückübertragen

**[27:47]** und da hat man Zweifel Zeit und da sehen

**[27:48]** Sie, da geht es auch um Bits pro

**[27:50]** Sekunde, ne. Je älter die Sonde, desto

**[27:52]** weniger natürlich, ne.

**[27:54]** Die Mobilfunkstandards, die Sie so

**[27:55]** kennen, weiß nicht, wie es hier so am

**[27:57]** Niederrhein ist, aber die meisten haben

**[28:00]** wohl LTE und die anderen haben halt eine

**[28:02]** schwere Jugend, ne,

**[28:04]** haben vielleicht weder Glasfaser noch

**[28:05]** LTE und

**[28:07]** seien Sie froh, dass Sie Strom haben,

**[28:09]** ne,

**[28:09]** wenn Sie mal ein weiter nach

**[28:10]** Niedersachsen fahren, würde ich dafür

**[28:11]** nichts garantieren, also da ist es schon

**[28:14]** ein bisschen schlechter, ne.

**[28:15]** Und das ist dieses 2G, 3G, 4G oder eben

**[28:18]** GSM, Edge UMTS

**[28:21]** und so weiter, Sie kennen diese

**[28:22]** Abkürzungen. Und da sehen Sie so

**[28:25]** typische Durchschnittswerte oder oder

**[28:27]** Standardwerte, die mal spezifiziert

**[28:29]** worden sind, ne.

**[28:31]** Bluetooth, ne, das, was Sie vielleicht

**[28:32]** im Ohr haben, wenn Sie Kopfhörer

**[28:34]** anschließen oder wo Sie Ihr Handy

**[28:36]** koppeln mit irgendwas anderem im Auto

**[28:38]** oder so, Haustechnik,

**[28:40]** ne, das ist also auch, ja, schon ganz

**[28:43]** ordentlich die Datenübertragung,

**[28:45]** deswegen kann man damit auch tatsächlich

**[28:47]** Audio telefonieren

**[28:49]** und so weiter, ne, LTE, WLAN, Zigbee,

**[28:52]** Zigbee zur Hausvernetzung, ne, so z.B.

**[28:53]** diese Lichtschalter oder diese Lampen,

**[28:56]** die man ja heutzutage kennt, ja.

**[28:58]** Also das sind so typische Werte und

**[29:01]** diese Durchsätze unterscheiden sich also

**[29:03]** sehr stark. Also es kommen sowohl Bit

**[29:05]** pro Sekunde, Kilobit vor, bis hin zu

**[29:07]** Terabit pro Sekunde,

**[29:10]** z.B. für Glasfaserstrecken.

**[29:12]** Genau, Round Trip Time ist, wie gesagt,

**[29:14]** der Ping, ist gewisserweise unabhängig

**[29:16]** davon, also leicht korreliert bei den

**[29:18]** typischen Providern. Wer kennt denn so

**[29:20]** seinen Ping? Gibt es hier so Gamer?

**[29:23]** Wer hat einen Ping von unter 20?

**[29:26]** Aha, wer hat einen Ping von unter 15?

**[29:30]** Okay. So, wer schafft einen Ping von

**[29:32]** ungefähr 10?

**[29:35]** Ah, wird schon dünner, ja.

**[29:37]** Unter 10, also kleiner 10?

**[29:40]** Auch noch, ja, was für einen Ping haben

**[29:41]** Sie denn?

**[29:43]** Ja?

**[29:45]** 3 Millisekunden?

**[29:47]** Nicht schlecht, ja, Sind Sie irgendwie

**[29:48]** halb semiprofessioneller Gamer oder

**[29:50]** wohnen Sie im Rechenzentrum oder

**[29:53]** schon guter Wert. Ist das normales

**[29:54]** Telekom DSL oder Glasfaser oder

**[29:56]** Glasfaser. Mhm, okay, habt ihr auch

**[29:59]** Glasfaser, aber ich glaube, so tolle

**[30:00]** Werte haben wir nicht, ne? Also, ich

**[30:02]** spiele jetzt aber nicht so oft, ich

**[30:03]** wüsste es gar nicht, mit welchem

**[30:05]** Gameserver das man üblicherweise misst,

**[30:06]** ne? Aber genau, das interessiert

**[30:08]** natürlich die Gamer, ne, weil sie

**[30:10]** drücken auf den Knopf und ein anderer

**[30:12]** kriegt einen Headshot, ne? Und da kommt

**[30:14]** es vielleicht auch bei auch

**[30:15]** Sekundenbruchteile an, ne? Und äh ja,

**[30:19]** der Durchsatz ist da fast zweitrangig,

**[30:22]** ne, sondern die die Reaktionszeit der

**[30:24]** Technik dahinter ist dann wichtig.

**[30:27]** Wenn Sie nur E-Mails übertragen oder so,

**[30:29]** dann ist in der Durchs Sie

**[30:30]** Entschuldigung, Latenz, falls ich eben

**[30:32]** versprochen hatte. Also, beim Gamer ist

**[30:33]** nur die Latenz wichtig.

**[30:35]** Bei der E-Mail ist geht es überhaupt

**[30:37]** nicht um Latenz, ne? Da interessiert Sie

**[30:39]** nur der Durchsatz.

**[30:43]** Gut.

**[30:45]** Jetzt wieder äh in die Historie, aber

**[30:47]** Achtung, das ist wieder so ein Thema,

**[30:48]** was nicht nur historisch ist, sondern

**[30:50]** was wir bis heute auch verwenden. Wir

**[30:52]** verwenden nur diese Geräte nicht mehr.

**[30:53]** Also, was Sie da sehen, sind weder alte

**[30:55]** Computer noch alte Fernseher, sondern

**[30:58]** sogenannte Terminals, ne? Also, Sie

**[31:00]** können sich vorstellen, diese großen,

**[31:02]** wertvollen Computer, die so große

**[31:04]** Firmen, aber insbesondere eben Unis

**[31:05]** hatten, also Mainframe genannt, also der

**[31:08]** Hauptanwendungskomputer,

**[31:10]** der das Haupt das Elektronengehirn

**[31:13]** irgendwo zentraler Stelle, also, ich

**[31:14]** Begriffe wurden damals verwendet, ne?

**[31:17]** Das hatte also ganz viele Anschlüsse,

**[31:19]** optimalerweise,

**[31:20]** äh und äh da wurden solche Terminals

**[31:23]** angeschlossen. Letztlich eine

**[31:25]** Ferntastatur mit so einem Monitor. Und

**[31:29]** die Grundidee, so waren auch die ersten

**[31:31]** Geräte, da wurden also ASCII-Zeichen

**[31:33]** übertragen, ne? Ich habe getippt, da

**[31:35]** wurden ASCII-Zeichen zum Mainframe

**[31:36]** getragen. Und die Mainframe hat

**[31:39]** geantwortet, z.B. den Inhalt eines

**[31:41]** Verzeichnisses ausgegeben, waren dann

**[31:43]** auch ASCII-Zeichen,

**[31:44]** wenn man sich jetzt beschränkt auf so

**[31:45]** einen Zeichensatz. Und das wurde mir

**[31:47]** hier auf diesem Sichtgerät, das ist so

**[31:49]** ein so ein Synonym für Terminal, dann

**[31:51]** entsprechend angezeigt, ne? Also, das

**[31:53]** Terminal dient dazu, Informationen

**[31:55]** anzuzeigen und eben so Tastaturanschläge

**[31:58]** zu übertragen, ne? Und so konnten eben

**[32:00]** viele Anwenderinnen mit einem Computer,

**[32:04]** mit einem sehr teuren Computer,

**[32:06]** arbeiten, ne?

**[32:08]** Das habe ich schon nicht mehr erlebt,

**[32:09]** also, das ist jetzt eine eine alte

**[32:10]** Technik. Das heißt, doch ein bisschen

**[32:11]** noch äh ich hatte ein Auslandssemester

**[32:13]** gemacht, äh 96, genau, äh in England,

**[32:17]** und da war ich auch in so einem

**[32:18]** Wohnheim, also, man hat mal auf dem

**[32:20]** Campus diese Wohnheime gehabt, das ist

**[32:22]** dort noch deutlich üblicher als hier.

**[32:24]** Und die hatten noch äh in so einem

**[32:26]** Zimmer, wo man äh sich traf, ne, war da

**[32:28]** so eine kleine Bibliothek, Terminals,

**[32:30]** und da konnte man sogar noch mit dem

**[32:31]** Rechner sich verbinden und E-Mails

**[32:33]** lesen. Waren aber schon antiquiert. Ich

**[32:35]** habe die eigentlich nur benutzt, weil es

**[32:36]** irgendwie cool ist. Das ist dann so wie

**[32:38]** als wenn man Oldtimer fährt oder so,

**[32:40]** einfach mal gucken, ob man es kann, ne?

**[32:42]** Der konnte auch wirklich äh nur Text und

**[32:45]** so bei Steuerzeichen hat schon gehaper,

**[32:47]** ne, aber so hatte ich noch mal die

**[32:49]** Erfahrung gehabt und konnte meine

**[32:50]** E-Mails im Wohnheim, ansonsten musste

**[32:52]** man so einen zentralen Ort, wir hatten

**[32:54]** noch kein WLAN,

**[32:55]** äh direkt lesen, ne? Und musste da nicht

**[32:57]** 200 m weitergehen ins eigentliche

**[33:00]** Zentrum dafür, ne? Genau. Super einfach,

**[33:03]** also, das heißt, die hatten vielleicht

**[33:05]** hat die schon eine CPU, aber ähm die

**[33:07]** diente wirklich nur dazu, letztlich

**[33:09]** diesen diesen Bildschirmaufbau

**[33:11]** darzustellen, die Tastenanschläge zu

**[33:12]** verwalten. Also, sie hatten keine

**[33:14]** nennenswerte Rechenleistung. Das geschah

**[33:17]** immer zentral, ne?

**[33:19]** Und ähm ja, in Firmen ähnlich, dann

**[33:21]** hatte man eben so Terminals am

**[33:23]** Arbeitsplatz und diese Verbindungskabel,

**[33:26]** die konnten relativ lang sein, ne? Also,

**[33:28]** so konnte man auch so einen größeren

**[33:30]** Campus über Terminals eben vernetzen,

**[33:33]** aber es war eben keine Vernetzung von

**[33:35]** Computern, sondern letztlich eine

**[33:36]** Vernetzung von diesen Sichtgeräten mit

**[33:38]** dem Computer, sodass nicht alle alle

**[33:41]** Menschen an einem Ort sein mussten, ne?

**[33:43]** Aber es war nicht gedacht, das jetzt

**[33:45]** stadtweit zu verlegen, ähm

**[33:47]** wäre vielleicht technisch denkbar

**[33:49]** gewesen, das Signal soweit zu

**[33:50]** verstärken, aber ähm ist jetzt hier

**[33:52]** nicht der äh Anwendungsfall, jedenfalls

**[33:55]** nicht der, der sich durchgesetzt hat,

**[33:56]** falls es mal jemand probiert hat, ne?

**[33:58]** Die Daten wurden also bitweise

**[34:00]** übertragen, eine serielle Übertragung,

**[34:02]** ne? Da gibt es auch gewisse Standards,

**[34:04]** die man sogar auch bis heute verwendet,

**[34:05]** ne, wie so RS232, aber ja, ist also bis

**[34:08]** heute verwendet, weil es leicht

**[34:09]** übertrieben. Bis heute kennt, sagen wir

**[34:11]** mal, ne?

**[34:13]** Was hier aber eine Rolle spielt, was bis

**[34:15]** heute geht, ist eben ähm

**[34:17]** äh ja, die die Möglichkeit, mit einem

**[34:19]** Rechner in der Ferne zu arbeiten, das

**[34:22]** war schon als Server-Admin, wenn man

**[34:23]** sich irgendwo einloggen, Befehle

**[34:25]** eingeben, und sich Datenbank neu

**[34:26]** starten, Backup auslösen, nach Fehlern

**[34:28]** schauen oder so. Ähm heute gibt es zwar

**[34:31]** keine Terminals mehr, aber immer noch

**[34:33]** diese Notwendigkeit, mal eben mit einem

**[34:35]** Rechner zu arbeiten, äh der weiter weg

**[34:38]** ist, ne? Also, heute vielleicht dann

**[34:39]** auch kilometerweit weg oder sogar auf

**[34:41]** dem anderen Kontinent, ne?

**[34:43]** Und auch wenn dieser Rechner keine

**[34:45]** Terminalanschlüsse mehr hat und Sie als

**[34:48]** als Admin, um mal dem Beispiel zu

**[34:49]** bleiben, auch kein Terminal zu Hause

**[34:51]** haben, möchten Sie ja mit dem

**[34:54]** kommunizieren.

**[34:55]** Und da ist man dann dazu übergegangen,

**[34:57]** solche Terminals einfach zu simulieren,

**[34:59]** ne? Oder ne, mit der ganzen

**[35:01]** Funktionalität, sagen wir auch, zu

**[35:02]** emulieren, ne? Das heißt, der Rechner

**[35:04]** tut so, als ob er einen

**[35:05]** Terminalanschluss hätte, und Ihr PC tut

**[35:08]** so, als ob er ein Terminal wäre, und

**[35:10]** dann haben die so ein Protokoll und

**[35:11]** arbeiten damit, ne?

**[35:13]** Und das die werden auch so heute

**[35:14]** bezeichnet. So, der VT100 war mal

**[35:17]** letztlich der Name einer Hardware,

**[35:19]** glaubt es auch äh Digital Equipment

**[35:21]** Corporation, nicht ganz sicher,

**[35:21]** jedenfalls äh ein bekannter Hersteller.

**[35:24]** Ähm es gibt aber heute außerhalb von

**[35:26]** Museen keine VT100-Terminals mehr, aber

**[35:29]** noch sehr viele Verbindungen,

**[35:31]** die wir heute einfach äh VT100

**[35:33]** nachbilden, ne? Weil es gibt so einen

**[35:35]** Standard, da wurde ja nicht nur ASCII

**[35:37]** übertragen, wir zeigen gleich noch

**[35:38]** Beispiele, sondern auch gewisse

**[35:40]** Steuersymbole und so weiter. Und das

**[35:42]** brauchen wir auch heute, also bedient

**[35:44]** man sich einfach der Simulation eines

**[35:47]** alten Terminals bis heute, ne?

**[35:49]** Und hat dadurch so einen ja,

**[35:51]** Kommunikationsstandard, ne? Und da

**[35:53]** fallen auch solche Erfindungen, ne, wie

**[35:55]** wie dieser Cursor, ich habe Pfeiltasten,

**[35:57]** kann den irgendwie bewegen in vier

**[35:58]** Richtungen und sagen wir mal, oben was

**[36:00]** ausfüllen, unten was machen, einen Text

**[36:02]** erstellen oder solche Formulare

**[36:04]** bearbeiten. Es gab sogar einen Beruf

**[36:06]** damals, ich finde das ja furchtbar, ne,

**[36:08]** aber

**[36:09]** nannte sich Datentypistin, also, es

**[36:11]** waren meistens Frauen, äh wenige Männer,

**[36:13]** heute vielleicht mit Schreibmaschine

**[36:15]** geschrieben, aber damals sprachen wir

**[36:16]** von der Datentypistin. Die saß an so

**[36:19]** einem Terminal und hat den ganzen Tag

**[36:21]** Zahlen da eingegeben oder oder

**[36:23]** Buchstaben irgendwie, also, ich Listen

**[36:24]** abgetippt oder so, ne? Und ähm das war

**[36:28]** der Beruf.

**[36:31]** 40 Stunden oder noch mehr in der Woche,

**[36:33]** immer nur Daten eingeben oder so, ne?

**[36:36]** War jetzt nicht eine allzu lange

**[36:37]** Ausbildung, also, muss man auch nicht

**[36:39]** können, ne?

**[36:40]** Aber ja, auch so wollte man Geld

**[36:42]** verdienen.

**[36:43]** Mir tut heute leid, so was jahrelang

**[36:45]** gemacht haben,

**[36:46]** ich glaube nicht, dass das so gut ist

**[36:48]** für die

**[36:48]** geistige Stabilität, so eine

**[36:50]** stumpfsinnige Arbeit jahrelang ausführen

**[36:52]** zu müssen.

**[36:53]** Genau, diese ähm

**[36:54]** Steuerzeichen, die halt über ASCII

**[36:56]** hinausgehen, äh äh die sind teilweise

**[36:58]** auch standardisiert, ist also ANSI, ist

**[37:00]** so eine Standardorganisation in USA, so

**[37:03]** ähnlich wie auch IEEE und andere, ist so

**[37:06]** eine nicht-kommerzielle, also, eine

**[37:08]** Non-Profit vereinsartige Struktur, um

**[37:11]** eben solche technischen Standards

**[37:14]** abzubilden. Da waren das sogenannte

**[37:16]** Escape-Sequenzen, wie dieses

**[37:17]** ASCII-Escape-Zeichen,

**[37:19]** um z.B. zu symbolisieren, äh

**[37:21]** ja, Pfeil nach oben, ne, Cursor, bewege

**[37:23]** dich oder so.

**[37:25]** Und hier ist auch gleich so eine Folie

**[37:26]** dazu, weil der Begriff doch immer wieder

**[37:28]** vorkommt, ist es gut, wenn man im ersten

**[37:30]** Semester noch mal draufschaut, ne?

**[37:32]** Also, im Anwendungsfall Terminal ist es

**[37:35]** eben so, entweder man schickt ihm

**[37:37]** Zeichen, z.B. ASCII-Zeichen oder

**[37:39]** natürlich Unicode, oder man sagt, wie

**[37:41]** diese Zeichen aussehen, oder dass der

**[37:43]** Bildschirm geleert werden soll, oder

**[37:45]** dass man nach links geht, wie so ein

**[37:46]** Drucker, ne, alter ähm äh

**[37:49]** Schreibmaschine oder so, ne? Oder eine

**[37:51]** ganze Zeile weiter oder gut und so

**[37:53]** weiter. Für alle solche Fälle, die eben

**[37:55]** so

**[37:55]** so häufiger vorkommen, äh definiert man

**[37:58]** dann eine Escape-Sequenz, ne? Das heißt,

**[38:00]** Escape und dann weitere Zeichen, die

**[38:03]** wird nicht dargestellt auf dem

**[38:04]** Bildschirm, sondern das Terminal macht

**[38:07]** da was mit, z.B. ändert sie Farbe, wenn

**[38:10]** es Farben beherrscht, ne, von weiß auf

**[38:13]** schwarz, dann vielleicht auf rot auf

**[38:15]** schwarz oder so. Kann dann einzelne

**[38:17]** Zeichen äh bunt machen, ne?

**[38:19]** Und das wird definiert, da gibt es wie

**[38:21]** gesagt Standards, wobei selten ein

**[38:23]** Terminal alles kann oder heute eine ein

**[38:26]** Terminalemulator alles kann, ne?

**[38:28]** Aber man hat meistens ein gutes Gefühl

**[38:30]** dafür, wenn man einen Linux-Server oder

**[38:33]** so was da so beherrscht, und

**[38:34]** entsprechende Kleinprogramme auf dem PC,

**[38:37]** und dann kann man auch mit Farben

**[38:38]** arbeiten und ähm

**[38:40]** da sehen Sie so die auch die historische

**[38:41]** Entwicklung, ne, zuerst diese acht

**[38:43]** Farben, die sich nachher noch erweitern,

**[38:45]** ein und aus ist, hell und dunkel noch

**[38:47]** mal, etwas heller noch mal, macht dann

**[38:48]** 16 Farben. Das ist ja auch abgebildet,

**[38:51]** ne? Und dann für weitere Terminals, die

**[38:53]** noch viel bessere Farbabstufungen

**[38:55]** konnten, konnte ich dann weitere

**[38:57]** verfeinerte RGB-Werte übertragen, ne? Da

**[39:00]** sehen Sie jetzt hier z.B. so eine so

**[39:02]** eine Farbtabelle, die dann so ein

**[39:03]** Terminal eben unterstützt hat, ne?

**[39:05]** Ähm nicht die ersten zehn Jahre oder so,

**[39:07]** da waren die quasi alle monochrom, aber

**[39:10]** so nach und nach kam es dann. Ähm es

**[39:13]** geht aber selten um Grafik. Es gibt auch

**[39:15]** grafische Terminals, die aber gar nicht

**[39:17]** so eine große Bedeutung. Grafisch wurde

**[39:20]** eher was dargestellt über so

**[39:21]** ASCII-Grafiken, also, man heute sagt man

**[39:24]** manchmal Pure Man's Graphic, ne, also,

**[39:26]** so Minus und Slash und und äh

**[39:29]** Pipe und so weiter, aber im

**[39:31]** ASCII-Erweiterung gibt es noch mehr

**[39:32]** Grafiksymbole, auch so schraffierte,

**[39:34]** doppelte Linien und so was oder

**[39:35]** gerundete Ecken oder so, und äh

**[39:37]** dann konnte man so was darstellen.

**[39:40]** Ähm jetzt nicht zum Zeichnen, wie in

**[39:42]** einem Zeichenprogramm, aber um eben

**[39:44]** etwas grafisch anzuordnen,

**[39:46]** ne? Da waren die Terminals für die

**[39:47]** damalige Zeit schon ziemlich cool, ne?

**[39:50]** Ich kann es noch mal zeigen, wie das

**[39:51]** jetzt heute aussehen würde,

**[39:53]** also so hatten wir das ja auch.

**[39:56]** Wenn die Verbindung noch steht.

**[40:01]** Ja, das ist wieder ein anderes Bild.

**[40:03]** Also, ich bringe das mal hierhin.

**[40:05]** Da habe ich jetzt eine

**[40:06]** Terminalverbindung zu einem Account auf

**[40:10]** kann das ja mal einen Uberspace ist zwar

**[40:11]** eine

**[40:12]** kommerzielle Firma, allerdings haben die

**[40:15]** vor allem Preise, so dass man da eher

**[40:17]** sowas solche Non-Profit-Vereins-mäßige

**[40:20]** Projekte oder sowas unterbringt.

**[40:22]** Deswegen würde ich mal sagen, es ist

**[40:23]** zwar kommerziell, aber fast so Richtung

**[40:25]** Non-Profit. Also, wenn Sie mal einen

**[40:27]** Server irgendwo brauchen, um mal was

**[40:28]** aufzusetzen, ein ein Projekt zu machen,

**[40:31]** dann kann ich gerne da den Uberspace

**[40:33]** empfehlen für so ein paar Euro im Monat.

**[40:35]** Ich glaube sogar, in ein paar Wochen

**[40:37]** geht's ganz umsonst, ne? So

**[40:39]** Wegwerfprojekte oder

**[40:41]** Jedenfalls

**[40:42]** bin ich dort verbunden,

**[40:44]** mit einem Programm, also das ist jetzt

**[40:45]** ein Windows-Rechner. Das Programm heißt

**[40:47]** eben PuTTY.

**[40:49]** Äh, da steht schon wieder so ein

**[40:50]** bisschen Kauderwelsch da oben.

**[40:52]** Also,

**[40:54]** so schreibt sich das Programm.

**[40:57]** P U T T Y mit kleinem U.

**[40:59]** Und dieses TTY ist auch heute noch die

**[41:02]** Bezeichnung für so einen virtuellen

**[41:04]** Terminal bei bei Servern.

**[41:06]** Und TTY steht, wenn mich alles täuscht,

**[41:10]** auch für Teletype.

**[41:12]** Ursprünglich.

**[41:16]** Und das war mal die der englische

**[41:18]** Begriff für einen Fernschreiber, ne?

**[41:20]** Also, das ist eine sehr alte

**[41:22]** Technologie, so ähnlich wie Morsen, aber

**[41:24]** mit einer vollen Tastatur. Man hat

**[41:25]** irgendwas geschrieben und woanders kam

**[41:28]** es dann raus, ne? Also, große Firmen

**[41:30]** sich so telegrammartige Nachrichten

**[41:32]** schicken, ne? Da will ich jetzt nicht zu

**[41:34]** tief drauf eingehen, aber das hat man

**[41:36]** quasi im Terminal dann so nachgebildet,

**[41:38]** so eine Art Fernschreiber, ne?

**[41:40]** Fernschreiber zum Rechner, Teletype oder

**[41:42]** eben TTY. Und deswegen heißt es bis

**[41:44]** heute, wie gesagt, dieses Terminal

**[41:46]** Device z.B. TTY. Und deswegen heißt

**[41:48]** dieses Programm z.B. PuTTY, um da auch

**[41:51]** TTY unterzubringen.

**[41:53]** Und damit kann ich mich jetzt verbinden

**[41:55]** mit irgendwelchen Linux-Servern bei

**[41:56]** Uberspace, ne?

**[41:58]** Und jetzt kann ich hier so einen Befehl

**[41:59]** eingeben, z.B. htop.

**[42:03]** Ne? Der zeigt jetzt hier laufende

**[42:04]** Prozesse an. Das ist jetzt inhaltlich

**[42:06]** nicht ganz so spannend, weil so viel

**[42:07]** läuft da gerade nicht auf meinem Space,

**[42:08]** ne?

**[42:09]** Was Sie aber sehen, das Ganze ist schön

**[42:11]** bunt, ne? Also, hier werden also diese

**[42:13]** Escape-Sequenzen nach ANSI-Standard

**[42:15]** verwendet, ne? Deswegen sehen Sie auch

**[42:16]** diese typischen Grundfarben hier, wie

**[42:18]** Zyan und Rot und so.

**[42:21]** Und

**[42:22]** so kann ich das Ganze eben ganz nett

**[42:24]** tabellarisch äh

**[42:25]** anordnen. Sie sehen hier die

**[42:28]** 20 Prozessorkerne müssten das sein, ne?

**[42:30]** Ich bin jetzt allerdings kein Admin auf

**[42:32]** Uberspace, weil dort äh

**[42:34]** deswegen ist es auch so günstig, kriegt

**[42:36]** man eben seinen Userspace, ne?

**[42:38]** Und sowas wie Load Average natürlich die

**[42:39]** Belastung des äh

**[42:41]** des Kerns an der Stelle, ne? Oder Sie

**[42:43]** sehen da zwei seit 62 Tagen läuft dieser

**[42:47]** Server, also nach jedem Reboot ist die

**[42:49]** Uptime wieder auf Null, ne?

**[42:50]** Also, die Zeit, die ein System ab ist,

**[42:53]** ne? Also, online ist es irgendwie

**[42:54]** vielleicht heute so.

**[42:56]** Gestartet ist es.

**[42:57]** Genau. Und da sehen Sie unten z.B. auch

**[43:00]** so eine gewisse Hilfe. Ich kann jetzt

**[43:01]** die Funktionstasten verwenden. Die

**[43:04]** werden also auch alle übersetzt in so

**[43:05]** eine Escape-Sequenz, ne? Weil es gibt ja

**[43:07]** kein ASCII-Zeichen F7, ne? Also, ne? So,

**[43:10]** ne? Das für die Funktionstaste F7.

**[43:13]** Aber es wurde halt mal eine Sequenz

**[43:15]** definiert. Und meistens klappt das. Ich

**[43:18]** sage mal, wirklich meistens. Kommt immer

**[43:19]** wieder mal vor, Sie sind im Rechner,

**[43:21]** dann drücken Sie F10 oder so und

**[43:23]** plötzlich kommen da komische Symbole und

**[43:25]** ne?

**[43:25]** Dann merken Sie, okay, diese

**[43:27]** Escape-Sequenz ist hier nicht

**[43:28]** kompatibel.

**[43:29]** Dann kommen Sie so einen Plan B.

**[43:31]** Faustregel Steuerung C

**[43:33]** geht eigentlich immer. So so die

**[43:35]** Abbruch-Tastenkombination.

**[43:38]** Dann kommen Sie meistens aus Ihrem

**[43:38]** Problem raus. Aber Sie sehen hier jetzt

**[43:40]** z.B. F10 ist Quit.

**[43:42]** Dann drücke ich hier F10.

**[43:44]** Und es hat geklappt. Er verlässt also

**[43:46]** diese Anwendung htop wieder.

**[43:49]** Und das andere Beispiel habe ich hier

**[43:51]** auch schon vorbereitet. Hier gibt es

**[43:52]** auch so ein Mailprogramm.

**[43:54]** Das ist so Alpine.

**[43:56]** Und tatsächlich, Sie kennen meine

**[43:58]** traurigen Geschichten aus der Kindheit,

**[43:59]** aber als ich Student war in den 90ern,

**[44:02]** habe ich mit diesem Programm E-Mails

**[44:04]** geschickt, ne? Also, die hatten da noch

**[44:05]** kein Outlook,

**[44:07]** die hatten gar nichts.

**[44:08]** Also, Sie sehen hier dieses Menü. Mit

**[44:09]** den Pfeiltasten kann ich jetzt hoch und

**[44:11]** runter gehen, ne? Also, so ähnlich wie

**[44:12]** die Teletextseite sieht das aus. Und

**[44:14]** jetzt kann ich hier z.B.

**[44:16]** Compose Message. Da steht auch ein C,

**[44:18]** ne? Das heißt, ich könnte das entweder

**[44:19]** aktivieren oder ich drücke einfach

**[44:20]** dieses C,

**[44:21]** ne? Und dann sehen wir jetzt, ne? From

**[44:24]** ähm, das ist hier mein Spacename. Und

**[44:27]** tatsächlich, Sie das kommt auch noch vor

**[44:29]** später in der Vorlesung, nehmen wir das

**[44:30]** mal vorweg, die From-Adresse bei einer

**[44:32]** E-Mail ist frei wählbar. Also, ich kann

**[44:34]** hier jetzt auch schreiben

**[44:36]** irgendwie

**[44:40]** weil aus Deutschland aus.

**[44:43]** So, ich bin jetzt mal ein richtiger

**[44:45]** Nazi. Also, don't do that at home. Ich

**[44:47]** schicke die auch nicht ab, ne?

**[44:48]** Und was kann man jetzt mal schreiben?

**[44:51]** Äh, ja.

**[44:53]** Kanzler @

**[44:56]** direkt im ja, so abkürzen kann, ne?

**[45:01]** Also, ich kann simulieren eine E-Mail

**[45:02]** von dem amerikanischen Präsidenten oder

**[45:04]** dem deutschen Bundeskanzler,

**[45:05]** ne? Was der so schreibt, äh irgendwie

**[45:08]** irgendwie Also, eigentlich ein

**[45:10]** Schreibfehler von mir. Das ist jetzt ein

**[45:11]** schlechtes Beispiel.

**[45:13]** Irgendwas Strange.

**[45:14]** So, ich tippe jetzt. Kann ich diesen

**[45:15]** Message Message-Text eben machen so

**[45:19]** äh

**[45:20]** irgendwie sowas.

**[45:22]** Letter of State.

**[45:25]** So, ein Text.

**[45:28]** Answers.

**[45:31]** Ich habe eine etwas einfache Vorstellung

**[45:32]** von typischen E-Mails, wie sich diese

**[45:34]** Regierungschefs sich austauschen.

**[45:37]** So, irgendwie sowas, ne?

**[45:40]** Cheers.

**[45:43]** Joe. Joe, ne? Und das könnte ich jetzt

**[45:45]** absenden.

**[45:47]** Heute ist es allerdings so, dass die

**[45:48]** meisten Mailserver ähm schon Spam zu

**[45:51]** verhindern,

**[45:52]** äh keine Mails mehr von Fremddomänen

**[45:54]** annehmen. Das Protokoll dahinter sieht

**[45:56]** es aber durchaus vor, ne? Also, ich kann

**[45:58]** beliebigen Absender, beliebigen

**[45:59]** Empfänger wählen und die Mail wird

**[46:01]** zugestellt.

**[46:02]** Also, ich gehe davon aus, mit 95%

**[46:04]** Wahrscheinlichkeit wird der Mailserver

**[46:05]** die nicht annehmen.

**[46:07]** Ich schicke die aber trotzdem nicht ab,

**[46:09]** weil ich will nicht Schuld sein, wenn

**[46:10]** der nächste internationale Zwischenfall

**[46:12]** passiert, ne?

**[46:13]** Ähm, deswegen

**[46:16]** ist diese Scherze, die man mal irgendwo

**[46:17]** macht, wenn der gerade den Schalter bei

**[46:18]** dem Spamfilter ausmacht,

**[46:21]** gibt's Ärger mit den Amerikanern. Sie

**[46:23]** sehen hier da unten dieses dieser Spitze

**[46:25]** Pfeil nach oben und 10. Das steht für

**[46:28]** die Steuerungstaste,

**[46:29]** ne? Also,

**[46:30]** auch das wird sozusagen in entsprechende

**[46:32]** Sequenzen übersetzt, also Steuerung C

**[46:34]** ist hier Cancel und Steuerung links

**[46:36]** versenden. Ist ein bisschen gefährlich,

**[46:38]** weil die nebeneinander sind.

**[46:39]** Ähm, 10. So, Cancel Message.

**[46:43]** So, sagen wir mal Yes.

**[46:46]** Und es hat nicht geklappt. Ich habe es

**[46:48]** falsch gemacht.

**[46:49]** Ach, Confirm. Ach, C für Confirm, nicht

**[46:51]** Yes, sondern großes C. Okay.

**[46:55]** Ja, hat geklappt. Message cancelled. Ja,

**[46:57]** und jetzt kann ich Quit.

**[46:59]** Um dieses Mailprogramm zu verlassen,

**[47:00]** wähle ich Quit. Yes.

**[47:02]** So. Also,

**[47:04]** so arbeitet man eben mit Terminals oder

**[47:06]** heute mit Terminalsimulation. Man kann

**[47:07]** also wirklich auch Anwendungsprogramme

**[47:09]** verwenden. Und Sie werden das hin und

**[47:11]** wieder im Studium auch machen müssen,

**[47:12]** gerade wenn Sie oder vielleicht auch mit

**[47:15]** Engagement gerne machen. Äh, wenn Sie

**[47:17]** z.B. Paket Systeme oder auch beim

**[47:20]** weiteren Programmieren,

**[47:22]** äh ja, mit Servern zu tun haben, die Sie

**[47:24]** aus der Ferne administrieren oder eben

**[47:26]** zumindest steuern wollen, ne?

**[47:28]** Da ist das eben ein digitaler Weg. Ähm,

**[47:31]** hier geht also alles, nur die Maus

**[47:33]** können Sie nicht verwenden. Und manchmal

**[47:34]** gibt es so eine Unterstützung, dass man

**[47:35]** mit einem Mausklick macht, so den Cursor

**[47:37]** dort positioniert oder so.

**[47:39]** Aber generell ist das das Erste, was

**[47:40]** viele dann erlernen

**[47:42]** müssen, um mal wirklich ohne Maus zu

**[47:44]** arbeiten.

**[47:45]** Genau. So bin ich jetzt weiter verbunden

**[47:47]** mit dem und jetzt kann ich auch hier

**[47:48]** einen Befehl eingeben und sagen so,

**[47:49]** Exit.

**[47:51]** Und jetzt hat er diese Verbindung

**[47:53]** geschlossen und das Programm PuTTY hat

**[47:56]** gemerkt, die Verbindung ist geschlossen,

**[47:58]** hat sich dann auch selbst geschlossen,

**[47:59]** ne? Deswegen ist das Fenster jetzt so in

**[48:01]** einem Rutsch verschwunden.

**[48:04]** Gut, also, Escape-Sequenzen für die

**[48:07]** Darstellung oder auch für Eingaben, wie

**[48:09]** ich das schon gesagt habe, sowas wie F10

**[48:10]** oder so gibt's ja auch nicht im

**[48:12]** ASCII-Zeichensatz, ne?

**[48:13]** Deswegen gibt's auch für die

**[48:14]** Rückrichtung z.B. Escape A ist

**[48:17]** ne, diese Pfeiltaste ab, ne? Um den

**[48:19]** Cursor nach oben zu bewegen, eben war

**[48:21]** das ja sogar in meinem Mailprogramm zu

**[48:22]** sehen, ne?

**[48:24]** Oder für F-Tasten ist das z.B. Escape

**[48:26]** 1P, Escape 1Q und so weiter, ne?

**[48:29]** Muss natürlich keiner wissen, also nicht

**[48:31]** auswendig wissen. Ja, und vielleicht ist

**[48:33]** es gut, dass man es vielleicht mal

**[48:34]** nachschlagen kann, wenn Sie jetzt irgend

**[48:35]** so eine mittelschwere

**[48:36]** Kommunikationsstörung haben, merken, der

**[48:39]** kann ja meinen Tastenanschlag nicht.

**[48:41]** Bevor Sie die Flinte ins Korn werfen,

**[48:43]** googeln Sie mal eben,

**[48:45]** wie die Escape-Sequenzen aussehen, dann

**[48:46]** können Sie die vielleicht auch per Hand

**[48:48]** übermitteln,

**[48:49]** ne? Aber das muss ich einräumen, das

**[48:51]** passiert mir vielleicht alle paar Jahre

**[48:52]** mal,

**[48:53]** dass ich in diese Verlegenheit komme.

**[48:55]** Aber ich bin auch nicht so oft Admin,

**[48:57]** ne? Vielleicht gibt es auch Menschen,

**[48:58]** die das

**[48:59]** täglich machen.

**[49:01]** Gut, das war so ein so kleiner Exkurs,

**[49:03]** was man mit Terminals und heute eben mit

**[49:05]** Terminalsimulatoren wie PuTTY machen

**[49:07]** kann.

**[49:09]** Aber jetzt wieder zurück zu den

**[49:10]** Netzwerken. Ähm, Funknetze gab es also

**[49:13]** damals noch nicht, ne? Äh, es wurden

**[49:16]** Kabel verwendet und werden ja auch heute

**[49:18]** noch verwendet. Also, Funknetze spielen

**[49:20]** ja eher eine Rolle vielleicht noch beim

**[49:21]** Richtfunk oder WLAN dann so für die

**[49:25]** letzten 100 m, ne? Ähm,

**[49:27]** ähm, also, die letzten 10 m noch immer.

**[49:29]** Ansonsten ähm

**[49:31]** ist die Vernetzung kabelbasiert. Äh, oft

**[49:34]** sind es Kupferkabel,

**[49:36]** da gibt es gibt diese gewisse

**[49:38]** Störanfälligkeit, ich habe schon

**[49:39]** berichtet von meinen

**[49:41]** Erfahrungen als Kind mit internationaler

**[49:42]** Telefonie, wo wir das gehört haben, im

**[49:45]** wahrsten Sinne des Wortes,

**[49:46]** diese Störanfälligkeit.

**[49:48]** Deswegen werden die oft so verdrillt,

**[49:50]** ne? Das wissen auch E-Techniker und

**[49:51]** Funktechniker genau, wenn ich die so

**[49:53]** verdrille, dann kann ich nicht so leicht

**[49:54]** danach Bitfehler irgendwie einstrahlen.

**[49:57]** Ich bin da auch mal überrascht, was da

**[49:58]** so klappt und was da nicht klappt, aber

**[49:59]** irgendwo bin ich eben auch Informatiker

**[50:01]** und auch E-Techniker,

**[50:02]** man kann nicht alles wissen.

**[50:05]** Ähm,

**[50:06]** oft wurden solche Koaxialkabel

**[50:08]** verwendet,

**[50:09]** ist aber auch noch bis heute, aber

**[50:11]** deswegen gibt es immer wieder neue

**[50:12]** Netzwerke, die dann sowieso viele WLAN

**[50:14]** haben, aber

**[50:15]** Koaxialkabel sollte man noch wissen, da

**[50:18]** gibt es vielleicht Kupfer außen und

**[50:19]** Kupfer innen,

**[50:21]** wenn man von vorne drauf guckt, sieht

**[50:22]** man also Punkte in der Mitte und

**[50:24]** einen Teilkreis drum herum. Ähm, das

**[50:27]** kennen viele vielleicht noch als

**[50:29]** Fernsehkabel, also Antennenkabel, damals

**[50:31]** Fernsehkabel genannt.

**[50:33]** War die Verbindung vom Fernseher zur

**[50:35]** Hausantenne.

**[50:36]** In ihrer Kindheit, also wir wissen,

**[50:38]** inzwischen sind da einige Standards

**[50:42]** äh ja haben sich erledigt, ne?

**[50:44]** Und heute ist es eben

**[50:45]** oft Satellit oder Internet oder

**[50:47]** Kabelfernsehen.

**[50:49]** Ansonsten Glasfaser, also

**[50:51]** Lichtwellenleiter,

**[50:52]** dort eben ja irgendwelche speziellen

**[50:54]** Kunststoffe, die Lichtblitze ganz gut

**[50:56]** übertragen können.

**[50:58]** Und

**[50:59]** das sind dann letztlich die Kabel mit

**[51:02]** der sie eine

**[51:03]** Vernetzung zu Hause in der Firma oder

**[51:05]** auch dazwischen liegen kann, ne?

**[51:08]** Ähm, je nach Technologie, je nach

**[51:10]** Kabeltyp auch, gibt es hier verschiedene

**[51:12]** maximale Datenraten, also das ist eine

**[51:14]** Grenze nach oben, dann gibt es natürlich

**[51:16]** noch Protokolle und den Rechner, der

**[51:18]** setzt vielleicht auch noch weitere

**[51:18]** Grenzen nach oben.

**[51:20]** Ähm, das wird also in der Regel, wie

**[51:22]** gesagt, in Bit pro Sekunde angegeben.

**[51:24]** Man kann auch sagen, war früher auch

**[51:26]** noch etwas häufiger, Baud.

**[51:29]** Baud sind dann Symbole pro Sekunde.

**[51:33]** Äh, das wird meistens als Bit pro

**[51:34]** Sekunde aber synonym verwendet, ne? Ist

**[51:37]** nicht so ganz richtig, weil ein Symbol

**[51:38]** kann auch ein anderes sein als nur 0

**[51:39]** oder 1.

**[51:41]** Also, für so ein ASCII-Terminal könnte

**[51:43]** auch Baud tatsächlich ASCII-Zeichen pro

**[51:46]** Sekunde bedeuten, ne?

**[51:47]** Da merken Sie, das könnte aber jetzt

**[51:49]** ganz schlimme Missverständnisse

**[51:50]** bewirken. Äh,

**[51:52]** ja, ist auch so, ne? Deswegen sagen Sie

**[51:55]** am besten Bit pro Sekunde und benutzen

**[51:56]** Baud wirklich nur, wenn es möglich

**[51:59]** erscheint,

**[52:01]** sehr aber kaum noch Notwendigkeit. Aber

**[52:02]** wenn Sie es mal irgendwo lesen, irgendwo

**[52:04]** Baud, ja, als erste Annahme gemeint ist

**[52:07]** Bit pro Sekunde, aber Achtung,

**[52:09]** genau schauen, dass es nicht mal eine

**[52:11]** dieser Ausnahmen ist. Bei Bit pro

**[52:12]** Sekunde gibt es eben keine Ausnahmen,

**[52:14]** das ist

**[52:16]** Kupfer, Koaxialkabel, Glasfaser, solche

**[52:19]** Begriffe sollten Sie auseinanderhalten

**[52:21]** können,

**[52:22]** ansonsten müssen Sie in diesem

**[52:23]** Studiengang aber jetzt keine

**[52:25]** Glasfasern irgendwie zusammenbringen,

**[52:27]** dieses Spleißen oder ähnliches und

**[52:29]** zusammenlöten.

**[52:31]** Kann ich auch nicht,

**[52:32]** gibt aber Leute, die können das gut.

**[52:35]** Bin ich ganz zufrieden.

**[52:37]** Okay, also wir gehen jetzt erstmal von

**[52:38]** so einem Kupferkabel aus, letztlich so

**[52:40]** eine Art Stromkabel, also im Sinne von,

**[52:42]** da fließt jetzt auch ein Strom, also

**[52:44]** eine Stromversorgung außen,

**[52:46]** so ein Klingeldraht oder ähnliches, ne?

**[52:48]** Und

**[52:50]** jetzt kann man sich vorstellen, es

**[52:51]** wurden Computernetze erfunden, jetzt

**[52:52]** habe ich hier einen Computer und da

**[52:53]** einen Computer

**[52:55]** und dazwischen fließt Strom,

**[52:58]** und

**[52:59]** wie kann ich jetzt Bits und Bytes

**[53:00]** übertragen?

**[53:02]** Die erste Idee schon mal, wir machen das

**[53:04]** erstmal so Bit für Bit, ne?

**[53:06]** Da haben wir es nicht so schwer, dass

**[53:08]** wir viele Informationen auf einmal

**[53:09]** übertragen müssen.

**[53:11]** Und

**[53:12]** dann haben wir halt sowas wie

**[53:14]** 5 Volt, oder kein Strom, also 0 Volt,

**[53:19]** und haben hier so eine Zeitachse, ne?

**[53:24]** Und dann kann man z.B. sagen, wenn ich

**[53:26]** ein 1 Bit übertrage, dann hat das 5

**[53:28]** Volt.

**[53:31]** Und

**[53:33]** dann dann geht der Pegel wieder runter

**[53:34]** auf der Zeitachse und dann übertrage ich

**[53:35]** ein 0 Bit,

**[53:37]** das hat dann 0 Volt,

**[53:39]** also an oder aus.

**[53:41]** Also,

**[53:42]** das ist so die Idee.

**[53:46]** Aber ich schreibe wirklich jetzt hier

**[53:47]** Idee, weil das wird natürlich gleich

**[53:48]** noch verfeinert, aber

**[53:50]** also ob das jetzt 5 Volt oder 10

**[53:52]** irgendwas ist, das hängt jetzt von der

**[53:53]** jeweiligen Technik ab, was die so kann.

**[53:55]** 5 Volt ist gar nicht so selten bei

**[53:57]** Signalübertragungen also ist das gewesen

**[54:00]** und

**[54:01]** so kann ich das machen, kommt jetzt

**[54:02]** wieder 1 Bit, dann kommt jetzt wieder 2

**[54:04]** 1 Bits, ne? Dann wieder 0 Bit, ne?

**[54:07]** Dann wieder 1 0, ne?

**[54:09]** Und so kann ich dann, muss natürlich

**[54:11]** festlegen, wie lange das dauert jeweils,

**[54:14]** so kann ich dann Bit für Bit

**[54:16]** übertragen.

**[54:18]** Muss das auf beiden Seiten natürlich

**[54:19]** irgendwie synchron starten, ja, das

**[54:21]** heißt ich brauche ein Anmelde- und

**[54:22]** Startsignal.

**[54:24]** Dann kann ich das machen.

**[54:26]** Und

**[54:27]** ja, kann das so schnell machen, wie das

**[54:29]** eben beide Seiten können.

**[54:31]** Das ist so wie gesagt eine Grundidee,

**[54:32]** wie ich eben über, ja, ein Signal, also

**[54:36]** eine

**[54:36]** verschiedene Volt-Zahl, in dem Fall an

**[54:38]** oder aus, 0 oder 5 Volt, eine

**[54:40]** Datenübertragung bitweise vornehmen

**[54:42]** kann.

**[54:43]** Abgesehen davon, dass jetzt hier

**[54:45]** natürlich noch etwas Overhead ist mit

**[54:46]** der Organisation,

**[54:48]** gibt es

**[54:49]** bei dieser Idee einen spezifischen

**[54:52]** Nachteil.

**[54:53]** Kommen Sie direkt drauf? Vielleicht weiß

**[54:55]** es auch jemand, aber es ist auch nicht

**[54:56]** schlimm, wenn Sie jetzt mal raten,

**[54:57]** vielleicht raten Sie sogar richtig.

**[54:59]** Also, insbesondere, wenn Sie sich

**[55:01]** vorstellen, ich habe z.B. sehr viele

**[55:03]** gleichartige Bits hintereinander,

**[55:05]** welches Problem könnte sich hier

**[55:07]** anbieten?

**[55:08]** Weil irgendwo eine Meldung war oder

**[55:10]** habe ich mal so im Augenwinkel?

**[55:12]** Sie wissen ja schon, bei bei

**[55:13]** Grafikübertragung haben wir das gesehen,

**[55:15]** da kommt es durchaus mal vor, dass mal

**[55:16]** 100 0 Bytes übertragen werden,

**[55:18]** vielleicht sogar 1000 0 Bytes, also wenn

**[55:20]** es hier schon 8000 0 Bits in Folge,

**[55:23]** es ist also nicht far-fetched davon

**[55:25]** auszugehen,

**[55:27]** dass hier mal sehr viele Nullen oder

**[55:29]** vielleicht auch mal sehr viele Einsen

**[55:30]** hintereinander auftreten.

**[55:32]** Und warum wird das hier gefährlich?

**[55:35]** Ja?

**[55:38]** Mhm.

**[55:41]** Mhm.

**[55:43]** Genau, ich habe also sehr viele gleiche

**[55:45]** Bits hintereinander, also ich habe eine

**[55:46]** sehr lange 0-Linie,

**[55:49]** man kann sich das vorstellen, auch hier

**[55:51]** mal wieder, ne?

**[55:52]** 0 0 0 0,

**[55:55]** wenn das jetzt so 10.000 sind, so in der

**[55:57]** Größenordnung,

**[55:58]** dann muss der Empfänger die Zeit sehr

**[56:00]** genau nehmen,

**[56:02]** weil sonst hat er vielleicht schon

**[56:03]** 10.000 1 Bits oder so gelesen und da

**[56:06]** darf natürlich keine Unklarheit geben,

**[56:09]** ne? Also Sie müssen ja, wenn da ein Bit

**[56:10]** fehlt, danach alle Bits verschoben,

**[56:12]** äh das wäre großes Chaos,

**[56:14]** ne? Okay, für das Chaos gibt es dann

**[56:15]** natürlich sowas wie Prüfsummen und äh

**[56:18]** auf höheren Protokolllevel kommen gleich

**[56:19]** noch eine Korrekturmöglichkeit, ne? Aber

**[56:22]** das Problem sieht man sofort, die beiden

**[56:25]** Kommunikationsteilnehmer

**[56:27]** oder dessen Netzwerkgeräte

**[56:29]** bräuchten sehr genaue Uhren.

**[56:32]** Aber es lohnt sich natürlich nicht,

**[56:33]** jetzt überall eine Atomuhr einzubauen

**[56:35]** oder so,

**[56:36]** um das jetzt hier wirklich extrem scharf

**[56:38]** zu messen, ne?

**[56:39]** Wir sprechen hier wirklich von so einem

**[56:40]** kleinen Kasten, der am Kupferkabel

**[56:42]** hängt, ne?

**[56:43]** Und der soll ja bitte nicht mehr kosten

**[56:45]** als ein Auto oder so.

**[56:46]** Ja, also anfangs waren das sogar solche

**[56:48]** Preise, aber heute erwarten wir

**[56:49]** irgendwas, was so ein paar Euro kostet

**[56:51]** als Bauteil oder so.

**[56:52]** Und äh ja, das heißt das Problem muss

**[56:54]** man schon mal angehen.

**[56:56]** Hier gibt es eine einfache Lösung,

**[56:58]** ne? Also das hier ist dann das Signal.

**[57:03]** Und äh die Lösung ist zu sagen, na ja,

**[57:05]** dann

**[57:06]** gibt doch einfach einen Takt,

**[57:08]** Bit Bit Bit Bit mitübertragen,

**[57:11]** den Takt einfach mit, ne?

**[57:13]** Und dann könnte man z.B. sagen, hier ist

**[57:15]** so, ich versuche das mal senkrecht

**[57:17]** runterzumachen.

**[57:22]** Und hier war jetzt auch 1 0 1 1 und so

**[57:25]** und das heißt dieses Taktsignal, da gibt

**[57:27]** es jetzt keine langen und kurzen Täler

**[57:29]** oder Berge,

**[57:30]** äh das gibt also fest vor äh

**[57:34]** den Zeitraum, wo man ein Bit übertragen

**[57:36]** wird,

**[57:37]** ne? Und dann braucht der Empfänger

**[57:38]** eigentlich gar keine Uhr oder höchst

**[57:40]** ungenaue Uhr reicht, weil er sich immer

**[57:41]** wieder mit diesem Takt sozusagen

**[57:43]** synchron hält, ne?

**[57:45]** Dann wird das von dem gelöst, aber jetzt

**[57:47]** sehen Sie, okay, wenn ich jetzt aber ein

**[57:48]** Signal übertragen kann mit dem Takt,

**[57:49]** dann ist das bestimmt

**[57:51]** oder jedenfalls in erster Annäherung

**[57:53]** stimmt das.

**[57:54]** Ich brauche dann also schon zwei

**[57:55]** Leitungen, vielleicht eine Masse, aber

**[57:56]** dann zwei Leitungen oder so. Das heißt

**[57:59]** die Idee ist zwar naheliegend, aber ein

**[58:01]** bisschen teuer bezahlt, wenn die

**[58:02]** Vernetzung jetzt dadurch

**[58:04]** äh gleich viel teurer wird, ne?

**[58:07]** Genau.

**[58:08]** Das da merkt man also, okay, einfache

**[58:09]** Idee, Lösung, jetzt müssen wir noch

**[58:11]** verbessern, wie kann ich vielleicht Takt

**[58:13]** und Signal in einem übertragen?

**[58:16]** Und das wurde auch sehr schnell

**[58:17]** erfunden. Das ist eine dieser

**[58:18]** Erfindungen, die würde ich jetzt nicht

**[58:20]** als supergenial bezeichnen, nicht weil

**[58:22]** die schlecht waren, sondern weil fast

**[58:24]** jeder drauf kommen kann, ne?

**[58:26]** Wenn man sich ein paar Stunden mit dem

**[58:27]** Problem wälzt oder so, sagt man

**[58:28]** irgendwann, ist doch ganz einfach, ne?

**[58:31]** Und so geht das auch, nennt man dann

**[58:33]** Manchester-Codierung.

**[58:38]** Und ich weiß gar nicht, ob das so heißt,

**[58:39]** dass es an der Uni Manchester erfunden

**[58:41]** wurde oder so, keine Ahnung, will ich

**[58:42]** spekulieren, ob das Manchester oder so

**[58:45]** war.

**[58:45]** Und da sagt man einfach, ein ein

**[58:48]** Pegelsprung von unten nach oben ist ein

**[58:51]** 1 Bit, vielleicht gibt es beide

**[58:53]** Varianten, ich habe noch mal überlegt,

**[58:55]** ob die Variante so rum

**[58:56]** und ein Pegelsprung in die andere

**[58:59]** Richtung

**[59:00]** ist ein 0 Bit, ne?

**[59:02]** Und wenn jetzt noch eine 0 kommt,

**[59:04]** muss es also

**[59:06]** 0 mal so,

**[59:08]** genau.

**[59:11]** Das ist also wieder eine 0.

**[59:13]** Und wenn jetzt nach dieser 0 eine 1

**[59:16]** kommt, habe ich einen längeren Bauch,

**[59:17]** genau.

**[59:19]** So.

**[59:19]** Dann gibt es hier auch kurze und lange

**[59:21]** Bäuche,

**[59:23]** also Täler, ne? Aber es gibt wirklich

**[59:25]** nur zwei Größen, ne? Also entweder der

**[59:27]** kurze oder der doppelt so lange, auch

**[59:29]** gibt es nicht wie hier, dass das

**[59:30]** plötzlich, ne?

**[59:32]** Sekunden lang anhält oder so, ne? Ähm,

**[59:35]** Das heißt, ich habe immer einen

**[59:35]** Pegelsprung, egal, ob es eine Null oder

**[59:37]** eine Eins ist, ne? Nur womit ich

**[59:39]** anfange, das unterscheidet sich, ne? Und

**[59:41]** bei der Eins fange ich unten an, bei der

**[59:43]** Null fange ich oben an, sozusagen, ne?

**[59:45]** Und das nennt sich Manchester-Codierung.

**[59:48]** Und dann sehen Sie, okay, dann brauche

**[59:49]** ich keinen Takt mehr, weil der Empfänger

**[59:51]** weiß ja dann immer,

**[59:53]** wenn das Bit übertragen ist, jetzt äh,

**[59:55]** kann ich meine Uhr wieder zurücksetzen,

**[59:56]** quasi, ne?

**[59:59]** Benutzen wir das jetzt noch heute?

**[01:00:01]** Ich habe gewundert, ja.

**[01:00:08]** Ja, gut, er braucht natürlich hier so,

**[01:00:10]** ähm, also, wie lange soll so eine

**[01:00:11]** Präambel sein? Die Frage ist, woher weiß

**[01:00:13]** der Empfänger, bis wann er es ignorieren

**[01:00:15]** kann? Sagt er hier den Aufsprung, dass

**[01:00:17]** er sieht, äh, wenn so ein Pegelsprung

**[01:00:18]** bei der Eins kommt, das wird erst in der

**[01:00:20]** Präambel übertragen und dann sagt man,

**[01:00:22]** ab jetzt gilt's.

**[01:00:24]** Und äh,

**[01:00:25]** dann sieht er ja schon, okay, es fängt

**[01:00:26]** unten an und endet oben in einer

**[01:00:27]** gewissen Zeitdauer, dann muss es eine

**[01:00:29]** Eins sein.

**[01:00:31]** Und dann macht er die nächste Messung

**[01:00:32]** und sieht den umgekehrten Pegelsprung,

**[01:00:33]** dann war es eine Null.

**[01:00:35]** Aber Sie haben schon recht mit der

**[01:00:36]** Frage, also, man muss das sehr gut timen

**[01:00:38]** und äh,

**[01:00:39]** also, gerade den Beginn timen. Es darf

**[01:00:42]** nicht unklar sein, wenn da vorher

**[01:00:43]** irgendwas noch rauscht auf der Leitung

**[01:00:45]** oder so, wann es eigentlich losgeht,

**[01:00:47]** wozu brauche ich also so eine Art

**[01:00:48]** Startschuss, ne? Das ist Teil des

**[01:00:50]** Protokolls, ne?

**[01:00:52]** Sehen wir sogar wahrscheinlich in der

**[01:00:53]** nächsten Woche, aber ja.

**[01:00:55]** Welche Präambelwerte?

**[01:00:57]** Hier habe ich es noch mal als Grafik,

**[01:00:58]** was ich ja an der Tafel schon angedeutet

**[01:01:00]** hatte.

**[01:01:00]** Wie gesagt, beim Manchester kann ich es

**[01:01:02]** so oder so machen, also so ein

**[01:01:03]** spiegel-symmetrisches, je nachdem, ob

**[01:01:05]** die Null nach oben oder nach unten geht.

**[01:01:07]** Ähm, und z.B. der IEEE-Standard, wo auch

**[01:01:10]** die heutigen Netzwerkprotokolle

**[01:01:11]** überwiegend äh,

**[01:01:13]** standardisiert worden sind, der sieht

**[01:01:15]** äh, es vor, dass

**[01:01:18]** gucken wir noch mal genau, dass die Eins

**[01:01:19]** oben anfängt und nach oben geht.

**[01:01:22]** Das sind auch Dinge, die ich nicht

**[01:01:23]** unbedingt auswendig weiß. Dafür hat man

**[01:01:25]** ja Netzwerkkabel, dass man einfach

**[01:01:26]** einsteckt und dann klappt das irgendwie

**[01:01:27]** schon.

**[01:01:30]** Ja, das sind selbstsymbolisierende

**[01:01:31]** Codes.

**[01:01:33]** Wie hat man das dann übertragen? Wir

**[01:01:35]** hatten es ja schon gesagt,

**[01:01:36]** Telefonleitungen hat man anfangs

**[01:01:38]** verwendet, um jetzt hier Stanford und

**[01:01:40]** und Utah zu verbinden.

**[01:01:42]** Ähm, und ähm, ja, mindestens im privaten

**[01:01:45]** Bereich haben die Telefonleitungen noch

**[01:01:48]** so bis Anfang der 90er eine wesentliche

**[01:01:51]** Rolle gespielt. Ah, nee, sogar noch

**[01:01:52]** später, weil es ja noch ganz

**[01:01:55]** groß tätig war, bis Ende der 90er,

**[01:01:56]** genau. Ich habe im Jahr 2000 sogar noch,

**[01:01:58]** genau, da hatte ich einmal eine

**[01:01:59]** Dienstreise in den USA gehabt und äh, da

**[01:02:02]** wurde auch noch äh,

**[01:02:04]** ein Modem verwendet, ne?

**[01:02:06]** Also, ähm, also, den Rechner, den man

**[01:02:07]** dabei hatte, ähm,

**[01:02:10]** so, im Bastelbereich sehen Sie sowas

**[01:02:11]** oben rechts. Also, das sieht jetzt nicht

**[01:02:13]** wirklich so lustig aus, sondern das war

**[01:02:14]** ein Bastelprojekt, aber es

**[01:02:15]** funktionierte, ne?

**[01:02:17]** Und zwar durfte man anfangs auch nicht

**[01:02:19]** unbedingt Rechner einfach an das

**[01:02:21]** Telefonnetz anschließen.

**[01:02:23]** Wissen Sie vielleicht, die das

**[01:02:24]** Telefonnetz war mal, heute ist das ja

**[01:02:27]** die Deutsche Telekom,

**[01:02:29]** äh, die das verwaltet, ist letztlich ein

**[01:02:30]** privatwirtschaftliches Unternehmen, auch

**[01:02:32]** wenn jetzt der Bund dort die

**[01:02:34]** Aktienmehrheit hält, also, nach dem

**[01:02:36]** letzten Stand, ne?

**[01:02:37]** Und Vorgänger war eben die Deutsche

**[01:02:39]** Bundespost. Die war also zuständig für

**[01:02:41]** Post, wie der Name sagt, und für

**[01:02:43]** Telefonie. Und das waren also amtliche

**[01:02:46]** Geräte, ne? Und äh, wenn Sie dann einen

**[01:02:48]** Telefonanschluss bekamen, den man auch

**[01:02:50]** beantragt und ein paar Wochen gewartet,

**[01:02:52]** vielleicht sogar ein paar Monate, kam da

**[01:02:53]** ein Postbeamter

**[01:02:55]** und äh, äh,

**[01:02:56]** also, weiß ich, nicht der Briefträger,

**[01:02:57]** sondern ein anderer, und hat dann das

**[01:02:59]** das Telefon angeschlossen, ne? Und äh,

**[01:03:02]** ähm, das war aber jetzt nicht so ein

**[01:03:04]** Stecker oder so, sondern da konnten Sie

**[01:03:06]** nichts mehr rausziehen oder Weiteres

**[01:03:07]** reinstecken, es war dann fest verbunden,

**[01:03:09]** also, quasi auch verplombt, ne?

**[01:03:11]** Und ähm, um dann über diese

**[01:03:13]** Telefonleitung Daten zu übertragen,

**[01:03:15]** musste man also den Telefonhörer

**[01:03:16]** letztlich und das Mikrofon anschließen

**[01:03:19]** an den Computer und da gab es eben

**[01:03:21]** solche Geräte, Modems genannt, äh, die

**[01:03:23]** haben also die Bits oder Bytes in

**[01:03:26]** Frequenzen umgewandelt, ne?

**[01:03:28]** Waren also verschieden hohe Töne, ne?

**[01:03:30]** Und da wurde das so gemacht, das war

**[01:03:31]** dann teilweise verboten, dann konnte es

**[01:03:33]** sogar ein Bußgeld geben,

**[01:03:35]** weil es eine Ordnungswidrigkeit war, ne?

**[01:03:37]** Na ja,

**[01:03:38]** schlimme alte Zeit, aber später gab es

**[01:03:40]** dann irgendwann genormte Anschlüsse, die

**[01:03:41]** Liberalisierung des Telefonmarktes, ne?

**[01:03:43]** Und dann konnte man einfach ein Gerät

**[01:03:44]** kaufen, anschließen, äh, wie Sie es dann

**[01:03:47]** auch kennen, und hatte man ein Modem

**[01:03:49]** und hat dann über die Telefonleitung mit

**[01:03:52]** bis zu, was war das, 64.000 Bit pro

**[01:03:54]** Sekunde, also, 14.4 glaube ich, Maximum,

**[01:03:57]** ah, nee, Maximum war glaube ich 56 K,

**[01:04:00]** ne, bei einer normalen Telefonleitung.

**[01:04:02]** Ähm, also, aus heutiger Sicht, äh, so

**[01:04:04]** wie Edge etwa, super langsam, äh, aber

**[01:04:07]** ja, das das ging dann eben, ne?

**[01:04:09]** Und ähnlich funktionieren auch

**[01:04:10]** Faxgeräte, dort werden eben diese

**[01:04:12]** Bildpunkte direkt gescannt, ne, schwarz

**[01:04:14]** und weiß, und dann mit zwei

**[01:04:15]** verschiedenen Frequenzen über die

**[01:04:17]** Telefonleitung gejagt, ne?

**[01:04:19]** Und äh,

**[01:04:21]** super alte Technologie, total schwierig,

**[01:04:23]** verwackelt, unscharf immer so ein Fax,

**[01:04:25]** aber die Freiberufler lieben es. Ich

**[01:04:27]** weiß nicht, warum, ne? Könnte die da

**[01:04:29]** auch stundenlang

**[01:04:30]** bekehren,

**[01:04:32]** auf sie einreden, wie auch immer, ne?

**[01:04:33]** Aber ähm, es ist ja bis heute so, ne?

**[01:04:36]** Man braucht irgendwie eine Unterlage vom

**[01:04:37]** Arzt oder so, ja, ich darf die Ihnen

**[01:04:39]** nicht per E-Mail zuschicken, aber ich

**[01:04:40]** kann sie Ihnen faxen.

**[01:04:42]** Das ist so sinnvoll, ne? Ich will mich

**[01:04:44]** jetzt nicht in Rage reden lassen, aber

**[01:04:46]** so arbeiten die halt, haben alle ihre

**[01:04:47]** Vorschriften, ne?

**[01:04:49]** Also, das Fax sollte wirklich verboten

**[01:04:50]** sein, aber es ist es heute noch.

**[01:04:52]** Ähm,

**[01:04:54]** ja, Teil der Informationstechnologie und

**[01:04:56]** ähm, dort steckt letztlich ein

**[01:04:57]** Telefonmodem drin, äh, weil das Ganze in

**[01:05:00]** schön überträgt. Die werden jetzt nicht

**[01:05:01]** unbedingt erzeugt,

**[01:05:03]** aber die Vorstellung, was so ein

**[01:05:04]** heutiges modernes Ding mit dem

**[01:05:06]** Telefonnetz und Fax machen kann, da wird

**[01:05:08]** ein Ton erzeugt, als MP3 codiert, dann

**[01:05:12]** wird es also übertragen, auf der

**[01:05:13]** Rückseite alles wieder umgekehrt, am

**[01:05:16]** Ende ein Bildpunkt.

**[01:05:18]** Also, wenn ich drüber nachdenke, finde

**[01:05:19]** ich es schon ein bisschen irre, ne? Aber

**[01:05:20]** gut, es funktioniert, man kann es

**[01:05:22]** einstecken und

**[01:05:24]** die Ärzte und Rechtsanwälte sind

**[01:05:25]** zufrieden. Und irgendwann kriegen wir

**[01:05:27]** sie.

**[01:05:29]** Das war wirklich mal verboten. Es hat

**[01:05:31]** nämlich tatsächlich auch ein paar

**[01:05:32]** Datenschutzverletzungen gehabt.

**[01:05:34]** Gut, andere Diskussion.

**[01:05:36]** Wechsel mal die Folie, sonst gerate ich

**[01:05:38]** wirklich in Rage.

**[01:05:40]** Ähm,

**[01:05:41]** wir unterscheiden eben so Netze, lassen

**[01:05:43]** wir mal so lokale Netze, ne, wie das

**[01:05:45]** WLAN oder das Ethernet, wo Sie sich

**[01:05:47]** irgendwo einstecken am zentralen Switch

**[01:05:49]** auf der Etage oder so, ne?

**[01:05:51]** Und Weitverkehrsnetze, wenn man es WAN

**[01:05:53]** auch bezeichnen will, also,

**[01:05:55]** Local Area Network oder Wide Area

**[01:05:57]** Network.

**[01:05:58]** Und ähm, dazu gehören dann eben auch

**[01:06:01]** äh, ja, die weiteren Funknetze außer der

**[01:06:03]** Telefonie

**[01:06:04]** oder Richtfunk, ne? Und eben diese

**[01:06:06]** Glasfaserverbindungen, die auch durch

**[01:06:08]** den Ozean gehen, da müssen Sie dann mit

**[01:06:10]** riesigen Kabeltrommeln abgewickelt

**[01:06:15]** von Deutschland nach USA und verlegt das

**[01:06:17]** so Unterseekabel, ne? Das finde ich eine

**[01:06:19]** spannende Technologie. Allerdings leider

**[01:06:21]** auch sehr verletzlich, wie Sie es auch

**[01:06:23]** gemerkt haben, auch aufgrund des äh,

**[01:06:25]** Ukraine-Krieges, ne?

**[01:06:26]** Man kann natürlich ein solches Seekabel

**[01:06:29]** doch sehr leicht beschädigen und sehr

**[01:06:31]** schwer bewachen, also,

**[01:06:33]** ist auch eine sehr lange Strecke, ne?

**[01:06:36]** Ähm, gut, da waren jetzt äh, dann z.B.

**[01:06:38]** Glasfaserkabel, aber da äh,

**[01:06:40]** selbe Problematik, es wurden auch schon

**[01:06:41]** Datenkabel äh, zerstört, manchmal wohl

**[01:06:44]** auch unabsichtlich, weil so ein Anker da

**[01:06:45]** irgendwie drüber geratscht ist.

**[01:06:47]** Aber andererseits ist der Meeresboden so

**[01:06:49]** groß, dass es schon erstaunlich ist, wie

**[01:06:52]** gut er dann getroffen hat, ne?

**[01:06:55]** Und ja, in Deutschland gibt es ja

**[01:06:56]** verschiedene Provider, die uns hier Bahn

**[01:06:58]** zur Verfügung stellen. Die Zahlen sind

**[01:07:00]** jetzt zwar drei Jahre alt, aber so viel

**[01:07:02]** hat sich nicht getan.

**[01:07:03]** Dann wissen Sie, es gibt hier so ein,

**[01:07:05]** zwei Marktführer und viele Kleine.

**[01:07:08]** Und aus irgendwelchen Gründen, die schon

**[01:07:10]** in vielen Talkshows äh, besprochen und

**[01:07:12]** zerredet wurden, ist es in Deutschland

**[01:07:15]** viel schlechter als in den meisten

**[01:07:16]** anderen europäischen oder westlichen

**[01:07:18]** Ländern, also, was die Versorgung mit

**[01:07:21]** Highspeed-Internet angeht,

**[01:07:23]** mit hohem Durchsatz.

**[01:07:25]** Irgendwie haben wir es nicht geschafft,

**[01:07:27]** da Schritt zu halten, ne? Also,

**[01:07:29]** es wird zwar langsam besser, aber äh,

**[01:07:31]** nein,

**[01:07:32]** äh, in anderen Ländern ist es dann doch

**[01:07:34]** noch sehr viel schneller.

**[01:07:35]** Das hatte mich einmal überrascht, das

**[01:07:37]** das war noch vor dem jetzigen

**[01:07:38]** Ukraine-Krieg, da habe ich mit

**[01:07:40]** ukrainischen Studierenden mal

**[01:07:41]** gesprochen, äh, ähm, die halt äh, also,

**[01:07:45]** das Land war dort zwar, also, die haben

**[01:07:46]** relativ weit an der russischen Grenze

**[01:07:48]** eben gewohnt, also, wie gesagt, noch vor

**[01:07:49]** dem

**[01:07:50]** äh, Angriff, ne? Da war die

**[01:07:52]** Infrastruktur schon hier und da etwas

**[01:07:53]** schwächer, ne? Es gab auch Gründe, warum

**[01:07:55]** die auch in Deutschland studieren

**[01:07:56]** wollten,

**[01:07:57]** aber es gab dort überall Glasfaser und

**[01:08:00]** verschiedene Provider, wo das einfach so

**[01:08:01]** in die Schornsteine, durch die Kamine

**[01:08:03]** verlegt und gut ist, und so hat man

**[01:08:05]** ganze Städte eben angeschlossen ans

**[01:08:06]** Glasfasernetz, ne?

**[01:08:08]** Also, die hatten alle Glasfaser, aber

**[01:08:09]** nicht unbedingt äh, sagen wir mal,

**[01:08:11]** stabile Energie- oder Wasserversorgung,

**[01:08:13]** aber gut, Glasfaser war kein Problem,

**[01:08:15]** ne?

**[01:08:16]** Und dann habe ich mich immer gewundert,

**[01:08:17]** warum es in Deutschland so schwierig

**[01:08:19]** ist. Und die waren buchstäblich

**[01:08:21]** schockiert, ungefähr vor zehn Jahren war

**[01:08:22]** das, buchstäblich schockiert,

**[01:08:25]** äh, wie schlecht die Internetversorgung

**[01:08:27]** hier ist, ne? Das wollten die wirklich

**[01:08:29]** nicht glauben.

**[01:08:31]** Ja, aber so.

**[01:08:32]** Da gab es also auch ein

**[01:08:33]** Studentenwohnheim, wo die waren,

**[01:08:35]** noch kein schnelles Internet, egal wie

**[01:08:37]** das heute ist.

**[01:08:40]** Gut, abschließend für heute, was wir uns

**[01:08:41]** noch angucken, ist das sogenannte

**[01:08:43]** OSI-Schichtenmodell,

**[01:08:45]** also,

**[01:08:46]** es heißt OSI-Modell, von der ISO

**[01:08:48]** standardisiert, deswegen heißt es auch

**[01:08:49]** OSI-ISO oder manchmal ISO-OSI-Modell.

**[01:08:52]** Sie sich nicht wundern, das ist kein

**[01:08:53]** Zahlendreher oder so, ein

**[01:08:54]** Buchstabendreher.

**[01:08:55]** Ähm,

**[01:08:57]** warum gibt es dieses Modell? Ich weiß,

**[01:08:58]** es wirkt für viele sehr theoretisch und

**[01:09:01]** dadurch auch so ein bisschen langweilig.

**[01:09:03]** Deswegen versuche ich da relativ

**[01:09:05]** systematisch nicht, also, auch relativ

**[01:09:07]** fix durchzugehen und es danach eher

**[01:09:09]** anzuwenden, aber versuchen Sie es mal,

**[01:09:13]** äh, sich das einmal zu vergegenwärtigen,

**[01:09:16]** ähm,

**[01:09:17]** um sich dem zu nähern, kann ich schon

**[01:09:18]** mal sagen, GDI brauchen Sie vor allem

**[01:09:20]** für diese sieben Schichten, die roten

**[01:09:22]** Schichten, also, die unteren, ne? Also,

**[01:09:24]** um Sie nicht ganz so viel vor der Brust,

**[01:09:26]** was ihr als Begrifflichkeiten lernen

**[01:09:27]** müssen.

**[01:09:29]** Und warum brauche ich überhaupt so ein

**[01:09:30]** Modell? Also, es ist super erfolgreich,

**[01:09:32]** äh

**[01:09:34]** wenn Sie mal hier drauf gucken, wir

**[01:09:35]** haben das mal eben diskutiert, ne? Ich

**[01:09:37]** kann hier 5 Volt Kabel stecken und eine

**[01:09:39]** Definition machen mit Takten und

**[01:09:41]** vielleicht Manchester-Codierung.

**[01:09:43]** Und hier kamen auch schon die Fragen,

**[01:09:44]** wie kann das anfangen, brauche ich dann

**[01:09:46]** eine Präambel oder ähnliches?

**[01:09:48]** Das ist natürlich erstmal so eine

**[01:09:50]** ingenieurwissenschaftliche

**[01:09:50]** Herausforderung und dafür gibt es dann

**[01:09:52]** natürlich auch Lösungen.

**[01:09:54]** Aber jemand, der sich auf dieses Problem

**[01:09:56]** konzentriert, der z.B. auch Kabel

**[01:09:58]** herstellt, ne? Kupfer oder Glasfaser

**[01:10:00]** oder vielleicht auch eine ganz neue

**[01:10:01]** Technik jetzt mal entwickelt oder so,

**[01:10:03]** ne? Irgendwas Supraleitendes oder so.

**[01:10:06]** Der würde sich jetzt hier vielleicht

**[01:10:08]** einbringen und schafft jetzt hier

**[01:10:10]** vielleicht auch ganz besondere

**[01:10:11]** Durchsätze und verkauft das dann auch an

**[01:10:13]** andere, aber wenn Sie jemanden, ne, der

**[01:10:15]** jetzt so eine Kabeltechnologie

**[01:10:16]** herstellt, fragen, ist das denn jetzt

**[01:10:19]** überhaupt kompatibel zu Streaming

**[01:10:22]** oder zu HTTP oder kann ich denn hier

**[01:10:24]** E-Mails übertragen, ne?

**[01:10:26]** Dann wird er Sie heute komisch angucken

**[01:10:28]** und sagen, das ist ein Kabel, ne?

**[01:10:31]** Was du damit überträgst, ist doch deine

**[01:10:33]** Sache, ne? Ich verkaufe Kabel, ich

**[01:10:35]** verkaufe eine Technologie über diese

**[01:10:37]** Kabel, ne? Ich bestimme hier, wie viel

**[01:10:39]** Volt oder wie viel Lichtblitze oder was

**[01:10:41]** immer da drüber geht. Ich verkaufe auch

**[01:10:43]** diese Endgeräte vielleicht, das ist

**[01:10:44]** meine Entwicklung, mein Beitrag zum

**[01:10:46]** Internet. Aber ob du jetzt Netflix

**[01:10:48]** guckst oder im Web surfst oder Spiele

**[01:10:50]** spielst,

**[01:10:52]** deine Sache, ne? Also, ich bin hier

**[01:10:55]** sozusagen nur für die unteren Schichten

**[01:10:56]** da.

**[01:10:57]** Und das ist bereits diese Idee des

**[01:10:59]** Schichtenmodells, ne? Ein Hersteller,

**[01:11:01]** der sich jetzt um Steckverbindungen, um

**[01:11:04]** Kabel und Frequenzen und Strom und sowas

**[01:11:06]** kümmert,

**[01:11:07]** der will nicht behelligt werden mit

**[01:11:09]** solchen Fragen, wie welche

**[01:11:10]** Escape-Sequenz brauche ich, um einen

**[01:11:12]** Mauszeiger zu bewegen, äh

**[01:11:13]** Tastatur-Cursor zu bewegen oder so, ne?

**[01:11:16]** Das soll bitte jemand anderes machen,

**[01:11:18]** ne?

**[01:11:19]** Und diese Aufgabenteilung,

**[01:11:21]** ne, diese äh

**[01:11:22]** diese Schichtung des Gesamtproblems der

**[01:11:24]** Vernetzung, die bildet dieses OSI-Modell

**[01:11:27]** ab. Letztlich willkürlich, ne? Also, wo

**[01:11:29]** man da eine Schicht einsetzt oder nicht,

**[01:11:31]** ne?

**[01:11:32]** Aber man muss es mal machen, wir sagen

**[01:11:33]** wir mal, es hat sich als sehr positiv

**[01:11:35]** herausgestellt, es zu tun. Dann kann

**[01:11:37]** nämlich z.B. der Kabelhersteller sagen,

**[01:11:40]** ne, ich kümmere mich nur um das Physical

**[01:11:42]** Layer, ne, die Bitübertragungsschicht,

**[01:11:44]** ne?

**[01:11:45]** Und alles weitere machen bitte andere.

**[01:11:48]** Dieses OSI-Modell legt also fest, welche

**[01:11:50]** Schichten es gibt und dann gibt es hier

**[01:11:52]** eine wichtige Idee,

**[01:11:54]** jede Schicht spricht nur mit der

**[01:11:56]** benachbarten Schicht, also da gibt es

**[01:11:58]** dann sowas wie eine API oder irgendein

**[01:11:59]** Interface jedenfalls, ne? Also,

**[01:12:02]** ähm, wie die beiden miteinander

**[01:12:04]** kommunizieren.

**[01:12:06]** Sehen Sie hier noch mal ein Beispiel,

**[01:12:07]** also, wenn Sie jetzt irgendwas für

**[01:12:08]** Schicht

**[01:12:09]** vier z.B. spezifizieren,

**[01:12:12]** dann muss irgendwie klar sein, wie die

**[01:12:13]** Schicht fünf sie vielleicht aufruft, ne?

**[01:12:15]** Oder wie sie dann die Daten auf Schicht

**[01:12:17]** drei verwalten, aber mit anderen haben

**[01:12:19]** Sie nichts zu tun. Sie haben also nur zu

**[01:12:21]** benachbarten Schichten eine

**[01:12:22]** Schnittstelle. Deswegen muss

**[01:12:25]** dieser äh

**[01:12:27]** Kabelhersteller, um bei dem Beispiel zu

**[01:12:28]** bleiben, sich auch nicht darum kümmern,

**[01:12:30]** ne, ob da HTTP oder Webübertragungen

**[01:12:33]** oder so oder E-Mail oder irgendwas oder

**[01:12:35]** ein Spiel läuft oder so.

**[01:12:37]** Er muss nur wissen, ne, wie die Schicht

**[01:12:40]** zwei über ihm mit ihm spricht, ne? Und

**[01:12:42]** äh dann z.B. die Kommunikation beginnt,

**[01:12:45]** ne? Die Codierung also startet oder so.

**[01:12:48]** Alles weitere sind nur Spielkram und das

**[01:12:51]** ist auch sinnvoll. Die Alternative wäre,

**[01:12:54]** dass einer alles herstellt, ne? Dann

**[01:12:56]** haben Sie das Problem mit diesen extrem

**[01:12:57]** großen Firmen so wie IBM, die sagen, ich

**[01:13:00]** stelle euch alles hin, das gesamte

**[01:13:01]** Computernetz inklusive WWW und Kabel,

**[01:13:04]** also jetzt, bevor das erfunden wurde,

**[01:13:06]** und dann sagten mit Hypertext und Grafik

**[01:13:08]** und allem.

**[01:13:09]** Na ja, aber dann ist

**[01:13:11]** innerhalb von IBM alles irgendwie

**[01:13:12]** gelöst, dann kann aber kein

**[01:13:13]** Kabelhersteller kommen und sagen, ich

**[01:13:15]** habe hier eine bessere Idee und sagt

**[01:13:17]** IBM, bei uns ist alles auf einem Bus,

**[01:13:18]** ne?

**[01:13:19]** Wäre es gar nicht über IBM besser dann

**[01:13:21]** an der Stelle.

**[01:13:22]** Was würde jeder große Hersteller so

**[01:13:24]** machen. Das ist nicht gut für uns

**[01:13:26]** Verbraucher oder für Firmen. Wir wollen

**[01:13:28]** ja auf jeder Schicht dann die

**[01:13:30]** Optimaltechnologie haben und das einfach

**[01:13:32]** zusammenstecken. Jedenfalls, das wäre so

**[01:13:34]** ein Wunsch, ne?

**[01:13:35]** Okay, also, dieses Modell wurde

**[01:13:36]** entwickelt, ne? Also, nachdem schon die

**[01:13:39]** Computernetze erstmal da waren, erstmal

**[01:13:40]** so merkte, okay, das das wird jetzt

**[01:13:42]** langsam hier Flügel. Wir brauchen aber

**[01:13:45]** so ein paar Absprachen, was

**[01:13:47]** was Interfaces und Standards angeht. Und

**[01:13:50]** da hat man diese Schichten eben

**[01:13:52]** entwickelt und sagt, man berührt sich

**[01:13:54]** nur zwischen den Schichten, nicht

**[01:13:56]** übergreifend, ne?

**[01:13:58]** Gut, dann gehen wir die schnell durch.

**[01:13:59]** Die Bitübertragungsschicht haben wir

**[01:14:01]** letztlich schon diskutiert, ne, auf

**[01:14:03]** diesem Beispiel. Ähm, wer also etwas für

**[01:14:06]** die Bitübertragungsschicht herstellt,

**[01:14:07]** spezifiziert Protokolle, ne? Also,

**[01:14:10]** Protokolle sind da Verabredungen, was

**[01:14:12]** geht in welcher Reihenfolge, welche

**[01:14:14]** Daten gehen übers Netz oder so,

**[01:14:16]** entwickelt, ne?

**[01:14:17]** Ähm, der kümmert sich z.B. um Kabel und

**[01:14:19]** Steckverbindungen, um Strom,

**[01:14:23]** äh Biegeparameter,

**[01:14:24]** ne? Also,

**[01:14:25]** äh Einstrahlungen oder auch äh

**[01:14:28]** Umweltparameter, ne? Wie heiß darf man

**[01:14:30]** das werden, wie stark darf man das

**[01:14:32]** wackeln oder so, ne?

**[01:14:33]** All das ist Physical Layer, ne?

**[01:14:35]** Da wird also festgelegt, wir benutzen

**[01:14:37]** ein Kupfer-Koaxialkabel mit, keine

**[01:14:39]** Ahnung, 1 cm Durchmesser oder so. Das

**[01:14:41]** ist die nachgemessene, glaube ich, etwas

**[01:14:43]** weniger.

**[01:14:44]** Genau.

**[01:14:45]** Okay, Anschlüsse und Kabel, ne? Also,

**[01:14:48]** der E-Techniker, der ist hier auf jeden

**[01:14:50]** Fall gefordert, auch der Elektriker, ne?

**[01:14:53]** Darüber

**[01:14:54]** kann man mit eins und zwei auch bei

**[01:14:56]** einigen Technologien zusammengefasst wie

**[01:14:57]** WLAN, ne? Das kann man durchaus machen,

**[01:14:59]** aber erstmal gibt es eben eine klare

**[01:15:01]** Zuständigkeit, welche Schichten Sie

**[01:15:03]** bedienen mit Ihrer Technologie.

**[01:15:05]** Darüber ist dann eine Sicherungsschicht,

**[01:15:07]** ne?

**[01:15:08]** Und jetzt wird z.B. auch festgelegt

**[01:15:09]** hierfür, ne?

**[01:15:11]** Ja, wie viele Bits übertrage ich denn so

**[01:15:13]** auf einmal? Später wird das ja

**[01:15:15]** vielleicht zum Datenpaket werden und

**[01:15:17]** dann ist es ja mal interessant,

**[01:15:20]** ist das vielleicht ein Kilobyte oder

**[01:15:22]** mehr, ne? Oder sind es kürzere

**[01:15:23]** Nachrichten, die so in einem Rutsch

**[01:15:25]** übertragen werden und wie kündige ich

**[01:15:28]** das an, ne? Und wie mache ich auch eine

**[01:15:30]** eine Fehlerkorrektur? Man kann ja sagen,

**[01:15:32]** man macht da eine Prüfsumme, okay, muss

**[01:15:35]** man mal standardisieren, ne? Also, wer

**[01:15:36]** macht die Prüfsumme und an welcher

**[01:15:38]** Stelle?

**[01:15:39]** Und ähm,

**[01:15:41]** das passiert dann eben auf Schicht zwei.

**[01:15:43]** Dort wird dann auch eine

**[01:15:44]** Empfängeradresse festgelegt, ne?

**[01:15:47]** Hatte ich ja schon gesagt, wir benutzen

**[01:15:48]** dieses Antennenkabel, also, Sie haben es

**[01:15:50]** vielleicht als Antennenkabel

**[01:15:51]** kennengelernt, z.B. für Ethernet.

**[01:15:54]** Im Prinzip bis heute, aber heute gibt es

**[01:15:56]** ja Switch-Netzwerke, das ist ein Hinweis

**[01:15:58]** für Profis, die sich jetzt wundern.

**[01:16:00]** Worauf will ich hinaus? Alle Teilnehmer

**[01:16:02]** hängen an einem Kabel, das heißt, Sie

**[01:16:04]** haben die selbe Situation wie in einem

**[01:16:05]** Funknetz. Wenn Sie etwas aufs Netzwerk

**[01:16:07]** senden, empfangen das erstmal alle

**[01:16:10]** angeschlossenen Teilnehmer.

**[01:16:12]** Sie wollen aber nur einen vielleicht

**[01:16:13]** erwischen, ne? Also, Sie wollen

**[01:16:14]** vielleicht was ausdrucken, das heißt,

**[01:16:16]** Sie senden was an den Drucker, aber alle

**[01:16:18]** anderen im Netzwerk empfangen das

**[01:16:20]** Datagramm ebenfalls, ne?

**[01:16:23]** Sie brauchen also eine Adressierung, wo

**[01:16:24]** drin steht, lieber Drucker, druck das

**[01:16:26]** aus. Und die anderen, die das Signal

**[01:16:28]** eben auch hören,

**[01:16:29]** die ignorieren das, weil am Anfang steht

**[01:16:31]** lieber Drucker, ne?

**[01:16:33]** Also, hier brauche ich eine

**[01:16:34]** Hardware-Adresse,

**[01:16:35]** nennen wir auch MAC-Adresse bei heutigen

**[01:16:37]** Netzwerken, steht hier auch.

**[01:16:40]** Und es einmal für immer gesagt zu haben,

**[01:16:42]** MAC-Adresse steht für

**[01:16:43]** Media Access Control, ne? Also,

**[01:16:46]** Zugriff aufs Medium. Es hat nichts mit

**[01:16:48]** Apple zu tun, ne? Also,

**[01:16:50]** äh es gibt manchmal so dieses, ne,

**[01:16:52]** können Sie mir eine MAC-Adresse sagen?

**[01:16:53]** Nö, ich habe Linux.

**[01:16:56]** Wenn du das umgekehrt sagst, aber ja.

**[01:16:58]** Es hat jedenfalls nichts mit Mac zu tun.

**[01:17:00]** Okay, das ist die Sicherungsschicht,

**[01:17:01]** Data Link Layer, ne? Also, hier ist

**[01:17:04]** Fehlerkorrektur, hier sind die

**[01:17:05]** Hardware-Adressen,

**[01:17:07]** ne?

**[01:17:07]** WLAN z.B. wäre Schicht eins und zwei,

**[01:17:10]** Frequenzen Schicht eins und jetzt, ne,

**[01:17:12]** Prüfsumme und so weiter in Schicht zwei.

**[01:17:14]** Ethernet ist auch Schicht zwei mit

**[01:17:16]** logischen Grenzen.

**[01:17:18]** Aber es gibt noch Schichten darüber.

**[01:17:20]** Und das nächste ist diese

**[01:17:21]** Vermittlungsschicht, dann sehen Sie auch

**[01:17:23]** schon, da steht Transport von Daten

**[01:17:25]** zwischen den Netzen, ne?

**[01:17:28]** Weil wir haben zwar verschiedene

**[01:17:29]** Netzwerktechnologien, die möglich sind,

**[01:17:31]** aber die Datenpakete laufen ja durch,

**[01:17:33]** ne? Also, es kann sein, in der Firma

**[01:17:35]** eins, ne, ist alles über Kupferkabel

**[01:17:37]** verbunden und dann Ethernet. In der

**[01:17:39]** Firma zwei gibt es hier einen Token Ring

**[01:17:42]** oder das ist durch keinen mehr

**[01:17:43]** erkennbar,

**[01:17:44]** Glasfasernetz oder irgendeine andere

**[01:17:45]** Technologie und da muss dieses

**[01:17:47]** Datenpaket ja rüberwandern, also von

**[01:17:50]** einer Firma zur anderen über

**[01:17:52]** verschiedene Nodes, wie Sie es auf der

**[01:17:53]** Grafik gesehen hatten. Kurzum, ich

**[01:17:56]** brauche ein Protokoll, was dann

**[01:17:58]** verschiedene Technologien auf Schichten

**[01:18:00]** eins und zwei verbindet, ne?

**[01:18:03]** Und das ist eben die

**[01:18:04]** Vermittlungsschicht.

**[01:18:06]** Es ist fast schon schade, dass ich das

**[01:18:07]** brauche, weil der Overhead ist enorm auf

**[01:18:09]** Schicht drei, das ist z.B. das

**[01:18:11]** Internetprotokoll, ne? Das ist auf

**[01:18:12]** Schicht drei, da werden die IP-Adressen

**[01:18:14]** geboren, ne?

**[01:18:15]** Habe ich also wieder eine neue

**[01:18:16]** Adressierung. Das heißt, die Pakete

**[01:18:18]** haben schon eine Hardware-Adresse und

**[01:18:20]** eine Internetadresse.

**[01:18:22]** Sie merken, es ist wirklich ein bisschen

**[01:18:23]** viel Overhead, aber es geht halt nicht

**[01:18:25]** ohne.

**[01:18:26]** Wahrscheinlich diskutieren wir dann in

**[01:18:27]** der nächsten Vorlesung mal kurz oder

**[01:18:29]** übernächsten, was passieren würde, wenn

**[01:18:30]** wir darauf verzichten und man kommt

**[01:18:32]** schon sehr weit ohne Schicht drei, aber

**[01:18:34]** nicht weltweit.

**[01:18:38]** Das ist diese Schicht drei, und jetzt

**[01:18:41]** können Datenpakete wandern zwischen

**[01:18:43]** verschiedenen Netzen und um die Welt

**[01:18:45]** geschickt werden. Die finden ihre Route,

**[01:18:47]** ne? Es gibt extra hier Geräte, die das,

**[01:18:49]** sogenannte Router,

**[01:18:50]** die das auswerten, diese

**[01:18:52]** Adressinformationen

**[01:18:53]** und dann wissen, wohin so ein Paket

**[01:18:55]** weitergeschickt wird, ne?

**[01:18:56]** Und immer am Ziel wird dann gefragt,

**[01:18:58]** okay, jetzt brauche ich hier wieder eine

**[01:18:59]** MAC-Adresse, damit ich das über ein

**[01:19:01]** Kupfer-Koaxialkabel vielleicht zustellen

**[01:19:03]** kann oder so, ne?

**[01:19:04]** Das ist dann das Interface zur Schicht

**[01:19:06]** zwei, deswegen steht hier auch

**[01:19:07]** Ermittlung der physikalischen

**[01:19:09]** MAC-Adresse, ne?

**[01:19:10]** Also, unterhalten sich also Schicht zwei

**[01:19:12]** und Schicht drei, das Interface gibt es,

**[01:19:14]** aber nicht darunter,

**[01:19:16]** ne? Also, dem Internetpaket ist wiederum

**[01:19:18]** egal, wie viel Volt

**[01:19:20]** äh da laufen, das wäre dann zu 1.

**[01:19:24]** Das reicht aber noch nicht,

**[01:19:27]** selbst für das reine Netzwerk brauchen

**[01:19:28]** wir noch eine Schicht,

**[01:19:30]** weil auch wenn wir Daten jetzt rund um

**[01:19:32]** die Welt schicken können,

**[01:19:34]** was wollen die eigentlich

**[01:19:34]** repräsentieren, ne? Also, wenn ich jetzt

**[01:19:36]** so ein IP-Paket an Drucker sende,

**[01:19:39]** was soll er damit machen? Im Zweifel

**[01:19:41]** ausdrucken. So war es auch am Anfang mit

**[01:19:43]** der seriellen Schnittstelle, da habe ich

**[01:19:45]** ein ASCII-A gesandt und der Drucker hat

**[01:19:47]** ein A gedruckt, ne?

**[01:19:48]** Aber heute ist ein Drucker vielleicht

**[01:19:50]** ein Netzwerkdrucker und nicht mehr nur

**[01:19:51]** an einen Rechner angeschlossen

**[01:19:53]** und

**[01:19:54]** ich habe vielleicht noch eine

**[01:19:55]** Webschnittstelle,

**[01:19:57]** ich kann da irgendwas nachgucken oder

**[01:19:58]** umstellen. Also muss der Drucker auch

**[01:20:00]** verschiedene Services auseinanderhalten.

**[01:20:02]** Er muss die Pakete zusammensetzen können

**[01:20:05]** und bei einer sehr großen

**[01:20:07]** Datenübertragung übers Internet brauche

**[01:20:10]** ich auch Regelungen, was mache ich denn

**[01:20:12]** im Falle eines Staus, ne? Also, wie wird

**[01:20:14]** da priorisiert, wie kann ich

**[01:20:16]** signalisieren, Achtung, ein bisschen

**[01:20:17]** langsamer oder jetzt wieder mehr Daten

**[01:20:19]** oder so, ne?

**[01:20:21]** Das macht die Schicht 4.

**[01:20:23]** Also, die kümmert sich dann

**[01:20:25]** um die eigentliche Transmission, sie

**[01:20:27]** macht also den Verbindungsaufbau und

**[01:20:29]** Verbindungsabbau,

**[01:20:31]** sie sagt dann dazwischen, wenn Daten

**[01:20:32]** übertragen werden, viele Pakete, die

**[01:20:34]** kommen in die richtige Reihenfolge auch

**[01:20:35]** an,

**[01:20:36]** ne? Und kümmern sich um diese

**[01:20:38]** Verwaltung, ne?

**[01:20:40]** Das ist hier das Transmission Control

**[01:20:42]** Protocol heutzutage in den meisten

**[01:20:44]** Internetverbindungen

**[01:20:45]** und kurz TCP, deswegen wir also TCP/IP

**[01:20:49]** so als die Internetprotokollfamilie

**[01:20:51]** ansehen

**[01:20:52]** und TCP gehört eben zu Schicht 4.

**[01:20:54]** Also, alles rund um Staus, kann man sich

**[01:20:56]** merken, und die Unterscheidung, ne? Ist

**[01:20:59]** das jetzt ein Drucken, ist das ein Web-

**[01:21:01]** oder ist das ein Mail-Paket oder so, ne?

**[01:21:03]** Das wird auf TCP-Ebene

**[01:21:05]** in der Regel

**[01:21:07]** entschieden, ne?

**[01:21:09]** Wie gesagt, diese vier roten Schichten,

**[01:21:11]** die müssen Sie bitte

**[01:21:13]** in der GDI-Klausur auseinanderhalten,

**[01:21:15]** aber auch danach, ne?

**[01:21:17]** Ähm,

**[01:21:18]** diese grünen Schichten da drüber, die

**[01:21:20]** haben Sie vielleicht eher in so einer

**[01:21:21]** Vorlesung, wo es dann um Programmieren

**[01:21:22]** geht oder so, im Fokus, ne?

**[01:21:25]** Aber man kann ja mal sagen, wo hier auch

**[01:21:26]** Grenzen sind.

**[01:21:28]** Und

**[01:21:29]** wir gucken deswegen noch mal kurz rein,

**[01:21:31]** ne? Also, auf der Schicht 5,

**[01:21:33]** Kommunikationsschicht, Session Layer

**[01:21:35]** auch genannt,

**[01:21:36]** da geht es schon um den

**[01:21:37]** Verbindungsaufbau, also, das Signal,

**[01:21:40]** liebes TCP auf Schicht 4, bau mal eine

**[01:21:42]** Verbindung auf zu

**[01:21:45]** irgendeinem Rechner, vielleicht gibt es

**[01:21:46]** danach auch so was wie Username und

**[01:21:48]** Passwort, ne?

**[01:21:50]** Das wird also auf Schicht 5

**[01:21:52]** geregelt, ne? Also,

**[01:21:53]** An- und Abmeldungen und und diese

**[01:21:55]** Dialogsteuerung, die Sie unten gesehen

**[01:21:57]** hatten auf meinem bunten

**[01:21:59]** Terminalfenster, ne?

**[01:22:01]** Darüber noch Präsentation, also, die

**[01:22:04]** Festlegung,

**[01:22:06]** sind die Daten verschlüsselt, sind die

**[01:22:08]** in ASCII oder sind die in Unicode UTF-8

**[01:22:10]** codiert oder irgendwas anderes, ne?

**[01:22:13]** Wir merken, wir gehen schneller drüber,

**[01:22:15]** weil da wird es keine Aufgaben zu geben.

**[01:22:17]** Es gibt Aufgaben zu 1 bis 4.

**[01:22:19]** Und ganz oben ist die Anwendungsschicht,

**[01:22:21]** dann die Bestandteile, die von den

**[01:22:23]** eigentlichen Anwendungsprogrammen

**[01:22:25]** dann angezogen werden, verwendet werden,

**[01:22:27]** also,

**[01:22:28]** Interprozesskommunikation

**[01:22:30]** ist so ein Unterbegriff darunter fassen,

**[01:22:32]** ansonsten Kommunikationsschnittstelle

**[01:22:33]** für den Benutzer.

**[01:22:36]** Okay, also, wie gesagt, an diesen sieben

**[01:22:38]** Schichten, die sollten Sie möglichst

**[01:22:41]** bald erlernen und können. Das ist hier

**[01:22:43]** extra noch mal so eine Folie mit einer

**[01:22:45]** Zusammenfassung und ein Tipp für die

**[01:22:46]** Erstsemester. Ich weiß, einige von Ihnen

**[01:22:49]** sind noch sehr unbeleckt, was was

**[01:22:51]** Computernetze angeht, ne?

**[01:22:53]** Und

**[01:22:54]** einige haben vielleicht die Begriffe

**[01:22:55]** jetzt auch zum ersten Mal so richtig

**[01:22:56]** gehört oder zum ersten Mal mussten Sie

**[01:22:59]** zuhören dabei,

**[01:23:00]** früher vielleicht gedacht, interessiert

**[01:23:02]** mich nicht so.

**[01:23:05]** Ja, der Haupttipp ist eben, gucken Sie,

**[01:23:07]** wann ist Schicht 2 und wann ist Schicht

**[01:23:08]** 3 betroffen, ne? Also, Internet ist

**[01:23:10]** Schicht 2, Internetprotokoll, die

**[01:23:12]** IP-Adresse ist Schicht 3 und wenn Sie

**[01:23:14]** dann andere Technologien sehen, immer

**[01:23:16]** gucken, auf welcher Ebene bin ich hier,

**[01:23:18]** kann ich da eine beliebige Hardware

**[01:23:20]** drunter packen, ne? Dann ist es

**[01:23:21]** wahrscheinlich Schicht 3 oder höher, ne?

**[01:23:23]** Oder bin ich hier im Bereich, wo es

**[01:23:25]** irgendwie eine Rolle spielt, ob die

**[01:23:27]** Steckverbindung hält oder nicht, dann

**[01:23:29]** ist es sicherlich nicht Schicht 3,

**[01:23:30]** sondern eher Schicht 2 oder

**[01:23:32]** wahrscheinlich sogar Schicht 1, ne?

**[01:23:33]** Also, die Steckverbindung wäre dann

**[01:23:37]** Ähm, auch dazu gibt es eine

**[01:23:38]** Übungsaufgabe,

**[01:23:40]** dass Sie da so ein bisschen firm mit

**[01:23:41]** werden.

**[01:23:42]** Aber rechnen Sie immer damit, bis Sie

**[01:23:43]** hier Bachelor oder sogar Master haben,

**[01:23:45]** Sie treffen mich irgendwo auf dem Flur

**[01:23:47]** und ich frag Sie direkt, und, welche

**[01:23:48]** Schicht ist das, wenn Sie mir irgendwas

**[01:23:49]** erzählt haben oder so, ne?

**[01:23:51]** Haben wir so ein Protokoll, ne? Das

**[01:23:52]** verteilt Daten zwischen Datenbanken und

**[01:23:54]** so, meistens, ich kann da nicht anders,

**[01:23:56]** ne?

**[01:23:57]** Frag ich dann direkt, und, wo ist die

**[01:23:58]** Schicht oder so, ne?

**[01:24:01]** Dann wäre es gut, wenn Sie eine Antwort

**[01:24:02]** parat haben.

**[01:24:04]** Abschließend für heute wollen wir das

**[01:24:06]** noch einmal kurz üben.

**[01:24:08]** Und zwar ist es mal ganz einfach. Sie

**[01:24:10]** haben eine Festplatte

**[01:24:12]** mit einem Terabyte, ne? Also,

**[01:24:14]** umgangssprachlich eine

**[01:24:14]** Terabyte-Festplatte.

**[01:24:16]** Und Sie haben Sie so eine, na ja,

**[01:24:18]** langsame Inhouse-

**[01:24:20]** Switch-Verbindung

**[01:24:22]** mit 100 Mbit.

**[01:24:25]** Wie lange dauert das eigentlich, so eine

**[01:24:27]** Festplatte da drüber zu nudeln, ne?

**[01:24:28]** Also, zu zu kopieren, zu replizieren

**[01:24:31]** oder so?

**[01:24:34]** Sie müssen es nicht unbedingt im Kopf

**[01:24:35]** ausrechnen können, aber was muss ich

**[01:24:37]** denn in den Term schreiben?

**[01:24:41]** Das ist so ein typisches Partywissen

**[01:24:42]** Informatik, ja, ich habe hier einen 100

**[01:24:44]** Mbit-Switch und eine Terabyte-Platte,

**[01:24:46]** wie lange dauert das eigentlich, die zu

**[01:24:47]** kopieren?

**[01:24:55]** Ja? Ja, ich muss bei Terabyte erstmal

**[01:24:57]** drauf achten, dass es die komplette

**[01:24:59]** Zweierbasis ist, also, 1024.

**[01:25:02]** Zweierbasis 1024,

**[01:25:05]** beim Terabyte meinen Sie?

**[01:25:07]** Genau, wie viele Bytes sind das denn

**[01:25:09]** insgesamt? Zwei hoch?

**[01:25:13]** Können gerne auch die anderen reinrufen,

**[01:25:15]** ich wollte jetzt die Kommilitonin da

**[01:25:16]** nicht festnageln.

**[01:25:18]** Ja? Zwei hoch 40. Zwei hoch 40, da sind

**[01:25:21]** noch welche, genau. Also, zwei hoch 40

**[01:25:23]** Bytes, ja?

**[01:25:25]** Okay, was muss ich damit rechnen?

**[01:25:29]** Plus, minus, mal, geteilt durch?

**[01:25:34]** Ja? Mal acht und dann durch

**[01:25:36]** Warum mal acht? Weil wir Bytes haben und

**[01:25:39]** Bits. Sehr gut, jetzt habe ich die Bits

**[01:25:42]** und geteilt durch, ja?

**[01:25:44]** Und dann durch

**[01:25:47]** 100 Mbit

**[01:25:49]** pro

**[01:25:50]** 100 Sekunden,

**[01:25:53]** Machen Sie aus dem M direkt

**[01:25:56]** eine Zahl, dann schreiben Sie unten also

**[01:25:58]** Bits

**[01:25:59]** hier oben

**[01:26:01]** und die Einheiten zuzuschreiben und wie

**[01:26:04]** viele Mbit pro Sekunde, also, wie viele

**[01:26:05]** Mbit pro Sekunde unten? 100 mal

**[01:26:08]** 10 hoch 6. Genau das nicht, was Zeit und

**[01:26:10]** Scheiß jetzt nicht hin,

**[01:26:12]** aber das ist ein üblicher Denkfehler an

**[01:26:14]** der Stelle, tatsächlich haben wir hier

**[01:26:16]** Zehnerpotenzen im Netzdurchsatz, das ist

**[01:26:17]** so eine blöde Ausnahme, ja?

**[01:26:20]** 10 hoch 6.

**[01:26:22]** 100 mal 10 hoch 6

**[01:26:25]** Bits pro Sekunde, genau.

**[01:26:29]** Dann sehen Sie nämlich auch, die Bits

**[01:26:30]** werden rausgekürzt und die Sekunden

**[01:26:32]** kommen in den

**[01:26:33]** Zähler, ne? Also, hier kommt eine Zeit

**[01:26:35]** raus, ne?

**[01:26:37]** Und die Sekunden

**[01:26:40]** kann man mal ungefähr 26 Stunden

**[01:26:43]** Also, genau genommen 24, noch was, muss

**[01:26:45]** ich es noch mal etwas genauer sagen,

**[01:26:47]** 24,4 oder so. Ähm, das wollte ich zum

**[01:26:50]** Abschluss noch erwähnen. Habe aber noch

**[01:26:52]** eine Minute

**[01:26:54]** so eine Folie vorbereitet.

**[01:26:56]** Und erstmal, die Rechnung war richtig,

**[01:26:57]** zwei hoch 40 mal acht durch 10 hoch

**[01:26:59]** acht, ne? Oder 100 mal 10 hoch sechs

**[01:27:01]** durch 10 hoch acht, ne?

**[01:27:02]** Macht dann so ca. 88000 Sekunden, das

**[01:27:06]** sind 24,4 Stunden. Also, erstmal, es

**[01:27:08]** dauert einen guten Tag, ne? Also,

**[01:27:11]** wird nicht Tag und Nacht damit gemeint,

**[01:27:13]** ne?

**[01:27:14]** Allerdings, diese 100 Mbit, das ist ja,

**[01:27:17]** das ist, also, ist nicht nur das

**[01:27:18]** Maximum, sondern das ist auch alles, was

**[01:27:21]** übertragen wird und Sie übertragen ja

**[01:27:23]** nicht nur Daten, sondern auch

**[01:27:24]** Steuersignale, Prüfsummen hatten wir

**[01:27:26]** schon, Adressierungsdaten

**[01:27:28]** und manchmal ist der auch, ne? Also,

**[01:27:31]** gibt es mal einen kurzen Hiccup oder so

**[01:27:32]** und dann lässt er auch mal einen

**[01:27:33]** Zeitschlitz aus, weil er irgendwas

**[01:27:35]** vorbereitet, der Computer oder das

**[01:27:36]** Netzwerkinterface.

**[01:27:38]** Also, kurz um, Sie haben nicht 100 %.

**[01:27:41]** Ich rechne selbst immer

**[01:27:43]** mit Sicherheit dann 10 % Overhead, das

**[01:27:46]** ist ein bisschen viel, aber das meine

**[01:27:47]** ich so mit Sicherheit, ne?

**[01:27:48]** Und tatsächlich gibt es da so Werte aus

**[01:27:50]** der Praxis, dann sehen Sie,

**[01:27:52]** 94 % schafft man,

**[01:27:55]** also, 6 % Overhead-Verlust, ne?

**[01:27:58]** Deswegen kommen da hier noch ein, zwei

**[01:28:00]** Stunden hinzu, aber

**[01:28:01]** ca. 26 Stunden haben Sie also die

**[01:28:04]** Festplatte kopiert.

**[01:28:08]** Und noch schnell die letzte Minute, war

**[01:28:10]** mir nur möglich,

**[01:28:12]** also, heute gibt es auch keine

**[01:28:13]** Übungszettel so.

**[01:28:16]** Noch eine Latenzaufgabe,

**[01:28:18]** was muss man denn hier rechnen, ne? Sie

**[01:28:20]** kennen vielleicht diese Satelliten, die

**[01:28:21]** immer am selben Punkt im Himmel stehen,

**[01:28:23]** ne? Also, wo z.B. diese

**[01:28:26]** äh Sat-Schüssel ausgerichtet wird, was

**[01:28:28]** ich Astra 1C oder keine Ahnung, wie er

**[01:28:30]** jetzt heißt, ne? Die sind so hoch, dass

**[01:28:32]** sie sich quasi genauso schnell drehen

**[01:28:34]** wie die Erde um sich selbst.

**[01:28:36]** Daraus folgt so eine Höhe von 36000

**[01:28:39]** ähm

**[01:28:40]** Kilometern, wie man äh Quatsch.

**[01:28:42]** Wird noch 36000 km über der Erde und das

**[01:28:45]** ist die Höhe.

**[01:28:46]** Ähm, wie lange braucht denn so ein

**[01:28:48]** Datenpaket, wenn es über so einen

**[01:28:49]** Satelliten übertragen wird?

**[01:28:53]** Ja? 36 Millionen Meter durch 299000

**[01:28:59]** Meter pro Sekunde. Also,

**[01:29:00]** Lichtgeschwindigkeit, genau, wir sagen

**[01:29:02]** so 300000 km pro Sekunde über den

**[01:29:04]** Daumen, genau, das ist, also, Funkwellen

**[01:29:06]** ist wie Lichtwellen, genau.

**[01:29:08]** Und im Zähler hatten Sie die 36, das

**[01:29:12]** kleine Denkfehler drin, sonst war der

**[01:29:13]** Ansatz super, ja? Braucht man zweimal,

**[01:29:16]** also, Downlink. Genau, Up und Down, das

**[01:29:18]** heißt wir haben die Strecke doppelt,

**[01:29:20]** sind 72000 km.

**[01:29:22]** Da merken Sie trotz der

**[01:29:23]** Lichtgeschwindigkeit, das ist gar nicht

**[01:29:25]** so wenig.

**[01:29:29]** 72000 km durch die Lichtgeschwindigkeit,

**[01:29:31]** hier gerundet auf 300000, sind hier so

**[01:29:33]** 250 ms

**[01:29:36]** mindestens, weil dazu kommt dann noch

**[01:29:38]** das, was die Hardware braucht an Latenz,

**[01:29:40]** um diese Pakete zu dekodieren und weiter

**[01:29:42]** zu schicken und so. Vielleicht auch hier

**[01:29:44]** Prüfsummen oder erstmal zu bilden.

**[01:29:46]** Also so rund eine Viertelsekunde Latenz,

**[01:29:49]** deswegen gibt es keinen erfolgreichen

**[01:29:51]** Ego-Shooter-Gamer mit einer

**[01:29:53]** Satellitenverbindung.

**[01:29:55]** Das wäre doch

**[01:29:57]** extrem schlecht im Vergleich zu dem Ping

**[01:29:58]** von unter 10 ms.

**[01:30:00]** Hier allein nur die Strecke zum

**[01:30:02]** Satelliten, wie gesagt, die anderen

**[01:30:03]** Router und so weiter kommen ja noch

**[01:30:05]** hinzu.

**[01:30:06]** Genau, das wär's auch für heute,

**[01:30:08]** dann sehen wir uns gleich bei der Übung.

**[01:30:10]** Schöne Woche.

