# Grundlagen der Informatik und Computernetze (VL 06): Turingmaschinen, Berechenbarkeit, Halteproblem

- **Video-ID:** `kWReasel4zo`
- **URL:** https://www.youtube.com/watch?v=kWReasel4zo&list=PLqIUu1-N8ToP3QLuDxn7EvKLoxeKfEXyU&index=6
- **Abschnitt:** Vorlesung 06
- **Sprache:** de (automatisch (ASR))

## Transkript

**[00:00]** ja schönen guten Morgen ich begrüße sie

**[00:02]** zur sechsten Vorlesung grundlagende

**[00:04]** Informatik und Computernetze heute soll

**[00:07]** es gehen um Turing masaschinen im

**[00:09]** letzten Mal hatten wir uns ja mit

**[00:10]** Grammatiken beschäftigt und vertzeigung

**[00:14]** und dabei auch schon ja festgehalten

**[00:16]** dass Grammatiken tatsächlich mehr können

**[00:20]** als endliche Automaten und reguläre

**[00:23]** Ausdrücke und ja die tringmaschin die

**[00:26]** wir heute kennenlernen gehören auch zu

**[00:28]** diesen Objekten also damit kann man auch

**[00:31]** Sprachen beschreiben wir sagen dann die

**[00:33]** ting Maschine akzeptiert eine Sprache

**[00:36]** oder erkennt ein Wort aus einer

**[00:40]** Sprache und wenn wir das tun es gibt

**[00:42]** noch eine andere Anwendung dafür dann

**[00:45]** ist das ebenfalls sehr viel mächtiger

**[00:47]** also kann ich schon mal vorwegnehmen das

**[00:50]** entspricht dann diesen Typ Null

**[00:51]** Grammatiken aber das ist auch nicht der

**[00:53]** Hauptgrund warum esing Maschin gibt oder

**[00:55]** warum diese Idee so revolutionär war wir

**[00:58]** hatten ja als wir über die Pioniere den

**[00:59]** informmatik gesprochen hatten auch schon

**[01:01]** geklärt die meisten von ihnen kannten

**[01:03]** auchch allen tururing und wussten der

**[01:05]** hat irgendwas besonderes oder was sehr

**[01:07]** Wichtiges für die Informatik geleistet

**[01:10]** man könnte auch sagen er hat sie

**[01:11]** begründet als zumindestens die

**[01:13]** Theoretische Informatik mit begründet

**[01:15]** als gab auch andere in seiner Zeit die

**[01:17]** da auch wesentliche Ergebnisse hatten so

**[01:19]** wie church oder Gödel und noch

**[01:22]** weitere aber er war eben schon an der

**[01:24]** Stelle etwas herausragend äh und diese

**[01:28]** Tring Maschine ist eben im Wesentlichen

**[01:31]** so eine

**[01:32]** na ja ein Modell ein super einfaches

**[01:34]** Modell eines Computers gerade so einfach

**[01:38]** gehalten so auf das Nötigste beschränkt

**[01:41]** dass man damit überhaupt was machen kann

**[01:43]** also etwas berechnen kann etwas erkennen

**[01:46]** kann aber gleichzeitig auch so einfach

**[01:48]** dass man auch mathematische Aussagen

**[01:50]** darüber treffen kann und das war auch so

**[01:52]** eine gewisse Herausforderung in dieser

**[01:54]** Zeit da sprechen wir jetzt über die

**[01:55]** 1930er Jahre also noch vor dem Zweiten

**[01:58]** Weltkrieg sie wissen dann im Zweiten

**[02:00]** Weltkrieg hatte er auch eine

**[02:02]** herausragende Rolle gespielt dann beim

**[02:04]** codknacken des deutschen Enigma Codes

**[02:06]** also der deutschen Kriegsmarine darum

**[02:08]** geht's aber heute nicht sondern es geht

**[02:10]** um diese na ja

**[02:12]** theoretischen Aspekte die er eben

**[02:13]** maßgeblich geprägt hat um sich dem mal

**[02:17]** zu

**[02:18]** nähern können wir fast schon ein

**[02:20]** bisschen philosophisch mal

**[02:24]** fragen was können Computer überhaupt

**[02:27]** oder müssen sie sich so ein bisschen in

**[02:29]** seine Zeit zurückversetzen 1930er Jahre

**[02:31]** gab es noch keine Computer es gab aber

**[02:34]** schon elektromechanische Geräte und man

**[02:36]** wusste schon wir haben bald Computer so

**[02:38]** aus heutiger Sicht kann man das

**[02:39]** eigentlich so sagen weil der technische

**[02:41]** Fortschritt war absehbar und man wusste

**[02:43]** auch ungefähr wie Computer funktionieren

**[02:46]** würden noch etwas abstrakt und sehr

**[02:48]** simpel aus heutiger Sicht fast

**[02:50]** lächerlich aber im Nachhinein ist man

**[02:52]** immer schlauer aber man ahnte schon wir

**[02:53]** haben halt solche Rechenmaschinen die

**[02:55]** dann später eben Computer genannt werden

**[02:57]** also to compute ist auch im englischen

**[02:59]** etwas ausrechnen etwas berechnen ja

**[03:03]** und dann hat man sich auch früh die

**[03:05]** Frage gestellt was können denn diese

**[03:07]** Computer

**[03:08]** berechnen oder was ist vielleicht auch

**[03:11]** eine Grenze was was können Computer

**[03:13]** nicht berechnen wir können das

**[03:14]** vielleicht in Alltag auch so ein

**[03:16]** bisschen umformulieren oder anders

**[03:18]** formulieren wie es hier auf der Folie

**[03:20]** gemacht habe wofür sind Computer

**[03:22]** eigentlich gut gut geeignet was können

**[03:24]** die an Aufgaben erledigen oder auch

**[03:27]** grundsätzlich

**[03:28]** nicht

**[03:30]** wenn sie sich da so spontan äußern

**[03:32]** würden

**[03:34]** müssten was können den Computer

**[03:40]** gut K mal so ein paar Punkte auch in der

**[03:43]** Tafel sammeln ja spe Aufgaben mehrfach

**[03:46]** schnell

**[03:48]** wiederholen Aufgaben wiederholen ich

**[03:50]** muss die leider etwas komisch schreiben

**[03:52]** weil die untere Tafel lässt sich nicht

**[03:53]** mehr hochschieben die ist gerade heute

**[03:54]** wohl kaputt gegangen aber zum Glück habe

**[03:57]** ich halbwegs lange Arme also Aufgaben

**[04:01]** wiederholen genau und das auch immer

**[04:03]** wieder

**[04:05]** gleich das ist so eine Stärke ja gibt

**[04:08]** das mal hier so unter plus ne weil da

**[04:10]** ist jaip gefragt was können sie gut das

**[04:12]** können sie nicht so gut das können die

**[04:14]** offenbar gut das stimmt das auch

**[04:16]** milliardenfach pro Sekunde immer mit

**[04:18]** demselben Ergebnis was auch nicht ganz

**[04:20]** unwichtig ist

**[04:22]** ja rechnen allgemein gut oder schlecht

**[04:27]** ja das war fast schon rhetorische Frage

**[04:31]** genau insbesondere das was wir so ja

**[04:33]** auch mit mit rechnen so in der Schule

**[04:35]** oft meinen ne so grundrechnerarten z.B

**[04:39]** ja ist der Taschenrechner schon besser

**[04:41]** als der Lehrer in jeder Hinsicht oder

**[04:43]** selbst so der kopfrechen Weltmeister hat

**[04:45]** wohl keine Chance gegen einen normalen

**[04:47]** Taschenrechner und die können schon

**[04:49]** tolle Sachen und das Können Computer

**[04:51]** eben besonders gut ja vielleicht noch

**[04:55]** ein Punkt oder vielleicht sagt auch

**[04:56]** schon jemand etwas was kann Computer

**[04:57]** denn nicht so gut ja

**[05:00]** Regel Regeln folgen

**[05:03]** m

**[05:04]** ja da merkt man auch diese Idee mit

**[05:08]** Algorithmen wo wir irgendwas zerlegen in

**[05:11]** in einfache Schritte wie gesagt da kann

**[05:14]** man sagen je nach Kontex einfache Regeln

**[05:16]** so ein Regelwerk und der Computer

**[05:18]** arbeitet das dann ab zuverlässig schnell

**[05:22]** fehlerfrei wiederholbar ne genau man

**[05:26]** merkt also sie haben schon so ein

**[05:27]** Grundgefühl also welche Dinge auch gut

**[05:29]** automatisierbar sind wir sagen heute

**[05:31]** auch

**[05:32]** digitalisierbar wie man auch eben

**[05:34]** zerlegen kann in einfache Schritte und

**[05:36]** damit sind sie algorithmisch

**[05:38]** behandelbar okay ja was kann Computer

**[05:42]** nicht so

**[05:43]** gut wo sind die Grenzen ja

**[05:47]** seldenen denken meinen

**[05:54]** sie genau macht merkt schon so ein

**[05:57]** bisschen philosophisch jetzt haben wir

**[05:58]** heute auch sprach Modelle die können Sie

**[06:01]** ja schon denken lassen können Sie Fragen

**[06:03]** sowas wie ne ich habe hier folgendes

**[06:05]** irgendwie irgendwas beschreiben und dann

**[06:07]** wer ist der Mörder oder so und dann

**[06:09]** kriegen sie auch eine Antwort vom

**[06:10]** Sprachmodell ja aus mehren Varianten die

**[06:13]** beste raussuchen auch

**[06:16]** negativ also beifindung welche

**[06:22]** kilometerzah

**[06:23]** möglich also die beste Route finden

**[06:26]** meinen sie kann Computer nicht gut nicht

**[06:29]** zerlegbar in so ein Regelwerk einfach

**[06:31]** alle roten vergleichen ja aber es ist

**[06:34]** nicht so effizient

**[06:41]** wie okay ja es ist ein bisschen

**[06:44]** schwieriger das so zu fassen ich ahne

**[06:47]** schon worauf sie so hinaus wollen und

**[06:49]** ist auch nicht so dass sie nicht Recht

**[06:51]** hätten ich sag mal sowas wie wie als

**[06:54]** Beispiel wir sind jetzt eben mal Bereich

**[06:56]** Brainstorming so rutenoptimierung also

**[06:59]** offenmal gibt es einige

**[07:01]** Probleme wo sich Computer schwer tun da

**[07:05]** gibt's auch theoretische Ergebnisse das

**[07:06]** kann ich ja schon mal sagen vollständige

**[07:09]** Probleme da weiß man da gibt's dann

**[07:11]** praktische Ausprägung D geht die

**[07:13]** Rechenzeit durch die Decke oder die

**[07:14]** Speicher das das benötigte

**[07:16]** Speichervolumen und dann kann das ein

**[07:20]** Computer nicht mehr so in Gänze

**[07:21]** berechnen dann gibt's aber natürlich da

**[07:23]** auch Methoden dass man sagt okay er muss

**[07:25]** ja vielleicht nicht das beste Ergebnis

**[07:26]** sondern mir genügt auch eine Abweichung

**[07:28]** von ein vom besten Ergebnis bei der

**[07:30]** Routenplanung dann kann das auch wieder

**[07:32]** ne also da gibt's entsprechende

**[07:34]** Varianten und Heuristiken aber genau so

**[07:37]** ein paar Probleme die schießen raus

**[07:39]** allerdings da will ich jetzt ein

**[07:41]** bisschen drauf hinaus grundsätzlich kann

**[07:43]** das ein Computer es ist mehr so eine

**[07:45]** Frage wie lange dafür

**[07:47]** braucht aber gibt's auch Dinge wo sie

**[07:50]** sagen denken gehört ja vielleicht dazu

**[07:51]** aber vielleicht fällt ih noch was

**[07:53]** anderes ein dass ein Computer auch

**[07:55]** wirklich nicht hinkriegt selbst wenn er

**[07:58]** sehr lange dafür brauchen würde oder so

**[08:01]** ja

**[08:03]** Zufall

**[08:10]** okay ist in der Praxis gar nicht so ein

**[08:12]** großes Problem in der Theorie klar man

**[08:15]** kann nicht so leicht ein Algorithmus

**[08:16]** irgendwie sagen jetzt mach mal Münzwurf

**[08:19]** ne also das kann man nicht reinschreiben

**[08:20]** aber dann nimmt man sich irgendwie

**[08:22]** anlihen bei der physikalischen Welt

**[08:25]** heutige Computer haben sowas also W

**[08:27]** keine Münze aber ir in wo irgendwas

**[08:29]** rauscht und dann kriegen die von aus

**[08:31]** noch Entropie rein

**[08:33]** das kann man machen ansonsten gibt's

**[08:34]** natürlich so mathematischen pseudozufall

**[08:36]** das kennen Sie vielleicht auch ne

**[08:39]** Zufallsgeneratoren das sieht dann für

**[08:40]** uns so aus und jetzt wenn man nur

**[08:42]** monopoli spielt oder so reicht es auch

**[08:44]** völlig um solchen Würfel nachzubilden

**[08:46]** oder so ja genau was noch

**[08:52]** Empathie ich passe das mal oben mit ein

**[08:55]** bei denken

**[08:58]** ne

**[09:00]** und das ist übrigens mindestens

**[09:01]** umstritten ne also können die das

**[09:05]** wirklich gar nicht oder äh äh würden wir

**[09:09]** immer noch den Unterschied merken was

**[09:10]** mit dem Computer zu tun haben also bei

**[09:13]** chatgpt ist man ja auch schon manchmal

**[09:14]** erstaunt gibt da vielleicht bessere

**[09:16]** Antworten als der Nachbar der vielleicht

**[09:18]** dann weniger empathisch ist als ch GPT

**[09:21]** oder so

**[09:23]** ja freie Entscheidung

**[09:25]** oh genau ich pass das auch mal hier mit

**[09:29]** dazu freie

**[09:36]** Entscheidung genau ich habe deswegen

**[09:38]** hier so ein bisschen gezögert

**[09:40]** weil das ist natürlich auch eine

**[09:41]** philosophische Diskussion da können wir

**[09:43]** nicht beliebig tief einsteigen

**[09:44]** Informatik ins besesonderlich im ersten

**[09:45]** Semester bei den Grundlagen aber

**[09:48]** da ist auch of die Frage ob das Menschen

**[09:49]** können ne oder was macht das menschliche

**[09:52]** Denken aus das wird sehr schwierig ne

**[09:55]** also sie können durchaus auch

**[09:57]** psychologieprofessoren mal fragen äh was

**[09:59]** ist eigentlich Bewusstsein und dann

**[10:01]** merken sie die können zwar einiges über

**[10:03]** forschungsstände sagen aber die haben

**[10:05]** nicht so die Antwort in den nutchell

**[10:07]** oder so wann wann beginnt das z.B ne und

**[10:12]** auch bei Empathie also wir haben

**[10:14]** natürlich eine intuitive Vorstellung was

**[10:15]** jetzt Empathie bedeutet auch mit anderen

**[10:18]** Menschen mitfühlen

**[10:20]** das kann ein Computer durchaus auch

**[10:22]** mindestens mal simulieren ne und dann

**[10:24]** ist auch irgendwann der Punkt erreicht

**[10:26]** man sagt ja was ist eent eine Simulation

**[10:27]** und was ist echt ne dann wir es nicht

**[10:29]** mehr unterscheiden können ne ja ob

**[10:32]** Menschen so frei in der Entscheidung

**[10:33]** sind ist auch so so Punkt für sich ne

**[10:36]** wir sind ja eigentlich auch nur

**[10:37]** biomaschinen ne wir hab so ein Gehirn

**[10:49]** ja haben sie ein Beispiel für etwas was

**[10:52]** man nicht berechnen kann weil es kein

**[10:54]** Algorithmus

**[10:58]** gibt ist auch gar nicht so einfach und

**[11:00]** dann W auch die Frage selbst wenn wir

**[11:01]** jetzt irgend Problem nehmen ist die

**[11:04]** Frage gibt's kein Algorithmus haben wir

**[11:06]** noch keinen gefunden oder noch keinen

**[11:07]** guten gefunden das ist ja auch Forschung

**[11:10]** also da sitzen ja manche Informatiker

**[11:11]** innen auch dran und versuchen für manche

**[11:15]** Herausforderungen wie selbstfahrendes

**[11:16]** Auto z.B ne also das gibt es schon aber

**[11:19]** da gibt's immer noch so Punkte wo man

**[11:21]** besser werden kann und dann wird

**[11:22]** natürlich auch geforscht wie kann man

**[11:24]** das besonders effizient fehlerfrei und

**[11:26]** so weiter machen

**[11:27]** ja okay also ein paar Punkte haben wir

**[11:30]** schon ähm am ersten merkt man hat man so

**[11:34]** ein Gefühl Computer sind kommen an eine

**[11:35]** starke Grenze wenn es darum geht den

**[11:37]** Menschen irgendwie in seinen

**[11:38]** Eigenschaften nachzubilden ja ganz

**[11:42]** sauber ist das aber nicht ne weil wie

**[11:44]** gesagt diese menschlichen Eigenschaften

**[11:46]** sind auch nicht so ganz leicht fassbar

**[11:48]** also da kann man auch auf einer auf

**[11:51]** einer Party lange diskutieren wo beginnt

**[11:53]** eigentlich Bewusstsein ne haben das auch

**[11:55]** Hunde und Katzen ne oder ist das

**[11:57]** irgendwas ganz spezifisches von von dem

**[11:59]** Menschen also der auch so ein

**[12:01]** episodisches Gedächtnis der kann sich

**[12:02]** vorstellen ah das mache ich so wie

**[12:04]** letzte Woche und Plan das irgendwie das

**[12:07]** können Hunde und Katzen nicht

**[12:08]** andererseits können die manchmal Dinge

**[12:10]** dass sie total vermenschlicht werden

**[12:12]** also da wird schon schwierig das

**[12:13]** abzugrenzen also zwischen Tier und

**[12:15]** Mensch und na ja Computer können schon

**[12:18]** inzwischen viele Dinge die wir auch noch

**[12:21]** vor 20 Jahren nicht so gearnt hätten wie

**[12:23]** schnell das mal geht also die Qualität

**[12:25]** der sprachmodelle hat sicherlich den

**[12:27]** einen oder anderen von uns no überrascht

**[12:29]** man findetch immer Beispiele was dass

**[12:31]** die mal was nicht so gut können aber

**[12:33]** offen gesagt das finde ich auch bei

