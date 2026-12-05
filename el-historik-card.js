/* Elhistorik – kort för Home Assistant. Läser elforbrukning.csv via shell_command.el_las.
   https://github.com/Kenn1b/ha-elhistorik */
const EL_CSS = "\n:host{\n  \n  --bg:#f3f3f1; --surface:#fcfcfb; --line:#e3e2de;\n  --ink:#0b0b0b; --ink2:#52514e; --ink3:#85847e;\n  --accent:#2a78d6; --accent2:#eb6834; --avg:#0b0b0b;\n}\n:host([data-theme=\"dark\"]){\n  \n  --bg:#111110; --surface:#1a1a19; --line:#2c2b28;\n  --ink:#f0efec; --ink2:#c3c2b7; --ink3:#8d8b82;\n  --accent:#3987e5; --accent2:#d95926; --avg:#f0efec;\n}\n*{box-sizing:border-box}\n.root{\n  display:block; min-height:calc(100vh - var(--header-height,56px));\n  background:var(--bg); color:var(--ink);\n  font:400 15px/1.45 system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;\n  padding:20px 16px 40px;\n  -webkit-text-size-adjust:100%;\n}\nmain{max-width:980px;margin:0 auto}\nheader{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:6px 16px;margin-bottom:18px}\nh1{font-size:30px;font-weight:300;letter-spacing:-.02em;margin:0}\n.sub{color:var(--ink3);font-size:13px}\n.lbl{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--ink3);font-weight:500}\n.ranges{display:flex;gap:6px;margin-bottom:18px;flex-wrap:wrap}\n.ranges button{\n  font:inherit;font-size:13px;color:var(--ink2);background:transparent;\n  border:1px solid var(--line);border-radius:999px;padding:8px 14px;cursor:pointer;min-height:38px;\n}\n.ranges button[aria-pressed=\"true\"]{background:var(--ink);border-color:var(--ink);color:var(--bg);font-weight:600}\n.ranges button:focus-visible,summary:focus-visible{outline:2px solid var(--ink);outline-offset:2px}\n.tiles{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-bottom:10px}\n@media(min-width:720px){.tiles{grid-template-columns:repeat(4,1fr)}}\n.tile,.card{background:var(--surface);border:1px solid var(--line);border-radius:14px}\n.tile{padding:14px 16px}\n.tile .v{font-size:28px;font-weight:300;letter-spacing:-.02em;margin-top:4px;font-variant-numeric:tabular-nums;white-space:nowrap}\n.tile .u{font-size:13px;color:var(--ink3);margin-left:4px;letter-spacing:0}\n.tile .d{font-size:12px;color:var(--ink3);margin-top:2px;min-height:17px}\n.grid{display:grid;gap:10px}\n@media(min-width:720px){.grid.two{grid-template-columns:1fr 1fr}}\n.card{padding:16px;position:relative;margin-bottom:10px;min-width:0}\n.card h2{font-size:17px;font-weight:500;margin:2px 0 2px}\n.card .note{font-size:12px;color:var(--ink3);margin-bottom:10px}\n.legend{display:flex;gap:14px;font-size:12px;color:var(--ink2);margin:6px 0 2px;flex-wrap:wrap}\n.legend i{display:inline-block;vertical-align:middle;margin-right:6px}\n.legend .sw{width:10px;height:10px;border-radius:3px;background:var(--accent)}\n.legend .ln{width:16px;height:2px;background:var(--avg)}\n.chart{position:relative;width:100%;touch-action:pan-y}\n.chart svg{display:block;width:100%;height:auto;overflow:visible}\n.chart text{fill:var(--ink3);font-size:11px;font-variant-numeric:tabular-nums}\n.grid-l{stroke:var(--line);stroke-width:1}\n.bar{fill:var(--accent)}\n.bar.k{fill:var(--accent2)}\n.bar.dim{opacity:.35}\n.avg{fill:none;stroke:var(--avg);stroke-width:2;stroke-linejoin:round;stroke-linecap:round}\n.tip{\n  position:absolute;top:0;left:0;pointer-events:none;z-index:5;\n  background:var(--ink);color:var(--bg);border-radius:8px;padding:7px 10px;font-size:12px;line-height:1.4;\n  white-space:nowrap;opacity:0;transition:opacity .08s;font-variant-numeric:tabular-nums;\n}\n.tip b{font-weight:600}\n.tip.on{opacity:1}\n.hbars{display:grid;grid-template-columns:auto 1fr auto;gap:9px 12px;align-items:center;font-size:13px}\n.hbars .n{color:var(--ink2);white-space:nowrap}\n.hbars .t{height:10px;background:transparent;border-radius:0 4px 4px 0}\n.hbars .t i{display:block;height:100%;min-width:2px;background:var(--accent);border-radius:0 4px 4px 0}\n.hbars .x{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}\n.hbars .x small{color:var(--ink3);font-size:11px;margin-left:6px}\ndetails summary{cursor:pointer;font-size:17px;font-weight:500;list-style:none;display:flex;justify-content:space-between;align-items:center;min-height:30px}\ndetails summary::-webkit-details-marker{display:none}\ndetails summary::after{content:\"+\";color:var(--ink3);font-weight:300;font-size:22px;line-height:1}\ndetails[open] summary::after{content:\"–\"}\n.tw{overflow-x:auto;margin-top:12px}\ntable{border-collapse:collapse;width:100%;font-size:12.5px;font-variant-numeric:tabular-nums}\nth,td{padding:6px 7px;text-align:right;white-space:nowrap;border-bottom:1px solid var(--line)}\nth{font-weight:500;color:var(--ink3);font-size:11px;letter-spacing:.04em;text-transform:uppercase}\nth:first-child,td:first-child{text-align:left;position:sticky;left:0;background:var(--surface)}\n.msg{padding:28px 16px;text-align:center;color:var(--ink2)}\n.msg b{display:block;color:var(--ink);font-weight:500;font-size:17px;margin-bottom:6px}\n.msg code{font-size:12px;color:var(--ink3)}\n[hidden]{display:none!important}\n";
const EL_HTML = "<main>\n  <header>\n    <h1>Elförbrukning</h1>\n    <div class=\"sub\" id=\"stamp\">Läser in…</div>\n  </header>\n\n  <div id=\"msg\" class=\"card msg\" hidden></div>\n\n  <div id=\"app\" hidden>\n    <div class=\"ranges\" role=\"group\" aria-label=\"Period\">\n      <button data-r=\"30\">30 dagar</button>\n      <button data-r=\"90\">90 dagar</button>\n      <button data-r=\"365\">12 månader</button>\n      <button data-r=\"0\">Allt</button>\n    </div>\n\n    <section class=\"tiles\">\n      <div class=\"tile\"><div class=\"lbl\">Förbrukning</div><div class=\"v\" id=\"t-kwh\"></div><div class=\"d\" id=\"t-kwh-d\"></div></div>\n      <div class=\"tile\"><div class=\"lbl\">Kostnad</div><div class=\"v\" id=\"t-kr\"></div><div class=\"d\" id=\"t-kr-d\"></div></div>\n      <div class=\"tile\"><div class=\"lbl\">Snitt per dag</div><div class=\"v\" id=\"t-avg\"></div><div class=\"d\" id=\"t-avg-d\"></div></div>\n      <div class=\"tile\"><div class=\"lbl\">Snittpris</div><div class=\"v\" id=\"t-pris\"></div><div class=\"d\" id=\"t-pris-d\"></div></div>\n    </section>\n\n    <section class=\"card\">\n      <div class=\"lbl\" id=\"c1-lbl\"></div>\n      <h2>Förbrukning</h2>\n      <div class=\"legend\" id=\"c1-legend\">\n        <span><i class=\"sw\"></i>kWh per dag</span><span><i class=\"ln\"></i>7-dagarsmedel</span>\n      </div>\n      <div class=\"chart\" id=\"c1\"></div>\n    </section>\n\n    <section class=\"card\">\n      <div class=\"lbl\" id=\"c2-lbl\"></div>\n      <h2>Kostnad</h2>\n      <div class=\"chart\" id=\"c2\"></div>\n    </section>\n\n    <div class=\"grid two\">\n      <section class=\"card\">\n        <div class=\"lbl\">kWh i perioden</div>\n        <h2>Apparater</h2>\n        <div class=\"note\" id=\"app-note\"></div>\n        <div class=\"hbars\" id=\"hbars\"></div>\n      </section>\n      <section class=\"card\">\n        <div class=\"lbl\">Snitt kWh</div>\n        <h2>Veckodagar</h2>\n        <div class=\"note\">Genomsnittlig förbrukning per veckodag i perioden.</div>\n        <div class=\"chart\" id=\"c3\"></div>\n      </section>\n    </div>\n\n    <section class=\"card\">\n      <details id=\"tbl-d\">\n        <summary>Tabell</summary>\n        <div class=\"note\" style=\"margin:8px 0 0\">Kr är dygnets totala kostnad. Alla andra kolumner är kWh: först hela hemmet, sedan varje apparat.</div>\n        <div class=\"tw\"><table id=\"tbl\"></table></div>\n      </details>\n    </section>\n  </div>\n</main>";

