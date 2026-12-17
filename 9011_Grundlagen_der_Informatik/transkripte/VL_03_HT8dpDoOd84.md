# Grundlagen der Informatik und Computernetze (VL 03): Formale Sprachen, endliche Automaten (DEA, NEA)

- **Video-ID:** `HT8dpDoOd84`
- **URL:** https://www.youtube.com/watch?v=HT8dpDoOd84&list=PLqIUu1-N8ToP3QLuDxn7EvKLoxeKfEXyU&index=3
- **Abschnitt:** Vorlesung 03
- **Sprache:** de (automatisch (ASR))

## Transkript

**[00:00]** noch mal schönen guten Morgen alle

**[00:02]** herzlich willkommen zur dritten

**[00:04]** Vorlesung grundlageninatik und

**[00:06]** Computernetze freue mich dass Sie wieder

**[00:08]** zahlreich chienen sind heute geht's ich

**[00:11]** habe es ja schon angeworfen

**[00:14]** um Aspekte die etwas theoretischer sind

**[00:16]** man n dieses Teilgebiet auch die

**[00:18]** Theoretische Informatik aus dem wir uns

**[00:20]** jetzt bedienen so heute und auch die

**[00:22]** nächste Woche und zwar wollen wir in der

**[00:25]** Lage sein gewisse ja Computer Maschinen

**[00:28]** Automaten also da sprechen wir von ja

**[00:31]** von von Objekten die einfacher

**[00:33]** strukturiert sind die weniger können als

**[00:35]** ein richtiger Computer dass wir diese

**[00:37]** auch modellieren können und der Grund

**[00:40]** warum man das tut ist dass man eine

**[00:42]** Möglichkeit hat etwas zu spezifizieren

**[00:45]** das Verhalten ne oder es kann auch sowas

**[00:48]** sein wie eine Syntaxprüfung dass wir

**[00:50]** sagen wir hätten gern ein Gerät ein

**[00:53]** Modell was auch immer das lernen wir

**[00:54]** gleich genauer kennen was z.B feststellt

**[00:57]** ob ein Term syntaktisch korrekt ist oder

**[01:00]** der Quellcode eines Java prramms oder

**[01:03]** eine E-Mailadresse oder vielleicht auch

**[01:04]** nur eine fünfstellige Nummer also es

**[01:06]** kann auch was sehr einfaches

**[01:08]** sein für alle solche Anforderungen kann

**[01:11]** man sich formaler Sprachen bedienen und

**[01:14]** dann eben solchen Gegenständen wie den

**[01:16]** endlichen Automaten die wir heute

**[01:18]** kennenlernen und nächste Woche dann

**[01:21]** absehbar die komplexeren wie z.B Turing

**[01:23]** masaschinen die wir auch mal kurz

**[01:25]** angesprochen

**[01:27]** hatten damit wir das tun können damit

**[01:30]** das auch alles sehr exakt ist brauchen

**[01:32]** wir so ein bisschen Mathematik deswegen

**[01:34]** merken Sie die nächsten Folien lesen

**[01:36]** sich eher wie so ein mathematiksript ich

**[01:38]** werd es dann so machen dass die

**[01:40]** Definitionen die Hauptaussagen sind

**[01:42]** immer auf der Folie und an der Tafel

**[01:43]** werde ich dann vielleicht ein Beispiel

**[01:45]** geben oder Anwendungsmöglichkeit ihnen

**[01:48]** mal zeigen vielleicht auch so ein

**[01:49]** bisschen mit Übung verbunden dass ich

**[01:51]** mal was Frage

**[01:53]** zunächst mal so ein paar Basics das sind

**[01:55]** Dinge die sie im Prinzip schon wissen

**[01:57]** aber vielleicht kann man sie noch mal

**[01:58]** kurz festzurren dass wir alle dieselben

**[02:00]** Begriffe verwenden auch wenn sie das

**[02:02]** schon lange aus der Schule kennen in

**[02:04]** verschiedener Tiefe wir brauchen den

**[02:06]** Begriff der Menge ne und das ist sowas

**[02:08]** sehr zentrales in der Mathematik ist

**[02:10]** aber auch sehr praktisch äh jetzt für

**[02:12]** die Informatik dieses Teilgebiet

**[02:14]** theoretische Informatik ist letztlich

**[02:16]** auch so ein Teilgebiet der Mathematik ne

**[02:18]** ja eine Menge ist einfach etwas was da

**[02:21]** können wir was hineint tun das ist

**[02:22]** ungeordnet das kann auch unendlich groß

**[02:25]** sein das kann endlich oder auch leer

**[02:26]** sein und äh ja dort können wir

**[02:29]** verschiedene Objekte die wir hier

**[02:31]** Elemente nennen hineintun also wir

**[02:34]** machen jetzt keine ganz formale

**[02:35]** Definition von Mengen das wäre dann Teil

**[02:38]** der Mathematik das wirde jetzt so weit

**[02:40]** führen aber für unsere Zwecke reicht das

**[02:41]** schon es ist vor allem ungeordnet und

**[02:44]** eine wichtige Eigenschaft an der Menge

**[02:46]** das gilt nicht für andere

**[02:47]** Datenstrukturen wie wir es dann auch

**[02:49]** später

**[02:51]** nennen ja jedes jedes Objekt jedes

**[02:54]** Element gibt es nur einmal und höchstens

**[02:57]** einmal also es kann mal drin sein mal

**[02:58]** draußen sein aber nicht zweimal drin

**[03:00]** sein deswegen auch diese erste Aussage

**[03:02]** also so eine Menge die ABB enthält wenn

**[03:05]** ich die so aufschreibe ist dieselbe

**[03:07]** Menge wie die nur ab enthält oder BA

**[03:10]** enthält ne und das ist wirklich gleich

**[03:13]** ne also das Gleichheitszeichen hat hier

**[03:15]** schon sehr konkrete Bedeutung und Mengen

**[03:19]** können wir einfach so aufzählen dann

**[03:20]** machen wir diese geschweiften Klammern

**[03:22]** und zwischen die Elemente so ein Komma

**[03:25]** oder manchmal ein Semikolon z.B wenn man

**[03:27]** Kommazahlen braucht oder wenn das sonst

**[03:29]** irgendwie unklar ist

**[03:32]** das geht also

**[03:33]** beides ja das nennt man eben eine

**[03:36]** Aufzählung einer Menge für uns oft

**[03:39]** wichtig ist dann so eine Menge

**[03:41]** z.B die binären Ziffern dann können wir

**[03:45]** das so schreiben ne

**[03:48]** m Doppelpunkt gleich das heißt immer ich

**[03:51]** definiere etwas ne also wenn ich jetzt

**[03:53]** einfach so los schreibe weiß ja keiner

**[03:55]** was M ist oder so kann ich noch keine

**[03:57]** Aussage zu treffen und dann kann ich mal

**[04:00]** definieren m sei ne ich habe so ein

**[04:03]** Problem ich kann ganz gut an der Tafel

**[04:05]** mal nur mengenklammern sind wir

**[04:07]** irgendwie nie gegeben also wenn da was

**[04:09]** ganz komisches in der Tafel ist erste

**[04:12]** Vermutung immer es ist eine

**[04:13]** mengenklammer von grevela dann gibt es

**[04:15]** manchmal Sinn ne ich gebe mir Mühe aber

**[04:18]** irgendwie ich weiß nicht habe ich der

**[04:19]** Schule nicht gut genug aufgepasst das

**[04:21]** wäre z.B eine Menge und dann muss ich

**[04:24]** versuch's jetzt einmal schön na ja geht

**[04:26]** nicht so ganz gut eine zweielementige

**[04:29]** Menge und die enthält jetzt hier die

**[04:31]** binären

**[04:32]** Ziffern das ist so ein Beispiel weil

**[04:35]** weitere Beispiele sehen Sie oben sehr

**[04:36]** bekannte Menge sind die natürlichen

**[04:38]** Zahlen und die beginnen bei Null ne so

**[04:42]** ist sozusagen auch die die moderne Norm

**[04:44]** es bringt auch nicht sich da lange auf

**[04:46]** einer Party zu streiten ob Null eine

**[04:47]** natürliche Zahl ist oder nicht wir legen

**[04:49]** es einfach fest in der Informatik ist

**[04:51]** die Null grundsätzlich eine natürliche

**[04:54]** Zahl ne in der mathematischen Literatur

**[04:57]** kann man ungefähr sagen wenn die älter

**[04:59]** ist beginnt bei eins wenn die neuer ist

**[05:01]** bei Null aber das gilt nicht für alle

**[05:03]** Bücher ne aber da sie jetzt eher jünger

**[05:06]** sind da sie in die Zukunft schauen ne

**[05:08]** Null ist natürliche Zahl auf jeden Fall

**[05:11]** bis zur GDI Prüfung müssen Sie es mir

**[05:13]** glauben also das ist die Menge der

**[05:16]** natürlichen Zahl die ist unendlich groß

**[05:18]** da kennen Sie auch dieses Symbol aus der

**[05:20]** Schule dieses n was noch so ein extra

**[05:22]** Strich hat ne und äh damit wird speziell

**[05:25]** diese Menge aber auch n bezeichnet der

**[05:27]** natürlichen Zahlen äh bezeichnet oder

**[05:30]** auch

**[05:31]** symbolisiert ja das ist wie gesagt so

**[05:34]** eine Möglichkeit eine Menge

**[05:36]** aufzuzählen gerade bei größeren Mengen

**[05:39]** also größere endlich oder unendlichen

**[05:41]** Mengen ist es manchmal gar nicht so

**[05:43]** einfach sie aufzuzählen aber ich kann

**[05:46]** sie auch über eine Eigenschaft festlegen

**[05:49]** und da sehen sie auch da zum Beispiel

**[05:51]** diese Menge g wird definiert alle n aus

**[05:53]** n Doppelpunkt ne n ist eine gerade Zahl

**[05:58]** wir lesen diesen Doppel Punkt als so

**[06:01]** kurze als wie so ein kurzen Satz oder

**[06:03]** kurze Wortgruppe für die gilt ne also

**[06:05]** alle n für die gilt n ist eine gerade

**[06:07]** Zahl man kann auch sagen alle

**[06:09]** natürlichen Zahlen für die gilt alle

**[06:11]** natürliche n für die gilt ne also gibt's

**[06:14]** paar Variation man drückt sich ja

**[06:16]** irgendwie mathematisch aus wenn man

**[06:17]** jetzt spricht da drüber symbolisch

**[06:20]** reicht dann eben n Element n für die

**[06:22]** gilt das Element von Zeichen glaube ich

**[06:24]** kennen sie wenn ich habe ich es gerade

**[06:26]** erklärt das ist also ein Element dieser

**[06:28]** Menge das das kennen Sie sicherlich aus

**[06:30]** aus der Schule in der älteren Literatur

**[06:31]** macht man manch mal ein senkrechten

**[06:33]** Strich statt diesen Doppelpunkt das ist

**[06:35]** gleichbedeutend sie müssen beides lesen

**[06:37]** können sie wollen sich das moderne denke

**[06:39]** ich einprägen also machen Sie den

**[06:41]** Doppelpunkt genau wie gesagt das ist

**[06:43]** eine Aufzählung das andere nennt man

**[06:45]** eine intensionale Darstellung ne

**[06:47]** intensional

**[06:50]** das gibt dann eben eine Eigenschaft an

**[06:51]** da muss ich aber sagen erstmal woher

**[06:53]** diese n kommen also wenn das jetzt hier

**[06:55]** kleine n sind was sozusagen die Menge

**[06:58]** ist aus der ich mich bediene und dann

**[07:00]** gebe ich eine Eigenschaft an gerade Zahl

**[07:02]** als Beispiel kann auch ungerade sein

**[07:04]** kann kleiner als z sein was ich

**[07:08]** brauche gut nur ist das eben wie gesagt

**[07:11]** keine Mathematik Vorlesung wir wollen ja

**[07:13]** eine informatische Anwendung haben wir

**[07:15]** wollen das verwenden um uns exakt

**[07:17]** ausdrücken zu können deswegen für uns

**[07:20]** Informatik ist wichtig dass wir später

**[07:23]** Dinge codieren können ne dass wir sie ja

**[07:26]** hintereinander schreiben aufschreiben

**[07:28]** können also bestimmte Mengen nennen wir

**[07:30]** dann ein Alphabet und zwar dann wenn sie

**[07:33]** so zeichenvorräte enthalten für uns aber

**[07:35]** erstmal mathematisch heißt das die Menge

**[07:37]** darf nicht leer sein ne ein leeres

**[07:40]** Alphabet macht wirklich keinen Sinn ne

**[07:42]** in anderen zusammenhäng kann das

**[07:44]** sinnvoll sein leere Liste z.B um

**[07:46]** Algorithmus irgendwie zu starten aber

**[07:48]** ein Alphabet kann nicht leer sein

**[07:50]** sinnvollerweise aber es ist

**[07:52]** endlich und das Alphabet jetzt bitte

**[07:55]** nicht zu wörtlich nehmen wir benutzen

**[07:58]** den Begriff ja auch sonst außerhalb der

**[08:00]** Informatik wie lateinische Buchstaben Z

**[08:02]** Alphabet aber 0 und 1 ist bei uns jetzt

**[08:04]** auch ein Alphabet oder die askzeichen

**[08:07]** oder Unicode oder irgendwas was für eine

**[08:09]** Anwendung mal brauchen das kann auch

**[08:11]** Morsezeichen oder so sein aber das S

**[08:13]** dann fast eher akademische Beispiele ne

**[08:17]** ein beliebiger Zeichenvorrat oft wird es

**[08:19]** bei uns tatsächlich 0 und ein sein ne

**[08:21]** weil wir dann Input und Output damit

**[08:24]** z.B ja symbolisieren codieren möchten

**[08:28]** und genau da sehen sie sol Alphabete wie

**[08:30]** z.B A bis Z oder auch die Ziffern von 0

**[08:32]** bis 9 also auch Ziffern fassen wir

**[08:35]** zusammen zu einem Alphabet ne und wenn

**[08:38]** wir so ein Alphabet haben wir machen das

**[08:41]** ja nicht ohne Grund sondern wir wollen

**[08:42]** aus diesen Zeichen dann etwas

**[08:44]** zusammensetzen und das nennen wir

**[08:46]** Wörter und jetzt haben wir es hier mit

**[08:49]** sogenannten formalen Sprachen zu tun

**[08:51]** also nicht verwechseln mit natürlichen

**[08:52]** Sprachen ne so wie Englisch Deutsch

**[08:54]** arabisch oder so sondern eine formale

**[08:57]** Sprache das kann auch so später sowas

**[08:58]** sein wie die Sprache der

**[09:00]** dezimalgeschriebenen natürlichen Zahlen

**[09:02]** oder so ne wir nennen also ne das

**[09:05]** Alphabet die die Elemente sind Zeichen

**[09:07]** und die zusammengesetzten Zeichen das

**[09:09]** sind für uns Wörter oder Singular ein

**[09:12]** Wort egal ob man das aussprechen kann

**[09:14]** oder nicht ne genau

**[09:17]** und weil wir es auch manchmal brauchen

**[09:20]** ein Wort was keine Buchstaben enthält

**[09:23]** ich denke fast alle von Ihnen kennen z.

**[09:25]** sowas wie einen leeren String das hat

**[09:26]** man manchmal auch als ein oder als

**[09:28]** Ausgabe V all oritmen das wä jetzt hier

**[09:31]** so der technische Vergleich also wir

**[09:33]** brauchen noch sowas wie ein leeres Wort

**[09:35]** da hat sich eingebürgert dieser kleine

**[09:38]** Buchstabe

**[09:40]** Epsilon in der theoretischen Informatik

**[09:42]** weil die eben auch ein Teilgebiet der

**[09:43]** Mathematik ist gibt's den ein oder

**[09:45]** anderen griechischen

**[09:46]** Buchstaben einfach lernen so viele sind

**[09:49]** es nicht ne aber wenn ich jetztow sage

**[09:51]** wie Epsilon und hab den Eindruck das

**[09:53]** habe ich noch nicht gehört was ich fast

**[09:55]** nicht glauben kann weil das ist ja auch

**[09:56]** eine Schulmathematik ne mit EP größer 0

**[09:58]** oder so haben sie Buchstaben

**[09:59]** wahrscheinlich schon mal gehört ne aber

**[10:01]** ansonsten einfach schnell ne googeln und

**[10:03]** dann sehen Sie wie ist den klein wie ist

**[10:05]** den groß wir benutzen nur das kleiner

**[10:07]** Epsilon also ich habe in meinem ganzen

**[10:09]** Leben noch kein großes Epsilon gesehen

**[10:10]** weder in der Mathematik noch in der

**[10:12]** Informatik ne also wird nicht wirklich

**[10:14]** benutzt und diese Schreibweisen kann man

**[10:17]** eben sich dann sehr schnell einbregen

**[10:18]** oft gibt's auch so eine

**[10:19]** schreibschriftvariante da kann man auch

**[10:21]** noch mal gucken wenn sie irgendwas sehen

**[10:22]** was komisch aussieht dann ist es

**[10:24]** vielleicht so eine

**[10:24]** schreibschriftvariante das als Hinweis

**[10:27]** weil ne dies sind erst Semester kan sein

**[10:29]** dass einige von ihnen ein paar

**[10:30]** griechische Buchstaben lernen müssen

**[10:32]** Alphabete z.B werden oft als großes

**[10:35]** Sigma bezeichnet also das ist dieses

