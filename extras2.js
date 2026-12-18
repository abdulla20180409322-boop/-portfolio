(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches, S = window.SITE || {};
const R = (a, b) => a + Math.random() * (b - a);
const ls = { get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
const toast = (t) => { const d = document.createElement("div"); d.className = "toast"; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2600); };
const BITS = ["#1c8f4c", "#ffe27a", "#15181a", "#7ec8ff"];
const burst = (x, y, n = 8) => { if (reduce) return; for (let i = 0; i < n; i++) { const a = document.createElement("span"), r = R(34, 90), t = R(0, 6.28); a.className = "sp"; a.style.cssText = `left:${x}px;top:${y}px;--dx:${Math.cos(t) * r}px;--dy:${Math.sin(t) * r + 30}px;--c:${BITS[i % 4]};--w:${R(5, 9).toFixed(0)}px;--h:${R(7, 13).toFixed(0)}px;--rt:${R(-220, 220).toFixed(0)}deg`; document.body.appendChild(a); setTimeout(() => a.remove(), 900); } };

const hp0 = !!$(".hero-photo");
/* 1. Blank areas: hand-drawn doodles that draw themselves, plus small margin notes */
const P = (d) => `<path pathLength="1" d="${d}"/>`;
const DR = { arrow: P("M12 74C20 38 52 22 82 44M82 44L66 42M82 44L76 29"), spiral: P("M50 52c3-5 11-3 10 4-1 9-14 11-20 3-8-10 0-26 15-27 19-2 31 15 26 32-6 19-30 25-46 14"), star: P("M50 9L61 38 92 41 68 61 76 91 50 74 23 91 32 61 8 41 40 38Z"), wave: P("M6 52q11-24 22 0t22 0 22 0 20-2"), plane: P("M8 56L92 12 62 88 49 60ZM49 60L92 12"), cross: P("M22 20L80 80M79 17L21 83"), loop: P("M10 70C30 10 80 10 60 50S10 70 40 85 92 60 90 30") }, DK = Object.keys(DR);
const NT = ["still learning", "psst... keep scrolling", "this corner was empty", "bug or feature?", "tea break soon", "work in progress", "try typing “python”"];
const hr = new Date().getHours(), GREET = hr < 5 ? "still awake?" : hr < 12 ? "good morning" : hr < 17 ? "good afternoon" : hr < 21 ? "good evening" : "late night coding?";
const COL = ["var(--green)", "var(--ink)", "#d99a00"];
const hosts = $$(".hero, .section, .page-hero, .page-content, .nf");
hosts.forEach((h, k) => {
  h.classList.add("fx-host"); const l = document.createElement("div"); l.className = "fx-side"; l.setAttribute("aria-hidden", "true"); let s = "";
  for (let i = 0; i < 4; i++) {
    const pos = `${i % 2 ? "right" : "left"}:${R(0.5, 3).toFixed(1)}%;top:${R(8, 82).toFixed(0)}%`, rot = R(-12, 12).toFixed(0), dl = R(0, 3).toFixed(1);
    if (i === 1 || (i === 3 && k % 2)) s += `<span class="dn" style="${pos};--r:${rot}deg;--l:${dl}s">${k === 0 && hp0 && i === 1 ? GREET : NT[(k * 3 + i) % NT.length]}</span>`;
    else { const z = R(48, 74).toFixed(0); s += `<svg class="dd" viewBox="0 0 100 100" style="${pos};width:${z}px;height:${z}px;--r:${rot}deg;color:${COL[(k + i) % 3]};--l:${dl}s">${DR[DK[(k * 2 + i) % DK.length]]}</svg>`; }
  }
  l.innerHTML = s; h.prepend(l);
});
if ("IntersectionObserver" in window) { const vo = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("in-view", e.isIntersecting)), { threshold: 0.12 }); hosts.forEach((h) => vo.observe(h)); } else hosts.forEach((h) => h.classList.add("in-view"));
document.addEventListener("pointerdown", (e) => { if (e.target.closest("a, button, input, textarea, .project, .skill, .info-panel, .goals li, .cmdk, .pmodal, .hero-photo")) return; burst(e.clientX, e.clientY, 7); });

/* 2. Photo area is back to the original look; only the secret 5-tap stays */
const hp = $(".hero-photo");
if (hp) { let taps = 0; hp.addEventListener("click", () => { if (++taps >= 5) { taps = 0; party(); } }); }

