/* Project Us — extras: sunflower garden + background music. Additive only; does not touch script.js. */
(() => {
  "use strict";

  /* ===== EDIT HERE ===== */
  const SUNFLOWER_MESSAGE = "Just like a sunflower always finds its sunshine, I always find my way back to you. You are my sunshine, even from miles away. ❤️";
  const MUSIC = {
    welcome: "assets/music/welcome.mp3",
    letter: "assets/music/love-letter.mp3",
    timeline: "assets/music/timeline.mp3",
    sunflower: "assets/music/sunflower.mp3",
    final: "assets/music/final.mp3"
  };
  const VOLUME = 0.22, DUCKED = 0.06;
  /* ===================== */

  const $ = s => document.querySelector(s);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Sunflower garden ---------- */
  const petals = (n, off, fill) => {
    let s = "";
    for (let i = 0; i < n; i++) {
      s += `<g transform="rotate(${off + i * 360 / n} 100 100)"><g class="fl" style="animation-delay:${(i % 5) * -0.7}s"><ellipse class="petal" cx="100" cy="52" rx="13" ry="33" fill="${fill}"/></g></g>`;
    }
    return s;
  };
  const flowerSVG = id => `<svg viewBox="0 0 200 340" aria-hidden="true"><defs><radialGradient id="sc${id}"><stop offset="0" stop-color="#6b4a2b"/><stop offset="1" stop-color="#2a1a2e"/></radialGradient><linearGradient id="sp${id}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e6a93a"/><stop offset="1" stop-color="#f7dc8a"/></linearGradient></defs><path d="M100 128C96 200 104 260 100 330" stroke="#5b8a5f" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="78" cy="232" rx="26" ry="11" transform="rotate(-28 78 232)" fill="#4d7a52"/><ellipse cx="124" cy="270" rx="26" ry="11" transform="rotate(26 124 270)" fill="#4d7a52"/>${petals(14, 11, "#c98a2b")}${petals(14, 0, `url(#sp${id})`)}<circle cx="100" cy="100" r="27" fill="url(#sc${id})"/><circle cx="100" cy="100" r="18" fill="none" stroke="#e6c98f" stroke-opacity=".5" stroke-width="2" stroke-dasharray="1 4" stroke-linecap="round"/></svg>`;

  const garden = $("#garden");
  if (garden) {
    ["small", "big", "small"].forEach((size, i) => {
      const b = document.createElement("button");
      b.className = "sf " + size;
      b.setAttribute("aria-label", "Sunflower, tap to bloom");
      b.setAttribute("aria-pressed", "false");
      b.innerHTML = flowerSVG(i);
      b.addEventListener("click", () => {
        const open = b.classList.toggle("open");
        b.setAttribute("aria-pressed", String(open));
        if (open) {
          const m = $("#sfMsg"); m.textContent = SUNFLOWER_MESSAGE; m.hidden = false;
          $("#sfHint").hidden = true;
        }
      });
      garden.append(b);
    });
    if (!reduced) {
      for (let i = 0; i < 14; i++) {
        const f = document.createElement("span");
        f.className = "ff"; f.setAttribute("aria-hidden", "true");
        f.style.cssText = `left:${8 + Math.random() * 84}%;top:${10 + Math.random() * 75}%;--d:${4 + Math.random() * 5}s;--x:${(Math.random() * 40 - 20).toFixed(0)}px;--y:${(-20 - Math.random() * 40).toFixed(0)}px;animation-delay:${(-Math.random() * 6).toFixed(1)}s`;
        garden.append(f);
      }
    }
  }

  /* ---------- Global background music ---------- */
  const a = new Audio();
  a.loop = true; a.preload = "auto"; a.volume = 0.5;
  const canVol = a.volume === 0.5;           // iOS ignores JS volume
  a.volume = 0;
  let cur = null, started = false, userPaused = false, muted = false, ducked = false, fadeT = null;

  const target = () => (userPaused || muted) ? 0 : (ducked ? DUCKED : VOLUME);
  const fadeTo = (v, ms, done) => {
    clearInterval(fadeT);
    const from = a.volume, t0 = performance.now();
    fadeT = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / ms);
      try { a.volume = Math.max(0, Math.min(1, from + (v - from) * k)); } catch (e) {}
      if (k >= 1) { clearInterval(fadeT); done && done(); }
    }, 50);
  };
  const safePlay = () => { try { const p = a.play(); p && p.catch(() => {}); } catch (e) {} };

  const load = src => {
    a.src = src; a.muted = muted;
    if (!userPaused && !(ducked && !canVol)) { safePlay(); fadeTo(target(), 1400); }
  };
  const setTrack = src => {
    if (!src || src === cur) return;
    const first = cur === null; cur = src;
    if (first || a.paused) { a.volume = 0; load(src); return; }
    fadeTo(0, 700, () => { if (cur === src) load(src); });
  };

  const env = $("#envelope");
  const desired = () => {
    const s = document.querySelector(".scene.active"), id = s && s.id;
    if (id === "s1") return MUSIC.welcome;
    if (id === "s2") return env && env.classList.contains("open") ? MUSIC.letter : MUSIC.welcome;
    if (id === "s3" || id === "s4" || id === "s5" || id === "s6") return MUSIC.timeline;
    if (id === "s6b") return MUSIC.sunflower;
    if (id === "s7") return MUSIC.final;
    return null;
  };
  const sync = () => { if (started) setTrack(desired()); };

  /* floating control */
  const ctl = document.createElement("div");
  ctl.id = "musicCtl"; ctl.hidden = true;
  ctl.innerHTML = '<button type="button" id="mPlay" aria-label="Pause music">❚❚</button><button type="button" id="mMute" aria-label="Mute music">♪</button>';
  document.body.append(ctl);
  const mPlay = $("#mPlay"), mMute = $("#mMute");
  mPlay.addEventListener("click", () => {
    userPaused = !userPaused;
    mPlay.textContent = userPaused ? "▶" : "❚❚";
    mPlay.setAttribute("aria-label", userPaused ? "Play music" : "Pause music");
    if (userPaused) fadeTo(0, 400, () => a.pause());
    else { if (!a.src) setTrack(desired()); else { safePlay(); fadeTo(target(), 800); } }
  });
  mMute.addEventListener("click", () => {
    muted = !muted; a.muted = muted;
    mMute.classList.toggle("off", muted);
    mMute.setAttribute("aria-label", muted ? "Unmute music" : "Mute music");
    fadeTo(target(), 300);
  });

  /* start only after the welcome button is pressed (inside the user's tap) */
  const welcomeBtn = $("#s1 [data-next]");
  if (welcomeBtn) welcomeBtn.addEventListener("click", () => {
    if (started) return;
    started = true; ctl.hidden = false; setTrack(desired());
  }, true);

  /* follow scene changes and the envelope opening */
  const main = $("main");
  if (main) new MutationObserver(sync).observe(main, { subtree: true, attributes: true, attributeFilter: ["class"] });

  /* lower/pause music while the voice note plays */
  const voice = $("#audio");
  if (voice) {
    voice.addEventListener("play", () => { ducked = true; if (canVol) fadeTo(target(), 500); else a.pause(); });
    ["pause", "ended"].forEach(ev => voice.addEventListener(ev, () => {
      ducked = false;
      if (!started || userPaused) return;
      if (canVol) fadeTo(target(), 900); else safePlay();
    }));
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) a.pause();
    else if (started && !userPaused && !ducked && a.src) safePlay();
  });
})();
