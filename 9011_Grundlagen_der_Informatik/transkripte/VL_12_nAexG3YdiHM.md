# Grundlagen der Informatik und Computernetze (VL 12): Computernetze, Schichten 1+2, Ethernet, WLAN

- **Video-ID:** `nAexG3YdiHM`
- **URL:** https://www.youtube.com/watch?v=nAexG3YdiHM&list=PLqIUu1-N8ToP3QLuDxn7EvKLoxeKfEXyU&index=12
- **Abschnitt:** Vorlesung 12
- **Sprache:** de (automatisch (ASR))

## Transkript

**[00:00]** deswegen erstmal begrüße ich alle frohes

**[00:02]** neues Jahr die Vorlesungszeit nähert

**[00:06]** sich jetzt auch dem Ende

**[00:07]** und ja das letzte Kapitel sind ja

**[00:10]** Computernetzwerke damit hatten wir ja

**[00:12]** schon begonnen vor der Weihnachtspause

**[00:14]** und heute wollen wir uns

**[00:16]** ja die wesentlichen Protokolle

**[00:18]** Technologien an der Stelle einmal

**[00:21]** anschauen und deswegen geht's auch

**[00:24]** direkt los mit dem was sie

**[00:26]** wahrscheinlich auch oft synonym

**[00:29]** verwenden würden

**[00:30]** also wenn man jetzt nicht gerade

**[00:31]** Funknetze Macht über die wir auch gleich

**[00:33]** noch sprechen sondern kabelgebundenes

**[00:35]** LAN dann ist das regelmäßig ifet ja das

**[00:39]** heißt sie haben diesen wenn man sagt ja

**[00:41]** auch Patchkabel oder Inet Kabel steckt

**[00:43]** das irgendwo rein da gibt's aktuell auch

**[00:46]** eigentlich nur so ein Stecker Standard

**[00:49]** bei Kabel wissen Sie vielleicht da

**[00:50]** gibt's irgendwie catch mit Nummer aber

**[00:52]** das wollen wir halt gar nicht so genau

**[00:54]** betrachten sie stecken sich irgendwo

**[00:56]** rein und dann haben sie Netz in der

**[00:58]** Regel hat man dann auch gleich Internet

**[00:59]** ne weil dann weitere Protokolle im

**[01:01]** Hintergrund auch funktionieren ne

**[01:03]** und das ist so ein Effekt dass sich

**[01:06]** manche Standards tatsächlich durchsetzen

**[01:09]** das

**[01:10]** das ist bei Technologien oft so

**[01:13]** wenn halt eine ganz gut ist ne und

**[01:15]** Konkurrenten dann so vielleicht ins

**[01:17]** Hintertreffen geraten dann einigt man

**[01:20]** sich unausgesprochen auf das was alle so

**[01:22]** ganz gut und als preisgünstig empfinden

**[01:24]** führt dann dazu dass die anderen fast

**[01:26]** komplett verschwinden also das ist so

**[01:28]** mit Monopolbildung gemeint allerdings

**[01:30]** haben wir jetzt hier kein kaufmännisches

**[01:32]** Monopol sondern jeder kann enet machen

**[01:34]** also jeder kann das Herstellen solche

**[01:36]** Komponenten bereitstellen es ist zwar

**[01:39]** mal entstanden proprietär ne also

**[01:41]** erfunden hier auch wieder von Xerox

**[01:43]** diesem legendären Forschungszentrum

**[01:45]** xirox Park ne wo auch ne sie wissen

**[01:48]** zwischen die Maus die grafische

**[01:50]** Benutzeroberfläche und weitere tolle

**[01:51]** Dinge erfunden wurden hier auch evet ne

**[01:54]** also von dieser Firma die tatsächlich ja

**[01:56]** mit Kopiergeräten vor allem also mit

**[01:58]** Bürotechnik ihr Geld verdient ne die

**[02:01]** haben eben auch diese

**[02:02]** Netzwerktechnologie entwickelt aber die

**[02:04]** wurde eben später auch standardisiert

**[02:06]** und von gewissen Varianten mal abgesehen

**[02:09]** ist da nichts mehr proprietär dran also

**[02:11]** wie gesagt jeder darf ifet machen wir

**[02:13]** leiden also hier nicht unbedingt unter

**[02:15]** diesem Monopol aber es gibt so ein paar

**[02:17]** Aspekte die trotzdem mit reinspielen da

**[02:19]** kommen wir auch gleich noch dazu es gibt

**[02:21]** schon recht lange ne wir benutzen es

**[02:23]** immer noch weil es weiterentwickelt

**[02:24]** wurde also ich f jetzt gleich eine ganze

**[02:26]** Familie von Technologien ja es ist Layer

**[02:30]** 1 und 2 also das heißt werden sowohl

**[02:32]** Kabeltypen ich schon gesagt gewisse

**[02:34]** Stecker ne wie diese mit diesem leichten

**[02:36]** sag wie so ein wierhaken ne sie macht so

**[02:38]** klack und dann können sie auch nicht

**[02:39]** mehr so leicht rausziehen sie müssen

**[02:40]** diesen diesen Haken dann quasi mit dem

**[02:42]** Finger erst bedienen ne also so etwas

**[02:45]** wird dort eben auch spezifiziert Kabel

**[02:48]** ob das koaxial ist ne es gibt auch Inet

**[02:50]** über Glasfaser und dann die Protokolle

**[02:55]** also sozusagen der

**[02:57]** softwareanteil des Netzwerkes

**[03:00]** wie viel Bits packen wir denn so ein

**[03:02]** Datenrahmen und wo ist die Adresse und

**[03:04]** wie sieht so eine Adresse aus und wer

**[03:07]** berechnet die Prüfsumme und welche

**[03:09]** Regeln gelten beim Datenaustausch das

**[03:11]** wird auf ler 2 dann entsprechend

**[03:13]** festgelegt und das gucken wir uns auch

**[03:15]** so ein bisschen im Detail an ja wie

**[03:17]** gesagt ursprünglich proprietär

**[03:19]** inzwischen mit sehr schnellen Datenraten

**[03:22]** also als das popularisiert wurde sowohl

**[03:24]** jetzt im kleinen Firmen als dann auch im

**[03:26]** privaten Bereich das war in der Zeit wo

**[03:28]** ich auch studierte aber so ungefähr in

**[03:30]** ihrem Alter oder in dem Alter der

**[03:32]** meisten von ihnen war ähm damals war 10

**[03:36]** MBit pro Sekunde so der Standard aber es

**[03:39]** war nicht so teuer dass man es jetzt

**[03:40]** nicht auch als Student z.B sich sich

**[03:43]** dann leisten konnte

**[03:44]** ähm so eine Hausverkabelung zu machen da

**[03:46]** vielleicht Rechner oder Drucker oder was

**[03:48]** auch immer fallserver zu Hause auch zu

**[03:50]** vernetzen ähm das wäre natürlich heute

**[03:53]** viel zu wenig äh äh damals auch dieses

**[03:56]** Antennenkabel ne das kupferkoaxialkabel

**[03:58]** was ich letzten Vorlesung schon

**[03:59]** eingeführt hatte das war eben der

**[04:02]** Standard und da konnte man mit 10 MBit

**[04:05]** tatsächlich drüber kommunizieren heute

**[04:08]** durchaus 100 Mbit ist sch das Minimum

**[04:11]** und auch 1000 sprechen wir von Gigabit

**[04:13]** ne vielleicht haben Sie auch zu Hause

**[04:14]** mal so ein Gigabit Switch gekauft also

**[04:17]** sind ja heute Geräte die man sich

**[04:19]** tatsächlich leisten kann und gehören

**[04:20]** auch den Consumerbereich also heute

**[04:22]** werden ja auch Fernseher und andere

**[04:23]** Geräte dann über solche Technologien zu

**[04:26]** Hause insbesondere verbunden und viel

**[04:29]** schnellere ne und ja letz Technologie

**[04:31]** die jetzt schon 50 Jahre alt ist ja aber

**[04:34]** äh es ist ja eine Familie ne also was

**[04:37]** sie jetzt kennen ist dann sozusagen der

**[04:39]** aktuelle Vertreter dieser Familie

**[04:42]** keiner wird mehr diese Stecker die da

**[04:44]** unten rechts auch noch abgebildet sind

**[04:46]** heute mehr verwenden außer er hat halt

**[04:48]** so einen uralten Rechner noch irgendwo

**[04:49]** der Ecke der irgendwas tut das sieht man

**[04:51]** manchmal in Firmen nicht mehr anfassen

**[04:53]** der Rechner macht das was wir wollen und

**[04:56]** dann kann man diese

**[04:57]** auch so verbinden das wollte ich auch

**[05:00]** einmal anzeichnen kann man das auch

**[05:02]** so ein bisschen mal entwickeln und zwar

**[05:05]** m da haben sie jetzt gleich so eine

**[05:08]** gewisse Herausforderung also ich führe

**[05:11]** das quasi wieder historisch ein aber das

**[05:12]** ist jetzt nicht nur weil ne um zu

**[05:14]** erzählen wie wie schön es früher war

**[05:16]** also genau gen ich heute schöner was die

**[05:19]** Netzwerktechnik angeht sondern weil man

**[05:21]** manche Begriffe und auch

**[05:25]** technologischen Kniffe da drin nur

**[05:27]** versteht wenn man mal wie es vorher war

**[05:30]** ne und

**[05:32]** einiges was vorher mal war und heute

**[05:34]** nicht benutzt wird funktioniert aber

**[05:35]** immer noch und in seltenen Fällen

**[05:37]** braucht man es dann und spätestens dann

**[05:39]** müssen Sie wissen wie es vorher war das

**[05:41]** nur als vorsichtige Motivation

**[05:44]** deswegen also wie war das jetzt in den

**[05:45]** 90ern und jetzt gleich immer dazu gesagt

**[05:48]** das würde tatsächlich auch heute noch

**[05:49]** funktionieren auch wenn es aus guten

**[05:50]** Gründen erstmal keiner so macht wir

**[05:53]** sprachen damals vor einem ifanet Strang

**[05:56]** ne und das war so ein Antennenkabel das

**[05:58]** hat man auch benutzt für ein Fernseher

**[06:00]** die Dachantenne so zeichnen wir das mal

**[06:02]** so und solche Zeichnung machen wir heute

**[06:05]** auch noch so meint aber dann kein Strang

**[06:07]** mehr aber da komme ich gleich noch drauf

**[06:08]** ne also jetzt schreibe ich hier mal

**[06:10]** wirklich drüber und also für diejenigen

**[06:14]** die jetzt ganz wenig Ahnung von

**[06:16]** Netzwerken haben oder so wie gesagt i

**[06:18]** Strang stellen sich ein langes

**[06:20]** Antennenkabel vor und wissen Sie sofort

**[06:22]** das wird heute so nicht benutzt aber es

**[06:25]** würde auch no funktionieren ne aber wir

**[06:27]** haben jetzt heute diese Twisted Pair

**[06:28]** Anschlüsse ne vorher gab's den Strang

**[06:31]** aber warum wir die haben das muss ich

**[06:32]** immer irgendwie motivieren ne und dort

**[06:35]** kannte man die Teilnehmer eben

**[06:37]** anstecken mach das jetzt hier mal durch

**[06:39]** Kästchen ne Netzwerkteilnehmer

**[06:42]** A und

**[06:45]** B und C und diejenigen die

**[06:48]** vergleichsweise viel Ahnung haben oder

**[06:50]** vielleicht schon Fachinformatiker

**[06:51]** irgendwas sind und schon ganze Wochen im

**[06:55]** im im Keller verbracht haben um Kabel zu

**[06:57]** tauschen die jetzt sich so vielleicht

**[06:59]** bisschen bisschen langweilen weil die

**[07:00]** wissen was ifanet ist oder so

**[07:02]** für diejenigen der Hinweis

**[07:04]** ne dieser Strang auch wenn man das heute

**[07:06]** so zeichnet das ist heute natürlich ein

**[07:08]** geswitchtes Netzwerk aber wir wissen

**[07:10]** jetzt erstmal no alle gar nicht was das

**[07:11]** ist Hub Bridge Switch das führen wir

**[07:13]** aber auch gleich ein ne ne und würde man

**[07:15]** dann heute auch so zeichnen eventuell

**[07:17]** aber dann eben immer davon ausgehen es

**[07:19]** ist ein geswitchtes Netzwerk für die

**[07:22]** Kommunikationsteilnehmer ist es auch

**[07:23]** quasi egal ne außer dass der

**[07:25]** Datendurchsatz heute natürlich schneller

**[07:27]** ist als noch in den 90er Jahren

**[07:29]** genau und da ist es eben so gewesen ne

**[07:33]** also es gab diese unterbrechungsstecker

**[07:36]** die kennen vielleicht einige von ihnen

**[07:37]** noch aus dem telefoniebereich ne es

**[07:40]** waren so schwarze Stecker das Kabel ging

**[07:42]** unten raus und die hatten so eine soll

**[07:44]** ich sagen so eine Art prismaform ne also

**[07:46]** die waren so hatten eine scharfe Kante

**[07:48]** in Richtung des Steckens ne und das war

**[07:51]** auch kein Zufall weil man hat das mit

**[07:53]** ein bisschen Kraft reingesteckt ne und

**[07:55]** dann wird das Signal hier auch

**[07:57]** umgeleitet das deute ich jetzt nur mal

**[07:58]** an will ich zeichnen also es geht dann

**[08:00]** quasi runter zum Teilnehmer bis zu sein

**[08:02]** Netzwerkkarte geht wieder hoch und im

**[08:04]** Strang wird es fortgeführt ne also ähm

**[08:09]** entweder man hat eben solche Komponenten

**[08:10]** die da tatsächlich wie so ein tstück

**[08:12]** Arbeiten ne und da hat das da

**[08:14]** angeschlossen oder man hatte so

**[08:15]** unterbrechungsstecker das war so eine

**[08:17]** andere ja stecktechnologie und dann

**[08:20]** wurde es auch in dem Moment wo man das

**[08:22]** reingedrückt hat kurz unterbrochen also

**[08:24]** der Name ist Programm also vielleicht

**[08:26]** nur eine zehntel Sekunde wenn man das

**[08:27]** gut gemacht hat aber da hat man wirklich

**[08:29]** ähm das unterbrochen und das ist wichtig

**[08:32]** weil links und rechts hier bei diesem

**[08:35]** Kabel sind dann

**[08:36]** Abschlusswiderstände das Signal ne wird

**[08:40]** da quasi reingefunkt ne das ist auch der

**[08:42]** Name iernet ne also das ist jetzt so

**[08:44]** eine vor vor vielen hundert Jahren oder

**[08:46]** einigen hundert Jahren ist man mal davon

**[08:49]** ausgegangen dass ja irgendeine Substanz

**[08:51]** im leeren quasi leerren Weltraum da sein

**[08:54]** muss die Lichtwellen überträgt die

**[08:57]** sozusagen schwingt und dann wird Licht

**[08:58]** übertr Fragen das würde man heute

**[09:01]** physikalisch sicher nicht mehr so sehen

**[09:03]** oder jenfalls nicht so bezeichnen so ein

**[09:06]** paar Dinge sind da auch noch ungeklärt

**[09:07]** sie wissen die die Physik macht ja auch

**[09:09]** sehr viel Grundlagenforschung ist da

**[09:10]** noch nicht ganz mit fertig ne aber

**[09:12]** erstmal würden wir heute einfach sagen

**[09:13]** das Vakuum das Licht geht einfach auch

**[09:16]** in Form von Photonen also auch in Form

**[09:18]** von Teilchen wird durch dieses Vakuum

**[09:19]** geschossen oder so das ist vielleicht

**[09:21]** heute die vereinfachte Vorstellung die

**[09:23]** hatte man damals noch nicht so man

**[09:25]** dachte eben da ist dieses geheimnisvolle

**[09:27]** er ne also eine Substanz die uns überall

**[09:30]** umgibt und da geht das Licht durch und

**[09:33]** der Begriff ist also obsolet die Funker

**[09:35]** benutzen das noch ne also die sagen sie

**[09:37]** lauschen am ter oder ähnliches ne oder

**[09:39]** was ist denn heute los am

**[09:40]** ter oder so vielleicht einer von ien

**[09:42]** Amateurfunker der findet den Begriff

**[09:44]** vielleicht gar nicht ungewöhnlich ne im

**[09:45]** englischen Ether und deswegen auch if

**[09:48]** net also sie können sich das so

**[09:51]** vorstellen deswegen auch Antennenkabel

**[09:54]** sie funken in dieses Kabel rein und alle

**[09:56]** sehen das also alle können das empfangen

**[09:59]** das Signal würde jetzt hier wenn kein

**[10:00]** Abschlusswiderstand ist dann

**[10:02]** zurücklaufen und dann würde sich das

**[10:05]** Kabel sofort selbst stören das würde

**[10:07]** nicht funktionieren also deswegen gibt's

**[10:08]** jetzt hier und hier so ein

**[10:10]** Abschlusswiderstand wenn allerdings

**[10:12]** einer sein unterbrechungsstecker nicht

**[10:14]** so richtig gut steckt ne Z daran wackelt

**[10:16]** oder den nur so halb drin hat dann sind

**[10:19]** alle an diesem Strang tot ne also

**[10:21]** gemeint offline können die nicht mehr

**[10:23]** kommunizieren also das äh da sehen sie

**[10:25]** auch schon warum es Innovation danach

**[10:27]** gab wenn das herte Teilnehmer sind muss

**[10:30]** man dann doch mit relativ vielen

**[10:32]** Störungen rechnen aber das ist erstmal

**[10:34]** so die diese Grundvorstellung und ja sie

**[10:37]** funken da rein und alle anderen können

**[10:39]** es empfangen dann braucht man durch ein

**[10:40]** Protokoll um zu erkennen wer ist denn

**[10:42]** der gemeinte Empfänger

**[10:44]** z.B und jetzt gucken wir uns mal diese

**[10:47]** Daten an da wird also spezifiziert