**[10:38]** Symbol das kennen Sie vielleicht V

**[10:39]** Summenzeichen da macht man auch also da

**[10:41]** verwendet man das auch und das ist

**[10:43]** sozusagen das griechische s heißt dort

**[10:45]** sigσma das gibt's in Groß und Klein und

**[10:47]** dort wird der Großbuchstabe Sigma

**[10:50]** verwendet da fassen wir also unsere

**[10:52]** Zeichen

**[10:53]** zusammen und da sehen sie auch so eine

**[10:56]** Schreibweise Sigma Stern wird das ges en

**[11:00]** eventuell kann man auch sagen hochstern

**[11:02]** ist aber eher ungewöhnlich macht man

**[11:03]** vielleicht zur Abgrenzung wenn man jetzt

**[11:04]** gerade verschiedene Symbole hat und hat

**[11:06]** ein Eindruck jemand kommt durcheinander

**[11:08]** sagt man vielleicht auch Sigma hochstern

**[11:10]** ansonsten nur

**[11:11]** Stern und das ist also die Menge aller

**[11:14]** Wörter bei diesem Beispiel kann ich z.B

**[11:18]** sagen dieser bitstring 00

**[11:21]** 10 der ist Element von M Stern und das

**[11:27]** folgt direkt aus der Definition von M ne

**[11:30]** auch hier eine Wiederholung das ist eine

**[11:31]** Implikation ne also das zweite folgt aus

**[11:34]** dem ersten wenn ich das so anschreibe

**[11:36]** normalerweise in eine Zeile aber jetzt

**[11:38]** ist hier gerade praktischer als

**[11:39]** untereinander zu schreiben das darf man

**[11:40]** auch und hier sehen sie bitstrings nicht

**[11:43]** verwechseln mit Zahlen also wir

**[11:45]** unterscheiden hier durchaus 00 10 von

**[11:49]** 10 mathematisch als binäre Zahl ist es

**[11:51]** natürlich gleich aber wir gucken Moment

**[11:54]** nicht auf zahlen wir gucken auf

**[11:56]** Alphabete und Wörter und irgende

**[11:59]** Semantik ne also eine Bedeutung ne nennt

**[12:01]** man auch Semantik irgend so eine

**[12:03]** Semantik wie das könnte eine Zahl sein

**[12:05]** oder vielleicht ist auch der Beginn

**[12:06]** eines jpex oder so ne also

**[12:08]** Computergrafik oder so das das kommt an

**[12:11]** anderer Stelle erstmal nur wie es

**[12:13]** aussieht 0010 das Element von 0 ein

**[12:16]** Stern was ich hier m genannt

**[12:18]** habe genau also jetzt haben wir Wörter

**[12:21]** und wir können Wörter zusammenfassen und

**[12:23]** dann nennen wir das eine Sprache also

**[12:25]** manchmal Z Abgrenzung eine formale

**[12:27]** Sprache damit J klar ist ne wie gesagt

**[12:30]** nicht Latein oder russisch oder so nicht

**[12:32]** Deutsch oder Englisch sondern eine

**[12:34]** formale Sprache hier z.B wäre mstern die

**[12:37]** Sprache bestehend aus allen bitstrings

**[12:40]** wir sagen auch die Sprache über 01 also

**[12:43]** über und dann wird das Alphabet genannt

**[12:46]** oder eine Sprache über aski eine Sprache

**[12:48]** über Unicode oder so

**[12:51]** letzteres sind natürlich praktische

**[12:52]** technische Beispiele okay mit dem Lehren

**[12:55]** Wort können wir auch

**[12:57]** dann operieren wir können rechnen

**[13:00]** rechnen jetzt hier in Anführungszeichen

**[13:01]** aber sie sehen es ja schon auf der Folie

**[13:03]** es wird tatsächlich für Wörter

**[13:05]** äh eine Multiplikation definiert also es

**[13:08]** wird geschrieben wie eine Multiplikation

**[13:10]** ne man kann auch so mahlpunkt machen

**[13:11]** aber sie wissen den mahlpunkt kann man

**[13:13]** grundsätzlich weglassen praktisch immer

**[13:15]** in der Mathematik lässt man in weg wenn

**[13:17]** man kann ne und so kann man auch ein

**[13:19]** Wort mit einem anderen multiplizieren

**[13:21]** das ist vor eine Schreibweise und eine

**[13:23]** Sprechweise dahinter steckt jetzt aber

**[13:25]** keine wahnsinnig komplexe mathematische

**[13:29]** könnte man sich irgendwas ausdenken

**[13:31]** machen wir nicht wir wollen nur Wörter

**[13:33]** hintereinander schreiben quasi verbinden

**[13:35]** das nennt man auch konkattination das

**[13:37]** kommt erstaunlich häufig vor Informatik

**[13:39]** deswegen dafür auch ein Fremdwort oder

**[13:42]** concatenation haben Sie vielleicht auch

**[13:43]** schon mal im englischen manchmal gibt

**[13:45]** auch so Funktion die heißt dann so F

**[13:46]** concat oder so Programmiersprache da

**[13:48]** kommt das her konkattination heißt nur

**[13:50]** ich nehme Wort und noch ein Wort und

**[13:52]** klebe die zusammen ist jetzt informell

**[13:54]** beschrieben ne also kann ich sagen dass

**[13:57]** ne ich kann z.

**[13:59]** dieses Wort besteht aus vier Zeichen

**[14:01]** kann ich als Multiplikation von 0 und 10

**[14:04]** sehen aber wurde gemerkt Multiplikation

**[14:06]** von bitstrings nicht von zahlen weil bei

**[14:08]** Zahlen K immer null raus ja das kann ich

**[14:11]** machen das wird so definiert und dann

**[14:13]** weiß ich auch oder leg direkt fest na ja

**[14:15]** wenn ich Epsilon ein leeres Wort wenn

**[14:17]** ich das mit dem Wort multipliziere von

**[14:18]** links oder von rechts das macht keinen

**[14:20]** Unterschied das Wort bleibt wie es ist

**[14:23]** sozusagen ein neutrales Element sousagen

**[14:25]** die ein dieser Multiplikation ist das EP

**[14:29]** mal W ist= W mal

**[14:30]** = W für alle Wörter ja wenn ich schon

**[14:33]** multiplizieren kann kann ich auch sowas

**[14:35]** schreiben wie hoch 2 hoch 3 warum nicht

**[14:38]** ne ich kann ja einfach

**[14:40]** immer wieder dasselbe wort dran

**[14:41]** schreiben rechts ne z.B kann ich jetzt

**[14:45]** hier tatsächlich auch sowas machen wie

**[14:49]** 101 zum Quadrat ne aber ich sag's noch

**[14:53]** mal dazu Kontext ist hier extrem wichtig

**[14:56]** wir sprechen nicht von Zahlen weder von

**[14:57]** binären noch von dezimalen Zahlen hab es

**[15:00]** aber absichtlich jetzt auch so gelassen

**[15:02]** dass sie merken in dem Kontext sind wir

**[15:04]** jetzt in der Sprache und dann gibt's

**[15:05]** einen String 101 ne aber wie gesagt das

**[15:08]** kann was ganz anderes sein Grafik Musik

**[15:11]** MP3 oder so ein bisschen kurz dafür ne

**[15:15]** und das wäre jetzt dasselbe wie 101 x

**[15:18]** 101 ne und das ist unsere konkattination

**[15:22]** also das hintereinanders

**[15:24]** Schreiben ist da nicht so schwierig ne

**[15:26]** also das kann wirklich jeder aber wie

**[15:29]** gesagt die Gleichung macht überhaupt

**[15:30]** keinen Sinn im mathematischen Sinne wenn

**[15:33]** ich das als Ziffern interpretiere ne

**[15:35]** deswegen schreibe ich einmal ganz

**[15:36]** deutlich

**[15:37]** ne gilt jetzt hier für die Sprache ne

**[15:43]** 01

**[15:46]** Stern und das ist wie gesagt die Sprache

**[15:49]** der bitstrings die Menge aller

**[15:50]** bitstrings da kann ich diese Operation

**[15:53]** festlegen ne ansonsten grober Unsinn

**[15:57]** ja kann man so so ein bisschen streiten

**[15:59]** macht man das es verwirrt nur der das

**[16:01]** stimmt manchmal ist wenn man beim

**[16:03]** Kontext dann nicht genau hinguckt gibt's

**[16:06]** Missverständnisse andererseits wäre es

**[16:08]** aber auch ein bisschen hässlich wenn wir

**[16:10]** dauernd neue Symbole einführen würden

**[16:12]** also ich bin da so ein bisschen dankbar

**[16:13]** den den Giganten auf den auf deren

**[16:16]** arbeiten wir quasi aufbauen dass sie da

**[16:18]** nicht so ganz komplexe Schreibweisen

**[16:20]** entwickelt haben ne sonst hätten wir

**[16:23]** irgendwann zehn verschiedene

**[16:24]** malahlpunkte oder so je nach Kontext das

**[16:26]** wäre auch nicht schön deswegen

**[16:29]** wir schreiben das multiplikativ wie wir

**[16:31]** sagen und wir in irgendeinem Kontext ist

**[16:33]** halt klar was wir damit meinen oft sind

**[16:35]** sowieso auch Zeichen wie ab in unseren

**[16:37]** Beispielen oder richtige zeichenvorräte

**[16:40]** wie jetzt ich aski oder so in

**[16:41]** realweltlichen Beispielen da gibt's dann

**[16:44]** diese Verwirrung auch nicht mehr so

**[16:46]** schnell ja und dann legen wir noch fest

**[16:48]** hoch n0 ist

**[16:49]** Epson das wird definiert deswegen ist

**[16:51]** der Doppelpunkt gleich weil es sinnvoll

**[16:53]** ist also hoch n0 ist immer das was zum

**[16:57]** neutralen Element führt ne dann kann ich

**[16:59]** auch so ein bisschen mit diesen Potenzen

**[17:01]** rechnen ist also einfach eine sinnvolle

**[17:03]** Festlegung deswegen machen wir das ich

**[17:06]** sage immer wir ist dieses mathematische

**[17:08]** wir also man könnte sagen sie und ich

**[17:10]** machen das oder wir als Community oder

**[17:13]** wenn sie ein Buch lesen ist das immer

**[17:14]** sie und der Autor ne oder ich und der

**[17:16]** Leser je nachdem je nach Perspektive

**[17:18]** deswegen legen wir das so fest das ist

**[17:20]** also ein wir was eine andere Bedeutung

**[17:22]** hat als in sonstigen Sprachen und wenn

**[17:25]** Sie sich wundern warum wo steht der

**[17:26]** andere Prof der sagt immer wir das ist

**[17:29]** ein feststehender Begriff kennen Sie

**[17:30]** aber von Mathebücher ne nun erhalten wir

**[17:32]** einen Bruch dann sehen wir die Ableitung

**[17:35]** zum Schluss ne erhalten wir die Null

**[17:37]** oder so das ist damit

**[17:39]** gemeint okay was brauche ich noch damit

**[17:42]** ich mich gut ausdrücken kann damit ich

**[17:44]** irgendwas mal festlegen kann vergleichen

**[17:46]** kann Aussagen treffen kann ich muss oft

**[17:49]** Elemente zählen wörter

**[17:51]** zählen das nennt man die Mächtigkeit

**[17:54]** einer Menge ne also wir machen das in

**[17:56]** der Regel für Sprachen aber definiert

**[17:58]** wird das allgemein für Mengen für

**[18:00]** beliebige Mengen und diese Mächtigkeit

**[18:03]** schreibt man mit betragstrichen ne das

**[18:05]** sind diese senkrechtten Striche wir

**[18:07]** sprechen aber in der Regel nicht Betrag

**[18:09]** m also kann man mal machen nach Kontext

**[18:11]** aber um Verwirrungen zu vermeiden

**[18:13]** gesprochen wird es als die Mächtigkeit

**[18:15]** von m und das ist einfach die Anzahl der

**[18:18]** Elemente

**[18:20]** also hier GT z.B für das Alphabet m ne

**[18:24]** wenn ich das so auffasse oder als

**[18:25]** irgendeine Menge auffasse ist die

**[18:27]** mächtig

**[18:29]** 2 es enthält die Null es enthält die ein

**[18:32]** eine Menge kann leer sein dann ist die

**[18:34]** Mächtigkeit ull für die lehremenge gibt

**[18:37]** auch dieses Symbol ne diese

**[18:38]** durchgestrichene Null war auf der Folie

**[18:40]** vorher habe ich nicht erwähnt aber ja

**[18:41]** viele nicken das kennen sie wirklich

**[18:43]** noch aus der Schule okay das gleiche

**[18:46]** mache ich für Wörter also z.B dieses

**[18:51]** Wort 101 qur ich muss gar nicht

**[18:55]** unbedingt diese Klammern schreiben um

**[18:57]** direkt zu sagen

**[18:58]** auch das hier hat eine Länge und dies in

**[19:01]** dem Fall

**[19:02]** sechs aber wir sind hier in der Sprache

**[19:06]** ne wer später reingekommen ist oder so

**[19:08]** das ist im Moment keine Mathematik im im

**[19:10]** numerischen Sinne ne also keine Algebra

**[19:13]** oder so also jedenfalls keine auf Zahlen

**[19:16]** bezogen Algebra sondern wir sprechen

**[19:18]** jetzt hier wirklich von Elementen und

**[19:20]** Wörtern na ja wenn ich sowas festgelegt

**[19:23]** habe dann habe ich so einfache

**[19:25]** mathematische Aussagen die ich folgern

**[19:27]** kann sowas nennt man auch ein lämer an

**[19:29]** der Mathematik also was sehr wichtiges

**[19:32]** bombastisches ist dann oft so ein Satz

**[19:34]** ne den man oft anwendet sowie Pythagoras

**[19:36]** oder so

**[19:37]** und kleinere Erkenntnisse ne die

**[19:41]** vielleicht hinführen zu größeren nennen

**[19:43]** Mathematiker innen oft Lemmer oder Kur

**[19:47]** Lem und das ist hier so ein Lemmer sie

**[19:51]** erhalten auch ein Skript oder haben

**[19:52]** schon erhalten das ist auf mudel

**[19:54]** abrufbar falls mudel mal funktioniert ne

**[19:56]** also dae ich das Schicksal e

**[19:58]** rausgefordert ne ich hatte ja in der

**[19:59]** ersten Vorlesung unser Mel gelobt und

**[20:01]** über das Kultusministerium NRW so ein

**[20:04]** bisschen

**[20:05]** geranted und direkt ne tempting fate ist

**[20:08]** so ein Effekt ne direkt danach ist unser

**[20:10]** Mel ausgefallen und bis heute ne also

**[20:13]** kam jetzt heute schon wieder eine Mail

**[20:14]** es gibt wieder Probleme also die kämpfen

**[20:16]** gerade wohl mit dem Provider ich weiß

**[20:18]** nicht genau was der Sache ist mir ist es

**[20:20]** insgesamt ein wenig peinlich muss ich

**[20:22]** sagen dass unsere Hochschule das so

**[20:24]** schleppend hinbekommt aber wie gesagt

**[20:26]** ist ein externer Dienstleister gut ung

**[20:28]** kann man nicht delegieren ne im Zweifel

**[20:30]** muss man irgendwann dem Dienstleister

**[20:31]** kündigen aber das fällt natürlich so

**[20:33]** eine Organisation schwer ne deswegen ich

**[20:35]** sage aber mal im Namen der Hochschule

**[20:36]** sorry das mudel nicht immer geht da

**[20:38]** gibt's eine Meldung

**[20:43]** ja die wird 20 Minuten verfügbar sein

**[20:46]** wir gehen mal davon aus Mel funktioniert

**[20:48]** wenn nicht müssen wir da irgendwie

**[20:51]** spontan

**[20:53]** vorgehen oder glaub sogar etwas länger

**[20:56]** noch jetzt aber in die größenord ist es

**[20:58]** 20 25 Minuten genau wo Sie es gerade

**[21:02]** ansprechen also heute um 12 Uhr ist

**[21:04]** diese e exam Übung ne und die sowieso

**[21:07]** zeitlich begrenzt also wir hat auch

**[21:08]** schon die Frage dann komme ich

**[21:10]** vielleicht zu spät zur Übung wenn ich da

**[21:11]** stundenlang da nee nee können sie nicht

**[21:13]** stundenlang läuft sogar ein Timer es ist

**[21:15]** so gedacht dass sie das vielleicht in 5

**[21:17]** bis 10 Minuten schaffen wir geben in 15

**[21:19]** Minuten dass sie ne nicht hektisch

**[21:21]** werden oder so und danach gehen Sie

**[21:24]** einfach ganz normal in die Übung ne das

**[21:26]** ist sozusagen nur ein kleines gimik um

**[21:28]** mal sein Stoff zu üben Feedback zu

**[21:30]** erhalten und als als Belohnung eben so

**[21:33]** ein halben oder sogar ein ganzen

**[21:34]** Sonderpunkt je nachdem wie viel so

**[21:36]** richtig haben wenn sie die nicht kriegen

**[21:38]** die Sonderpunkte nicht aufregen nicht

**[21:40]** nicht traurig sein sie können das über

**[21:42]** Übungen alles nachholen ne ist wirklich

**[21:45]** nur W man sagen so so ein Bonbon also an

**[21:49]** ein Anreiz ne aber ist nicht so

**[21:51]** entscheidend dass sie damit dann die

**[21:52]** Klausur bestehen oder

**[21:54]** so okay das dazu die Länge des lehren

