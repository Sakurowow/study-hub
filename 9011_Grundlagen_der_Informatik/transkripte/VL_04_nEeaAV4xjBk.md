# Grundlagen der Informatik und Computernetze (VL 04): Reguläre Ausdrücke (Kleene, technische Regex)

- **Video-ID:** `nEeaAV4xjBk`
- **URL:** https://www.youtube.com/watch?v=nEeaAV4xjBk&list=PLqIUu1-N8ToP3QLuDxn7EvKLoxeKfEXyU&index=4
- **Abschnitt:** Vorlesung 04
- **Sprache:** de (automatisch (ASR))

## Transkript

**[00:01]** Ja, schönen guten Morgen. Ich begrüße

**[00:03]** Sie zur vierten Vorlesung Grundlagen der

**[00:05]** Informatik und Computernetze.

**[00:07]** Auch heute, schön, dass Sie wieder da

**[00:08]** sind.

**[00:10]** Ähm, genau, Sie sehen schon, also heute

**[00:12]** geht's um reguläre Ausdrücke. Das ist so

**[00:15]** ein weiteres, wenn Sie so wollen, Tool,

**[00:19]** ne, mit dem man auch formale Sprachen

**[00:21]** beschreiben kann. Allerdings auch eins

**[00:23]** mit sehr praktischen Anwendungen. Wir

**[00:26]** haben auch heute nicht ganz so viel

**[00:27]** theoretischen Stoff, also wer beim

**[00:28]** letzten Mal vielleicht so ein bisschen

**[00:30]** geschockt war, kann ich jetzt sagen, ist

**[00:31]** heute

**[00:33]** bisschen angenehmer. Für andere

**[00:34]** vielleicht enttäuschend, die wollen

**[00:35]** vielleicht so richtig Mathe machen und

**[00:37]** haben sich schon eine Woche gefreut,

**[00:39]** aber ja, ich kann ja nur den Stoff auch

**[00:41]** präsentieren, der jetzt hier vorgesehen

**[00:44]** ist. Und heute eben, wie gesagt,

**[00:46]** reguläre Ausdrücke. Und das ist z.B.

**[00:49]** auch ein Tool, das gibt's auch in der

**[00:50]** technischen Variante, das stelle ich

**[00:51]** Ihnen gleich vor, also gibt's sozusagen

**[00:52]** eine theoretische und technische

**[00:54]** Variante.

**[00:55]** Und da nutzen es z.B. auch so Admins

**[00:59]** oder Entwickler, insbesondere auch

**[01:01]** Tester.

**[01:03]** Wissen ja nicht alle, was Admins sind.

**[01:05]** Ich benutze ja manchmal solche Begriffe,

**[01:06]** weil ich jetzt natürlich auch schon

**[01:08]** Jahrzehnte Berufserfahrung Ihnen äh

**[01:10]** weitestgehend voraus habe. So ein paar

**[01:12]** Ältere gibt's ja hier auch. Wer kann

**[01:14]** denn so in einem Satz sagen, was macht

**[01:15]** eigentlich ein Admin?

**[01:17]** So, mehr so eine Abkürzung, ne,

**[01:18]** Administratorin, ja, aber

**[01:22]** eben haben noch alle genickt, ne, aber

**[01:24]** jetzt oder viele genickt. Also in einem

**[01:25]** Satz,

**[01:27]** was macht eigentlich ein Admin? Da

**[01:28]** fragen sich auch den ganzen Tag, ne, was

**[01:29]** macht der da eigentlich, ne, in seiner

**[01:31]** Behausung, ne?

**[01:34]** Gar keiner?

**[01:35]** Versuchen Sie mal, das Eis zu brechen.

**[01:39]** Ja. Verwaltet Rechnernetze. Er verwaltet

**[01:42]** Rechnernetze. Genau, also nicht nur

**[01:44]** einen Rechner, sondern viele, ganze

**[01:45]** Netze. Ja, ich glaube ich schon ganz gut

**[01:48]** so in einem

**[01:49]** Halbsatz, ne, so zusammengefasst, ja.

**[01:53]** Es gibt auch so so größere und kleinere

**[01:54]** Admins, so bei aller Vorsicht, aber es

**[01:56]** sind ja fast keine hier, ne? Also man

**[01:58]** kann das so ein bisschen unterteilen.

**[02:01]** Aber

**[02:03]** so, äh, der Admin und dann gibt's halt

**[02:05]** welche, die machen First Level.

**[02:10]** Also erste Ebene heißt es auf Deutsch.

**[02:12]** Was ist First Level? Weiß das auch

**[02:13]** jemand?

**[02:17]** Ja. Das ist die erste Anlaufstelle, das

**[02:20]** heißt Telefonsupport, E-Mail-Support.

**[02:22]** Die meistens direkt die passende erste

**[02:24]** Anlaufstelle. Genau, erste Annahme,

**[02:26]** erste Anlaufstelle, Telefonsupport, sehr

**[02:28]** gut. Also, haben Sie sowas schon mal

**[02:29]** gemacht? Das kam erst gerade, das war

**[02:30]** schon fast eine Ah, ja, okay. Dann

**[02:32]** versuche ich es jetzt ein bisschen

**[02:33]** harmloser auszudrücken.

**[02:35]** Genau. Ähm, also das sind diejenigen

**[02:37]** Admins, ähm, ja, müssen ja nicht drum

**[02:40]** herumreden, die brauchen nicht ganz so

**[02:43]** tiefe Kenntnisse, wie die anderen

**[02:44]** gleich, ne? Müssen sich aber in der

**[02:46]** Technik auskennen. Die brauchen aber so

**[02:48]** ein bisschen Social Skills, People

**[02:50]** Skills, ne? Also, die haben es mit

**[02:52]** anstrengenden Menschen zu tun, ne? So

**[02:55]** aufgeregten Hipstern, weil der Notebook

**[02:57]** nicht funktioniert, so, ne? Ähm, und

**[02:59]** dann muss man denen helfen, oder weil

**[03:01]** der Drucker nicht druckt oder der

**[03:02]** Bildschirm dunkel bleibt oder so, ne?

**[03:04]** Manchmal wundere ich das auch, weil die

**[03:06]** haben da eine Fehlerbeschreibung, die

**[03:07]** kriegen sie am Telefon und müssen sich

**[03:09]** das auch vorstellen dann, ne? Also,

**[03:10]** jetzt drücken Sie da, drücken Sie da,

**[03:11]** nein, nicht weiterdrücken und so. Das

**[03:13]** heißt also, der hat sozusagen so eine

**[03:15]** Art inneres Auge, wo er sich den Desktop

**[03:17]** vorstellen kann, bis er sich

**[03:18]** aufschaltet, ne? Genau. First Level

**[03:21]** Admins, ähm, gilt manchmal auch als

**[03:23]** Einstiegsposition, kann man streiten,

**[03:26]** machen nicht unbedingt Informatiker,

**[03:28]** aber auch, ne? Ähm, man kann sich ja

**[03:31]** eventuell noch später weiterentwickeln,

**[03:32]** aber es gibt auch welche, die lieben den

**[03:33]** Job, die einfach sagen, ich komme gut

**[03:35]** mit Menschen zurecht und ohne die läuft

**[03:37]** es auch nicht, ne? Also, die IT würde

**[03:39]** nicht nutzbar bleiben, wenn Sie kein

**[03:41]** gutes First Level haben, egal ob jetzt

**[03:43]** Firma oder oder Behörde oder so.

**[03:45]** Manchmal wird das auch outsourced. Es

**[03:47]** kann sein, Sie, ne, Sie sind irgendwo

**[03:48]** bei Siemens in München, ne, sagen jetzt

**[03:50]** hier, ich habe ein Computerproblem, dann

**[03:52]** ändert sich meldet sich so ein Kollege

**[03:54]** aus Indien im Callcenter, ne?

**[03:56]** Und hat dann aber trotzdem die perfekten

**[03:58]** Antworten. Das kann man heute so

**[04:00]** globalisieren und äh outsourcen.

**[04:03]** Genau. Ich vereinfache so ein bisschen,

**[04:05]** natürlich gibt's viel mehr, aber so im

**[04:08]** Groben. Dann gibt's noch den richtigen

**[04:09]** Admin.

**[04:13]** Jetzt will ich nicht sagen, dass die

**[04:14]** keine People Skills haben, aber für

**[04:16]** viele trifft es zu, ne? Also, so ein

**[04:18]** bisschen brummigere Typen, äh, manchmal

**[04:20]** auch so Fachinformatikerinnen,

**[04:22]** auch auch akademische Informatiker,

**[04:24]** viele Quereinsteiger auch, ne?

**[04:27]** Und die kümmern sich eben um Netzwerk,

**[04:29]** um Server, äh, um, ähm,

**[04:32]** ja, dass das auch die die großen

**[04:34]** wichtigen Geräte im Rechenzentrum eben

**[04:36]** funktionieren, ne? Also,

**[04:38]** Datenbank-Admins, äh, das sind solche,

**[04:40]** äh,

**[04:41]** Spezialisierungen, also, wenn man größer

**[04:43]** ist, äh, als Organisation, hat man

**[04:45]** Spezialisierungen, also DB für

**[04:47]** Datenbank,

**[04:48]** ne, Netzwerke.

**[04:50]** Was hatte ich noch gesagt? Ja, allgemein

**[04:52]** Server eben.

**[04:55]** Genau.

**[04:57]** Und das ist so eine gewisse

**[04:58]** Unterteilung, ne?

**[05:00]** Ähm, die brauchen tiefere Kenntnisse,

**[05:02]** die müssen auch planen können, ne,

**[05:04]** vielleicht schon die Struktur des

**[05:06]** Netzwerkes, des Servers von übermorgen

**[05:09]** im Kopf haben, ne? Also auch solche

**[05:11]** Entscheidungen treffen, was wird wie

**[05:12]** konfiguriert und eingekauft, ne?

**[05:15]** Während First Level, das ist halt dieses

**[05:16]** Troubleshooting, ne?

**[05:18]** Ähm, wenn Sie zu so einem Admin hingehen

**[05:20]** und sagen, hier, hallo, ne, also jetzt

**[05:22]** so ein bisschen Klischee, aber äh, alle

**[05:24]** Rechner stehen und das Wasser in einem

**[05:26]** Rechenzentrum und, ne, alle sind hier

**[05:28]** ganz aufgeregt. Es kann sein, dass er

**[05:31]** sich 5 Sekunden erst gar nicht mal

**[05:32]** bewegt, ne? Also, so erstmal so schaut,

**[05:35]** ne, bis Sie sich beruhigt haben, ne, und

**[05:37]** dann sagt er, ne,

**[05:38]** so, ich gucke mal, hier ist eine Tasse

**[05:39]** Kaffee, die trinkt sich nicht von

**[05:41]** alleine aus, ne? Und jetzt

**[05:43]** ganz ruhig, ne?

**[05:45]** Und dann guckt er mal, also solange da

**[05:46]** ein Serverraum unter Wasser steht, stört

**[05:48]** ihn das nicht, weil heute ist

**[05:49]** Hardware-Replikation, ne? Das heißt, man

**[05:51]** hat dann doppelte Auslegung des

**[05:53]** Serverraums, da funktioniert noch alles,

**[05:55]** ne?

**[05:56]** Genau, aber das ist so eine, wie gesagt,

**[05:58]** grobe Unterscheidung. Dann setzt sich

**[06:00]** hier eben auch oder auch beim Testen

**[06:01]** oder Entwickeln.

**[06:03]** Genau, also man kann die Entwickler auch

**[06:05]** unterteilen.

**[06:07]** Die werden mir aufs Dach steigen, wenn

**[06:09]** die das sehen, aber guckt ja keiner.

**[06:11]** Also,

**[06:12]** es gibt dann, sagen wir mal, Leute, die

**[06:14]** testen, ne, ganz beliebt. Und

**[06:19]** jetzt um um jetzt hier sozusagen in der

**[06:21]** Analogie zu bleiben, das wären dann die

**[06:23]** Coder,

**[06:27]** die mit richtig Erfahrung, ne? Das deute

**[06:29]** ich ja an durch die Großbuchstaben. Ähm,

**[06:32]** natürlich gibt's viel mehr Rollen. Sie

**[06:33]** wissen, heute gibt's Scrum Master und

**[06:35]** Scrum Superhero und äh alle möglichen

**[06:37]** Rollen, ne, um das hier irgendwie ganz

**[06:39]** perfekt und agil zu machen. Ist auch für

**[06:41]** Architekten, ne, hochbezahlte

**[06:43]** Spezialisten.

**[06:45]** Aber es gibt auch welche, die sagen, sie

**[06:46]** werden gerne so Software-Tester.

**[06:48]** Ich weiß nicht, warum, ne, aber manche

**[06:50]** machen das gerne, ne?

**[06:52]** Ähm, so Tester, die, wie soll man sagen,

**[06:54]** es ist so, die

**[06:55]** die gehören irgendwie dazu, zur

**[06:57]** Entwicklungsmannschaft, ohne sie geht's

**[06:58]** nicht. So ein bisschen die Schlagzeuger

**[07:00]** unter den Entwicklern, ne? Also dürfen

**[07:01]** am Tisch sitzen, ne, alle haben sie

**[07:03]** gerne, verdienen vielleicht etwas

**[07:05]** weniger Geld als die anderen, ne?

**[07:07]** Ähm, zum Feierabend immer schneller, ne?

**[07:09]** Sie kennen das, ne? Und die Coder, ähm,

**[07:12]** fühlen sich da manchmal etwas erhabener,

**[07:14]** wissen aber auch, es muss immer

**[07:16]** regelmäßig getestet werden, ne? Zum

**[07:18]** Testen braucht man eben solche Tools,

**[07:20]** die dann auch mit formalen Sprachen

**[07:21]** manchmal zu tun haben, z.B. diese

**[07:23]** regulären Ausdrücke, um auch Logfiles

**[07:25]** auszuwerten, ne, wenn die Applikation

**[07:27]** irgendwas rausgibt.

**[07:29]** Das braucht dann auch der Admin hier

**[07:30]** oben, ne? Der bekommt dann, der ist ja

**[07:33]** das höhere Level, ne? Also, wenn der

**[07:35]** First Level nicht mehr weiterweiß, ne,

**[07:37]** ähm, dann muss er ran. Also, wenn Sie

**[07:39]** Ihren richtigen Admin mal ärgern wollen,

**[07:41]** sagen Sie nicht sowas wie, hier kann

**[07:43]** keiner PC benutzen, ne? Also, weiß ich,

**[07:46]** wenn Sie, wenn Sie mutig sind, sagen Sie

**[07:47]** eher sowas hier, ich glaube, der

**[07:48]** SAP-Core-Server hat gerade

**[07:49]** durchgebootet, ne?

**[07:51]** Dann bewegt er sich aber schnell, ne?

**[07:53]** Also, so außerhalb der Wartungszeit so

**[07:55]** ein Server-Reboot oder so, das ist dann

**[07:57]** doch etwas, dann wird er auch nervös.

**[07:59]** Ich weiß nicht, ob dieser Scherz jemals

**[08:01]** Ihnen dann verziehen wird, ne, aber

**[08:03]** zumindestens sorgen Sie dafür ein paar

**[08:05]** Minuten für Blutdruck, ne?

**[08:07]** Genau. So, jetzt haben Sie schon mal

**[08:08]** einen groben Überblick über das spätere

**[08:10]** Berufsleben. Das wird sich später noch

**[08:12]** verfeinern, ja?

**[08:14]** Aber jetzt kommen wir auch mal zu diesen

**[08:15]** Tools.

**[08:17]** Was Sie jetzt wieder sehen, ist so eine

**[08:18]** mathematische Definition.

**[08:21]** Danach wird es aber direkt mit

**[08:22]** Beispielen unterfüttert. Ich verspreche

**[08:24]** wirklich, es ist deutlich weniger jetzt

**[08:26]** zu abstrahieren als letzte Woche, ja?

**[08:28]** Wie gesagt, so immer als Hilfestellung

**[08:30]** an diejenigen, die da bisschen

**[08:32]** erschrocken waren. Und zwar lernen wir

**[08:34]** jetzt, was reguläre Ausdrücke sind und

**[08:36]** wir lernen zuerst, wie sie aussehen. Das

**[08:39]** ist sowieso eine wichtige äh

**[08:40]** Unterscheidung, die die muss man mal

**[08:42]** drauf haben, also ich denke, die meisten

**[08:43]** tun sich jetzt auch nicht schwer, aber,

**[08:45]** ne, Begriffe sind halt wichtig, gerade

**[08:47]** bei wissenschaftlichen Fächern. Wir

**[08:49]** lernen zuerst, wie sie aussehen. Wir

**[08:51]** sagen auch, wir lernen zuerst die

**[08:52]** Syntax. Und danach lernen wir, sage ich

**[08:55]** gleich auf der nächsten Folie dann, ne,

**[08:57]** die Semantik, also was sie bedeuten, was

**[08:59]** sie bewirken, ne? Also, die haben

**[09:01]** natürlich jetzt auch eine Bedeutung, man

**[09:03]** macht nicht zum Spaß irgendwelche

**[09:04]** syntaktische Darstellung. Trotzdem

**[09:06]** sollten Sie das immer auseinanderhalten.

**[09:10]** Ist wirklich nicht ganz unwichtig, weil

**[09:11]** das sind manchmal so auch systematische

**[09:13]** Fehler, dass

**[09:14]** ja, dass manchmal auch dann Ausdrücke

**[09:16]** und Mengenoperationen so weiter alles

**[09:18]** durcheinander geworfen, weil jemand

**[09:19]** sagt, da ist doch so ein Stern, das war

**[09:21]** doch, ne, und dann muss man immer sagen,

**[09:23]** ganz ganz locker, erstmal reden wir über

**[09:25]** einen Ausdruck. Was ist hier die Syntax,

**[09:27]** die Sie meinen, ne? Okay, also erstmal

**[09:29]** Syntax.

**[09:31]** Das wird induktiv definiert, das heißt,

**[09:33]** man macht so eine Handvoll, noch nicht

**[09:35]** mal ganz, sehr einfache reguläre

**[09:37]** Ausdrücke auf und dann setzt man daraus

