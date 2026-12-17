# Grundlagen der Informatik und Computernetze (VL 08): Assembler-Beispiele, Miscellaneous, UPN, Queue

- **Video-ID:** `Jgin6kyxedU`
- **URL:** https://www.youtube.com/watch?v=Jgin6kyxedU&list=PLqIUu1-N8ToP3QLuDxn7EvKLoxeKfEXyU&index=8
- **Abschnitt:** Vorlesung 08
- **Sprache:** de (automatisch (ASR))

## Transkript

**[00:01]** gut 10 Uhr ja schönen guten Morgen ich

**[00:04]** begrüße sie neu zur Vorlesung grundlange

**[00:06]** informmatik und Computernetze bevor wir

**[00:08]** jetzt mit dem Inhalt losgehen ich schon

**[00:10]** gesagt können wir jetzt heute die

**[00:12]** Wettbewerbssieger

**[00:14]** küren es gab gleich mehrere also drei

**[00:17]** waren ja vorgesehen tatsächlich den

**[00:19]** dritten Platz hatte ich noch mal geteilt

**[00:22]** da gab es eine gewisse Gleichzeitigkeit

**[00:24]** und auch gewisse Unklarheit da sage ich

**[00:26]** gleich noch kurz was zu

**[00:28]** im Prinzip hätte ich sogar drei Tritte

**[00:29]** Plätze vergeben aber nur zwei davon

**[00:32]** haben wir Ihren Realnamen verraten der

**[00:34]** die dritte kenne ich jetzt immer nur

**[00:36]** noch als

**[00:37]** Kürzel das war erstmal der wettbb für

**[00:40]** heute jetzt haben wir aber noch weitere

**[00:43]** Themen heute aber so ein bisschen die

**[00:45]** die eher kleineren themäen ein bisschen

**[00:47]** eine miscenous Vorlesung wo man so so

**[00:49]** ein paar Dinge mal noch mal erwähnen

**[00:51]** muss die jetzt nicht so für sich gleich

**[00:53]** ein ganzes Kapitel ergeben

**[00:55]** m kurz sprechen wollte ich mit ihnen

**[00:58]** noch mal über den St Speicher das hatten

**[01:01]** wir so im Bereich

**[01:03]** von assempler und Maschinensprache

**[01:05]** natürlich schon mal angesprochen sie

**[01:08]** erinnern sich Krieg heute sogar die Beit

**[01:10]** gleich groß hin also wir haben ja so ein

**[01:13]** RAM und da kann man sich vorstellen das

**[01:15]** ist eine Folge von bit

**[01:17]** ne und die kann man auch so von links

**[01:19]** nach rechts anordnen was ich Adresse 012

**[01:23]** ne dann irgendwo im Speicher wieder

**[01:25]** größer das ist irgendwie aber sie wissen

**[01:28]** ja wie es ist ne also al ich 17 18 und

**[01:32]** irgendwann so ein RAM auch mal zu Ende

**[01:35]** bleiben wir bei 64 KB wieder 655 35 oder

**[01:39]** so und

**[01:42]** dann gibt's ein instruction Pointer und

**[01:44]** dann werden Programme ausgeführt kann

**[01:46]** z.B sein dass der hierhin zeigt der

**[01:48]** instruction Pointer und es gibt einen

**[01:51]** Stack

**[01:54]** Pointer die Architektur die ich jetzt

**[01:56]** darstelle ist sozusagen etwas generisch

**[01:59]** heute haben Rechner natürlich viele

**[02:01]** Prozessoren bzw auch viele Cores und

**[02:04]** eine sehr aufwendige

**[02:06]** Speicherverwaltung aber irgendwie alle

**[02:08]** Konzepte gleichzeitig zu erklären macht

**[02:10]** didaktisch wenig Sinn außerdem haben sie

**[02:11]** eh noch eine Vorlesung Betriebssysteme

**[02:13]** ne

**[02:14]** das heißt die Struktur wenn Sie so

**[02:16]** wollen ist die von alten Rechnern oder

**[02:18]** von sehr einfachen Rechnern ne oder

**[02:19]** vielleicht auch kleinen virtuellen

**[02:21]** Maschinen die Sie auf Ihrem Rechner

**[02:23]** ausführen aber da gibt's eben so eine

**[02:26]** Grundstruktur Programme laufen von links

**[02:27]** nach rechts ne also es wird immer in

**[02:30]** also je nachdem was die CPU da für

**[02:31]** Abstände kennt um den nächsten Befehl zu

**[02:33]** finden und der steackpointer wird immer

**[02:36]** dekrementiert also wenn so Befehl kommt

**[02:39]** ne

**[02:42]** wie Push 7 sagen wir mal dann wird hier

**[02:45]** eine 7 geschrieben ins RAM und danach

**[02:48]** wird er eben

**[02:51]** dekrementiert sass der nächste Wert

**[02:53]** links von der 7 gepusht werden kann also

**[02:57]** nachkom Push 8 dann würde hier die acht

**[03:00]** geschrieben ne und das ganze geht wieder

**[03:02]** weiter ne das heißt das sepointer das

**[03:05]** ist letztlich einfach nur ein Register

**[03:07]** also gleichzeitig eben ein Zeiger ein

**[03:09]** Pointer wie wir sagen in Programmierung

**[03:11]** der zeigt halt irgendwo ins RAM und das

**[03:14]** ist immer der Wert der oben auf dem

**[03:17]** Stack legt ne und dort wird das dann

**[03:20]** eben hingeschrieben und wenn man den

**[03:22]** poppbefel nimmt da liest er das und und

**[03:25]** in dem Fall geht er natürlich nach

**[03:26]** rechts also in dem Fall inkrementiert er

**[03:28]** es bei dem Pop ne das ist erstmal so die

**[03:31]** Struktur wie sie

**[03:33]** ja physikalisch da im rammen sich sich

**[03:35]** abspielt ne und für Allgemeinheit ist

**[03:38]** das eben eine Datenstruktur und die hat

**[03:40]** diese besondere Eigenschaft das was wir

**[03:42]** zuletzt reinschreiben nehmen wir auch

**[03:44]** zuerst wieder raus ne also auf Englisch

**[03:46]** dann kurz Last in first out LIFO sagen

**[03:50]** wir ne das

**[03:51]** lifozip und das macht für viele Dinge

**[03:55]** Sinn z.B wenn ich ein Unterprogramm

**[03:57]** Aufrufe gibt dem Daten mit dann soll das

**[04:00]** Unterprogramm genau diese Daten

**[04:01]** natürlich auch dann

**[04:03]** verarbeiten aber nicht Daten die jetzt

**[04:05]** vielleicht von einem anderen

**[04:06]** Unterprogramm aus dem heraus ist

**[04:08]** aufgerufen wurde weiter verarbeitet

**[04:10]** werden sondernmer das was zuletzt

**[04:11]** aufgelegt wurde das ist das dringliche

**[04:13]** sozusagen ne da passt das gut wir lernen

**[04:17]** gleich noch ein zwei Beispiele kennen wo

**[04:18]** es auch gut passt oft passt das

**[04:20]** natürlich gar nicht ne also ne wenn sie

**[04:22]** sich anstellen irgendwo um Eis zu essen

**[04:24]** oder so dann wollen s natürlich nicht

**[04:26]** dass derjenige bedient wird als erstes

**[04:28]** der sich zuletzt angestellt hat s mitten

**[04:30]** in der Schlange es kommen immer mehr

**[04:32]** Leute dann kommen sie nie dran oder

**[04:34]** so so eine Schlange im englischen K

**[04:36]** genannt die gibt's natürlich auch in

**[04:38]** Informatik ne und da erwarten wir first

**[04:41]** in first out ne also das was zuerst

**[04:44]** reinkam wird zuerst bearbeitet so Liste

**[04:47]** von Tickets ne also Ken vielleicht so

**[04:50]** beim Support ne also verschiedene

**[04:51]** Probleme einer meldet was um hal3b 10

**[04:53]** dächst um 10 dächst um 11r oder so dann

**[04:56]** gibt's bevor die Priorisierung

**[04:58]** vielleicht passiert schon die Erwartung

**[05:00]** dass diejenigen die länger warten eher

**[05:01]** dran kommen und das machen wir mit einer

**[05:05]** UE es gibt dann Operation auf solchen

**[05:08]** Datenstrukturen sie sehen es ja oben

**[05:09]** beim Stack also Push und Pop das haben

**[05:12]** wir schon kennengelernt in der Regel

**[05:14]** gibt's auch nicht mehr manchmal noch so

**[05:16]** ein bisschen Service z.B dass man fragen

**[05:18]** kann ob das Deck überhaupt leer ist oder

**[05:19]** nicht ne das ist manchmal ganz gut für

**[05:22]** Abbruchbedingung bei Algorithmen so ist

**[05:24]** empty als Funktion die ist dann true

**[05:26]** oder false oder manche

**[05:28]** Programmiersprachen erlauben kurz

**[05:29]** reinzugucken ohne den Wert vom Stack zu

**[05:32]** entfernen das so Peak im englischen für

**[05:35]** für reinschauen lugen oder wie man das

**[05:38]** übersetzen möchte und dann kann man eben

**[05:40]** sehr schnell diesen Wert auslesen ohne

**[05:42]** ihn zu verändern also ohne den Stack zu

**[05:44]** verändern und ähnlich ist es beim beim

**[05:48]** bei der Datenstruktur Q da kann ich

**[05:50]** etwas reinun in die in die Schlange ne

**[05:53]** und herausnehmen und das ist dann NQ und

**[05:56]** DQ und hier gibt's eventuell auch solche

**[05:58]** Status fragen wie ist meine gerade leer

**[06:01]** oder nicht der Deck wächst also hier

**[06:05]** nach links ne und wenn ich ih abbaue

**[06:07]** dann reduziert er sich wieder in

**[06:08]** Richtung rechts ne das ist ganz

**[06:10]** praktisch also bis zu dem Zeitpunkt wo

**[06:13]** er vielleicht den linken Teil trifft

**[06:15]** also was nicht passieren darf ist dass

**[06:17]** deckpointer und instruction Pointer

**[06:19]** plötzlich gleich sind das hieße nämlich

**[06:22]** dass der Befehl der den Stck jetzt dann

**[06:25]** verändert auch die nächsten Kommandos

**[06:27]** verändern wird und das ist ist höchst

**[06:29]** selten absichtlich der Fall ne also dann

**[06:32]** ist der Speicher voll es kommt gleich

**[06:34]** zum Systemabsturz ne wie gesagt heute

**[06:36]** die Betriebssysteme die haben da so ein

**[06:38]** paar Mechanismen dass das nicht ganz so

**[06:40]** leicht passiert dann kriegt der Prozess

**[06:41]** sozusagen eine Warnung und später ein

**[06:43]** Signal und da wird der Rechner nicht

**[06:45]** gleich Abstürzen sondern nur halt ein

**[06:47]** laufender Prozess oder vielleicht auch

**[06:49]** nur eine Task oder so ne ähm bei

**[06:52]** einfachen Rechner müssen sie da selber

**[06:54]** drauf achten ähm das können Sie mit dem

**[06:56]** assempler Simulator auch tatsächlich

**[06:58]** ganz gut erzeugen ne und ja deswegen ist

**[07:01]** dazwischen immer Platz wenn sie so eine

**[07:03]** datenstr also muss immer Platz sein

**[07:05]** damit funktioniert wenn Sie die

**[07:07]** Datenstruktur Q verwenden merken Sie das

**[07:09]** ist ja ein bisschen schwieriger ne also

**[07:12]** wenn sie da was an die Q dran hängen auf

**[07:14]** der rechten Seite und dann wieder auf

**[07:17]** der linken Seite wegnehmen dann wandert

**[07:19]** die aktuelle Q selbst wenn sie ungefähr

**[07:21]** die gleiche Größe behält natürlich von

**[07:24]** links nach rechts durchs RAM also das

**[07:27]** ist doof ne also unglückliche

**[07:31]** Eigenschaft al da ist das Deck viel

**[07:33]** schöner ne wenn der mal wieder leer ist

**[07:34]** dann ist das deckpointer wieder ganz

**[07:36]** rechts also da woer mal gestartet war ne

**[07:38]** quasi am Ende vom RAM je nachdem wie man

**[07:40]** das mal realisiert hat ne und bei der

**[07:43]** Queue kann es sein die wandert wandert

**[07:45]** dann kommt dann irgendeine Grenze wo das

**[07:47]** RAM zu Ende ist oder wo wieder ein

**[07:48]** anders reservierter Bereich anfängt ne

**[07:51]** und dann muss man sie tatsächlich als

**[07:52]** ganze irgendwie

**[07:54]** zurückkopieren das ist halt Arbeit das

**[07:57]** gehört dann dazu

**[07:58]** äh mit Sampler wäre das tatsächlich sehr

**[08:01]** sehr anstrengend das festzustellen und

**[08:03]** dann zu kopieren aber es geht und HRE

**[08:06]** Programmiersprachen haben da natürlich

**[08:08]** eingebaute Service Routinen so dass sie

**[08:10]** sich darüber auch keine Gedanken machen

**[08:12]** müssen gut aber wie gesagt das sind die

**[08:16]** eine wesentliche Unterscheidung zwei

**[08:17]** sehr wichtige

**[08:18]** Datenstrukturen Hauptanwendung ich hte

**[08:21]** das schon gesagt Ticketsystem oder sonst

**[08:22]** das Standard Beispiel sowas wie ein

**[08:24]** Callcenter ne und wenn sie da anrufen

**[08:27]** kommen sie ja meistens in der W Schlange

**[08:29]** ne also für eine ist das die

**[08:31]** Hauptanwendung komm sie eine

**[08:32]** Warteschlange und irgendwann kommen sie

**[08:34]** dran und die Länge der derzeitigen K ne

**[08:38]** die also die wächst dann natürlich an

**[08:40]** wenn es mehr Anrufer gibt als Agenten

**[08:42]** dieses also als Agenten diese abarbeiten

**[08:44]** können ne und aus der Länge kann man

**[08:47]** dann auch die ungefähre Wartezeit

**[08:49]** berechnen das hört man manchmal als

**[08:50]** Ansage also manchmal sogar konkret es

**[08:52]** sind noch s Kunden vor ihnen oder so

**[08:55]** oder die Wartezeit beträgt derzeit ca 10

**[08:58]** Minuten oder so

**[08:59]** beides habe ich schon mal gehört war

**[09:01]** fast immer gelogen gefühlt dauert oft

**[09:04]** ewig ne und es gehört glaube ich zu den

**[09:07]** weniger angenehmen Begleiterscheinung

**[09:09]** der Digitalisierung dass man einen

**[09:12]** gewissen Teil seiner Lebenszeit in

**[09:14]** Warteschlangen von Callcentern verbringt

**[09:16]** aber was willst du machen dafür können

**[09:18]** die halt ihre Dienstleistung besonders

**[09:20]** günstig