**[12:34]** Menschen so äh also wenn sie auch sowas

**[12:37]** denken wie selbstfahrendes Auto da wird

**[12:39]** ja manchmal so ein so ein Beispiel dann

**[12:40]** gegeben irgendein Tesla in Amerika ist

**[12:42]** dann in eine weiße Wand gefahren weil er

**[12:44]** dachte dass das wäre die Straße oder

**[12:46]** solche Beispiele das gibt's natürlich ne

**[12:49]** ich frage mich bei solchen Fällen ohne

**[12:50]** jetzt tesler verteidigen zu wollen aber

**[12:52]** wie viele deutsche Rentner fahren in die

**[12:54]** nächste Wand weil sie dachten das war

**[12:55]** eine Straße ne also das passiert nahzu

**[12:59]** täglich solche Unfälle einfach weil ein

**[13:01]** Mensch unaufmerksam ist irgendwas nicht

**[13:03]** versteht schwach wurde krank wurde wie

**[13:05]** auch immer also m da sind wir in so

**[13:09]** einer breiten Diskussion ne also denken

**[13:12]** Empathie und wie gesagt freier

**[13:14]** Entscheidung jeder Werbetreibende Profi

**[13:17]** oder so wird vielleicht auch sagen ja

**[13:18]** Menschen haben eine freie Entscheidung

**[13:20]** und die kann ich gut beeinflussen ne

**[13:21]** also durch z.B eine sehr gute

**[13:23]** Werbebotschaft ne mit diesem Auto sind

**[13:26]** sie der King in Ihrer Straße oder so so

**[13:29]** wenn so eine Botschaft jemanden

**[13:30]** einpflanzen können dann wird seine freie

**[13:33]** Entscheidung genau dieses Auto zu kaufen

**[13:35]** irgendwie beeinflusst ne und dann kann

**[13:37]** man auch überlegen hat er jetzt noch

**[13:38]** eine freie Entscheidung genau also das

**[13:41]** waren tatsächlich solche Fragen es gibt

**[13:44]** auch diesen Turing Test also wo man auch

**[13:47]** quasi man kann sich so vorstellen man

**[13:48]** chattet oder man macht ein

**[13:49]** Videotelefonat mit einem Computer und

**[13:52]** muss entscheiden ist das ein Computer

**[13:53]** oder doch ein Mensch ne der Computer

**[13:56]** versucht also möglichst menschlich zu

**[13:57]** wirken und

**[13:59]** da sind wir heute tatsächlich ja in dem

**[14:02]** Bereich wo es nicht mehr so einfach ist

**[14:03]** also wenn es jetzt reines Tex chatten

**[14:06]** ist und sie unvorbereitet mit dieser

**[14:09]** Aufgabe konfrontiert werden ich glaube

**[14:10]** die meisten von ihnen werden sich auch

**[14:11]** noch ein paar Minuten noch nicht sicher

**[14:12]** ob sie mit einem Menschen oder mit einem

**[14:14]** Computer chatten man kann natürlich sich

**[14:17]** vielleicht so indikatorfragen vorher

**[14:19]** überlegen dann geht's vielleicht ein

**[14:20]** bisschen schneller aber wir sind jetzt

**[14:21]** an so einem Punkt wo es

**[14:24]** nicht mehr so trivial ist jedenfalls ne

**[14:27]** und da muss man auch eingestehen dass

**[14:29]** Computer ja schon auch ein bisschen

**[14:31]** denken was soll immer das

**[14:34]** heißt gut jetzt wird's aber doch wieder

**[14:37]** etwas theoretischer

**[14:38]** ähm der Begriff der Berechenbarkeit als

**[14:41]** man sich dann damals damit beschäftigt

**[14:43]** hat war tatsächlich sehr stark

**[14:45]** mathematisch logisch gemeint man wusste

**[14:47]** ja diese Computer die können wie sie

**[14:49]** schon sagten so einfache Regeln sehr

**[14:51]** zuverlässig und wiederholen befolgen

**[14:54]** dann können die ja vielleicht auch

**[14:55]** Mathematik machen ne vielleicht gebe ich

**[14:57]** den so eine so ein Satz von Axiomen also

**[15:00]** erstmal so grundbehauptungen und davon

**[15:03]** kann man irgendwas ableiten sie kennen

**[15:04]** z.B sowas wie natürliche Zahlen und

**[15:07]** Mengen ne das kann man so axiomatisch

**[15:08]** definieren dann kann man so eine Frage

**[15:10]** stellen gibt es unendlich viele

**[15:12]** Primzahlen und da wissen sie z.B dass

**[15:14]** typischer schulbeweis ja weil GB es

**[15:17]** nendlich viele kann man zu Widerspruch

**[15:18]** führen hat bewiesen es gibt unendlich

**[15:20]** viele und das was so ein Mensch kann und

**[15:23]** wie auf dem Niveau kann das auch ein

**[15:25]** älteres Schulkind was ich so ab der oder

**[15:29]** so kann man den Beweis glaube ich sogar

**[15:30]** fast selbst finden ne dann kann das ja

**[15:32]** auch ein Computer vielleicht sogar viel

**[15:34]** besser viel weiter ne man gibt ihm

**[15:36]** einfach so die Grundlagen und dann

**[15:37]** rechnet er mal los und stellt alle

**[15:39]** mathematischen Behauptungen auf beweist

**[15:42]** die durch darauf folgend wieder welche

**[15:45]** das war so eine so eine Fragestellung ob

**[15:47]** sowas mal geben könnte nannte man dann

**[15:49]** auch je nach Kontext das

**[15:51]** Entscheidungsproblem als der Computer

**[15:53]** soll entscheiden ist so eine Aussage

**[15:56]** warah oder nicht ne und vielleicht sogar

**[15:58]** inststruktiv dann auch den den Beweis

**[16:00]** führen ne und

**[16:01]** [Musik]

**[16:02]** um sich dem zu nähern braucht man dann

**[16:04]** so ein

**[16:05]** Modell weil wenn sie sich diese Aufgaben

**[16:08]** hier diese diese Punkte hier angucken

**[16:10]** werden Sie wahrscheinlich eingestehen

**[16:12]** das sind generelle Fragestellungen da

**[16:15]** spielt nicht so eine Rolle ob der

**[16:17]** Computer jetzt unter Windows Linux oder

**[16:19]** Apple läuft ne oder ob er 32 oder 64 GB

**[16:23]** RAM hat oder eine SSD Festplatte oder

**[16:25]** nicht das mag bei einem konkreten

**[16:27]** Problem vielleicht so ein Punkt sein

**[16:29]** dass das ne was ich Routenplanung oder

**[16:31]** so dass sie sagen noch ein bisschen mehr

**[16:33]** Speicher dann kriegt er eine deutsche

**[16:35]** Routenplanung hin okay aber so generell

**[16:37]** die Frage ob er denken kann ob er

**[16:39]** rechnen kann oder so da muss man

**[16:41]** abstrahieren ne und dann würde man sagen

**[16:43]** wenn ein bestimmter Computer das nicht

**[16:45]** so gut kann wä trotzdem bliebe die Frage

**[16:49]** übrig kannst denn wirklich kein Computer

**[16:51]** ne also ist das jetzt ein

**[16:52]** grundsätzliches Problem oder ist es nur

**[16:54]** schlecht programmiert od hat so wenig

**[16:56]** Speicher ne und dieses Modell

**[17:00]** achtet eben darauf wenn Sie so wollen

**[17:02]** also bei der bei der Festlegung des

**[17:03]** Modells hat man drauf geachtet dass

**[17:06]** solche nebensächlichen Fragen auch keine

**[17:08]** Rolle spielen also man hat es wirklich

**[17:09]** reduziert auf dieses rechnen können und

**[17:12]** das so simpel gefasst wie es nur geht

**[17:14]** das ist schon fast lächerlich simpel

**[17:16]** aber andererseits das ist ja of das

**[17:17]** geniale ne so so ein super einfaches

**[17:19]** Modell zu finden und wenn man dann sagen

**[17:21]** kann das Modell kann alles was ein

**[17:23]** Computer auch kann obwohl es so super

**[17:25]** simpel einfach ist ne dann hat man

**[17:27]** erstmal so ein starkes Werkzeug um Dinge

**[17:30]** zu beweisen und so sieht's aus ne also

**[17:32]** ein Modell für einen Computer ist

**[17:35]** ähnlich wie ein endlicher Automat

**[17:36]** allerdings hat dieser Computer auch

**[17:39]** einen richtigen Speicher sie ändern sich

**[17:41]** der endliche Automat hat zwar Zustände

**[17:43]** und damit kann er vielleicht doch mal

**[17:44]** Dinge abzählen oder vielleicht sogar ein

**[17:46]** bisschen rechnen aber auch nur so viel

**[17:47]** Zustände wie er eben hat das ist also

**[17:50]** wieer wie das Wort schon sagt sehr

**[17:52]** beschränkt an der Stelle ne also

**[17:55]** und hier haben wir eine solche

**[17:57]** Beschränkung nicht wir haben ein

**[17:59]** unendlich langes Band damit sagen wir

**[18:02]** auch schon mal wir machen nicht eine

**[18:03]** Turing Maschine mit 128 GB RAM oder so

**[18:06]** also könnte man aber wie gesagt das das

**[18:08]** würde ein jetzt nicht eine Theorie

**[18:10]** weiterhelfen wir sagen die hat so viel

**[18:12]** RAM wie sie braucht für irgendein

**[18:14]** Problem wir wollen nicht drüber

**[18:15]** diskutieren ob das jetzt aufwendig ist

**[18:17]** oder so wir sprechen nicht darüber wie

**[18:20]** lange die irgendwas macht die hat jetzt

**[18:21]** auch eh kein kein Takt oder so das ist

**[18:24]** letztlich ein Gedankenexperiment ne man

**[18:26]** kann natürlich aber auch bauen und simul

**[18:29]** bis auf die Tatsache wenn wir sie bauen

**[18:30]** oder simulieren hat sie kein unendlich

**[18:32]** langes Band ne dann sind wir natürlich

**[18:34]** beschränkt und dann auf diesem Band

**[18:36]** bewegt sich so ein

**[18:38]** schreiblesekopf sowas kennen Sie

**[18:40]** vielleicht haben Sie es mal gesehen beim

**[18:41]** Großvater oder so in ihrer Generation

**[18:44]** früher hatte man noch so Tonbänder al

**[18:45]** später auch noch Kassetten die haben Sie

**[18:47]** vielleicht schon mal gesehen aber bei

**[18:48]** diesen großen Tonbänder konnte man das

**[18:49]** richtig sehen wie das Band an so einem

**[18:51]** schreiblesekopf vorbeiläuft ne und eine

**[18:53]** Zeit lang wurden auch so Daten

**[18:54]** gespeichert von großen teuren Computern

**[18:57]** dann haben die sich so ruckartig hin und

**[18:59]** her bewegt diese Bänder und dann wurde

**[19:01]** da was drauf geschrieben das sehen Sie

**[19:03]** vielleicht so bei Filmen aus den 60er

**[19:04]** 70ern sieht man solche äh ja

**[19:08]** Speichereinheiten kommt auch nächst oder

**[19:10]** übernächste Woche wenn wir dann in den

**[19:11]** Bereich Hardware gehen heute ist also

**[19:13]** die Woche mit dem letzten Theorieteil

**[19:15]** wenn Sie das ein bisschen beruhigt oder

**[19:17]** andere s vielleicht auch traurig und

**[19:18]** wollten noch viel mehr Theorie machen

**[19:20]** okay also wir haben Schrei Lesekopf und

**[19:22]** der bewegt sich ob sich das Band bewegt

**[19:24]** oder der Kopf bewegt ist ja letztlich

**[19:25]** egal man muss es nur irgendwie festlegen

**[19:27]** begrifflich die sagen jetzt der Kopf

**[19:29]** bewegt sich nach links oder nach rechts

**[19:31]** okay was kann er da machen er kann

**[19:33]** solche Symbole finden also auf dem

**[19:34]** bandind Symbole gespeichert das ist

**[19:37]** unendlich groß wir können so ein Input

**[19:39]** auf dieses Band legen als Folge von

**[19:41]** Symbolen sowas wie wie ABBA oder so

**[19:43]** wieder mal hier in dem Beispiel

**[19:46]** aba und alle nicht überschriebene

**[19:49]** Symbole sind

**[19:51]** quasi leer und da muss man sich mal

**[19:53]** festlegen weil leer und so ähnlich das

**[19:56]** Problem wie im Rahmen wo wir auch schon

**[19:57]** sagt bit es an oder aus aber es kann

**[20:00]** nicht irgendwie leer sein hier wird dann

**[20:02]** festgelegt es gibt überall ein Symbol

**[20:04]** namens

**[20:05]** blank das ist direkt übersetzt wä das am

**[20:08]** ersten das spacezeichen habe ich ein

**[20:10]** englisches Wort durch ein anderes

**[20:11]** englisches Wort übersetzt ne aber

**[20:13]** Leertaste ne ähm da das mit der mit dem

**[20:16]** Lehrzeichen etwas schwierig ist äh haben

**[20:19]** sich die meisten Autoren auf dieses Hash

**[20:21]** Symbol für blank geeinigt und wir machen

**[20:22]** das ja auch so ne weil wir wollen uns

**[20:25]** nicht ablenken lassen jetzt von solchen

**[20:27]** Kleinigkeiten wie welches Symbol

**[20:28]** aussieht es geht ja hier um eine

**[20:30]** grundsätzliche Idee also überall ist

**[20:32]** dieses blank Symbol was wie dieses ne

**[20:34]** von Hashtag ne dieses dieses Symbol

**[20:36]** dieses Hash Symbol ist dann überall

**[20:38]** gespeichert wenn ich also irgendwo zum

**[20:39]** Band gehe und war da noch nie finde ich

**[20:41]** immer ein solches blank Symbol das kann

**[20:43]** ich dann aber überschreiben ne und

**[20:45]** ansonsten kann ich natürlich auch lesen

**[20:47]** und wie arbeitet eine solche Turing

**[20:49]** Maschine ja mit einem Turing Programm

**[20:52]** das ist ziemlich F sagen coole

**[20:55]** Programmiersprache da ist nämlich völlig

**[20:57]** egal in welcher Reihenfolge die

**[20:58]** Anweisung stehen das geht auch nur dort

**[21:01]** das liegt daran dass das letztlich so

**[21:02]** eine Art

**[21:04]** ja ist lich eine Tabelle wo ich etwas

**[21:06]** auffinde ne und da ich diese Stelle

**[21:08]** suchen muss um was zu finden ist egal wo

**[21:10]** steht ne das geht natürlich nicht in

**[21:12]** Java oder oder Sampler oder anderen

**[21:14]** Sprachen dass Sie einfach die

**[21:15]** Reihenfolge der Befehle vertauschen also

**[21:17]** können sie machen aber dann wird sich

**[21:19]** das Programm regelmäßig stark verändern

**[21:21]** oder halt völlig nutzlos werden und da

**[21:23]** sehen sie eine Tabelle mit fünf Spalten

**[21:27]** und zwar befindet sich eine Maschine

**[21:28]** immer in einem Zustand genau wieer

**[21:30]** endlich Automat also gibt's nch nicht

**[21:31]** einen wesentlichen Unterschied er liest

**[21:34]** auch ein Zeichen oder in dem Fall sie

**[21:35]** liest auch ein Zeichen wieder Automat

**[21:37]** und wechselt dann in einen neuen Zustand

**[21:40]** das kannten wir auch ne aber jetzt kommt

**[21:43]** das neue das Zeichen wird danach auch

**[21:45]** geschrieben also muss nicht sehen hier

**[21:48]** auch Beispiele wird das einfach stehen

**[21:49]** gelassen das haben wir oft ne aber man

**[21:51]** könnte es durch was anderes

**[21:52]** überschreiben man kann dieses RAM auch

**[21:54]** wirklich nutzen um was zu speichern

**[21:56]** dieses unendlich lange Band und man

**[21:58]** bewegt sich ne wir sagen dann links

**[22:01]** rechts oder stehen bleiben da machen

**[22:03]** meistens so ein Strich ne und so kann

**[22:05]** ich eben diese Maschine irgendwas

**[22:07]** abarbeiten lassen ne die kann ein Wort

**[22:09]** von links nach rechts irgendwie

**[22:10]** abarbeiten wie ein

**[22:12]** endlicher Automat dann wäre das immer

**[22:14]** rechts dass die Anweisung in der fünften

**[22:16]** Spalte sie wissen ein endlicher Automat

**[22:19]** wenn der z. ein Wort liest aus 100

**[22:21]** Zeichen dann geht er auch 100 Schritte

**[22:23]** durch ist auch die Laufzeit wenn Sie so

**[22:25]** wollen ist dann 100 Schritte und dann

**[22:27]** ist er fertig hat ein Endzustand oder

**[22:29]** nicht ne die Touring Maschine hat nicht

**[22:32]** solche festgelegten Laufzeiten die kann

**[22:35]** also da auch hin und hergehen und das

**[22:36]** muss sie auch für manche Berechnungen

**[22:38]** also W sie überlegen z.B zwei Zahlen zu

**[22:40]** multiplizieren ne kenn sie mit Zettel

**[22:42]** und Stift oder so da muss man öfters mal

**[22:45]** da irgendwas hin und her rechnen das

**[22:47]** geht nicht dass man einfach die beiden

**[22:48]** Faktoren liest und hat plötzlich das

**[22:50]** Ergebnis jedenfalls die gengigen

**[22:52]** Algorithmen brauchen mehr Rechenzeit und

**[22:54]** sowas muss die Maschine eben auch können

**[22:57]** okay sie kann sogar endlos laufen und da

**[23:00]** sehen sie das Programm also wenn Sie ein

**[23:01]** a liest in S0 lässt sie das a stehen

**[23:03]** geht nach rechts liest sie ein blank in

**[23:05]** Zustand S0 ne das ist dann auch der

**[23:08]** Startzustand wir definieren es gleich

**[23:09]** noch mal formal l ja blank ne dann geht

**[23:12]** sie in Zustand se so bezeichnen wir

**[23:14]** meistens den Endzustand ne und im

**[23:17]** nendzustand hält die Maschine auch an

**[23:19]** unserer

**[23:21]** Vorstellung ich sag noch gleich was dazu

**[23:23]** warum das so wichtig ist mit dem

**[23:24]** Anhalten das blank lässt sie astehen und

**[23:26]** geht nach rechts sie kann auch ein B

