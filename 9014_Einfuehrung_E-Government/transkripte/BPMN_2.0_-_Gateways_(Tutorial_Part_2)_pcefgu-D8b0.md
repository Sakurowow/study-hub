# BPMN 2.0 - Gateways (Tutorial Part 2)

- **Video-ID:** `pcefgu-D8b0`
- **URL:** https://www.youtube.com/watch?v=pcefgu-D8b0
- **Abschnitt:** 8. Prozessmanagement (2) – Videos Übung
- **Sprache:** de (automatisch (ASR))

## Transkript

**[00:00]** Guten Tag. In diesem Video werden Ihnen

**[00:02]** die Elemente Gateways der BPMN 2.0

**[00:06]** genauer erläutert.

**[00:08]** Gateways werden in der BPMN verwendet,

**[00:11]** um Sequenzflüsse zu trennen oder

**[00:14]** zusammenzuführen. Es kann zwischen den

**[00:16]** folgenden Gatewayt Typen unterschieden

**[00:18]** werden. Exklusive Gateways, parallele

**[00:22]** Gateways, inklusive

**[00:25]** Gateways, Ereignisbasierte

**[00:27]** Gateways, Ereignisbasierte exklusive

**[00:31]** Gateways, Ereignisbasierte Parallele

**[00:34]** Gateways, komplexe

**[00:37]** Gateways. Ich werde Ihnen nun die

**[00:39]** verschiedenen Gatewayt Typen anhand von

**[00:41]** einfachen Beispielen erläutern.

**[00:49]** Das exklusive Gateway oder XR Gateway

**[00:52]** dient zur Modellierung alternativer

**[00:54]** Pfade. Das XR Gateway dient also zur

**[00:58]** Verzweigung, englisch XOR Split und

**[01:01]** leitet den Sequenzfluss abhängig von

**[01:03]** einer Verzweigungsbedingung genau an

**[01:05]** einen Pfad weiter. Es wird also eine

**[01:09]** entweder oder Entscheidung

**[01:13]** getroffen. Leider ist die BPMN in Bezug

**[01:16]** auf XR Gateways etwas verwirrend. Es

**[01:19]** existieren nämlich zwei Symbole, die in

**[01:21]** ihrer Bedeutung identisch sind. Das

**[01:24]** Gateway kann als leere Raute oder als

**[01:27]** Raute mit einem X dargestellt werden.

**[01:31]** Allerdings sollte darauf geachtet

**[01:32]** werden, dass innerhalb eines Modells

**[01:35]** eine einheitliche Darstellungsart

**[01:37]** gewählt

**[01:38]** wird. Ein Beispiel für die Verwendung

**[01:41]** dieses Gateways sehen Sie hier.

**[01:45]** In diesem Prozess wird gefragt, ob die

**[01:47]** Kreditwürdigkeit des Kunden gegeben ist.

**[01:50]** Je nach Antwort wird der eine oder

**[01:52]** andere Pfad

**[01:57]** gewählt. Die Logik des Sequenzflusses in

**[02:00]** einem Prozessdiagramm lässt sich mit

**[02:03]** Hilfe von Marken Englisch Token

**[02:06]** erklären. Jedes Mal, wenn der Prozess

**[02:08]** gestartet wird, erzeugt er eine Marke.

**[02:11]** Die vom Startereignis erzeugte Marke

**[02:14]** wandert über den Sequenzfluss zur ersten

**[02:16]** Aktivität. Diese nimmt die Marke

**[02:19]** entgegen, führt die Aufgabe aus und gibt

**[02:22]** die Marke anschließend wieder über den

**[02:24]** Sequenzfluss

**[02:25]** aus. Die Marke wandert so durch den

**[02:28]** Prozess und wird zuletzt von einem

**[02:30]** Endevent verschluckt und beendet somit

**[02:33]** den Prozess.

**[02:35]** Das exklusive Gateway nimmt die Marke

**[02:37]** entgegen, entscheidet aufgrund der

**[02:40]** Bedingung, über welchen Sequenzfluss er

**[02:42]** eine Marke ausgibt und leitet den Token

**[02:45]** an den entsprechenden Pfad

**[02:56]** weiter. Es kann sinnvoll sein, dass die

**[02:58]** Pfade wieder zusammengeführt werden.

**[03:01]** Dazu kann auch das XR Gateway verwendet

**[03:04]** werden. Dies wird als XR

**[03:09]** bezeichnet. Bei der XR Verzweigung