**[09:21]** anbieten behaupten sie jedenfalls ne

**[09:24]** weil es natürlich günstiger so ein

**[09:26]** großes Callcenter mit verschiedenen

**[09:27]** Aufgaben zu betrauen als einzelne

**[09:29]** Experten im Büros äh vorzuhalten die das

**[09:32]** dann vielleicht sonst machen würden

**[09:34]** ne ich habe da auch schon mehr als

**[09:38]** einmal so Geschichten gehört dass sowas

**[09:39]** schief gegangen ist also eine hält sich

**[09:41]** hartnäckig ich war nicht dabei ne aber

**[09:44]** man kann sich vorstellen bei

**[09:45]** Programmierfehlern dass man so eine

**[09:47]** Änderung von so einer Callcenter

**[09:49]** Software dazu geführt hat dass die Queue

**[09:51]** kurzzeitig durch ein Stack abgelöst

**[09:53]** wurde ne das ist aber eine coole

**[09:55]** Vorstellung ne weil wenn das passiert

**[09:57]** heißt das der Anrufer ne der zuletzt

**[10:00]** angerufen hat kommt wenn der Agent frei

**[10:03]** wird sofort dran also das heißt aus

**[10:06]** Sicht der Callcenter Agentinnen und

**[10:08]** Agenten ist das erstmal kein Unterschied

**[10:10]** ne die haben einen Kunden fertig nehmen

**[10:12]** den nächsten dran die kriegen vielleicht

**[10:13]** höchstens mit dass ein paar Kunden ganz

**[10:15]** freudig überrascht sind sie kaum warten

**[10:17]** mussten was sie aber nicht bemerken und

**[10:19]** ist das fies an so ein Fehler dass

**[10:21]** einige quasi ewig warten ne also wenn

**[10:25]** sie dann zu dem Zeitpunkt anrufen wo

**[10:27]** diese Schlange äh äh relativ klein ist

**[10:30]** z.B sie kommen aber nicht sofort dran

**[10:32]** und danach kommen sehr viele Anrufer sie

**[10:35]** werden ihn ja alle vorgezogen und dann

**[10:37]** erreicht die Schlange wieder vielleicht

**[10:38]** so eine Durchschnittsgröße aber sie sind

**[10:40]** ganz hinten entschuldigung habe ich mich

**[10:42]** versprochen ich meine natürlich den

**[10:43]** Stapel ne also wenn sie im Stapel ganz

**[10:45]** unten sind ne und es kommen immer wieder

**[10:47]** neue Anrufer vor ihn dran dann können

**[10:50]** Sie Stunden warten also bis end of

**[10:52]** Business oder so und

**[10:55]** die callcenteragenten kriegen das erst

**[10:57]** dann mit wenn solche Anrufer die ewig

**[10:59]** gewartet haben dass viicht zwei dre vier

**[11:01]** mal probieren dann plötzlich mal sofort

**[11:03]** drankommen und sich dann quasi so

**[11:05]** retrograd beschweren und sagen se schön

**[11:07]** dass jetzt drank komme aber ich war hier

**[11:08]** schon mehrfach eine Stunde in der

**[11:09]** Warteschlange ne und erst dann so nach

**[11:12]** und nach bemerkt man den Fehler also von

**[11:15]** daher ist auch ein schönes

**[11:16]** Gedankenexperiment ich hoffe es passiert

**[11:18]** nicht allzu häufig weil für die Kunden

**[11:19]** ist es natürlich furchtbar völlig

**[11:21]** willkürlich wenn man drankomt ne wie

**[11:24]** gesagt die Agenten merken das erstmal

**[11:26]** nicht aber klar beim Callcenter W wir

**[11:29]** immer eine Warteschlange nehmen wer da

**[11:30]** aus Versehen ein Stack implementiert der

**[11:33]** ist echt ein bisschen fies ne das würde

**[11:37]** ich eigentlich meinen Kunden nicht

**[11:38]** zumuten

**[11:40]** wollen gut aber dann noch mal

**[11:43]** abschließend zurück zu assemler

**[11:45]** wie machen wir das dort mit dem Stack ne

**[11:48]** habe ja schon hier geschrieben es gibt

**[11:49]** dann solche Befehle wie Push und auch

**[11:53]** lesen vom Stack dann mit dem popbefehl

**[11:55]** unser übungsassempler zeigt das auch

**[11:58]** sehr schön an ich gehe mal hier wieder

**[12:00]** auf die Webseite jetzt vom assempler ne

**[12:04]** da habe ich hier ja das Beispiel eben

**[12:06]** mal schnell reingeschrieben so quasi

**[12:08]** vorbereitet da sehen sie sehen sie ja

**[12:11]** sehen sie ein mvebefehl ne also erstmal

**[12:13]** wird der Wert 220 im Register a abgelegt

**[12:18]** und dann passiert so eine typische

**[12:19]** Konstruktion die habe ich jetzt hier mal

**[12:20]** so eine Art Minimalbeispiel geschrieben

**[12:23]** es ist oft so dass wir Register retten

**[12:26]** möchten weil wir sie irgendwie verändern

**[12:28]** für Zweck und danach wieder restoren

**[12:31]** möchten ne also nach dem Motto ich

**[12:33]** schreib mal eben kurz den Wert ab mach

**[12:35]** irgendwas und danach schreibe ich ihn

**[12:37]** wieder zurück ne damit der alte Zustand

**[12:40]** wieder da ist das ein ST sehr praktisch

**[12:43]** ne also der der Wert von a ist halt 220

**[12:47]** das Programm macht irgendwas ne jetzt

**[12:49]** soll es eventuell verändert werden also

**[12:51]** der Wert von a wird eventuell verändert

**[12:52]** dann kann ich mal eben machen push a

**[12:55]** dann geschieht hier die Logik da habe

**[12:56]** ich jetzt Diff 2 als Beispiel genommen

**[12:58]** dann wird a halbiert

**[13:00]** ne dann wird es ins videoram geschrieben

**[13:03]** oder sehen Sie die also die Hälfte von

**[13:04]** 220 wäre 110 das Z das askizeichen vom

**[13:07]** kleinen n wird dann hier rausgeschrieben

**[13:10]** und

**[13:12]** dann kann ich mit Pop a den Wert wieder

**[13:15]** ja zurückholen deswegen sehen sie ja

**[13:17]** auch auf der rechten Seite das Register

**[13:19]** a hat jetzt den Wert 220 nachdem das

**[13:21]** Programm ausgeführt würde wurde also das

**[13:24]** war jetzt hier schon ausgeführt ich kann

**[13:26]** es noch mal machen dass ich es

**[13:27]** vielleicht so live sehen aber das ist

**[13:29]** jetzt hier iner Sekunde durch bei dem

**[13:31]** hohen Takt ne

**[13:32]** und was man eben auch sieht ne der

**[13:35]** Stackpointer hat wieder seinen alten

**[13:37]** Wert 231 ne das ist sozusagen hier das

**[13:41]** der Marker also 232 beginnt dann das

**[13:44]** videoram nee

**[13:47]** oderwas habe ich jetzt hier falsch

**[13:52]** momentpointer 2 3

**[13:54]** 1 ach so ja doch ich habe es ja hier

**[13:58]** sieht man es ganz schön hier ist der

**[14:00]** Stackpointer auch dargestellt hardere

**[14:04]** gerade immer noch mit der Adresse ah

**[14:06]** doch nee ja ich habe die falsche Zahl

**[14:07]** abgelesen jetzt habe ich es 232 genau

**[14:10]** das ist der Beginn des videorams

**[14:12]** 231 ist der Stackpointer zu beginnen ne

**[14:16]** also das ist sozusagen der leer Deck er

**[14:18]** ist bereit im Wert 231 ein Wert

**[14:21]** entgegenzunehmen ne und dort hat er den

**[14:23]** Wert 220 UPS 220 auch entgegengenommen

**[14:27]** ne da wo ich jetzt Maus er gerade drüber

**[14:29]** hatte

**[14:30]** ne nach dem popbefehl ist der Wert aber

**[14:34]** immer noch im

**[14:35]** RAM also der wird jetzt hier nicht

**[14:37]** ausgenullt ne man könnte das machen dann

**[14:41]** würde der Mensch das besser sehen ist

**[14:43]** dieser Deck gelerrt ist aber in der

**[14:46]** Praxis gibt's überhaupt keinen Grund

**[14:48]** weil es gibt keine Menschen die aufs RAM

**[14:50]** gucken ne also in der Praxis läuft ja

**[14:53]** einfach ein Rechner und sie wollen dass

**[14:54]** die Algorithmen die Implementierungen äh

**[14:57]** schlicht korrekt sind ne

**[14:59]** und wenn der Stack also wieder leer wird

**[15:03]** also in dem Fall der Zeiger

**[15:04]** inkrementiert wird dann kann ich die

**[15:06]** Werte auch neu überschreiben ne die

**[15:08]** müssen aber vorher im RAM nicht

**[15:10]** irgendwie behandelt werden auf Null

**[15:12]** gesetzt werden Null könnte ja auch ein

**[15:13]** steckwert sein also es macht keinen Sinn

**[15:16]** die zu überschreiben es würde nur

**[15:17]** unnötig Rechenzeit

**[15:19]** Kosten man sieht das etwas deutlicher

**[15:22]** wenn ich jetzt mal mehrere pushbefehle

**[15:24]** mache so können Sie mir noch halbwegs

**[15:27]** folgen wir können das mal hier andeuten

**[15:29]** also am Anfang wird ja a gepusht ne und

**[15:32]** jetzt machen wir

**[15:33]** mal danach ein

**[15:36]** Inkrement und pushen a noch mal und

**[15:40]** inkrementieren ist noch mal und pushen

**[15:43]** ist ein drittes Mal danach kommt ja nur

**[15:46]** ein popbefehl das heißt das Programm

**[15:48]** wird den Stack jetzt hier nicht ganz

**[15:49]** wieder

**[15:50]** Lehen muss es auch nicht ne aber ist

**[15:54]** erstmal bemerkenswert ne und da sehen

**[15:57]** wir jetzt zum einen das jetzt ein ein O

**[15:58]** ausgegeben worden okay das hat offenbar

**[16:02]** dieses inkrementieren und das Halbieren

**[16:03]** da irgendwie bewirkt ne aber spannender

**[16:06]** ist wenn wir jetzt noch mal runter

**[16:07]** scrollen da sehen sie also der Stack

**[16:09]** Pointer das ist dieses dieses stärker

**[16:11]** leuchtende Gelb ne da ist jetzt gerade

**[16:14]** der Wert 222 drin ne

**[16:17]** und dann sind die anderen Werte 221 und

**[16:21]** 220 auch zu sehen ne und dieser Wert 222

**[16:25]** würde jetzt als nächstes auch wieder

**[16:26]** überschrieben werden der wurde mit Pop

**[16:29]** schon zurückgeholt ne und wenn man das

**[16:32]** noch mal validieren will ob man das

**[16:33]** jetzt richtig abgezählt hat machen wir

**[16:35]** jetzt danach noch mal Push 7 wir können

**[16:37]** uns ja merken vorher war da 222 221 220

**[16:41]** und der Zeiger war auf

**[16:42]** 222 und jetzt ma ich noch mal Reset und

**[16:45]** run das Programm läuft mal eben durch

**[16:48]** ich scoll wieder runter jetzt sieht man

**[16:50]** sehr schön 220 ne ist ganz unten auf dem

**[16:53]** Stack 221 ne und dann kommt die S die S

**[16:57]** hat also die 222 dann überschrieben und

**[16:59]** das Stackpointer ist wieder nach links

**[17:01]** gegangen also der ist jetzt auf dem

**[17:04]** nächsten freien Bit und erwartet

**[17:06]** sozusagen den nächsten Push ne und ja

**[17:10]** man kann also gut erkennen der Wert 222

**[17:13]** der war noch vorher im Ramm und wird

**[17:14]** dann einfach überschrieben da ist aber

**[17:16]** auch kein Durcheinander zu befürchten

**[17:18]** weil wir haben immer einen aktuellen

**[17:20]** Wert des deckpointers ne und wenn links

**[17:23]** vom Stackpointer noch verschmutztes RAM

**[17:26]** ist macht ihm das nicht ne weil bei

**[17:29]** jedem Push wird das immer korrekt

**[17:31]** überschrieben und das deackpointer

**[17:33]** wandert auch weiter nach links ne also

**[17:35]** immer dieses gleich konraintuitive den

**[17:37]** Stack vergrößern heißt den Pointer

**[17:39]** dekrementieren deswegen habe ich jetzt

**[17:41]** immer betont der wandert nach links

**[17:43]** sonst wandern wir so naturgemäß von

**[17:45]** links nach rechts durchs Rahmen um

**[17:46]** irgendwas zu lesen oder zu schreiben

**[17:48]** oder auszuführen aber es gab eben gute

**[17:50]** Gründe beim Stack das umzudrehen

**[17:52]** insbesondere weil man dann das freie RAM

**[17:55]** sehr schön verwalten kann zwischen Stack

**[17:57]** und ausführbaren Code und das sieht man

**[17:59]** ja auch im

**[18:02]** übungsassembller

**[18:03]** genau Frage dazu

**[18:06]** ja in den ersten Übungsaufgaben die wir

**[18:09]** letzte Woche gekriegt haben haben wir ja

**[18:11]** beispielsweise Zahl ins Register a

**[18:14]** geschrieben und rechenanweise z.B hier

**[18:17]** durch zweiil ja ist jetzt noch nicht

**[18:20]** genau klar der Schritt davor PCH a was

**[18:22]** wird mit der 220 passieren wo wo wird

**[18:25]** die hingepus oder oder wozu ist das gut

**[18:28]** also die wird auf den Deck gelegt ne das

**[18:30]** sozusagen die logische Vorstellung und

**[18:33]** steht damit zur Verfügung für den

**[18:35]** nächsten popbefehl ne also die Frage

**[18:38]** jetzt also wofür ist der pushch gut er

**[18:40]** rettet etwas auf den Stack er schreibt

**[18:42]** etwas auf den Stack oder er legt es auf

**[18:44]** den Stapel oben drauf das hei der PF ma

**[18:50]** auf0 nein nein push a legt den Inhalt

**[18:53]** von A auf den Stack und dekrementiert

**[18:56]** den Stackpointer der war vorher 231 und

**[19:00]** danach ist er 230 nach dem

**[19:03]** Push nach nächsten Push ist er 229 und

**[19:06]** so weiter ne da wird dann numerisch

**[19:08]** immer kleiner ne weil er von rechts nach

**[19:10]** links durch das RAM wandert und der der

**[19:14]** Parameter von Push also das das was wir

**[19:16]** pushchen in dem Fall den Inhalt von A

**[19:18]** das ist der Wert der ins RAM geschrieben

**[19:20]** wird ne deswegen haben wir dort sie

**[19:22]** sehen ja das ganze RAM in dieser

**[19:23]** quadratischen Darstellung und da sehen

