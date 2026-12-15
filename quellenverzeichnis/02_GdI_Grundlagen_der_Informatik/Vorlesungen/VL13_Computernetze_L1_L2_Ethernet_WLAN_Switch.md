# VL 13: Computernetze (Layer 1–2): Ethernet, Token Ring, WLAN, Hub, Bridge & Switch

- **Titel:** VL 13: Computernetze (Layer 1–2): Ethernet, Token Ring, WLAN, Hub, Bridge & Switch
- **Quellen-Herkunft & Dateistatus:**
  - Folien-PDF (vorhanden): [gdi-13.pdf](../../../slides/gdi/gdi-13.pdf)
  - Audio-MP3: Fehlt (`podcastScript` für Browser-TTS in `lectures.js` vorhanden)
  - Vorlesungsdaten & TTS-Skript: [lectures.js](../../../subjects/gdi/lectures.js) (`gdi-vl-13`, 7 Min)
- **Inhalt & Kernthemen:**
  - Ethernet (IEEE 802.3, Layer 1–2): Frame (64–1518 B), Präambel `55..D5` (LSB zuerst -> `...10101011`), 48-Bit-MAC, Typfeld (`0x0800` IPv4, `0x0806` ARP), CRC, CSMA/CD vs. Vollduplex.
  - Token Ring (IEEE 802.5) & WLAN (IEEE 802.11: Infrastruktur/Ad-hoc, CSMA/CA, Hidden Station + RTS/CTS, WPA3).
  - Hub (L1, Halbduplex) vs. Bridge (L2) vs. Switch (L2, Vollduplex: Cut-Through vs. Store-and-Forward).
- **Gebraucht für LERNEN:** Sicheres Unterscheiden von Layer-1- und Layer-2-Koppelgeräten.
- **Gebraucht für ÜBUNGEN & PRÜFUNGEN:** Häufige Probeklausur-Fallen (Hub->Switch erhöht Durchsatz, nicht zwingend Latenz; Switch hat keine IP pro Port).