**[03:11]** müssen die Pfade jedoch nicht zwingend

**[03:13]** mit einem Gateway zusammengeführt

**[03:15]** werden. Die Pfade können auch ohne

**[03:17]** Gateway z.B. will direkt in eine

**[03:19]** Aktivität geführt werden. Sie können

**[03:22]** selber entscheiden, ob Sie die

**[03:24]** Möglichkeit für eine kompaktere

**[03:26]** Diagrammdarstellung benutzen

**[03:29]** wollen. Als nächstes betrachten wir das

**[03:32]** parallele Gateway, auch Gateway genannt.

**[03:35]** Beim parallelen Gateway werden alle

**[03:38]** ausgehenden Sequenzflüsse auf einmal

**[03:40]** aktiviert. Die Sequenzflüsse werden

**[03:42]** parallel verfolgt, also ohne eine

**[03:45]** Bedingung. Dies entspricht einem

**[03:47]** logischen und ein paralleles Gateway

**[03:50]** wird durch eine Raute mit einem

**[03:52]** Pluszeichen

**[03:58]** dargestellt. In unserem Beispiel werden

**[04:00]** die Aktivitäten Kunde erfassen,

**[04:03]** Bestellung prüfen und Verfügbarkeit der

**[04:06]** Ware prüfen parallel bearbeitet. Erst

**[04:09]** nach Abschluss dieser Aktivitäten wird

**[04:12]** der Prozess fortgesetzt. Um dies zu

**[04:14]** erreichen, müssen die Sequenzflüsse

**[04:16]** wieder zusammengeführt werden. Somit

**[04:19]** dient der zweite Endgateway zur

**[04:24]** Synchronisation. Die Logik des

**[04:26]** parallelen Gateways lässt sich auch mit

**[04:28]** dem Tokenfluss

**[04:30]** veranschaulichen. Beim verzweigenden

**[04:32]** parallelen Gateway werden die Marken

**[04:34]** vervielfältigt.

**[04:37]** Über jeden ausgehenden Sequenzfluss wird

**[04:39]** eine Marke

**[04:41]** ausgegeben. Bei der Zusammenführung wird

**[04:43]** gewartet, bis auf jedem eingehenden

**[04:46]** Sequenzflüsse eine Marke angekommen ist.

**[04:49]** Sie werden wieder zu einer Marke

**[04:51]** verschmolzen und erst dann

**[04:53]** weitergeleitet.

**[05:10]** Anders als bei einer XR Verzweigung darf

**[05:13]** beim parallelen Gateway auf die

**[05:15]** Zusammenführung nicht verzichtet werden.

**[05:18]** Der zusammenführende Gateway ist

**[05:20]** zwingend nötig.

**[05:26]** Hier sehen Sie nun das inklusive

**[05:28]** Gateway. Beim inklusiven Gateway, dem Or

**[05:31]** Gateway, werden je nach Bedingung ein

**[05:34]** oder mehrere ausgehende Pfade

**[05:36]** fortgesetzt.

**[05:38]** In unserem Beispiel können bei der

**[05:40]** Evaluation eines Angebots Offerten

**[05:42]** eingeholt werden. Je nachdem bei welchen

**[05:45]** Lieferanten das Produkt erhältlich ist,

**[05:48]** werden verschiedene Offerten eingeholt.

**[05:50]** So können nur bei einem, bei zwei oder

**[05:53]** bei allen drei Lieferanten Angebote

**[05:55]** angefordert werden. Es muss jedoch

**[05:58]** mindestens eine Option gewählt werden,

**[06:00]** sonst wird der Prozess nicht

**[06:01]** fortgesetzt.

**[06:03]** Das inklusive Gateway entspricht einer

**[06:05]** oder Bedingung und wird als Raute mit

**[06:08]** Kreis in der Mitte

**[06:13]** dargestellt. Bei der Zusammenführung

**[06:16]** mittels eines inklusiven Gateways wird

**[06:18]** auf so viele Marken gewartet, wie

**[06:20]** aufgrund der vorangehenden

**[06:22]** Sequenzflusslogik noch ankommen können.

**[06:25]** Somit kann das inklusive Gateway auch

**[06:27]** eine synchronisierende Wirkung

**[06:35]** haben. Als nächstes betrachten wir das

**[06:38]** ereignisbasierte

**[06:40]** Gateway. Das ereignisbasierte Gateway

**[06:43]** verhält sich ähnlich wie ein exklusives

**[06:45]** Gateway. Allerdings wird es durch ein