**[19:26]** sie also links vom vide das hier quasi

**[19:29]** der geschützte Bereich we für die

**[19:30]** Ausgabe gedacht ist links vom videoram

**[19:33]** ist der Inhalt vom Stack und im Moment

**[19:35]** liegt auf dem Stack 220 da drauf 221 und

**[19:38]** darauf die 7 das ist sozusagen der

**[19:41]** Zwischenstand nach Abarbeitung dieses

**[19:49]** Programms die Hauptnutzung des Decks ne

**[19:53]** vielleicht wird ihn das dann auch noch

**[19:54]** ein bisschen klarer wenn Sie das so zum

**[19:55]** ersten Mal auch durchdenken diese sind

**[19:58]** natürlich jetzt gerade bei assempler

**[20:00]** Programm aber auch bei Hochsprachen da

**[20:02]** kriegen sie es halt nur nicht so mit

**[20:03]** weil sie dann einfach irgendwie eine

**[20:04]** Methode aufrufen und fertig ne ist die

**[20:07]** Behandlung von

**[20:08]** Unterprogrammen wie ich eben schon

**[20:10]** andeutete also sie verzweigen in ein

**[20:14]** Unterprogramm was irgendwas macht z.B

**[20:16]** eine komplexere Rechnung auszuführen wo

**[20:18]** es nicht nur einen sempler Befehl gibt

**[20:20]** ne vielleicht brauchen Sie für irg

**[20:22]** Anwendung sowas wie Teilen durch dre das

**[20:24]** ist ein bisschen aufwendiger als durch

**[20:26]** zwei zu teilen wo sie einfach Schiften

**[20:28]** oder so das heißt da brauchen sie eine

**[20:29]** Folge von Befehlen nehmen mal an jetzt

**[20:31]** haben sie Unterprogramm da können sie

**[20:33]** reinspringen mit Call man könnte auch

**[20:35]** mit Jump reinspringen ich letzte Woche

**[20:37]** erwähnt ne call macht das dasselbe wie

**[20:40]** Jump nur dass der

**[20:42]** aktuelle Wert von IP also vom

**[20:45]** instruction Pointer der wird noch

**[20:47]** gepusht also call heißt letztlich Push

**[20:49]** IP und Jump zum Ziel ne so zwei Befehle

**[20:53]** im einem ne und dann kann man ins

**[20:56]** Unterprogramm springen dort machen was

**[20:58]** auch immer das Unterprogramm machen soll

**[21:00]** z. durch D teilen oder Wert ausgeben

**[21:02]** dezimal oder so ne und der springt dann

**[21:05]** zurück über return das ist letztlich

**[21:09]** auch ein Jump ins Hauptprogramm wobei

**[21:12]** der neue Wert vom instruction Pointer

**[21:15]** vom Stack geholt wird ne also in

**[21:18]** gewisser Weise ist das ein Befehl Pop IP

**[21:21]** und

**[21:21]** dann springt

**[21:24]** der mit dem also durch dieses Popp hat

**[21:27]** man quasi schon ne dass der instruction

**[21:29]** Pointer so verändert wird dass er danach

**[21:31]** im Hauptprogramm weiter macht ne da das

**[21:34]** so ein bisschen verwirrend wäre hat man

**[21:36]** dafür extra so Befehle ne wie wie Call

**[21:38]** und return um diese Behandlung von

**[21:40]** Unterprogrammen zu

**[21:43]** ermöglichen und dann möchte ich im

**[21:45]** Unterprogramm ja auch auf Parameter

**[21:46]** übergeben das kann man was einfaches

**[21:48]** sein dass wir einfach sagen liebes

**[21:49]** Unterprogramm in variable a findest du

**[21:52]** irgendein Wert gibt den mal aus oder

**[21:54]** lass den mal leuchten auf irgendeine

**[21:56]** Lampe oder so aber manchmal gibt man ja

**[21:58]** auch mehrere Parameter und möchte aber

**[22:00]** auch nicht alle prozessorregister dafür

**[22:02]** gleich reservieren ne das schränkt das

**[22:04]** Unterprogramm eventuell auch ein ne das

**[22:07]** heißt Parameter übergeben wir gerne

**[22:08]** ebenfalls über den Stack ne und das

**[22:11]** erlaubt eben auch dass ein Unterprogramm

**[22:13]** das nächste Unterprogramm aufrufen kann

**[22:15]** übergibt wieder Parameter auf dem steck

**[22:16]** das wieder das nächste dann wächst der

**[22:19]** steck zwar aber abgesehen vom

**[22:22]** übungsempler wo das RAM wirklich sehr

**[22:23]** klein ist in der Praxis das kann auch HT

**[22:26]** mal passieren ne das immer wieder ein

**[22:28]** verschachtelter Aufruf ist okay dann

**[22:30]** haben wir halt ein paar hundert bites

**[22:31]** auf dem Stack so watch ne also bei den

**[22:34]** heutigen rammgrößen wäre das nichts was

**[22:36]** uns nervös macht es würde uns erst dann

**[22:40]** nervös machen wenn wir eine

**[22:41]** Endlosschleife fabrizieren ne oder wenn

**[22:44]** der Algorithmus so aufwendig ist dass er

**[22:45]** sich fast verhält ne wie so ein

**[22:47]** Endlosschleife und den das gesamte RAM

**[22:49]** aufbraucht ne dann passiert natürlich

**[22:52]** irgendwas das können wir auch gleich mal

**[22:53]** provozieren ne genau aber das ist eben

**[22:56]** das Verhältnis zwischen Stack und

**[22:58]** Unterprogrammen ne wir haben extra

**[23:00]** Befehl dafür eine Sampler über Call und

**[23:02]** können Parameter über ein Stack äh

**[23:05]** übergeben und die Rücksprungadresse wird

**[23:08]** eben auch auf dem Stack abgelegt wir

**[23:11]** gucken uns gleich noch mal ein konkretes

**[23:12]** Beispiel an ja da kommt's auch direkt ne

**[23:16]** jetzt sehen sie hier erstmal ein

**[23:18]** assempler Programm links das andere sind

**[23:20]** gleich Modifikationen also Mitte und

**[23:21]** rechts können Sie erstmal ignorieren ne

**[23:24]** und schauen sich bitte dann nur das

**[23:25]** assempler Programm links an ne dort wird

**[23:29]** auch ein Output vorbereitet die Variable

**[23:32]** also das Register D wird hier wie so

**[23:34]** eine globale Variable verwendet das

**[23:36]** zeigt immer wo im Output gerade Platz

**[23:39]** ist ne also zeigt am Anfang auf das

**[23:41]** Beginn auf auf den Beginn des videorams

**[23:43]** ne und dann werden die Werte so nach und

**[23:45]** nach hingeschrieben und in D ist

**[23:48]** sozusagen die Position gespeichert

**[23:50]** erstmal so als Idee das ist auch ganz

**[23:52]** nett wenn man mehrere Register hat kann

**[23:53]** man einsm für so ein Single purpose also

**[23:56]** für einen Zweck mal reservieren für so

**[23:58]** ein Teil eines größeren Programms in dem

**[24:00]** Fall für das gesamte Beispiel okay also

**[24:03]** D ist unser Output Zeiger und da

**[24:06]** passiert was ne jetzt ein einfaches

**[24:07]** Beispielprogramm also der Wert von a

**[24:10]** wird mit Z belegt ne und der wird

**[24:12]** zweimal ausgegeben danach wird der Wert

**[24:15]** inkrementiert noch mal dreimal

**[24:16]** ausgegeben wieder inkrementiert und noch

**[24:18]** mal einmal ausgegeben warum damit wir es

**[24:21]** in der Ausgabe gut sehen können was da

**[24:23]** passiert ist ne also da steckt jetzt

**[24:25]** kein größeres mathematisches Problem

**[24:27]** dahinter und dann kommt hier dieser

**[24:29]** Befehl hlt für anhalten ne den brauchen

**[24:32]** wir nicht wenn das Programm an

**[24:34]** irgendeiner Stelle zu Ende ist ne man

**[24:36]** sollte vielleicht aber angewöhnen das zu

**[24:38]** machen und hier ist es auch wichtig weil

**[24:41]** wenn der hlt Befehl nicht käme würde

**[24:44]** natürlich die CPU weiterlaufen und dann

**[24:47]** würde sie dieses Unterprogramm noch mal

**[24:49]** ausführen und das könnte allerdings weil

**[24:51]** weil es auch vorher kein Call gab das

**[24:53]** könnte

**[24:54]** schiefgehen weiß gar nicht ganz genau

**[24:57]** was passieren würde aber späen beim

**[24:59]** Return wird es extrem schief gehen aber

**[25:01]** das vermeiden wir natürlich mit hlt okay

**[25:04]** ich kann das jetzt mal direkt so das

**[25:05]** mache ich mal eben aber jetzt ist dann

**[25:07]** kurz das PowerPoint weg ich markiere

**[25:10]** jetzt nur in meiner editoransicht das

**[25:11]** Programm direkt auf der

**[25:13]** Folie so jetzt haben Sie sie auch wieder

**[25:16]** und gehe jetzt in den

**[25:20]** übungsassempler such meine Maus die hier

**[25:22]** wieder rechts okay und hab das jetzt

**[25:25]** hier einfach von PowerPoint reinkopiert

**[25:27]** ne äh in den assempler nur das jetzt

**[25:29]** nachvollziehen was ich gerade gemacht

**[25:30]** habe also wirklich dasselbe Programm was

**[25:32]** sie gerade gesehen haben ne okay jetzt

**[25:34]** mache ich mal

**[25:36]** Reset übrigens also mit Reset wird das

**[25:39]** Ganze RAM wieder genullt und die CPU und

**[25:42]** so weiter bekommen ihre Grundwerte also

**[25:44]** ist der Regel Null oder fals bis auf

**[25:46]** Stackpointer der bekommt halt seinen

**[25:48]** Wert links vom videoram also da wo das

**[25:51]** Deck beginnt sie können auch damit sie

**[25:53]** es nicht gleich ausführen erstmal

**[25:55]** assemble machen das mache ich jetzt hier

**[25:57]** auch wirklich aus didaktischen Gründen

**[25:59]** sampel bedeutet also das was kompilieren

**[26:01]** ist bei Java kennen es jetzt inzwischen

**[26:04]** zu genüge denke ich ne das heißt jetzt

**[26:06]** wird erstmal der assempler Code

**[26:08]** verwandelt in

**[26:09]** Maschinensprache wir haben aber noch

**[26:11]** nichts ausgeführt sondern das ist

**[26:12]** sousagen die Arbeit der assempler macht

**[26:14]** ne als jetzt könnte die CPU loslegen D

**[26:18]** seinden s jetzt im RAM ne also zu Beginn

**[26:20]** am Beit Null also da ist dann 6 3 2 32

**[26:24]** ne das ist z.B der mvebefehl ne wir

**[26:27]** moven in das dritte Register ne also a b

**[26:30]** c d 01234 ne den Wert

**[26:34]** 232 das müssen sie aber nicht wissen

**[26:36]** dafür gibt's ein assemler aber nur dass

**[26:38]** sie mal verstehen was heißt jetzt

**[26:39]** eentlich assemblen oder assemblieren auf

**[26:41]** Deutsch ne also to assemble ne und so

**[26:43]** weiter das Programm benötigt hier also

**[26:45]** so zweieinhalb Zeilen sind

**[26:48]** wahrscheinlich 16 Bit pro Zeile das

**[26:49]** macht jedenfalls Sinn 16 22 also was

**[26:52]** weiß ich so knapp 40 bites hat unser

**[26:54]** Programm ne das braucht also vom

**[26:56]** Gesamtrahmen jetzt noch nicht so super

**[26:58]** viel aber schon so ein bisschen ne okay

**[27:01]** ne und jetzt können wir es auch mal

**[27:04]** direkt starten gucken Sie mal wenn ich

**[27:07]** jetzt gleich runterzähle auf Output

**[27:08]** rechts ne also hier weil das jetzt

**[27:10]** relativ schnell läuft für den tagt jetzt

**[27:11]** nicht dauernd verändern müssen 3 2 1

**[27:14]** Start und da sehen sie 22 3 3 3 und 4 ne

**[27:19]** also er hat das hier von links nach

**[27:20]** rechts

**[27:21]** ausgegeben weil dieses Unterprogramm

**[27:24]** Ausgabe eben diesen Wert D für jeder aus

**[27:27]** Gabe immer einmal inkrementiert ne und

**[27:31]** wir haben es eben entsprechend oft

**[27:33]** aufgerufen das mal 2 x 3 x 4 ausgegeben

**[27:37]** wird liegt einfach daran dass wir es

**[27:38]** inkrementieren also mit zwei fangen wir

**[27:40]** an und dann haben wir das inkrementiert

**[27:43]** also das Spannende ist hier sozusagen

**[27:44]** das Unterprogramm

**[27:46]** Ausgabe im quellkod steht ja einfach ne

**[27:49]** call Ausgabe und später steht dann

**[27:51]** Ausgabe Doppelpunkt ne und da müssen sie

**[27:54]** nur verstehen das ist das schöne dass

**[27:56]** sie eine Sampler haben weil der rechnet

**[27:58]** ihn das Aus in der Maschinensprache

**[28:00]** steht da nicht so ein Wort wie Ausgabe

**[28:02]** drin da gibt's nur eine bitadresse ne

**[28:05]** also eine Speicheradresse wo dann drin

**[28:07]** steht call kann man sogar nachgucken ich

**[28:09]** weiß nicht ob ich so schnell finde aber

**[28:11]** sowas wie Call 30 oder so ne wenn das so

**[28:14]** da kommt vielleicht ungefähr hin oder

**[28:15]** vielleicht noch ein bisschen früher kann

**[28:17]** man das nicht sogar hier sehen wenn man

**[28:19]** es markiert ist nicht ganz so gut wo

**[28:21]** kriegt man es am ehsten hin wir können

**[28:23]** nach dem Move a,2 das sehen wir a,2 ist

**[28:26]** hier genau 56 23 56 23 da sehen wir es

**[28:31]** also das ist offenbar call Ausgabe das

**[28:34]** heißt 24 bite das hat die Nummer 23 das

**[28:39]** ist die Adresse des Unterprogramms das

**[28:41]** könnte man auch wenn man alle Befehle

**[28:43]** vorher kennt und weiß wie viel bites die

**[28:45]** benötigen natürlich selber abzählen und

**[28:47]** aufadidieren kann man aber auch lassen

**[28:49]** weil das macht eben der

**[28:51]** sempler also wen F ich auch furchtbar

**[28:53]** wenn man das selber machen würde auch

**[28:55]** bei jeder Änderung muss man alle diese

**[28:57]** adress neu berechnen und ja sorry da

**[28:59]** würde man ja bekloppt ne aber für

**[29:01]** Computer ist das ja gerade ganz leichtes

**[29:03]** Spiel beim assemblieren berechnet er

**[29:06]** alle diese Sprungmarken und weiß eben