// Standardapparater: [kolumn i csv, namn, kort namn i tabellen]. Ersätts av `devices` i kortets konfiguration.
const EL_DEFAULT_DEVICES = [
  ["tvatt","Tvättmaskin","Tvätt"],["tork","Torktumlare","Tork"],["disk","Diskmaskin","Disk"],["truenas","TrueNAS","NAS"],
  ["kaffe","Kaffebryggare","Kaffe"],["airfryer","Airfryer","Fryer"],["panel_hall","Panel hall","Hall"],
  ["panel_sovrum","Panel sovrum","Sovrum"],["qi","Qi-laddare","Qi"]
];

function elInit(root, getHass, cfg){
"use strict";
cfg = cfg || {};
const DEV = Array.isArray(cfg.devices) && cfg.devices.length
  ? cfg.devices.map(d => Array.isArray(d) ? [d[0], d[1] ?? d[0], d[2] ?? d[1] ?? d[0]] : [d.column, d.name ?? d.column, d.short ?? d.name ?? d.column])
  : EL_DEFAULT_DEVICES;
const CMD = String(cfg.shell_command || "el_las");
const COLS = ["kwh","kostnad",...DEV.map(d => d[0])];
const MON = ["jan","feb","mar","apr","maj","jun","jul","aug","sep","okt","nov","dec"];
const WD = ["mån","tis","ons","tor","fre","lör","sön"];
const $ = id => root.getElementById(id);

const nf = (v, d = 0) => v == null || !isFinite(v) ? "–" : v.toLocaleString("sv-SE", {minimumFractionDigits: d, maximumFractionDigits: d});
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const toDate = s => { const [y, m, d] = s.split("-").map(Number); return new Date(Date.UTC(y, m - 1, d)); };
const iso = d => d.toISOString().slice(0, 10);
const short = s => { const d = toDate(s); return d.getUTCDate() + " " + MON[d.getUTCMonth()]; };
const long = s => { const d = toDate(s); return WD[(d.getUTCDay() + 6) % 7] + " " + d.getUTCDate() + " " + MON[d.getUTCMonth()] + " " + d.getUTCFullYear(); };

let rows = [], range = Number(localStorageGet("el-range") ?? 30);
function localStorageGet(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }
function localStorageSet(k, v){ try { localStorage.setItem(k, v); } catch(e){} }

function parse(txt){
  const map = new Map();
  for (const line of txt.split(/\r?\n/)) {
    const f = line.trim().split(";");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(f[0])) continue;
    const r = {datum: f[0]};
    COLS.forEach((c, i) => {
      const s = (f[i + 1] ?? "").trim().replace(",", ".");
      const n = s === "" ? NaN : Number(s);
      r[c] = isFinite(n) ? n : null;
    });
    map.set(r.datum, r);              // samma datum två gånger: sista raden gäller
  }
  return [...map.values()].sort((a, b) => a.datum < b.datum ? -1 : 1);
}