**[06:48]** Ereignis ausgelöst und nicht durch eine

**[06:50]** Aktivität. In der Regel folgen dem

**[06:53]** Ereignisbasierten Gateway zwei oder

**[06:55]** mehrere

**[06:57]** Zwischenereignisse. Der gewählte Pfad

**[06:59]** hängt davon ab, welches auf das Gateway

**[07:01]** folgende Ereignis zuerst eintrifft. Das

**[07:04]** Symbol ist rautenförmig mit einem

**[07:06]** doppelten Kreis und einem Fünfeck in der

**[07:10]** Mitte. Ein Beispiel für die Verwendung

**[07:12]** dieses Gateways sehen Sie

**[07:15]** hier. Nachdem eine Rechnung verschickt

**[07:18]** wurde, wird auf die Zahlung gewartet. Je

**[07:21]** nachdem, welches Zwischenereignis zuerst

**[07:23]** eintritt, wird entweder eine Mahnung

**[07:25]** verschickt oder der Auftrag wird

**[07:35]** abgeschlossen. Hier sehen Sie das

**[07:37]** Ereignisbasierte exklusive

**[07:41]** Gateway. Das ereignisbasierte exklusive

**[07:44]** Gateway hat grundsätzlich die gleiche

**[07:47]** Bedeutung wie das ereignisbasierte

**[07:48]** Gateway. Allerdings steht es am Anfang

**[07:51]** eines Prozesses und darf keine

**[07:53]** eingehenden Sequenzflüsse haben. Es

**[07:56]** instanziiert einen neuen

**[07:59]** Token. Ein Beispiel für die Verwendung

**[08:01]** dieses Gateways sehen Sie hier.

**[08:06]** In einem Auftragsprozess wird zwischen

**[08:08]** großen und kleinen Aufträgen

**[08:10]** unterschieden. Je nachdem, ob der

**[08:12]** eingehende Auftrag groß oder klein ist,

**[08:15]** wird ein unterschiedlicher Pfad

**[08:29]** gewählt. Nun betrachten wir das

**[08:32]** ereignisbasierte Parallele Gateway.

**[08:34]** Dieses steht wie das exklusive

**[08:36]** Ereignisgesteuerte Gateway am Anfang

**[08:39]** eines Prozesses und instanziert einen

**[08:41]** neuen Token. Der Prozess startet erst,

**[08:45]** wenn alle nachfolgenden Ereignisse

**[08:47]** erfüllt sind. Das Gateway wird als Raute

**[08:50]** mit einem Kreis und einem leeren Plus in

**[08:52]** der Mitte

**[08:54]** dargestellt. Hier sehen Sie ein

**[08:56]** Verwendungsbeispiel für dieses Gateway.

**[09:01]** Hier kann mit dem Task Projekt

**[09:03]** bearbeiten erst gestartet werden, wenn

**[09:05]** sowohl die Freigabe für Zeitplan sowie

**[09:08]** das Budget eingegangen

**[09:17]** sind. Zum Schluss betrachten wir noch

**[09:20]** das komplexe Gateway. Dieses ermöglicht

**[09:23]** die Definition von komplexen

**[09:25]** Verzweigungsregeln, welche nicht durch

**[09:27]** andere Gateway-Arten gelöst werden

**[09:28]** können. Die genaue Aufgabe des Gateways

**[09:31]** wird mittels Textanmerkung

**[09:33]** konkretisiert. Das Gateway wird als

**[09:36]** Raute mit einem Asterisk in der Mitte

**[09:39]** dargestellt. Ein Beispiel für die

**[09:41]** Verwendung dieses Gateways sehen Sie

**[09:44]** hier. Hier geht es um eine

**[09:47]** Werbekampagne, welche gestartet werden

**[09:49]** soll. Dabei kann das Produkt über

**[09:51]** Zeitung, Fernsehen und Internet beworben

**[09:54]** werden. Mit dem komplexen Gateway kann

**[09:57]** definiert werden, dass jeweils

**[09:58]** mindestens zwei der drei Kanäle genutzt

**[10:01]** werden

**[10:08]** sollen. Nun wissen Sie das Wesentliche

**[10:10]** über die Funktion von Gateways in BPMN

**[10:13]** 2.0.

**[10:15]** Auf unserer Seite finden Sie weitere

**[10:17]** Videos und Unterlagen zu anderen Themen

**[10:20]** in Bpmn.

**[10:21]** Vielen Dank für ihr Interesse.