**[29:08]** Ausgabe ist dann die was hat mir gesagt

**[29:10]** 23 oder so

**[29:12]** genau okay dann können wir uns noch die

**[29:14]** Ausgabe selbst mal angucken dieses

**[29:15]** Unterprogramm ne also wie gesagt die

**[29:17]** Sprungmarke die ich jetzt erstmal

**[29:18]** markiert habe die macht nichts ne also

**[29:21]** die dient nur dazu diese Adresse mit

**[29:23]** einem Namen zu versorgen so dass der

**[29:25]** callbefehl dann den ischen Wert bekommt

**[29:28]** ne aber sie finden den Wert Ausgabe oder

**[29:31]** diesen Namen Ausgabe nicht im rammen ne

**[29:34]** steht hier sozusagen einfach nur für die

**[29:35]** 23 weil vorher die Befehle eben

**[29:40]** 0 bis ja tatsächlich auch 23 bites

**[29:42]** insgesamt benötigt haben ne ja und das

**[29:44]** unter Entschuldigung jetzt habe ich

**[29:46]** irgendwas geändert ohne es zu wollen ja

**[29:48]** das Unterprogramm folgt danach ich

**[29:50]** markiere das mal mit klarer wird ne das

**[29:52]** ist also ein sechszeiliges Unterprogramm

**[29:54]** also auch nicht riesengroß und das macht

**[29:57]** am Anfang ein Push ne es rettet den

**[30:00]** Inhalt von dem Register a weil es das

**[30:04]** Register a gleich benötigt es möchte

**[30:07]** aber wenn wir jetzt mal sowas wie

**[30:09]** Absichten den Programm mal kurz

**[30:11]** unterstellen es möchte aber dass das

**[30:13]** Hauptprogramm nicht darunter leidet dass

**[30:15]** es auch das Register a verwendet das ist

**[30:18]** ein häufiges Motiv weil die Anzahl der

**[30:20]** Register ist beschränkt und sie ist auch

**[30:22]** im Zweifel sehr klein ich hatte erwähnt

**[30:24]** beim letzten Mal es gibt einfache CPUs

**[30:26]** die haben nur diesen ulator die haben

**[30:27]** wirklich nur ein Register da muss man

**[30:29]** das immer machen aber selbst wenn Sie

**[30:31]** moderne CPUs verwenden die vielleicht 16

**[30:34]** 32 oder noch viel mehr Register haben

**[30:36]** sind nicht beliebig viele ne das heißt

**[30:38]** immer wenn sie so ein Unterprogramm

**[30:40]** konstruieren was irgendwas macht wird es

**[30:42]** in der Regel die Register aufräumen das

**[30:45]** heißt all das was es sozusagen

**[30:47]** unordentlich gemacht hat wird es wieder

**[30:49]** ordentlich machen und dann

**[30:51]** zurückspringen die Werte also mal kurz

**[30:53]** notieren dann seinen Kram erledigen die

**[30:56]** dann die Notiz wieder lesen und die

**[30:58]** Werte korrigieren das macht man eben

**[31:00]** einfach über Push und über Pop das das

**[31:02]** Schöne an dieser

**[31:04]** stackstuktur also mit push a wird der

**[31:06]** Wert von a erstmal gerettet ne dann

**[31:09]** sehen sie wird auf a die Ziffer Null

**[31:11]** aufadidiert aber genau genommen dass der

**[31:13]** askwerert der Ziffer n0 ne das ist

**[31:15]** dieses einfache Hochkomma wenn Sie das

**[31:18]** auswendig wissen ne weiß es jemand was

**[31:20]** ist denn der askwerert von der

**[31:23]** Null

**[31:24]** ja genau wenn sie das auswendig wissen

**[31:27]** können Sie das auch reinschreiben ne und

**[31:29]** je einfacher ihr assemler ist desto eher

**[31:31]** müssten sie es auch tun und das ist

**[31:34]** jetzt tatsächlich dasselbe Programm also

**[31:38]** das ist gleich im Sinne der der des

**[31:41]** Quellcodes ne aber die Maschinensprache

**[31:43]** ist also auch Bit für bit gleich und das

**[31:45]** heißt es entsteht dasselbe Programm beim

**[31:47]** assblieren ist jetzt kein Unterschied

**[31:49]** weil aus diesem hochk0 Hoch Komma macht

**[31:52]** der schlicht die Zahl 48 ne warum Aden

**[31:55]** wir auf die 48 drauf na weil wir eine

**[31:57]** Ziffer ausgeben

**[31:59]** möchten dann haben wir den ask Wert

**[32:01]** berechnet der wird dann per move danach

**[32:04]** ins videoram kopiert ne dass der Zeiger

**[32:07]** ins videoram wird inkrementiert damit

**[32:10]** wir immer von links nach rechts

**[32:11]** schreiben können ne und BEV wir

**[32:14]** zurückspringen wird halt der Wert von a

**[32:16]** wieder gerettet wer jetzt sagt ja Moment

**[32:19]** ich muss nicht über ein Stack machen ich

**[32:20]** kann doch auch einfach das was ich

**[32:22]** vorher addiert habe die 48 kann ich ja

**[32:25]** wieder abziehen dann kann ich dazu sagen

**[32:28]** stimmt das wäre eine Alternative sie

**[32:31]** können also auch Sub A48 machen und sich

**[32:33]** diese Push und popbefehle

**[32:37]** sparen das ist dann gleichwertig W auch

**[32:39]** verschiedene tatsächlich

**[32:41]** maschinensprachprogramme aber die würden

**[32:42]** das selbe bewirken vielleicht braucht es

**[32:45]** eine bit mehr oder weniger das wärden

**[32:47]** noch Unterschiede im Sinne der

**[32:50]** codeewartbarkeit es ist natürlich aber

**[32:52]** schon schön wenn am Anfang sowas kommt

**[32:54]** wie Push pushch Push pushch ne alle

**[32:55]** Register retten und kurz am return

**[32:57]** wieder pop pop pop pop und dann sieht

**[32:59]** das der der nächste Programmierer auch

**[33:01]** sofort diese Struktur ja okay er hat

**[33:03]** vier Register gerettet vier Register

**[33:05]** restored offenbar benutzt er diese vier

**[33:08]** Register dazwischen versteht man ne okay

**[33:11]** also das macht dieses Programm und das

**[33:13]** wird eben insgesamt was haben wir jetzt

**[33:15]** hier sechs Mal ausgeführt ne da lohnt es

**[33:18]** sich schon ein Unterprogramm zu

**[33:19]** schreiben ne und diese ganze Struktur

**[33:22]** bleibt aber schön handhabbar weil wir

**[33:24]** eben diesen Stack haben sie merken ich

**[33:27]** habe gerade versucht so ein bisschen

**[33:28]** Werbung für Deck zu machen wie schön

**[33:30]** diese Struktur

**[33:31]** ist wenn sie jetzt sowas wie Java oder

**[33:33]** andere Programmiersprachen verwenden und

**[33:35]** dann eine Methode

**[33:37]** aufrufen dann wird daraus ja letztlich

**[33:39]** auch bitecode im Fall von Java darüber

**[33:42]** dann später über den interprete auch

**[33:43]** Maschinensprache ausgeführt dann werden

**[33:45]** solche stackoperationen da auch

**[33:47]** eingeführt sie sehen es nur nicht ne

**[33:49]** also sie schreiben dann nur sowas wie

**[33:51]** Klammer auf dann kommen die Parameter

**[33:53]** und kümmern sich nicht darum was da die

**[33:55]** virtuelle Maschine oder die CPU später

**[33:58]** macht ne die wird es allerdings in dem

**[34:00]** Fall wahrscheinlich jeweils beide ins

**[34:02]** deckoperation Umwandeln der Sampler

**[34:06]** Programmierer weiß also genau was er tut

**[34:08]** also sozusagen Beit genau was in seinem

**[34:11]** RAM da passiert

**[34:13]** ja wir üben das ja auch so ein bisschen

**[34:15]** also das heißt für die heutigen Übung

**[34:17]** haben sie es ja auch schon mal

**[34:18]** vorbereitet ne das war jetzt hier

**[34:20]** sozusagen noch die Erläuterung

**[34:21]** vielleicht haben einige jetzt auch genau

**[34:23]** verstanden warum ihr Übungsbeispiel

**[34:25]** funktioniert warum eine kleine it noch

**[34:27]** nicht

**[34:29]** geht okay ohne das jetzt zu sehr die

**[34:31]** Länge zu ziehen jetzt sehen sie in der

**[34:33]** Mitte mal eine Modifikation wie es so

**[34:35]** ist wir geben Werte aus wir haben ja 2

**[34:38]** 22 33 und so weiter hintereinander

**[34:40]** geschrieben jetzt könnte es ja sein dass

**[34:42]** wir so eine antforderung haben ja mach

**[34:44]** mal die Ausgabe formatiert also nicht

**[34:46]** die Zahlen einfach hintereinander

**[34:47]** klatschen sondern nach einer Zahl kommen

**[34:50]** Komma und üblicherweise auch ein Space h

**[34:52]** nach deutscher Typographie nach dem

**[34:54]** Komma kommt also so ein Abstand ne das

**[34:56]** macht vielleicht nur begrenzt sind bei

**[34:57]** dem kleinen Display aber letzlich sind

**[34:59]** das jetzt hier auch einfache Beispiele

**[35:01]** und da sehen sie es gibt eine Ausgabe

**[35:03]** kommaspace also ein einfaches

**[35:05]** Unterprogramm was tatsächlich nur Komma

**[35:07]** und space macht ne hat man das schon mal

**[35:10]** vorbereitet also man kann das Programm

**[35:12]** wirklich dann auch zerlegen mehrere

**[35:14]** Unterprogramme ne manchmal will ich

**[35:16]** vielleicht Komma space machen manchmal

**[35:17]** nur Komma oder so dann nutze ich das

**[35:19]** oder nutze es nicht ne und die neue

**[35:21]** Ausgabe wird also so ähnlich sein wie

**[35:23]** die alte nur sie macht zwischendurch

**[35:25]** noch ein Call

**[35:30]** was allerdings auch passiert ist dass

**[35:32]** jetzt ein Call ins Unterprogramm

**[35:33]** passiert und im Unterprogramm wieder ein

**[35:35]** Call ne ist aber nicht weiter schlimm

**[35:39]** weil jedes Unterprogramm liest ja seine

**[35:41]** Werte vom Stack und springt selber auch

**[35:43]** an die richtige Stelle zurück also

**[35:45]** zwischendurch während der Abarbeitung

**[35:47]** sind dann zwei rücksprungadressen auf

**[35:49]** dem Stack ne natürlich muss erst das

**[35:51]** zuletzt unter das zuletzt aufgerufene

**[35:54]** Unterprogramm beendet werden ne dann das

**[35:56]** noch laufend Unterprogramm und dann

**[35:58]** wieder das Hauptprogramm ne aber das

**[36:00]** ergibt sich automatisch aufgrund dieser

**[36:02]** Struktur ne weil sie auf so ein Stapel

**[36:04]** eben was drauflegen eben von oben wieder

**[36:06]** runternehmen ne also meistens orientiert

**[36:09]** man den so von unten nach oben äh und

**[36:12]** damit gibt es da keine keine

**[36:14]** Verwechslungen kein Durcheinander oder

**[36:15]** so so er gibt sich allein aus der

**[36:18]** Programmlogik und dementsprechen also

**[36:21]** ich kopiere es jetzt nicht rein es wäre

**[36:22]** dieselbe Ausgabe nur mit kommaspace wir

**[36:24]** haben aber nachher in der Übung sowieso

**[36:25]** un ser ähnliches be Beispiel deswegen

**[36:27]** Speich ich jetzt kurz die Minute ne also

**[36:30]** was kann man da mitnehmen ein

**[36:31]** Unterprogramm können Sie aufrufen per

**[36:33]** call beenden mit Return ein

**[36:35]** Unterprogramm darf durchaus weiteres

**[36:37]** Unterprogramm aufrufen das auch wieder

**[36:39]** ne sogar rekursiv den Begriff fen wir

**[36:41]** gleich noch mal offiziell ein ne solange

**[36:44]** das alles rechtzeitig zu Ende geht

**[36:46]** rechtzeitig heißt hier also nicht auf

**[36:48]** die Zeit gemeint sondern das RAM darf

**[36:51]** nicht aufgebraucht

**[36:53]** werden

**[36:55]** okay jetzt mal ein etwas anderes

**[36:59]** Beispiel was jetzt aber noch mal dieses

**[37:01]** Arbeiten dieses Denken mit empler

**[37:03]** verdeutlicht ne auch beim letzten Mal

**[37:05]** hatte ich schon gesagt es gibt diesen

**[37:06]** compare Befehl und der erlaubt uns einen

**[37:08]** bedingten Sprung ist auch der

**[37:10]** wesentliche Befehl um einen bedingten

**[37:12]** Sprung

**[37:12]** vorzubereiten manchmal kann man in

**[37:14]** weglassen weil die Rechenoperation

**[37:16]** selbst auch Flex beeinflusst aber das

**[37:18]** ist schon fast wieder so ein profiblick

**[37:20]** deswegen erstmal sie sind die meisten

**[37:22]** glaube ich sind sempler Anfängerinnen ne

**[37:25]** wenn ich einen bedingten Sprung mache

**[37:26]** muss ich vorher irgendwas vergleichen

**[37:28]** und oft ist das so ein Vergleich auf

**[37:29]** null oder eins größer als das andere

**[37:32]** oder so damit wir jetzt hier mal so ein

**[37:34]** Beispiel etwas konkreter haben ne jetzt

**[37:37]** möchten wir ein Programm schreiben das

**[37:39]** wäre dann später so ein typisches

**[37:40]** Unterprogramm das gibt's auch als

**[37:42]** Funktion oder als Methode bei Java ein

**[37:45]** Programm schreiben was Kleinbuchstaben

**[37:47]** in Großbuchstaben verwandelt also es

**[37:49]** nimmt eine Zeichenkette die Zeichenkette

**[37:51]** besteht aus verschiedenen askzeichen

**[37:53]** dazu gehören auch Kleinbuchstaben und

**[37:55]** sollte es einen Kleinbuchstaben geben

**[37:57]** also können Kleinbuchstaben gehören aber

**[37:59]** sollte es einen geben dann werden diese

**[38:01]** Kleinbuchstaben in Großbuchstaben

**[38:03]** verwandelt dann und nur dann ne die

**[38:05]** anderen darf man natürlich nicht

**[38:06]** verändern das ergäbe irgendeinen Unsinn

**[38:10]** wenn wir das in Java machen würden und

**[38:12]** die Methode jetzt nicht kennen oder

**[38:14]** nicht nutzen wollen dann kriegen wir das

**[38:17]** natürlich auch selbst hin wir brauchen

**[38:19]** nur so eine Abfrage ne also if a kleiner

**[38:21]** g x kleiner GLE Z wobei A und Z jetzt

