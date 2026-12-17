# Grundlagen der Informatik und Computernetze (Vorlesung 01)

- **Video-ID:** `Tufu067h8Rw`
- **URL:** https://www.youtube.com/watch?v=Tufu067h8Rw&list=PLqIUu1-N8ToP3QLuDxn7EvKLoxeKfEXyU&index=1
- **Abschnitt:** Vorlesung 01
- **Sprache:** de (automatisch (ASR))

## Transkript

**[00:01]** Ja, schönen guten Morgen und Glück auf.

**[00:04]** Ich begrüße Sie in K Blindford.

**[00:07]** Wir haben ein leichtes Echo. Moment,

**[00:08]** also Feedback,

**[00:12]** das wä auf Dauer anstrengend. So, jetzt

**[00:15]** müss besser sein. Ja, noch mal herzlich

**[00:17]** willkommen. Schönen guten Morgen. Ich

**[00:19]** begrüße Sie zu Ihrer allerersten

**[00:20]** Vorlesung. Also jedenfalls für die

**[00:22]** meisten von ihnen, sie sind ja

**[00:23]** Erstemester, es gibt Ausnahmen, aber für

**[00:27]** Sie ist dann die erste Woche, der erste

**[00:29]** Tag, die allererste Vorlesung. Von daher

**[00:32]** wünsche ich noch einen sehr guten Start

**[00:33]** hier an der Hochschule.

**[00:36]** Hierher haben Sie schon mal geschafft.

**[00:38]** Mein Name ist Ulrich Grewler. Ich lese

**[00:39]** diese Vorlesung. Das ist hier die

**[00:41]** Sprechweise, ne? Wir lesen Vorlesungen

**[00:43]** an der an der Hochschule, Grundlagen der

**[00:46]** Informatik und Computernetze.

**[00:48]** Äh werde mich gleich noch ein bisschen

**[00:50]** vorstellen zum Inhalt. Möchte ich sie so

**[00:53]** ein bisschen beruhigen. Grundlagenfächer

**[00:54]** mal auf so ein Ruf so besonders schwer

**[00:56]** zu sein. Das ist eigentlich nur

**[00:58]** Partywissen Informatik. Ja, also viele

**[01:01]** Grundlagen, viele Themen, die wir so ein

**[01:03]** bisschen anreißen. Vielleicht haben Sie

**[01:05]** ja schon mal erlebt, sie waren auf einer

**[01:06]** Party und jemand fragt sie, ne, was

**[01:08]** macht eigentlich eine Touring Maschine

**[01:10]** oder wie funktioniert das mit den

**[01:11]** hexadezimalen Zahlen? Genau, das ist

**[01:14]** manchmal schwierig zu beantworten. Das

**[01:16]** lernen Sie dann hier in der Vorlesung,

**[01:17]** dass sie kurze knackige Antworten geben

**[01:20]** können und schneller ans Buffet können.

**[01:23]** Ich mache diesen Job hier,

**[01:24]** Hochschullehrer, Professor, schon seit

**[01:27]** 17 Jahren äh zu meinem Erschrecken

**[01:29]** festgestellt.

**[01:30]** Da hat sich in der Zeit einiges

**[01:32]** verändert, aber ich war vorher noch an

**[01:34]** anderen Hochschule. Diese gibt's noch

**[01:35]** nicht so lange. Ähm, trotzdem mache ich

**[01:38]** das immer wieder gerne,

**[01:39]** Grundlagenvorlesungen zu lesen. Schönen

**[01:42]** guten Morgen. Kann ich Sie kurz

**[01:43]** begrüßen? Mein Name ist Gerevelaer.

**[01:45]** Hallo. Hallo. Hallo. Kann ich Sie kurz

**[01:48]** begrüßen? Höflicherweise. Mein Name ist

**[01:51]** Grevler. Meine Freunde nennen mich Ulli.

**[01:53]** Sie nennen mich Professor Greveler und

**[01:54]** sie sind

**[02:01]** üblich mit Nachnamen tatsächlich hier.

**[02:02]** Herm,

**[02:06]** herzlich willkommen. Nehmen Sie ruhig

**[02:08]** Platz. Es gibt übrigens auch oben eine

**[02:10]** Tür, da kann man reinkommen, wenn man zu

**[02:11]** spät kommt. Ja, dann bringt mal den

**[02:14]** Dozenten nicht gleich zu Beginn raus.

**[02:17]** So, mal eine kurze Notiz,

**[02:21]** damit ich mich später zurecht finde.

**[02:24]** So,

**[02:30]** so.

**[02:35]** So, alles klar.

**[02:39]** So,

**[02:41]** dann habe ich wieder die Konzentration.

**[02:43]** Genau. Also 17 Jahren den Job und äh das

**[02:46]** ist schon cool, ne? Also sehe ich immer

**[02:48]** wieder so eine so eine neue Generation,

**[02:50]** junger wissbegieriger Menschen, die was

**[02:52]** aus sich machen wollen, ne? Und äh

**[02:55]** Karriere inatik anstreben und äh so nach

**[02:58]** und nach durch Studium begleite ich sie.

**[03:00]** Ja, ich habe natürlich auch noch Fächer

**[03:01]** in höheren Semestern und sehe, wie also

**[03:03]** aus Ihnen dann Informatikerinnen und

**[03:05]** Informatiker werden und ähm genau das

**[03:10]** zur Einführung

**[03:12]** die Vorlesung, also wir sie sehen ja so

**[03:15]** ein paar Themen, die sind dort schon

**[03:16]** angeschrieben. Schönen guten Morgen.

**[03:20]** Kann ich Sie kurz begrüßen, wo Sie schon

**[03:22]** zu spät kommen und mich unterbrechen?

**[03:24]** Mein Name ist Greveller. Sie sind

**[03:34]** Sie ruhig Platz. Es gibt da oben noch

**[03:36]** eine Tür, da kann man sich

**[03:37]** reinschleichen, wenn man zu spät kommt.

**[03:40]** Jetzt unterbricht mich nämlich doch

**[03:42]** immer etwas.

**[03:50]** So ein lange Liste hatte ich eigentlich

**[03:51]** noch nie in der ersten Vorlesung, aber

**[03:53]** gut.

**[03:54]** Genau. Und ähm die Vorlesung zieht sich

**[03:59]** also mit diesen Themen dann durch das

**[04:00]** Semester.

**[04:02]** Da gibt's so eine Art Beliebtheitsgraf,

**[04:04]** ne? Also, ich versuche das hier mal

**[04:06]** darzustellen.

**[04:10]** Funktionsgrafen allem bekannt. Ich will

**[04:12]** nicht gleich sofort über NRW- Schulen

**[04:13]** lästern, aber wir haben da manchmal so

**[04:15]** Defizite. Das liegt an Corona, an

**[04:16]** Lehrermangel, ne? Das kennen Sie, ne?

**[04:19]** Montags fällt Sport aus, Dienstag

**[04:21]** Klassenfrühstück, ne? Mittwoch

**[04:22]** Vertretungslehrer muss zwei Klassen

**[04:24]** betreuen und so. Ich habe selber Kinder

**[04:25]** in der Schule, daher weiß ich das. Da

**[04:28]** sammeln sich Defizite an, aber ich denke

**[04:30]** das soweit kommt das, ne? Wir hatten ja

**[04:32]** auch ein Vorkurs, ne? Das dann so

**[04:35]** Oktober und das Semester geht so bis

**[04:37]** Januar.

**[04:39]** Das also eine Zeitachse auf der X-Achse

**[04:42]** und nennen wir das mal Zufriedenheit Z,

**[04:44]** ne? Und da gibt's so ein Effekt. Im

**[04:47]** Laufe des Semesters wechselt so die

**[04:49]** Stimmung ein wenig, ne? Also ähm am

**[04:52]** Anfang geht das eher noch so hoch, ne?

**[04:54]** So vor Weihnachten dann wieder runter.

**[04:56]** Das meh andert bisschen und danach

**[04:59]** passiert was. Dann brauche ich jetzt

**[05:01]** Multimedia Stifte.

**[05:04]** Wow.

**[05:06]** Danach passiert was, ne? So, die eine

**[05:08]** Hälfte ist nicht ganz die Hälfte, da s

**[05:10]** die Stimmung rapide und beim anderen ist

**[05:13]** eigentlich, ne, geht so richtig hoch.

**[05:16]** Und äh der Punkt, sie ahnen es

**[05:18]** vielleicht schon, das ist die Prüfung am

**[05:20]** Schluss, ne? Die führt hier zu so einer

**[05:23]** ja würde ich sagen, zwei

**[05:24]** Klassengesellschaft, aber zu einer

**[05:25]** starken Unterscheidung hat so zwei

**[05:27]** Junkte Teilgruppen und ähm damit sie

**[05:31]** möglichst zu dieser grünen Teilgruppe

**[05:33]** gehören, da steckt mir sehr viel Energie

**[05:36]** rein, sollten sie also auch regelmäßig

**[05:38]** hierherkommen, auch an den Übungen

**[05:39]** teilnehmen, ne? Das äh Konzept erläutere

**[05:42]** ich gleich noch,

**[05:45]** aber das ist eben so, wie gesagt, der

**[05:46]** Semesterverlauf. Am Ende gibt's immer

**[05:48]** eine Prüfung, ne? Und äh ich weiß, dass

**[05:51]** Grundlagenfächer halt nicht immer so

**[05:53]** beliebt sind. Da gibt's auch diese

**[05:54]** Fragen, ne, wofür brauche ich das? Und

**[05:56]** da, wo ich arbeite, da nutzen wir das

**[05:59]** gar nicht.

**[06:01]** Schönen guten Morgen. Sie sind ziemlich

**[06:02]** spät. Es bringt mich jetzt leider gerade

**[06:05]** auch wieder aus der Konzentration.

**[06:07]** Für die Leute, die meine E-Mail nicht

**[06:08]** gelesen haben, da oben ist noch eine

**[06:09]** Tür, ne? Es ist gerade etwas

**[06:11]** unverstehend, was heute passiert. Äh

**[06:14]** genau, das ist jedenfalls

**[06:15]** Semesterverlauf. Ja,

**[06:19]** gut. Soweit haben Sie es geschafft.

**[06:22]** Welche Jobs gibt's so? Das ist so ähm

**[06:25]** heutzutage so der Tipp, ne? Sagen Sie,

**[06:27]** studieren am besten im ersten Semester,

**[06:29]** worauf sie hinarbeiten. Ähm, ich habe

**[06:31]** mal hier typische Jobs äh

**[06:33]** aufgeschrieben. Das ist keine

**[06:34]** umfängliche Aufzählung der Informatik,

**[06:37]** ne? Aber ähm sie haben wahrscheinlich

**[06:39]** auch schon mal so Ausschreibungen

**[06:40]** gesehen, ne? Und dann sehen sie eben

**[06:42]** solche Jobtitle, dass jemand vielleicht

**[06:44]** Anwendungen entwickelt, ne, oder etwas

**[06:46]** testet, ne, oder äh Kunden berät oder so

**[06:49]** Spezialkenntnisse hat, ne? Wir verteilen

**[06:52]** so ein bisschen die Jobs, also

**[06:54]** unterteilen die in so größere Bereiche

**[06:57]** und ich denke fast jeder von ihnen hat

**[06:59]** so einen Bereich schon mal so ein

**[07:01]** bisschen im Auge, ist aber nicht

**[07:02]** schlimm, wenn nicht werden ihr

**[07:03]** Interessen auch wechseln. Also zunächst

**[07:05]** mal in der Informatik, ne, geht's um

**[07:08]** digitale Systeme.

**[07:14]** So als Oberbegriff, um man möglichst

**[07:16]** viel zu erschlagen, ne? Das ist der

**[07:18]** Computer oder der Server oder der

**[07:20]** Service irgendwo in der Cloud, ne? Und

**[07:23]** dann gibt's eben Leute, die planen das.

**[07:27]** Ich muss noch mal, sorry, muss hier noch

**[07:30]** mal schrauben. Jetzt geht's wieder. Ich

**[07:32]** versuch's noch mal.

**[07:34]** Und da gibt's vielleicht welche, die das

**[07:36]** dann auch umsetzen, implementieren, ne?

**[07:39]** Ich schreib mal

**[07:42]** implementierin,

**[07:46]** ne? Das ist gleich mal als Bemerkung zu

**[07:49]** dem Zeitpunkt, das ist ja komischerweise

**[07:51]** ein Thema in der Gesellschaft, äh dass

**[07:53]** viele sagen, an den Hochschulen muss

**[07:54]** gegendert werden und wer hier nicht

**[07:55]** gendert, fliegt raus oder kriegt

**[07:57]** schlechte Noten oder irgendwie sowas. Da

**[07:59]** kann ich Sie schon mal beruhigen. Äh, es

**[08:01]** gibt überhaupt keine so starken Vorgaben

**[08:03]** an der Hochschule. Das ist das Besondere

**[08:05]** an an Hochschulen, dass man hier sehr

**[08:06]** viel auch ausprobieren darf. Es gibt

**[08:09]** eine gewisse, wie soll man sagen,

**[08:10]** Empfehlung, dass wir uns hier

**[08:11]** geschlechtergerecht ausdrücken. Es ist

**[08:13]** aber eine Empfehlung vor allem für die

**[08:15]** Lehrenden oder die

**[08:16]** Verwaltungsbeschäftigten.

**[08:18]** Ähm, ich kann das im mündlichen Vortrag

**[08:20]** kann ich sowieso nicht perfekt gendern.

**[08:21]** Ich mache das dann eher so, dass ich mal

**[08:23]** abwechsle, ne? Also, damit würde ich

**[08:24]** aber nicht sagen, dass ein Planer

**[08:26]** männlich, Implementiererin weiblich ist,

**[08:29]** immer nur, dass wir das Thema einmal so

**[08:31]** aus dem System haben. Ähm, wie Sie das

**[08:34]** machen, wie gesagt, das bleibt Ihnen

**[08:36]** überlassen. Sie werden aber hier nicht

**[08:37]** benachteiligt. Also, das habe ich auch

**[08:39]** wirklich nach keiner Hochschule gehört,

**[08:41]** wenn sie da irgendwie abweichen.

**[08:43]** Genau. Und ähm ja, dann gibt's welche,

**[08:46]** die solche Systeme dann auch äh aktiv

**[08:48]** betreuen, die vielleicht konfigurieren,

**[08:50]** administrieren. Ihr schreibt mal Admin,

**[08:52]** das ist so eine gängige Abkürzung, ne?

**[08:57]** Das umfasst aber noch nicht alle

**[08:59]** Tätigkeiten, weil insbesondere so diese

**[09:01]** Digitalisierung der Gesellschaft, diese

**[09:02]** Herausforderung, die wir haben, ne, also

**[09:04]** Wirtschaftsunternehmen oder viele von

**[09:06]** ihnen sind ja auch angehende Verwaltungs

**[09:09]** Informatiker innen, ne? Die müssen ja

**[09:11]** auch mit anderen sprechen, die müssen

**[09:13]** diese Prozesse verstehen, dass jemandem

**[09:15]** erläutern, Anforderungen entgegennehmen,

**[09:18]** können wir hier mal so als Beraterin

**[09:21]** subsumieren, ne?

**[09:24]** Genau. Und das umfasst letztlich alle

**[09:27]** Jobs. Das heißt, sie können praktisch

**[09:28]** alle auch die so aus aktuellen

**[09:29]** Stellenanzeigen sind hier irgendwo

**[09:33]** drunter packen, ne?

**[09:35]** Gibt natürlich immer irgendeine

**[09:36]** Ausnahme. Es gibt auch Jobs, die sind

**[09:37]** nicht spezifisch für Informatikerinnen,

**[09:40]** ne? Z.B. dieses Interface Design. Bei

**[09:42]** großen Systemen kann es sein, dass da

**[09:44]** Informatiker mitarbeitet im Team, aber

**[09:45]** auch eine Psychologin oder eine

**[09:47]** Designerin oder so, ne, die dann

**[09:49]** gemeinsam ein IUX Design machen.

**[09:53]** Gut, aber so haben sie schon mal einen

**[09:55]** Eindruck, auf was sie so hinarbeiten so

**[09:56]** im Laufe des äh Semesters.

**[10:00]** Und was der schönste Job?

**[10:03]** Hat jemand schon Vorschlag? Der

**[10:04]** allerbeste Job in der Informatik?

**[10:08]** Genau. Hochschullehrer in der

**[10:09]** Informatik. Genau, Professor. Also, was

**[10:11]** Besseres gibt's nicht, ne? Hohe

**[10:12]** Reputation, bestes Geld, sicherer Job.

**[10:15]** Das ist sozusagen die lebenslange

**[10:16]** Champagner Laaune. Da können Sie auch

**[10:19]** hinkommen. Der Bachelor wäre dann der

**[10:20]** erste Schritt.

**[10:24]** Kurz noch zu mir, ne? Also wie gesagt,

**[10:26]** Ulrich Grwler, ich bin hier Professor,

**[10:28]** war vorher schon an der Fachschule

**[10:29]** Münster, habe auch mal in Bochum

**[10:31]** gearbeitet und gelernt.

**[10:36]** Stört sehr stark, wenn jemand zu spät

**[10:37]** durch diese Tür kommt. Können Sie

**[10:39]** versprechen, dass nie wieder passiert?

**[10:41]** Ich

**[10:42]** und Ihr Name. Herzlich willkommen.

**[10:45]** Nehmen Sie Platz. Und ähm genau vorher

**[10:48]** in der Fachhochule Münster und ich war

**[10:50]** auch sechs Jahre in der Industrie. Das

**[10:51]** gilt für fast alle Kolleginnen und

**[10:53]** Kollegen hier ist eine gewisse Vorgabe

**[10:55]** an den Hochschulen für angewandte

**[10:57]** Wissenschaften, dass wir auch alle mit

**[10:59]** Industrieerfahrung kommen. Und mein

**[11:01]** Fachgebiet tatsächlich IT Sicherheit,

**[11:03]** ne? Also jeder Professor hat auch ein

**[11:05]** Grundlagenfach, was so ein bisschen auch

**[11:07]** passt zu seinem Fachgebiet und äh

**[11:10]** deswegen lese ich hier auch grundlagen

**[11:11]** Informatik. Aber wie gesagt man,

**[11:13]** eigentlicher fachlicher Schwerpunkt sind

**[11:15]** eben sichere Systeme, sichere digitale

**[11:17]** Systeme. Genau.

**[11:20]** Jetzt könnten Sie sich mal kurz

**[11:22]** vorstellen, da so eine große

**[11:24]** Vorstellungsrunde eher nervig ist, also

**[11:26]** da wären wir wahrscheinlich 17 Uhr noch

**[11:27]** nicht durch, können wir es vielleicht

**[11:28]** ein bisschen machen mit Handzeichen oder

**[11:30]** Klatschen, dann hört man so ein

**[11:31]** bisschen. Glaub, Klatschen ist noch

**[11:31]** besser, sonst müssen sich die vorderen

**[11:33]** immer umdrehen. Mal direkt gefragt wer

**[11:36]** von Ihnen studiert Medieninformatik?

**[11:39]** [applaus]

**[11:40]** Genau. Herzlich willkommen. Ich bin auch

**[11:42]** Schulgangsleiter Medieninformatik. Das

**[11:44]** heißt nicht, dass ich die Liebe habe als

**[11:45]** die anderen, ne? Vielleicht ein

**[11:47]** bisschen. Wer von Ihnen studiert

**[11:48]** Verwaltungsinformatik?

**[11:50]** [applaus]

**[11:53]** Genau, die werden auch gebraucht. Wer

**[11:56]** von ihnen hat in Nordrin-Westfalen

**[11:58]** Abitur gemacht?

**[12:01]** [applaus]

**[12:03]** Genau. Wie gesagt, wir sorgen dafür

**[12:05]** Nachteilsausgleich, ne? Sie können

**[12:06]** nichts dafür.

**[12:08]** Das ist ja nicht ihre Schuld, ne, was da

**[12:10]** alles so passiert ist. Wer von Ihnen hat

**[12:12]** außerhalb NRWs seine Hochschulreife

**[12:14]** abgelegt?

**[12:15]** Echt gar keiner.

**[12:18]** Ah, interessant. Dann brauche ich ja gar

**[12:20]** nicht Hinweise geben an die bayerischen

**[12:21]** Studierenden, dass man hier nur Kreuze

