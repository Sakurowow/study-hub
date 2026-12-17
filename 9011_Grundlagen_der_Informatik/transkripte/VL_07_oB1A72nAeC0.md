# Grundlagen der Informatik und Computernetze (VL 07): Hardware, Historie, Maschinensprache, Assembler

- **Video-ID:** `oB1A72nAeC0`
- **URL:** https://www.youtube.com/watch?v=oB1A72nAeC0&list=PLqIUu1-N8ToP3QLuDxn7EvKLoxeKfEXyU&index=7
- **Abschnitt:** Vorlesung 07
- **Sprache:** de (automatisch (ASR))

## Transkript

**[00:03]** ja schönen guten Morgen begrüße sie zur

**[00:06]** siebten Vorlesung das heißt übrigens die

**[00:09]** haben jetzt ungefähr

**[00:11]** Halbzeit nur falls einige von ihnen das

**[00:13]** vielleicht noch nicht so richtig bemerkt

**[00:15]** haben aber so ungefähr die Hälfte des

**[00:18]** Stoffes knapp die Hälfte oder ca

**[00:20]** 50% haben sie jetzt auch schon hinter

**[00:23]** sich

**[00:24]** ne oder die Hälfte noch vor ihnen je

**[00:26]** nachdem ob Sie das eine oder das andere

**[00:28]** positiv betrachten aber das kann man

**[00:30]** schon mal feiern ne auf der anderen

**[00:32]** Seite natürlich auch wichtig dass Sie

**[00:33]** dran bleiben auch ein gewisser Hinweis

**[00:36]** wir bemerken das in übungsruppen es gibt

**[00:38]** so ein November Effekt dass einige da so

**[00:41]** ein bisschen wie soll ich sagen

**[00:42]** nachlassen weil es natürlich auch mehr

**[00:45]** und die Motivation ist irgendwann noch

**[00:47]** aufgebraucht ne aber da eben unser

**[00:50]** Appell bleiben Sie dran ne wir machen

**[00:52]** diese Übungsgruppen auch extra in

**[00:54]** kleinen Gruppen damit sie da optimal

**[00:55]** betreut werden also nicht dahingehen um

**[00:58]** irgendwie nur mitzuschreiben ne ne so

**[01:00]** ist es nicht gedacht sondern kommen Sie

**[01:02]** bitte auch vorbereitet ja und wir wissen

**[01:05]** es ist viel aber in vi in vier 5 Wochen

**[01:08]** etwa ist ja auch Weihnachten dann haben

**[01:09]** sie auch eine Pause ein bisschen zum

**[01:11]** Entspannen vielleicht motiviert sie das

**[01:13]** zu sagen okay das halte ich noch mal

**[01:15]** durch ne noch vier Termine mache ich ne

**[01:17]** und dann können sich bisschen fallen

**[01:18]** lassen und zu Hause die Computerprobleme

**[01:21]** ihrer Eltern lösen ne und dabei so ein

**[01:24]** bisschen

**[01:24]** entspannen okay das wollte ich n einmal

**[01:27]** loswerden das war der Versuch einer

**[01:29]** motivations Rede

**[01:30]** ähm das andere äh die Siegerehrung

**[01:33]** machen wir nächste Woche das liegt ganz

**[01:35]** einfach daran ich habe noch nicht von

**[01:36]** allen siegreichen Teilnehmenden die

**[01:38]** Namen ich hatte ja auch so eine

**[01:40]** Mitteilung bei moodel also äh sonst

**[01:42]** können sie da mal reingucken wenn Sie

**[01:44]** das betrifft also ich brauche noch von

**[01:45]** allen namee Matrikelnummer und Semester

**[01:47]** dann können wir auch entsprechende

**[01:49]** Urkunden vorbereiten ähm das hat sich

**[01:52]** ein bisschen verzögert es lag aber nicht

**[01:53]** an ihnen sondern uns da hat uns der

**[01:55]** Virus quasi erwischt also der Virus mit

**[01:58]** dem C oder der Erkältungsvirus was auch

**[02:00]** immer ähm weswegen wir das etwas also

**[02:03]** wir haben es nicht sofort alles am am

**[02:05]** Montag Dienstag ausgewertet ähm das war

**[02:07]** so der Hintergrund aber das macht ja

**[02:09]** nichts dann eben nächste Woche

**[02:11]** vielleicht für manche auch ganz nett

**[02:13]** ach soo die Siegerehrung selbst zeichnen

**[02:15]** wir jetzt nicht auf Video auf wer da

**[02:16]** irgendwie Sorge hat wir machen einfach

**[02:18]** so so ein typisches handshakefoto ne

**[02:20]** also auch nur wer jetzt möchte aber ich

**[02:22]** glaube für die meisten ist ja ganz

**[02:24]** angenehm äh dass sie auch so eine Art

**[02:26]** Fotodoku haben dass sie eine Urkunde

**[02:28]** bekommen haben okay also nächste Woche

**[02:30]** Siegerehrung dann können sich da

**[02:33]** gedanklich vorbereiten und vielleicht

**[02:35]** ihre schönste Hose anziehen oder was

**[02:37]** auch immer wie gesagt der Herr lennards

**[02:40]** macht dann ein

**[02:42]** siegerhrungsfoto gut das war jetzt schon

**[02:44]** der organisatorische Teil genau einfach

**[02:46]** hinten Platz

**[02:48]** nehmen und jetzt geht's auch los ich hat

**[02:52]** ja schon gesagt der Theorieteil ist

**[02:54]** jetzt erstmal zu Ende jetzt geht's um

**[02:56]** wirklich handfeste Dinge wir wollen

**[02:59]** Computer ja auch anfassen bedienen

**[03:01]** können auch programmieren konfigurieren

**[03:04]** was natürlich teilweise über andere

**[03:06]** Lehrveranstaltung läuft ne aber deswegen

**[03:08]** auch mal ein Blick auf die Hardware wir

**[03:10]** haben jetzt sehr viele theoretische

**[03:12]** Konzepte kennengelernt wie Turing

**[03:13]** Maschine oder endliche Automaten die

**[03:16]** konnte man nicht anfassen ne also die

**[03:18]** existieren quasi nur in unserem Kopf man

**[03:20]** kann sie höchstens für irgendwelche

**[03:21]** Implementierungen auch in Hardware

**[03:23]** Gießen aber das ist nicht der Zweck also

**[03:25]** dafür hat man diese Modelle nicht nicht

**[03:27]** erfunden und tatsächlich erfunden wurden

**[03:31]** Computer ja so in den 40er Jahren also

**[03:33]** jetzt von heute aus gesehen vor ca 80

**[03:36]** Jahren deswegen ist Informatik auch noch

**[03:39]** so eine junge Wissenschaft und die

**[03:41]** ersten Computer konnten nicht nur sehr

**[03:44]** wenig me so ist es immer wenn was Neues

**[03:46]** gebaut wird danach wird's natürlich

**[03:48]** besser nicht schlechter ne die waren

**[03:50]** auch selten und teuer und zwar extrem

**[03:54]** also gibt ja so ein ganz kleinen Streit

**[03:57]** kann man fast sagen wer jetzt eigentlich

**[03:59]** den Computer erfunden hat

**[04:01]** also letztlich die ersten richtigen

**[04:03]** Computer war halt Susis Z3 das sehen Sie

**[04:06]** hier

**[04:07]** oben links ne ich muss ein bisschen

**[04:09]** schräg gucken aber sonst sehen sie ja

**[04:10]** die Beschriftung und

**[04:12]** also in Deutschland und

**[04:15]** das andere war der eniak den sehen sie

**[04:18]** da unten rechts in Amerika ne und

**[04:22]** das waren richtige funktionsfähige

**[04:24]** Computer bei Zuse könnt man sogar noch

**[04:26]** ein bisschen streiten weil in der

**[04:28]** Konfiguration W ih damals gebaut hat den

**[04:31]** Z3 der wurde auch nie so richtig

**[04:32]** eingesetzt übrigens wurde noch im Krieg

**[04:34]** zerstört aber das ist also ein Nachbau

**[04:36]** der man da auf dem Foto sieht ich glaube

**[04:39]** im Deutschen Museum steht das da steht

**[04:41]** das Gerät ne aber ja also der der Z3

**[04:45]** Franzose war streng genommen nicht

**[04:48]** touringmächtig ne sie wissen jetzt was

**[04:50]** eine Touring Maschine ist und Sie wissen

**[04:52]** dass eine touringmchine ja jeden

**[04:53]** Computer letztlich ja simulieren kann

**[04:57]** also deswegen das zentral Modell der

**[05:00]** theoretischen Informatik umgekehrt

**[05:02]** gibt's natürlich auch

**[05:03]** Programmiersprachen der Computer die man

**[05:05]** ein bisschen mehr ein bisschen weniger

**[05:06]** können und wir sagen im Turing

**[05:09]** vollständig oder Turing mächtig wenn man

**[05:11]** damit auch eine Turing masaschine

**[05:13]** simulieren kann weil dann weiß man okay

**[05:14]** das ist ein Computer der letzt sich all

**[05:16]** das kann was andere Computer auch können

**[05:19]** bis auf diese Beschränkung wie immer ne

**[05:20]** nach Speicher

**[05:22]** und ja insbesondere was was

**[05:24]** Speichergröße angeht natürlich auch

**[05:26]** Geschwindigkeit ja und das die die Z3

**[05:30]** von Turing war mehr noch so unterwegs

**[05:33]** dass ein festes Programm abgearbeitet

**[05:34]** wurde nicht unbedingt dabei ein

**[05:37]** Rücksprung also jefalls nicht ein

**[05:38]** bedingter Rücksprung gedacht war und

**[05:40]** damit hat man nicht die volle Macht

**[05:42]** eines Computers später hat man aber

**[05:44]** rausgefunden das kriegt man da auch

**[05:46]** irgendwie reingebastelt ne und dann

**[05:48]** bleibt es irgendwann so eine na ja so

**[05:50]** eine müsige Diskussion war das jetzt

**[05:52]** schon 100% Computer oder 90 da die Z3

**[05:57]** etwas vor dem enak fertig war war so ein

**[06:00]** paar Jahre dazwischen jedenfalls

**[06:02]** vorgestellt worden das kann man auch

**[06:03]** schwer vergleichen we es waren ja

**[06:05]** Kriegszeiten hat man auch nicht immer

**[06:06]** alles vorgestellt was man gerade

**[06:07]** hergestellt hat ne hätte aber dann

**[06:10]** sozusagen truring gewonnen und deswegen

**[06:11]** gilt Turing nicht Entschuldigung ZSE

**[06:13]** gewonnen und deswegen gilt ZSE auch als

**[06:15]** Erfinder des Computers ne bei den

**[06:18]** meisten ne und ansonsten wie fin eine

**[06:21]** müßige Diskussion wie bei Telefon und

**[06:23]** Fernsehen od anderen Geräten man kann

**[06:25]** immer so ein anderen Blickwinkel

**[06:26]** einnehmen dann hat doch jemand anderes

**[06:28]** erfunden sagen wir ruhig es wurde

**[06:30]** gleichzeitig und auf beiden Seiten des

**[06:32]** Atlantiks erfunden

**[06:34]** ist ja letztlich auch eine schöne Sache

**[06:36]** immerhin waren das ja Länder die sich

**[06:38]** damals im Krieg befanden haben

**[06:40]** der Krieg hat es natürlich aber auch

**[06:42]** beschleunigt weil man hat gehofft dass

**[06:44]** diese Computer einem auch helfen bei

**[06:46]** militärischen Dingen das waren letztlich

**[06:49]** auch die hopfinanciers insbesondere auch

**[06:50]** auf der amerikanischen Seite also genau

**[06:54]** der Z3 von Zuse wir haben ja das Problem

**[06:57]** wenn sie das noch theoretisch vorstellen

**[06:59]** können heute sind ja Computer

**[07:01]** allgegenwärtig aber damals wusste man so

**[07:04]** ungefähr wie die gebaut werden müssen ne

**[07:06]** wir brauchen also etwas was bit

**[07:08]** speichern kann also mit Bits ist

**[07:10]** jedenfalls am besten nachzuvollziehen

**[07:12]** und dann so Rechenoperationen so

**[07:14]** algorithmisch durchführen kann man muss

**[07:16]** diese Bits dann aber auch speichern also

**[07:17]** zumindestens solange man damit rechnet

**[07:20]** ne und muss man die Zwischenergebnisse

**[07:21]** ja auch irgendwie immer speichern das

**[07:23]** war eine wesentliche technische

**[07:25]** Herausforderung und da gab's zwei ans

**[07:29]** zu der Zeit das eine ist so ein Relais

**[07:32]** das kennen Sie vielleicht noch aus der

**[07:34]** Schule können Sie sich ein bisschen

**[07:36]** leiser unterhalten ich merke schon dass

**[07:37]** ich immer lauter werde weil ich

**[07:38]** Gespräche überdecken muss vielen Dank

**[07:43]** das eine ist ein Relais also lich so

**[07:45]** eine Spule Elektromagnet die zieht dann

**[07:47]** so ein Schalter an ne und dann schließt

**[07:49]** der ne und so kann ich natürlich auch

**[07:51]** Zustand speichern weil Schalter

**[07:52]** geschlossen ist dann z.B ein dann fließt

**[07:55]** da auch Strom durch weil es ein Schalter

**[07:57]** ist also ich kann das Bild auch ab

**[07:59]** Fragen ne also ich kann es setzen und

**[08:01]** Abfragen das ist so eine eine Idee

**[08:06]** also man macht das weder rein mechanisch

**[08:07]** oder eben Elektromagneten deswegen

**[08:09]** sprecht man auch spricht man auch von

**[08:11]** elektromechanischen Geräten das waren

**[08:14]** sozusagen die ersten Computer heißt aber

**[08:16]** auch gleich sorry können jetzt wirklich

**[08:18]** die Gespräche einstellen das also wir

**[08:21]** haben ja wie so ein Amphitheater das

**[08:23]** heißt ich höre sie wirklich sprechen ne

**[08:25]** so wie sie mich ja auch sprechen hören

**[08:27]** also wenn sie was ganz dringendes zu

**[08:28]** besprechen haben würde ich s dann doch

**[08:29]** bitten rauszugehen ne also nim mir auch

**[08:31]** die Konzentration vielen Dank ähm also

**[08:34]** elektromechanische Geräte äh aber das

**[08:37]** heißt bei jedem bitwechsel also wenn

**[08:38]** irgendwas gerechnet werden musste oder

**[08:40]** bit war mal Null war mal 1 bewegte sich

**[08:42]** dann auch so ein kleiner Schalter ne das

**[08:45]** heißt es war wirklich physikalische

**[08:46]** Bewegung nötig und die ganze Zeit war

**[08:48]** also ein großes klappern zu hören sie

**[08:51]** kennen das vielleicht beim Auto oder ist

**[08:52]** das ist der Blinker ja Relais gesteuert

**[08:54]** und das war früher auch noch ein echtes

**[08:56]** Relais also heute ist dieser Ton glaube

**[08:57]** ich künstlich generiert ne aber früher

**[09:00]** dieses glack kack kack kack ne so für

**[09:02]** Licht an Licht aus das ist so ein

**[09:04]** typisches rel gereräusch ne also wenn

**[09:06]** sie jetzt so ein Auto aus den 70er

**[09:08]** Jahren oder so mal nehmen da können sie

**[09:10]** wirklich noch Rela hören in ihrer ganzen

**[09:13]** Schönheit ja aber es funktioniert ne

**[09:15]** also aus heutiger Sicht super primitiv

**[09:18]** ne aber es funktioniert wirklich und

**[09:21]** aber nicht belebig schnell ne weil also

**[09:24]** ne wenn sich so ein Schalter schließt

**[09:25]** und dann durch nächste Signal wieder

**[09:27]** öffnet

**[09:28]** das es geht natürlich nicht wie heute

**[09:30]** milliardenfach in der Sekunde also so

**[09:33]** schnell kann sich Hardware ja gar nicht

**[09:34]** beschleunigen

**[09:36]** weiß jemand wie schnell die so rechnen

**[09:37]** konnten haben sie da mal was oder hat

**[09:39]** jemand eine Idee so mit dieser

**[09:41]** Technologie wen s jetzt vorstellen sie

**[09:43]** wissen alle Elektromagnet okay der

**[09:44]** Schalter der schließt schon recht

**[09:45]** schnell also es dauert jetzt nicht

**[09:48]** irgendwie sehr lange aber was meinen Sie

**[09:51]** wie wie viel Additionen pro Sekunde also

**[09:54]** man macht das ja für mehrere Bits

**[09:55]** gleichzeitig und dann hat man so eine

**[09:57]** Addition so als wesentliches

**[10:00]** Element schafft so ein zus Z3 mit sich

**[10:02]** bewegenden Relais hat da jemand eine

**[10:07]** Vorstellung ist schon sehr weit weg von

**[10:09]** ihrer Lebenswirklichkeit ich meine

**[10:10]** vielleicht hat man Rele mal angefasst

**[10:12]** irgendwie im Physikunterricht oder eine

**[10:13]** Spule

**[10:14]** ne ich kann sagen ist ungefähr eins pro

**[10:17]** Sekunde ne so das heißt es war natürlich

**[10:21]** toll damals ne also jede Sekunde so eine

**[10:23]** Addition da konnte man richtig Programme

**[10:25]** abfeiern

**[10:26]** ne aber es war jetzt auch nicht extrem

**[10:29]** schnell ne also es wäre schwierig damit

**[10:31]** irgendwie alle Kontobewegung einer Bank

**[10:33]** oder so mit einem Rechner da zu

**[10:36]** verbuchen da kommt dann doch was

**[10:38]** zusammen und ja 4000 Sekunden wä jetzt

**[10:41]** auch schon über eine Stunde ne also auch

**[10:44]** da gibt's natürlich Grenzen aber erstmal

