/* TRYEZA — restaurant page: details, official menu, booking request */
"use strict";
(function () {
  const T_ = TRY, { t, esc, $, $$, norm, fmtLek, nowAL, addDays, dowOf, fmtDate, relDay, DAYS_SHORT, status, slots, hoursTable, intervals } = T_;
  T_.strings({
    sq: {
      "nf.t": "Restoranti nuk u gjet", "nf.d": "Lidhja mund të jetë e vjetër. Shiko listën e plotë.", "nf.b": "Të gjitha restorantet",
      "r.share": "Shpërndaj", "r.call": "Telefono", "r.dir": "Udhëzime", "r.web": "Faqja zyrtare", "r.descEn": "",
      "r.about": "Rreth restorantit", "r.info": "Informacion", "r.addr": "Adresa", "r.phone": "Telefoni", "r.hours": "Orari", "r.map": "Hape në Google Maps",
      "r.wa": "WhatsApp", "r.ver": "✓ verifikuar", "r.unver": "pa verifikuar", "r.verTip": "Kontrolluar nga burimi zyrtar më {d}", "r.unverTip": "Nga burime publike; konfirmoje me restorantin",
      "r.hoursUnknown": "Restoranti nuk e publikon orarin. Telefono para se të shkosh.", "r.zones": "Ambientet", "r.zonesTxt": "{z}",
      "r.menu": "Menuja", "r.menuSearch": "Kërko në menu…", "r.menuAll": "Të gjitha", "r.menuShowAll": "Shfaq gjithë menunë ({n} pjata)",
      "r.menuSrc": "Burimi: {s} · kontrolluar më {d}.", "r.menuNoPrice": "pyet", "r.menuNone": "Ky restorant nuk e publikon menunë online. Pyet për menunë kur të rezervosh.",
      "r.menuNo": "Asnjë pjatë nuk përputhet me “{q}”.", "r.menuNote": "Çmimet mund të ndryshojnë — menuja e restorantit ka përparësi.",
      "r.near": "Në të njëjtin qytet", "r.photoBy": "Foto",
      "b.title": "Kërko tavolinë", "b.sub": "Falas. Kërkesa i shkon restorantit me WhatsApp ose telefon.", "b.party": "Persona", "b.big": "Për grupe mbi 12 persona telefono direkt restorantin.",
      "b.date": "Data", "b.time": "Ora", "b.zone": "Ku preferon të ulesh?", "b.name": "Emri", "b.namePh": "Emri dhe mbiemri", "b.phone": "Telefoni yt", "b.phonePh": "+355 6X XXX XXXX",
      "b.notes": "Shënime (opsionale)", "b.notesPh": "Ditëlindje, karrige fëmijësh, alergji…", "b.submit": "Përgatit kërkesën", "b.closedDay": "mbyllur",
      "b.noSlots": "S'ka më orare për këtë ditë. Zgjidh një ditë tjetër.", "b.approx": "Orari i restorantit nuk është konfirmuar — oret janë orientuese.",
      "b.pick": "Zgjidh një orë", "b.sum": "{p} · {d} · ora {t}",
      "b.errTime": "Zgjidh orën.", "b.errName": "Shkruaj emrin (të paktën 2 shkronja).", "b.errPhone": "Shkruaj një numër telefoni të vlefshëm.",
      "b.fine": "Tryeza nuk merr pagesë dhe nuk ndan të dhënat e tua. Kërkesa ruhet vetëm në këtë pajisje derisa ta dërgosh ti te restoranti.",
      "d.title": "Kërkesa është gati", "d.lead": "Dërgoja restorantit që të ta konfirmojë. Tavolina nuk është e rezervuar derisa të përgjigjen.",
      "d.wa": "Dërgo me WhatsApp", "d.call": "Telefono {p}", "d.copy": "Kopjo mesazhin", "d.ics": "Shto në kalendar", "d.my": "Rezervimet e mia", "d.again": "Kërkesë e re",
      "d.noWa": "Ky numër nuk është celular, ndaj telefono ose dërgo SMS me mesazhin e kopjuar.", "d.sent": "Pasi restoranti të konfirmojë, shënoje “Konfirmuar” te Rezervimet e mia.",
      "m.book": "Kërko tavolinë",
    },
    en: {
      "nf.t": "Restaurant not found", "nf.d": "The link may be out of date. See the full list.", "nf.b": "All restaurants",
      "r.share": "Share", "r.call": "Call", "r.dir": "Directions", "r.web": "Official website", "r.descEn": "Description in Albanian.",
      "r.about": "About", "r.info": "Information", "r.addr": "Address", "r.phone": "Phone", "r.hours": "Opening hours", "r.map": "Open in Google Maps",
      "r.wa": "WhatsApp", "r.ver": "✓ verified", "r.unver": "unverified", "r.verTip": "Checked against the official source on {d}", "r.unverTip": "From public listings; confirm with the restaurant",
      "r.hoursUnknown": "The restaurant doesn't publish its hours. Call before you go.", "r.zones": "Seating", "r.zonesTxt": "{z}",
      "r.menu": "Menu", "r.menuSearch": "Search the menu…", "r.menuAll": "All", "r.menuShowAll": "Show the full menu ({n} dishes)",
      "r.menuSrc": "Source: {s} · checked on {d}.", "r.menuNoPrice": "ask", "r.menuNone": "This restaurant doesn't publish its menu online. Ask about it when you book.",
      "r.menuNo": "No dish matches “{q}”.", "r.menuNote": "Prices may change — the restaurant's own menu takes precedence.",
      "r.near": "More in this city", "r.photoBy": "Photo",
      "b.title": "Request a table", "b.sub": "Free. Your request goes to the restaurant by WhatsApp or phone.", "b.party": "Guests", "b.big": "For groups over 12, call the restaurant directly.",
      "b.date": "Date", "b.time": "Time", "b.zone": "Where would you like to sit?", "b.name": "Name", "b.namePh": "Full name", "b.phone": "Your phone", "b.phonePh": "+355 6X XXX XXXX",
      "b.notes": "Notes (optional)", "b.notesPh": "Birthday, high chair, allergies…", "b.submit": "Prepare request", "b.closedDay": "closed",
      "b.noSlots": "No more times left for this day. Pick another day.", "b.approx": "The restaurant's hours aren't confirmed — times are indicative.",
      "b.pick": "Pick a time", "b.sum": "{p} · {d} · {t}",
      "b.errTime": "Pick a time.", "b.errName": "Enter your name (at least 2 letters).", "b.errPhone": "Enter a valid phone number.",
      "b.fine": "Tryeza takes no payment and doesn't share your data. The request is stored only on this device until you send it to the restaurant.",
      "d.title": "Your request is ready", "d.lead": "Send it to the restaurant so they can confirm. The table isn't booked until they reply.",
      "d.wa": "Send on WhatsApp", "d.call": "Call {p}", "d.copy": "Copy message", "d.ics": "Add to calendar", "d.my": "My bookings", "d.again": "New request",
      "d.noWa": "This number isn't a mobile, so call or text it the copied message.", "d.sent": "Once the restaurant confirms, mark it “Confirmed” under My bookings.",
      "m.book": "Request a table",
    },
  });

  const P = new URLSearchParams(location.search);
  // works for ?id= links (restorant.html) and for the per-restaurant pages (restorant-<id>.html)
  const r = T_.byId(P.get("id") || ((location.pathname.match(/\/restorant-([^/]+)\.html$/) || [])[1] || null));
  const main = $("#main");
  T_.chrome("rest");
  if (!r) {
    document.title = t("nf.t") + " — Tryeza";
    main.innerHTML = `<div class="wrap section"><div class="empty"><h3>${esc(t("nf.t"))}</h3><p>${esc(t("nf.d"))}</p><a class="btn btn-primary" href="restorante.html">${esc(t("nf.b"))}</a></div></div>`;
    return;
  }

  /* ---------- SEO ---------- */
  const BASE = "https://erionnezha.github.io/tryeza/";
  const pageUrl = BASE + "restorant-" + encodeURIComponent(r.id) + ".html";
  document.title = `${r.emer}, ${r.qytet} — menu, orari & rezervim · Tryeza`;
  const meta = (sel, v) => { const el = document.head.querySelector(sel); if (el) el.setAttribute("content", v); };
  // same cut as tools/build-restaurant-pages.mjs, which writes these tags into the static page too
  const blurb = s => s.length <= 160 ? s : s.slice(0, 160).replace(/\s+\S*$/, "") + "…";
  meta('meta[name="description"]', blurb(r.pershkrim));
  meta('meta[property="og:title"]', r.emer + " — Tryeza");
  if (r.fotot[0]) meta('meta[property="og:image"]', BASE + r.fotot[0].file);
  document.head.querySelector('link[rel="canonical"]').href = pageUrl;
  const DN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const ld = { "@context": "https://schema.org", "@type": "Restaurant", name: r.emer, url: pageUrl, description: r.pershkrim, servesCuisine: r.kuzhina, priceRange: "€".repeat(r.cmim), telephone: r.telefon,
    address: { "@type": "PostalAddress", streetAddress: r.adrese, addressLocality: r.qytet, addressCountry: "AL" }, acceptsReservations: true };
  if (r.fotot[0]) ld.image = BASE + r.fotot[0].file;
  if (r.menu) ld.hasMenu = r.menu.url;
  if (r.orare) ld.openingHoursSpecification = Object.entries(r.orare).flatMap(([d, list]) => list.map(([o, c]) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: DN[d], opens: o, closes: c })));
  const s = document.createElement("script"); s.type = "application/ld+json"; s.textContent = JSON.stringify(ld); document.head.appendChild(s);

  /* ---------- page ---------- */
  const st = status(r);
  const verDate = fmtDate(T_.DATA.verifikuarMe, { year: true });
  const vmark = ok => ok ? `<span class="verified" title="${esc(t("r.verTip", { d: verDate }))}">${esc(t("r.ver"))}</span>` : `<span class="unverified" title="${esc(t("r.unverTip"))}">${esc(t("r.unver"))}</span>`;
  const mapUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(r.emer + ", " + r.adrese);
  const mobile = T_.isMobileAL(r.telefon);
  const gallery = r.fotot.length
    ? r.fotot.slice(0, 3).map((f, i) => `<figure><img src="${esc(f.file)}" alt="${esc(r.emer)}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async"><figcaption>${esc(t("r.photoBy"))}: ${f.url ? `<a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.autor || f.burim)}</a>` : esc(f.autor || f.burim)}${f.license ? " · " + esc(f.license) : ""}</figcaption></figure>`).join("")
    : `<figure>${T_.coverHTML(r, "hero")}</figure>`;
  const ht = hoursTable(r);
  const today = nowAL();
  const zoneNames = r.zona.map(z => t("zone." + z)).join(", ");

  main.innerHTML = `
  <div class="wrap r-hero">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="restorante.html">${esc(t("nav.rest"))}</a> / <a href="restorante.html?qytet=${encodeURIComponent(r.qytet)}">${esc(r.qytet)}</a> / <span>${esc(r.emer)}</span></nav>
    <div class="gallery${r.fotot.length < 2 ? " single" : ""}">${gallery}</div>
    <div class="r-title">
      <div>
        <h1>${esc(r.emer)}</h1>
        <div class="r-sub">${T_.badgeHTML(st)}<span>${esc(r.qytet)}${r.lagje ? " · " + esc(r.lagje) : ""}</span><span title="${esc(t("price." + r.cmim))}"><b>${"€".repeat(r.cmim)}</b> ${esc(t("price." + r.cmim))}</span><span>${r.kuzhina.map(esc).join(" · ")}</span></div>
      </div>
      <div class="r-actions">
        <button class="btn btn-ghost btn-sm" type="button" id="favBtn" aria-pressed="${T_.isFav(r.id)}">${T_.ICON.heart.replace("<svg", '<svg width="16" height="16"')}<span>${esc(t("fav.add"))}</span></button>
        <button class="btn btn-ghost btn-sm" type="button" id="shareBtn">${esc(t("r.share"))}</button>
      </div>
    </div>
    <div class="r-layout">
      <div>
        <section class="r-section">
          <h2>${esc(t("r.about"))}</h2>
          <p>${esc(r.pershkrim)}</p>${T_.lang() === "en" ? `<p class="muted" style="font-size:.85rem">${esc(t("r.descEn"))}</p>` : ""}
        </section>
        <section class="r-section">
          <h2>${esc(t("r.info"))}</h2>
          <div class="facts">
            <div class="fact"><div class="lbl">${esc(t("r.addr"))} ${vmark(r.verifikuar.adrese)}</div><div class="v">${esc(r.adrese)}</div><a href="${mapUrl}" target="_blank" rel="noopener">${esc(t("r.map"))} →</a></div>
            <div class="fact"><div class="lbl">${esc(t("r.phone"))} ${vmark(r.verifikuar.telefon)}</div><div class="v"><a href="${T_.telHref(r.telefon)}">${esc(r.telefon)}</a></div>${mobile ? `<a href="${T_.waHref(r.telefon)}" target="_blank" rel="noopener">${esc(t("r.wa"))} →</a>` : ""}${r.web ? `<div><a href="${esc(r.web)}" target="_blank" rel="noopener">${esc(t("r.web"))} →</a></div>` : ""}</div>
            <div class="fact"><div class="lbl">${esc(t("r.hours"))} ${r.orare ? vmark(r.verifikuar.orar) : ""}</div>${ht ? `<table class="hours"><tbody>${ht.map(h => `<tr class="${h.dow === today.dow ? "today" : ""}"><td>${esc(h.name)}</td><td>${esc(h.text)}</td></tr>`).join("")}</tbody></table>` : `<div class="v muted">${esc(t("r.hoursUnknown"))}</div>`}</div>
            <div class="fact"><div class="lbl">${esc(t("r.zones"))}</div><div class="v">${esc(zoneNames)}</div></div>
          </div>
        </section>
        <section class="r-section" id="menu">
          <h2>${esc(t("r.menu"))}</h2>
          <div id="menuBox"></div>
        </section>
        <section class="r-section"><h2>${esc(t("r.near"))}</h2><div class="grid" id="near"></div></section>
      </div>
      <aside id="rezervo"><div class="book" id="book"></div></aside>
    </div>
  </div>
  <div class="mobile-book"><a class="btn btn-ghost" href="${T_.telHref(r.telefon)}">${esc(t("r.call"))}</a><a class="btn btn-primary" href="#rezervo">${esc(t("m.book"))}</a></div>`;
  document.body.classList.add("has-mobile-book");

  $("#favBtn").onclick = e => e.currentTarget.setAttribute("aria-pressed", String(T_.toggleFav(r.id)));
  $("#shareBtn").onclick = async () => {
    const data = { title: r.emer + " — Tryeza", text: r.emer + ", " + r.qytet, url: pageUrl };
    if (navigator.share) { try { await navigator.share(data); return; } catch (e) { if (e && e.name === "AbortError") return; } }
    T_.copy(pageUrl);
  };

  /* ---------- menu ---------- */
  const M = (window.TRYEZA_MENUS || {})[r.id];
  const box = $("#menuBox");
  if (!M) {
    box.innerHTML = `<p class="note">${esc(t("r.menuNone"))}</p>`;
  } else {
    const total = M.reduce((n, [, it]) => n + it.length, 0);
    const slug = k => "mc-" + norm(k).replace(/[^a-z0-9]+/g, "-");
    box.innerHTML = `
      <div class="menu-tools"><div class="search-box">${T_.ICON.search}<label class="sr-only" for="mq">${esc(t("r.menuSearch"))}</label><input class="input" id="mq" type="search" placeholder="${esc(t("r.menuSearch"))}" autocomplete="off"></div></div>
      <div class="menu-cats"><div class="chips scroll" id="mcats">${M.map(([k]) => `<a class="chip" href="#${slug(k)}">${esc(k)}</a>`).join("")}</div></div>
      <div class="menu-body${total > 40 ? " collapsed" : ""}" id="mbody"></div>
      ${total > 40 ? `<div class="menu-more"><button class="btn btn-ghost" type="button" id="mall">${esc(t("r.menuShowAll", { n: total }))}</button></div>` : ""}
      <p class="menu-src">${esc(t("r.menuSrc", { s: r.menu.burim, d: fmtDate(r.menu.data, { year: true }) }))} <a href="${esc(r.menu.url)}" target="_blank" rel="noopener">${esc(r.menu.url.replace(/^https?:\/\//, "").slice(0, 60))}</a><br>${r.menu.shenim ? esc(r.menu.shenim) + " " : ""}${esc(t("r.menuNote"))}</p>`;
    const price = i => i[1] == null ? `<span class="p na">${esc(t("r.menuNoPrice"))}</span>` : `<span class="p">${fmtLek(i[1])}${i[2] ? ` <small>${esc(i[2])}</small>` : ""}</span>`;
    const hl = (name, q) => { if (!q) return esc(name); const i = norm(name).indexOf(q); return i < 0 ? esc(name) : esc(name.slice(0, i)) + "<mark>" + esc(name.slice(i, i + q.length)) + "</mark>" + esc(name.slice(i + q.length)); };
    const renderMenu = q => {
      const nq = norm(q.trim());
      const html = M.map(([k, it]) => {
        const rows = it.filter(i => !nq || norm(i[0]).includes(nq) || norm(k).includes(nq));
        if (!rows.length) return "";
        return `<div class="menu-cat" id="${slug(k)}"><h3>${esc(k)} <small>${rows.length}</small></h3>${rows.map(i => `<div class="mi"><span class="n">${hl(i[0], nq)}</span><span class="dots"></span>${price(i)}</div>`).join("")}</div>`;
      }).join("");
      $("#mbody").innerHTML = html || `<p class="muted">${esc(t("r.menuNo", { q }))}</p>`;
    };
    const expand = () => { $("#mbody").classList.remove("collapsed"); const b = $("#mall"); if (b) b.parentElement.remove(); };
    let tm; $("#mq").addEventListener("input", e => { clearTimeout(tm); tm = setTimeout(() => { if (e.target.value) expand(); renderMenu(e.target.value); }, 100); });
    $("#mcats").addEventListener("click", expand);
    const ma = $("#mall"); if (ma) ma.onclick = expand;
    const kq = P.get("kerko") || ""; if (kq) { $("#mq").value = kq; expand(); }
    renderMenu(kq);
  }

  /* ---------- nearby ---------- */
  const near = T_.R.filter(x => x.qytet === r.qytet && x.id !== r.id).sort((a, b) => (!!b.menu - !!a.menu) || (b.fotot.length > 0) - (a.fotot.length > 0)).slice(0, 3);
  $("#near").innerHTML = near.map(x => T_.cardHTML(x)).join("");
  T_.bindFavs($("#near"));
  if (!near.length) $("#near").closest("section").remove();

  /* ---------- booking request ---------- */
  const guest = T_.load(T_.LS.guest, {});
  const B = { party: 2, date: today.date, time: null, zone: "any" };
  const qp = parseInt(P.get("persona"), 10); if (qp >= 1 && qp <= 20) B.party = qp;
  const qd = P.get("data"); if (/^\d{4}-\d{2}-\d{2}$/.test(qd || "") && qd >= today.date && qd <= addDays(today.date, 59)) B.date = qd;
  const closedDay = ds => { const iv = intervals(r, ds); return iv !== null && iv.length === 0; };
  if (closedDay(B.date)) for (let i = 1; i < 14; i++) { const d = addDays(B.date, i); if (!closedDay(d)) { B.date = d; break; } }
  if (!slots(r, B.date).list.length && !P.get("data")) B.date = addDays(B.date, 1);
  const qo = P.get("ora"); if (qo && slots(r, B.date).list.includes(qo)) B.time = qo;

  const bookEl = $("#book");
  function form() {
    const days = Array.from({ length: 30 }, (_, i) => addDays(today.date, i));
    bookEl.innerHTML = `
      <h2>${esc(t("b.title"))}</h2><p class="sub">${esc(t("b.sub"))}</p>
      <form id="bf" novalidate>
        <div class="field"><span class="lbl" id="lp">${esc(t("b.party"))}</span>
          <div class="stepper" role="group" aria-labelledby="lp"><button type="button" id="pm" aria-label="−">−</button><output id="pn" aria-live="polite">${B.party}</output><button type="button" id="pp" aria-label="+">+</button></div>
          <div class="err-msg" id="bigNote" style="color:var(--muted)"></div></div>
        <div class="field"><span class="lbl" id="ld">${esc(t("b.date"))}</span>
          <div class="days" id="days" role="group" aria-labelledby="ld">${days.map(d => { const c = closedDay(d); return `<button type="button" class="day" data-d="${d}" aria-pressed="${d === B.date}" ${c ? "disabled" : ""} title="${esc(fmtDate(d))}${c ? " · " + esc(t("b.closedDay")) : ""}"><small>${esc(d === today.date || d === addDays(today.date, 1) ? relDay(d) : DAYS_SHORT[T_.lang()][dowOf(d)])}</small><b>${+d.slice(8)}</b></button>`; }).join("")}</div></div>
        <div class="field"><span class="lbl" id="lt">${esc(t("b.time"))}</span><div id="slotWrap"></div></div>
        ${r.zona.length > 1 ? `<div class="field"><span class="lbl" id="lz">${esc(t("b.zone"))}</span><div class="seg" role="group" aria-labelledby="lz">${["any", ...r.zona].map(z => `<button type="button" data-z="${z}" aria-pressed="${B.zone === z}">${esc(t("zone." + z))}</button>`).join("")}</div></div>` : ""}
        <div class="field"><label class="lbl" for="gn">${esc(t("b.name"))}</label><input class="input" id="gn" autocomplete="name" maxlength="60" placeholder="${esc(t("b.namePh"))}" value="${esc(guest.name || "")}"><div class="err-msg" id="en"></div></div>
        <div class="field"><label class="lbl" for="gp">${esc(t("b.phone"))}</label><input class="input" id="gp" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" placeholder="${esc(t("b.phonePh"))}" value="${esc(guest.phone || "")}"><div class="err-msg" id="ep"></div></div>
        <div class="field"><label class="lbl" for="gx">${esc(t("b.notes"))}</label><textarea class="input" id="gx" rows="2" maxlength="300" placeholder="${esc(t("b.notesPh"))}"></textarea></div>
        <div class="summary" id="sum"></div>
        <div class="err-msg" id="et"></div>
        <button class="btn btn-primary btn-block" type="submit">${esc(t("b.submit"))}</button>
        <p class="fine">${esc(t("b.fine"))}</p>
      </form>`;
    const sel = $(`.day[aria-pressed="true"]`, bookEl); if (sel) sel.scrollIntoView({ block: "nearest", inline: "center" });
    $("#pm").onclick = () => setParty(B.party - 1); $("#pp").onclick = () => setParty(B.party + 1);
    $("#days").onclick = e => { const b = e.target.closest(".day:not(:disabled)"); if (!b) return; B.date = b.dataset.d; $$(".day", bookEl).forEach(x => x.setAttribute("aria-pressed", String(x === b))); if (B.time && !slots(r, B.date).list.includes(B.time)) B.time = null; renderSlots(); summary(); };
    bookEl.querySelectorAll("[data-z]").forEach(b => b.onclick = () => { B.zone = b.dataset.z; bookEl.querySelectorAll("[data-z]").forEach(x => x.setAttribute("aria-pressed", String(x === b))); summary(); });
    $("#bf").onsubmit = submit;
    renderSlots(); summary(); setParty(B.party);
  }
  function setParty(n) { B.party = Math.max(1, Math.min(20, n)); $("#pn").textContent = B.party; $("#bigNote").textContent = B.party > 12 ? t("b.big") : ""; summary(); }
  function renderSlots() {
    const sl = slots(r, B.date);
    $("#slotWrap").innerHTML = (sl.list.length ? `<div class="slots" role="group" aria-labelledby="lt">${sl.list.map(x => `<button type="button" class="slot" data-t="${x}" aria-pressed="${x === B.time}">${x}</button>`).join("")}</div>` : `<p class="muted" style="font-size:.9rem;margin:0">${esc(t("b.noSlots"))}</p>`) + (sl.approx ? `<p class="fine" style="margin-top:.5rem">${esc(t("b.approx"))}</p>` : "");
    $("#slotWrap").onclick = e => { const b = e.target.closest(".slot"); if (!b) return; B.time = b.dataset.t; $$(".slot", bookEl).forEach(x => x.setAttribute("aria-pressed", String(x === b))); $("#et").textContent = ""; summary(); };
  }
  function summary() {
    const p = B.party === 1 ? t("person") : t("persons", { n: B.party });
    $("#sum").innerHTML = `<b>${esc(t("b.sum", { p, d: T_.dayLabel(B.date), t: B.time || "—" }))}</b>${B.zone !== "any" ? " · " + esc(t("zone." + B.zone)) : ""}`;
  }
  function submit(e) {
    e.preventDefault();
    const name = $("#gn").value.trim(), phone = $("#gp").value.trim(), notes = $("#gx").value.trim();
    let ok = true;
    $("#en").textContent = name.length >= 2 ? "" : (ok = false, t("b.errName")); $("#gn").classList.toggle("err", name.length < 2);
    const pOk = T_.validGuestPhone(phone); $("#ep").textContent = pOk ? "" : (ok = false, t("b.errPhone")); $("#gp").classList.toggle("err", !pOk);
    const tOk = B.time && slots(r, B.date).list.includes(B.time); $("#et").textContent = tOk ? "" : (ok = false, t("b.errTime"));
    if (!ok) { const f = bookEl.querySelector(".err, .err-msg:not(:empty)"); if (f) f.scrollIntoView({ block: "center", behavior: "smooth" }); return; }
    T_.save(T_.LS.guest, { name, phone });
    const b = T_.addBooking({ restId: r.id, date: B.date, time: B.time, party: B.party, zone: B.zone, name, phone, notes });
    done(b);
  }
  function done(b) {
    const msg = T_.requestText(b, r);
    bookEl.innerHTML = `<div class="done">
      <div class="check">${T_.ICON.check}</div>
      <h2>${esc(t("d.title"))}</h2>
      <p class="muted" style="font-size:.92rem">${esc(t("d.lead"))}</p>
      <div class="code">${esc(b.code)}</div>
      <div class="summary" style="text-align:left">${esc(t("b.sum", { p: b.party === 1 ? t("person") : t("persons", { n: b.party }), d: fmtDate(b.date), t: b.time }))}<br>${esc(r.emer)} · ${esc(b.name)}</div>
      <div class="actions">
        ${mobile ? `<a class="btn btn-wa btn-block" id="dWa" href="${T_.waHref(r.telefon, msg)}" target="_blank" rel="noopener">${esc(t("d.wa"))}</a>` : `<p class="note warn" style="text-align:left;margin:0">${esc(t("d.noWa"))}</p>`}
        <a id="dCall" class="btn ${mobile ? "btn-ghost" : "btn-primary"} btn-block" href="${T_.telHref(r.telefon)}">${esc(t("d.call", { p: r.telefon }))}</a>
        <button class="btn btn-ghost btn-block" type="button" id="dCopy">${esc(t("d.copy"))}</button>
        <button class="btn btn-ghost btn-block" type="button" id="dIcs">${esc(t("d.ics"))}</button>
      </div>
      <p class="fine">${esc(t("d.sent"))}</p>
      <p style="display:flex;gap:1rem;justify-content:center;font-size:.9rem;margin:0"><a href="rezervimet.html">${esc(t("d.my"))}</a><a href="#rezervo" id="dAgain">${esc(t("d.again"))}</a></p>
    </div>`;
    // only a real WhatsApp tap or call moves the request from "prepared" to "sent"
    const wa = $("#dWa"); if (wa) wa.onclick = () => T_.markSent(b.code, "whatsapp");
    $("#dCall").onclick = () => T_.markSent(b.code, "call");
    $("#dCopy").onclick = () => T_.copy(msg);
    $("#dIcs").onclick = () => T_.ics(b, r);
    $("#dAgain").onclick = e => { e.preventDefault(); B.time = null; form(); };
    T_.chrome("rest");
    bookEl.scrollIntoView({ block: "start", behavior: "smooth" });
  }
  form();
  T_.applyI18n();
  if (location.hash === "#rezervo" || location.hash === "#menu") setTimeout(() => { const el = $(location.hash); if (el) el.scrollIntoView({ block: "start" }); }, 50);
})();