**[12:23]** macht, keine Haken bei den Multiple

**[12:25]** Choice Tests oder so. Okay, alle aus

**[12:27]** NRW. Wer von Ihnen stammt aus den

**[12:29]** Niederreihen?

**[12:32]** Muss ich noch nicht peinlich sein. Ja.

**[12:34]** Wer stammt aus dem richtigen Rohrgebiet?

**[12:37]** [applaus]

**[12:40]** Interessant. Wer von Ihnen hatte

**[12:42]** Leistungskurs Informatik in der Schule?

**[12:45]** [applaus]

**[12:47]** Okay, gar nicht so viele, aber immer in

**[12:49]** so ein Grundkurs noch in der Oberstufe.

**[12:52]** [applaus]

**[12:54]** Okay. Bunt bunte Mischung.

**[13:00]** Wer von Ihnen hat schon mal was anderes

**[13:01]** vorher studiert mit Abschluss? [applaus]

**[13:06]** woll z mal eine anonyme Umfrage machen,

**[13:07]** aber haben Sie mal ein Beispiel für

**[13:08]** mich, dass ich nur so weiß, wenn sich

**[13:10]** einer traut. Ja,

**[13:11]** Steuerrecht.

**[13:13]** Ah, okay. Und jetzt wollen sie der

**[13:15]** Gesellschaft dienen als Informatiker.

**[13:18]** Okay. Weiteres Beispiel.

**[13:21]** War ich noch eine Meldung? Ja.

**[13:22]** Staatswissenschaften.

**[13:24]** Abschluss in Staatswissenschaften haben

**[13:25]** Sie. Wow. Und Sie?

**[13:27]** BWL.

**[13:28]** Ah, muss auch geben, ne? Ja,

**[13:31]** tatsächlich. PWL ist das häufigste

**[13:33]** Studium in Deutschland. Informatik

**[13:35]** inzwischen auf Platz 2. Das ist eine

**[13:38]** tierische Änderung. Also als ich

**[13:39]** angefangen habe, also in der Hochschul

**[13:41]** vor knapp 20 Jahren, äh da waren

**[13:43]** Informatiker äh noch, wie soll ich

**[13:45]** sagen, ich kann ja offen sprechen, auch

**[13:47]** wenn ich jetzt hier mich aufnehme, aber

**[13:49]** da war Informatiker typischerweise so

**[13:52]** Männer, socially awkward, ne? Komische

**[13:55]** Kleidung, die sich irgendwie rumgedruckt

**[13:56]** haben bei der Studentenparty so in der

**[13:58]** Ecke oder so, ne? Und heute haben wir

**[14:02]** auch Frauen mit solchen Eigenschaften.

**[14:03]** Also das ist richtig

**[14:05]** ist richtig divers geworden, muss ich

**[14:07]** sagen, ne? Genau. An der Stelle möchte

**[14:10]** ich mit Ihnen ein Selfie machen. Das ist

**[14:12]** jetzt kein Witz, da muss keiner drauf,

**[14:13]** sage ich gleich, ne? Aber ich mache ein

**[14:15]** Selfie und poste das auf Social Media.

**[14:18]** Aus dieser Entfernung sind ihre

**[14:19]** Gesichter eh kaum zu erkennen, aber sie

**[14:21]** können vielleicht beweisen ihren Eltern,

**[14:22]** dass sie es heute geschafft haben,

**[14:23]** vielleicht sogar pünktlich geschafft

**[14:25]** haben. Und äh ich gehe dann gleich in

**[14:28]** diese beiden Ecken. Bevor ich abdrücke,

**[14:30]** mache ich ein Countdown, ne, dass sie

**[14:32]** jetzt nicht so krampfen müssen. Wer

**[14:33]** nicht aufs Bild möchte, kann sich gern

**[14:35]** unter der Bank verstecken oder Lineal

**[14:38]** vor die Augen halten, ne? Oder

**[14:40]** Waldaufschüler machen die Augen zu, ne?

**[14:41]** Also was sie auch immer für angemessen

**[14:44]** halten,

**[14:46]** ne? ist wirklich ganz spannend, wenn ich

**[14:48]** dran denke, mache ich auch Mitte und

**[14:49]** Ende des Semesters so ein so ein Selfie

**[14:52]** noch. Und diese Unterschiede sind total

**[14:53]** cool, ne? Also so ein erstes Semester

**[14:56]** macht richtig was aus ihnen. Am Anfang,

**[14:58]** so wie heute strahlend, ne, Zukunft

**[15:00]** zugewandt, ne? Im Januar sehen einige so

**[15:02]** ein bisschen aus, als ob sie das

**[15:04]** Wochenende in Wen waren, ne? Und vier

**[15:06]** Tage später im getrockneten Schlamm

**[15:08]** gefunden worden sind, ne? Also, das ist

**[15:11]** ein gewisser Unterschied. So krieg ich

**[15:13]** das hin. Wie gesagt, ich mache noch ein

**[15:15]** Countdown. Ich muss hier erstmal, das

**[15:17]** ist gar nicht so einfach mit dem langen

**[15:18]** Arm gucken, dass ich die meisten drauf

**[15:20]** kriege.

**[15:23]** So, das ist noch nicht perfekt. Okay,

**[15:25]** gleich

**[15:27]** so. 5 4 3 in in Gedanken jetzt

**[15:30]** weiterzählen, ne? Zwei Cheese.

**[15:36]** Sehr schön. Mach noch von der anderen

**[15:38]** Seite, sonst beschweren sich wieder

**[15:39]** welche, dass sie nicht drauf waren.

**[15:41]** Hatte ich echt schon.

**[15:43]** Also gibt's aber nicht jede Woche, ne?

**[15:44]** Also, wenn ihre Eltern irgendwie sie

**[15:46]** kontrollieren wollen, das kann ich nicht

**[15:48]** anbieten.

**[15:51]** So, guntown, dass sie sich verstecken

**[15:53]** können. Irgendwie

**[15:58]** ist eine abgehauen gerade oder ne, das

**[16:01]** haben wir auch manchmal im ersten

**[16:02]** Semester, dass äh dass dann jemand

**[16:04]** Psychologie studier sich nicht traut zu

**[16:05]** gehen. Er ist einfach im falschen Raum

**[16:06]** oder sieht, ne? Und dann nutzen die

**[16:08]** irgend so ein Moment, um schnell wieder

**[16:10]** abzuhauen oder so.

**[16:13]** Kann ja mal passieren. So, wieder 3 2 1

**[16:16]** Cheese.

**[16:18]** Oh, ich muss noch mal machen. Cheese.

**[16:21]** Gut, wie gesagt, kommt bei Twitter und

**[16:23]** Mastodon.

**[16:25]** Haben Sie eine schöne Erinnerung an den

**[16:26]** ersten Tag.

**[16:29]** Genau. Und bei dieser Gelegenheit möchte

**[16:32]** ich eine Gruppe von Ihnen herausstellen.

**[16:33]** Sie merken, manchmal lässt euch so ein

**[16:35]** ganz kleines bisschen, aber

**[16:37]** das finde ich gut so. Ähm, einige von

**[16:40]** ihnen haben einfach den schönsten

**[16:41]** Jobtitle, deswegen erst noch mal

**[16:43]** willkommen alle Informatik Oberinspektor

**[16:45]** Anwärterinnen und Informatik

**[16:47]** Oberinspektor Anwärter.

**[16:49]** So heißen ja hier die

**[16:50]** Verwaltungsinformatiker, die

**[16:51]** gleichzeitig als Beamte auf Zeit

**[16:53]** studieren. So ein Jobtitel hat ihn doch

**[16:55]** keiner zugetraut, oder? Also, da können

**[16:57]** Sie so richtig mit angeben in der

**[16:59]** Abklasse, ne? Ich weiß gar nicht,

**[17:01]** kriegen Sie Visitenkarten? Das passt ja

**[17:02]** gar nicht drauf, ne? Also, es ist

**[17:05]** sehr schön. Es erinnert mich, die

**[17:06]** Älteren werden das vielleicht kennen. Es

**[17:08]** gab früher so eine Fernsehserie

**[17:09]** Oberinspektor Derek oder so, ne? Aber

**[17:11]** ja, sehr schöner Jobtitel. [schnauben]

**[17:16]** Sorgen Sie dafür, dass das weitergeht

**[17:18]** mit der Verwaltungsdigitalisierung.

**[17:21]** Zur Planung erstmal jetzt so ein

**[17:23]** bisschen organisatorisch, nachdem jetzt

**[17:25]** alle da sind, ne? Ähm, im Moment haben

**[17:27]** Sie eine Vorlesung, ne? Also Vorlesung

**[17:29]** heißt meistens große Gruppe, äh ein

**[17:32]** bisschen frontal, lässt sich nicht ganz

**[17:34]** vermeiden. Und äh für das Üben des

**[17:37]** Stoffes, da werden sie dann in kleine

**[17:39]** Gruppen eingeteilt. Also mindestens

**[17:41]** sechs Gruppen haben wir. Wenn es sehr

**[17:42]** viele sind, würden wir vielleicht sogar

**[17:44]** noch ein zwei dazu nehmen. Und ähm diese

**[17:47]** Gruppeneinteilung findet heute statt.

**[17:50]** Sie haben aber noch eine ganze Woche,

**[17:51]** können auch hin und her wechseln, wenn

**[17:52]** heute irgendwas ist, wie Internet geht

**[17:54]** nicht oder so. Also ähm diese Einteilung

**[17:57]** ist aber verbindlich. Ne, wir haben sehr

**[18:00]** viel Energie reingesteckt in diese

**[18:02]** Übungsplanung und auch personelle

**[18:04]** Ressourcen. Und bei der Gelegenheit kann

**[18:06]** ich auch mal kurz vorstellen zwei

**[18:08]** Kolleginnen von mir, die sitzen hier

**[18:09]** brav in der ersten Reihe. Genau, das

**[18:12]** sehr freundlich, die stehen sogar extra

**[18:14]** auf, ne? Einmal Applaus für Herrn Fabian

**[18:16]** Lennard

**[18:19]** [applaus]

**[18:21]** und Dr. Mika Michalski.

**[18:24]** Genau. Und wir drei betreuen jeweils

**[18:26]** eine Übungsgruppe hintereinander. Macht

**[18:28]** dann sechs Übungsgruppen, also jeweils

**[18:30]** zwei hintereinander. Sie teilen sich ein

**[18:33]** ähm und dann müssen sie in dieser Gruppe

**[18:35]** wie gesagt auch bleiben. Zumindestens

**[18:37]** die erste Woche können sie noch

**[18:38]** wechseln, aber dann äh müssen sich dran

**[18:41]** halten. Äh wir wissen, dass es immer

**[18:43]** wieder Menschen gibt, die unzufrieden

**[18:45]** sind, die wählen eine Lieblingsgruppe

**[18:47]** und kriegen es dann nicht hin, ne? Das

**[18:48]** ist ja ein Zufallsexperiment, ne? Dann

**[18:51]** bitte nicht bei uns betteln, ne? Sie

**[18:53]** können, da würde ich jetzt vielleicht

**[18:54]** mal sagen, dass es nicht immer so an

**[18:56]** drei Ansprechspartner geht. Sie können

**[18:57]** Herrn Lenardz eine Mail schicken, wenn

**[18:59]** Sie ein Tauschpartner haben, ne? Sagen,

**[19:01]** okay, Gruppe 3, Gruppe 5 oder irgendwie

**[19:03]** so, wir möchten tauschen. Das würden wir

**[19:06]** fast immer ermöglichen, ne? Aber solche

**[19:08]** rein Battle Mails irgendwie, ich kriege

**[19:10]** immer Ärger zu Hause, wenn ich so spät

**[19:11]** bin. Ich muss in eine frühe Gruppe, also

**[19:13]** sorry, ne? Das ignorieren wir. Vor allem

**[19:15]** dieses Jahr ist es richtig cool. Also

**[19:17]** die Gruppen sind alle am Montag. Es gibt

**[19:18]** keine späte Gruppe. Wir hatten früher

**[19:20]** immer bis 7 Uhr. Also es gibt nicht Ja,

**[19:23]** das ist diese Stunden Problematik. Das

**[19:25]** war keine böse Absicht, aber manchmal

**[19:27]** freuen wir uns einfach, dass es dieses

**[19:29]** Jahr so gut geklappt hat. Genau. Wollt

**[19:30]** ihr vielleicht einen Satz zu euch noch

**[19:32]** sagen, wo ihr so freundlich seid,

**[19:33]** hergekommen seid? [gelächter]

**[19:35]** Gut.

**[19:37]** Ja.

**[19:38]** Ja. Moin. Also, wie gesagt, mein Name

**[19:40]** ist Christina Mika Michalski, auch mit

**[19:41]** Doktortittel vorne. Genau. Äh ja, ich

**[19:44]** komme ursprünglich von der Uni Duisburg,

**[19:47]** da war ich so unterwegs und habe auch

**[19:49]** promoviert und komme so aus der

**[19:50]** theoretischen Informatik. Keine Sorge,

**[19:53]** die letzten zwei Jahre habe ich mich

**[19:54]** schon mehr auf die Anwendung fokussiert

**[19:56]** hier und bin seit ungefähr über zwei

**[19:58]** Jahren hier und freue mich schon sehr

**[19:59]** auf das Semester.

**[20:01]** Ja, mein Name ist Fabian Lenharz, gerne

**[20:03]** auch nur Fabian. Äh, ich bin jetzt

**[20:05]** mittlerweile seit über vier Jahren hier

**[20:08]** wissenschaftlicher Mitarbeiter. Ähm,

**[20:10]** genau. Und habe davor RWTH gearbeitet,

**[20:15]** da vom Max Plan Institut

**[20:18]** und genau ich

**[20:22]** genau wie gesagt, wir lernen uns ja noch

**[20:23]** weiter kennen. Heute Nachmittag geht's

**[20:25]** los mit den Übungen Gruppenwahl ist um

**[20:27]** 12 Uhr, ne? Und dann bitte zu Ihrer

**[20:30]** Gruppe kommen, für die Sie sich

**[20:31]** eingetragen haben, ne? Und dann bitte

**[20:34]** nicht irgendwelche Tricks anwenden, so

**[20:35]** in der Mensa sitzen oder die Cola so auf

**[20:37]** den Laptop vom Nachbarn, ne, dass dann

**[20:39]** sein MacBook explodiert, nur damit er

**[20:41]** sich nicht da in diese Gruppe eintragen

**[20:42]** kann. Das ist wirklich unsolidarisch,

**[20:44]** ne? Das macht man nicht. Außerdem weint

**[20:46]** dann wieder irgendein Hüster in der

**[20:47]** Mensa? Das habe ich dann auch nicht so

**[20:49]** gerne. Genau. Also, wie gesagt, äh aus

**[20:51]** der Sicht der beiden bis nachher. Wir

**[20:54]** sehen uns alle dann auch wieder. Aber

**[20:55]** die Volung geht jetzt noch weiter, ne?

**[20:56]** Aber um 12:15 Uhr. Danke euch.

**[21:01]** Und sie haben dann zwischendurch eine

**[21:02]** Mittagspause von mindestens 45 Minuten

**[21:04]** je nach Gruppe, um dann zu den Übungen

**[21:06]** zu gehen.

**[21:08]** Wer sich in der Übungsgruppe einträgt

**[21:10]** und dann nicht erscheint, ne, der fliegt

**[21:14]** sozusagen raus. Also wird einfach

**[21:15]** administrativ gestrichen. Das kommt

**[21:17]** immer wieder vor. Wir haben auch

**[21:18]** Studienabbrecher, die irgendwie im

**[21:19]** Oktober aufhören oder die sich eintragen

**[21:22]** doch andere Pläne machen. Sehr schön ist

**[21:24]** es, wenn sie einfach eine Mail schicken,

**[21:26]** z. an Herr Lenardz eine Mail schicken

**[21:28]** und sagen, ich will doch nicht an Übung

**[21:30]** teilnehmen. Das ist sehr professionell.

**[21:32]** Ansonsten würden wir sie einfach wie

**[21:35]** gesagt festhalten, dass sie zweimal

**[21:36]** nicht da waren und dann ihren Platz neu

**[21:38]** vergeben,

**[21:40]** insbesondere, wenn es so ein beliebter

**[21:42]** Platz ist in einer Gruppe.

**[21:44]** Gut, weitere Hinweise. Wie funktioniert

**[21:47]** eigentlich so eine Vorlesung? Wir haben

**[21:49]** jetzt ja noch nicht wirklich mit dem

**[21:51]** Stoff angefangen, ne? Sie muss so ein

**[21:52]** bisschen Stoff irgendwie durchgehen, um

**[21:54]** sich hier einzuschreiben.

**[21:56]** Ähm

**[21:58]** da Vorlesungen so eine gewisse Richtung

**[22:00]** haben, ne? Also, wie es gibt so einen

**[22:02]** Sender, viele Empfänger, sind hier viele

**[22:05]** ähm ja so didaktischen Möglichkeiten

**[22:07]** nicht so leicht umsetzbar. Ich kann

**[22:09]** natürlich eine Frage stellen, so mit

**[22:11]** Handzeichner klatschen, wie eben, aber

**[22:13]** in der Regel können wir nicht wirklich

**[22:14]** so Fachdiskussion führen. Ich mache das

**[22:16]** dann eher mal, dass ich frage, wer hat

**[22:17]** eine Idee oder wer kann hier eine Lösung

**[22:19]** reinrufen? Ähm, viel mehr geht aber

**[22:21]** nicht. Für alles weitere haben wir aber

**[22:23]** auch die Übungen. Da gehen Sie auch mal

**[22:24]** an die Tafel, ne? Da ist die Gruppe

**[22:26]** klein, da müssen Sie nicht nervös

**[22:27]** werden. Ähm, wir belohnen das sogar mit

**[22:29]** Sonderpunkten, ne? Und äh da rechnen wir

**[22:33]** was gemeinsam durch. Da können Sie auch

**[22:34]** mal was falsches an die Tafel schreiben

**[22:36]** und wir suchen den Fehler und so. All

**[22:37]** das ist in der Vorlesung praktisch

**[22:39]** unmöglich. Es können jetzt meine Fehler

**[22:41]** finden, ne? generell können Sie eine

**[22:43]** Frage stellen. Äh, es gibt nur nicht so

**[22:46]** viele Fälle, wo das so super sinnvoll

**[22:48]** ist, aber wenn Sie den Eindruck haben,

**[22:50]** ich habe z.B. was falsches angeschrieben

**[22:52]** oder ein Begriff vergessen, kann ja mal

**[22:54]** sein, ne? Ich bin in der Folie

**[22:55]** verblättert oder so, da benutze ich ein

**[22:57]** Begriff und habe den gar nicht erklärt,

**[22:59]** dann ruhig Fragen, ne? Ich würde sonst

**[23:01]** andeuten, dass die Frage jetzt

**[23:02]** irgendwann drüber ist. Also nicht

**[23:04]** sinnvoll ist so eine Frage wie ja, ich

**[23:05]** habe das alles nicht verstanden letzte

**[23:07]** Woche, können Sie es mal irgendwie noch

**[23:08]** mal wiederholen oder so, ne? Also ja.

**[23:11]** Nein, ne, würde ich dann sagen, das

**[23:13]** funktioniert einfach so in der Vorlesung

**[23:15]** nicht, ne? Da wie gesagt, dafür haben

**[23:16]** wir Übungen, wo wir den Stoff noch mal

**[23:18]** wiederholen, ne? [schnauben]

**[23:20]** Ja, da hier wirklich leicht zu Störungen

**[23:22]** kommt, sie haben es ja schon gemerkt,

**[23:23]** das bringt ein wirklich Übel raus, soll

**[23:25]** sogar Kollegen geben, die völlig

**[23:27]** ausrasten, wenn da jemand vorne

**[23:28]** reinkommt zu spät, aber will jetzt keine

**[23:30]** Namen nennen. Ist ja alles diese Woche

**[23:32]** noch. Sollen Sie erstmal in Ruhe

**[23:33]** kennenlernen, ne? Äh, wäre es wichtig,

**[23:36]** dass Sie wirklich pünktlich hier sind,

**[23:38]** ne? Wenn sie so gar nicht schaffen

**[23:40]** pünktlich zu sein, zu Hause bleiben, ne,

**[23:42]** oder sich da oben so reinschleichen,

**[23:44]** dass sie kein Geräusch machen, ne? Dass

