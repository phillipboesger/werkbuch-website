# werkbuch.boesger.com

Statische Produktseite für Werkbuch, veröffentlicht über GitHub Pages aus `main`.

- `index.html` Produktseite, `app/` Installation für Mitarbeiter, `datenschutz.html`
- Impressum und Kontaktformular liegen auf boesger.com
- `site.css` Seitenlayout und Motion, `assets/site.js` ergänzt Scroll-Reveals, die Hero-Szene, die gestapelten Schritte, den Scroll-Zoom der Bilder (Ersatz für Browser ohne `animation-timeline`) und hochzählende Zahlen und pausiert Offscreen-Animationen. Ohne JavaScript und bei reduzierter Bewegung steht das fertige Bild
- `brand/` ist die vendorte Kopie des Bösger-Digital-Designsystems. Nicht von Hand bearbeiten, siehe `brand/VENDORED.md`.
- `assets/screens/` enthält Bildschirmfotos mit erfundenen Demodaten
- `assets/qr/google-play.svg` ist der statische QR-Code zum Google-Play-Eintrag

Wenn die App im Apple App Store verfügbar ist, den nicht verlinkten „Bald im App Store“-Block in `index.html` und `app/index.html` durch einen Link zur Store-Seite ersetzen. Die Google-Play-URL steht jeweils am Play-Card-Link. Apple-Badge- und QR-Assets sind aktuell nicht vorhanden.

Kein Tracking und keine externen Fonts oder Laufzeitdienste. JavaScript ist optional; Seiteninhalte bleiben ohne JavaScript sichtbar.

Lokal ansehen: `python3 -m http.server 8080`
