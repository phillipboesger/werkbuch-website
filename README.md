# werkbuch.boesger.com

Statische Produktseite für Werkbuch, veröffentlicht über GitHub Pages aus `main`.

- `index.html` Produktseite mit den Store-Links (Abschnitt `#laden`, am Handy wird der passende Store hervorgehoben), `app/` leitet nur noch auf `/#laden` weiter (alte Links und QR-Codes), `datenschutz.html`
- Impressum und Kontaktformular liegen auf boesger.com
- `site.css` Seitenlayout und Motion, `assets/site.js` ergänzt Scroll-Reveals, die Hero-Szene, die gestapelten Schritte, den Scroll-Zoom der Bilder (Ersatz für Browser ohne `animation-timeline`) und hochzählende Zahlen und pausiert Offscreen-Animationen. Ohne JavaScript und bei reduzierter Bewegung steht das fertige Bild
- `brand/` ist die vendorte Kopie des Bösger-Digital-Designsystems. Nicht von Hand bearbeiten, siehe `brand/VENDORED.md`.
- `assets/screens/` enthält Bildschirmfotos mit erfundenen Demodaten
- `assets/qr/google-play.svg` und `assets/qr/app-store.svg` sind die statischen QR-Codes zu den Store-Einträgen (erzeugt mit dem npm-Paket `qrcode`, Rand 1)

Die Store-URLs stehen in `index.html` am Link der Store-Karte. Die App ist im App Store nicht gelistet (Unlisted): nur über den Link oder QR-Code auffindbar, nicht über die Suche.

Kein Tracking und keine externen Fonts oder Laufzeitdienste. JavaScript ist optional; Seiteninhalte bleiben ohne JavaScript sichtbar.

Lokal ansehen: `python3 -m http.server 8080`