**[21:58]** Worts ist

**[21:59]** null das ist so ein ein also ein aus

**[22:02]** eine Aussage aus diesem lämer auf das

**[22:04]** ich gerade hingeführt habe was soll es

**[22:06]** auch sonst sein ne und wenn ich zwei

**[22:09]** Wörter zusammensetze die jeweils eine

**[22:11]** Länge haben dann hat das

**[22:13]** zusammengesetzte Wort also

**[22:15]** zusammengesetzt ist jetzt

**[22:17]** Multiplikation gemeint das

**[22:18]** hintereinanders Schreiben also auch

**[22:19]** Konkatenation genannt hat das Wort

**[22:22]** natürlich die Gesamtlänge also ist die

**[22:23]** Summe der beiden

**[22:25]** einzellängen das versteht man auch

**[22:27]** sofort und naer wenn ich das die Potenz

**[22:29]** erhebe habe ich natürlich immer wieder

**[22:30]** dieselbe Länge also in meinem Beispiel

**[22:33]** mit jeder weiteren Potenz erhöht sich

**[22:37]** das hier um 3 ne und dann 9 12 15 und so

**[22:41]** weiter und irgendwas hoch Null ist

**[22:44]** Epsilon deswegen die Länge

**[22:46]** Null okay ich glaube das war noch nicht

**[22:48]** so schwierig sie musssten elich nur so

**[22:50]** ein paar Schreibweisen lernen es gab

**[22:52]** noch nicht so viel zu verstehen das wird

**[22:54]** sich gleich noch ändern dann kommen

**[22:55]** wirklich mal komplexere Aussagen aber

**[22:58]** erstmal ne also sie merken das das ist

**[23:01]** erstmal so soch ein gemächliches Tempo

**[23:03]** man hat eher das Gefühl so wie beim

**[23:05]** Vokabel lnen wie heißt das noch mal ne

**[23:07]** ähnlich beim nächsten aber da merken sie

**[23:09]** ist vielleicht die Symbolik schon für

**[23:10]** manche ein bisschen

**[23:12]** aufregender das nennen wir dann ein

**[23:15]** sprachprodukt also das was ich mit

**[23:18]** einzelnen Wörtern machen kann dass ich

**[23:21]** die multiplizieren kann also

**[23:22]** hintereinander schreiben kann kann ich

**[23:24]** auch mit ganzen Sprachen und ist dass

**[23:28]** ich das für alle Kombinationen eben

**[23:30]** mache und dann eine Vereinigungsmenge

**[23:31]** Bilde wo die alle drin sind also die

**[23:33]** alle in eine neue Menge reinue ich ma

**[23:36]** hier noch mal ein Beispiel jetzt ne ich

**[23:38]** mal was mit

**[23:39]** Buchstaben ich mal so eine Schablone für

**[23:41]** mengenklammern oder so ne

**[23:44]** mal ab und

**[23:48]** AA AA

**[23:51]** genau fast schön das kann ich

**[23:53]** multiplizieren mit ein anderen

**[23:56]** Sprache wird schon wieder besser

**[23:59]** wie den malpunkt kann ich weglassen aber

**[24:01]** jetzt

**[24:02]** möchte ich auch betonen und dann macht

**[24:04]** man ihn ganz gerne ich h den kann man

**[24:06]** sehen weil h sind natürlich andere

**[24:07]** Flecken auf so einer so ein Whiteboard

**[24:09]** al hier soll mpunkt dazwischen sein und

**[24:13]** jetzt nehmen wir hier noch mal C und

**[24:17]** CB die sorry immer wenn ich da hingee

**[24:21]** geht's

**[24:25]** Weg so

**[24:28]** und sie sehen die Definition oben auf

**[24:29]** der Folie ich muss jetzt also paarweise

**[24:32]** alle Wörter bilden ne wo der erste Teil

**[24:35]** aus der Linken und der zweite Teil aus

**[24:37]** der rechten Menge kommt ne dieses

**[24:40]** größerzeichen mit der Spitze nach oben

**[24:42]** ich nen das jetzt mal so für die die es

**[24:44]** gar nicht kennen das ist mathematische

**[24:45]** und ne also es muss gelten X ist aus a y

**[24:48]** aus B ne und dann kann ich XY schreiben

**[24:52]** also das Produkt aus X und Y das wird

**[24:55]** hier definiert al intensionale

**[24:56]** Definition

**[24:58]** und es wird noch festgelegt hoch n0 ist

**[25:00]** das leere Wort und so so was ist das

**[25:02]** jetzt also muss ich A B und C

**[25:05]** multiplizieren das ist dann

**[25:07]** ABC ab und CB ab

**[25:12]** CB habe ich aa und

**[25:15]** C und als viertes und letztes Element

**[25:22]** aacb so schreibe ich das aber nicht hin

**[25:24]** das war erstm meine Überlegung das ganze

**[25:26]** ist eine Menge das heiß ich brauch

**[25:28]** wieder hübsche mengenklammern so gut man

**[25:30]** es kann komm und eine geschlossene

**[25:33]** mengenklammer so ich mach noch mal doch

**[25:35]** eins leiser wenn es irgendwann zu leise

**[25:39]** ist dadurch ich nur eine

**[25:41]** Einheit sagen Sie es mir dann dre ich

**[25:44]** noch mal zurück genau also zwei zwei

**[25:48]** elementige Mengen habe ich multipliziert

**[25:49]** das nennt man mengenprodukt oder

**[25:51]** sprachprodukt weil wir machen das

**[25:53]** eentlich nur mit Sprachen dieses

**[25:55]** sprachprodukt ergibt dann eine

**[25:58]** vierelementige Menge mit diesen vier

**[26:00]** Wörtern die sind jetzt alle so ein

**[26:02]** bisschen länger als am Anfang ne weil

**[26:04]** ich da immer eine linke und eine rechte

**[26:05]** Hälfte habe hier könnte aber auch ein

**[26:07]** Epson drin sein dann wird sich ein Wort

**[26:09]** einfach übertragen weil irgendwas mal

**[26:11]** EPS bleibt irgendwas ne das hat mir

**[26:14]** schon kennengelernt okay so kann ich

**[26:17]** zwei Sprachen multiplizieren eine

**[26:19]** Anwendung ist z.B Präfix Postfix z. kann

**[26:22]** ich dieses Kilo mega giga oder bei

**[26:25]** zweier Potenzen ne Kibi mebi gibi oder

**[26:27]** so könn ich multiplizieren mit den

**[26:29]** anderen si Einheiten so wie Joule oder

**[26:33]** Gramm oder Kilogramm oder so Kilogramm

**[26:36]** schlechtes Beispiel steck Kilo schon

**[26:38]** drin Sie wissen was ich meine Joule oder

**[26:39]** Watt oder andere ne und dann hätte ich

**[26:42]** dann die zusammengesetzten Wörter das

**[26:43]** könnte ich z.B so formalisieren ist da

**[26:46]** jetzt vielleicht nicht ganz so praktisch

**[26:48]** weil es insgesamt überschaubar ist die

**[26:50]** Anwendung aber das sie nur merken wo man

**[26:52]** das anwenden

**[26:54]** könnte gut und wenn ich Mengen

**[26:56]** multiplizieren kann kann ich sie auch

**[26:58]** potenzieren das sehen Sie ich kann

**[27:01]** einfach immer von links ich definiere es

**[27:03]** einfach hier als von links gäbe es hier

**[27:05]** dasselbe wie von rechts weil es ja

**[27:06]** dieselbe Menge ist aber definiert

**[27:09]** einfach von links wieder dasselbe a dran

**[27:11]** multiplizieren ne also von kann ich ja

**[27:13]** zweimal dieselbe Menge miteinander

**[27:15]** multiplizieren oder sogar dreimal

**[27:16]** viermal und das kann ich auch schreiben

**[27:18]** als Menge zum Quadrat Menge zum hoch 3

**[27:22]** Menge hoch 4 ne und das ist dann eben

**[27:24]** mengenprodukt mengenpotenz oder eben

**[27:27]** eine sprach ptenz wie gesagt wir wenden

**[27:29]** es fast nur auf Sprachen an deswegen der

**[27:32]** Begriff hier na ja und jetzt kommt was

**[27:35]** das glaube ich ist der Moment wo einige

**[27:36]** sagen das sieht aber irgendwie

**[27:38]** kompliziert aus andere vielleicht auch

**[27:40]** gerade die so mit Matte und Informatik

**[27:42]** Leistungskurs sind gerade schon

**[27:43]** eingeschlafen weil du sag hab schon Z

**[27:45]** Klasse alles gewusst oder so da gibt's

**[27:47]** jetzt hier gewisse Leistungsunterschiede

**[27:48]** aber die nivelieren wir jetzt einfach

**[27:50]** jetzt wissen es alle jetzt kann ich auch

**[27:53]** sagen a stern geschrieben a hoch Stern

**[27:56]** also dieser Stern ist

**[27:58]** eben superscript also hat eine etwas

**[28:00]** größere Höhe wird definiert als die

**[28:02]** Vereinigung aller a hoch n ne man kann

**[28:06]** sowas schreiben das kennen ihr

**[28:07]** vielleicht von diesem großen Sigma ne wo

**[28:09]** ich eine große Summe schreiben kann und

**[28:11]** das kann ich im Prinzip mit jedem Symbol

**[28:13]** machen mit dem ich ansonsten zwei Werte

**[28:16]** miteinander verknüpfe hier ist es die

**[28:18]** Vereinigung ich vereinige also ne sehen

**[28:22]** das hier es geht bei ull los ich

**[28:23]** vereinige a hoch 0 a hoch 1 A hoch 2 und

**[28:27]** das mache ich unendlich oft das der

**[28:30]** Moment wo man so diesen kalten Hauch des

**[28:32]** Unendlichen spürt ne das ist so das was

**[28:34]** Mathematik manchmal schwierig macht

**[28:36]** dafür aber auch leistungsfähig macht ne

**[28:39]** also da ist alles drin alle Potenzen die

**[28:42]** ich von so einer Sprache machen kann

**[28:44]** werden in eine Menge

**[28:46]** reingeworfen da auch null definiert ist

**[28:48]** als die einelementige Menge die nur

**[28:50]** Epson enthält die ich manchmal nicht

**[28:52]** drin haben möchte jetzt wissen sie noch

**[28:55]** nicht warum weil die Anwendung noch

**[28:56]** nicht kennen aber glauben Sie es mir

**[28:57]** manchmal Mö mal die rauslassen deswegen

**[28:59]** definieren wir auch a hoch Plus oder A+

**[29:02]** dann genannt da sind im Prinzip auch

**[29:04]** alle drin außer a hoch 0 so können wir

**[29:06]** dieses EPS da raushalten das ist jetzt

**[29:09]** hier n so eine kleine Ergänzung aber sie

**[29:11]** kennen so auch Analogien z.B macht man

**[29:14]** das manchmal bei den natürlichen Zahlen

**[29:15]** dann schreibt man n plus dann ist die

**[29:17]** Null draußen das sind also typische

**[29:21]** Schreibweisen okay das man erstmal

**[29:25]** Mengen die wir zu Sprachen eben also

**[29:28]** sagen Mengen haben wir erstmal geklärt

**[29:29]** und dann sprachen bestimmter bestimmte

**[29:32]** Art von Mengen eben

**[29:33]** die brauchen wir in der Informatik

**[29:35]** insbesondere in der theoretischen

**[29:37]** Informatik oder bei der Spezifikation

**[29:39]** von technischen Dingen das andere was

**[29:42]** wir noch brauchen sind sogenannte Tupel

**[29:46]** das entspricht dem was sie dann beim

**[29:47]** Programmieren z.B als Array kennenlernen

**[29:50]** ne bei dem Array kann es ja durchaus

**[29:52]** vorkommen dass Werte sich wiederholen

**[29:55]** ähnlich wie auch bei bei Strings ne und

**[29:57]** da macht das schon Unterschied ne ob sie

**[29:58]** ABC oder CBA schreiben ähnlich auch bei

**[30:02]** bei Arrays in der Mathematik ne also die

**[30:04]** gab's ja schon vor es Computer od diesen

**[30:07]** Begriff Array gab nennen wir das ein

**[30:09]** Tupel und sprechen allgemein von

**[30:13]** ntupeln also das sind jetzt keine

**[30:16]** Elemente wir sprechen da eher von

**[30:17]** Objekten damit man das auch von von

**[30:19]** Mengen sauber trennt und dann sagen wir

**[30:22]** so ein Objekt oder mehrere Objekte

**[30:24]** können wir zusammenfassen wir schreiben

**[30:25]** runde Klammern keine mengenklammern und

**[30:28]** hier auch Kommas dazwischen und dann

**[30:30]** können wir nelemente zu einem n

**[30:32]** Entschuldigung noch gesagt nobjekte zu

**[30:34]** einem nupel zusammenfassen häufig hat

**[30:37]** man zweiupel die nennen wir auch Paare

**[30:39]** oder

**[30:40]** dreiupel für Koordinaten ne sind d

**[30:43]** Tripel also spezielle Namen die da

**[30:46]** drüber hätten wahrscheinlich auch noch

**[30:47]** solche konstruierten Namen oder

**[30:49]** vielleicht nennt jemand auch ein sie

**[30:51]** Tupel irgendwie septimppel oder so aber

**[30:53]** das spielt keine praktische Bedeutung

**[30:55]** dann sagen wir einfach sie Tupel oder

**[30:57]** fünft Tupel oder so dann ist immer klar

**[31:00]** was gemeint ist und wir können auch

**[31:02]** zweitupel und dreitupel sagen wenn i

**[31:04]** gerade mal nicht einfäll dass das auch

**[31:05]** paar genannt wird ja genau und das wird

**[31:09]** wie gesagt unterschieden sie sehen es ja

**[31:10]** als Beispiel dass das Tupel 12 ist

**[31:13]** ungleich dem Tupel 21 ne weil wir so

**[31:18]** festlegen also was ganz anderes als eine

**[31:21]** Menge da wär es gleich aber sie

**[31:22]** verstehen sofort na ja klar es gibt

**[31:24]** natürlich Anwendung wo das eine Rolle

**[31:25]** spielt ich kann mal eine wichtige zeigen

**[31:28]** auch so als damit wir mal kurz nicht so

**[31:31]** viel auf mathematische Symbole gucken

**[31:33]** das mal kurz

**[31:34]** einbregen habe ich hier vorbereitet im

**[31:37]** Browser wenn das jetzt klappt und wir

**[31:39]** jetzt Internet

**[31:40]** haben das ist hier so eine Sache ich

**[31:43]** habe hier mal Google Maps geöffnet mit

**[31:45]** unserem derzeitigen Standort sehen Sie

**[31:48]** hier ke blindwort und irgendwo er zeigt

**[31:51]** irgendwie die Hochschule rein Wahl an

**[31:52]** wenn ich Koordinaten eingebe immer nur

**[31:54]** Kaufland

**[31:56]** und sppalast und so na ja die wichtigen

**[31:58]** Gebäude hier so auf dem Gelände ne und

**[32:01]** ich hoffe Sie können die URL halbwegs

**[32:03]** sehen ich kann das jetzt leider nicht

**[32:04]** vergrößer jenfalls nicht die ulzeile und

**[32:07]** da sehen sie jetzt hier ein paar ein

**[32:09]** koordinatenpaar eventuell auch so ein

**[32:11]** Trippel ich weiß nicht ganz genau was

**[32:13]** mit 17z gemeint ist wir lassen es mal

**[32:15]** offen aber das wichtige bei Koordinaten

**[32:18]** wissen Sie ja das ist Länge und Breite

**[32:21]** es ist die Erde nicht rund ne deswegen

**[32:22]** ist etwas komplizierter entschuldig die

**[32:25]** Erde ist rund so die Erde ist kein ein

**[32:27]** Quadrat wollte ich sagen die Oberfläche

**[32:29]** also sie ist nicht flach sondern eben

**[32:31]** rund und auch noch eine Kugel oder wen

**[32:33]** wir genau gucken so eine Mischung aus

**[32:35]** Kugel und Kartoffel aber das ist jetzt

**[32:38]** so Kleinigkeiten ne gibt so Erhöhungen

**[32:40]** also genannt Berge die machen jetzt

**[32:42]** diese perfekte Kugelform so ein bisschen

**[32:44]** kaputt ne aber so im Wesentlichen ist es

**[32:46]** eine Kugel und da geben wir Koordinaten

**[32:49]** an in X und Y und meinen damit also wenn

**[32:51]** die jetzt positiv sind wie weit bin ich

**[32:54]** östlich von greenage ne also das ist da

**[32:58]** in London ne diese künstliche der

**[33:00]** künstliche erste der nullte Längengrad

**[33:03]** ja Längengrad wenn ich irgendwann mal

**[33:05]** Breite und Länge vertausche können Sie

**[33:06]** mich gerne korrigieren so beim Sprechen

**[33:08]** und Denken da ist also der nullte

**[33:10]** Längengrad hat man mal festgelegt ne

**[33:12]** ansonsten ist es natürlich weil die Erde

**[33:14]** wissen sie dreht sich ne der Äquator

**[33:16]** dreht sich am schnellsten die die Pole

**[33:17]** am wenigsten da geht die Achse durch

**[33:19]** also die geographischen Pole ne und dann

**[33:22]** kann ich den Äquator na da wo ich die

**[33:24]** Erde dreht als den nullten breiten Grad

**[33:27]** definieren das ist also Natur gegeben

**[33:29]** das andere ist künstlich ne irgendwo

