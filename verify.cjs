#!/usr/bin/env node
/* verify.cjs – handskrivet facit för Cykelverkstan. Kör: node verify.cjs */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const R = path.join(__dirname, "public");

const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ["data.js", "ljud/lines.js"]) vm.runInContext(fs.readFileSync(path.join(R, f), "utf8"), ctx);
const D = ctx.window.CYKEL, ROST = ctx.window.__ROST || {};

let n = 0, bad = 0;
const ok = (cond, msg) => { n++; if (!cond) { bad++; console.log("FEL:", msg); } };

const U = D.UPPGIFTER;
ok(U.length === 15, "15 uppgifter");
for (const niv of [1, 2, 3]) ok(U.filter(u => u.niva === niv).length === 5, "5 uppgifter i nivå " + niv);
ok(D.NIVAER.length === 3, "3 nivåintro");
ok(new Set(U.filter(u => u.niva > 1).map(u => u.fraga)).size === 10, "10 unika frågor i nivå 2–3");

// fakta, handskrivet facit: fråga -> rätt svar
const facit = {
  "Vilken del gör att du kan styra cykeln?": "Styret",
  "Vilken del för över kraften från pedalerna till bakhjulet?": "Kedjan",
  "Vilken del håller ihop cykeln och bär din vikt?": "Ramen",
  "Vilken del gör att du kan stanna?": "Bromsen",
  "Vilken del gör att det går lättare att trampa i en backe?": "Växeln",
  "Du trampar. I vilken ordning går kraften?": "Pedal, vevparti, kedja, bakhjul",
  "Vilka delar gör att framhjulet svänger när du vrider på styret?": "Styrstam och framgaffel",
  "Vad händer när du klämmer på bromshandtaget?": "Bromsen klämmer mot hjulet så att det bromsas",
  "Varför är ramen byggd av trianglar?": "En triangel ändrar inte form, den är stadig",
  "Varför har däcket ett mönster?": "Mönstret ger grepp mot underlaget"
};

// nivå 1: rätt kort måste vara delens namn
const n1namn = { ram: "Ramen", sadel: "Sadeln", styre: "Styret", hjul: "Hjulet", kedja: "Kedjan" };

for (const u of U) {
  ok(typeof u.fraga === "string" && u.fraga.length > 10, "fråga finns: " + u.fraga);
  ok(u.kort.length === 3, "tre kort: " + u.fraga);
  ok(new Set(u.kort).size === 3, "tre olika kort: " + u.fraga);
  ok(Number.isInteger(u.ratt) && u.ratt >= 0 && u.ratt < 3, "rätt index: " + u.fraga);
  ok(u.forklaring.length > 30, "förklaring: " + u.fraga);
  ok(D.DELAR[u.visar], "visar en känd del: " + u.visar);
  ok(D.DELAR[u.del], "del finns i DELAR: " + u.del);
  ok(ROST[u.fraga] && fs.existsSync(path.join(R, "ljud", ROST[u.fraga] + ".mp3")), "mp3 för frågan: " + u.fraga);
  ok(ROST[D.RATT + " " + u.forklaring] && fs.existsSync(path.join(R, "ljud", ROST[D.RATT + " " + u.forklaring] + ".mp3")), "mp3 för rätt+förklaring: " + u.fraga);
  if (u.niva === 1) {
    ok(u.kort[u.ratt] === n1namn[u.visar], "nivå 1: rätt kort är delens namn (" + u.visar + "): " + u.fraga);
  } else {
    ok(facit[u.fraga] === u.kort[u.ratt], "facit stämmer: " + u.fraga);
  }
}

for (const [q, svar] of Object.entries(facit)) {
  const u = U.find(x => x.fraga === q);
  ok(!!u, "frågan finns: " + q);
  if (u) ok(u.kort[u.ratt] === svar, "rätt svar enligt facit: " + q);
}

// varje del ska ha namn och förklaring
for (const d of ["ram", "sadel", "styre", "gaffel", "hjul", "vevparti", "kedja", "broms", "vaxel", "dack"]) {
  ok(D.DELAR[d] && D.DELAR[d].forklaring.length > 20, "DELAR har förklaring: " + d);
}

// rösttäckning
for (const t of [D.FEL1, D.FEL2, D.NIVA_KLAR, D.ALLA_KLARA, D.SLUT_RAD, ...D.NIVAER.map(x => x.intro)]) {
  ok(ROST[t] && fs.existsSync(path.join(R, "ljud", ROST[t] + ".mp3")), "mp3 saknas: " + t);
}
ok(Object.keys(ROST).filter(t => t.includes("?")).length >= 11, "minst 11 frågor i röstlistan");
ok(Object.values(ROST).every(h => fs.existsSync(path.join(R, "ljud", h + ".mp3"))), "varje röstrad har fil");
const mp3s = fs.readdirSync(path.join(R, "ljud")).filter(f => f.endsWith(".mp3"));
ok(mp3s.length >= Object.keys(ROST).length, "mp3-filer >= antal repliker (" + mp3s.length + "/" + Object.keys(ROST).length + ")");

// kod och html
const app = fs.readFileSync(path.join(R, "app.js"), "utf8");
const html = fs.readFileSync(path.join(R, "index.html"), "utf8");
const css = fs.readFileSync(path.join(R, "styles.css"), "utf8");
ok(!/speechSynthesis/i.test(app + html + fs.readFileSync(path.join(R, "ljud/rosten.js"), "utf8")), "ingen talsyntes");
ok(/window\.__rost/.test(app), "rösten går via __rost");
ok(/kotten\.js/.test(html), "kotten.js med");
ok(/<html lang="sv">/.test(html), "lang=sv");
ok(/name="viewport"/.test(html), "viewport");
ok(/skolappar:kotten" content="top-left"/.test(html), "kotten top-left");
ok(/skolappar:version" content="1"/.test(html), "version 1");
ok(/skolappar:updated" content="2026-12-07"/.test(html), "uppdaterad 2026-12-07");
ok(/site\.webmanifest/.test(html), "manifest");
ok(/För dig som är vuxen/.test(html), "vuxensektion");
ok(/round_done/.test(app) && /round_start/.test(app) && /"level"/.test(app) && /"hint"/.test(app) && /sound_off/.test(app), "skolappar-event");
ok(/prefers-reduced-motion/.test(css), "reduced motion");
ok(/touch-action:manipulation/.test(css), "touch-action");
ok(!/https?:\/\//.test(html.replace(/https:\/\/www\.skolappar\.org\/kotten\.js/, "")), "inga externa länkar");
ok(/OmniVoice/.test(html), "röstattribution");
ok(/Cykelfrämjandet/.test(html) && /NE/.test(html), "källor angivna");

// Lgr22-citatet ordagrant
ok(fs.readFileSync(path.join(R, "data.js"), "utf8").includes(D.LGR22), "Lgr22-citat i data.js");
ok(html.includes(D.LGR22), "Lgr22-citat i index.html");

console.log(`\n${n} kontroller, ${bad} fel`);
process.exit(bad ? 1 : 0);
