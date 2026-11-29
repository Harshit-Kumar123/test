/* ========= EDIT THIS SECTION ========= */
const CONFIG = {
  herName: "Aakash",
  myName: "Harshit",
  relationshipStartDate: "2026-10-16",
  nextMeetingDate: "2027-01-01T09:00:00",
  afterMeetingMessage: "We’re together now. Nothing else matters.",
  loveLetter: "My love,\n\nSince the day I met you on that website, I never imagined things would turn out this way. Initially, I wasn't really looking for a relationship or anything like that. But then I got to know you, and I realized what a genuinely amazing person you are.\n\nYou showed real interest in me. You made efforts to get to know me and build this relationship, even when I couldn't always give you as much time as you deserved.\n\nAnd somewhere along the way, I realized how much I love talking to you, listening to your voice, seeing your face all day long, and looking at all your childish and adorable little features and that beautiful smile of yours. I love our daily routines, our little rituals, and all those small things that have become such a special part of my day.\n\nI knew I had found someone truly special.\n\nYou are the most amazing person I have ever met, and I am so incredibly grateful that I found you in October 2026.\n\nHonestly, I don't think I could ever get over you. You have become my therapist, my healer, my favourite person, and the best person I have ever met in any relationship.\n\nYou have somehow made me fall so deeply in love with you. I guess you must have done some cute black magic on me, because I just can't get enough of you. ❤️😘\n\nI don't know how you did it, but I know one thing for sure: I want to be yours till the very end. ❤️😘\n\nAlways yours,",
  voiceMessagePath: "assets/voice/love-message.mp3",
  constellationFinale: "Five stars. One sky. All of it is you.",
  finalSurprise: "I will surely come and visit you soon.\nI will be there for you, and I will never leave you alone.\n\nI love you so much, My Chumbukk. ❤️"
};

// Add, remove or edit memories freely. photo/location are optional.
const MEMORIES = [
  { date: "2026-10-16", title: "The day we first met", text: "Suddenly, I bumped into you when I was just feeling horny, but you had other plans—you were going to make me fall head over heels in love with you. ❤️🥹", photo: "assets/photos/first_chat.jpeg", location: "Flin** site" },
  { date: "2026-10-17", title: "Our first conversation", text: "We shared our instagram and yeah I was reluctant to respond at first 😜.", photo: "assets/photos/second_chat.jpeg" },
  { date: "2026-10-20", title: "Instagram Checkout Day", text: "We checked out both profiles and it was love at first sight! ❤️", photo: "assets/photos/third_chat.jpeg", location: "Instagram" },
  { date: "2026-10-27", title: "Started loving this kid", text: "You never judged me and yes u r my wabi-sabi!", photo: "assets/photos/fourth_chat.jpeg", location: "Whatsapp" },
  { date: "2026-11-09", title: "Online Travelling Partner", text: "Wish I could travel with you forever!", photo: "assets/photos/fifth_chat.jpeg", location: "Train" },
  { date: "2026-11-16", title: "Most astonishing moment", text: "You made me realize how much you love me and I really feel blessed 🥲💕💕😘", photo: "assets/photos/sixth_chat.jpeg" },
  { date: "2026-11-23", title: "The moment I knew", text: "When I realized I loved you. ❤️😘", photo: "assets/photos/seventh_chat.jpeg" }
];

// Each star reveals one message. x/y are percentages of the sky.
const STARS = [
  { x: 18, y: 70, msg: "You are my favorite notification." },
  { x: 35, y: 45, msg: "Every call with you feels like home." },
  { x: 52, y: 62, msg: "I’d cross any distance for you." },
  { x: 68, y: 35, msg: "You make ordinary days feel magical." },
  { x: 82, y: 58, msg: "Wherever you are, you’re my north star." }
];
/* ========= END OF EDITABLE SECTION ========= */

const $ = (s, r = document) => r.querySelector(s);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const scenes = [...document.querySelectorAll(".scene")];
let current = 0, cdTimer = null, typeTimer = null;

let busy = false;
const prog = document.createElement("nav");
prog.id = "progress"; prog.setAttribute("aria-hidden", "true");
scenes.forEach(() => prog.append(document.createElement("i")));
document.body.append(prog);
const dots = () => [...prog.children].forEach((d, n) => d.classList.toggle("on", n === current));
dots();

function show(i) {
  if (busy || i < 0 || i >= scenes.length) return;
  busy = true;
  const go = () => {
    current = i;
    scenes.forEach((s, n) => { s.classList.remove("leaving"); s.classList.toggle("active", n === i); });
    scrollTo({ top: 0, behavior: "auto" });
    dots();
    if (i !== 5) { $("#audio").pause(); $("#playBtn").textContent = "▶"; }
    if (i === 2) observeCards();
    const hd = scenes[i].querySelector("h1,h2,.eyebrow");
    if (hd) { hd.setAttribute("tabindex", "-1"); hd.focus({ preventScroll: true }); }
    busy = false;
  };
  if (reduced) return go();
  scenes[current].classList.add("leaving");
  setTimeout(go, 550);
}
document.querySelectorAll("[data-next]").forEach(b => b.addEventListener("click", () => show(current + 1)));