/* 3. Cursive signature (hand-written reveal) */
const SIG = '<svg class="sig" viewBox="0 0 270 96" role="img" aria-label="MD Abdulla signature"><text class="sig-t" x="8" y="60">MD Abdulla</text><path class="sig-u" d="M10 78C70 66 140 90 258 70" pathLength="1"/></svg>';
const hs = $(".hero-status"); if (hs) hs.insertAdjacentHTML("afterend", '<div class="sig-wrap">' + SIG + "</div>");
$$(".footer-row").forEach((r) => { const w = document.createElement("div"); w.className = "sig-wrap foot"; w.innerHTML = SIG + ' <a class="print-cv" href="#">Save as PDF</a> <a class="print-cv share" href="#">Share</a>'; r.firstElementChild.after(w); $(".print-cv", w).addEventListener("click", (e) => { e.preventDefault(); print(); }); $(".share", w).addEventListener("click", async (e) => { e.preventDefault(); try { if (navigator.share) await navigator.share({ title: document.title, url: location.href }); else { await navigator.clipboard.writeText(location.href); toast("Link copied"); } } catch (err) {} }); });
const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: 0.5 }) : null;
$$(".sig").forEach((s) => io ? io.observe(s) : s.classList.add("is-in"));

/* 4. Hero typing terminal */
const ha = $(".hero-actions");
if (ha && hp) {
  ha.insertAdjacentHTML("afterend", '<div class="term" aria-hidden="true"><b>&gt;&gt;&gt;</b><span id="ty"></span><i></i></div>');
  const L = ['print("Hello, world!")', "for day in range(365): learn()", "import curiosity", "while True: improve()"], t = $("#ty"); let li = 0, ci = 0, del = false;
  if (reduce) t.textContent = L[0]; else (function tick() { const s = L[li]; ci += del ? -1 : 1; t.textContent = s.slice(0, ci); let w = del ? 26 : 70; if (!del && ci === s.length) { del = true; w = 1500; } else if (del && ci === 0) { del = false; li = (li + 1) % L.length; w = 350; } setTimeout(tick, w); })();
}

/* 5. Learning log + day counter (journey page) */
const kick = $(".page-kicker");
if (kick && /^JOURNEY/.test(kick.textContent) && $(".page-callout")) {
  const til = (S.til || []).slice().sort((a, b) => b.date.localeCompare(a.date)), start = S.startDate || (til.length ? til[til.length - 1].date : "");
  const days = start ? Math.max(1, Math.floor((Date.now() - new Date(start + "T00:00:00")) / 864e5) + 1) : 0;
  const fm = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  $(".page-callout").insertAdjacentHTML("beforebegin", `<section class="til"><div class="til-head"><div><p class="eyebrow">LEARNING LOG</p><h2>Today I learned</h2></div>${days ? `<div class="streak"><b>${days}</b><span>days since my first entry</span></div>` : ""}</div><ol class="til-list">${til.map((e, i) => `<li style="animation-delay:${i * 0.08}s"><time>${fm(e.date)}</time><p>${String(e.text).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]))}</p></li>`).join("")}</ol></section>`);
}

/* 6. Skill dots from site-data.js, tick-able goals */
$$(".skill").forEach((s) => { const n = ($("h3", s) || {}).textContent, v = S.skills && S.skills[(n || "").trim()]; if (v == null) return; const d = $$(".dots i", s); d.forEach((i, k) => i.classList.toggle("on", k < v)); const w = $(".dots", s); if (w) w.setAttribute("aria-label", v + " out of " + d.length); });
$$(".goals li").forEach((li, i) => {
  const k = "abdulla_goal_" + i, set = (v) => { li.classList.toggle("is-done", v); li.setAttribute("aria-checked", v); };
  li.tabIndex = 0; li.setAttribute("role", "checkbox"); li.title = "Tap to mark as done"; set(ls.get(k) === "1");
  const tg = () => { const v = !li.classList.contains("is-done"); set(v); ls.set(k, v ? "1" : "0"); if (v) { const b = li.getBoundingClientRect(); burst(b.left + 40, b.top + b.height / 2, 10); window.sfx && sfx.done(); } };
  li.addEventListener("click", tg); li.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tg(); } });
});