async function load(){
  try {
    const hass = getHass();
    if (!hass) return;
    const res = await hass.callWS({type: "call_service", domain: "shell_command", service: CMD, service_data: {}, return_response: true});
    const out = res && res.response ? res.response : {};
    if (out.returncode) throw new Error("kod " + out.returncode);
    rows = parse(out.stdout || "");
    if (!rows.length) throw new Error("tom");
    $("msg").hidden = true; $("app").hidden = false;
    $("stamp").textContent = "Senast loggat " + long(rows[rows.length - 1].datum) + " · " + nf(rows.length) + " dagar";
    render();
  } catch (e) {
    if (rows.length) return;          // behåll det som redan visas
    $("app").hidden = true; $("msg").hidden = false;
    $("stamp").textContent = "";
    $("msg").innerHTML = e.message === "tom"
      ? "<b>Inga rader i loggfilen ännu</b>Filen finns men innehåller inga dagar."
      : "<b>Kan inte läsa loggfilen</b>Kommandot <code>shell_command." + esc(CMD) + "</code> svarade inte (" + esc(e.message || e.code || "okänt fel") + ").";
  }
}

const sum = (a, k) => a.reduce((s, r) => s + (r[k] ?? 0), 0);
const cnt = (a, k) => a.reduce((s, r) => s + (r[k] != null ? 1 : 0), 0);

