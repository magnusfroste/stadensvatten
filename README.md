# Stadens vatten

Statisk skolapp: tekniska system i staden — vattnets väg från sjö till kran och tillbaka via
reningsverket, återvinning av glas, papper, metall och matavfall, och hur vatten, avlopp och sopor
förändrats över tid. Teknik åk 4–6, Lgr22 TK.4-6.1.1.

- `public/` – appen (index.html, styles.css, app.js, data.js, ikoner, `ljud/` med mp3 + lines.js + rosten.js)
- `public/data.js` – all text appen säger, inklusive frågor och förklaringar; `mp3.py` läser samma fil
- `mp3.py` – genererar röst (omni via Shipholms rösttjänst) för varje mening
- `gor_ikon.py` – ritar ikonerna (droppe med våg, blå)
- `verify.cjs` – `node verify.cjs`: facit, fakta, rösttäckning, inget `speechSynthesis`, Lgr22-citat
- `Dockerfile` + `deploy/nginx.conf` – nginx serverar `public/`

Publicerad på https://stadensvatten.shipholm.dev/