**[10:50]** letztlich ne wie viel Bits pro Sekunde

**[10:52]** und dann kann ich Bits auf die Leitung

**[10:54]** legen und dann wird ein Datenrahmen

**[10:56]** spezifiziert also Englisch frameet Frame

**[10:59]** Oberbegriffe alles ist so ein bisschen

**[11:01]** Paket sie sehen jetzt hier Inet Paket

**[11:03]** ist hier noch ein bisschen größer da

**[11:04]** wird noch eine präamel dazu genommen

**[11:07]** will nur sagen dass das Wort

**[11:08]** netzwerkpaket ohne

**[11:11]** weitere Spezifikation ist mehrdeutig

**[11:14]** meistens in ippaket gemeint aber jetzt

**[11:16]** in diesem Fall ist es ein ifanet Frame

**[11:19]** okay das liest man von links nach rechts

**[11:21]** und gemeint ist die Bits die halt über

**[11:22]** die Zeit übertragen werden die werden

**[11:25]** also hier erstmal beitweise

**[11:27]** zusammengefasst also werden nur

**[11:29]** Vielfache von acht Bits übertragen und

**[11:32]** zuerst also hier hexadezimal dargestellt

**[11:34]** zuerst eine Präambel 55 55 s mal ne und

**[11:39]** präampel heißt einfach so viel wie

**[11:41]** achtung Achtung jetzt kommt ein Paket

**[11:44]** also so ähnlich wie also das ist

**[11:46]** vielleicht eine ganz gute Vorstellung

**[11:48]** sind Videokonferenz Telefonkonferenz ne

**[11:50]** und wollen auf sich aufmerksam machen

**[11:52]** wollen was Wichtiges sagen wie Achtung

**[11:54]** der der Chef kommt gleich oder wir haben

**[11:56]** eine Deadline dann sagen sie vielleicht

**[11:58]** irgendwas Achtung Moment alle mal

**[12:00]** zuhören oder so ne das ist die Präambel

**[12:02]** dass ich alle synchronisieren können und

**[12:04]** auf einen Empfänger auf einen Sender

**[12:06]** lauschen können die wird abgeschlossen

**[12:08]** mit diesem SFD smart smart Frame

**[12:11]** Delimiter

**[12:13]** D5 okay dann wissen alle ich habe die D5

**[12:16]** das nächste bite ist der eigentliche

**[12:19]** Beginn eines Inet Frames und was

**[12:22]** empfangen wir da zunächst mal die

**[12:24]** Zieladresse das muss man mal festlegen

**[12:27]** das ist Teil des Standards überlegen wä

**[12:29]** vielleicht Absender nicht wichtiger

**[12:30]** gewesen nee also man hat sich als

**[12:33]** gedacht am besten ist man weiß doch

**[12:35]** sofort für wen das Paket ist weil alle

**[12:37]** anderen die dann feststellen ist nicht

**[12:39]** für mich können sich dann wieder

**[12:40]** hinlegen also netzwerkkponente kann dann

**[12:43]** wieder in den Wartestand gehen und

**[12:45]** wartet auf die nchste Präambel also so

**[12:47]** hat man sich das

**[12:49]** gedacht das macht man im Prinip auch

**[12:51]** heute noch so a anderen Grunden die Sie

**[12:53]** gleich sehen werden würde man heute oft

**[12:54]** die Präambel weglassen können aber es

**[12:57]** funktioniert noch okay dann kommt die

**[13:00]** Quell MAC Adresse also diese Adressen

**[13:02]** auch hardwareadresse genannt sie wissen

**[13:05]** Media Media access control also eine

**[13:07]** Adresse auf Layer 2 haben immer se Bytes

**[13:10]** also jetzt bei if haben sie immer se

**[13:11]** Bytes sind also

**[13:14]** eindeutig in den ersten BS wird manchmal

**[13:16]** noch der Hersteller sogar eincodiert das

**[13:18]** heißt man kann wenn man so ein Paket

**[13:19]** abfängt auch direkt sehen ah ja das war

**[13:21]** von Hersteller x zumindestens war es

**[13:24]** lange Zeit so inzwischen ist das so ein

**[13:26]** bisschen aufgeweicht auch da gibt's

**[13:28]** welche Problematiken mit mit Adressraum

**[13:30]** und politischen Entscheidungen aber so

**[13:32]** über Daum geht das meistens also dass

**[13:34]** ich direkt sehen kann was für eine Art

**[13:37]** Gerät das ist ne und ja zielmcadresse

**[13:42]** quellmcadresse danach kommt ein

**[13:44]** optionaler VLAN Tech das sollen wir

**[13:46]** heute nicht behandeln weil da bräuchte

**[13:48]** man jetzt erstmal so ein Dutzend

**[13:50]** Protokolle dazwischen bevor wir über

**[13:51]** virtuelle LAN sprechen können

**[13:54]** deswegen ist aber zum Glück auch

**[13:55]** optional denken sich einfach weg ne nur

**[13:58]** halt für die Profis die wissen jetzt

**[13:59]** vielleicht okay jetzt könnte ich noch so

**[14:01]** ein vlanch da einfügen ja dann kommt ein

**[14:04]** typfeld

**[14:05]** da sehen Sie unten Beispiele z. IP

**[14:07]** Protokoll also die Schnittstelle zu

**[14:09]** Layer 3 wird hier so ein bisschen

**[14:10]** ermöglicht dass ich auch schon sagen

**[14:12]** kann in meinem Inet Paket gibt's ja eine

**[14:15]** payload ne also die Nutzlast das was

**[14:17]** keine Metadaten sind und da drin könnt

**[14:20]** jetzt ein ippaket liegen und da drin

**[14:22]** dann TCP und das wäre das übliche für

**[14:24]** Internet ne muss aber nicht z. um

**[14:26]** loszulegen muss ich Adressen bekannt

**[14:28]** machen dafür gibt's auch ein Protokoll

**[14:30]** das wer im weiteren Verlauf auch mal

**[14:31]** kurz angucken address Resolution

**[14:33]** Protokoll das hat dann hier z.B ein

**[14:34]** anderen Typ ne ja zwei bites für das Typ

**[14:38]** Feld und dann kommen erst die Daten das

**[14:41]** ist jetzt hier so ein bisschen

**[14:42]** zusammengeschoben auf der Grafik es

**[14:44]** können aber viele Daten sein also können

**[14:46]** bis zu 1500 Bytes sein dann würde also

**[14:49]** die meterinformation der Overhead würde

**[14:51]** jetzt hier viel kleiner aussehen wenn

**[14:53]** wir das jetzt ausgedehnt

**[14:54]** hätten das wird dann noch aufgefüllt ne

**[14:57]** es kann ja manchmal sein dass sie

**[14:59]** wirklich nur einen Tastendruck oder

**[15:01]** sowas ein Zeichen übertragen wollen dann

**[15:04]** brauchen Sie nicht nur 1500 bites nicht

**[15:06]** das Maximum dann brauchen Sie auch nicht

**[15:08]** mal das Minimum ne das spielt aber schon

**[15:10]** eine Rolle man kann das Minimum hier

**[15:12]** nicht einfach so unterschreiden das

**[15:14]** würde ja zur technischen Störungen

**[15:16]** führen das wer wir auch in der Übung

**[15:17]** dann nächste Woche uns mal ausrechnen

**[15:20]** wann das passiert

**[15:22]** m deswegen muss ich in der Lage sein

**[15:24]** Pakete auch künstlich noch mal länger zu

**[15:26]** gestalten um auf eine Länge zu kommen

**[15:29]** dafür gibt's halt so füllfeld Pad

**[15:32]** Padding im englischen sagt man auch auf

**[15:33]** so etwas auffüllen das wird ihn in der

**[15:35]** Informatik noch ein paar Mal begegnen ja

**[15:38]** ja und zum Schluss eine vierbites

**[15:39]** Prüfsumme ne das ist so eine Art Polynom

**[15:42]** di CC Prüfsumme wie man das berechnet

**[15:46]** lernen Sie in der Mathe Vorlesung oder

**[15:47]** haben Sie schon wie auch immer für heute

**[15:50]** reicht zu sagen es ist eine Prüfsumme

**[15:52]** daran kann ich also Übertragungsfehler

**[15:54]** erkennen weil D die Prüfsumme nicht mehr

**[15:56]** stimmt mehr ist es aber auch nicht also

**[15:59]** abgesehen wie gesagt von der späteren

**[16:00]** Erweiterung und den vlanteck ist das

**[16:02]** wirklich hier

**[16:04]** äh simpel wenig und

**[16:07]** gerade so das was man braucht ne also

**[16:09]** man hat sich schon bemüht hier auch ein

**[16:11]** schlankes

**[16:12]** Protokoll zu entwerfen die Geräte waren

**[16:15]** zu Beginn auch extrem teuer ne also da

**[16:17]** wäre auch jede kleine Änderung bisschen

**[16:18]** Overhead warfunktionalität hätte etwas

**[16:21]** teures dann noch mal teurer gemacht also

**[16:23]** da musste man so ein bisschen aufpassen

**[16:25]** da sind so ein paar Jahrzehnte

**[16:26]** dazwischen bis das so äh heute bei

**[16:28]** Saturn ne kaufen sich einfach irgendwie

**[16:31]** ein ifanet Switch und denken gar nicht

**[16:32]** me Preis nach ne Kost genauso viel wie

**[16:35]** es Mittagessen danach ne und zu Beginn

**[16:38]** hat das eher so viel gekostet vielleicht

**[16:39]** wie ein kleines

**[16:40]** Auto okay also das wie gesagt ifanet

**[16:44]** Frame jetzt wollen wir mal direkt eine

**[16:46]** Übung einfügen ne damit Sie sich auch

**[16:49]** mal an der Stelle damit inhaltlich

**[16:53]** beschäftigen na diese komische präamel

**[16:55]** ne besteht ja wie gesagt aus dem bit 55

**[16:57]** am Ende kommt

**[17:00]** warum ausgerechnet D5 also wer es jetzt

**[17:04]** schon weiß oder weil vielleicht am

**[17:05]** dritten Semester ist od so nicht sofort

**[17:07]** reinrufen es ist elich nett wenn sie

**[17:08]** sich mal Gedanken machen und so ein

**[17:09]** bisschen einfach rätseln warum 55 und am

**[17:13]** Ende D5 also Hex 55 ne aber ich will das

**[17:16]** jetzt nicht jedes Mal so künstlich sagen

**[17:19]** und das ich kann nur sagen das ist nicht

**[17:22]** einfach nur so weil man irgendwas muss

**[17:24]** es halt sein klar irgendwas muss es auch

**[17:26]** sein man muss mal festlegen aber man hat

**[17:28]** es so festgelegt dass es besonders

**[17:30]** geschickt war besonders geschickt ist 55

**[17:33]** und

**[17:34]** D5 es g vielleicht nur eine Variante das

**[17:37]** wäre genauso geschickt aber alle anderen

**[17:40]** Möglichkeiten sie hätten beliebige Beiz

**[17:42]** nehmen können sind dann so ein bisschen

**[17:44]** weniger geschickt jemand eine

**[17:50]** Idee können auch ein bisschen

**[17:52]** brainstormen

**[17:56]** also wä noch der Tipp das auf der

**[17:58]** letzten Folie aber hat wahrscheinlich

**[18:00]** jetzt nicht jeder irgendwie im

**[18:01]** Kurzzeitgedächtnis vor

**[18:04]** Augen deswegen noch mal zurück da steht

**[18:07]** ja ein Bit wird vom LSB aufwärts

**[18:09]** übertragen also least significant bit

**[18:11]** also bites werden quasi in den normalen

**[18:14]** Darstellung von rechts nach links wäre

**[18:16]** das ne also erst die ein dann die 2 dann

**[18:18]** die 4 dann die 8 dann die 16 wenn man

**[18:20]** das jetzt als zweier Potenzen ansieht

**[18:22]** least ist eben eins ne das am wenigsten

**[18:25]** signifikante

**[18:27]** bit okay jetzt zurück zu der Frage warum

**[18:30]** gerade 55 und dann

**[18:32]** D5 jetzt jemand wo ich schon den Tipp

**[18:36]** mit dem LSB gegeben

**[18:42]** habe was unterscheidet denn D5 und ja da

**[18:45]** ist eine Meldung oder

**[18:47]** ja 10 se sehr gut das ist schon mal gut

**[18:51]** und sich das vor Augen führt 55 also 5

**[18:54]** ne 10 10 und 55 deswegen 10 10

**[18:59]** also das gibt ein schönen Rhythmus ne

**[19:01]** das ist offenbar gut um sich so

**[19:03]** einzuschwingen als Empfänger und D5

**[19:05]** haben Sie auch schon die Idee was dann

**[19:06]** der entscheidende Unterschied

**[19:13]** ist es waren sie schon so nah dran vom

**[19:17]** LSB aufwärts ne sieht einfach so so

**[19:20]** willkürlich aus D5 aber was ist denn da

**[19:24]** der genaue Unterschied zu

**[19:27]** 55

**[19:33]** wie sieht denn dbinär aus helf ich ihn

**[19:37]** mal also direkt nach Silvester irgendwie

**[19:39]** noch Kopf rechnen ist natürlich eine

**[19:40]** Herausforderung aber es war nicht meine

**[19:43]** Entscheidung dass sie Informatik

**[19:44]** studieren also wir müssen uns manchmal

**[19:46]** sowas Gedanken machen F aber eine gute

**[19:49]** Entscheidung

**[19:51]** ja

**[19:54]** die

**[19:56]** 1101 ist das so so jetzt habe ich mich

**[19:58]** auch gerade verrechnet Deff ja könnte

**[20:01]** hinkommen genau

**[20:03]** 1001 aber ne es wird ja vom least bit

**[20:06]** also quasi von rechts nach links also

**[20:08]** wie sind dann die letzten Bits ist nicht

**[20:10]** 11 sondern einmal umgedreht

**[20:15]** 1011 genau und wenn Sie das jetzt

**[20:17]** zusammenfügen merken sie ah das ist ja

**[20:19]** ein super simples Muster das H man als

**[20:21]** Mensch gemacht ne wenn es jetzt

**[20:23]** irgendwie sowas ähnliches gewesen wäre

**[20:24]** wie morsen oder so und man macht so eine

**[20:27]** Präambel man sendet also zu Beginn sowas

**[20:29]** wie 10 10 10 10 dann 1 ein merken Sie

**[20:33]** das ist dann so ein richtiger okay jetzt

**[20:34]** bin ich eingeschwungen selbst wenn ich

**[20:36]** die 10ulls am Anfang verpasst hätte also

**[20:39]** ein Teil davon vielleicht das erste Bit

**[20:41]** verpasst weil ich irgendwie gepennt habe

**[20:44]** ne meine Netzwerkkarte war gerade

**[20:46]** irgendwie im keine Ahnung zu tiefen

**[20:48]** Standby oder so also sowas hat man dann

**[20:50]** sozusagen erstmal berücksichtigt dass

**[20:52]** die Geräte vielleicht den Anfang nicht

**[20:53]** ganz mitkriegen ne da merken die aber

**[20:56]** dieses 10 10 da könnte man sogar auch

**[20:58]** die die die taktuhr sozusagen nach

**[21:01]** stellen also man kann sich da drauf

**[21:03]** synchronisieren und da muss man nur

**[21:06]** warten bis dann 1011 und dann wissen sie

**[21:09]** das nächste Bit ist jetzt wirklich

**[21:11]** liefernet dann kommt nämlich die

**[21:12]** macadresse vom Empfänger und das weitere

**[21:15]** was wir jetzt schon dargestellt hatten

**[21:17]** also das ist eine geschickte Wahl wir

**[21:19]** hätten jetzt irgendwas nehmen können für

**[21:20]** die preamel aber wir nehmen so ein

**[21:22]** Muster ne so wie ding dong ding dong ne

**[21:24]** wo am Ende dann ding ding kommt und äh

**[21:27]** dann können wir direkt

**[21:28]** mitlauschen deswegen jetzt hier die

**[21:31]** langsam aufwachenden Empfänger das ist

**[21:33]** jetzt hier so eine so eine

**[21:35]** hilfsvorstellung ne aber da merkt man

**[21:36]** sofort das ist sinnvoll und solche Ideen

**[21:39]** die können Sie vielleicht auch später

**[21:40]** mal für andere Zwecke ne alles was in

**[21:42]** Richtung Synchronisierung geht

**[21:43]** vielleicht bauen sie mal ein Protokoll

**[21:45]** zwischen Servern oder so dann ist immer

**[21:47]** gut wenn man solche Ideen malim

**[21:48]** Hinterkopf hat also was kann man machen

**[21:50]** wenn jemand später einsteigt ne

**[21:52]** irgendwas was sich quasi selbst heilt

**[21:54]** selbst synchronisiert das sind immer

**[21:56]** tolle technische Eigenschaften

**[21:59]** okay also das ist die Lösung am Ende

**[22:01]** kommt 1 und das erste Bit der

**[22:06]** Zieladresse okay jetzt haben wir also

**[22:08]** hier eine Technologie und alle Funken

**[22:09]** über dieses

**[22:10]** äh ja Antennenkabel kupferkxialkabel ne

**[22:15]** dann kann es z.B sein ne a sendet hier

**[22:18]** was ne stellt man manchmal so da wie so

**[22:21]** eine Welle ne dann geht das da lang wie

**[22:24]** auch da lang ne und

**[22:27]** äh gut das Signal links wird dann

**[22:29]** sterben

**[22:30]** an den Widerstand nach rechts geht's

**[22:32]** weiter irgendwann erreicht es B und

**[22:33]** irgendwann auch C das Wort irgendwann

**[22:36]** ist jetzt hier

**[22:37]** allerdings sehr groß gewählt wir

**[22:40]** sprechen jetzt hier e nur von paamern

**[22:42]** die Standards das geht bis hunderte von

**[22:44]** Metern aber

**[22:46]** viel weiter jedenfalls nicht gibt noch

**[22:48]** Technologie mit Repeater und so weiter