**[23:28]** lesen im Zustand S0 dann geht sie ein

**[23:30]** Zustand S1 lässt das B stehen und geht

**[23:33]** nach links ne das ist hier also ein steh

**[23:36]** der Ausriss ist also ein Teil eines

**[23:38]** turingprogramms ne das Anhalten spielt

**[23:41]** eine besondere Rolle of wir die Aufgabe

**[23:44]** so gestellt dass die Maschine

**[23:45]** Entscheidung treffen soll und im Falle

**[23:48]** einer positiven Entscheidung hält sie an

**[23:50]** im Falle einer negativen Entscheidung

**[23:52]** läuft sie endlos ne wir können das also

**[23:55]** auch direkt konstruieren durch so ein

**[23:57]** Stoppbefehl

**[23:58]** wir legen vorher meistens fest es gibt

**[24:00]** Endzustände eigentlich braucht man auch

**[24:02]** nur einen und wenn sie in diesen

**[24:04]** Endzustand dann gerät ne dann hält sie

**[24:08]** auch an und akzeptiert diese Eingabe ne

**[24:11]** das ist so eine vereinfachte Vorstellung

**[24:12]** das wird doch mathematisch so gefasst

**[24:14]** damit man sich wirklich aufs Wesentliche

**[24:16]** konzentrieren kann wenn Sie also wollen

**[24:18]** dass die Maschine etwas nicht akzeptiert

**[24:20]** schicken Sie sie in endlos Schleife wir

**[24:22]** machen das oft so dass dann einfach ein

**[24:24]** Befehl fehlt ne also wenn sowas ist wie

**[24:27]** was ich s2c und da gibt's aber keinen

**[24:29]** Befehl für s2c wird das so behandelt wie

**[24:33]** Endlosschleife nicht anhalten sterben

**[24:35]** das kann man irgendwie nennen wie man

**[24:37]** will beim Automaten hatten wir das

**[24:38]** ehählich mit dem toten Zustand ne das

**[24:40]** machen wir hier auch ne dann können wir

**[24:42]** uns auf das Wesentliche

**[24:45]** konzentrieren gut das ist so simpel das

**[24:48]** muss man fast nicht mathematisch fassen

**[24:50]** denken Sie vielleicht wir machen es aber

**[24:52]** trotzdem aber es ist auch sinnvoll we es

**[24:54]** gibt ja immer irgendwelche wieder

**[24:56]** Randbedingungen ähm eine türingmaschine

**[24:59]** ist ein siebentupel nicht erschrecken äh

**[25:02]** es ist aber jetzt auch nicht viel größer

**[25:04]** als diese mathematischen Definition der

**[25:06]** anderen Objekte die wir hatten ne so wie

**[25:08]** Automaten Grammatiken und man kann es

**[25:10]** relativ praktisch anfassen ne gibt auch

**[25:13]** ein Online Simulator verwenden wir auch

**[25:14]** mal in der Übung ne aber okay einmal

**[25:16]** müssen wir d durch ein siebchupel so was

**[25:18]** haben wir jetzt hier wir haben wieder

**[25:19]** die Zustände das kennen wir schon wir

**[25:21]** haben so ein Eingabe Alphabet Sigma ne

**[25:23]** also sie merken hier ist Input und

**[25:24]** Output als Gedanke Input steht auf

**[25:27]** diesem Band und wenn die Maschine fertig

**[25:29]** ist wenn sie stoppt hat hat sie auch ein

**[25:31]** Output auf dem Band hinterlassen das

**[25:33]** kann sich vom Input unterscheiden wenn

**[25:35]** es nicht gerade sowas ist wie F von n =

**[25:37]** n oder so ne ja also ein Input Alphabet

**[25:40]** wenn Sie wollen eingabealphabet

**[25:42]** Sigma jetzt gibt's hier noch ein zweites

**[25:45]** Alphabet Gamma das ist aber nicht sowas

**[25:48]** riesengroßes jetzt für Ihre Vorstellung

**[25:50]** sondern die die Idee ist dass ich noch

**[25:53]** ein paar weitere Symbole brauche kann

**[25:55]** z.B sein die Maschine macht irgendwas

**[25:56]** wieder mit as und BS kopiert vielleicht

**[25:59]** eine Folge von A oder wandelt die um in

**[26:01]** BS irgendwie so eine einfache Aufgabe

**[26:03]** und dann ist manchmal gut wenn sie sowas

**[26:05]** machen kann wie z.B auf dem Band so so

**[26:08]** ein Stopper setzen sagen bis dahin gehe

**[26:10]** ich mal da setze ich jetzt z.B mal ein C

**[26:12]** hin und immer wenn ich zum C komme laufe

**[26:14]** ich zurück ne das ist so mein

**[26:16]** persönlicher Merker und um solche Ideen

**[26:20]** zu ermöglichen beschränken wir das

**[26:22]** Alphabet also nicht auf Sigma sondern

**[26:24]** sagen da können weitere Symbole drin

**[26:26]** sein einfach zum Arbeit deswegen heißt

**[26:28]** do arbeitsalphabet da Gehör Z das blank

**[26:30]** auch hinzu das blank spielt meistens

**[26:33]** keine Rolle in der Sprache die wir z.

**[26:35]** erkennen oder mit der wir was rechnen

**[26:37]** wollen deswegen ist das hier ein Gamma

**[26:39]** drin und dann eben nicht ein Sigma okay

**[26:42]** es gibt diese überführungsfunktion hat

**[26:44]** ich schon gezeigt so eine Tabelle

**[26:45]** letztlich mit fünf Spalten die immer

**[26:47]** sagt wo es hingeht ne dieses blank

**[26:50]** Symbol wird hier mit festgelegt damit

**[26:51]** wir wissen wie es heißt ne und dann

**[26:53]** gibt's eine Menge von nzuständen ja und

**[26:56]** dann seht das ganze wie eben schon

**[26:59]** dargestellt oder eben auch analog zu

**[27:01]** einem endlichen Automaten ich bin einem

**[27:03]** Zustand bin in einer Position auf dem

**[27:06]** Band lese dort ein Zeichen und dann sagt

**[27:09]** mir Delta mein neuen Zustand das Zeichen

**[27:12]** was ich schreibe und ob ich mich nach

**[27:15]** links oder rechts bewege oder stehen

**[27:18]** bleibe auch an dieser Stelle sie werden

**[27:20]** sich vielleicht damit beschäftigen dass

**[27:21]** auch googleen Beispiele finden da

**[27:23]** stellen Sie schnell fest dass sich die

**[27:25]** ting Maschine in vielen Beispielen und

**[27:27]** Büchern so ein bisschen unterscheiden

**[27:30]** das ist natürlich für für Anfänger auft

**[27:32]** so ein kleiner Schreck dass sie sagen ja

**[27:34]** was denn jetzt ne Z finden Sie welche

**[27:36]** die können nur links rechts die können

**[27:38]** nicht stehen bleiben noch ein bisschen

**[27:39]** weiter eingeschränkt andere wiederum

**[27:42]** haben wir gleich zwei Bänder sag mal so

**[27:43]** eine zweibahn Touring Maschine da kann

**[27:45]** man leichter Zwischenergebnisse irgendwo

**[27:47]** ablegen und woanders

**[27:48]** speichern warum ist man da relativ

**[27:51]** flexibel weil man relativ schnell

**[27:53]** feststellt wenn man sich theoretisch

**[27:55]** damit beschäftigt dass die alle gleich

**[27:57]** wden wertig sind und um irgendwelche

**[27:59]** theoretischen Ergebnisse zu zeigen ist

**[28:01]** es vielleicht manchmal netter eine

**[28:03]** andere Variante eine Maschine zu nehmen

**[28:06]** für sie leider verwirrend also nicht

**[28:08]** erschrecken wenn die so ein bisschen was

**[28:09]** anderes können für uns gilt diese

**[28:12]** Definition und auch die Beispiele die

**[28:14]** wir gleich sehen also bitte nichts

**[28:16]** anderes machen nichts dazu nehmen keine

**[28:17]** anderen Bezeichner ne und wenn sie sich

**[28:20]** irgendwas ergogeln einfach dann für sich

**[28:22]** so ein bisschen so ähnlich wie Dialekte

**[28:24]** bei Programmiersprachen für sich

**[28:26]** übersetzen das geht dann aber auch immer

**[28:28]** okay also links rechts und auch

**[28:30]** stehenbleiben erlauben wir das ganze

**[28:32]** gibt's noch mal nicht deterministisch

**[28:33]** also dann hat sie eine Auswahl von

**[28:35]** verschiedenen folgezuständen das ist

**[28:37]** ähnlich wie am NDA das brauchen wir aber

**[28:39]** erstmal nicht so weit beleuchten weil

**[28:41]** auch hier gibt es so eine Äquivalenz ne

**[28:43]** also die Maschine kann nicht wirklich

**[28:45]** mehr nur weil sie nicht deterministisch

**[28:47]** ist

**[28:48]** man könnte sagen sie ist nur extrem viel

**[28:51]** schneller aber darum geht's ja heute

**[28:53]** nicht okay also das ist wie gesagt die

**[28:56]** mathematische Definition

**[28:58]** und diese überführungsfunktion die

**[29:01]** nennen wir eben Programm weil es hier

**[29:03]** gut passt also Eining masaschine folgt

**[29:06]** einem Programm da ist diese ja ist diese

**[29:08]** Bezeichnung einfach nahliegender und das

**[29:11]** besteht aus diesen fünf Tupeln einfach

**[29:13]** wir hatten vorher eine Tabelle mit fünf

**[29:15]** Spalten und jede Zeile ist natürlich

**[29:16]** dann ein fünftubel ne also immer Alter

**[29:18]** Zustand Gelesenes Zeichen neuer Zustand

**[29:21]** geschriebenes Zeichen und Bewegung ne

**[29:23]** links rechts oder keine Bewegung und

**[29:26]** deswegen fünftupel schreiben oder emer

**[29:28]** als Tabelle schreiben das nennen wir

**[29:30]** dann Anweisungen und

**[29:32]** ähm dann können wir uns vorstellen wie

**[29:34]** das diese Bemerkung steht also die

**[29:36]** Maschine wechselt von einem Zustand zum

**[29:39]** nächsten und bewegt sich dabei auf

**[29:41]** diesem Band ne und

**[29:44]** der bandinhalt kann sich dann nach und

**[29:46]** nach ändern auch der aktuelle Zustand

**[29:49]** kann sich ändern und irgendwann stoppt

**[29:51]** sie eben wir schreiben dann auf die

**[29:53]** Tabelle einfach Stopp rein damit es

**[29:55]** gemeint sie geht über ein Zustand und

**[29:58]** hält

**[30:00]** an okay da sehen sie z.B unten das Band

**[30:03]** und da ist jetzt gerade die Maschine in

**[30:05]** S0 hat sich da irgendwie ganz weit nach

**[30:07]** rechts bewegt zum dritten blank weil

**[30:09]** immer wenn sie irgendwo hingeht wo

**[30:10]** nichts ist noch nichts ist findet sie

**[30:12]** ein blank und kann dann irgendwas machen

**[30:15]** also dadurch kann sie auch we ich eine

**[30:17]** kleine Eingabe haben gemessenen Symbolen

**[30:19]** und eine große Ausgabe produzieren indem

**[30:21]** sie ganz viele von diesen Blanks auch

**[30:24]** überschreibt gut

**[30:28]** und jetzt mal erstmal ein super simples

**[30:31]** Beispiel hier sehen Sie eine Maschine

**[30:33]** die hat wirklich nur zwei Anweisungen ne

**[30:36]** die ist auf so eineem Band auf dem Band

**[30:38]** ist aba ne und ansonsten unendlich viele

**[30:41]** lässymbole Links und genauso viele

**[30:44]** rechts ne die startet auf diesem a und

**[30:46]** dann wird die erste Anweisung gelesen

**[30:49]** also die greift hier weil da steht drin

**[30:52]** s0a

**[30:53]** s1ar also habechen Kunstpause beim Lesen

**[30:56]** gemacht S0 a ist sozusagen das was ich

**[30:58]** suchen muss ich bin im Zustand S0 ich

**[31:01]** lese ein a dann muss ich den Zustand S1

**[31:03]** gehen das a stehen lassen mich nach

**[31:05]** rechts bewegen ne damit ist dieser

**[31:08]** untere Fall gemeint das nennen wir auch

**[31:09]** eine Konfiguration also die Maschine

**[31:11]** wechselt von der Startkonfiguration das

**[31:14]** ist hier ungefähr in der Mitte auf der

**[31:15]** Folie in diese zweite Konfiguration

**[31:18]** unten auf der Folie jetzt ist sie im

**[31:20]** Zustand S1 und sieht ein B da greift

**[31:24]** jetzt diese andere Anweisung da steht

**[31:26]** drin s ein B dann gehe wieder in den

**[31:28]** Zustand S0 lass das B stehen und beweg

**[31:32]** dich nach

**[31:33]** links dann merken wir exakt mit diesem

**[31:35]** Befehl haben wir wieder die obere

**[31:37]** Konfiguration erreicht ne das dann geht

**[31:40]** natürlich endlos so weiter diese

**[31:42]** Maschine ist also nicht sonderlich

**[31:44]** beeindruckend sie macht einfach eine

**[31:47]** Endlosschleife also sie führt diese

**[31:49]** Endlosschleife durch sie wechselt immer

**[31:51]** von A auf B hin und her und zwischen

**[31:54]** Zustand S0 und S1 das erkennt wir sehr

**[31:57]** schnell dass ansonsten ja nichts

**[31:59]** passiert auf diesem Band oder bei diesen

**[32:01]** Zuständen und

**[32:03]** ähm merken also okay diese Maschine die

**[32:05]** stoppt schon mal nicht das heißt mit

**[32:08]** diesem Programm und dieser Eingabe wird

**[32:10]** sie niemals stoppen und was auch gleich

**[32:13]** noch mal formal definiert wird das heißt

**[32:15]** dieses Wort wird sie auch nicht erkennen

**[32:17]** nicht

**[32:18]** akzeptieren gut das jetzt noch nicht so

**[32:22]** beeindruckend ne weil wir wollen

**[32:24]** vielleicht mehr als nur endlos Schleifen

**[32:25]** programmieren aber es geht ja mal ums

**[32:28]** Prinzip aber damit sie nicht gleich ganz

**[32:31]** enttäuscht sind jetzt wirklich malmer

**[32:32]** eine Maschine die was richtiges macht

**[32:34]** nicht so ganz trivial endlos läuft und

**[32:37]** zwar soll die das machen was auch ein

**[32:39]** endlicher Automat schon kann also den

**[32:41]** könnten sie wahrscheinlich auch ein

**[32:42]** Übung sofort hinschreiben und zwar

**[32:45]** Wörter über ab und die sollen mit B

**[32:47]** beginnen und mit B

**[32:51]** enden und dann ist auch klar dass und

**[32:54]** einzelnes B soll auch akzeptiert werden

**[32:56]** ne steht da glaube ich irgendwo aber

**[32:58]** jedenfalls so meine Erinnerung genau

**[33:00]** merkt man auch also unten links ist die

**[33:01]** Sprache noch mal als

**[33:03]** als sprachprodukt und Vereinigung

**[33:05]** geschrieben ne also irgendein Wort im

**[33:07]** infix links ist ein B rechts ist ein B

**[33:11]** oder das alleinstehende B das wird ja

**[33:13]** extra noch mal aufgeführt das soll die

**[33:15]** akzeptierte Sprache sein mitm Automaten

**[33:18]** kein Problem mit der Turingmaschine auch

**[33:20]** kein Problem aber beim ersten Mal muss

**[33:22]** man nlich mal drüber nachdenken wie geht

**[33:24]** das denn ne und da sehen sie jetzt links

**[33:27]** oben das Programm ne wie gesagt wir

**[33:29]** starten immer in S0 und auch das wird

**[33:31]** gleich noch formalisiert aber auch das

**[33:33]** kann ich wieder schon verraten wir

**[33:35]** starten immer mit dem ersten Zeichen der

**[33:37]** Eingabe also ganz links das muss man

**[33:41]** einfach nur festlegen ne also Maschinen

**[33:42]** sind nicht schlechter wenn sie auch

**[33:43]** immer ganz rechts starten würden oder

**[33:45]** mittendrin aber natürlich definiert man

**[33:47]** das mal dann muss man das nicht jedes

**[33:49]** Mal dazu sagen okay als die Maschine

**[33:51]** wird immer gestartet in S0 und auf dem

**[33:53]** ersten Symbol der Eingabe in dem Fall

**[33:57]** wenn wir so ein Beispiel ne BAB würde

**[33:59]** sie also gestartet werden auf diesem

**[34:02]** ersten B ne was weiter links ist gut und

**[34:06]** dann sehen wir was sie so macht ne z.B

**[34:09]** bei s0b geht sie in den Zustand

**[34:12]** S1 und das ist falsch sehe ich gerade

**[34:17]** Moment geht sofort weiter DAF ich

**[34:20]** irgendeine notkorrektur gemacht und dann

**[34:22]** ein Fehler

**[34:23]** eingebaut mal schauen viicht gar nicht

**[34:26]** verraten soll senfehler finden aber

**[34:27]** jetzt habe ich es ja schon verraten dann

**[34:29]** bleiben wir mal

**[34:30]** dabei so sind wieder da okay in Zustand

**[34:34]** S0 1b geht sie in S2 hier diese

**[34:37]** Besonderheit tatsächlich S1 und S2

**[34:40]** brauche ich ja und geht nach rechts was

**[34:43]** ist also die Idee die Maschine merkt

**[34:45]** sich schon mal dass ein Wort mit B

**[34:47]** angefangen hat wenn es nicht mit B

**[34:49]** anfängt dann gilt ja die erste Zeile ne

**[34:52]** s0a s0a keine Bewegung die erste Zeile

**[34:56]** schickt die Maschine ganz dreist direkt

**[34:59]** in der Endlosschleife liest du dein a am

**[35:02]** Anfang bleib da und mach weiter dann

**[35:06]** liest du wie wieder ein a am Anfang dann

**[35:08]** bleibst Du da und machst weiter ne und

**[35:10]** das geht natürlich unendlich oft

**[35:12]** also ja das sagt eben diese Zeile aus

**[35:16]** später lassen wir die einfach weg und

**[35:18]** sagen okay s0a gibt es nicht dann wird

**[35:20]** die Maschine nicht anhalten sondern

**[35:22]** direkt das Wort ablehnen Endlosschleife