**[10:46]** ein ein wahnsinniger Fortschritt die

**[10:49]** andere Technologie und das hat man eben

**[10:52]** bei diesem Rechner enak unten rechts

**[10:54]** gemacht der auch sehr viel teurer war ne

**[10:57]** also der Gesamtpreis ist zwar bekannt

**[11:00]** aber ist ein bisschen schwierig das

**[11:01]** umzurechnen weil das ist 80 Jahre her

**[11:03]** und dann gibt's auch noch so manuelle

**[11:05]** Leistungen die beim Militär nicht immer

**[11:07]** so mitberechnet werden aber so ganz grob

**[11:09]** wä das heute kosten so in der

**[11:11]** Größenordnung 10 Millionen Euro für

**[11:13]** einen es gab auch nur den einen dann war

**[11:16]** man erstmal bedient ne und diese andere

**[11:19]** Technologie sind eben weiß es jemand wie

**[11:22]** kann ich denn noch Zustände speichern

**[11:24]** wenn ich jetzt kein bewegliches Relais

**[11:25]** habe so mit reiner analoger

**[11:29]** Physik

**[11:31]** ja welcher Speicher kam auch noch etwas

**[11:35]** später

**[11:36]** ja aber jetzt für das schnelle rechnen

**[11:41]** jachken Lochkarten wurden auch benutzt

**[11:44]** z.B diese also genau noch mals

**[11:46]** Lochstreifen Filmstreifen also bei die

**[11:49]** Programme auf zus Z3 wurden so von

**[11:51]** Plastikstreifen und hat man dieselben

**[11:53]** benutzt jetzt auch für Filmvorführungen

**[11:55]** damals Wesentlichen auch bis heute na

**[11:57]** gut heute gibt digitale Projekt en aber

**[11:59]** hier und da im Programmkino findet man

**[12:01]** vielleicht noch Filmstreifen ne die

**[12:03]** konnte man verwenden wenn man ja wusste

**[12:04]** das funktioniert ne also so ein Film

**[12:06]** wird ja auch mehr als einmal gezeigt und

**[12:08]** das hält das also festes ja so

**[12:10]** kunststoffartiges Gewebe relativ dick im

**[12:12]** Vergleich zu heute und da wurden die

**[12:14]** Programme auch eingelesen ne und später

**[12:16]** eben auf Lochkarten gedruckt dch wurden

**[12:18]** sie leichter transportabel und so konnte

**[12:21]** man eben Daten auch speichern außerhalb

**[12:23]** des Computers speichern ne und eben auch

**[12:25]** zum zum Einlesen verwenden also das gibt

**[12:29]** ist die worau ich hinaus wollte

**[12:31]** vielleicht habe ich da etwas unglücklich

**[12:32]** gefragt dass sie jetzt in andere

**[12:33]** Richtung gedacht haben so mit

**[12:34]** Massenspeicher

**[12:36]** Röhren also mit Röhren haben Sie auch

**[12:39]** die Möglichkeit zu Signale zu verstärken

**[12:41]** und damit eben auch ja wie so ein

**[12:43]** Schalter eben etwas zu speichern ne also

**[12:45]** man kann mit Röhren auch so eine so so

**[12:47]** ein Flipflop konstruieren ne also ich

**[12:49]** will jetzt nicht zu tief in die

**[12:50]** Elektronik gehen aber letztlich zwei

**[12:52]** Zustände ne wo man hin und her wechseln

**[12:54]** kann flipp und Flop daher kommt dieser

**[12:56]** Name so kann man auch sehr hoch wente

**[13:00]** schaltungen bauen und so kann man

**[13:02]** überröhren eben auch bit speichern und

**[13:04]** da bewegt sich nichts also wie gesagt

**[13:06]** beim Relais ist das so ein

**[13:08]** Schalterschluss ne

**[13:10]** da muss also Materie beschleunigt werden

**[13:13]** und dann wieder gebremst dann ist der

**[13:14]** Schalter zu ne das kostet einfach Zeit

**[13:17]** wenn man es zu schnell macht geht's auch

**[13:19]** kaputt ne also muss ja auch dann oft

**[13:21]** passieren also tausfach oder so bevor

**[13:24]** man so ein Relais vielleicht wechseln

**[13:25]** will oder noch noch größer und bei einer

**[13:28]** Röhre

**[13:29]** geht das eben ohne Bewegung von also

**[13:32]** jfalls sichtbarer Bewegung da fließen ja

**[13:34]** Elektronen durch so ein Vakuum in so

**[13:36]** einer Glasröhre also so wurden die

**[13:38]** damals jedenfalls konstruiert dazu muss

**[13:41]** man allerdings die Komponenten in der

**[13:42]** Röhre sehr stark aufheizen also das

**[13:45]** waren schon so verflucht schwierig zu zu

**[13:47]** händelnde Komponenten diese Röhren das

**[13:50]** heißt dieser Rechner hatte 6000 davon

**[13:53]** ich weiß nicht ganz genau aber

**[13:54]** Größenordnung 10 20 000 auf jeden Fall

**[13:57]** sonst müss ich auch noch mal nach gucken

**[13:59]** muss natürch alle beheizt werden was ich

**[14:02]** noch weiß also weit über 100 kwatt

**[14:04]** Stromverbrauch und das vor 80 Jahren ne

**[14:07]** also heute ist jetzt sagen wir mal 100

**[14:08]** kowatt ne also hat man jetzt auch ein

**[14:10]** Elektrofahrzeug l oder so heute hat man

**[14:12]** natürlich entsprechende Anlagen aber

**[14:15]** damals hat man damit eher die ganze

**[14:16]** Stadt beleuchtet ne also

**[14:18]** das war schon ein richtiges Monstrum ne

**[14:21]** und also sehr hoher Energieverbrauch

**[14:23]** 6000 Röhren und wenn eine Röhre ausfiel

**[14:27]** musste man auch diesen stoppen die

**[14:30]** identifizieren tauschen das ging

**[14:32]** tatsächlich soweit dass man froh war

**[14:34]** also da wurden richtig Rekorde gemessen

**[14:36]** man war froh wenn er mal ein paar

**[14:38]** Stunden durchlief so so unzuverlässig

**[14:41]** waren letztlich diese Röhren aber der

**[14:43]** Geschwindigkeitsvorteil war enorm jetzt

**[14:46]** haben wir ungefähr 1000 addition pro

**[14:50]** Sekunde ne also vereinfacht gesagt

**[14:52]** dieser eniak man kann es etwas schwer

**[14:54]** vergleichen weil hat das ja noch mit

**[14:55]** dezimalen Zahlen gerechnet hat auch so

**[14:57]** Lampen gehabt wo die Ergebnisse

**[14:58]** angezeigt worden sind aber sagen wir mal

**[15:00]** er war 1us mal so schnell wie die Z3

**[15:03]** aber auch deutlich teurer ne also das

**[15:06]** war schon äh ein riesen Ding das konnte

**[15:08]** letztlich nur das Militär auch

**[15:09]** finanzieren das war so eine Art Invest

**[15:11]** das hätte sich ein privates Unternehmen

**[15:13]** vermutlich nie getraut man wusste ja

**[15:15]** auch nicht ob das Ganze gut

**[15:16]** funktionieren würde und der hauptbedarf

**[15:19]** war auch militärisch man wollte

**[15:20]** numerisch integrieren das braucht man so

**[15:22]** vor allem so für ballistische

**[15:24]** Berechnungen beim Militär also zu der

**[15:25]** Zeit also sprich raketenfugbahn und un

**[15:28]** so solche Dinge das konnte man auch von

**[15:30]** Hand rechnen also damals gab es

**[15:32]** tischrechengeräte Rechenschieber und

**[15:34]** weitere Hilfsmittel aber selbst wenn ein

**[15:37]** Mensch sagen wir mal das in 10 Sekunden

**[15:38]** schafft so eine so eine Rechnung heißt

**[15:41]** das ja dass dieser eniak 10 000 Menschen

**[15:45]** gleichzeitig ersetzt hat ne und da ist

**[15:47]** noch nicht diese Overhead und die

**[15:48]** Fehleranfälligkeit von 10 000 Menschen

**[15:50]** irgendwie berücksichtigt also das war

**[15:53]** schon enorm also trotz dieser Kosten

**[15:54]** trotz dieser

**[15:56]** Unzuverlässigkeit war das ein ein Stein

**[15:59]** ne also da waren einige Experten

**[16:00]** außericht dass das wirklich funktioniert

**[16:02]** hat der nachfolgerechner wurde doch zum

**[16:05]** ersten Mal so öffentlichkeitswirksam

**[16:07]** eingesetzt

**[16:09]** was wir heute so als Hochrechnungen nach

**[16:11]** einer Wahl bezeichnen da ging es dann um

**[16:13]** den präsidentschaftssieg von General

**[16:15]** Eisenhauer und dann wurde im Fernsehen

**[16:17]** gezeigt wie dieser Rechner das quasi

**[16:19]** dann prognostiziert hat ne noch am

**[16:22]** Wahlabend ne und

**[16:24]** das war auch was völlig neues also das

**[16:26]** das konnten welche dann überhaupt nicht

**[16:28]** glauben dass das denkbar war ne weil es

**[16:30]** es eben vorher nicht gab ne okay aber

**[16:33]** wie gesagt sehr teuer

**[16:34]** den Rechner hat man so auch nicht

**[16:36]** irgendwo hinebaut und und gestartet und

**[16:38]** gut war sondern so wie er lief liefen

**[16:40]** auch dort so mehrere Dutzend Ingenieure

**[16:43]** oder Techniker damit herum und schauten

**[16:45]** auch dass alles funktioniert da haben

**[16:47]** Röhren gewechselt und Testprogramme

**[16:48]** gemacht die eigentliche Programmierung

**[16:51]** wie gesagt beim Zuse war es Lochstreifen

**[16:53]** beim eniak der hatte gar kein

**[16:55]** Programmspeicher da wurde das Programm

**[16:58]** als also die der die algorithmische

**[16:59]** ausführungslogik wurde gesteckt über

**[17:01]** Kabelverbindungen ne also was ich mal zu

**[17:03]** Nadira danach musste die Zahl vielleicht

**[17:05]** irgendwie multipliziert werden wurde

**[17:07]** entsprechende kabelsteckverbindungen Z

**[17:09]** zur nächsten Einheit die auch

**[17:11]** multiplizieren konnte

**[17:13]** gezogen ne und so wurde das Programm

**[17:15]** durch Steckverbindungen so nach und nach

**[17:18]** zusammengesetzt so irre aufwendig ne das

**[17:21]** heißt man brauchte sowohl eine Übersicht

**[17:24]** Fingerfertigkeit als auch eine

**[17:26]** mathematische Ausbildung und das

**[17:28]** programmieren zu können das waren beim

**[17:30]** inak übrigens sechs Frauen die nannte

**[17:33]** man damals auch die Ini Girls also das

**[17:35]** waren Mathematikerinnen die hier die

**[17:37]** Programmierung übernommen haben

**[17:40]** ist aus heutiger Sicht äußerst

**[17:41]** bemerkenswert es gab damals wie sie

**[17:43]** wissen ja nicht wirklich so eine

**[17:44]** Gleichberechtigung im Job zwischen

**[17:46]** Männern und Frauen aber im Bereich

**[17:48]** Programmierung so war das auch bei

**[17:49]** diesen codknackermaschinen in UK die

**[17:52]** wurden auch von von Frauen hauptsächlich

**[17:54]** bedient ähm da gab's auch so eine

**[17:56]** gewisse Vorstellung dass Frauen auch

**[17:59]** sehr präzise mit mit kleinen filigranen

**[18:02]** dräten und Steckverbindungen umgehen

**[18:04]** können gleichzeitig eben diese

**[18:05]** Berechnungen durchfinden können also

**[18:07]** dahinter steckten also auch gewisse

**[18:08]** Vorurteile Männer waren eher diese

**[18:10]** grobschlechtigen Typen ne die dann

**[18:12]** vielleicht die großen

**[18:13]** ingenieursentscheidungen treffen und

**[18:14]** dann diese diese wuchtigen hat auch John

**[18:17]** gewogen

**[18:18]** Komponenten da Aufbauten oder so also so

**[18:20]** gab es eine gewisse Arbeitsteilung

**[18:22]** zwischen Männern und Frauen also die aus

**[18:24]** heutiger Sicht natürlich völlig abwegig

**[18:27]** ist ne aber immerhin gab es die

**[18:30]** Möglichkeit daf die Mathematikerinnen an

**[18:32]** der Stelle auch tätig zu werden und auch

**[18:35]** eine wesentliche Tätigkeit ne weil eine

**[18:38]** falsche verdatung heißt das ganze

**[18:40]** Programm spricht der ganze Computer

**[18:41]** funktioniert nicht ne also

**[18:44]** wahrzunehmen ja das waren diese Zeiten

**[18:46]** super groß super teuer also hausgroß ne

**[18:49]** also diese einzelnen Komponenten so so

**[18:51]** ungefähr dre m die muss man ja auch

**[18:53]** stellen und dann LZT sich so komplex mit

**[18:55]** elektrischeer Energie sich versorgen

**[18:57]** also ähm ja ich bin irgendwie doch ganz

**[19:00]** froh dass ich nicht dabei war also bis

**[19:02]** man da meine algorithmische Idee

**[19:03]** umgesetzt hat ne das hat schon ein

**[19:05]** bisschen gedauert ne aber der Erfolg war

**[19:08]** halt frappierend wie gesagt man konnte

**[19:10]** tausende von menschlichen recheninheiten

**[19:13]** damit ersetzen stundenlang das

**[19:15]** zumindestens am Betrieb halten und

**[19:17]** solche Tabellen tatsächlich auch

**[19:19]** erzeugen atwerk ist einer dieser

**[19:21]** Nachfolger da wurden dann schon so ein

**[19:23]** paar technische Ideen mehr realisiert

**[19:25]** und damit hat man dann auch etwas das

**[19:27]** würde man heute wir Informatik nennen

**[19:29]** also z. das Ausdrucken von

**[19:31]** Steuerbescheiden ne also aufadierte

**[19:34]** einkommensangaben mit mit

**[19:36]** steuerprozenten aufmultipliziert und

**[19:38]** dann in einen Brief

**[19:40]** zum Verschicken ausgedruckt ne das war

**[19:43]** hier eine tolle Anwendung das macht man

**[19:45]** ja in Land wie USA natürlich

**[19:47]** millionenfach ne und da lohnt sich auch

**[19:49]** ein Rechner der Millionen kostet ne weil

**[19:51]** bis dahin wurde das wirklich mit

**[19:53]** Schreibmaschine getippt einzeln und

**[19:55]** jetzt konnte man es dann technisch lösen

**[19:58]** genau also das waren wie gesagt diese

**[20:00]** Anfänge damals hatte man so eine

**[20:02]** Größenordnung von zwei drei Computern

**[20:05]** proand also auch pro Reich im Land das

**[20:08]** waren also seltene Geräte es gab nicht

**[20:11]** sowas was wir heute vi als

**[20:13]** Computerindustrie oder ähnliches

**[20:14]** bezeichnen würden man sah aber schon

**[20:16]** dieses

**[20:17]** Potenzial na ja und später gab es eine

**[20:20]** Erfindung die hat das ganze dann etwas

**[20:22]** vereinfacht wer weiß das also wann

**[20:25]** brauchte man keine Röhren und elektrisch

**[20:28]** mechanischen relas mehr

**[20:31]** ja genau das war der Transistor das

**[20:33]** wusste man ja vorher noch nicht dass der

**[20:35]** erfunden wird das war also für einige

**[20:37]** seitlich ein bisschen überraschend diese

**[20:38]** Eigenschaft von

**[20:39]** Halbleitern aber das war natürlich dann

**[20:43]** eine enorme Verbesserung also erst der

**[20:45]** Transistor und später eben diese

**[20:46]** integrierten Schaltkreise die noch die

**[20:49]** Produktionskosten und die Größe

**[20:51]** erheblich reduzierten also war dieser

**[20:54]** Beginn dieser starken Miniaturisierung

**[20:56]** also die ersten Bits konnten sie wirk

**[20:58]** wirklich anfassen glühbn groß einzelnes

**[21:01]** bit beobachten und heute können Sie das

**[21:03]** nicht mehr mit Mikroskop also weil die

**[21:05]** so klein sind da brauchen sie schon ja

**[21:08]** Spezialgeräte nur um diese Vergrößerung

**[21:11]** herzustellen also da reicht so normales

**[21:13]** optisches Mikroskop gar nicht mehr aus

**[21:15]** ne und da sehen Sie was so in den 70er

**[21:17]** Jahren unten links das waren diese

**[21:19]** Nixdorf Computer also auch damals war

**[21:22]** Deutschland durchaus noch dabei bei der

**[21:24]** Computerarchitektur und

**[21:27]** computerkonstruktion heute wissen sie

**[21:28]** ist das alles also die eigentliche

**[21:30]** Computertechnik so sehr stark in den USA

**[21:33]** Silicon Valley und die Grundlagen wie

**[21:35]** chipfabrikation und so weiter das ist so

**[21:37]** Südostasien bis Taiwan ne also wo diese

**[21:40]** großen Chip foundoundry stehen

**[21:43]** das hat sich so weltwirtschaftlich

**[21:45]** ergeben kann man sagen ne aber auch da

**[21:47]** gibt's inzwischen weitere Entwicklungen

**[21:50]** jetzt baut man ja auch extra

**[21:51]** subventioniert wieder in in Deutschland

**[21:53]** auch Chipfabriken auch um so globale

**[21:56]** Abhängigkeiten dann doch ein bisschen zu

**[21:57]** vermeiden mal schauen wie das ausgeht ja

**[22:00]** in den 70er Jahren und jetzt sprach man

**[22:01]** dann von miniomputern das klingt heute

**[22:04]** wie so ein schlechter Witz der

**[22:05]** Minicomputer war so groß wie ein