/* Background stars */
(function stars() {
  const c = $("#stars"), x = c.getContext("2d");
  let w, h, pts = [], sh = null;
  const resize = () => {
    w = c.width = innerWidth; h = c.height = innerHeight;
    pts = Array.from({ length: Math.min(110, Math.floor(w * h / 9000)) }, () => ({
      x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.4 + .2, p: Math.random() * 6.28
    }));
  };
  const draw = t => {
    x.clearRect(0, 0, w, h);
    pts.forEach(s => {
      x.globalAlpha = reduced ? .6 : .35 + .4 * Math.sin(t / 900 + s.p);
      x.fillStyle = "#fff"; x.beginPath(); x.arc(s.x, s.y, s.r, 0, 6.28); x.fill();
    });
    if (!reduced) {
      if (!sh && Math.random() < .004) sh = { x: Math.random() * w * .6, y: Math.random() * h * .4, l: 0 };
      if (sh) { x.globalAlpha = 1 - sh.l / 50; x.strokeStyle = "#f4c2d0"; x.beginPath(); x.moveTo(sh.x, sh.y); x.lineTo(sh.x - 40, sh.y - 20); x.stroke(); sh.x += 9; sh.y += 4.5; if (++sh.l > 50) sh = null; }
      requestAnimationFrame(draw);
    }
  };
  addEventListener("resize", resize); resize(); requestAnimationFrame(draw);
})();

/* Scene 1 */
$("#herName").textContent = CONFIG.herName;
(function together() {
  const d = Math.floor((Date.now() - new Date(CONFIG.relationshipStartDate)) / 864e5);
  $("#together").textContent = d > 0 ? `${d.toLocaleString()} days of us · and counting` : "";
})();

/* Scene 2: envelope + typewriter */
(function letter() {
  const env = $("#envelope");
  const open = () => {
    if (env.classList.contains("open")) return;
    env.classList.add("open"); $("#envHint").hidden = true;
    setTimeout(() => {
      $("#letterBox").hidden = false;
      $("#sign").textContent = "— " + CONFIG.myName;
      const el = $("#letter"), text = CONFIG.loveLetter; let i = 0;
      const done = () => { el.classList.remove("typing"); el.textContent = text; $("#s2next").hidden = false; };
      if (reduced) return done();
      el.style.whiteSpace = "pre-wrap";
      el.classList.add("typing");
      const speed = Math.max(12, Math.min(45, 22000 / text.length));
      typeTimer = setInterval(() => {
        el.textContent = text.slice(0, ++i);
        if (i >= text.length) { clearInterval(typeTimer); done(); }
      }, speed);
      $("#letterBox").addEventListener("click", () => { clearInterval(typeTimer); done(); }, { once: true });
    }, reduced ? 0 : 900);
  };
  env.addEventListener("click", open);
  env.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  $("#letter").style.whiteSpace = "pre-wrap";
})();

/* Scene 3: memories */
function renderMemories() {
  const box = $("#timeline"); box.innerHTML = "";
  MEMORIES.forEach(m => {
    const card = document.createElement("article");
    card.className = "glass card";
    const media = document.createElement("img");
    media.loading = "lazy"; media.alt = m.title; media.src = m.photo || "";
    media.onerror = () => { const d = document.createElement("div"); d.className = "ph"; media.replaceWith(d); };
    const t = document.createElement("div"); t.className = "t";
    const small = document.createElement("small");
    small.textContent = [m.date, m.location].filter(Boolean).join(" · ");
    const h = document.createElement("h3"); h.textContent = m.title;
    const p = document.createElement("p"); p.textContent = m.text;
    t.append(small, h, p); card.append(media, t);
    const item = document.createElement("div"); item.className = "item";
    const dot = document.createElement("span"); dot.className = "dot";
    item.append(dot, card); box.append(item);
  });
}
function observeCards() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); } }), { threshold: .15 });
  document.querySelectorAll(".card").forEach(c => io.observe(c));
}
renderMemories();

/* Scene 4: constellation */
const sky = { reset() {} };
(function constellation() {
  const svg = $("#constellation"), NS = "http://www.w3.org/2000/svg", msg = $("#starMsg");
  const lines = [], nodes = [], lit = new Set();
  STARS.slice(1).forEach((s, i) => {
    const p = STARS[i], l = document.createElementNS(NS, "line");
    l.setAttribute("x1", p.x); l.setAttribute("y1", p.y); l.setAttribute("x2", s.x); l.setAttribute("y2", s.y);
    svg.append(l); lines.push(l);
  });
  STARS.forEach((s, i) => {
    const g = document.createElementNS(NS, "circle");
    g.setAttribute("cx", s.x); g.setAttribute("cy", s.y); g.setAttribute("r", 2.2);
    g.setAttribute("class", "star"); g.setAttribute("tabindex", 0); g.setAttribute("role", "button");
    g.setAttribute("aria-label", "Star " + (i + 1) + " of " + STARS.length);
    g.style.animationDelay = (i * .6) + "s";
    const go = () => {
      lit.add(i); g.classList.add("lit"); msg.textContent = s.msg;
      lines.forEach((l, k) => { if (lit.has(k) && lit.has(k + 1)) l.classList.add("on"); });
      if (lit.size === STARS.length) setTimeout(() => { msg.textContent = CONFIG.constellationFinale; }, 2600);
    };
    g.addEventListener("click", go);
    g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    svg.append(g); nodes.push(g);
  });
  sky.reset = () => { lit.clear(); nodes.forEach(n => n.classList.remove("lit")); lines.forEach(l => l.classList.remove("on")); msg.innerHTML = "&nbsp;"; };
})();