**[09:40]** weitere zusammen. Die können dann auch

**[09:42]** sehr groß sein, ne? Das heißt, die

**[09:43]** ersten sind fast nicht zu gebrauchen.

**[09:47]** Und zwar auch hier, man hat zunächst ein

**[09:48]** Alphabet, ne?

**[09:50]** Und dann sagen wir, dieses Symbol für

**[09:52]** die leere Menge ist ein regulärer

**[09:54]** Ausdruck.

**[09:56]** Was auch immer das bedeutet, man Sie

**[09:57]** können sich schon vorstellen, es hat

**[09:58]** wahrscheinlich auch später mit der

**[09:59]** leeren Menge zu tun, aber erstmal ist es

**[10:02]** nur ein Symbol.

**[10:04]** Okay, das war nicht so schwer, ne? Dann

**[10:06]** das Symbol Epsilon, ne, was Sie kennen,

**[10:09]** das leere Wort, das ist auch ein leerer

**[10:11]** ein regulärer Ausdruck. Okay, kennen Sie

**[10:13]** schon mal zwei, wenn Sie sie vorher

**[10:15]** nicht kannten. Ne, und jedes Zeichen aus

**[10:17]** dem Alphabet selbst ist auch ein

**[10:18]** regulärer Ausdruck, ne?

**[10:20]** Okay?

**[10:22]** Wir können z.B. schon mal vorstellen,

**[10:23]** das Alphabet wäre

**[10:26]** ich nehme als Beispiel

**[10:28]** mal wieder A bis Z, ne?

**[10:31]** Also lateinische Kleinbuchstaben,

**[10:34]** ne? Dann wäre z.B.

**[10:37]** das hier ein regulärer Ausdruck oder das

**[10:40]** Epsilon, ne?

**[10:42]** Oder das B,

**[10:44]** weil ja alle Zeichen aus Sigma reguläre

**[10:47]** Ausdrücke sind. Schreibe ich mal hin,

**[10:49]** was ich damit meine. Das ist übrigens

**[10:50]** eine gängige Abkürzung, bei der

**[10:52]** Gelegenheit kann ich die auch einführen.

**[10:54]** Regular Expression im Englischen,

**[10:56]** deswegen kurz Regex und manchmal auch

**[10:58]** Regex

**[10:59]** ne, also mit mit P noch dahinter.

**[11:01]** Das sind jetzt also drei Beispiele für

**[11:03]** reguläre Ausdrücke.

**[11:05]** Okay, es geht noch noch weiter. Wenn ich

**[11:07]** schon zwei reguläre Ausdrücke habe, ne?

**[11:09]** Das ist jetzt sozusagen diese

**[11:11]** Vervielfältigung, ne? Jetzt habe ich

**[11:12]** also erst habe ich die Legosteine und

**[11:14]** jetzt, wie kann ich die zusammensetzen,

**[11:16]** ne?

**[11:17]** Die nenne ich Alpha und Beta, zwei

**[11:18]** beliebige reguläre Ausdrücke, dann kann

**[11:21]** ich die einfach hintereinander

**[11:22]** schreiben, ne? Konkatenation. Okay,

**[11:25]** damit weiß ich jetzt auch

**[11:28]** BABA,

**[11:30]** ne, ich kann das ja mehrfach machen, ist

**[11:32]** ein regulärer Ausdruck, was auch immer

**[11:34]** das bedeutet, Baba,

**[11:37]** und ich kann Klammern drum machen und

**[11:39]** einen senkrechten Strich.

**[11:41]** Der wird als oder gelesen meistens, ne?

**[11:44]** Erkennen Sie auch schon, was die

**[11:45]** Semantik wohl ist, ne?

**[11:48]** Aber erstmal lernen wir das so.

**[11:51]** Das z.B., ne? B oder BA in Klammern drum

**[11:55]** herum, ist auch ein regulärer Ausdruck,

**[11:57]** das folgt aus dieser Syntaxregel. Und

**[11:59]** zum Schluss der sogenannte Kleene-Stern,

**[12:02]** also nach dem Erfinder Kleene. Ich kann

**[12:06]** Klammern drum machen um einen regulären

**[12:08]** Ausdruck und so einen Stern auf Höhe,

**[12:10]** ne? Also nicht auf die Waagerechte,

**[12:11]** sondern so wie hoch Stern. Und auch das

**[12:13]** ist ein regulärer Ausdruck.

**[12:17]** Also z.B.

**[12:19]** dieser hier.

**[12:21]** Also jetzt nur Beispiele. Man erkennt

**[12:22]** auch schnell, es sind unendlich viele,

**[12:24]** die kann ich nicht alle aufschreiben.

**[12:25]** Ich kann das ja immer größer machen, ne?

**[12:28]** Gut.

**[12:29]** Ist aber super einfach, ne? Also

**[12:32]** eigentlich muss man nur diese, vor allem

**[12:33]** diese drei Regeln da runter, ne? Ich

**[12:34]** kann die hintereinander schreiben und

**[12:37]** mit Oderoperator oder mit Klammern und

**[12:38]** Stern schreiben.

**[12:41]** Gut.

**[12:43]** Ich habe hier auf der Folie noch ein

**[12:45]** paar weitere Beispiele, dass Sie das nur

**[12:47]** mal etwas systematischer sehen, aber es

**[12:49]** ist wieder ein Schreibfehler, ne? Aber

**[12:51]** ist dann regulärer Ausdruck oder Hund

**[12:53]** oder Katze, ne?

**[12:56]** So einfach zwei Wörter auch durch oder

**[12:58]** getrennt, da habe ich so zusammensetzen.

**[13:01]** Alles oder Epsilon, ne? Könnte fast

**[13:03]** sagen alles oder nichts, ne? Aber wir

**[13:05]** bleiben jetzt erstmal bei der Syntax.

**[13:07]** Oder auch so was wie unten links, ne?

**[13:09]** Mehrere gesternte Operatoren, ne?

**[13:14]** Ist nicht so schwer, ne? Und äh jetzt

**[13:17]** schon zur Schreibweise, wir neigen ja

**[13:19]** dazu, manchmal etwas abzukürzen, auch

**[13:21]** bei mathematisch formalen Schreibweisen.

**[13:24]** Ist immer so ein bisschen gefährlich,

**[13:26]** man darf es eigentlich dann machen, wenn

**[13:28]** man es verabredet

**[13:29]** und wenn es keine Zweifel gibt, was es

**[13:31]** bedeutet, ne? So wie diese drei Punkte,

**[13:33]** ne? Wenn ich von A bis Z zähle, ne?

**[13:36]** Das ist für den Menschen ist das dann

**[13:37]** klar, ne? Ist hier ein nicht nur ein

**[13:39]** Alphabet, sondern das Alphabet, dann

**[13:42]** weiß ich, da sind dann alle lateinischen

**[13:44]** Buchstaben drin. Wenn das allen klar

**[13:46]** ist, darf ich das abkürzen, dann ist es

**[13:47]** nicht mathematisch irgendwie schlecht

**[13:50]** oder nicht wohl definiert oder so. Und

**[13:52]** das machen wir jetzt hier auch. Oben

**[13:54]** rechts sehen Sie eine Konstruktion, ne?

**[13:56]** Also ich kann ja erst diesen

**[13:57]** Oderoperator machen, dann habe ich

**[13:58]** einmal Klammern, dann kann ich diese

**[14:01]** Sternerweiterung machen. Das ist aber

**[14:02]** noch mal Klammern, weil die Regel, die

**[14:05]** Sie jetzt nicht mehr sehen, ich gehe mal

**[14:06]** einmal kurz auf die Folie zurück. Die

**[14:08]** Regel war ja, ne? Wenn Alpha ein

**[14:10]** Ausdruck ist, dann ist Klammer auf Alpha

**[14:12]** Klammer zu Stern auch ein Ausdruck. Das

**[14:16]** heißt aber, mit dem Stern kommen auch

**[14:17]** die zwei Klammern, ne? Links und rechts,

**[14:19]** ne?

**[14:22]** Ich kann also das nur so machen, wie es

**[14:24]** oben rechts ist, ne? A oder B in

**[14:26]** Klammern und dann noch mal in Klammern

**[14:27]** hoch Stern.

**[14:29]** Andererseits,

**[14:30]** der Mathematik sagen wir immer dann,

**[14:34]** wenn wir Klammern haben, wenn es mehrere

**[14:36]** sind, ne? Und da ist nichts dazwischen,

**[14:39]** sind die obsolet.

**[14:41]** Ne? Wie bei algebraischen Termen, ne?

**[14:43]** Ich kann so was schreiben wie Klammern A

**[14:45]** plus B zum Quadrat, das ist die

**[14:47]** binomische Formel. Ich kann auch

**[14:48]** schreiben Klammer auf Klammer auf

**[14:49]** Klammer auf A plus B Klammer zu Klammer

**[14:51]** zu Klammer zu zum Quadrat.

**[14:53]** Das ist aber höchstens ein Spaß, wenn

**[14:55]** man an so was Spaß hat, das ändert

**[14:57]** mathematisch nichts, ne? Das sind dann

**[14:59]** überflüssige Klammern und das wird hier

**[15:01]** direkt verabredet, wenn es bei diesen

**[15:03]** Ausdrücken überflüssige Klammern gibt,

**[15:06]** ne? In dieser Hinsicht kann man die

**[15:07]** weglassen, ohne die Syntax zu verletzen.

**[15:09]** Deswegen ist auch A oder B Stern

**[15:12]** erlaubt, ne?

**[15:14]** Nach den Regeln konnte ich das nicht

**[15:15]** direkt bilden, aber dann wenn erstmal

**[15:17]** eine doppelte Klammer da steht, ist das

**[15:19]** erlaubt. Da habe ich so eine Bemerkung

**[15:21]** extra gemacht, genau.

**[15:24]** Und ich kann auch so was schreiben wie A

**[15:25]** Stern B Stern C Stern, ne? Da müsste

**[15:28]** eigentlich jeweils eine Klammer stehen,

**[15:29]** aber der Stern bezieht sich dann eben

**[15:31]** auf das Zeichen davor. So ist es auch

**[15:33]** sonst, ne? In der Mathematik, wenn ich

**[15:35]** da Quadrat schreibe oder so, ne?

**[15:38]** Also kann man auch da diese Klammer

**[15:40]** weglassen,

**[15:41]** da werden die Ausdrücke etwas einfacher.

**[15:43]** Das dient also einfach der Erleichterung

**[15:46]** der Schreibweise.

**[15:48]** Okay, ne? Oder eben komplexere Dinge,

**[15:50]** wieder stehen A Stern B Stern und so

**[15:51]** weiter, irgendwas mit Maus und oder

**[15:53]** Epsilon. Die werden uns gleich noch

**[15:55]** begegnen, ne? Also all das sind reguläre

**[15:57]** Ausdrücke. Wenn ich viele Klammerebenen

**[15:59]** habe, kann ich auch größere Klammern

**[16:01]** machen, ne?

**[16:02]** Ähm also innen kleinere, außen größere.

**[16:05]** Das hat auch keine Semantik, das hilft

**[16:07]** nur dem menschlichen Auge, ne? Also

**[16:09]** sprich unserem Gehirn, da diese

**[16:11]** geklammerten Teilausdrücke

**[16:13]** zu sehen, ne? Also mehr als steckt da

**[16:15]** nicht dahinter bei diesen großen

**[16:16]** Klammern. Und wenn man noch mehr

**[16:18]** braucht, macht man manchmal große eckige

**[16:20]** oder so,

**[16:21]** nur dass Ihnen das schon mal klar ist.

**[16:23]** Okay.

**[16:25]** Wir haben ja gesagt, erst die Syntax,

**[16:27]** die Semantik kann man eher ahnen, aber

**[16:30]** das legen wir jetzt ganz genau fest. Und

**[16:32]** das macht man auch mit derselben

**[16:33]** Konstruktion, so schrittweise und

**[16:35]** induktiv, ne?

**[16:37]** Wir haben ja das Symbol für die leere

**[16:39]** Menge, ne?

**[16:41]** Jedem Ausdruck wird eine Sprache

**[16:43]** zugeordnet. Das ist erstmal die

**[16:45]** Sprechweise, ne? Also wir sagen nicht,

**[16:46]** der Ausdruck erzeugt die Sprache, sagt

**[16:49]** man manchmal, weil es später lernen Sie,

**[16:51]** was Grammatiken sind, da ist das eine

**[16:52]** Sprechweise, also nicht wundern, aber

**[16:55]** ganz korrekt ist es, der dem Ausdruck

**[16:57]** wird eine Sprache zugeordnet. Man kann

**[16:59]** auch sagen, er beschreibt eine Sprache,

**[17:01]** bei einzelnen Wörtern sagen wir auch

**[17:02]** oft, das ist technisch bedingt, der

**[17:04]** Ausdruck matcht auf ein Wort. Ähm mit es

**[17:07]** damit ist gemeint, das Wort ist Element

**[17:10]** der zugeordneten Sprache, ne?

**[17:12]** Sehr oft machen wir dieses Matching,

**[17:13]** z.B. für Find and Replace, das ist so

**[17:15]** eine klassische Anwendung für reguläre

**[17:18]** Ausdrücke, ne?

**[17:19]** Okay, also

**[17:21]** diesem Symbol leere Menge wird die

**[17:22]** Sprache zugeordnet, die da ist, die

**[17:25]** leere Menge, ne? Also nicht ganz

**[17:27]** zufällig. Wenn ich also einen Ausdruck

**[17:29]** brauche, um die leere Menge

**[17:31]** auszudrücken, dann nehme ich das Symbol.

**[17:34]** Ähnlich ist es bei dem Wort Epsilon,

**[17:36]** aber wohlgemerkt, das ist eine ganze

**[17:37]** Menge, also die einelementige Menge, die

**[17:40]** nur das Epsilon enthält, die wird mit

**[17:42]** dem regulären Ausdruck Epsilon

**[17:45]** beschrieben, ne? Also die zugeordnete

**[17:47]** Sprache ist diese einelementige Menge,

**[17:49]** ne?

**[17:50]** Und das geht so weiter, so einfach, ne?

**[17:52]** Ein Symbol steht dann immer für die

**[17:55]** Menge, die nur ein Element enthält und

**[17:59]** dieses Element ist das ein das das Wort

**[18:01]** der Länge eins, was nur aus diesem

**[18:02]** Symbol besteht. Das gilt eben für alle

**[18:05]** Elemente aus Sigma, also aus unserem

**[18:07]** Alphabet.

**[18:09]** Ja, und jetzt brauche ich noch diese

**[18:11]** Konstruktion, wenn ich die

**[18:12]** zusammensetze.

**[18:13]** Was heißt das, wenn ich einen Ausdruck

**[18:15]** habe, der aus Alpha und Beta besteht,

**[18:17]** also der linke und rechte Hälfte hat

**[18:18]** oder Präfix und Postfix hat?

**[18:21]** Dann kann ich einfach die Menge

**[18:23]** bestimmen für die beiden Ausdrücke

**[18:25]** und dann ein Mengenprodukt nehmen, ne?

**[18:28]** Sie wissen, Mengenprodukt, nehme ich

**[18:29]** immer aus der ersten aus der zweiten

**[18:30]** Menge ein Wort, konkateniere die, ne?

**[18:33]** Und für alle Kombinationen wird das in

**[18:35]** eine neue Menge ge zusammengefasst, ja?

**[18:38]** Sogenanntes Sprachprodukt. Sie sehen,

**[18:40]** ich gebe da manchmal die Nummern an,

**[18:41]** Definition 1.9, wenn Sie da noch mal

**[18:43]** nachgucken wollen, ne? Ich hoffe mal, es

**[18:45]** bleibt konsistent auch mit dem Skript,

**[18:47]** was ich über Moodle bereitgestellt habe,

**[18:49]** das ist die Idee. Deswegen diese IDs,

**[18:51]** die Ihnen sonst bei den Folien ähm

**[18:54]** ja, äh fast schon stören, also eher

**[18:56]** verwirren, aber Sie haben ja ein Skript

**[18:58]** und dann ist es das Gegenteil von

**[19:00]** Verwirrung, da können Sie es direkt

**[19:01]** nachgucken.

**[19:03]** Ja, oder dieser Oderoperator, den wir so

**[19:06]** nennen, dieser senkrechte Strich, das

**[19:07]** ist eben die Vereinigung, ne? Also wenn

**[19:10]** ich sage, ich brauche eine Menge, die

**[19:11]** kann ich beschreiben, indem ich einen

**[19:12]** Ausdruck habe und noch einen, das

**[19:14]** zusammenwerfe.

**[19:16]** Okay, dann macht das.

**[19:18]** Genauso ist es definiert, ne? A oder B

**[19:21]** heißt L von Al also Alpha,

**[19:23]** Entschuldigung, Alpha oder Beta heißt L

**[19:25]** von Alpha vereinigt mit L von Beta, ne?

**[19:28]** Also L von ist immer die zugeordnete

**[19:30]** Sprache.

**[19:31]** Und zum Schluss, ne? Das ahnen Sie jetzt

**[19:33]** vielleicht schon, der Sternoperator wird

**[19:35]** so übersetzt, dass ich den für die Menge

**[19:37]** nehme. Und Sie wissen, das ist dann die

**[19:40]** Menge mit sich selbst multipliziert

**[19:41]** beliebig oft, ne? Auch hoch null, dann

**[19:44]** ist nur das Wort Epsilon. Also all das

**[19:46]** kommt rein mit dem Sternoperator.

**[19:50]** Letzteres ist jetzt vielleicht sogar ein

**[19:52]** bisschen schwieriger vorzustellen, wenn

**[19:54]** Sie jetzt zum ersten Mal reguläre

**[19:55]** Ausdrücke haben, aber wenn Sie gleich

**[19:57]** die Beispiele sehen, merken Sie,

**[20:00]** das das kann man schaffen.

**[20:05]** Wir machen das einmal ganz ausführlich,

**[20:07]** also das man wirklich Zwischenschritte,

**[20:09]** die man sonst im Kopf so

**[20:11]** locker so wegwischt oder so, weil es ja

**[20:12]** irgendwie klar ist, einmal aufschreibt,