**[22:06]** Kühlschrank also würden wir heute immer

**[22:09]** noch als Monstrum bezeichnen aber das

**[22:11]** Design ging so weit runter dass man so

**[22:12]** eine Art Tischgerät hatte da sehen sie

**[22:14]** der Computer ist quasi dieser was links

**[22:17]** so aussieht wie so ein so querrolladen

**[22:19]** wie heißen die diese die man unter

**[22:21]** Schreibtisch steh diese Schränke wie

**[22:23]** bitte danke das Wort sucht ichich gerade

**[22:25]** wie so ein Rollcontainer bisschen größer

**[22:27]** ne und und aber was man nicht sieht ist

**[22:29]** dann vielleicht noch die

**[22:29]** datenspeichereinheit so an der Wand das

**[22:31]** S diese großen

**[22:33]** Magnet Band Geräte ne die wurden da

**[22:37]** angeschlossen man hat hier auch noch

**[22:39]** keinen Monitor bei diesem Gerät ne das

**[22:40]** heißt es wurde irgendwie eingetastet das

**[22:42]** Programm gestartet das hat dann gedruckt

**[22:45]** aber für viele Anwendungen gerade dieses

**[22:47]** betriebswirtschaftliche ne Listen

**[22:49]** addieren ausdrucken ganz viele Adressen

**[22:51]** dazu nehmen alle Kunden anschreiben oder

**[22:54]** so dafür waren diese Geräte halt sehr

**[22:56]** gut geeignet ne und auch ein

**[22:58]** wirtschaftlicher Erfolg also da wurden

**[22:59]** einige ztaus gebaut wähend die anderen

**[23:02]** beiden jeweils nur einmal gebaut worden

**[23:04]** sind also merken Sie auch diesen

**[23:06]** Unterschied also das waren quasi

**[23:08]** Prototypen die aber schon richtig

**[23:10]** benutzt worden sind jetzt haben sie aber

**[23:12]** Massen ja fast massenhaft produzierte

**[23:15]** Geräte aber jedenfalls in der Stückzahl

**[23:17]** deswegen haben sie auch hier viel mehr

**[23:18]** Design und sowas ne wenn Sie nur ein so

**[23:20]** ein Rechner bauen wie inag dann ist

**[23:22]** Design ja praktisch egal was sie aber

**[23:25]** gemacht haben das fand ich noch ein

**[23:26]** witziges Detail als er der

**[23:28]** Öffentlichkeit vorgestellt wurde hatten

**[23:30]** schon ein paar Leute drauf geguckt und

**[23:32]** gesagt oh der sieht ja ziemlich hässlich

**[23:34]** aus also wir wollen jetzt eigentlich die

**[23:36]** Weltöffentlichkeit MS die amerikanische

**[23:37]** Öffentlichkeit ein bisschen begeistern

**[23:39]** haben die über diese Lampen dann so so

**[23:41]** Tischtennisbälle durchgeschnitten und

**[23:43]** drauf gestülbt ne dass die so ein

**[23:44]** bisschen schönes weißes rundes Licht

**[23:46]** hatten was ungefähr alles sein Fiction

**[23:49]** Filme bis 1970 stark beeinflusst hat wo

**[23:51]** Computer immer so so weiße runde Lampen

**[23:53]** haben da kam das her ne also hat sich

**[23:56]** einer so ein bisschen kurz meine Design

**[23:58]** Idee überlegt ansonsten sieht das so aus

**[24:00]** ja ähnlich wie wenn sie so ein

**[24:02]** Schaltkasten öffnen ne also da hängen

**[24:04]** dann quasi die Komponenten kabelweise

**[24:06]** raus und na ja es war Hal zum Arbeiten

**[24:09]** da benutzt wurden Computer letztlich

**[24:12]** auch noch bis in die 70er sowieso

**[24:15]** überwiegend von Menschen die auch

**[24:17]** Computer bauen oder reparieren konnten

**[24:19]** ne jetzt ein bisschen vereinfacht aber

**[24:22]** das ist ein extremer Unterschied zu

**[24:23]** heute also heute benutzt ja jeder

**[24:25]** menschenchen Computer ne auch ihre Oma

**[24:26]** hat ein Smartphone kann D mit Whatsapp

**[24:28]** warum auch nicht die Technik sollte

**[24:30]** Menschen ja unterstützen

**[24:32]** damals war das sozusagen Geräte von

**[24:34]** Ingenieuren für Ingenieure Physikerinnen

**[24:38]** Mathematiker noch elektronikerinnen und

**[24:40]** so weiter aber im Wesentlichen ne also

**[24:42]** über ein Daumen haben es vor allem

**[24:44]** Ingenieure benutzt ne und die konnten

**[24:47]** notfalls dann auch so ein bisschen dran

**[24:48]** basteln und das noch erweitern ja okay

**[24:51]** also wie gesagt das die 70er Jahre unten

**[24:53]** links

**[24:55]** jetzt wurde Computerei also zumindestens

**[24:58]** massentauglich was die Industrie angeht

**[25:00]** ne und die eigentliche Revolution die

**[25:03]** auch dazu führt dass jetzt heute auch

**[25:05]** sehr viele Menschen Informatik studieren

**[25:07]** die zeichnete sich dann etwaas später ab

**[25:12]** ein wesentlicher Meilenstein das war

**[25:14]** jetzt so Ende der 70er mitte ende meine

**[25:17]** ich

**[25:17]** ist dieser alta 8000 nee das ist schon

**[25:21]** ein nee Moment ne quatsch also Alter

**[25:23]** 8800 der Prozessor war glaube ich der

**[25:26]** 8008 aber das

**[25:28]** bin ich jetzt nicht so ganz sicher aber

**[25:29]** deswegen komme ich gerade in schwimmen

**[25:30]** mit diesen verschiedenen Zahlen rein die

**[25:32]** mit acht beginnen

**[25:35]** das war so ein ein Computer den konnte

**[25:38]** man sich auf einmal auch privat leisten

**[25:40]** ne also als Computer würde man ihn heute

**[25:44]** nur noch so vielleicht mit

**[25:45]** Anführungszeichen bezeichnen aber das

**[25:47]** wäre sehr unfair also der kostete dann

**[25:51]** so ca 500$ ich glaube wenn man i als

**[25:54]** Bausatz bestellt hat sogar noch ein

**[25:55]** bisschen günstiger und äh letztlich war

**[25:58]** das so eine Community von so Elektronik

**[26:01]** fricklern und Bastlern die hatten

**[26:03]** Kontakt zu Computern über ihre

**[26:05]** Hochschulen oder haben irgendwas mal

**[26:07]** darüber gelesen oder gehört und

**[26:10]** plötzlich hatten sie die Möglichkeit

**[26:11]** sich so einen Computer zu Hause

**[26:13]** hinzustellen natürlich ein bombastischer

**[26:15]** Unterschied also egal wie schlecht er

**[26:17]** ist das will man dann haben also wenn

**[26:19]** man an diesem Thema jedenfalls

**[26:21]** interessiert ist ne und dieser Altair

**[26:24]** hat also kein Monitor keine Tastatur und

**[26:27]** äh programmiert würde wurde er über

**[26:30]** Schalterstellungen und die Ausgabe waren

**[26:33]** so Lampen auf der Vorderseite ne

**[26:36]** also sehr undankbar also wenn man da so

**[26:39]** ein einfaches Programm was vielleicht

**[26:40]** bis 10 gezählt hat und dabei zahlen

**[26:42]** adert hat programmieren musste war man

**[26:44]** so eine Stunde beschäftigt diese

**[26:46]** Schalterstellungen einzunehmen und dann

**[26:49]** so man kann sich vorstellen so wie

**[26:51]** Programmzeile für Programmzeile wir wir

**[26:53]** lernen gleich Maschinensprache kennen ne

**[26:55]** aber so so dort einzugehen eben ne dann

**[26:58]** lief das Programm und anhand dieser

**[27:00]** Lämpchen konnte man dann die Ausgabe

**[27:02]** sehen also es ist sehr schwer aus

**[27:04]** heutiger Sicht sich dafür irgendein

**[27:06]** interessanten Anwendungsfall auszudenken

**[27:09]** aber natürlich waren die begeistert ne

**[27:11]** sie hatten den Computer auf dem

**[27:12]** Schreibtisch mussten da nicht monatelang

**[27:14]** warten an der Uni dass sie da vielleicht

**[27:15]** mal irgendwo dran durften und dann

**[27:18]** vielleicht doch nicht oder so jetzt

**[27:19]** konnte man damit zu Hause spielen und

**[27:22]** man muss auch ein bisschen aufpassen

**[27:23]** wenn man so von Bastlern spricht

**[27:25]** natürlich sind das Elektronikbastler

**[27:26]** also heute sagt man tatsächlich also in

**[27:28]** unserer Community nennt man die meistens

**[27:29]** Hacker ne also da wissen sie ist Hacker

**[27:31]** nicht negativ besetzt sondernn das sind

**[27:34]** Menschen die eben so mit Hardware mit

**[27:36]** Software herumspielen weitere Funktionen

**[27:38]** entdecken ne also vielleicht do was

**[27:41]** machen wofür etwas nicht gedacht ist ne

**[27:43]** sich auf dem alten Geldautomaten Tetris

**[27:45]** installieren oder so also die einfach so

**[27:48]** ihrer Fantasie dabei freien Lauf lassen

**[27:50]** und ähm diese Bastler diese

**[27:53]** technikhacker äh zu denen gehörten aber

**[27:56]** auch ähm eben Menschen wie später Gates

**[28:01]** und Jobs und wosenjak vor allem und und

**[28:05]** weitere die da auch sehr schnell

**[28:07]** erkannten

**[28:08]** die Technik ist jetzt soweit die

**[28:10]** wirklich auch so visionäre Ideen hatten

**[28:12]** für was Computer alles eingesetzt werden

**[28:14]** konnten also später können ne und die

**[28:17]** dann an diesen Geräten ihre ersten

**[28:19]** Erfahrungen sammeln konnten

**[28:21]** und für die war das natürlich auch so

**[28:23]** ein Quantensprung jetzt konnten sie

**[28:24]** wirklich mal hands on irgendwas

**[28:26]** ausprobieren sie konnten Demos erstellen

**[28:28]** das anderen zeigen ne und natürlich

**[28:31]** wurde auch dieser altaär dann noch

**[28:33]** erweitert um Peripheriegeräte ne also

**[28:36]** externe Tastaturen Terminals hat man

**[28:39]** angeschlossen die dann seriell

**[28:41]** kommuniziert haben damit auch

**[28:42]** sichtgeräte konnten sich die ersten

**[28:44]** Nutzer nicht leisten aber so nach und

**[28:46]** nach ging es dann also das ist so eine

**[28:48]** Art kan F sagen Übergangstechnologie

**[28:51]** Brückentechnologie zum Computer der dann

**[28:53]** wirklich bei uns zu Hause steht auf dem

**[28:55]** Schreibtisch od der heute auch im

**[28:57]** Wohnzimmer in der Küche letztlich in

**[28:59]** unserer ja Jackentasche als Handy ne und

**[29:03]** die der eigentliche Durchbruch also ich

**[29:05]** hatte ja schon gesagt der Altair wurde

**[29:07]** eher als bastelgerät verwendet da gab es

**[29:09]** nicht viele kommerzielle Anwendungen

**[29:11]** sehr bemühte vielleicht ne die gab's

**[29:14]** dann mal auf diesen PCs ne und das sind

**[29:16]** dann diese frühen 80er wo eben der IPM

**[29:19]** PC vorgestellt wurde und solche Geräte

**[29:22]** ne wie wie Apple 1 Apple 2 ne oder

**[29:25]** Commodore 64 und weitere

**[29:28]** ähm das waren also 8 Bit Computer ne die

**[29:31]** haben dann sowas gekostet äh ja ich sag

**[29:34]** mal so die glaub 700 Mark oder so ne war

**[29:38]** der Einstiegspreis für Homecomputer also

**[29:40]** heute 3 400 € allerdings 40 Jahre

**[29:44]** dazwischen aber also für eine

**[29:46]** Vorstellung das Geld was man zur

**[29:47]** Konfirmation begonnen bekommen hat hat

**[29:49]** meistens gereicht für Computer und

**[29:51]** Monitor ne also da haben sie vielleicht

**[29:53]** so eine ungefähre Vorstellung wie viel

**[29:54]** das gekostet hat also sprich auch

**[29:56]** Teenager wie wie ich und andere damals

**[29:58]** in den 80er Jahren konnten sich dann

**[30:01]** homecomuter leisten ne und die waren als

**[30:03]** spieleecomputer sehr beliebt was gut war

**[30:05]** für die Stückzahl also dann wurden da

**[30:08]** sehr viele von produziert man konnte sie

**[30:10]** aber auch programmieren ne und äh äh ja

**[30:13]** man konnte dann auch Programme tauschen

**[30:15]** dann auf dem Schulhof sich die Disketten

**[30:16]** gegenseitig zustecken ne also ähm dann

**[30:20]** dadurch gab's eben auch diese diese

**[30:22]** Community Möglichkeit dass man

**[30:23]** vielleicht gemeinsam mal an irgendeiner

**[30:25]** technischen Lösung gebaut hat ne so ein

**[30:27]** 8 Bit Prozessor was das ist kommt auch

**[30:30]** gleich sehen Sie oben rechts das ist

**[30:32]** hier die die Zilog oder cock Z80 ne das

**[30:36]** war z.B

**[30:38]** einer dieser Prozessoren zu der Zeit

**[30:41]** also da habe ich auch meine ersten

**[30:43]** maschinensprachebefehle gelernt ne also

**[30:45]** ich so im Alter 13

**[30:47]** 14 hatten wir dann solche Computer

**[30:51]** bekommen und das war der Durchbruch ne

**[30:53]** also

**[30:54]** PCs wissen sie benutzen wir bis heute ne

**[30:57]** also da gibt's eine fast durchgehende

**[31:00]** Kompatibilität gut so viel zur Hardware

**[31:03]** bevor wir jetzt diese Begriffe wie CPU

**[31:05]** und weitere formal einführen müssen wir

**[31:08]** mal kurz über Speicher und Adressierung

**[31:13]** sprechen damit wir da auch so eine so

**[31:16]** eine Begriffswelt haben sie sehen ja

**[31:19]** hier auf der Folie schon also den

**[31:21]** Speicher teilen

**[31:23]** wir seit dieser spannenden Historie

**[31:25]** letztlich in Beiz ein ne kommt eben auch

**[31:28]** daher dass eine größere Zahl der damals

**[31:32]** verwendeten Prozedur Prozessoren immer

**[31:35]** genau ein Bit gelesen oder geschrieben

**[31:37]** hat ne und dementsprechend wurde der

**[31:40]** Speicher so als Folge von bites

**[31:42]** angesehen und das ist bis heute so

**[31:45]** ne also das erste Bit hat dann die

**[31:48]** Nummer Null ne sie wissen wir beginnen

**[31:50]** ja die Nummerierung gerne mit Null und

**[31:52]** das war die Adresse ull ne schreibe ich

**[31:55]** mal nur die ein dahinter dann die z

**[31:58]** und so weiter und dann hatte man

**[32:01]** vielleicht sowas wie also

**[32:02]** umgangssprachlich 64 KB Hauptspeicher

**[32:05]** oder formal dann Kiy bite ne also geht

**[32:08]** so eine Adresse vielleicht hoch bis ich

**[32:11]** 16 385 das wäre das erste bite nach den

**[32:15]** zweite dann schon nach den ersten 16 KB

**[32:20]** ne und so weiter vielleicht bis zum Ende

**[32:23]** des RAMs ne und dann wäre man hier bei

**[32:26]** 65

**[32:28]** 1535 also wä jetzt hier 2 auch 16-1 ne

**[32:33]** also s dass diese Felder größer werden

**[32:35]** das hat sich jetzt so beim Sprechen

**[32:37]** ergeben die Beit sind alle gleich groß

**[32:39]** ja können Sie sich bitte so vorstellen

**[32:42]** das sieht jetzt wirklich etwas komisch

**[32:43]** aus ich hätte gerne so ein Whiteboard

**[32:45]** was das einfach korrigiert ne was so

**[32:47]** eine Art Chat GPT Foto macht das

**[32:49]** konvertiert aber muss ich immer noch ein

**[32:51]** bisschen warten und wenn hat bestimmt

**[32:53]** nicht unsere Hochschule als erstes aber

**[32:54]** wer weiß vielleicht schaffen wir das

**[32:56]** noch okay also das ist eine Folge von

**[32:58]** bites und jedes bite hat eine Adresse

**[33:02]** und ein Computer ist besonders dann so

**[33:06]** etwas zu gebrauchen wenn ich so ein

**[33:08]** wahlfreien Zugriff auf diese bites habe

**[33:10]** ne also jetzt nicht wie bei einem Band

**[33:13]** ne das irgendwie alles mal durchgehen

**[33:14]** muss um me bit dann zu finden sondern

**[33:17]** sehr schnell ne durch Mitteilung einer

**[33:18]** Adresse eben ein Bit lesen oder

**[33:21]** beschreiben kann ne ansonsten ne alles

**[33:25]** nur immer acht Bits ne ich nehme jetzt

**[33:27]** mal irgendwas ne

**[33:29]** steht da drin und so kann ich halt etwas

**[33:31]** speichern und später wieder lesen noch

**[33:33]** mehrfach lesen und so ne okay wenn das

**[33:36]** diesen wahlfreien Zugriff hat und

**[33:38]** halbwegs schnell ist ne also

**[33:39]** Geschwindigkeit sprechen wir gleich noch

**[33:41]** drüber nennen wir das dann so ein

**[33:43]** Arbeitsspeicher ne und

**[33:46]** ja der besteht eben aus einer Folge von

**[33:49]** adressierbaren

**[33:51]** Adressen Folge von sch Folge von

**[33:54]** adressierbaren bites