/* 7. Live GitHub repos (projects page) */
if ($(".project-detail-visual") && $(".page-callout")) {
  const U = S.github || "abdulla20180409322-boop", box = document.createElement("div"); box.className = "gh-live"; box.innerHTML = "<h3>Live from GitHub</h3><ul></ul>"; $(".page-callout").before(box);
  const ago = (d) => { const n = Math.floor((Date.now() - new Date(d)) / 864e5); return n < 1 ? "today" : n === 1 ? "yesterday" : n + " days ago"; };
  (async () => { try { let c = null; try { c = JSON.parse(sessionStorage.getItem("gh_" + U)); } catch (e) {}
    if (!c || Date.now() - c.t > 6e5) { const r = await fetch(`https://api.github.com/users/${U}/repos?sort=updated&per_page=6`); if (!r.ok) throw 0; c = { t: Date.now(), v: (await r.json()).filter((x) => !x.fork).map((x) => ({ n: x.name, u: x.html_url, l: x.language, p: x.pushed_at })) }; try { sessionStorage.setItem("gh_" + U, JSON.stringify(c)); } catch (e) {} }
    if (!c.v.length) throw 0; const ul = $("ul", box); c.v.forEach((x) => { const li = document.createElement("li"), a = document.createElement("a"); a.href = x.u; a.target = "_blank"; a.rel = "noopener noreferrer"; const b = document.createElement("b"), sm = document.createElement("small"); b.textContent = x.n; sm.textContent = (x.l ? x.l + " · " : "") + "updated " + ago(x.p); a.append(b, sm); li.appendChild(a); ul.appendChild(li); });
  } catch (e) { box.remove(); } })();
}

/* 8. 404 guessing game */
const nf = $(".nf > div");
if (nf) {
  nf.insertAdjacentHTML("beforeend", '<div class="game"><p class="game-t">While you are here, guess my number (1–20)</p><div class="game-row"><input type="number" min="1" max="20" aria-label="Your guess"><button class="btn btn-small btn-primary" type="button">Guess</button></div><p class="game-o" role="status">&gt;&gt;&gt; tries left: 5</p></div>');
  let n = 0, left = 5, over = false; const reset = () => { n = Math.ceil(Math.random() * 20); left = 5; over = false; }; reset();
  const inp = $(".game input"), out = $(".game-o"), go = () => { if (over) { reset(); out.textContent = ">>> new number picked. tries left: 5"; inp.value = ""; return; }
    const g = +inp.value; if (!g || g < 1 || g > 20) { out.textContent = ">>> enter a number from 1 to 20"; return; } left--;
    if (g === n) { out.textContent = ">>> correct! it was " + n + ". press Guess to play again"; over = true; const b = inp.getBoundingClientRect(); burst(b.left + 40, b.top, 12); window.sfx && sfx.done(); }
    else if (!left) { out.textContent = ">>> out of tries. it was " + n + ". press Guess to retry"; over = true; }
    else out.textContent = ">>> " + (g < n ? "too low" : "too high") + ". tries left: " + left; };
  $(".game button").addEventListener("click", go); inp.addEventListener("keydown", (e) => e.key === "Enter" && go());
}

/* 9. Easter egg: type "python", the Konami code, or tap the photo 5 times */
function party() { toast("You found the secret!"); window.sfx && sfx.done(); if (reduce) return; for (let i = 0; i < 44; i++) { const e = document.createElement("span"); e.className = "rain"; e.style.cssText = `left:${R(0, 98)}%;--d:${R(2.2, 4)}s;animation-delay:${R(0, 1.2)}s;--c:${BITS[i % 4]};--w:${R(6, 11).toFixed(0)}px;--h:${R(9, 16).toFixed(0)}px`; document.body.appendChild(e); setTimeout(() => e.remove(), 5500); } }
let buf = "", KON = "ArrowUpArrowUpArrowDownArrowDownArrowLeftArrowRightArrowLeftArrowRightba";
addEventListener("keydown", (e) => { if (/INPUT|TEXTAREA/.test((e.target || {}).tagName || "")) return; buf = (buf + e.key).slice(-90); if (buf.toLowerCase().endsWith("python") || buf.endsWith(KON)) { buf = ""; party(); } });

