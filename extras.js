(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches, fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
const ls = { get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---- Sound (off by default): soft UI sounds through a small reverb ---- */
let soundOn = ls.get("abdulla_sound") === "1", AC = null, MASTER = null;
const audio = () => {
  if (!AC) {
    AC = new (window.AudioContext || window.webkitAudioContext)();
    MASTER = AC.createGain(); MASTER.gain.value = 0.5;
    const lp = AC.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 5200;
    const dl = AC.createDelay(); dl.delayTime.value = 0.12; const fb = AC.createGain(); fb.gain.value = 0.22; const wet = AC.createGain(); wet.gain.value = 0.16;
    MASTER.connect(lp); lp.connect(AC.destination); lp.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(AC.destination);
  }
  if (AC.state === "suspended") AC.resume();
  return AC;
};
const note = (f, t0 = 0, d = 0.18, type = "triangle", v = 0.05, glide) => { if (!soundOn) return; try { const c = audio(), o = c.createOscillator(), g = c.createGain(), t = c.currentTime + t0; o.type = type; o.frequency.setValueAtTime(f, t); if (glide) o.frequency.exponentialRampToValueAtTime(glide, t + d); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(MASTER); o.start(t); o.stop(t + d + 0.03); } catch (e) {} };
const hiss = (t0, d, f, v) => { if (!soundOn) return; try { const c = audio(), n = Math.ceil(c.sampleRate * d), b = c.createBuffer(1, n, c.sampleRate), ch = b.getChannelData(0); for (let i = 0; i < n; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / n); const s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); fl.type = "bandpass"; fl.frequency.value = f; fl.Q.value = 1.1; g.gain.value = v; s.buffer = b; s.connect(fl); fl.connect(g); g.connect(MASTER); s.start(c.currentTime + t0); } catch (e) {} };
const PENTA = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
const SFX = window.sfx = {
  hover: () => note(880, 0, 0.05, "sine", 0.012),
  click: () => { note(520, 0, 0.09, "triangle", 0.05); note(780, 0.05, 0.1, "triangle", 0.04); },
  pluck: (i) => { const f = PENTA[i % 6]; note(f, 0, 0.4, "sine", 0.06); note(f * 2, 0, 0.18, "triangle", 0.018); },
  open: () => note(380, 0, 0.2, "sine", 0.045, 760),
  close: () => note(720, 0, 0.18, "sine", 0.04, 340),
  crumple: () => { for (let i = 0; i < 16; i++) hiss(i * 0.04 + Math.random() * 0.02, 0.04 + Math.random() * 0.04, 1800 + Math.random() * 3200, 0.1 * (1 - i / 20)); },
  thud: () => { note(150, 0, 0.24, "sine", 0.14, 45); hiss(0, 0.05, 900, 0.05); },
  unfold: () => { for (let i = 0; i < 10; i++) hiss(0.08 + i * 0.06, 0.05, 1500 + i * 280, 0.06 + i * 0.006); note(660, 0.6, 0.2, "sine", 0.03, 880); },
  tick: (p) => note(500 + p * 600, 0, 0.04, "square", 0.01),
  done: () => [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => note(f, i * 0.08, 0.45, "sine", 0.05)),
  on: () => { note(523, 0, 0.1, "sine", 0.06); note(784, 0.08, 0.16, "sine", 0.06); },
  off: () => note(392, 0, 0.16, "sine", 0.05, 260)
};
addEventListener("pointerdown", () => { if (soundOn) audio(); }, { once: true });
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[href]");
  if (a && /\.html?$/i.test(a.pathname) && a.origin === location.origin && a.target !== "_blank" && a.pathname !== location.pathname) { SFX.crumple(); setTimeout(SFX.thud, 1150); }
  else if (e.target.closest("button, .btn, .chip, .pill")) SFX.click();
});
document.addEventListener("pointerover", (e) => { if (e.pointerType === "touch" || !e.target.closest) return; const c = e.target.closest(".skill, .project, .info-panel, .nav-link"); if (c && c !== document._h) { document._h = c; SFX.hover(); } });
new MutationObserver(() => document.body.classList.contains("menu-open") ? SFX.open() : SFX.close()).observe(document.body, { attributes: true, attributeFilter: ["class"] });

