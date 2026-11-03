// TRYEZA — data & logic checks. Run: node tests/check.mjs
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const win = {};
const ctx = vm.createContext({ window: win, console, Intl, Date, URLSearchParams, navigator: { language: "sq" },
  localStorage: { getItem: () => null, setItem: () => {} }, crypto: globalThis.crypto, addEventListener() {}, location: { protocol: "file:", hostname: "" } });
for (const f of ["js/restaurants.js", "js/menus.js", "js/core.js"]) vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx, { filename: f });
const { restorantet: R, qytetet } = win.TRYEZA, M = win.TRYEZA_MENUS, T = win.TRY;

let fail = 0, pass = 0;
const ok = (cond, msg) => { if (cond) pass++; else { fail++; console.error("✗ " + msg); } };

/* data integrity */
const ids = new Set();
for (const r of R) {
  ok(!ids.has(r.id), `duplicate id ${r.id}`); ids.add(r.id);
  ok(qytetet.includes(r.qytet), `${r.id}: unknown city ${r.qytet}`);
  ok(/^\+355 \d/.test(r.telefon) && /^355\d{8,9}$/.test(T.intl(r.telefon)), `${r.id}: bad phone ${r.telefon}`);
  ok([1, 2, 3].includes(r.cmim), `${r.id}: bad price level`);
  ok(r.kuzhina.length > 0 && r.pershkrim.length > 60, `${r.id}: missing cuisine/description`);
  ok(Array.isArray(r.zona) && r.zona.length > 0, `${r.id}: no zones`);
  for (const f of r.fotot) ok(fs.existsSync(path.join(ROOT, f.file)), `${r.id}: missing photo ${f.file}`);
  if (r.orare) for (const [d, list] of Object.entries(r.orare)) {
    ok(+d >= 0 && +d <= 6, `${r.id}: bad weekday ${d}`);
    for (const [a, b] of list) ok(/^\d\d:\d\d$/.test(a) && /^\d\d:\d\d$/.test(b), `${r.id}: bad hours ${a}-${b}`);
  }
  ok(!!r.menu === !!M[r.id], `${r.id}: menu meta and menus.js disagree`);
  if (M[r.id]) {
    const n = M[r.id].reduce((s, [, it]) => s + it.length, 0);
    ok(n === r.menu.nr, `${r.id}: menu count ${n} != ${r.menu.nr}`);
    ok(/^https:\/\//.test(r.menu.url), `${r.id}: menu source url`);
    for (const [k, items] of M[r.id]) {
      ok(k && items.length, `${r.id}: empty category ${k}`);
      for (const [name, price, unit] of items) {
        ok(typeof name === "string" && name.length > 1 && !/\?\?/.test(name), `${r.id}: bad item name ${name}`);
        ok(price === null || (Number.isInteger(price) && price >= 25 && price <= 10000), `${r.id}: odd price ${name} = ${price}`);
        ok(unit === undefined || /^\//.test(unit), `${r.id}: odd unit ${unit}`);
      }
    }
  }
}

/* spot checks against the official sources (verified 2026-11-03) */
const price = (id, name) => { for (const [, it] of M[id]) for (const i of it) if (i[0] === name) return i[1]; return undefined; };
ok(price("tirana-mullixhiu", "Baby goat") === 1600, "Mullixhiu baby goat 1600");
ok(price("tirana-era-blloku", "Petulla të fshira “Made in Korça”") === 640, "Era Blloku petulla 640");
ok(price("tirana-era-vila", "Fërgesë me mish viçi") === 870, "Era Vila fërgesë 870");
ok(price("shkodra-arkapi", "Tavë kosi me mish qingji") === 950, "Arkapi tavë kosi 950");
ok(price("shkodra-fisi", "Tavë kosi") === 800, "Fisi tavë kosi 800");
ok(price("durresi-meison-bistro", "Arragostë") === 9000, "Meison arragostë 9000");
ok(price("durresi-te-peku", "Tiramisu") === 350, "Te Peku tiramisu 350");
ok(price("sarande-rozmarine", "Fava") === 500, "Rozmarine fava 500");
ok(price("tirana-artigiano", "Tavë dheu") === 850, "Artigiano tavë dheu 850");

/* hours logic */
const fake = { orare: { 0: [["07:00", "02:00"]], 1: [["07:00", "02:00"]], 2: [["12:00", "16:00"], ["18:00", "22:00"]], 3: [], 4: [], 5: [], 6: [] } };
ok(T.isOpenAt(fake, "2026-11-02", 23 * 60) === true, "open late Monday");               // Monday 23:00
ok(T.isOpenAt(fake, "2026-11-03", 60) === true, "open 01:00 Tuesday via Monday overflow");
ok(T.isOpenAt(fake, "2026-11-03", 17 * 60) === false, "closed in Tuesday split");
ok(T.isOpenAt(fake, "2026-11-04", 13 * 60) === false, "closed Wednesday");
ok(T.isOpenAt({ orare: null }, "2026-11-04", 600) === null, "unknown hours -> null");
const sl = T.slots({ orare: { 4: [["11:00", "23:59"]] } }, "2099-01-01"); // a Thursday
ok(sl.list[0] === "11:00" && sl.list.at(-1) === "22:30" && !sl.approx, "slots from hours, last seating 1h before close");
ok(T.slots({ orare: null }, "2099-01-01").approx === true, "unknown hours -> approximate slots");
ok(T.addDays("2026-12-31", 1) === "2027-01-01" && T.dowOf("2026-11-03") === 2, "date math");
ok(T.validGuestPhone("069 123 4567") && T.validGuestPhone("+355 69 123 4567") && T.validGuestPhone("+44 7700 900123") && !T.validGuestPhone("123"), "guest phone validation");
ok(T.isMobileAL("+355 69 406 6662") && !T.isMobileAL("+355 22 240 799"), "WhatsApp only for Albanian mobiles");

/* pages reference existing files */
for (const page of fs.readdirSync(ROOT).filter(f => f.endsWith(".html"))) {
  const html = fs.readFileSync(path.join(ROOT, page), "utf8");
  for (const [, ref] of html.matchAll(/(?:src|href)="((?:css|js|fonts|icons|img)\/[^"?#]+)"/g)) ok(fs.existsSync(path.join(ROOT, ref)), `${page}: missing ${ref}`);
}
const sw = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8");
for (const [, f] of sw.match(/SHELL = \[([\s\S]*?)\]/)[1].matchAll(/"([^"]+)"/g)) if (f !== "./") ok(fs.existsSync(path.join(ROOT, f)), `sw.js shell: missing ${f}`);

console.log(`${pass} passed, ${fail} failed · ${R.length} restaurants · ${Object.keys(M).length} menus · ${Object.values(M).reduce((s, c) => s + c.reduce((a, [, it]) => a + it.length, 0), 0)} menu items`);
process.exit(fail ? 1 : 0);