**[33:31]** sagt man ich brauch mal eine wichtige

**[33:33]** Stadt wo das beginnt und zu der Zeit als

**[33:35]** man festgelegt hat war England wichtig

**[33:38]** heute natürlich auch noch und ja

**[33:40]** deswegen sagen wir wenn wir so

**[33:42]** Koordinaten angeben also gerade in

**[33:43]** unserer Region wie weit sind wir von

**[33:45]** England Weg ne also halb rum um die Erde

**[33:47]** wä 180° und da sehen Sie wir sind

**[33:50]** relativ nah an England also global

**[33:52]** betrachtet Europa ist gar nicht so groß

**[33:54]** ne äh deswegen sind das nur auswendig

**[33:58]** weiß ich aber nicht muss jetzt

**[33:59]** ablesen ca

**[34:02]** 6inhb ne Grad sind wir also von England

**[34:05]** entfernt und das andere gibt an wie weit

**[34:08]** wir wenn es positiv ist nördlich vom

**[34:10]** Äquator sind da Wissen der ist ziemlich

**[34:12]** weit weg der Äquator ne da wo es so

**[34:14]** super warm ist und bei uns ist ja eher

**[34:15]** so kalt und das S dann über 50° ne also

**[34:20]** wir sind sozusagen ein sehr nördliches

**[34:22]** Land was nah an England ist wenn man das

**[34:25]** ganz grob mal interpr Tieren ne und da

**[34:28]** spielt das eben eine Rolle ne jetzt

**[34:30]** können sich vorstellen dass ich in 5

**[34:32]** Jahren oder so gibt ja spätestens die

**[34:34]** flugtaxis gehen Sie jetzt übermüde rein

**[34:36]** und geben einfach die Koordinaten von

**[34:37]** der Mensa ein ne oder hier vom audimx

**[34:40]** und landen auf dem Dach ne also ich weiß

**[34:41]** nicht ob es in 5 Jahren oder 50 Jahren

**[34:43]** der Fall sein wird aber irgendwann bin

**[34:45]** ich davon überzeugt landen die

**[34:46]** Studierenden hier mit flugtaxi auf dem

**[34:48]** Dach der letzte Wirtschaftsminister hat

**[34:50]** das im Prinzip auch versprochen und dann

**[34:53]** geben sie Koordinaten ein und wenn sie

**[34:55]** dann nicht aufgepasst haben bei mir oder

**[34:57]** in der Mathevorlesung oder wo immer das

**[35:00]** war und verwechseln X und Y dann sind

**[35:04]** sie natürlich ganz woanders ich ma das

**[35:06]** mal jetzt künstlich hoffe das klappt

**[35:07]** jetzt mit Copy und Paste ich nehme mal

**[35:09]** die zweite

**[35:12]** Koordinate lösch die hier raus ich sehe

**[35:15]** das hier etwas schlecht aber es geht

**[35:16]** gerade noch macht dir zur ersten

**[35:19]** ne W landen wir dann hat jemand so eine

**[35:22]** Idee sie können jetzt ruhig mal raten

**[35:24]** und sich völlig vertun also jetzt sind

**[35:26]** wir sagen ner am Äquator und weiter weg

**[35:28]** von greenage wo sind wir dann

**[35:30]** ungefähr Australien na nicht ganz aber

**[35:33]** ist gut dass sie mal offen raten

**[35:35]** Schottland nee das war eine falsche

**[35:39]** Richtung ja es geht so in diese Richtung

**[35:41]** genau aber es man hat so schlecht so ein

**[35:43]** Gefühl ne wie weit man da jetzt nach

**[35:45]** Osten geht ne das

**[35:47]** ist schwierig

**[35:49]** nein meine ganze schöne Vorführung ach

**[35:52]** das gibt's do

**[35:53]** nicht das geht bestimmt noch Moment ich

**[35:56]** muss glaub ich nur das WLAN hier einmal

**[35:57]** aktivieren Sekunde habe mich so drauf

**[36:00]** gefreut auf das kleine Ratespiel ich

**[36:03]** muss jetzt nur mal kurz mein Maus

**[36:08]** finden so gleich habe

**[36:11]** ich's Mail wan verfügbar hört sich schon

**[36:15]** mal gut an ja Aktion erforderlich

**[36:18]** verbinden dann geht's so

**[36:20]** gleich ja hier ist eine unsinnige

**[36:22]** Sicherheitsanforderung sage ich mal so

**[36:25]** jetzt bitte bitte bitte bitte noch mal

**[36:28]** reload ja zweiten Versuch also ich bin

**[36:31]** nicht in Indien sondern ich bin ins

**[36:32]** Wasser

**[36:33]** gefallen jetzt können Sie mal

**[36:35]** nachjustieren aber jetzt nicht einfach

**[36:37]** googelen und gucken das ist ja total

**[36:38]** lame raten Sie ruhig mal man darf sich

**[36:41]** mal vertun ich mag auch solche Beispiele

**[36:43]** wo man sich stark verschätzt da bleibt

**[36:46]** das Gute in Erinnerung welchem Wasser

**[36:48]** bin

**[36:50]** ich was sagten sie Pazifik irgendwo hört

**[36:53]** ich ich Bodensee das wä Sch nee ich bin

**[36:57]** noch etwas näher am Äquator ne ja sagen

**[37:00]** wir mal irgendwo zwischen Pazifik und

**[37:01]** Bodensee wir zomen mal raus das merken

**[37:03]** Sie auch wie weit ich von der Küste weg

**[37:05]** bin einmal gezoomt ne eben war das so

**[37:07]** halbkamp blindfort so die Größenordnung

**[37:10]** zweimal gezoomt ich sag das mal weil

**[37:12]** sehen ja nicht wie ich die Maus klicke

**[37:14]** touchbad jetzt habe ich schon viermal

**[37:16]** gezoomt Spannung sehe ich Indien so

**[37:20]** ähnlich wie Columbus ne der ist auch

**[37:21]** nach Indien und am Ende ja Silicon

**[37:24]** Valley entdeckt ne nicht ganz aber

**[37:26]** Schritte dazwischen aber die andere

**[37:28]** Küste

**[37:29]** erstmal weiß gar nicht wo ist der

**[37:31]** angelandet in Kuba oder so der Columbus

**[37:34]** sor dass ich sowas mal wieder nicht weiß

**[37:36]** wo ich schon erwähne jetzt haben wir

**[37:37]** Land gesehen Land in Sicht und wer

**[37:40]** erkennt es man kennt nicht alle Orte an

**[37:43]** fremden in fremden Kontinenten oder so

**[37:47]** klingt so ein bisschen afrikanisch

**[37:50]** arabisch oder so ja ich löse es auf das

**[37:52]** ist Horn von Afrika ich gehe mal noch

**[37:54]** weiter raus und dann sieht man das auch

**[37:55]** besser genau also Somalia

**[37:58]** Äthiopien das ist so die Region

**[38:02]** das heißt wenn sie sich verchippen und

**[38:03]** wollen jetzt hier so schläfrig auf dem

**[38:05]** audimx Landen später mit ihrem flugtaxi

**[38:07]** und verwechseln X und Y landen sie

**[38:10]** östlich von Somalia ne also wäre gut

**[38:12]** wenn sie vorher Aufwachen oder so wer

**[38:14]** weiß wie schnell diese flugtaxis sind z

**[38:17]** ein bisschen gefährlich weil es

**[38:18]** tatsächlich eine der wenigen Gegenden

**[38:20]** auf der Erde wo es Piraten gibt

**[38:22]** ostsalischen Küste das heißt dann wäre

**[38:25]** ihr flugtaxi wahrscheinlich auch schnell

**[38:26]** Weg ne umgekehrt können sich vorstellen

**[38:29]** was passiert wenn ein amerikanischer

**[38:30]** Militärpilot ein Piratenschiff versenken

**[38:32]** will und verwechselt X und Y ne dann

**[38:35]** zerstört das audim Max in blindft ne

**[38:38]** also das wä noch etwas ärgerlicher für

**[38:40]** uns ne mehr kaputt als ein flugtaxi

**[38:44]** genau also äh X und Y mets wirklich also

**[38:48]** nicht vertauschen

**[38:49]** äh das ist eben der Unterschied von von

**[38:51]** Mengen und schupeln

**[38:54]** ne aber genau also jetzt nicht zu

**[38:57]** vergleichen mit dem Punkt auf der

**[38:58]** anderen Seite der Erde deswegen kam

**[39:00]** wahrscheinlich jemand auf Australien

**[39:01]** oder Nähe Neuseeland das ist das wenn

**[39:03]** Sie hier nach unten bohren würden

**[39:04]** senkrecht ne dann kommt man glaube ich

**[39:06]** bei oder in Neuseeland raus genau weiß

**[39:09]** ich es auch nicht habe es mal zu Hause

**[39:10]** gemacht also berechnet aber noch nicht

**[39:12]** für

**[39:13]** kin so okay das war wie gesagt nur ein

**[39:17]** kleines Zwischenspiel dass Sie sich das

**[39:19]** einmal einpräken Koordinaten wie gesagt

**[39:22]** sind eine wesentliche Anwendung dieses

**[39:25]** äh systems ne genau wenn ich jetzt

**[39:28]** solche Paare bilden will dann ist das ja

**[39:30]** auch sowas ähnliches wie ein Produkt ne

**[39:32]** ich habe meine Werte für X für Y oder

**[39:34]** wenn ich 3 habe für z also die muss ich

**[39:37]** nicht x y z nennen aber das wäre bei

**[39:39]** Koordinaten eine übliche Bezeichnung

**[39:41]** dann nennen wir dies das kartesische

**[39:44]** Produkt und da schreibt man ausnsweise

**[39:46]** mal so ein Kreuz ne weil irgendwann hat

**[39:47]** man doch ein bisschen viele

**[39:49]** produktschreibweisen und da man das

**[39:51]** manchmal gemischt braucht hat man sich

**[39:53]** hier mal herabgelassen und gesagt okay

**[39:55]** wir nehmen doch mal ein anderes Symbol

**[39:57]** da brauchen wir nicht diesen Kontext

**[39:58]** immer so ganz genau angeben und so kann

**[40:00]** ich eben schreiben für zwei Mengen ist a

**[40:02]** Kreuz B sagen aber auch a mal B oder

**[40:05]** wenn wir die Zeit haben sagen wir das

**[40:07]** karesische Produkt von A und B ne ist

**[40:12]** auch eine Menge und zwar alle Tupel

**[40:14]** klein a klein B für die gilt na a ist

**[40:17]** aus A und B ist aus B irgendwie logisch

**[40:19]** also ist ein Produkt sozusagen aus den

**[40:22]** Objekten die auf dem linken auf der

**[40:24]** linken Seite des Tupels kommen und auf

**[40:25]** der rechten Seite kommen die nenme wie

**[40:27]** gesagt zweitupel oder Paare ich kann das

**[40:30]** Spiel wiederholen mit D mit vier dann

**[40:32]** habe ich Tripel oder im dreitupel vier

**[40:34]** Tupel fünftupel und dafür nehmen wir das

**[40:37]** große Pi ist auch als produktzeichen

**[40:39]** hier genutzt ne da können wir also

**[40:41]** schreiben i= 1 bis n

**[40:44]** ai und das ist dann A1 Kreuz A2 Kreuz

**[40:47]** und so weiter bis Kreuz

**[40:50]** an wer jetzt direkt fragt gibt's auch

**[40:52]** sowas wie Null Tupel also nichts drin

**[40:55]** oder so oder ein

**[40:56]** tatsächlich weil das beginnt hier bei

**[40:58]** ein erstmal gute

**[41:02]** Frage ja also nullupel der Mathematik

**[41:05]** auf jeden Fall ich w Moment keine

**[41:07]** informatische Anwendung dafür aber who

**[41:10]** knows warum nicht aber man kann das

**[41:12]** machen wirklich nur Klammer auf Klammer

**[41:14]** zu da hat man null Tupel da ist nie was

**[41:16]** drin oder einupel ist dann irgendein

**[41:19]** Objekt einfach mit Klammern drum das

**[41:20]** wird man eher schon mal verwenden also

**[41:22]** sie kennen sicherlich auch er wie

**[41:25]** ziemlich spsam belegt sind ne aber

**[41:28]** ansonsten Anwendung natürlich Tupel mit

**[41:31]** n größer 1 wo es dann interessant wird

**[41:35]** diese extremen ausnahmen sind jetzt auch

**[41:37]** nicht nur solche solche Freak Diskussion

**[41:39]** für Algorithmen für Definition ist oft

**[41:41]** schon wichtig dass man sagt Algorithmus

**[41:43]** beginnt mit einer leeren Menge und tut

**[41:45]** da nach und nach was

**[41:46]** rein dann ist es schon gut dass ich

**[41:49]** sowas hab wie eine leere Menge sonst

**[41:50]** könn ich das gar nicht so leicht

**[41:52]** beschreiben auch wenn die ansonsten

**[41:54]** etwas langweilig ist so als als

**[41:57]** Menge gut wie gesagt das kartesische

**[42:00]** Produkt wieso heißt es eigentlich so wie

**[42:02]** gut ist denn ihre

**[42:03]** mathematisch historische

**[42:05]** Allgemeinbildung kartesisch wo kommt das

**[42:08]** her was heißt das bedeutet das irgendwas

**[42:10]** das ist

**[42:12]** irgendwie Region Farbe irgendwas

**[42:16]** lateinisches irg Adjektiv oder

**[42:19]** so merk ich helfe gar nicht ich guck nur

**[42:21]** wer traut sich war das eine Meldung sie

**[42:24]** können ruhig raten

**[42:28]** katago zu tun mit katago ja ne wenn Sie

**[42:31]** noch etwas wenn Sie die Zerstörung

**[42:33]** meinen oder die mutmaßlich immer wieder

**[42:35]** geforderte Zerstörung müssen Sie noch

**[42:37]** einige Jahrhunderte in die Zukunft

**[42:39]** gehen aber war schon gut das mein ist

**[42:43]** historisch paar Jahrhunderte zurück von

**[42:46]** heute ich löse gleich auf ich gucke nur

**[42:49]** ich hab Eindruck einige Wissens aber

**[42:50]** truen sich irgendwie nicht ren dek

**[42:54]** nachdem es es benannt also zu der Zeit

**[42:56]** wurden nam manchmal latinisiert und dann

**[42:58]** sagte man auch Cartesius statt descart

**[43:01]** oder so und

**[43:04]** nachdem ist das benannt ne der also

**[43:06]** glaub als Philosoph ist er vor allem

**[43:08]** bekannt ne so K das nicht so

**[43:10]** Rationalismus ne derjenige ne kogito

**[43:13]** ergosum also alles anzweifeln nur nicht

**[43:15]** die Fähigkeit Zweifeln zu können

**[43:18]** also weg von diesen ne ich suche

**[43:20]** irgendwie Gottes Gedanken in der Physik

**[43:22]** sondern ich überlege einfach wie es ist

**[43:23]** ne er war so ein bisschen

**[43:24]** experimentierfeindlich aber ansonsten

**[43:27]** super großer Fortschritt in der

**[43:29]** Philosophie ne also soweit ich

**[43:31]** beurteilen kann istich jetzt nicht mein

**[43:32]** Fachgebiet aber eben wesentlicher

**[43:35]** Begründer des modernen Rationalismus

**[43:37]** sagt man glaube ich ne und er ist war

**[43:39]** eben auch Mathematiker und NOB ist

**[43:42]** perfect er war auch Jurist hat auch da

**[43:44]** gearbeitet als Mathematiker eben

**[43:47]** spannende Sachen ich habe ihn eher so in

**[43:49]** Richtung so ableiten also sagen wir mal

**[43:51]** so

**[43:52]** analysis aber ja sein Namen verwendet

**[43:55]** hat man eben e für dieses

**[43:56]** Koordinatensystem ne das kartesische

**[43:59]** Koordinatensystem auch genannt oder eben

**[44:00]** das kartesische Produkt was er da genau

**[44:03]** gemacht hat mir nie klar geworden aber

**[44:04]** vielleicht hat man einfach auch

**[44:05]** irgendwas zugedacht weil er so gut war

**[44:07]** und soch MTO eine Sache können wir nach

**[44:09]** ihm benennen ne so wie man dann eine

**[44:11]** Brücke irgendwie nach Willi Brand

**[44:12]** benennt in der Stadt oder so da ist ja

**[44:15]** auch nicht unbedingt Willi Brand drüber

**[44:17]** gelaufen nur zu Ehren gut das waren

**[44:21]** sozusagen die die Begriffe die wir

**[44:23]** brauchen aus der Mathematik die wir

**[44:25]** jetzt nur mal geschärft und äh genau

**[44:27]** festgelegt haben und jetzt wenden wir es

**[44:30]** an in der Informatik und zwar ist das

**[44:33]** Objekt was wir da jetzt definieren der

**[44:35]** sogenannte deterministische endliche

**[44:37]** Automat dea auch abgekürzt wir sagen

**[44:40]** dann oft nur kurz da ne weil wir das

**[44:42]** Wort sehr oft brauchen und äh das ist

**[44:46]** also ein Modell eines sehr simplen

**[44:49]** Computers ich mag es fast nicht

**[44:51]** aussprechen haben sie gerade gemerkt

**[44:52]** weil das Modell eines Computers ist die

**[44:54]** türingmaschine das kommt später aber man

**[44:57]** könnte natürlich auch sich wirklich

**[44:58]** Geräte vorstellen die so ähnlich sind