/* Scene 5: countdown */
(function countdown() {
  const box = $("#countdown"), target = new Date(CONFIG.nextMeetingDate).getTime();
  const tick = () => {
    const d = target - Date.now();
    if (isNaN(target) || d <= 0) {
      box.innerHTML = `<div class="glass msg">${CONFIG.afterMeetingMessage}</div>`;
      $("#cdMsg").hidden = true; clearInterval(cdTimer); return;
    }
    const v = [["Days", Math.floor(d / 864e5)], ["Hours", Math.floor(d / 36e5) % 24], ["Minutes", Math.floor(d / 6e4) % 60], ["Seconds", Math.floor(d / 1e3) % 60]];
    box.innerHTML = v.map(([l, n]) => `<div class="glass"><b>${String(n).padStart(2, "0")}</b><span>${l}</span></div>`).join("");
  };
  tick(); cdTimer = setInterval(tick, 1000);
})();

/* Scene 6: audio player */
(function player() {
  const a = $("#audio"), btn = $("#playBtn"), seek = $("#seek"), cv = $("#wave"), g = cv.getContext("2d");
  const fmt = s => isFinite(s) ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : "0:00";
  let ok = true;
  a.src = CONFIG.voiceMessagePath;
  a.addEventListener("loadedmetadata", () => $("#dur").textContent = fmt(a.duration));
  a.addEventListener("error", () => { ok = false; $("#audioNote").hidden = false; btn.disabled = true; btn.style.opacity = .4; });
  a.addEventListener("timeupdate", () => { seek.value = a.duration ? a.currentTime / a.duration * 100 : 0; $("#cur").textContent = fmt(a.currentTime); });
  a.addEventListener("ended", () => { btn.textContent = "▶"; btn.setAttribute("aria-label", "Play"); });
  seek.addEventListener("input", () => { if (a.duration) a.currentTime = seek.value / 100 * a.duration; });
  btn.addEventListener("click", () => {
    if (!ok) return;
    if (a.paused) { a.play().catch(() => {}); btn.textContent = "❚❚"; btn.setAttribute("aria-label", "Pause"); }
    else { a.pause(); btn.textContent = "▶"; btn.setAttribute("aria-label", "Play"); }
  });
  const bars = 40;
  (function draw(t) {
    g.clearRect(0, 0, cv.width, cv.height);
    const playing = !a.paused && !reduced;
    for (let i = 0; i < bars; i++) {
      const amp = playing ? .25 + .75 * Math.abs(Math.sin(t / 220 + i * .6) * Math.cos(t / 370 + i)) : .15 + .1 * Math.sin(i * .8);
      const bh = amp * cv.height, x = i * (cv.width / bars) + 2;
      g.fillStyle = i / bars < seek.value / 100 ? "#e6c98f" : "rgba(185,167,255,.6)";
      g.fillRect(x, (cv.height - bh) / 2, 4, bh);
    }
    requestAnimationFrame(draw);
  })(0);
})();

/* Scene 7: final surprise (staged cinematic reveal) */
$("#surprise").textContent = CONFIG.finalSurprise;
$("#finalSign").textContent = "— " + CONFIG.myName;
const embers = document.createElement("div"); embers.setAttribute("aria-hidden", "true"); document.body.append(embers);
$("#reveal").addEventListener("click", e => {
  e.target.hidden = true; $("#s7 > .eyebrow").hidden = true;
  document.body.classList.add("finale"); $("#final").hidden = false;
  if (!reduced) for (let n = 0; n < 24; n++) {
    const s = document.createElement("span"); s.className = "ember";
    s.style.cssText = `left:${Math.random() * 100}%;animation-duration:${8 + Math.random() * 8}s;animation-delay:${Math.random() * 6}s`;
    embers.append(s);
  }
  $("#final").querySelector(".big").focus?.();
});
$("#replay").addEventListener("click", () => {
  $("#final").hidden = true; $("#reveal").hidden = false; $("#s7 > .eyebrow").hidden = false;
  document.body.classList.remove("finale"); embers.innerHTML = "";
  $("#envelope").classList.remove("open"); $("#envHint").hidden = false;
  $("#letterBox").hidden = true; $("#s2next").hidden = true; $("#letter").textContent = "";
  document.querySelectorAll(".card").forEach(c => c.classList.remove("show"));
  sky.reset(); show(0);
});