**[20:15]** dass wir merken, das ist mathematisch

**[20:16]** auch hier wohldefiniert, zumindestens

**[20:18]** bei dem Beispiel merken wir es.

**[20:20]** Also wir haben ja so einen Ausdruck, das

**[20:22]** ist dieses, ich lese das jetzt mal vor

**[20:24]** als 0 oder 1 Stern, dann die 0, dann 0

**[20:28]** oder 1 Stern.

**[20:30]** Das ist der Ausdruck, ich kann das

**[20:32]** vorwegnehmen, der beschreibt Bitstrings,

**[20:34]** die eine 0 enthalten.

**[20:37]** Da kann ich sie sehr kurz darstellen,

**[20:38]** ne, also es ist so praktisch Präfix

**[20:40]** beliebig, dann kommt die 0, Postfix

**[20:42]** beliebig. Beliebig kann auch heißen

**[20:44]** Epsilon, also nichts. Also auch die

**[20:46]** alleinstehende 0 oder 01 oder 110 oder

**[20:50]** so, all das will ich damit beschreiben.

**[20:54]** Und warum ist das korrekt so

**[20:55]** beschrieben, ne, da sehen Sie jetzt eben

**[20:57]** die zugeordnete Sprache, da werden jetzt

**[21:00]** diese Regeln so sukzessive,

**[21:02]** manchmal so ein oder zwei auf einmal,

**[21:03]** damit's nicht zu lang wird auf der Folie

**[21:05]** angewandt. Also die zugeordnete Sprache,

**[21:09]** entsteht dadurch, dass ich drei Mengen

**[21:11]** multipliziere, weil ich kann ja diesen

**[21:13]** Ausdruck in drei Teile, ne, 01 Stern, 0,

**[21:17]** 01 Stern, sind drei Teile, die kann ich

**[21:19]** einzeln ausrechnen, sozusagen, also die

**[21:22]** zugeordnete Sprache bestimmen ist

**[21:23]** hiermit ausrechnen gemeint.

**[21:25]** Und diese drei Mengen werden dann als

**[21:27]** Mengenprodukt geschrieben, also sie

**[21:29]** werden miteinander multipliziert. Das

**[21:31]** ist der erste Schritt, das war einfach

**[21:32]** eine Regel, ne, habe ich Alpha mal Beta,

**[21:34]** dann ist es L von Alpha mal L von Beta.

**[21:37]** Okay, im nächsten Schritt wird dann der

**[21:39]** Stern bestimmt links und rechts, ne, und

**[21:42]** da haben wir auch nur gesagt, ja, wenn

**[21:44]** ich einen Stern an so einen Ausdruck

**[21:45]** schreibe, dann kann ich auch für diesen

**[21:46]** Ausdruck die Sprache bestimmen und die

**[21:49]** mit dem Sternoperator verhandeln.

**[21:52]** Das ist der Stern wandert sozusagen

**[21:54]** außerhalb der Klammer.

**[21:56]** Das ist die zweite Zeile, also von den

**[21:58]** vier in der Mitte.

**[22:00]** Im dritten Fall wird dann die

**[22:01]** Vereinigung bestimmt, ne, was heißt denn

**[22:03]** 0 oder 1? Na, das ist der Ausdruck für 0

**[22:06]** vereinigt mit dem Ausdruck für 1, ne,

**[22:08]** also jeweils die zugeordnete Sprache.

**[22:10]** Die Sprache ist einmal die einelementige

**[22:12]** mit der 0 und die einelementige mit der

**[22:14]** 1, das vereinigt.

**[22:17]** Und dann wird in der vierten Zeile diese

**[22:19]** Vereinigungsmenge tatsächlich

**[22:21]** hingeschrieben, ne.

**[22:23]** Und dann sehen Sie, okay, das ist die

**[22:25]** Menge 01 Stern, multipliziert mit dieser

**[22:28]** kleinen einelementigen Menge, die 0

**[22:30]** enthält, und dann noch mal 01 Stern.

**[22:33]** Das was wir auch wollten, irgendein

**[22:36]** Präfix, dann die 0, irgendein Postfix.

**[22:40]** Es ist also eine kurze, ja, sagen wir

**[22:42]** ruhig mal, elegante Methode, auch

**[22:44]** Sprachen zu beschreiben,

**[22:47]** wo es eben so eine

**[22:48]** für uns jetzt als Mensch definierende

**[22:50]** Eigenschaft gibt, ne, dass die mit

**[22:52]** irgendwas beginnen, dass sie irgendwas

**[22:53]** enthalten, ne. Und später so, was macht

**[22:56]** dann so der Admin oder Entwickler, dann

**[22:58]** matchen sie das z.B. auf Datum, ne, sie

**[23:01]** sagen, ich brauche jetzt mal alle

**[23:02]** Logfile-Einträge aus 2023, Monat

**[23:05]** Oktober, das hat ja so ein festes

**[23:07]** Syntaxformat, dann kann man das

**[23:08]** irgendwie bilden. Und dann alle, die

**[23:10]** HTTP-Dämonen betreffen, also den

**[23:12]** Webserver z.B., dann bastelt der eben so

**[23:14]** einen Ausdruck, dann kriegt er alle

**[23:15]** Fehlermeldungen vom Webserver vom

**[23:17]** Oktober oder so.

**[23:20]** Nur mal ein konkretes Beispiel zu geben.

**[23:22]** Das heißt, für den ist das einfach so

**[23:23]** ein Werkzeug, ne, so wie andere eben

**[23:26]** lesen und schreiben, also alle lesen und

**[23:28]** schreiben können, ist das für ihn so

**[23:29]** eine Erweiterung, er kann nicht nur

**[23:31]** schreiben, er kann auch reguläre

**[23:32]** Ausdrücke schreiben.

**[23:37]** Und jetzt hier mal so ein paar einfache

**[23:38]** Beispiele einfach untereinander.

**[23:41]** Der Ausdruck, der daraus besteht 0 oder

**[23:43]** 1 oder 2 und so weiter bis 9,

**[23:46]** das wäre eine Möglichkeit zu sagen, das

**[23:48]** ist ein Zeichen aus dieser Menge, von 0

**[23:51]** bis 9. Also die Menge aller Ziffern kann

**[23:53]** ich mit diesem regulären Ausdruck

**[23:55]** beschreiben. Wird formal, die wird

**[23:57]** diesem Ausdruck zugeordnet. Ist ein

**[23:59]** bisschen sperrig, diese Sprechweise,

**[24:01]** deswegen sagt man meistens sowas wie

**[24:03]** beschreiben oder matchen oder passt oder

**[24:05]** so, ne.

**[24:06]** Ich kann auch die 0 weglassen, ne, das

**[24:08]** wäre im zweiten Fall so, das geht

**[24:10]** natürlich auch, dann hätte ich nur von 1

**[24:12]** bis 9. Das braucht man z.B., wenn man

**[24:15]** ganze Zahlen modelliert, dann sagt man,

**[24:17]** die erste Ziffer ist ungleich 0, weil

**[24:18]** ich will oft führende 0 nicht erlauben

**[24:20]** oder vermeiden. Und ab der zweiten

**[24:23]** Ziffer ist die 0 dann drin, dann würde

**[24:25]** ich diese beiden Ausdrücke irgendwie

**[24:27]** kombinieren. Das machen wir auch mal in

**[24:29]** der Übung.

**[24:30]** Oder mal was mit anderen Zeichen, also

**[24:32]** keine Ziffern, ne, B Stern als Ausdruck,

**[24:36]** da steht dann für alle Wörter, die nur

**[24:38]** aus B bestehen, aus B's bestehen. Und

**[24:42]** wirklich alle, das ist auch das leere

**[24:43]** Wort.

**[24:45]** Also der Logik ist Sprache wirklich sehr

**[24:47]** genau.

**[24:48]** Also auch das leere Wort besteht nur aus

**[24:50]** B's. Halt 0, aber es besteht nur aus

**[24:53]** B's, keine anderen Zeichen, ne.

**[24:56]** Also Epsilon, 1 B, BB, BBB und so

**[24:59]** weiter, schon eine unendlich große

**[25:01]** Menge. Und das passiert regelmäßig mit

**[25:03]** dem Stern, wenn es nicht gerade auf

**[25:05]** Epsilon angewandt wird, haben Sie

**[25:06]** dadurch immer sofort eine unendlich

**[25:09]** große Menge. Aber alles abzählbar, also

**[25:12]** wie man in der Informatik haben wir es

**[25:14]** fast nur mit abzählbar großen Mengen zu

**[25:16]** tun.

**[25:17]** Oder dieses AA in Klammern Stern, ne,

**[25:21]** dann habe ich eine gerade Anzahl von

**[25:23]** A's, weil immer diese Menge, die besteht

**[25:26]** aus diesem einen Wort AA wird

**[25:28]** aufmultipliziert, also es kommen immer

**[25:29]** zwei A's hinzu.

**[25:31]** Mit dem Sternoperator kann ich das

**[25:33]** beliebig oft machen oder gar nicht, ne,

**[25:35]** deswegen ist auch Epsilon drin.

**[25:38]** Aber so kommt es zu einer geraden Anzahl

**[25:39]** A's, ne.

**[25:40]** Dieses A hoch 6, A hoch 8 ist jetzt hier

**[25:42]** einfach eine verkürzende Schreibweise.

**[25:45]** Übrigens jetzt für diejenigen, die jetzt

**[25:47]** ganz genau aufgepasst haben bei der

**[25:48]** Syntax, genau genommen haben wir sowas

**[25:51]** wie 0 oder 1 oder 2 auch nicht

**[25:53]** definiert, wir haben es immer nur für

**[25:54]** zwei gemacht. Das heißt, ich müsste

**[25:56]** eigentlich schreiben 0 oder 1, das in

**[25:58]** Klammern, dann oder 2, wieder Klammern,

**[26:01]** oder 3, wieder Klammern.

**[26:03]** Das sieht aber auch nur doof aus, ne, da

**[26:05]** hätte ich am Ende zehn öffnende Klammern

**[26:07]** ohne viel Gewinn, ne. Das ist also auch

**[26:10]** dieselbe Regel, dass wir da Klammern

**[26:11]** einfach einsparen und direkt zwei, drei,

**[26:14]** vier oder noch mehr Verknüpfungen

**[26:17]** vorsehen, bevor wir die Klammer wieder

**[26:18]** zumachen. Das hat aber auch noch nie

**[26:20]** jemand falsch verstanden, also das ist

**[26:22]** so eine naheliegende Konvention, die

**[26:24]** muss man fast nicht erwähnen, aber ist

**[26:26]** doch gut, wenn man sie einmal erwähnen,

**[26:28]** weil es formal in dieser

**[26:29]** Syntaxbeschreibung nicht dabei war.

**[26:32]** Ja, und zuletzt, wenn ich z.B. sagen

**[26:33]** möchte, mindestens ein A, der

**[26:36]** Sternoperator lässt ja auch Epsilon zu,

**[26:39]** das will man nicht immer, dann gibt's so

**[26:42]** eine Konstruktion, dann schreibe ich das

**[26:44]** A einmal hin, dann ist es einmal auf

**[26:45]** jeden Fall da und danach beliebig viele

**[26:48]** A's dahinter. Das kann dann auch 0 sein

**[26:50]** oder 1, ne.

**[26:52]** Und so habe ich auch die unendlich große

**[26:54]** Menge, die nur aus Wörtern, äh die aus

**[26:56]** Wörtern besteht, die nur aus A's

**[26:58]** bestehen, ohne das leere Wort.

**[27:04]** Soweit klar?

**[27:06]** Einige gucken ganz entspannt.

**[27:08]** Bei anderen kann ich den

**[27:09]** Gesichtsausdruck nicht so werten, aber

**[27:11]** ja, man kommt auf jeden Fall rein.

**[27:14]** Sogenannte reguläre Ausdrücke.

**[27:17]** Gut. Hier jetzt mal so ein bisschen

**[27:19]** praktischeres Beispiel,

**[27:22]** ich muss hier etwas kurz verschieben,

**[27:23]** einen Moment.

**[27:25]** Sonst sehe ich gleich meinen Schirm hier

**[27:26]** nicht mehr, gibt's ja immer so

**[27:27]** automatische Funktion.

**[27:29]** Jetzt wollen wir z.B. was Konkretes

**[27:31]** machen, vielleicht eine Eingabe in ein

**[27:33]** Programm oder eine Ausgabevalidierung

**[27:35]** oder so. Und zwar geht's hier nur um

**[27:37]** eine Anrede, vielleicht im akademischen

**[27:38]** Kontext. Ähm, das kann sowas sein, was

**[27:42]** danach einen Brief generiert, ein

**[27:44]** Anschreiben z.B., ne, oder halt Ihren

**[27:46]** Brief validiert, ob der irgendeiner Norm

**[27:49]** entspricht oder so.

**[27:51]** So eine typische Problematik, was man

**[27:52]** z.B. hat bei Systemen, die vielleicht

**[27:54]** auch 10.000 Briefe mal eben

**[27:55]** rausschicken, also wie beim LBV z.B.,

**[27:58]** ne, wenn im Januar die neue

**[27:59]** Gehaltsabrechnung kommt für alle

**[28:01]** öffentlichen Bediensteten in NRW oder

**[28:02]** so, dann hat man so ein extremes

**[28:05]** Massenanschreiben.

**[28:07]** Da geht auch keiner mehr zum Drucker,

**[28:08]** ne, also da gibt's da extra Maschinen,

**[28:10]** die drucken das, kuvertieren das,

**[28:12]** beschriften das, ne. Ich glaube, die

**[28:14]** fahren es auch noch zur Post oder so,

**[28:15]** jedenfalls ist da

**[28:16]** kein Mensch mehr dazwischen. Okay, die

**[28:19]** Anrede ist historisch erstmal Herr oder

**[28:21]** Frau, ne, wissen Sie, das macht man

**[28:23]** heute vielleicht noch ein bisschen

**[28:24]** anders, da kommen wir auch gleich zu,

**[28:25]** aber erstmal, so hat man vielleicht

**[28:27]** begonnen, ne. Herr Meier oder Frau

**[28:29]** Meier, ne, also danach kommt offenbar

**[28:31]** der Name.

**[28:33]** Und dann ist schon mal das, die, die

**[28:35]** erste Modifikation, die Sie sehen, na

**[28:37]** ja, also, äh nach Herr muss ja ein

**[28:40]** Abstand kommen oder nach Frau, bevor da

**[28:42]** jetzt Meier erscheint. Und im Wort

**[28:45]** Meier, das beginnt ja nicht mit einem

**[28:46]** Space, ne, also sprich, man muss sich

**[28:48]** darum kümmern, dass dann nicht Herr

**[28:50]** Meier, also in einem Wort steht.

**[28:52]** Also wird das Space hier gleich mit in

**[28:54]** den Ausdruck geschrieben, man sagt also

**[28:56]** Herr oder Frau und danach ein Space.

**[28:59]** Und hier gibt's eine schöne Konvention,

**[29:02]** die finden Sie wahrscheinlich auch ganz

**[29:03]** angenehm, damit man nicht für jeden,

**[29:06]** will nicht sagen Mist, ne, aber für jede

**[29:08]** Kleinigkeit immer so ein neues Symbol

**[29:10]** braucht, ne, einige haben sowieso schon

**[29:12]** so ein bisschen schal reagiert, als so

**[29:14]** viele griechische Buchstaben auf einmal

**[29:15]** gab. Ähm, das wird hier vermieden, ne,

**[29:18]** insbesondere, dass wir da mal eben

**[29:20]** wieder einen griechischen, die

**[29:21]** Mathematiker sind ja auch völlig

**[29:23]** schmerzfrei, ne, wenn die Griechen nicht

**[29:25]** mehr reichen, nehmen die hebräische

**[29:26]** Buchstaben oder so,

**[29:28]** überabzählbare Mengen ist dann Aleph 0,

**[29:30]** Aleph 1 oder so. Nee, das machen wir in

**[29:32]** der Informatik nicht mehr, da sind wir

**[29:33]** etwas, äh,

**[29:34]** ja, moderner, man macht sowieso mehr mit

**[29:36]** Englisch als mit Altgriechisch oder

**[29:38]** Latein oder so. Und da gibt's so eine

**[29:40]** Konvention, dann schreibt man spitze

**[29:42]** Klammern und da kommt vielleicht ein

**[29:44]** englisches Wort wie Space oder hier

**[29:45]** abgekürzt SP.

**[29:47]** Weil das versteht auch jeder. Die

**[29:49]** spitzen Klammern muss man also so lesen,

**[29:51]** das ist ein Symbol. Also jetzt natürlich

**[29:54]** typografisch gesehen sind das vier

**[29:56]** Symbole, aber jetzt die mathematische

**[29:58]** Bedeutung soll ein ein Symbol, das wir

**[30:00]** nennen Space und das können wir durch

**[30:02]** die spitzen Klammern beschreiben. Da

**[30:05]** müssen wir jetzt kein Symbol einführen

**[30:07]** dafür.

**[30:08]** Okay, also Herr Frau Space.

**[30:11]** Gut und dann sagt jemand ah Moment

**[30:12]** akademischer Kontext, da haben wir doch

**[30:15]** die ganzen, ne? Profs und Doktors und

**[30:17]** hast du nicht gesehen, vielleicht noch

**[30:18]** MA am Ende. Wir beschränken uns mal auf

**[30:20]** Professor und Doktor, das ist für das

**[30:21]** Beispiel ganz gut. Es kann also sein,

**[30:24]** jemand arbeitet an Hochschule und ist

**[30:25]** ein Prof.

**[30:26]** Also Herr Prof. Frau Prof. Ne?

**[30:30]** Und dann kommt das Space und dann Prof.

**[30:33]** Aber nicht jeder ist Professor oder

**[30:34]** Professorin. Ne?

**[30:36]** Und die anderen wollen wir auch

**[30:37]** anschreiben, da muss man es also auch

**[30:39]** weglassen können und da sehen Sie schon

**[30:41]** mal eine schöne Konstruktion, da kann

**[30:42]** ich immer sagen oder Epsilon.

**[30:44]** Entweder Prof. oder nicht.

