
[[_TOC_]]

# Arbeitsumgebung

Ab dem ersten Praktikum im ersten Semester benötigen Sie eine auf [Java](http://www.oracle.com/technetwork/java/javase/overview/index.html) und [Eclipse](http://www.eclipse.org) basierende Arbeitsumgebung. Diese ist in den Computerpools zwar installiert, es empfiehlt sich jedoch **dringend**, sie auf Ihrem privaten Computer ebenfalls einzurichten. Im Optimalfall verfügen Sie über ein Laptop, welches Sie stets in der Hochschule dabei haben. Auf diesem sollten Sie die Arbeitsumgebung einrichten.

## Einrichtung Java
Falls nötig (Java Programme in Eclipse laufen nicht und Eclipse meldet, dass keine Laufzeitumgebung (JRE) existiert): Laden Sie das Java Development Kit (JDK) der Java Standard Edition (Java SE) von

http://www.oracle.com/technetwork/java/javase/downloads/index.html

## Eclipse
Installieren Sie die Version **Eclipse IDE for Java Developers** von

http://www.eclipse.org/downloads/packages/

[![HowTo Eclipse installieren Strukturierte und objektorientierte Programmierung](https://img.youtube.com/vi/6J9nkFDs464/0.jpg)](https://www.youtube.com/watch?v=6J9nkFDs464 "HowTo Eclipse installieren Strukturierte und objektorientierte Programmierung")

### Erste Einrichtung

[![HowTo Eclipse erster Start](https://img.youtube.com/vi/VWsIyUEqDfc/0.jpg)](https://www.youtube.com/watch?v=VWsIyUEqDfc "HowTo Eclipse erster Start")

#### Workspace festlegen
Beim ersten Start von Eclipse (und evtl. auch bei weiteren Starts) werden Sie nach dem Ort des Workspace gefragt. Im Workspace liegen alle administrativen Daten Ihrer Projekte und - falls Sie die Standardeinstellungen beibehalten - auch Ihre Projekte selbst. Legen Sie für den Workspace ein neues Verzeichnis an einem Ort im Dateisystem an, den sie leicht wiederfinden. Eclipse schlägt meist vor, dass ein neuer Workspace mit dem Namen "workspace" in Ihrem Benutzerverzeichnis angelegt wird. Das ist üblicherweise eine gute Wahl.

#### Zeichenkodierung
Achten Sie darauf, dass die Zeichenkodierung von Eclipse auf UTF-8 eingestellt ist:

 Einstellungen -> General -> Workspace -> Text file encoding -> Other -> UTF-8

Einstellungen öffnen:
* Mac: Command Komma oder Menü Eclipse > Einstellungen
* Windows: Menü Window > Preferences

#### Zeilennummern einblenden
1. Eclipse-Einstellungen öffnen (nicht die Projekteinstellungen)
* Mac: Command Komma
* Windows: Menü Window > Preferences
* Linux: Wenn Sie Linux verwenden finden Sie das auch selbst heraus
2. im linken Navigationsbereich General öffnen
1. im linken Navigationsbereich Editors öffnen
1. im linken Navigationsbereich auf Text Editors klicken
1. die Option "Show line numbers" aktivieren
1. OK

### Projekte

#### Projekt neu anlegen

[![HowTo Eclipse erstes Projekt anlegen](https://img.youtube.com/vi/2ONyyddA_aw/0.jpg)](https://www.youtube.com/watch?v=2ONyyddA_aw "HowTo Eclipse erstes Projekt anlegen")

Um in Eclipse Java-Dateien bearbeiten und ausführen zu können müssen diese einem Java-Projekt zugeordnet sein.

1. Menü File > New > Java Project
1. Im folgenden Dialog den Projektnamen eintragen
1. Finish klicken
1. Das Projekt liegt jetzt als neues Unterverzeichnis im Workspace

#### Projekt exportieren
Falls Sie Fragen zu Ihren Übungslösungen haben exportieren Sie Ihr Projekt bitte als Archiv und senden es per e-Mail ein:

Anleitung (PDF): [HowTo_export_eclipse_project.pdf](uploads/72bc0b1b30bea2c2efde83eb3c35ed34/HowTo_export_eclipse_project.pdf)

#### Projekt importieren
Falls Sie Ihre Lösungen von den Poolcomputern sichern wollen sollten Sie Ihr Projekt exportieren (s. o.) und dann zu Hause wieder importieren.

Anleitung (PDF): [HowTo_import_eclipse_project.pdf](uploads/d9920726a05f856124056f105e685017/HowTo_import_eclipse_project.pdf)

#### JUnit in Projekt einbinden
Bevor Sie [[http://junit.org|JUnit]] mit Eclipse verwenden können, müssen Sie die JUnit-Library in das Projekt einbinden:

[![HowTo Eclipse JUnit aktivieren](https://img.youtube.com/vi/nTtMI4KDJ8Y/0.jpg)](https://www.youtube.com/watch?v=nTtMI4KDJ8Y "HowTo Eclipse JUnit aktivieren")

### Nützliche Tips

#### Quellcode automatisch sauber formatieren
 Menü Source -> Format formatiert den Quelltext einmalig neu.

### Java Insel
[Eclipse im Speziellen](http://openbook.rheinwerk-verlag.de/javainsel/01_007.html#u1.7)