**[23:46]** sie niemand bemerkt, ne? So ninja mäßig

**[23:48]** hier irgendwie reinkommen, das ist

**[23:50]** vielleicht gerade noch möglich, aber

**[23:52]** besser wäre es, sie vermeiden das, ne?

**[23:54]** Ich weiß, das fährt man immer wieder

**[23:55]** Handys ausmachen oder Notebook

**[23:58]** Startklänge, aber das ist wirklich

**[24:00]** extrem, ne? Deswegen, also das kommt ja

**[24:03]** auch alles an Akustik, was bei Ihnen

**[24:05]** passiert. Das ist ja gerade das

**[24:07]** Hörsalprinzip, ne? Ähm, deswegen da

**[24:09]** meine wirklich wichtige Bitte, wir haben

**[24:11]** auch immer wieder Beschwerden von

**[24:12]** Studierendern. Ich konnte ihrer

**[24:13]** Vorlesung irgendwelche wichtigen Dinge

**[24:15]** nicht folgen, weil so unruhig war.

**[24:17]** Manchmal haben wir wirklich was wie so

**[24:19]** mathematischen Beweis oder so fast. Da

**[24:21]** muss man sich mal 30, 40 Minuten voll

**[24:23]** konzentrieren auf einen Gedankengang,

**[24:24]** ne? Und wenn dann jemand reinkommt, dann

**[24:27]** ist wirklich eklig, ne? Also, okay, habe

**[24:30]** ich jetzt einmal gesagt, wenn ihr Handy

**[24:31]** klingelt, auf laut stellen und mir

**[24:33]** geben. Ich äh würde das dann klären mit

**[24:36]** ihrer Mutter, ne, dass das nicht noch

**[24:37]** mal passiert und beim zweiten Mal werden

**[24:40]** sie expartrikuliert, ne? Und dann finden

**[24:42]** wir da eine gemeinsame Lösung, ne?

**[24:46]** Gut, wenn Sie was nicht verstanden

**[24:47]** haben, ne? Ich habe ja schon gesagt,

**[24:49]** theoretisch kann man in der Vorlesung

**[24:51]** fragen, meistens ist das Setting aber

**[24:53]** nicht so gegeben, ne? Wenn sie gerade

**[24:54]** merken, alle anderen um mich darum haben

**[24:56]** es verstanden, was soll ich jetzt

**[24:57]** machen, ne? Generell könnten sie mir

**[25:00]** auch eine E-Mail schicken, ne? Oder auch

**[25:02]** Herrn Lennard oder Dr. Mick Michalski,

**[25:04]** ne, dass Sie sagen, je nachdem

**[25:05]** vielleicht auch welcher Gruppe sie sind.

**[25:07]** Ähm, ich habe da eine ganz konkrete

**[25:09]** Frage, ne? Ist das hier irgendwie Punkt

**[25:11]** oder Komma minus oder plus? Irgendwas

**[25:13]** habe ich hier einfach nicht verstanden,

**[25:14]** wie das wie das erklärt wurde, wie das

**[25:16]** definiert wurde. Das ist okay, ne? Also,

**[25:20]** man kann uns E-Mails schicken. Ähm, zum

**[25:23]** Thema E-Mails, die sind wirklich sehr

**[25:25]** beliebt. Das ist keine Ironie. Sowohl

**[25:27]** bei uns Lehrenden als auch bei einigen

**[25:29]** Studierenden,

**[25:31]** da haben Sie wahrscheinlich auch schon

**[25:32]** ein paar Hinweise bekommen, deswegen

**[25:33]** mache ich es aber einmal nur kurz, ne?

**[25:35]** E-Mails sollten so formuliert sein, wie

**[25:37]** man einen Geschäftsbrief schreibt, ne?

**[25:39]** Ich weiß, für einigen ist das neu, sind

**[25:41]** noch eine Generation, wo viele E-Mails

**[25:43]** praktisch gar nicht benutzen. Äh, sie

**[25:44]** kennen vielleicht Messenger oder

**[25:46]** Wordbriefe, aber für E-Mails ist für

**[25:49]** manche nur der Anwendungsfall irgendein

**[25:50]** Account freischalten oder so, ne? Wenn

**[25:53]** das so ist und sie sich unsicher fühlen,

**[25:55]** mein Sie sind Erstemester, da darf man

**[25:56]** durchaus sich unsicher fühlen, dann

**[25:58]** googeln Sie einfach mal Geschäftsbrief

**[26:00]** und E-Mail, ne? Also gibt's so feste

**[26:01]** Redewendungen, ne? Wie sehr geehrter

**[26:03]** Herr, sehr geehrter Herr X oder so, ne?

**[26:06]** Sie müssen übrigens nicht den

**[26:09]** allervollen Titel jetzt bei allen

**[26:10]** Lehrenden verwenden. Also, wenn sie da

**[26:13]** völlig unsicher sind, die meisten

**[26:15]** Lehrenden sind völlig zufrieden. Ich w

**[26:16]** sagen alle, ne? Wenn sie sagen, sehr

**[26:18]** geehrter Meierer, sehr geehrte Frau

**[26:19]** Schmidt oder so, man kann das mit dem

**[26:21]** Prof in die Anrede packen, dann reicht

**[26:23]** aber wirklich Prof oder Frau. Alles da

**[26:27]** drüber sieht immer ein bisschen komisch

**[26:28]** aus, ne? Also ähm, wenn jetzt so eine

**[26:31]** E-Mail kommt, wo wirklich jemand vorher

**[26:33]** sich mein Lebenslauf durchgelesen hat

**[26:35]** und dann bekomme ich sowas wie

**[26:36]** Hochverehrter, ne, Professor Dr.

**[26:38]** Ingenieur Dippelmatt Ulrich Grwieler,

**[26:40]** ich hätte eine ganz kleine Bitte.

**[26:43]** Bis ich bis dahin gelesen habe, bin ich

**[26:44]** schon misstrauisch, ne? Und der hat

**[26:46]** bestimmt irgendeine Deadline verpasst

**[26:48]** oder er will komisches Bestechung, keine

**[26:49]** Ahnung, ne? Also, das brauchen sie

**[26:52]** nicht. Das ist einfach drüber, dass mir

**[26:54]** tich neulich selbst passiert. Äh und

**[26:57]** zwar ich hatte mal, also ich bin ja auch

**[27:00]** Landesbeamter im weiteren Sinne, so wie

**[27:02]** viele von ihnen, da war ich in der

**[27:03]** Polizeikontrolle, Verkehrskontrolle und

**[27:06]** äh da hatte ich kurz vorher zufällig mal

**[27:08]** nachgeguckt, wie diese ne diese

**[27:10]** Bezeichnungen, ne, die

**[27:11]** Oberinspektoranwärter, wie die so sind

**[27:14]** und da wusste ich noch vier blaue Sterne

**[27:16]** ist ein Polizeihuptmeister und Bromt,

**[27:18]** ne, werde ich angehalten, da ist so ein

**[27:19]** Polizeihuptmeister

**[27:21]** und äh was mache ich natürlich voll

**[27:23]** völlig stolz. sich so: "Ja, schönen

**[27:24]** guten Abend, Herr Polizei Hauptmeister

**[27:26]** Meer oder so haben Namen stellt, ne?"

**[27:29]** Und der war wirklich 4 Sekunden Stun,

**[27:31]** ne? Also, der hat erstmal nichts gesagt.

**[27:34]** Bis dahin dachte ich, das war eine gute

**[27:36]** Idee, aber ja, dann merkte ich, der

**[27:39]** reagiert so ähnlich wie wenn ich so eine

**[27:40]** E-Mail bekomme mit 20 Tetteln drin. Der

**[27:42]** muss ich wirklich alles zeigen, ne? Also

**[27:44]** Führerschein Fahrzeug muss so den

**[27:45]** Verbandkasten aufmachen, die Mullbinde

**[27:48]** da einmal rausziehen und so, ne? Und äh

**[27:51]** dann wollte er noch diese komische diese

**[27:52]** Umhängejacke, ne? diese, wie heißen die?

**[27:54]** Warnwesten sehen. Also, der dachte

**[27:56]** irgendwie könn ich muss noch pusten

**[27:58]** sogar. Also das hätte ich verweigern

**[27:59]** dürfen, aber dann hätte ich vielleicht

**[28:00]** eine Blutprobe abgeben müssen. Habe ich

**[28:03]** dann freiwillig sozusagen gemacht, ne?

**[28:05]** Also ähm ja, wie gesagt, manche Fehler

**[28:07]** macht man nur einmal. Das gehört dann

**[28:09]** dazu. Was Sie auch nicht tun sollten,

**[28:12]** ähm an der Stelle sind äh irgendwelche

**[28:16]** Freemiler Adressen verwenden. Also

**[28:17]** verwenden Sie bitte Ihren

**[28:18]** Hochschullaccount von der HSRW, ne? Das

**[28:22]** gibt immer einen echt komischen

**[28:23]** Eindruck. Also das kennen ne diese

**[28:26]** Freemilder, dann bekommen wir manchmal

**[28:27]** E-Mails auch eigentlich nur im ersten

**[28:29]** Semester, dann machen die Leute den

**[28:30]** Feder eigent auch nur einmal irgendwie

**[28:32]** so Absender ist dann Bundeskanzler Luigi

**[28:35]** oder Sassi Mäuschen, ne? Oder was heiß

**[28:37]** ich neulich Grefeldkiller 99, ne? Was

**[28:40]** soll ich denn da antworten? Ja, sehr

**[28:42]** geehrter Grefeldkiller, danke für ihre

**[28:45]** Anfrage. Ich hoffe, der hat ein schönes

**[28:46]** Wochenende, ne? Irgendwie keine

**[28:47]** Ladehämmung oder so, ne? Also das das

**[28:50]** wirkt einfach nicht gut, ne? Deswegen

**[28:52]** Realnamen Profis nehmen auch ihre

**[28:54]** Matrikelnummer. Dann können wir später

**[28:56]** nämlich viel leichter Mails

**[28:57]** wiederfinden, wenn wir irgendein Vorgang

**[28:59]** nachvollziehen. Ah, der hat schon mal

**[29:00]** gefragt, letztes Semester. Alles klar.

**[29:03]** Das ist also auch eine gute Idee, ne?

**[29:05]** Wie gesagt, Großformel nicht vergessen

**[29:07]** und dann klappt das auch. Ja, Betreff,

**[29:09]** wo ich das schon aufzähle, also ein

**[29:12]** Betreff leerlassen, das ist schon

**[29:14]** mittelschwerer Fehler gerade so für

**[29:16]** Informatiker innen, ne? Das auch aw ne

**[29:20]** und wenn sie sich so richtig zum Horst

**[29:22]** machen wollen, schreiben sie in den

**[29:24]** Breff hallo, ne? Also das ist es wäre

**[29:27]** also ganz offen, wenn einer mein Büro

**[29:29]** kommt und hat so ein T-Shirt, wo drauf

**[29:30]** steht, ich bin einem Vollpfosten oder

**[29:32]** so. Das so fühlt sich das an wirklich.

**[29:34]** Also, wo man so denkt, warum hat er so

**[29:36]** ein T-Shirt an? Soll das witzig sein?

**[29:38]** Oder ist das ein Prank? Hat er eine

**[29:40]** Wette verloren oder irgendwie so? Ne,

**[29:42]** ne, und dann bei E-Mail wä das so. Ja,

**[29:44]** vielen Dank für ihre E-Mail zum Thema

**[29:46]** Hallo, ne? Was kann ich für Sie tun?

**[29:49]** Also, deswegen kurze Fragen, präzise

**[29:51]** sein, Veranstaltung nennen, auch nicht

**[29:53]** sowas wie hallo Herr Greweler, was ist

**[29:55]** eigentlich ein Kapitel 5? Muss das noch

**[29:56]** mal gemacht werden, wo ich so denke, ja,

**[29:59]** was studieren Sie? Welche Vorlesung ist

**[30:01]** es? Worum geht's in Kapitel 5, ne? Also

**[30:03]** das heißt, die dann würden sie meine

**[30:05]** Zeit verschwenden und hätten immer noch

**[30:06]** keine Antwort, ne? Also dann lieber

**[30:08]** zwei, drei durchnummerierte knackige

**[30:10]** Fragen, ne? Sowas wie äh ne, bitte sagen

**[30:13]** Sie, ob das angehängte Exposé meiner

**[30:15]** Bachelorarbeit öffnen können und

**[30:16]** zweitens bitte sagen Sie mir äh ob äh es

**[30:20]** noch Verbesserungsvorschläge gibt. Und

**[30:21]** sage ich eins nein, zwei nein, wie auch,

**[30:23]** ne? Freundliche Grüße Grewiller, ne? Und

**[30:26]** dann hat er seine Antwort. Das ist

**[30:28]** wunderbar. Bei der nächsten Meld denkt

**[30:30]** er dann an den Anhang, ne? Aber äh auch

**[30:32]** dann hat sich es gelohnt, dass wir so

**[30:34]** kurz kommuniziert haben.

**[30:37]** Die Vorlesungsunterlagen gibt's auf

**[30:38]** Moodel. Sie haben sich ja schon äh ich

**[30:41]** sehe es ja die Gesamtzahl auf Moodel

**[30:42]** eingeschrieben. Haben wir schon über

**[30:43]** 100. Also ähm muss ich glaube ich nicht

**[30:46]** erklären, was Moodel ist. Sie hatten ja

**[30:47]** auch eine Einführungswoche, also sind

**[30:49]** sie sehr gut informiert. Und äh mein

**[30:53]** Profitipp wäre Moodel ist das erste, wo

**[30:56]** sie reingucken, wenn sie morgens wach

**[30:57]** werden. Ganz einfach. Es könnte sein,

**[31:00]** dass sie dann weiterschlafen können, ne?

**[31:02]** Weil wenn mal eine Vorlesung ausfällt,

**[31:04]** ist ja Wintersemester, ne? Grippe,

**[31:05]** vielleicht mal wieder Corona, Klopf auf

**[31:08]** Holz, hoffentlich nicht, ne? Aber äh

**[31:10]** wenn irgend so eine kurzfristige

**[31:11]** Änderung ist, es gibt hier keine

**[31:13]** Aushänge mehr oder so, was ich

**[31:15]** vielleicht noch von der Schule kenne.

**[31:16]** Aber selbst die haben ja meistens

**[31:17]** inzwischen so Untis oder andere

**[31:20]** Onlinesysteme, ne? Also, das ist bei uns

**[31:22]** Moodel. Da würde dann eine Lehrende oder

**[31:24]** so reinschreiben, heute keine Vorlesung.

**[31:26]** Oder heute machen wir die Vorlesung per

**[31:28]** Video. Äh, das ist auch noch denkbar.

**[31:32]** Und äh deswegen so ist das gemeint,

**[31:34]** morgens reinschauen, also abends bringt

**[31:36]** das ja noch nicht, weil wir merken meist

**[31:38]** morgens, dass wir krank sind oder so und

**[31:40]** dann haben sie die kurzfristige

**[31:42]** Information und erfahren das erst nicht

**[31:44]** auf dem Stau in der A3 äh im Stau auf

**[31:46]** der A3 meine ich, ne? Genau, dort gibt's

**[31:49]** weitere Unterlagen und ähm ja, ein

**[31:53]** Schreibeschlüssel haben sie bekommen. Da

**[31:56]** so der Profitipp nicht im Laufe des

**[31:57]** Semesters irgendwie den Profagen, wie

**[32:00]** war noch mal der einen Schreibeschlüssel

**[32:01]** so sorry, ich habe irgendwie meine

**[32:03]** Unterlagen verbaselt, können Sie mir

**[32:04]** noch mal nennen. Das ist nicht so

**[32:06]** freundlich, ne? Ich frage auch nicht

**[32:08]** unseren Huschul Präsidenten, wo wo das

**[32:10]** Kopierpapier ist oder so, ne? Also, es

**[32:11]** gibt einfach Dinge, die klärt man dann

**[32:13]** eher mit den direkten Kollegen, ne?

**[32:16]** Genau.

**[32:18]** Gut, dann Thema Bücher. Also, das werden

**[32:21]** wir auch immer wieder gefragt. Äh, man

**[32:23]** kann es insofern abkürzen. Gedruckte

**[32:25]** Bücher sind nicht mehr benötigt. äh

**[32:28]** jedenfalls nicht bei Grundlagen Fächern,

**[32:30]** weil wir dort schon sehr gute E-Books

**[32:32]** haben. Habe ich auch schon verlinkt auf

**[32:35]** der Moodelseite und äh das können Sie

**[32:38]** sich runterladen ganz legal als PDF oder

**[32:41]** welches Format das ist und eben

**[32:43]** verwenden. Nun weiß ich, das gibt immer

**[32:45]** wieder Studierende, die sagen, ich muss

**[32:47]** mir Buch kaufen, ne? Ich ich habe 50 €

**[32:49]** von Oma gekriegt und habe versprochen,

**[32:51]** ich kaufe mir Buch für die für die

**[32:52]** Schule oder so, ne? Und äh wenn es

**[32:55]** unbedingt sein muss, es gibt dieses Sum

**[32:58]** wie heiß Gummommer, nicht summer, Sommer

**[33:00]** Gumm, wie auch immer. Ähm das ist schon

**[33:02]** seit vielen Jahren aktiv. Das ist ein

**[33:04]** sehr guter Überblick über die

**[33:05]** Grundlagen. Ist so ein bisschen jetzt

**[33:08]** älter. Ich weiß gar nicht, ob die noch

**[33:10]** also leben wahrscheinlich schon, aber

**[33:11]** ich glaube nicht, dass sie dass die noch

**[33:13]** aktive Professoren sind, weil mir kommt

**[33:14]** ja schon sehr sehr lange vor dieser

**[33:16]** Tipp, ne? Da steht auch in der

**[33:17]** Bibliothek, ne? Können Sie mal

**[33:19]** reingucken, wenn Sie merken, das ist so

**[33:20]** aufbereitet, das gefällt mir. Ist

**[33:22]** relativ dickes Buch, ne? Aber das liegt

**[33:24]** ja vielleicht einigen, die bei manchen

**[33:25]** Themen so richtig einsteigen wollen,

**[33:27]** dann schauen Sie da noch mal rein und

**[33:29]** kaufen sich das Buch, wenn es sein muss,

**[33:31]** ne? Muss aber nicht unbedingt sein.

**[33:36]** Gut, dann müssen wir weiterkommen.

**[33:38]** Worum geht's? Was ist Informatik? Wer

**[33:41]** von Ihnen traut sich das mal einem Satz

**[33:43]** zu erklären? Schon gesagt, Partywissen

**[33:45]** Informatik. Jetzt sind Sie auf einer

**[33:47]** Party. Jemand spricht sie an, vielleicht

**[33:48]** ein sympathischer Mensch. Ach, erzähl

**[33:50]** doch mal, was ist eich Informatik?

**[33:53]** Und wer?

**[33:56]** Ja, so reagieren viele Informatiker auf

**[33:58]** Parties. Ja,

**[34:00]** keiner traut sich. Ja, doch. Die digital

**[34:03]** unterstützte Verarbeitung

**[34:05]** die digital unterstützte Verarbeitung

**[34:06]** von Daten. Ja, ich hatte hier eigentlich

**[34:08]** schon so ein bisschen Spickzettel auch

**[34:10]** stehen. Genau. Gar nicht schlecht. Ja,

**[34:13]** jemand einen anderen Oneliner. Was ist

**[34:15]** Informatik? Ja, kann ich ja ganz zu der

**[34:19]** neue Begriff zum früheren EDV

**[34:21]** elektronischen Raten.

**[34:22]** Das was früher EDV war, ist heute

**[34:24]** Informatik. Ja, ich weiß noch nicht, ob

**[34:26]** so viele auf der Party noch EDV kennen.

**[34:28]** Das Wort benutze ich gerne, um so Boomer

**[34:30]** zu ärgern. Also

**[34:32]** die werden noch ganz

**[34:34]** Ach ja, das stimmt wiederum. Da gibt's

**[34:35]** noch die EDV Richtlinie. Ja, die muss

**[34:37]** man auch noch als AOV abzeichnen. Ja,

**[34:40]** sagen die Kunst mit dem Computer

**[34:42]** kommunizieren zu können.

**[34:43]** Die Kunst mit dem Computer kommunizieren

**[34:45]** zu können. Oh, ich sehe schon, die wären