**[45:00]** wie Computer nur viel simpler die nennt

**[45:02]** man auch oft Automaten deswegen wir auch

**[45:04]** diesen Begriff hier haben historisch

**[45:06]** jedenfalls aber bis heute eben der DEA

**[45:09]** oder deterministic finite Automat DFA

**[45:12]** was habe ich vorher gesagt was anderes

**[45:14]** jedenfalls ich glaube ich war mit diesem

**[45:16]** FDA dieser amerikanischen

**[45:18]** Gesundheitsbehörde ich gerade irgendwie

**[45:19]** die Abkürzung im Kopf deswegen kam ich

**[45:21]** gerade in schwimmen der wird jetzt

**[45:23]** festgelegt der wird jetzt mathema

**[45:26]** festgelegt an der Tafel zeige ich ih ein

**[45:27]** Beispiel und Sie merken das Konzept ist

**[45:29]** super einfach also wirklich nicht nur

**[45:31]** ich beruhig sie natürlich immer gerne

**[45:32]** aber die Definition ist teilweise etwas

**[45:35]** haarig gerade wenn es gleich weitergeht

**[45:37]** mit den erkannten Sprachen merken Sie

**[45:38]** das ne also direkt mal rein was ist es

**[45:41]** es ist ein fünftupel also er besteht

**[45:43]** sozusagen unter der Haube aus fünf

**[45:45]** Komponenten ne eine Menge s ne sehen Sie

**[45:50]** schon das ist eine Menge von Zuständen

**[45:52]** die ist einfach endlich und nicht leer

**[45:54]** mehr wissen wir darüber erstmal nicht

**[45:55]** auch schon mal so eine Vorstellung so

**[45:57]** ein Automat hat ein Zustand und den kann

**[45:59]** er wechseln hat einen anderen Zustand

**[46:01]** kann er vielleicht zurückwechseln hat er

**[46:02]** wieder einen anderen Zustand oder wieder

**[46:04]** den ersten Zustand oder so und hat ein

**[46:07]** Alphabet das nennen wir sigσma also wenn

**[46:10]** es keinen besonderen Grund gibt nennen

**[46:11]** wir Alphabet immer σma also ein Alphabet

**[46:13]** wird immer mit diesem Symbol belegt ne

**[46:16]** das brauch er also der operiert mit

**[46:17]** einem Alphabet und hat einen

**[46:20]** Startzustand das macht ja irgendwie auch

**[46:22]** Sinn das ist einer dieser Zustände

**[46:24]** deswegen Element von damit beginnt er

**[46:27]** wenn wir ih Einschalten sozusagen und er

**[46:29]** macht was muss er ja irgendwo starten

**[46:31]** das wird mit

**[46:32]** festgelegt er hat sogenannte Endzustände

**[46:36]** ne also ein Teil der Zustände sie kennen

**[46:38]** das teilmengensymbol ne groß F ne F für

**[46:41]** finit oder feite ne das sind

**[46:45]** endz entschuldigung ich bin heute

**[46:47]** wirklich mit endlich dauernd final ist

**[46:50]** jetzt hier eher die bessere Auflösung

**[46:52]** der Abkürzung Finale Zustände groß f

**[46:54]** nendzustände also einige Zustände kann

**[46:57]** man sich vorstellen hat am Ende so ein

**[46:58]** grünes Licht ne das sind diese

**[46:59]** Endzustände oder nicht oder ein rotes

**[47:02]** Licht ne dann dann ist es eben kein

**[47:04]** Endzustand ne und jetzt brauchen wir das

**[47:07]** eigentliche arbeiten das nennen wir eine

**[47:10]** überführungsfunktion die ist auch total

**[47:12]** definiert das heißt da gibt's keine

**[47:14]** Stellen die nicht definiert sind so wie

**[47:15]** das so ein Graf 1 durch x der ist z.B in

**[47:18]** Null nicht definiert hier muss es

**[47:20]** erstmal alles definiert sein die heißt

**[47:23]** Delta also was sie da sehen ist so ein

**[47:25]** kleines griechisches D genannt Delta und

**[47:29]** die bildet ab von sreuz Sigma auf Sigma

**[47:33]** entschuldigung das ist kein Sigma sreuz

**[47:35]** Sigma auf s so rum s Kreuz Sigma auf S

**[47:39]** und da nicht erschrecken das sind ja

**[47:41]** einfach Paare wie wir gerade gelernt

**[47:42]** haben also es wird immer eineer

**[47:44]** Kombination von ne einem Zustand und

**[47:48]** einem Zeichen wird ein neues Zeichen

**[47:52]** neuer Zustand zugewiesen und das ist so

**[47:55]** die der Automat ist ein Zustand bekommt

**[47:57]** ein Input ein Zeichen und bewegt sich

**[48:00]** irgendwie gedanklich ne also unseren

**[48:02]** Gedanken irgendwie automatisch oder so

**[48:04]** geht über in ein nächsten Zustand ne das

**[48:07]** ist alles was damit gemeint ist

**[48:10]** ne das kann man auch mal aufzeichnen da

**[48:13]** gibt's sogar eine sehr

**[48:16]** exakte falscher Knopf sehr exakte

**[48:20]** Schreibweise oder Malweise zeichenweise

**[48:23]** ne das heißt manchmal definiert man so

**[48:26]** genau was was gemalte was gezeichnete

**[48:28]** Symbole bedeuten dass es gleichbedeutend

**[48:30]** ist mit einer mathematischen Symbolik

**[48:32]** und das ist hier der

**[48:34]** Fall da kann ich z.B sagen der Zustand

**[48:38]** S0 wir machen immer so ein Kreis drum

**[48:40]** herum für so ein Zustand beim

**[48:43]** Startzustand machen wir so ein

**[48:44]** eingehenden

**[48:46]** Pfeil einfach so ein Beispiel für einen

**[48:48]** solchen endlichen Automaten eingehender

**[48:50]** Pfeil und dann kann ich sagen hier gibt

**[48:54]** vielleicht Zustand S1

**[48:58]** wenn das ein nzustand ist macht man so

**[49:00]** ein doppelten Kreis also wenn Sie mir

**[49:02]** glauben dass ist ein Kreis ist und dann

**[49:06]** kommt man von einem Zustand zum nächsten

**[49:09]** und dann schreibt man dran welches

**[49:11]** Zeichen ne wir machen mal einen

**[49:13]** Automaten der Nullen und Einsen auch

**[49:15]** liest wir können z.B sagen hier kommt

**[49:18]** man mit mit einer ein hin ne und hier

**[49:21]** gibt's ein Zustand S2 der ist kein

**[49:24]** Endzustand

**[49:27]** und dann kommt man mit einer Null hin

**[49:30]** das ist so eine Möglichkeit jetzt sehen

**[49:31]** sie auch warum das Sinn macht die

**[49:33]** Kombination Zustand und Zeichen weiß ich

**[49:36]** jetzt ah wenn ich S0 bin und 1 lese

**[49:38]** Delta von S01 ist S1

**[49:43]** ne gesagt überführungsfunktion Delta die

**[49:46]** nimmt Paare entgegen also S0 und 1 als

**[49:52]** Beispiel das hier in solchen Fällen kann

**[49:55]** man auch die die größeren Klammern

**[49:57]** weglassen aber jetzt einmal formal

**[49:59]** richtig ist gleich

**[50:05]** S1 jetzt haben wir also für ein Input ne

**[50:08]** für einen Wert aus der Definitionsmenge

**[50:11]** der Funktion das mal hingeschrieben ne

**[50:14]** was der Funktionswert ist so könnte man

**[50:16]** Funktion ja auch angeben dass wir

**[50:18]** einfach alle Werte sind ja hier nur

**[50:20]** endlich viele so

**[50:22]** angeben gut das ist wie gesagt erst mal

**[50:26]** noch nicht total definiert wie merken

**[50:27]** also noch da fehlen noch Pfeile im

**[50:29]** Diagramm machen wir dann

**[50:32]** gleich was wir jetzt eben auch sehen wir

**[50:36]** können wenn wir erstmal so eine

**[50:37]** überführungsfunktion haben oft wollen

**[50:39]** wir gar nicht so ganz genau wissen was

**[50:40]** bei einem einzelen Zeichen passiert also

**[50:42]** das müssen wir schon wissen aber uns

**[50:44]** interessiert mehr was bei ganzen Wörtern

**[50:46]** passiert und damit man nicht sowas

**[50:48]** schreiben muss wie Delta von Delta von

**[50:50]** Delta von für jedes Zeichen immer könnte

**[50:52]** man ist aber sehr unglücklich gibt es

**[50:55]** auch eine Vereinfachung deltaasn das

**[50:58]** heißt

**[50:59]** einfach ich kann ganze Wörter damit

**[51:02]** verarbeiten das wird übrigens rekursiv

**[51:04]** definiert dass ich sage wenn ich ein

**[51:06]** ganzes Wort in Delta Stern stecke dann

**[51:08]** nimm einfach den ersten Buchstaben links

**[51:10]** steck den in Delta nimm ih vom Wort weg

**[51:14]** und den Rest wieder zu deltaasern wir

**[51:17]** knapsen also das erste Zeichen ab und

**[51:20]** verweisen auf die Funktion deltaastern

**[51:22]** zurück das ist erlaubt das nennt man

**[51:24]** eine rekursiv

**[51:25]** Definition das sehen sie dort in der

**[51:27]** zweiten Zeile mit diesen Formeln also

**[51:29]** nach dem Wort und ne der erste Buchstabe

**[51:32]** ist a od das erste Zeichen des Wortes

**[51:34]** ist a ne das wird einfach in Delta

**[51:37]** gesteckt und der Rest des Wortes wieder

**[51:38]** ein Delta Stern das ist erstmal so ein

**[51:41]** bisschen schwierig weil ich ja ich

**[51:44]** definiere was Delta Stern ist und sage

**[51:46]** ja Delta stn ist indem du Delta Stern

**[51:48]** auf was anderes anwendest das klingt ja

**[51:50]** so wie wie so ein Widerspruch ne also

**[51:53]** wenn ich das erst erkläre was es ist

**[51:54]** kann ich ja nicht verwenden

**[51:55]** grundsätzlich stimmt das auch aber das

**[51:58]** ist so eine Ausnahme ich kann was

**[51:59]** rekursiv verwenden sofern es irgendwann

**[52:02]** verschwindet ne ich brauche also

**[52:05]** ähnlich beim Algorithmus so eine Art

**[52:06]** Abbruchbedingung und das das was vorher

**[52:08]** geschieht ich sage Delta stn kann ich

**[52:11]** auch auf einen Zustand und das leere

**[52:13]** Wort anwenden und dann wird der Zustand

**[52:15]** einfach zurückgegeben das ist wie wie

**[52:17]** immer neutral also wenn der Automat

**[52:19]** nichts liest tut sich auch nichts bleibt

**[52:22]** in seinem Zustand ne das ist so die die

**[52:24]** praktische

**[52:26]** das gilt eben für alle Zustände ne

**[52:28]** dieses umgedrehte a liest man für alle

**[52:30]** ne in der Mathematik Vorlesung wird das

**[52:32]** eventuell noch mal genauer gefasst aber

**[52:34]** viel mehr gibt's auch nicht zu wissen

**[52:35]** also das heißt eben für alle S aus S ne

**[52:38]** genau also es bricht dann ab ne wenn ich

**[52:41]** den letzt das letzte Zeichen mit Delta

**[52:43]** verarbeitet habe bleibt n noch EPS übrig

**[52:46]** deswegen ist diese rekursive Definition

**[52:48]** erlaubt wir können das hier mal machen

**[52:50]** an dem Beispiel aber wie gesagt noch war

**[52:52]** er ja nicht fertig er ist noch nicht

**[52:53]** total definiert ich muss noch sagen was

**[52:55]** passiert eigentlich in S2 wenn ich 0

**[52:57]** oder 1 lese wir können mal sagen in

**[53:01]** beiden Fällen bleibt dann

**[53:04]** S2 dann kann ich das auch so schreiben

**[53:06]** ne also sie merken wenn er erstmal eine

**[53:08]** Null liest dann bleibt dann diesem

**[53:10]** Zustand S2 er kann also nicht mehr in

**[53:12]** einen nendzustand geraten und jetzt

**[53:15]** können wir hier sagen bei S1 damit er

**[53:18]** mal einfach ist machen wir das gleiche

**[53:21]** haben wir jetzt hier nicht gleich so ein

**[53:22]** großes Objekt zum

**[53:24]** Nachdenken merken sie ah dieser Automat

**[53:26]** schaut einfach nur was das was das erste

**[53:29]** Zeichen vom Wort ist ne also da macht er

**[53:32]** eine Unterscheidung ob es null oder ein

**[53:33]** ist bei derer 0 bleibt er also geht er

**[53:38]** nach S2 und bleibt dort bei derer 1 geht

**[53:40]** er nach S1 und bleibt dort und die

**[53:44]** Wörter die grünes Licht haben sind alle

**[53:46]** diejenigen die mit eins anfangen

**[53:48]** mindestens eine Eins anfangen ne und

**[53:52]** das ist so die Idee vom Automaten dass

**[53:54]** er Wörter aus einer Sprache erkennt ne

**[53:57]** also er bestimmt eine Teilmenge einer

**[54:00]** Sprache einige Wörter erkennt er andere

**[54:02]** Wörter lehnt er ab so einfach eine

**[54:04]** Sprechweise ne können sich vorstellen

**[54:05]** mit so grünen Licht oder so ne und

**[54:07]** dieser Automat erkennt alle bitstings

**[54:10]** die mit ein

**[54:12]** beginnen bei der Gelegenheit was ist mit

**[54:15]** dem leeren Wort beim Leeren Wort bleiben

**[54:17]** wir im Zustand S0 das heißt S0 ist kein

**[54:21]** Endzustand in diesem Fall hätte ich

**[54:22]** machen können habe ich aber nicht ne das

**[54:25]** das heißt das lehere Wort wird auch

**[54:26]** nicht erkannt es gehört also nicht zur

**[54:28]** erkannten Sprache wie wir das Ausdrücken

**[54:31]** er erkennt wirklich alle bitstrings die

**[54:33]** mit eins

**[54:34]** beginnen okay das ist ja zum Beispiel

**[54:37]** und

**[54:38]** wir nennen das auch die akzeptierte

**[54:41]** Sprache also alle Wörter werden einzeln

**[54:43]** erkannt zusammen ist die akzeptierte

**[54:45]** Sprache manchmal sagt man auch gesammelt

**[54:47]** die erkannte Sprache aber akzeptiert ist

**[54:49]** häufiger 11 von A also für einen

**[54:52]** Automaten a alle Wörter sehen sie aus

**[54:55]** mal Stern also alle Wörter die ich

**[54:56]** zusammensetzen kann mit der Eigenschaft

**[54:58]** ich lande in einem Endzustand wenn ich

**[55:00]** im Startzustand starte mit deltaasn

**[55:04]** ne deswegen ist

**[55:07]** z.B Delta Stern ne das gilt jetzt für

**[55:10]** meinen Automaten ne

**[55:12]** von S0 und

**[55:16]** 101 ich kann einfach ein bitstring

**[55:19]** wählen z.B

**[55:20]** 101 das landet in S1 ne

**[55:25]** ist GLE

**[55:27]** S1 müsste ich jetzt genau genommen

**[55:30]** machen Delta von 1 Delta von 0 del von 1

**[55:33]** von EP das könnte ich jetzt hinschreiben

**[55:35]** daert mchen lange machen das eine Übung

**[55:36]** einmal aber wir merken auch sofort ich

**[55:39]** Blei in S1 ich k nicht mehr raus ne und

**[55:42]** das hier ist auch ein

**[55:45]** nzustand Element F und

**[55:49]** dementsprechend wird dieses Wort 10

**[55:52]** erkannt wie gesagt die Menge der Stände

**[55:55]** wer jetzt sagt wo steht denn das sind

**[55:57]** alle die mit einem doppelten Kreis das

**[55:59]** muss man mal sagen also diese Zeichnung

**[56:01]** das ist nicht einfach nur um so Gedanken

**[56:03]** auszudrücken das machen wir auch oft ne

**[56:05]** sie kennen so ich will nicht schon

**[56:06]** wieder lästern aber wenn BWLer eine

**[56:08]** Folie machen ne dann ist der meistow was

**[56:11]** wie Marketing Kunden steht dann da

**[56:13]** irgendwie und bedarf ne irgendwelche

**[56:16]** großen Wörter dann machen sie so Pfeile

**[56:18]** wie steigert ne oder oder wirkt oder so

**[56:21]** ne das heißt das sind manchmal sehr

**[56:23]** komplexe Zusammenhänge die werden dann

**[56:24]** versucht in so einer Grafik mit Pfeilen

**[56:26]** da D man die einfach so darstellt das

**[56:29]** ist aber oft nicht so super präzise mehr

**[56:32]** so die erste abbildungsines Gedankens

**[56:34]** auch der Grund warum die

**[56:35]** Marketingkampagne manchmal fehlschlägt

**[56:37]** weil da offenbar die Präzision gefehlt

**[56:39]** hat die Annahme falsch war hier ist das

**[56:41]** anders ne also sie können an solche eine

**[56:45]** solche Grafik eins zu eins umsetzen ne

**[56:49]** in die Angabe von allen deltawererten

**[56:51]** und damit die

**[56:53]** überführungsfunktion vollständig

**[56:55]** aufschreiben das Alphabet sehen sie ja

**[56:57]** auch sie sehen ja alle Zeichen an dem