**[35:25]** gehen aber hier ist noch mal ganz exp

**[35:26]** zieht ne also bevor wir die die

**[35:28]** Erleichterungen einführen wird also die

**[35:30]** Endlosschleife wirklich programmiert mit

**[35:32]** s0a okay s0b ist sch erstmal schön dann

**[35:35]** geht's in Zustand S2 und im Zustand S2

**[35:39]** sehen sie kann die Maschine ja auch

**[35:40]** wieder und geht nach rechts vorher ne

**[35:42]** kann die Maschine auch wieder a und BS

**[35:44]** lesen und beides akzeptiert sie quasi

**[35:48]** auch im Sinne von die geht nicht sofort

**[35:50]** in der Endl Schleife also zunächst hält

**[35:53]** sie sich das offen unterscheidet aber A

**[35:56]** und B

**[35:57]** sie geht immer nach rechts aber wenn Sie

**[36:00]** ein B liest bleibt sie in S2 wenn Sie

**[36:02]** ein a liest geht sie zurück nach S1 ne

**[36:07]** warum na ja ihr ist ja letztlich egal ob

**[36:11]** zwischen dem ersten und dem letzten B

**[36:13]** viele a viele BS oder irgendeine

**[36:15]** Mischung ist sie muss immer nur sich

**[36:17]** merken was war denn zuletzt da ne weil

**[36:21]** falls danach ein blank kommt dann ist

**[36:23]** schon wichtig zu wissen komme ich von

**[36:25]** dem B das wä der Gute Fall oder komme

**[36:28]** ich von dem a das wäre der schlechte

**[36:29]** Fall dann endet das Wort ja nicht mit B

**[36:31]** das muss ich unterscheiden können

**[36:33]** deswegen gibt's jetzt zwei verschiedene

**[36:35]** Zustände sie wandert aber einfach nur

**[36:37]** das ganze Wort ab sie sucht das Ende des

**[36:39]** Wortes könnte man sagen ne nur sie denkt

**[36:42]** nicht mit ne also wir sind hier im

**[36:44]** Bereich Algorithmik super einfache

**[36:47]** Anweisungen einfacher als die

**[36:49]** türingmaschine geht's auch nicht das ist

**[36:50]** ja gerade die Grundidee ein Modell was

**[36:52]** so einfach ist dass es gerade so einen

**[36:54]** Computer ermöglicht wahrscheinlich zweif

**[36:56]** sogar einige von ihnen dass das ein

**[36:58]** richtiger Computer ist das muss man auch

**[37:00]** erstmal durch ein paar Beispiele man

**[37:03]** kann es z. über grundreichen Art und

**[37:05]** assempler Befehle verifizieren dass man

**[37:06]** merkt ja okay die kann wirklich das was

**[37:08]** meine CPU auch kann und damit ist es ein

**[37:10]** Computer wenn s es noch nicht glauben

**[37:12]** glauben Sie es einfach mir das ist

**[37:14]** wirklich genauso mächtig wie ein

**[37:16]** richtiger Computer okay also wie gesagt

**[37:18]** a und BS im Zustand S2 sie geht nach

**[37:21]** rechts und irgendwann trifft sie das

**[37:24]** blank ja beim blank ist wichtig komme

**[37:27]** ich von dem B da war ich im Zustand

**[37:30]** S2 also S2 blank dann gehe ich in

**[37:33]** Endzustand se lass das blank stehen und

**[37:36]** stoppe damit ne und wenn nicht ne also

**[37:40]** wenn ich S1 blank lese dann muss ich

**[37:43]** eine Endlosschleife gehen und da ist

**[37:45]** hier schon die ne no nicht die

**[37:47]** Vereinfachung explizit drin S1 blank S1

**[37:50]** blank keine Bewegung da wird hier

**[37:52]** explizit die Endlosschleife

**[37:54]** definiert

**[37:55]** also als Anweisung hier vorgegeben ne

**[37:59]** später lass mir das weg aber das erste

**[38:00]** Beispiel war noch vollständig

**[38:03]** aufgeschrieben okay jetzt müssen wir

**[38:05]** gucken ob dieser Sonderfall das

**[38:06]** alleinstehende B ob das gut geht das war

**[38:09]** eben meine schnelle notkorrektur das

**[38:11]** geht gut s0b geht nach S2 und S2 würde

**[38:16]** ich ja sofort das blank finden weil ich

**[38:17]** vorher noch nach rechts gehe S2 blank

**[38:20]** ist aber der gute Fall mit dem

**[38:21]** Endzustand und Stopp also auch das

**[38:23]** funktioniert also die Maschine

**[38:25]** akzeptiert alleinstehendes B sie wird

**[38:28]** jede Folge von BS akzeptieren weil s

**[38:30]** immer Zustand S2 ist und dann aufs blank

**[38:32]** trifft und sie wird auch alles

**[38:35]** akzeptieren wo ein a eingestreut ist

**[38:37]** solange das a nicht ganz am Anfang oder

**[38:39]** ganz am Ende steht also beides muss

**[38:41]** ausgeschlossen sein und das ist aber

**[38:43]** auch die Definition dieser Sprache ne

**[38:45]** beliebige Wörter die mit B beginnen und

**[38:47]** mit B

**[38:50]** enden sollte man übrigens das leere Wort

**[38:52]** lesen dann wäre das hier S0 blank ne

**[38:55]** also wenn ich keine eingab gab hab dann

**[38:57]** trifft die Maschine bei S0 auf ein blank

**[39:00]** dann enthält das ganze Band auch nichts

**[39:02]** anderes als Blanks und diese konkrete

**[39:05]** Maschine würde dann auch endlos laufen

**[39:07]** sie sie lehnt das leere Wort also auch

**[39:09]** ab und das ist auch richtig so weil wir

**[39:12]** fordern ja mindestens ein B also das ist

**[39:15]** jetzt hier also keine keine zu

**[39:19]** ignorierende Ausnahme sie muss es

**[39:20]** richtig machen aber sie macht es auch

**[39:21]** richtig ja okay wie gesagt im gelben

**[39:25]** Kasten steht da schon später lassen wir

**[39:27]** die Befehle Weg die nur dazu führen dass

**[39:28]** sie danach endlos läuft dann stellen wir

**[39:31]** uns das wieder vor wie so ein Toten

**[39:32]** Zustand und müssen die nicht immer

**[39:35]** explizit

**[39:38]** aufschreiben gut die Maschine kann also

**[39:41]** so ein bisschen

**[39:42]** was um das aber noch zu formalisieren

**[39:44]** ich habe das jetzt schon gesagt sie

**[39:45]** akzeptiert ein Wort sie akzeptiert nicht

**[39:47]** ein Wort das müssen wir einmal noch

**[39:49]** mathematisch fassen das ist jetzt hier

**[39:51]** aber nicht mehr so schwierig wir müssen

**[39:52]** nur sagen die Maschine wird gestartet

**[39:54]** und es gibt ein Schritt weisen Übergang

**[39:57]** in ein Endzustand das kann man machen

**[40:01]** dazu muss man diese

**[40:03]** Zwischenzustände die ja nicht nur den

**[40:05]** Zustand an sich sondern auch das das

**[40:07]** Ergebnis das Zwischenergebnis auf dem

**[40:08]** Band betreffen mal kurz bezeichnen das

**[40:11]** nennen wir Konfiguration ich hate das

**[40:14]** Wort auch schon verwendet sie können

**[40:15]** sich das vorstellen wenn sie so ein

**[40:16]** bisschen Ahnung haben z. virtuellen

**[40:18]** Maschinen wenn Sie noch keine Ahnung

**[40:20]** haben spätestens im dritten Semester

**[40:22]** machen sie das bei Betriebssystem recht

**[40:24]** ausführlich ne da können sie jeder Zeit

**[40:26]** so ein Snapshot machen also jefalls bei

**[40:28]** den meisten hyperweisern das heißt sie

**[40:30]** können die Maschine einfach einfrieren

**[40:32]** ne und dann wird sozusagen der Zustand

**[40:34]** der CPU und der Inhalt des RAMs also das

**[40:37]** virtuellen Rams der Maschine eventuell

**[40:39]** noch von anderen

**[40:42]** veränderbaren ja Bestandteilen wird

**[40:44]** einfach eingefroren und gespeichert so

**[40:46]** als beitfolge Datei und fertig und Sie

**[40:48]** können jederzeit wieder starten in

**[40:50]** diesem Zustand also quasi so wirklich

**[40:53]** einfrieren bis ins bit genau einfrieren

**[40:55]** und und auch dann duplizieren z.B ne und

**[40:59]** wieder starten und das gibt es hier auch

**[41:02]** hier nur viel simpler weil die Maschine

**[41:04]** hat ja nicht so viel der hat ja nur

**[41:05]** Zustand und Band also das wird

**[41:07]** festgehalten als Konfiguration das

**[41:10]** schreibt man so wie es da unten ist AS1

**[41:12]** BA das heißt es wird notiert der Zustand

**[41:16]** in die Maschine jetzt gerade ist ne also

**[41:19]** der Zustand der jetzt in nächsten Befehl

**[41:20]** sonst beschrieben hätte

**[41:23]** und was links vom Band ist also links

**[41:26]** von dem schreiblesekopf auf dem Band ist

**[41:27]** und rechts vom schreiblesekopf auf dem

**[41:29]** Band ist und da muss man sich nur

**[41:31]** entscheiden was ist mit dem Zeichen

**[41:33]** direkt unterm schreiblesekopf ne und das

**[41:36]** wird rechts zugeordnet weil es ohnehin

**[41:38]** das nächste zu verarbeitende Zeichen ist

**[41:40]** das ist eine sinnvolle Schreibweise also

**[41:43]** können wir diese Maschine die gerade aba

**[41:45]** verarbeitet und im Zustand S1 ist und

**[41:47]** gerade dieses B im Begriff ist zu

**[41:50]** verarbeiten die können wir so einfrehen

**[41:52]** und sagen Konfiguration ist AS1 BA

**[41:57]** okay dann haben wir da einfach eine

**[41:59]** kurze Bezeichnung für nenn das

**[42:00]** Konfiguration warum macht man das jetzt

**[42:02]** können wir eine Folge von Konfiguration

**[42:04]** angeben und den Endzustand ansteuern und

**[42:07]** das brauchen wir eben für die Definition

**[42:09]** mehr ist es auch nicht hier so ein

**[42:11]** bisschen informell aber das geht noch

**[42:14]** gut also es ist schon noch wohl

**[42:16]** definiert also wieder eine Relation ich

**[42:18]** kann von einer Konfiguration in die

**[42:20]** andere gehen indem ich so eine Anweisung

**[42:23]** ausführe und bei der Ausführung der

**[42:26]** Weisung wird eventuell auch das Zeichen

**[42:28]** ersetzt durch ein anderes und der

**[42:30]** Zustand kann sich ändern ne und dann bin

**[42:32]** ich in der nächsten

**[42:34]** Konfiguration das kann ich machen einmal

**[42:36]** zweimal dreimal vielleicht auch 1usend

**[42:38]** mal jetzt habe ich wieder wie Sie sehen

**[42:39]** K1 bis kN ist so eine Kette da gibt's

**[42:42]** extra so ein Symbol und das sagt jetzt

**[42:45]** wird eine Anweisung ausgeführt um die

**[42:47]** nächste Konfiguration zu gelangen will

**[42:50]** direkt sagen das Symbol na ja sollte

**[42:53]** manich als Professor nicht sagen aber in

**[42:54]** dem Fall bin ich ganz offen brauchen Sie

**[42:56]** sich auch nicht merken es wird wirklich

**[42:58]** nur für diese Definition verwendet um zu

**[43:00]** sagen am Ende bin ich in dem nendzustand

**[43:03]** also in dieser Vorlesung verwenden wir

**[43:04]** es nicht weiter außer für diese

**[43:06]** Definition am Ende bin ich im

**[43:07]** nendzustand irgendwas ist no auf dem

**[43:10]** Band ne das ist egal we hier geht's noch

**[43:13]** nicht um Output auf dem Band sondern nur

**[43:14]** um das Ob sie stehen bleibt oder nicht

**[43:17]** ne und das wird hier angedeutet durch wo

**[43:20]** steht's ja Alpha s Beta ne Alpha ist

**[43:24]** irgendwas auf dem Band Wetter ist

**[43:26]** irgendwas auf dem Band und S ist aber

**[43:28]** ein Endzustand der ist Element F also

**[43:30]** der Menge der

**[43:31]** Endzustände und wenn das gelingt dann

**[43:35]** wird das Wort

**[43:36]** akzeptiert also immer dann wenn durch an

**[43:39]** durch Ausführung aller Anweisungen ein

**[43:42]** Endzustand erreicht wird wird das Wort

**[43:45]** das Wort ist am Anfang mit S0 steht auf

**[43:47]** dem Band als Input wird dieses Wort

**[43:50]** akzeptiert das ist deswegen übrigens so

**[43:53]** etwas lockerer formuliert wem das gerade

**[43:57]** auffällt das kann man auch für

**[43:58]** nichtdeterministische Maschinen dann

**[44:00]** heranziehen die können also

**[44:01]** zwischendurch mal raten sie machen das

**[44:03]** eine oder das andere aber auch dann kann

**[44:05]** ich ja sagen wenn es gelingt ein

**[44:07]** Endzustand zu erreichen akzeptiere das

**[44:09]** Wort also das heißt die Definition

**[44:13]** die gilt für beide Fälle aber wie gesagt

**[44:15]** die nichtdeterminischen schmaschinen

**[44:17]** können Sie für bis auf weiteres

**[44:19]** ignorieren und es geht hier um das große

**[44:21]** Ganze ne wir nehmen also ruhig immer

**[44:23]** eine deterministing machine und die

**[44:25]** macht ja immer ein Schritt und es ist

**[44:27]** ganz genau festgelegt was danach

**[44:30]** passiert z.B diese Sprache kann man

**[44:32]** jetzt erkennen ne silon a 2as 3AS und so

**[44:36]** weiter eine unendlich große Sprache

**[44:39]** aller Wörter bestehend aus as auch das

**[44:42]** leere Wort zählen wir hier dazu das ist

**[44:44]** natürlich eine sehr einfache Sprache die

**[44:47]** kann durch ein sehr kurzes Programm hier

**[44:49]** auch erkannt werden sehen Sie also S0

**[44:52]** s0a rechts die Maschine sieht ein A

**[44:56]** freut sich über das a und geht nach

**[44:58]** rechts und sucht das nächste das heißt

**[45:00]** die bleibt auch in dieser ersten Zeile

**[45:02]** sie bleibt immer in S0 solange sie ein a

**[45:04]** nach dem anderen findet ne also auch das

**[45:07]** ist hier ein konkretes Beispiel und ähm

**[45:10]** irgendwann findet sie das blank und das

**[45:13]** ist ja auch schön weil jedes noch so

**[45:15]** große Wort ist irgendwann zu Ende und

**[45:18]** wenn Sie das Blank findet geht sie in

**[45:20]** einen

**[45:21]** nendzustand und dann steht aber hier

**[45:23]** explizit noch drin findet sie aber mal

**[45:24]** ein B dann läuft sie endlos ne also s0b

**[45:28]** s0b keine Bewegung dann schmolt sie

**[45:31]** sozusagen sie geht nicht weiter nach

**[45:33]** rechts sie sucht kein blank mehr sondern

**[45:35]** geht sofort in die Endlosschleife und

**[45:38]** damit habe ich ein Programm angegeben

**[45:39]** was tatsächlich genau diese Wörter

**[45:43]** akzeptiert wieder sehr einfaches

**[45:45]** Beispiel damit alles auf eine Folie

**[45:47]** passt aber wir hat vorher tatsächlich

**[45:49]** sogar ein etwas größeres

**[45:52]** Programm soweit klar ich zeig wie gesagt

**[45:56]** gleich noch mal Simulator noch so ein

**[45:59]** Beispiel damit jetzt auch jeder mal eine

**[46:01]** Maschine äh durchdacht hat und zwar

**[46:05]** geht's hier um die Sprache die hatten

**[46:06]** wir auch schon mal zumindest in ein seh

**[46:08]** ähnlichen Form vielleicht sogar genau

**[46:10]** diese Sprache bei den Beispiel endlichen

**[46:12]** Automaten gehabt oder in der Übung

**[46:14]** gehabt ähm a hoch I b hoch K C hooch m

**[46:18]** ne das heißt alle Wörter über

**[46:21]** ABC die sortiert sind ne also die

**[46:25]** bestehen aus beliebig fehen oder auch

**[46:26]** keinen as BS wie auch CS aber sie sind

**[46:31]** immer sortiert also wenn ein B kommt

**[46:33]** darf danach kein a mehr kommen wenn ein

**[46:35]** C kommt darf danach weder A noch B

**[46:38]** kommen können aber auch leer sein das

**[46:40]** macht sie vielleicht so ein bisschen

**[46:41]** knifflig ne also muss man zumindestens

**[46:43]** berücksichtigen das Wort kann auch sowas

**[46:45]** sein wie BC oder nur B ne oder Acc ne

**[46:49]** dann werden die B sozusagen übersprungen

**[46:51]** das wäre alles

**[46:54]** akzeptiert gut wir macht das die

**[46:56]** Maschine wir sehen links das

**[46:57]** vollständige Programm und

**[47:01]** wie geht es vor na die Maschine startet

**[47:03]** wie immer ein S0 und freut sich über as

**[47:06]** ne also das jetzt umgangssprachlich mit

**[47:08]** Freunden meine ich die liest die as

**[47:10]** alles ist klar sie bleibt in S0 sie geht

**[47:12]** nach rechts ne man könnte auch sagen sie

**[47:14]** ignoriert die as ohne dabei

**[47:17]** ja vorzeitig in Endlosschleife geschickt

**[47:21]** zu werden ne es kann aber sein das Wort

**[47:23]** hat gar keine a oder nach einem a folgt

**[47:27]** ein B in beiden Fällen wenn es also ein

**[47:29]** B wenn das Wort mit B beginnt oder nach

**[47:32]** den a ein B kommt wird die zweite Zeile

**[47:34]** relevant

**[47:36]** s0b auch kein Problem nur geht sie nach

**[47:38]** S1 und bleibt also geht nach S1 lässt

**[47:42]** das B stehen und geht nach rechts ne

**[47:44]** also sie merkt sich also okay die a sind

**[47:47]** durch jetzt lese ich gerade BS ne das

**[47:50]** natürlich wichtig weil ne jetzt wo das

