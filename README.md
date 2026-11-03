# Tryeza — restorante në Shqipëri, menu të vërteta, rezervim direkt

Tryeza është një faqe statike (HTML/CSS/JS, pa build step, pa server) për të gjetur restorante në Tiranë, Durrës, Shkodër, Korçë dhe Sarandë, për të parë **menutë zyrtare me çmime** dhe për t'i dërguar restorantit një **kërkesë për tavolinë** me WhatsApp ose telefon.

**Live:** https://erionnezha.github.io/tryeza/

## Çfarë bën

- **24 restorante**, 11 prej tyre me menu të plotë zyrtare (973 pjata), të marra nga faqet ose PDF-të zyrtare të restoranteve dhe të kontrolluara më 3 nëntor 2026. Çdo menu tregon burimin dhe datën.
- **Verifikim i dukshëm:** telefoni, adresa dhe orari shënohen “✓ verifikuar” vetëm kur janë kontrolluar në burimin zyrtar; përndryshe “pa verifikuar”.
- **Orari në kohë reale** (ora e Shqipërisë, `Europe/Tirane`), përfshirë oraret pas mesnate dhe me pushim në mes.
- **Kërkim** sipas emrit, kuzhinës ose pjatës (p.sh. “tavë kosi” gjen restorantet që e kanë në menu), me filtra për qytetin, çmimin, “hapur tani”, “me menu” dhe të preferuarat. Filtrat ruhen në URL.
- **Kërkesë për tavolinë:** persona → datë (restoranti mbyllur = çaktivizuar) → orë (nga orari i restorantit) → preferenca → emri/telefoni. Mesazhi dërgohet nga WhatsApp-i i mysafirit te restoranti; restoranti e konfirmon. Kërkesa është “I përgatitur” derisa të hapet WhatsApp ose telefoni. Pa “tavolina të lira” të shpikura.
- **Rezervimet e mia:** statuset (në pritje / konfirmuar / anuluar / kaloi), ridërgim, anulim me mesazh gati, ftesë kalendari `.ics`.
- Shqip / English, light + dark mode, responsive, punon offline për faqet e hapura (service worker).

## Struktura

```
index.html          Kreu: kërkimi, qytetet, restorante me menu
restorante.html     Lista me filtra (js/list.js)
restorant.html      Faqja e restorantit: info, orari, menuja, kërkesa (js/restaurant.js)
restorant-<id>.html Një faqe për çdo restorant me titullin dhe tags e lidhjeve (gjeneruar, mos e ndrysho dorazi)
tools/build-restaurant-pages.mjs   Gjeneron restorant-<id>.html dhe sitemap.xml nga js/restaurants.js
rezervimet.html     Rezervimet e mia (js/bookings.js)
faq.html            Si funksionon
kredite.html        Burimet e të dhënave dhe kreditë e fotove
js/core.js          i18n, ora e Shqipërisë, oraret, ruajtja, WhatsApp, UI e përbashkët
js/restaurants.js   Të dhënat e restoranteve (me `verifikuar`, `burim`, `menu.url`)
js/menus.js         Menutë zyrtare: [kategoria, [[emri, çmimi në lekë | null, njësia?]]]
css/site.css        Design system
tests/check.mjs     Kontrollet e të dhënave dhe logjikës
```

## Ekzekutimi lokal

```bash
python -m http.server 8000
```

Hap http://localhost:8000

## Testet

```bash
node tests/check.mjs
```

## Përditësimi i një menuje

Ndrysho artikujt te `js/menus.js` dhe numrin `menu.nr` te `js/restaurants.js` (testi kontrollon që përputhen). Përditëso `menu.data` kur e kontrollon sërish me burimin.

## Pas çdo ndryshimi te restorantet

Pas çdo ndryshimi në `js/restaurants.js` ekzekuto:

```bash
node tools/build-restaurant-pages.mjs
```

Kjo rigjeneron faqet `restorant-<id>.html` dhe `sitemap.xml`. `node tests/check.mjs` dështon nëse ato nuk përputhen me të dhënat.

## Licenca

MIT, shih `LICENSE`. Krijuar nga **Erion Nezha**. Fotot u përkasin autorëve të shënuar te `kredite.html`.