**[38:24]** wieder mit hochka ne also jetzt sich

**[38:26]** sind das die aski Werte von was das Paar

**[38:28]** 90 und so weiter sie merken also es ist

**[38:31]** ganz nett das so zu lassen dann muss man

**[38:33]** nicht immer in Zahlen denken das macht

**[38:34]** den Code durchaus etwas lesbarer gut ist

**[38:37]** es aber auch sie zu kennen auch ein

**[38:39]** Fehler zu suchen ne aber sowas gibt's

**[38:41]** eben Sampler nicht sie können nicht

**[38:42]** schreiben if x größer gleich kleiner

**[38:45]** gleich irgendwas wie gesagt Sie haben

**[38:47]** aber diesen compare Befehl was man jetzt

**[38:50]** hinkriegen muss allerdings gedanklich

**[38:52]** ich habe letztlich zwei Bedingungen die

**[38:54]** ich unverknüpfe die muss ich auch beide

**[38:56]** implementieren und das mit dem und muss

**[38:59]** ich irgendwie mit der Programmlogik

**[39:00]** hinkriegen ne aber die Struktur sehen

**[39:04]** Sie direkt auf der rechten Seite ne also

**[39:06]** ich kann natürlich z.B mein

**[39:08]** Hauptregister a vergleichen mit dem Wert

**[39:11]** vom kleinen a ne neh mal da jetzt ein

**[39:14]** Zeichen drin ich überlege ob ich daraus

**[39:15]** ein Großbuchstaben machen möchte ne also

**[39:18]** in dem Fall das Programm ist eben machen

**[39:20]** muss ne dann vergleicht es es mit A und

**[39:23]** schaut

**[39:24]** erstmal ist ist der Wert denn zu klein

**[39:27]** also ist er noch kleiner als das kleine

**[39:30]** a weil dann muss ich ja nichts

**[39:33]** machen D springt er also weiter nach

**[39:36]** vorne ins Programm das nennen wir dann

**[39:38]** no lower case im Sinne von kein klein

**[39:40]** buuchstabe ne da sehen sie dann kommt

**[39:42]** noch eine Abfrage a wird mit Z

**[39:44]** verglichen ne also mit dem numerischen

**[39:47]** Wert von Z um es noch einmal zu sagen

**[39:49]** und auch dann sagt er wieder wenn das

**[39:51]** aber nicht größer also Entschuldigung

**[39:53]** wenn es nicht kleiner gleich ist also

**[39:54]** wenn es größer ist ne dann springe ich

**[39:57]** auch wieder zum Fall no lower case ne

**[40:00]** der zweite Befehl also zweite

**[40:02]** comparebefehl wird auch nur ausgeführt

**[40:04]** wenn der erste sozusagen gut gegangen

**[40:06]** ist ne also ich schaue erst habe ich

**[40:09]** mindestens einen Wert der so groß ist

**[40:11]** wie das kleine a und danach habe ich

**[40:14]** mindestens einen Wert habe ich maximal

**[40:16]** einen Wert der so groß ist wie das

**[40:17]** kleine Z ja und dann kann was kommen was

**[40:21]** ich wirklich nur für Kleinbuchstaben

**[40:23]** mache und das ist das was Sie links

**[40:25]** unten sehen dann ziehe ich die 32 ab ne

**[40:29]** warum ziehe ich 32

**[40:32]** ab kommt etwas willkürlich fällt fast

**[40:35]** zum Himmel

**[40:38]** ja genau das die Differenz wiederhol das

**[40:42]** zwischen GROß a und Klein a im ask Code

**[40:44]** ist

**[40:45]** 32 die buchstabenelben Reihenfolge im

**[40:48]** ask Code codiert sind die kleinen und

**[40:49]** die großen gilt das für alle also auch

**[40:51]** für z ist das der Differenzwert also

**[40:54]** wenn sie von dem kleinen z 30 abziehen

**[40:57]** haben sie das große Z bezogen auf die

**[40:59]** Codenummer das muss man einmal wissen im

**[41:02]** Zweifel guckt man die askg Tabelle und

**[41:04]** zählt's ab oder rechnet es eben aus die

**[41:07]** sind ja so auf einer Zeile das heißt ich

**[41:09]** sehe das sofort 2 x 16

**[41:11]** 32 okay ich kann also 32 abziehen und in

**[41:15]** dem Fall wird das also direkt im

**[41:17]** videoram gemacht also D soll dann wieder

**[41:19]** mein Zeiger ins videoram sein ne und da

**[41:21]** sehen Sie ich hole einen Wert vom

**[41:23]** videoram Schau ah das ist ein

**[41:25]** Kleinbuchstabe und

**[41:27]** ersetze ihn durch ein Großbuchstaben das

**[41:30]** ist sozusagen die algorithmische Idee

**[41:31]** des Programms ne das shind also das was

**[41:34]** unten und was rechts schön sind zwei

**[41:35]** Fragmente das sind die wesentlichen

**[41:37]** Fragmente ne also was will ich damit vor

**[41:41]** allem zum Ausdruck bringen ne sie haben

**[41:44]** keine Funktion lowercease also müssen

**[41:46]** sie einmal selbst überlegen wie das geht

**[41:49]** uppercase in dem Fall und das geht eben

**[41:51]** durch Subtraktion von 32 okay und sie

**[41:54]** haben kein if mit irgend welchen

**[41:56]** längeren Termen aber das können sie eben

**[41:59]** zerlegen in zweimal das Gegenteil also

**[42:01]** einmal die ne wenn das eine nicht der

**[42:03]** Fall ist hau ab wenn das andere nicht

**[42:05]** der Fall ist hau ab das heißt aber was

**[42:08]** jetzt noch übrig bleibt dann ist beides

**[42:09]** der Fall ne und mit der Konstruktion

**[42:12]** können Sie also mit zwei comparebefehlen

**[42:14]** haben sie jetzt hier die Idee eines

**[42:16]** ifbefehls tatsächlich

**[42:19]** implementiert das Programm habe ich auch

**[42:21]** einmal vorbereitet habe ich auch auf der

**[42:23]** Folie ich glaube nicht aber ich habe es

**[42:25]** hier einmal geh 5 Sekunden dann kopiere

**[42:27]** ich es mal eben

**[42:29]** rein muss jetzt hier noch etwas mit

**[42:31]** verschiedenen Fenstern machen und die

**[42:34]** Zwischenablage so da ist der

**[42:37]** sempler ist der Mauszeiger und rein so

**[42:41]** das es hat so ein paar freizahen recht

**[42:43]** großzügiges einrücken auch deswegen

**[42:45]** wirkt es ein bisschen

**[42:47]** groß damit man es auch schön sehen kann

**[42:49]** wird am Anfang ein Test String erstmal

**[42:52]** ins Video geschrieben das heiß die

**[42:54]** Hälfte des Programms schreibt nur diesen

**[42:56]** Test String aber da konn ich das wieder

**[42:57]** verwenden was sowieso das

**[42:58]** Beispielprogramm macht wenn Sie den neu

**[43:01]** starten diesen übungsusempler und W sie

**[43:03]** jetzt wundern was warum ist das so groß

**[43:05]** ne da sehen sie ganz unten bei hello ne

**[43:08]** Text Charts kommen verschiedene

**[43:09]** askzeichen die ganz gut zum Testen sind

**[43:12]** ne

**[43:13]** und das Hauptprogramm läuft jetzt hier

**[43:16]** über diese Schleife Loop wo dann

**[43:17]** letztlich verglichen wird ne mit dem

**[43:20]** großen a und im kleinen

**[43:21]** a wir starten es einmal also seht wir

**[43:24]** weiter oben ich muss jetzt wieder

**[43:25]** scrollen

**[43:26]** also da sehen sie den compare mit dem

**[43:28]** kleinen a und dem großen a und dann

**[43:29]** springt er zu lower case ne also hier

**[43:32]** ist z.B nicht großen a sondern klein a

**[43:34]** klein Z war ein Versprecher und hier im

**[43:38]** Kommentar sehen sie aus aus klein mach

**[43:39]** groß nem ich 32 abziehe ne und dann geht

**[43:42]** er einmal durch bis er das ganze

**[43:44]** videoram verarbeitet hat okay das können

**[43:48]** wir mal starten das Programm braucht

**[43:50]** jetzt so ein bisschen also erstmal wird

**[43:53]** ein Test String ins videoram kopiert

**[43:56]** sehen sie auch oben rechts im Output und

**[43:58]** dann beginnt sozusagen das eigentliche

**[44:00]** Programm jetzt geht er Zeichen für

**[44:02]** Zeichen durch schreibt das in a macht

**[44:04]** sein Vergleich immer wenn es ein

**[44:06]** Kleinbuchstabe ist ne dann

**[44:10]** ändert er

**[44:12]** das jetzt können wir mal also hat gut

**[44:15]** funktioniert offenbar die anderen

**[44:16]** Zeichen hat er nicht angefasst jetzt

**[44:19]** können wir das mal kurz simulieren

**[44:20]** nehmen wir mal an wir wären jetzt ein

**[44:23]** nicht so guter Programmierer aber bei

**[44:25]** zwischen Ergebnissen passiert das ja

**[44:26]** auch dem

**[44:28]** besten und hätten das hier vergessen ne

**[44:31]** wir hätten nur geguckt ist das größer

**[44:32]** gleich a aber vergessen dass es ja noch

**[44:34]** mehr askzeichen gibt die noch nach dem

**[44:37]** kleinen Z

**[44:38]** kommen jetzt kann ich das noch mal

**[44:41]** ausführen jetzt sozusagen reverse

**[44:43]** engineert Zwischenergebnis die man so

**[44:45]** haben kann also erstmal sind sie noch

**[44:47]** keinen Unterschied wird erstmal nur der

**[44:48]** Test String kopiert ne jetzt geht's los

**[44:52]** am Anfang klappt es auch noch genauso

**[44:54]** gut ne biser mal ein zeich findet Komma

**[44:56]** gehört nicht dazu ne auch das

**[44:59]** gleicheitzeichen sehen wir gleich lässt

**[45:00]** da stehen aber das hoch hoch 2 das war

**[45:02]** so ein Kandidat Z auch das einzige was

**[45:04]** sich hier verändert hat also alle

**[45:05]** anderen Zeichen haben offenbar eine

**[45:07]** cotnummer kleiner als das kleine a ne

**[45:11]** aber dieses hoch 2 das steht im aski

**[45:14]** Code relativ weit hinten also kommt erst

**[45:17]** nach den kleinen Buchstaben das hat er

**[45:19]** dadurch

**[45:21]** verunstaltet natürlich so ein bisschen

**[45:23]** fies weil viele viele testing haben

**[45:26]** wahrscheinlich gar keine so

**[45:28]** solche Zeichen mit so großer codnummer

**[45:30]** und da bemerkt man das vielleicht nicht

**[45:32]** ne aber ein typisches Beispiel auch

**[45:34]** Software hatte immer wieder Fehler ne

**[45:37]** dann war der Testcase nicht ausreichend

**[45:39]** wie habe ich das gerade geschafft aber

**[45:40]** schon wieder weg gut noch deutlicher

**[45:43]** wird's wenn ich jetzt

**[45:44]** den zweiten compirbefehl auch noch

**[45:46]** wegmache jetzt wirde er also stumpf aus

**[45:49]** Kleinbuchstaben Großbuchstaben machen

**[45:52]** ohne zu gucken ob es überhaupt

**[45:54]** Kleinbuchstaben sind ne und das geht

**[45:56]** dann natürlich bei allen anderen Zeichen

**[45:58]** schief ich habe heute echt Glück hiermer

**[46:00]** was zu erwischen so also erst wie gesagt

**[46:02]** das Programm

**[46:04]** startet und jetzt merken sie z.B da ist

**[46:07]** eine vi entstanden weil das große t hat

**[46:10]** er auch noch versucht größer zu machen

**[46:11]** das geht nicht das große C wird zum HH

**[46:14]** ne und der Text ist jetzt fast unlesbar

**[46:17]** ne weil nur noch die Kleinbuchstaben

**[46:19]** haben überlebt als Großbuchstaben und

**[46:21]** alles andere wurde zerstört bei Space

**[46:24]** ist es noch mal halbwegs gut gegangen

**[46:25]** weil auf nicht druckbares Zeichen

**[46:27]** entstanden ist was dann doch wieder zum

**[46:28]** space wird ne also das wäre vielleicht

**[46:31]** so ein Zwischenergebnis wenn Sie das

**[46:32]** Programm so nach und nach entwickeln

**[46:34]** jetzt merkt man okay die eigentliche

**[46:36]** Tätigkeit macht es jetzt muss ich noch

**[46:38]** ein compir machen damit es nicht zu viel

**[46:40]** Macht ne damit es die anderen Zeichen

**[46:42]** auch in Ruhe lässt ne aber das hatten

**[46:44]** wir in der Vorversion ich mE mal

**[46:46]** rückgängig rückgängig so genau weil

**[46:48]** diese vier Zeilen hatte ich jetzt gerade

**[46:50]** entfernt ne die einfach diesen Vergleich

**[46:52]** machen mit dem kleinen und dem großen

**[46:54]** a

**[46:59]** okay so nach und nach kriegt man Spaß an

**[47:01]** Sampler ne wenn man erstmal die

**[47:03]** Teilfunktion verstanden hat also ich

**[47:05]** will sie do gar nicht ärgern als ich

**[47:07]** weiß ein Teil hat do Spaß ein größerer

**[47:09]** Teil tut sich sehr schwer das wissen wir

**[47:12]** ich versuche nur so ein bisschen auch da

**[47:14]** wieder Werbung zu machen gucken sich

**[47:16]** Beispiele an und dann auch wirklich

**[47:17]** solche Details also fragen sich dann

**[47:20]** warum gibt's hier zwei compairbefehle ne

**[47:22]** und wenn man dann diese diese einzelnen

**[47:24]** Bausteine mal durchdacht hat dann ist so

**[47:27]** eine assemler Aufgabe plötzlich auch

**[47:29]** Kinder leicht also meine ich fast

**[47:30]** wörtlich weil assembller kann ja nichts

**[47:33]** das ist ja also Fluch und Segen

**[47:35]** gleichzeitig es gibt ja nur wenige

**[47:36]** Befehle man braucht noch so ein paar

**[47:38]** Ideen ne um sie sinnvoll einzusetzen ne

**[47:41]** und äh dann kann man damit auch alles

**[47:43]** machen und wir machen natürlich jetzt in

**[47:45]** der Übung oder auch in der Klausur jetzt

**[47:47]** keine riesengroßen Sachen ne aber das

**[47:49]** was der übungsempler gerade so hergibt

**[47:51]** mit vier fünf Befehlen solche

**[47:52]** Konstruktion sollen sie eben bitte

**[47:54]** verstehen ne damit Sie auch später

**[47:56]** verstehen was im Computer passiert ne

**[47:58]** also wo die Maschinensprache entsteht