**[47:53]** erste B gelesen wurde jetzt darf kein a

**[47:56]** mehr kommen dafür brauch ich nch ein

**[47:58]** neuen Zustand weil S0 a wurde ja eben

**[48:01]** großzügig akzeptiert ne okay dann bin

**[48:04]** ich in S1 aber dann sehen Sie wenn Sie

**[48:06]** in die vierte Zeile gucken s1b s1b

**[48:09]** rechts danach läuft sie über alle BS

**[48:12]** rüber und es ändert sich nichts bevor

**[48:15]** wir das aber Weiterdenken gucken wir

**[48:16]** noch mal die dritte Zeile auch das kann

**[48:18]** natürlich sein dass das Wort z.B mit C

**[48:21]** beginnt oder dass nach einer gewissen

**[48:24]** Anzahl a

**[48:26]** ein C kommt ne also dass das Wort keine

**[48:29]** BS

**[48:30]** enthält das ist nicht verboten wir haben

**[48:33]** schon gesagt dass ist IKM ist natürliche

**[48:35]** Zahl kann also auch ull sein wenn Sie

**[48:38]** also in S0 ein C liest ist sie auch

**[48:40]** zufrieden geht aber nach S2 ne sie muss

**[48:43]** sich das merken jetzt dürfen keine a und

**[48:46]** keine BS mehr kommen bei S1 dürften noch

**[48:48]** BS kommen ne bei S2 wird es jetzt so

**[48:51]** weitergehen dass A und BS verboten sind

**[48:54]** ja okay die Idee ist glaube ich

**[48:56]** nachvollziehbar ich kann man mit dem

**[48:58]** Mauszeiger vielleicht auch ein bisschen

**[49:00]** arbeiten jetzt sind wir in der fünften

**[49:03]** Zeile hier genau wenn sie mauszeige auch

**[49:06]** halbwegs sehen ne s1c kann auch

**[49:09]** passieren das heißt sie ist gerade den

**[49:11]** Zusand S1 also sie wartet auf weitere BS

**[49:13]** irgendwann sind die ja zu Ende und da

**[49:16]** könnte auch ein C kommen dann geht sie

**[49:18]** auch nach S2 weil dann ist in den

**[49:21]** Zustand wo sie nur noch CS erwartet ja

**[49:24]** gut

**[49:26]** dann sehen wir weiter unten s1c s2c a

**[49:29]** das hatten wir gerade

**[49:32]** s2c irgendwie finde ich den maßzeiger

**[49:35]** hier schlecht springt

**[49:38]** zurück ah das was komisches passiert

**[49:42]** gerade aber immer in die Ausgabe sehen

**[49:44]** sie noch ja also s2c

**[49:46]** s2c geht da nach rechts also überspringt

**[49:49]** die ganzen CS wieder und irgendwann ist

**[49:52]** das Wort natürlich auch mal zu Ende ne

**[49:54]** und und die Maschine trifft auf einem

**[49:57]** blank und da merken sie da muss man ein

**[49:59]** bisschen aufpassen man kann nicht

**[50:00]** einfach schreiben SC s2c blank und alles

**[50:03]** ist gut ich muss ja auch die Fälle berü

**[50:06]** berücksichtigen dass die Maschine ein

**[50:08]** Blank findet ohne ein C gelesen zu haben

**[50:11]** ne also es kann ja sein es besteht nur

**[50:13]** aus A oder nur aus a und BS deswegen

**[50:17]** habe ich hier vielleicht drei Befehle

**[50:19]** die ein positives Ende beschreiben ne

**[50:22]** wenn ich ein S0 ein blank finde oder

**[50:25]** wenn ich in S1 ein blank finde oder wenn

**[50:27]** ich S2 ein blank finde in allen drei

**[50:30]** Fällen gehe ich in den Endzustand und

**[50:33]** stoppe sie merken also diese Maschine

**[50:35]** ist jetzt schon gekürzt ne was ich

**[50:37]** vorher nur angedeutet hatte hier fehlen

**[50:40]** also Kombinationen von Zuständen und

**[50:43]** Zeichen absichtlich weil alles das was

**[50:46]** fehlt soll die Maschine quasi abschießen

**[50:48]** ne also dann geht sie sofort eine

**[50:50]** Endlosschleife Toten Zustand wie auch

**[50:52]** immer sie das nennen wollen jedenfalls

**[50:54]** wird sie dann das Wort nicht mehr

**[50:56]** akzeptieren egal was folgt ne und das

**[50:58]** gilt z.B was fehlt denn hier ne S0 blank

**[51:02]** haben wir aber sowas wie s1a z.B fehlt

**[51:07]** ne sie merken es gibt keine Zeile die

**[51:09]** diesen Fall s1a

**[51:11]** behandelt ist das denn richtig so warum

**[51:15]** ist diese

**[51:17]** Maschine sofort tot wenn sie S1 a liest

**[51:21]** ne also wenn sie im Zustand S1 im

**[51:23]** Buchstaben A liest kann es jemand

**[51:26]** begründen ja Zustand einor

**[51:30]** schon genau ganz exakt aber genau der

**[51:33]** Zustand S1 kann nur erreicht werden wenn

**[51:35]** ich vorher B gelesen habe und das ist

**[51:38]** verboten

**[51:40]** ähnlich ist es auch ne im Zustand S2

**[51:43]** wenn ich dort ein a lese oder ein B lese

**[51:45]** auch das ist hier nicht abgedeckt also

**[51:47]** hoffe ich mal ich habe jetzt gerade

**[51:48]** nicht hingeguckt D ich gesagt habe aber

**[51:49]** ja genau im Zustand S2 wird hier nur

**[51:52]** noch das C oder das blank unterstützt ne

**[51:55]** wenn ich da also ein A oder ein B lese

**[51:57]** wird das Wort auch sofort verworfen und

**[52:00]** die Maschine wird ja wie formal geht sie

**[52:04]** sofort in der Endlosschleife aber wenn

**[52:07]** wir das in der Übung behandeln sagen wir

**[52:08]** sie stirbt also sie lehnt das Wort ab

**[52:11]** okay also diese fehlenden Befehle steht

**[52:14]** sogar s1a als Beispiel die können

**[52:15]** weggelassen werden ne und dann haben wir

**[52:18]** diese Maschine kurz und knapp und

**[52:20]** kompakt stehen und haben auch kein

**[52:21]** mathematisches Problem was machen wir

**[52:23]** denn jetzt das feht der Befehl also

**[52:25]** immer wenn er wenn er fehlt wird das

**[52:27]** Wort

**[52:28]** abgelehnt gut also jetzt haben wir

**[52:31]** tatsächlich beschrieben wie so eine

**[52:32]** Maschine in der Lage ist Sprachen zu

**[52:35]** erkennen werden einige sagen ja okay

**[52:39]** aber h hatten wir was anderes ne also

**[52:42]** vielleicht gibt's auch mal eine Aufgabe

**[52:44]** eine Sprache zu erkennen das kann auch

**[52:46]** sein ne also manchmal kann man Aufgabe

**[52:48]** sogar a der Realität als Sprache

**[52:50]** formulieren z.B sagt als Beispiel

**[52:53]** Routenplanung ne ich kann ja auch eine

**[52:54]** Route geben ne und dann sagen also was

**[52:57]** ich 20 deutsche Städte sollen sie

**[52:59]** abfahren so ein rundreiseproblem und äh

**[53:03]** dann dazu sagen Versuch das mit unter

**[53:06]** 1000 kilm ne und dann können sie sagen

**[53:09]** ja wenn das eine Möglichkeit gibt

**[53:10]** akzeptiere ich diese Aufgabe also dies

**[53:13]** diese diese Challenge und wenn es nicht

**[53:15]** geht dann verwerfe ich sie ne also

**[53:17]** manchmal kann man auch solche sogar

**[53:19]** Optimierungsprobleme wirklich dieses jah

**[53:21]** nein Schema bringen ne ich akzeptiere

**[53:24]** die Challenge oder ich verwerfe sie weil

**[53:26]** es gibt eine solche Route nicht oder ich

**[53:28]** finde sie als Algorithmus nicht wie auch

**[53:30]** immer ne das kann man machen das wäre

**[53:33]** aber nicht ganz so schön weil wir wollen

**[53:35]** schon rechnen und das war ja auch so

**[53:37]** diese Ausgangsfrage dann bis in die 30er

**[53:39]** Jahre können Computer irgendwas nicht

**[53:43]** berechnen jetzt haben wir eh schon Input

**[53:46]** auf dem Band bei der Maschine ich kann

**[53:48]** die Definition mal eben noch erweitern

**[53:50]** und sagen ja dann lass uns doch einfach

**[53:51]** Output auf dem Band ablesen und dann

**[53:54]** macht die mal Maschine eben Input und

**[53:56]** Output mit ihrem unendlich langen Band

**[53:59]** und das wird noch eben definiert ne dann

**[54:01]** sind wir auch durch wie gesagt mit

**[54:03]** diesen theoretischen

**[54:04]** Definitionen also wir haben Funktion

**[54:06]** Funktion möchten wir berechnen wir

**[54:08]** beschränken uns auf die natürlichen

**[54:09]** Zahlen das ist auch keine echte

**[54:11]** Beschränkung sie wissen jede Datei

**[54:13]** besteht aus bites ne also ich könnte

**[54:15]** jede Datei als natürliche Zahl als

**[54:17]** Bitfolge auffassen für die Theorie macht

**[54:20]** das keinen Unterschied also eine

**[54:21]** Funktion f ne die nimmt mehrere also bis

**[54:25]** zu K

**[54:27]** Argumente Z drei Zahlen ne 7 13 19 und

**[54:31]** die Funktion könnte z.B sein

**[54:33]** multipliziere die also in dem Fall 7 x

**[54:35]** 13 x 19 oder so das wäre eine Funktion

**[54:37]** von N hooch 3 auf n nur jetzt nur für

**[54:39]** die Schreibweise ne se sich kartesisches

**[54:41]** Produkt kann ich auch als Karte Potenz

**[54:44]** schreiben okay also eine solche Funktion

**[54:47]** können wir uns vorstellen und die ist

**[54:49]** allgemein Turing berechenbar ne oder wie

**[54:51]** man dann eben sagt berechenbar weil die

**[54:53]** Turing masaschine kann sowieso so das

**[54:55]** was ein Computer kann also K ich auch

**[54:57]** sagen Computer berechenbar oder so aber

**[55:00]** hier ganz präzise sie ist ting

**[55:02]** berechenbar oder kurz berechenbar falls

**[55:05]** es so eine Turing Maschine gibt mit der

**[55:08]** Eigenschaft wenn ich diese Funktion

**[55:11]** betrachte und ich lege diese Argumente

**[55:14]** ne wie heißen die hier N1 bis NK ich

**[55:15]** lege diese Argumente aufs Band und zwar

**[55:18]** als binäre Zahl das dieses fettgedruckte

**[55:20]** B soll stehen für die binäre Zahlenfolge

**[55:23]** immer getrennt durch ein

**[55:25]** ne wenn ich das also als Eingabe mache

**[55:28]** in meinem Beispiel was ich 7 13 19 oder

**[55:30]** so ne also ne 7 wissen Sie was ich was

**[55:33]** war das jetzt

**[55:34]** 1 1 ne doch s genau und 13 und 19 immer

**[55:38]** schön mit Blenk dazwischen wird die

**[55:40]** Maschine losgelassen dann liest s diese

**[55:42]** drei Binärzahlen macht irgendwelche

**[55:44]** maschinenmagie und am Ende steht das

**[55:47]** Produkt auf dem Band und so wird's

**[55:49]** definiert ne sie geht über in ein

**[55:51]** Endzustand und am Ende habe ich den

**[55:53]** Funktionswert also also F von ne den

**[55:56]** habe ich dann in seiner binären

**[55:57]** Darstellung auf dem Band stehen ne und

**[56:01]** wenn ein Funktionswert nicht definiert

**[56:04]** ist das ist unten der Bemerkung noch mal

**[56:05]** festgehalten nur dass sie das klar wird

**[56:07]** die Definition gibt das schon her aber

**[56:09]** manchmal werden solche Details

**[56:11]** überlesenüberi dieser rigorosen

**[56:13]** mathematischen Handhabung ne dann geht

**[56:16]** eine endlos Schleife wenn z sowas ist

**[56:19]** wie Division und dann kann es ja sein

**[56:22]** jemand gibt als Input eben ein geeilt

**[56:25]** durch 0 oder so dann wird die Maschine

**[56:27]** also nicht irgendwas auf dem Band

**[56:29]** hinterlassen das wäre immer falsch egal

**[56:31]** welche Zahl das ist ne dann geht sie in

**[56:33]** der

**[56:34]** Endlosschleife also nur dann wenn sie

**[56:36]** nicht in Endlosschleife geht wenn sie in

**[56:38]** ein Endzustand Gerät dann muss der

**[56:41]** Funktionswert korrekt auf dem Band

**[56:43]** stehen ne bei undefinierten

**[56:45]** Funktionswerten geht sie in der

**[56:46]** Endlosschleife dann kann man auch irgend

**[56:48]** Quatsch auf dem Band hinterlassen das

**[56:50]** wird da nicht weiter

**[56:51]** betrachtet okay ist nicht so schwer ne

**[56:55]** ich habe eine Maschine ich habe B ich

**[56:57]** habe ein Band da kann ich binäre Zahlen

**[56:59]** drauf schreiben dann kann ich Input und

**[57:01]** Output mir vorstellen und die Maschine

**[57:05]** erzeugt eben aus diesem Input den Output

**[57:08]** und wenn ihr das gelingt dann hat sie

**[57:09]** offenbar diese Funktion

**[57:12]** berechnet jetzt sagen Sie vielleicht

**[57:14]** einige ja wie soll denn so eine einfache

**[57:16]** Maschine jetzt wirklich eine Funktion

**[57:17]** berechnen ich kann sagen das ist auch

**[57:19]** nicht immer so einfach aber einfache

**[57:22]** Beispiele zeigen Ihnen auch okay mit

**[57:25]** diesen Bausteinen kriege ich auch

**[57:26]** komplexere Funktionen hin macht man aber

**[57:29]** auch nicht man will das ja eigentlich

**[57:30]** nur als Grundprinzip mal verstanden

**[57:32]** haben aber hier sehen sie so ein

**[57:34]** Beispiel das ist erstmal wieder schön

**[57:37]** simpel ne also F von n n Mod 4 also

**[57:42]** einigeerschrecken vielleicht was ist

**[57:43]** daran simpel na ja B denken Sie an die

**[57:45]** binären Zahlen modulo 4 ist ja der Rest

**[57:48]** beim Teilen durch 4 das heißt wenn ich

**[57:51]** so eine ganz lange binäre Zahl habe was

**[57:53]** bedeutet es Mod 4 zu rechnen was muss

**[57:56]** ich mit der Zahl

**[57:57]** [Musik]

**[58:02]** machen W fällt es sofort auf SAS haben

**[58:05]** wie 10 und so weiter jetzt sage ich ich

**[58:08]** bra Mod 4 davon

**[58:09]** ja genau ich bra nur die letzten beiden

**[58:12]** Bits letzten beiden binären Ziffern

**[58:14]** jetzt mathematisch gesprochen was muss

**[58:17]** die Maschine also machen die muss die

**[58:20]** letzten beiden Bits finden und alles

**[58:22]** links davon

**[58:23]** löschen also das heißt diese Maschine

**[58:26]** wird wir haben so definiert sie soll ja

**[58:28]** das Funktionsergebnis auf dem Band

**[58:29]** lassen sie wird die Eingabe also

**[58:31]** grundsätzlich vernichten und die Ausgabe

**[58:34]** stehen lassen und bei dieser Aufgabe

**[58:36]** heißt das eben alles vernichten bis auf

**[58:38]** die letzten beiden Bits das klingt

**[58:41]** einfach ist auch einfach na mit der

**[58:43]** kleinen Problematik es könnte ja sein

**[58:45]** das Wort ist ein bisschen kürzer

**[58:47]** vielleicht ist die Eingabe z.B ein ein

**[58:50]** hat nur ein Bit ne also das heißt die

**[58:52]** Maschine muss mit diesen Sonderfällen

**[58:54]** auch zurecht kommen

**[58:55]** dass das Wort nur aus einem oder aus

**[58:57]** zwei Bits besteht in der

**[59:00]** Eingabe man kann sich über das lehere

**[59:02]** Wort auch noch Gedanken machen aber nach

**[59:04]** Definition war klar wir haben eine Zahl

**[59:06]** auf der Eingabe ne das heißt die das

**[59:09]** lehere Wort kommt hier nicht vor das

**[59:10]** egal wie sie es behandelt dann hat sie

**[59:12]** eben eine Null oder so als Eingabe nur

**[59:14]** eben für jede Eingabe muss die Ausgabe

**[59:17]** der korrekte Funktionswert Mod 4 sein ja

**[59:21]** die Idee hatten wir schon also die

**[59:23]** letzten beiden Bits stehen lassen

**[59:25]** dann schauen sich an was macht diese

**[59:27]** Maschine als ganz oben links

**[59:29]** S0 die Maschine ignoriert erstmal die

**[59:33]** Eingabe und läuft nach rechts

**[59:35]** ne warum na wir haben festgelegt die

**[59:38]** Maschine beginnt immer mit dem ersten

**[59:40]** Symbol der Eingabe in dem Fall ist das

**[59:43]** schade weil sie interessiert sich gar

**[59:46]** nicht so sehr für das erste Symbol der

**[59:47]** Eingabe sondern eher für die andere

**[59:50]** Seite ne aber das ist kein Problem sie

**[59:53]** läuft einfach von links nach rechts res

**[59:54]** durch ne also s s rechts heißt sehe ich

**[59:58]** eine ull gehe ich nach rechts danach

**[01:00:00]** sehe ich eine ein gehe ich nach rechts

**[01:00:02]** ne okay also wird einmal über die

**[01:00:04]** Eingabe drüber gerannt mit anderen

**[01:00:06]** Worten sie sucht das blank auf der

**[01:00:09]** anderen Seite das ist auch die dritte

**[01:00:12]** Zeile so habe ich Mauszeiger mal

**[01:00:14]** wiedergefunden hier dritte Zeile S0

**[01:00:17]** blank und jetzt merkt sie sich das okay

**[01:00:19]** ich habe das Ende gefunden von meiner

**[01:00:21]** Eingabe na von meiner binären Zahl ne