**[56:58]** Pfeilen sie sehen den Startzustand ne

**[57:01]** der eingehende Pfeil ist hier

**[57:02]** entscheidend aber wir nennen meistens

**[57:04]** auch

**[57:04]** S0 und sie sehen alle Endzustände mehr

**[57:08]** macht ja so ein endlicher Automat nicht

**[57:10]** wir haben ja gerade definiert ne

**[57:12]** deswegen diese Grafik heute ging das

**[57:15]** sogar mit KI könnten Sie direkt nach KI

**[57:17]** geben und dann kann er Automat

**[57:19]** losrechnen die kann man also eins zu ein

**[57:21]** in beide Richtungen in eine

**[57:23]** mathematische Definition hier auch

**[57:27]** übersetzen als ich meine es ist schon

**[57:29]** eine mathematische Definition aber dass

**[57:31]** ich das eben auch als als Auflistung der

**[57:33]** Funktionswerte betrachte ne okay das

**[57:38]** genau das die akzeptierte Sprache wir

**[57:40]** machen noch mal zwei drei Beispiele dass

**[57:42]** sie auch sofort merken auch wenn

**[57:43]** vielleicht die Definition schwierig

**[57:45]** aussah sie können das schon das ist so

**[57:47]** ein Beispiel ne ist jetzt etwas schöner

**[57:51]** zu erkennen als wenn ich so eine

**[57:52]** tafelzeichnung mache insbesondere wenn

**[57:53]** ich dabei spreche und ich find's auch

**[57:55]** schade dass wir nicht so fette Stifte

**[57:57]** haben fürs audimx bräucht man eigentlich

**[57:59]** so die 1 cm Streifen machen oder so da

**[58:02]** sehen sie der Startzustand ist S0 der

**[58:04]** Automat arbeitet offenbar mit diesem

**[58:06]** Alphabet ab also ein zweielementiges

**[58:09]** Alphabet es gibt ein nendzustand S1 ne

**[58:13]** doppelkreis und wenn er z. B liest am

**[58:16]** Anfang geht er nach S1

**[58:18]** ne wer kann denn die erkannte Sprache

**[58:20]** dieses Automaten so in einem Halbsatz

**[58:23]** beschreiben sowas ja der erkennt alle

**[58:25]** Wörter über ab die jetzt brauchen wir so

**[58:29]** eine Eigenschaft

**[58:30]** ja die auf B Enden ja man merkt es ne

**[58:35]** nach wenn er so B liest geht er immer

**[58:37]** nach rechts Verzeigung und ja wenn er

**[58:41]** weitere bas liest bleibt er rechts und

**[58:43]** rechts ist eben der nzustand und egal

**[58:45]** wann er a liest geht er nach S0 oder

**[58:47]** bleibt in S0 also das ist richtig und

**[58:50]** jetzt sehen sie auch mal wie man das

**[58:52]** mathematisch schreiben kann ne das ist

**[58:55]** also ein mengenprodukt und äh da muss

**[58:58]** vielleicht kurz drüber nachdenken ein

**[59:00]** Produkt aus zwei Mengen die erste Menge

**[59:02]** ist ab Stern also alle Wörter bestehend

**[59:05]** aus a und BS da ist auch sowas drin wie

**[59:07]** ab oder drei a oder das leere Wort oder

**[59:11]** so ne all das ist da drin das wird

**[59:13]** multipliziert mit der Menge die nur ein

**[59:15]** Element enthält nämlich dieses Wort B

**[59:18]** also ein sehr kurzes Wort ne das führt

**[59:20]** dazu dass ne Präfix ist beliebig Postfix

**[59:23]** ist b dass ich nur noch Wörter habe die

**[59:26]** auf B Enden das ist deswegen

**[59:28]** bemerkenswert weil diese Menge ist eine

**[59:31]** echte Teilmenge also sozusagen kleiner

**[59:34]** das Wort ist bei unendlichen Mengen so

**[59:36]** ein bisschen schwierig aber deswegen

**[59:37]** sage ich lieber echte Teilmenge das ist

**[59:39]** eine echte Teilmenge von allen Wörtern

**[59:40]** ne also ich habe alle Wörter ich häng B

**[59:44]** dran und dann habe ich äh nicht mehr

**[59:46]** alle Wörter weil nur noch die da sind

**[59:49]** die auf B Enden ne will jetzt nicht

**[59:51]** sagen die Hälfte ne weil wie gesagt sind

**[59:53]** beide Mengen unend da sind solche

**[59:55]** Begriffe nicht mehr zutreffend ist eine

**[59:58]** echte Teilmenge aber das nur die

**[01:00:00]** Schreibweise da irgendwann gewöhnt man

**[01:00:01]** sich dran wenn Sie das im Moment so ein

**[01:00:03]** bisschen erschreckt oder symbolisch noch

**[01:00:05]** überfordert nächstes Beispiel also auch

**[01:00:08]** super simpel zwei Zustände zwei Zeichen

**[01:00:10]** ne in der gelebten Praxis haben wir ganz

**[01:00:13]** andere Automaten also S0 ne bei a bleibe

**[01:00:17]** ich drin B gehe ich wieder nach rechts

**[01:00:19]** aber jetzt ist da ein Unterschied ich

**[01:00:21]** bleibe rechts im nendzustand auch wieder

**[01:00:23]** egal ob ich a oder B

**[01:00:25]** weiterlese wer kann denn diese Menge

**[01:00:27]** kurz beschreiben so jetzt wbal mal nicht

**[01:00:31]** ja der

**[01:00:35]** Nachbar alle Wörter in denen mindestens

**[01:00:37]** ein B drin vorkommt ja sieht man so ein

**[01:00:40]** bisschen ne also er er wartet die a ab

**[01:00:43]** macht nichts bis also er wartet auf das

**[01:00:45]** B ne also er überspringt die A bis das B

**[01:00:48]** kommt glaub ich schön formuliert wenn er

**[01:00:50]** das B hat ist er zufrieden und bleibt

**[01:00:52]** rechts ne in dem Zustand ist ein

**[01:00:55]** genau und das kann man z.B als Produkt

**[01:00:57]** aus drei Mengen schreiben also irgendein

**[01:01:00]** Präfix dann kommt das B irgendein

**[01:01:03]** Postfix ne auch an der unendlich große

**[01:01:05]** Menge die ist jetzt noch mal

**[01:01:09]** kleiner als als die Menge die jetzt nur

**[01:01:12]** also diechuldigung die ist noch mal

**[01:01:14]** kleiner als die Menge über allen als

**[01:01:17]** alle Wörter über ab ne das B muss auch

**[01:01:20]** nicht notwendigerweise links oder rechts

**[01:01:22]** sein oder genau in der Mitte es muss

**[01:01:23]** einfach nur ein vorkommen ne wohlgemerkt

**[01:01:26]** so eine Menge wie ab Stern enthält ja

**[01:01:28]** auch das leere Wort deswegen ist dort

**[01:01:30]** auch sowas drin wie BA z.B ne also das

**[01:01:34]** kann ich auch als Produkt dieser drei

**[01:01:36]** Mengen bilden ne und das muss ja auch

**[01:01:40]** rein ne weil ein B genügt es können auch

**[01:01:42]** mehrere BS sein mindestens ein

**[01:01:44]** B so noch ein drittes

**[01:01:47]** Beispiel der sieht so ein bisschen

**[01:01:49]** degeneriert aus weil egal was kommt er

**[01:01:52]** geht hier in den rechten Zustand S1 hier

**[01:01:54]** ist ein wichtiger Unterschied bevor sie

**[01:01:56]** zu schnell urteilen der

**[01:01:57]** Zustand ist hier nicht S1 ne es können

**[01:02:00]** sowieso auch mehrere Endzustände sein

**[01:02:02]** oder ja theoretisch auch sogar keiner

**[01:02:03]** aber dann erkennt er nichts hier ist der

**[01:02:06]** Endzustand

**[01:02:10]** S0 welche Sprache erkennt denn dieser

**[01:02:16]** Automat der ist jetzt tatsächlich in

**[01:02:18]** gewisser Hinsicht degeneriert also diese

**[01:02:20]** Komplexität führt hier nicht zu viel ja

**[01:02:22]** bitte nur das Le Wort genau weil das

**[01:02:26]** leere Wort das würde ja noch ein S0 sein

**[01:02:29]** wenn er nichts liest bleibt im Zustand

**[01:02:30]** das hat wir vorhin schon kurz geklärt

**[01:02:32]** okay das leere Wort wird erkannt ist

**[01:02:34]** immer so wenn S0 auch ein nendzustand

**[01:02:36]** ist also wenn Start gleich nzustand ist

**[01:02:39]** dann erkennt er das leere Wort aber

**[01:02:41]** danach geht er nach S1 und kommt da

**[01:02:44]** nicht mehr raus

**[01:02:45]** ne also

**[01:02:47]** huch stand das eben schon drunter ich

**[01:02:49]** weiß gerade nicht vielleicht hat ich

**[01:02:51]** irgendwas falsch gemacht jedenfalls da

**[01:02:53]** steht drunter jetzt ne ST vorher schon

**[01:02:56]** ah ja sorry genau ich hatte eine Folie

**[01:02:57]** wohl ausgelassen da steht ja schon die

**[01:02:59]** Lösung nur das leere Wort ja genau habe

**[01:03:01]** ich mich selber verwirrt aber sie haben

**[01:03:02]** es dann gleich

**[01:03:05]** gesehen gut als Vereinfachung noch was

**[01:03:08]** ihr merken dieser Zustand S1 hat hier so

**[01:03:10]** eine Besonderheit ich gehe da einmal

**[01:03:11]** rein und komme da nicht mehr raus das

**[01:03:13]** braucht man des öfteren wir hätten noch

**[01:03:16]** gern so eine Vorstellung dass ein

**[01:03:17]** Automat vorzeitig aufhört mit der

**[01:03:19]** Verarbeitung einfach sagt nein das Wort

**[01:03:22]** erkenne ich nicht ähm manchmal definiert

**[01:03:25]** man das auch als vorzeitiges stoppen

**[01:03:26]** vorzeitiges abarbeiten oder vorzeitige

**[01:03:29]** Unterbrechung irgendwie sowas also

**[01:03:31]** Unterbrechung des abarbeitens ne

**[01:03:34]** manchmal in der Sprechweise sagt man

**[01:03:35]** auch der Automat stirbt ne also wenn er

**[01:03:38]** in so einen Gefangenen Zustand reingeht

**[01:03:40]** ne

**[01:03:41]** damit deutet man immer an es lohnt sich

**[01:03:43]** da nicht mehr alle weiteren Zeichen zu

**[01:03:44]** verarbeiten wir sehen ja sofort dass er

**[01:03:46]** aus diesem Toten Zustand nicht mehr

**[01:03:47]** rauskommt

**[01:03:49]** ne deswegen definieren wir das auch

**[01:03:51]** einmal damit wir nicht immer so viele

**[01:03:52]** Pfeile brauchen wenn wir in der Realität

**[01:03:54]** das kann z.B sein wir bezeichnen so ein

**[01:03:56]** Automat der die Syntax einer

**[01:03:57]** E-Mailadresse angibt oder so für so ein

**[01:04:01]** Webformular deswegen um das für einmal

**[01:04:03]** zu erledigen ein toter Zustand ne sie

**[01:04:07]** sehen jetzt hier ein Automaten der auf

**[01:04:09]** dem ersten Blick nicht total definiert

**[01:04:11]** ist es fehlen zwei Pfeile ne es wird

**[01:04:14]** hier nicht gesagt was mit S0 und a

**[01:04:16]** passiert es wird auch nicht gesagt was

**[01:04:17]** mit S1 und B passiert der Gedanke ist ne

**[01:04:21]** wir möchten nur solche Wörter erkennen

**[01:04:25]** die

**[01:04:26]** ja B BAB ne B ab also wo das immer

**[01:04:30]** abwechselnd ist die aber mit B anfangen

**[01:04:32]** und aufhören oder das einzelne B jetzt

**[01:04:35]** auch mitgezählt ne müssten wir also

**[01:04:37]** jetzt

**[01:04:38]** eigentlich so machen dass wir sagen es

**[01:04:41]** gibt ein weiteren Zustand ne der Tote

**[01:04:44]** Zustand und dort komme ich eben rein

**[01:04:46]** wenn er wenn ich wenn das Wort sozusagen

**[01:04:48]** sich nicht wohlverhält und komm da nicht

**[01:04:50]** mehr raus ne und was wir jetzt aber

**[01:04:53]** einmal festlegen das ist auch

**[01:04:55]** mathematisch sauber dass wir sagen na

**[01:04:58]** immer wenn so ein Pfeil fehlt dann denkt

**[01:05:00]** ihr doch einfach ein Toten Zustand ne

**[01:05:03]** mer nicht lange rum dass da Pfeile

**[01:05:05]** fehlen sondern sagen da gibt's einfach

**[01:05:06]** weiteren Zustand t den zeichnen wir erst

**[01:05:09]** gar nicht ne das heißt immer da geht's

**[01:05:11]** rein da kommt man nie wieder raus das

**[01:05:13]** ist also nur noch Schleife ne der

**[01:05:16]** Automat ist dann tot deswegen auch toter

**[01:05:18]** Zustand ne also das heißt in Zukunft

**[01:05:21]** also ab jetzt würden wir es wirklich so

**[01:05:23]** schreiben wie es da links steht ne und

**[01:05:26]** wer da mathematisch Schwierigkeiten hat

**[01:05:28]** sagt total definiert der darf gerne

**[01:05:30]** diesen Toten Zustand dazu zeichnen und

**[01:05:33]** die alle Pfeile die fehlen dahin führen

**[01:05:36]** lassen ne sowas nennt man auch eine

**[01:05:38]** Konvention eine vereinfachte

**[01:05:39]** Schreibweise

**[01:05:41]** die halt etwas repräsentiert was dann

**[01:05:44]** wieder korrekt ist ne so eine abkürzungs

**[01:05:46]** Schreibweise sehr sinnvoll weil wir eben

**[01:05:49]** oft wirklich nur so eine Handvoll Pfeile

**[01:05:50]** brauchen viele Zustände haben da können

**[01:05:52]** wir dann ja buchstäbich 100 pile oder so

**[01:05:54]** weglassen wenn wir diesen Toten Zustand

**[01:05:57]** uns einfach

**[01:05:59]** denken gut alles sauber

**[01:06:03]** definiert und hier sehen Sie noch mal

**[01:06:05]** die erkannte Sprache ne wie ich schon

**[01:06:07]** sagte B BAB dann BAB ab und so weiter

**[01:06:11]** könnte man auch schreiben als

**[01:06:12]** mengenprodukt von B und ab Stern ne wohl

**[01:06:15]** gemerkt ab Stern ist nicht dasselbe wie

**[01:06:17]** A B Stern das S da wirklich alle

**[01:06:20]** Potenzen von ab drin ne und ab²adr ist

**[01:06:23]** ja ab ab ab hoch 3 ist ab ab ab aber

**[01:06:27]** rechts ist nicht sowas drin wie aber z.B

**[01:06:29]** ne also und so ist es aber auch der

**[01:06:31]** Automat braucht immer abwechselnd B ab

**[01:06:35]** ab und so weiter damit der nicht in

**[01:06:38]** seinen toten Zustand

**[01:06:40]** fällt gut das war im Prinzip schon alles

**[01:06:44]** über endliche Automaten ne es gibt jetzt

**[01:06:46]** noch ein zwei Varianten die ich gleich

**[01:06:48]** zeige aber sie merken also das Konzept

**[01:06:50]** war jetzt gar nicht so super Komplex

**[01:06:52]** gerade wenn man das mit der Zeichnung

**[01:06:54]** mal so verstanden hat kann man damit

**[01:06:57]** direkt operieren ich glaube die meisten

**[01:06:58]** von ihnen haben auch so ein ja so so ein

**[01:07:01]** natürliches Verständnis dass sie merken

**[01:07:03]** das kann man auch sicherlich leicht

**[01:07:05]** programmieren ne letzlich brauche ich

**[01:07:06]** nur so eine Tabelle wo alle diese Werte

**[01:07:09]** Werte drin stehen so wird das auch oft

**[01:07:11]** repräsentiert ne und dann habe ich auch

**[01:07:13]** mal schnell ein Programm was so

**[01:07:15]** Automaten auswertet muss ja ebenwealls

**[01:07:17]** nur diese Fallunterscheidung machen

**[01:07:20]** ist also super simpel man kann es also

**[01:07:23]** sehr sehr schön sehr einfach mit einem

**[01:07:25]** Computer auch ja simulieren oder eben

**[01:07:27]** ausfüllen also so je nach Anwendung

**[01:07:29]** würde man das so oder so nennen ähm

**[01:07:32]** reale Automaten also wenn es jetzt

**[01:07:34]** gerade nicht darum geht wirklich eine

**[01:07:35]** Sprache zu erkennen z Syntaxprüfung sind

**[01:07:38]** ansonsten auch welche mit sehr wenigen

**[01:07:40]** simplen aber klar unterscheidbaren

**[01:07:42]** Zuständen also z.B macht man solche

**[01:07:45]** Diagramme oder solche äh also die

**[01:07:48]** Verwendung von endlichen Automaten zur

**[01:07:50]** zur Spezifikation Z bei

**[01:07:51]** Sicherheitsschaltungen manchmal man sagt

**[01:07:53]** man z. sowas wie eine weiche mit

**[01:07:55]** irgendwie Knöpfen die vielleicht der

