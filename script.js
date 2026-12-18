/* ---------- SETTINGS: fill these in ---------- */
const CONFIG = {
  web3formsKey: "",
  email: "",
  linkedin: "",
  instagram: ""
};
/* --------------------------------------------- */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const store = {
  get: (k) => { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
  set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} },
  del: (k) => { try { sessionStorage.removeItem(k); } catch (e) {} }
};
root.classList.add("js");
const yearEl = $("#year");
if (yearEl) yearEl.textContent = new Date().getFullYear();


/* ---------- Scroll reveal (starts once loader / ink is out of the way) ---------- */
let lastY = scrollY, dir = "down";
addEventListener("scroll", () => {
  const y = scrollY;
  if (Math.abs(y - lastY) > 2) { dir = y > lastY ? "down" : "up"; lastY = y; }
}, { passive: true });

const startReveal = (instant) => {
  if (instant) root.classList.add("no-trans");
  $$(".page-hero h1").forEach((h) => { if (h.children.length || h.dataset.split) return; h.dataset.split = 1; h.setAttribute("aria-label", h.textContent.trim()); h.innerHTML = h.textContent.trim().split(/\s+/).map((w, i) => `<span class="w" aria-hidden="true"><span style="--wi:${i}">${w}</span></span>`).join(" "); });
  const els = $$(".section-title, .skill, .project, .goals li, .contact-form, .contact-copy, .about-body, .hero-copy, .hero-photo, .page-hero .container, .page-grid > *, .page-callout, .timeline-item, .project-detail-visual, .education-grid > *, .learning-note, .process-list article, .footer-row");
  $$(".hero-copy > *").forEach((el, i) => el.style.setProperty("--c", i));
  els.forEach((el) => el.classList.add("reveal"));
  if (!("IntersectionObserver" in window)) return els.forEach((el) => el.classList.add("is-visible"));
  const io = new IntersectionObserver((entries) => {
    let n = 0;
    entries.forEach((en) => {
      const el = en.target;
      if (en.isIntersecting) {
        el.style.transition = "none";               // jump to the correct start side, then animate
        el.dataset.from = dir === "up" ? "top" : "bottom";
        void el.offsetWidth;
        el.style.transition = "";
        el.style.setProperty("--d", (instant ? 0 : Math.min(n++, 5) * 90) + "ms");
        el.classList.add("is-visible");
      } else {
        el.style.setProperty("--d", "0ms");
        el.classList.remove("is-visible");
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -4% 0px" });
  els.forEach((el) => io.observe(el));
  if (instant) setTimeout(() => root.classList.remove("no-trans"), 200);
};

/* ---------- Paper-crush transition ---------- */
const makeShatter = (mode) => {
  const sd = Math.random() * 10, W = innerWidth, H = innerHeight, N = 30, cx = W / 2, vy = H / 2, sy = scrollY, rb = Math.min(W, H) * (W < 700 ? 0.17 : 0.125), R = Math.hypot(W, H) * 0.62;
  const bj = (i) => 1 + 0.07 * Math.sin(i * 2.3 + sd) + 0.05 * Math.cos(i * 5.1 + sd * 2) + 0.03 * Math.sin(i * 9.7 + sd);
  const poly = (k, oy, amp) => "polygon(" + [...Array(N)].map((_, i) => { const a = (i / N) * 6.2832, j = k === 0 ? bj(i) : 1 + (Math.random() - 0.5) * amp * Math.min(1, k * 4), d = (rb + (R - rb) * k) * j; return (cx + Math.cos(a) * d).toFixed(0) + "px " + (oy + Math.sin(a) * d).toFixed(0) + "px"; }).join(",") + ")";
  const frames = [1, 0.72, 0.46, 0.25, 0.1, 0].map((k) => ({ clipPath: poly(k, sy + vy, 0.75) }));
  const FN = 18, pts = [...Array(FN)].map((_, i) => { const a = (i / FN) * 6.2832 + Math.sin(i * 7 + sd) * 0.18, r = rb * (0.62 + 0.42 * Math.abs(Math.sin(i * 3.7 + sd))); return [cx + Math.cos(a) * r, vy + Math.sin(a) * r]; });
  const cen = (i) => [cx + Math.sin(i * 5 + sd) * rb * 0.3, vy + Math.cos(i * 3 + sd) * rb * 0.3];
  const facets = pts.map((p, i) => { const q = pts[(i + 1) % FN], k = (i * 7 + Math.floor(sd * 3)) % 5; return `<polygon points="${cen(i)} ${p} ${q}" fill="${k === 0 ? "rgba(255,255,255,.26)" : "rgba(0,0,0," + (0.04 + k * 0.045) + ")"}"/>`; }).join("") + pts.map((p, i) => { if (i % 2) return ""; const c = cen(i); return `<polyline points="${c} ${(c[0] + p[0]) / 2 + (i % 4 ? 3 : -3)},${(c[1] + p[1]) / 2} ${p}" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="1.1"/><polyline points="${c[0] + 1.5},${c[1] + 1.5} ${p[0] + 1.5},${p[1] + 1.5}" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1"/>`; }).join("");
  const el = document.createElement("div");
  el.className = "paper-wipe"; el.setAttribute("aria-hidden", "true");
  el.innerHTML = `<div class="paper-shadow" style="left:${cx - rb * 1.1}px;top:${vy + rb * 0.85}px;width:${rb * 2.2}px;height:${rb * 0.5}px"></div><div class="paper-ball" style="clip-path:${poly(0, vy, 0)}"><div class="pb-tex paper-sheet"></div><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${facets}</svg><div class="pb-shade" style="background:radial-gradient(circle ${rb * 0.8}px at ${cx - rb * 0.32}px ${vy - rb * 0.38}px,rgba(255,255,255,.8),rgba(255,255,255,0) 70%),radial-gradient(circle ${rb * 1.3}px at ${cx - rb * 0.3}px ${vy - rb * 0.35}px,rgba(0,0,0,0) 52%,rgba(0,0,0,.6) 100%)"></div></div>`;
  document.body.appendChild(el);
  const [shadow, ball] = el.children, tex = ball.firstChild, body = document.body, ease = "cubic-bezier(.65,0,.3,1)", t = 850, d = 100;
  if (mode === "out") {
    body.animate(frames, { duration: t, delay: d, easing: ease, fill: "forwards" });
    [ball, shadow].forEach((n) => { n.style.opacity = 0; n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, delay: d + t - 280, fill: "forwards" }); });
    tex.animate([{ transform: "rotate(0deg)" }, { transform: "rotate(220deg)" }], { duration: t, delay: d, easing: ease, fill: "forwards" });
    ball.animate([{ transform: "translateY(0) scale(1)" }, { transform: `translateY(${-rb * 0.55}px) scale(.94,1.08) rotate(-6deg)`, offset: 0.35 }, { transform: "translateY(0) scale(1.1,.88)", offset: 0.62 }, { transform: `translateY(${-rb * 0.12}px) scale(.98,1.03)`, offset: 0.8 }, { transform: "translateY(0) scale(1)" }], { duration: 560, delay: d + t - 120, easing: "ease-out" });
    shadow.animate([{ transform: "scale(1)" }, { transform: "scale(.7)", offset: 0.35 }, { transform: "scale(1.15,1)", offset: 0.62 }, { transform: "scale(1)" }], { duration: 560, delay: d + t - 120, easing: "ease-out" });
  } else {
    const an = body.animate(frames.slice().reverse(), { duration: t, delay: d, easing: ease, fill: "both" });
    an.onfinish = () => an.cancel();
    ball.animate([{ opacity: 1, transform: "scale(1)" }, { opacity: 1, transform: "scale(1.06)", offset: 0.25 }, { opacity: 0, transform: "scale(1.4)" }], { duration: 560, fill: "forwards" });
    shadow.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 350, fill: "forwards" });
    tex.animate([{ transform: "rotate(-220deg)" }, { transform: "rotate(0deg)" }], { duration: t, delay: d, easing: ease, fill: "forwards" });
  }
  return el;
};
const makeShatterOld = (mode, x, y) => {
  const W = root.clientWidth, H = innerHeight, vw = innerWidth, n = vw < 700 ? 4 : 5, m = Math.min(W, H), a0 = Math.random() * 6.28;
  const radii = [m * 0.13, m * 0.34, Math.hypot(W, H) * 1.2];
  const P = radii.map((r) => [...Array(n)].map((_, i) => { const a = a0 + (i * 6.2832) / n + (Math.random() - 0.5) * 0.45, k = r * (1 + (Math.random() - 0.5) * 0.22); return [x + Math.cos(a) * k, y + Math.sin(a) * k]; }));
  const polys = [P[0]];
  for (let k = 0; k < 2; k++) for (let i = 0; i < n; i++) { const j = (i + 1) % n; polys.push([P[k][i], P[k][j], P[k + 1][j], P[k + 1][i]]); }
  const st = document.createElement("div"), wrap = document.createElement("div");
  st.className = "shatter " + mode; st.setAttribute("aria-hidden", "true");
  st.style.setProperty("--x", x + "px"); st.style.setProperty("--y", y + "px");
  wrap.className = "shards";
  const vis = [...($("main") ? $("main").children : []), $(".site-footer")].filter(Boolean).map((el) => [el, el.getBoundingClientRect()]).filter(([, r]) => r.height > 0 && r.bottom > -20 && r.top < H + 20);
  const list = [];
  polys.forEach((poly) => {
    const sh = document.createElement("div"), inn = document.createElement("div");
    sh.className = "shard"; inn.className = "shard-in clone-static";
    sh.style.clipPath = "polygon(" + poly.map(([u, v]) => u.toFixed(1) + "px " + v.toFixed(1) + "px").join(",") + ")";
    inn.style.cssText = "width:100%;height:100%";
    vis.forEach(([el, r]) => { const cl = el.cloneNode(true); cl.style.cssText += `;position:absolute;margin:0;left:${r.left}px;top:${r.top}px;width:${r.width}px`; inn.appendChild(cl); });
    sh.appendChild(inn); wrap.appendChild(sh);
    const cx = Math.min(W, Math.max(0, poly.reduce((t, p) => t + p[0], 0) / poly.length)), cy = Math.min(H, Math.max(0, poly.reduce((t, p) => t + p[1], 0) / poly.length));
    const d = Math.hypot(cx - x, cy - y) || 1;
    sh.style.transformOrigin = `${cx}px ${cy}px`;
    list.push([sh, { dx: ((cx - x) / d) * (120 + d * 0.25), dy: ((cy - y) / d) * 80 + 420 + Math.random() * 380, r: (Math.random() - 0.5) * 60, delay: Math.min(d, 600) * 0.22 + Math.random() * 60 }]);
  });
  const path = (pts, k) => `<path pathLength="1" style="--k:${k}" d="M${pts.map((p) => p[0].toFixed(1) + " " + p[1].toFixed(1)).join("L")}"/>`;
  let c = ""; P[2].forEach((p, i) => { c += path([[x, y], P[0][i], P[1][i], p], i); });
  [0, 1].forEach((k) => { c += path([...P[k], P[k][0]], n + k); });
  st.append(wrap);
  st.insertAdjacentHTML("beforeend", `<svg class="cracks" viewBox="0 0 ${vw} ${H}" preserveAspectRatio="none">${c}</svg>`);
  document.body.appendChild(st);
  list.forEach(([sh, a]) => {
    const away = `translate(${a.dx}px,${a.dy}px) rotate(${a.r}deg) scale(.88)`;
    if (mode === "out") sh.animate([{ transform: "none", opacity: 1 }, { transform: away, opacity: 0.15 }], { duration: 800, delay: 300 + a.delay, easing: "cubic-bezier(.55,0,.85,.35)", fill: "forwards" });
    else sh.animate([{ transform: `translate(${-a.dx}px,${-a.dy * 0.7}px) rotate(${-a.r}deg) scale(.88)`, opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 850, delay: 60 + a.delay * 0.9, easing: "cubic-bezier(.2,.7,.2,1)", fill: "both" });
  });
  return st;
};
const arrivedByInk = store.get("abdulla_nav") === "1";
store.del("abdulla_nav");
const seenLoader = store.get("abdulla_seen") === "1";
store.set("abdulla_seen", "1");

if (arrivedByInk && !reduce) {
  const [ax, ay] = (store.get("abdulla_xy") || "").split(",").map(Number);
  const s = makeShatter("in");
  root.classList.remove("is-arriving");
  startReveal(true);
  setTimeout(() => window.sfx && sfx.unfold(), 0);
  setTimeout(() => s.remove(), 1700);
} else if (!seenLoader && !reduce) {
  /* ---------- Entry page ---------- */
  root.classList.remove("is-arriving");
  const CARDS = [["THE PERSON", "01", "✳", "MD Abdulla", "Class 9 student."], ["THE CRAFT", "02", "</>", "Python Learner", "Code, one small project at a time."], ["THE JOURNEY", "03", "⌘", "Always Curious", "Practise, test, improve."], ["THE APPROACH", "04", "✦", "Strong Basics", "Small steps, steady progress."], ["BASED IN", "05", "↗", "India", "Learning one project at a time."], ["THE WORK", "06", "[ ]", "Games.py", "Python games on GitHub."]];
  const card = ([k, n, ic, t, d], i) => `<div class="ecard" style="order:${i}"><small>${k}<b>${n}</b></small><i>${ic}</i><strong>${t}</strong><span>${d}</span></div>`;
  const loader = document.createElement("div");
  loader.className = "abdulla-loader";
  loader.setAttribute("aria-hidden", "true");
  loader.innerHTML = `<div class="entry"><div class="entry-col l">${[0, 2, 4].map((i) => card(CARDS[i], i)).join("")}</div><div class="entry-core"><p class="entry-kicker">A FEW THINGS ABOUT ME</p><div class="entry-count"><b id="loader-num">0</b><span>%</span></div><p class="entry-tag">A work in progress — by choice.</p><span class="loader-track"><i id="loader-bar"></i></span></div><div class="entry-col r">${[1, 3, 5].map((i) => card(CARDS[i], i)).join("")}</div></div><div class="entry-foot">MD ABDULLA · STUDENT &amp; PYTHON LEARNER</div><button class="entry-skip" type="button">Skip</button><div class="entry-burst">WELCOME!</div>`;
  document.body.appendChild(loader); root.style.overflow = "hidden";
  const items = $$(".ecard", loader), num = $("#loader-num", loader), bar = $("#loader-bar", loader);
  let skipped = false, finished = false, lastDec = -1;
  const finish = () => {
    if (finished) return; finished = true;
    loader.classList.add("burst"); window.sfx && sfx.done();
    setTimeout(() => { loader.classList.add("is-done"); root.style.overflow = ""; startReveal(); setTimeout(() => loader.remove(), 1000); }, 650);
  };
  const tagEl = $(".entry-tag", loader), STAT = ["Warming up...", "Getting things ready...", "Almost there..."];
  const skip = () => { skipped = true; };
  loader.addEventListener("click", skip);
  addEventListener("keydown", (e) => { if (!finished && (e.key === "Enter" || e.key === " " || e.key === "Escape")) skip(); });
  $(".entry-skip", loader).addEventListener("click", () => { skipped = true; });
  const dur = 2500, t0 = performance.now();
  const tick = (now) => {
    const p = skipped ? 1 : Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 1.8);
    const dec = Math.round(e * 10); if (dec !== lastDec) { lastDec = dec; window.sfx && sfx.tick(e); }
    num.textContent = Math.round(e * 100); if (tagEl && !skipped) tagEl.textContent = STAT[Math.min(2, Math.floor(e * 3))];
    bar.style.transform = `scaleX(${e})`;
    items.forEach((el, i) => el.classList.toggle("on", skipped || e > (i + 0.3) / 6.4));
    if (p < 1) return requestAnimationFrame(tick);
    setTimeout(finish, 120);
  };
  requestAnimationFrame(tick);
} else {
  root.classList.remove("is-arriving");
  startReveal();
}

/* ---------- Leaving a page: the page is crushed into a ball ---------- */
let leaving = false;
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[href]");
  if (!a || leaving || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === "_blank" || a.hasAttribute("download")) return;
  const to = new URL(a.href, location.href);
  if (to.origin !== location.origin || !/\.html?$/i.test(to.pathname) || to.pathname === location.pathname) return;
  e.preventDefault();
  if (reduce) { location.href = to.href; return; }
  leaving = true;
  store.set("abdulla_nav", "1");
  setMenu(false);
  const x = e.clientX || innerWidth / 2, y = e.clientY || innerHeight / 2;
  store.set("abdulla_xy", x + "," + y);
  makeShatter("out");
  setTimeout(() => { location.href = to.href; }, 1500);
});
addEventListener("pageshow", (e) => {
  if (e.persisted) { $$(".shatter,.paper-wipe").forEach((n) => n.remove()); document.body.getAnimations().forEach((a) => { if (a.effect && a.effect.target === document.body) a.cancel(); }); leaving = false; }
});