**[30:47]** Aber kann nicht sowas passieren, dass

**[30:49]** dann irgendwie nur PRO kommt und das F

**[30:51]** nicht oder so. Also der Ausdruck ist

**[30:52]** dann wieder klar. Also entweder alles

**[30:55]** oder das Epsilon. Also dieses oder heißt

**[30:57]** sozusagen auch entweder oder. Also eins

**[30:59]** muss ich dann auch auswählen.

**[31:01]** Okay, auch verstanden. Ne?

**[31:03]** Dann sehen Sie jetzt kommt der Doktor in

**[31:05]** der nächsten Zeile. Der Doktor hat auch

**[31:06]** eine schöne Besonderheit. Es gibt Leute,

**[31:09]** die machen das mehr als einmal. Ne?

**[31:11]** Die haben kein Privatleben, auch sonst

**[31:13]** keine Hobbys. Die sagen promovieren war

**[31:15]** super, mach ich noch mal. Ne? Und dann

**[31:17]** promovieren die zweimal oder dreimal.

**[31:19]** Ich kenne nicht viele, ne? Genau nicht

**[31:21]** viele, so ganz normale, aber gibt's

**[31:23]** auch. Ja.

**[31:24]** Kann man machen. Es ist eher sowas bei

**[31:26]** sehr herausragenden Persönlichkeiten,

**[31:27]** dass sie vielleicht einen Ehrendoktor

**[31:28]** kriegen. Ne? Also wenn Sie mal

**[31:30]** Bundeskanzlerin werden oder so, dann

**[31:31]** kann es sein, dann haben Sie so Doktor

**[31:33]** HC mult oder so und dann vielleicht fünf

**[31:35]** Ehrendoktoren aus der ganzen Welt. Die

**[31:37]** schreibt man nicht unbedingt alle aus.

**[31:39]** Ne?

**[31:40]** Nur wenn Sie ganz viel möchten von einer

**[31:42]** Person, aber wir wollen das zumindest

**[31:44]** mal vorsehen, dass es theoretisch

**[31:45]** beliebig viele Doktortitel gibt. Und da

**[31:48]** sehen Sie jetzt diese Sternkonstruktion.

**[31:50]** Ne? Und das Space ist aber drin. Ne? Das

**[31:52]** heißt immer wenn ich so einen Doktor

**[31:54]** noch dazu nehme, nehmen wir mal einen

**[31:56]** zwei, dann habe ich Doktor. Space

**[31:58]** Doktor. Space.

**[32:00]** Und dann geht's weiter mit Meier oder

**[32:02]** Müller. Ne? Also weil Beispiel

**[32:04]** Nachnamen. Ne?

**[32:06]** Also kein Doktor oder ein Doktor oder

**[32:08]** zwei, drei, alles geht. So einfach in

**[32:10]** diesem Ausdruck. Ne?

**[32:13]** Da merken Sie auch diese schöne

**[32:14]** Präzision. Das kann ich natürlich auch

**[32:15]** alles verbalisieren. Ne? Das liest man

**[32:17]** auch manchmal als nächstes folgt eine

**[32:19]** Zeichenkette bestehend aus DR.

**[32:21]** Die kann sich beliebig oft wiederholen

**[32:23]** oder kein Mal. Ne?

**[32:24]** Kann man alles machen, wird ein bisschen

**[32:26]** länglich und man muss super präzise

**[32:27]** schreiben, weil wehe jemand liest es

**[32:29]** dann noch ein bisschen anders. Dann sind

**[32:31]** die Softwareprogramme nicht mehr

**[32:33]** kompatibel. Ne?

**[32:35]** Deswegen Profis machen das dann eher mit

**[32:37]** einem regulären Ausdruck.

**[32:39]** Können auch einen endlichen Automaten

**[32:41]** nehmen, um das schon mal zu nennen. Wir

**[32:42]** sehen auch gleich, warum das in gewisser

**[32:44]** Weise sowieso äquivalent ist. Das

**[32:46]** verrate ich schon mal, aber heute lernen

**[32:49]** wir ja, was reguläre Ausdrücke sind.

**[32:51]** Das geht also.

**[32:52]** Frage dazu. Sehr gerne. Warum ist es

**[32:55]** denn bei dem Doktor nicht auch noch ein

**[32:57]** Space vorhanden?

**[32:59]** Gute Frage.

**[33:01]** Die Frage ist berechtigt. Wer hat eine

**[33:03]** schnelle Antwort? Ja? Durch das

**[33:04]** Sternchen ist ja auch

**[33:07]** die

**[33:08]** leere Menge das ja

**[33:11]** Genau, ich wiederhole es noch mal, auch

**[33:12]** wer die Frage nicht gehört hat. Also

**[33:13]** warum muss ich beim Doktor nicht sagen

**[33:15]** oder Epsilon wie beim Prof? Muss ich

**[33:18]** nicht, weil der Sternoperator lässt auch

**[33:20]** null Mal zu. Also Stern heißt null Mal

**[33:22]** Doktor, einmal Doktor, zweimal Doktor.

**[33:24]** Deswegen ist es obsolet. Es wäre

**[33:27]** wahrscheinlich nicht falsch. Muss ich

**[33:28]** mal ganz in Ruhe nachdenken, dass jetzt

**[33:30]** alles stimmt mit Space und so.

**[33:32]** Aber

**[33:33]** der Ausdruck soll ja nicht unnötig lang

**[33:35]** werden, deswegen lassen wir es da auch

**[33:36]** weg.

**[33:38]** Sehr schön, das war eine gute Frage,

**[33:39]** aber hier gab es glaube ich noch eine

**[33:40]** Frage oder war die mit erschlagen?

**[33:43]** Ich hatte eben noch eine Hand gesehen.

**[33:44]** Gut, vielleicht war das die gleiche oder

**[33:46]** eine ähnliche.

**[33:47]** Genau.

**[33:48]** Und in der letzten Zeile sehen Sie noch

**[33:49]** eine Modifikation, ne? Das was wir auch

**[33:51]** heute natürlich betrachten. Wir sagen,

**[33:54]** es gibt auch Menschen, die wollen nicht

**[33:55]** als Herr oder Frau angesprochen werden.

**[33:57]** Die sind non-binär. Ne? Da gibt's jetzt

**[34:00]** zumindest keine weit verbreitete Anrede,

**[34:03]** die das irgendwie ausdrückt. Da lässt

**[34:05]** man es einfach weg.

**[34:07]** Und das wird jetzt hier so gemacht. Ne?

**[34:10]** Herr oder Frau. Ja oder Epsilon.

**[34:15]** Das hat so einen kleinen

**[34:16]** Schönheitsfehler.

**[34:18]** Wer sieht den?

**[34:20]** Das ist hier so nach und nach

**[34:21]** modifiziert. Ja? Das Space hat ja hinten

**[34:24]** so ein Space oder

**[34:26]** Epsilon

**[34:27]** und Space vor dem Namen. Genau, ich habe

**[34:29]** es auch als Bemerkung vorbereitet. Genau

**[34:31]** was Sie gesagt haben. Ne?

**[34:33]** Wenn man jetzt also eine solche

**[34:34]** non-binäre Person anspricht, ne? Also

**[34:36]** die ist vielleicht zufrieden einfach zu

**[34:37]** sagen Meier.

**[34:40]** Aber also nicht als Herr, also sehr

**[34:42]** geehrter Meier oder so. Aber der das

**[34:45]** Space ist dann irgendwie zu viel,

**[34:47]** irgendwie doppelt oder so. Ne?

**[34:49]** Und ähm

**[34:51]** das wird man wahrscheinlich nicht so

**[34:53]** haben wollen. Sieht jetzt schlecht aus

**[34:55]** syntaktisch. Ne?

**[34:58]** Also im späteren Druckbild. Wie könnte

**[35:00]** man das denn reparieren? Wenn man das

**[35:02]** problematisiert. Ja?

**[35:04]** Man könnte ja Herr Space oder Frau Space

**[35:07]** oder Epsilon

**[35:09]** Genau, die Idee ist, das Space hinter

**[35:11]** direkt hinter die Anrede Herr oder Frau

**[35:13]** zu packen. Ne?

**[35:15]** Dann weiß man, dass man mit Herr und

**[35:17]** Frau ein Space kriegt, aber ohne eben

**[35:19]** keins. Ne? Was war die zweite

**[35:21]** Alternative, die Sie noch sagten?

**[35:24]** Wer war das? Ähm

**[35:26]** Sie haben was sagten oder oder war das

**[35:28]** das? Ja, okay. Jedenfalls so ging es.

**[35:31]** Einfach das Space hinter Herr oder Frau

**[35:33]** zu schreiben. Äh dann haben wir es zwar

**[35:36]** einmal mehr da drin stehen. Ne? Das ist

**[35:38]** manchmal denkt man es unschön, es kommt

**[35:40]** ja so einmal vor, aber in dem Fall, um

**[35:43]** es zu reparieren, muss es also hinter

**[35:45]** Herrn und Frau wandern und bei Epsilon

**[35:47]** lassen wir es natürlich dann weg. So

**[35:49]** dass es dann nur einmal vorkommt. Ne?

**[35:51]** Aber ohne Anrede eben kein Mal vorkommt.

**[35:55]** Genau.

**[35:56]** So könnte ich also so eine Anrede hier

**[35:58]** modellieren. Ne?

**[36:01]** Und Sie merken also, es hat sowohl eine

**[36:02]** Praxisrelevanz als auch wahrscheinlich

**[36:04]** sind wir noch lange nicht fertig. Zum

**[36:05]** Beispiel diese modernen Titel, also die

**[36:07]** jetzt in Deutschland modern sind, die

**[36:09]** aus Amerika früher schon bekannt waren

**[36:10]** wie Bachelor zum Beispiel oder Master.

**[36:13]** Die werden ja oft hinter dem Namen

**[36:14]** gestellt. Ne? Und kann aber kombiniert

**[36:17]** sein. Ne? Vielleicht jemand Professor

**[36:18]** Doktor und hat dann noch einen MA in

**[36:20]** Linguistik oder so. Da müsste man also

**[36:23]** hier weiter basteln. Ne? Da hat man

**[36:25]** wahrscheinlich so einen Platzhalter für

**[36:26]** den Nachnamen, für den Vornamen und

**[36:28]** könnte noch so einen Titel dahinter

**[36:29]** setzen. Aber es geht. Ne? Man kann es

**[36:32]** damit wunderbar modellieren oder eben

**[36:34]** auch ganz exakt die Menge beschreiben.

**[36:40]** Ich hatte schon erwähnt, Sie könnten

**[36:41]** auch einen endlichen Automaten nehmen.

**[36:43]** Warum ist das eigentlich so?

**[36:46]** Ja, wenn Sie so einen Ausdruck von links

**[36:47]** nach rechts gelesen haben, hatten Sie

**[36:49]** wahrscheinlich auch schon so ein Gefühl,

**[36:51]** da ist letztlich dasselbe, was im

**[36:52]** Automaten passiert. Es muss ein Zeichen

**[36:54]** folgen. Ja oder es gibt mehrere Zeichen

**[36:57]** zur Auswahl, das kann ich mit mehreren

**[36:58]** Pfeilen machen. Oder ich wiederhole was,

**[37:01]** das kann ich mit so einer Schleife

**[37:02]** machen, dass irgendwas zurückspringt

**[37:04]** oder sogar eins ein einzelner ähm

**[37:07]** Zustand eine Schleife hat. Hier sehen

**[37:09]** Sie das Beispiel mal A Stern B Stern C

**[37:11]** Stern. Das ist erstmal ein regulärer

**[37:13]** Ausdruck, ne? Der sagt alle Wörter, die

**[37:15]** nur aus ABC bestehen, aber wo zuerst die

**[37:17]** A's kommen, dann die B's, dann die C's.

**[37:20]** Das wäre jetzt eine verbale

**[37:21]** Beschreibung. Die ist wohl hinreichend

**[37:23]** klar. Vielleicht sollte ich noch dazu

**[37:25]** sagen, alle können auch null Mal

**[37:27]** vorkommen. Ne? Also auch sowas wie wie

**[37:29]** ABCC oder nur BC wäre auch drin, aber

**[37:33]** zum Beispiel nicht aber. Na, ich nehme

**[37:35]** das gerne als Beispiel, weil das ist so

**[37:37]** ein schönes Gegenbeispiel. Für mich auch

**[37:39]** ein schönes Gegenbeispiel für angenehme

**[37:41]** Musik. Ne? Aber das ist jetzt äh jedem

**[37:43]** überlassen. Also hier A Stern B Stern C

**[37:46]** Stern.

**[37:48]** Der Endzustand ist hier S2, ne? Also

**[37:50]** nach den C's höre ich dann auf und das

**[37:52]** Wort wird akzeptiert.

**[37:55]** Ist es eigentlich richtig? Komme ich

**[37:57]** hier mit einem Endzustand aus?

**[37:59]** Oder habe ich hier auch wieder so eine

**[38:01]** so einen Fehler eingebaut? Also Fehler

**[38:03]** habe ich natürlich immer eingebaut, nur

**[38:05]** damit ich diese Frage stellen kann.

**[38:07]** Oder ist es fehlerfrei? Was meinen Sie?

**[38:14]** Nur der dritte von diesen Zuständen ist

**[38:16]** jetzt ein Endzustand. Ja? Theoretisch

**[38:18]** hätte man ja auch zweimal A und dann

**[38:22]** jeweils null Mal B und C haben können.

**[38:24]** Mhm. Das wäre auch ein Endzustand, der

**[38:26]** laut dem regulären Ausdruck möglich

**[38:28]** wäre, laut dem

**[38:30]** NEA allerdings jetzt nicht als

**[38:32]** Zielzustand definiert ist.

**[38:35]** Also ich wiederhole es mal in etwas

**[38:36]** kürzer, weil er jetzt da vorne sitzt.

**[38:38]** Ne? Also er sagt schon, natürlich kann

**[38:39]** das Wort auch nur aus A's zum Beispiel

**[38:40]** bestehen. Dann würde ich jetzt hier

**[38:42]** vielleicht besser auch S0 zum Endzustand

**[38:44]** machen. Also nicht genau das, was Sie

**[38:46]** gesagt haben, aber ich versuche nur den

**[38:47]** Gedanken für alle aufzubereiten.

**[38:51]** Ist das eine gute Idee? Muss ich das

**[38:52]** machen? Sollte ich nicht? Ja? Der

**[38:54]** Automat kann das ja trotzdem, weil die

**[38:56]** Epsilon-Übergänge ja einfach dann die

**[38:58]** nicht vorhandenen B's und C's werden.

**[39:00]** Genau. Also er ist nicht falsch. Es gibt

**[39:03]** eventuell andere Lösungen, also

**[39:05]** äquivalente Automaten, die dieselbe

**[39:06]** Sprache akzeptieren. Ne? Aber er ist

**[39:09]** nicht falsch, weil wie Sie schon sagten,

**[39:11]** ich kann mit dem Epsilon-Übergang immer

**[39:12]** nach rechts gehen. Also auch wenn das

**[39:14]** Wort nur aus A's besteht, dann würde es

**[39:16]** in S0 eben verarbeitet. Er ist ja nicht

**[39:19]** deterministisch. Ne? Und irgendwann,

**[39:21]** wenn ich genug habe, spontan gehe ich

**[39:23]** nach rechts

**[39:25]** und lande im Endzustand.

**[39:27]** Da sind doch diese Epsilon-Übergänge

**[39:29]** sehr gut geeignet, den Automaten genauso

**[39:31]** aufzubauen wie diesen Ausdruck. Ne? Dass

**[39:33]** ich das so hintereinander schreiben

**[39:34]** kann. Ich kann also einen großen

**[39:36]** Automaten aus einfachen kleinen auch

**[39:38]** zusammensetzen. Sehe sofort, er ist

**[39:39]** korrekt.

**[39:42]** Genau. Also das ist schon richtig, wie

**[39:43]** gesagt, es gibt andere richtige

**[39:45]** Lösungen. Ganz konkret, wir haben es

**[39:47]** jetzt gerade so schon gesagt,

**[39:49]** wahrscheinlich wäre auch exakt richtig,

**[39:50]** wenn ich S0 und S1 zu Endzuständen

**[39:52]** machen würde, ja.

**[39:54]** Bei aller Vorsicht immer ganz spontane

**[39:56]** Aussagen zu treffen, wenn man vor einer

**[39:57]** Tafel steht, aber

**[39:59]** wenn ich korrigiere ich später noch.

**[40:01]** Also, Sie können hier die Endzustände

**[40:02]** auch auf alle drei erweitern, es wäre

**[40:04]** dieselbe Sprache. Wäre zumindestens

**[40:06]** meine starke Vermutung, genau, das leere

**[40:08]** Wort ist sowieso drin, ja. Das ist wohl

**[40:10]** richtig,

**[40:12]** und hier ist noch ein anderes Beispiel,

**[40:13]** das kannten wir jetzt schon bei der

**[40:15]** Einführung, alle Bitstrings, die

**[40:17]** mindestens eine Null enthalten. Und da

**[40:20]** merken Sie schon diese Probleme der

**[40:21]** Verbalisierung, immer dieses mindestens

**[40:23]** eine Null oder so. Man muss dann

**[40:25]** manchmal unnötig genau werden, weil es

**[40:28]** könnte ja irgendeinen geben, der das zu

**[40:29]** streng liest oder so. Also, Deutsch

**[40:31]** vielleicht die schöne Sprache, auch für

**[40:33]** Literatur oder so, aber für so formale,

**[40:35]** logische Dinge ist es manchmal echt

**[40:37]** anstrengend, das auf Deutsch zu machen.

**[40:40]** Da finde ich es teilweise Englisch

**[40:41]** tatsächlich angenehmer, also, ich lese

**[40:43]** ja auch jetzt wissenschaftliche

**[40:43]** Literatur oft auf Englisch,

**[40:45]** aber auch da, das können schnell

**[40:47]** Bandwurmsätze werden, ja. Aber ich habe

**[40:49]** noch eine Frage zu dem ersten NEA. Wenn

**[40:52]** ich nur Y-Übergangsmöglichkeit

**[40:54]** habe, wenn ich dann nur A nach dem A und