**[34:46]** Interface Designerin, ne? Also, genau.

**[34:49]** Ja, das ist auf jeden Fall ein Aspekt.

**[34:52]** Aber sie merken es total schwierig, ne?

**[34:54]** Man sagt, ja, das hat damit zu tun, aber

**[34:55]** es gibt do noch das andere, ne? Ähm, ich

**[34:59]** habe da auch so eine gewisse Auflösung

**[35:00]** mitgebracht. Also, ähm, hier mal so ein

**[35:03]** paar Beispiele. Z.B. diese GE Broschüre,

**[35:05]** das ist der Berufsverband der

**[35:08]** Informatikerinnen, also akademisch

**[35:11]** geprägt jetzt nicht so sehr Industrie,

**[35:13]** aber auch ähm die haben das mal probiert

**[35:15]** mit die Disziplin der Verarbeitung

**[35:17]** symbolisch repräsentierter Information,

**[35:19]** ne? So, sie merken, da wird irgendwas

**[35:22]** herausgehoben, ne? Dieses äh dieses in

**[35:24]** Symbolen, ne? Da scheinen schon diese

**[35:26]** Bits und Bites vielleicht auch durch.

**[35:29]** Und ein bekannter Forscher

**[35:31]** Dexstra,

**[35:33]** also der spricht nicht Deutsch, deswegen

**[35:34]** Computer Science is no more about

**[35:36]** computers when astronomy is about

**[35:38]** telescopes. Also er versuchte offenbar

**[35:40]** ein Missverständnis zur Informatik hier

**[35:42]** mal zu entkräften. Wir sind nicht die

**[35:45]** Psychologen der Computer, ne, die

**[35:47]** Informatiker, sondern wir überlegen uns

**[35:49]** vielleicht ein Algorithmus, der Computer

**[35:51]** ist dann ein Werkzeug, ne? Aber äh jetzt

**[35:54]** wo das wo es AI gibt, kommt das langsam,

**[35:56]** ne, dass man sich schon überlegt,

**[35:58]** verstehen wir diesen Computer, was will

**[35:59]** er oder so, aber das ist nicht die Regel

**[36:01]** und das ist auch nicht der Kern der

**[36:02]** Informatik, Computer kennenzulernen, ne?

**[36:06]** Früher gab's diese Studienführer,

**[36:08]** vielleicht gibt's sie auch heute noch,

**[36:09]** aber früher wurden die auch so gedruckt

**[36:10]** und in Schulen verteilt. Äh da konnt man

**[36:12]** sie informieren, ne, wenn man so aufs

**[36:14]** Abi zuging und sich überlegt, was

**[36:16]** Physik, Informatik, Chemie vielleicht,

**[36:18]** ne, Natwisch, Schwerpunkt und dann hat

**[36:20]** man so ein so eine Broschüre mal

**[36:22]** gelesen, ne? Den Satz will ich jetzt

**[36:23]** nicht völlig vorlesen, aber erstmal das

**[36:26]** ist eine Wissenschaft. Es geht nicht nur

**[36:27]** um die Bedienung, ne? Und dann kommt so

**[36:29]** eine Aufzählung Verarbeitung,

**[36:30]** Speicherung, Übermittlung von

**[36:32]** Dateninformation und zum Schluss noch

**[36:34]** mal insbesondere mit Computern, ne? Also

**[36:37]** da wird der noch mal reingebracht. Ja,

**[36:40]** so ganz einfach ist es nicht, ne? Aber

**[36:42]** jetzt haben Sie wieder neues

**[36:43]** Partywissen. Ich habe mal so eine

**[36:44]** Zusammenfassung auch noch von weiteren

**[36:47]** Quellen hier probiert, ne? Und

**[36:50]** damit man was kurzes hat. Und das wäre

**[36:52]** als Informatik ist die Wissenschaft der

**[36:54]** Berechenbarkeit der

**[36:55]** Informationsverarbeitung

**[36:58]** geprägt mutmaßlich als Kunstwort, ne?

**[37:00]** Also Information und Technik ist

**[37:03]** Informatik. Das eine coole Partyantwort,

**[37:05]** ne? Also neben EDV, das nich auch

**[37:06]** hübsch, ne? Aber ja, bei uns geht's um

**[37:09]** Information und Technik.

**[37:13]** Kennen Sie eigentlich Pioniere der

**[37:15]** Informatik? Äh bevor ich die Frage

**[37:17]** stelle, damit Sie diesen Pionierbegriff

**[37:19]** vielleicht auch etwas kennenlernen,

**[37:23]** wüssten Sie auf Anhben, berühmten

**[37:24]** Physiker z.B. zu nennen oder ein

**[37:26]** berühmten Mediziner, Medizinerin, so

**[37:28]** richtigen Pionier, der so über

**[37:30]** Jahrhunderte vielleicht irgendwas

**[37:31]** gepräigt hat. Ja, ganz hinten.

**[37:33]** Einstein,

**[37:35]** genau, das wäre in der Physik z.B.

**[37:36]** Einstein oder Newton. Ja, ich glaube

**[37:39]** auch, das sind dann die Top zwei, ne?

**[37:40]** Also die alte Physik und die neue Physik

**[37:42]** sozusagen repräsentiert. Medizin, wüsste

**[37:45]** da jemand was

**[37:50]** schon schwieriger, ne? Obwohl das ja

**[37:52]** auch ein Gebiet ist, wir alle kennen.

**[37:53]** Ja, da gibt's auch relativ viele. Ist ja

**[37:55]** ein super altes Fach. Ja,

**[37:57]** genau. Das wäre z.B. so ein üblicher,

**[37:59]** nicht? Den habe ich sogar in meinen

**[38:00]** Beispielen hier. Also Einstein habe ich,

**[38:02]** ne, so ich habe so antizipiert, was

**[38:04]** häufige Antworten sind. Das ist auch

**[38:06]** Newton, ne? also Volltreffer und das

**[38:08]** wäre Hypokrates, ne, der Begründer der

**[38:11]** Medizin und wir sprechen heute noch

**[38:13]** hyppokratischen Eid, der sagt so ein

**[38:15]** bisschen, du musst jeden behandeln, auch

**[38:16]** wenn er MacBook hat oder so, ne? Also

**[38:18]** ohne Ansehen der Person musst du

**[38:20]** medizinische Hilfe leisten dürfen äh

**[38:22]** können und äh oder Robert Koch, ne, ist

**[38:26]** jetzt vielleicht bekannter geworden

**[38:27]** durch Corona, also hat sich verdient

**[38:29]** gemacht um ja, weiß ich, Mikrobiologie,

**[38:32]** Bakterien, Hygiene und so weiter.

**[38:35]** Jetzt wissen Sie erstmal, was Pioniere

**[38:37]** sind, aber die Frage war ja, was sind

**[38:39]** Pioniere der Informatik?

**[38:42]** Ja,

**[38:44]** einz Nixdorf. Ja, vielleicht so ein

**[38:45]** Einsatz, was hat er gemacht?

**[38:50]** Gibt's in Padbor keine gut, was ich hat

**[38:53]** die Uni Padborn finanziert. Ja, okay.

**[38:55]** Ist auch eine Leistung. Ja, wo war noch

**[38:56]** mal Padorn? Ist auch W. Ja, sie hat sich

**[38:58]** auch gemeldet.

**[39:00]** Ada L. Genau. Was hat sie erfunden?

**[39:04]** Das ist gute Frage.

**[39:06]** Kein Problem. Ersten Semester, da muss

**[39:08]** man noch nicht alles wissen. Wer traut

**[39:09]** sich Laf kurz zu beschreiben? Äh ach so

**[39:12]** noch mal deutlich melden. Ja. Ja. Das

**[39:14]** erste Programm geschrieben.

**[39:16]** Das erste Programm geschrieben. Ja, kann

**[39:17]** man sagen. Also, sie hat sozusagen

**[39:19]** programmiert auf der ersten mechanischen

**[39:21]** Rechenmaschine, die aber nie gebaut

**[39:23]** wurde. Also, die hat nicht so richtig

**[39:25]** funktioniert von Charge Bebage, einfach

**[39:27]** weil die Feinmechanik noch nicht gut

**[39:28]** genug war. Die Maschine war aber perfekt

**[39:30]** durchdacht und sie hat sie schon

**[39:31]** programmiert. Ja, genau. Könnte sagen,

**[39:33]** die erste Programmiererin und das jetzt

**[39:35]** nicht auf Frau bezogen, sondern es gab

**[39:37]** auch vorher keinen Programmierer. Genau.

**[39:39]** Weitere ähm Ja.

**[39:42]** Äh hintereinander bitte. Erst der

**[39:43]** hintere. Mhm.

**[39:45]** Allen Touring wollten sie auch sagen.

**[39:47]** Ja,

**[39:48]** genau. Was hat der erfunden?

**[39:51]** Genau. Türmaschine ist ein Modell von

**[39:53]** ihm. Er ist vor allem ne Mathematiker.

**[39:55]** Da werden wir uns auch noch im Schnee

**[39:56]** mit beschäftigen in der Vorlesung, der

**[39:58]** dieses Problem der Berechenbarkeit

**[39:59]** angegangen ist und da war das Modell

**[40:02]** eben eine Maschine, die man dann später

**[40:04]** Touring Maschine getauft hat. Also ein

**[40:06]** Forscher nennt das ja nicht nach sich

**[40:07]** selbst, ne? Also sag jetzt nicht, dass

**[40:09]** der Greler Vorschlag oder so, ne? Kann

**[40:11]** ich höchstens hoffen, dass das Kollegen

**[40:12]** noch machen. Ja,

**[40:15]** Steve Bosniag. Jetzt wird's interessant.

**[40:17]** Was hat der denn erfunden?

**[40:24]** Apple One. Genau. Und auch 2 und 2E.

**[40:26]** Genau. Diese ersten Apples gebaut. Ja,

**[40:29]** man könnte sagen, das ist das Brain von

**[40:31]** Apple, während der andere, der Steve Job

**[40:33]** ist der Rollkragenpully von Apple, ne?

**[40:35]** Also ähm genau noch vielleicht einen

**[40:38]** weiteren letzten Vorschlag. Ja.

**[40:41]** Konrad Suse. Was hat der erfunden?

**[40:45]** Ja, könnte man sagen. Er hat den ersten

**[40:47]** Computer gebaut oder den Computer

**[40:48]** erfunden. Das ist so ein bisschen

**[40:50]** schwierig. Das hat manchmal auch sowas

**[40:51]** nationalistisches, ne, dass man sagen,

**[40:52]** ja, aber der Erfinder des Telefons,

**[40:54]** kommt aus Italien oder Funkgerät oder

**[40:56]** dann vielleicht doch Amerika mit mit

**[40:58]** Harvard Architektur oder so. Das ist mir

**[41:01]** manchmal auch zu affig, ne? Weil wir in

**[41:03]** der Wissenschaftscommunity denken immer

**[41:05]** eigentlich international, aber der erste

**[41:08]** funktionsfähige und kommerziell nutzbare

**[41:10]** Computer kommt tatsächlich von Konrad

**[41:12]** Zuse. Das kann man schon sagen. Ich habe

**[41:14]** hier die von Ihnen genannten, das ist

**[41:16]** Zuse. Das erste war Frau Lovel. Das

**[41:18]** schon sehr lange her, ne? Also einige

**[41:19]** hundert Jahre ist die Tochter von Lord

**[41:21]** Byron, ne? Also ganz bekannte Familie.

**[41:24]** Das ist Allen Touring. Das war so die

**[41:26]** Zeit vor und bis also inklusive Zweiter

**[41:29]** Weltkrieg. Da hat er sich auch verdient

**[41:31]** gemacht. Also, sie wissen sie ja

**[41:33]** vielleicht ist ja inzwischen auch

**[41:33]** verfilmt worden mit interessanten

**[41:35]** Schauspielern. Ja, war das eine Meldung?

**[41:40]** Der der den Code hat von Enigma. Genau

**[41:43]** das, darauf wollte ich anspielen. Der

**[41:44]** hat diesen Enigma Code, das war ein

**[41:46]** Verschlüsselungscode für die U-Boote der

**[41:48]** deutschen Kriegsmarine. Den hat er mit

**[41:50]** einem Team, muss man sagen, nicht so

**[41:52]** ganz alleine und dann auch mit

**[41:53]** maschineller Unterstützung gebrochen

**[41:55]** oder zumindestens konnte man sehr viele

**[41:57]** Nachrichten dann entschlüsseln, was

**[41:59]** nicht unerheblich war für den für diesen

**[42:01]** U-Bootkrieg, der ja auch sehr

**[42:02]** schrecklich war. Die meisten deutschen

**[42:04]** U-Boote wurden übrigens versenkt.

**[42:06]** [schnauben] Da sehen Sie mal, was

**[42:07]** Information so wertvoll macht. Ja, und

**[42:10]** das ist eben was ich ganz interessant

**[42:13]** fand. Der wurde jetzt nicht genannt. Die

**[42:14]** letzten Jahre habe ich die Frage auch

**[42:15]** gerne gestellt. Sie haben jetzt extra

**[42:17]** Wossenjak genannt und dann habe ich ja

**[42:18]** danach schon Steve Jobs gedisst, ne?

**[42:20]** Also, viele nennen auch Steve Jobs oder

**[42:23]** eben auch wurde heute auch nicht

**[42:25]** genannt, interessanterweise

**[42:27]** äh diesen jungen Mann Bill Gates, ne,

**[42:30]** der diese Informatikerbrille erfunden

**[42:31]** hat, die dann jahrelang erste Semester

**[42:33]** getragen haben. Diese komischen riesigen

**[42:35]** Brillenläser, das habe ich nie

**[42:36]** verstanden, wie man der reichste Mann

**[42:37]** der Welt sein kann. und immer so

**[42:39]** hässliche Brillen trägt. Aber gut, das

**[42:40]** ist jetzt ein Nebenthema. Ähm, die

**[42:43]** ersten drei sind wirklich Pioniere. Also

**[42:45]** bei Pionieren sprechen wir jetzt

**[42:46]** natürlich auch von

**[42:47]** technischwissenschaftlichen Leistungen,

**[42:49]** Erfindungen, ne, wirklichen Konzepten.

**[42:52]** Wie bitte?

**[42:53]** So, ich dachte, da war irgendeine

**[42:54]** Meldung und äh die anderen beiden, die

**[42:58]** sind jetzt natürlich sehr reich

**[43:00]** geworden, aber das sind vor allem

**[43:01]** Unternehmensgründer.

**[43:02]** Ähm, ich will die aber nicht klein

**[43:04]** reden, ähm weil Steve Jobs hat

**[43:07]** wesentlich dazu beigetragen, so Computer

**[43:09]** so zu gestalten, wie wir sie heute

**[43:11]** benutzen, insbesondere so mobile

**[43:13]** Computer, Pads und Telefone, da war sein

**[43:15]** Einfluss echt enorm, ne? Hab zwar

**[43:18]** leichte Probleme mit diesem Apple

**[43:19]** Ökosystem, ne, gerade weil das so in

**[43:22]** sich abgeschlossen ist, aber das muss

**[43:24]** man eben zugute halten. Der war wirklich

**[43:27]** äh soll man sagen, hyper konsequent.

**[43:29]** Also, wenn wenn er sich was in Kopf

**[43:31]** gesetzt hat, so muss das bedient werden,

**[43:33]** so muss das aussehen, hat er das gegen

**[43:35]** alle Widerstände durchgesetzt. Das ging

**[43:37]** so weit. Apple war zweimal pleite

**[43:39]** seinetwegen, ne? Das vergessen heute

**[43:41]** viele, weil es danach das erfolgreichste

**[43:42]** Unternehmen der Welt auch wurde, ne?

**[43:44]** Aber er musste da noch Apple verlassen,

**[43:46]** weil er hat es wirklich an die Wand

**[43:47]** gefahren, weil er einfach nicht zuhören

**[43:48]** wollte, ne, dass manche Produkte denn

**[43:51]** doch nicht gekauft werden, wenn sie viel

**[43:52]** zu teuer sind. Also, das gehört auch zur

**[43:54]** Geschichte hinzu, äh dass er wirklich,

**[43:57]** das war eine Manie, kann man wirklich

**[43:59]** sagen. Ja, also er hat sich sehr stark

**[44:00]** verbissen in Themen, aber es war eben

**[44:02]** auch das Erfolgsrezept.

**[44:05]** Bei Gates war es vor allem so, wie soll

**[44:07]** man sagen, die geschickte

**[44:08]** Verhandlungsfähigkeit, ne? Er hat dann

**[44:11]** sein sein, sagen mal der der erste Teil,

**[44:13]** Hauptteil seines Reichtums war, dass er

**[44:15]** letztlich ein Betriebssystem gekauft hat

**[44:18]** und an IBM weiterverkauft hat und das

**[44:20]** mit einer enormen Stückzahl, ohne da

**[44:22]** viel dran zu machen, ne? Das war dieses

**[44:24]** MS DOS, ne, was später Windows 1,

**[44:26]** Windows 2, bis heute Windows 11 oder so

**[44:29]** dann geworden ist. Das hat aber weder

**[44:31]** erfunden noch programmiert, ne? Aber er

**[44:34]** hat halt einen wahnsinnig guten

**[44:35]** Weitblick zu erkennen, was diese

**[44:37]** PC-Revolution ausmacht und dass man mit

**[44:39]** Software Geld verdienen kann. Also heute

**[44:41]** lacht man da drüber. Ja, mit was soll

**[44:42]** man sonst Geld verdienen? Mit Hardware

**[44:43]** oder so, ne? Aber das wusste man damals

**[44:45]** noch nicht. Und IBM hat Software nicht

**[44:48]** ernst genommen, ne? Waren ja IBM und

**[44:51]** die fanden das schon komisch, dass sie

**[44:52]** für den Massenmarkt PCs bauen mussten.

**[44:54]** Das da waren einige schon ein bisschen

**[44:57]** angefasst, ne, so für jeden Menschen

**[44:59]** Computer. Wo kommen wir dahin? Und das

**[45:00]** hat aber Gates eben erkannt und äh ja,

**[45:04]** so kann man Milliardär werden.

**[45:08]** Wer sollte Informatik studieren? Die

**[45:09]** folk ich besonders gerne in der ersten

**[45:11]** Vorlesung. Äh, weil jetzt sind sie ja

**[45:13]** schon hier, ne? Jetzt können Sie noch

**[45:14]** mal überlegen, ob diese Entscheidung äh

**[45:18]** gut war. Da kennen Sie vielleicht solche

**[45:19]** Vorteile. Ich habe sie auch schon mit

**[45:21]** Partywissen ja so genannt, ne?

**[45:22]** Mathematikcracks, die Spaß mit Computern

**[45:24]** haben, näch programmieren,

**[45:26]** konfigurieren, gut in Logik sind und

**[45:28]** sich ständig von kalter Pizza ernähren.

**[45:32]** Meinen Sie das stimmt?

**[45:37]** [räuspern] Einige nicken, andere ist

**[45:39]** dieses indifferent. Ja, ich kann das

**[45:41]** auflösen. Das ist richtig, ne? Also, das

**[45:43]** sind

**[45:44]** tatsächlich typische Informatikerinnen,

**[45:46]** ne? Das mit der Pizza ist ein bisschen

**[45:48]** übertrieben. Heute gibt's ja auch sowas

**[45:50]** wie Lieferando, super digitale

**[45:51]** Plattform. betriebene Systeme, dann ist

**[45:53]** die Pizza auch noch heiß, wenn sie zu

**[45:54]** ihnen kommt, ne, dank der Informatik,

**[45:56]** ne? Ne, aber da ist schon was dran, ne?

**[45:59]** Das würde ich deswegen so ein bisschen

**[46:01]** betonen, weil oft sind die erfolgreichen

**[46:03]** Informatiker eben diejenigen, die sich

**[46:04]** an so ein Problem festbeißen können, ne?

**[46:06]** Die sagen, was ich bastelt hier gerade

**[46:08]** irgendeine Applikation für Projekt im

**[46:09]** vierten Semester, die Datenbank startet

**[46:11]** jedes Mal falsch oder so, ne? Und dann,

**[46:14]** ne, die ganze Nacht, wo man so sagt, ich

**[46:16]** finde diesen Fehler, ne? Ich installiere

**[46:18]** das noch mal neu. Ich mache die Config

**[46:19]** neu, ich lade irgendwas runter, ich