**[48:00]** und so

**[48:02]** weiter okay dann zurück zur Folie also

**[48:04]** das war dieses Programm uppercase ne

**[48:07]** letztes

**[48:09]** Übungsbeispiel heute haben s noch Übung

**[48:10]** wo sie eigene Programme vorstellen das W

**[48:14]** jetzt hier so ein bisschen größer man

**[48:15]** könnte sich fast vorstellen ist so eine

**[48:16]** Vorstufe von so einem Spiel allerdings

**[48:19]** auf einem Display was nur eine Dimension

**[48:21]** hat kann ich mir nicht so viele nette

**[48:24]** Spiele vorstellen aber wenn ich so an

**[48:26]** die 70er 80er zurückdenke also gut 70er

**[48:29]** ich geboren worden aber so wenn ich an

**[48:31]** die allerersten Computerspiele die

**[48:33]** hatten tatsächlich manchmal sowas wie

**[48:35]** eigentlich nur eine Zeile wo sich

**[48:37]** irgendwas bewegt hat ne man war dann

**[48:39]** einfach froh sowas zu haben weil vorher

**[48:41]** gab es nur Holzspielzeug oder keine

**[48:43]** Ahnung es war dann wenigstens digital

**[48:46]** aber jetzt wie ist kein fertiges Spiel

**[48:48]** es soll nur so eine Idee so eine Art

**[48:49]** Endlosschleife eines Raumes wo irgendwas

**[48:51]** passiert wie so eine Art physic Engine

**[48:53]** jetzt hier super einfach und zwar sehen

**[48:56]** Sie oben rechts ist das das Display

**[48:58]** wieder also das videorahmen und da soll

**[49:00]** sich so ein Stern bewegen und der bewegt

**[49:03]** sich einf von links nach rechts und bei

**[49:04]** den Wänden prilt er ab zwei Wände sind

**[49:07]** jetzt hier auch schon reingeschrieben

**[49:08]** ganz links und ganz rechts das sind

**[49:09]** diese pipesymbole also diese senkrechten

**[49:12]** Striche und dann breit er immer von Wand

**[49:14]** zu Wand ab ne damit irgendwas spannendes

**[49:17]** passiert wenn er eine Zahl trifft wird

**[49:19]** die inkrementiert ne und dann noch als

**[49:22]** weitere Funktion was so schon einfach

**[49:23]** ist wenn er so ein Hasch trifft das soll

**[49:25]** wie so eine dünne Wand behandelt werden

**[49:28]** dann brallt er auch ab aber die Wand ist

**[49:30]** dann weg ne also die zerstört das heißt

**[49:32]** der wird dann nur einmal abprallen wenn

**[49:34]** er dann noch mal zurückkommen sollte ist

**[49:36]** die Wand weg und er geht einfach drüber

**[49:38]** ansonsten ist ein schönes Programm per

**[49:40]** Endlosschleife was jetzt irgendwas

**[49:41]** visualisiert jetzt müssen wir noch

**[49:43]** überlegen okay abbrallen das kriegen wir

**[49:45]** hin er hat eine Bewegungsrichtung kann

**[49:47]** z.B sein + 1 so als als

**[49:50]** aufzuadidierender sumant wenn er die

**[49:53]** Richtung ändert machen wir aus dies +1 1

**[49:55]** ne oder wir machen es per If Abfrage die

**[49:58]** gibt's nicht okay dann machen wir es mit

**[49:59]** ein compare ne also das kriegen wir hin

**[50:01]** das haben wir eben schon gesehen ne

**[50:04]** dieses hochzählen okay das nach der

**[50:06]** neuen soll wieder die Null kommen

**[50:09]** das ist so ein gewisses Problem ne weil

**[50:11]** wir haben jetzt kein moduloaerator im

**[50:13]** engeren Sinne assempler also manche

**[50:15]** haben das auch aber wir jetzt erstmal

**[50:17]** nicht aber wir können addieren wir

**[50:19]** können natürlich auch so eine askziiffer

**[50:21]** was addieren und gucken ah ist die eins

**[50:24]** zu groß geworden da müssen wir einmal

**[50:26]** die 0 Tabelle schauen was kommt denn

**[50:28]** nach der Null ne das weiß wahrscheinlich

**[50:30]** niemand auswendig oder sagen vielleicht

**[50:32]** nur drei oder vier von 100 ne kann ich

**[50:34]** aber verraten sehen sie auch rechts im

**[50:36]** Programm nach der Null kommt der

**[50:38]** Doppelpunkt das heißt ich brauche so

**[50:40]** eine Abfrage wenn sich nach dem

**[50:41]** inkrementieren eines einer Ziffer ein

**[50:44]** Doppelpunkt ereignet hat ne dann macht

**[50:46]** daraus bitte wieder die Null ah jetzt

**[50:48]** merke ich auch vorer ich hat ein

**[50:49]** Versprecher ist ja von 0 bis 9 also nach

**[50:51]** der neun kommt der Doppelpunkt weil nach

**[50:54]** ull kommt ein ne aber also wenn sich

**[50:56]** nach wenn sich ein Doppelpunkt ereignet

**[50:58]** hat ne dann musst du aus 9 + 1 wieder

**[51:01]** die Null machen ne okay aber das können

**[51:03]** wir auch wieder leicht programmieren wir

**[51:04]** können ja einfach auf Doppelpunkt

**[51:05]** vergleichen das sehen sie auch da

**[51:07]** compare a Doppelpunkt ne ist ein

**[51:10]** bisschen simpel aber jaempler Programme

**[51:13]** sind ja nie so ganz schön wie ich schon

**[51:14]** mal eingeräumt habe ne okay das

**[51:16]** Spielfeld wird einfach per mvebefehl in

**[51:18]** den Speicher geschrieben und dann

**[51:20]** brauche ich nur so meine spielogik oder

**[51:23]** meine

**[51:24]** simulationslogik um das ganze zu starten

**[51:27]** so ein nettes Programm wo wir gleich mal

**[51:28]** so ein furchtbaren Unfall produzieren

**[51:31]** können also schon mal hier Trigger

**[51:33]** warning gleich gibt's Programme die sich

**[51:35]** selbst zerstören aber erstmal wollen wir

**[51:37]** es schön

**[51:38]** sehen ich markiere also ich kopier das

**[51:41]** gerade was sie nicht sehen und geh jetzt

**[51:44]** in übungsassemler und kopier es dort

**[51:47]** rein so wieder etwas längeres Programm

**[51:51]** gehe ich jetzt aber nicht Zeile für

**[51:52]** Zeile durch sie bekommen es natürlich

**[51:54]** zur Verfügung gestellt und können dann

**[51:56]** selber mal analysieren am Anfang wird

**[51:58]** das Spielfeld geschrieben an

**[51:59]** irgendwelche Positionen das kann man

**[52:01]** sich ganz gut vorstellen so jetzt direkt

**[52:03]** mal Reset und run es läuft doch ein

**[52:05]** bisschen so es ist gestartet jetzt sehen

**[52:08]** sie das Spielfeld ist da und der Stern

**[52:10]** wandert ne das hat er schon aus der fünf

**[52:13]** eine Sechs gemacht aus der zwei macht er

**[52:14]** jetzt eine drei springt dann drüber aus

**[52:17]** der acht macht er eine neun jetzt trifft

**[52:19]** er das Hash dann zerstört er das Hash

**[52:21]** und breilt ab also er geht

**[52:24]** zurück aus 3 macht 4 kN man sogar fast

**[52:29]** so eine Knobelaufgabe machen dass man

**[52:30]** die häsches so platziert dass dann am

**[52:32]** Ende so 1 2 3 steht oder so das könnte

**[52:35]** eventuell nicht trivial sein hab nicht

**[52:37]** zu lange drüber nachgedacht aber da

**[52:39]** könnte man aus dem Simulator fast so

**[52:41]** eine gewisse Matte Knobelaufgabe machen

**[52:43]** genau jetzt können wir gleich noch mal

**[52:44]** den Fall sehen dass er nach der neuen

**[52:48]** kommt dann die

**[52:50]** die Null wieder ne da das ein bisschen

**[52:53]** dauert breche ich es mal ab wir

**[52:54]** lassenich gich noch mal laufen

**[52:58]** aber damit sie das mal krieg ich hier

**[53:02]** kein Stopp hin weil mein Mauser sich

**[53:03]** komisch bewegt doch jetzt ist gelungen

**[53:06]** so auch hier haben wir jetzt wieder mal

**[53:08]** das Programm ist ja sozusagen perfekt

**[53:10]** also zumindestens läuft es erstmal

**[53:12]** gut jetzt haben wir hier z. ganz links

**[53:15]** und ganz rechts diese dicken Wände ne

**[53:17]** also nach Programmlogik die dicken Wände

**[53:19]** wo es immer abbrallt die aber auch da

**[53:21]** bleiben jetzt können wir uns mal

**[53:22]** vorstellen jetzt macht jemanden und

**[53:25]** vergisst die zweite Wand einzuziehen das

**[53:29]** wäre diese

**[53:30]** hier ich kann das ja mal auskomentieren

**[53:34]** ne wo ist jetzt hier Semikolon auf der

**[53:36]** Tastatur ist da so der Befehl ist jetzt

**[53:39]** weg also ich simuliere sozusagen wieder

**[53:41]** ein Denkfehler oder ein Zwischenstand wo

**[53:43]** der Programmierer noch nicht an

**[53:45]** irgendwas gedacht hat es läuft trotzdem

**[53:48]** noch ein bisschen deswegen füre ich es

**[53:49]** mal aus

**[53:51]** so unser Programm

**[53:54]** läuft jetzt fehlt rechts die Wand wer

**[53:57]** traut sich denn eine Prognose was gleich

**[53:59]** passiert ja ach so war das eine Meldung

**[54:03]** ne jetzt haben ein bisschen sehr wenig

**[54:05]** Zeit aber sie merken der ist wieder

**[54:07]** zurückgekommen also er ist auch so

**[54:09]** abgebrallt hat jemand eine Idee warum

**[54:12]** warum ist der Stern hier trotzdem

**[54:15]** zurückgekommen ich kann schon mal sagen

**[54:16]** ich habe keine Fehlerbehandlungsroutine

**[54:18]** also sie sehen das Programm jetzt nicht

**[54:20]** in voller Länge aber ich kann verraten

**[54:22]** ein bisschen runter scrollen kann ich ne

**[54:24]** ich kann ich nicht aber dann sie die

**[54:25]** Ausgabe leider nicht ne aber ich kann

**[54:27]** verraten die macht wirklich nichts

**[54:28]** anderes als inkrementieren bis zum PIP

**[54:30]** laaufen und dekrementieren bis zu

**[54:32]** pipelaufen und zurück ne warum stürzt

**[54:35]** dieses Programm nicht ab bzw warum

**[54:37]** funktioniert es überhaupt warum sehen

**[54:39]** wir diesen Stern immer wieder

**[54:45]** zurückkommen obwohl ich diese pipe

**[54:47]** gelöscht habe sie können auch ein

**[54:48]** bisschen spekulieren sie müssen das ja

**[54:50]** nicht unbedingt wissen aber jetzt müssen

**[54:51]** s so ein bisschen reverse engineieren

**[54:53]** also im Kopf überlegen ich habe ganz

**[54:55]** schlimmen Fehler der ist hier aber

**[54:57]** gerade noch mal gut

**[55:00]** gegangen der Stern ist weg ist er wieder

**[55:04]** da oder ich habe jetzt nicht hingeguckt

**[55:06]** also aber eine gute Beobachtung also er

**[55:08]** ist kurz weg und kommt zurück das bringt

**[55:10]** ihn auch der Lösung näher bei diesem

**[55:13]** Programm ist es sozusagen gerade noch

**[55:15]** mal gut gegangen wir haben nur eine

**[55:17]** kleine Katastrophe die ist eigentlich

**[55:19]** schon schlimm genug aber das Programm

**[55:21]** läuft erstmal so nur der Stern

**[55:22]** verschwindet rechts so ein bisschen so

**[55:25]** als ob diese Barriere etwas später käme

**[55:28]** kann das jemand erklären

**[55:32]** ja also genau das sein Vorschlag war der

**[55:36]** arbeitssprecher ist zu Ende ja das ist

**[55:38]** der Fall also das letzte Beit vom

**[55:40]** videorah ist ja 255 ne das heißt wenn

**[55:44]** wir dort inkrementieren welchen Wert

**[55:45]** haben wir

**[55:46]** dann

**[55:48]** ja ja aber 256 gibt's nicht also null

**[55:51]** genau das heißt er läuft also recht aus

**[55:55]** dem Videospeicher raus und beginnt seine

**[55:58]** weitere Reise zu Beginn des RAMs am Beit

**[56:01]** Null was steht denn normalerweise oder

**[56:04]** nicht normalerweise also was stand denn

**[56:06]** da bis er zum ersten Mal durchgelaufen

**[56:08]** ist an dem Wert also an Beiz 0 1 und 2

**[56:13]** also links oben im rammen auf dieser

**[56:14]** grafischen Darstellung was befindet sich

**[56:17]** denn dort ja

**[56:19]** der undfehl dass er

**[56:23]** dieses

**[56:25]** ze ah jetzt haben sie mir die zweite

**[56:28]** Frage auch schon beantwortet ich stellen

**[56:29]** wollte ja der programmkod das wollten

**[56:31]** sie sagen da die und da ist auch die

**[56:34]** Wand gewesen genau aber erstmal hier

**[56:35]** sind zwei Sachen jetzt wichtig also er

**[56:37]** rennt über das Ende des Video speeichers

**[56:39]** rüber es geschieht ein Überlauf er macht

**[56:42]** mit der Adresse Null weiter und dann

**[56:44]** löscht er auch wirklich diese Zeichen an

**[56:46]** der Adresse Null nur eben er behandelt

**[56:49]** sie wie Zeichen tatsächlich stehen dort

**[56:50]** obcodes also Maschinensprache ne da renn

**[56:54]** einfach drüber er zerstört das Programm

**[56:57]** zerstört sich

**[56:58]** selbst komischerweise ist aber nicht

**[57:00]** abgestürzt weil hier gab's so einen

**[57:02]** kleinen Glücksfall was sie danach sagten

**[57:04]** einer dieser Befehle am Anfang des RAMs

**[57:07]** ist ja ich schreib diese Trennzeichen

**[57:09]** ins RAM ne das kommt relativ früh das

**[57:12]** war hier das Glück das heißt er rennt

**[57:14]** immer raus ne sehen sie auch wenn Sie

**[57:17]** genau gucken gleich

**[57:19]** äh jetzt sieht man schon das sieht man

**[57:21]** nur beim ersten Start ne so richtig wo

**[57:23]** er dann da durchgeht ne aber er hat da

**[57:25]** ganz viel schon genullt am Anfang vom

**[57:27]** RAM und irgendwann kommt dieses Zeichen

**[57:30]** 124 das war mal der Parameter vom