**[40:57]** B hätte, was ja theoretisch möglich

**[40:59]** wäre, würde ich da auch rüberkommen oder

**[41:02]** wird man dann die das Ende der A-Kette

**[41:05]** mit Y und danach die A weiter wie die

**[41:07]** B-Kette?

**[41:09]** Also, die Frage A-Kette und B-Kette,

**[41:11]** wenn ich nur A's und B's habe,

**[41:12]** vielleicht sagen Sie ein konkretes Wort,

**[41:14]** wo Sie Zweifel haben. Wenn ich AAB

**[41:17]** C-Kette

**[41:18]** hätte. AABC, ja.

**[41:20]** Würde ja in den Zustand reinkommen, S0,

**[41:22]** dann A wäre ja bei S0, dann A bei S0,

**[41:25]** hätte dann B, was ja eigentlich kein Y

**[41:28]** ist.

**[41:29]** Komme ich dann trotzdem zu S1? Ja. Sie

**[41:31]** machen den spontanen Übergang nach

**[41:33]** rechts mit Y, nachdem Sie die beiden A's

**[41:35]** gelesen haben.

**[41:37]** Das heißt, der Automat rät sozusagen

**[41:39]** richtig. Das haben wir schon geklärt,

**[41:40]** dieses Raten klingt zwar komisch, aber

**[41:42]** es ist mathematisch hier

**[41:44]** wohldefinierbar, ist auch so definiert.

**[41:47]** Das heißt, AA lesen Sie, dann machen Sie

**[41:48]** den spontanen Übergang, lesen das B,

**[41:50]** machen spontanen Übergang, lesen das C

**[41:52]** und Sie sind sowieso im Endzustand,

**[41:54]** genau.

**[41:56]** Auch schon gut, dass Sie sowas fragen,

**[41:57]** weil diese Y-Übergänge waren ja schon

**[41:59]** was gedanklich Neues, ne? Also, da ist

**[42:02]** man nicht immer so sattelfest, wie die

**[42:03]** genau funktionieren,

**[42:05]** aber es ist hier korrekt, ne?

**[42:07]** Ja? Beim zweiten ist das nicht nur so,

**[42:10]** dann muss ja theoretisch dann zwei Bits

**[42:12]** drin vorkommen oder zehn oder so, wenn

**[42:15]** man Bitstrings hat? Jetzt beim unteren

**[42:17]** meinen Sie?

**[42:18]** Beim unteren, nein,

**[42:21]** es genügt ein Bit, die Null.

**[42:23]** Dann kommen Sie rüber.

**[42:26]** Ja, doch, mit dem

**[42:29]** Huch!

**[42:30]** Da ist ein Fehler drin, den ich

**[42:33]** vielleicht doch nicht beabsichtigt habe.

**[42:36]** Was war das 01? Ach, das Ich habe das

**[42:38]** falsch vorgelesen, sorry. Ne, ne, der

**[42:40]** Automat ist nicht alle Wörter, die genau

**[42:43]** die mindestens eine Null enthalten,

**[42:44]** sondern, sorry, alle Wörter, deren

**[42:46]** vorletztes Bit eine Null ist. Ich habe

**[42:49]** die Beispiele eben vertauscht, das war

**[42:50]** mein Fehler, ja.

**[42:52]** Aber es steht auch drunter und der

**[42:53]** Automat gibt das auch her, genau, aber

**[42:55]** vielen Dank, dass Sie mich darauf

**[42:56]** aufmerksam gemacht haben, sonst hätten

**[42:57]** wir jetzt hier lange gerätselt, ne? Da

**[42:59]** fehlt also kein Stern oder kein

**[43:02]** Endzustand, sondern es ist gemeint

**[43:03]** vorletztes Bit Null.

**[43:05]** Deswegen hat er mindestens zwei Bits,

**[43:07]** also, um Ihre Frage zu beantworten,

**[43:09]** genau.

**[43:10]** 00 und 01 sind die kleinsten Wörter in

**[43:13]** dieser Sprache, ne? Also, die kürzesten.

**[43:19]** Den anderen können wir natürlich auch

**[43:20]** machen, dann brauchen wir noch ein

**[43:21]** Y-Übergang, dann hätten wir auch alle,

**[43:22]** die eine Null enthalten.

**[43:26]** Okay.

**[43:29]** Sonst noch Fragen, Hinweise?

**[43:34]** Das, was wir eben an zwei Beispielen

**[43:35]** gesehen haben, kann man auch

**[43:37]** verallgemeinern, das wäre dann so ein

**[43:39]** Satz, den kann man auch beweisen, das

**[43:41]** machen wir jetzt hier nicht. Es ist zwar

**[43:43]** relativ konstruktiv, ich glaube sogar,

**[43:44]** die meisten, die sich das jetzt

**[43:46]** vorgestellt haben, glauben das auch, ne?

**[43:48]** Weil man diese Konstruktion ja sieht,

**[43:49]** ne?

**[43:51]** Welchen Satz meine ich? Also, Sie können

**[43:53]** aus jedem endlichen Automaten einen

**[43:55]** regulären Ausdruck machen,

**[43:57]** der äquivalent ist, ne? Also, beide

**[44:00]** beschreiben dieselbe Sprache, der

**[44:01]** Automat erkennt die Sprache, der

**[44:03]** reguläre Ausdruck wird dieser Sprache

**[44:05]** zugeordnet, wenn das dieselbe Sprache

**[44:07]** ist, sagen wir Äquivalenz. Und das geht

**[44:09]** auch in die Rückrichtung, das haben wir

**[44:10]** eben gesehen, ne? Also, man kann diese

**[44:12]** Schritt für Schritt dem Automaten

**[44:13]** zuordnen oder umgekehrt, ne? Also, für

**[44:16]** jeden regulären Ausdruck gibt es auch

**[44:18]** einen endlichen Automaten. Das gilt also

**[44:20]** für beide Richtungen.

**[44:22]** Die sind also von der

**[44:23]** Beschreibungssprache her so

**[44:25]** gleichmächtig, ne?

**[44:27]** Und ja, wie gesagt, wenn man das einmal

**[44:29]** sauber auch bewiesen hat, also, das

**[44:30]** Aufzählen von Beispielen ist kein

**[44:32]** Beweis, ne? Aber wir erkennen die

**[44:34]** Konstruktion, ich habe es im Skript

**[44:36]** etwas genauer geschrieben, ne? Aber das

**[44:39]** rechtfertigt eben diese Definition, dass

**[44:41]** wir einfach von regulären Sprachen

**[44:43]** sprechen.

**[44:44]** Und wenn Sie jetzt interessiert sind,

**[44:46]** bei einer bestimmten Sprache, ist die

**[44:48]** regulär oder nicht, dann finden Sie

**[44:50]** einfach einen regulären Ausdruck oder

**[44:52]** einen endlichen Automaten,

**[44:54]** der diese Sprache eben angibt, also,

**[44:56]** zugeordnet ist oder eben erkennt, ne?

**[44:59]** Und wenn Ihnen eins von beiden gelingt,

**[45:00]** sind Sie schon fertig, dann wissen Sie

**[45:01]** sowieso, das andere wäre auch möglich,

**[45:03]** dann können Sie die Sprache regulär

**[45:05]** nennen.

**[45:06]** Umgekehrt gibt es tatsächlich auch

**[45:08]** Sprachen, die nicht regulär sind.

**[45:11]** Die Existenz haben wir jetzt hier nicht

**[45:12]** mal eben gezeigt, aber das kommt dann

**[45:14]** mit dem nächsten Kapitel auch, ne?

**[45:17]** Das heißt also, nicht alle formalen

**[45:19]** Sprachen sind reguläre Sprachen. Es gibt

**[45:21]** auch welche, für die finden Sie eben

**[45:23]** keinen regulären Ausdruck oder

**[45:25]** keinen endlichen Automaten zur

**[45:26]** Beschreibung, ne?

**[45:29]** Und ja, das geht zurück auf Stephen Cole

**[45:31]** Kleene, also, er hat diese regulären

**[45:32]** Ausdrücke, da hießen sie noch nicht so,

**[45:35]** wie immer, so so gewisse Vorstufen, aber

**[45:37]** das Konzept hat er letztlich erfunden

**[45:38]** und publiziert, weil deswegen sprechen

**[45:41]** wir ja auch von Kleeneschen regulären

**[45:43]** Ausdrücken.

**[45:45]** Und die haben halt diese spezielle

**[45:46]** Bedeutung gerade in der theoretischen

**[45:47]** Informatik, um reguläre Sprachen zu

**[45:49]** beschreiben.

**[45:52]** Das, was wir heute benutzen, wenn wir

**[45:54]** z.B.

**[45:55]** richtige Admins sind oder oder

**[45:57]** Softwaretester oder vielleicht auch

**[45:59]** richtige Coder oder so, das sind

**[46:01]** ebenfalls reguläre Ausdrücke, die heißen

**[46:04]** dann auch Regular Expression. Die müssen

**[46:06]** wir jetzt für die Vorlesung aber mal

**[46:07]** unterscheiden, weil hier gibt so eine

**[46:09]** kleines Ärgernis in der Klarheit,

**[46:12]** deswegen sagen wir technische reguläre

**[46:14]** Ausdrücke. Und ich sage Ihnen, bis zur

**[46:16]** Klausur halten Sie die bitte sauber

**[46:18]** auseinander, danach natürlich auch, aber

**[46:20]** nur, dass Sie erstmal so ein Ziel vor

**[46:22]** Augen haben. Und es gibt diese regulären

**[46:24]** Ausdrücke nach Kleene und die können

**[46:26]** nicht so viel, ne? Also, da gibt es

**[46:28]** wirklich nur diesen Sternoperator,

**[46:30]** den Oderoperator und die Möglichkeit,

**[46:32]** was hintereinander zu schreiben, das

**[46:33]** war's. Das reicht auch für diese

**[46:35]** Betrachtung der theoretischen

**[46:36]** Informatik, ne?

**[46:39]** Um die für einen Computer

**[46:40]** bereitzustellen, ne? Z.B. um Logfiles zu

**[46:42]** durchsuchen oder so einen ganz komplexen

**[46:44]** Find and Replace zu machen, da brauchen

**[46:47]** wir

**[46:48]** reguläre Ausdrücke, die am besten noch

**[46:50]** ein bisschen mehr können, ne? Dass man

**[46:52]** sowas hat, wie eine Ziffer oder

**[46:54]** Whitespace, ne? Oder ASCII-Zeichen oder

**[46:56]** so. Sie merken schon, ne? Natürlich

**[46:58]** bastelt man da irgendwas rein für die

**[46:59]** Praxis, ne? Und das nennen wir dann eben

**[47:02]** technische reguläre Ausdrücke und da

**[47:04]** sehen Sie, da gibt es so einige

**[47:05]** Metazeichen mehr, ne?

**[47:08]** Die Unterscheidung ist aber deswegen

**[47:09]** wichtig, ne? Da gibt es auch einen

**[47:11]** theoretischen Unterschied, das ist halt

**[47:13]** so das Ärgerliche, es gibt manchmal

**[47:14]** Dinge, die aus didaktischer Sicht

**[47:16]** wünscht man sich, die würden nicht

**[47:17]** existieren, so ähnlich wie dieses Mebi-

**[47:20]** und Megabyte-Problem, ne? Dass es oft

**[47:22]** gleichgesetzt wird

**[47:23]** und das führt zu Schwierigkeiten und

**[47:25]** manchmal zu Fehlern. Die technischen

**[47:27]** regulären Ausdrücke können etwas mehr,

**[47:30]** das sind, wenn man halt mathematisch

**[47:33]** drauf guckt, nicht nur reguläre

**[47:35]** Sprachen, sondern es gibt dort auch die

**[47:37]** Möglichkeit, Sprachen zu beschreiben,

**[47:39]** die nicht mehr regulär sind, einfach,

**[47:41]** weil diese Tools noch etwas

**[47:42]** leistungsfähiger sind.

**[47:44]** Das ist für die Praxis eines Admins oder

**[47:46]** Entwicklers tatsächlich weniger wichtig,

**[47:48]** ne? Der benutzt einfach die möglichst

**[47:51]** starke Sprache, ne? Also, wie auch bei

**[47:52]** einer Programmiersprache oder so,

**[47:55]** gibt es eben jetzt hier eine Sprache für

**[47:56]** reguläre Ausdrücke, ne? Nur Sie müssen

**[47:58]** es bitte auseinanderhalten. Also, wenn

**[48:00]** in der Klausuraufgabe oder vorher in der

**[48:01]** Übungsaufgabe steht, erstellen Sie einen

**[48:04]** Ausdruck nach Kleene, Finger weg von

**[48:06]** diesen technischen regulären Ausdrücken.

**[48:09]** Ist echt schade, aber das passiert immer

**[48:10]** wieder, dass da Leute Punkte liegen

**[48:12]** lassen oder in der Übung mit

**[48:13]** was Technischem kommen, ohne Grund, ne?

**[48:15]** Wir schreiben es dann wirklich dazu.

**[48:18]** Okay, jetzt habe ich erstmal gewarnt,

**[48:20]** aber was sind das jetzt für technische

**[48:21]** Ausdrücke, die wir bis heute gerne

**[48:23]** verwenden? Die Metazeichen stehen da

**[48:25]** schon, Sie sehen auch so so ein paar

**[48:26]** Andeutungen, A bis Z kann ich so

**[48:28]** schreiben, ne? A-Z.

**[48:31]** Das sind solche und das ist jetzt auch

**[48:33]** nur ein kleiner Teil, ne?

**[48:35]** Das ist ungefähr so der Teil, den ich so

**[48:37]** halbwegs auswendig weiß, auch nicht

**[48:39]** unbedingt, weil, wenn man es sich jeden

**[48:40]** Tag macht, dann muss ich auch mal auf

**[48:41]** eine Referenz gucken. Es ist aber hier

**[48:43]** noch viel leistungsfähiger, also,

**[48:45]** diejenigen, die das jeden Tag basteln,

**[48:48]** die kennen noch mehr Tricks, aber jetzt,

**[48:50]** um das mal Ihnen näher zu bringen, jetzt

**[48:52]** hier natürlich die die wichtigsten

**[48:53]** Syntaxelemente

**[48:54]** für technische reguläre Ausdrücke, ne?

**[48:56]** Also, Sie brauchen diese Metazeichen,

**[48:59]** die sind zwar auch im Alphabet drin,

**[49:01]** weil das sind natürlich auch ASCII- oder

**[49:02]** Unicode-Zeichen,

**[49:04]** die werden aber jetzt hier nicht mit

**[49:05]** ihrem mit ihrer äußeren Ansicht

**[49:07]** gleichgesetzt, sondern mit einer eigenen

**[49:09]** Semantik, ne? So wie hier auch die, was

**[49:12]** weiß ich, diese Klammern, ne? Die stehen

**[49:14]** jetzt nicht für ein Symbol Klammer,

**[49:15]** sondern das ist eben die Syntax, um

**[49:18]** jetzt hier kleine lateinische

**[49:19]** Kleinbuchstaben dann irgendwie zu

**[49:21]** verknüpfen,

**[49:22]** ne? Hier gibt es ja noch so ein paar

**[49:23]** mehr. Und da werden sie, wie gesagt,

**[49:26]** erläutert, praktische Dinge, so wie Sie

**[49:28]** suchen was für Beginn der Zeile, ne?

**[49:30]** Also, z.B. bei einem Logfile, das

**[49:32]** beginnt oft mit Datum und Zeit,

**[49:34]** irgendein also, zeilenweise, also, eine

**[49:36]** Datenstruktur besteht aus ganz vielen

**[49:37]** Zeilen. Und eine Zeile beginnt oft mit

**[49:40]** einem Zeitstempel.

**[49:42]** Und da aber mitten in dieser Meldung

**[49:44]** vielleicht auch noch mal ein Zeitstempel

**[49:45]** vorkommt und sie aber speziell jetzt was

**[49:47]** suchen, ne, was zu einer bestimmten Zeit

**[49:49]** dem Webserver passiert ist, das Beispiel

**[49:51]** hatte ich vorhin ja aufgemacht, ne?

**[49:53]** Dann brauchen Sie vielleicht sowas, zu

**[49:55]** sagen, ja, ich hätte gern alle Zeilen,

**[49:57]** die beginnen bitte mit folgendem

**[49:58]** Zeitstempel, ne? Um schon mal so Fehler

**[50:01]** wie, dass das später noch mal matcht,

**[50:02]** auszuschließen, ne? Deswegen gibt's hier

**[50:05]** die Möglichkeit, den Zeilenbeginn

**[50:07]** durch ein Symbol semantisch

**[50:09]** darzustellen, ne?

**[50:11]** Oder eben sowas wie, irgendwas gibt es

**[50:14]** null bis beliebig oft, das kennen wir

**[50:16]** hier mit dem Sternoperator, den gibt's

**[50:17]** dort auch, aber Sie können auch sagen,

**[50:19]** es gibt's drei bis fünf Mal, z.B. oder

**[50:21]** mindestens fünf Mal oder so. Da muss man

**[50:24]** nicht so einen langen Ausdruck

**[50:25]** schreiben, um diese vier Mal zu

**[50:27]** erzwingen oder die fünf Mal zu erzwingen

**[50:29]** und danach beliebig oft, das ginge, aber

**[50:31]** hier gibt's eben Tools, um Ausdrücke,

**[50:33]** die sonst so groß wären, etwas kleiner

**[50:36]** schreiben zu können, ne? Aber wie

**[50:38]** gesagt, Sternoperator gibt's.

**[50:40]** Hier gibt's auch so einen Plusoperator,

**[50:41]** der schließt das leere Wort mal eben

**[50:43]** aus, ne? Können wir auch sonst was der

**[50:44]** Mathematik hat man hier übernommen, so

**[50:46]** wie bei bei N plus z.B., ne?

**[50:49]** Ne, von bis bei der Anzahl, es gibt hier

**[50:51]** aber auch den Oderoperator.

**[50:53]** Und

**[50:55]** sowas Nettes wie den Punkt, ne? Also,

**[50:57]** der passt jetzt auf ein beliebiges

**[50:59]** Zeichen. Ich glaube, ein