**[01:00:24]** nach Definition ist ist immer eine

**[01:00:26]** binäre Zahl und also binärcodierte Zahl

**[01:00:29]** und jetzt gehe ich nach links auf die

**[01:00:32]** letzte Stelle meiner binären Zahl und

**[01:00:35]** geh den Zustand S1 ne sonst würde sie ja

**[01:00:37]** endlos laufen wenn sie jetzt in S0

**[01:00:39]** bliebe

**[01:00:40]** okay jetzt haben wir also den den Fall

**[01:00:43]** dass das letzte Bit 0 oder 1 ist ne das

**[01:00:46]** S die nächsten beiden Befehle hier ne

**[01:00:50]** S0 S10 S11 ne wir sehen als im Moment

**[01:00:55]** das letzte bit der Zahl das existiert

**[01:00:57]** auch

**[01:00:58]** auf jeden Fall we gesagt Eingabe ist

**[01:01:01]** eine Zahl per Definition das kann also

**[01:01:03]** nicht leer sein Okay S10 geht nach S2

**[01:01:07]** S11 geht auch nach S2 die Maschine

**[01:01:11]** ignoriert also das Bit sie will nur

**[01:01:13]** einmal drüber laufen geht nach links

**[01:01:15]** jetzt ist im Zustand

**[01:01:17]** S2 warum na ja wir müssen einfach zwei

**[01:01:21]** Bits abzählen aber dabei beachten es

**[01:01:23]** könnte schon sein dass das zweite bit

**[01:01:25]** schon gar nicht mehr existiert das sehen

**[01:01:26]** sie auch S2 blank wird direkt behandelt

**[01:01:29]** das heißt die Eingabe war 0 oder 1

**[01:01:31]** dieser Fall wird also in dieser Zeile ne

**[01:01:34]** muss immer diese blöden Sonderfälle

**[01:01:35]** betrachten die meisten zahlen haben ja

**[01:01:38]** viele Bits ne aber zwei Zahlen haben nur

**[01:01:41]** ein Bit nämlich 0 oder 1 das stört sie

**[01:01:44]** aber nicht bei S2 blank ist sie sofort

**[01:01:46]** fertig weil 0 Mod 4 ist 0 1 mod 4 ist 1

**[01:01:50]** da muss sie nichts ändern also kann sie

**[01:01:53]** die Eingabe stehen lassen die Eingabe

**[01:01:54]** entspricht der Ausgabe okay wenn das

**[01:01:57]** nicht der Fall ist dann geht sie noch

**[01:01:58]** weiter im Zustand S2 trifft sie also

**[01:02:01]** dann weil es ja kein Blenk mehr ist kann

**[01:02:03]** es nur noch 0 oder 1 sein und sie geht

**[01:02:05]** in den Zustand

**[01:02:07]** S3 ne jetzt hat sie die letzten beiden

**[01:02:10]** Bits stehen gelassen ist im Zustand S3

**[01:02:13]** und ist auf dem drittletzten Bit oder

**[01:02:16]** blank wenn diese Zahlen nur zwei bit hat

**[01:02:18]** ne und jetzt ist der Rest des

**[01:02:20]** Algorithmus das heißt Sie müssen sich

**[01:02:22]** hier wirklich was ausdenken für die

**[01:02:23]** Maschine so Ansatz finden ne ab jetzt

**[01:02:26]** wird alles zerstört ne alles wird durch

**[01:02:29]** blank überschrieben wenn da schon ein

**[01:02:31]** blank ist höre ich auf ist ja auch okay

**[01:02:33]** dann war sie wie gesagt zweistellig die

**[01:02:35]** Zahl dann habe ich nichts zum

**[01:02:36]** Überschreiben bin ich sofort fertig weil

**[01:02:39]** Wissen egal ob 100 oder 1 mod 4 ist

**[01:02:42]** wieder 100 oder 1 ne ist wieder gleich 2

**[01:02:45]** oder gleich 3 da ändert sich nichts wenn

**[01:02:48]** da aber noch was kommt schreibe ich ein

**[01:02:50]** blank drüber und das passiert in den

**[01:02:51]** nächsten beiden

**[01:02:53]** Zeilen und habe ich mein Mauszeiger

**[01:02:56]** wieder genau

**[01:02:58]** S30 wird geblankt erer geht weiter nach

**[01:03:01]** links S31 wird auch geblänt der geht

**[01:03:03]** weiter nach links ne bleibt auch in S3

**[01:03:06]** das heißt diese beiden Befehle rasieren

**[01:03:09]** von rechts nach links die Eingabe

**[01:03:11]** Weg bis auch sie mal irgendwann fertig

**[01:03:14]** sind die

**[01:03:15]** beiden Anweisungen die hier vorkommen

**[01:03:18]** weil fertig heißt sie sind wieder ganz

**[01:03:20]** links an der Zahl da ist wieder das

**[01:03:23]** unendlich lange Band mit Blanks und bei

**[01:03:25]** S3 blank bleibt sie eben stehen da muss

**[01:03:29]** man also nicht irgendwie zurücklaufen an

**[01:03:30]** der bestimmte Stelle es geht nur darum

**[01:03:32]** die Maschine stoppt mit dem Output ne

**[01:03:35]** und wenn der restliche Input hier

**[01:03:37]** gelöscht ist ist ja

**[01:03:40]** fertig okay die Aufgabe war hier

**[01:03:42]** natürlich günstig gewählt so dass wir

**[01:03:44]** das auch hier mit einer Handvoll oder

**[01:03:45]** zwei Handvoll Befehlen hinkriegen

**[01:03:47]** trotzdem formal wichtig zu sehen diese

**[01:03:51]** Maschine rechnet ne also sie berechnet

**[01:03:53]** eine Funktion auf die natürlichen Zahlen

**[01:03:56]** die Funktion ist eben hier n Mod 4 und

**[01:03:59]** das tut sie indem sie eben für jeder

**[01:04:01]** Eingabe die korrekte

**[01:04:04]** Ausgabe das in dem Fall die binär

**[01:04:06]** codierte Funktionswerte auf dem Band

**[01:04:09]** stehen lässt die B der codierten

**[01:04:10]** Funktionswert auf dem Band stehen lässt

**[01:04:13]** das kann diese Maschine eben

**[01:04:16]** machen da sehen wir schon Maschinen

**[01:04:19]** können rechnen also einfache Aufgaben

**[01:04:21]** auf jeden Fall ne wie gesagt einige

**[01:04:24]** glauben vielleicht noch nicht sofort

**[01:04:26]** also sie glauben vielleicht mir aber sie

**[01:04:27]** haben das noch nicht sozusagen

**[01:04:29]** nachvollzogen selbst dass Sie auch

**[01:04:31]** wirklich größere Dinge berechnen kann

**[01:04:33]** weil das war ja wieder Maline Aufgabe

**[01:04:35]** wie so ein Geschenk ne also lass die

**[01:04:38]** letzten beiden bit stehen rasiert den

**[01:04:39]** Rest weg klar sowas kann die natürlich

**[01:04:41]** gut weil die ist ja quasi so gebaut

**[01:04:44]** ne sie kann aber auch mehr ich kann das

**[01:04:47]** jetzt mal den Simulator dafür öffnen

**[01:04:49]** wenn das

**[01:04:50]** klappt

**[01:04:53]** so

**[01:04:55]** genau hier so ein Turing Simulator den

**[01:04:57]** verlinke ich auch im nächsten

**[01:04:58]** Übungsblatt und oh ja das muss ich mal

**[01:05:02]** sagen bevor ich das vergesse die Minute

**[01:05:04]** mal kurz einstiegen passt ja gerade wo

**[01:05:05]** ich den Simulator noch nicht gestartet

**[01:05:07]** habe das Übungsblatt heute kommt um 19

**[01:05:10]** Uhr automatisch raus und es enthält eine

**[01:05:14]** Wettbewerbsaufgabe ich ma nämlich immer

**[01:05:16]** mindestens einmal pro Wintersemester für

**[01:05:18]** die Erstsemester ein

**[01:05:21]** informatikwettbewerb da müssen sie eine

**[01:05:23]** Aufgabe lösen ich will dazu nicht so

**[01:05:25]** viel sagen die erfahren Sie wie gesagt

**[01:05:27]** um 19 Uhr das ist aber schaffbar äh

**[01:05:31]** häufig ist so nach 10 20 Minuten schon

**[01:05:33]** der Sieger da und der zweite und der

**[01:05:35]** dritte es geht sozusagen nach nach

**[01:05:38]** randfolge der Einsendungen die bekommen

**[01:05:40]** einen Preis es gibt so ein kleinen

**[01:05:42]** symbolischen Sachpreis und eine Urkunde

**[01:05:45]** damit ihre Zeit aber auch gut eingesetzt

**[01:05:46]** ist damit keiner das gefühler der hat

**[01:05:48]** sein Montagabend da verschossen für

**[01:05:50]** nichts nur mir eine Freunde zu machen

**[01:05:52]** oder so nein der Sieger bekommt auch

**[01:05:54]** fünf Bonuspunkte für die Klausur ne also

**[01:05:57]** insgesamt gibt's ja nur zehn also kriegt

**[01:05:59]** er auf ein Schlag die Hälfte ne der

**[01:06:01]** zweite noch drei und der die dritte noch

**[01:06:04]** ein Sonderpunkt ne also das ist

**[01:06:06]** sozusagen ihr Anreiz

**[01:06:08]** damit sie da auch ein bisschen Zeit

**[01:06:09]** investieren es kam eigentlich noch nie

**[01:06:12]** vor dass irgendwie nach Z D Stunden

**[01:06:13]** nicht schon die drei Sieger

**[01:06:15]** festgestanden hätten meistens deutlich

**[01:06:17]** schneller und das würde ich auf mudel

**[01:06:19]** auch dokumentieren ne also wer

**[01:06:21]** vielleicht um 21 Uhr überlegt er macht

**[01:06:23]** noch mal mit kann schon mal gucken ob

**[01:06:25]** der erste oder zweite Preis vergeben

**[01:06:27]** worden ist ne und das ganze ist aber

**[01:06:30]** transparent also schicken Sie mir keine

**[01:06:32]** E-Mails die würde ich ignorieren sollen

**[01:06:34]** bitte alle ihre Einreichungen sehen das

**[01:06:36]** mache ich so dass das über Mastodon oder

**[01:06:38]** Twitter geschieht das heißt sie tweeten

**[01:06:40]** oder Tröten mir das Ergebnis genauer

**[01:06:43]** steht noch bei Moodle nur dass sie sich

**[01:06:45]** schon mal vorbereiten also am besten

**[01:06:47]** haben sie heute um 19 Uhr pünktlich Zeit

**[01:06:50]** mal mindestens eine gute halbe Stunde

**[01:06:52]** und dann machen Sie mit sie können auch

**[01:06:54]** abbrechen wenn sie merken die Aufgabe

**[01:06:55]** liegt ihnen nicht oder so irgendeine

**[01:06:58]** Zeit musste ich wählen ich weiß

**[01:06:59]** irgendein gibt's wahrscheinlich der sagt

**[01:07:00]** oh ich komme genau um hal:30 Uhr nach

**[01:07:02]** Hause oder so aber umgekehrt wenn ich

**[01:07:03]** jetzt 21 Uhr genommen hätte da bin ich

**[01:07:06]** schon im Bett oder so also wir

**[01:07:07]** optimieren das so gut wir können und da

**[01:07:10]** hat sich 19 Uhr so als guter Kompromiss

**[01:07:13]** herausgestellt ne nächste Woche dann

**[01:07:15]** Preisverleihung sie müssen da nicht

**[01:07:17]** mitmachen aber es war meistens ein

**[01:07:20]** schöner Spaß für alle diejenigen die

**[01:07:22]** bisher so mitgemacht haben wie gesag

**[01:07:24]** mache ich im Prinzip jedes Jahr okay das

**[01:07:27]** nur das ist auch der Grund warum das

**[01:07:29]** Übungsblatt noch nicht lesen können ist

**[01:07:30]** die letzte Aufgabe vom übungsplatt steht

**[01:07:31]** dann

**[01:07:32]** Wettbewerbsaufgabe und dann können Sie

**[01:07:35]** 19 Uhr mudelzeit das Blatt runterladen

**[01:07:38]** und sich anschauen wie so ein

**[01:07:39]** Startschuss für

**[01:07:41]** alle gut das war wieesag kleiner Exkurs

**[01:07:44]** nur dass sie sich nicht wundern mit dem

**[01:07:45]** Übungsblatt und vielleicht jetzt

**[01:07:47]** motiviert sind heute Abend damit

**[01:07:48]** zuumachchen was soll man Montagabend

**[01:07:50]** sonst machen als eine schöne Informatik

**[01:07:52]** Knobelaufgabe zu lösen

**[01:07:55]** jetzt hierzu sie sehen das ja schon

**[01:07:58]** genau das hier ist jetzt Eining

**[01:08:02]** Simulator solche finden sie

**[01:08:04]** vergleichsweise zahlreich ist auch eine

**[01:08:07]** typische Programmieraufgabe da finden

**[01:08:09]** sie sogar Java Applets aus den 90er fast

**[01:08:13]** noch glaube ich oder Westens mal Nuller

**[01:08:15]** Jahren leider ist keiner der Simulatoren

**[01:08:19]** irgendwie genauso dass er exakt passt

**[01:08:21]** auf so die Definition die wir haben

**[01:08:23]** manche bauen da noch viel mehr ein weil

**[01:08:26]** so viel Spaß dran haben und manche

**[01:08:28]** werden andere Notationen benutzt wie

**[01:08:30]** auch immer der hier den ich Übungs

**[01:08:32]** verlinke der hat zwar eine etwas

**[01:08:34]** ungewöhnliche Darstellung also hier wird

**[01:08:36]** das nicht als Tabelle dargestellt

**[01:08:37]** sondern wir endlich ein Automat mit so

**[01:08:39]** Pfeilen ein bisschen größer noch machen

**[01:08:42]** wo das dann dran steht aber das sollte

**[01:08:45]** sie jetzt nicht stark verwirren ich

**[01:08:49]** versuch mal hier über Browser zu leider

**[01:08:51]** wir die Grafik aber nicht größer nur die

**[01:08:52]** Buchstaben

**[01:08:54]** ja werden wahrscheinlich nicht alle

**[01:08:56]** erkennen können aber hier an diesem

**[01:08:57]** Pfeilen ist tatsächlich steht dann sowas

**[01:09:00]** wie bei 1 oder 0 gehen den

**[01:09:02]** Zustand carry oder wie der dann heißt ne

**[01:09:05]** oder bleib in right oder so und im

**[01:09:08]** anderen Fall also ein mach eine Schleife

**[01:09:10]** im anderen Fall geh nach rechts ne da

**[01:09:13]** steht hier halt dran das entspricht

**[01:09:15]** natürlich auch so einer Tabelle ne also

**[01:09:17]** ich habe immer so ein fünfstupel wie

**[01:09:18]** gesagt Alter Zustand Gelesenes Zeichen

**[01:09:21]** neuer Zustand geschriebenes Zeichen und

**[01:09:23]** und

**[01:09:24]** Bewegung und das wird halt hier nur an

**[01:09:26]** dem Pfeil dran geschrieben das der

**[01:09:28]** einzige Unterschied programmiert wird

**[01:09:31]** das aber auch nicht grafisch also

**[01:09:32]** jeedenfall soweit ich das hier kenne ich

**[01:09:33]** kenne nur diese Methode rechts und

**[01:09:35]** rechts ist so eine Art Quellcode wo man

**[01:09:37]** das aufschreibt ne diese table steht

**[01:09:39]** jetzt h extra ne also table heißt ja

**[01:09:41]** auch Tabelle auf Deutsch ne da kann ich

**[01:09:44]** diese Zustände der hat die Zustände halt

**[01:09:46]** hier nicht S0 s1 s2 genannt sondern

**[01:09:48]** sprechend ne right carry done damit das

**[01:09:52]** irgendwie klarer wird ne ne also wie ges

**[01:09:54]** ist auch so ein edukatives Tool da kann

**[01:09:56]** ich Zustände so ein bisschen benennen

**[01:09:58]** einige kennen das ja wahrscheinlich auch

**[01:09:59]** weil es ja Stoff der zumindestens mal im

**[01:10:02]** Leistungskurs ich glaub auch Grundkurs

**[01:10:03]** Informatik NRW ist da benutzt man solche

**[01:10:06]** Simulatoren auch oft in der gymnasialen

**[01:10:08]** Oberstufe

**[01:10:09]** nordinwestfalen okay das können sich mal

**[01:10:11]** in Ruhe angucken sie müssen jetzt diese

**[01:10:13]** Syntax von dem Simulator jetzt nicht so

**[01:10:15]** schnell verstehen ich kenne die auch

**[01:10:17]** nicht auswendig aber mit dem Beispiel

**[01:10:18]** hat man sofort sein Automaten auch sein

**[01:10:20]** ting Maschine auch erstellt man muss das

**[01:10:22]** ja nur anpassen

**[01:10:24]** okay was macht die Maschine das sehen

**[01:10:26]** Sie oben binary increment also die soll

**[01:10:29]** wirklich rechnen und zwar soll sie

**[01:10:32]** rechnen n wird abgebildet auf n + 1 also

**[01:10:36]** ein inkrementor wie wir sagen ne also

**[01:10:38]** aus 0 wird 1 aus ein wird 2 das ganze

**[01:10:40]** binary wir haben sowieso so definiert

**[01:10:42]** die Eingabe ist immer in binärer Form

**[01:10:45]** wie wäre denn der Ansatz ich weiß nicht

**[01:10:48]** ob direkt an den Pen erkennen aber wenn

**[01:10:49]** sie jetzt mal kurz theoretisch überlegen

**[01:10:51]** sie müssten eine tingmaschine bauen die

**[01:10:53]** auf irgendeine Zahl ein

**[01:10:55]** addiert die wird gestartet mit dem

**[01:10:58]** ersten Symbol ganz links okay was muss

**[01:11:00]** die Maschine denn machen um eins zu

**[01:11:01]** addieren ne was wäre ihr algorithmischer

**[01:11:04]** Ansatz

**[01:11:06]** ja erst einmal ganz nach rechts

**[01:11:09]** Z genau ich unterbrech sie kurz genau

**[01:11:11]** erste Schritt ist geh von links nach

**[01:11:13]** rechts weil zum addieren musst du rechts

**[01:11:15]** anfangen nicht links ne okay das können