**[01:07:57]** bahnwerter bedient oder der Fahrer an

**[01:07:59]** der Straßenbahn oder so ne da muss

**[01:08:01]** irgendwie klar sein wann wann stellt

**[01:08:03]** sich die weiche nach links wann nach

**[01:08:04]** rechts was passiert ne wenn einer Stopp

**[01:08:06]** drückt oder irgendwie

**[01:08:08]** ein Notknopf keine Ahnung was da so gibt

**[01:08:11]** und dann wird das ganz genau festgelegt

**[01:08:13]** ne aber auch bei bei Automaten die jetzt

**[01:08:16]** wirklich so heißen wie z.B ne kann

**[01:08:18]** verkaufsautomat sein das wer eine Übung

**[01:08:20]** mal machen das ist ja auch wichtig was

**[01:08:22]** passiert denn also dann ist ist das

**[01:08:25]** Gelesene Zeichen eine Münze die ich

**[01:08:26]** einwerfe oder ein Knopf den ich drücke

**[01:08:28]** oder so was passiert dann wenn ich

**[01:08:30]** mittendrin jetzt auf Abbruch drücke aber

**[01:08:32]** der Parkschein ist schon halb draußen

**[01:08:34]** oder so also was ist d der nächste

**[01:08:36]** Zustand da ist es auch of wichtig dass

**[01:08:38]** man das mal ganz genau festlegt ne damit

**[01:08:40]** die sich auch nicht unterscheiden aber

**[01:08:42]** es ist eben kein

**[01:08:44]** Computer sie merken also ein Computer

**[01:08:46]** braucht noch viel mehr z.B kann ein

**[01:08:48]** endlicher Automat nicht erkennen ob ein

**[01:08:50]** Java prramm syntaktisch korrekt ist dazu

**[01:08:52]** brauchen wir

**[01:08:54]** tächlich eine Struktur die lernen wir

**[01:08:57]** auch noch kennen die die mehr beherrscht

**[01:08:59]** also wie z.B die ting Maschine da gibt's

**[01:09:01]** noch welche dazwischen ne das kann er

**[01:09:03]** nicht ne aber eine E-Mailadresse das

**[01:09:07]** kriegt man hin also die da merken sie da

**[01:09:10]** gibt's offenbar so eine gewisse

**[01:09:12]** Komplexität die da noch mal

**[01:09:13]** unterschieden wird ne aber ja man kann

**[01:09:17]** jetzt wie gesagt keine

**[01:09:19]** komplexen Strukturen keine komplexen

**[01:09:21]** Algorithmen damit s so int viel mehr

**[01:09:24]** brauchen Information modellieren also z.

**[01:09:27]** auch kein Menschen ne also das die die

**[01:09:30]** Fähigkeiten aufgrund unses menschlichen

**[01:09:32]** Gehirn s jetzt viel größer als dass man

**[01:09:33]** sie über so ein endlichen

**[01:09:35]** Automaten modellieren könnte vielleicht

**[01:09:38]** Michael Wendler oder so das würde

**[01:09:40]** vielleicht noch gehen aber so ganz

**[01:09:41]** generell ist das menschliche Gehirn

**[01:09:43]** einfach viel zu komplex als das so ganz

**[01:09:46]** starre ein und ausgabenformate gibter

**[01:09:49]** so

**[01:09:51]** gut ich habe gesagt wir brauchen noch

**[01:09:53]** ein zwei Varianten da sind sie auch für

**[01:09:55]** heute

**[01:09:56]** durch die Variante hat allerdings in

**[01:09:59]** sich ne die überfordert auch viele so

**[01:10:01]** beim allerersten Mal ich hat eben schon

**[01:10:04]** betont auch als ich mich am Anfang

**[01:10:05]** versprochen hatte mit mit dem

**[01:10:07]** Determinismus deterministisch heiße

**[01:10:09]** letztlich ist ganz genau festgelegt was

**[01:10:11]** als nächstes passiert ne so wie unsere

**[01:10:13]** deterministische Welt ne wenn wir mal

**[01:10:15]** die Quantenphysik mal kurz weglassen

**[01:10:17]** oder so ist das ja auch alles völlig

**[01:10:19]** klar und berechenbar und ne der nächste

**[01:10:21]** Schritt so so erwarten wir auch das ne

**[01:10:24]** gleicher Input gleicher Output dass die

**[01:10:26]** so arbeiten das nennt man eben

**[01:10:28]** Determinismus jetzt wird aber speziell

**[01:10:30]** hier noch mal eingeführt weil super

**[01:10:32]** praktisch ist dass man den Automaten

**[01:10:34]** auch nicht deterministisch definiert ne

**[01:10:37]** also fast schon auch wieder mal

**[01:10:39]** kontraintuitiv das Mus ausgerechnet das

**[01:10:41]** was die Informatiker oft wollen ne also

**[01:10:44]** etwas ganz deterministisch wird jetzt

**[01:10:46]** hier künstlich aufgehoben und wir sehen

**[01:10:48]** auch so ein einfaches Beispiel und zwar

**[01:10:50]** möchte ich einfach einen Automaten bauen

**[01:10:52]** der feststellt ob das vorletzte bit ein

**[01:10:54]** der Zeichenkette Null ist dann sage ich

**[01:10:57]** hier na du liest einfach ganz viele

**[01:10:59]** Nullen und Einsen und bleibst in S0

**[01:11:01]** deswegen diese

**[01:11:02]** Schleife ja und dann beim vorletzten B

**[01:11:05]** liest du die Null das vorletzte und dann

**[01:11:08]** noch mal ull oder ein ne das kann man

**[01:11:09]** auch so in ein fallil machen und dann

**[01:11:11]** gehst du ein nendzustand also man sieht

**[01:11:14]** sofort die Absicht man merkt aber ja

**[01:11:16]** Moment also mathematisch ist das Quatsch

**[01:11:19]** so wär es auch also nachdem was wir

**[01:11:21]** bisher definiert haben kann man das

**[01:11:22]** nicht einfach so machen

**[01:11:24]** ich muss schon sagen was mit einer 0 und

**[01:11:26]** S0 passiert also ich bin im Zustand S0

**[01:11:29]** und lese eine ull ich weiß ja das ist

**[01:11:31]** das Problem ich weiß ja noch nicht ob

**[01:11:32]** das vorletzte Bit ist ich muss dem

**[01:11:34]** Automaten mitteilen welchen Zustand er

**[01:11:36]** geht wenn dann S0 eine Null liest

**[01:11:39]** ne und das wird jetzt aufgehoben es wird

**[01:11:42]** nicht mehr so ganz genau gesagt wir

**[01:11:44]** sagen na der kann raten der kann mal S0

**[01:11:47]** bleiben oder er kann nach S1 gehen zwar

**[01:11:50]** rät er das im richtigen Moment wenn er

**[01:11:52]** das vorletzte bit

**[01:11:54]** liest ja ja genau so hätte ich auch

**[01:11:56]** reagiert ne so hallo ne also raten jetzt

**[01:12:00]** sind wir gerade so sauber mathematisch

**[01:12:01]** gewesen und jetzt wird auf einmal

**[01:12:03]** geraten das auch nur so eine Vorstellung

**[01:12:05]** natürlich geht das mathematisch sauber

**[01:12:07]** das machen wir auch gleich aber es ist

**[01:12:08]** einfacher zu verstehen wenn man erstmal

**[01:12:11]** ähm so eine ja so eine intuitive

**[01:12:14]** Vorstellung entwickelt von diesem raten

**[01:12:16]** mich hat raten auch nie so ganz immer

**[01:12:18]** überzeugt also ich habe ja auch mal

**[01:12:19]** studiert dann zum ersten Mal ein solchen

**[01:12:21]** nichtreinismus kennengelernt

**[01:12:24]** man kann auch sagen er macht ein

**[01:12:26]** Münzwurf also wenn immer zwei

**[01:12:28]** Möglichkeiten hat z.B wirft er eine

**[01:12:30]** Münze und dann macht er mal das eine mal

**[01:12:32]** das andere dann wird er natürlich nicht

**[01:12:34]** zuverlässig dieses vorletzte bit

**[01:12:36]** erkennen ne das ist ist halt so wenn man

**[01:12:38]** eine Münze wirft hat mal Glück mal nicht

**[01:12:40]** ne aber wir können auch das mathematisch

**[01:12:43]** schon so definieren und sagen na wenn

**[01:12:45]** die Wahrscheinlichkeit dass das erkennt

**[01:12:46]** größer Null ist dann erkennt

**[01:12:49]** das das ja das klingt schon wieder

**[01:12:52]** sauber ne dann habe ich eine klare

**[01:12:54]** Aussage ne ist es gleich null die

**[01:12:56]** Wahrscheinlichkeit also es es unmöglich

**[01:12:58]** egal wie die Münzen fallen oder ist es

**[01:13:00]** positiv das heißt es gibt so eine Folge

**[01:13:02]** von münzwürfen wo er es erkennt das wird

**[01:13:05]** tatsächlich sauber ich könn sogar so

**[01:13:06]** definieren über diese

**[01:13:07]** Wahrscheinlichkeiten macht man jetzt

**[01:13:09]** nicht weil man da jetzt nicht unnötig

**[01:13:10]** den wahrscheinlichkeitsbegriff bemühen

**[01:13:12]** möchte aber es wäre möglich ne

**[01:13:14]** m das wäre eine Vorstellung oder Sie

**[01:13:18]** können auch sagen bei jeder Weggabelung

**[01:13:20]** also immer dann wenn er sagt ich bleibe

**[01:13:21]** jetzt dem Zustand durch gehen ander oder

**[01:13:23]** so verdoppelt er sich macht so eine

**[01:13:26]** zweite Instanz auf oder eine zweite Task

**[01:13:29]** so ne wer jetzt technisch denkt in

**[01:13:30]** Richtung Betriebssysteme oder so da

**[01:13:33]** gibt's dann zwei Automaten und der kann

**[01:13:35]** sich wieder aufspalten bei der nächsten

**[01:13:37]** beim nächsten nichtdeterminismus dann

**[01:13:39]** gibt's dann vielleicht drei oder vier

**[01:13:40]** oder so kann natürlich sehr stark

**[01:13:42]** anwachsen aber jetzt für die Definition

**[01:13:44]** reicht ja erstmal wie viel rechenauffand

**[01:13:47]** wie viel Speicher aufb das ist

**[01:13:48]** interessiert uns im Moment nicht und

**[01:13:50]** dann können wir sagen dann gibt's ganz

**[01:13:52]** viele Automaten wenn einer von denen

**[01:13:54]** sagt ne ich habe es gefunden heuka das

**[01:13:56]** Wort wird akzeptiert dann reicht das und

**[01:13:58]** alle anderen sagen dann ist okay also es

**[01:14:01]** reicht wenn es einer geschafft hat da

**[01:14:04]** merken sie das selber wie eine positive

**[01:14:05]** Wahrscheinlichkeit es muss eine

**[01:14:07]** Möglichkeit geben richtig zu raten ne so

**[01:14:10]** könnte man es auch definieren ne also

**[01:14:12]** dass sie sich vervielfältigen die

**[01:14:13]** Automaten oder für die Science Fiction

**[01:14:15]** Fans unter uns ne sie können sich

**[01:14:17]** vorstellen bei jedem Schritt wo es nicht

**[01:14:19]** deterministisch ist haben sie neues

**[01:14:20]** Universum also gibt da eh so eine

**[01:14:22]** gewisse Stellung eines Multiversums wo

**[01:14:24]** jede unser Entscheidungen D gibt die

**[01:14:26]** eine oder andere Variante also es gibt

**[01:14:28]** dann irgendwo auch ein Universum wo sie

**[01:14:30]** vielleicht nicht Informatik studieren

**[01:14:32]** sondern Kunstgeschichte oder so ne

**[01:14:34]** vielleicht auch lustig ne und so kann

**[01:14:37]** man das ja auch sehen ne immer wenn

**[01:14:39]** Entscheidung ist wird ein ganzes

**[01:14:40]** Universum geboren und es reicht wenn es

**[01:14:42]** ein Universum dann später gibt wo er in

**[01:14:45]** dem Endzustand ist dann werden alle

**[01:14:47]** anderen getötet und erlebt so weiter ne

**[01:14:50]** also jetzt haben sie jetzt drei vier

**[01:14:52]** Alternativen wie sie sich vorstellen

**[01:14:54]** möchten ob raten od Zufall ob mehrere

**[01:14:57]** Automaten als Task oder eben

**[01:15:00]** Multiversum alles gleich gut

**[01:15:03]** ne aber das ist unser nichtdeterminismus

**[01:15:06]** das schöne ist nämlich warum man das

**[01:15:08]** macht ist gar nicht wenn man das genauso

**[01:15:09]** bauen will sondern wird doch schwierig

**[01:15:11]** mit dem Multiversum sondern weil man da

**[01:15:13]** sehr schön was spezifizieren kann wie in

**[01:15:15]** diesem Beispiel vorletztes bit Null kann

**[01:15:17]** ich mit so ein paar Strichen exakt

**[01:15:19]** angeben ne okay wie wird jetzt definiert

**[01:15:24]** es ist erstmal so wie wie also ist

**[01:15:26]** ähnlich wie eben wir haben wieder ein

**[01:15:28]** fünftchupel ne wir haben Zustände wir

**[01:15:30]** haben ein Alphabet wir haben

**[01:15:32]** überführungsfunktion dann merkt man S0

**[01:15:35]** ist jetzt plötzlich Großbuchstabe ja ist

**[01:15:37]** gleich eine Menge also wir haben jetzt

**[01:15:38]** nicht den Startzustand wir können hier

**[01:15:40]** auch mehrere startzustände haben das

**[01:15:43]** wird hier gleich erlaubt das macht es

**[01:15:44]** dann einfacher wenn man die auch

**[01:15:45]** zusammensetzt n so als Hinweiß wer sich

**[01:15:47]** wundert es gibt wieder nzustände und der

**[01:15:51]** Unterschied ist jetzt dass ich nicht wie

**[01:15:54]** eben ich habe ein Zustand und Zeichen

**[01:15:56]** ich gehe in einen neuen Zustand sondern

**[01:15:58]** ich habe eine Menge von Zuständen ich

**[01:16:01]** lese ein Zeichen und gehe über in eine

**[01:16:04]** andere Menge von Zuständen die kann auch

**[01:16:07]** mal gleich sein aber sie wird eben oft

**[01:16:09]** eine andere Menge sein so wird das

**[01:16:11]** definiert deswegen sehen Sie jetzt hier

**[01:16:14]** klein Delta die Funktion ist nicht also

**[01:16:17]** s Sig und die geht jetzt auf die

**[01:16:20]** Potenzmenge von Sigma also es werden

**[01:16:23]** nicht einzelne Elemente zugeordnet

**[01:16:25]** sondern einzelne Teilmengen ne die Menge

**[01:16:27]** aller Teilmengen wird auch mit P von S

**[01:16:29]** bezeichnet auch Potenzmenge genannt wer

**[01:16:31]** es jetzt nicht kannte aber mehr ist es

**[01:16:33]** nicht steht auch dahinter ne die Menge

**[01:16:34]** aller

**[01:16:35]** Teilmengen also das Besondere jetzt bei

**[01:16:38]** diesem beispielautomaten ist

**[01:16:41]** s00 wird abgebildet auf die Teilmenge S0

**[01:16:45]** und

**[01:16:46]** S1 dann sage ich jetzt gibt's zwei

**[01:16:48]** Möglichkeiten ne und

**[01:16:51]** m dann ist das erstmal mathematisch klar

**[01:16:53]** definiert dieser

**[01:16:58]** nichtdeterminismus da müssen wir jetzt

**[01:17:00]** einmal festlegen wie sieht jetzt die

**[01:17:01]** akzeptierte Sprache aus ne

**[01:17:04]** das wird jetzt hier schrittweise gemacht

**[01:17:06]** ne sie merken erstmal okay die

**[01:17:08]** überführungsfunktion die geht jetzt von

**[01:17:11]** also die brauche ich jetzt auch in

**[01:17:12]** dieser sternvariante dass die ganze

**[01:17:14]** Wörter auswerten kann die erweiterte

**[01:17:16]** überführungsfunktion die geht dann von

**[01:17:18]** eine Menge von Zuständen ne und einem

**[01:17:22]** äh einem Wort ne also Element von Sigma

**[01:17:24]** Stern aus und wird abgebildet wieder auf

**[01:17:28]** eine Menge von Zuständen ne also auf ein

**[01:17:30]** Element der Potenzmenge okay was heißt

**[01:17:33]** es konkret na ja sehen dass da Delta stn

**[01:17:37]** für ein Epsilon macht wieder nichtx ne

**[01:17:39]** also wenn ich irgendeine zustandsmenge

**[01:17:40]** habe und lese das leere Wort EPS ändert

**[01:17:43]** sich nichts das hatten wir eben auch

**[01:17:44]** schon das erlaubt die rekursive

**[01:17:46]** Definition die jetzt folgt die sieht so

**[01:17:48]** ein bisschen erschreckend aus aber wenn

**[01:17:50]** s es Prinzip verstanden haben können Sie

**[01:17:52]** es fast so von links nach rechts lesen

**[01:17:53]** ne das heißt nämlich wenn ich ein Wort

**[01:17:56]** lese wie eben gucke ich einfach nur auf

**[01:17:59]** den ersten Buchstaben den ich jetzt hier

**[01:18:00]** a nenne das restliche Wort wird gleich

**[01:18:02]** wieder eingefüttert also ich gucke nur

