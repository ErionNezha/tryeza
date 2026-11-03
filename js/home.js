/* TRYEZA — home page */
"use strict";
(function () {
  const { R, DATA, t, esc, $, nowAL, addDays, fmtDate, relDay, toHHMM, cardHTML, coverHTML, bindFavs } = TRY;
  TRY.strings({
    sq: {
      "skip": "Kalo te përmbajtja", "h.eyebrow": "Shqipëri · {n} restorante · {m} menu zyrtare", "h.title": "Ku hamë <em>sonte?</em>",
      "h.lead": "Shiko menunë e vërtetë me çmime, kontrollo nëse është hapur dhe kërko tavolinë direkt te restoranti me WhatsApp ose telefon. Pa llogari, pa komision.",
      "s.where": "Ku?", "s.any": "Kudo", "s.date": "Data", "s.time": "Ora", "s.party": "Persona", "s.go": "Kërko", "s.anytime": "Çdo orë",
      "c.title": "Sipas qytetit", "c.all": "Të gjitha →", "c.count": "{n} restorante",
      "m.title": "Me menu zyrtare", "m.sub": "Çmimet janë marrë nga faqet zyrtare të restoranteve dhe kontrolluar një nga një.",
      "how.title": "Si funksionon", "how.more": "Pyetje të shpeshta →",
      "how.1t": "Zgjidh", "how.1": "Filtro sipas qytetit, kuzhinës, çmimit dhe orarit. Shiko menunë dhe çmimet para se të shkosh.",
      "how.2t": "Kërko tavolinë", "how.2": "Zgjidh ditën, orën dhe numrin e personave. Tryeza përgatit mesazhin dhe e dërgon me WhatsApp-in tënd te restoranti.",
      "how.3t": "Merr konfirmim", "how.3": "Restoranti të përgjigjet direkt. Kërkesat ruhen te “Rezervimet e mia” në këtë pajisje, me kujtesë kalendari.",
      "how.note": "<b>Pa premtime false:</b> Tryeza nuk është e lidhur me sistemin e restoranteve, ndaj nuk tregon “tavolina të lira”. Rezervimi konfirmohet vetëm kur të përgjigjet restoranti.",
    },
    en: {
      "skip": "Skip to content", "h.eyebrow": "Albania · {n} restaurants · {m} official menus", "h.title": "Where are we eating <em>tonight?</em>",
      "h.lead": "Read the real menu with prices, check whether it's open and request a table straight from the restaurant via WhatsApp or phone. No account, no commission.",
      "s.where": "Where?", "s.any": "Anywhere", "s.date": "Date", "s.time": "Time", "s.party": "Guests", "s.go": "Search", "s.anytime": "Any time",
      "c.title": "By city", "c.all": "See all →", "c.count": "{n} restaurants",
      "m.title": "With official menus", "m.sub": "Prices taken from each restaurant's own website and checked one by one.",
      "how.title": "How it works", "how.more": "FAQ →",
      "how.1t": "Choose", "how.1": "Filter by city, cuisine, price and opening hours. Check the menu and prices before you go.",
      "how.2t": "Request a table", "how.2": "Pick the day, time and party size. Tryeza writes the message and sends it from your WhatsApp to the restaurant.",
      "how.3t": "Get confirmed", "how.3": "The restaurant replies to you directly. Requests are kept under “My bookings” on this device, with a calendar reminder.",
      "how.note": "<b>No false promises:</b> Tryeza isn't connected to restaurants' booking systems, so it never shows “free tables”. A booking is confirmed only when the restaurant replies.",
    },
  });
  TRY.chrome("home");
  const withMenu = R.filter(r => r.menu);
  $("[data-i18n='h.eyebrow']").textContent = t("h.eyebrow", { n: R.length, m: withMenu.length });

  /* search form */
  const now = nowAL();
  $("#sQ").insertAdjacentHTML("beforeend", DATA.qytetet.map(q => `<option value="${esc(q)}">${esc(q)}</option>`).join(""));
  $("#sD").innerHTML = Array.from({ length: 30 }, (_, i) => { const d = addDays(now.date, i); return `<option value="${d}">${i < 2 ? relDay(d) + " · " : ""}${esc(fmtDate(d))}</option>`; }).join("");
  const timeOpts = () => {
    const today = $("#sD").value === now.date; let html = `<option value="">${esc(t("s.anytime"))}</option>`;
    // same lead time as the restaurant page (slots() in js/core.js), so every offered time can be booked
    for (let m = 12 * 60; m <= 23 * 60; m += 30) if (!today || m > now.mins + 45) html += `<option>${toHHMM(m)}</option>`;
    const v = $("#sT").value; $("#sT").innerHTML = html; if ([...$("#sT").options].some(o => o.value === v)) $("#sT").value = v;
  };
  $("#sD").addEventListener("change", timeOpts); timeOpts();
  $("#sT").value = [...$("#sT").options].some(o => o.value === "20:00") ? "20:00" : "";
  $("#sP").innerHTML = Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}"${i === 1 ? " selected" : ""}>${i + 1}</option>`).join("");
  $("#search").addEventListener("submit", e => {
    e.preventDefault();
    const p = new URLSearchParams();
    if ($("#sQ").value) p.set("qytet", $("#sQ").value);
    p.set("data", $("#sD").value); if ($("#sT").value) p.set("ora", $("#sT").value); p.set("persona", $("#sP").value);
    location.href = "restorante.html?" + p.toString();
  });

  /* collage */
  const pics = ["tirana-mullixhiu", "durresi-meison-bistro", "shkodra-fisi"].map(TRY.byId).filter(r => r && r.fotot.length);
  $("#collage").innerHTML = pics.map(r => `<figure>${coverHTML(r, "hero")}</figure>`).join("");

  /* cities */
  $("#cities").innerHTML = DATA.qytetet.map(q => {
    const list = R.filter(r => r.qytet === q), ph = list.find(r => r.fotot.length);
    const img = ph ? `<img src="${esc(ph.fotot[ph.fotot.length - 1].file)}" alt="" loading="lazy">` : `<div class="cover-type" style="background:linear-gradient(135deg,#263a36,#3f6b62)"></div>`;
    return `<a class="city" href="restorante.html?qytet=${encodeURIComponent(q)}">${img}<span><b>${esc(q)}</b><small>${esc(t("c.count", { n: list.length }))}</small></span></a>`;
  }).join("");

  /* featured: official menus, one per city first, photos first */
  const seen = new Set(), feat = [];
  const pool = [...withMenu].sort((a, b) => (b.fotot.length > 0) - (a.fotot.length > 0));
  for (const r of pool) if (!seen.has(r.qytet)) { seen.add(r.qytet); feat.push(r); }
  for (const r of pool) if (feat.length < 6 && !feat.includes(r)) feat.push(r);
  $("#featured").innerHTML = feat.slice(0, 6).map(r => cardHTML(r)).join("");
  bindFavs($("#featured"));
})();