**[57:33]** mvebefehl der diese 124 das müsste dann

**[57:36]** das pipe sein wenn ich das nicht

**[57:37]** verwechsle ne ist das so h kommt das ein

**[57:40]** bisschen groß vor aber müsste jetzt

**[57:41]** eigentlich so sein sonst wä alles andere

**[57:43]** ist ja gelöscht ne also vielleicht

**[57:44]** kannst einer kurz verifizieren auf 124

**[57:46]** wirklich ask pipe ist dann wäre meine

**[57:49]** Analyse mit Ihnen zusammen jetzt gerade

**[57:51]** gold richtig das hat alles gelöscht dann

**[57:54]** zu zufällig sozusagen 124 gefunden

**[57:56]** prallt wieder ab und geht zurück die CPU

**[58:00]** weiß ja nichts von videoram oder sonst

**[58:02]** wie die führt stumpf Befehler aus ne

**[58:04]** zerstört hier das Programm ne das stürzt

**[58:08]** aber deswegen nicht ab weil dieser Teil

**[58:10]** des Programms das ist ja das was im

**[58:11]** Quellcode auch ganz oben steht der wird

**[58:14]** nur am Anfang ausgeführt und danach

**[58:15]** beginnt diese Endlosschleife ne das

**[58:18]** Programm hat nur den Teil zerstört der

**[58:20]** nicht zu dieser Endlosschleife gehört ne

**[58:23]** das ist jetzt also hier glücklicher

**[58:25]** Zufall das kann man aber Realität so

**[58:27]** machen also ein Programm kann loslegen

**[58:28]** und merken also der Programmierer merkt

**[58:30]** das natürlich bei bei der Erstellung den

**[58:33]** Anfang den ich mal hatte den brauche ich

**[58:34]** gar nicht mehr dann kann ich das jetzt

**[58:36]** für Datenspeicherung verwenden und

**[58:37]** überschreib mich ne also das ist eine

**[58:40]** Art Programmierstil da da kriegt man

**[58:42]** Pickel wenn man sich das vorstellt das

**[58:43]** macht man keiner Hochsprache oder so

**[58:45]** aber sagen wir mal als Computerprogramme

**[58:48]** geschrieben worden sind z.B so für für

**[58:50]** Raumschiffe so apollomission oder

**[58:52]** ähnlichen da hat man sehr wenig hat sehr

**[58:55]** viel auch Maschinensprache und C gemacht

**[58:56]** später ich glaub Anfang wirklich nur

**[58:58]** Maschinensprache will nichts falsches

**[58:59]** sagen und da waren solche Überlegungen

**[59:02]** auch Gold richtig hat man Programmteil

**[59:04]** in ins RAM geladen und dann vielleicht

**[59:06]** do später zerstört ne weil man nicht

**[59:08]** mehr brauchte oder konnten ih

**[59:09]** wiederholen oder so das sehen Sie jetzt

**[59:11]** hier in dem Beispiel aber aus Versehen

**[59:12]** ne also ist noch gut gegangen ein

**[59:15]** Programm hat sich teilweise selbst

**[59:16]** zerstört aber der selbstzerstörte

**[59:18]** Bereich wird von der CPU nicht

**[59:20]** ausgeführt ne die endlossschleife war

**[59:23]** sozusagen sicher vor dieser Zerstörung

**[59:26]** jetzt können wir das aber einmal wir

**[59:28]** wollen ja mal die Katastrophe sehen so

**[59:30]** wie könnte man das

**[59:33]** machen genau das hat er hier gerettet

**[59:36]** hier war ja noch das spielfeldzeichen da

**[59:38]** das hat also quasi im im ausführbaren

**[59:42]** Code gefunden jetzt nehme ich die Zeile

**[59:44]** auch

**[59:45]** weg wenn ich jetzt wieder Semikolon

**[59:48]** finde

**[59:49]** da jetzt befindet sich also überhaupt

**[59:52]** kein äh pipe mehr im RAM weder im

**[59:55]** videoram noch woanders und dann läuft er

**[59:58]** jetzt auch gleich über sich drüber das

**[01:00:00]** heißt dass die Maschinensprache müsste

**[01:00:02]** dann ein Teil

**[01:00:04]** zerstören indem sie selber ausführt also

**[01:00:08]** Befehle ausführt den nächsten Befehl

**[01:00:10]** sucht ne das so ein typischer

**[01:00:12]** Programmierfehler beim assempler sie

**[01:00:13]** starten irgendwas da kommt meistens n so

**[01:00:15]** Meldung corord Dump da wssen sie

**[01:00:17]** abgestürzt die bekommen dann ein Dump

**[01:00:19]** also vom speicherinhalten könnt den

**[01:00:21]** analysieren das ist das was so reale

**[01:00:23]** Sampler programmiert machen müssen wir

**[01:00:25]** können ja wenigstens schön

**[01:00:27]** zugucken so also einmal hat das abrallen

**[01:00:30]** noch ah das hat ich jetzt gar nicht

**[01:00:32]** bedacht aber warum nicht dann ist der

**[01:00:34]** sie merken also er ist einmal abgebrallt

**[01:00:36]** am am Hash Symbol und jetzt läuft der

**[01:00:39]** rückwärts durchs

**[01:00:41]** RAM das heißt das Programm wird jetzt

**[01:00:43]** nicht an bit Null zuerst zerstört sonst

**[01:00:45]** wird von hinten zerstört ne wir sehen

**[01:00:47]** jetzt Moment instruction wo ist das der

**[01:00:50]** in D ist das drin er ist jetzt Moment

**[01:00:51]** bei 215 214 ne

**[01:00:58]** jetzt ist er schon bei 206 mal gucken

**[01:01:00]** wann er den Rest vom Programm sie sehen

**[01:01:02]** am Ende vom Programm ist ja 31 21 das

**[01:01:05]** brauchen wir auch so offen be der

**[01:01:07]** Rücksprung irgendwann wirer diese 21 die

**[01:01:10]** 31 zerstört haben gucken Sie mal hin wir

**[01:01:12]** wissen nicht genau was er dann in dem

**[01:01:14]** Moment

**[01:01:14]** ausführt aber das wird jetzt gleich

**[01:01:17]** passieren weil der rückwärts durchs RAM

**[01:01:18]** läuft wenn ich jetzt keinen Denkfehler

**[01:01:20]** habe ich wollte es eigentlich vorwärts

**[01:01:22]** zerstören aber jetzt wollte ich das

**[01:01:24]** nicht noch mal abbrechen es läuft

**[01:01:26]** erstaunlich lange 174 173 g das RAM ist

**[01:01:30]** ja quasi groß al sie sehen also er sucht

**[01:01:35]** jetzt weiter das Video RAM links

**[01:01:36]** schreibt da fleißig Nullen hin am Anfang

**[01:01:38]** sind aber eh Nullen drin das ist also

**[01:01:40]** nicht so

**[01:01:42]** schlimm müss das nicht schon erreicht

**[01:01:45]** haben offenbar noch nicht oder ich habe

**[01:01:49]** gerade irgende ander Denkfehler sie

**[01:01:50]** können gerne

**[01:01:52]** mitdenken ich kann es jetzt leider in

**[01:01:54]** der Sicht ach vielleicht soll ich mal

**[01:01:55]** runterollen D kann man besser abschätzen

**[01:01:57]** wie weit das schon

**[01:01:59]** ist ach hier sieht man ja weil die 42

**[01:02:02]** immer schreibt danke Ja also er muss

**[01:02:04]** noch so zwei Zeilen

**[01:02:05]** machen will sie jetzt nicht so in Angst

**[01:02:08]** Strecken versetzen aber stellen sich mal

**[01:02:09]** vor so ein Programmfehler steuert ihre

**[01:02:11]** Rakete gerade auf dem Weg zum Maß das

**[01:02:13]** wird ih jetzt klar okay in wenigen

**[01:02:15]** Minuten überschreibt ein Programm sich

**[01:02:17]** selbst okay zum Glück steuert es nur die

**[01:02:20]** zweite Luke nicht die erste oder so so

**[01:02:23]** jetzt die 42 nähert sich gerade weiter

**[01:02:27]** jetzt ist sie sozusagen am Beginn des

**[01:02:29]** freien Ramms nach der Maschinensprache

**[01:02:32]** und gleich geschieht das Ungeheure ne

**[01:02:35]** also weil er findet kein Pipe und jetzt

**[01:02:37]** fängt er an das Programm zu

**[01:02:39]** zerstören und jetzt hat das verändert

**[01:02:41]** aber scheint stabil zu sein ah okay das

**[01:02:43]** ist auch interessant ne also sie merken

**[01:02:46]** hier wurde die 42 reingeschrieben der

**[01:02:48]** Rücksprung hat nicht mehr geklappt der

**[01:02:50]** ging jetzt irgendwo anders hin hat aber

**[01:02:53]** jetzt dazu geführt dass jetzt eine

**[01:02:55]** Endlosschleife erzielt wurde die nicht

**[01:02:58]** mehr dekrementiert also dieser

**[01:02:59]** dekrementbefehl wird nicht mehr

**[01:03:01]** angesprungen das heißt jetzt läuft alles

**[01:03:03]** endlos und es ändert sich nichts mehr

**[01:03:05]** das war jetzt so wenn Sie so wollen wie

**[01:03:07]** so ein zufälliges Ergebnis also ist

**[01:03:09]** natürlich alles deterministisch aber wir

**[01:03:10]** wussten es vorher nicht so genau es

**[01:03:12]** hätte jetzt passieren können

**[01:03:13]** überschreibt einen Opcode mit einem Wert

**[01:03:15]** den es nicht gibt dann würde die CPU

**[01:03:17]** stehen bleiben und sagen illegaler

**[01:03:19]** Maschinenbefehl die gesamte Maschine

**[01:03:21]** wird angehalten das passiert Licher Form

**[01:03:24]** realen Computern zum Glück sehr selten

**[01:03:26]** ne oder halt ne wie es in diesem Fall

**[01:03:30]** das Programm wird modifiziert auf

**[01:03:32]** irgendeine nicht vorher wirklich direkt

**[01:03:35]** vorhersehbare Art und Weise in diesem

**[01:03:38]** Fall entsteht eine

**[01:03:39]** Endlosschleife die allerdings nichts

**[01:03:41]** mehr ändert ne jetzt haben wir also

**[01:03:43]** einen stabilen Zustand und eine harmlose

**[01:03:46]** inzwischen harmlose endloschleifen

**[01:03:48]** entstanden das Programm wurde ganz

**[01:03:50]** gering nur modifiziert und das letzte

**[01:03:52]** bite wurde jetzt verfälscht sozusagen

**[01:03:54]** sagen das hat jetzt

**[01:03:57]** ausgereicht jetzt kriegen sie vielleicht

**[01:03:59]** so eine Ahnung ein sehr schönes

**[01:04:00]** Lehrbeispiel was jetzt zufällig

**[01:04:02]** entstanden ist ne wenn sie jetzt reale

**[01:04:05]** Sampler programmieren jetzt nicht so ein

**[01:04:06]** tollen Simulator haben wo sie alles

**[01:04:08]** sehen können dann führen Sie irgendwas

**[01:04:10]** aus und merken jetzt läuft ja endlos

**[01:04:12]** warum denn das ne und dann müssen s das

**[01:04:14]** erstmal rekonstruieren ne dass er über

**[01:04:17]** ein Speicherbereich gerannt ist dass er

**[01:04:18]** sich selbst modifiziert hat dass diese

**[01:04:20]** Modifikation dazu geführt hat dass er

**[01:04:22]** endlos läuft ne

**[01:04:25]** das ist einiges an Arbeit ne und da

**[01:04:28]** beneide ich Templer Programmierer gerade

**[01:04:30]** für so kleine einfache Systeme wirklich

**[01:04:32]** nicht ne ich würde sowas eigentlich

**[01:04:33]** immer nur über Simulatoren oder

**[01:04:36]** Emulatoren machen wollen aber natürlich

**[01:04:38]** benutzen die auch möglichst viele Tools

**[01:04:39]** um sich die Arbeit zu erleichtern ne das

**[01:04:42]** war damals bei den apollom Mission 60er

**[01:04:44]** Jahre und so noch etwas anders also sie

**[01:04:48]** wissen ja also Anfang der 60er hat man

**[01:04:50]** versprochen wir fliegen zum Mond und

**[01:04:52]** Ende der 60er ist ist man dann auf dem

**[01:04:54]** Mond gelandet wobei so ca 20% von ihnen

**[01:04:57]** wahrscheinlich glauben die Mondlandung

**[01:04:58]** wurde in Hollywood gedreht aber das

**[01:05:01]** würde ich bestreiten aber es ist ein

**[01:05:02]** anderes Thema ja okay dieses Programm

**[01:05:05]** hat sich also teilweise jetzt zerstört

**[01:05:08]** dadurch eine Endlosschleife provoziert

**[01:05:10]** die aber dann stabil läuft

**[01:05:14]** ne

**[01:05:17]** gut zum Abschluss für heute noch ne wie

**[01:05:20]** gesagt heute haben wir jetzt noch so ein

**[01:05:21]** kleinigkeitenthema ne also das war jetzt

**[01:05:24]** hier noch der Rest so sempler und

**[01:05:26]** Unterprogrammen ein kleines Konzept

**[01:05:28]** müssten sie noch bitte erlernen und das

**[01:05:31]** die sogenannte umgekehrte polnische

**[01:05:34]** Notation ne die brauchen wir immer

**[01:05:36]** wieder mal die passt jetzt thematisch

**[01:05:38]** irgendwo so richtig rein außer hier weil

**[01:05:40]** auch Stacks damit beteiligt sind

**[01:05:43]** deswegen habe ich jetzt hier mit

**[01:05:44]** reingenommen ne die umgekehrte polnische

**[01:05:47]** Notation also Notation im Sinne von wie

**[01:05:49]** kann ich Therme aufschreiben stellt also

**[01:05:52]** letztlich eine Alternativ libe da wie

**[01:05:54]** man Therme aufschreiben kann der Name

**[01:05:56]** ist schon irgendwie seltsam also mus

**[01:05:59]** sagen manche Dinge auch in selbst in der

**[01:06:01]** Wissenschaft und Technik haben eine

**[01:06:02]** komische Historie also hier ist der der

**[01:06:05]** Hintergrund es gab mal einen polnischen

**[01:06:08]** Mathematiker ne Jan lukaschwit der hat

**[01:06:11]** eine Notation ja entwickelt da ging es

**[01:06:15]** allerdings so um um logische Formeln ne

**[01:06:18]** also solche wahrheitsausdrücke müssen

**[01:06:20]** wir jetzt nicht zu tief einsteigen kann

**[01:06:22]** man aber auch verwenden für chärme

**[01:06:24]** und zwar hat eine Notation entwickelt wo

**[01:06:27]** man keine Klammern braucht ne das äh

**[01:06:30]** also wenn man sowas hat wie Klammer auf