**[22:49]** aber je nach Frequenz muss man dann

**[22:51]** wieder kürzer machen deswegen gehen Sie

**[22:53]** lieber von von Z m aus so als

**[22:55]** hilfsvorstellung erstmal im Kopf ne und

**[22:58]** ähm für irgendwie 10 m oder so wir haben

**[23:02]** jetzt hier tatsächlich fast

**[23:03]** Lichtgeschwindigkeit also 70%

**[23:04]** Lichtgeschwindigkeit immerhin noch das

**[23:06]** natch super schnell also das Rast da

**[23:09]** wirklich durch ne äh und erreicht dann

**[23:12]** zw B zuerst und dann noch SC aber da ist

**[23:14]** dann irgendwie müssen wir noch mal

**[23:17]** ausrechnen ich glaube weniger als eine

**[23:18]** Nanosekunde dazwischen bis äh also der

**[23:21]** Unterschied zwischen B und C ne okay

**[23:25]** aber obwohl das jetzt also man könnte ja

**[23:28]** fast sagen okay das ist ja wie

**[23:30]** gleichzeitig passiert es dann trotzdem

**[23:32]** dass mal jemand sendet obwohl gerade

**[23:34]** jemand anderes

**[23:36]** sendet man versucht das zwar zu

**[23:38]** vermeiden also da gibt's jetzt so

**[23:40]** Technologie da sehen sie

**[23:42]** also also erstmal das nennt man

**[23:43]** Kollision ne also wenn zwei gleichzeitig

**[23:45]** senden die Signale überlaufen sich die

**[23:48]** stören sich da gibt so ein jamming

**[23:50]** Effekt ne dann sind letztlich alle

**[23:52]** Signale kaputt so aus Sicht der anderen

**[23:54]** Empfänger das ist dann nur noch Rauschen

**[23:56]** oder sowas ähnliches was be bei denen

**[23:58]** ankommt al jedenfalls können die diese

**[23:59]** Pakete nicht mehr empfangen ne deswegen

**[24:03]** die erste Lösungsstrategie um solche

**[24:04]** Kollisionen zu vermeiden ist Lausch doch

**[24:07]** erstmal ne das ist da da sind so eine

**[24:10]** längere Abkürzung da steht jetzt Carrier

**[24:12]** Sense also erstmal sie sens wie Sensoren

**[24:16]** sie sie sie lauschen sie spüren erstmal

**[24:18]** auf der Leitung ist die frei das ist

**[24:20]** sinnvoll ja multiple exess aber jeder

**[24:23]** darf auf diese Leitung erstmal senden ne

**[24:25]** also die gehört schon mal allen ne also

**[24:28]** sie gucken erstmal ist die frei okay

**[24:30]** dann sende ich jetzt ne trotzdem ne weil

**[24:34]** ja wir sehr viele Daten übertragen

**[24:37]** wird auch jeder Teilnehmer wenn viel los

**[24:39]** ist mehrfach pro Sekunde irgendwas

**[24:40]** senden oder empfangen vielleicht ne dann

**[24:42]** kommt es einfach vor das mal ne der eine

**[24:45]** sendet und bevor das Signal bei C ankam

**[24:48]** hat auch C schon angefangen zu senden

**[24:50]** beide wissen ja nichts voneinander und

**[24:53]** dann stellen sie fest okay es gab eine

**[24:56]** Kollision das dieser let letzte Punkt

**[24:58]** collision detection also werrend Sie ein

**[25:00]** Paket Absenden lauschen Sie gleichzeitig

**[25:03]** auf der Leitung ob es eine Kollision

**[25:04]** gibt und solange müssen sie es auch

**[25:06]** finden das ist hier schon mal eine

**[25:07]** wichtige Eigenschaft es geht nicht dass

**[25:09]** einfach jemand sagt oh vorhin gab es

**[25:11]** eine Kollision und dann sagen sie ja

**[25:13]** aber welches Paket mein letztes mein

**[25:15]** vorletztes ne also das würde nicht

**[25:18]** funktionieren das heißt Kollisionen

**[25:21]** müssen entdeckt werden solange sie noch

**[25:22]** senden ne haben Sie schon eine Ahnung

**[25:25]** warum es eine Mindestlänge für ein Paket

**[25:26]** gibt man muss da irgendwie diese

**[25:28]** Parameter so austarieren dass das

**[25:30]** hinkommt ne wenn man viel zu kurz senden

**[25:32]** würde ähm dann entsteht so eine Gefahr

**[25:35]** dass man gar nicht mitkriegt dass das äh

**[25:38]** nicht nicht auf die Leitung richtig

**[25:39]** gelegt wurde also es gejamt wurde ne

**[25:42]** oder man müsste die so kurz halten dass

**[25:44]** man sagt okay dann darf das Kabel jetzt

**[25:45]** nur noch 50 cm lang sein das ist aber

**[25:47]** nicht mehr brauchbar also macht man eher

**[25:50]** so eine mindestpaketlänge dieses

**[25:52]** ausrechnen das machen wir dann Übung

**[25:53]** nächste Woche das will ich jetzt hier

**[25:55]** nicht vorrechnen in Metern oder nicht

**[25:56]** Geschwindigkeit ja okay aber das kann

**[25:58]** ebenfalls passieren wir können das ja

**[26:00]** mal mit einer anderen Farbe darstellen

**[26:02]** dass vielleicht C auch sendet ne

**[26:05]** vielleicht noch nicht so lange dann

**[26:06]** sehen sie da quasi erst vier

**[26:08]** welleneinheiten und und A hat schon

**[26:10]** keine Ahnung 12 oder so gesendet also a

**[26:13]** war zwar schneller aber sie wissen

**[26:15]** nichts voneinander und im Sinne der

**[26:17]** Gleichzeitigkeit haben sie jetzt

**[26:19]** gleichzeitig gesendet ne also wenn nicht

**[26:21]** das jetzt unscharft darstelle jeder hat

**[26:23]** den anderen eben vorher noch nicht

**[26:24]** gesehen jetzt gibt's eine Kollision ne

**[26:27]** und die Lösung alt na ja gut dann

**[26:30]** stellen wir halt fest Kollision wir

**[26:32]** bestätigen das irgendwie ja hier jamming

**[26:34]** sorry dann warten wir und senden noch

**[26:38]** mal ganz pragmatisch so ähnlich wie auch

**[26:42]** eine Telefonkonferenz ne wenn dann zwei

**[26:44]** gleichzeitig sprechen der Chef hat was

**[26:45]** gefragt und zwei sag mache ich oder ne

**[26:48]** machst du dann merk oh sorry ich bin dir

**[26:50]** ins Wort gefallen und man einigt sich

**[26:53]** irgendwie und solange die Emotion noch

**[26:55]** nicht so hochkocht klappt das meistens

**[26:56]** ganz gut ne irgendwann reden alle

**[26:58]** gleichzeitig dann braucht man eine

**[27:00]** andere Lösungsstrategie da steht jetzt

**[27:02]** zufällige Zeitspanne warum eigentlich

**[27:05]** zufällig das Wort liest man selten im

**[27:08]** Protokollen sonst wird eigentlich immer

**[27:09]** alles spezifiziert ne von 55 bis D5 aber

**[27:12]** jetzt steht hier mal zufällig

**[27:16]** ja genau also ich übersetze es also

**[27:19]** nicht ich wiederhole es für die hinteren

**[27:21]** ne bei gleich langer Zeit dann könnte es

**[27:25]** passieren dass das sich wiederholt das

**[27:27]** Problem sich also auch wiederholt ne

**[27:30]** ähm dass die jetzt irgendwie weil was

**[27:32]** ich der eine immer so viel Nanosekunden

**[27:34]** der andere eine andere Zahl und mit der

**[27:36]** Länge kommt das genauso hin dass die

**[27:38]** immer wieder kollidieren dann hätte man

**[27:40]** so ein so ein ewiges Problem und ja

**[27:43]** durch dieses zufällige

**[27:45]** äh hofft man dann eben dann irgendwann

**[27:47]** eine zeah zu finden dass es nicht

**[27:48]** passiert ne und dann war der eine

**[27:50]** schneller und dann kommt der andere dran

**[27:52]** und sendet sein Paket genau vielleicht

**[27:55]** kennen Sie das gibt's auch so eine

**[27:56]** Situation manchmal wenn Sie auf eine

**[27:58]** Person zugehen also Fußgänger haben ja

**[28:00]** nicht so klare Verkehrsregeln wie z.

**[28:02]** Autofahrer oder so da kann es sein sie

**[28:04]** gehen auf jemand zu und der

**[28:05]** Fußgängerzone oder über eine Brücke oder

**[28:07]** so merken sie würden jetzt kollidieren

**[28:09]** also wenn das jetzt eine normale

**[28:11]** Alltagssituation ist nicht irgendwie

**[28:13]** posing oder gerade ein Duell oder so

**[28:15]** dann würden sie wahrscheinlich einfach

**[28:17]** so höflich ausweichen da kann es aber

**[28:20]** auch passieren dass sie in dieselbe

**[28:21]** Richtung ausweichen und dann wieder ne

**[28:23]** und kurz vor Ende macht man meistens

**[28:26]** eine super elegante ausw Bewegung sorry

**[28:28]** ich wollte sie nicht umrennen oder so ne

**[28:30]** also das heißt als Mensch versuchen wir

**[28:32]** da auch irgendwie den Zufall spielen zu

**[28:34]** lassen und meistens klappt es na ja oder

**[28:37]** sie sind so breit wie verck und laufen

**[28:40]** einfach durch und gehen davon aus alle

**[28:42]** anderen springen zur Seite die Strategie

**[28:45]** habe ich auch schon mal ausprobiert

**[28:46]** klappt meistens auch aber höflicher ist

**[28:48]** es auszuweichen ja genau da sehen sie

**[28:51]** Lösung 2 ist Voll Duplex ne also was wir

**[28:55]** haben ist eine sogenannte Halbduplex

**[28:57]** Kommunikation wir teilen uns also das

**[28:59]** Kommunikationsmedium das wird zum Senden

**[29:01]** als auch zum Empfangen benutzt und

**[29:03]** deswegen kann man das nicht gleichzeitig

**[29:05]** machen das ist halt

**[29:07]** geteilt sagen auch das entspricht einem

**[29:09]** Bus einem Datenbus wo alle Zugriff drauf

**[29:12]** haben ne und

**[29:15]** schöner wäre es es gäbe keine Kollision

**[29:18]** und das könnte man z.B dadurch machen

**[29:20]** dass man sag J der Teilnehmer bekommt

**[29:21]** eben eine eigene Leitung fürs senden und

**[29:23]** fürs empfangen und die ist dann immer

**[29:25]** frei also insbesondere immer frei zum

**[29:26]** Senden er muss keine Angst haben dass er

**[29:29]** da jemanden da buchstäblich dazwischen

**[29:31]** funkt ja

**[29:32]** das nennt man dann volduplex ne hat

**[29:35]** manürch größere Aufwände muss mehr Kabel

**[29:37]** stecken

**[29:39]** das ist aber das jetzt wieder Hinweis

**[29:41]** für die netzwerkprofis die jetzt wundern

**[29:43]** haben Sie noch nie von gehört oder so in

**[29:44]** der Praxis heute wäre das hier ein

**[29:46]** Switch und wir hätten ein geswitcht des

**[29:49]** Netzwerken alle wären im volduplex

**[29:51]** angesteckt also das ist das was dann die

**[29:53]** nächsten Jahrzehnte passiert ist an

**[29:55]** Technologie aber grundsätzlich

**[29:57]** funktioniert ifnet als Halbduplex

**[29:59]** Technologie also es gibt da Mechanismen

**[30:01]** die verhindern dass Leute sich stören

**[30:03]** beim gleichzeitigen Funken und Sie

**[30:06]** können auch gemeinsam ein Medium

**[30:08]** benutzen bei WLAN ist das ja auch noch

**[30:10]** der Fall also da kommen wir auch gleich

**[30:12]** zu bei WLAN haben sie ja gar keine

**[30:15]** Möglichkeit das zu vermeiden Sie haben

**[30:17]** immer diese Funkstrecke die andere Leute

**[30:19]** auch verwenden können um dazwischen zu

**[30:21]** funken okay das ist dieser Inet Strang

**[30:26]** jetzt die Frage was hat ianet jetzt

**[30:29]** eigentlich verdrängt ich hat ja schon

**[30:30]** gesagt wir haben ja so eine

**[30:32]** technologische Neigung dass ich Monopole

**[30:35]** herausbilden technologische Standards

**[30:37]** herausbilden was waren denn die

**[30:39]** unterlegenenden Standards ne also die

**[30:42]** wollen wir nicht alle angucken weil das

**[30:44]** sind jetzt wirklich Technologien die Sie

**[30:45]** nicht mehr brauchen aber hier ein

**[30:48]** Beispiel mal insbesondere weil hier so

**[30:49]** ein paar nette Ideen noch drin sind und

**[30:51]** auch mal schön den zweiten zu sehen den

**[30:53]** den besten loser an der Stelle also es

**[30:56]** gab dann auch auch in den 90er

**[30:58]** Jahren insbesondere noch sehr stark eine

**[31:01]** Technologie namens Token Ring und das

**[31:03]** war eben eine Konkurrenz zu ifanet die

**[31:06]** wurde von IBM ich meine auch erfunden

**[31:09]** auf jeden Fall verwendet ja glaub beides

**[31:12]** hab auch die Geräte dazu also das was

**[31:14]** vielleicht so Cisco und andere Firmen

**[31:16]** jetzt für ifanet machen das hat IBM da

**[31:19]** für tokenring gemacht und dreikom war

**[31:25]** das vor allem für ifanet ist aber später

**[31:26]** gekauft worden von HP ja ähm das heißt

**[31:30]** wenn man damals so Systeme von IBM was

**[31:32]** ich Server oder auch klein Terminal

**[31:34]** Geräte wie auch immer gekauft hat hatte

**[31:36]** man dann eben auch ein Netzwerk also

**[31:38]** wenn man es wollte und das war über

**[31:39]** diese talken Ring Technologie realisiert

**[31:42]** als ich meinen ersten Job da also Ende

**[31:45]** der 90er angetreten hatte da war das

**[31:46]** auch noch die Konkurrenz also das heißt

**[31:48]** man hat Notebook gehabt das entweder

**[31:50]** Inet oder talken Ring es gab solche

**[31:52]** Einsteckkarten D Ken man das auch

**[31:53]** wechseln das war alles sehr teuer also

**[31:56]** das erste Nordburg gerade so

**[31:58]** laborzwecken was ich von der Firma dann

**[31:59]** benutzt hatte hätte ich mir privat nicht

**[32:02]** geleistet also so teuer war das ja also

**[32:05]** da merken Sie wie diese Technologie so

**[32:06]** nach und nach sich auch erst durchsetzt

**[32:08]** und dann erst so consumerpreise erreicht

**[32:10]** ja und da ist die Idee dass man zwar

**[32:13]** auch diese gemeinsame Leitung hat aber

**[32:17]** äh es wird so organisiert dass man

**[32:20]** äh äh auf keinen Fall Kollision hat ne

**[32:23]** und zwar wird dieser dieser Ring

**[32:25]** gebildet und dort kreist immer ein Token

**[32:28]** also ein leeres Datenpaket und zwar

**[32:30]** immer also auch wenn gar keiner was

**[32:31]** sagen will oder hören will oder so

**[32:33]** dieses Token wird jetzt hier in der

**[32:35]** Grafik einfach im uhurrzeigersinn

**[32:37]** weitergegeben ne da gibt ein Protokoll

**[32:39]** wie die sich finden und ne wer das Token

**[32:41]** generiert es gibt auch so

**[32:42]** Fehlerprotokolle einer hat dann so eine

**[32:44]** Art Aufsicht ne also der wird quasi auch

**[32:46]** bestimmt durch ein Protokoll und wenn

**[32:48]** das Token Z verschwindet dann erneuert

**[32:50]** er das ne also ähm es ist so ein

**[32:53]** bisschen Peer topeer mäßig aber äh äh

**[32:56]** man wäht dann so ein Monitor ne so so

**[32:58]** eine Art Gruppenleiter für die

**[33:00]** Kommunikation ne das Token wird dann

**[33:02]** immer weitergereicht ne und wenn jetzt

**[33:04]** einer wirklich was senden will dann und

**[33:06]** das ist der Unterschied dann lauscht er

**[33:08]** nicht einfach und legt los auf die

**[33:10]** Gefahr hin vielleicht dann doch eine

**[33:12]** Kollision zu erzeugen sondern er wartet

**[33:14]** auf das Token und wenn er das Token

**[33:17]** bekommt dann hängt er seine Daten an mit

**[33:18]** der Empfängeradresse und dann wird

**[33:21]** dieses angereicherte Token

**[33:22]** weitergereicht ne aber er wartet ne das

**[33:25]** ist dieser große Unterschied ne hier

**[33:28]** kann man also das Netzwerk voll

**[33:30]** auslasten ne also mit der maximalen

**[33:32]** Datenübertragungsrate und es gibt

**[33:34]** trotzdem keine Kollision bei ifanet ist

**[33:36]** es eben so wenn der Netzwerkverkehr

**[33:38]** stark ansteigt ne man also dann so netto

**[33:41]** so in Richtung dann 10 MBit auch kommt

**[33:44]** oder jetzt kam um jetzt hier in der

**[33:45]** Vergangenheit zu sprechen dann gibt's

**[33:47]** immer mehr Kollision ne weil diese

**[33:49]** freien Zeitschlitze sozusagen die werden

**[33:52]** dann immer rarer das heißt genau in dem

**[33:54]** Moment wo man das Netzwerk am stärksten

**[33:56]** braucht gibt es am meisten Kollision und

**[33:59]** damit sinkt natürlich die die

**[34:01]** tatsächliche Kapazität ne weil man das

**[34:03]** ja wiederholen muss also jede

**[34:04]** Übertragung die gestört wurde senkt

**[34:07]** natürlich die Gesamtzahl der