**[51:02]** steht irgendwo oben, ne?

**[51:04]** Ja, ja, ein Zeichen tatsächlich. Ich

**[51:05]** weiß nicht mehr ganz sicher, ob da auch

**[51:06]** Ziffern und sowas drin ist, genau, aber

**[51:08]** irgendein Zeichen, deswegen also Punkt

**[51:09]** UT passt auf Hut, Mut, ne? Oder hat man

**[51:13]** noch Tut. Genau, also Groß- und

**[51:15]** Kleinbuchstaben. Wenn ich zwei Wörter so

**[51:17]** schreiben will, ne, MT kann ich in

**[51:19]** eckige Klammern bringen, ne? Das passt

**[51:21]** dann auf Mut und Tut, ne? Also, das sind

**[51:23]** jetzt nur so Beispiele, um das zu

**[51:24]** erlernen. Und jetzt brauchen Sie

**[51:26]** natürlich ein gewisses Prinzip, das

**[51:29]** wiederholt sich, ich weiß nicht ganz, wo

**[51:30]** das Geräusch herkam, das wiederholt sich

**[51:32]** des Öfteren in der Informatik. Ich

**[51:35]** mache, also ich lege eine Semantik fest,

**[51:37]** für gewisse Zeichen und später habe ich

**[51:40]** das Problem, jetzt will ich aber diese

**[51:41]** Zeichen ohne Semantik benutzen. Das ist

**[51:44]** so eine Art Muster, was uns immer wieder

**[51:47]** verfolgt, ne? Weil wir können schlecht

**[51:49]** sagen, es gibt hier so ein paar Zeichen,

**[51:50]** die werden bitte nur semantisch

**[51:52]** verwendet und nicht für was Anderes, das

**[51:54]** das funktioniert nicht, ne?

**[51:56]** Und die Lösung für dieses Problem ist,

**[51:58]** sogenannte Escape-Sequenzen, sagt man

**[52:00]** auch manchmal oder Escape-Zeichen. Das

**[52:02]** heißt, ne, Escape für im Sinne von

**[52:04]** flüchten, ne? Ich verlasse also hier

**[52:07]** einen einen Kontext, flüchte aus diesem.

**[52:10]** Und so gibt's auch eine Möglichkeit,

**[52:11]** z.B. die Klammern anzugeben, und zwar

**[52:13]** nicht die Klammern in ihrer Semantik,

**[52:15]** ne, sondern ich will jetzt eine Klammer

**[52:17]** suchen. Das kann ja mal sein, ne?

**[52:19]** Und das sehen Sie jetzt hier mit dem

**[52:20]** Backslash, also Backslash Backslash

**[52:23]** eckige Klammer auf, passt eben auf das

**[52:26]** Zeichen eckige Klammer auf, ne?

**[52:28]** Dann wird eben diese Aufzählungsvariante

**[52:30]** durchbrochen, ne, das diese

**[52:32]** Escape-Funktion. Und das Backslash ist

**[52:34]** jetzt hier ähm das generelle Zeichen, um

**[52:38]** eben ähm ja, äh solche Zeichen dann

**[52:41]** anzugeben, die ansonsten eine Semantik

**[52:44]** bekommen, ne? Dann kann ich z.B. auch

**[52:45]** den Punkt suchen, ne?

**[52:48]** Ansonsten ja, sehr schöne Abkürzung wie

**[52:50]** A bis Z groß, A bis Z klein, 0 bis 9,

**[52:52]** habe ich alle alphanumerischen Zeichen

**[52:54]** drin, ne?

**[52:55]** Und oder Katze.

**[52:57]** Und wenn Sie das jetzt sehen, welches

**[52:59]** Problem muss man dann auch lösen?

**[53:01]** Jetzt kann ich natürlich die die eckigen

**[53:03]** Klammern und die runden Klammern schön

**[53:04]** darstellen, ne? Ich habe da so eine

**[53:06]** Escape-Möglichkeit,

**[53:07]** aber was fehlt da noch?

**[53:11]** Ich dachte, einer sieht sofort, aber was

**[53:13]** ist denn mit dem? Es bleibt ja immer so

**[53:14]** ein Fall übrig.

**[53:18]** Ich hörte eben schon im Panel Session,

**[53:20]** meine ich, das Wort gehört zu haben.

**[53:21]** Genau, das Problem ist, was ist mit dem

**[53:22]** Backslash selbst, ne? Also, wenn ich

**[53:25]** jetzt mal das Backslash suche, ist aber

**[53:27]** hier einfach gelöst, dann nehmen Sie

**[53:29]** einfach zwei hintereinander und das wird

**[53:30]** dann wie ein richtiges gesehen. Also,

**[53:32]** ein Escape-Zeichen für sich selbst, ne?

**[53:35]** Okay, also das ist so das das der der

**[53:37]** Grundstock, ne? Damit kann man schon

**[53:39]** arbeiten. Verwendet, wie gesagt, ich

**[53:42]** mache gleich noch ein reales Beispiel.

**[53:44]** Verwendet, wie gesagt, äh wird es ja von

**[53:47]** Entwicklern, von Admins und so weiter.

**[53:49]** Hier sehen Sie mal ein Beispiel, wo es

**[53:50]** mal in in Java verwendet wird, das ist

**[53:53]** hier mit blauem Hintergrund und einmal

**[53:55]** für so eine einfache Webanwendung, hier

**[53:58]** noch in PHP, ne? Die Älteren werden PHP

**[54:00]** noch kennen. Damit kann ich hier z.B. so

**[54:03]** eine Konstruktion machen, die überprüft,

**[54:05]** ob da eine Zeichenkette einer

**[54:06]** Postleitzahl entspricht. Das nutzt man

**[54:09]** auch für eine Eingabevalidierung, ist

**[54:10]** übrigens eine gute Idee, sowas zu

**[54:12]** machen, von wegen Sicherheitsproblem,

**[54:14]** ne? Also, Sie können viele Webseiten

**[54:16]** dadurch angreifen, dass Sie irgendwo was

**[54:19]** Großes reinschreiben, wo was Kleines

**[54:20]** erwartet wird. So, kleiner Exkurs in die

**[54:23]** IT-Sicherheit. Da steht sowas wie, ne,

**[54:24]** Sie bestellen eine Pizza, steht so,

**[54:25]** bitte geben Sie Name und Adresse an,

**[54:27]** jetzt Ihre Postleitzahl.

**[54:29]** Und statt einer Postleitzahl schicken

**[54:30]** Sie mal eben 5 MB Daten. Das kann man

**[54:33]** mit so einem Skript relativ einfach

**[54:34]** machen, muss man nicht eintippen im

**[54:35]** Browser. Und dann verschluckt sich der

**[54:37]** Webserver und

**[54:39]** dann sind Sie Hacker. Und machen Sie

**[54:41]** sich strafbar, wenn danach keiner mehr

**[54:42]** Pizza bestellen kann. Das ist so die

**[54:44]** Grundidee von Webhacking, äh nennt man

**[54:46]** das einen Buffer Overflow, einfach weil

**[54:48]** jemand die Eingabe nicht validiert hat,

**[54:50]** ne?

**[54:51]** Und jetzt, warum erzähle ich das? So

**[54:52]** sehen Sie, wie man Eingaben validieren

**[54:53]** könnte, z.B. mit so einem regulären

**[54:56]** Ausdruck, ne? Dann habe ich eine

**[54:57]** Funktion, die ist ziemlich safe, die

**[54:59]** kann mit großen Eingaben umgehen,

**[55:01]** verschluckt sich nicht so leicht. Sie

**[55:03]** kann den Ausdruck drauf anwenden und

**[55:04]** sagt dann, ja, das ist eine

**[55:06]** Postleitzahl. Kannst du die Datenbank

**[55:08]** schreiben, die explodiert dann nicht,

**[55:10]** ne?

**[55:12]** Was Sie hier auch sehen im

**[55:12]** Java-Beispiel, ist nicht schlimm, wenn

**[55:14]** Sie da jetzt nicht jedes Zeichen

**[55:15]** verstehen. Java lernen Sie jetzt sowieso

**[55:17]** nach und nach in dem Semester, aber da

**[55:19]** sehen Sie sowas wie Backslash W, ne?

**[55:22]** Hier muss man es teilweise mehrfach

**[55:24]** escapen, weil das ja auch noch in Java

**[55:26]** eine Bedeutung hat, nur für diejenigen,

**[55:27]** die sich jetzt wundern. Nicht zu lange

**[55:29]** drüber nachdenken, einfach das Beispiel

**[55:31]** glauben, ne? Und sowas wie Backslash W

**[55:33]** steht dann z.B. für Whitespace, also das

**[55:36]** ist ein Space und Tab und teilweise auch

**[55:38]** Newline oder sowas. Da kann ich also

**[55:40]** ganz viel Zwischenraum zwischen zwischen

**[55:42]** Schlüsselwörtern z.B. mal eben

**[55:45]** wegnehmen, um mich auf diese zu

**[55:46]** konzentrieren, ne? Auch für sowas ist

**[55:49]** eben ein regulärer Ausdruck gut

**[55:50]** geeignet, ne?

**[55:53]** Genau, das machen wir jetzt mal.

**[55:56]** Das habe ich auch soweit vorbereitet.

**[56:00]** Das gibt's also auch, ich muss den

**[56:02]** Browser noch für Sie rüber schieben,

**[56:03]** eine Sekunde.

**[56:05]** So, das gibt's ja heutzutage alles im

**[56:07]** Internet.

**[56:08]** Da sehen Sie Regex101,

**[56:11]** ne? Also, 101 ist so ein bisschen

**[56:12]** amerikanische Uni-Sprechweise für

**[56:14]** Grundkurs, ne? Also, wenn man da

**[56:16]** irgendein Studium beginnt, hat man sowas

**[56:18]** wie Mathematics101 oder so. Ähm der der

**[56:21]** erste Kurs meistens im ersten Semester

**[56:23]** oder so. Regex101.com.

**[56:26]** Ähm das ist schon ziemlich profimäßig,

**[56:28]** also ist nicht nur so ein Demonstrator

**[56:29]** für akademische Zwecke, sondern da

**[56:31]** gibt's sogar ein so ein Diskussionsforum

**[56:32]** für verschiedene äh Programmiersprachen,

**[56:35]** die eben äh reguläre Ausdrücke

**[56:36]** verwenden, das kann man auch hin und her

**[56:38]** kopieren. Das nur als Tipp, einige von

**[56:40]** Ihnen weiß ich ja oder vermute ich, bei

**[56:43]** Ihnen weiß ich es noch nicht, äh aber

**[56:44]** aus anderen Semestern weiß ich's,

**[56:46]** äh machen ja nebenbei auch sowas wie

**[56:48]** Programmierjobs für Firmen oder

**[56:49]** erstellen Webseiten oder supporten

**[56:52]** vielleicht auch so ein bisschen, also

**[56:53]** als Nebenjob, ne? Und ähm wenn Sie sowas

**[56:56]** schon mal gesucht haben, kann man das

**[56:58]** erstmal empfehlen, das ist also eine von

**[57:00]** solchen Webseiten, insbesondere für

**[57:02]** Programmierer. Jetzt kann ich mal so

**[57:04]** einen Ausdruck schreiben,

**[57:06]** z.B. hier mal A bis Z, das hatten wir

**[57:08]** eben schon mal.

**[57:09]** Ich hoffe mal, das klappt, ne? Eckige

**[57:11]** Klammer ist irgendwie nicht aufgegangen.

**[57:14]** Jetzt klappt's. Es hilft hier so ein

**[57:15]** bisschen mit mit Semantik-Erklärung

**[57:17]** rechts, also Explanation, äh kann man

**[57:20]** nochmal lesen, aber nehmen wir A bis Z,

**[57:22]** dann eine Null

**[57:24]** und dann hätte ich gerne noch mal eins

**[57:25]** bis drei, jetzt völlig willkürlich hier.

**[57:28]** So.

**[57:28]** Jetzt kann ich hier unten irgendein

**[57:29]** String machen, ne?

**[57:31]** Hallo Welt.

**[57:33]** Und der bleibt weiß, weil hier gab's

**[57:35]** kein Match, weil ich sehe, zum matchen

**[57:37]** brauche ich ja sowas wie Buchstabe, Null

**[57:39]** und noch eine Ziffer.

**[57:42]** Na, und wie geht es denn?

**[57:46]** So, nehmen wir mal A03.

**[57:50]** Zack, ne? Jetzt sehen Sie, es ist genau

**[57:51]** dieses Wort, A03 ist jetzt mit blauem

**[57:54]** Hintergrund. Sieht man das auf dem

**[57:55]** Beamer? Ich gucke ja immer hier auf dem

**[57:57]** anderen Schirm. Ja, doch, sieht man

**[57:58]** eigentlich ganz gut.

**[58:00]** Ne, also,

**[58:01]** da ist diese Sprechweise, jetzt

**[58:02]** verstehen Sie das auch mit dem matchen

**[58:04]** dann noch besser, ne? Also, matchen

**[58:05]** heißt ja soviel wie zusammenpassen, ne,

**[58:07]** übereinstimmen. Also, sowas wie Tinder

**[58:09]** ist z.B. eine Matching-App im im

**[58:11]** Englischen äh sprechen, ne? Also, man

**[58:14]** verknüpft eben zwei aufeinander passende

**[58:16]** äh Beuteschemata.

**[58:18]** Und hier ist es ähnlich, ne? Also, A03

**[58:20]** entspricht eben äh

**[58:23]** also, A03 ist ein Element aus der

**[58:25]** Sprache, die diesem regulären Ausdruck

**[58:27]** zugeordnet wird, ne? Entspricht also den

**[58:29]** Wörtern, auf die dieser Ausdruck matcht,

**[58:32]** das ist, wie gesagt, so ein bisschen

**[58:33]** eher die Admin- und die

**[58:33]** Entwicklersprechweise. Ich habe hier

**[58:35]** Match auf A03 und das wird dann hier

**[58:37]** gehighlighted, ne? Also, mit

**[58:40]** hellblau unterlegt. Syntax-Highlighting,

**[58:42]** ja.

**[58:44]** So kann ich eben Ausdrücke auch testen

**[58:45]** für verschiedene Zwecke.

**[58:48]** Damit es jetzt nicht immer nur solche

**[58:50]** ABC-Beispiele sind, wir können mal sowas

**[58:52]** machen wie eine URL, ne? Z.B. zur

**[58:56]** Eingabevalidierung.

**[58:58]** Sie wollen überprüfen, ob jemand eine

**[58:59]** korrekte URL eingibt äh oder sagen wir

**[59:02]** mal nur die die Domain-Adresse, also

**[59:04]** nicht den ganzen Pfad, damit das

**[59:05]** Beispiel jetzt noch mal kleiner bleibt.

**[59:07]** Und Sie wollen nur gucken, ob das eine

**[59:08]** Webseite in Deutschland ist, ne? Also,

**[59:10]** sowas wie www.hs-we.de oder so, ne?

**[59:13]** Also, ich kann ja unten mal die

**[59:14]** Beispiele angeben, auf die wir matchen

**[59:16]** wollen.

**[59:17]** www.hs-we.de,

**[59:20]** sowas z.B. oder

**[59:22]** nehmen wir mal eine bekannte Webseite

**[59:24]** und noch eine andere, damit es keine

**[59:26]** Schleichwerbung ist, äh

**[59:28]** so.

**[59:29]** Viele kleine Firmen. So, aber es soll

**[59:32]** z.B. nicht matchen auf eine

**[59:34]** E-Mail-Adresse, ne?

**[59:38]** So, das z.B. nicht, ja.

**[59:41]** Okay.

**[59:44]** Hier steht übrigens immer was davor, das

**[59:46]** liegt daran, dass wie gesagt in

**[59:48]** Programmiersprachen meistens auch sowas

**[59:49]** davor steht wie Backslash irgendwie und

**[59:51]** am Ende noch beendet. Das können Sie

**[59:53]** einfach ignorieren. Hier Sie geben den

**[59:55]** Ausdruck da ein, wo "Insert your

**[59:57]** expression here" steht, ja.

**[59:59]** Okay, ich mache mal den Anfang. Es

**[01:00:01]** beginnt mit www, dann können wir es auch

**[01:00:04]** schreiben.

**[01:00:06]** Sie merken Sie auch schon mal den

**[01:00:07]** Teilmatch, ne? Also ist hier ganz cool.

**[01:00:10]** Okay.

**[01:00:12]** Wie kann ich mir jetzt diesen Mittelteil

**[01:00:13]** machen? Wissen Sie, wie groß so Domains

**[01:00:15]** sein müssen, wie viel Zeichen die haben

**[01:00:17]** zwischen den Punkten?

**[01:00:20]** Jetzt können wir jetzt hier erstmal eine

**[01:00:21]** sinnvolle Annahme treffen.

**[01:00:24]** Mindestens?

**[01:00:26]** Ja?

**[01:00:27]** Mindestens eins, können Sie sowas wie

**[01:00:29]** www ade?

**[01:00:31]** Äh, glaube ich sogar, hat sich

**[01:00:32]** historisch auch mal geändert. Ähm, also

**[01:00:34]** inzwischen müssen es mindestens drei

**[01:00:36]** sein, wobei die alle vergeben sind. Das

**[01:00:37]** hat dann jemand mal einfach alle gekauft

**[01:00:39]** und versucht damit Geld zu machen, ne?

**[01:00:42]** Ähm, wir können es auch mal insoweit

**[01:00:44]** weglassen, dass wir sagen, mindestens

**[01:00:46]** eins passt ja. Dann nehmen wir einfach

**[01:00:48]** mal A bis Z.

**[01:00:52]** Und plus.

**[01:00:54]** Ne? Plus heißt mindestens eins. So, .de.

**[01:00:59]** Das sieht eigentlich ganz gut aus.

**[01:01:02]** Aber wer sieht das Problem? Ja?

**[01:01:08]** Genau, was wir hier sehen, ist ein

**[01:01:09]** schönes Beispiel für nicht ausreichend

**[01:01:12]** gut gewählte Testcases, ne? Das

**[01:01:15]** funktioniert für alle vier Testcases,