**[33:56]** die wir uns so angeordnet vorstellen

**[33:58]** können ne so von links nach rechts also

**[33:59]** die haben eine natürliche

**[34:02]** Ordnung das natürlich nicht alles was

**[34:05]** wir so als Speicher haben also wir haben

**[34:07]** diesen Arbeitsspeicher der ist

**[34:09]** üblicherweise heute eben ein Ramspeicher

**[34:12]** also RAM für

**[34:15]** RAM random Access Memory also das ist

**[34:18]** dieser wahlfreie Zugriff random Access

**[34:20]** Memory Hal Speicher ne und

**[34:23]** der braucht bei fast allen Computern die

**[34:27]** man heutzutage benutzt der braucht

**[34:28]** ständig Strom ne also auch sogar mit

**[34:32]** relativ hochfrequentem Takt muss also

**[34:34]** dieser Speicherinhalt immer wieder mit

**[34:36]** Strom sozusagen frisch gehalten werden

**[34:38]** und fällt der Strom auch nur mal für ein

**[34:40]** paar Sekunden weg ähm oder noch viel

**[34:43]** kürzere Zeiträume dass die ersten Bits

**[34:45]** kippen na ein paar Sekunden ist dann

**[34:47]** wirklich alles weg je nach Technologie

**[34:49]** dann ist er eben nicht mehr da ne also

**[34:51]** er muss ständig mit Strom versorgt

**[34:53]** werden das kostet auch entsprechend

**[34:55]** Ressourcen ne und

**[34:58]** ist ein gewisser Nachteil weil ein

**[34:59]** Computer ist ja auch manchmal

**[35:01]** ausgeschaltet ne und wenn ich ihn dann

**[35:03]** einschalte und das RAM ist buchstäblich

**[35:06]** leer ne also es besteht aus Nullen oder

**[35:08]** undefiniert aber da müss ich sowieso

**[35:10]** erstmal ausnullen um es zu benutzen dann

**[35:13]** kann der Computer ja nicht viel machen

**[35:15]** und schon aus diesem Grund brauchen wir

**[35:18]** so etwas wie einen festen Speicher der

**[35:21]** eben nicht seine Daten verliert wenn der

**[35:23]** Strom weg ist und sei es nur um diesen

**[35:25]** Computer halt gescheit anzustarten damit

**[35:27]** er auch weiß ich bin ein Computer ich

**[35:29]** habe Festplatten ne ich habe hier

**[35:30]** einfache Programme für input output ne

**[35:33]** die muss er erstmal irgendwo herkriegen

**[35:34]** so nach dem Einschalten und die holt er

**[35:37]** sich aus dem ROM also ja read only

**[35:39]** memory sagen deuts Rom wie es da steht

**[35:42]** nicht flüchtiger Speicher ne also damit

**[35:44]** ist gemeint wenn Sie den Strom

**[35:45]** abschalten sind die Speicherinhalte noch

**[35:48]** da

**[35:50]** und ja RAM und Rom sind dann sozusagen

**[35:53]** die die Speicher grrundbausteine aus

**[35:54]** denen man Computer so seit den 70ern

**[35:57]** kann man sagen so regelmäßig

**[35:59]** zusammensetzt ne und dann gibt's dann

**[36:02]** gewisse Evolutionen ne also erstmal den

**[36:04]** rombaustein ne und da hat man nürlich

**[36:07]** geguckt kann man das irgendwie besser

**[36:08]** machen weil Rom hat auch so den Nachteil

**[36:10]** der kommt dann irgendwie aus einer

**[36:11]** Fabrik wird der Monate später ein

**[36:13]** Computer eingebaut dann wird an den

**[36:15]** Kunden geliefert ne und da wird ja nie

**[36:17]** wieder verändert ne und es wäre doch

**[36:19]** schön wenn man diesen Prozess so

**[36:22]** verändern könnte dass man ihn vielleicht

**[36:24]** relativ spät erst mit Inhalt belegt ne

**[36:27]** also sozusagen erst kurz vor

**[36:29]** zusammensetzen und der Auslieferung an

**[36:31]** den Kunden da wurde dieser dieser prom

**[36:34]** erfunden also programmable read only

**[36:37]** memory also der war quasi leer den

**[36:40]** konnte man einmalig beschreiben und dann

**[36:42]** hat er diese Daten aber für immer

**[36:43]** behalten ne also wie so eine wie so ein

**[36:46]** Film den mal ein entwickeln kann wer

**[36:48]** diese Referenz jetzt überhaupt kennt ne

**[36:50]** aber also ja aber sie können sich

**[36:52]** vorstellen einmalig programmierbar ne

**[36:54]** und dann hat er für alle Zeit diesen

**[36:56]** diesen Inhalt halt eben äh getragen das

**[36:58]** war für die Produktion natürlich ein

**[36:59]** großer voril großer Vorteil weil ich das

**[37:02]** wie gesagt zeitlich nach hinten schieben

**[37:04]** konnte

**[37:05]** ähm noch schöner wäre es aber wenn man

**[37:08]** ihn auch wenn es aufwendig ist aber ab

**[37:12]** und zu mal dann doch wieder löschen neu

**[37:14]** beschreiben könnte ne und das war so

**[37:16]** auch eine Herausforderung äh die ich

**[37:18]** noch kenne also jetzt in den 80er Jahr

**[37:20]** man hatte irgendwie so ein Computer und

**[37:22]** sagt jemand ja dieses ROM das gibt's

**[37:24]** jetzt in der neuen Version was man heute

**[37:26]** so als Betriebssystem Update Sie klicken

**[37:28]** zweimal legen das Handy 5 Minuten weg

**[37:31]** und in der Zeit äh macht es sich schön

**[37:34]** neu das ging damals nicht also es gab

**[37:36]** weder Vernetzung noch Bausteine die das

**[37:38]** konnten also hat man dann diesen

**[37:40]** Baustein ausgebaut und weil manche davon

**[37:43]** waren EPROMs ne und die hat man dann

**[37:46]** unter eine starke UV Lampe gehalten also

**[37:48]** ich hatte jemanden der hatte so ein ich

**[37:50]** habe mir das nicht getraut mir war das

**[37:51]** irgendwie physikalisch zu gefährlich bin

**[37:53]** ich so der hardwareenah Informatiker und

**[37:56]** dieses UVLicht hatte dann gelöscht und

**[37:59]** dann konnte man wieder wie so ein PR neu

**[38:01]** beschreiben ich weiß gar nicht wie oft

**[38:03]** das ging aber es war eh so aufwendig das

**[38:05]** hat man glaube ich nicht mehr als fünf

**[38:06]** Mal gemacht in der Lebenszeit eines

**[38:08]** Computers ne und das ging auf jeden Fall

**[38:10]** so lange ne und das waren dann diese

**[38:13]** EPROM Bausteine ne und natürlich hat man

**[38:16]** damals schon gedacht schöner wä es wenn

**[38:17]** ich die nicht ausbauen müsste sondern

**[38:19]** wenn das irgendwie dieser Baustein auch

**[38:21]** an sich könnte ne also kriegt er dann

**[38:24]** mal einen größeren Stromstoß aber

**[38:25]** irgendwas was der eben machen kann ohne

**[38:28]** dass ich da mit dem Schraubenzieher erst

**[38:29]** dran muss und das ist dann dieser EEPROM

**[38:32]** also der ist elektronisch

**[38:34]** löschbar das

**[38:37]** ja war da eine dieser Erfindungen so

**[38:39]** dass Roms immer

**[38:41]** praktischer geworden sind ne und die

**[38:44]** Weiterentwicklung ist eben das was wir

**[38:45]** heute so als solid state oder

**[38:47]** Flashspeicher eben auch ansehen das

**[38:49]** heißt etwas was ohne Strom seine Daten

**[38:51]** behält aber dann mit elektronischen

**[38:54]** Möglichkeiten ausgestattet äh wieder

**[38:56]** überschreiben kann nicht ganz so

**[38:58]** wahlfrei wie im RAM also auch bei SSDs

**[39:02]** kann man oft nur ganze Blöcke schreiben

**[39:04]** ne also nicht so einzelne Bits

**[39:07]** manipulieren oder Beit manipulieren aber

**[39:10]** ja zusammen mit einer Steuerungslogik

**[39:12]** ist das immer noch eine sehr praktische

**[39:15]** Technologie die inzwischen auch

**[39:17]** Festplatten ablöst ne sieind Festplatten

**[39:20]** da drehen sich noch so magnetische

**[39:21]** Scheiben hoch dünn mit hoher

**[39:23]** Geschwindigkeit ne die haben sich auch

**[39:25]** über die Jahrzehnte immer mehr

**[39:26]** verbessert hat aber die SSDs sind zwar

**[39:29]** noch teurer als Festplatten aber haben

**[39:31]** keine beweglichen Teile mehr an der

**[39:33]** Stelle auch viel stabiler laufen den

**[39:36]** einfach den Rang ab ne genau also diese

**[39:39]** speicherarten sollten Sie unterscheiden

**[39:41]** können ich denke die meisten von ihnen

**[39:43]** kannten das auch äh konnten das

**[39:45]** jedenfalls zuordnen und äh das sind eben

**[39:48]** solche Grundkomponenten heutiger

**[39:50]** Computer die Adressen wie gesagt werden

**[39:53]** bals hoch gezählt auch heute noch ne

**[39:55]** auch wenn wir heute ne 64 Bit 128 Bit

**[39:58]** CPUs haben ne die also immer 8 oder 16

**[40:02]** bites gleichzeitig manipulieren das RAM

**[40:04]** wird immer noch beitweise durchgezählt

**[40:06]** dabei ist man einfach mal geblieben das

**[40:08]** ist auch ganz gut so sonst wäre das ja

**[40:10]** furchtbar mit der

**[40:13]** Umrechnerei der Siegeszug des PCs also

**[40:16]** wie gesagt der wurde gleichzeitig

**[40:17]** populär mit diesen homecomutern ein

**[40:20]** wesentlicher Unterschied war so so

**[40:21]** Homecomputer war im Prinzip so ein

**[40:23]** festes Ding ne also den wurde in einem

**[40:26]** produziert und vom User auch nicht mehr

**[40:28]** verändert da gab es vielleicht eine

**[40:30]** Erweiterungskarte so cartridge die man

**[40:32]** hinten mal reingesteckt hat oder so aber

**[40:34]** man hat den eigentlich nicht geöffnet

**[40:36]** also haben nürlich trotzdem viele

**[40:37]** gemacht aber es war nicht unbedingt so

**[40:39]** gedacht ne der kam sozusagen aus einem

**[40:42]** Guss mit dieser komponentenkonfiguration

**[40:44]** die der Hersteller mal als sinnvoll

**[40:45]** erachete da war schon eher die Ausnahme

**[40:48]** dass jemand mal den RAM erweitert hat

**[40:49]** oder so ne das einzigan ich mich da

**[40:52]** erinnern kann beim PC war das anders der

**[40:55]** war frühzeitig so konstruiert dass er

**[40:57]** aus Komponenten zusammengebaut wurde die

**[41:00]** auch einzeln tauschbar waren und dann

**[41:02]** eben später auch von verschiedenen

**[41:04]** Herstellern hergestellt worden sind also

**[41:07]** albm hat dieses PC Konzept da im Prinzip

**[41:10]** aus der Taufe gehoben und dann gesagt da

**[41:11]** können andere auch kompatible Geräte

**[41:14]** wie nannte man dann die IBM kompatiblen

**[41:17]** PCs heute ist das alles PC Laptop

**[41:19]** Arbeitsrechner wie auch immer ne also

**[41:22]** konnten andere Hersteller dort

**[41:23]** Komponenten liefern und äh albm hat sich

**[41:26]** offenbar nicht allzu viele Hoffnung

**[41:28]** gemacht jetzt rein mit dieser Hardware

**[41:30]** da auch viel Geld zu verdienen sie

**[41:31]** hatten aber ansonsten auch eine gewisse

**[41:33]** Marktmacht was Großrechner anging und

**[41:35]** waren mit dieser Entwicklung zufrieden

**[41:38]** für den Durchbruch des PCs war das

**[41:40]** natürlich enorm toll ne dann konnte man

**[41:42]** sagen ich hätte gern die Grafikkarte ne

**[41:44]** die ich brauche als was isti ich CD

**[41:47]** Anwender oder ein anderer für

**[41:49]** wordprocessing brauch vielleicht keine

**[41:51]** Grafik aber vielleicht ein größeren

**[41:53]** Monitor oder so ne also vielleicht

**[41:55]** höhere Aufl Lösung wie auch immer äh so

**[41:57]** konnte sich jeder das eben

**[41:59]** äh konfektionieren was er brauchte man

**[42:02]** konnte dann solche CD Laufwerke oder

**[42:04]** Festplattenlaufwerke da so einschieben

**[42:06]** ne und es gab eben eine gewisse

**[42:08]** Standardisierung wie das alles

**[42:10]** zusammenpasste fast so wie legeine

**[42:12]** zusammensetzen also ganz so einfach war

**[42:14]** es nicht ich kennne auch üble

**[42:16]** Geschichten dass jemand beim Versuch da

**[42:17]** eine Karte reinzustecken das Mainboard

**[42:19]** durchgebrochen hat oder so ne aber

**[42:21]** vielleicht wieder dieses Thema mit den

**[42:23]** grobmotorreckern unter den Ingenieuren

**[42:25]** oder so die gibt's wahrscheinlich bis

**[42:26]** heute noch ne und das sind solche

**[42:29]** typischen Standardkomponenten die

**[42:30]** Architektur hat sich natürlich immer

**[42:32]** wieder so alle paar Jahre mal geändert

**[42:33]** auch übrigens sogar die Ausrichtung des

**[42:35]** Motherboards ne aber das ist diese

**[42:37]** Hauptplatine Mainboard Motherboard ne

**[42:39]** also das ist sozusagen die die backban

**[42:42]** des Computers also da wo alle Funktionen

**[42:45]** zusammenlaufen was auch mit der

**[42:47]** Stromversorgung dann zusammengeführt

**[42:49]** wird und wo dann weitere Funktionen

**[42:51]** ebenso eingesteckt oder aufgesteckt

**[42:53]** werden ne also das ist was hier aus so

**[42:55]** grünlichchimmer dargestellt ist das

**[42:57]** große die haupplatine ne gearbeitet wird

**[43:00]** d mit einem Prozessor ne wir erklären

**[43:02]** gleich noch diesen Begriff aber das ist

**[43:05]** der eigentliche Computer also da wo

**[43:07]** gerechnet wird ne da wo dann heute

**[43:09]** milliardenfach irgendwie pro Sekunde

**[43:12]** addiert werden kann ne die CPU und da

**[43:15]** die auch sehr viel stromverbraucht damit

**[43:17]** auch sehr viel Energie also Wärme

**[43:19]** freisetzt muss sie sehr stark gekühlt

**[43:21]** werden deswegen sehen Sie CPUs selten

**[43:24]** sondern sie sehen vor allem kühlk

**[43:26]** von CPUs wenn sie mal irgendwo

**[43:28]** reingucken die dann auch auf viel größer

**[43:30]** sind als die CPU selbst also praktisch

**[43:32]** immer ne deswegen dre ist hier

**[43:34]** Prozessorkühler Arbeitsspeicher haben

**[43:36]** wir schon besprochen ne das ist also das

**[43:38]** RAM der Rom sind natürlich auch so

**[43:40]** Baustelle die da noch auf der Platine

**[43:43]** verbaut sind dann wurde noch manchmal

**[43:45]** unterschieden nach Grafikkarte ist

**[43:47]** natürlich heute so ein Bereich Gaming

**[43:48]** und künstliche Intelligenz auch wieder

**[43:50]** stark im kommen dass man sehr starke

**[43:52]** Grafikkarten hat bei Laptops oder

**[43:55]** einfach Computern sind auch manchmal

**[43:57]** dann direkt verbaut also ein ein Chip

**[43:59]** mit auf der Hauptplatine dann hat man

**[44:01]** gar keine anfassbare Grafikkarte ne

**[44:04]** Netzteil glaube ich weiß jeder was es

**[44:05]** ist ne für die langfristige Speicherung

**[44:08]** ne Festplattenspeicher wie die wurden

**[44:10]** vorne meistens so reingeschoben da gab's

**[44:12]** auch diese diskettenspeichern also es

**[44:14]** gab ja noch keine usbsticks bis Ende der

**[44:17]** nuller Jahre

**[44:18]** da hatte man also noch solche

**[44:20]** diskettenspeicher die man dann so

**[44:22]** entnommen hat

**[44:24]** und weitere Laufwerke und ja für den

**[44:26]** Menschen natürlich auch noch Monitor

**[44:27]** Tastatur Maus noch dort waren die

**[44:29]** Steckverbindungen bei den PCs so mehr

**[44:32]** oder weniger genormt ne also ist ja bis

**[44:34]** heute so also heute ist fast alles USB

**[44:37]** aber da gab es eben so genormte Stecker

**[44:39]** da konnte man sich die Tastatur woanders

**[44:41]** kaufen als die Maus und wo anders als

**[44:43]** den Rest des Computers und das war

**[44:45]** wirklich neu das galt für diese

**[44:47]** homecomuter eben nicht war allerdings

**[44:50]** auch ein bisschen teurer insgesamt also

**[44:53]** ein ein so vollwertigen PC den konnte

**[44:56]** man sich als Teenager nicht leisten ich

**[44:58]** meine es gibt immer wieder Teenager mit

**[44:59]** sehr reichen Eltern oder so aber

**[45:02]** das war jetzt deutlich mehr als das Geld

**[45:05]** was man vielleicht zur Konfirmation oder

**[45:07]** so

**[45:09]** bekam aber jetzt für Büros oder so warum

**[45:12]** nicht ne dann kann Rechner ja auch so

**[45:13]** mehrere Monatsgehälter Kosten wenn das