**[34:09]** übertragenen Daten pro Zeit und das

**[34:11]** konnte hier eben nicht passieren also in

**[34:13]** der Hinsicht sogar eine überlegende

**[34:15]** Technologie und da wurde dies Token

**[34:18]** immer weitergereicht Empfänger nimmt das

**[34:19]** dann runter und schickt dann leeres

**[34:21]** Token beim ersten Mal wohl auch mit

**[34:23]** quittungspaket das hängt jetzt so ein

**[34:24]** bisschen von protokoldetails ab zurück

**[34:26]** dann weiß der Absender auch ja ich habe

**[34:28]** eine Quittung der hat das bekommen ne

**[34:29]** und so wird das dann organisiert

**[34:32]** ähm das Prinzip also wie gesagt Token

**[34:35]** Ring ist tot aber das Prinzip mit dem

**[34:37]** greisenden Token das ist auch nett wenn

**[34:38]** man das mal so ein bisschen

**[34:39]** verinnerlicht das kann man auch für

**[34:41]** andere Zwecke verwenden die jetzt gar

**[34:43]** nicht so viel mit local area networks zu

**[34:45]** tun haben ne vielleicht bauen sie mal

**[34:47]** Protokoll wo sich Server irgendwie

**[34:49]** synchronisieren zu irgendeinem Zweck

**[34:50]** oder so äh kann auch was proprietäres

**[34:53]** sein für irgend Projekt und dann

**[34:55]** überlegt man vielleicht ah wir können

**[34:56]** einfach so ein Token kreisen lassen und

**[34:58]** dann brauchche ich mir keine Gedanken

**[34:59]** machen ne wer in welcher Reihenfolge

**[35:00]** oder so also das kann manchmal gut sein

**[35:03]** solche Ideen einfach im im Köcher zu

**[35:05]** haben ne also Werkzeugkasten zu haben

**[35:08]** wenn man andere Dinge baut okay hat sich

**[35:11]** nicht durchgesetzt ja warum eigentlich

**[35:13]** nicht zum einen kann man das nicht immer

**[35:16]** nur technologisch begründen das gab's ja

**[35:18]** auch bei anderen Technologien ne dann

**[35:20]** gibt's mehrere Konkurrenten und

**[35:21]** irgendwann gewinnt halt einer das ist

**[35:22]** manchmal auch so eine zufällige

**[35:24]** Fluktuation viel hatlich mit Preisen zu

**[35:26]** tun

**[35:28]** zunächst war toen Ring nicht unbedingt

**[35:30]** teurer ne wobei eigentlich alles von IBM

**[35:32]** teuer war die konnten sich das aber

**[35:35]** leisten sozusagen dann hat no hier und

**[35:37]** da so eine

**[35:38]** Marktführerschaft die Datenübertragung

**[35:40]** war 4 oder 16 zu dem Zeitpunkt wo sie 4

**[35:43]** oder 16 war war ifanet meistens 10 MBit

**[35:46]** das heißt mit 16 waren s sogar auch

**[35:47]** schneller allerdings waren die dann

**[35:49]** wirklich noch mal teurer ne verbunden

**[35:51]** hat man das auch nicht hier mit so

**[35:53]** unterbrechungssteckern oder so oder mit

**[35:55]** Antennenkabel sondern da gab gab z.B

**[35:57]** dieses Gerät das ist sowas ähnliches wie

**[35:59]** das was sie heute vielleicht als Switch

**[36:01]** ansehen würden ma oder kurz mau genannt

**[36:03]** ne da wurden die eben eingesteckt aber

**[36:06]** das war eben aber auch schon wirklich

**[36:08]** sehr teuer ne und na ja dann hat man

**[36:11]** konkurrierende Technologien IBM als

**[36:14]** großes starkes milliardenschweres

**[36:16]** Unternehmen ist natürlich auch in der

**[36:18]** Lage Preise vielleicht eine Zeit lang

**[36:20]** politisch zu bestimmen wenn man also

**[36:22]** merkt okay ifanet wird gerade billiger

**[36:24]** kann man natürlich um so Marktanteile

**[36:26]** noch zu halten auch sich angleichen also

**[36:29]** quasi Verluste schieben aber ne aber

**[36:32]** irgendwann konnen sie das eben nicht

**[36:33]** mehr weil tatsächlich dieser Preiskampf

**[36:36]** diese Innovation bei E dazu geführt hat

**[36:38]** dass es wirklich deutlich günstiger war

**[36:41]** sass dann jeder gesagt hat okay ich

**[36:43]** benutze toen Ring nur noch solange ich

**[36:45]** diese alten IBM Maschinen habe aber ich

**[36:47]** will wechseln auf ifanet und dann muss

**[36:51]** auch irgendwann IBM nachgeben und sagt

**[36:53]** okay billiger wür jetzt nicht machen ne

**[36:55]** also dann hätten sie das quasi

**[36:57]** subventionieren müssen und äh Preise

**[37:00]** werden ja nicht nur politisch

**[37:01]** entschieden irgendwann sind auch die

**[37:03]** Kosten entscheidend ne also sonst würden

**[37:05]** sie einfach Verlust machen als

**[37:06]** Unternehmen wenn sie dauernd einen

**[37:07]** politischen Preis halten nur ihr

**[37:09]** Marktanteil zu verteidigen und dann hat

**[37:11]** e ifanet gewonnen und die nächsten

**[37:13]** Innovationen bei ifanet hat dann auch

**[37:14]** Token Ring nicht mehr mitgemacht also

**[37:17]** das ist glaube ich noch mal spezifiziert

**[37:18]** worden da gab's wahrscheinlich sogar

**[37:19]** auch Geräte habe ich nicht in der Hand

**[37:21]** gehabt mit 100 mit aber schneller auch

**[37:23]** nicht ne und damit war es dann wirklich

**[37:25]** ganz tot und

**[37:27]** heute würde man Token Ring

**[37:28]** wahrscheinlich wirklich nur noch dort

**[37:30]** finden wo ein uralter iVm Host steht den

**[37:32]** man vielleicht zu Archivzwecken noch

**[37:34]** weiter verwendet ne und sagt solange der

**[37:38]** nicht

**[37:39]** ausfällt ja haben wir jetzt hier noch

**[37:41]** ein Token Ring im Unternehmen aber das

**[37:43]** das müssen wir glaube ich jetzt schon

**[37:45]** lange suchen also hab ja schon viele

**[37:47]** alte Systeme gefunden bei Unternehmen

**[37:49]** aber Token Ring ist mir jetzt auch ein

**[37:50]** paar Jahre schon nicht mehr

**[37:52]** begegnet okay da kennen s jetzt mal ein

**[37:55]** Konkurrenzprodukt prodt ne sie haben

**[37:58]** jetzt nur noch

**[37:59]** ifanet oder Sie haben VLAN also wenn sie

**[38:02]** kein Kabel brauchen das natürlich die

**[38:05]** andere Konkurrenz wenn man so möchte

**[38:08]** als dann insbesondere dann die Notebooks

**[38:10]** aufkam die tragbaren Rechner

**[38:13]** dann war es natürlich schön wenn man

**[38:15]** auch die vernetzen konnte ohne immer so

**[38:17]** ein Kabel irgendwo mit sich zu führen

**[38:19]** oder anzuschließen und

**[38:22]** es wurde eben dieser WLAN Standard

**[38:24]** geboren und

**[38:25]** auch natürlich sehr großer Erfolg heute

**[38:28]** eben auch ja so preisgünstig so so

**[38:32]** sparsam dass er selbst ihr Telefon in

**[38:34]** der Tasche halbwegs gut hinkriegt auch

**[38:35]** ein paar Stunden WLAN Kommunikation und

**[38:38]** dass der Akku gleich leer ist ne oder

**[38:40]** sogar einfache kleine Geräte die man so

**[38:41]** im Haushalt hat ne da gibt's eigentlich

**[38:43]** bessere Protokolle so wie Bluetooth oder

**[38:46]** andere um jetzt so ein bisschen

**[38:49]** energiesparend zu arbeiten wir haben h

**[38:52]** eine Vorlesung bitte nicht eindringen

**[38:54]** hier bewegt sich gerade die Wand

**[38:55]** deswegen sag sage ich

**[38:59]** das aber ja ansonsten eben WLAN wo heute

**[39:02]** so so sehr viele vernetzte consumer

**[39:04]** Geräte eben auch mitmachen

**[39:07]** trotzdem ist es besser ifnet zu

**[39:09]** verwenden aber das ist glaube ich die

**[39:11]** Erfahrung die viele von ihnen gerade

**[39:12]** während Corona gewonnen haben in der

**[39:14]** Telefonkonferenz sind diejenigen die per

**[39:16]** WLAN verbunden sind also Videokonferenz

**[39:18]** doch die am ehsten diese komischen

**[39:20]** Bildstörungen haben wo man so einfriert

**[39:22]** mititten im Satz oder so ne und

**[39:25]** ähm ja kam doch keiner rein W wir gleich

**[39:29]** eine Störung weil die vielleicht an

**[39:30]** dieser Wand arbeiten ja herzlich

**[39:32]** willkommen zur Vorlesung sind jetzt auch

**[39:35]** gerade alles K ich wollte sagen werden

**[39:36]** gerade gefilmt deswegen weil wir die

**[39:38]** aufzeichnen sie kmern sich gerade um die

**[39:40]** Wand ne kan ich nicht alleine weil muss

**[39:41]** einer von der Seite gegenrücken aber wie

**[39:43]** lange sind sie diese Vorlesung geht bis

**[39:46]** 11:30 Uhr okay stört sie das jetzt nicht

**[39:50]** müssen s die Wand noch fahren jetzt

**[39:51]** gleich oder nee ich fahre im Moment

**[39:53]** keine Tafel okay dann lassen so dann

**[39:54]** machen wir das nachher alles klar viel

**[39:56]** Erfolg danke Ihnen

**[39:59]** genau kurz Malin Faden wiederfinden ähm

**[40:02]** ja jedenfalls äh welchen Punkt hatte ich

**[40:06]** gerade ja also hier gibt's gewisse

**[40:08]** Randbedingungen genau auf die wollte ich

**[40:09]** jetzt zu sprechen kommen äh das WLAN a

**[40:12]** ja genau ich war bei der Videokonferenz

**[40:13]** also es gibt tatsächlich doch viele

**[40:15]** Störungen also eine Mikrowelle also das

**[40:17]** das das Küchengerät Mikrowelle das stört

**[40:19]** auch also Mikrowellen hert meine ich das

**[40:21]** stört auch WLAN weil das teilweise

**[40:24]** dieselben Frequenzen eben mitbelegt ne

**[40:26]** das den Effekt kennen Sie auch

**[40:27]** vielleicht ne vielleicht hat dann

**[40:29]** irgendwie keine Ahnung ihr Mutter ihr

**[40:30]** Vater während sie da bei Corona gerade

**[40:33]** eine Viko hatten in der Schule oder Uni

**[40:36]** die Mikrowelle mal kurz angemacht ne und

**[40:38]** plötzlich ist ihr Bild eingefroren oder

**[40:40]** genau genommen dann alle anderen

**[40:41]** eingefroren weil sie ja der entfernte

**[40:44]** Teilnehmer waren ne

**[40:46]** da gab's doch erstaunlich viele

**[40:48]** Störungen ich war da sehr froh das war

**[40:49]** so ein Zufall das dann bekam unser

**[40:51]** Haushalt gerade glasphaser in dieser

**[40:53]** coronazeit und ich konnte es direkt zu

**[40:55]** meinem quasi Hauptarbeitsplatz legen zu

**[40:58]** Hause und war dann direkt per ifnet und

**[41:00]** Glasfaser dann verbunden und da war ich

**[41:03]** der gefühlte König in ein

**[41:04]** Videokonferenzen weil mein Bild ist dann

**[41:06]** wirklich nie stehene geblieben aber die

**[41:09]** Möglichkeit hat halt nicht jeder manche

**[41:10]** wohnen da irgendwo auf dem Dorf und die

**[41:12]** sind ja froh wenn die Strom haben aber

**[41:13]** die hat jenfalls kein Glasfaser die

**[41:16]** hatten es echt deutlich schwerer in der

**[41:18]** coronazeit muss man sagen okay aber was

**[41:20]** was kann jetzt

**[41:21]** WLAN ja die Übertragungsraten sehen Sie

**[41:24]** die sind dann auch technologisch immer

**[41:25]** weiter ang es wurden Frequenzen dafür

**[41:27]** bereitgestellt

**[41:29]** generell wenden h zwei Modi

**[41:31]** Unterschieden der eine Modus den kennen

**[41:34]** alle den benutzen sie auch quasi täglich

**[41:36]** der infrastrukturmodus das heißt sie

**[41:38]** melden sich an bei einem

**[41:41]** accesspo und

**[41:42]** [Musik]

**[41:44]** dann können wir auch mal hier

**[41:45]** einzeichnen ne das ist also gleichzeitig

**[41:49]** so eine Art Converter so ein Access

**[41:50]** Point also der kann jetzt hier auch an

**[41:53]** dem iet hängen könnte auch an so einem

**[41:55]** Strang hängen ne hat aber eben auch

**[41:57]** diese Funkschnittstelle also hat H

**[41:59]** irgendwie eine Antenne ich deute das nur

**[42:00]** mal an und der funkt jetzt unabhängig

**[42:02]** vom Kabel also an dem melden Sie sich an

**[42:06]** und dann können Sie über diese

**[42:08]** Inetverbindung der anderen auch

**[42:10]** mitkmunizieren also die MAC-Adressen

**[42:13]** werden dort auseinander gehalten und der

**[42:15]** Accesspoint macht hier also

**[42:16]** medienübergang zwischen Kabel und Luft

**[42:20]** könnt also es gäbe jetzt andere

**[42:21]** Möglichkeiten auch accesspints die

**[42:22]** vielleicht zwischen anderen Netzen was

**[42:24]** machen äh da nennen wir das aber eher

**[42:26]** ein Router und da kommen wir im anderen

**[42:28]** Kontext noch drauf zu sprechen das ist

**[42:29]** dann Layer 3 ne aber der Accesspoint das

**[42:32]** da ist noch kein Layer 3 der macht dann

**[42:34]** hier diese Konvertierung und dann kann

**[42:36]** z.B auch C mit irgendeinem Notebook hier

**[42:39]** oben ne also kann ja sein jetzt haben

**[42:42]** sie hier irgendwie so Notebook das will

**[42:43]** ich nur andeuten das können wir mal N1

**[42:45]** nennen W wir die Buchstaben ausgehen das

**[42:48]** funkt dann eben hier mit dem exesspoint

**[42:50]** jetzt kann C auch ein Datenpaket ans

**[42:52]** Notebook schicken und umgekehrt und die

**[42:56]** Luft wird jetzt hier sozusagen mit dem

**[42:57]** Kabel mit verbunden über diesen

**[42:59]** accesspo das funktioniert gut dazu

**[43:02]** meldet man sich irgendwie an muss

**[43:03]** meistens ein Passwort ein Zertifikat

**[43:05]** irgendwas angeben ne es geht aber auch

**[43:07]** direkt also sie können auch über WLAN

**[43:09]** zwei Notebooks miteinander kommunizieren

**[43:11]** lassen sogenannte adhogmus den muss man

**[43:15]** allerdings erst finden der ist in der

**[43:17]** Regel in Vergessenheit geraten aber

**[43:20]** vorgesehen und im Standard spezifiziert

**[43:22]** ist das auch also sie brauchen jetzt

**[43:24]** hier nicht immer den den großen Bruder

**[43:26]** ne dies accesspo der alles kontrolliert

**[43:28]** wo man sich anmeldet oder so sie können

**[43:30]** das auch Peer topeer wie wir sagen also

**[43:32]** untergleichen ne unter zwei Teilnehmern

**[43:34]** direkt

**[43:35]** machen ja aber wie gesagt für die

**[43:38]** praktische Vernetzung für die

**[43:39]** Infrastruktur ist

**[43:41]** der ist der Modus ist der

**[43:44]** infrastrukturmodus der entscheidende

**[43:46]** Datenraten heute ja 300 MB ist glaube

**[43:50]** ich so das was die meisten wohl zu Hause

**[43:51]** so so machen äh je je kleiner je

**[43:55]** stromparen je älter ein Gerät D so eher

**[43:57]** wird es zurückfallen so ein Fallback

**[43:59]** machen auf ein älteren Standard und dann

**[44:01]** mit weniger Mbit Funken der Accesspoint

**[44:05]** kann dann auch alles unterstützen oft

**[44:07]** auch mehr verschiedene Frequenzen ne wie

**[44:09]** 2,4 oder 5 ne und ja W ich nicht mehr

**[44:13]** drüber reden sie haben ja alle sowas zu

**[44:14]** Hause oder haben zumindest mal gesehen

**[44:16]** müss nur hochgucken und da sehen Sie

**[44:18]** hier eine wunderbare Reihe von

**[44:20]** accesspints die uns hier WLAN im audimx

**[44:24]** zur Verfügung stellen

**[44:27]** also medienübergang hatte ich schon

**[44:29]** erklärt ne

**[44:30]** jetzt ist auch die Frage wie machen wir

**[44:32]** das hier mit den Kollisionen da wäre die

**[44:34]** erste Idee na ja jetzt haben wir schon

**[44:36]** Protokoll das können wir verwenden

**[44:38]** die so Leute sollen halt lauschen ne und

**[44:41]** dann Ihr Paket senden und wenn das doch

**[44:43]** schief gegangen ist hier ist se noch ein

**[44:45]** bisschen schneller also hat man noch

**[44:47]** näher an der Lichtgeschwindigkeit als im

**[44:49]** Kabel in der normalen Atmosphäre dann ja

**[44:52]** detection und neu das würde aber nicht

**[44:55]** reichen dann merkt man nämlich schnell

**[44:57]** nein bei WLAN ist die Sache doch noch

**[44:59]** etwas fieser wir brauchen hier mehr

**[45:02]** Protokoll das möchte man eentlich

