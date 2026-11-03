/* TRYEZA — core: i18n, Albania time, opening hours, booking requests, shared UI. */
"use strict";
(function () {
  const DATA = window.TRYEZA || { restorantet: [], qytetet: [] };
  const R = DATA.restorantet;
  const TZ = "Europe/Tirane";
  const LS = { bookings: "tryeza.bookings.v2", favs: "tryeza.favs.v1", lang: "tryeza.lang", guest: "tryeza.guest.v1", oldBookings: "tryeza.bookings.v1" };

  /* ---------------- storage (never throws) ---------------- */
  const load = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };

  /* ---------------- i18n ---------------- */
  const STR = {
    sq: {
      "nav.rest": "Restorantet", "nav.bookings": "Rezervimet e mia", "nav.how": "Si funksionon", "nav.sources": "Burimet", "nav.cta": "Gjej tavolinë",
      "lang.label": "Switch to English", "menu.open": "Hap menunë",
      "foot.tag": "Gjej restorantin, shiko menunë e vërtetë dhe kërko tavolinë direkt te restoranti — falas, pa llogari.",
      "foot.discover": "Zbulo", "foot.help": "Ndihmë", "foot.about": "Rreth", "foot.all": "Të gjitha restorantet", "foot.faq": "Pyetje të shpeshta",
      "foot.sources": "Burimet & kreditë e fotove", "foot.verified": "Të dhënat u verifikuan më {d}.", "foot.by": "Krijuar nga",
      "open.now": "Hapur tani", "open.closed": "Mbyllur tani", "open.unknown": "Orari i pakonfirmuar", "open.until": "deri {t}", "open.opens": "hapet {d} {t}",
      "open.at": "Hapur më {t}", "closed.at": "Mbyllur më {t}",
      "day.today": "sot", "day.tomorrow": "nesër",
      "menu.badge": "Menu zyrtare", "menu.items": "{n} pjata", "menu.none": "Pa menu online",
      "card.view": "Shiko & rezervo", "fav.add": "Shto te të preferuarat", "fav.on": "U shtua te të preferuarat", "fav.off": "U hoq nga të preferuarat",
      "price.1": "Lirë", "price.2": "Mesatare", "price.3": "Premium",
      "persons": "{n} persona", "person": "1 person",
      "st.pergatitur": "I përgatitur", "st.derguar": "Në pritje", "st.konfirmuar": "Konfirmuar", "st.anuluar": "Anuluar", "st.kaluar": "Kaloi",
      "toast.copied": "U kopjua", "toast.copyFail": "Kopjimi s'u lejua nga shfletuesi",
      "wa.hello": "Përshëndetje {r}!", "wa.ask": "Dëshiroj të rezervoj një tavolinë:",
      "wa.date": "Data", "wa.time": "Ora", "wa.party": "Persona", "wa.zone": "Preferenca", "wa.name": "Emri", "wa.phone": "Tel", "wa.notes": "Shënime", "wa.code": "Kodi",
      "wa.thanks": "Ju lutem më konfirmoni nëse ka vend. Faleminderit!", "wa.cancel": "Përshëndetje {r}, dëshiroj të anuloj rezervimin {c} për {d} në orën {t}. Faleminderit!",
      "zone.any": "Pa preferencë", "zone.salla": "Brenda", "zone.tarraca": "Tarracë",
    },
    en: {
      "nav.rest": "Restaurants", "nav.bookings": "My bookings", "nav.how": "How it works", "nav.sources": "Sources", "nav.cta": "Find a table",
      "lang.label": "Kalo në shqip", "menu.open": "Open menu",
      "foot.tag": "Find a restaurant, read its real menu and request a table straight from the restaurant — free, no account.",
      "foot.discover": "Discover", "foot.help": "Help", "foot.about": "About", "foot.all": "All restaurants", "foot.faq": "FAQ",
      "foot.sources": "Sources & photo credits", "foot.verified": "Data verified on {d}.", "foot.by": "Created by",
      "open.now": "Open now", "open.closed": "Closed now", "open.unknown": "Hours not confirmed", "open.until": "until {t}", "open.opens": "opens {d} {t}",
      "open.at": "Open at {t}", "closed.at": "Closed at {t}",
      "day.today": "today", "day.tomorrow": "tomorrow",
      "menu.badge": "Official menu", "menu.items": "{n} dishes", "menu.none": "No menu online",
      "card.view": "View & book", "fav.add": "Save to favourites", "fav.on": "Saved to favourites", "fav.off": "Removed from favourites",
      "price.1": "Budget", "price.2": "Mid-range", "price.3": "Premium",
      "persons": "{n} people", "person": "1 person",
      "st.pergatitur": "Prepared", "st.derguar": "Awaiting reply", "st.konfirmuar": "Confirmed", "st.anuluar": "Cancelled", "st.kaluar": "Past",
      "toast.copied": "Copied", "toast.copyFail": "Your browser blocked copying",
      "wa.hello": "Përshëndetje {r}!", "wa.ask": "Dëshiroj të rezervoj një tavolinë:",
      "wa.date": "Data", "wa.time": "Ora", "wa.party": "Persona", "wa.zone": "Preferenca", "wa.name": "Emri", "wa.phone": "Tel", "wa.notes": "Shënime", "wa.code": "Kodi",
      "wa.thanks": "Ju lutem më konfirmoni nëse ka vend. Faleminderit!", "wa.cancel": "Përshëndetje {r}, dëshiroj të anuloj rezervimin {c} për {d} në orën {t}. Faleminderit!",
      "zone.any": "No preference", "zone.salla": "Indoors", "zone.tarraca": "Terrace",
    },
  };
  let lang = load(LS.lang, null) || "sq";
  if (!STR[lang]) lang = "sq";
  const extra = { sq: {}, en: {} };
  const t = (k, v) => {
    let s = (extra[lang] && extra[lang][k]) ?? STR[lang][k] ?? extra.sq[k] ?? STR.sq[k] ?? k;
    if (v) for (const [a, b] of Object.entries(v)) s = s.split("{" + a + "}").join(b);
    return s;
  };
  /* pages register their own strings: TRY.strings({sq:{...}, en:{...}}) */
  const strings = d => { for (const l of ["sq", "en"]) Object.assign(extra[l], d[l] || {}); };
  function applyI18n(root = document) {
    document.documentElement.lang = lang;
    root.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    root.querySelectorAll("[data-i18n-html]").forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    root.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    root.querySelectorAll("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  }
  function setLang(l) { lang = l; save(LS.lang, l); location.reload(); }

  /* ---------------- helpers ---------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmtLek = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " L";
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ë/g, "e").replace(/ç/g, "c");
  const byId = id => R.find(r => r.id === id) || null;

  /* ---------------- Albania time ---------------- */
  const tzFmt = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  function nowAL(d = new Date()) {
    const p = Object.fromEntries(tzFmt.formatToParts(d).map(x => [x.type, x.value]));
    const date = `${p.year}-${p.month}-${p.day}`;
    return { date, mins: (+p.hour % 24) * 60 + (+p.minute), dow: dowOf(date) };
  }
  function dowOf(ds) { const [y, m, d] = ds.split("-").map(Number); return new Date(Date.UTC(y, m - 1, d)).getUTCDay(); }
  function addDays(ds, n) { const [y, m, d] = ds.split("-").map(Number); const x = new Date(Date.UTC(y, m - 1, d + n)); return x.toISOString().slice(0, 10); }
  const toMin = s => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };
  const toHHMM = m => { m = ((m % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); };
  const DAYS = { sq: ["E diel", "E hënë", "E martë", "E mërkurë", "E enjte", "E premte", "E shtunë"], en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] };
  const DAYS_SHORT = { sq: ["Die", "Hën", "Mar", "Mër", "Enj", "Pre", "Sht"], en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] };
  const MONTHS = { sq: ["janar", "shkurt", "mars", "prill", "maj", "qershor", "korrik", "gusht", "shtator", "tetor", "nëntor", "dhjetor"], en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"] };
  function fmtDate(ds, opts = {}) {
    const [y, m, d] = ds.split("-").map(Number);
    const L = opts.lang || lang;
    const s = `${DAYS[L][dowOf(ds)]}, ${d} ${MONTHS[L][m - 1]}`;
    return opts.year ? s + " " + y : s;
  }
  function relDay(ds) {
    const today = nowAL().date;
    if (ds === today) return t("day.today");
    if (ds === addDays(today, 1)) return t("day.tomorrow");
    return DAYS_SHORT[lang][dowOf(ds)];
  }
  // "sot, E martë 3 nëntor" for today/tomorrow, otherwise just the full date
  function dayLabel(ds, opts) {
    const today = nowAL().date, f = fmtDate(ds, opts);
    return ds === today || ds === addDays(today, 1) ? relDay(ds) + ", " + f : f;
  }

  /* ---------------- opening hours ---------------- */
  // intervals for a calendar day: [[openMin, closeMin]] with close > open (may exceed 1440 = past midnight)
  function intervals(r, ds) {
    if (!r.orare) return null;
    const list = r.orare[dowOf(ds)] || [];
    return list.map(([a, b]) => { const o = toMin(a); let c = toMin(b); if (c <= o) c += 1440; return [o, c]; });
  }
  function isOpenAt(r, ds, mins) {
    const today = intervals(r, ds);
    if (!today) return null;
    if (today.some(([o, c]) => mins >= o && mins < c)) return true;
    const prev = intervals(r, addDays(ds, -1)) || [];
    return prev.some(([o, c]) => c > 1440 && mins < c - 1440);
  }
  function status(r, at = nowAL()) {
    if (!r.orare) return { state: "unknown", label: t("open.unknown") };
    const open = isOpenAt(r, at.date, at.mins);
    if (open) {
      // find the closing time of the current interval
      let until = null;
      for (const [o, c] of intervals(r, at.date)) if (at.mins >= o && at.mins < c) until = c;
      if (until == null) for (const [o, c] of intervals(r, addDays(at.date, -1))) if (c > 1440 && at.mins < c - 1440) until = c - 1440;
      return { state: "open", label: t("open.now"), detail: t("open.until", { t: toHHMM(until) }) };
    }
    for (let k = 0; k < 7; k++) {
      const ds = addDays(at.date, k);
      const nx = (intervals(r, ds) || []).map(i => i[0]).filter(o => k > 0 || o > at.mins).sort((a, b) => a - b)[0];
      if (nx != null) return { state: "closed", label: t("open.closed"), detail: t("open.opens", { d: relDay(ds), t: toHHMM(nx) }) };
    }
    return { state: "closed", label: t("open.closed") };
  }
  // bookable start times (every 30 min, last seating 60 min before closing); null hours -> generic slots flagged approx
  function slots(r, ds) {
    const now = nowAL();
    const minStart = ds === now.date ? now.mins + 45 : -1;
    let ints = intervals(r, ds), approx = false;
    if (!ints) { ints = [[12 * 60, 23 * 60]]; approx = true; }
    const out = [];
    for (const [o, c] of ints) {
      const last = Math.min(c - 60, 23 * 60 + 30);
      for (let m = Math.ceil(o / 30) * 30; m <= last; m += 30) if (m > minStart && m >= 7 * 60) out.push(toHHMM(m));
    }
    return { list: [...new Set(out)], approx };
  }
  function hoursTable(r) {
    if (!r.orare) return null;
    const order = [1, 2, 3, 4, 5, 6, 0];
    return order.map(d => ({ dow: d, name: DAYS[lang][d], text: (r.orare[d] || []).length ? r.orare[d].map(([a, b]) => `${a}–${b}`).join(", ") : (lang === "sq" ? "Mbyllur" : "Closed") }));
  }

  /* ---------------- phone / WhatsApp ---------------- */
  const digits = p => String(p || "").replace(/\D/g, "");
  const intl = p => { let d = digits(p); if (d.startsWith("00")) d = d.slice(2); if (d.startsWith("0")) d = "355" + d.slice(1); return d; };
  const isMobileAL = p => /^3556[789]\d{7}$/.test(intl(p));
  const telHref = p => "tel:+" + intl(p);
  const waHref = (p, text) => "https://wa.me/" + intl(p) + (text ? "?text=" + encodeURIComponent(text) : "");
  const validGuestPhone = p => { const d = intl(p); return /^355\d{8,9}$/.test(d) || (/^\d{10,15}$/.test(d) && !d.startsWith("355")); };

  /* ---------------- favourites ---------------- */
  const favs = () => load(LS.favs, []);
  const isFav = id => favs().includes(id);
  function toggleFav(id) {
    const f = favs(); const i = f.indexOf(id);
    if (i >= 0) f.splice(i, 1); else f.push(id);
    save(LS.favs, f); toast(t(i >= 0 ? "fav.off" : "fav.on")); return i < 0;
  }

  /* ---------------- booking requests (stored on this device) ---------------- */
  function migrate() {
    const old = load(LS.oldBookings, null);
    if (!old || !Array.isArray(old) || load(LS.bookings, null)) return;
    const conv = old.filter(b => b && b.restId && b.date && b.time).map(b => ({
      code: b.code, restId: b.restId, date: b.date, time: b.time, party: +b.persona || 2, zone: b.zonaId || "any",
      name: b.emer || "", phone: b.telefon || "", notes: b.shenime || "", status: b.status === "anuluar" ? "anuluar" : "derguar", createdAt: b.createdAt || new Date().toISOString(),
    }));
    save(LS.bookings, conv);
  }
  migrate();
  const bookings = () => load(LS.bookings, []);
  const genCode = () => { const A = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; const a = new Uint32Array(6); (crypto.getRandomValues ? crypto.getRandomValues(a) : a.forEach((_, i) => a[i] = Math.random() * 1e9)); return "TRZ-" + [...a].map(x => A[x % A.length]).join(""); };
  function addBooking(b) {
    const all = bookings();
    const rec = { ...b, code: genCode(), status: "pergatitur", createdAt: new Date().toISOString() };
    all.push(rec); save(LS.bookings, all); return rec;
  }
  function updateBooking(code, patch) {
    const all = bookings(); const i = all.findIndex(b => b.code === code);
    if (i < 0) return null; Object.assign(all[i], patch); save(LS.bookings, all); return all[i];
  }
  // a request counts as sent only once the guest really opens WhatsApp or calls the restaurant
  function markSent(code, via) {
    const b = bookings().find(x => x.code === code);
    if (!b || b.status !== "pergatitur" || !["whatsapp", "call"].includes(via)) return null;
    return updateBooking(code, { status: "derguar", sentVia: via, sentAt: new Date().toISOString() });
  }
  function removeBooking(code) { save(LS.bookings, bookings().filter(b => b.code !== code)); }
  function isPast(b) { const n = nowAL(); return b.date < n.date || (b.date === n.date && toMin(b.time) + 120 < n.mins); }
  function displayStatus(b) { return (b.status !== "anuluar" && isPast(b)) ? "kaluar" : b.status; }

  // message is always in Albanian: it goes to the restaurant
  function requestText(b, r) {
    const L = (k, v) => { let s = STR.sq[k]; if (v) for (const [a, c] of Object.entries(v)) s = s.split("{" + a + "}").join(c); return s; };
    const zone = b.zone && b.zone !== "any" ? STR.sq["zone." + b.zone] : "";
    return [
      L("wa.hello", { r: r.emer }), L("wa.ask"),
      `• ${L("wa.date")}: ${fmtDate(b.date, { lang: "sq", year: true })}`,
      `• ${L("wa.time")}: ${b.time}`,
      `• ${L("wa.party")}: ${b.party}`,
      zone ? `• ${L("wa.zone")}: ${zone}` : "",
      `• ${L("wa.name")}: ${b.name}`,
      `• ${L("wa.phone")}: ${b.phone}`,
      b.notes ? `• ${L("wa.notes")}: ${b.notes}` : "",
      `• ${L("wa.code")}: ${b.code} (TRYEZA)`,
      "", L("wa.thanks"),
    ].filter((x, i, a) => x !== "" || (i > 0 && a[i - 1] !== "")).join("\n");
  }
  function cancelText(b, r) {
    let s = STR.sq["wa.cancel"];
    return s.replace("{r}", r.emer).replace("{c}", b.code).replace("{d}", fmtDate(b.date, { lang: "sq" })).replace("{t}", b.time);
  }
  function ics(b, r) {
    const dt = b.date.replace(/-/g, "") + "T" + b.time.replace(":", "") + "00";
    const endM = toMin(b.time) + 120; const endDate = endM >= 1440 ? addDays(b.date, 1) : b.date;
    const dtEnd = endDate.replace(/-/g, "") + "T" + toHHMM(endM).replace(":", "") + "00";
    const e = s => String(s || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
    const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
    // Albania follows the EU clock change; defining the zone lets strict clients (Outlook) keep the local time
    const body = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//TRYEZA//SQ", "CALSCALE:GREGORIAN",
      "BEGIN:VTIMEZONE", "TZID:Europe/Tirane",
      "BEGIN:DAYLIGHT", "TZOFFSETFROM:+0100", "TZOFFSETTO:+0200", "TZNAME:CEST", "DTSTART:19700329T020000", "RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU", "END:DAYLIGHT",
      "BEGIN:STANDARD", "TZOFFSETFROM:+0200", "TZOFFSETTO:+0100", "TZNAME:CET", "DTSTART:19701025T030000", "RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU", "END:STANDARD",
      "END:VTIMEZONE",
      "BEGIN:VEVENT", "UID:" + b.code + "@tryeza", "DTSTAMP:" + stamp, "DTSTART;TZID=Europe/Tirane:" + dt, "DTEND;TZID=Europe/Tirane:" + dtEnd,
      // tentative until the restaurant confirms the request
      "STATUS:" + (b.status === "konfirmuar" ? "CONFIRMED" : "TENTATIVE"),
      "SUMMARY:" + e(r.emer + " — " + b.party + " persona"), "LOCATION:" + e(r.adrese),
      "DESCRIPTION:" + e("Kërkesë rezervimi " + b.code + ". Konfirmo me restorantin: " + r.telefon),
      "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + e("Rezervimi në " + r.emer + ": pas 24 orësh"), "TRIGGER:-PT24H", "END:VALARM",
      "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + e("Rezervimi në " + r.emer + ": pas 2 orësh"), "TRIGGER:-PT2H", "END:VALARM",
      "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([body], { type: "text/calendar;charset=utf-8" }));
    a.download = "tryeza-" + b.code + ".ics"; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  /* ---------------- UI bits ---------------- */
  let toastT;
  function toast(msg) {
    let el = $("#toast"); if (!el) { el = document.createElement("div"); el.id = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.textContent = msg; el.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("show"), 2800);
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); toast(t("toast.copied")); return true; }
    catch (e) {
      const ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand("copy"); } catch (_) {} ta.remove(); toast(t(ok ? "toast.copied" : "toast.copyFail")); return ok;
    }
  }
  const ICON = {
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 20s-7-4.4-9.2-8.6C1.2 8.2 3 4.5 6.6 4.5c2.1 0 3.4 1.2 4.1 2.4h.6c.7-1.2 2-2.4 4.1-2.4 3.6 0 5.4 3.7 3.8 6.9C19 15.6 12 20 12 20z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    mark: '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><circle cx="16" cy="16" r="14.5" stroke="currentColor" stroke-width="1.6"/><path d="M8 13h16M10 13v9M22 13v9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M12 9.5c1.2-1 2.5-1.5 4-1.5s2.8.5 4 1.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  };
  const PALETTE = [["#7a3b1f", "#b24e25"], ["#3e4a2c", "#6b7a45"], ["#2f3b46", "#52687a"], ["#5a2e3b", "#8c4a5c"], ["#4a3a22", "#8a6a36"], ["#263a36", "#3f6b62"]];
  function coverHTML(r, size = "card") {
    const f = r.fotot && r.fotot[0];
    if (f) return `<img src="${esc(f.file)}" alt="${esc(r.emer)}" loading="${size === "hero" ? "eager" : "lazy"}" decoding="async">`;
    const [a, b] = PALETTE[hash(r.id) % PALETTE.length];
    return `<div class="cover-type" style="background:linear-gradient(135deg,${a},${b})"><div><b>${esc(r.emer)}</b><small>${esc(r.qytet)}</small></div></div>`;
  }
  function badgeHTML(st, detail = true) {
    return `<span class="badge ${st.state}" title="${esc(st.detail || "")}">${esc(st.label)}${detail && st.detail ? ` · ${esc(st.detail)}` : ""}</span>`;
  }
  function cardHTML(r, opts = {}) {
    const st = opts.at ? atStatus(r, opts.at) : status(r);
    const q = opts.query || "";
    const href = "restorant-" + encodeURIComponent(r.id) + ".html" + (q ? "?" + q.replace(/^&/, "") : "");
    return `<article class="card">
      <div class="card-media">${coverHTML(r)}
        <div class="badges">${badgeHTML(st, false)}${r.menu ? `<span class="badge menu">${esc(t("menu.badge"))}</span>` : ""}</div>
        <button class="fav" type="button" data-fav="${esc(r.id)}" aria-pressed="${isFav(r.id)}" aria-label="${esc(t("fav.add"))}">${ICON.heart}</button>
      </div>
      <div class="card-body">
        <h3><a href="${href}">${esc(r.emer)}</a></h3>
        <div class="card-meta"><span>${esc(r.qytet)}${r.lagje ? " · " + esc(r.lagje) : ""}</span><span class="price" title="${esc(t("price." + r.cmim))}">${"€".repeat(r.cmim)}</span></div>
        <div class="card-tags">${r.kuzhina.slice(0, 3).map(k => `<span class="tag">${esc(k)}</span>`).join("")}</div>
      </div>
      <div class="card-foot"><span>${r.menu ? esc(t("menu.items", { n: r.menu.nr })) : esc(t("menu.none"))}</span><b>${esc(st.detail || "")}</b></div>
    </article>`;
  }
  function atStatus(r, at) {
    const o = isOpenAt(r, at.date, toMin(at.time));
    if (o === null) return { state: "unknown", label: t("open.unknown") };
    return o ? { state: "open", label: t("open.at", { t: at.time }) } : { state: "closed", label: t("closed.at", { t: at.time }) };
  }
  function bindFavs(root = document) {
    root.addEventListener("click", e => {
      const b = e.target.closest("[data-fav]"); if (!b) return;
      e.preventDefault(); e.stopPropagation();
      b.setAttribute("aria-pressed", String(toggleFav(b.dataset.fav)));
    });
  }

  /* ---------------- chrome ---------------- */
  function chrome(active) {
    const n = bookings().filter(b => b.status !== "anuluar" && !isPast(b)).length;
    const link = (href, key, id) => `<a href="${href}"${active === id ? ' aria-current="page"' : ""}>${esc(t(key))}${id === "bookings" && n ? `<span class="bk-count">${n}</span>` : ""}</a>`;
    const links = link("restorante.html", "nav.rest", "rest") + link("rezervimet.html", "nav.bookings", "bookings") + link("faq.html", "nav.how", "faq") + link("kredite.html", "nav.sources", "sources");
    const head = $(".site-head");
    if (head) {
      head.innerHTML = `<div class="wrap nav">
        <a class="brand" href="./" aria-label="TRYEZA">${ICON.mark}<span>Tryeza</span></a>
        <nav class="nav-links" aria-label="Main">${links}</nav>
        <div class="nav-right">
          <button class="icon-btn" id="langBtn" type="button" aria-label="${esc(t("lang.label"))}">${lang === "sq" ? "EN" : "SQ"}</button>
          <a class="btn btn-primary btn-sm nav-cta" href="restorante.html">${esc(t("nav.cta"))}</a>
          <button class="icon-btn menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="mnav" aria-label="${esc(t("menu.open"))}">${ICON.menu}</button>
        </div></div>
        <nav class="mnav" id="mnav" aria-label="Mobile">${links}</nav>`;
      $("#langBtn").onclick = () => setLang(lang === "sq" ? "en" : "sq");
      const mb = $("#menuBtn"), mn = $("#mnav");
      mb.onclick = () => { const o = mn.classList.toggle("open"); mb.setAttribute("aria-expanded", String(o)); };
      document.addEventListener("keydown", e => { if (e.key === "Escape") { mn.classList.remove("open"); mb.setAttribute("aria-expanded", "false"); } });
      const onS = () => head.classList.toggle("scrolled", scrollY > 8); addEventListener("scroll", onS, { passive: true }); onS();
    }
    const foot = $(".site-foot");
    if (foot) {
      const cities = DATA.qytetet.map(q => `<a href="restorante.html?qytet=${encodeURIComponent(q)}">${esc(q)}</a>`).join("");
      foot.innerHTML = `<div class="wrap"><div class="foot-grid">
        <div><a class="brand" href="./">${ICON.mark}<span>Tryeza</span></a><p class="muted" style="margin-top:.8rem;max-width:30em">${esc(t("foot.tag"))}</p></div>
        <div><h4>${esc(t("foot.discover"))}</h4><a href="restorante.html">${esc(t("foot.all"))}</a>${cities}</div>
        <div><h4>${esc(t("foot.help"))}</h4><a href="rezervimet.html">${esc(t("nav.bookings"))}</a><a href="faq.html">${esc(t("foot.faq"))}</a></div>
        <div><h4>${esc(t("foot.about"))}</h4><a href="kredite.html">${esc(t("foot.sources"))}</a><a href="https://github.com/erionnezha/tryeza" rel="noopener">GitHub</a></div>
      </div><div class="foot-bottom"><span>© 2026 TRYEZA · ${esc(t("foot.verified", { d: fmtDate(DATA.verifikuarMe, { year: true }) }))}</span><span>${esc(t("foot.by"))} <b>Erion Nezha</b></span></div></div>`;
    }
    applyI18n();
  }

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }

  window.TRY = {
    DATA, R, LS, load, save, t, strings, applyI18n, lang: () => lang, $, $$, esc, fmtLek, norm, byId, hash,
    nowAL, dowOf, addDays, toMin, toHHMM, fmtDate, relDay, dayLabel, DAYS, DAYS_SHORT, MONTHS,
    intervals, isOpenAt, status, atStatus, slots, hoursTable,
    intl, isMobileAL, telHref, waHref, validGuestPhone,
    favs, isFav, toggleFav, bookings, addBooking, updateBooking, markSent, removeBooking, isPast, displayStatus, requestText, cancelText, ics,
    toast, copy, ICON, coverHTML, badgeHTML, cardHTML, bindFavs, chrome,
  };
})();