/* 10. Music: soft generative lo-fi (pads, bass, soft kick, brush hats, gentle melody). Follows the Sound button. */
const AC_ = window.AudioContext || window.webkitAudioContext, hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
const CH = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 52, 55, 59], [55, 59, 62, 65]], SC = [69, 72, 74, 76, 79, 81, 84, 76, 74], SPB = 60 / 70;
const M = { c: null, on: false, step: 0, next: 0, id: 0, mel: 3 };
function init() {
  const c = M.c = new AC_(); M.out = c.createGain(); M.out.gain.value = 0; M.bus = c.createGain();
  const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 2400; const d = c.createDelay(2); d.delayTime.value = SPB * 0.75;
  const fb = c.createGain(); fb.gain.value = 0.34; const w = c.createGain(); w.gain.value = 0.28;
  M.bus.connect(lp); lp.connect(M.out); lp.connect(d); d.connect(fb); fb.connect(d); d.connect(w); w.connect(M.out); M.out.connect(c.destination);
  const b = c.createBuffer(1, c.sampleRate, c.sampleRate), ch = b.getChannelData(0); for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1; M.noise = b;
}
const env = (g, t, a, d, v) => { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + d); };
function tone(f, t, d, type, v, det = 0) { const c = M.c, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = f; o.detune.value = det; env(g, t, Math.min(0.03, d / 3), d, v); o.connect(g); g.connect(M.bus); o.start(t); o.stop(t + d + 0.05); }
function pad(ns, t, d) { const c = M.c; ns.forEach((m) => [-6, 6].forEach((dt) => { const o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(); o.type = "sawtooth"; o.frequency.value = hz(m - 12); o.detune.value = dt; f.type = "lowpass"; f.frequency.value = 650; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.014, t + d * 0.35); g.gain.linearRampToValueAtTime(0.0001, t + d); o.connect(f); f.connect(g); g.connect(M.bus); o.start(t); o.stop(t + d + 0.05); })); }
function kickDrum(t) { const c = M.c, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.16); env(g, t, 0.005, 0.22, 0.2); o.connect(g); g.connect(M.out); o.start(t); o.stop(t + 0.25); }
function hat(t, v) { const c = M.c, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = M.noise; f.type = "highpass"; f.frequency.value = 7500; env(g, t, 0.002, 0.05, v); s.connect(f); f.connect(g); g.connect(M.out); s.start(t); s.stop(t + 0.08); }
function sched() { const c = M.c; while (M.next < c.currentTime + 0.35) { const i = M.step % 8, bar = Math.floor(M.step / 8) % 4, e = SPB / 2, t = M.next + (i % 2 ? e * 0.14 : 0);
  if (i === 0) { pad(CH[bar], M.next, SPB * 4); tone(hz(CH[bar][0] - 12), M.next, SPB * 1.6, "sine", 0.16); }
  if (i === 4) tone(hz(CH[bar][0] - 12), M.next, SPB * 1.2, "sine", 0.1);
  if (i === 0 || i === 5) kickDrum(t); if (i % 2) hat(t, 0.018 + (i === 3 || i === 7 ? 0.01 : 0));
  if (Math.random() < 0.5 && i % 2 === 0) { M.mel = Math.max(0, Math.min(SC.length - 1, M.mel + Math.round(R(-2, 2)))); const f = hz(SC[M.mel]); tone(f, t, 1.1, "triangle", 0.05); if (Math.random() < 0.3) tone(f * 2, t + 0.01, 0.5, "sine", 0.012); }
  M.step++; M.next += e; } }
function mOn() { if (M.on || !AC_) return; if (!M.c) init(); M.on = true; M.c.resume(); M.next = M.c.currentTime + 0.1; M.step = 0; M.out.gain.cancelScheduledValues(0); M.out.gain.linearRampToValueAtTime(0.34, M.c.currentTime + 2); clearInterval(M.id); M.id = setInterval(sched, 120); }
function mOff() { if (!M.on) return; M.on = false; clearInterval(M.id); M.out.gain.cancelScheduledValues(0); M.out.gain.linearRampToValueAtTime(0.0001, M.c.currentTime + 0.8); setTimeout(() => !M.on && M.c.suspend(), 900); }
const snd = $("#snd"), want = () => snd && snd.getAttribute("aria-pressed") === "true";
if (snd) {
  const sync = () => want() ? mOn() : mOff();
  new MutationObserver(sync).observe(snd, { attributes: true, attributeFilter: ["aria-pressed"] });
  const first = () => { if (want()) mOn(); }; addEventListener("pointerdown", first, { once: true }); addEventListener("keydown", first, { once: true });
  document.addEventListener("visibilitychange", () => { if (!M.c) return; document.hidden ? M.c.suspend() : want() && M.c.resume(); });
}