**[45:04]** vermeiden also wie gesagt man kann

**[45:06]** vieles einfach irgendwie lösen sagen

**[45:07]** mach halt das mach halt ein

**[45:08]** protokollschritt mach halt ein

**[45:09]** Algorithmus da rein aber das heißt

**[45:11]** natürlich auch immer es ist aufwendig es

**[45:13]** kostet mehr es braucht mehr Energie mehr

**[45:15]** Zeit also wir versuchen das schon zu

**[45:17]** vermeiden ne die hätten das auch in den

**[45:19]** Zeiten wo wo ifanet erfunden wurde

**[45:22]** hätten die auch solche Protokolle

**[45:23]** sicherlich gefunden aber

**[45:26]** ja die hätten die Kosten dafür nicht

**[45:28]** aufbringen wollen jetzt waren wir aber

**[45:29]** schon paar Jahrzehnte weiter das heißt

**[45:31]** diese Netzwerkkomponenten hatten noch

**[45:33]** ein bisschen mehr Fähigkeiten mehr

**[45:35]** Rechenpower mehr Speicher dann könnte

**[45:37]** man noch mehr Protokoll zumuten das

**[45:39]** Problem ist nämlich jetzt hier selbst

**[45:41]** wenn sie lauschen und merken die Leitung

**[45:44]** ist frei oder die funfrequenz ist frei

**[45:46]** selbst dann kann es ja sein dass sie

**[45:50]** einfach in dem Moment außer Reichweite

**[45:52]** sind ne und umgekehrt aber ihr sie

**[45:55]** Signal denjenigen den Sie jetzt gleich

**[45:57]** stören erreichen wird die senden ja auch

**[46:00]** nicht alle unbedingt mit derselben

**[46:01]** Leistung oder bzw selbst wenn ist der

**[46:04]** eine vielleicht direkt vor der Wand mit

**[46:05]** Metall und beim anderen ist nur eine

**[46:07]** dünne Decke oder umgekehrt ne und sie

**[46:10]** können sich also nicht drauf verlassen

**[46:11]** dass das immer symmetrisch ist noch mal

**[46:13]** so ich höre dich also hörst du mich das

**[46:15]** ist nicht so es kann sein ich höre dich

**[46:16]** nicht aber du hörst mich ne du hast

**[46:18]** sozusagen bessere Ohren also besseren

**[46:20]** Empfänger ne und dann bewegt man sich ja

**[46:22]** auch we der Sinn von WLAN sie laufen

**[46:24]** vielleicht mit dem WLAN also mit dem

**[46:26]** Notebook ein paar Schritte da sind sie

**[46:28]** mal in Reichweite und mal nicht dann

**[46:29]** gibt's auch ein Handover zur nächsten

**[46:31]** Basisstation also accessp ne also z hier

**[46:34]** wäre das jetzt jedenfalls denkbar ne und

**[46:36]** na ja also kurz um das würde nicht

**[46:39]** funktionieren dieses collision detection

**[46:41]** ne was man also jetzt hier braucht ist

**[46:44]** eines besseres Protokoll was

**[46:46]** zuverlässiger Kollisionen vermeidet und

**[46:50]** das wurde natürlich gefunden und die

**[46:52]** Idee ist ganz einfach wir senden unsere

**[46:54]** Daten nicht einfach sondern wir fragen

**[46:56]** erstmal den accesspo hallo Accesspoint

**[47:00]** kann ich Daten senden also ein request

**[47:02]** to send und dafür nimmt man natürlich

**[47:04]** dann eine andere Frequenz ein anderen

**[47:07]** Kanal also die Frequenzen W teilweise

**[47:09]** noch in Zeitschlitze eingeteilt deswegen

**[47:12]** ist etwas unscharf gesprochen mit

**[47:13]** Frequenz und Kanal aber so tief wollte

**[47:15]** ich jetzt in die Funktechnik nicht rein

**[47:16]** wir sagen einfach mal Kanal ne das heißt

**[47:18]** ich habe einen Kanal da kann ich Fragen

**[47:20]** stellen so request to send und bekommt

**[47:22]** dann noch ein clear to send der sagt

**[47:23]** dann ja okay kannst jetzt loslegen auf

**[47:25]** dem anderen Kanal der ist frei ähm und

**[47:29]** äh das heißt es kann keine direkten

**[47:32]** Kollision geben auf dem Datenkanal jetzt

**[47:34]** hätten wir noch die theoretische

**[47:35]** Möglichkeit dass ichich auf diesem

**[47:36]** request Kanal sozusagen eine Kollision

**[47:39]** habe weil zwei gleichzeitig Fragen das

**[47:41]** ist nicht vermeidbar aber das ist

**[47:43]** wiederum extrem unwahrscheinlich weil so

**[47:45]** ein Request s man wirklich nur einmal ne

**[47:47]** und dann kommt die Datenübertragung

**[47:50]** da kann man also einfach wiederholen ne

**[47:52]** aber die eigentlichen Daten werden also

**[47:53]** nicht mehr gestört ne und ich störe auch

**[47:55]** keinen den ich gar nicht empfange ne der

**[47:58]** mich aber leider empfängt als Störsignal

**[48:01]** dafür sorgt eben der accesspo ne

**[48:04]** und damit ist letztlich dieses dieses

**[48:06]** Problem zuverlässig gelöst aber bis

**[48:09]** heute merken Sie das also WLAN kann auch

**[48:12]** schon störenfällig sein also wie gerade

**[48:15]** Wände und Metall und und Böden das ist

**[48:18]** immer mal so ein wabonpiel und wo stellt

**[48:21]** man Repeater hin also je zuverlässiger

**[48:24]** ih Netzwerkverbindung sein muss ne um

**[48:26]** mal eben Web zu surfen vielleicht nicht

**[48:28]** so wichtig oder Netflix zu gucken ne

**[48:30]** aber bei serveranbindung oder so da

**[48:32]** würde man dann doch grundsätzlich auf

**[48:35]** kabelgebundene Technologien ausweichen

**[48:37]** ne nicht dass jetzt irgendwie ihr

**[48:39]** Webserver steht weil der Nachbar eine

**[48:41]** Mikrowelle anmacht oder so ne das wäre

**[48:44]** kein Quality of Service den wir heute

**[48:47]** erwarten ach so genau dann noch

**[48:49]** wichtiger Punkt das Wissen s natürlich

**[48:50]** auch beim WLAN muss ich verschlüsseln ne

**[48:54]** also das Problem habe ich let sich auch

**[48:55]** schon hier alle empfangen das ne

**[48:59]** das heißt wenn ich was vertrauliches

**[49:00]** senden will von A nach C z.B was big

**[49:04]** empfangen darf ne dann muss ich das

**[49:06]** irgendwie ja durch Verschlüsselung löst

**[49:09]** man das eben so verdecken dass er mit

**[49:10]** den Daten nichts anfangen kann nun jetzt

**[49:12]** im häuslichen lahen ist das oft nicht so

**[49:15]** die wichtige Herausforderung wenn man

**[49:17]** sagt na ja das ist jetzt eh nur das was

**[49:18]** ich jetzt zusammenstecke ein bisschen

**[49:21]** gefährlich die Annabme manchmal aber

**[49:23]** kann man jedenfalls nachvollziehen es

**[49:24]** bleibt ja alles innerhalb meines

**[49:26]** privaten Netzes das geht bei wa

**[49:28]** natürlich nicht mehr mit dieser Annahme

**[49:30]** weil es muss ja einer nur im kann sogar

**[49:33]** 100 m oder weiter mal reichen bei guten

**[49:35]** Bedingungen in der Nähe ihrer Firma sein

**[49:37]** und kann dann Ihre Daten abgreifen

**[49:39]** deswegen da muss ich wirklich

**[49:40]** verschlüsseln da kann ich nicht sagen es

**[49:42]** ist ja unwahrscheinlich dass ich ein er

**[49:44]** nähert oder so ich habe ein großes

**[49:45]** Firmengelände oder so das das wäre eine

**[49:48]** zu unvorsichtige Annahme dafür gibt's

**[49:51]** eben aber auch Protokolle so dass

**[49:53]** letztlich nicht nur Passwort eingegeben

**[49:54]** wird dass ich mich authentifiziere also

**[49:56]** mitmachen darf das ja auch wichtig ne

**[49:58]** sondern dass ich auch die Daten nicht

**[50:00]** lesen kann die nicht für mich nicht

**[50:01]** bestimmt sind die nicht für mich

**[50:03]** bestimmt

**[50:04]** sind das Protokoll muss allerdings

**[50:06]** mehrfach aktualisiert werden da wurde am

**[50:08]** Anfang etwas geschlammt oder man hatte

**[50:10]** zumindestens einige Ideen nicht gehabt

**[50:12]** ne deseswegen ältere wlanprokolle

**[50:14]** angreifbar sind z WEP haben Sie

**[50:17]** vielleicht mal gehört ist Vorgänger von

**[50:18]** WPA was man heute verwendet da gibt's

**[50:21]** Tools also wenn man wenn Sie so wollen

**[50:22]** Hacker Tools damit können Sie in W Netze

**[50:25]** eindringen und auch den Datenverkehr

**[50:28]** entschlüsseln das machen wir dann

**[50:30]** vierten Semester bei it Sicherheit das

**[50:31]** war so kleiner Teaser also halten Sie

**[50:33]** durch es kommen noch noch interessantere

**[50:35]** Dinge als GDI in den höheren Semestern

**[50:38]** heute benutzen sie wpa3 bitte also ab

**[50:41]** wPA2 ist es sozusagen praktisch sicher

**[50:45]** ne und dann können sie sich da bei dem

**[50:47]** Problem erstmal entspannen wenn Sie das

**[50:51]** umtreibt gut aber jetzt zurück zum

**[50:54]** ifanet ich habe ja schon gesagt wir

**[50:56]** haben jetzt hier

**[50:57]** ja so ein langen Strang und wenn einer

**[51:00]** aber bei diesem Strang irgendwie den

**[51:01]** unterbrechungsstecker falsch drückt oder

**[51:03]** das sonst irgendwie beschädigt oder

**[51:04]** seine Netzwerkkarte Schaden hat das wird

**[51:07]** ja auch alles hier durchgeleitet immer

**[51:08]** durch die einzelnen Teilnehmer dann wird

**[51:10]** dieser Strang und damit die gesamte

**[51:12]** Kommunikation auch LAH gelegt ne das ist

**[51:15]** schon mal ein Grund dass ich hiermer so

**[51:17]** ein Gerät brauche was diesen Strang

**[51:20]** ersetzt wo ich mich einstöpsele ne was

**[51:23]** wir heute auch kennen als Switch aber

**[51:24]** darum geht's noch nicht

**[51:25]** das Gerät was hier erfunden wurde als

**[51:27]** erstes in der Reihenfolge

**[51:30]** war der Hub und der Hub auch wenn er

**[51:33]** jetzt aussieht also heute werden sie ih

**[51:34]** kaum noch finden jedenfalls gibt's ih

**[51:36]** sicherlich nicht bei Saturn oder so

**[51:38]** müssen wahrscheinlich bei Ebay bestellen

**[51:40]** so ältere Geräte auch wenn er so

**[51:42]** aussieht wie ein Switch also das ist

**[51:44]** wirklich ein ganz dummes Gerät aber

**[51:47]** vorsicht das Wort intelligent und dumm

**[51:49]** hat in der Informationstechnik so eine

**[51:51]** Bedeutung also intelligent nennen wir

**[51:53]** alles was sowas wie eine CPU hat was

**[51:55]** Algorithmen ausführen kann ne also was

**[51:58]** ein Computer ist vereinfacht gesagt und

**[52:00]** die anderen Geräte sind dann eben nicht

**[52:02]** intelligent oder umgangssprachlich dumme

**[52:04]** Geräte und so ein Hub ist ein dummes

**[52:06]** Gerät das ist letztlich nur ein

**[52:07]** Verstärker also das gleiche Prinzip wie

**[52:09]** ein Gitarrenverstärker oder so die

**[52:11]** Musiker mögen es mir verzeihen den

**[52:13]** Vergleich aber es wird einfach ein

**[52:15]** Signal gelesen und mit mehr Wucht ne

**[52:19]** wieder ähäh an die anderen rausgesendet

**[52:22]** äh da gibt's über die Kabelstrecke eben

**[52:24]** so eine Dämpfung meinte ich eben so mit

**[52:26]** mehr Wucht also irgendwann ist es dann

**[52:27]** zu schwach wenn das Kabel zu lang wäre

**[52:29]** man kann nicht mehr richtig empfangen

**[52:31]** oder es wird zumindestens mehr Störungen

**[52:33]** geben ne und dafür gibt's diesen Hub da

**[52:35]** hat man sich einfach eingesteckt das

**[52:37]** nennt man dann Ports das S übrigens auch

**[52:39]** englische Wörter die außerhalb der

**[52:40]** Technik Bedeutung haben also ein Port

**[52:42]** ist ja ein Hafen und hier diese Ports

**[52:45]** sind diese Öffnungen wo ich dann

**[52:48]** die Kabel reinstecken kann und hab heißt

**[52:50]** auch so viel wie Umschlagplatz

**[52:52]** Marktplatz oder so ne also wo Dinge

**[52:54]** zusammenlaufen also heute die Logistiker

**[52:57]** sprechen auch von dem Port wenn sie

**[52:58]** Hafen meinen und dort gibt dann

**[53:00]** vielleicht so ein Hub wo dann die die

**[53:01]** Container umgeschlagen werden oder so ne

**[53:03]** also da hat man sich dieser dieser

**[53:05]** logistischen Sprache so ein bisschen

**[53:07]** bedient um dann Netzwerkkomponenten zu

**[53:09]** bezeichnen und dieser Hub verstärkt also

**[53:13]** das Signal und er löst auch das Problem

**[53:16]** wenn jetzt jemand z.B ein kaputtes Kabel

**[53:18]** hat und sich am Hub ansteckt dann ist er

**[53:20]** zwar weiterhin offline aber die anderen

**[53:22]** nicht also der H überträgt diese

**[53:25]** kabelstörung nicht auf die anderen

**[53:27]** ansonsten ist aber wirklich nur ein

**[53:29]** Verstärker ne also äh die ganzen Effekte

**[53:31]** auf dieser Zeichnung die sind immer noch

**[53:33]** da es gibt immer noch Kollision man kann

**[53:35]** immer noch mitlauschen auch wenn man

**[53:37]** nicht nicht sollte oder so ne und ähm

**[53:41]** wir haben auch keine Verbesserung des

**[53:43]** netzwerkdurchsatzes im Gegenteil also

**[53:45]** der hab würde vielleicht auch dazu

**[53:46]** verleiten dann immer mehr Teilnehmer

**[53:48]** hier zu verbinden ich kann auch den

**[53:51]** gesamten Strang in so ein hab stecken ne

**[53:54]** also könn ich z das hier so machen macht

**[53:57]** man heute nicht mehr um es gleich gesagt

**[53:58]** zu

**[53:59]** haben ne und

**[54:02]** ähm ne dann wäre jetzt hier vielleicht

**[54:04]** noch ein weiterer Strang und hier noch

**[54:06]** ein Strang ne und auch hier wieder

**[54:09]** weitere Teilnehmer also ich kann

**[54:10]** einzelne Teilnehmer oder auch nennen wir

**[54:12]** den mal a Strich oder so ähm oder auch

**[54:16]** ganze strenge in diesen habstecken ne

**[54:19]** aber alle bilden eine sogenannte

**[54:21]** collision Domain ne also die können

**[54:23]** kollidieren die können gleichzeitig

**[54:24]** senden das Wort sollte man also auch

**[54:26]** kennen aber da ma ich jetzt hier mal

**[54:28]** eine andere Farbe ne also was wir jetzt

**[54:31]** hier sehen ist eine collision

**[54:33]** Domain die teilen sich also im

**[54:35]** Halbduplex immer noch das busartige

**[54:41]** Medium aber erstmal war eine große

**[54:43]** Verbesserung so ein hab zu haben ne ich

**[54:45]** muss nicht mal dieses Kabel da also

**[54:46]** beiie muss man das do wirklich anbohen

**[54:49]** ne F hab F Yellow Cable nennt man das ne

**[54:52]** da hat man so eine borchablone D wird

**[54:54]** dann gebt diese Krokodilsklemmen oder

**[54:57]** wie die da heißen nee heißen anders Soor

**[54:59]** jetzt habe ich gerade egal jedenfalls

**[55:01]** das das war etwas das das habe ich immer

**[55:02]** Elektriker überlassen so weil ich damit

**[55:05]** überhaupt noch in Kontakt kam ganz so

**[55:06]** alt bin ich auch nicht und es war

**[55:08]** jedenfalls umständlich und da ging es

**[55:10]** das ja heute ein Kinderspiel also klar

**[55:12]** jedes Kind kann so ein schnappstecker

**[55:14]** einfach anstecken gut ist ne also die

**[55:17]** bilden wie gesagt so eine collision

**[55:19]** Domain über den hap verbunden

**[55:22]** und die Netzwerk steigt natürlich damit

**[55:26]** an ne okay das Gerät war aber schon mal

**[55:29]** ein gewisser Fortschritt ne

**[55:31]** ich kann habs auch dann hintereinander

**[55:33]** schalten ne die collision Domain wird

**[55:35]** dann immer größer ne muss ich aufpassen

**[55:37]** dass ich die maximale Kabellänge dabei

**[55:39]** nicht überschreite die verbesserte hab

**[55:41]** nämlich auch nicht also wie gesagt die

**[55:44]** kollisionsanfälligkeit wird hier nicht

**[55:45]** verbessert

**[55:47]** ne es ist heute eine überholte

**[55:50]** Technologie weil es eben eine

**[55:51]** Alternative gibt ne manchmal braucht man

**[55:53]** noch ein Hub und und dann ist wirklich

**[55:56]** schwer das zu besorgen z.B im Bereich IT

**[55:59]** sicherheit ist ein hab ein wertvolles

**[56:02]** Laborexperiment zum Lauschen also damit

