/* TRYEZA — my booking requests (stored locally) */
"use strict";
(function () {
  const { t, esc, $, fmtDate, relDay, byId } = TRY;
  TRY.strings({
    sq: {
      "skip": "Kalo te përmbajtja", "k.title": "Rezervimet e mia", "k.sub": "Kërkesat ruhen vetëm në këtë pajisje dhe këtë shfletues. Statusin e ndryshon ti, pasi restoranti të përgjigjet.",
      "k.up": "Të ardhshme", "k.past": "Të kaluara & anuluara",
      "k.emptyT": "Asnjë kërkesë ende", "k.emptyD": "Zgjidh një restorant dhe kërko tavolinë — kërkesa do të shfaqet këtu.", "k.browse": "Shfleto restorantet",
      "k.emptyPast": "Asgjë këtu.", "k.code": "Kodi", "k.notes": "Shënime",
      "k.resend": "Dërgo sërish (WhatsApp)", "k.call": "Telefono", "k.confirm": "Shëno si të konfirmuar", "k.unconfirm": "Ktheje në pritje", "k.cancel": "Anulo",
      "k.cancelQ": "Ta anulojmë këtë kërkesë? Hapet WhatsApp/telefoni që ta njoftosh restorantin.", "k.ics": "Kalendar", "k.delete": "Fshi", "k.deleteQ": "Ta fshijmë nga kjo pajisje?",
      "k.cancelled": "Kërkesa u shënua si e anuluar. Mos harro ta njoftosh restorantin.", "k.confirmed": "U shënua si e konfirmuar.", "k.gone": "Restoranti nuk ekziston më në listë",
      "k.send": "Dërgo me WhatsApp",
    },
    en: {
      "skip": "Skip to content", "k.title": "My bookings", "k.sub": "Requests are stored only on this device and browser. You update the status once the restaurant replies.",
      "k.up": "Upcoming", "k.past": "Past & cancelled",
      "k.emptyT": "No requests yet", "k.emptyD": "Pick a restaurant and request a table — it will appear here.", "k.browse": "Browse restaurants",
      "k.emptyPast": "Nothing here.", "k.code": "Code", "k.notes": "Notes",
      "k.resend": "Send again (WhatsApp)", "k.call": "Call", "k.confirm": "Mark as confirmed", "k.unconfirm": "Back to pending", "k.cancel": "Cancel",
      "k.cancelQ": "Cancel this request? WhatsApp/phone opens so you can tell the restaurant.", "k.ics": "Calendar", "k.delete": "Delete", "k.deleteQ": "Delete it from this device?",
      "k.cancelled": "Marked as cancelled. Don't forget to tell the restaurant.", "k.confirmed": "Marked as confirmed.", "k.gone": "This restaurant is no longer listed",
      "k.send": "Send on WhatsApp",
    },
  });
  TRY.chrome("bookings");
  let tab = "up";

  function render() {
    const all = TRY.bookings().slice().sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    const up = all.filter(b => b.status !== "anuluar" && !TRY.isPast(b));
    const past = all.filter(b => !up.includes(b)).reverse();
    $("#tabs").innerHTML = [["up", "k.up", up.length], ["past", "k.past", past.length]].map(([k, l, n]) => `<button class="chip" type="button" data-tab="${k}" aria-pressed="${tab === k}">${esc(t(l))} · ${n}</button>`).join("");
    const list = tab === "up" ? up : past;
    if (!list.length) {
      $("#list").innerHTML = tab === "up" && !all.length
        ? `<div class="empty"><h3>${esc(t("k.emptyT"))}</h3><p>${esc(t("k.emptyD"))}</p><a class="btn btn-primary" href="restorante.html">${esc(t("k.browse"))}</a></div>`
        : `<div class="empty"><p style="margin:0">${esc(tab === "up" ? t("k.emptyD") : t("k.emptyPast"))}</p></div>`;
      return;
    }
    $("#list").innerHTML = list.map(b => {
      const r = byId(b.restId); const st = TRY.displayStatus(b);
      const ppl = b.party === 1 ? t("person") : t("persons", { n: b.party });
      const live = st === "pergatitur" || st === "derguar" || st === "konfirmuar";
      const acts = !r ? "" : [
        live && TRY.isMobileAL(r.telefon) ? `<a class="btn btn-wa btn-sm" target="_blank" rel="noopener" data-sent="whatsapp" data-code="${b.code}" href="${TRY.waHref(r.telefon, TRY.requestText(b, r))}">${esc(t(st === "pergatitur" ? "k.send" : "k.resend"))}</a>` : "",
        live ? `<a class="btn btn-ghost btn-sm" data-sent="call" data-code="${b.code}" href="${TRY.telHref(r.telefon)}">${esc(t("k.call"))} ${esc(r.telefon)}</a>` : "",
        st === "derguar" ? `<button class="btn btn-ghost btn-sm" type="button" data-act="confirm" data-code="${b.code}">${esc(t("k.confirm"))}</button>` : "",
        st === "konfirmuar" ? `<button class="btn btn-ghost btn-sm" type="button" data-act="unconfirm" data-code="${b.code}">${esc(t("k.unconfirm"))}</button>` : "",
        live ? `<button class="btn btn-ghost btn-sm" type="button" data-act="ics" data-code="${b.code}">${esc(t("k.ics"))}</button>` : "",
        live ? `<button class="btn btn-ghost btn-sm" type="button" data-act="cancel" data-code="${b.code}">${esc(t("k.cancel"))}</button>` : "",
        !live ? `<button class="btn btn-ghost btn-sm" type="button" data-act="delete" data-code="${b.code}">${esc(t("k.delete"))}</button>` : "",
      ].join("");
      return `<article class="bk${live ? "" : " past"}">
        <div><h3>${r ? `<a href="restorant-${encodeURIComponent(r.id)}.html">${esc(r.emer)}</a>` : esc(t("k.gone"))}</h3>
          <div class="meta"><b>${esc(TRY.dayLabel(b.date, { year: true }))} · ${esc(b.time)}</b> · ${esc(ppl)}${b.zone && b.zone !== "any" ? " · " + esc(t("zone." + b.zone)) : ""}</div>
          <div class="meta">${esc(t("k.code"))}: ${esc(b.code)} · ${esc(b.name)} · ${esc(b.phone)}${r ? " · " + esc(r.qytet) : ""}</div>
          ${b.notes ? `<div class="meta">${esc(t("k.notes"))}: ${esc(b.notes)}</div>` : ""}</div>
        <span class="status ${st}">${esc(t("st." + st))}</span>
        <div class="acts">${acts || `<button class="btn btn-ghost btn-sm" type="button" data-act="delete" data-code="${b.code}">${esc(t("k.delete"))}</button>`}</div>
      </article>`;
    }).join("");
  }

  document.addEventListener("click", e => {
    const tb = e.target.closest("[data-tab]"); if (tb) { tab = tb.dataset.tab; render(); return; }
    // WhatsApp or call opened from here: the request is now sent
    const s = e.target.closest("[data-sent]");
    if (s) { TRY.markSent(s.dataset.code, s.dataset.sent); setTimeout(() => { render(); TRY.chrome("bookings"); }, 0); return; }
    const a = e.target.closest("[data-act]"); if (!a) return;
    const b = TRY.bookings().find(x => x.code === a.dataset.code); if (!b) return;
    const r = byId(b.restId);
    const act = a.dataset.act;
    if (act === "confirm") { TRY.updateBooking(b.code, { status: "konfirmuar" }); TRY.toast(t("k.confirmed")); }
    if (act === "unconfirm") TRY.updateBooking(b.code, { status: "derguar" });
    if (act === "ics" && r) TRY.ics(b, r);
    if (act === "cancel") {
      if (!confirm(t("k.cancelQ"))) return;
      // always tell the restaurant: a request sent by hand (copied text) is not visible to the app
      if (!r) { TRY.updateBooking(b.code, { status: "anuluar" }); TRY.toast(t("k.cancelled")); }
      else {
        const url = TRY.isMobileAL(r.telefon) ? TRY.waHref(r.telefon, TRY.cancelText(b, r)) : TRY.telHref(r.telefon);
        // a blocked new window falls back to this tab, so the cancellation always reaches the restaurant
        const w = window.open(url, "_blank");
        if (w) { try { w.opener = null; } catch (_) {} } else location.href = url;
        TRY.updateBooking(b.code, { status: "anuluar" }); TRY.toast(t("k.cancelled"));
      }
    }
    if (act === "delete") { if (!confirm(t("k.deleteQ"))) return; TRY.removeBooking(b.code); }
    render(); TRY.chrome("bookings");
  });
  render();
})();
