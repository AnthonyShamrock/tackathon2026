// Carrot hints. A page sets window.HINTS = ["nudge", "bigger nudge", "almost the answer"] in its own script.
// The first hint is free; each later hint costs 1 carrot. Players start with 15 carrots and earn 1 per captured flag.
// Unlocked hints stay unlocked, so revisiting a page never charges twice.
// shortcut: carrots live in localStorage, so a player can reset them; it's a game nudge, not security.
(() => {
  const START = 15;
  const form = document.getElementById("capture");
  if (!form) return;

  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  };
  const pageKey = location.pathname.replace(/^.*\/([^/]+\/[^/]+)$/, "$1");
  const carrots = () => START + solvedMissions().length + store.get("rr-golden", []).length - store.get("rr-carrots-spent", 0); // golden carrots: js/eggs.js

  const box = document.createElement("div");
  box.className = "hint-box";
  box.innerHTML = `<div class="hint-head"><b>🥕 Stuck? Rudolph's Hint Stash</b> <span class="carrots" aria-live="polite"></span></div>
    <ol class="hint-list"></ol><button type="button" class="hint-btn"></button><p class="hint-msg" aria-live="polite"></p>`;
  form.parentElement.insertBefore(box, form);

  function render() {
    const hints = window.HINTS || [];
    if (!hints.length) { box.hidden = true; return; }
    const opened = store.get("rr-hints", {})[pageKey] || 0;
    box.querySelector(".carrots").textContent = `You have ${carrots()} 🥕`;
    box.querySelector(".hint-list").innerHTML = "";
    hints.slice(0, opened).forEach((h) => {
      const li = document.createElement("li");
      li.textContent = h;
      box.querySelector(".hint-list").appendChild(li);
    });
    const btn = box.querySelector(".hint-btn");
    btn.hidden = opened >= hints.length;
    btn.textContent = opened === 0 ? "Get a free hint" : `Next hint (costs 1 🥕)`;
  }

  box.querySelector(".hint-btn").onclick = () => {
    const all = store.get("rr-hints", {});
    const opened = all[pageKey] || 0;
    const msg = box.querySelector(".hint-msg");
    if (opened > 0) {
      if (carrots() < 1) { msg.textContent = "Out of carrots! Capture a flag on another mission to earn one."; return; }
      store.set("rr-carrots-spent", store.get("rr-carrots-spent", 0) + 1);
    }
    all[pageKey] = opened + 1;
    store.set("rr-hints", all);
    msg.textContent = "";
    render();
  };

  // page scripts run after this file, so wait for window.HINTS
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
  else setTimeout(render, 0);
})();