**[01:01:17]** nämlich wir haben einen drei positiv,

**[01:01:18]** einen negativ Test, alles passt.

**[01:01:20]** Testen ist aber kein Beweis,

**[01:01:23]** weil wie er schon sagte, es passt äh es

**[01:01:25]** matcht leider auf beliebige Zeichen,

**[01:01:27]** also auch auf www

**[01:01:30]** äh hahaha

**[01:01:34]** .de.

**[01:01:36]** Ne? Matcht plötzlich auch. Das wollten

**[01:01:37]** wir aber gar nicht, weil das ist

**[01:01:39]** sicherlich keine korrekte

**[01:01:41]** URL, ne? Also

**[01:01:43]** Fully qualified hostname.

**[01:01:46]** Wie kann ich das korrigieren?

**[01:01:51]** Ja?

**[01:01:54]** Das können wir probieren. So.

**[01:01:59]** Nachher vor dem Punkt ein Backslash.

**[01:02:02]** Ah, sehen wir schon, hat dieses Beispiel

**[01:02:04]** schon

**[01:02:06]** überlebt, also der negativ Test ist

**[01:02:08]** jetzt wirklich negativ bestätigt. Hier

**[01:02:11]** brauchen wir das nochmal.

**[01:02:12]** Das hatten wir noch nicht explizit

**[01:02:13]** getestet, aber das können wir mal eben

**[01:02:15]** machen. www

**[01:02:17]** äh

**[01:02:20]** äh

**[01:02:21]** Irgendwas, äh was wollte ich eigentlich

**[01:02:23]** testen? Achso, und dann z.B. - .de. Ne?

**[01:02:27]** Hi.de war jetzt ohne irgendwelche

**[01:02:29]** Anspielungen oder Semantik von mir

**[01:02:31]** ausgedacht. Also, auch das äh ist jetzt

**[01:02:35]** ein

**[01:02:37]** verifizierter negativ Test, ja.

**[01:02:39]** Cool. Jetzt haben wir also sowas

**[01:02:42]** gefunden. A bis Z, ist das korrekt für

**[01:02:45]** Domainnamen? Was wäre da eine

**[01:02:47]** Modifikation? Was ist auf jeden Fall

**[01:02:48]** auch noch erlaubt? Keine Sorge, ich gehe

**[01:02:51]** jetzt nicht in den in den gesamten

**[01:02:52]** Unicode rein, aber was sind noch

**[01:02:53]** wichtige Elemente, ja?

**[01:02:56]** Zahlen, also Ziffern meinen Sie, ne?

**[01:02:58]** Mag ganz meine

**[01:03:00]** kleinkarierte Unterscheidung, aber in

**[01:03:01]** der Informatik unterscheiden wir eben

**[01:03:03]** Zahlen und Ziffern doch sehr genau.

**[01:03:05]** Ziffern als Symbole müssen erlaubt sein,

**[01:03:08]** ne? Also irgendwie

**[01:03:11]** Das hier ist tatsächlich auch eine

**[01:03:12]** korrekte Domain-Adresse, also

**[01:03:17]** müssen wir die hier noch dahinter

**[01:03:18]** schreiben. Kann ich ja machen. 0 bis 9,

**[01:03:20]** ich habe es eben schon auf der Folie

**[01:03:21]** gesehen. Zack, dazugenommen, jetzt

**[01:03:23]** klappt auch diese, ne?

**[01:03:26]** Da ist also so eine Webseite ganz nett,

**[01:03:28]** weil je komplexer die werden, desto

**[01:03:30]** schneller hat man da auch einen

**[01:03:31]** Denkfehler, einen Tippfehler drin und

**[01:03:33]** damit kann man wunderbar testen. Sie

**[01:03:35]** können Sie auch seitenweise Text

**[01:03:38]** reinkopieren, durchgehen, ne? Und immer

**[01:03:40]** schön sehen, dass das an der richtigen

**[01:03:42]** Stelle matcht, ne?

**[01:03:44]** Auch zum Üben jetzt, wenn Sie sich auf

**[01:03:45]** Übungen vorbereiten oder so, ne?

**[01:03:47]** Wohlgemerkt, immer die Unterscheidung,

**[01:03:49]** das sind technische reguläre Ausdrücke,

**[01:03:51]** die anderen waren nach Kleene. Sie

**[01:03:52]** können sich aber hier auch insoweit

**[01:03:53]** beschränken, dass Sie dann nur das

**[01:03:55]** machen, was auch nach nach Kleene, also

**[01:03:57]** ursprünglich erlaubt ist, ne?

**[01:04:00]** Und wie schon erwähnt, rechts gibt's da

**[01:04:01]** noch so eine Erläuterung, warum es hier

**[01:04:03]** irgend so einen Match gibt, ne? Das wird

**[01:04:05]** natürlich automatisch generiert, das

**[01:04:06]** wird manchmal auch etwas bandwurmartig,

**[01:04:07]** aber es kann helfen, weil da auch

**[01:04:08]** nochmal die

**[01:04:09]** die Zeichenindizes, also sprich die

**[01:04:11]** Nummern im Unicode oder ASCII-Code

**[01:04:12]** genannt werden, ne? Und ja, das ist ganz

**[01:04:15]** nett. Hier gibt's auch so eine

**[01:04:16]** Kurzreferenz, ne? Also die kann man

**[01:04:18]** jetzt noch weiter ausklappen, aber ich

**[01:04:20]** will jetzt meine Webseite hier nicht

**[01:04:21]** zerschießen. Ähm, wenn man also

**[01:04:23]** irgendwas sucht wie Verneinung, Beginn

**[01:04:26]** der Zeile, was man so hat. Jetzt brauche

**[01:04:28]** ich eine nicht Ziffer als nächstes oder

**[01:04:30]** so, das wäre so eine Verneinung. All

**[01:04:31]** sowas hilft einem hier

**[01:04:33]** aufzufinden, diese Kurzreferenz.

**[01:04:38]** Genau.

**[01:04:39]** Also hier ein schönes Tool auch online

**[01:04:42]** zum Verwenden.

**[01:04:44]** Und

**[01:04:47]** wie wird das in der Praxis noch

**[01:04:48]** aussehen? Man soll ja Leute nicht

**[01:04:50]** unnötig erschrecken, aber andererseits,

**[01:04:52]** ne, Sie studieren ja auch Informatik,

**[01:04:54]** Sie brauchen die volle Wahrheit. So

**[01:04:56]** sieht ein regulärer Ausdruck aus, der in

**[01:04:58]** der Praxis auch mal verwendet wird.

**[01:05:01]** Sie merken also, ja, das kann auch mal

**[01:05:03]** weniger elegant aussehen, ne? Aber noch

**[01:05:06]** schlimmer finde ich das jetzt verbal

**[01:05:07]** beschreiben zu müssen oder so, ne?

**[01:05:09]** Ähm, und wer sieht's? Was beschreibt

**[01:05:11]** das?

**[01:05:14]** Ich weiß gar nicht, ob Sie Zeichen

**[01:05:15]** erkennen können, aber so ein bisschen

**[01:05:17]** merkt man ja so mittendrin so ein paar

**[01:05:18]** Normalfälle.

**[01:05:21]** Ich bin mir jetzt auch gar nicht so ganz

**[01:05:22]** sicher, man erkennt ja wirklich fast

**[01:05:24]** nichts, ne? Also hier gibt's auch so

**[01:05:26]** Backslash R, Backslash N, ne? Also die

**[01:05:28]** typischen ASCII äh Escape-Sequenzen,

**[01:05:30]** aber ich meine, das wäre tatsächlich die

**[01:05:33]** der offizielle, also nach einem Standard

**[01:05:35]** vorgesehene reguläre Ausdruck, um eine

**[01:05:39]** korrekt formatierte E-Mail-Adresse zu

**[01:05:41]** schreiben, ne?

**[01:05:42]** Also in E-Mail-Adressen ist doch noch

**[01:05:44]** etwas mehr erlaubt oder eingeschränkt,

**[01:05:46]** als man so gemeinhin denkt, ne?

**[01:05:48]** Dann wird sowas manchmal auch erstellt.

**[01:05:50]** Der ist natürlich halb vom Menschen

**[01:05:51]** geschrieben und halb generiert, ne? Und

**[01:05:54]** da hat man sicherlich auch eine ganze

**[01:05:55]** Weile gebraucht, bis der mal fertig war,

**[01:05:58]** aber für einen Computer ist die

**[01:05:59]** Auswertung von so extrem langen

**[01:06:00]** Ausdrücken nicht notwendigerweise ein

**[01:06:03]** Problem und dann kopiert man sich das

**[01:06:05]** einfach irgendwo raus, ne?

**[01:06:08]** Wie gesagt, das Beispiel ist so ein

**[01:06:09]** bisschen abschreckend, zeigt aber schon,

**[01:06:12]** das ist schon manchmal so ein

**[01:06:13]** Brainteaser, ne? So einen Ausdruck zu

**[01:06:14]** basteln für komplexere Aufgaben, ne? Die

**[01:06:17]** Ausnahmen zu bestimmen, das dann wieder

**[01:06:18]** reinzukopieren und so. Ist ähnlich wie

**[01:06:20]** Programmieren, ne? Nur dass dann halt so

**[01:06:22]** ein größerer Ausdruck entsteht, ne? Das

**[01:06:24]** Testen ist hier manchmal etwas

**[01:06:25]** aufwendiger.

**[01:06:27]** Ja, man kann nicht so leicht Breakpoints

**[01:06:29]** setzen wie beim Programmieren z.B.

**[01:06:31]** Genau. Aber es ist ein nachgefragter

**[01:06:34]** Skill. Also wer so richtig Spaß hat, der

**[01:06:36]** solche Ausdrücke zu schreiben, nicht

**[01:06:37]** unbedingt solche, ne? Aber allgemein,

**[01:06:40]** also gerade so in größeren

**[01:06:41]** Entwicklungsabteilungen, ne? Dann sind

**[01:06:43]** Sie derjenige, den möchte jeder zum

**[01:06:45]** Freund haben, ne? Ach, du bist du du

**[01:06:46]** kannst Regex super gut, ne?

**[01:06:49]** Und äh

**[01:06:50]** ist also nicht jedem so gegeben, ist

**[01:06:52]** nicht bei allen so beliebt, ne?

**[01:06:53]** Äh, es gibt dann immer diesen einen

**[01:06:55]** regulären Ausdruck-Freak in jeder äh

**[01:06:58]** Entwicklungsabteilung.

**[01:06:59]** Und alle mögen ihn, ne? Also auch wenn

**[01:07:01]** er komisch ist, ne? Aber weil er einfach

**[01:07:03]** ein sehr hilfsbereiter, hoffentlich

**[01:07:05]** Kollege ist, ne?

**[01:07:07]** Gut, zum Abschluss wollen wir hier dazu

**[01:07:08]** auch die Übungen mal machen, ne? Ich

**[01:07:10]** will jetzt nicht das neue Thema anfangen

**[01:07:12]** äh auf die Schnelle, sondern dann lieber

**[01:07:14]** nochmal den regulären Ausdruck üben. So,

**[01:07:17]** jetzt sehen Sie jetzt hier so eine

**[01:07:18]** typische Anforderung,

**[01:07:20]** die Noten, ne? Also wir haben ja auch

**[01:07:22]** ein System, da geben wir Noten ein, ne?

**[01:07:24]** Also wenn Sie gut sind, kriegen Sie eine

**[01:07:25]** 1,0.

**[01:07:27]** Wenn Sie schlecht sind, noch bestanden

**[01:07:28]** haben, kriegen Sie eine 4,0. Ansonsten

**[01:07:31]** nicht bestanden wird oft als 5,0

**[01:07:33]** geschrieben. Ist nicht wirklich eine

**[01:07:35]** Zahl, also die 5 nimmt man nicht für

**[01:07:37]** eine Durchschnittsbildung oder so, aber

**[01:07:39]** äh so wird es eben kodiert.

**[01:07:42]** Genau, jetzt haben Sie so ein System, da

**[01:07:43]** gebe ich Noten ein und das System meldet

**[01:07:45]** ja auch sowas zurück wie illegale

**[01:07:46]** Eingabe, ne?

**[01:07:48]** Also wir haben noch so ein paar mehr

**[01:07:49]** Eingaben, als Prüfer kann ich da aus dem

**[01:07:51]** Nähkästchen plaudern. Wir können auch

**[01:07:52]** sowas reinschreiben wie "Fehlt

**[01:07:54]** unentschuldigt" oder äh "Hat betrogen"

**[01:07:57]** oder so. Da gibt es dann so extra so

**[01:07:59]** Kürzel für

**[01:08:01]** für solche Fälle. Ähm, aber wir bleiben

**[01:08:04]** jetzt beim normalen Fall.

**[01:08:06]** Wie sähe denn dieser reguläre Ausdruck

**[01:08:08]** aus? Sie können es einfach mal

**[01:08:09]** beschreiben, es muss jetzt keiner nach

**[01:08:11]** vorne an die Tafel, keine Sorge.

**[01:08:15]** Was wäre die einfache, naheliegende Art

**[01:08:17]** und Weise, genau diese Notenausprägungen

**[01:08:21]** zu beschreiben? Sie ist so ein bisschen

**[01:08:22]** inkonsistent, es gibt keine

**[01:08:24]** 4,7 z.B. oder 0,7 oder so, ne? Also

**[01:08:29]** andererseits ist auch nicht so höchst

**[01:08:31]** komplex.

**[01:08:35]** Ja, bitte?

**[01:08:43]** Waagerechte Striche statt den

**[01:08:45]** Semikolons, äh sag mal bescheid heute.

**[01:08:49]** Oder diktieren Sie mal bitte so die

**[01:08:50]** ersten Symbole, dann versuche ich mal

**[01:08:51]** mitzuschreiben.

**[01:08:54]** Also eins und jetzt ein senkrechten

**[01:08:55]** Strich oder?

**[01:08:58]** Achso, ah, jetzt habe ich es erst

**[01:09:00]** verstanden. Ja.

**[01:09:03]** Ach, na sehen Sie, was der hier macht,

**[01:09:05]** ne?

**[01:09:08]** Man kann tatsächlich, das meine ich

**[01:09:09]** jetzt aber nicht kritisch, das war hier

**[01:09:10]** schon eine gute Idee. Man kann

**[01:09:12]** tatsächlich manchmal einfach eine extra

**[01:09:14]** Meile gehen und braucht da nicht so viel

**[01:09:15]** denken. Das verhindert aber auch viele

**[01:09:18]** Fehler. So ähnlich, wir hatten das

**[01:09:19]** Beispiel ja mit dem Morschen Gesetz und

**[01:09:21]** dieser Excel-Tabellen-artigen

**[01:09:22]** Verdopplung. Im Logarithmus geht's

**[01:09:24]** immer, man kann sich leichter vertun,

**[01:09:28]** sechsmal verdoppeln mit Excel kriegt

**[01:09:30]** jeder hin, ist fast fehlerfrei, ne?

**[01:09:32]** Und hier so ähnlich, ne? Einfach alles

**[01:09:35]** aufzählen, ne?

**[01:09:37]** Jetzt mache ich mal die drei Punkte, so

**[01:09:38]** ein bisschen gefährlich, aber in dem

**[01:09:39]** Kontext, wir wissen ja, was gemeint ist,

**[01:09:41]** Prüfungsnoten, ne?

**[01:09:45]** In einer Tafel, also irgendwann finde

**[01:09:47]** ich mal das Gesetz raus, hier muss wohl

**[01:09:49]** ein Lautsprecher in Tafelnähe sein.

**[01:09:53]** Genau.

**[01:09:55]** Wie gesagt, Sie können praktisch jede

**[01:09:57]** endliche Menge einfach aufzählen, also

**[01:10:00]** nicht nur praktisch, das geht wirklich

**[01:10:01]** mit jeder endlichen Menge, und einfach

**[01:10:02]** oder oder oder, ist übrigens auch der

**[01:10:04]** Beweis,

**[01:10:06]** also die Beweisidee, ähm, jede endliche

**[01:10:09]** Menge ist durch einen regulären Ausdruck

**[01:10:10]** zu beschreiben oder jede endliche Menge

**[01:10:12]** ist regulär, weil klar, ich kann einfach

**[01:10:14]** Wort 1, senkrechter Strich, Wort 2,

**[01:10:17]** senkrechter Strich, bis ich alle Wörter

**[01:10:19]** bis N habe, ne? Das geht auch hier. Ach

**[01:10:22]** so, fünf wollt mir jetzt auch mit

**[01:10:23]** reinnehmen.

**[01:10:27]** Muss mit langem Arm schreiben.

**[01:10:33]** So, mit da rein.

**[01:10:35]** Das geht.

**[01:10:37]** Kriegt auch jemand so bemüht elegant

**[01:10:39]** hin, dass man die sich wiederholenden

**[01:10:41]** Muster

**[01:10:43]** verwendet?

**[01:10:46]** Ist mehr zu Übungszwecken, wir wären ja

**[01:10:48]** schon sonst fertig, ja?

**[01:10:54]** Mhm.

**[01:10:56]** Ein, also mit oder meinen Sie?

**[01:11:03]** Ach so, nee, nee, jetzt wären wir wieder

**[01:11:04]** bei Kleene, ja?

**[01:11:10]** Genau.

**[01:11:19]** Genau, aber es war das, deswegen ein

**[01:11:21]** besonders wertvoller Vorschlag, ne? Also

**[01:11:23]** erstmal, ne, hat sie die Systematik hier

**[01:11:26]** eben erfasst, es gibt ja immer sowas wie

**[01:11:28]** 0,0, 0,3, 0,7, da muss ich es nicht so

**[01:11:31]** oft wiederholen, weil das gibt ja hier

**[01:11:33]** schon eine recht lange Liste.

**[01:11:35]** Wie lang ist die eigentlich? Drei

**[01:11:37]** Einsen, drei Zweien, drei Dreien, 19,

**[01:11:40]** ich glaub 11 verschiedene Noten oder 12,

**[01:11:42]** sonst zählen Sie noch mal in Ruhe nach,

**[01:11:43]** ca. 11.

**[01:11:45]** Und das hier ist zwar schon kürzer, aber