**[45:16]** eben ein Mitarbeiter

**[45:18]** braucht um sich diesem CPU Begriff auch

**[45:21]** zu nähern

**[45:23]** noch mal so ein gewisser historischer

**[45:24]** Rückblick wir hat schon gesehen oder

**[45:27]** kurz diskutiert zus hat dann die

**[45:29]** Computerprogramme von Filmstreifen ne

**[45:31]** und andere Rechner dann so von

**[45:33]** Lochkarten gelesen ne

**[45:35]** m es gibt also eine gewisse Vorstellung

**[45:37]** ein Computer arbeitet dadurch dass er

**[45:40]** Kommandos liest und ausführt so ähnlich

**[45:43]** wie so ein Leierkasten ne oder so ein so

**[45:45]** elektrisches Klavier kennen Sie

**[45:47]** vielleicht ne da sind dann auch so

**[45:48]** Streifen drin oder Trommeln ne gibt's

**[45:50]** auch so Miniatur leierkästen so so

**[45:53]** Zentimeter groß manchmal so so Bereich

**[45:55]** gesch B Artikel oder so kennen sie das

**[45:57]** vielleicht ne und dann werden die

**[45:59]** Befehle eben ausgeführt ne und

**[46:03]** diese

**[46:04]** Grundkonstruktion die war auch

**[46:06]** maßgeblich für die ersten Computer weil

**[46:08]** man das schon kannte es gab auch schon

**[46:10]** so elektromechanische Webstühle z.B und

**[46:13]** andere Geräte die also schon was

**[46:15]** hergestellt haben und sowas ähnliches

**[46:17]** wie Algorithmen ausgeführt haben die

**[46:19]** haben jetzt nicht wirklich gerechnet die

**[46:21]** haben dann vor allem irgendwas

**[46:22]** automatisiert aber

**[46:24]** die Erfahrung hat natürlich zu Nutze

**[46:26]** gemacht ne auch was was da eben stabil

**[46:28]** läuft ne dementsprechend wurden eben die

**[46:31]** Befehle gelesen ne und die Daten kamen

**[46:34]** dann aus irgendeinem dieser

**[46:36]** Speichertechnologien ne was eben aber

**[46:39]** bei dieser Technologie oder bei dieser

**[46:41]** Architektur eben maßgeblich ist ne das

**[46:43]** bezeichnen wir eben heute als als

**[46:44]** Harvard Architektur ist dass Befehle und

**[46:47]** Daten aus verschiedenen speichern kommen

**[46:50]** das eine vielleicht ein Filmstreifen das

**[46:52]** andere sind Bits die in äh Elektronen

**[46:55]** Röhren äh vorgehalten werden also völlig

**[46:58]** verschiedene Technologien und das war

**[47:01]** auch erstmal gut und richtig so um das

**[47:04]** ganze mal äh zum laufen zu kriegen aber

**[47:07]** man hat natürlich dann auch schnell

**[47:08]** Nachteile äh davon wahrgenommen ähm ja

**[47:13]** also z.B das das Programm zu ändern beim

**[47:15]** iniak ne da musste man diese ganzen

**[47:17]** Steckverbindungen erneuern sich da sehr

**[47:20]** viele Pläne machen das war natürlich

**[47:22]** sehr aufwendig und dann hat man sich

**[47:23]** schon gewünscht ein Computer könn kann

**[47:25]** ja nicht das Programm vielleicht auch

**[47:27]** mal so lesen wie Daten also irgendwo

**[47:30]** hernehmen dass ich das nicht neu

**[47:31]** verdaten muss von Hand was ja selbst bei

**[47:35]** einer kleinen Änderung viele Stunden

**[47:36]** eben dauern kann das liegt dann eben

**[47:38]** nahe und das wird dann aus heutiger sich

**[47:42]** so als Nachteil diese harvardarchitektur

**[47:44]** gesehen das ist ein bisschen sehr stark

**[47:46]** vereinfacht weil es gehören noch mehr

**[47:47]** Ideen zuur harvardarchitektur da wären

**[47:49]** sich manche hardwareexerten das will ich

**[47:51]** nur einmal erwähnt haben das ist für die

**[47:53]** Lehrer oft etwas grob vereinfacht aber

**[47:55]** manchmal braucht man ja auch erstmal so

**[47:57]** Grundbegriffe ne also man kann sich

**[47:59]** erstmal merken harvardarchitektur heißt

**[48:01]** eben Befehle und Daten kommen von

**[48:03]** unterschiedlichen Quellen und das sind

**[48:05]** dann auch sehr unterschiedliche

**[48:06]** Speichertechnologien ne Vorteil ist aber

**[48:09]** auch ne wir haben dann so Rechenwerke

**[48:12]** die können auch von beiden Seiten diese

**[48:13]** Daten lesen das Ganze also ein Addierer

**[48:16]** oder so das wäre so ein rechenwerker und

**[48:18]** ähm das Steuerwerk äh macht sozusagen

**[48:22]** die algorithmische Steuerung entscheidet

**[48:23]** also jetzt wird addiert dann wird m

**[48:25]** dziert dann wird das zurückgeschrieben

**[48:27]** und so weiter bis das ganze

**[48:29]** zusammengesetzt wird zu einem

**[48:31]** Algorithmus und man muss also da nicht

**[48:35]** warten bis der Speicher bereit ist oder

**[48:36]** so weil er gerade ein Befehl übermittelt

**[48:38]** danach wieder Daten oder so ne also das

**[48:41]** ist hier ein Vorteil und es gibt noch

**[48:43]** andere Vorteile die sich auch bis heute

**[48:45]** so für riskprozessoren halten aber das

**[48:47]** wäre dann eine andere Spezialvorlesung

**[48:49]** worauf wir eher hinaus wollen im ersten

**[48:52]** Semester die Nachteile der

**[48:54]** hararchitektur wurden dann überwunden

**[48:56]** und

**[48:57]** äh man hat diese von Neumann Architektur

**[49:01]** aus der Taufe gehoben von Neumann war

**[49:03]** einer dieser computerpioniere und der

**[49:05]** hat das mal in den paper schön

**[49:06]** aufgeschrieben ne diese diese Nachteile

**[49:09]** und hat ein Vorschlag gemacht der letzt

**[49:12]** sich darauf hinausläuft das Computer

**[49:14]** eben so bauen sie haben so eine zentrale

**[49:16]** Einheit CPU genannt ne also nennen wir

**[49:19]** heute auch noch CPU also central

**[49:21]** processing unit wir sagen heute kurz

**[49:24]** den Prozessor oder die CPU ne und diese

**[49:28]** zentrale Einheit kann eben auf einen

**[49:30]** Speicher zugreifen und dem Speicher

**[49:32]** können sowohl Daten liegen als auch

**[49:35]** Befehle die die CPU ausführt im selben

**[49:38]** Speicher hat zwar diesen

**[49:40]** flaschenhalsnachteil ne lese ich jetzt

**[49:42]** gerade befehlsdaten kann ich keine

**[49:44]** Arbeitsdaten lesen also so über ein

**[49:47]** Daumen ist er dann vielleicht nur halb

**[49:48]** so schnell ne also dieser Nachteil ist

**[49:50]** nicht ganz vermeidbar aber die Vorteile

**[49:53]** sind natürlich auch offenkundig ich kann

**[49:55]** mal eben ein Programm modifizieren ich

**[49:57]** kann es in den Speicher laden vielleicht

**[49:59]** dort sogar reduzieren also eine andere

**[50:01]** Adresse bringen kleine Änderungen

**[50:03]** vornehmen und wieder zur Ausführung

**[50:05]** bringen und je nach Anwendungsbereich

**[50:07]** des Computers ist das natürlich ein

**[50:09]** unschlagbarer Vorteil ne also vielleicht

**[50:12]** will ich ja heute mal was anderes machen

**[50:14]** als morgen ne und das ging damals mit

**[50:16]** dem eniak nicht ne also hat man

**[50:19]** irgendwie programmiert und dann musste

**[50:20]** aber auch ein paar Wochen mit diesem

**[50:21]** Programm laufen wenn man sich die Arbeit

**[50:23]** nicht noch mal machen wollte für

**[50:24]** irgendeine Idee oder so ne okay es gibt

**[50:27]** diesen gemeinsamen Speicher nach wie vor

**[50:29]** ein Rechenwerk ne also Alu auch genannt

**[50:32]** arithmetic Logic unit das führt also

**[50:34]** solche Operationen aus ne wie bitchiften

**[50:37]** addieren zählen ne und so weiter und ja

**[50:41]** da kommt eben Eingabe und äh äh

**[50:45]** irgendwelche Daten die dann vielleicht

**[50:46]** auch den Speicher wandern und die

**[50:48]** Rechenergebnisse werden ausgegeben all

**[50:51]** das in einer kompakten Architektur und

**[50:54]** ähm die hat sich letzlich durchgesetzt

**[50:57]** also die Vorteile waren hier so

**[51:00]** überbordend das abgesehen jetzt von so

**[51:03]** spezialteilarchitekturen die bis die es

**[51:04]** bis heute gibt natürlich jeder Rechner

**[51:07]** diese von neumannarchitektur hat ich

**[51:09]** denke für viele von ihnen ist das

**[51:11]** überhaupt fremd die Vorstellung dass wir

**[51:13]** was anderes noch hätten als ein

**[51:15]** Arbeitsspeicher noch ein Speicher wo

**[51:17]** Programme drin liegen

**[51:19]** ne weil das in unserem heutigen denken

**[51:21]** ist das nicht mehr getrennt ne aber wenn

**[51:23]** man vorher in Webstühlen und so was und

**[51:25]** elektrischen Klavieren gedacht hat war

**[51:27]** diese Trennung erstmal offenkundig und

**[51:29]** dann braucht man erstmal solche

**[51:31]** Ideen also kurz um der Rechner auf den

**[51:34]** sie gerade starren oder den sie in der

**[51:36]** Tasche tragen hat im wesentlichen diese

**[51:38]** von neumannarchitektur und hier gibt es

**[51:42]** so eine regelmäßigen Ablauf ne das ist

**[51:45]** dann sozusagen der der Takt der wird

**[51:48]** dann auch so genannt eines Computers

**[51:50]** also diese ständige Abarbeiten von

**[51:52]** Befehlen ne kann man sich hier so als

**[51:54]** drei Schritt vorstellen also wir holen

**[51:57]** uns ein Maschinenbefehl also in der

**[51:59]** Regel aus dem RAM oder vielleicht auch

**[52:01]** mal aus dem ROM Computer

**[52:03]** einschalten und der Befehl sagt

**[52:05]** irgendwas sowas wie addiere den Wert mit

**[52:08]** dem Wert und sagt natürlich auch wo die

**[52:10]** Werte dann herkommen irgendwie

**[52:12]** cpureister oder ähnliches den Begriff

**[52:15]** klären wir auch gleich noch dann wird

**[52:17]** der Befehl eben decodiert das ist ja

**[52:19]** letztlich so ein Bitmuster und da muss

**[52:22]** da irgend so eine elektronische Einheit

**[52:23]** sagen ah dieses Bitmuster steht dann für

**[52:25]** Inkrement oder Dekrement oder Addition

**[52:28]** oder so und dann wird der Befehl

**[52:30]** letztlich ausgeführt vom

**[52:33]** Rechenwerk und dann kann man sich

**[52:35]** vorstellen es gibt so einen program

**[52:38]** Counter auch kurz PC genannt nicht

**[52:42]** verwechseln mit Personal Computer oder

**[52:44]** so der sagt eben dort ist der nächste

**[52:46]** Maschinenbefehl z.B inkrementier ein

**[52:49]** Register oder so und wenn der Befehl

**[52:52]** ausgeführt ist

**[52:54]** ne dann geht er eben zum nächsten über

**[52:58]** und das ist dann sowas wie ++ 1 je nach

**[53:00]** Architektur kann auch mal sein + 2 oder

**[53:02]** + 4 oder so aber das sind jetzt Details

**[53:06]** aber der program Counter wandert einfach

**[53:08]** rechts durch den Speicher ne und wenn

**[53:11]** jetzt sowas passiert ne sie wissen für

**[53:13]** Turing Mächtigkeit sie ahnen es

**[53:16]** zumindestens brauche ich sowas wie ein

**[53:18]** Sprung dass ich sagen ich zähl mal

**[53:19]** irgendwie bis 10 aber solange springen

**[53:21]** bitte wieder zurück ich suche gerade

**[53:22]** alle Primfaktoren von 11 oder so um fest

**[53:25]** stellen das ist eine Primzahl also

**[53:27]** brauche ich so eine Schleife die

**[53:28]** vielleicht bis 11 zählt oder bis Wurzel

**[53:30]** 11 oder so also kurz um ich muss auch

**[53:32]** mal zurückspringen können und das geht

**[53:34]** auch ne statt + 1 können wir auch sagen

**[53:37]** es gibt so eine Zuweisung das heißt ein

**[53:39]** Befehl verändert eben den brokerum

**[53:42]** Counter also es kann z.B sein dass hier

**[53:45]** der Befehl ist ne pcppel g 0 ich deute

**[53:50]** das jetzt hier mal nur so an letztlich

**[53:52]** ist auch so ein Bitmuster im Speicher

**[53:55]** und das heißt dann geh bitte zurück an

**[53:57]** den Anfang das ja so ein typischer Reset

**[54:00]** Knopf ne also wir setzen den brokram

**[54:02]** Counter auf Null und dann werden die

**[54:04]** ersten Maschinenbefehle im Speicher

**[54:05]** ausgeführt im romspeicher das ist das

**[54:08]** was wir so mit kalstart oft verbinden

**[54:10]** also Resetknopf oder Einschalten ne das

**[54:13]** kann eben auch sein ne und so kann ich

**[54:15]** eben Befehle mehrfach ausführen in der

**[54:18]** Schleife und mit bedingtem Sprung eben

**[54:21]** auch ja die schleifenausführung abhängig

**[54:23]** machen vom Rechner Ergebnissen von

**[54:25]** Bedingungen ne und das sind diese

**[54:30]** Sprungbefehle die manipulieren also den

**[54:32]** brokerm

**[54:33]** Counter merken sie so ein paar einfache

**[54:36]** Grundideen und plötzlich habe ich einen

**[54:37]** Computer also plötzlich kann ich all das

**[54:40]** was heute Computer auch können ne der

**[54:43]** Rest ist dann wieder Performance und so

**[54:45]** weiter ne ja die die Haupteinheit ist

**[54:48]** eben die CPU oder der Prozessor ne den

**[54:51]** man sich heute nicht mehr wirklich

**[54:53]** angucken kann also die eigentlichen

**[54:55]** Einheiten sind super miniaturisiert

**[54:57]** super klein sie sehen wie gesagt vor

**[55:00]** allem den Kühlkörper aber man kann

**[55:01]** natürlich solche Vergrößerung oder

**[55:03]** Querschnitte machen hier sehen Sie

**[55:04]** ältere CPUs da kann man noch halbwegs

**[55:06]** was erkennen so wie Leiterbahn und

**[55:08]** ähnliches ne und

**[55:10]** dort ist eben Rechenwerk und Steuerwerk

**[55:12]** zusammen eingebaut ne und so ein

**[55:15]** bisschen Arbeitsspeicher ist da auch

**[55:17]** drin ganz wenig tatsächlich im Vergleich

**[55:19]** zum RAM aber es ist gut wenn er nicht

**[55:21]** jeden Wert immer ins RAM schreiben oder

**[55:23]** aus dem RAM holen muss weil das ist

**[55:25]** aufwendig also RAM ist zwar schnell aber

**[55:28]** ich muss schon noch warten bis die Daten

**[55:29]** über die Leitungen nach der adress

**[55:32]** Zuweisung kommen noch schneller geht's

**[55:34]** wenn ich so eine Art kleine Variable in

**[55:36]** der CPU habe die nennen wir dann

**[55:38]** Register manche von den ersten CPUs

**[55:41]** hatten auch nur eins also für die

**[55:43]** Zwischenergebnisse immer ein Register

**[55:45]** nach man so Akkumulator dort wurde also

**[55:47]** immer das Rechenergebnis akkumuliert

**[55:49]** heute gibt's das auch noch oft das ist

**[55:51]** ein Register a aber weil es praktisch

**[55:54]** ist gibt's noch Register B Register C

**[55:56]** und so weiter er die sind sogar

**[55:57]** durchnummeriert ganz viele und ansonsten

**[56:00]** ist die Hauptaufgabe eben zu arbeiten ne

**[56:03]** also diese Maschinenbefehle zu kennen

**[56:04]** die auszuführen und diese

**[56:06]** Rechenoperationen

**[56:08]** ja in hoher Geschwindigkeit in einem

**[56:11]** Takt ne also der Takt ist in mit einer

**[56:14]** Milliarde aufwärts Taktzyklen pro

**[56:16]** Sekunde eben durchzuführen also nicht

**[56:19]** jeder Befehl wird in einem Takt erledigt

**[56:22]** wissen Sie vielleicht also wei so Intel

**[56:23]** CPU dann man sowas wie wie vier Takte

**[56:26]** oder so aber ähm wieder Details also im

**[56:30]** Wesentlichen können Sie sagen eine

**[56:31]** Milliarde Befehle pro Sekunde schafft

**[56:34]** eine heutige CPU mit Links ne und manche

**[56:37]** sogar noch ein paar mehr

**[56:40]** ähm eine große Innovation noch im

**[56:43]** Vergleich seh zu dem als super schnell

**[56:45]** empfundenen enak ne also wenn sie jetzt

**[56:47]** wieder den Zweiten Weltkrieg Zurückgehen

**[56:49]** der konnte 1000 zahlen pro Sekunde

**[56:51]** addieren und ihr Alter schwaches MacBook

**[56:54]** auf das gerade gucken dann wirklich eine

**[56:56]** Milliarde zahlen pro Sekunde ne also da

**[56:58]** ist dann noch mal eine Faktor Million