**[01:11:17]** wir programmieren ich lauf nach rechts

**[01:11:18]** bis zum blank und dann dann

**[01:11:21]** guckull Null ist kan ein MA fertig genau

**[01:11:25]** wenn ich am Ende eine Null finde mache

**[01:11:27]** ich eine Eins und bin fertig wiederholt

**[01:11:28]** auch aus akustischen Gründen ja und wenn

**[01:11:30]** ich keine Null finde dann dann muss ich

**[01:11:33]** die

**[01:11:34]** ein weiter nach links gehen so lange

**[01:11:36]** machen genau wenn ich am Ende eine ein

**[01:11:40]** habe ne mache ich daraus auch eine Null

**[01:11:41]** aber dann habe ich diesen Übertrag ne

**[01:11:43]** muss nach links also eine Null finden

**[01:11:45]** die ich zu eins machen kann und fertig

**[01:11:47]** bin oder ich habe weitere Einsen die

**[01:11:49]** muss ich auch alle flippen da gibt's

**[01:11:51]** noch einen Fall es kann sein ich finde

**[01:11:54]** gar keine Null

**[01:11:56]** sondern genau also wenn die wenn die

**[01:11:59]** Eingabe nur aus Einsen Bestand ne dann

**[01:12:01]** wird die Ausgabe am eins größer das

**[01:12:03]** heißt ich haue irgendwann links aufs

**[01:12:05]** blank und was ma ich

**[01:12:07]** dann genau behandllich das blank

**[01:12:10]** praktisch wie eine Null so wird z.B aus

**[01:12:12]** 1 wird dann 10 ne die beiden Einsen

**[01:12:15]** werden geflippt und links wird nur eins

**[01:12:17]** noch davor gesetzt ne das ist diese

**[01:12:19]** algorithmische Idee sie merken okay das

**[01:12:21]** kriegt eine Maschine hin ich hab nur

**[01:12:23]** sowas einfaches wie links rechts ne und

**[01:12:26]** Bits tauschen aber ich brauche ja auch

**[01:12:28]** nicht mehr ne

**[01:12:30]** also inkrementieren kann sie schon mal

**[01:12:33]** ne okay das wollen wir hier live

**[01:12:35]** angucken wie gesagt leider ist dieser

**[01:12:37]** Simulator nicht in der Lage die Symbole

**[01:12:39]** zu vergrößern ich sehe auch irgendwo

**[01:12:41]** kein einstellungsfeld ich h das sonst

**[01:12:42]** gerne

**[01:12:43]** gemacht gut also Maschine ist geladen

**[01:12:46]** unten sehen Sie die die Eingabe ist

**[01:12:48]** Moment 101 jetzt kann ich hier mal nach

**[01:12:50]** unten scrollen und da sehen sie step and

**[01:12:52]** run ich ma mal direkt run ne Yolo

**[01:12:54]** einfach mal gucken was passiert

**[01:12:57]** zack sie geht nach rechts sie macht aus

**[01:13:00]** der 10 aus 10 ein ist fertig ein

**[01:13:03]** bisschen schnell manche Simulatoren

**[01:13:04]** haben auch so ein können Sie den Takt

**[01:13:07]** die die Geschwindigkeit quasi einstellen

**[01:13:09]** ne wem das jetzt zu schnell ging wir

**[01:13:11]** können das hier noch mal machen aber

**[01:13:12]** sogar Step by Step ne und okay leg mal

**[01:13:17]** los jetzt erstmal die Maschine also es

**[01:13:19]** ist gelb unterlegt der das aktuelle

**[01:13:22]** Zeichen undm schreiblese K jetzt bin ich

**[01:13:24]** beim vorletzten jetzt beim letzten falls

**[01:13:26]** ich es nicht sehen oben ist gelb

**[01:13:27]** unterlegt der aktuelle Zustand also ich

**[01:13:29]** bin auch im Zustand S0 der hier

**[01:13:31]** gleichzeitig right heißt right im Sinne

**[01:13:33]** von geh nach rechts ne okay jetzt trifft

**[01:13:36]** er das blank jetzt geht er

**[01:13:39]** wahrscheinlich in den nächsten Zustand

**[01:13:41]** sehen wir auch ne jetzt ist carry gerade

**[01:13:43]** der aktuelle Zustand carry für Übertrag

**[01:13:46]** also ist jetzt nur vom Englisch ins

**[01:13:47]** Deutsche von mir übersetzt das hat er

**[01:13:50]** auch schon ersetzt jetzt trifft er noch

**[01:13:51]** nur eins die ist jetzt auch ersetzt

**[01:13:53]** jetzt haben wir natürlich gerade irgend

**[01:13:55]** Zwischenergebnis was völlig falsch ist

**[01:13:56]** weil wir müssen diesen Übertrag noch

**[01:13:58]** loswerden ne haben wir aber jetzt die

**[01:14:01]** Gelegenheit ne und jetzt Kannen wir

**[01:14:03]** aufhören das macht er diesem Zustand

**[01:14:05]** dann das ist hier der Endzustand

**[01:14:07]** natürlich gleichzeitig der ist also auch

**[01:14:09]** gut benannt mit dann damit jeder

**[01:14:11]** versteht ja genau okay jetzt können wir

**[01:14:15]** auch mal hier in diesem Quellcode

**[01:14:17]** irgendwas ändern wir können ja mal das

**[01:14:20]** ein bisschen größer machen nicht dass

**[01:14:22]** das hier aus bildsir rausläuft sollte

**[01:14:24]** jetzt kein Versuch werden hier zu hacken

**[01:14:27]** irgendwie ein over overrun oder

**[01:14:29]** hinzukriegen so jetzt mach ich mal

**[01:14:31]** wieder load machine ah ja jetzt sehen

**[01:14:33]** sie auch unten jetzt hat sich das

**[01:14:34]** geändert was auf dem Band ist jetzt kann

**[01:14:37]** ich wieder run machen da kann man

**[01:14:38]** nämlich besser beobachten weil die

**[01:14:39]** Maschine hat jetzt etwas mehr zu tun so

**[01:14:42]** jetzt läuft sie wieder nach rechts

**[01:14:43]** erstmal bis zum Anschlag also bis zum

**[01:14:47]** ersten blank Zack und zurück und jetzt

**[01:14:50]** werden diese ganzen Einsen

**[01:14:52]** genullt sucht verzweifelt eine

**[01:14:55]** Null hat sie gefunden und ist fertig ne

**[01:14:59]** ist das nicht toll der arme Touring

**[01:15:02]** hatte sowas noch nicht weil die Computer

**[01:15:04]** war noch nicht erfunden deswegen hat er

**[01:15:05]** auch keinen Simulator gehabt für seine

**[01:15:07]** tingmchine der musste das noch mit

**[01:15:09]** Zettel und Stift machen gut er hatte

**[01:15:11]** wahrscheinlich no ein paar Praktikanten

**[01:15:12]** die irgendwas nachgerechnet haben jetzt

**[01:15:14]** können wir noch mal diesen Sonderfall

**[01:15:17]** überprüfen wir nehmen mal 111 also es

**[01:15:21]** wäre ja konkret die Zahl

**[01:15:23]** 7 und 1 + 7 ist also 8 das heißt danach

**[01:15:27]** müsste die ein mit 3 Null stehen was sie

**[01:15:30]** auch sagt wenn er Blank findet muss er

**[01:15:32]** das zu eins machen das wäre ein

**[01:15:35]** typischer Fall den man vielleicht auch

**[01:15:36]** vergisst also wir machen das ja auch mal

**[01:15:38]** der Übung und da merkt man dass man das

**[01:15:40]** leere Wort vergisst oder wird hier alle

**[01:15:43]** Symbole gleich vergisst ne mal gucken ob

**[01:15:45]** die Autoren das hier berücksichtigt

**[01:15:48]** haben so

**[01:15:50]** Reset das hat noch nicht geklappt ich

**[01:15:52]** muss erst load machen ja load machine so

**[01:15:55]** jetzt ist die Eingabe richtig jetzt

**[01:15:58]** machen wir mal run also gucken vorher an

**[01:16:00]** 111 daraus muss werden 1 und 3 Nullen

**[01:16:04]** zack zack zack er geht nach rechts 0 0 0

**[01:16:08]** und ein ja also das hat hier geklappt

**[01:16:12]** die Maschine konnte also auch den

**[01:16:14]** Sonderfall dass der Übertrag gar keine

**[01:16:16]** Null findet korrekt bearbeiten und hat

**[01:16:20]** dann hier aus dem ersten blank von

**[01:16:23]** hinten her gesehen ne also das blank

**[01:16:25]** ganz rechts vor der

**[01:16:27]** Eingabe hat sie dann einfach eine eins

**[01:16:30]** gemacht und das ist legitim das der

**[01:16:31]** große forteil von dem unendlich großen

**[01:16:33]** RAM wir können da immer noch was

**[01:16:35]** davorchreiben wir haben jetzt nicht so

**[01:16:37]** eine Beschränkung wie beim bit was dann

**[01:16:38]** z. überläuft oder so gen also damit kann

**[01:16:42]** man ganz nett Dinge mal ausprobieren

**[01:16:44]** auch wenn sie Übungsaufgaben mal laufen

**[01:16:46]** lassen wollen vielleicht

**[01:16:48]** Sonderfälle macht dann doch mir

**[01:16:50]** zumindestens mehr Spaß als nur mit

**[01:16:52]** Zettel und Stift hier sehen Sie noch

**[01:16:53]** weitere Beispiele

**[01:16:56]** z.B divisible by fre ne also die

**[01:17:00]** Maschine stellt fest ist eine Zahl durch

**[01:17:02]** 3 teilbar da gibt's auch so ein

**[01:17:04]** Algorithmus wie ich eine ganze binäre

**[01:17:06]** Zahl durchgehe und am Ende weiß was ist

**[01:17:08]** der Rest durch 3 das will ich jetzt

**[01:17:10]** mathematisch nicht erklären das würde zu

**[01:17:11]** lange dauern wir glauben mal dass das

**[01:17:13]** gibt wenn es interessiert er kann das ja

**[01:17:16]** mal nachgucken im Programm ist jetzt

**[01:17:18]** kein komplexer Algorithmus aber ich will

**[01:17:20]** hier nicht eine math Vorlesung

**[01:17:21]** abgeleiten so spannend das Thema auch

**[01:17:23]** ist so mal Reset so also 101 ist die

**[01:17:27]** Frage ist diese Zahl durch 3 teilbar was

**[01:17:30]** ist das eigentlich 1 2 4 8 also ne genau

**[01:17:32]** die Zahl ne wissen Sie die Zahl ne ist

**[01:17:34]** durch dre teilbar mal gucken ob es

**[01:17:37]** hinkriegt so ma run er macht da

**[01:17:41]** irgendwelche zustandsmagie geht mal nach

**[01:17:43]** rechts und sagt auf einmal accept er

**[01:17:46]** muss also gar nicht so viel rechnen er

**[01:17:47]** weiß es einfach durch Verarbeitung der

**[01:17:49]** Bits das können wir mal

**[01:17:52]** testen wir können ja hier beim Input

**[01:17:54]** noch mal ein bisschen mehr reinmachen a

**[01:17:56]** steht sogar try das hier das hier das

**[01:17:58]** hier na das mache ich aber nicht

**[01:17:59]** Testfälle die der Lieferant mitliefert

**[01:18:02]** sind no immer getürkt das wollen wir

**[01:18:03]** nicht wir machen mal hier noch eine Null

**[01:18:06]** jetzt haben

**[01:18:07]** wir 16 + 1 W 17 17 ist nicht durch 3

**[01:18:12]** teilbar also hier gibt's aufmal nicht

**[01:18:14]** die Regel mit der Quersumme die wir aus

**[01:18:16]** den dezimalenzahlen kennen aber so

**[01:18:18]** ähnlich geht's ja auch so machen wir mal

**[01:18:20]** hier lordad machine ist 17 durch 3

**[01:18:22]** teilbar

**[01:18:24]** und

**[01:18:26]** run auch da geht er durch macht da seine

**[01:18:30]** maschinenmagie und

**[01:18:31]** sagt wo steht jetzt eigentlich also

**[01:18:35]** bleibt in Q2 ja genau hier gibt's jetzt

**[01:18:37]** keinen Zustand nonaccept sondern er geht

**[01:18:39]** einfach nicht in accept rein nur accept

**[01:18:41]** ist hier der Endzustand also auch das

**[01:18:43]** hat er richtig gemacht ja genau so jetzt

**[01:18:47]** Kön wir noch mal eine mal dazu nehmen

**[01:18:49]** und dann war auch keins dieser

**[01:18:50]** vorgelieferten

**[01:18:51]** Beispiele so das wäre jetzt 32 + 1 ist

**[01:18:56]** 33 offenbar sehr gut durch dreiteilbar

**[01:19:00]** und letzter Versuch dann glauben wir die

**[01:19:03]** Maschine ist korrekt ne also so wird in

**[01:19:05]** der Praxis leider auch oft gemacht drei

**[01:19:07]** testcases für die Software geht an den

**[01:19:10]** Kunden aber in dem Fall ist es

**[01:19:12]** vielleicht noch gerechtfertigt weil man

**[01:19:14]** dann auch das Prinzip wirklich

**[01:19:15]** nachvollzogen hat ja ist auch accept ne

**[01:19:18]** also offenbar kann man durch

**[01:19:19]** schrittweises

**[01:19:21]** Auswerten der Bits durch einmal

**[01:19:24]** durchlaufen auch festhalten ne ähnlich

**[01:19:27]** wie bei der Quersumme bei dezimalen

**[01:19:29]** zahlen müssen wir auch nur einmal

**[01:19:30]** durchlaufen und die Quersumme bilden

**[01:19:32]** feststellen ob eine Zahl durch 3 teilbar

**[01:19:34]** ist und das macht diese Maschine wer da

**[01:19:36]** alle Details wissen möchte dann bitte im

**[01:19:40]** Simulator mal angucken die restliche

**[01:19:43]** Zeit muss ich jetzt hier noch für was

**[01:19:44]** anderes

**[01:19:46]** nutzen und zwar haben wir jetzt einfach

**[01:19:49]** festgelegt dass eine Maschine eben

**[01:19:50]** Wörter akzeptieren kann und sie kann

**[01:19:52]** rechnen ne und ähm wir müssen das jetzt

**[01:19:56]** noch natürlich so ein bisschen mal

**[01:19:57]** abkürzen ich könnte noch mehr Beispiele

**[01:19:59]** geben also + 1 haben sie schon gesehen

**[01:20:01]** durch dreiteilber haben sie schon

**[01:20:02]** gesehen wenn Sie das mit dem + 1

**[01:20:05]** verstanden haben ich denke das zwei

**[01:20:06]** Drittel mindestens von ihn haben das

**[01:20:08]** sofort verstanden ne einfach nach rechts

**[01:20:09]** gehen und den Übertrag da transportieren

**[01:20:12]** können sich auch vorstellen ich kann

**[01:20:13]** auch zwei Zahlen addieren ne so wie in

**[01:20:15]** der Grundschule ich schreib die

**[01:20:16]** untereinander geh von rechts nach links

**[01:20:18]** durch ne immer beide vergleichen und

**[01:20:20]** schreibt die Summe hin habe auch

**[01:20:22]** eventuell Übertrag der sich nach links

**[01:20:23]** transportiert okay also ich kann

**[01:20:25]** inkrementieren ich kann addieren wenn

**[01:20:27]** ich addieren kann kann ich auch

**[01:20:28]** subtrahieren das wissen wir wir haben

**[01:20:30]** das zweier Komplement kennengelernt ne

**[01:20:32]** und ich kann auch eine Schleife machen

**[01:20:35]** ich kann ja irgendwo ein Schleifenzähler

**[01:20:37]** hinbauen und den z.B dikrementieren bis

**[01:20:39]** er auf null ist und soange addieren kann

**[01:20:41]** man sich auch vorstellen ist natürlich

**[01:20:43]** komplexer muss ich irgendwie hin und her

**[01:20:44]** laufen brauch vielleicht ein

**[01:20:46]** Trennzeichen sitze ich vielleicht ein

**[01:20:48]** Nachmittag dran ne ganz so schlimm ist

**[01:20:50]** es gar nicht aber ich kann kan zumindest

**[01:20:53]** theoretisch mir vorstellen ja okay ich

**[01:20:54]** kann auch eine Schleife und addieren

**[01:20:56]** okay ich kann multiplizieren weil das

**[01:20:57]** ist tatsächlich Multiplikation heißt ich

**[01:20:59]** muss nur eine Schleife addieren können

**[01:21:01]** das geht auch ne vi geht sogar eleganter

**[01:21:04]** als in der vorschleife aber wir sprechen

**[01:21:06]** nur von Berechenbarkeit nicht von

**[01:21:08]** effizien Berechenbarkeit im Moment ne

**[01:21:11]** okay also ich kann addieren ich kann

**[01:21:12]** multiplizieren ich kann subtrahieren ne

**[01:21:14]** Division durch 3 haben wir eben gesehen

**[01:21:17]** kann man auch noch ein bisschen weiter

**[01:21:18]** abstrahieren okay ich kann auch

**[01:21:19]** dividieren ich habe die grundreichen

**[01:21:20]** Arten ah okay mit den grundreichen da

**[01:21:22]** kann ich aber auch potenzieren ne und

**[01:21:24]** plötzlich merken Sie alles was in der

**[01:21:27]** Mathematik gibt ne wird ja dann doch

**[01:21:29]** beim Rechnen irgendwie zurückgeführt ein

**[01:21:32]** Taschenrechner hat ja jetzt auch keine

**[01:21:34]** magischen Bausteine letztlich hat er

**[01:21:36]** auch eine CPU oder Microcontroller oder

**[01:21:38]** ähnliches und

**[01:21:40]** führt das dann zurück auf solche

**[01:21:41]** elementaren Operationen okay das heißt

**[01:21:43]** die türingmaschine kann alle elementaren

**[01:21:46]** Operationen ja sie kann alles ne sie

**[01:21:50]** glauben spätestens dann wenn sie der

**[01:21:51]** semplersprache kennenlernen merken sie

**[01:21:53]** okay jeder assembller Befehl kann von

**[01:21:55]** der ting Maschine nachgebildet werden

**[01:21:57]** machen wir wie gesagt in ein zwei Wochen

**[01:21:59]** also kann die Maschine alles was eine

**[01:22:01]** Intel CPU kann oder eine AMD CPU kann um