/* ---------- Active page + drawer extras ---------- */
(() => {
  const page = location.pathname.split("/").pop() || "index.html";
  $$(".nav-links a").forEach((l) => {
    if (l.getAttribute("href") === page) { l.classList.add("active"); const d = l.closest("details"); if (d) d.open = true; }
  });
  $$(".nav-links > *").forEach((el, i) => el.style.setProperty("--k", i));
  const navRight = $(".nav-right");
  if (navRight && !$(".sidebar-bottom")) {
    const bar = document.createElement("div");
    bar.className = "sidebar-bottom";
    bar.innerHTML = `<div class="sidebar-status"><span class="pulse"></span> Class 9 · India</div>`;
    const t = $(".theme-toggle");
    if (t) bar.appendChild(t);
    navRight.appendChild(bar);
  }
})();

/* ---------- Left drawer menu (opens on click) ---------- */
const menuBtn = $(".menu-toggle");
const scrim = document.createElement("div");
scrim.className = "menu-scrim";
document.body.appendChild(scrim);
if (menuBtn) document.body.appendChild(menuBtn);   // button stays top-left, outside the drawer
function setMenu(open) {
  if (!menuBtn) return;
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.body.classList.toggle("menu-open", open);
  document.body.style.overflow = open ? "hidden" : "";
  if (open) setTimeout(() => { const l = $(".nav-links a"); if (l && document.body.classList.contains("menu-open")) l.focus({ preventScroll: true }); }, 450);
}
if (menuBtn) {
  menuBtn.setAttribute("aria-controls", "nav-links");
  menuBtn.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
}
scrim.addEventListener("click", () => setMenu(false));
addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