/* ---- Dock: sound + command menu buttons ---- */
const dock = document.createElement("div"); dock.className = "dock";
dock.innerHTML = '<button class="pill" id="snd" type="button" aria-pressed="false" aria-label="Toggle sound"><span class="sound-bars"><i></i><i></i><i></i></span><span id="snd-t">Sound off</span></button><button class="pill" id="kbtn" type="button" aria-label="Open command menu">Quick menu <kbd>Ctrl K</kbd></button>';
document.body.appendChild(dock);
const setSound = (on, quiet) => { if (!on && soundOn && !quiet) SFX.off(); soundOn = on; ls.set("abdulla_sound", on ? "1" : "0"); $("#snd").setAttribute("aria-pressed", on); $("#snd-t").textContent = on ? "Sound on" : "Sound off"; if (on && !quiet) SFX.on(); };
$("#snd").addEventListener("click", () => setSound(!soundOn)); setSound(soundOn, true);

/* ---- Command menu (Ctrl/Cmd + K) ---- */
let deferredInstall = null;
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferredInstall = e; });
const cmd = document.createElement("div"); cmd.className = "cmdk"; cmd.hidden = true;
cmd.innerHTML = '<div class="cmdk-box" role="dialog" aria-modal="true" aria-label="Command menu"><input type="text" placeholder="Search pages and actions..." aria-label="Search" autocomplete="off"><ul class="cmdk-list" role="listbox"></ul><div class="cmdk-foot">↑ ↓ to move · Enter to open · Esc to close</div></div>';
document.body.appendChild(cmd);
const cin = $("input", cmd), clist = $(".cmdk-list", cmd); let cItems = [], cSel = 0;
const go = (h) => { const a = $(`.nav-links a[href="${h}"]`); a ? a.click() : (location.href = h); };
const actions = () => {
  const seen = new Set(), pages = [];
  $$(".nav-links a").forEach((a) => { const h = a.getAttribute("href"); if (!seen.has(h)) { seen.add(h); pages.push({ t: a.textContent.trim(), k: "Page", run: () => go(h) }); } });
  const list = [...pages,
    { t: "Toggle dark / light theme", k: "Action", run: () => $(".theme-toggle") && $(".theme-toggle").click() },
    { t: soundOn ? "Turn sound off" : "Turn sound on", k: "Action", run: () => setSound(!soundOn) },
    { t: "Back to top", k: "Action", run: () => scrollTo({ top: 0, behavior: "smooth" }) },
    { t: "Open GitHub", k: "Link", run: () => open("https://github.com/abdulla20180409322-boop", "_blank", "noopener") }];
  if (deferredInstall) list.push({ t: "Install this website as an app", k: "PWA", run: () => deferredInstall.prompt() });
  return list;
};
const renderCmd = () => {
  const q = cin.value.trim().toLowerCase();
  cItems = actions().filter((i) => !q || i.t.toLowerCase().includes(q)); cSel = Math.min(cSel, Math.max(0, cItems.length - 1));
  clist.innerHTML = cItems.length ? cItems.map((i, n) => `<li role="option" data-n="${n}" aria-selected="${n === cSel}">${esc(i.t)}<small>${i.k}</small></li>`).join("") : '<li aria-disabled="true">Nothing found</li>';
};
const toggleCmd = (show) => { show = show ?? cmd.hidden; cmd.hidden = !show; if (show) { cin.value = ""; cSel = 0; renderCmd(); setTimeout(() => cin.focus(), 30); SFX.open(); } };
const runCmd = () => { const i = cItems[cSel]; if (i) { toggleCmd(false); setTimeout(i.run, 120); } };
cin.addEventListener("input", () => { cSel = 0; renderCmd(); });
clist.addEventListener("click", (e) => { const li = e.target.closest("li[data-n]"); if (li) { cSel = +li.dataset.n; runCmd(); } });
cmd.addEventListener("click", (e) => { if (e.target === cmd) toggleCmd(false); });
$("#kbtn").addEventListener("click", () => toggleCmd(true));
addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); toggleCmd(); return; }
  if (cmd.hidden) return;
  if (e.key === "Escape") toggleCmd(false);
  else if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); cSel = (cSel + (e.key === "ArrowDown" ? 1 : -1) + cItems.length) % cItems.length; renderCmd(); $('[aria-selected="true"]', clist)?.scrollIntoView({ block: "nearest" }); }
  else if (e.key === "Enter") { e.preventDefault(); runCmd(); }
}, true);

