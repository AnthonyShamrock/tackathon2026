// Tacky effects. None of these are needed to learn anything.
(() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // with reduced motion, the CSS hides scrolling <marquee> banners; show their text standing still instead
  if (calm) document.querySelectorAll("marquee").forEach((m) => { const s = document.createElement("span"); s.textContent = m.textContent; m.replaceWith(s); });

  // sparkle cursor trail
  if (!calm) {
    const bits = ["✨", "❄️", "⭐", "🔴", "🦌"];
    let last = 0;
    addEventListener("mousemove", (e) => {
      const now = Date.now();
      if (now - last < 45) return;
      last = now;
      const s = document.createElement("span");
      s.className = "sparkle";
      s.textContent = bits[Math.floor(Math.random() * bits.length)];
      s.style.left = e.clientX + 8 + "px";
      s.style.top = e.clientY + 8 + "px";
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 900);
    });
  }

  // fake hit counter: big fake base + this browser's visits
  const counter = document.getElementById("hits");
  if (counter) {
    let visits = 0;
    try { visits = Number(localStorage.getItem("rr-hits") || 0) + 1; localStorage.setItem("rr-hits", visits); } catch {}
    counter.textContent = String(1337000 + visits).padStart(8, "0");
  }

  // the obligatory "you are a winner" popup, once per session
  let shown = false;
  try { shown = sessionStorage.getItem("rr-popup") === "1"; } catch {}
  if (!shown && !calm) {
    setTimeout(() => {
      const p = document.createElement("div");
      p.className = "popup";
      p.setAttribute("role", "dialog");
      p.setAttribute("aria-label", "Joke prize popup");
      p.innerHTML = `<div class="bar"><span>⚠️ NorthPole.exe</span><button aria-label="Close">X</button></div>
        <div class="body"><b>🎉 CONGRATULATIONS!!!</b><br>You are the <b>1,000,000th</b> rebel reindeer!<br>
        Claim your prize: <b>KNOWLEDGE</b>. (Santa's AI doesn't want you to have it.)</div>`;
      const close = () => { p.remove(); removeEventListener("keydown", onKey); };
      const onKey = (e) => { if (e.key === "Escape") close(); };
      p.querySelector("button").onclick = close;
      addEventListener("keydown", onKey);
      document.body.appendChild(p);
      try { sessionStorage.setItem("rr-popup", "1"); } catch {}
    }, 15000);
  }

  // "MIDI" music: an original little loop played with WebAudio square waves
  const btn = document.createElement("button");
  btn.className = "music-btn";
  // label text hides on phones (CSS), the emoji and aria-label stay
  const label = (icon, text) => { btn.innerHTML = `${icon}<span class="music-lbl"> ${text}</span>`; btn.setAttribute("aria-label", text); };
  label("🔊", "PLAY FESTIVE MIDI");
  document.body.appendChild(btn);
  let ctx, timer;
  const tune = [72, 76, 79, 76, 74, 77, 81, 77, 72, 76, 79, 84, 83, 79, 74, 0];
  btn.onclick = () => {
    if (timer) { clearInterval(timer); timer = null; label("🔊", "PLAY FESTIVE MIDI"); return; }
    ctx = ctx || new AudioContext();
    let i = 0;
    timer = setInterval(() => {
      const n = tune[i++ % tune.length];
      if (!n) return;
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "square";
      o.frequency.value = 440 * 2 ** ((n - 69) / 12);
      g.gain.setValueAtTime(0.06, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
      o.connect(g).connect(ctx.destination);
      o.start(); o.stop(ctx.currentTime + 0.22);
    }, 220);
    label("🔇", "MAKE IT STOP");
  };
})();