**[01:11:47]** leider ist die Systematik nicht ganz so

**[01:11:49]** schön, weil es gibt zwar 1,0 und 2,0 und

**[01:11:52]** 3,3, aber dann hört es auf, ne?

**[01:11:56]** 4,3 gibt es nicht und 5,7 gibt es auch

**[01:11:59]** nicht.

**[01:12:00]** Also.

**[01:12:05]** Sehr gut, genau. Ich verkürze das, ich

**[01:12:08]** will es jetzt nicht noch mal neu

**[01:12:09]** schreiben, lieber mache ich mir schwarze

**[01:12:10]** Finger, 1 oder 2 oder 3, {Komma}, ne,

**[01:12:13]** 037, und dann muss man die fehlenden

**[01:12:16]** Fälle aufzählen, aber das geht, ne? Also

**[01:12:19]** bei einer Obermenge ist schlecht, dann

**[01:12:20]** was zu streichen, da habe ich nicht so

**[01:12:22]** das Tool, aber jetzt habe ich eine echte

**[01:12:23]** Teilmenge, jetzt fehlt mir nur 4 oder 5,

**[01:12:26]** alles was fehlt, wie Sie schon sagten,

**[01:12:28]** kann ich ja dazu nehmen, also mache ich

**[01:12:29]** einfach noch eine Klammer. So, ich muss

**[01:12:31]** es in die nächste Zeile, aber Sie können

**[01:12:33]** es beim Mitschreiben gerne in die

**[01:12:34]** gleiche Zeile schreiben. Oder 4,0

**[01:12:39]** oder 5,0

**[01:12:42]** und die große Klammer zu,

**[01:12:45]** diese beiden Ausdrücke sind jetzt

**[01:12:46]** äquivalent.

**[01:12:49]** Also

**[01:12:50]** wie gesagt, das war jetzt hier die

**[01:12:51]** Lösung für die Übungsaufgabe, zwei

**[01:12:53]** äquivalente Lösungen.

**[01:13:00]** Die, die immer geht, wo man vielleicht

**[01:13:02]** sehr viel tippen muss, hier könnt man

**[01:13:03]** aber auch einfach mal durchaus fachlich

**[01:13:06]** vertreten hier kommen, ne? Für 11

**[01:13:08]** Einträge muss jetzt nicht anfangen hier

**[01:13:10]** zu zaubern, machst du nur Fehler, also

**[01:13:12]** schreib die einfach hin. Würde ich in

**[01:13:14]** der Praxis dann auch empfehlen, aber

**[01:13:16]** wenn Sie jetzt ein Notensystem haben, wo

**[01:13:17]** es vielleicht 100 Einträge gibt, ne, wo

**[01:13:19]** es vielleicht auch was gibt wie 1,1 oder

**[01:13:21]** so, ne?

**[01:13:22]** Dann wird es irgendwann nervig, ne?

**[01:13:25]** Dann macht man es lieber so, dass man

**[01:13:26]** die Systematik auch mit dem Auge

**[01:13:28]** erkennt, ne?

**[01:13:29]** Genau. Ansonsten auch ein bisschen

**[01:13:31]** Geschmackssache,

**[01:13:32]** also, wenn der Ausdruck halt ein paar

**[01:13:34]** Kilobyte hat, wir hatten ja das

**[01:13:35]** Beispiel, was dieses extreme Beispiel

**[01:13:37]** für die E-Mail-Adressen, da ist es halt

**[01:13:39]** so, ne?

**[01:13:40]** Beide wären also korrekt.

**[01:13:44]** Das Zwischenergebnis war noch nicht

**[01:13:46]** vollständig, also deswegen so gesehen

**[01:13:48]** auch nicht korrekt. Und so habe ich es

**[01:13:50]** auch auf der Folie vorbereitet, sowohl

**[01:13:51]** die aufzählende,

**[01:13:53]** ne, und dann die halb so große

**[01:13:56]** Lösung, die halt diese Muster sozusagen,

**[01:13:59]** diese wieder sich wiederholenden Muster

**[01:14:01]** eben ausnutzt, ja?

**[01:14:07]** Gut, dann machen wir das hier noch, das

**[01:14:09]** können wir dann sogar gleich mit dem

**[01:14:10]** Simulator auch noch mal testen, haben

**[01:14:11]** wir schon was Ähnliches.

**[01:14:13]** Jetzt wollen wir

**[01:14:13]** Vorname.Nachname@meinefirma

**[01:14:16]** oder so @zz, ne? Ist einfach nur als

**[01:14:19]** Beispiel. Wir wollen also die

**[01:14:20]** Mail-Adressen überprüfen, ob die intern

**[01:14:22]** sind. Das kann z.B. so ein

**[01:14:24]** Fishing-Filter sein, einfach mal guckt,

**[01:14:26]** dass Mail-Adressen, die von außen

**[01:14:29]** kommen, kriegen so eine Warnung. Das

**[01:14:30]** haben heute fast alle Firmen, ne?

**[01:14:32]** Achtung, externer Absender. Unsere

**[01:14:33]** Hochschule ja auch. Da wird man dann

**[01:14:35]** vielleicht so einen Filter technisch

**[01:14:37]** einsetzen, der die Mail-Adressen eben

**[01:14:40]** erstmal ausfiltert, die intern sind oder

**[01:14:42]** die extern sind, je nachdem, wie er

**[01:14:44]** funktioniert.

**[01:14:46]** Wer kann denn das diktieren?

**[01:14:48]** Vorname.Nachname@FirmaZZ.

**[01:14:53]** Also wir sagen schon, es gibt keine

**[01:14:54]** Zahlen im Vor- und im Nachnamen, ja?

**[01:15:03]** Wie gesagt, jetzt aber nach Kleene,

**[01:15:04]** bitte, oder steht da technisch? Ich

**[01:15:05]** glaub, da stand Kleene, ne?

**[01:15:08]** Ja, genau, also haben wir nur das Runde,

**[01:15:10]** also aber das können wir machen, A oder

**[01:15:12]** B oder {Punkt} {Punkt} {Punkt} bis Z.

**[01:15:17]** Na, dieselbe Abkürzung wie bei der

**[01:15:18]** Mengenschreibweise, ne? Also drei

**[01:15:20]** Punkte, nur halt den Operator links und

**[01:15:22]** rechts von den drei Punkten, bitte.

**[01:15:24]** Genau. Okay, wie geht es dann weiter?

**[01:15:27]** Wollen Sie das oder es kann auch jemand

**[01:15:28]** anders, ja?

**[01:15:32]** Jetzt wollen Sie erstmal einen Punkt

**[01:15:33]** machen.

**[01:15:37]** Ja, da ich jetzt nicht so viel

**[01:15:39]** wegwischen will, der Punkt kommt mal

**[01:15:40]** etwas verfrüht. Der kommt natürlich

**[01:15:42]** gleich, aber das hier erlaubt noch eine

**[01:15:45]** kleine Ulrich, äh, jetzt in meinem Fall,

**[01:15:47]** Ulrich.Grevler, äh, ja.

**[01:15:51]** Mhm.

**[01:15:58]** Ist es jetzt gut?

**[01:16:00]** Ja.

**[01:16:03]** Genau, jetzt könnte es mit dem Punkt

**[01:16:04]** losgehen, jetzt kann der Vorname

**[01:16:06]** weggelassen werden. Nebenbei das Problem

**[01:16:09]** haben wir manchmal, also wir haben ja

**[01:16:10]** hier ein sehr internationales Publikum,

**[01:16:12]** es gibt tatsächlich einige Kulturen, die

**[01:16:13]** unterscheiden nicht Vor- und Nachname,

**[01:16:15]** ne? Also, äh, da gibt es ja wirklich nur

**[01:16:17]** einen, sagen wir mal, eine Zeichenkette

**[01:16:19]** für den Namen. Das Konzept Familienname

**[01:16:21]** ist ja auch nicht, äh,

**[01:16:23]** überall auf der Welt so wie in

**[01:16:24]** Deutschland verbreitet, ne?

**[01:16:27]** Also wir bräuchten jetzt sowas wie einen

**[01:16:28]** Plus-Operator, den haben wir aber nicht.

**[01:16:29]** Und wie kann man das lösen? Ja?

**[01:16:34]** Genau, ich schreibe es dahinter einfach

**[01:16:36]** nur aus Platzgründen, aber das wäre auch

**[01:16:38]** korrekt gewesen, A B {Punkt} {Punkt}

**[01:16:40]** {Punkt} Z

**[01:16:42]** Stern.

**[01:16:44]** Also Sie brauchen den Plus-Operator

**[01:16:45]** nicht, Sie können es einfach mal

**[01:16:46]** wiederholen. Na, natürlich so ein Admin,

**[01:16:49]** der sagt sich, ja,

**[01:16:51]** ich will nichts wiederholen, ne? Dafür

**[01:16:53]** habe ich einen Praktikanten, der kann

**[01:16:54]** irgendwas immer wiederholen, ne? Aber

**[01:16:56]** ich mache da so einen Operator dran,

**[01:16:57]** dann muss das passen. Einer der Gründe,

**[01:17:00]** warum es bei technischen regulären

**[01:17:02]** Ausdrücken auch diesen Plus-Operator

**[01:17:03]** gibt. Okay, jetzt habe ich Vorname,

**[01:17:05]** jetzt kommt der Punkt. Hier brauchen wir

**[01:17:07]** auch nichts escapen, ne, weil jetzt sind

**[01:17:09]** wir bei Kleene, ne? Und Kleene kennt nur

**[01:17:11]** Klammern, senkrechter Strich oder so.

**[01:17:14]** Also Alphabetzeichen schreiben Sie so

**[01:17:15]** hin und es gibt natürlich das

**[01:17:16]** ASCII-Zeichen {Punkt}, z.B. Okay,

**[01:17:19]** Nachname, wie sieht der aus?

**[01:17:23]** Ja?

**[01:17:26]** Genau, das kann ich schön abschreiben.

**[01:17:29]** {Punkt} {Punkt} {Punkt} Z und noch mal A

**[01:17:33]** B {Punkt} {Punkt} {Punkt} Z.

**[01:17:35]** So.

**[01:17:36]** Das matcht auf alle, bei E-Mail-Adressen

**[01:17:38]** lässt man auch keine deutschen Umlaute

**[01:17:40]** zu, falls wir die bräuchten, ne, müssen

**[01:17:43]** die natürlich noch mit rein. Okay, dann

**[01:17:45]** kommt @, wie gesagt, jetzt mehrzeilig,

**[01:17:47]** Sie können das aber gerne in eine Zeile

**[01:17:50]** schreiben und kann ich jetzt einfach

**[01:17:53]** FirmaZZ schreiben oder brauche ich jetzt

**[01:17:55]** hier noch was?

**[01:17:58]** Einige nicken nur, das ist

**[01:17:59]** wahrscheinlich bei der

**[01:18:00]** Entweder-Oder-Frage Option 1. Genau,

**[01:18:03]** @Firma

**[01:18:06]** {Punkt} ZZ.

**[01:18:10]** Umbruch war jetzt hier nicht

**[01:18:11]** beabsichtigt, aber die Tafel

**[01:18:13]** war irgendwann zu Ende, genau. Das wäre

**[01:18:16]** also hier, das ist jetzt nicht wirklich

**[01:18:18]** so schwierig, ne? Also, wenn man das

**[01:18:20]** Prinzip erstmal verstanden hat, die

**[01:18:21]** Möglichkeit, das so runterzuschreiben.

**[01:18:23]** Auch das sollte man dann vielleicht

**[01:18:24]** testen, wenn man das in der Realität

**[01:18:26]** macht, ne? Vorher vielleicht mit so

**[01:18:28]** einem Online-Tool.

**[01:18:31]** Möglicherweise sagt auch jemand, ah, ne,

**[01:18:33]** ich will da mindestens zwei Zeichen

**[01:18:35]** haben, ne? Vielleicht gibt es da irgend

**[01:18:36]** so einen Trick da, ne?

**[01:18:38]** Whatever, ne? Also man kann so einen

**[01:18:39]** Ausdruck auch immer nehmen und danach

**[01:18:40]** modifizieren, um da weitere Feinheiten

**[01:18:43]** reinzubringen. Und das, wie gesagt,

**[01:18:45]** jetzt nach Kleene.

**[01:18:47]** Und, äh, da haben wir keinen

**[01:18:49]** Plus-Operator, genau, so habe ich es auf

**[01:18:50]** der Folie auch noch mal geschrieben und

**[01:18:52]** deswegen, äh, müssen wir das

**[01:18:54]** wiederholen, damit wir den

**[01:18:56]** Stern-Operator hier ersatzweise

**[01:18:58]** verwenden können.

**[01:19:01]** Und das machen wir dann zum Abschluss

**[01:19:03]** für heute, also das war wirklich die

**[01:19:04]** letzte Folie,

**[01:19:06]** noch mal hier, ob wir das hier auch so

**[01:19:08]** schön hinkriegen.

**[01:19:10]** Also,

**[01:19:12]** A bis Z, hier haben wir den

**[01:19:14]** Plus-Operator, das ist ganz nett.

**[01:19:16]** Mhm, jetzt müssen wir hier noch {Punkt}

**[01:19:20]** und wieder A Z

**[01:19:23]** plus

**[01:19:26]** So, ich weiß gar nicht, ob er ein

**[01:19:27]** geschütztes Zeichen ist, so mal

**[01:19:29]** verdächtig eingefärbt.

**[01:19:32]** Edge

**[01:19:33]** ja, WDR nehmen wir mal. So, ach nee, die

**[01:19:36]** Einfärbung heißt ja nicht so viel.

**[01:19:38]** Gucken wir, ob es klappt.

**[01:19:41]** So.

**[01:19:43]** Nehmen wir mal

**[01:19:45]** Albert Meier

**[01:19:49]** at WDR

**[01:19:51]** matcht nicht. So, finden wir hier einen

**[01:19:55]** Fehler.

**[01:19:58]** Ideen? Können wir natürlich erstmal

**[01:20:00]** sagen, wir lesen mal die das gesamte

**[01:20:02]** Whitepaper über technische reguläre

**[01:20:04]** Ausdrücke, 100 Seiten oder so,

**[01:20:05]** wahrscheinlich noch mehr, aber es wird

**[01:20:07]** ja so ein bisschen visualisiert und

**[01:20:09]** jetzt kann man auch so ein bisschen

**[01:20:09]** Trial and Error machen, ja?

**[01:20:13]** At ist doch ein Metazeichen. Genau, dann

**[01:20:16]** machen wir einfach ein Escape davor,

**[01:20:17]** meinen Sie?

**[01:20:22]** Tja, ist immer noch kaputt.

**[01:20:26]** Ja?

**[01:20:28]** Sie haben sich gemeldet.

**[01:20:34]** Aha, ich habe mich vertippt und jetzt

**[01:20:37]** hat es auch einer gemerkt.

**[01:20:40]** Und auf einmal matcht es. Ist die Frage,

**[01:20:42]** ob das andere überhaupt richtig war mit

**[01:20:43]** dem aber doch schon wieder, die sieht

**[01:20:44]** auch gut aus. Kann ich noch mal was

**[01:20:46]** dahinter schreiben? Also, es matcht doch

**[01:20:48]** nicht weiter.

**[01:20:50]** Ist ansonsten korrekt, aber sieht jetzt

**[01:20:51]** jemand eine Möglichkeit, eine

**[01:20:52]** Mailadresse, die hier auch erkannt wird,

**[01:20:54]** zu schreiben, die aber bestimmt keine

**[01:20:56]** ist?

**[01:21:00]** Oder? Ah ja, bitte.

**[01:21:09]** Sagen Sie mal konkret die Adresse, die

**[01:21:10]** Sie meinen.

**[01:21:21]** Ah, jetzt okay.

**[01:21:23]** Ich brauchte eine Weile, bis ich es

**[01:21:24]** verstanden habe. Wir machen mal so, Ali

**[01:21:26]** Meier at WDR, nicht .de, sondern

**[01:21:31]** ade, genau.

**[01:21:33]** Den Fehler hatten wir oft, ne? Das ist

**[01:21:35]** immer dieses Gefährliche, wenn man nur

**[01:21:37]** an den Beispielen testet, die man vor

**[01:21:40]** Augen hat, ne? Deswegen braucht man

**[01:21:42]** diese Softwaretester, ne? Deswegen

**[01:21:44]** dürfen die am selben Tisch essen wie die

**[01:21:45]** Entwickler, ne? Weil die doch wichtig

**[01:21:47]** sind, ne? Auch wenn die so ein bisschen

**[01:21:49]** belächelt werden, ne? Das

**[01:21:51]** Verstehen Sie auch diese Analogie zu den

**[01:21:52]** Schlagzeugern bei der Musikband, ne?

**[01:21:55]** Ohne Schlagzeuger geht es ja auch nicht,

**[01:21:57]** ne?

**[01:21:58]** Sind irgendwo auch Musiker, so. Das soll

**[01:22:01]** also nicht gehen, deswegen muss ich den

**[01:22:03]** Punkt hier escapen.

**[01:22:06]** Und jetzt klappt es, ne? Jetzt muss da

**[01:22:08]** wirklich ein richtiger Punkt stehen und

**[01:22:09]** sonst nichts.

**[01:22:11]** Genau.

**[01:22:14]** Gut, also wie gesagt, wenn Sie das so

**[01:22:16]** richtig schön fanden, wenn Ihnen das

**[01:22:17]** Spaß gemacht hat, ne?

**[01:22:19]** Dann können Sie das auch hauptberuflich

**[01:22:21]** machen, also bei so einer sehr großen

**[01:22:22]** Softwarebude gibt es bestimmt einen Job

**[01:22:24]** für einen, der nur reguläre Ausdrücke

**[01:22:26]** macht, ne?

**[01:22:27]** Einige gucken jetzt aber als ob das das

**[01:22:28]** Letzte ist, was sie im Berufsleben

**[01:22:30]** machen möchten. Ja, warten Sie es mal

**[01:22:31]** ab, ne? Wir üben es erstmal. Wir sehen

**[01:22:34]** uns also heute Nachmittag in den Übungen

**[01:22:36]** und ansonsten bis nächste Woche.