**[01:22:05]** jetzt hier gleich die Konkurrenten zu

**[01:22:06]** nennen ja wenn Sie alles kann was eine

**[01:22:08]** CPU kann und sowieso mehr RAM hat als

**[01:22:11]** alle Rechner auf der Welt zusammen ja

**[01:22:14]** dann kann sie auch alles was mein

**[01:22:15]** Computer kann sie kann es vielleicht nur

**[01:22:18]** sehr dämlich weil sie da hin und her

**[01:22:20]** springt und sehr ineffizient ist aber

**[01:22:22]** sie kann es ne das ist so eine ähm ja

**[01:22:26]** was ich jetzt so mal eben schnell

**[01:22:28]** erzählt habe das ist so eine gewisse

**[01:22:29]** Denkweise dass wir sagen das kommt auf

**[01:22:32]** der nächsten

**[01:22:34]** Folie das was wir so als berechenbar

**[01:22:37]** Ansehen im Sinne von das kann ich

**[01:22:38]** zerlegen in mathematische Einzelschritte

**[01:22:40]** ne wie sie sehr schön sagten Maschine

**[01:22:42]** kann sehr gut regeln Folgen rechnen und

**[01:22:45]** Aufgaben wiederholen das war fast schon

**[01:22:47]** ideal für diese Folie diese Aufzählung

**[01:22:49]** ne das kann eine tingmaschine eben auch

**[01:22:52]** und mehr kann ein Computer sowieso nicht

**[01:22:54]** ne der Rest ist dann nur noch

**[01:22:56]** Performance ne und und Eleganz

**[01:22:59]** Userinterface und so weiter ne aber im

**[01:23:02]** Kern kann er eben mathematisch Dinge

**[01:23:05]** berechnen ne so ferns in diese

**[01:23:07]** Kategorien passen ne und das nennen wir

**[01:23:10]** auch intuitiv berechenbar also schon

**[01:23:12]** bevor es Computer gab hat man so ein

**[01:23:14]** Begriff gehabt wie Berechenbarkeit ja

**[01:23:16]** wenn ich es zerlegen kann wenn ich mit

**[01:23:17]** Zettel und Stift auch mit einzelnen

**[01:23:20]** Anweisungen dann letztlich er en kann

**[01:23:23]** das kann tingmaschine eben auch ne und

**[01:23:27]** dann hat man um mal weiterzuk kommen mit

**[01:23:29]** dieser Theorie über halt gesagt

**[01:23:32]** turingmchinen sind eben ein geeignetes

**[01:23:34]** Modell für Computer ne weil das was eine

**[01:23:37]** tingmchine berechnen kann das ist auch

**[01:23:39]** intuitiv also auch durch Menschen mit

**[01:23:41]** beliebig viel Zeit und Speicher

**[01:23:45]** berechenbar das wird jetzt nicht

**[01:23:47]** bewiesen weil intuitiv berechenbar ist

**[01:23:48]** letztlich ein philosophischer Begriff ne

**[01:23:50]** was können Menschen und sie wissen auch

**[01:23:52]** dass man mindestens me in Philosophie

**[01:23:56]** sicherlich auch in der Theologie wenn

**[01:23:58]** man das unbedingt als Wissenschaft

**[01:23:59]** bezeichnen möchte aber auch drüber

**[01:24:01]** nachdenkt ob der Mensch nicht an der ein

**[01:24:04]** oder anderen Stelle vielleicht wirklich

**[01:24:05]** mehr kann ne also ich habe ja schon

**[01:24:07]** gesagt wir sind ja nur biomaschinen

**[01:24:09]** entspricht vielleicht auch meiner

**[01:24:10]** persönlichen Überzeugung aber da gibt

**[01:24:12]** vielleicht auch jemand der sagt hey

**[01:24:13]** Stopp greweler ne wir sind mehr als eine

**[01:24:15]** Biomaschine ne hier gibt's vielleicht

**[01:24:17]** irgendwelche super abgefahrenen

**[01:24:20]** Quanteneffekte und dann habe ich

**[01:24:21]** plötzlich wirklich eine Seele ne und

**[01:24:23]** mein mein Gehirn kann dann doch noch

**[01:24:24]** mehr als so eine Ansammlung von

**[01:24:26]** Elektronen in deinem ne Computer und das

**[01:24:31]** kann ich jetzt auch nicht unbedingt

**[01:24:32]** widerlegen ne also das dann ne ich habe

**[01:24:35]** schon gesagt D ist man vielleicht sogar

**[01:24:36]** irgendwan Bereich von Philosophie und

**[01:24:38]** Religion ne direkt ein Strich drunter

**[01:24:41]** schöne partydiskussion aber

**[01:24:44]** zunächst mal ne ist auch das Gehirn sehr

**[01:24:47]** gut beschreibbar als als biologisches

**[01:24:50]** Gerät nur eben von uns noch nicht so

**[01:24:51]** wirklich verstanden ne also das ja und

**[01:24:54]** wie gesagt mit diesen Quanteneffekten

**[01:24:55]** haben wir auch den Zufall drin ne

**[01:24:57]** trotzdem gibt sowas wie ein intuitiven

**[01:24:59]** berechenbarkeitsbegriff und der wird

**[01:25:02]** dann eben durch die Touring Maschine

**[01:25:05]** abgebildet das nennt man eben auch die

**[01:25:07]** Church sch Tese oder die Church ting

**[01:25:09]** these nach den beiden Erfindern kann man

**[01:25:11]** sagen das sind zwei wesentliche

**[01:25:13]** wissenschaftliche papers die das so

**[01:25:15]** unabhängig voneinander wiedergegeben

**[01:25:17]** haben hier sehen Sie auch mal Fotos noch

**[01:25:19]** mal von den beiden also t kanen sie

**[01:25:20]** schon der andere ist alo church der hat

**[01:25:23]** viel länger gelebt also wissening ist

**[01:25:25]** auch sehr tragisch sehr früh gestorben

**[01:25:28]** er war zwar Held der theoretischen

**[01:25:30]** Informatik und auch Kriegsheld nur er

**[01:25:33]** war aus der damaligen Zeit gesehen

**[01:25:35]** leider auch

**[01:25:36]** homosexuell leider weil das war eine

**[01:25:39]** Straftat und er wurde dann verurteilt

**[01:25:42]** weil er sich homosexuell betätigt hat er

**[01:25:44]** hatte angenommen dass ihn das schützt

**[01:25:47]** dass er sein Status als Kriegsheld

**[01:25:49]** sozusagen dazu führt dass man da

**[01:25:51]** vielleicht einfach drüber hinweg sieht

**[01:25:53]** wie man es später auch gemacht hätte

**[01:25:54]** vielleicht in 50er 60er Jahren als das

**[01:25:56]** liberalisiert wurde war aber nicht so

**[01:25:58]** das heißt es gab da tatsächlich Menschen

**[01:26:01]** die ihn angezeigt und verurteilt haben

**[01:26:03]** und er wurde dann gezwungen eine

**[01:26:05]** Therapie zu machen also das war

**[01:26:06]** letztlich eine chemische Kastration mit

**[01:26:09]** mit Hormongabe und davon hat er sich

**[01:26:12]** nicht wirklich erholt also seine seine

**[01:26:14]** Todesumstände sind nicht so ganz geklärt

**[01:26:17]** ne also willkommen liebe

**[01:26:18]** verschwungstheoretiker ne wenn irgendwas

**[01:26:20]** nicht ganz geklärt ist kann man immer

**[01:26:21]** ganz viele Vermutungen aufstellen aber

**[01:26:25]** es ging ihm einfach psychisch sehr

**[01:26:27]** schlecht und er hat einen vergifteten

**[01:26:28]** Apfel gegessen das ist das was man

**[01:26:30]** irgendwie weiß alles weitere wird man

**[01:26:33]** wohl nie aufklären können ne ob ihn da

**[01:26:34]** irgendeiner überredet zu hat aber es

**[01:26:37]** spricht einfach dafür dass es auch trotz

**[01:26:39]** der etwas gorilen Umstände schlicht ein

**[01:26:41]** Selbstmord war im Alter von nur 41

**[01:26:43]** Jahren weil er eben Verfolgter

**[01:26:45]** homosexueller war und man seine Helden

**[01:26:48]** Eigenschaft eben dabei ihm nicht als

**[01:26:51]** Vorteil hat gereichen lassen ne also er

**[01:26:53]** hat sich umgebracht church wie gesagt

**[01:26:56]** der ist ja also die waren ja fast so

**[01:26:59]** dieselbe Generation aber der hat also

**[01:27:02]** ein normales hohes Alter erreicht und

**[01:27:04]** hat also auch noch bis in die 70er 80er

**[01:27:06]** Jahre auch weiter geforscht ne und das S

**[01:27:09]** diese church Turing these ne die Klasse

**[01:27:11]** der berechenbaren Funktion spricht mit

**[01:27:14]** den stimmt mit den intuitiv

**[01:27:16]** berechenbaren üerein ne können wir wie

**[01:27:18]** gesagt nicht beweisen weil intuitiv

**[01:27:20]** berechenbar das ist so eine letztlich

**[01:27:22]** menschliche eine gehirnmenschliche

**[01:27:24]** Eigenschaft ne

**[01:27:26]** ähm vereinfacht formuliert wie es da

**[01:27:28]** unten steht also ein Algorithmus ist

**[01:27:31]** etwas was durch eine türingmaschine

**[01:27:33]** berechnet werden kann das ist

**[01:27:35]** tatsächlich ganz hilfreich weil wir

**[01:27:36]** haben ja schon gesagt Algorithmen das

**[01:27:38]** zerlegt ein Problem in verschiedene

**[01:27:40]** Bestandteile und dann kann man natürlich

**[01:27:42]** manchmal streiten ob ein Algorithmus

**[01:27:45]** noch ein solcher ist ne vielleicht macht

**[01:27:47]** jemand einen ganz tollen Algorithmus wo

**[01:27:48]** er bei einem Schritt drin steht also

**[01:27:51]** jetzt Menschen ausführbarer Algorithmus

**[01:27:53]** dann steht vielleicht bei einem Schritt

**[01:27:54]** drin und jetzt hab vielleicht mal eine

**[01:27:56]** gute Idee oder jetzt habe einen

**[01:27:59]** kreativen Einfall und male einen

**[01:28:01]** Elefanten oder irgendwie sowas ne das

**[01:28:03]** sind dann so Schritte die kann dann in

**[01:28:05]** der Beschreibung erstmal nur ein Mensch

**[01:28:07]** ne mag vielleicht für irgendein

**[01:28:08]** Algorithmus hilfreich sein

**[01:28:11]** ist dann aber so ein bisschen gemogelt

**[01:28:13]** wenn man auch sagt ja Moment jeder

**[01:28:14]** Mensch hat doch hier was anderes ne das

**[01:28:16]** das ist kein guter Algorithmus da muss

**[01:28:18]** was mechanisches drin stehen ne und ähm

**[01:28:21]** wenn jemals wenn es mal überhaupt so

**[01:28:25]** eine Diskussion gegeben hätte heute wäre

**[01:28:27]** das keine sinnvolle Diskussion weil wir

**[01:28:30]** das eben mit den Touring machine

**[01:28:31]** ausgedrückt haben das heißt wenn sie mir

**[01:28:33]** ein Algorithmus geben und sind sich

**[01:28:35]** unsicher ne ist das noch ein richtiger

**[01:28:37]** Algorithmus oder sind da Schritte drin

**[01:28:39]** die irgendwie nicht mechanisch genug

**[01:28:42]** sind dann würde ich nur drauf gucken

**[01:28:44]** kann das ein Computer kann das eine ting

**[01:28:45]** machine und wenn ja das ist okay dann

**[01:28:48]** ist es ein Algorithmus und wenn sie da

**[01:28:50]** was beschreiben was ich nicht über

**[01:28:52]** üersetzen kann t masaschine so wie habe

**[01:28:54]** jetzt einen göttlichen Einfall oder so

**[01:28:56]** ne dann kann ich sagen vielleicht spannt

**[01:28:58]** was sie da aufgeschrieben haben aber es

**[01:29:00]** ist eben kein Algorithmus so das ist

**[01:29:02]** irgendwas was ihnen vielleicht hilft im

**[01:29:04]** täglichen Leben aber das können wir

**[01:29:06]** nicht berechnen ne wir können das nicht

**[01:29:08]** mechanisch irgendwie implementieren und

**[01:29:09]** ausrechnen erst recht nicht in Silizium

**[01:29:12]** gießen und ein Computer machen lassen ne

**[01:29:15]** kurz um die Turing masaschine ist das ne

**[01:29:17]** also jetzt betont das Maschinenmodell

**[01:29:19]** der Informatik ne wenn wir also

**[01:29:22]** irgendwie zeigen können etwas kann eine

**[01:29:23]** Turingmaschine nicht dann kann es auch

**[01:29:26]** kein Computer ne jetzt haben wir leider

**[01:29:29]** nur noch die eine Minute ich habe dazu

**[01:29:31]** aber extra auch noch ein ein Video das

**[01:29:32]** kann ich auch noch mal verlinken ne eine

**[01:29:34]** Funktion sehen wir als berechenbar an

**[01:29:36]** wenn Sie von einer ting Maschine also

**[01:29:37]** einem abstrakten Modell eines Computers

**[01:29:39]** berechnet werden kann diese operiert auf

**[01:29:41]** einem unendlich langen Band und kann

**[01:29:43]** sich in jedem Schritt nach links oder

**[01:29:44]** rechts bewegen und ein Symbol lesen oder

**[01:29:46]** schreiben eine Funktion auf den

**[01:29:48]** natürlichen Zahlen nennen wir daher

**[01:29:49]** berechenbar wenn es eine türingmaschine

**[01:29:51]** gibt die wenn sie mit dem Argument

**[01:29:52]** gestartet wird den Funktionswert auf das

**[01:29:54]** Band schreibt und stoppt mehrere

**[01:29:55]** Argumente werden durch das blank Symbol

**[01:29:57]** getrennt das ja auch sonst auf dem

**[01:29:58]** unendlich langen Band zu finden ist eine

**[01:30:00]** formale Sprache z.B eine Teilmenge der

**[01:30:02]** binären Strings nennen wir entscheidbar

**[01:30:04]** wenn ihre charakteristische Funktion

**[01:30:06]** berechenbar ist das heißt es gibt eine

**[01:30:08]** Maschine die eine Eins ausgibt wenn ein

**[01:30:09]** eingabewort zu Sprache gehört sonst eine

**[01:30:11]** Null ausgibt nun möchten wir ganze Tring

**[01:30:13]** Maschine als Eingabe für eine andere

**[01:30:15]** Tring Maschine vorsehen können dazu

**[01:30:16]** numerieren wir die Eingabe und

**[01:30:18]** ausgabesymbole durch die Bewegungen für

**[01:30:20]** links und rechts auch und den zust geben

**[01:30:22]** wir ebenfalls natürliche Zahlen diese

**[01:30:24]** fünf trupel können wir hintereinander

**[01:30:25]** binär aufs Band schreiben und die

**[01:30:26]** blanktrennsymbole noch durch ein ein

**[01:30:28]** ersetzen sass jede Maschine letztlich

**[01:30:30]** durch eine natürliche binär codierte

**[01:30:31]** Zahl ausgedrückt wird das spezielle

**[01:30:33]** halteprobleme bezeichnen nun die Sprache

**[01:30:35]** alle binären Wörter mit der Eigenschaft

**[01:30:37]** dass eine durch das binäre Wort

**[01:30:38]** beschriebene turingmchine mit dem Wort

**[01:30:40]** selbst als Eingabe anhält das spezielle

**[01:30:42]** halteproblem ist also eine Sprache über

**[01:30:44]** den binären Ziffern und diese ist nicht

**[01:30:46]** entscheidbar so wurde sie konstruiert um

**[01:30:48]** ein Beispiel der nicht entscheidbaren

**[01:30:49]** Sprache zu finden wäre sie nämlich

**[01:30:51]** cheidbar dann gäbe es eine Maschine m

**[01:30:53]** die die charakteristische Funktion

**[01:30:54]** berechnet dann könnten wir aber eine

**[01:30:56]** modifizierte Maschine m Strich erzeugen

**[01:30:58]** die anstatt 1 auszugeben endlos läuft

**[01:31:00]** wenn diese Maschine m strich mit ihrer

**[01:31:01]** programmcodierung gestartet wird und

**[01:31:03]** dann anhält folgt daraus dass M mit

**[01:31:05]** Eingabe der Codierung eine Null ausgeben

**[01:31:07]** würde also wäre die Codierung nicht in

**[01:31:08]** der Menge h enthalten woraus folgt dass

**[01:31:10]** auch die modifizierte Maschine mit sich

**[01:31:12]** selbst als Eingabe nicht hält was zu

**[01:31:14]** einem Widerspruch führt das spezielle

**[01:31:16]** halteproblem kann also nicht

**[01:31:17]** entscheidbar sein aus dieser Erkenntnis

**[01:31:19]** kann man auch ableiten dass das

**[01:31:20]** allgemeine halteproblem nicht cheidbar

**[01:31:22]** ist es gibt also kein Computerprogramm

**[01:31:23]** das allgemein feststellen kann ob ein

**[01:31:25]** anderes Computerprogramm anhält dies ist

**[01:31:27]** eine wichtige Erkenntnis aus der

**[01:31:29]** theoretischen Informatik die bereits in

**[01:31:30]** den 30er Jahren gewonnen wurde und bis

**[01:31:32]** heute wichtige praktische Implikationen

**[01:31:33]** hat so kann beispielsweise ein

**[01:31:35]** viruscanner niemals zuverlässig

**[01:31:36]** entscheiden ob eine untersuchte Datei

**[01:31:38]** gefährlich ist oder nicht da kann ich

**[01:31:39]** einmal allgemein feststellen ob sie als

**[01:31:41]** ausgeführtes Programm anhalten würde

**[01:31:43]** oder nicht nur glauben Sie es bitte es

**[01:31:44]** gibt eben tatsächlich unentscheidbare

**[01:31:46]** Probleme wie wir sagen also auch

**[01:31:48]** Funktion die eine Maschine nicht

**[01:31:49]** berechnen kann und das wissen wir schon

**[01:31:52]** seit ja über 80 Jahren genau damit lass

**[01:31:56]** ich sie für heute sorry für die 2

**[01:31:57]** Minuten überziehen wir sehen uns gleich

**[01:31:59]** in der

**[01:32:01]** üb