**[01:06:32]** 3 + 4 Klammer zu mal 2 dann wissen Sie

**[01:06:35]** die Klammern sorgen dafür es wird zuerst

**[01:06:37]** addiert und dann

**[01:06:38]** multipliziert ich brauche aber die

**[01:06:40]** Klammern weil ansonsten diese Punkt vor

**[01:06:42]** strichregel me dazwischen funkt ne und

**[01:06:45]** er hat das dann geschrieben in Stern +

**[01:06:48]** 342 ne und damit eben angedeutet es wird

**[01:06:52]** etwas multipliziert und und zwar ein

**[01:06:54]** Wert mit einer Summe deswegen Stern Plus

**[01:06:57]** und dann kommen die Werte

**[01:06:59]** 342 okay also für das was er damals vor

**[01:07:02]** hatte war das irgendwie praktisch ne für

**[01:07:05]** uns wäre das praktisch also für uns wä

**[01:07:08]** das so gut wie nie praktisch aber er hat

**[01:07:11]** das eben mal erfunden es gibt

**[01:07:13]** Anwendungsbereiche aus irgendwelchen

**[01:07:15]** Gründen hat man es aber nicht so richtig

**[01:07:16]** nach ihm benannt ich vermute und auch

**[01:07:19]** nicht ganz allein es lag einfach daran

**[01:07:21]** weil viele Menschen seinen Namen nicht

**[01:07:23]** so schön aussprechen konnten also hat

**[01:07:25]** man das einfach die die Wahrschauer

**[01:07:26]** Notation genannt und später die

**[01:07:28]** polnische Notation we man wusste es war

**[01:07:30]** ja ein polnischer Mathematiker ist ein

**[01:07:32]** bisschen doof ne also aber war nicht

**[01:07:35]** meine Entscheidung ist alles schon vor

**[01:07:37]** 100 Jahren passiert das war dann die

**[01:07:39]** polnische Notation später wurden dann

**[01:07:42]** Computer erfunden und Algorithmen gebaut

**[01:07:44]** und dann merkte man auch diese Klamm

**[01:07:47]** Schreibweise also nennen wir auch

**[01:07:48]** infixnutation das war sie in der Schule

**[01:07:50]** lernen ne bis zum Abitur und jetzt auch

**[01:07:52]** heute verwenden für Therme diese

**[01:07:54]** klammerschreibweise ist schon nicht

**[01:07:56]** immer praktisch ich muss diese Klammern

**[01:07:59]** eingeben und bei der Auswertung von

**[01:08:02]** solchen Termen machen die Arbeit ne ich

**[01:08:04]** muss die korrespondierenden

**[01:08:05]** geschlossenen Klammern finden und das

**[01:08:07]** vielleicht auch mehrfach auswerten also

**[01:08:09]** kurz um es wäre eigentlich besser es

**[01:08:12]** anders einzugeben und zwar umgekehrt so

**[01:08:14]** wie es damals Jan lukaswits gemacht hat

**[01:08:17]** ne deswegen nennt man das die umgekehrte

**[01:08:19]** polnische Notation ne also zum Merken

**[01:08:21]** sehen rechts eine Karte von Polen die

**[01:08:23]** habe ich mal umgedreht ne also so bleibt

**[01:08:25]** das im Gedächtnis wo das herkommt kurz

**[01:08:28]** UPN oder im englischen IPN inverse Polis

**[01:08:32]** Notation also die machen tlich dasselbe

**[01:08:33]** wie wir im deutschen ne und das für das

**[01:08:37]** Programmieren sehr praktisch oder auch

**[01:08:39]** für das Entwickeln von Algorithmen und

**[01:08:41]** zwar geht es so die Werte die da stehen

**[01:08:43]** die werden einfach auf Deck gelegt also

**[01:08:45]** wenn da steht 34 heißt es letztlich Push

**[01:08:47]** 3 Push 4 die vier liegt oben auf dem

**[01:08:49]** steck und plus wie auch alle anderen

**[01:08:52]** Operationen nimmt immer zwei Werte vom

**[01:08:54]** Stack in dem Fall addiert sie weil es

**[01:08:57]** Plus ist und das Ergebnis in dem Fall

**[01:08:59]** die Summe die Summe wird wieder auf dem

**[01:09:01]** Stack abgelegt ne dann wird zwei auf den

**[01:09:03]** Stack gelegt und dann wird multipliziert

**[01:09:06]** und wenn man das kurz durchdenkt ja

**[01:09:08]** selbe wie oben es wird erst 3 und 4

**[01:09:09]** addiert dann mit zwe multipliziert genau

**[01:09:12]** so kann ich das eben schreiben ohne

**[01:09:14]** Klammern das ist die ganze Erfindung ne

**[01:09:17]** das nennt man wie gesagt die umgekehrte

**[01:09:18]** polnische Notation weil das so ähnlich

**[01:09:20]** ist wie das was er damals vor 100 Jahren

**[01:09:23]** gemacht hat also das heutige s 200

**[01:09:24]** Jahren und es wurden auch

**[01:09:28]** lange Zeit also auf jeden Fall dann in

**[01:09:30]** den 70ern Taschenrechner gebaut die

**[01:09:33]** diese

**[01:09:34]** OPN verwendet haben ne also sie sind da

**[01:09:37]** so eines waren meistens hptaschenrechner

**[01:09:40]** deswegen also in meiner Kindheit war

**[01:09:41]** hprechner und opnrechner quasi Synonym

**[01:09:44]** hat hast du ein kaufmännischen

**[01:09:46]** Taschenrechner oder ein

**[01:09:47]** hp-taschenrechner kaufmänischen das ist

**[01:09:50]** so für Leute ganz viel aderen müssen die

**[01:09:51]** Kassenbuch machen ist ja meistens

**[01:09:52]** addieren aderen en Zinsen auch

**[01:09:54]** multiplizieren wieder addieren addieren

**[01:09:56]** und so das waren die einen

**[01:09:57]** Taschenrechner und die anderen

**[01:09:59]** Taschenrechner haben dann eher so

**[01:10:00]** Physikerinnen Ingenieure Chemiker und so

**[01:10:03]** weiter benutzt ne das waren solche

**[01:10:05]** hprechner und da sehen sie den Stack

**[01:10:08]** auch immer oben auf dem Display und was

**[01:10:10]** sie auch sehen ist das was sie nicht

**[01:10:12]** sehen zwar gibt's hier keine gleichtaste

**[01:10:15]** und keine klammertaste ne das waren

**[01:10:18]** sozusagen die Taschenrechner für Profis

**[01:10:20]** ein bisschen schade dass ich das nicht

**[01:10:22]** durchgesetzt hat es gibt natürlich

**[01:10:24]** Simulatoren ich habe ich mal ein es gibt

**[01:10:27]** noch eine schöne App für für Android od

**[01:10:29]** auch für iPhone oder so wer das mag ja

**[01:10:31]** aber die Alen für

**[01:10:36]** das sind

**[01:10:40]** doch

**[01:10:42]** rechts da wo der Mauszeiger ist meinen

**[01:10:44]** sie ja da gibt noch eine gewisse

**[01:10:46]** Anwendung ich musss jetzt so sehr

**[01:10:48]** ausholen leider das gibt die Zeit nicht

**[01:10:50]** mehr her aber wir können der Übung

**[01:10:51]** vielleicht noch mal drüber sprechen ich

**[01:10:53]** will nur einmal zeigen statt Push wird

**[01:10:55]** hier die sogenannte Entertaste im Sinne

**[01:10:57]** von von ne to enter something etwas

**[01:10:59]** reintun ne also ich ma mal fünf enter

**[01:11:02]** hat nicht geklappt Nummer 7

**[01:11:05]** enter okay muss den anderen Mauszeiger

**[01:11:08]** mal probieren 7

**[01:11:11]** enter klappt nicht versuch mal mit dem

**[01:11:13]** Reload sonst muss ich sie abbrechen

**[01:11:15]** müssen zu Hause machen ich habe es aber

**[01:11:17]** auch noch

**[01:11:18]** vorhin ja aus irgendeinem Grund geht's

**[01:11:20]** jetzt nicht vor für Effekt das tut mir

**[01:11:24]** leid aber ich habe auch ein Beispiel auf

**[01:11:26]** der Folie als ob ich es geahnt hätte

**[01:11:28]** hier sehen Sie ein Beispiel ne und zwar

**[01:11:31]** wird dieser term berechnet 2- 2 hoch

**[01:11:34]** Klammer auf 1 durch Klammer auf 1 + 3

**[01:11:36]** Klammer Klammer zu okay in UPN wird das

**[01:11:40]** unter

**[01:11:42]** 22113 plus geteilt durch hoch und Minus

**[01:11:45]** geschrieben nicht erschrecken die

**[01:11:47]** Ausführung ist super einfach ne deswegen

**[01:11:50]** ist es auch so praktisch die müssen die

**[01:11:51]** Werte nur auf den Stck legen und und

**[01:11:54]** darauf achten dass sie nichts verloren

**[01:11:56]** geht also 22 1 3 wird auf den steck

**[01:11:59]** gelegt das heißt 3 ist ganz oben also

**[01:12:02]** der letzte Wert ist immer ganz oben dann

**[01:12:03]** sehen Sie dieses Bild links oben ne

**[01:12:06]** erstmal sind alle Werte auf dem Stack

**[01:12:08]** dann drücke ich die Taste plus ne oder

**[01:12:10]** rechne plus also wenn ich UPN auswerte

**[01:12:13]** dann wird 3 und 1 addiert vom Stack

**[01:12:15]** genommen dazu und die Summe vi 4 wird

**[01:12:17]** auf Stack geschrieben Heß das Deck wird

**[01:12:20]** dann um ein kleiner und die 4 liegt dann

**[01:12:24]** ganz oben auf dem Stack jetzt drücke ich

**[01:12:27]** geteilt durch da spielt natürlich die

**[01:12:29]** Reihenfolge eine Rolle da muss man nur

**[01:12:31]** wissen ganz oben liegt eben das was

**[01:12:34]** unter Bruchstrich ist ne Wissen dividend

**[01:12:37]** und Divisor also ich teile durch 4 auf

**[01:12:39]** gut deutsch ne

**[01:12:41]** und deswegen entsteht dann dieser Wert

**[01:12:44]** 0,25 weil ich habe 1 durch 4 geteilt die

**[01:12:47]** Werte 1 und 4 vom steck genommen dazu

**[01:12:50]** und ein Viertel auf dem steck

**[01:12:51]** geschrieben beim Taschenrechner schreibt

**[01:12:53]** man auf 0,25 das wä jetzt so ein Detail

**[01:12:56]** ne als nächstes

**[01:12:58]** wird hoch ne also die Potenz berechnet

**[01:13:03]** das führt hier zu 2 hoch ein viel Wissen

**[01:13:06]** s alle ja 2 hoch ein okay das ist die

**[01:13:08]** vier wzel aus 2 ist 1 kom noch was das

**[01:13:11]** kann wohl fast niemand im Kopf ne

**[01:13:14]** 1,189 wie wir sehen der Rechner kann das

**[01:13:16]** natürlich ne und zum Schluss wird

**[01:13:18]** abgezogen ne und dann wird eben der Wert

**[01:13:21]** der oben auf dem steck ist von dem abgez

**[01:13:23]** der ein drunter ist und diese Differenz

**[01:13:26]** ist der 0,81 der liegt D auf dem Stack

**[01:13:28]** ne also so funktioniert diese sogenannte

**[01:13:31]** umgekehrte polnische Notation es gibt

**[01:13:34]** einige Sprachen Z PostScript also

**[01:13:36]** letztlich eine

**[01:13:37]** Seitenbeschreibungssprache für Drucker

**[01:13:38]** oder für die Druckvorstufe die rechnet

**[01:13:41]** z.B über UPN Terme we es gibt

**[01:13:43]** wahrscheinlich nur sehr wenige Menschen

**[01:13:45]** die direkt Post programmieren aber kann

**[01:13:47]** man dann muss man dann

**[01:13:49]** z.B UPN Terme mal kurz beherrschen und

**[01:13:52]** immer wieder mal trifft man auf solche

**[01:13:54]** Beispiele gut da jetzt die letzte Minute

**[01:13:57]** ist der andere Begriff den ich noch

**[01:13:59]** einführen will aber wir haben nur diese

**[01:14:01]** Folie keine Sorge rekursive

**[01:14:04]** Funktion kennen Sie wahrscheinlich auch

**[01:14:06]** von programmieren oder auch aus der

**[01:14:07]** Mathe Vorlesung ne wie einmal bei den

**[01:14:09]** Grundlagen um es genannt zu haben also

**[01:14:11]** eine Funktion die sich selbst aufruft

**[01:14:13]** oder die eine andere Funktion aufruft

**[01:14:15]** die dann wieder die erste Funktion

**[01:14:16]** aufruft ne die nennen wir

**[01:14:19]** rekursiv und das kann man also beliebig

**[01:14:22]** verschachteln man muss nur vermeiden

**[01:14:24]** eine Endlosschleife zu provozieren

**[01:14:26]** deswegen steht unten links die sind dann

**[01:14:28]** sinnvoll implementiert wenn es eine

**[01:14:30]** Abbruchbedingung gibt ne und

**[01:14:33]** über ins Deck insbesondere können Sie

**[01:14:35]** selbst mit assempler oder anderen ein

**[01:14:37]** Beispiel leid ich dann noch hoch für die

**[01:14:38]** Fibonacci Funktion rekursive Funktionen

**[01:14:42]** programmieren und auch sinnvoll

**[01:14:43]** ausführen da mussch ein bisschen

**[01:14:45]** aufpassen dass das RAM wirklich reicht

**[01:14:46]** wen es ein aufiger Algorithmus ist ne

**[01:14:48]** genau und da gibt's diese akademischen

**[01:14:50]** Beispiele wie fakultätsfunktion und

**[01:14:52]** andere was wir auch schon benutzt haben

**[01:14:54]** sind rekursive Definitionen ne hatten

**[01:14:57]** wir mal gesagt ein Wort wird dadurch

**[01:14:58]** abgearbeitet der erste Buchstabe und der

**[01:15:01]** Rest des Wortes und ruft sich wieder auf

**[01:15:03]** ne oben sehen Sie rekursive Definition

**[01:15:05]** für ein Baum z.B für ein Binärbaum oder

**[01:15:08]** für eine Liste also da verwenden wir das

**[01:15:10]** auch genau kannten sie wahrscheinlich

**[01:15:13]** auch schon hatten wir jetzt auch schon

**[01:15:14]** teilweise benutzt ich wollte nur mal auf

**[01:15:16]** einer Folie zusammenstellen die

**[01:15:18]** Beispiele kommen auch noch im Mel rein

**[01:15:20]** ne ich will jetzt nur ihre Zeit nicht

**[01:15:22]** aufbrauchen dann sehen wir uns gleich in

**[01:15:24]** Übungen ansonsten schöne

**[01:15:29]** Woche

