/* app.js – Cykelverkstan */
(function () {
  const D = window.CYKEL;
  const S = { niva: 1, idx: 0, stjarnor: 0, svarad: false, fel: 0, ljud: true, rundor: [] };
  const $ = (id) => document.getElementById(id);

  const elFraga = $("fragrad"), elScen = $("scen"), elKort = $("kortrad"),
        elForklaring = $("forklaring"), elNasta = $("nasta"),
        elHudNiva = $("hudniva"), elHudUpg = $("hudupg"),
        elHudStjarnor = $("hudstjarnor"), elLjud = $("ljudknapp");

  function handelse(namn, varde) {
    try { if (window.skolappar && window.skolappar.event) window.skolappar.event(namn, varde); } catch (e) {}
  }
  function sag(text) {
    if (!S.ljud || !text) return;
    if (window.__rost) window.__rost(text);
    else console.warn("saknar mp3:", text);
  }
  function nu() { return S.rundor[S.idx]; }

  function hud() {
    elHudNiva.textContent = "Nivå " + S.niva;
    elHudUpg.textContent = (S.idx + 1) + "/" + S.rundor.length;
    elHudStjarnor.textContent = S.stjarnor + " ★";
  }

  /* ---------------- rita ---------------- */
  const STAL = "#3a3f45", ACC = "#b5502f";

  function svg(inner) {
    return '<svg viewBox="0 0 600 320" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' + inner + "</svg>";
  }
  function farg(del, m) { return m === del ? ACC : STAL; }
  const REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function ring(x, y, r, del, m) {
    if (m !== del) return "";
    const anim = REDUCED ? "" : '<animate attributeName="r" values="' + (r - 5) + ';' + (r + 7) + ';' + (r - 5) + '" dur="1.6s" repeatCount="indefinite"/>';
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + ACC + '" stroke-width="3" stroke-dasharray="8 7" opacity="0.9">' + anim + '</circle>';
  }
  function h(j, x, y, r, m) {
    const c = farg("hjul", m), d = farg("dack", m);
    let s = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + d + '" stroke-width="11"/>';
    s += '<circle cx="' + x + '" cy="' + y + '" r="' + (r - 8) + '" fill="none" stroke="' + c + '" stroke-width="4"/>';
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      s += '<line x1="' + x + '" y1="' + y + '" x2="' + (x + Math.cos(a) * (r - 9)) + '" y2="' + (y + Math.sin(a) * (r - 9)) + '" stroke="' + c + '" stroke-width="2"/>';
    }
    s += '<circle cx="' + x + '" cy="' + y + '" r="7" fill="' + c + '"/>';
    return s;
  }

  function cykel(m) {
    const cRam = farg("ram", m), cGaf = farg("gaffel", m), cSty = farg("styre", m),
          cSad = farg("sadel", m), cKed = farg("kedja", m), cVev = farg("vevparti", m),
          cBro = farg("broms", m), cVax = farg("vaxel", m);
    const BB = [252, 226], SAD = [214, 118], STY = [392, 132], FH = [440, 222];
    let s = h(0, 168, 222, 62, m) + h(0, 440, 222, 62, m);
    /* ram */
    s += '<path d="M' + BB[0] + ' ' + BB[1] + ' L' + SAD[0] + ' ' + SAD[1] + ' L' + STY[0] + ' ' + STY[1] + ' L' + BB[0] + ' ' + BB[1] + '" fill="none" stroke="' + cRam + '" stroke-width="9" stroke-linejoin="round"/>';
    s += '<path d="M' + SAD[0] + ' ' + SAD[1] + ' L168 222 M' + BB[0] + ' ' + BB[1] + ' L168 222" fill="none" stroke="' + cRam + '" stroke-width="7"/>';
    /* framgaffel + styrstam */
    s += '<path d="M' + STY[0] + ' ' + STY[1] + ' L' + FH[0] + ' ' + FH[1] + '" fill="none" stroke="' + cGaf + '" stroke-width="8"/>';
    s += '<path d="M' + (STY[0] - 14) + ' ' + (STY[1] - 16) + ' h30" fill="none" stroke="' + cSty + '" stroke-width="9" stroke-linecap="round"/>';
    s += '<path d="M' + STY[0] + ' ' + (STY[1] - 16) + ' L' + STY[0] + ' ' + STY[1] + '" stroke="' + cSty + '" stroke-width="8"/>';
    /* sadel */
    s += '<path d="M' + (SAD[0] - 34) + ' ' + (SAD[1] - 6) + ' q34 -16 66 2 q-30 12 -66 -2 z" fill="' + cSad + '"/>';
    /* vevparti + pedaler */
    s += '<circle cx="' + BB[0] + '" cy="' + BB[1] + '" r="17" fill="none" stroke="' + cVev + '" stroke-width="6"/>';
    s += '<path d="M' + BB[0] + ' ' + BB[1] + ' l-26 22" stroke="' + cVev + '" stroke-width="7" stroke-linecap="round"/>';
    s += '<rect x="' + (BB[0] - 44) + '" y="' + (BB[1] + 20) + '" width="26" height="8" rx="4" fill="' + cVev + '"/>';
    /* kedja */
    s += '<path d="M' + BB[0] + ' ' + (BB[1] - 18) + ' L168 ' + (222 - 12) + ' M' + BB[0] + ' ' + (BB[1] + 18) + ' L168 ' + (222 + 12) + '" stroke="' + cKed + '" stroke-width="4" stroke-dasharray="7 4"/>';
    /* bakväxel */
    s += '<path d="M180 242 l8 24 h14" fill="none" stroke="' + cVax + '" stroke-width="5" stroke-linecap="round"/>';
    /* broms fram */
    s += '<path d="M' + (FH[0] - 18) + ' ' + (FH[1] - 52) + ' q18 8 36 0" fill="none" stroke="' + cBro + '" stroke-width="6"/>';
    s += '<path d="M' + (FH[0] - 16) + ' ' + (FH[1] - 50) + ' l-6 26 M' + (FH[0] + 16) + ' ' + (FH[1] - 50) + ' l6 26" stroke="' + cBro + '" stroke-width="4"/>';
    /* ringar */
    s += ring(BB[0], BB[1], 34, "vevparti", m);
    s += ring(SAD[0], SAD[1], 40, "sadel", m);
    s += ring(STY[0], STY[1] - 10, 32, "styre", m);
    s += ring(300, 175, 96, "ram", m);
    s += ring(210, 222, 44, "kedja", m);
    s += ring(440, 222, 74, "hjul", m);
    s += ring(440, 168, 26, "broms", m);
    s += ring(186, 248, 26, "vaxel", m);
    s += ring(424, 196, 74, "gaffel", m);
    s += ring(168, 222, 70, "dack", m);
    return s;
  }

  /* enskild del, stor */
  function del(d) {
    const c = ACC;
    if (d === "ram") return '<path d="M170 250 L210 110 L400 140 L170 250 M210 110 L110 250 M170 250 L110 250" fill="none" stroke="' + c + '" stroke-width="12" stroke-linejoin="round"/><path d="M210 110 L400 140" stroke="' + c + '" stroke-width="12"/>';
    if (d === "sadel") return '<path d="M170 190 q90 -70 250 -10 q-90 54 -250 10 z" fill="' + c + '"/><path d="M300 196 v54" stroke="' + STAL + '" stroke-width="12"/><path d="M300 250 h60" stroke="' + STAL + '" stroke-width="10"/>';
    if (d === "styre") return '<path d="M160 120 q90 -40 180 0" fill="none" stroke="' + c + '" stroke-width="16" stroke-linecap="round"/><path d="M250 100 v40" stroke="' + c + '" stroke-width="16"/><rect x="236" y="132" width="28" height="80" rx="8" fill="' + STAL + '"/>';
    if (d === "hjul") return h(0, 300, 160, 96, "hjul");
    if (d === "kedja") {
      let s = '<circle cx="170" cy="160" r="46" fill="none" stroke="' + STAL + '" stroke-width="8" stroke-dasharray="4 5"/>';
      s += '<circle cx="430" cy="160" r="26" fill="none" stroke="' + STAL + '" stroke-width="8" stroke-dasharray="4 5"/>';
      s += '<path d="M170 114 L430 134 M170 206 L430 186" stroke="' + c + '" stroke-width="9" stroke-dasharray="12 6"/>';
      return s;
    }
    if (d === "broms") return '<path d="M200 90 q100 30 200 0" fill="none" stroke="' + c + '" stroke-width="12"/><path d="M210 104 l-24 96 M390 104 l24 96" stroke="' + c + '" stroke-width="10"/><rect x="176" y="196" width="30" height="52" rx="8" fill="' + STAL + '"/><rect x="394" y="196" width="30" height="52" rx="8" fill="' + STAL + '"/>';
    if (d === "vevparti") return '<circle cx="300" cy="150" r="54" fill="none" stroke="' + c + '" stroke-width="10"/><circle cx="300" cy="150" r="12" fill="' + c + '"/><path d="M300 150 l-70 60 M300 150 l70 -60" stroke="' + c + '" stroke-width="12" stroke-linecap="round"/><rect x="196" y="196" width="48" height="14" rx="7" fill="' + STAL + '"/><rect x="356" y="76" width="48" height="14" rx="7" fill="' + STAL + '"/>';
    if (d === "vaxel") return '<path d="M250 120 q40 20 80 0" fill="none" stroke="' + c + '" stroke-width="10"/><circle cx="300" cy="150" r="22" fill="none" stroke="' + c + '" stroke-width="8"/><path d="M300 172 l-10 46 h40 l-10 -46" fill="none" stroke="' + c + '" stroke-width="8"/><circle cx="330" cy="230" r="12" fill="' + STAL + '"/>';
    if (d === "dack") return '<circle cx="300" cy="160" r="96" fill="none" stroke="' + c + '" stroke-width="26"/><circle cx="300" cy="160" r="84" fill="none" stroke="#fffdf7" stroke-width="4"/>';
    if (d === "gaffel") return '<path d="M260 80 q-14 90 0 180 M340 80 q14 90 0 180" fill="none" stroke="' + c + '" stroke-width="14"/><path d="M240 80 h120" stroke="' + c + '" stroke-width="14" stroke-linecap="round"/>';
    return "";
  }

  function ritaScen(u) {
    elScen.className = "scen";
    if (u.niva === 1) { elScen.innerHTML = svg(del(u.visar)); return; }
    elScen.innerHTML = svg(cykel(u.visar));
  }

  /* ---------------- korten ---------------- */
  function ritaKort() {
    const u = nu();
    elKort.innerHTML = "";
    // the cards in a new order each time, so the right answer is not always in the same place
    const ordning = u.kort.map((_, i) => i);
    for (let j = ordning.length - 1; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)); [ordning[j], ordning[k]] = [ordning[k], ordning[j]]; }
    ordning.forEach((i) => {
      const text = u.kort[i];
      const b = document.createElement("button");
      b.className = "kort";
      b.dataset.i = i;
      b.textContent = text;
      b.setAttribute("aria-label", text);
      b.addEventListener("click", () => tryck(i));
      elKort.appendChild(b);
    });
  }

  function rita() {
    const u = nu();
    S.svarad = false; S.fel = 0;
    elFraga.textContent = u.fraga;
    elForklaring.hidden = true;
    elNasta.hidden = true;
    ritaScen(u);
    ritaKort();
    hud();
    handelse("round_start");
    setTimeout(() => sag(u.fraga), 600);
  }

  function tryck(i) {
    if (S.svarad) return;
    const u = nu();
    const b = elKort.querySelector('[data-i="' + i + '"]');
    if (i === u.ratt) {
      S.svarad = true;
      S.stjarnor++;
      if (b) b.classList.add("ratt");
      elKort.querySelectorAll(".kort").forEach((k) => (k.disabled = true));
      elForklaring.textContent = u.forklaring;
      elForklaring.hidden = false;
      elNasta.hidden = false;
      hud();
      handelse("round_done", Math.round((S.idx + 1) / S.rundor.length * 100));
      setTimeout(() => sag(D.RATT + " " + u.forklaring), 250);
    } else {
      S.fel++;
      handelse("hint");
      if (b) { b.classList.add("fel"); setTimeout(() => b.classList.remove("fel"), 600); }
      sag(S.fel >= 2 ? D.FEL2 : D.FEL1);
      if (S.fel >= 2) {
        const r = elKort.querySelector('[data-i="' + u.ratt + '"]');
        if (r) r.classList.add("puls");
      }
    }
  }

  /* ---------------- flöde ---------------- */
  function startaNiva(n) {
    S.niva = n;
    S.rundor = D.UPPGIFTER.filter((u) => u.niva === n);
    S.idx = 0;
    $("startskarm").hidden = true;
    $("nivaklar").hidden = true;
    $("slutskarm").hidden = true;
    $("spela").hidden = false;
    rita();
    handelse("level", n);
    sag(D.NIVAER[n - 1].intro);
  }

  elNasta.addEventListener("click", () => {
    S.idx++;
    if (S.idx < S.rundor.length) { rita(); return; }
    if (S.niva < 3) {
      const antal = S.rundor.length;
      $("niva-titel").textContent = "Nivå " + S.niva + " är klar!";
      $("niva-stjarnor").textContent = antal + " av " + antal + " stjärnor";
      $("spela").hidden = true;
      $("nivaklar").hidden = false;
      sag(D.NIVA_KLAR);
    } else {
      $("spela").hidden = true;
      $("slutskarm").hidden = false;
      $("slut-stjarnor").textContent = "★ " + S.stjarnor + " av " + D.UPPGIFTER.length;
      $("slut-rad").textContent = D.SLUT_RAD;
      sag(D.ALLA_KLARA + " " + D.SLUT_RAD);
    }
  });

  $("niva-vidare").addEventListener("click", () => startaNiva(S.niva + 1));
  $("spela-igen").addEventListener("click", () => { S.stjarnor = 0; startaNiva(1); });
  document.querySelector("#startskarm .play").addEventListener("click", () => startaNiva(1));

  elLjud.addEventListener("click", () => {
    S.ljud = !S.ljud;
    elLjud.textContent = S.ljud ? "🔊" : "🔇";
    elLjud.setAttribute("aria-label", S.ljud ? "Stäng av ljud" : "Sätt på ljud");
    if (!S.ljud && window.__rostStopp) window.__rostStopp();
    if (!S.ljud) handelse("sound_off");
  });

  window.__cykel = { S, startaNiva, rita, tryck, D };
})();