**[46:21]** durchflö irgendwie GitHub oder so, ne?

**[46:22]** Aber ich kriege die Datenbank noch

**[46:24]** klein, ne? Ähm so auch ein bisschen

**[46:27]** ingenieurmäßig, ne? Man lässt sich vor

**[46:28]** der Technik nicht besiegen, ne? Man

**[46:30]** kriegt's hin, ne? Und wenn man das noch

**[46:33]** so kombiniert mit so abstrakt logischem

**[46:35]** Denken, ne, das ist manchmal wichtig,

**[46:37]** ne, dass man auch modellieren kann und

**[46:39]** das in Bits und Bites eben abstrakt auch

**[46:42]** transferieren kann, dann ist man dann

**[46:44]** die ideale Kandidatin, ideal Kandidat,

**[46:46]** ne?

**[46:48]** In der Studiengangsbeschreibung bei uns

**[46:49]** im Web haben wir auch der Exfrau noch

**[46:51]** mal darauf hingewiesen, will ih jetzt

**[46:53]** keine Angst machen, ne? Andererseits

**[46:55]** Angst ist ein super Motivator, ne? Also,

**[46:57]** warum sollte ich es nicht machen? Ähm,

**[46:59]** aber im Ernst ein bisschen Mathe

**[47:01]** brauchen sie hier schon, ne? Deswegen

**[47:03]** haben wir auch geschrieben, w so Mathe

**[47:05]** völlig auf Kriegsfuß steht und sagt, das

**[47:06]** ist nicht meins, ne? Also dann ist

**[47:09]** Informatik nicht das richtige Fach. Wenn

**[47:12]** es bei Ihnen aber nur daran liegt, dass

**[47:14]** Sie sagen, ne, keine Ahnung,

**[47:15]** Lehrermangel, Hummel hat mich abgelenkt,

**[47:17]** wie auch immer, ne? Äh, sie kriegen die

**[47:19]** Mathematik hier beigebracht, nicht

**[47:21]** unbedingt von mir, aber es gibt eine

**[47:22]** extra Vorlesung auch über zwei Semester

**[47:24]** oder zwei Vorlesung jeweils ein Semester

**[47:27]** zur Mathematik und äh dann bekommen Sie

**[47:30]** auch das Handwerkszeug, was Sie

**[47:31]** benötigen. [schnauben] Aber ansonsten

**[47:34]** wollte ich das einmal ganz klar und

**[47:35]** offen sagen.

**[47:39]** Das Problem, mit dem wir kämpfen, ist ja

**[47:40]** dieses hier, ne? Der sogenannte

**[47:43]** Fachkräftemangel. Muss nur meinem bei

**[47:45]** meinem Handy wieder die Uhr anmachen,

**[47:47]** sonst habe ich die immer nur im Rücken.

**[47:49]** Nach dem Selfie habe ich die ausgemacht.

**[47:50]** Sorry. Dieser sogenannte

**[47:52]** Fachkräftemangel und ähm ich kann schon

**[47:56]** sagen, den gibt's wirklich. Also äh es

**[48:00]** gibt immer wieder händeringend Menschen,

**[48:01]** die die bei uns anrufen, ne? Da werde

**[48:04]** ich im Laufe des Semesters auch die eine

**[48:05]** oder andere Anekdote erzählen, ne? Ähm

**[48:08]** vielleicht mal jetzt hier eine, das ist

**[48:09]** auch noch nicht so lange her, dann

**[48:11]** kriegt man so ein Anruf, ne? oder in dem

**[48:13]** Fall war es war es ein Kontakt über

**[48:14]** LinkedIn, ne, als dieses Business

**[48:16]** Nnetzwerk und danach haben wir

**[48:17]** telefoniert sonder so ja, hallo Herr

**[48:20]** Greveler, ne? Sie sind doch dieser

**[48:21]** weltbekannte Forscher mit diesen

**[48:23]** Bahnbrechen Innovation und so weiter.

**[48:25]** Okay, es ist es war nicht ganz so

**[48:27]** übertrieben, ne? Er war zwar sehr

**[48:29]** höflich, also okay, also es war mehr

**[48:32]** sowas wie Herr Gre, ich habe Sie doch

**[48:34]** gesehen bei dieser Veranstaltung der

**[48:35]** Wirtschaftsförderung Strahlen, ne? Da

**[48:37]** haben Sie über Cybersicherheit

**[48:38]** gesprochen. Ich habe ja nichts

**[48:40]** verstanden, ne? Aber sie sind doch von

**[48:41]** dieser komischen Hochschule da mit mit

**[48:44]** Fisch und Fluss, ne? Ja. Hochschulein

**[48:47]** Wahl, was kann ich für Sie tun, ne? Ja,

**[48:49]** wir suchen einen Informatiker, ne?

**[48:51]** Produzierendes Unternehmen und jetzt

**[48:53]** wollen wir mal den ersten einstellen und

**[48:56]** gut, also ich überspring mal diese

**[48:58]** Übliche, dass ich ihm was erzähle, wie

**[48:59]** viel Absolventen wir haben und wie groß

**[49:00]** die Wahrscheinlichkeit ist, dass da

**[49:02]** einer in eine kleine Firma nach Strahlen

**[49:04]** möchte, aber wer weiß, ist vielleicht

**[49:05]** schön. Kommt jemand aus Strahlen. Super,

**[49:08]** ne? Also, ah, sehen Sie, zwei, drei, hab

**[49:10]** sogar. Und ähm ja, um das abzukürzen,

**[49:14]** ich habe dann auch gefragt, was was für

**[49:16]** eine Aufgabe haben Sie denn äh für den

**[49:18]** jungen Mann, die junge Dame zugedacht

**[49:20]** für ihren ersten Informatiker und dann

**[49:22]** sagt er sowas wie also ja, wir haben

**[49:24]** Produktionsmaschinen nicht vernetzt,

**[49:25]** aber das überall Firmenwer die muss

**[49:27]** geupgradet werden. Das haben wir

**[49:28]** gesehen, das dauert irgendwie Monate

**[49:30]** lang. Da muss man so rumrennen mit dem

**[49:32]** Laptop und ja, dann haben die Meister

**[49:35]** gesagt, das ist ja Informatik. wo ich so

**[49:37]** denke so nein

**[49:41]** ähm also jetzt bitte nicht falsch

**[49:43]** verstehen. Natürlich muss man im Job

**[49:45]** manchmal etwas machen, was nicht so eine

**[49:47]** absolut intelligente Aufgabe ist, ne?

**[49:50]** Der Praktikant muss mal Kaffee kochen,

**[49:51]** ne? Der Professor muss mal

**[49:52]** Erstemestervorlesung halten, ne? Oder

**[49:55]** der Netzwerker muss mal Kabel ziehen

**[49:57]** eine Woche lang oder so, ne? Ich mache

**[49:59]** das wirklich gerne. Ja, das kommt vor,

**[50:01]** ne? Also, wir sind jetzt nicht was

**[50:02]** Besseres oder so, aber die beschriebene

**[50:05]** Aufgabe, was wollen wir denn im Studium

**[50:07]** lernen, dass man hinterher mit dem

**[50:09]** Laptop rumrennt, immer auf den Knopf

**[50:10]** drückt, dann firmen wir okay und rennt

**[50:12]** zur nächsten Maschine oder so, ne? Das

**[50:14]** kann auch ein Betriebswirt machen, ne?

**[50:16]** Also, das ging jetzt nicht gegen

**[50:17]** Betriebswürde. Ich wollte nur sagen,

**[50:19]** also ne, wirklich nicht. Unser Dekan ist

**[50:21]** betriebswirt, lustiger Typ, alles okay,

**[50:23]** ne? Aber ich wollte mit sagen, das könn

**[50:25]** könnten auch fach fachfemde Menschen

**[50:27]** tun, ne? Also, und ähm kurz oben, das

**[50:31]** habe ich ih versucht zu erklären, er war

**[50:33]** da nicht so ganz. Und dann habe ich so

**[50:34]** mit dem Analogieschluss probiert und

**[50:36]** gesagt, stellen sich vor, hab noch eine

**[50:37]** Fahrzeugflotte, ne? Da stellt jetzt

**[50:39]** einer fest, in allen, weiß ich, 500

**[50:42]** Auslieferungsfahrzeugen

**[50:44]** ist der Verbandskasten abgelaufen, ne?

**[50:47]** Dann stellen Sie doch auch nicht ein

**[50:48]** Arzt ein, ne, der dann überall hingeht

**[50:50]** und die die Mullbinde wechselt oder was

**[50:52]** auch immer da jetzt abgelaufen ist so

**[50:54]** ein Verbandskasten, ne? Das ich meine

**[50:56]** vielleicht haben Sie ein Betriebsarzt,

**[50:57]** der das der das eintötet, das Projekt,

**[50:59]** ne, der sagt, das muss gemacht werden

**[51:01]** und das irgendwie unterschreibt, ne? Da

**[51:03]** ist vielleicht eine ärztliche Tätigkeit,

**[51:04]** aber das doing dazu braucht man doch

**[51:06]** keine akademische Ausbildung, ne? Bei

**[51:08]** allem Respekt, ne? Und so nach und nach

**[51:10]** hat er das verstanden, ne? Ähm und auch

**[51:13]** gemerkt, dass er sich tatsächlich

**[51:14]** komplett verlässt auf seinen externen

**[51:17]** IT-Dienstleister.

**[51:18]** Dort sind nämlich die Informatiker, die

**[51:20]** er wirklich nutzt, ne? Ähm ja, das

**[51:23]** beschäftigt uns eben sehr stark mit

**[51:24]** diesem Fachkräftemangel.

**[51:26]** [schnauben] Wer sollte also Informatik

**[51:27]** studieren?

**[51:31]** Jeder, der sich mit Digitalisierung

**[51:33]** auskennen möchte, ne? Alle

**[51:35]** Lebensbereiche.

**[51:36]** Warum wäre jetzt erstmal die Frage, ne?

**[51:38]** Also, es sollten alle diejenigen

**[51:39]** studieren, die sich mit Digitalisierung

**[51:41]** auskennen möchten, weil sie einfach

**[51:43]** verstanden haben, alle Lebensbereiche

**[51:45]** werden davon durchdrungen, ne? Also, die

**[51:48]** Wirtschaft wird digital, die

**[51:49]** Gesellschaft ist digital. Verwaltung

**[51:51]** soll digital werden. Arbeitet e jemand

**[51:53]** im Kultusministerium?

**[51:56]** So diese gut. Obwohl die bräuchten

**[51:58]** vielleicht am meisten Leute. Ja, haben

**[52:00]** sich ja nicht gerade so mit Rombleckert

**[52:02]** dieses Jahr. Sie erinnern sich an diesen

**[52:04]** Skandal mit gedownloadeten Ablausuren

**[52:06]** für Schulen, wo sie wirklich gesagt

**[52:08]** haben, es ist enorm anstrengend für

**[52:10]** unseren Server. Da könnten tatsächlich

**[52:12]** mal 1000 Schulen gleichzeitig auf

**[52:14]** Download klicken, ne?

**[52:16]** Also bei aller Vorsicht jetzt über Dinge

**[52:18]** zu lästern, wo man keine Detailkenntnis

**[52:20]** hat, aber das macht bei uns Mudel jeden

**[52:23]** Tag, ne? Wir haben 1000 von

**[52:24]** Studierenden, die das jeden Tag

**[52:25]** benutzen. Also das ist nicht das

**[52:27]** Argument, ne? Aber okay, die lernen auch

**[52:29]** aus ihren Fehlern. Die haben ein

**[52:30]** Dienstleister beauftragt und der hat den

**[52:32]** Server halt so ausgelegt, wie er wurde,

**[52:34]** ne? [schnauben] Aber das können sie eben

**[52:36]** verbessern, ne? Sie können dabei

**[52:37]** eventuell auch sehr viel Geld verdienen,

**[52:39]** ne? Weil das ist eine Folge des

**[52:41]** Fachkräftemangels, dass sie wirklich

**[52:42]** sehr gut verdienen können, ne? oder auf

**[52:45]** jeden Fall mit hoher

**[52:46]** Wahrscheinlichkeiten Job kriegen und

**[52:48]** vielleicht sogar ein bisschen die Welt

**[52:50]** verbessern, ne, dass Computer eben auch

**[52:52]** Menschen helfen, dass sie grüner werden

**[52:54]** und sich weniger Energie verbrauchen,

**[52:56]** ne, weniger CO2 ausstoßen. Äh, also

**[52:59]** kurz, das sind so die Gründe

**[53:02]** für immer klar zu machen. Geld, Macht

**[53:04]** und Weltverbesserung.

**[53:06]** Wenn Sie das möchten, ist Informatik das

**[53:07]** richtige Studienfach, ne? und dann ab

**[53:10]** und zu noch von kalter Pizza ernähren.

**[53:11]** Ja, und dann lösen sie solche Probleme.

**[53:15]** Ja, ist wirklich so. Also BWLer nur

**[53:17]** Geld, Juristen nur Macht, ne? Oder

**[53:19]** Sozialarbeiter nur Weltverbesserung.

**[53:21]** Alles drei, ne? Das sind Sie, ne? Halten

**[53:23]** Sie durch. Nicht alle schaffen das

**[53:26]** Studium, aber das steht am Ende, wenn

**[53:28]** das mal keine Motivation ist.

**[53:30]** [schnauben]

**[53:31]** Und dann wiederum sieht man sowas, ne?

**[53:34]** Das Foto habe ich selbst geschossen. Ich

**[53:35]** möchte eine Fahrkarte kaufen. Das war

**[53:37]** jetzt hier in Essen bei der damals noch

**[53:40]** Ruhebahn und ich habe Schwierigkeiten,

**[53:42]** diese Fahrkarte zu erwischen, weil da so

**[53:44]** ein Fenster eingeblendet wird, ne? Das

**[53:48]** ist diese Alltagsinformatik.

**[53:50]** Wer kann so in einem Satz sagen, nicht

**[53:52]** zu weit ausholen. Was ist hier passiert?

**[53:55]** Was ist der der Fehler?

**[53:58]** ein bisschen abstrakt vielleicht auch

**[53:59]** formulieren. Ja,

**[54:01]** hinter dem Betriebssystem laufen mehrere

**[54:03]** Programme theoretisch im Hintergrund

**[54:05]** sogenannte Dienste, die gewisse Aktionen

**[54:08]** oder Protokolle ermöglichen.

**[54:10]** Genau.

**[54:11]** Äh und hier ist einig gestartet auf

**[54:13]** einem Windows 95, wenn ich das jetzt

**[54:16]** richtig deute. Rechneret

**[54:19]** [räuspern] wird. Ich fasse mal kurz

**[54:21]** zusammen. Also, hier ist ein offenbar

**[54:22]** ein Desktop Betriebssystem verwendet

**[54:24]** worden, was noch mal eigene ja solche

**[54:27]** Infofensterchen da Mitteilungen

**[54:29]** weitergibt, ne? Und die werden jetzt

**[54:32]** eingeblendet an der Stelle, wo sie

**[54:33]** stören, ne? Der Benutzer dieses

**[54:36]** Fahrkartenautomaten, das war in dem Fall

**[54:38]** ich, also ein ein, ne, ich wollte U-Bahn

**[54:40]** fahren, nicht programmieren, ne, äh, der

**[54:42]** braucht diese Meldung nicht. Und was

**[54:44]** noch schlimmer ist, was das ganze so

**[54:45]** richtig lächerlich ist, macht der

**[54:48]** Automat funktioniert, ne?

**[54:50]** Dieses Fenster, also di dieser nicht

**[54:52]** gestartete Dienst wird gar nicht

**[54:53]** benötigt für diesen Automaten. Ich s

**[54:55]** mutmaßlich, aber äh bin ich mir relativ

**[54:58]** sicher. Das heißt, die

**[55:00]** Bedienungseinschränkung kommt nur

**[55:01]** dadurch, dass es dieses Fenster gibt.

**[55:03]** Ja, also ein so ein klassischer

**[55:05]** Designfehler auch, dass man sagt, ich

**[55:07]** habe ein Desktop Betriebssystem, das

**[55:08]** kenne ich, ja, ma ich aus Automaten, ne?

**[55:10]** So nicht unbedingt die beste Idee, ne?

**[55:13]** oder zumindestens sollte man es dann

**[55:14]** hinkriegen, dass vielleicht so einen

**[55:15]** zweiten Screen gibt. Den sieht aber nur

**[55:16]** der Admin, der das Ding aufmacht oder

**[55:18]** so, nicht der Kunde. Der kann ja solche

**[55:20]** Meldungen dann sehen, da gehört's hin,

**[55:23]** aber bitte nicht auf dieses

**[55:24]** Touchdisplay, ne? Wir hatten dann auch

**[55:27]** mal mit so mit studentischem Input mal

**[55:29]** so eine Liste von Verbesserungen da mal

**[55:31]** erstellt und dann hat ich mal versucht

**[55:32]** diese Firma zu kontaktieren Höft und

**[55:34]** Wessels. Dann war die aber schon

**[55:36]** insolvent, ne? Ich weiß nicht, ob das an

**[55:38]** diesen Automaten lag, ne? Haben sie es

**[55:40]** verdient, ne? Aber ähm ja, jedenfalls

**[55:43]** konnten wir da die

**[55:43]** Verbesserungsvorschläge nicht mehr

**[55:45]** anbringen. Ja, oder ein anderes Beispiel

**[55:48]** hatte ich jetzt auch selber ein

**[55:49]** Screenshot gemacht. Hat ich mal Twitter

**[55:50]** benutzt, mache ich heute seltener, ne?

**[55:52]** Sie wissen, es wurde irgendwann gekauft

**[55:53]** von Elon Musk, der ist ja politisch

**[55:55]** korrekt ausgedrückt. Der ist hat den

**[55:58]** Verstand verloren, ne? Also deswegen

**[56:00]** kann man eigentlich Twitter kaum noch

**[56:02]** benutzen. Ähm und dann bekam ich mal so

**[56:05]** eine Meldung, ne? Also sorry, wir

**[56:06]** konnten null deiner Tweets nicht senden.

**[56:09]** Das ist schon mal latent witzig, ne?

**[56:11]** Aber dann die Frage, ne, was jetzt? Null

**[56:13]** Tweets, speichern, null Tweets oder

**[56:16]** wiederholen, null Tweets senden, ne?

**[56:18]** Also solche Fragen, ne, stellt nur ein

**[56:21]** Computer

**[56:23]** und es ist dann ihre Aufgabe, sowas mal

**[56:25]** besser zu machen, ne? Bevor wir dann

**[56:28]** Bitz und Bites kennenlernen, was ist

**[56:29]** eigentlich so das Image der

**[56:31]** Informatiker? Ich hatte ja schon so ein

**[56:33]** paar Beispiele genannt und jetzt konnte

**[56:35]** man das inzwischen ja gibt's ja diese

**[56:37]** Bildgeneratoren und da kann man mal

**[56:39]** sagen, ne, generier mir doch mal so ein

**[56:41]** paar typische Informatiker. Das habe ich

**[56:44]** mal gemacht. Man sagt dann oft so, es

**[56:46]** genügen eigentlich acht Kategorien, ne?

**[56:49]** Dann findet sich jeder irgendwo wieder.

**[56:51]** So so eine Faustregel, ne? Ich fand es

**[56:53]** wirklich ganz spannend, ne? Also, sie

**[56:55]** haben diese typische coole Hackerin in

**[56:57]** dem Fall oben links, ne? Sitzt da

**[56:59]** irgendwo, die haben immer eine

**[56:59]** Kapuzpulli. Also je mehr

**[57:01]** Sicherheitslöcken die finden, desto mehr

**[57:02]** Kapuzzenpullis kaufen die sich, ne? Oder

**[57:05]** das zweite oben links wür ich mal sagen,

**[57:07]** so typischer Koboldprogrammierer. Die

**[57:09]** die älteren wissen vielleicht, was ich

**[57:11]** meine. Findet man manchmal noch ein

**[57:13]** Behörden oder Banken. Der der etwas

**[57:15]** schüchterndne Informatiker. Oben rechts

**[57:17]** bin übrigens ich. Ich habe ein Foto von

**[57:19]** mir gemacht. Der KI gesagt, mach daraus

**[57:21]** mal so so ein Business Consultant

**[57:22]** Informatiker. Da kam das bei raus. Ich

**[57:24]** weiß immer noch nicht, ob das cool ist.

