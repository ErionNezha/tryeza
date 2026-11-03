/* TRYEZA — restaurant listing with filters synced to the URL */
"use strict";
(function () {
  const { R, DATA, t, esc, $, norm, cardHTML, bindFavs, status, isOpenAt, slots, nowAL, addDays, toMin, favs, fmtDate, relDay, ICON } = TRY;
  TRY.strings({
    sq: {
      "skip": "Kalo te rezultatet", "l.title": "Restorantet", "l.sub": "Oraret, menutë dhe kontaktet janë verifikuar nga burimet zyrtare aty ku shënohet.",
      "l.searchLbl": "Kërko", "l.searchPh": "Emri, kuzhina ose pjata (p.sh. tavë kosi)", "l.cuisine": "Kuzhina", "l.price": "Çmimi", "l.sort": "Rendit",
      "l.allCuisine": "Çdo kuzhinë", "l.allPrice": "Çdo çmim", "l.allCities": "Të gjitha",
      "l.sortRec": "Të rekomanduara", "l.sortName": "Emri A–Z", "l.sortPriceUp": "Çmimi ↑", "l.sortPriceDown": "Çmimi ↓",
      "l.openNow": "Hapur tani", "l.withMenu": "Me menu zyrtare", "l.favs": "♥ Të preferuarat",
      "l.count1": "1 restorant", "l.countN": "{n} restorante", "l.dish": "pjatë: {d}",
      "l.when": "{d} · {t} · {p} pers.", "l.whenNoTime": "{d} · {p} pers.", "l.clear": "Hiq",
      "l.emptyT": "Asnjë restorant me këto filtra", "l.emptyD": "Provo të heqësh një filtër ose të kërkosh diçka tjetër.", "l.reset": "Pastro filtrat",
    },
    en: {
      "skip": "Skip to results", "l.title": "Restaurants", "l.sub": "Hours, menus and contacts are verified from official sources where marked.",
      "l.searchLbl": "Search", "l.searchPh": "Name, cuisine or dish (e.g. tavë kosi)", "l.cuisine": "Cuisine", "l.price": "Price", "l.sort": "Sort",
      "l.allCuisine": "Any cuisine", "l.allPrice": "Any price", "l.allCities": "All",
      "l.sortRec": "Recommended", "l.sortName": "Name A–Z", "l.sortPriceUp": "Price ↑", "l.sortPriceDown": "Price ↓",
      "l.openNow": "Open now", "l.withMenu": "Official menu", "l.favs": "♥ Favourites",
      "l.count1": "1 restaurant", "l.countN": "{n} restaurants", "l.dish": "dish: {d}",
      "l.when": "{d} · {t} · {p} guests", "l.whenNoTime": "{d} · {p} guests", "l.clear": "Clear",
      "l.emptyT": "No restaurants match these filters", "l.emptyD": "Try removing a filter or searching for something else.", "l.reset": "Reset filters",
    },
  });
  TRY.chrome("rest");
  $("#icoSearch").outerHTML = ICON.search;

  // links made before the cuisine labels were normalised (see js/restaurants.js) still filter correctly
  const OLD_CUISINE = { "Seafood": "Peshk & fruta deti", "Peshk": "Peshk & fruta deti", "Fruta deti": "Peshk & fruta deti", "Sushi": "Japoneze", "Pica": "",
    "Tradicionale": "Shqiptare", "Tradicionale shqiptare": "Shqiptare", "Tradicionale shkodrane": "Shqiptare", "Tradicionale shqiptare veriore": "Shqiptare", "Tradicionale korçare": "Shqiptare" };
  const cuisineParam = k => (k in OLD_CUISINE ? OLD_CUISINE[k] : k || "");
  // a chosen day must fall in the same window the restaurant page accepts: today up to 59 days ahead
  const today = nowAL().date;
  const dayParam = d => (/^\d{4}-\d{2}-\d{2}$/.test(d || "") && d >= today && d <= addDays(today, 59) ? d : "");

  const P = new URLSearchParams(location.search);
  const S = {
    q: P.get("q") || "", qytet: P.get("qytet") || "", k: cuisineParam(P.get("kuzhina")), p: P.get("cmim") || "", sort: P.get("rendit") || "rec",
    open: P.get("hapur") === "1", menu: P.get("menu") === "1", fav: P.get("fav") === "1",
    data: dayParam(P.get("data")), ora: /^\d{2}:\d{2}$/.test(P.get("ora") || "") ? P.get("ora") : "",
    persona: Math.min(20, Math.max(1, parseInt(P.get("persona"), 10) || 2)),
  };
  if (!DATA.qytetet.includes(S.qytet)) S.qytet = "";

  const cuisines = [...new Set(R.flatMap(r => r.kuzhina))].sort((a, b) => a.localeCompare(b, "sq"));
  $("#fK").innerHTML = `<option value="">${esc(t("l.allCuisine"))}</option>` + cuisines.map(k => `<option>${esc(k)}</option>`).join("");
  $("#fP").innerHTML = `<option value="">${esc(t("l.allPrice"))}</option>` + [1, 2, 3].map(n => `<option value="${n}">${"€".repeat(n)} · ${esc(t("price." + n))}</option>`).join("");
  $("#fS").innerHTML = [["rec", "l.sortRec"], ["name", "l.sortName"], ["p-asc", "l.sortPriceUp"], ["p-desc", "l.sortPriceDown"]].map(([v, k]) => `<option value="${v}">${esc(t(k))}</option>`).join("");
  $("#q").value = S.q; $("#fK").value = cuisines.includes(S.k) ? S.k : ""; $("#fP").value = S.p; $("#fS").value = S.sort;

  const cityChips = () => {
    $("#cityChips").innerHTML = ["", ...DATA.qytetet].map(q => `<button class="chip" type="button" data-city="${esc(q)}" aria-pressed="${S.qytet === q}">${esc(q || t("l.allCities"))}</button>`).join("");
  };
  const flagChips = () => {
    $("#flagChips").innerHTML = [["open", "l.openNow"], ["menu", "l.withMenu"], ["fav", "l.favs"]].map(([k, l]) => `<button class="chip" type="button" data-flag="${k}" aria-pressed="${S[k]}">${esc(t(l))}</button>`).join("");
  };

  // dish search needs menus.js (deferred); re-render once it is there
  const menuText = {};
  function dishHit(r, nq) {
    const M = window.TRYEZA_MENUS && window.TRYEZA_MENUS[r.id]; if (!M || nq.length < 3) return null;
    if (!menuText[r.id]) menuText[r.id] = M.flatMap(([, it]) => it.map(i => i[0]));
    return menuText[r.id].find(n => norm(n).includes(nq)) || null;
  }

  // the page re-renders only when some place's open state changes, so focus and scroll stay put
  let shownKey = "";
  // with a chosen day, bookable slots also change through the day (the 45-minute lead), so they are part of the key
  const liveKey = () => R.map(r => { const s = status(r); return s.state + "|" + (s.detail || "") + (S.data ? "|" + slots(r, S.data).list.join(",") : ""); }).join(";");
  const focusKey = () => { const a = document.activeElement; if (!a) return null; const k = a.hasAttribute("data-city") ? "data-city" : a.hasAttribute("data-flag") ? "data-flag" : null; return k ? [k, a.getAttribute(k)] : null; };
  function restoreFocus(f) { if (!f) return; const el = [...document.querySelectorAll(`[${f[0]}]`)].find(x => x.getAttribute(f[0]) === f[1]); if (el) el.focus({ preventScroll: true }); }

  function sync() {
    const p = new URLSearchParams();
    if (S.q) p.set("q", S.q); if (S.qytet) p.set("qytet", S.qytet); if (S.k) p.set("kuzhina", S.k); if (S.p) p.set("cmim", S.p);
    if (S.sort !== "rec") p.set("rendit", S.sort); if (S.open) p.set("hapur", "1"); if (S.menu) p.set("menu", "1"); if (S.fav) p.set("fav", "1");
    if (S.data) { p.set("data", S.data); if (S.ora) p.set("ora", S.ora); p.set("persona", S.persona); }
    history.replaceState(null, "", "restorante.html" + (p.toString() ? "?" + p : ""));
  }

  function render() {
    const focus = focusKey();
    const nq = norm(S.q.trim()); const F = favs();
    let list = R.map(r => ({ r, dish: null })).filter(({ r }, i, arr) => {
      if (S.qytet && r.qytet !== S.qytet) return false;
      if (S.k && !r.kuzhina.includes(S.k)) return false;
      if (S.p && r.cmim !== +S.p) return false;
      if (S.menu && !r.menu) return false;
      if (S.fav && !F.includes(r.id)) return false;
      if (S.open && status(r).state !== "open") return false;
      // with a chosen day (and time) hide places that have no bookable slot then; unknown hours stay listed
      if (S.data) { const sl = slots(r, S.data); if (!sl.approx && (S.ora ? !sl.list.includes(S.ora) : !sl.list.length)) return false; }
      if (nq) {
        const hay = norm([r.emer, r.qytet, r.lagje, r.kuzhina.join(" "), r.pershkrim].join(" "));
        if (!hay.includes(nq)) { const d = dishHit(r, nq); if (!d) return false; arr[i].dish = d; }
      }
      return true;
    });
    const at = S.data && S.ora ? { date: S.data, time: S.ora } : null;
    const score = ({ r }) => (at ? (isOpenAt(r, at.date, toMin(at.time)) === true ? 4 : isOpenAt(r, at.date, toMin(at.time)) === null ? 1 : 0) : (status(r).state === "open" ? 2 : 0)) + (r.menu ? 3 : 0) + (r.fotot.length ? 1 : 0);
    const sorters = { rec: (a, b) => score(b) - score(a) || a.r.emer.localeCompare(b.r.emer), name: (a, b) => a.r.emer.localeCompare(b.r.emer, "sq"), "p-asc": (a, b) => a.r.cmim - b.r.cmim || a.r.emer.localeCompare(b.r.emer), "p-desc": (a, b) => b.r.cmim - a.r.cmim || a.r.emer.localeCompare(b.r.emer) };
    list.sort(sorters[S.sort] || sorters.rec);

    $("#count").textContent = list.length === 1 ? t("l.count1") : t("l.countN", { n: list.length });
    $("#whenPill").innerHTML = S.data ? `<span class="when-pill">${esc(S.ora ? t("l.when", { d: TRY.dayLabel(S.data), t: S.ora, p: S.persona }) : t("l.whenNoTime", { d: TRY.dayLabel(S.data), p: S.persona }))}<button type="button" id="clearWhen" aria-label="${esc(t("l.clear"))}">✕</button></span>` : "";
    const qs = S.data ? "&data=" + S.data + (S.ora ? "&ora=" + S.ora : "") + "&persona=" + S.persona : "";
    $("#list").innerHTML = list.length ? list.map(({ r, dish }) => {
      let html = cardHTML(r, { at, query: qs + (dish ? "&kerko=" + encodeURIComponent(S.q.trim()) + "#menu" : qs ? "#rezervo" : "") });
      if (dish) html = html.replace('<div class="card-tags">', `<div class="card-meta" style="color:var(--accent)">${esc(t("l.dish", { d: dish }))}</div><div class="card-tags">`);
      return html;
    }).join("") : `<div class="empty" style="grid-column:1/-1"><h3>${esc(t("l.emptyT"))}</h3><p>${esc(t("l.emptyD"))}</p><button class="btn btn-ghost" type="button" id="reset">${esc(t("l.reset"))}</button></div>`;
    cityChips(); flagChips(); sync();
    restoreFocus(focus); shownKey = liveKey();
  }

  let tm;
  $("#q").addEventListener("input", e => { clearTimeout(tm); tm = setTimeout(() => { S.q = e.target.value; render(); }, 120); });
  $("#fK").addEventListener("change", e => { S.k = e.target.value; render(); });
  $("#fP").addEventListener("change", e => { S.p = e.target.value; render(); });
  $("#fS").addEventListener("change", e => { S.sort = e.target.value; render(); });
  document.addEventListener("click", e => {
    const c = e.target.closest("[data-city]"); if (c) { S.qytet = c.dataset.city; render(); return; }
    const f = e.target.closest("[data-flag]"); if (f) { S[f.dataset.flag] = !S[f.dataset.flag]; render(); return; }
    if (e.target.closest("#clearWhen")) { S.data = ""; S.ora = ""; render(); return; }
    if (e.target.closest("#reset")) { Object.assign(S, { q: "", qytet: "", k: "", p: "", open: false, menu: false, fav: false, data: "", ora: "" }); $("#q").value = ""; $("#fK").value = ""; $("#fP").value = ""; render(); }
  });
  bindFavs($("#list"));
  render();
  addEventListener("load", () => { if (S.q) render(); });
  // keep "open now" honest if the page stays open
  setInterval(() => { if (liveKey() !== shownKey) render(); }, 60000);
})();