**[56:04]** ich protokollanalyse machen kann

**[56:06]** Sicherheitsverfahren oder so und also

**[56:07]** sprich hacken kann auf auf Netzwerkebene

**[56:10]** da ist so ein Hub einfach mal Goldwert

**[56:12]** deswegen habe ich natürlich auch ein Hub

**[56:13]** in meinem Labor oder sogar mehr als

**[56:15]** einen

**[56:17]** ne ja wenn sie irgendwo einen im Keller

**[56:20]** noch finden oder so bei Oppa oder so

**[56:21]** können Sie uns gerne schenken manchmal

**[56:24]** brauchen man nämlich noch mal so neuen

**[56:26]** neuen alten

**[56:29]** gebrauchten diese Nachteile der

**[56:31]** collision Domain die war natürlich

**[56:33]** offenkundig hat haben auch damals schon

**[56:35]** gestört und dann war eben die der Wunsch

**[56:38]** da lass es doch bitte diese Domainen

**[56:41]** diese kollisionsdomainen collision

**[56:43]** Domains aufspalten ne dass wir sagen

**[56:45]** hier gibt's eine hier gibt's eine hier

**[56:47]** gibt's eine z.B pro Gebäude da kann über

**[56:50]** eine Arbeitsgruppe weil die

**[56:51]** kommunizieren doch eh untereinander mit

**[56:52]** ihrem palze mit Ihrem Drucker die die

**[56:55]** belasten das Netz also vieles davor war

**[56:57]** ja noch vor der Popularisierung des WWW

**[56:59]** ne also da gab's noch nicht dieses

**[57:01]** surfen aber man hat nch intern in der

**[57:03]** Firma oder im Labor oder wie auch immer

**[57:05]** kommuniziert ne lass uns das doch

**[57:07]** irgendwie auftrennen können wir da nicht

**[57:09]** ein Gerät kaufen dass das kann das war

**[57:12]** die Erfindung der Bridge so aus den 80er

**[57:14]** Jahren sehr teure

**[57:16]** Geräte heute fast lächerlich also jetzt

**[57:19]** wieder der Hinweis für die Profis wenn

**[57:21]** Sie die Bridge nicht kennen aber

**[57:22]** ansonsten netzwerkprofi ist es ist eine

**[57:24]** switch mit zwei Ports mehr kann das

**[57:27]** nicht ja aber jetzt erstmal für die

**[57:29]** anderen die Bridge ist also

**[57:31]** intelligentes Gerät die wird zwar

**[57:33]** benutzt wie so ein Hub also es wird

**[57:35]** einfach eingesteckt und die Pakete gehen

**[57:37]** von der einen auf die andere Seite als

**[57:39]** no zurück aber nur die Pakete die da

**[57:42]** auch hin gehören das ist jetzt der

**[57:43]** Unterschied der Hub ist letztlich ein

**[57:46]** Verstärker den Hub können sich

**[57:47]** vorstellen wie ein dickes Kabel ne was

**[57:49]** einfach nur anders gesteckt wird ne die

**[57:52]** Switch die empfängt das Paket lernt

**[57:56]** macadressen und die wird dann ne wir

**[57:59]** können das hier mal

**[58:00]** einzeichnen mal jetzt hätten wir hier

**[58:02]** noch eine Switch ja rot ist eigentlich

**[58:04]** ganz gut die wird jetzt hier auch

**[58:08]** eingesteckt die Switch oder der Switch

**[58:11]** jetzt habe ich auch schon wieder ich hör

**[58:12]** tatsächlich beides ich glaube ich habe

**[58:13]** heute wieder mal angefangen zu wechseln

**[58:16]** meistens sage ich doch der Switch ja

**[58:18]** aber englische Wörter haben auch nicht

**[58:20]** unbedingt ein Geschlecht ne und jetzt

**[58:23]** könnte hier auch ein ander Strang sein

**[58:26]** wieder sagen wir mal jetzt ist hier D

**[58:30]** hab den Buchstaben hab noch nicht

**[58:31]** vergeben sehr

**[58:33]** schön kann die Tafel jetzt nicht

**[58:35]** hochchben sie wissen warum hier ist

**[58:37]** jetzt D und E und jetzt wäre es so also

**[58:40]** D und E bildende collision Domain ne

**[58:42]** also hier unten gibt's auch noch eine

**[58:44]** aber hier ist eben die

**[58:46]** Grenze also hier ist dann collision

**[58:49]** Domain 2 und hier ist collision Domain 1

**[58:52]** äh ne und ähm das heißt die stören sich

**[58:55]** gegenseitig die nehmen sich Netzwerk

**[58:58]** Kapazität weg und die da oben auch

**[59:00]** zusammen mit noch den Teilnehmern über

**[59:02]** AP also im Funknetz ne aber wir haben

**[59:05]** jetzt hier zwei kollisionsdomainen weil

**[59:07]** der Switch schickt wirklich nur die

**[59:09]** Pakete nach oben die nach oben gehören

**[59:11]** also nur die macadressen die oben sind

**[59:13]** und auch noch broadcast also wenn alle

**[59:15]** Bits gesetzt sind also die

**[59:16]** Netzwerkadresse FF sechs Mal FF FF und

**[59:19]** so weiter das ist die broadcast Adresse

**[59:22]** das ist ein Paket was für alle zu

**[59:25]** empfangen ist z.B so eine Bekanntgabe

**[59:26]** hallo ich bin neuer Teilnehmer ich habe

**[59:28]** eine IP-Adresse sowas wird z.B über

**[59:30]** broadcast bekannt gegeben n sie schon

**[59:33]** mal verstehen warum braucht man

**[59:34]** broadcast für höher Protokolle ist es

**[59:35]** sehr praktisch das heißt das Switch mit

**[59:38]** broadcast natürlich dann in alle

**[59:39]** Richtungen immer weiterleiten aber

**[59:41]** ansonsten

**[59:43]** kennt er die macadressen von ABC und

**[59:45]** sogar die von den Notebooks oben hat sie

**[59:48]** eine Tabelle ne deswegen brauchche auch

**[59:50]** eine CPU oder zumindest irgende eine

**[59:52]** Möglichkeit wie ein Computer zu agieren

**[59:53]** Algorithmen auszu zu führen und

**[59:56]** die ja die Pakete für nach oben und nach

**[59:59]** unten um jetzt bei der Zeichnung zu

**[01:00:00]** bleiben werden also in zwei Tabellen

**[01:00:02]** verwaltet also die macadressen werden

**[01:00:04]** verwaltet und deswegen stören die sich

**[01:00:07]** nicht mehr und jetzt ist das auch die

**[01:00:09]** sind voneinander auch sozusagen

**[01:00:11]** abgeschottet per Switch also jetzt nicht

**[01:00:13]** verwechseln mit Firewall oder so ne aber

**[01:00:15]** wenn jetzt d& e kommunizieren dann

**[01:00:18]** können das ABC nicht mitlesen die

**[01:00:20]** müssten da zuerst den Switch

**[01:00:22]** manipulieren das lernen sie auch Sie mer

**[01:00:25]** wie das ach Entschuldigung jetzt weiß

**[01:00:27]** ich auch warum ich hier dauernd ach sie

**[01:00:28]** hätten mich mal korrigieren müssen ich

**[01:00:30]** rede die ganze Zeit von einer Bridge sag

**[01:00:33]** da ein Switch also ist nicht super

**[01:00:35]** schlimm weil eine Bridge ist wie gesagt

**[01:00:37]** sowas wie eine Vorstufe ein ganz

**[01:00:38]** einfacher Bridge Switch

**[01:00:41]** boah habe ich jetzt glaube ich die

**[01:00:43]** letzten vier bis 5 Minuten dauernd den

**[01:00:45]** falschen Begriff gesagt sorry ne also

**[01:00:47]** die Bridge lernt das was oben und unten

**[01:00:49]** macadressen ist und rennt diese

**[01:00:51]** Kollision auf

**[01:00:53]** ja

**[01:00:55]** genau das ist die Netzwerk Bridge ne oft

**[01:00:58]** wurde das eben verwendet so für für

**[01:01:00]** Etagen oder für ganze Gebäude meine

**[01:01:03]** Lieblingsvariante die ich damals

**[01:01:04]** spannend fand wird jetzt hier auf diesem

**[01:01:07]** Bild aber mehr visuell dargestellt jetzt

**[01:01:09]** einmal laserstreite Z Gebäude kommt das

**[01:01:12]** heißt es gab eine laserbdge und da

**[01:01:13]** konnte ich dann ein entferntes Gebäude

**[01:01:15]** ans Netzwerk anschließen und die hat

**[01:01:18]** also zwei Komponenten den beiden

**[01:01:20]** Gebäuden und über Laserstrahl werden die

**[01:01:22]** Daten übertragen also wird einmal so

**[01:01:24]** ausgerichtet ne da mit der Strahl auch

**[01:01:27]** die richtige Stelle trifft und dann

**[01:01:29]** entscheidet eben auch die Bridge ganz

**[01:01:31]** normal wie auch so eine inhous Bridge ne

**[01:01:33]** welche Pakete müssen nach oben welche

**[01:01:35]** nach unten und

**[01:01:37]** überträgt dann eben die Daten

**[01:01:39]** entsprechend ja jetzt reden wir wirklich

**[01:01:41]** ja 80er Jahre Ende 80er Jahre da gab's

**[01:01:43]** jetzt noch nicht sowas wie heute das

**[01:01:44]** überall Glasfaser liegt oder Leerrohre

**[01:01:46]** liegen ne wenn man neues Gebäude baut

**[01:01:48]** wird das ja alles sowieso Infrastruktur

**[01:01:50]** vernetzt ne dann war das auch die

**[01:01:52]** Möglichkeit auch die einzige Alternative

**[01:01:54]** wir zu einem langen ifanet was viele

**[01:01:56]** Nachteile hat und dann ist das natürlich

**[01:02:00]** ganz elegant zu sagen dann nehmen wir

**[01:02:02]** mal so ein Laserstrahl heißt aber wenn

**[01:02:04]** da ein Vogel durchfliegt also keine

**[01:02:06]** Sorge den passiert nichts aber dann

**[01:02:08]** haben Sie für einen ganz kurzen Zeitraum

**[01:02:10]** die die Netzwerkverkehr gestört also

**[01:02:12]** dann gut dafür gibt's ja diese

**[01:02:13]** Prüfsummen und diesen Overhead werden

**[01:02:16]** die Pakete halt neu geschickt und es

**[01:02:18]** gibt Fehlermeldungen oder so ne aber es

**[01:02:20]** ist natürlich hier schon unterbrechbar

**[01:02:22]** ne also es war auch nicht unbedingt

**[01:02:23]** sichtbar Licht aber ich wde trotzdem

**[01:02:26]** nicht reingucken ich glaube die hatte

**[01:02:28]** schon so ein bisschen Power also aber da

**[01:02:30]** habe ich jetzt so wenig Ahnung ob das

**[01:02:32]** jetzt wirklich das menschliche Auge auch

**[01:02:33]** beschätigen könnte aber im Zweifel würde

**[01:02:35]** ich immer davon ausgehen ja also gucken

**[01:02:37]** sie niemals in eine laserbdge rein wenn

**[01:02:38]** sie jetzt überlegen ob ich recht haben

**[01:02:40]** könnte oder nicht genau man könnte auch

**[01:02:43]** mit solchen Bridges tatsächlich dann

**[01:02:45]** Gebäudekomplexe kampusse und und ne sehr

**[01:02:48]** viel könnte theoretisch tausende oder

**[01:02:50]** 10tausende von Rechner vernetzen

**[01:02:52]** m macht man aber dann nicht weil wie

**[01:02:55]** gesagt gibt eh noch Layer 3 und höhere

**[01:02:56]** für die globale Vernetzung und da die

**[01:03:00]** sich auch eignen für inhaus Vernetzung

**[01:03:03]** hat man dann letztlich drauf verzichtet

**[01:03:05]** also ich weiß nicht wie groß mal diese

**[01:03:07]** gebridgten Netzwerke wurden Ende der

**[01:03:09]** 80er aber heute K keine mehr auf die

**[01:03:12]** Idee weil wir auch sehr preisgünstige

**[01:03:14]** Layer 3 Geräte haben das ist hier wieder

**[01:03:16]** der Punkt ja okay also diese Bridge

**[01:03:18]** wurde erfunden und die verbessert eben

**[01:03:21]** die Situation die der Hub eben

**[01:03:22]** tatsächlich nicht verbessern kann also

**[01:03:24]** der erleichtert vor allem die

**[01:03:26]** Verkabelung und die netzwerkstörungen

**[01:03:27]** auf kabelebene ansonsten macht er ja

**[01:03:29]** nichts ein bisschen Signalverstärkung

**[01:03:31]** das ich auch noch ein Vorteil kann ich

**[01:03:32]** länger die Kabel machen weil der habt

**[01:03:34]** dazwischen auch wie ein Repeater wirkt

**[01:03:36]** ne also es gab aber auch sogar explizite

**[01:03:38]** Repeater also

**[01:03:40]** Verstärker und ja das macht diese Bridge

**[01:03:43]** schon besser

**[01:03:45]** ne noch schöner wäre es aber wenn ich

**[01:03:47]** mal dieses Halbduplex irgendwie mal

**[01:03:50]** loswerden würde ne also der Wunsch war

**[01:03:53]** natürlich da zu sagen also das was eine

**[01:03:55]** Bridge kann das hätte ich gerne in jedem

**[01:03:57]** Rechner also das wirklich nur die Pakete

**[01:03:59]** bei ihm ankommen die für ihn bestimmt

**[01:04:01]** sind ne

**[01:04:03]** und ansonsten hat er eben das volle

**[01:04:05]** Netzwerk die vollen 10 oder 100 Mbit zu

**[01:04:08]** der Zeit für sich ne also das war der

**[01:04:11]** Wunsch ne dann haben natürlich die

**[01:04:14]** Einkäufer erstmal gesagt ja weißt du was

**[01:04:16]** eine Bridge kostet was soll denn so ein

**[01:04:18]** Ding kosten was du willst ne was jetzt

**[01:04:20]** beliebige Kombination auch erlaubt

**[01:04:22]** sozusagen a will mit D kommunizieren

**[01:04:24]** muss dann Bridge da geschaltet werden ne

**[01:04:26]** es müss also immer so eine Art Kabel

**[01:04:28]** geschaltet werden schalten auf Englisch

**[01:04:30]** to switch also der der Wunsch war eine

**[01:04:34]** Bridge also Nachfolge zu finden den

**[01:04:36]** sogenannten Switch der tatsächlich

**[01:04:39]** beliebige Kombinationen erlaubt ne alle

**[01:04:41]** sind verbunden wie an einem Hub aber es

**[01:04:43]** werden wirklich nur die Daten übertragen

**[01:04:45]** wo die macadresse eben übereinstimmt zum

**[01:04:47]** Empfänge also ein Gerät was lernt jeder

**[01:04:50]** Port hat auch eine macadresse oder

**[01:04:52]** mehrere und ähm das eben durchschleift

**[01:04:56]** entsprechend und sorry das Wort hatte

**[01:04:58]** ich eben jetzt ein paar mal zu früh

**[01:04:59]** verwendet das ist der sogenannte Switch

**[01:05:01]** genau nämlich die Bridge und der Switch

**[01:05:04]** also in der häufigsten Variante ich habe

**[01:05:06]** aber selbst schon Netzwerker die Switch

**[01:05:09]** sagen hören gibt's jemanden der sagt

**[01:05:10]** sein Chef sagt auch Switch mit

**[01:05:13]** weiblichem kurze Meldung ja okay also

**[01:05:16]** dann nicht wundern aber zumest so meiner

**[01:05:19]** Community ist es die Bridge und der

**[01:05:20]** Switch und so habe ich mir dann eben

**[01:05:22]** auch also überwiegend gewöhnt und das

**[01:05:26]** Gerät war da natürlich zunächst mal

**[01:05:28]** super teuer hat man nur eigentlich

**[01:05:30]** erstmal nur für fürs Server oder so ne

**[01:05:33]** die irgendwo jetzt prominent angebunden

**[01:05:34]** wurden dass die sich nicht auch noch

**[01:05:36]** eine kollisionsdomäne teilen mussten ne

**[01:05:39]** verwendet aber dann ist wieder dieser

**[01:05:40]** Effekt da was das schon hat mit Token

**[01:05:42]** Ring und anderen dann gibt's die ersten

**[01:05:44]** Geräte und dann finden die die Geräte

**[01:05:47]** toll dann gibt's mehr davon dann gibt's

**[01:05:48]** größere erstmal vier Ports acht Ports

**[01:05:50]** und vielleicht dann auch mal ein Switch

**[01:05:53]** mit 32 und heute kann man die sogar

**[01:05:56]** kaskadieren dann kommen sie auf hunderte

**[01:05:57]** von Ports ne und dann sinken die

**[01:06:01]** Produktionskosten dann wird noch mehr

**[01:06:02]** Innovation reingesteckt also mehr

**[01:06:04]** geforscht es werden also was die kosten

**[01:06:07]** dann stark senkt werden Komponenten dann

**[01:06:09]** speziell hergestellt also

**[01:06:10]** Halbleiterelemente hergestellt die

**[01:06:12]** speziell für diesen Switch gedacht sind

**[01:06:14]** ne das natürlich von derwicklung und von

**[01:06:17]** den Initialen Kosten her sehr viel aber

**[01:06:20]** gut wenn ich dann mal 100.000 davon

**[01:06:22]** verkaufe dann ist das wieder drin ne und

**[01:06:25]** dann äh fallen die Preise tatsächlich

**[01:06:27]** extrem was ich ja vorhin schon sagte

**[01:06:30]** heute können Sie bei Saturn oder

**[01:06:32]** Mediamarkt kriegt man anderen Anbieter

**[01:06:34]** Medion oder andere W keine Werbung

**[01:06:37]** machen also oder auch irgendwo keine

**[01:06:39]** Ahnung bei Galeria Kaufhof oder so