**[57:25]** Auf jeden Fall bin ich etwas jünger

**[57:26]** geworden, aber ich sehe auch irgendwie

**[57:28]** so ein bisschen konfus aus.

**[57:31]** Ja, dann na ja, gut, was dabei halt so

**[57:33]** passiert, wenn man es mit der KI macht,

**[57:34]** ne? Ein ein nonbinäres Geschlecht

**[57:38]** Informatiker, ne? Gamer, wer von ihm

**[57:40]** würde sich als Gamer bezeichnen? Kurzes

**[57:42]** Handzeichen. Boah, ist ja schon die

**[57:44]** Mehrheit. Ja, sehen Sie zu, dass sie

**[57:46]** nicht null spielen. Also Counterstrike

**[57:47]** ist nicht alles, ne?

**[57:49]** Ja. Und dann der Typ, der typische Hips

**[57:52]** dit sagen MacBook, ne? Der strahl. Ich

**[57:54]** habe WLAN. What could possibly go wrong,

**[57:56]** ne? Und da merkt er nicht mehr, was um

**[57:58]** ihn herum passiert. Hauptsache WLAN. Na

**[58:00]** ja, wir haben auch so ein paar

**[58:01]** Studierende über 30, die würden sich

**[58:03]** vielleicht unten rechts wieder finden,

**[58:04]** ne? Also

**[58:06]** genau.

**[58:08]** Und das Witzige ist da war ja auch, ich

**[58:10]** find's nicht teilweise witzig, aber äh

**[58:12]** das ist ja jetzt nicht irgendwie eine

**[58:14]** Karikatur von der AI ausgedacht, sondern

**[58:17]** die AI fasst ja letztlich das zusammen,

**[58:20]** was sie mit diesen Begriffen findet und

**[58:22]** assoziiert das dann zu diesen

**[58:23]** generierten Bildern. Also, man kann sich

**[58:25]** schon mal Gedanken machen. Ich fand es

**[58:27]** ein bisschen unausgewogen. Ich habe dann

**[58:29]** auch noch mal gesagt, du kannst auch mal

**[58:30]** welche zeichnen, die jetzt vielleicht

**[58:32]** nicht so ganz perfekt sind, ne? Also

**[58:35]** z.B. so wie ich jetzt vielleicht etwas

**[58:36]** höheren BMI haben oder so, ne? Das

**[58:39]** kriegt das die KI dann doch ganz gut

**[58:40]** hin. Äh ja, klar, es gibt auch

**[58:43]** übergewichtige Hacker. Ja, warum denn

**[58:44]** nicht, ne? Es gibt ja nicht nur

**[58:47]** Menschen, die die einer Kategorie

**[58:48]** entsprechen, oder überforderte Business

**[58:50]** Informatiker oder so, ne? Rechts habe

**[58:53]** ich noch mal probiert, dann es hätte mal

**[58:55]** gerne so eine so ein cooles Gruppenbild

**[58:58]** von Azubis in der Informatik, ne? Und

**[59:01]** das ist dann dieses Gruppenbild

**[59:02]** geworden.

**[59:04]** Ist erstaunlich, ne? Also so stellt man

**[59:06]** sich das vor. So wir von IT NRW, ne? AOB

**[59:09]** Klasse 2324, ne? Oder Finanzverwaltung

**[59:12]** NRW oder so, ne? Also, da gibt's immer

**[59:14]** solche Bilder, die in diesen Broschüren

**[59:16]** landen. Einige haben fast ein Lachkrampf

**[59:19]** gerade gehabt. Also sind sie bei IT NRW

**[59:21]** oder so? sehen alle so aus. Na egal.

**[59:22]** Also das natürlich nur so AI Vurteile

**[59:26]** und das kann man auch noch verbessern,

**[59:27]** ne? Vielleicht ist AI mal auch ein

**[59:29]** Schwerpunkt von Ihnen. Sie merken z.B.

**[59:31]** bei dem Bild rechts, sie sehen sich so

**[59:33]** ein bisschen sehr stark

**[59:34]** [gelächter]

**[59:34]** ähnlich, ne? Also, die sind also nicht

**[59:36]** nur Azubesen, s wahrscheinlich auch

**[59:37]** alles Geschwister.

**[59:39]** Na gucke, wenn man genauer hinguckt,

**[59:41]** sieht man noch hier und da so ein

**[59:42]** Defekt. Also ja, ich habe die Eltern

**[59:45]** waren auch Geschwister. Also das ist äh

**[59:48]** ja,

**[59:50]** also aber die nächste ist im Stable

**[59:52]** Diffusion XL war das, ne? Die nächste AI

**[59:54]** Generation können Sie mal mitgestalten

**[59:56]** und dann wird das noch besser.

**[59:59]** Gut, wie macht man sowas? Jetzt der

**[01:00:01]** erste richtige Begriff, den wir mal

**[01:00:03]** einführen,

**[01:00:05]** Algorithmen, ne?

**[01:00:07]** Das ist so eine dieser Kernideen der

**[01:00:09]** Informatik, ne? Man könnte sagen, also

**[01:00:11]** der Erfolg dieser Digitalisierung beruht

**[01:00:13]** so auf zwei Kernideen, ne? Das eine ist,

**[01:00:16]** dass wir Probleme durch einen

**[01:00:18]** Algorithmus eben lösen können, indem man

**[01:00:19]** sie durch viele kleine Teilschritte

**[01:00:22]** beschreiben kann. Ein Algorithmus kann

**[01:00:24]** man übrigens ausführen, ohne zu

**[01:00:25]** verstehen, wie er funktioniert. Das

**[01:00:28]** machen Sie z.B. in der Grundschule, ja,

**[01:00:29]** da lernen Sie Algorithmen äh z.B. zum

**[01:00:32]** schriftlichen multiplizieren oder sowas,

**[01:00:34]** ne? Ähm und danach wird es übrigens

**[01:00:37]** benannt. Also, es gab mal so ein

**[01:00:38]** Rechenbuch über indische Ziffern und der

**[01:00:41]** Autor, der das zusammengestellt hat, den

**[01:00:43]** sehen Sie da, der hieß Mohammed Ib Musa

**[01:00:46]** Alquarasmi, nach meiner besten

**[01:00:48]** Möglichkeit, sein Namen auszusprechen.

**[01:00:50]** Und daraus ist das Wort Algorithmus

**[01:00:52]** entstanden. Das ist jetzt schon über

**[01:00:54]** 1000 Jahre her. Bis dahin wurde in

**[01:00:57]** Europa noch mit römischen Zahlen

**[01:00:58]** gerechnet. Die sind super unpraktisch,

**[01:01:00]** ne? Versuchen Sie mal sowas zu

**[01:01:01]** multiplizieren, ne? MXV und so weiter

**[01:01:04]** mal irgendwas. Also, das geht natürlich

**[01:01:06]** auch, aber der Aufwand ist

**[01:01:08]** unwahrscheinlich hoch, ne, wenn es nicht

**[01:01:09]** gerade ganz gut zur Aufgabenstellung

**[01:01:11]** passt, ne? Und solche Algorithmen hat er

**[01:01:13]** dadurch eben wissenschaftlich auch

**[01:01:15]** popularisiert, ne, dass dann plötzlich

**[01:01:17]** Menschen merkten, ah, damit kann ich mit

**[01:01:18]** großen Zahlen rechnen, mit Papier und

**[01:01:20]** Bleistift kann ich jetzt ne Buchhaltung

**[01:01:22]** machen bis in Millionenwerte, ne? Ähm,

**[01:01:25]** das ist so eine dieser Konsequenzen. Und

**[01:01:28]** die andere Idee im Algorithmus ist eben,

**[01:01:30]** dass wir das tatsächlich mit Elektronik

**[01:01:33]** ausführen können und das auch sehr

**[01:01:34]** schnell aus sehr kleinem Raum, ne? Das

**[01:01:37]** zusammen merkt man so, wow, ne, damit

**[01:01:40]** kann man die Welt verändern und das ist

**[01:01:41]** dann auch passiert. Theoretisch wurde es

**[01:01:43]** eben so von Touring schon, da gab's aber

**[01:01:45]** noch keine Computer, als der gearbeitet

**[01:01:47]** hat und gewirkt hat, äh vorangestellt,

**[01:01:50]** ne? Und heute haben wir halt sozusagen

**[01:01:51]** diese Früchte.

**[01:01:53]** Wir wollen das einmal kurz machen, aber

**[01:01:55]** wirklich auch nur kurz, dass ich Ihnen

**[01:01:56]** noch Bilds und BS erklären kann. Wir

**[01:01:58]** machen jetzt mal kurz einen Algorithmus

**[01:02:00]** für Menschen, aber jetzt nicht das in

**[01:02:02]** der Grundschule, was Sie schon kennen,

**[01:02:03]** ne? Dieses 73 x 81 oder so. Ganz

**[01:02:06]** einfachen Algorithmus. Sie können dabei

**[01:02:08]** auch sitzen bleiben. Ich gebe gleich

**[01:02:09]** einen Startschuss. Bis dahin. Bitte noch

**[01:02:11]** nicht so laut werden, sonst schreie ich

**[01:02:13]** noch hier das Feedback, ne? Und zwar am

**[01:02:16]** Anfang merken Sie sich alle noch nicht,

**[01:02:19]** ne? Am Anfang merken sich alle eine Zahl

**[01:02:20]** und stehen auf. Wer nicht aufstehen

**[01:02:22]** kann, ne, ich weiß nicht, ob wir

**[01:02:23]** Rollstuhlfahrer oder sagen, dann einfach

**[01:02:25]** ein Arm heben oder irgendwas anderes

**[01:02:26]** hochheben, was was sie noch hinkriegen

**[01:02:28]** und äh das ist erstmal dieser Status

**[01:02:31]** bereit und sie merken sich die Zahl

**[01:02:32]** eins, ne? Und dann finden sich immer

**[01:02:35]** zwei am Anfang wahrscheinlich, die

**[01:02:36]** sowieso nebeneinander stehen oder so,

**[01:02:38]** einigen sich, was ist die Summe? Dann

**[01:02:40]** setzt sich einer und der andere bleibt

**[01:02:42]** stehen und merkt sich die Summe dieser

**[01:02:43]** beiden Zahlen, ne? Und das wiederholt

**[01:02:45]** man, wiederholt man. Sie merken, gibt so

**[01:02:47]** verschiedene Schritte, ne? Äh irgendwann

**[01:02:49]** s Schritt 3 ganz allein, dann frage ich

**[01:02:51]** sie die Zahl ab, frage ich die Zahl von

**[01:02:53]** Ihnen ab, ne? Ansonsten geht das wieder

**[01:02:55]** nach oben oder sie haben sich irgendwo

**[01:02:57]** vertan. Aber es ist eigentlich kein

**[01:02:58]** schwieriger Algorithmus.

**[01:03:01]** Alle verstanden? Ich frage erstmal, ob

**[01:03:02]** bevor ich ein Startschuss gebe, ne? Weil

**[01:03:06]** gleich wird's ein bisschen unruhig. Gut,

**[01:03:08]** dann stehen sie jetzt bitte alle auf,

**[01:03:11]** aber noch nicht anfangen

**[01:03:14]** oder heben deutlich einen Arm.

**[01:03:17]** Genau, wenn sie nicht stehen können.

**[01:03:21]** So, jetzt merken Sie sich bitte alle die

**[01:03:24]** eins. gucken noch mal auf diesen

**[01:03:25]** Algorithmus und jetzt sage ich Oh.

**[01:03:57]** [räuspern]

**[01:04:15]** [räuspern]

**[01:04:36]** So, wir haben noch

**[01:04:37]** S a Leute etwa. Genau. Jetzt müsst ihr

**[01:04:39]** vielleicht sich aufeinander zubewegen

**[01:04:42]** oder durch den Raum rufen. Die anderen

**[01:04:44]** also bitte still sein.

**[01:04:52]** [gelächter]

**[01:04:53]** So vielleicht jetzt beide noch. Genau,

**[01:04:55]** sie beide können auch gleich.

**[01:05:04]** Ich habe se

**[01:05:07]** 32.

**[01:05:09]** Ja, wunderbar. 32

**[01:05:13]** das ist 41.

**[01:05:15]** Stimmt. So, jetzt noch die letzten.

**[01:05:18]** Bleiben Sie ruhig. Sie haben gute

**[01:05:19]** Stimme. Bleiben Sie ruhig stehen, dann

**[01:05:20]** setzen Sie sich. Und jetzt 15

**[01:05:24]** äh 56. Ja, 56.

**[01:05:27]** Genau. Dann nehmen wir ihn als

**[01:05:28]** Akkumulator. Dann bitte mit ihm

**[01:05:30]** weitermachen. Ja.

**[01:05:31]** 1369.

**[01:05:34]** Mhm. Und sie noch?

**[01:05:36]** Keine Ahnung.

**[01:05:39]** Zwei ungefähr sagt er. Hat sich so mit

**[01:05:42]** den großen Vielen Dank. 73 zwar falsch,

**[01:05:45]** aber sie haben den können sie auch

**[01:05:48]** setzen, haben den Algorithmus schon ganz

**[01:05:49]** gut verstanden. Sie merken nur Menschen

**[01:05:51]** sind tatsächlich, er hat ja auch

**[01:05:52]** eingeräumt, ne? Äh, ich glaube sind noch

**[01:05:54]** mehr Menschen hier im Raum. Ich habe es

**[01:05:55]** eben jebenfalls überschlagen. Das ist

**[01:05:57]** also ein Algorithmus, der bildet aus

**[01:05:59]** ihren ganzen Gehirnen eine Art

**[01:06:02]** verteiltes System, ein Supercomputer,

**[01:06:05]** ne, um die Personen im Raum zu zählen,

**[01:06:07]** ne? also, dass sie das so nach und nach

**[01:06:09]** eben addieren, anders als wie man das

**[01:06:11]** vielleicht so kennt vom Militär, so 1 2

**[01:06:13]** 3 4, ne? Also, wo das so einmal durch

**[01:06:15]** die Reihe geht, äh ist das hier also

**[01:06:17]** sozusagen eine Parallelverarbeitung. Ja,

**[01:06:21]** genau. Also, sie können auch Algorithmen

**[01:06:22]** ausführen. Ähm normalerweise mache ich

**[01:06:25]** das ein paar mal hintereinander, bis wir

**[01:06:26]** aufs richtige Ergebnis kommen, aber wir

**[01:06:27]** hatten eben schon ein bisschen Zeit

**[01:06:28]** verbraucht. Also ähm aber auch hier, was

**[01:06:32]** sie eben feststellen, ne? Sie können das

**[01:06:34]** ausführen ohne zu verstehen, warum sie

**[01:06:36]** das tun oder warum das funktioniert.

**[01:06:38]** Vielleicht sind einige sogar noch gar

**[01:06:39]** nicht überzeugt, dass das Endergebnis

**[01:06:41]** die Summe der Person im Raum ist. Muss

**[01:06:43]** man vielleicht mal kurz drüber

**[01:06:44]** nachdenken. Und so geht's eben auch bei

**[01:06:46]** vielen Algorithmen, ne? Man kann die

**[01:06:47]** dann, wenn man sie einmal aufgeschrieben

**[01:06:49]** hat, implementiert hat, für die

**[01:06:51]** Ausführung braucht man kein Verständnis.

**[01:06:53]** Deswegen auch ideal für Computer, ne?

**[01:06:55]** Weil die führen Befehle aus, die denken

**[01:06:58]** aber nicht wirklich mit, ne? Das muss

**[01:06:59]** ich Ihnen ganz mühsam beibringen, dieses

**[01:07:01]** Mitdenken. Und das ist auch noch nicht

**[01:07:03]** so wirklich gelöst das Problem.

**[01:07:06]** Was können wir dann in Computer

**[01:07:07]** einfüttern? Wir brauchen Daten und Daten

**[01:07:12]** werden bei uns über Bits eben äh ja

**[01:07:15]** gezählt, symbolisiert, eingefüttert als

**[01:07:18]** Input verstanden. Das Bit ist also so

**[01:07:21]** die die kleinste Einheit, ne? Kennt zwei

**[01:07:24]** Zustände, die bezeichnen wir meistens

**[01:07:25]** mit 0 und 1 oder je nach Kontext, ne? an

**[01:07:28]** aus äh irgendwie Lampe leuchtet, Lampe

**[01:07:31]** leuchtet nicht oder so, ne? Und diese

**[01:07:33]** zwei Zustände ergeben dann ein Bit.

**[01:07:37]** Da könnte man z.B. sowas speichern, wie

**[01:07:39]** das Geschlecht eines Menschen, ne? Wenn

**[01:07:42]** man zumindestens äh nicht binäre

**[01:07:44]** Menschen dabei nicht berücksichtigt,

**[01:07:46]** dann merken Sie schon, das würde heute

**[01:07:47]** nicht mehr passen. Früher hätte da

**[01:07:49]** vielleicht ein Bit im Personalausweis

**[01:07:50]** gereicht. Ne, das also eine Maßeinheit,

**[01:07:54]** ne, für die Menge von Daten, für eine

**[01:07:56]** Datenmenge übrigens auch für

**[01:07:58]** Information, aber das werden wir erstmal

**[01:08:00]** getrennt behandeln. Da gibt's auch

**[01:08:02]** gleich noch eine Folie zu. Also erstmal

**[01:08:03]** denken Sie an Daten Singular ist Datum.

**[01:08:06]** Ein solches Datum kann also ein Bit

**[01:08:07]** sein, ne? Null oder ein zwei Zustände.

**[01:08:11]** Wenn ich das jetzt kombiniere, ich habe

**[01:08:13]** zwei Bits, ne? Sehen Sie schon, ne? 00

**[01:08:15]** 01 10101 vier Zustände, ne?

**[01:08:18]** [husten]

**[01:08:18]** Und dann kann man sich auch, wenn man

**[01:08:20]** nicht so viel Kombinatorik Wissen hat,

**[01:08:22]** aber schnell überlegen, ja, mit jedem

**[01:08:23]** weiteren Bitz habe ich immer zwei

**[01:08:25]** Möglichkeiten. Ich habe ja vorher schon

**[01:08:27]** eine Menge, verdoppelt sich, also das

**[01:08:29]** heißt mit Bits habe ich 2 hoch B

**[01:08:31]** Möglichkeiten.

**[01:08:34]** Mit 10 Bits habe ich z.B. 1024

**[01:08:36]** verschiedene Möglichkeiten, ne? 2 hoch

**[01:08:38]** 10. Ja, Frage und zwar 1000 KB ist ja 1

**[01:08:43]** MB,

**[01:08:44]** das kommt auf der übersten Folie,

**[01:08:45]** also zwe später. Ja, genau. Können wir

**[01:08:47]** direkt zurückstellen, aber ist eine gute

**[01:08:49]** Frage, ne? Aber ja, hab wie gesagt 10

**[01:08:51]** Bits wäre z.B. 2 hoch 10, also 1024,

**[01:08:54]** etwas mehr als 1000, ne? Das führt

**[01:08:56]** tatsächlich zu Verwirrungen. Äh, eine

**[01:08:58]** wichtige Zahl ist 8 für Bits. Das nennen

**[01:09:01]** wir ein Bitte, ne? Also ein Bitte

**[01:09:04]** besteht aus 8 Bits, also 2 hoch 8 2 256

**[01:09:07]** Möglichkeiten. Äh, so viele Varianten

**[01:09:10]** gibt es, also so viele Zustände kann ein

**[01:09:12]** Bite annehmen, ne?

**[01:09:15]** Das Bit hat sich quasi historisch mal so

**[01:09:16]** als wichtige Größe etabliert. Es ist

**[01:09:18]** auch eine zweierpotenz.

**[01:09:20]** Es hätte auch mal 4 8 oder 16 oder was

**[01:09:22]** anderes werden können, aber es gab dann

**[01:09:25]** eine Zeit lang eben viele Computer, die

**[01:09:26]** immer so acht Bits auf einmal

**[01:09:27]** verarbeitet haben. Das war wie gesagt

**[01:09:30]** für die Techniker eine handliche Größe.

**[01:09:32]** Die gibt's auch heute noch. Die meisten

**[01:09:33]** so sehr kleine einfache Computer mit so

**[01:09:36]** einem 8 Bit Controller. Und deswegen

**[01:09:38]** zählen wir bis heute in Bites auch wenn

**[01:09:40]** Computer viel viel breiter sind, wie wir