**[56:59]** drin abgesehen davon dass sie sich auch

**[57:02]** Ihren Notebook leisten können und ein

**[57:04]** enak glaube ich hätte sich keiner von

**[57:06]** uns leisten können od vielleicht

**[57:08]** einzelne ich weiß nicht wie viele

**[57:09]** milliardärsk Kinder hier im Raum sind ne

**[57:11]** verstehe ich auch wenn sie das nicht

**[57:13]** jedem erzählen

**[57:15]** wollen gut was macht denn jetzt so eine

**[57:17]** CPU die Beispiele die ich immer hatte

**[57:19]** war sowas wie+ 1 also inkrementieren

**[57:22]** oder addieren und dann habe ich öfters

**[57:24]** mal schon gesagt viel mehr kann die auch

**[57:26]** nicht subtrahieren ist so wie ad ein

**[57:28]** Zweier Komplement und so ne und

**[57:31]** vor allem kann sie halt das was man

**[57:34]** elektronisch sehr leicht umsetzen kann

**[57:37]** also das geht eben wie gesagt beim

**[57:39]** addiieren gut aber es gibt noch diese

**[57:40]** anderen Logik Operationen die auch hier

**[57:42]** stehen Sowi and or X or not so mit ein

**[57:45]** bisschen mehr Details machen sie das ja

**[57:46]** auch der Mathe Vorlesung dann wissen sie

**[57:48]** da gibt so eine Wahrheitstabelle und

**[57:51]** damit ist die Sache auch erklärt also

**[57:53]** bei also true and true ist true und alle

**[57:57]** anderen Kombinationen sind false ob ich

**[58:00]** das true oder false nenne oder ull oder

**[58:01]** ein ist letztlich egal es kommt auch

**[58:05]** selbe raus ne oder ne oroperation wenn

**[58:08]** eins wahr ist dann ist auch ne die

**[58:11]** Verknüpfung diese orverknüpfung von zwei

**[58:13]** Bits ist dann auch wahr also in drei von

**[58:15]** vier Fällen ist es wah nur wenn beide

**[58:17]** falsch sind ist es falsch Not ist eben

**[58:19]** di bitflippen und X or ist so ähnlich

**[58:22]** wie addition nur halt ein und ein ist

**[58:24]** wieder null da passiert sozusagen der

**[58:26]** Überlauf innerhalb eines Bits ne und

**[58:28]** damit kann ich erstaunlich viel

**[58:31]** machen und sie sind sehr leicht

**[58:33]** elektronisch realisierbar und deswegen

**[58:36]** kann das auch jede CPU ne also dadurch

**[58:39]** gibt solche Kategorien ne dieses

**[58:41]** arithmetische ne also Grundrechenarten

**[58:43]** können sich vorstellen manchmal laufen

**[58:45]** auch so kleinste Programme auf CPUs dann

**[58:48]** können Sie auch multiplizieren od sogar

**[58:49]** Wurzelziehen oder sowas ne ähm bitweise

**[58:53]** logische Operation die sehen Sie hier in

**[58:54]** diesen vier Tabellen ne

**[58:56]** speicheroperation also irgendwie zu zu

**[58:59]** fragen ne wie lautet das Beit an dieser

**[59:01]** Stelle dann wird das zurückgeliefert das

**[59:03]** ist al ein typischer Maschinenbefehl ne

**[59:06]** und ansonsten alles was vergleichen

**[59:09]** verzweigen hier heißt also der bedingte

**[59:12]** Sprung ne vergleiche ich zwei Werte dann

**[59:14]** springe ich woanders hin im Programm das

**[59:16]** brauche ich noch und mehr kann eine CPU

**[59:20]** tatsächlich auch nicht also die kann

**[59:22]** schon viel mehr als eine Tring Maschine

**[59:23]** also im Sinne einer userfendliness des

**[59:27]** Programmierers also hat man hier ein

**[59:29]** paar mehr

**[59:30]** Möglichkeiten aber damit jetzt

**[59:32]** komplexere Programme zu schreiben ist

**[59:33]** schon

**[59:34]** mühsam trotzdem irgendeiner muss es ja

**[59:37]** machen weil Ihr Computer besteht nur mal

**[59:39]** im Wesentlichen aus dieser CPU und das

**[59:42]** bringt uns auf diesen Begriff

**[59:44]** Maschinensprache noch mal etwas genauer

**[59:46]** wie programmieren wir jetzt eigentlich

**[59:50]** Maschinensprache und das war am Anfang

**[59:53]** tatsächlich so wie sie das im Kästchen

**[59:55]** oben rechts sehen dort ist jetzt eine

**[59:57]** Folge von Balz das ist jetzt hier

**[59:58]** hexadezimal dargestellt einfach weil es

**[01:00:00]** dann so ein schönes Muster gibt aber das

**[01:00:03]** spielt hier keine Rolle im Computer

**[01:00:04]** liegen eh Bits vor und dann hat eben

**[01:00:07]** jemand programmiert der kannte die CPU

**[01:00:09]** vielleicht hat er so ein Datenblatt vor

**[01:00:11]** sich gehabt und der sagte okay ich habe

**[01:00:13]** jetzt einen einfachen Algorithmus gerade

**[01:00:14]** im Kopf den kann ich so direkt mal

**[01:00:16]** runter programmieren da brauche ich

**[01:00:17]** jetzt kein themam oder so also ich

**[01:00:20]** brauche zwei prozessorregister ne dann

**[01:00:24]** ich jetzt aus irgendwelchen Gründen die

**[01:00:25]** Register 2 und 3 und dort muss ich werte

**[01:00:29]** re eintragen ne da sehen sie 06 0220

**[01:00:34]** sind die ersten drei bites und er wusste

**[01:00:36]** eben dieser Befehl 06 damit kann ich

**[01:00:38]** werte schreiben also kopieren

**[01:00:41]** sozusagen und das zweite Register

**[01:00:43]** deswegen kommt da 02 und danach der Wert

**[01:00:45]** 20 das ist der Wert das Heß diese drei

**[01:00:48]** Bits weisen diesen hexadezimalen Wert 20

**[01:00:52]** dem zweiten Register zu

**[01:00:55]** das wusste der einfach oder hat Blatt

**[01:00:57]** abgelesen und das klingt jetzt wir einer

**[01:00:59]** Strafarbeit so programmieren zu müssen

**[01:01:01]** ist es auch aber es war machbar weil so

**[01:01:06]** viele verschiedene Maschinenbefehle gab

**[01:01:08]** es nicht wenn sie da eine Woche

**[01:01:09]** gearbeitet haben hatten sie im Kopf da

**[01:01:10]** brauchen sie auch kein Datenblatt mehr

**[01:01:12]** und sagte ja danach eben 0603 E8 weil im

**[01:01:15]** dritten Register hätte ich gerne den

**[01:01:16]** Wert E8 stehen ne dann möchte ich das

**[01:01:19]** Register in den Speicher schubsen wie

**[01:01:21]** das gleich funktioniert mit dem Stack

**[01:01:23]** lernen wir noch kennen das ist dann

**[01:01:25]** 3200 das heißt das Register mit der

**[01:01:27]** Nummer 0 wird im Speicher abgesichert

**[01:01:29]** und so weiter und so konnen Sie Programm

**[01:01:31]** runterschreiben bisschen fies ist der

**[01:01:33]** Sprung na wenn es dann heißt okay spring

**[01:01:37]** mal zurück an die Stelle 7 oder so dann

**[01:01:39]** mussten sie vorher diese bites abzählen

**[01:01:41]** und sagen ja Befehl 7 oder also Adresse

**[01:01:45]** 7 ist ist dann der achte Befehl im RAM

**[01:01:48]** oder hier noch ein paar weniger manche

**[01:01:50]** Befehle noch Parameter hatten ne also

**[01:01:52]** irgendwie abzählen und sagen okay damit

**[01:01:54]** dieser Sprung an der richtigen Stelle

**[01:01:55]** ist musst du dann was ich 12 bites

**[01:01:57]** zurück an die Stelle 7 springen das eben

**[01:02:00]** ausrechnen und dann konnen du noch so

**[01:02:01]** ein jumpbefehl dort entsprechend

**[01:02:03]** realisieren ne also so kann man

**[01:02:06]** Maschinensprache schreiben macht kein

**[01:02:09]** Mensch also heute jedenfalls nicht mehr

**[01:02:11]** noch sehr wenige ganz komische Menschen

**[01:02:13]** glaube ich die die so Maschinensprache

**[01:02:15]** schreiben würden anfangs musste man es

**[01:02:17]** so machen aber natürlich sucht man dann

**[01:02:20]** Erleichterung wer will denn so

**[01:02:21]** programmieren wie es da oben rechts

**[01:02:23]** steht also so ein Programm ist ja völlig

**[01:02:24]** unübersichtlich suchen sie da mal ein

**[01:02:26]** Fehler oder so ne die CPU die kann

**[01:02:29]** natürlich mit diesen hexwerten die sie

**[01:02:30]** als Bitmuster vorfindet einfach umgehen

**[01:02:32]** diese hart verdratet ne dann werden die

**[01:02:35]** Befehle entsprechend ausgeführt dafür

**[01:02:37]** gibt's dann sogenannte assempl Sprachen

**[01:02:40]** es ist sowas ähnliches wie eine

**[01:02:41]** Programmiersprache aber es ist wirklich

**[01:02:43]** eine Eins zuueins Umsetzung dieser

**[01:02:46]** Maschinenbefehle in eine Form die für

**[01:02:48]** den Menschen aber etwas leichter lesbar

**[01:02:51]** ist und auch wartbar ne also diese

**[01:02:54]** Befehle nennt man dann nanomix so im

**[01:02:56]** Sinne von

**[01:02:57]** Gedächtnisstützen und die sehen sie auch

**[01:03:00]** da drunter und das ist übrigens dasselbe

**[01:03:02]** Programm das heißt der Programmierer der

**[01:03:04]** schreibt nicht mehr heutzutage

**[01:03:07]** 060220 der schreibt Move

**[01:03:10]** c,32 und Move heißt eben bewegen das ist

**[01:03:13]** jetzt hier in Kurzform deswegen fehlt

**[01:03:14]** das E und Move wird hier gebraucht im

**[01:03:18]** Sinne von kopieren das hat sich mal so

**[01:03:20]** eingebürgert im sler nenomic sprach

**[01:03:24]** und das

**[01:03:26]** ist immer also auch eine Realität fast

**[01:03:29]** immer aber jetzt für diese Vorlesung

**[01:03:30]** immer zielkma Quelle das Prinzip muss

**[01:03:33]** man einmal verstanden haben so leicht

**[01:03:36]** kontraintuitiv aber hat man dann auch

**[01:03:38]** verstanden also nach C wird 32

**[01:03:42]** geschrieben und diese diese Register die

**[01:03:44]** sind halt eigentlich Register 0 Register

**[01:03:46]** 1 Register 2 damit man das aber nicht

**[01:03:48]** dauernd verwechselt wenn da SAS stehen

**[01:03:50]** würde wie move

**[01:03:52]** 2,3 kann man schon mal durcheinander

**[01:03:54]** kommen was ist jetzt das Register

**[01:03:56]** deswegen werden die durchbuchstabiert

**[01:03:58]** wir schreiben MVE

**[01:03:59]** c,32 und das ist dann das was sie in

**[01:04:02]** anderen Programmiersprache als C = 32

**[01:04:04]** schreiben oder C g= 32 dafür gibt's eben

**[01:04:08]** einen Maschinenbefehl der kann wirklich

**[01:04:10]** seine eigenen Register in einem Schritt

**[01:04:13]** belegen MVE d,232 dasselbe was oben

**[01:04:16]** steht nur halt E8 deswegen haben sie

**[01:04:19]** vielleicht nicht sofort erkannt ne und

**[01:04:20]** 32 ist 2 und der mvebefehl hat halt

**[01:04:24]** diesen Code 6 das ist einfach ein

**[01:04:25]** Bitmuster was man mal festgelegt hat und

**[01:04:29]** der zweite der erste Parameter ist wie

**[01:04:31]** gesagt C oder D wenn man das

**[01:04:33]** durchnummeriert bzw

**[01:04:35]** durchbchstabiert push a push B ich fü es

**[01:04:38]** mal ganz schnell ein aber es kommt

**[01:04:41]** gleich noch auf ein anderen Folie

**[01:04:42]** spätestens nächste Woche was sie auch

**[01:04:44]** noch haben ist ein sogenannter

**[01:04:47]** Stackpointer Stack für Stapel und dort

**[01:04:50]** können sie mal eben schnell Daten

**[01:04:51]** ablegen mit wenigen maschinenbefehlen of

**[01:04:54]** ar mit einem Maschinenbefehl und äh wenn

**[01:04:57]** dort ein Wert abgelegt wird

**[01:05:00]** äh wandert der tatsächlich nach

**[01:05:04]** links das heißt der das Programm wandert

**[01:05:07]** von links nach rechts am anderen Ende

**[01:05:08]** vom Speicher also ne bei ein sehr

**[01:05:10]** simplen Rechner haben sie alles

**[01:05:12]** sozusagen in einer Struktur ist der Deck

**[01:05:14]** und der wandert von rechts nach links

**[01:05:16]** wenn die sich treffen gibt's eine

**[01:05:19]** größere Störung ist der Speicher voll

**[01:05:21]** und rennt einfach weiter quasi ne aber

**[01:05:24]** so ist das gedacht und dann habe ich so

**[01:05:26]** ein Stapelspeicher ne der Begriff komm

**[01:05:28]** glaube ich auch schon in der Vorlesung

**[01:05:30]** vor vielleicht bei Herrn Richter oder so

**[01:05:32]** ne das ist eben dieses

**[01:05:35]** deckstruktur ne und da der Wert den ich

**[01:05:38]** zuerst lege der ist unten der nächste

**[01:05:39]** Wert kommt drauf der dritte Wert

**[01:05:41]** ist ganz oben ne und das nennt man ein

**[01:05:44]** Push wenn ich was drauf lege ne wie

**[01:05:46]** Zettel auf dem Schreibtisch und wenn ich

**[01:05:48]** es wieder runternehme vom Stack dann ist

**[01:05:50]** es ein popbefehl also Pop geschrieben ne

**[01:05:53]** und und das ist auch sehr praktisch und

**[01:05:55]** Parameter übergeben an andere

**[01:05:56]** Programmteile und das ist so praktisch

**[01:05:58]** dass man eigene Maschinenbefehle dafür

**[01:06:00]** gemacht hat die müssen auch letztlich

**[01:06:02]** nur ins RAM Schreiben an irgendein

**[01:06:03]** Stelle und den Stackpointer

**[01:06:05]** dekrementieren also wenn man so will

**[01:06:07]** zwei Befehle in einem die man hier sehr

**[01:06:11]** schön kombinieren kann und das

**[01:06:12]** Stackpointer ist eben auch so ein

**[01:06:14]** Register im der CPU wie auch der program

**[01:06:17]** Counter und die Register ABC und so

**[01:06:19]** weiter

**[01:06:20]** ne fast mehr muss man nicht wissen jetzt

**[01:06:24]** können Sie schon Maschinensprache das

**[01:06:25]** habe ich Prinzip jetzt alles erklärt was

**[01:06:27]** die können Rest ist auch noch so

**[01:06:29]** movbefehle das gleich noch auf einer

**[01:06:31]** Folie aber ich kann schon mal verraten

**[01:06:33]** eckige Klammern heißt es wird im

**[01:06:35]** Speicher gelesen oder geschrieben also

**[01:06:37]** wenn es rechts ist wird gelesen SMer

**[01:06:39]** zielkma Quelle wenn es links ist wird's

**[01:06:41]** geschrieben und ink ist inkrementieren

**[01:06:45]** compare ist vergleichen

**[01:06:47]** und Jump gibt es sowas wie hier jnz das

**[01:06:50]** heißt Jump not Zero das heißt es wird

**[01:06:53]** auch noch noch bei einem Register

**[01:06:54]** geschaut ob das Null ist oder nicht und

**[01:06:56]** in dem Fall wenn es nicht Null ist füt

**[01:06:58]** ein Sprung

**[01:07:00]** aus das ist das ganze Geheimnis der

**[01:07:03]** Maschinensprache und so kann man auch

**[01:07:05]** programmieren Sie werden es bei GDI auch

**[01:07:07]** erlernen ne wei es manche freuen sich

**[01:07:10]** drauf andere nicht so sehr aber be

**[01:07:13]** anderen Themen auch wir haben einfach

**[01:07:14]** die Themen die wir so ein bisschen mehr

**[01:07:16]** mögen wir machen es ihn aber maximal

**[01:07:19]** einfach und zwar werden wir einführen

**[01:07:22]** diesen Übungs sempler von Markus

**[01:07:26]** schweichhauser der ist also kostenlos

**[01:07:28]** das ist einfach so Java Applikation

**[01:07:30]** brauchen Sie nur einmal drauf klicken

**[01:07:31]** haben sie direkt im

**[01:07:33]** Browser und das ist also ein 8 Bit

**[01:07:36]** assempler es wird gleichzeitig eine ein

**[01:07:38]** ganzer Computer simuliert aber ein sehr

**[01:07:40]** simpler der hat nur 256 B DRAM einfache

**[01:07:44]** Videoausgabe und äh ja eben diese

**[01:07:48]** Assembler Befehler die sie jetzt eben

**[01:07:49]** auch schon mal gesehen hatten und die

**[01:07:51]** sind im Wesentlichen aber die gleichen

**[01:07:52]** die sie jetzt auch bei der richtigen

**[01:07:53]** sler Programmierung hätten nur da das

**[01:07:56]** Toolset für richtige assempler

**[01:07:57]** Programmierung ein bisschen aufwendiger

**[01:07:59]** ist das würde sehr schnell so die

**[01:08:01]** Übungen sprengen im ersten Semester wir