**[01:06:41]** können Sie einen Switch eben kaufen im

**[01:06:42]** zweistelligen Bereich ne also wenn er

**[01:06:45]** jetzt nicht zu viel Performance oder

**[01:06:46]** weitere Funktionen haben will ich weiß

**[01:06:48]** was kostet so ein einfacher vierport

**[01:06:50]** Switch 30 € oder noch weniger ne also

**[01:06:52]** jedenfalls nichts was jetzt als Invest

**[01:06:54]** empfinden wenn sie jetzt äh ja

**[01:06:56]** vielleicht ein Büro ausstatten oder so

**[01:06:58]** da sind andere Geräte oder Möbel dann

**[01:07:01]** doch teurer ne und das hat zwar einige

**[01:07:03]** Jahre gedauert bis da wirklich dieser

**[01:07:05]** Verfall da war aber es ist letztlich

**[01:07:08]** passiert weil so ganz einfach ist das

**[01:07:10]** nicht weil der Switch der empfängt ja

**[01:07:12]** mehrere ifnet Pakete gleichzeitig merkt

**[01:07:15]** do okay ich habe hier ein Paket für a

**[01:07:17]** von B das empfange ich gerade jetzt habe

**[01:07:19]** ich eins von C für denelben Empfänger

**[01:07:22]** das empfange ich auch gerade da muss ich

**[01:07:24]** das mal kurz speichern die

**[01:07:25]** hintereinander bringen diese

**[01:07:26]** Gleichzeitigkeit auflösen die dann beide

**[01:07:28]** abgeben und die Antworten auch wieder

**[01:07:30]** entsprech ne also das ist super parallel

**[01:07:33]** und er muss das dauernd so logistisch

**[01:07:35]** sortieren ne da steckt wirklich was

**[01:07:37]** dahinter das ist viel viel mehr als so

**[01:07:40]** ein Verstärker wie so ein Hub oder so ne

**[01:07:42]** aber gut dafür gibt's Algorithmen dafür

**[01:07:46]** gibt's dann Hardware und die hat man

**[01:07:48]** dann einfach entwickelt gebaut und immer

**[01:07:49]** besser gemacht ne also an einen solchen

**[01:07:52]** Switch können sie auch ifnet strenge

**[01:07:55]** anschließen ne wie auch an der Bridge

**[01:07:57]** also das wäre möglich ne dass sie auch

**[01:07:59]** viele Teilnehmer ne wie gesag sie können

**[01:08:02]** sich Switch einmal vorstellen wie Bridge

**[01:08:03]** mit noch mehr Ports ne viele Teilnehmer

**[01:08:05]** hier

**[01:08:07]** anschließen macht man aber nicht weil

**[01:08:09]** die sind so billig geworden dass heute

**[01:08:11]** praktisch jeder Teilnehmer einzeln sein

**[01:08:14]** Switchport

**[01:08:15]** bekommt und jetzt haben wir die

**[01:08:17]** Situation die sie als heute empfinden ne

**[01:08:19]** also gerade diejenigen von ih die

**[01:08:21]** netzwerkerfahrung haben vielleicht eine

**[01:08:22]** Berufsausbildung haben das was sie heute

**[01:08:25]** als Netzwerk bezeichnen ist ein

**[01:08:26]** sogenanntes vollgeswitchtes Netzwerk das

**[01:08:29]** heißt alle sind über ifanet und ein

**[01:08:32]** Switch

**[01:08:33]** angebunden damit gibt es Voll Duplex ne

**[01:08:36]** also jeder hat eine eigene sende und

**[01:08:38]** empfangsleitung der Switch kümmert sich

**[01:08:40]** um den Rest ne diese zeitlichen

**[01:08:42]** Kollision sie können aber mit dem vollen

**[01:08:44]** z.B 100 Mbit oder vollem 1 Gigabit auf

**[01:08:47]** diese Leitung psten und Ihre Daten dort

**[01:08:50]** abgeben ne alles weitere macht der

**[01:08:53]** Switch ne das war so praktisch also als

**[01:08:56]** das erstmal in die Nähe kam also es hat

**[01:08:59]** vielleicht am Anfang noch ein Vielfaches

**[01:09:01]** gekostet von dem von dem von dem Hub ne

**[01:09:03]** aber als es so in diese Nähe kam Leute

**[01:09:06]** gesagt hier Kauf kein Hub mehr es gibt

**[01:09:08]** jetzt diesen super coolen Switch ne den

**[01:09:10]** kaufen wir einmal dann verdoppelt sich

**[01:09:12]** oder verzehnfacht sich od mit anzah der

**[01:09:14]** Teilnehmer zumindest gefühlt

**[01:09:16]** vervielfacht sich dann der

**[01:09:17]** Netzwerkdurchsatz weil wir uns ja nicht

**[01:09:19]** mehr gegenseitig dazwischen funken ne

**[01:09:21]** das wollen wir haben ne und

**[01:09:24]** der Preis sank eben weiter jetzt wissen

**[01:09:26]** Sie was passiert dann kauft natürlich

**[01:09:28]** kein Dödel mehr ein H ne also wär man ja

**[01:09:31]** blöd das Ding hat ja praktisch nur

**[01:09:33]** Vorteile es gibt ein zwei ganz ganz

**[01:09:36]** kleine Nachteile das werden eine Übung

**[01:09:37]** noch mal machen also eins hatte ich ja

**[01:09:39]** schon gesagt z.B für Laborexperimente

**[01:09:41]** brauchen wir manchmal ein Hub ne also

**[01:09:43]** aber im Wesentlichen in der gelebten

**[01:09:46]** Praxis hat ein Switch nur Vorteile und

**[01:09:48]** dann habt nur Nachteile also haben die

**[01:09:51]** Leute noch Switches gekauft und und die

**[01:09:53]** Nachfrage nach habs die ging quasi auf

**[01:09:55]** Null zurück ne dann so wie wenn Sie die

**[01:09:58]** Nachfrage nach Diesel PKWs wenn wenn es

**[01:10:01]** keine dieseltankstellen mehr gibt oder

**[01:10:02]** so die ist dann auch noch auf wenige

**[01:10:04]** Exemplare beschränkt oder so irgendwann

**[01:10:07]** mal in der Zukunft ne so ähnlich ist das

**[01:10:09]** hier auch also Hubs können sie deswegen

**[01:10:12]** auch heute vor allem gebraucht kaufen

**[01:10:15]** und selbst gebraucht sind sie heute dann

**[01:10:17]** teurer als Switches ne also eigentlich

**[01:10:20]** widersinnig die Herstellungskosten waren

**[01:10:22]** wahrscheinlich auch deutlich niedriger

**[01:10:23]** aber ist halt dann selten geworden ne

**[01:10:25]** gut so wie heute vielleicht jemanden

**[01:10:27]** alten commodoreo 64 oder so kauft so

**[01:10:29]** Liebhaber oder so der ist dann auch

**[01:10:30]** teurer als ein Notebook mit mit ganz

**[01:10:32]** vielen tellen Fähigkeiten aber gut der

**[01:10:35]** willerhält so ein altes Gerät aus

**[01:10:36]** irgendwelchen Gründen also Liebhaberei

**[01:10:38]** oder wie gesagt beim Hub für ganz wenige

**[01:10:41]** sehr spezielle Anwendungen brauche ich

**[01:10:43]** mal wirklich ein Hub Latenz wä ich noch

**[01:10:47]** erwähnenswerter Punkt ne so ein so ein

**[01:10:49]** Hub hat nämlich quasi keine Latenz das

**[01:10:51]** ist ja nur so ein Verstärker so analog

**[01:10:53]** wie so ein dickeres Kabel oder so der

**[01:10:56]** Switch muss ich ja die Pakete

**[01:10:58]** angucken also das wäre jetzt sozusagen

**[01:11:00]** hier der Nachteil aber ansonsten das

**[01:11:03]** machen wir eine Übung noch mal etwas

**[01:11:04]** genauer ansonsten wie gesagt heute alles

**[01:11:07]** voll geswitcht ne also sieht so aus wie

**[01:11:09]** unten rechts ne also jeder PC ist mit

**[01:11:12]** einem Kabel zum Switch geführt

**[01:11:14]** dazwischen gibt manchmal noch solche

**[01:11:15]** sogenannten Patchfelder ne also das ist

**[01:11:17]** aber letztlich nur Kabel zu Kabel damit

**[01:11:19]** ich das einfacher stecken kann nur wer

**[01:11:21]** sich jetzt wundert hat schon mal

**[01:11:22]** Patchfeld gehört so deswegen heißen

**[01:11:24]** diese Kabel auch oft Patch Kabel diese

**[01:11:26]** ianet Kabel so in der gelebten Praxis ne

**[01:11:28]** aber letztlich also führt ein Kabel vom

**[01:11:31]** PC eventuell mit zwischen gesteckten

**[01:11:34]** Patchfeld direkt zum

**[01:11:36]** Switch das ist cool das funktioniert das

**[01:11:39]** ist schnell alle diese Nachteile es gibt

**[01:11:41]** keine collisions Domains mehr bzw jeder

**[01:11:44]** PC ist eine einzige ein Teilnehmer

**[01:11:47]** Kollision Domain der Begriff verliert

**[01:11:49]** damitich seine Bedeutung und alle sind

**[01:11:52]** zufrieden bis auf eine Gruppe und da

**[01:11:54]** werden vielleicht sogar welche nicken

**[01:11:56]** die wirklich so eine Berufsausbildung

**[01:11:57]** gemacht haben oder den Bereich tätig

**[01:11:59]** waren wer so ein bisschen leidet unter

**[01:12:01]** dieser

**[01:12:02]** Innovation sind so Elektriker oder

**[01:12:05]** Fachinformatiker die diese Verkabelung

**[01:12:08]** machen müssen das führt nämlich

**[01:12:09]** letztlich zu einer extrem großen

**[01:12:12]** Sternverkabelung ne deswegen noch mal

**[01:12:14]** der Hinweis auch heute sehen

**[01:12:15]** netzwerkpläne irgendwie so aus so

**[01:12:17]** ähnlich wie das also der Tafel etwas

**[01:12:19]** unbeholfen aber wir machen heute oft

**[01:12:22]** sehen Sie das ne so langen wer die

**[01:12:24]** Teilnehmer eingezeichnet das heißt wir

**[01:12:26]** zeichnen das immer noch so wie Inet

**[01:12:27]** Strang meinen damit aber muss man auf

**[01:12:31]** dazu sagen ist das Layer 2 Layer 3 oder

**[01:12:33]** so aber meinen damit also ein Switch das

**[01:12:36]** heißt dieser Strich wä m aktuellen

**[01:12:38]** Netzwerkplan ein Switch wo alle

**[01:12:40]** angeschlossen sind und dann können Sie

**[01:12:42]** direkt auf Layer 2 also auf Inet

**[01:12:44]** miteinander kommunizieren Voll Duplex ne

**[01:12:48]** und das heißt aber natürlich das

**[01:12:51]** netzwerkquipment ist heutzutage meistens

**[01:12:53]** in so einem Raum so Keller Erdgeschoss

**[01:12:56]** wo auch die Server stehen dann der

**[01:12:57]** sogenannte Serverraum der erfüllt dann

**[01:12:59]** gewisse Bedingungen ne das weiß nicht

**[01:13:01]** wer von ihnen war schon mal ein

**[01:13:03]** Serverraum okay vielleicht ein Drittel

**[01:13:05]** oder so ne dann kennen Sie das ne also

**[01:13:08]** ein guter Serverraum der hat keine

**[01:13:09]** Fenster der hat eine redundante

**[01:13:11]** Klimatisierung hat eine

**[01:13:12]** unterbrechungsfreie Stromversorgung so

**[01:13:14]** paar Eigenschaften im Extremfall sogar

**[01:13:16]** eine Löschanlage und andere tolle Dinge

**[01:13:18]** ne dort werden diese Computer und

**[01:13:21]** Netzwerkgeräte konzentriert die auch oft

**[01:13:24]** dann tatsächlich in so ein Serverraum

**[01:13:25]** sind oft Millionenwerte also nur die

**[01:13:27]** Hardware ganz abgesehen von den Daten

**[01:13:29]** die ih vielleicht auch was wert sind

**[01:13:31]** aber das wird entsprechend konzentriert

**[01:13:33]** und soll natürlich auch stabil laufen

**[01:13:35]** und jetzt nicht wegen der

**[01:13:36]** stromschwankung dass plötzlich alle

**[01:13:38]** Geräte da rebooten das wir man nicht

**[01:13:39]** haben ne dort laufen dann eben die Kabel

**[01:13:42]** zusammen aber auch wenn heutige

**[01:13:44]** Netzwerkkabel vergleichsweise dünn sind

**[01:13:46]** we ich 4 5 mm im Durchmesser oder noch

**[01:13:48]** weniger gibt sogar zum Teil sogar flach

**[01:13:51]** ne in der Summe ne wenn dann erstmal so

**[01:13:54]** über die verschiedeneen Stockwerke und

**[01:13:56]** Böden und Decken und über diese Kabel

**[01:13:58]** zusammenkommen kommt am Ende doch so ein

**[01:14:00]** kleiner Baumstamm an im im Serverraum

**[01:14:03]** und da hatte ich ja schon welche gesehen

**[01:14:04]** das war über 1 Meter so ne also alles

**[01:14:06]** wenn man die alle so zusammengebunden

**[01:14:08]** hätte Durchmesser also das ist nicht

**[01:14:10]** mehr so leicht zu händeln ne also wenn

**[01:14:12]** man das neu macht sieht das dann so aus

**[01:14:14]** wie links die werden also feinsäuberlich

**[01:14:16]** gelabelt kriegen so ne da so so so ein

**[01:14:18]** kleinen wie so ein aufkleberchen oder so

**[01:14:20]** wo die Zug gehören damit man die auch

**[01:14:22]** später findet kann ja mal ein Kabel

**[01:14:23]** kaputt sein dann muss man das

**[01:14:25]** entsprechend erneuern schön

**[01:14:26]** zusammengebunden und dann sieht das echt

**[01:14:28]** h hübsch aus wie links

**[01:14:30]** ähm manchmal nutzt man auch verschiedene

**[01:14:33]** Farben wie in der Mitte we ich so gelb

**[01:14:35]** für klein und blau für server to server

**[01:14:37]** z.B also ist jetzt kein Standard aber so

**[01:14:39]** eine Möglichkeit das zu machen dann

**[01:14:41]** findet man sich leichter zurecht aber es

**[01:14:43]** kommen dann doch oft Änderung dass

**[01:14:45]** jemand sagt ah wir haben neuen Router

**[01:14:46]** gekauft neue firball hier gibt's ein

**[01:14:48]** paar Änderungen kannst du mal das

**[01:14:49]** Netzwerk umstecken und dann sieht das so

**[01:14:51]** aus wie rechts und das finde ich

**[01:14:54]** erstaunlich das ist wirklich

**[01:14:56]** Herausforderung selbst bei Unternehmen

**[01:14:58]** also wo ich mal Serverraum geguckt habe

**[01:15:00]** die sehr sauber waren also ne die alles

**[01:15:03]** super geputzt alle Hardware neu alle

**[01:15:04]** Blenden erneuert ne also die haben

**[01:15:07]** überhaupt nicht geschlurt wenn man dann

**[01:15:09]** hinter die Server guckt also of sagen

**[01:15:10]** die oh da wollen sie jetzt nicht gucken

**[01:15:12]** Herr Grevel ich doch und weil man sieht

**[01:15:15]** meistens ist auf der Rückseite die

**[01:15:16]** Verkabelung das mE jetzt mit dahinter

**[01:15:18]** die Schränke stehen ja frei die stehen

**[01:15:20]** also nicht unbedingt an der Wand da ist

**[01:15:21]** schon noch ein 2 m Abstand Z Wand ne

**[01:15:24]** dann sieht das so aus einfach weil das

**[01:15:27]** Work in Progress ist ne

**[01:15:29]** und wirklich Raum zu vermeiden und

**[01:15:32]** irgendwann sagt dann der itleiter hier

**[01:15:33]** Leute das sieht aus wie Hulle das kann

**[01:15:35]** so nicht bleiben also das ist ja auch

**[01:15:36]** ein Nachteil ne ich je mehr das

**[01:15:38]** Durcheinander ist desto schwieriger wird

**[01:15:40]** ja auch danach die neue Verkabelung die

**[01:15:43]** Störungssuche oder ähnliches dann sagt

**[01:15:45]** er mach das mal bitte neu das soll so

**[01:15:46]** wieder aussehen wie links ne also alle

**[01:15:48]** Kabel mal ziehen Label abgleichen schön

**[01:15:50]** glatsch einmal ne und neu anschließen

**[01:15:54]** und D hinten ist doch ein Azubi der hat

**[01:15:55]** heute nichts zu tun ne und der wird

**[01:15:58]** jetzt auch die nächsten Woche nichts

**[01:15:59]** anderes zu tun haben ne der macht hier

**[01:16:01]** so eine neu Verkabelung ne ich glaube

**[01:16:04]** ich hatte das schon mal gefragt aber ich

**[01:16:05]** finde das so eine schöne Sache wer von

**[01:16:07]** ihnen musste schon mal so eine neu

**[01:16:08]** Verkabelung machen von dem Server REC 1

**[01:16:11]** 2 3 glaube ich ja also dann glaube ich

**[01:16:15]** würden sie mir zustürmen es ist nicht

**[01:16:17]** vergnügungsteuerpflichtig ne und das so

**[01:16:19]** der Moment wo man sagt ich studiere

**[01:16:20]** lieber Informatik und dann habe ich

**[01:16:22]** andere Leute die

**[01:16:23]** machen für mich diese serververkabelung

**[01:16:25]** aber Vorsicht auch der Informatiker die

**[01:16:28]** Informatikerin müssen das auch mal

**[01:16:29]** können und auch mal machen also sie

**[01:16:32]** können auch nicht alles an den

**[01:16:33]** Praktikanten delegieren weil der hat ja