/* 11. UX: progress line, link prefetch, previous/next page, form draft */
const pb = document.createElement("div"); pb.className = "progress"; pb.setAttribute("aria-hidden", "true"); document.body.appendChild(pb);
let tk = false; const upd = () => { tk = false; const h = document.documentElement, m = h.scrollHeight - h.clientHeight; pb.style.transform = `scaleX(${m > 0 ? Math.min(1, h.scrollTop / m) : 0})`; };
addEventListener("scroll", () => { if (!tk) { tk = true; requestAnimationFrame(upd); } }, { passive: true }); upd();
const seen = new Set(), pre = (e) => { const a = e.target.closest && e.target.closest('a[href$=".html"]'); if (!a || a.origin !== location.origin || seen.has(a.href) || a.pathname === location.pathname) return; seen.add(a.href); const l = document.createElement("link"); l.rel = "prefetch"; l.href = a.href; document.head.appendChild(l); };
document.addEventListener("pointerover", pre, { passive: true }); document.addEventListener("touchstart", pre, { passive: true });
const order = $$(".nav-links a[href$='.html']").map((a) => [a.getAttribute("href"), a.textContent.trim()]), cur = location.pathname.split("/").pop() || "index.html", oi = order.findIndex((o) => o[0] === cur);
if (oi > -1 && $("main") && !$(".nf")) { const pv = order[oi - 1], nx = order[oi + 1]; $("main").insertAdjacentHTML("beforeend", `<nav class="pager" aria-label="Previous and next page">${pv ? `<a class="pg-prev" href="${pv[0]}" rel="prev"><small>Previous</small><b>← ${pv[1]}</b></a>` : "<span></span>"}${nx ? `<a class="pg-next" href="${nx[0]}" rel="next"><small>Next</small><b>${nx[1]} →</b></a>` : "<span></span>"}</nav>`); }
const cf = $("#contact-form");
if (cf) { const ns = ["name", "email", "message"]; ns.forEach((n) => { const el = cf.elements[n]; if (!el) return; const k = "abdulla_draft_" + n, v = ls.get(k); if (v && !el.value) el.value = v; el.addEventListener("input", () => { ls.set(k, el.value); el.removeAttribute("aria-invalid"); }); }); cf.addEventListener("reset", () => ns.forEach((n) => ls.set("abdulla_draft_" + n, ""))); }

/* 12. Keyboard shortcuts: ? for help, g then a letter to jump to a page */
const KEYS = { h: "index.html", a: "about.html", s: "skills.html", e: "education.html", p: "projects.html", j: "journey.html", r: "roadmap.html", i: "interests.html", c: "contact.html" };
const help = document.createElement("div"); help.className = "kbd-help"; help.hidden = true;
help.innerHTML = '<div class="kbd-box" role="dialog" aria-modal="true" aria-label="Keyboard shortcuts"><h3>Shortcuts</h3><p><kbd>g</kbd> then <kbd>h</kbd> Home · <kbd>a</kbd> About · <kbd>s</kbd> Skills · <kbd>e</kbd> Education · <kbd>p</kbd> Projects · <kbd>j</kbd> Journey · <kbd>r</kbd> Roadmap · <kbd>i</kbd> Interests · <kbd>c</kbd> Contact</p><p><kbd>Ctrl</kbd> <kbd>K</kbd> quick menu · <kbd>?</kbd> this help · <kbd>Esc</kbd> close</p></div>';
document.body.appendChild(help); help.addEventListener("click", (e) => { if (e.target === help) help.hidden = true; });
let gAt = 0;
addEventListener("keydown", (e) => {
  if (e.key === "Escape") { help.hidden = true; return; }
  if (e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || "") || ($(".cmdk") && !$(".cmdk").hidden)) return;
  if (e.key === "?") { help.hidden = !help.hidden; return; }
  if (e.key === "g") { gAt = Date.now(); return; }
  if (Date.now() - gAt < 1200 && KEYS[e.key]) { gAt = 0; const a = $(`.nav-links a[href="${KEYS[e.key]}"]`); if (a) a.click(); }
});
})();