**[01:08:02]** wollen noch andere Themen machen

**[01:08:04]** benutzen wir eben diesen Simulator der

**[01:08:07]** hat noch den großen Vorteil dass sie

**[01:08:08]** auch dauernd sehen was sie tun das ist

**[01:08:10]** nämlich in der Realität oft nicht so ich

**[01:08:13]** zeig das mal eben ach soo ich muss den

**[01:08:15]** Browser hier

**[01:08:17]** noch aktiven Bildschirm bringen so ich

**[01:08:21]** habe hier noch mal CPU nachgeschlagen

**[01:08:23]** wie sie merken vor der Vorlesung gucke

**[01:08:25]** ich noch mal ob ich alles richtig mache

**[01:08:27]** dann GI mal eine Abkürzung

**[01:08:30]** Zentraleinheit und hier sehen sie aber

**[01:08:32]** jetzt das Fenster mit dem 8 Bit

**[01:08:33]** Simulator wie gesagt können Sie direkt

**[01:08:35]** wenn sie gerade am Rechner sind do

**[01:08:37]** einfach schweige und das Sampler

**[01:08:38]** eingeben dürfte schon mit der erste

**[01:08:40]** Google Treffer sein

**[01:08:42]** und der hat eben diese Grundstruktur

**[01:08:45]** also links sehen Sie das sempler

**[01:08:47]** Programm und rechts sehen Sie CPU und

**[01:08:50]** memory achtung ich scroll mal so ein

**[01:08:51]** bisschen Output Guckens gleich noch an

**[01:08:54]** da sehen sie das gesamte RAM also sie

**[01:08:56]** haben den Computer das innleb des

**[01:08:58]** Computers auf einen Blick das ist

**[01:08:59]** wirklich sehr komfortabel das haben ech

**[01:09:01]** sler Programmierer eben nicht ne wenn

**[01:09:04]** die Fehlersuche das ist wirklich

**[01:09:05]** Fehlersuche manchm echt schlimm da

**[01:09:07]** sinden Sie das gesamte RAM blau

**[01:09:09]** unterlegt ist der program Counter gelb

**[01:09:11]** unterlegt ist der Stackpointer ne also

**[01:09:13]** diese beiden Register die man verwendet

**[01:09:15]** damit er laufen kann ansonsten hat er

**[01:09:18]** noch

**[01:09:19]** vier Register ne ab C D haben eben schon

**[01:09:22]** so ein bisschen kennengelernt

**[01:09:24]** also die speichern jeweils ein Bit und

**[01:09:26]** noch drei ZC und f die speichern nur ein

**[01:09:29]** Bit die nennt man Flex so für Flaggen

**[01:09:32]** die sind manchmal hoch manchmal nicht ne

**[01:09:35]** manchmal true manchmal nicht also false

**[01:09:37]** und die werden vor allem benutzt für

**[01:09:39]** Vergleiche ne oder wenn sie irgendwas

**[01:09:41]** subtrahieren der Wert wird Null dann

**[01:09:43]** wird dieses nullfleg kurz gesetzt und

**[01:09:45]** dann kann ich danach ein bedingten

**[01:09:46]** Sprung machen ob das Null war oder nicht

**[01:09:48]** das ist nur so die Idee und die gibt's

**[01:09:50]** auch wirklich bei bei realen Prozessoren

**[01:09:52]** diese Konstruktion ne und ja hier steht

**[01:09:57]** jetzt schon wenn man den startet zum

**[01:09:59]** Beispielprogramm das sollten Sie sich

**[01:10:01]** auch mal Ruhe angucken so ein bisschen

**[01:10:02]** nachvollziehen wollen wir aber jetzt

**[01:10:04]** nicht so kompliziert machen ich mach mal

**[01:10:07]** nur so einen Befehl move

**[01:10:10]** a,65 ne also das heißt letztlich in das

**[01:10:14]** Register a wird der Wert

**[01:10:16]** 65 geschrieben ich muss jetzt auch keine

**[01:10:18]** Toolchain einwerfen anwerfen um dieses

**[01:10:22]** Programm dann irgendwie so assemblieren

**[01:10:24]** also nenn man das Kompilieren beim

**[01:10:25]** Assembler und dann zu starten und so

**[01:10:28]** weiter ich mache hier einfach kurz Reset

**[01:10:30]** ma ich immer gerne und dann run D ist er

**[01:10:33]** jetzt schon gelaufen und da sehen sie

**[01:10:35]** auch rechts hier der Befehlszähler hat

**[01:10:38]** sich so ein bisschen bewegt ne der ist

**[01:10:40]** jetzt am vierten bit also das mit der

**[01:10:42]** Adresse 3 und im Register a ist jetzt

**[01:10:44]** die 65 aufgetaucht wenn das Programm

**[01:10:47]** hier zu Ende ist hält er einfach an

**[01:10:49]** friert ein ne das ist jetzt für

**[01:10:51]** simulieren ganz gut dann muss ich jetzt

**[01:10:53]** nicht Ex immer so eine anhaltroutine

**[01:10:54]** oder irgendwie Rückgabewerte übergeben

**[01:10:57]** ich kann direkt gucken was dieser Befehl

**[01:10:59]** gemacht

**[01:11:00]** hat also wirklich nicht schwierig im

**[01:11:03]** Sinne von assemplersprache hat man

**[01:11:05]** schnell gelernt aber sie zu benutzen

**[01:11:08]** kann eben schwierig sein weil sie ja im

**[01:11:10]** Vergleich zu Java oder Python oder so

**[01:11:12]** doch sehr wenig kann jetzt kann ich hier

**[01:11:15]** vielleicht noch mal eine andere Variable

**[01:11:16]** anders belegen hier mal 69 und jetzt

**[01:11:19]** wieder ich weiß nicht immer ganz genau

**[01:11:21]** wann ich resette und wann nur run machen

**[01:11:23]** muss aber das kann ja nicht schaden

**[01:11:26]** jetzt sehen sie das Register a ne S in

**[01:11:28]** der rechten Hälfte ne ist a auf 65 B auf

**[01:11:34]** 69 genau das sind alles dezimale zahlen

**[01:11:36]** sie können aber hin und her schalten

**[01:11:38]** zwischen Hex und und Deck also könst

**[01:11:41]** auch alles hexadezimal

**[01:11:43]** machen stimmt ab bei den beiden Werten

**[01:11:46]** sieht man es noch nicht von daher war

**[01:11:47]** die Frage berecht die sehen Sie am

**[01:11:48]** Stackpointer 231 weil ansonsten wäre FF

**[01:11:51]** auch der größte Wert ich kann mal kurz

**[01:11:54]** runterschalten D kann man den Takt auch

**[01:11:55]** ändern und hier kann man das ändern mit

**[01:11:57]** view Hacks oder Deck steht dann sonst

**[01:11:59]** ich lass es jetzt mal auf also wenn ich

**[01:12:01]** jetzt klicke ist es hexadezimal deswegen

**[01:12:03]** steht da view

**[01:12:04]** Hex

**[01:12:06]** genau auch dieser Rechner hat eine sehr

**[01:12:08]** einfache Ausgabe da orientiert man sich

**[01:12:11]** so einzelnen Komponenten es gibt ja

**[01:12:13]** heute so Microcontroller das letztlich

**[01:12:15]** eine CPU mit noch ein paar anderen

**[01:12:16]** Dingern das man so ein ein Chip Computer

**[01:12:18]** hat ne und das kann z.B sowas sein wie

**[01:12:21]** wie ein Schalter an der heizungssteu ung

**[01:12:23]** oder so der hatte vielleicht noch so

**[01:12:24]** eine Zeile wo irgendwas anzeigt so wie

**[01:12:26]** error 7 oder battery Low oder was man so

**[01:12:30]** sieht das wird jetzt hier auch als aski

**[01:12:33]** Display unter Output dargestellt also

**[01:12:36]** sehen Sie das Output und dann sind dann

**[01:12:37]** so weiß nicht 16 oder 20 oder so graue

**[01:12:40]** Felder noch nicht

**[01:12:41]** nachgezählt und das ist einfach so es

**[01:12:44]** wird immer das dargestellt was am Ende

**[01:12:45]** vom RAM ist also beginnt mit der Adresse

**[01:12:48]** 232 das kann ich mal zeigen jetzt mache

**[01:12:51]** ich

**[01:12:52]** mal a so dann muss ich das hier mal

**[01:12:56]** belegen ja ich glaub so geht's am

**[01:12:58]** einfachsten

**[01:13:00]** 232 so und jetzt mache ich mal

**[01:13:04]** Move und eckige Klammern a heißt eben

**[01:13:07]** nicht schreib es in a sondern schreibe

**[01:13:09]** es in RAM ins RAM an der Adresse von A

**[01:13:12]** also

**[01:13:13]** 232 und dort kann ich ja jetzt auch

**[01:13:15]** sagen schreib mal eine

**[01:13:17]** 65 und wenn ich das jetzt mache gucken

**[01:13:21]** Sie mal auf Output ne das Moment leer

**[01:13:23]** jetzt ma ich run und es hat nicht

**[01:13:27]** geklappt was habe ich falsch gemacht s

**[01:13:29]** merken das war nicht perfekt vorbereit

**[01:13:31]** ich guck mal aber jetzt habe ich ja das

**[01:13:33]** AH doch jetzt ist es da ich habe nur ich

**[01:13:34]** habe nur zu lange ich war zu unruhig ne

**[01:13:37]** war hätte mehr Geduld zeigen müssen

**[01:13:40]** jetzt ist das A angekommen also 232 ist

**[01:13:42]** der Anfang des videorams das ist dieses

**[01:13:45]** Display und da habe ich eine 65

**[01:13:47]** geschrieben und dann wissen Sie

**[01:13:48]** vielleicht noch 65 oder Hex 41 das ist

**[01:13:51]** der ASK Code für das große a

**[01:13:54]** also so kann man dann hier auch Ausgaben

**[01:13:55]** programmieren und kann sowas schreiben

**[01:13:57]** wie Hello World oder so das macht glaube

**[01:13:59]** ich auch das Startprogramm wenn Sie den

**[01:14:01]** neu starten dieses Beispielprogramm

**[01:14:03]** meine ich ja genau also so funktioniert

**[01:14:06]** er kann man super gut benutzen können

**[01:14:08]** Sie Ihre Ideen direkt umsetzen damit

**[01:14:11]** hier auch keine dialektabweichung wie

**[01:14:12]** bei ting Maschine wo die Simulator noch

**[01:14:14]** ein bisschen anders aussieht also die

**[01:14:16]** Übungsaufgaben mit dem assempler können

**[01:14:18]** Sie direkt hier mit machen und er hat do

**[01:14:22]** genau die Befehle die sie brauchen die

**[01:14:24]** kann man natürlich auch nachgucken hier

**[01:14:26]** gibt extra instruction Set und hätte ich

**[01:14:29]** jetzt

**[01:14:30]** Internet geben Sie mir kurze Sekunde h

**[01:14:33]** man fliegt immer aus dem WLAN wenn man

**[01:14:34]** den den Raum wechselt aus Gründen die

**[01:14:37]** ich nicht gut heißen kann aber außerhalb

**[01:14:40]** meiner Macht sind sehen sie gar nicht

**[01:14:42]** was ich mache ich ma gerade eine neue

**[01:14:44]** Wlanverbindung in wenigen Sekunden

**[01:14:47]** müsste ich soweit sein so

**[01:14:50]** verbinden und bestätigen so jetzt gehe

**[01:14:54]** ich zurück in den

**[01:14:55]** Browser hier Mauszeiger genau mache ich

**[01:14:58]** mal ein Reload

**[01:14:59]** ja war zu unruhig und da ist es gibt so

**[01:15:03]** ein paar einführende Worte und dann

**[01:15:05]** sehen sie den Befehlssatz hier erklärt

**[01:15:08]** ne comparebefehle und alle bedingten

**[01:15:11]** Sprungbefehle und so die müssen sie

**[01:15:13]** natürlich nicht auswendig wissen aber

**[01:15:15]** wenn man so ein paar Stunden damit mal

**[01:15:16]** geübt hat weiß man die wesentlichen

**[01:15:18]** sowieso auswendig ne genau will nur

**[01:15:21]** sagen das ist alles auf dieser Webseite

**[01:15:22]** müssen jetzt kein Buch kaufen oder so

**[01:15:24]** die Information ausgedruckt passt

**[01:15:26]** sowieso auf eine Seite A4 das ist ja das

**[01:15:29]** Wesentliche bei dem Sampler hat ja

**[01:15:31]** wenige Befehle genau und hier läuft er

**[01:15:34]** dann wie

**[01:15:35]** gesagt so jetzt erstmal zurück zur Folie

**[01:15:38]** also das ist dieser übungsesempler von

**[01:15:40]** Markus

**[01:15:42]** schweighauser eine fertige Java

**[01:15:44]** Applikation wir hab auch ein Bug so

**[01:15:46]** entdeckt in letzten Jahren manchmal geht

**[01:15:48]** der bedingte Sprung nach dem

**[01:15:49]** schiffbefehl falsch aber das ist auch

**[01:15:52]** gut wenn Sie es mal rausfinden reale

**[01:15:53]** Systeme haben auch immer

**[01:15:56]** Fehler okay also hier schon der

**[01:15:58]** mvebefehl einmal beschrieben ne und zwar

**[01:16:02]** können Sie werte kopieren

**[01:16:03]** zwischenregistern ne das wre sowas wie

**[01:16:05]** move a b das heißt der der Inhalt von B

**[01:16:09]** ist danach doppelt vorhanden der ist

**[01:16:11]** danach in B als auch in a vorhanden das

**[01:16:13]** braucht man z.B um wert mal kurz zu

**[01:16:15]** retten dann irgendwas damit zu machen

**[01:16:17]** also vielleicht wollen Sie a durch 3

**[01:16:18]** teilen haben so ein längeren term und

**[01:16:21]** später aber noch mal a aufadidieren

**[01:16:23]** das Geräusch könnten sie

**[01:16:26]** das das wäre sehr nett das kommt jedes

**[01:16:29]** klackern kommt hier an vielen Dank ne

**[01:16:31]** und wenn sie dann nachdem sie a durch 3

**[01:16:33]** geteilt haben und später noch mal a

**[01:16:34]** brauchen bei einem längeren term müssen

**[01:16:36]** sie es ja mal gerettet haben ne weil

**[01:16:38]** beim durch drei Teilen entfällt ja der

**[01:16:40]** Rest das heißt mit mal 3 haben Sie

**[01:16:42]** eventuell eine andere Zahl und ja kann

**[01:16:45]** man vorher einfach kopieren weil so ein

**[01:16:47]** größeren term den sie in Java kennen ne

**[01:16:50]** dass sie sagen i ist GLE und dann

**[01:16:52]** Klammer auf auf 7 + 3 Klammer zu mal B

**[01:16:55]** mal Wurzel aus oder so solche Terme

**[01:16:57]** gibt's hier nicht ne das heißt s müssen

**[01:16:59]** jeden term immer gedanklich erstmal

**[01:17:01]** zerlegen in einzelne Schritte und

**[01:17:03]** einzelne Befehle und das heißt auch

**[01:17:05]** manchmal dass man Werte mal kurz retten

**[01:17:06]** muss wen man sie ansonsten zerstört ne

**[01:17:09]** move a,1 ja dann wird der Inhalt von A

**[01:17:12]** eben durch 1 ersetzt ne und dann die das

**[01:17:15]** Verwenden des RAMs ne steht es rechts

**[01:17:18]** wie gesagt wird es gelesen hier aus der

**[01:17:20]** Adresse C und steht es links wird

**[01:17:23]** geschrieben in dem Fall ins RAM an die

**[01:17:25]** Adresse D also diese Register dienen

**[01:17:28]** gleichzeitig auch als Zeiger als Pointer

**[01:17:31]** ins

**[01:17:33]** RAM maschinennäher können sie nicht

**[01:17:36]** programmieren

**[01:17:38]** also Sampler ist sozusagen auch die

**[01:17:40]** Sprache die man verwendet wenn

**[01:17:41]** vielleicht mal neue Prozessoren auf dem

**[01:17:43]** Markt kommen oder wen wenn man sehr nah

**[01:17:45]** an der Hardware irgendwas realisieren

**[01:17:46]** muss ne dafür wissen Sie ganz genau

**[01:17:49]** alsousagen aus bit genau was der Rechner

**[01:17:51]** macht wenn Sie sempler programmieren und

**[01:17:54]** wissen noch exakt wie viel Zyklen er

**[01:17:56]** dafür braucht ne also I könnt es

**[01:17:58]** buchstäblich auf die Nanosekunde

**[01:18:00]** ausrechnen die Laufzeit Ihres Programms

**[01:18:02]** im Vorhinein also weil sie die Hardware

**[01:18:04]** unter perfekter Kontrolle

**[01:18:06]** haben Nachteil sie haben einen sehr

**[01:18:09]** kleinen Befehlssatz ne und im

**[01:18:13]** Wesentlichen ist der Befehlssatz hier

**[01:18:16]** auf zwe drei Folien

**[01:18:17]** darstellbar ich gehe dir jetzt nicht

**[01:18:19]** alle durch das wäre ein bisschen

**[01:18:20]** langweilig das macht mal eher in den

**[01:18:22]** Übungen aber sie merken schon auf einen

**[01:18:24]** Blick ja das kann man verstehen ne das

**[01:18:26]** ist ja sozusagen immer das gleiche so

**[01:18:29]** ähnlich wie manchen Restaurants ne wo

**[01:18:31]** ist das Essen gibt's dann mit Salat mit

**[01:18:33]** mit Pommes und so weiter so ähnlich das

**[01:18:35]** hier auch also der Befehler so typische

**[01:18:37]** Varianten ne aus dem Register oder ins

**[01:18:39]** RAM oder direkt oder so ne und in diesen

**[01:18:43]** Varianten können Sie den eben ausführen

