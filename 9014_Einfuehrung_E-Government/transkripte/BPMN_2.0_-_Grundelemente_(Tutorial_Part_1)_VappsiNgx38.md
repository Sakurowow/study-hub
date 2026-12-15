# BPMN 2.0 -  Grundelemente (Tutorial Part 1)

- **Video-ID:** `VappsiNgx38`
- **URL:** https://www.youtube.com/watch?v=VappsiNgx38
- **Abschnitt:** 8. Prozessmanagement (2) – Videos Übung
- **Sprache:** de (automatisch (ASR))

## Transkript

**[00:05]** guten tag in diesem video werden ihnen

**[00:09]** verschiedenen grundelemente von bpmn 2.0

**[00:12]** anhand von beispielen anschaulich

**[00:14]** erklärt bpm entsteht für business

**[00:17]** process model and notation es ist eine

**[00:20]** standardisierte grafische modellierung

**[00:22]** sprache für die darstellung von

**[00:24]** geschäftsprozessen bpm erleichtert das

**[00:27]** gemeinsame verständnis für

**[00:29]** prozessmodellierung und hat sich in der

**[00:31]** praxis in letzter zeit stark verbreitet

**[00:35]** ich werde ihnen nun anhand eines

**[00:37]** einfachen prozesses die einzelnen

**[00:39]** elemente in der bpm notations 2.0

**[00:42]** erläutern

**[00:44]** als beispiel prozess sehen sie hier

**[00:46]** einen bestellvorgang die bestellung wird

**[00:49]** in der abteilung verkauf erfasst

**[00:53]** dabei

**[00:55]** nationen aus den vorhandenen stammdaten

**[00:57]** des kunden ein

**[01:00]** danach leitet die verkaufsabteilung die

**[01:03]** bestellung an die finanzabteilung weiter

**[01:07]** diese prüft die kreditwürdigkeit des

**[01:10]** kunden

**[01:11]** falls der kunde kreditwürdig ist wird

**[01:13]** die bestellung als warenlager

**[01:15]** weitergeleitet und dort bearbeitet

**[01:20]** wenn die ware auf lager ist wird der

**[01:23]** prozess fortgesetzt

**[01:24]** am schluss wird durch die

**[01:26]** finanzabteilung die rechnung verschickt

**[01:28]** nun werde ich ihnen die einzelnen

**[01:30]** grundelemente der bpmn modellierung

**[01:33]** erläutern

**[01:36]** die kreisförmigen elemente sind

**[01:39]** ereignisse jeder prozess enthält ein

**[01:42]** oder mehrere start und and ereignisse

**[01:44]** auch zwischen ereignisse innerhalb eines

**[01:47]** prozesses sind möglich die rand ab zeigt

**[01:50]** ob es sich um ein start zwischen oder

**[01:53]** and ereignis handelt statt elemente

**[01:55]** haben eine dünne linie und ereignisse

**[01:58]** eine dickere umrandung und zwischen

**[02:00]** ereignisse sind doppelt umrandet im

**[02:06]** beispiel prozess haben wir

**[02:07]** beispielsweise das staat ereignis

**[02:09]** bestellungseingang sowie die ereignisse

**[02:12]** bestellung abgeschlossen oder bei

**[02:14]** abbruch der bestellung das end ereignis

**[02:17]** bestellung fehlgeschlagen

**[02:22]** ein weiteres element

**[02:24]** in bpmn sind aktivitäten diese werden

**[02:27]** als rechtecke mit abgerundeten ecken

**[02:29]** dargestellt sie bezeichnen

**[02:31]** beispielsweise einzelne aufgaben

**[02:33]** innerhalb eines prozesses

**[02:36]** die aufgaben in unserem beispiel prozess

**[02:40]** sind

**[02:42]** bestellung

**[02:43]** fassen

**[02:45]** kreditwürdig

**[02:46]** prüfen

**[02:48]** bestellung durchführen und rechnungen

**[02:50]** verschicken

**[02:53]** außer den aufgaben gibt es noch diverse

**[02:55]** andere aktivitäts arten diese werden in

**[02:58]** einem späteren video genauer erläutert

**[03:02]** um die einzelnen elemente verbinden zu

**[03:05]** können werden konnektoren benötigt die

**[03:08]** am häufigsten benötigten konnektoren

**[03:10]** sind sequenz flüsse sie werden durch

**[03:12]** einen einfachen gerichteten pfeil

**[03:14]** dargestellt sie definieren die

**[03:16]** ausführungs abfolge von einzelnen

**[03:18]** aktivitäten innerhalb eines prozesses

**[03:24]** um innerhalb eines prozesses

**[03:26]** verzweigungen darzustellen werden

**[03:28]** gateways eingesetzt diese rautenförmigen

**[03:32]** elemente erlaubten die unterteilung oder

**[03:34]** zusammenführung von sequenz flüssen

**[03:39]** im beispiel sehen sie es oder gateways

**[03:44]** es wird gefragt ob der kunde

**[03:46]** kreditwürdig ist je nach ergebnis wird

**[03:49]** der eine oder andere pfad ausgeführt

**[03:52]** in einem separaten video werden ihnen

**[03:55]** die zahlreichen arten von gateways

**[03:57]** genauer erklärt

**[04:00]** eine weitere objekt gruppe in bpmn sind

**[04:03]** daten objekte ein prozess generiert oder

**[04:06]** benötigt während der abwicklung häufig

**[04:08]** daten

**[04:11]** im beispiel prozess sehen sie die

**[04:13]** kundendaten welche in den bestellprozess

**[04:15]** einfließen

**[04:16]** auch daten objekte wie e mails dokumente

**[04:19]** oder nachrichten zwischen teilnehmern

**[04:22]** welche innerhalb eines prozesses

**[04:24]** beteiligt sind können durch daten

**[04:26]** objekte dargestellt werden

**[04:27]** zur element gruppe daten finden sie

**[04:30]** ebenfalls ein separates video

**[04:34]** um zu sehen wo der prozess ausgeführt

**[04:37]** wird oder wer dafür zuständig ist werden

**[04:40]** puls und lanes verwendet puls

**[04:43]** repräsentieren per definition teilnehmer

**[04:46]** innerhalb einer kollaboration

**[04:48]** dies können beispielsweise

**[04:50]** organisationen oder rollen sein puls

**[04:53]** können weiter in einzelne lanes

**[04:55]** unterteilt werden lanes sind in bpmn

**[04:58]** nicht genauer definiert die definition

**[05:01]** liegt in der hand des modell ihres

**[05:03]** häufig sind es einzelne abteilungen

**[05:06]** innerhalb einer organisation oder

**[05:07]** einzelne systeme oder rollen

**[05:12]** im beispiel prozess repräsentiert der

**[05:15]** pool die organisation des prozesses und

**[05:18]** die einzelnen lanes die involvierten

**[05:20]** abteilungen innerhalb der organisation

**[05:27]** nun kennen sie alle grundelemente von

**[05:30]** bpmn 2.0

**[05:32]** sie finden auf unserer seite weitere

**[05:34]** videos und unterlagen zu bpmn 2.0

**[05:40]** für weitere fragen erreichen sie uns

**[05:42]** unter den jetzt eingeblendeten

**[05:44]** kontaktdaten

**[05:45]** vielen dank