**[01:16:34]** keine Ahnung also ich meine wenn der

**[01:16:36]** jetzt gerade mal zwei Wochen Praktikum

**[01:16:37]** macht oder so versteht ja gar nicht i

**[01:16:40]** Netzwerke okay also wie gesagt das das

**[01:16:43]** ist ein eine Konsequenz der folgwitchten

**[01:16:47]** Netzwerke alle Kabel gehen an eine

**[01:16:49]** zentrale Stelle ne den Serverraum

**[01:16:52]** meistens oder gibt dann etagenverteiler

**[01:16:54]** das wie so eine Art kleiner Serverraum

**[01:16:56]** pro Etage oder so und dort kommen dann

**[01:16:58]** wirklich so Baumstämme an

**[01:17:00]** zusammengeführten Kabel an das hei diese

**[01:17:03]** Vorteile die wir mal hatten dieser

**[01:17:05]** Strang ne den Strang konnten wir sehr

**[01:17:08]** schön lang irgendwo führen durch

**[01:17:09]** verschiedene Räume sogar innerhalb eines

**[01:17:11]** Raumes ne der musste aber nur einmal

**[01:17:13]** dann ankommen bei der Bridge oder sonst

**[01:17:15]** wie dieser Vorteil ist weg ne gut aber

**[01:17:18]** wie gesagt die anderen Vorteil sind so

**[01:17:20]** groß dann ist es eben so und heute haben

**[01:17:23]** wir e Profis die solche Verkabelung

**[01:17:25]** hinbekommen ne da gibt sogar Webseiten

**[01:17:27]** wo die sich gegenseitig feiern also sor

**[01:17:29]** das heißt jetzt einfach so cable porn

**[01:17:31]** nennt sich das also es gibt Menschen die

**[01:17:33]** erfreuen sich an besonders gut

**[01:17:35]** gelabelten farblich sortierten schö

**[01:17:37]** geführten Kabeln und wenn die ihren

**[01:17:39]** Serverraum noch ein paar Wochen dann neu

**[01:17:41]** verkabelt haben machen die ein Foto und

**[01:17:42]** stellen das ein und un diesem Stichwort

**[01:17:44]** finden s solche Fotos und dann geben die

**[01:17:46]** sich gegenseitig Noten ne also gerade

**[01:17:48]** noch das mit den Farben kann man nürlich

**[01:17:50]** Biss belebig weit ma sieh das aus wie so

**[01:17:51]** ein Regenbogen oder so ne

**[01:17:53]** das wird scherzhaft ebeno cable porn

**[01:17:56]** genannt gut zum Abschluss mehr Stoff

**[01:17:59]** wollte ich heute nicht bringen wollte

**[01:18:00]** ich mal kurz mit ihnen üben dass sie mal

**[01:18:02]** diese Begriffe ne h Bridge Switch schön

**[01:18:05]** auseinander halten so ähnlich wie ich

**[01:18:07]** heute wo ich ein paar Minuten

**[01:18:08]** versprochen hatte also okay wir haben

**[01:18:10]** jetzt hier einen Switch den sehen Sie in

**[01:18:12]** der Mitte und da sind jetzt verschiedene

**[01:18:14]** ifnet strenge angeschlossen ne wie

**[01:18:17]** gesagt das ist etwas was es heute

**[01:18:19]** praktisch nicht mehr gibt aber warum es

**[01:18:21]** das nicht mehr gibt das wird dieser dann

**[01:18:23]** eben auch noch mal verdeutlicht ne also

**[01:18:25]** jetzt haben wir rechts ein Notebook ne

**[01:18:28]** das druckt auf dem Drucker der Drucker

**[01:18:30]** der ist unten links ne sehen sie doch

**[01:18:32]** auch so wie ich ja

**[01:18:33]** genau wer kann jetzt

**[01:18:37]** alles das Notebook beim Drucken

**[01:18:40]** ablauschen also dasusagen auch den

**[01:18:41]** Ausdruck damit irgendwie klauen kopieren

**[01:18:44]** wie auch immer ne wie so eine Art

**[01:18:46]** Sicherheitsfrage aber die jetzt hier

**[01:18:48]** speziell diese Technologie also wer

**[01:18:50]** bekommt diese Daten alles mit Ja

**[01:18:53]** der PC

**[01:18:54]** der SE genau sorry ich muss ein

**[01:18:57]** Wiederholen der PC unten links genau der

**[01:18:59]** sieht das ja wer noch mit

**[01:19:05]** und mit

**[01:19:08]** dem gedruckt sollte W W noch mal der

**[01:19:10]** drucken war das der Notebook oder das

**[01:19:12]** Notebook rechts genau also das meint das

**[01:19:15]** PC links vom Notebook genau und die

**[01:19:17]** beiden Rechner unten Notebook und

**[01:19:19]** zweiter Rechner genau diese drei Rechner

**[01:19:23]** können alle diesen Druckvorgang

**[01:19:24]** sozusagen belauschen also bekommen alle

**[01:19:27]** diese Datenpakete können dann auch wenn

**[01:19:29]** da jetzt nicht irgendwie Verschlüsselung

**[01:19:30]** oder irgendwas mit inkludiert wurde ins

**[01:19:33]** Protokoll können also auch diesen

**[01:19:35]** Ausdruck für sich machen ne also könnten

**[01:19:37]** sich eine Kopie dieser Ausdrucke

**[01:19:39]** sozusagen besorgen

**[01:19:41]** einfach weil wir jetzt hier äh diese äh

**[01:19:45]** ja netzwerkstrenge haben auf denen halt

**[01:19:48]** diese busteechnologie diese Halbduplex

**[01:19:50]** Technologie betrieben wird ja genau

**[01:19:53]** genau ansonsten funktioniert das aber

**[01:19:55]** also wie gesagt sie können auch an ein

**[01:19:57]** Switchport mehrere Teilnehmer ne also

**[01:20:01]** dieses Protokoll funktioniert do es wird

**[01:20:02]** doch manchmal ausgenutzt es gibt doch

**[01:20:04]** heute Geräte die haben dann mehrere

**[01:20:05]** macadressen das verwendet man z.B zu für

**[01:20:08]** Fehlerkorrekturen für Redundanz ne für

**[01:20:10]** spezielle Serveranwendungen die machen

**[01:20:13]** sich das zu nutze das ifnet auch noch

**[01:20:16]** funktioniert mit mit strengngen dass

**[01:20:19]** also ein Switch auch mehrere macadressen

**[01:20:21]** pro Port lernen kann und verwenden das

**[01:20:24]** eben zu anderen Zwecken genau das ist

**[01:20:26]** dann so ein Punkt wo es wichtig ist die

**[01:20:27]** Historie zu kennen sonst kennen sie gar

**[01:20:29]** nicht auf die Idee so eine

**[01:20:30]** protokollerweiterung vorzuschlagen sie

**[01:20:32]** müssen erstmal wissen dass die

**[01:20:33]** Netzwerkkomponenten das unterstützen

**[01:20:36]** okay aber das ist tlich Lösung jetzt

**[01:20:38]** hier noch mal also insgesamt 2 + 3 also

**[01:20:40]** fünf Teilnehmer sind in diesen

**[01:20:42]** kollisionsdomänen das heißt neben den

**[01:20:44]** beiden die miteinander kommunizieren

**[01:20:46]** haben sie drei weitere die die

**[01:20:48]** Kommunikation mitlauschen

**[01:20:51]** können

**[01:20:53]** okay letzte übungsfrage dazu das ist

**[01:20:55]** schon ganzes Gedankenexperiment ne also

**[01:20:58]** wir könnten jetzt natürlich jetzt wo wir

**[01:21:00]** Switche haben brauch ich mal wieder blau

**[01:21:03]** oder

**[01:21:04]** so könnten wir ja so ein riesengroßes

**[01:21:07]** Netzwerk machen haben wir das schon mal

**[01:21:10]** diskutiert ich habe ein leichtes

**[01:21:12]** déjàvu vielleicht ein déjàvu vom letzten

**[01:21:14]** Jahr das ist so ein Problem bei bei

**[01:21:16]** Jahreswechsel ne und jetzt können man

**[01:21:19]** z.B sagen hier wäre so ein Switch dann

**[01:21:21]** ist jetzt hier irgendwie

**[01:21:23]** alle Firmen in Camp lindford ne alle im

**[01:21:26]** sonstigen Kreis Wesel und hier keine

**[01:21:29]** Ahnung was gibt's noch für Städte in der

**[01:21:30]** Nähe Duisburg ne man könnte sagen es

**[01:21:33]** gibt hier so ein großen T Telekom Switch

**[01:21:36]** od gibt's wirklich ab die meine jetzt

**[01:21:37]** wieder was anderes mit Switch aber wir

**[01:21:39]** bleiben jetzt mal beim EV netwitch ne

**[01:21:41]** und sagen dann ist Ihre Firma das ganze

**[01:21:43]** was ich hier links so nach und nach

**[01:21:45]** gezeichnet habe könnte ja eine Firma

**[01:21:46]** sein oder eine Hochschule dann ist die

**[01:21:48]** Hochschule hier mit dem Switch verbunden

**[01:21:50]** mit dem Kali Switch ne oder unterswitch

**[01:21:53]** ne und der hat dann Verbindungen nach

**[01:21:55]** draußen vielleicht sogar hier nach

**[01:21:56]** Frankfurt noch zu irgendeinem

**[01:21:58]** riesenswitch oder so

**[01:22:00]** ne und das wäre also gibt's ja heute

**[01:22:03]** auch diese riesengroßen Router sind das

**[01:22:05]** natürlich in Frankfurt so wie dezx und

**[01:22:07]** weitere und dann würde man das hier

**[01:22:10]** verbinden

**[01:22:11]** ne warum funktioniert das nicht falls

**[01:22:14]** die Frage schon mal gestellt habe sorry

**[01:22:15]** aber dann wä es halt Wiederholung warum

**[01:22:18]** würde man über diese Layer 2 Switch

**[01:22:20]** Technologie nicht Anst eben ein globales

**[01:22:24]** Internet zu erzeugen

**[01:22:27]** ne deswegen hat das Internet noch andere

**[01:22:29]** Protokolle warum gibt's hier

**[01:22:31]** Schwierigkeiten

**[01:22:36]** ja das geht ja nicht mehr das ist der

**[01:22:39]** große Vorteil beim Switch ne es ist ja

**[01:22:41]** Voll Duplex und keine collision Domain

**[01:22:44]** mehr das heißt die können auch nicht

**[01:22:46]** mitlauschen aber gut dass noch mal

**[01:22:48]** angesprochen haben also der Switch löst

**[01:22:50]** tatsächlich dieses mitlauschproblem aber

**[01:22:52]** sie haben t auch nicht völlig Unrecht

**[01:22:55]** als Angreifer um das vorwegzunehmen was

**[01:22:57]** im vierten Semester lernen kann ich

**[01:22:59]** natürlich den Switch auch übertöppeln

**[01:23:01]** und sagen übrigens habe ich ganz viele

**[01:23:02]** andere macadressen gibt mir die Pakete

**[01:23:04]** auch und dann kriege ich die auch ne

**[01:23:06]** also von daher haben sie auch ein

**[01:23:07]** bisschen recht ne aber grundsätzlich von

**[01:23:09]** der Technologie her kann ich nicht

**[01:23:11]** mitlauschen

**[01:23:14]** jawerk der sehroh Belastung hätte

**[01:23:18]** Leistung und man hätte ja von jedem

**[01:23:21]** Punkt immer n ein was dann afallen könte

**[01:23:24]** sofort an der Stelle genau jetzt die

**[01:23:28]** Argumente erstmal sehr hohe Last weil

**[01:23:29]** dies Switch ja quasi die gesamte

**[01:23:31]** Kommunikation vom kreiswesel oder so

**[01:23:33]** irgendwie übernehmen müsste das wäre so

**[01:23:35]** ein Punkt ne und genau wenn er ausfiele

**[01:23:37]** entsprechend auch

**[01:23:39]** ja würde das hier das gesamte Teilnetz

**[01:23:42]** ausfallen das ist zwar inhaltlich

**[01:23:44]** richtig was sie sagen aber das ist nicht

**[01:23:46]** das Entscheiden Argument weil das hat

**[01:23:47]** der Router heute auch das Problem dafür

**[01:23:50]** gibt's dann Protokolle dass ich Router R

**[01:23:52]** und dann auslegen kann dass es andere

**[01:23:53]** Routen gibt

**[01:23:55]** deswegen also sagen wir mal halbrichtig

**[01:23:57]** oder die die Idee würde das Problem

**[01:23:58]** halbl lösen

**[01:24:00]** ich müsste jetzt hier wenn ich

**[01:24:02]** tatsächlich auf Layer 2 so ein

**[01:24:03]** weltweites Netz machen möchte was ich

**[01:24:06]** aus guten Gründen natürlich nicht mache

**[01:24:07]** ne müsste ich mir irgendwie so eine

**[01:24:09]** redundanztechnologie überlegen dass die

**[01:24:11]** auch über andere Switche weitergehen

**[01:24:13]** können aber grundsätzlich kann man

**[01:24:14]** Switche kaskadieren es gibt auch

**[01:24:16]** Protokolle die dann so ein Spanning Tree

**[01:24:18]** z.B ne das das lernen sie dann auch in

**[01:24:20]** mat oder algorimen und Datenstrukturen

**[01:24:22]** die dann auch Routen innerhalb dieser

**[01:24:24]** Kommunikation wieder bestimmen ne also

**[01:24:27]** solche Technologien gibt es also das

**[01:24:29]** wäre noch nicht das Killer Kriterium

**[01:24:32]** also redundante Switch kriege ich hin

**[01:24:34]** ich kriege auch spending tree also ich

**[01:24:35]** krieg Routen hin auch wenn ich noch kein

**[01:24:37]** Router habe aber die Funktionalität

**[01:24:39]** würde ich noch hinbekommen aber was wäre

**[01:24:41]** das große

**[01:24:43]** Problem

**[01:24:50]** ja genau ich habe unf viele macadressen

**[01:24:53]** und das ist auch der Unterschied zu

**[01:24:54]** einem Router ein Router muss nicht alle

**[01:24:56]** IP-Adressen um das vorwgzunehmen ne wir

**[01:24:59]** benutzen ja Router für die weltweite

**[01:25:00]** Kommunikation ein Router muss nicht alle

**[01:25:02]** IP-Adressen auf der ganzen Welt kennen

**[01:25:04]** der muss nur wissen ne der Bereich hier

**[01:25:07]** geht nach Osten der Bereich hier geht

**[01:25:09]** nach Norden also wenn das jetzt

**[01:25:10]** irgendwie so geographisch wäre der wird

**[01:25:12]** das so ähnlich machen wie bei

**[01:25:13]** Postleitzahlen ne sie können einen Brief

**[01:25:16]** abgeben und dann wird er erstmal

**[01:25:17]** verarbeitet im ersten Schritt weiß

**[01:25:19]** keiner wo diese Straße ist aber man weiß

**[01:25:21]** halt die postzahl mit ein A beginnt muss

**[01:25:24]** das muss der Brief nach Süden oder so ne

**[01:25:26]** und das geht eben nicht beim Switch der

**[01:25:29]** müsste im Prinzip alle macadressen

**[01:25:31]** weltweit kennen ne und wenn jetzt

**[01:25:33]** irgendwo in sag mal Florida ein Student

**[01:25:37]** jetzt sein Notebook da verbindet und die

**[01:25:40]** macadresse dort bekannt macht dann

**[01:25:42]** müsste man eigentlich global sagen okay

**[01:25:44]** Notebook XY folgende macadresse ne ist

**[01:25:47]** jetzt hier in Florida und die müsste

**[01:25:50]** dann über den FFM

**[01:25:52]** rausgeschickt werden wie soll denn das

**[01:25:54]** gehen wie wollen Sie denn Millionen oder

**[01:25:57]** heute geht's ja schon Milliardenbereich

**[01:25:58]** fast ne also Hunderten von Millionen von

**[01:26:01]** Teilnehmern mitteilen dass da gerade

**[01:26:03]** eine neue mecadresse in Florida

**[01:26:04]** eingesteckt wurde oder in Kamp lindf

**[01:26:06]** oder so das funktioniert nicht und

**[01:26:08]** keiner will dir auch speichern diese

**[01:26:10]** Millionen von macadressen also das

**[01:26:12]** kriegt man vielleicht noch hin jetzt ne

**[01:26:14]** also ein paar megaby zu speichern aber

**[01:26:16]** da immer wieder reinzugucken das zu

**[01:26:17]** aktualisieren und das überall auf der

**[01:26:19]** Welt das ist eine Sollbruchstelle ne

**[01:26:22]** also das würde nicht funktionieren und

**[01:26:24]** aus diesem Grund braucht man eben

**[01:26:26]** Protokolle die dann Layer 3 bilden die

**[01:26:28]** den Switch entlasten so dass der vor

**[01:26:30]** allem seine lokale ne also das was ich

**[01:26:34]** hier geschrieben habe ist jetzt n

**[01:26:36]** Gedankenexperiment das machen wir nicht

**[01:26:38]** deswegen Streich ich jetzt immer durch

**[01:26:39]** nur falls das jemand abgemalt hat ne

**[01:26:42]** also kann man sich vorstellen würde in

**[01:26:45]** der Praxis nicht funktionieren für

**[01:26:47]** kreiswesel wird's wohl noch gehen ne

**[01:26:49]** also paar hunderttaus Rechner das

**[01:26:51]** kriegen wir wohl noch hin global never

**[01:26:54]** ever ne also das hat hier einfach so

**[01:26:56]** eine so eine ausdehnungsgrenze ne und

**[01:26:59]** aus diesem Grund lernen wir dann auch

**[01:27:01]** nächste Woche die Layer 3

**[01:27:03]** Protokolle vielen Dank fürs Mitmachen

**[01:27:06]** wir sehen uns gleich nachmittags in der

**[01:27:09]** Übung und ansonsten nächste Woche eine

**[01:27:12]** Vorlesung

