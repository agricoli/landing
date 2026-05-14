# Agricoli — Landing

Pre-Launch-Seite für **Agricoli**, eine integrierte Lern-Umgebung für die deutsche Oberstufe.

→ Public Launch September 2026
→ Live: [agricoli.de](https://agricoli.de)

## Status

Wave 1 (Coming-Soon-Seite). Drei Folge-Waves geplant: volle Landing, Live-Demo via Expo Web, Polish-Schichten.

## Stack

- Single-File HTML, kein Build-Step
- Fonts: Fraunces · Geist · JetBrains Mono (Google Fonts)
- Design-Tokens 1:1 aus dem internen Klio-Design-System v2
- Deployment: Vercel
- DNS: `agricoli.de`

## Lokal anschauen

```bash
python -m http.server 8000
# http://localhost:8000
```

## Wave 1 — Was diese Datei tut

- Hero mit Tagline + Fraunces-Italic-Akzent
- Warteliste mit Pseudo-Capture (kein Backend, kein Storage)
- DSGVO-Footer-Stub (Impressum + Datenschutz „in Vorbereitung")

## Was als Nächstes kommt

### Wave 2 — Volle Landing (Tag 2–4)
Hero · Compound-Value-Story · 5 Marketing-Anker als Cards · Founder-Block · Roadmap-Teaser · DSGVO-Footer mit echtem Impressum + Datenschutzerklärung.

### Wave 3 — Live-Demo (Tag 5–7)
Expo-Web-Build der Mobile-App auf `demo.agricoli.de`, eingebettet in iPhone-Frame auf Desktop, Guest-Mode-Bypass.

### Wave 4 — Polish (Tag 7–9)
Animierter Hero · Screenshot-Galerie · Press-Kit-Sektion.

### Wave 5 — Anträge (Tag 9–10)
AWS Activate Founders ($1k) · Google for Startups Cloud Bootstrap Tier ($2k).

## Beehiiv-Integration (TODO Wave 2)

Pseudo-Capture-Form in `index.html` ersetzen durch:

```html
<!-- Beehiiv Embed -->
<iframe src="https://embeds.beehiiv.com/<form-id>" frameborder="0" scrolling="no" style="..."></iframe>
```

oder native Form mit `action="https://api.beehiiv.com/v2/publications/<pub-id>/subscriptions"` (POST).

## Lizenz

Proprietary. Alle Rechte vorbehalten.