/* ---- Tap / click colour change on skills & projects ---- */
const pal = ["#cfeedb", "#ffd9b3", "#cfe3ff", "#fff0a8", "#f8cfe0", "#e0d4ff"];
document.addEventListener("pointerdown", (e) => {
  const c = e.target.closest(".skill, .project:not(.project-next), .info-panel, .nav-link"); if (!c) return;
  const sibs = $$(".skill, .project, .info-panel, .nav-link", c.parentElement), base = Math.max(0, sibs.indexOf(c));
  c._ci = c._ci === undefined ? base : c._ci + 1;
  c.style.setProperty("--tap", pal[c._ci % pal.length]); SFX.pluck(c._ci); navigator.vibrate && navigator.vibrate(8); c.classList.add("tap-on"); clearTimeout(c._t);
  const off = () => { c._t = setTimeout(() => c.classList.remove("tap-on"), 900); };
  c.addEventListener("pointerup", off, { once: true }); c.addEventListener("pointercancel", off, { once: true }); c.addEventListener("pointerleave", off, { once: true });
});

/* ---- Animated background ---- */
if (!reduce) {
  const cv = document.createElement("canvas"); cv.className = "bg-canvas"; cv.setAttribute("aria-hidden", "true"); document.body.prepend(cv);
  const g = cv.getContext("2d"), dpr = Math.min(devicePixelRatio || 1, 2), G = ["</>", "{ }", "py", "+", "print()", "def", "1", "0", "#"];
  let W, H, col = "#1c8f4c", f = 0;
  const size = () => { W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr; }; size(); addEventListener("resize", size);
  const P = [...Array(innerWidth < 700 ? 14 : 26)].map((_, i) => ({ x: Math.random() * W, y: Math.random() * H, s: 12 + Math.random() * 18, vx: (Math.random() - 0.5) * 0.3, vy: -0.12 - Math.random() * 0.3, g: G[i % G.length], r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.006, a: 0.05 + Math.random() * 0.08 }));
  (function loop() {
    if (!document.hidden) {
      if (f++ % 60 === 0) col = getComputedStyle(root).getPropertyValue("--green").trim() || col;
      g.clearRect(0, 0, W, H); g.fillStyle = col; g.textAlign = "center";
      P.forEach((p) => {
        p.x += p.vx * dpr; p.y += p.vy * dpr; p.r += p.vr;
        if (p.y < -40) { p.y = H + 40; p.x = Math.random() * W; } if (p.x < -60) p.x = W + 60; if (p.x > W + 60) p.x = -60;
        g.save(); g.globalAlpha = p.a; g.translate(p.x, p.y - scrollY * 0.12 * dpr * (p.s / 24)); g.rotate(p.r); g.font = `700 ${p.s * dpr}px "DM Sans",sans-serif`; g.fillText(p.g, 0, 0); g.restore();
      });
    }
    requestAnimationFrame(loop);
  })();
}