**[01:09:42]** sagen, ne? viel größere Datenmengen

**[01:09:43]** gleichzeitig lesen können. Ja, sagt

**[01:09:46]** 2024, weil das ja das System, also wer

**[01:09:50]** warum werden dann Sachen trotzdem auf

**[01:09:52]** Pausen gerechnet? Also,

**[01:09:54]** wenn sie das noch 2 Minuten in Geduld

**[01:09:56]** sich üben könnten. [gelächter]

**[01:09:58]** Genau. Ich habe ja schon gesagt, eine

**[01:09:59]** wichtige Frage. Ich habe nur noch eine

**[01:10:01]** Folie dazwischen.

**[01:10:03]** Wie groß denn so ein Bett ist? Ich habe

**[01:10:04]** vorhin schon angedeutet, die digitale

**[01:10:06]** Revolution kam eben ne durch diese Idee

**[01:10:09]** Algorithmen. Das andere ist diese

**[01:10:12]** Miniaturisierung, so dass ich kann es

**[01:10:14]** digital, also elektronisch abbilden.

**[01:10:16]** Transistor war eine wahnsinnig wichtige

**[01:10:18]** Erfindung auf dem Weg dahin, ne? Und

**[01:10:21]** dann konnte ich es immer weiter, ne,

**[01:10:22]** diese integrierten Schaltkreise, die

**[01:10:23]** Speicherbausteine immer kleiner machen.

**[01:10:26]** Also jetzt nicht ich als Person, ne,

**[01:10:27]** aber wir als Community zusammen.

**[01:10:29]** Informatiker, Physiker, Ingenieure,

**[01:10:31]** Mathematiker. Also, das war wirklich

**[01:10:33]** Teamwork. In der Forschung sehen Sie,

**[01:10:36]** geht das so klein, dass wir inzwischen

**[01:10:38]** ja so eine Handvoll Atome oder so ein

**[01:10:39]** paar tausend Elektronen ähm bei einigen

**[01:10:42]** Atomen reicht sogar ein einzelnes Atom.

**[01:10:44]** Kann ich zwei Zustände unterscheiden,

**[01:10:46]** könnte ich also ein Bit speichern. Das

**[01:10:48]** ist aber jetzt wirklich forschungsnah.

**[01:10:49]** Also, das kann man nicht so leicht

**[01:10:51]** adressieren. Da müsste man dieses Atom

**[01:10:53]** einzeln irgendwie ansteuern mit dem

**[01:10:55]** Rasterelektronenmikroskop.

**[01:10:57]** Das kann man also nicht kommerziell oder

**[01:10:59]** irgendwie praktisch nutzen, aber dann

**[01:11:01]** merken Sie mal, wie klein das ist. In

**[01:11:03]** gewisser Weise ist die Natur da so ein

**[01:11:05]** bisschen der Benchmark, weil die hat das

**[01:11:07]** auch geschafft, ne? Also dort gibt es

**[01:11:09]** vier Ainosäuren, ne? Sie wissen unsere

**[01:11:11]** genetische Information, es bringt in

**[01:11:13]** jeder Zelle drin und ist so ein Doppel

**[01:11:15]** Helix mit vier Aminosäuren als als

**[01:11:18]** Buchstaben quasi, ne?

**[01:11:20]** Vier heißt natürlich 2 x 2, also zwei

**[01:11:22]** Bits pro Aminosäure, pro Basenpaar und

**[01:11:26]** äh das ist so eine so ein Gewicht von

**[01:11:28]** etwa sechs, sieben Eisenatomen, ne? Ist

**[01:11:31]** also auch noch super super klein und da

**[01:11:33]** natürlich bemerkenswert, weil das sogar

**[01:11:35]** selbstreplizierend ist und äh ja, das

**[01:11:37]** ist eben das Geheimnis des Lebens, ne?

**[01:11:40]** Ähm und Computer können ungefähr in

**[01:11:42]** dieser Größenordnung aber jetzt auch

**[01:11:44]** schon Daten speichern. Also auf extrem

**[01:11:46]** kleinen Raum kann man sich nicht

**[01:11:48]** vorstellen. Hat doch keine äußere Form,

**[01:11:51]** keine Farbe oder so. Also ist teilweise

**[01:11:53]** kleiner als Lichtwellen, ne?

**[01:11:57]** Gut, sie hatten es schon angesprochen,

**[01:11:59]** da gibt's ja so ein paar Effekte, was

**[01:12:01]** diese 1000 angeht, ne? Also zunächst mal

**[01:12:05]** nicht Daten und Informationen

**[01:12:06]** verwechseln, ne? Wir sprechen jetzt

**[01:12:09]** erstmal nur von Daten. Was die Daten

**[01:12:12]** bedeuten, das könnte dann den Bereich

**[01:12:14]** Information betreffen. Ich z.B. sage,

**[01:12:16]** null heißt männlich, eins heißt weiblich

**[01:12:17]** oder irgendwie so. Bei irgendeiner

**[01:12:18]** Codierung, ne, oder ähm Tag und

**[01:12:21]** Nachtzeit oder irgendwie so, ne? Aber

**[01:12:24]** das sehen Sie im Bit ja nicht an. Bit

**[01:12:25]** ist dann einfach 0 oder 1, ne? Also,

**[01:12:27]** deswegen im Zweifel gehen wir erstmal

**[01:12:28]** nur von Daten aus und äh

**[01:12:32]** es sind viele Daten, also 2 hoch8 2=

**[01:12:35]** 256, also ein Bitte kann 256 Zustände

**[01:12:38]** annehmen. Heute haben wir es aber mit

**[01:12:41]** Millionen, mit Milliarden und noch mit

**[01:12:43]** größeren Zahlen von Bites zu tun, wenn

**[01:12:45]** wir Daten speichern oder auch

**[01:12:47]** verarbeiten.

**[01:12:49]** Dafür brauchen wir also Bezeichnungen

**[01:12:51]** und in den mal sagen ungefähr 70er

**[01:12:55]** Jahren ist das eben aufgekommen dann

**[01:12:58]** sehr stark dann 80er auch noch mit der

**[01:13:00]** Homecomputerzeit,

**[01:13:01]** dass man eben solche 8 Bit Rechner hatte

**[01:13:03]** und die hatten dann vielleicht sowas wie

**[01:13:05]** 1 KB RAM Arbeitsspeicher. Die Begriffe

**[01:13:08]** werden noch mal genauer erklärt in einer

**[01:13:10]** weiteren Vorlesung, aber ich denke

**[01:13:11]** Arbeitsspeicher können die meisten sich

**[01:13:13]** auch was drunter vorstellen. Und dann

**[01:13:16]** hat man eben gesagt, na ja, das ist 1024

**[01:13:20]** Bites, das nennen wir jetzt einfach ein

**[01:13:21]** Kilobyte, weil 1000 und 1024 ist nah

**[01:13:25]** beieinander. Was sollen wir da ein

**[01:13:26]** anderes Wort für verwenden? Jeder weiß

**[01:13:28]** ja, was gemeint ist mit Kilobyte 1024,

**[01:13:31]** ne? Ähm, das war nicht unbedingt eine

**[01:13:33]** gute Entscheidung, aber also aus

**[01:13:35]** heutiger Sicht war es eine sehr

**[01:13:36]** schlechte Entscheidung. Aber was willst

**[01:13:38]** du machen, ne? Also es äh in jeder

**[01:13:41]** Wissenschaft, in jeder Gruppe bilden

**[01:13:43]** sich eben auch solche äh Begriffe dann

**[01:13:45]** heraus und werden adoptiert, ne? Und es

**[01:13:48]** ist rasant weitergewachsen. Dafür sorgt

**[01:13:50]** auch das sogenannte Morsche Gesetz, was

**[01:13:52]** wir uns auch in der nächsten Übung dann

**[01:13:53]** mal anschauen, ne? Ähm Megabyte, ne?

**[01:13:56]** Also ungefähr 1 Million, tatsächlich

**[01:13:58]** sind es 2 hoch 20 BES und da sehen Sie

**[01:14:01]** die Abweichung ist ein bisschen größer,

**[01:14:03]** ne? schon fast 5% ist es mehr als 1

**[01:14:06]** Million, aber dann passt der Begriff

**[01:14:09]** Megabyte vielleicht noch und so weiter.

**[01:14:10]** Gigabyte, also diese diese Präfe, die

**[01:14:13]** kennt man ja aus der Physik, ne? Also da

**[01:14:15]** gibt's ja auch Megawatt und Gigajoule

**[01:14:18]** und Kilometer oder so, ne? Das sind also

**[01:14:21]** hier die gleichen ist einfach 1000ender

**[01:14:23]** Potenzen

**[01:14:24]** und ja, dementsprechend gibt's Gigabyte,

**[01:14:27]** ne? Das sind 2,30 Bytes, da haben wir

**[01:14:29]** schon über 7% Abweichung, ne? und so

**[01:14:32]** weiter. Terabyte, Petabyte, Exabyte.

**[01:14:34]** Wenn wir so ganze Rechenzentren

**[01:14:36]** irgendwie angeben, was die so speichern,

**[01:14:38]** dann brauchen wir solche äh Präfixe.

**[01:14:42]** In der gesprochenen Sprache gibt's auch

**[01:14:44]** nur diese, die sind aber höchst

**[01:14:46]** gefährlich. Ähm, das wissen Sie jetzt,

**[01:14:48]** also das Beispiel kennen die meisten

**[01:14:49]** wahrscheinlich nicht. Ähm, als ich

**[01:14:51]** Student war, dann haben wir, da gab's

**[01:14:53]** noch keine USB-Sticks, ne, die waren

**[01:14:55]** sozusagen noch nicht erfunden. Und dann

**[01:14:57]** haben wir Disketten getauscht, ne, und

**[01:14:59]** dann war die Handelsgröße war 1,44 MB

**[01:15:02]** Diskette. Das ist aber eigentlich schon

**[01:15:04]** falsch, ne? Weil das sind genau genommen

**[01:15:05]** waren es 2 x 720 KB, ne? Das ist nicht

**[01:15:09]** dasselbe wie 1,44 x 2 hoch 20. Da war

**[01:15:12]** schon wieder so eine Art Rundungsfehler

**[01:15:13]** drin und das konnte einen schon manchmal

**[01:15:16]** übel erwischen, weil man dann irgendwie

**[01:15:18]** dachte, oh, jetzt ist doch der Speicher

**[01:15:19]** voll, ich habe es doch vorher

**[01:15:20]** ausgerechnet, ne? Also, wir merken, äh

**[01:15:23]** solche vereinfachten Bezeichnungen

**[01:15:25]** können eben unklar werden und das nutzen

**[01:15:27]** sogar Hersteller aus, nicht beim

**[01:15:29]** Arbeitsspeicher. Das ist immer eine

**[01:15:30]** Zweierpotenz, kann man sagen, wüsste ich

**[01:15:32]** jetzt keine sinnvolle Ausnahme, aber

**[01:15:34]** wenn Sie eine Festplatteche kaufen oder

**[01:15:36]** so, ne, da kann der Hersteller so ein

**[01:15:38]** bisschen weniger geben und dann sagen,

**[01:15:39]** na ja, aber mit der Zehner Potenz

**[01:15:41]** reicht's noch, ne? Ähm und sie können

**[01:15:43]** nicht mal verklagen, weil so ist es

**[01:15:44]** normiert. Mega heißt Millionen, ne?

**[01:15:47]** Also, da wird ihr Anwalt ihnen sagen,

**[01:15:49]** keine Chance, wenn du eine Million

**[01:15:51]** kaufst und eine Million kriegst, kannst

**[01:15:52]** du nicht sagen, ich wollte mehr haben,

**[01:15:54]** nur weil das üblich ist, ne?

**[01:15:57]** Das reicht dann also nicht. Ja, aber

**[01:15:59]** natürlich gibt's auch dafür eine Lösung.

**[01:16:03]** Es wurde ein Standard geschaffen, der

**[01:16:05]** wirklich Präfixbezeichnungen

**[01:16:07]** ähm festlegt, die sich allein auf

**[01:16:10]** zweierpotenzen beziehen. In der

**[01:16:13]** gesprochenen Sprache hat er sich kaum

**[01:16:15]** durchgesetzt, ne? äh geschrieben schon

**[01:16:17]** eher, insbesondere für Spezifikationen,

**[01:16:19]** weil da können Sie sowas wie eine

**[01:16:21]** Diskussion nicht gebrauchen, ne? Wenn

**[01:16:23]** Sie sagen, ich habe hier ein System, das

**[01:16:24]** muss exakt so aussehen, weil ich das

**[01:16:26]** vielleicht beschaffe oder weil ich die

**[01:16:28]** Architektur festlegen möchte, äh da

**[01:16:30]** wollen sie keine Unklarheiten haben, da

**[01:16:32]** wäre das nicht akzeptabel. Und ähm der

**[01:16:36]** Trick ist auch ganz einfach. Also keine

**[01:16:37]** Sorge, sie müssen jetzt hier irgendwie

**[01:16:38]** nicht zehn Vokabeln lernen, sie müssen

**[01:16:40]** das wissen, aber es ist so einfach. Die

**[01:16:43]** zweite Silber wird durch ein B ersetzt.

**[01:16:46]** Also statt Kilobyte, was meistens 1024

**[01:16:50]** bedeutet, aber physikalisch eigent nur

**[01:16:51]** 1000 Bytes sind, ne? Also die Vorsilbe

**[01:16:54]** physikalisch gelesen. Statt Kilobyte

**[01:16:56]** sagen sie Kibbyte, statt Megabyte sagen

**[01:16:59]** sie Mebyte, statt Gigabyte sagen sie

**[01:17:02]** Giby das klingt wirklich bisschen

**[01:17:04]** komisch, ne? Aber wenn man das einmal so

**[01:17:07]** durchsagt oder so, ne? Also, was wäre

**[01:17:10]** das sagen? Kibi, MEBI, Gibi, Tebi, PBI,

**[01:17:12]** XBI, da hat man es auch geschafft und

**[01:17:14]** dann sind sie schon bei 260. Sie

**[01:17:16]** brauchen das auch nicht für Bruchteile,

**[01:17:18]** also das ist wirklich nur für große

**[01:17:20]** Zahlen größer als eins wird das äh

**[01:17:23]** tatsächlich verwendet. Aber wenn Sie

**[01:17:25]** jetzt eben sowas kaufen wie was ich

**[01:17:27]** Rechenzentrumscen oder eine externe

**[01:17:29]** Festplatte, was ich sagen hätte jetzt

**[01:17:31]** hier gern 10 TB, ne, das ist am Nieder

**[01:17:33]** rein wahrscheinlich schon Data Center,

**[01:17:35]** ne? Also sagen Sie exakt, ich hätte

**[01:17:37]** gerne 10 TB und machen das eben

**[01:17:39]** schriftlich.

**[01:17:40]** Und dann ist er drin, ne, ihr

**[01:17:42]** Vertragspartner. Wenn er dann zu wenig

**[01:17:44]** liefert, dann können Sie auch den

**[01:17:46]** Vertrag angreifen, wandeln, was auch

**[01:17:47]** immer Schadenersatz von ihm verlangen.

**[01:17:51]** Ähm, die Betriebssysteme verhalten sich

**[01:17:53]** da so ein bisschen unterschiedlich, ne?

**[01:17:55]** Wenn sie z.B. so eine Liste von Dateien

**[01:17:56]** sich anzeigen, muss ja sozusagen auch

**[01:17:59]** eine Entscheidung getroffen werden, wenn

**[01:18:00]** da steht irgendwie weiß ich 7,3 MB. Ist

**[01:18:04]** das jetzt 7,3 x 10 hoch 6 oder ist 7,3 x

**[01:18:08]** 2 hoch 20? Ne, wie gesagt, sind so knapp

**[01:18:11]** 5% Unterschied. Das kann schon mal eine

**[01:18:12]** Rolle spielen, ne? Und das kann man dann

**[01:18:15]** hier und da einstellen. Also bei Linux

**[01:18:18]** auf der Kommandozeile gibt's sozusagen

**[01:18:20]** im Befehl die Möglichkeit sich so oder

**[01:18:21]** so anzeigen zu lassen. Ansonsten wie das

**[01:18:24]** im Alltag so unterstützt wird, steht da

**[01:18:26]** der Folie rechts, macht's der Apple mal

**[01:18:27]** wieder anders als der Windows PC oder

**[01:18:29]** so. Ähm, benutzt wird es aber

**[01:18:32]** tatsächlich, ich weiß, einige gucken so,

**[01:18:34]** als ob ich ih irgendwas beibringe, was

**[01:18:36]** wie so ein Running G aussieht, aber

**[01:18:38]** nein, diese diese Präferd

**[01:18:41]** eins meiner Lieblingsbeispiele. Wenn Sie

**[01:18:43]** z.B. auf Pirate Bay nach einer Datei

**[01:18:45]** suchen, ne, habe ich jetzt hier mal

**[01:18:47]** gemacht. Ich suche einfach nach Computer

**[01:18:48]** Science auf Pirate Bay, so eine Art

**[01:18:50]** Informationsdienst. Früher hat man

**[01:18:52]** gesagt Online Videorecorder, ist alles

**[01:18:54]** super illegal, ne? Also, don't do that

**[01:18:56]** at home. Spästens s runterladen, ne?

**[01:18:59]** Aber worauf ich hinaus wollte, ist er

**[01:19:01]** zeigt dann an, was er gefunden hat, ne?

**[01:19:03]** Das Datum hochgeladen am und dann sehen

**[01:19:06]** Sie z.B. die vorletzte Zeile gucke ich

**[01:19:08]** gerade hin. Größe 24.62

**[01:19:12]** MIB. Also erstmal Punkt ist das, was die

**[01:19:14]** Amerikaner als Komma ansehen, ne? Das

**[01:19:16]** ist halt so. Aber es auch sozusagen in

**[01:19:18]** der Wissenschaft ist der Punkt dann auch

**[01:19:19]** der Standard. Man muss sich ja dann

**[01:19:20]** einigen, ne? Da ist Deutschland und

**[01:19:22]** wenige andere Länder quasi die Ausnahme.

**[01:19:25]** Ähm, also 24,62

**[01:19:27]** MB sind das wirklich. Dieses kleine Ist

**[01:19:30]** hat dort wirklich eine Bedeutung, ob da

**[01:19:33]** MB steht oder MIB, das ist die

**[01:19:35]** entscheidende äh Information, ne? Also,

**[01:19:38]** das sind jetzt wirklich mal 2 hoch 20

**[01:19:41]** Bites, ne? Wenn Sie es mal ganz genau

**[01:19:44]** wissen möchten. Genau. Wie gesagt, gibt

**[01:19:46]** auch oben eine Tür, dann ist es nicht

**[01:19:47]** ganz so laut. Und äh ja, jetzt gibt's

**[01:19:51]** eben keine Rechenfehler, wenn sie

**[01:19:52]** irgendwas runterladen sind. Maybibite

**[01:19:54]** irgendwo gab's auch Kibi, Gibi gibt's

**[01:19:56]** noch, ne, in der vierten Zeile. Sehr

**[01:19:59]** große Datei und das dann wirklich mal 2

**[01:20:02]** hoch 30 Bites, ne?

**[01:20:05]** Das werden mit der Übung auch noch mal

**[01:20:06]** vertiefen, aber diese Unterscheidung,

**[01:20:09]** wenn einer sie kennen muss, dann

**[01:20:10]** natürlich die Informatiker, habe ich ihn

**[01:20:13]** heute schon beigebracht.

**[01:20:15]** Das sind also diese Breifche. Sie sehen

**[01:20:17]** es also rechts noch mal. Ich hat ja

**[01:20:18]** schon mal gesagt, ne? Also statt 2 eben

**[01:20:21]** Kibi und dann MEBI, Gibi, TB, PBI, XBCB,

**[01:20:23]** Yobi Bites. W 2 80 Bites. Habe ich jetzt

**[01:20:26]** auch noch nicht wirklich praktisch

**[01:20:28]** verwendet. Mit Yobi Bites kann man

**[01:20:29]** wahrscheinlich das ganze Internet

**[01:20:30]** irgendwie abschätzen oder so, ne? Ähm,

**[01:20:34]** in der Physik äh gibt's die auch noch

**[01:20:36]** für Bruchtteile, wissen Sie, es gibt ja

**[01:20:38]** Millimeter oder Nanosekunde oder