**[01:18:04]** auf den ersten Buchstaben A der wird in

**[01:18:07]** Delta reingesteckt ne das muss ich

**[01:18:10]** allerdings

**[01:18:11]** machen für alle Zustände aus der Menge

**[01:18:14]** in der ich mich gerade befinde ich

**[01:18:16]** starte ja nicht in einem Zustand s ich

**[01:18:17]** starte sozusagen in einer Menge von

**[01:18:19]** Zuständen ne das mache ich also für

**[01:18:21]** jedes Element dieser Menge und schmeißt

**[01:18:24]** die alle zusammen als Vereinigung

**[01:18:27]** ne das war's ne dann habe ich den ersten

**[01:18:29]** Buchstaben verarbeitet es bleibt ein

**[01:18:31]** Wort übrig das wird wieder nach deltaasn

**[01:18:33]** eingefüttert das machen diese großen

**[01:18:35]** Klammern ne und das gilt eben für alle

**[01:18:37]** Wörter aus σma Stern und für alle

**[01:18:40]** Zeichen aus

**[01:18:44]** sigσma wir üben das noch mal in der

**[01:18:47]** Übung ne dass sie das sehen man kann

**[01:18:48]** sich das einfach so wenn s das schon zu

**[01:18:50]** Hause mal auf dem Weg üben wollen die

**[01:18:52]** aktu Zustände kann man vielleicht immer

**[01:18:54]** so ein Finger drauf tun also wir haben

**[01:18:55]** meistens so Beispiele wo sie mit zehn

**[01:18:57]** Fingern auskommen ne ich bin gerade in

**[01:18:59]** S0 s1 s2 so drei Finger drauf dann lesen

**[01:19:02]** sie ein Zeichen und merken von S0 gehe

**[01:19:04]** ich da und so weiter komme ich auf fünf

**[01:19:06]** andere legen sie da die Finger drauf so

**[01:19:08]** ein Zeichen verarbeitet und dann

**[01:19:10]** leuchten sozusagen immer die Aktiven

**[01:19:11]** Zustände sie halten es dann fest mit mit

**[01:19:14]** mit den Fingern dass sie jeweils

**[01:19:15]** berühren z.B das war eine Möglichkeit

**[01:19:18]** das mal eben zu machen ne okay wenn ich

**[01:19:20]** das definiert habe dann kann ich auch

**[01:19:22]** sagen welche akzeptiert werden na alle

**[01:19:24]** die Wörter ich hte vorher gesagt muss

**[01:19:26]** einen Endzustand geben eine Möglichkeit

**[01:19:28]** so ein heuriker Automaten der sich

**[01:19:30]** meldet und sagt gefunden ne also wenn

**[01:19:33]** ich mir das vorstelle mit vielen

**[01:19:34]** Automaten so wird's auch definiert wir

**[01:19:36]** sagen einfach es werden alle Wörter

**[01:19:38]** definiert die nachdem Delta Stern sie

**[01:19:41]** verarbeitet hat ne beginnt in den

**[01:19:43]** startzuständen zu einer Menge führen die

**[01:19:47]** ein Endzustand enthält ne also es muss

**[01:19:50]** nur eine dabei sein da sind noch andere

**[01:19:52]** dabei da ist dann zwischendurch

**[01:19:53]** gestorben sozusagen macht nichts solange

**[01:19:55]** es ein Weg zum Erfolg gibt und das wird

**[01:19:57]** hier mathematisch mit der Schnittmenge

**[01:19:59]** gesagt also geschnitten mit den

**[01:20:01]** endzuständen darf nicht die leere Menge

**[01:20:02]** rauskommen also mindestens ein

**[01:20:04]** Endzustand muss drin sein mehr bedeuten

**[01:20:07]** diese Symbole nicht also immer keine

**[01:20:10]** Angst vor mathematischer

**[01:20:14]** Symbolik ein Beispiel zeige ich ihn noch

**[01:20:17]** und dann haben sie es für heute auch

**[01:20:18]** geschafft ne doch ein Schreibweise kommt

**[01:20:22]** die super einfacher aber hier erstmal

**[01:20:23]** das Beispiel hier haben sie die den

**[01:20:25]** Automaten das gleiche Beispiel wie eben

**[01:20:27]** ne also vorletztes bit Null ne da war

**[01:20:30]** der also n wir ein NEA ne also nicht

**[01:20:32]** deterministischen endlichen Automaten

**[01:20:34]** und da kann man sehen wenn ich in diesem

**[01:20:37]** Zustand S0 bin und eine

**[01:20:41]** ull lese ne dann komme ich dan nacher

**[01:20:44]** sousagen gleichzeitig in S0 und S1 ich

**[01:20:46]** habe eine ganze Menge ne ich kann auch

**[01:20:48]** wenn mich das stört ganz konstruktiv

**[01:20:50]** darauusen echten dea also ohne nicht

**[01:20:53]** Determinismus bauen indem ich jeder

**[01:20:55]** dieser entstehenden Menge

**[01:20:57]** so einen Zustand gebe ne damit man das

**[01:20:59]** leichter sehen kann nenne ich die jetzt

**[01:21:01]** auch mal nicht S0 S1 und so weiter

**[01:21:02]** sondern ich nenne sie so dass man die

**[01:21:03]** Teilmenge direkt erkennt ne das heißt

**[01:21:06]** wenn ich ein ull lese bin ich ja

**[01:21:07]** gleichzeitig in S0 und S1 ne so in

**[01:21:09]** dieser Vorstellung also nenne ich das

**[01:21:12]** einfach Zustand 01 ne und wenn ich da

**[01:21:15]** eine weitere Null lese dann muss ich

**[01:21:17]** vereinigen dass ich in S0 eine ull lese

**[01:21:19]** wieder 01 und und den 1 ull lese da

**[01:21:21]** kommt S2 raus macht die Menge mit allen

**[01:21:24]** drei Zuständen S0 s1 s2 kann ich hier

**[01:21:27]** auch 012 nennen und nzustand nehmen

**[01:21:30]** entsprechend ist auch 02 in nzustand

**[01:21:32]** weil es einen enthält ne warum das ganze

**[01:21:36]** das ist eine konstruktive Konstruktion

**[01:21:38]** wie ich aus einem NEA einen äquivalenten

**[01:21:40]** dea mache Äquivalent heißt sie erkennen

**[01:21:43]** dieselbe Sprache

**[01:21:46]** ne und das geht immer ne das heißt ein

**[01:21:49]** NEA kann grundsätzlich nicht mehr als

**[01:21:51]** ein dea er ist für uns Menschen eben nur

**[01:21:54]** kleiner aufzuschreiben ist sozusagen

**[01:21:57]** eleganter schöner das aber wirklich nur

**[01:21:59]** der Unterschied es gibt immer so ein

**[01:22:01]** äquivalenten die Konstruktion werden wir

**[01:22:03]** in der Übung auch mal kurz durchgehen ne

**[01:22:05]** damit das da vielleicht noch mal sitzt

**[01:22:06]** ne aber da schon mal zu verraten ne also

**[01:22:09]** die sind praktisch um irgendwas zu

**[01:22:12]** spezifizieren ne

**[01:22:14]** und zum Rechnen das geht eigentlich

**[01:22:17]** nicht ne aber ich kann sie ja übersetzen

**[01:22:19]** in ein dea und den kann ich ganz normal

**[01:22:21]** zum Rechnen verwenden wenn ich das jetzt

**[01:22:23]** wirklich mal

**[01:22:24]** brauche gut und dann wirklich jetzt

**[01:22:27]** versprochen die letzte Folie eine kleine

**[01:22:30]** Änderung aber die schön simpel die

**[01:22:31]** erlauben wir uns noch weil ich habe ja

**[01:22:33]** gesagt das ist wirklich ein Tool was wir

**[01:22:34]** verwenden um um Dinge zu

**[01:22:36]** spezifizieren da vielleicht ein Beispiel

**[01:22:38]** dass man auch das mal sieht ich brauche

**[01:22:41]** wieder so eine vereinfachte Schreibweise

**[01:22:43]** nehmen z.B sowas wie Zahlen mit Komma ne

**[01:22:46]** kann ja sein ich ist eine Eingabe im

**[01:22:48]** Webformular oder Taschenrechner wie auch

**[01:22:50]** immer da habe ich vielleicht sowas wie

**[01:22:52]** genau erstmal S0 ne und dann sage ich so

**[01:22:55]** jetzt lese ich aber

**[01:22:58]** eine

**[01:23:01]** Ziffer dann bleibe ich in S0 sagen wir

**[01:23:04]** mal 0 bis 9 wie

**[01:23:07]** bitte der zu dunkel ich probi es mal ja

**[01:23:11]** sorry sch ich versuch mal mit

**[01:23:14]** Schwarz ja hinten immer schwierig wir

**[01:23:17]** sagen liebevoll die as ist aus der

**[01:23:18]** letzten Reihe aber Sie können ja auch

**[01:23:20]** nichts dafür der Weg ist einfach seit

**[01:23:22]** der Stelle sagen das wirklich liebevoll

**[01:23:25]** gilt auch nicht für alle genau also S0

**[01:23:27]** Startzustand ne und irgendwelche Ziffern

**[01:23:30]** sind erlaubt

**[01:23:34]** 0 bis 9 ne und jetzt kommt vielleicht

**[01:23:36]** ein Komma das ist ja hier of ein Punkt

**[01:23:39]** so wenn das z.B eine Programmiersprache

**[01:23:42]** ist oder so und das ist ein Zustand S1

**[01:23:47]** als Beispiel nicht so hübsch gezeichnet

**[01:23:49]** der Pfeil soll immer den äußeren Rand

**[01:23:51]** treffen S1 und da gibt's dann auch

**[01:23:54]** wieder zifferern nach dem Komma

**[01:23:56]** ne also zehn Pfeile damit ich die nicht

**[01:23:59]** alle malen muss schreibe ich einfach 0

**[01:24:01]** bis 9 das wäre jetzt erstmal so ein

**[01:24:04]** Beispiel okay dann kann ich sagen das

**[01:24:06]** ist auch ein Endzustand die Zahl muss

**[01:24:08]** nicht unbedingt Komma haben

**[01:24:10]** und das ist auch ein Endzustand sie kann

**[01:24:13]** ein Ziffer nach dem Komma haben sie kann

**[01:24:16]** sogar nullziiffer nach dem Komma haben

**[01:24:17]** das ist tatsächlich die meisten

**[01:24:18]** Programmiersprachen auch erlaubt sie

**[01:24:20]** können sowas schreiben wie ein Komma

**[01:24:21]** dann ist das eine

**[01:24:23]** fließk1 wird dann sogar als literal so

**[01:24:25]** erkannt sie können auch sowas schreiben

**[01:24:27]** wie komm5 dasselbe wie 0,5 übrigens

**[01:24:30]** Amerika völlig üblich auch zu sprechen

**[01:24:31]** die sagen do F also in Deutschland ist

**[01:24:34]** das unüblich kom5 aber da geht das und

**[01:24:37]** jetzt merken Sie auch diese Exaktheit ne

**[01:24:40]** also wenn sie jetzt lange diskutieren

**[01:24:41]** ist jetzt kom5 erlaubt oder nicht ne

**[01:24:43]** können Sie jetzt irgendwie Panel bilden

**[01:24:45]** für Argumente sammeln alles Quatsch

**[01:24:48]** gucken Sie einfach auf den Automaten

**[01:24:49]** komm5 ist erlaubt es ist sogar das

**[01:24:52]** einzelne Komma erlaubt und auch das

**[01:24:55]** leere Wort das wird vielleicht schon

**[01:24:56]** schwieriger ne aber je nach Kontext

**[01:24:59]** möchten Sie es vielleicht auch erlauben

**[01:25:00]** so worauf will ich aber hinaus jetzt

**[01:25:02]** kommt jemand und sagt ah ich hätte noch

**[01:25:04]** gerne das

**[01:25:05]** Vorzeichen okay das kriegen wir noch hin

**[01:25:07]** dann sagen wir wir nennen das jetzt S0

**[01:25:10]** Strich und hier ist jetzt S0 das soll

**[01:25:13]** jetzt auch bitte kein nendzustand sein

**[01:25:16]** und dann sagen wir mit plus und minus

**[01:25:19]** kann das ganze beginnen das muss aber

**[01:25:21]** wirklich beginnen das kann ich

**[01:25:23]** zwischendurch dann noch mal plus oder

**[01:25:24]** minus kommen das kann ich machen

**[01:25:27]** ne und jetzt sagt jemand ah Moment aber

**[01:25:31]** wir lassen das Vorzeichen ja manchmal

**[01:25:33]** auch weg also kein Vorzeichen ist wie

**[01:25:35]** plus das stimmt das ist tatsächlich in

**[01:25:37]** praktisch allen Programmiersprachen oder

**[01:25:39]** so der Fall Plus ist

**[01:25:42]** optional in der Bedeutung minus kann ich

**[01:25:45]** weglassen aber hat andere Bedeutung ne

**[01:25:48]** jetzt kann ich das natürlich reparieren

**[01:25:50]** ne und den jetzt irgendwie anders

**[01:25:51]** anordnen und sagen ja okay dann muss

**[01:25:53]** muss er vielleicht doch wieder da

**[01:25:54]** anfangen und ein einzelnes plus machen

**[01:25:55]** oder so schöner wäre es aber wenn ich

**[01:25:58]** sagen könnte das ist optional das

**[01:26:00]** Vorzeichen und das braucht man so oft

**[01:26:02]** dass man diesen künstlichen Übergang

**[01:26:05]** eingeführt hat den nennen wir Epsilon

**[01:26:06]** Übergang ich schreib also einfach EP

**[01:26:09]** dran und jetzt habe ich diese

**[01:26:11]** Modifikation vorgenommen jetzt habe ich

**[01:26:14]** ein optionales Vorzeichen ne das wird

**[01:26:16]** jetzt hier noch definiert wir nennen das

**[01:26:18]** ein NDA mit EP Übergang und das ist so

**[01:26:21]** ein bisschen erschreckend weil das so

**[01:26:23]** die die Mathematik so fast aufweicht

**[01:26:25]** also nicht wirklich aber es fühlt sich

**[01:26:26]** fast so an man sagt ich starte in S0

**[01:26:30]** aber wenn ich möchte kann ich auch

**[01:26:32]** direkt ein S0 Strich weitermachen also

**[01:26:34]** weil es einfacher ist und dann schreibe

**[01:26:36]** ich so ein S dran also er kann spontan

**[01:26:39]** dahingehen oder er kann es auch lassen

**[01:26:41]** er kann erst plus oder minus lesen

**[01:26:43]** deswegen ist auch wieder nicht

**[01:26:44]** deterministisch diese EP Übergang macht

**[01:26:47]** das nicht deterministisch aber es ist

**[01:26:50]** sinnvoll bei dem Beispiel ist sofort

**[01:26:52]** sinnvoll ich muss also nicht alles neu

**[01:26:53]** mir ausdenken sondern ich kann diese

**[01:26:56]** Modifikation mal eben mit einem EP

**[01:26:59]** ausdrücken und weil das so praktisch ist

**[01:27:01]** erlaubt man das das nennen wir also ein

**[01:27:03]** NDA mit EP Übergang hier wird er noch

**[01:27:06]** mal kurz mathematisch gefasst ne wir

**[01:27:08]** sagen eben es gibt do hier eine

**[01:27:09]** akzeptierte Sprache und der Automat kann

**[01:27:12]** eben ein Zeichen lesen und wenn das so

**[01:27:14]** ein Epsilon Pfeil ist kann er dem

**[01:27:16]** zwischendurch mal spontan folgen also

**[01:27:18]** natürlich nur wenn ein S1 ist kann er

**[01:27:20]** mal spontan nach S2 gehen oder kann es

**[01:27:23]** auch lassen da ist dann wieder dieses ne

**[01:27:26]** richtig raten oder ne zwei Universen wie

**[01:27:29]** Sie möchten ne also das ist glaube ich

**[01:27:32]** hier keine weitere Schwierigkeit die

**[01:27:34]** praktische Anwendung sieht man auch

**[01:27:36]** sofort ne insgesamt glaube ich haben

**[01:27:38]** einige so ein bisschen Schwierigkeiten

**[01:27:40]** gehabt diesen nichtdeterminismus schnell

**[01:27:41]** zu erfassen und auch ansonsten diese

**[01:27:44]** mathematisch rigurose Behandlung ne

**[01:27:46]** dieser wörtersprachen und so weiter

**[01:27:48]** wissen wir aus Erfahrung macht einigen

**[01:27:50]** Schwierigkeiten aber das werden wir den

**[01:27:52]** nächsten ja 2 D Wochen haben wir diese

**[01:27:54]** Themen aus der theoretischen Informatik

**[01:27:56]** noch mal ausgiebig üben jetzt gibt's

**[01:27:59]** gleich um 12 Uhr den Multiple Choice

**[01:28:01]** also nicht nur aber den den

**[01:28:03]** automatischen Test manchmal gibt's auch

**[01:28:04]** Zahleneingaben freitexteingaben ne also

**[01:28:08]** nicht vergessen um 12 Uhr bereit sein

**[01:28:10]** auf Moodle klicken dann haben sie

**[01:28:12]** maximal 15 Minuten Zeit in zu bearbeiten

**[01:28:14]** einige werden 5 Minuten brauchen und wir

**[01:28:17]** sehen uns gleich in der Übung bis

**[01:28:21]** dahin

**[01:28:22]** [Musik]