function slice(){
  if (!range) return rows;
  const end = toDate(rows[rows.length - 1].datum);
  const from = iso(new Date(end.getTime() - (range - 1) * 864e5));
  return rows.filter(r => r.datum >= from);
}
function prevSlice(){
  if (!range) return [];
  const end = toDate(rows[rows.length - 1].datum);
  const to = iso(new Date(end.getTime() - range * 864e5));
  const from = iso(new Date(end.getTime() - (2 * range - 1) * 864e5));
  const p = rows.filter(r => r.datum >= from && r.datum <= to);
  return p.length >= range * 0.9 ? p : [];   // jämför bara mot en i stort sett komplett period
}
function byMonth(a){
  const m = new Map();
  for (const r of a) {
    const k = r.datum.slice(0, 7);
    if (!m.has(k)) m.set(k, {key: k, kwh: 0, kostnad: 0, n: 0, nk: 0, kwhK: 0});
    const o = m.get(k); o.kwh += r.kwh ?? 0; o.n++;
    if (r.kostnad != null) { o.kostnad += r.kostnad; o.nk++; o.kwhK += r.kwh ?? 0; }
  }
  return [...m.values()];
}

function render(){
  root.querySelectorAll(".ranges button").forEach(b => b.setAttribute("aria-pressed", String(Number(b.dataset.r) === range)));
  const cur = slice(), prev = prevSlice();
  const kwh = sum(cur, "kwh"), kr = sum(cur, "kostnad"), n = cnt(cur, "kwh");
  const kd = cur.filter(r => r.kostnad != null), nk = kd.length, kwhK = sum(kd, "kwh");
  const full = a => a.length && a.every(r => r.kostnad != null);
  const delta = (now, was) => {
    if (!prev.length || !was) return "";
    const p = (now - was) / was * 100;
    return (p >= 0 ? "+" : "−") + nf(Math.abs(p), 0) + " % mot perioden före";
  };
  $("t-kwh").innerHTML = nf(kwh, kwh < 100 ? 1 : 0) + '<span class="u">kWh</span>';
  $("t-kwh-d").textContent = delta(kwh, sum(prev, "kwh"));
  $("t-kr").innerHTML = (nk ? nf(kr, 0) : "–") + '<span class="u">kr</span>';
  $("t-kr-d").textContent = !nk ? "Ingen kostnad loggad" : nk < cur.length ? "Kostnad loggad " + nk + " av " + cur.length + " dagar" : full(prev) ? delta(kr, sum(prev, "kostnad")) : "";
  $("t-avg").innerHTML = nf(n ? kwh / n : null, 1) + '<span class="u">kWh</span>';
  $("t-avg-d").textContent = nk ? nf(kr / nk, 0) + " kr per dag" : "";
  $("t-pris").innerHTML = nf(kwhK ? kr / kwhK : null, 2) + '<span class="u">kr/kWh</span>';
  $("t-pris-d").textContent = cur.length ? short(cur[0].datum) + " – " + short(cur[cur.length - 1].datum) : "";

  const daily = cur.length <= 92;
  $("c1-legend").hidden = !daily;
  $("c1-lbl").textContent = daily ? "kWh per dag" : "kWh per månad";
  $("c2-lbl").textContent = daily ? "Kronor per dag" : "Kronor per månad";
  if (daily) {
    const avg = cur.map(r => {
      const i = rows.indexOf(r), w = rows.slice(Math.max(0, i - 6), i + 1).filter(x => x.kwh != null);
      return w.length >= 4 ? sum(w, "kwh") / w.length : null;
    });
    bars($("c1"), cur.map((r, i) => ({v: r.kwh, x: short(r.datum), tip: "<b>" + long(r.datum) + "</b><br>" + nf(r.kwh, 2) + " kWh" + (avg[i] != null ? "<br>7-dagarsmedel " + nf(avg[i], 2) : "")})), {line: avg, dec: 0});
    bars($("c2"), cur.map(r => ({v: r.kostnad, x: short(r.datum), tip: "<b>" + long(r.datum) + "</b><br>" + (r.kostnad == null ? "ingen kostnad loggad" : nf(r.kostnad, 2) + " kr") + (r.kwh && r.kostnad != null ? "<br>" + nf(r.kostnad / r.kwh, 2) + " kr/kWh" : "")})), {dec: 0, cls: "k"});
  } else {
    const m = byMonth(cur);
    const lab = o => MON[Number(o.key.slice(5)) - 1] + (o.key.slice(5) === "01" ? " " + o.key.slice(2, 4) : "");
    const mfull = o => MON[Number(o.key.slice(5)) - 1] + " " + o.key.slice(0, 4);
    bars($("c1"), m.map(o => ({v: o.kwh, x: lab(o), tip: "<b>" + mfull(o) + "</b><br>" + nf(o.kwh, 0) + " kWh<br>" + o.n + " loggade dagar · " + nf(o.kwh / o.n, 1) + " kWh/dag"})), {dec: 0, all: true});
    bars($("c2"), m.map(o => ({v: o.nk ? o.kostnad : null, x: lab(o), tip: "<b>" + mfull(o) + "</b><br>" + (o.nk ? nf(o.kostnad, 0) + " kr · " + o.nk + " av " + o.n + " dagar<br>" + (o.kwhK ? nf(o.kostnad / o.kwhK, 2) + " kr/kWh" : "") : "ingen kostnad loggad")})), {dec: 0, all: true, cls: "k"});
  }

  // Apparater
  const devRows = cur.filter(r => DEV.some(d => r[d[0]] != null));
  const tot = sum(devRows, "kwh");
  const list = DEV.map(([k, name]) => ({name, v: sum(devRows, k), has: cnt(devRows, k)})).filter(d => d.has).sort((a, b) => b.v - a.v);
  if (!list.length) {
    $("app-note").textContent = "Ingen apparatdata i den här perioden.";
    $("hbars").innerHTML = "";
  } else {
    const max = Math.max(...list.map(d => d.v), 0.001), rest = Math.max(0, tot - list.reduce((s, d) => s + d.v, 0));
    $("app-note").textContent = devRows.length + " dagar med apparatdata, från " + short(devRows[0].datum) + ". Övrigt i hemmet: " + nf(rest, 1) + " kWh.";
    $("hbars").innerHTML = list.map(d =>
      '<div class="n">' + esc(d.name) + '</div><div class="t"><i style="width:' + (d.v / max * 100).toFixed(1) + '%"></i></div>' +
      '<div class="x">' + nf(d.v, d.v < 10 ? 2 : 1) + '<small>' + (tot ? nf(d.v / tot * 100, 1) + " %" : "") + '</small></div>').join("");
  }

  // Veckodagar
  const w = WD.map(() => ({s: 0, n: 0}));
  for (const r of cur) if (r.kwh != null) { const i = (toDate(r.datum).getUTCDay() + 6) % 7; w[i].s += r.kwh; w[i].n++; }
  bars($("c3"), w.map((o, i) => ({v: o.n ? o.s / o.n : null, x: WD[i], tip: "<b>" + WD[i] + "</b><br>" + (o.n ? nf(o.s / o.n, 2) + " kWh i snitt<br>" + o.n + " dagar" : "ingen data")})), {dec: 0, all: true, h: 190});

  // Tabell
  const used = DEV.filter(d => cur.some(r => r[d[0]] != null));
  const t = cur.slice().reverse().slice(0, 400);
  $("tbl").innerHTML = "<thead><tr><th>Datum</th><th>Kr</th><th title=\"Total förbrukning\">kWh</th>" + used.map(d => '<th title="' + esc(d[1]) + '">' + esc(d[2]) + "</th>").join("") + "</tr></thead><tbody>" +
    t.map(r => "<tr><td>" + r.datum + "</td><td>" + (r.kostnad == null ? "" : nf(r.kostnad, 2)) + "</td><td>" + nf(r.kwh, 2) + "</td>" + used.map(d => "<td>" + (r[d[0]] == null ? "" : nf(r[d[0]], 2)) + "</td>").join("") + "</tr>").join("") + "</tbody>";
}