/* ---------- Theme toggle ---------- */
const themeBtn = $(".theme-toggle");
const syncTheme = () => themeBtn && themeBtn.setAttribute("aria-label", root.dataset.theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
syncTheme();
if (themeBtn) themeBtn.addEventListener("click", () => {
  const dark = root.dataset.theme !== "dark";
  root.dataset.theme = dark ? "dark" : "light";
  try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
  syncTheme();
});

/* ---------- Pencil cursor, spotlight, magnetic buttons, photo tilt ---------- */
if (fine) {
  
  const dot = document.createElement("div"), ring = document.createElement("div");
  dot.className = "cursor-dot"; ring.className = "cursor-ring";
  document.body.append(dot, ring);
  let mx = -100, my = -100, rx = -100, ry = -100;
  addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate3d(${mx}px,${my}px,0)`; }, { passive: true });
  (function loop() { rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18; ring.style.transform = `translate3d(${rx}px,${ry}px,0)`; requestAnimationFrame(loop); })();
  document.addEventListener("mouseover", (e) => {
    const t = e.target.closest("a, button, summary, .project, .skill, .info-panel, input, textarea");
    const txt = !!t && t.matches("input, textarea"), v = !!t && t.matches(".project");
    ring.classList.toggle("is-text", txt); ring.classList.toggle("is-hover", !!t && !txt); ring.classList.toggle("is-view", v);
    ring.textContent = v ? "View" : "";
  });
  addEventListener("mousedown", () => ring.classList.add("is-down"));
  addEventListener("mouseup", () => ring.classList.remove("is-down"));
  const hp = $(".hero-photo"), pr = $(".photo-ring");
  if (hp && pr) {
    hp.addEventListener("pointermove", (e) => {
      const r = hp.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      pr.style.rotate = `${x * 4}deg`;
      hp.style.setProperty("--px", x * 14 + "px"); hp.style.setProperty("--py", y * 10 + "px");
    });
    hp.addEventListener("pointerleave", () => { pr.style.rotate = ""; hp.style.setProperty("--px", "0px"); hp.style.setProperty("--py", "0px"); });
  }
  document.addEventListener("pointermove", (e) => {
    const c = e.target.closest(".skill, .project, .info-panel");
    if (c) { const r = c.getBoundingClientRect(); c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px"); }
    const b = e.target.closest(".btn, .nav-cta");
    if (b) { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.2}px ${(e.clientY - r.top - r.height / 2) * 0.28}px`; }
  }, { passive: true });
  document.addEventListener("pointerout", (e) => { const b = e.target.closest(".btn, .nav-cta"); if (b) b.style.translate = ""; });
}