/* ---- Projects: render up to 4, search, filter, detail popup ---- */
const grid = $(".projects-grid"), data = (window.PROJECTS || []).slice(0, 4);
const modal = document.createElement("div"); modal.className = "pmodal"; modal.hidden = true; document.body.appendChild(modal);
let lastFocus = null;
const closeModal = () => { modal.hidden = true; document.body.style.overflow = ""; lastFocus && lastFocus.focus && lastFocus.focus(); };
const openModal = (i) => {
  const p = data[i]; if (!p) return; lastFocus = document.activeElement;
  modal.innerHTML = `<div class="pmodal-box" role="dialog" aria-modal="true" aria-labelledby="pm-t"><button class="pmodal-x" type="button" aria-label="Close">✕</button><div class="chips">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}${p.status ? `<span class="tag">${esc(p.status)}</span>` : ""}</div><h3 id="pm-t">${esc(p.title)}</h3><p>${esc(p.desc)}</p>${p.learned ? `<b>What I practised</b><ul>${p.learned.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>` : ""}<div class="project-btns">${p.repo ? `<a class="btn btn-small btn-primary" href="${esc(p.repo)}" target="_blank" rel="noopener noreferrer">GitHub code ↗</a>` : ""}<a class="btn btn-small" href="projects.html">Project overview</a></div></div>`;
  modal.hidden = false; document.body.style.overflow = "hidden"; $(".pmodal-x", modal).focus(); SFX.open();
};
modal.addEventListener("click", (e) => { if (e.target === modal || e.target.closest(".pmodal-x")) closeModal(); });
addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });
if (grid && data.length) {
  const cards = $$(".project:not(.project-next)", grid), next = $(".project-next", grid);
  data.forEach((p, i) => {
    let c = cards[i];
    if (!c) {
      c = document.createElement("article"); c.className = "project pop";
      c.innerHTML = `<div class="project-shot"><div class="code-window" aria-hidden="true"><div class="code-bar"><i></i><i></i><i></i><span>${esc(p.title)}</span></div><pre><span class="c">1</span> <span class="k">print</span>(<span class="s">"${esc(p.title)}"</span>)</pre></div></div><div class="project-info"><span class="tag">${esc(p.tags[0] || "")}</span><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p><div class="project-btns"><button class="btn btn-small btn-primary" type="button" data-open>Details</button>${p.repo ? `<a class="btn btn-small" href="${esc(p.repo)}" target="_blank" rel="noopener noreferrer">GitHub code ↗</a>` : ""}</div></div>`;
      grid.insertBefore(c, next);
    }
    c.dataset.i = i; c.tabIndex = 0; c.dataset.q = (p.title + " " + p.desc + " " + p.tags.join(" ")).toLowerCase(); c.dataset.t = p.tags.join("|");
  });
  if (next) next.hidden = data.length >= 4;
  grid.addEventListener("click", (e) => { const c = e.target.closest(".project[data-i]"); if (!c || e.target.closest(".project-btns a")) return; e.preventDefault(); openModal(+c.dataset.i); });
  grid.addEventListener("keydown", (e) => { const c = e.target.closest(".project[data-i]"); if (c && e.target === c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openModal(+c.dataset.i); } });
}

/* ---- UX: M opens menu, edge swipe, focus trap in popup ---- */
addEventListener("keydown", (ev) => { if (ev.key.toLowerCase() !== "m" || ev.ctrlKey || ev.metaKey || ev.altKey || /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || "") || !cmd.hidden || !modal.hidden) return; const b = $(".menu-toggle"); b && b.click(); });
(() => { let sx = null, sy = 0; addEventListener("touchstart", (t) => { const p = t.touches[0]; sx = p.clientX < 22 ? p.clientX : null; sy = p.clientY; }, { passive: true }); addEventListener("touchend", (t) => { if (sx === null) return; const p = t.changedTouches[0]; if (p.clientX - sx > 70 && Math.abs(p.clientY - sy) < 60 && typeof setMenu === "function") setMenu(true); sx = null; }, { passive: true }); })();
addEventListener("keydown", (ev) => { if (ev.key !== "Tab" || modal.hidden) return; const f = $$("button, a[href]", modal), first = f[0], last = f[f.length - 1]; if (!f.length) return; if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); } else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); } });

/* ---- PWA ---- */
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
})();