function nice(max){
  if (!(max > 0)) return {top: 1, step: 0.5};
  const raw = max / 3, p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p;
  const step = (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p;
  return {top: Math.ceil(max / step) * step, step};
}

function bars(el, data, o = {}){
  el._d = data; el._o = o;
  const W = Math.max(260, el.clientWidth || 320), H = o.h || 230;
  const mL = 34, mR = 6, mT = 10, mB = 22, pw = W - mL - mR, ph = H - mT - mB;
  const vals = data.map(d => d.v ?? 0).concat((o.line || []).map(v => v ?? 0));
  const {top, step} = nice(Math.max(...vals, 0));
  const y = v => mT + ph - (v / top) * ph;
  const slot = pw / data.length, bw = Math.max(1, slot - (slot > 5 ? 2 : slot > 2.5 ? 1 : 0));
  const dec = step < 1 ? (step < 0.1 ? 2 : 1) : 0;
  let s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Stapeldiagram">';
  for (let v = 0; v <= top + 1e-9; v += step)
    s += '<line class="grid-l" x1="' + mL + '" x2="' + (W - mR) + '" y1="' + y(v).toFixed(1) + '" y2="' + y(v).toFixed(1) + '"/>' +
         '<text x="' + (mL - 6) + '" y="' + (y(v) + 3.5).toFixed(1) + '" text-anchor="end">' + nf(v, dec) + "</text>";
  data.forEach((d, i) => {
    if (d.v == null || d.v <= 0) return;
    const x = mL + i * slot + (slot - bw) / 2, yy = y(d.v), h = mT + ph - yy, r = Math.min(4, bw / 2, h);
    s += '<path class="bar' + (o.cls ? " " + o.cls : "") + '" data-i="' + i + '" d="M' + x.toFixed(2) + " " + (mT + ph) + "V" + (yy + r).toFixed(2) + "q0 " + (-r) + " " + r + " " + (-r) +
         "h" + (bw - 2 * r).toFixed(2) + "q" + r + " 0 " + r + " " + r + "V" + (mT + ph) + 'z"/>';
  });
  if (o.line) {
    let p = "", pen = false;
    o.line.forEach((v, i) => {
      if (v == null) { pen = false; return; }
      p += (pen ? "L" : "M") + (mL + i * slot + slot / 2).toFixed(1) + " " + y(v).toFixed(1); pen = true;
    });
    s += '<path class="avg" d="' + p + '"/>';
  }
  const every = o.all ? Math.max(1, Math.ceil(data.length / Math.floor(pw / 34))) : Math.max(1, Math.ceil(data.length / Math.max(2, Math.floor(pw / 62))));
  for (let i = data.length - 1; i >= 0; i -= every) {
    const cx = mL + i * slot + slot / 2;
    const anchor = cx > W - mR - 22 ? "end" : cx < mL + 18 ? "start" : "middle";
    s += '<text x="' + (anchor === "end" ? W - mR : anchor === "start" ? mL : cx).toFixed(1) + '" y="' + (H - 6) + '" text-anchor="' + anchor + '">' + esc(data[i].x) + "</text>";
  }
  s += "</svg>";
  let tip = el.querySelector(".tip");
  el.innerHTML = s;
  if (!tip) { tip = document.createElement("div"); tip.className = "tip"; }
  tip.classList.remove("on"); el.appendChild(tip);
  el._g = {mL, slot, W};
  if (!el._bound) {
    el._bound = true;
    const move = e => {
      const g = el._g, d = el._d, box = el.getBoundingClientRect();
      const px = (e.clientX - box.left) * (g.W / box.width);
      const i = Math.min(d.length - 1, Math.max(0, Math.floor((px - g.mL) / g.slot)));
      el.querySelectorAll(".bar").forEach(b => b.classList.toggle("dim", Number(b.dataset.i) !== i));
      const t = el.querySelector(".tip"); t.innerHTML = d[i].tip; t.classList.add("on");
      const cx = (g.mL + i * g.slot + g.slot / 2) * (box.width / g.W);
      const left = Math.min(box.width - t.offsetWidth, Math.max(0, cx - t.offsetWidth / 2));
      t.style.transform = "translate(" + left.toFixed(0) + "px,-" + (t.offsetHeight + 4) + "px)";
    };
    const out = () => { el.querySelectorAll(".bar").forEach(b => b.classList.remove("dim")); el.querySelector(".tip").classList.remove("on"); };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerdown", move);
    el.addEventListener("pointerleave", out);
    el.addEventListener("pointercancel", out);
  }
}

root.querySelectorAll(".ranges button").forEach(b => b.addEventListener("click", () => {
  range = Number(b.dataset.r); localStorageSet("el-range", String(range)); render();
}));
let rt; new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(() => {
  ["c1","c2","c3"].forEach(id => { const el = $(id); if (el._d) bars(el, el._d, el._o); });
}, 80); }).observe(root.querySelector("main"));
document.addEventListener("visibilitychange", () => { if (!document.hidden && root.host.isConnected) load(); });
setInterval(() => { if (root.host.isConnected) load(); }, 30 * 60 * 1000);
return load;
}
class ElHistorikCard extends HTMLElement {
  setConfig(config){ this._config = config || {}; this._theme(); }
  set hass(h){
    this._hass = h; this._theme();
    if (!this._load) {
      const root = this.attachShadow({mode: "open"});
      root.innerHTML = "<style>" + EL_CSS + "</style><div class=\"root\">" + EL_HTML + "</div>";
      this._load = elInit(root, () => this._hass, this._config);
      this._load();
    }
  }
  _theme(){
    const t = this._config && this._config.theme;
    const dark = t === "dark" || (t !== "light" && this._hass && this._hass.themes && this._hass.themes.darkMode);
    this.setAttribute("data-theme", dark ? "dark" : "light");
  }
  getCardSize(){ return 12; }
}
if (!customElements.get("el-historik-card")) customElements.define("el-historik-card", ElHistorikCard);
window.customCards = window.customCards || [];
window.customCards.push({type: "el-historik-card", name: "Elhistorik", description: "Elförbrukning och kostnad över tid från en CSV-logg"});