**[01:20:41]** Mikrogramm oder sowas, ne? Ähm, das

**[01:20:44]** brauchen sie zum Glück aber nicht. Da

**[01:20:46]** wüsste ich jetzt auch nicht unbedingt,

**[01:20:47]** wie man da diese Bisilbe da einpflegt,

**[01:20:49]** ne? Sieht die Norm aber auch nicht vor,

**[01:20:52]** ne? Und äh es die Anwendung ist auch

**[01:20:54]** total selten, dass jetzt wirklich sagen,

**[01:20:56]** also bei Information macht das

**[01:20:57]** vielleicht noch Sinn, bei Daten weniger,

**[01:20:59]** aber dass sie sagen, ich habe hier eine

**[01:21:00]** Übertragung, da gibt's irgendwie ein

**[01:21:03]** Mikrobit pro Sekunde, ne? Kommt da nur

**[01:21:06]** Information drüber, ist total gestört

**[01:21:08]** oder so.

**[01:21:10]** Die Analogie wäre vielleicht kennen Sie

**[01:21:11]** das also nicht falsch verstehen, aber

**[01:21:14]** wenn unser Bundeskanzler auf Fragen der

**[01:21:15]** Presse antwortet, kann es sein, er fängt

**[01:21:17]** an zu sprechen und redet sehr gesetztem

**[01:21:20]** Ton und nach einer Minute hat er noch

**[01:21:21]** nicht wirklich viele Informationen

**[01:21:24]** herausgegeben. Also ist sehr bedächtig,

**[01:21:26]** ist in seinem Job vielleicht auch okay,

**[01:21:27]** ne? Also muss aufpassen, dass man sagt,

**[01:21:29]** sonst hat man Krieg angefangen oder so,

**[01:21:30]** ne? Also ganz vorsichtig antworten,

**[01:21:33]** Informationen dabei eher zurückhalten,

**[01:21:35]** ne? Dann haben sie vielleicht sowas wie

**[01:21:36]** irgendwie ein Zehntel Bit pro Sekunde

**[01:21:38]** oder so, ne? Also, wenn ein Mensch jetzt

**[01:21:41]** so bedächtig spricht. Ja. [schnauben] Äh

**[01:21:43]** ansonsten braucht man das aber nicht.

**[01:21:45]** Also für die Datenmenge kommt das quasi

**[01:21:46]** nicht vor. Ja,

**[01:21:50]** was kann ich mit Bit sonst machen? Jetzt

**[01:21:52]** haben sie erstmal so hochgezogen, was

**[01:21:54]** die schiere Menge angeht. Wir wollen ja

**[01:21:56]** auch irgendwas speichern, ne? Und

**[01:21:58]** natürlich haben sie alle Beispiele für

**[01:21:59]** Dateien. Ich meine, man spielt ja nicht

**[01:22:01]** Informatik, wenn man nicht weiß, was ein

**[01:22:03]** Computer so ungefähr macht, ne? Äh, wir

**[01:22:05]** fangen erstmal kleine an. Zahlen, ne?

**[01:22:08]** Die meisten Algorithmen beruhen auf

**[01:22:10]** Zahlen. Auch die Dateien bestehen

**[01:22:12]** wesentlichen aus Zahlen, ne? Da gibt's

**[01:22:14]** natürlich dann so Codierungen wie Zahlen

**[01:22:16]** zu Buchstaben, wie Unicode, was Sie

**[01:22:18]** schon kennengelernt haben bei der

**[01:22:19]** Einschreibung, ne? Und acht Bits

**[01:22:23]** hintereinander kann ich eben auch als

**[01:22:24]** achtstellige binäre Zahl ansehen. Das

**[01:22:28]** ist wahrscheinlich etwas, was die

**[01:22:29]** meisten von ihn in der Schule auch

**[01:22:31]** kennengelernt haben oder wo auch immer,

**[01:22:34]** weil sie sich mal dafür interessiert

**[01:22:35]** haben, ne? Deswegen habe ich hier noch

**[01:22:36]** mal ein Kurzform, ne? Ganz rechts ist

**[01:22:39]** die Wertigkeit am kleinsten. S mal zwei

**[01:22:41]** hoch, also Basis hochposition ganz

**[01:22:43]** rechts ist Position 0, ne? dann Position

**[01:22:46]** 1 und so weiter. Das heißt, dieses

**[01:22:48]** Bitmuster 001010

**[01:22:52]** kann ich als binäre Zahl interpretieren.

**[01:22:55]** Muss es nicht sein, ne? Also ja,

**[01:22:57]** Interpretation ist was anderes. Ist die

**[01:22:59]** Information dann gemeint, aber ich kann

**[01:23:01]** es als binäre Zahl interpretieren.

**[01:23:04]** Dann ist überall dort, wo eine ein ist,

**[01:23:06]** ist die entsprechende Zweierpotenz

**[01:23:07]** aufzuadieren und dann kommt 42 raus.

**[01:23:11]** Dafür gibt's auch eine mathematische

**[01:23:13]** Schreibweise. Machen wir heute in der

**[01:23:14]** ersten Übung, ne? Also, ich sag jetzt

**[01:23:16]** mal ganz kurz 10 10 zur Basis 2. Das

**[01:23:19]** darf ich eigentlich nicht sagen. Also,

**[01:23:21]** es tut mir fast selber so ein bisschen

**[01:23:22]** weh. Irgendein Matthelehrer dreht sich

**[01:23:23]** gerade im Grab um, weil das Wort 10

**[01:23:26]** bezieht sich auf Zehner System, ne? Also

**[01:23:28]** deswegen sagt man das eigentlich nicht

**[01:23:30]** so. Aber andererseits morphologisch ist

**[01:23:31]** es ja klar, ne? 10 100 10 zur Basis 2 =

**[01:23:36]** 42 zu Basis 10. Und das ist wirklich

**[01:23:39]** eine Gleichung. Also auf beiden Seiten

**[01:23:40]** steht dieselbe Zahl, diese natürliche

**[01:23:42]** Zahl 42. Sie hat nur verschiedene

**[01:23:45]** Darstellungen. Im Computer wird sie

**[01:23:47]** übrigens fast nie dezimal dargestellt.

**[01:23:50]** Das macht man eigentlich nur für

**[01:23:51]** Ausgaben und Eingaben für den Menschen.

**[01:23:54]** Ansonsten arbeitet der Computer intern

**[01:23:57]** vereinfacht gesagt nie mit dezimalen

**[01:23:59]** Ziffern, ne? Es gibt Ausnahmen, also im

**[01:24:02]** Banking Algorithmen z.B. Aber generell

**[01:24:04]** ist es eben so.

**[01:24:07]** Was kann ich nur mit solchen Bites

**[01:24:09]** machen? Abschließend für heute? Ich kann

**[01:24:10]** damit rechnen. Und das, was Sie hier

**[01:24:13]** sehen, das ist sozusagen noch mal äh

**[01:24:16]** diese Grundidee der Digitalisierung, ne?

**[01:24:20]** Äh ich kann einfache Algorithmen

**[01:24:22]** elektronisch abbilden. Jetzt haben sie

**[01:24:24]** nicht alle Elektronikhintergründe, ne?

**[01:24:26]** hat vielleicht mal was gelernt in

**[01:24:27]** Sachkunde oder andere haben vielleicht

**[01:24:29]** ein Lötkolben und können sogar ein

**[01:24:32]** Transistor irgendwo dran löten. Aber was

**[01:24:34]** sie eigentlich nur wissen müssen, ist

**[01:24:36]** eine solche Operation, wie sie hier

**[01:24:37]** steht, die kann ich sozusagen mit

**[01:24:40]** Klingeldraht und Transistor und dann

**[01:24:41]** später im integrierten Schaltkreis

**[01:24:44]** tatsächlich ja technisch, physikalisch,

**[01:24:48]** elektrotechnisch eben auch äh

**[01:24:51]** implementieren, ne? Was wir hier sehen,

**[01:24:53]** ist das inkrementieren. Inkrementieren

**[01:24:55]** ist ein schönes wissenschaftliches Wort.

**[01:24:57]** Das bedeutet + 1 rechnen, ne? Also

**[01:24:59]** manchmal gibt's so schöne Wörter. Genau.

**[01:25:02]** Also da oben wieder 10 10 jetzt + 1, ne?

**[01:25:06]** Und es funktioniert so, wenn ich wenn

**[01:25:09]** ich inkrere, muss das Bit, was ganz

**[01:25:11]** rechts ist, von 0 zu 1 werden. Fertig.

**[01:25:15]** Wenn da keine null ist, dann ist da eine

**[01:25:17]** 1. Mehr Möglichkeiten gibt's nicht. Dann

**[01:25:19]** mache ich aus dieser einzel eine Null

**[01:25:21]** und wiederhole das ganze eins weiter

**[01:25:23]** links. Wenn ich da eine Null finde,

**[01:25:25]** mache ich zu eins und bin fertig. Wenn

**[01:25:27]** nicht, ne, wieder eins weiter nach

**[01:25:29]** links, ne? Und so einfaches

**[01:25:30]** Inkrementieren. Und dann sind jetzt ähm

**[01:25:33]** die letzten drei Ziffern. Können wir uns

**[01:25:34]** mal angucken. 010. Danach habe ich 011,

**[01:25:37]** dann plötzlich 100 ist das nämlich

**[01:25:40]** passiert. Er hat Einsen gefunden, musste

**[01:25:42]** weiter nach links. Nehmen auch einen

**[01:25:44]** Übertrag, ne? dann wieder 101 und so

**[01:25:47]** weiter. Das geht also rein elektronisch.

**[01:25:50]** Deswegen können Computer extrem gut,

**[01:25:53]** extrem schnell, vor allem tatsächlich

**[01:25:55]** Milliardenfach pro Sekunde, ne? Da haben

**[01:25:57]** wir z.B. diese äh äh Gigaherz, ne, für

**[01:26:02]** die Frequenzen von von CPUs, ne? Das

**[01:26:05]** heißt dann Milliarden von Takten pro

**[01:26:07]** Sekunde. So schnell können Computer also

**[01:26:09]** zählen.

**[01:26:11]** Was passiert allerdings, wenn man zu

**[01:26:12]** weit zählt? Ich habe ja gesagt, ein Bit

**[01:26:14]** hat 256 Zustände. Ich kann ja also

**[01:26:17]** nicht, ne, jede natürliche Zahl äh

**[01:26:19]** erreichen. Irgendwann bin ich da, ne,

**[01:26:22]** was jetzt hier in der zweiten Zeile ist,

**[01:26:23]** ich habe nur noch Einsen, ne? Und das

**[01:26:26]** ist in dieser Interpretation die größte

**[01:26:29]** achtstellige binäre Zahl. Man könnte

**[01:26:32]** sagen, die 255 ist der größte Wert eines

**[01:26:35]** Bites. Aber Kontext ist wichtig. Könnte

**[01:26:38]** auch sein, ich will auch negative Zahlen

**[01:26:39]** abbilden, ne? Dann ist es z.B. die 127

**[01:26:42]** als größtes Bit, ne? Aber jetzt hier in

**[01:26:44]** der Darstellung ist es eben die 255.

**[01:26:47]** Ich kann aber weiter inkrementieren, ne?

**[01:26:49]** Man ist ja experimentierfreudig

**[01:26:53]** und sagt, warum nicht trotzdem mal

**[01:26:54]** weiter inkrementieren? Was passiert denn

**[01:26:55]** jetzt, ne, wenn das Ganze auch

**[01:26:57]** elektronisch umgesetzt ist? So, so wird

**[01:27:00]** das gemacht in einer CPU, ne? Also im

**[01:27:02]** Kern ihres Rechners. Dann wird er

**[01:27:04]** trotzdem addieren mit dieser Schaltung.

**[01:27:06]** Dann werden alle diese Bits zu null und

**[01:27:09]** der Übertrag bleibt, ne? Er bräuchte

**[01:27:11]** jetzt eigentlich, ne, der Rechner, er

**[01:27:13]** bräuchte ein neuntes Bit ganz links, wo

**[01:27:15]** so eine ein rein muss, weil ne, 1 mit 8

**[01:27:18]** Nullen, das wäre tatsächlich 256, ne?

**[01:27:21]** Also die nächste Zahl, wenn ich 255

**[01:27:24]** inkrichern.

**[01:27:28]** Das heißt, im Bite wird hier in aller

**[01:27:29]** Regel einfach die Null stehen bleiben.

**[01:27:31]** Er macht sich irgendwo so eine Art

**[01:27:33]** Notiz, dafür gibt es sogenannte

**[01:27:34]** Flagregister, Achtungsgaben Überlauf.

**[01:27:37]** Ansonsten wird ein Computer aber nicht

**[01:27:39]** unruhig und dann ist es eben null. Das

**[01:27:42]** heißt, wenn Sie mit beites rechnen, gilt

**[01:27:43]** es 255 + 1 = 0. Mathematisch natürlich

**[01:27:48]** unsinnig, ne? Aber das ist was hier

**[01:27:50]** technisch passiert. Und äh wenn sowas

**[01:27:53]** passiert, müssen Sie natürlich als

**[01:27:55]** Systemarchitekt, als Programmiererin,

**[01:27:57]** was auch immer, welche Rolle Sie da

**[01:27:58]** einnehmen, müssen Sie das natürlich

**[01:28:00]** wissen und berücksichtigen, ne? Also

**[01:28:02]** entweder verhindern, dass es passiert

**[01:28:04]** oder eben für ein Setting sorgen, dass

**[01:28:07]** wenn es passiert danach genau das

**[01:28:09]** rauskommt, was sie wollten.

**[01:28:11]** Statt um eins erhöhen kann ich auch

**[01:28:13]** direkt zwei Zahlen addieren. Hat er

**[01:28:15]** schon erwähnt, in der Grundschule haben

**[01:28:16]** sie die ersten Algorithmen ihres Lebens

**[01:28:18]** gelernt und die werden sie jetzt die

**[01:28:21]** nächsten Wochen wieder auspacken, ne?

**[01:28:22]** Die funktionieren übrigens genauso, egal

**[01:28:24]** ob das Zweier oder das Zehner System.

**[01:28:27]** Man geht von rechts nach links vor,

**[01:28:28]** schreibt die untereinander

**[01:28:30]** und dann gilt eben 0 + 1 = 1, ne? 1 + 1=

**[01:28:35]** 2. 2 binär ist aber schon 1 0. Das

**[01:28:38]** heißt, die schreiben eine 0 hin und

**[01:28:40]** haben so ein Übertrag nach links. Wir

**[01:28:42]** sagten früher in der Schule, ne? Null

**[01:28:44]** hin, eins im Sinn, ne? Und die wurde

**[01:28:46]** dann so klein dran geschrieben. Solche

**[01:28:48]** Sprüche kennen Sie vielleicht auch noch,

**[01:28:49]** ne? Dann ist 00 + die 1 im Sinn ist

**[01:28:52]** wieder 1 und so weiter. Auch das kann

**[01:28:55]** man elektronisch abbilden. Deswegen kann

**[01:28:57]** ein Computer auch das in einer

**[01:29:00]** Milliardstel Sekunde, sogar mehrfach in

**[01:29:02]** einer Milliardstelsekunde durchführen

**[01:29:04]** und kriegt dann 117 raus. Heute die

**[01:29:06]** Computer übrigens nicht nur beides,

**[01:29:08]** sondern auch viel breitere Zahlen, 64

**[01:29:10]** Bit aufwärts.

**[01:29:13]** Gut, abschließend für heute. Wie schon

**[01:29:14]** gesagt, es gibt noch andere

**[01:29:16]** Stellenwertsysteme. Statt Basis 2 kann

**[01:29:18]** ich auch Basis 16 nehmen oder Basis 8.

**[01:29:21]** Theoretisch auch beliebige Basen, aber

**[01:29:23]** Informatik ist eigentlich nur wichtig

**[01:29:25]** 2,8 und 16. Und für die Kommunikation

**[01:29:27]** mit den Menschen natürlich das

**[01:29:29]** Dezimalsystem.

**[01:29:31]** Ähm gleiches Prinzip. Ich zeig's hier

**[01:29:33]** nur mal kurz, wie gesagt, weil dafür

**[01:29:35]** sind Übungen viel besser geeignet, ne?

**[01:29:37]** Sie sehen z.B. die hexerdadezimale Zahl

**[01:29:40]** schwarz mit schwarzer Schrift A1 2D zu

**[01:29:43]** Basis 16.

**[01:29:45]** Können Sie etwas leiser sein? Ich fange

**[01:29:47]** jetzt schon an zu schreien, um Sie zu

**[01:29:48]** überschreien. Wäre sehr freundlich.

**[01:29:50]** Danke. Die das Hexerdezimale System also

**[01:29:53]** 16 Ziffern 0 bis 9, dann fehlen uns

**[01:29:56]** weitere sechs, ne? Deswegen nehmen wir

**[01:29:58]** da einfach die Buchstaben von A bis F.

**[01:30:01]** Ne, und dann kann ich so eine Zahl

**[01:30:02]** schreiben A1 2D zu Basis 16. Wenn ich

**[01:30:05]** die umrechnen will, ne, dann muss ich

**[01:30:07]** das eben wieder wissen. Basis hoch 3,

**[01:30:09]** Basis hoch 2 und so weiter. A steht für

**[01:30:12]** 10, D steht für 13. Den Rest der Ziffern

**[01:30:15]** kennen Sie. Und so komme ich dann auf

**[01:30:17]** ca. 40.000, ne? Steht da das genau

**[01:30:19]** Ergebnis 41261.

**[01:30:21]** Ja, so kann ich das also hin und her

**[01:30:24]** rechnen.

**[01:30:26]** Das werden gesagt Übung machen jetzt,

**[01:30:27]** weil wir in der allerletzten Minute

**[01:30:28]** sind. Eine Frage will ich ih noch

**[01:30:30]** stellen. Vielleicht kennen Sie es aus

**[01:30:31]** der Schule oder Sie sind gut und haben

**[01:30:34]** vielleicht eine coole Idee.

**[01:30:37]** Wie ist denn das hier? 1,1 zur Basis 2.

**[01:30:41]** Kann das einer umrechnen?

**[01:30:43]** Oder ich mach mal damit es ein bisschen

**[01:30:45]** schöner ist. Muss ja nicht immer nur

**[01:30:46]** eins. Machen wir sowas 101,1 zu Basis 2.

**[01:30:49]** Kann das jemand umrechnen ins dezimale

**[01:30:51]** System?

**[01:30:54]** Erstmal was ist 101?

**[01:30:57]** Ja. Äh, müsste f sein.

**[01:31:00]** Genau. 4 + 1= 5. Und was ist das Kma1?

**[01:31:06]** J eine Idee, wie das gehen könnte? Ja.

**[01:31:09]** Ein

**[01:31:10]** wie bitte?

**[01:31:11]** Ein meine ist 5,1

**[01:31:15]** zur Basis 10, also für das normale

**[01:31:16]** System.

**[01:31:18]** Ich kann sagen, nein, so ist es nicht.

**[01:31:20]** Die Analogie ist, sie haben zweier Poten

**[01:31:22]** links vom Komma. Sie haben auch zweier

**[01:31:24]** Potenzen rechts vom Komma, ne? Im

**[01:31:26]** normalen System ist nämlich 10 noch -1

**[01:31:29]** ein Zeh 10 noch -2 ein Hunder ne? Also

**[01:31:32]** was ist es hier? Ja,

**[01:31:35]** genau. Also ist nicht schlimm, wenn sie

**[01:31:36]** das nicht wussten, ne? Wenn die das zum

**[01:31:37]** ersten Mal jetzt durchdenken. Diese ein

**[01:31:39]** ist letztlich ein/in/HB, ne? Also die

**[01:31:41]** Zahl 5,5 schreiben Sie binär so 101,1.

**[01:31:47]** Ja, und wie wir das weiter machen mit

**[01:31:50]** größeren Zahlen, vielleicht sogar auch

**[01:31:51]** mit solchen, die periodische Dezimalche

**[01:31:54]** darstellen, wie das so funktioniert, das

**[01:31:57]** lernen Sie nächste Woche, wenn es wieder

**[01:31:59]** heißt Grundlagende Informatik und

**[01:32:00]** Computerne. Vielen Dank für heute. Wir

**[01:32:02]** sehen uns gleich in der Übung. Bis dahin

**[01:32:05]** viel Spaß in der Mensa.