**[01:18:44]** also ink und Deck ist inkrementier

**[01:18:46]** dekrementieren wissen sofort was gemeint

**[01:18:48]** ist add und Sub ist wohl auch

**[01:18:50]** selbsterklärend ne also bis z

**[01:18:51]** subtrraktion manche Prozessoren können

**[01:18:54]** auch multiplizieren und dividieren das

**[01:18:56]** machen die wie erwähnt intern über so

**[01:18:58]** kleine mikroprogramme meistens das ist

**[01:19:01]** schon purer Luxus ne also ein echter

**[01:19:03]** Prozessor kann nicht multiplizieren D

**[01:19:05]** muss schon eigene Schleifen machen

**[01:19:06]** regelmäßig ne aber unserer kandas eine

**[01:19:09]** Intel CPU oder ähnliche oder AMD also

**[01:19:12]** was man heute so als PC Architektur

**[01:19:14]** ansieht haben meistens auch solche

**[01:19:18]** Möglichkeiten ne es dauert aber viel

**[01:19:20]** länger zu multiplizieren als zu addieren

**[01:19:21]** das geht ja nicht irgendwie so V einem

**[01:19:23]** Takt mal nebenbei dann diese bitweisen

**[01:19:25]** Manipulationen ne and or X or not hatten

**[01:19:28]** wir gerade schon gesehen und dann kann

**[01:19:30]** man noch Bits schieben ne also shift

**[01:19:33]** left oder shift right um es einmal

**[01:19:35]** gezeigt zu haben also wen so ein

**[01:19:37]** Bitmuster haben neh wir das

**[01:19:40]** mal spaces sind jetzt hier nur fürs Auge

**[01:19:43]** ansonsten ein bite 100 111 und jetzt

**[01:19:47]** können Sie sagen ich hätte jetzt hier

**[01:19:48]** gern so ein shift left um ein ne

**[01:19:54]** das kann man auch sehr schön

**[01:19:55]** elektronisch machen also man kann sich

**[01:19:57]** vorstellen wie die Kabel alle so eins

**[01:19:58]** nach links weitergeführt werden im

**[01:20:00]** Rechenwerk ne dann fällt links die 1

**[01:20:03]** raus und wir haben 0 10 hier

**[01:20:05]** stehen von rechts wird eine ull

**[01:20:10]** reingeschoben und wir haben diesen Wert

**[01:20:12]** 10 10 auf der rechten Seite ne also man

**[01:20:15]** kann sich vorstellen wie hier so eine

**[01:20:17]** Null von rechts angeflogen kommt ne aber

**[01:20:20]** wie gesagt das jetzt nur eine

**[01:20:21]** Vorstellung deswegen deute ich das hier

**[01:20:23]** nur so an und dann wird alles nach links

**[01:20:28]** geschoben was macht das eigentlich

**[01:20:32]** mathematisch oder genau sie haben eine

**[01:20:34]** erste Frage dann ziehe ich meine Frage

**[01:20:36]** kurz zurück

**[01:20:42]** ja also wenn Sie den Befehl wiederholen

**[01:20:44]** kommt immer wieder eine Null ja genau

**[01:20:47]** wenn Sie das einmal machen von rechts in

**[01:20:49]** Null reinschieben mein Beispiel war

**[01:20:52]** jetzt ein bisschen viel ist gewählt weil

**[01:20:53]** jetzt hier eine Eins rausfällt stell

**[01:20:55]** sich mal kurz vor es fällt keine eins

**[01:20:57]** raus s schieben rechts Null rein und

**[01:21:00]** links fällt nur eine Null raus was ist

**[01:21:02]** den denn mathematisch passiert

**[01:21:04]** ja genau mal 2 sagt er also verdoppeln

**[01:21:07]** ne also merken manche Multiplikationen

**[01:21:10]** sind super einfach verdoppeln kann ich

**[01:21:12]** z.B einfach indem ich von rechts Null

**[01:21:13]** reinschiebe aber Achtung ist der Wert so

**[01:21:16]** groß für ein Bit das merke ich an der

**[01:21:18]** ein ganz links dann habe ich bereits ein

**[01:21:20]** Überlauf und was ich hier raus hab ist

**[01:21:23]** verdoppeln danach noch modulo 256

**[01:21:26]** mathematisch also da muss ich schon

**[01:21:27]** wissen was ich tue ob ich wirklich

**[01:21:29]** dieses Ergebnis so brauche aber es geht

**[01:21:32]** damit kann ich rechnen aber diese dieses

**[01:21:34]** bitchupsen wie wir auch sagen hat auch

**[01:21:36]** viele andere Anwendungen z.B Berechnung

**[01:21:39]** von Netzwerkadressen oder so ne da geht

**[01:21:41]** also nicht wirklich um die numerischen

**[01:21:43]** Werte sondern es wird dann mit

**[01:21:44]** bitmustern

**[01:21:46]** gearbeitet okay also da sehen sie hier

**[01:21:48]** so ganzen Satz und da gibt's halt so

**[01:21:50]** Varianten wie zwei Register Zahl und

**[01:21:53]** Register und so

**[01:21:54]** weiter man merkt beim Programmieren mit

**[01:21:57]** Stempler was er kann und wenn er sich

**[01:21:59]** halt beschwert den Befehl gibt's nicht

**[01:22:00]** da muss man eben mal gucken ob man das

**[01:22:01]** vielleicht mit zwei Befehlen irgendwie

**[01:22:03]** hinkriegt so zerlegen

**[01:22:05]** kann ja compare wie gesagt zu

**[01:22:08]** Vorbereitung der bedingten Sprünge also

**[01:22:10]** bei compare werden zwei Werte verglichen

**[01:22:13]** also ist immer so abgekürzt das meint

**[01:22:15]** man mit nanomic hilft also eine eine

**[01:22:17]** Merkhilfe CMP

**[01:22:19]** und so kann ich z.B gucken ob ein Wert

**[01:22:22]** irwann Null erreicht das der klassische

**[01:22:24]** Anwendungsfall irgendwas wird runter

**[01:22:26]** gezählt auf Null und das Programm

**[01:22:27]** beendet sich oder das Unterprogramm ne

**[01:22:29]** was irgendwas gemacht hat springt dann

**[01:22:31]** zurück ins Hauptprogramm das ist hier

**[01:22:33]** compare z.B register a und b oder B mit

**[01:22:36]** 17 und dann kann ich springen es gibt

**[01:22:40]** einen unbedingten Sprungbefehl hier Jump

**[01:22:42]** genannt also der springt immer an die

**[01:22:44]** Stelle 100 egal was ist ansonsten

**[01:22:47]** benutzt man häufig bedingte Sprünge z.B

**[01:22:52]** wenn die dieses cfleag ne das hat eh nur

**[01:22:54]** zwei Werte wenn das true ist dann wird

**[01:22:58]** gesprungen mit JC C steht auch of für

**[01:23:01]** carry ne also Übertrag dann merken sie

**[01:23:04]** ah okay das könnte z.B so ein Bit sein

**[01:23:07]** was hier rausfällt also hier fällt ja

**[01:23:09]** die ein

**[01:23:10]** raus und das öfteren habe ich ja irgende

**[01:23:13]** Anwendungsfall da will ich wissen gab's

**[01:23:14]** gerade hier so ein Überlauf oder

**[01:23:16]** Übertrag ne und dann kann ich das

**[01:23:18]** Auswerten im nächsten Befehl beim

**[01:23:20]** bedingten Sprung ne ich ich erwähne das

**[01:23:23]** nur so als Idee sie müssen das jetzt

**[01:23:24]** nicht alles so behalten im Detail aber

**[01:23:26]** dass sie merken ah okay jede

**[01:23:28]** Rechenoperation manipuliert diese Flex

**[01:23:30]** nach irgendeinem sinnvollen Grund ne und

**[01:23:33]** danach kann ich also bedingt einen

**[01:23:35]** Sprung machen der sich auf die Rechnung

**[01:23:36]** vorher bezieht ne das ist sozusagen

**[01:23:39]** Denken in Maschinensprache wenn Sie das

**[01:23:41]** Prinzip mal haben und ja dementsprechend

**[01:23:44]** gibt's auch kleiner gleich größer gleich

**[01:23:46]** oder so da werden dann fleckwerte

**[01:23:48]** zusammengefasst da müssen sie auch gar

**[01:23:50]** nicht genau wissen welche Flex da wie

**[01:23:51]** aussehen sie suchen sich einfach ihren

**[01:23:54]** bedingten Sprungbefehl raus aus der

**[01:23:56]** Tabelle und dann sehen sie jnz Jump

**[01:23:59]** noner das hatten wir auch schon und

**[01:24:02]** jetzt sehen sie mal die ersten super

**[01:24:05]** simplen

**[01:24:06]** Beispielprogramme also das gucken wir

**[01:24:08]** uns hier noch zum Abschluss an

**[01:24:11]** also das Programm auf der linken Seite

**[01:24:13]** die anderen übrigens auch aber auf der

**[01:24:15]** linken Seite sieht man es am schnellsten

**[01:24:17]** addiert neun Werte im

**[01:24:19]** RAM also es bereitet vor 0 erstmal ist

**[01:24:24]** die Summe Null ne vorher war a

**[01:24:26]** vielleicht irgendwie verschwurzt mit

**[01:24:28]** einem Wert von der letzten Berechnung

**[01:24:30]** oder so und mit Move a,0 habe ich jetzt

**[01:24:33]** also so eine Art Initialisierung ne der

**[01:24:35]** Schmutz von deravor ist weg dann wird

**[01:24:38]** aus der aus dem RAM gelesen von der

**[01:24:41]** Adresse 100 das wird auf a aufadidiert

**[01:24:43]** ne also zu null aufadidiert ne danach

**[01:24:46]** aus 101 und so weiter bis 108 also sind

**[01:24:50]** insgesamt Z Befehle und am Ende ist wie

**[01:24:53]** es da steht ne die Summe von 100 bis 108

**[01:24:56]** aber jetzt nicht von diesen Werten

**[01:24:57]** sondern von den Inhalten der

**[01:24:58]** Speicherzellen von diesen neuen bites

**[01:25:01]** ist im Register a

**[01:25:03]** enthalten und wenn das auch nur so

**[01:25:05]** wenige sind würde ich es wahrscheinlich

**[01:25:06]** auch immer so programmieren weil da

**[01:25:08]** sieht man auf den ersten Blick das

**[01:25:09]** Programm ist korrekt also natürlich

**[01:25:12]** können Fehler passieren aber hier ist

**[01:25:14]** die Fehlerwahrscheinlichkeit geringer

**[01:25:15]** als bei einer Schleife aber ich komme

**[01:25:18]** halt oft auch nicht drum herum weil

**[01:25:19]** manchmal will ich auch nicht acht oder

**[01:25:20]** neun Werte addieren sondern vielleicht

**[01:25:22]** mal 1000 und dann möchte man vielleicht

**[01:25:25]** nicht mehr 1000 einzelbefehle machen da

**[01:25:28]** sehen sie in der Mitte auch eine

**[01:25:29]** Möglichkeit über den Sprung und jetzt

**[01:25:32]** kommt hier die klassische Anwendung ich

**[01:25:33]** habe

**[01:25:34]** das Register C mit neun initialisiert

**[01:25:37]** und dann läuft hier eine eine Schleife

**[01:25:41]** ne es wird immer aufadidiert auf A

**[01:25:44]** beginnt mit der Adresse 100 und dann

**[01:25:47]** wird die Adresse erhöht und mein Wert C

**[01:25:50]** mein Zähler wird dekrementiert also um

**[01:25:52]** eins erniedrigt und

**[01:25:56]** solange er nicht Null ist springt er

**[01:25:58]** eben

**[01:25:59]** zurück da sehen sie jetzt auch jnz Loop

**[01:26:02]** sie müssen also bei so einem assempler

**[01:26:05]** nicht schreiben springen an

**[01:26:06]** Speicheradresse 7 das können sie wir

**[01:26:09]** können vorh ins RAM gucken wo das

**[01:26:10]** ungefähr ist oder so sogar auch genau wo

**[01:26:12]** es ist gucken aber das ist ja eine

**[01:26:14]** dämliche Arbeit dafür gibt's Computer

**[01:26:16]** das heißt er rechnet ihnen aus diese

**[01:26:18]** Sprungmarke Loop ne welche Adresse

**[01:26:20]** dieser Befehle im RAM hat und setzt sie

**[01:26:23]** dann später ein beim Kompilieren also

**[01:26:25]** beim

**[01:26:26]** assemblieren so können Sie Programme

**[01:26:28]** dann doch auch mal so schreiben dass sie

**[01:26:30]** das direkt austesten können müssen nicht

**[01:26:32]** noch im Kopf erst ausrechnen wie viel

**[01:26:34]** Befehle sie gerade da zurückspringen

**[01:26:35]** müssen ne okay also springt er runter

**[01:26:38]** und irgendwann ist das Programm durch

**[01:26:40]** weil dann ist der Wert eben mal Zero

**[01:26:42]** also Null erreicht

**[01:26:43]** und das Ergebnis ist das gleiche wie

**[01:26:46]** links und rechts ist praktisch wieder

**[01:26:48]** das gleiche aber ist nicht dasselbe

**[01:26:50]** Programm nur soz Zusagen der derselbe

**[01:26:54]** Algorithmus auch hier macht er eine

**[01:26:56]** Schleife auch hier läuft er im Ramm von

**[01:26:58]** 100 bis 109 allerdings zählt er nicht C

**[01:27:02]** auf ull zurück sondern er vergleicht

**[01:27:05]** immer den aktuellen Wert von B mit der

**[01:27:08]** 109 und sagt solange 109 nicht erreicht

**[01:27:12]** ist spring bitte zurück ne das führt zum

**[01:27:16]** selben Ergebnis

**[01:27:18]** der Rest ist vielleicht Geschmackssache

**[01:27:20]** ich leg nichtich mal fest das Programm

**[01:27:21]** rechts ist das hässlichste weil

**[01:27:25]** wir rechnen jetzt von 100 bis 108 und

**[01:27:26]** der 109 der kommt quasi ja gar nicht vor

**[01:27:29]** in der Aufgabe also 109 ist ja der der

**[01:27:32]** erste falsche Wert den er nicht mehr

**[01:27:34]** addieren soll aber so wie das Programm

**[01:27:36]** aufgebaut ist muss man den jetzt

**[01:27:39]** benennen ne also mach es so lang bis du

**[01:27:41]** 109 hättest und dann hör schnell auf

**[01:27:44]** bevor du auch noch 109 addierst ne aber

**[01:27:46]** die sind alle gleichwertig man kann auch

**[01:27:49]** sagen sempler Programme sind nie schön

**[01:27:52]** also kann man sie auch besonders

**[01:27:53]** fesslich programmieren oder so finde ich

**[01:27:55]** aber nicht so ganz also ich würde mir

**[01:27:56]** schon Mühe geben Faustregel ist wenn sie

**[01:27:59]** in Zähler haben der auf Null geht und

**[01:28:01]** dann gibt's ein Sprung ist das in der

**[01:28:03]** Regel schönerer Code als wenn sie

**[01:28:05]** irgendwas schräg im Speicher vergleichen

**[01:28:08]** aber auch da gibt's natürlich Ausnahmen

**[01:28:10]** und auch andere

**[01:28:12]** Meinungen ja zum Abschluss ich habe

**[01:28:15]** schon erwähnt ah ja frage

**[01:28:17]** bitte aber bitte kurze Frage letzte

**[01:28:20]** Minute ja warum muss der c c warum muss

**[01:28:25]** der von oben nach unten kann nicht oh

**[01:28:28]** guter Punkt kann er auch wir können hier

**[01:28:29]** auch von 108 auf 10 addieren das wäre

**[01:28:32]** auch möglich genau dann könnt wir damit

**[01:28:34]** 100 od mit 99 vergleichen genau aber die

**[01:28:37]** letzte vol muss ich noch zeigen damit

**[01:28:39]** sie S auch eine Übung anwenden

**[01:28:41]** können Unterprogramme den Stack hatte

**[01:28:44]** ich schon erklärt und den pusush und den

**[01:28:46]** popbefehl hier gibt's noch eine

**[01:28:48]** Besonderheit sie können direkt in ein

**[01:28:50]** Unterprogramm springen mit Jump

**[01:28:52]** theoretisch das macht man aber nicht

**[01:28:54]** weil wenn das Unterprogramm fertig ist

**[01:28:56]** muss es ja wieder ins Hauptprogramm

**[01:28:57]** springen ne und das müssten sie

**[01:28:59]** irgendwie konstruieren dafür gibt's aber

**[01:29:01]** extra den callbefehl der callbefehl

**[01:29:04]** macht also auch zwar ein Jump aber er

**[01:29:07]** sichert die Rücksprungadresse auf dem

**[01:29:08]** Stack das heißt der Wert des program

**[01:29:12]** counters wird einmal auf den Stack

**[01:29:14]** gepusht dann wird der Jump ausgeführt

**[01:29:17]** und am Ende vom Unterprogramm kommt

**[01:29:19]** dieser return Befehl ret und der holt

**[01:29:22]** diese Rücksprungadresse wieder V Stack

**[01:29:25]** zurück und macht einen Jump zurück ne

**[01:29:27]** also sehr schön in einem Befehl oder

**[01:29:29]** jetzt die beiden korrespondierenden

**[01:29:31]** Befehle zusammengefasst ne können wir

**[01:29:33]** dann Unterprogramme ausführen das

**[01:29:37]** Beispiel gucken sich dann lieber zu

**[01:29:38]** Hause an ich will jetzt nicht die

**[01:29:39]** Mittagspause nehmen ich habe hier noch

**[01:29:41]** ein Beispiel mit dem Call aber das

**[01:29:43]** Programm macht dann wieder das gleiche

**[01:29:45]** dann sehen wir

**[01:29:50]** un

**[01:29:55]** ли