/* ---------- Click ripple + back to top + reading progress ---------- */
if (!reduce) document.addEventListener("pointerdown", (e) => {
  const r = document.createElement("span");
  r.className = "ripple"; r.style.left = e.clientX + "px"; r.style.top = e.clientY + "px";
  document.body.appendChild(r);
  setTimeout(() => r.remove(), 700);
});
const toTop = document.createElement("button");
toTop.className = "to-top"; toTop.type = "button"; toTop.setAttribute("aria-label", "Back to top");
toTop.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>`;
toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
const progress = document.createElement("div");
progress.className = "reading-progress"; progress.setAttribute("aria-hidden", "true");
document.body.append(toTop, progress);
let ticking = false;
const onScroll = () => {
  const max = root.scrollHeight - innerHeight;
  root.style.setProperty("--sy", scrollY);
  progress.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
  toTop.classList.toggle("show", scrollY > 600);
  ticking = false;
};
addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

/* ---------- UX extras: skip link, focus trap, prefetch, swipe, glow ---------- */
(() => {
  const main = $("main");
  if (main && !main.id) main.id = "main";
  const skip = document.createElement("a");
  skip.className = "skip-link"; skip.href = "#" + (main ? main.id : "top"); skip.textContent = "Skip to content";
  document.body.prepend(skip);
  addEventListener("keydown", (e) => {
    if (e.key !== "Tab" || !document.body.classList.contains("menu-open")) return;
    const f = [...$$(".site-header a, .site-header button, .site-header summary"), menuBtn].filter((el) => el && el.getClientRects().length);
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  const seen = new Set();
  const pre = (a) => {
    if (!a || seen.has(a.href)) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || !/\.html?$/i.test(u.pathname)) return;
    seen.add(a.href);
    const l = document.createElement("link"); l.rel = "prefetch"; l.href = a.href; document.head.appendChild(l);
  };
  document.addEventListener("pointerover", (e) => pre(e.target.closest("a[href]")), { passive: true });
  document.addEventListener("touchstart", (e) => pre(e.target.closest("a[href]")), { passive: true });
  const hdr = $(".site-header"); let sx = null;
  if (hdr) {
    hdr.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
    hdr.addEventListener("touchend", (e) => { if (sx !== null && e.changedTouches[0].clientX - sx > 60) setMenu(false); sx = null; }, { passive: true });
  }
  $$('a[target="_blank"]').forEach((a) => { a.rel = "noopener noreferrer"; });
  if (fine) {
    const g = document.createElement("div"); g.className = "glow"; document.body.appendChild(g);
    addEventListener("pointermove", (e) => { g.style.setProperty("--gx", e.clientX + "px"); g.style.setProperty("--gy", e.clientY + "px"); }, { passive: true });
  }
  const live = $("#form-note"); if (live) live.setAttribute("aria-live", "polite");
  const fm = $("#contact-form"); if (fm) fm.addEventListener("input", (e) => e.target.removeAttribute("aria-invalid"));
})();

/* ---------- Optional contact links ---------- */
const box = $("#contact-links");
const addLink = (label, href) => {
  if (!box) return;
  const a = document.createElement("a");
  a.textContent = label; a.href = href;
  if (!href.startsWith("mailto:")) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
  box.append(a);
};
if (CONFIG.email) addLink("Email ↗", "mailto:" + CONFIG.email);
if (CONFIG.linkedin) addLink("LinkedIn ↗", CONFIG.linkedin);
if (CONFIG.instagram) addLink("Instagram ↗", CONFIG.instagram);

/* ---------- Contact form ---------- */
const form = $("#contact-form"), note = $("#form-note");
const say = (msg, type) => { if (note) { note.textContent = msg; note.className = "form-note " + (type || ""); } };
if (form) form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const { name, email, message, botcheck } = form.elements;
  if (botcheck.value) return;
  const bad = [name, email, message].find((f) => !f.value.trim());
  if (bad) { bad.focus(); bad.setAttribute("aria-invalid", "true"); return say("Please fill in all three fields.", "error"); }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { email.focus(); email.setAttribute("aria-invalid", "true"); return say("That email doesn't look right.", "error"); }
  if (!CONFIG.web3formsKey) return say("The form isn't switched on yet. Please message me on GitHub for now.", "error");
  const btn = $("button[type=submit]", form);
  btn.disabled = true; say("Sending...");
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: CONFIG.web3formsKey, subject: "New message from MD Abdulla portfolio", name: name.value.trim(), email: email.value.trim(), message: message.value.trim() })
    });
    const data = await res.json();
    if (!data.success) throw new Error();
    form.reset(); say("Thanks! Your message is on its way.", "success");
  } catch (err) {
    say("Couldn't send that. Please try again or message me on GitHub.", "error");
  } finally { btn.disabled = false; }
});
