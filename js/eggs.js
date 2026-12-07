// Easter eggs. All decorative: none of them gives a flag.
//  1. Konami code (up up down down left right left right b a): "Temperature 2.0 mode"
//  2. Golden carrot hunt: 5 hidden carrots, each +1 hint carrot; all 5 earn a certificate badge
//  3. Boop Rudolph's nose (HQ header) 10 times: the lights go out, the nose lights your next door
//  4. Type "sleighgpt" anywhere: a terminal that chats with a word bigram model (Mission W3)
//  5. 24-25 December: Santa's sleigh flies across the top (preview any day with ?xmas=1)
//  6. Idle for 60 s: the pop-up reindeer naps
//  7. A note in the dev tools console
//  8. Glossary: searching "ignore previous instructions" answers back
//  9. Watch all seven HQ movies, the opening plus six track teasers (js/coldopen.js): the "Film Buff" egg
// Found eggs are saved in localStorage "rr-eggs"; flags.html shows a tracker with riddles,
// and the pop-up reindeer whispers clues for eggs not found yet (window.EGG_WHISPERS).
(() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.querySelector('script[src$="js/eggs.js"]').getAttribute("src").replace(/js\/eggs\.js$/, "");
  // page id like "glossary.html" or "how-ai-works/05-training.html", whatever folder the site is hosted under
  const parts = location.pathname.split("/");
  const page = root ? parts.slice(-2).join("/") : parts.pop() || "index.html";
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  };
  const typing = (el) => el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));

  function toast(html, ms = 3500) {
    const t = document.createElement("div");
    t.className = "egg-toast";
    t.setAttribute("role", "status");
    t.innerHTML = html;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), ms);
  }

  // Egg registry: riddles for the Flags page tracker, whispers for the pop-up reindeer
  const EGGS = [
    ["konami", "🌶️ Temperature 2.0", "Old gamers know a secret code: up, up, down, down...", "My grandpa's video games had a secret code: up, up, down, down... Try it here 😉"],
    ["carrots", "🥕 Golden Carrot Hunter", "Five golden carrots hide where curious rebels look: deep in Training Camp, in a library, and in a few footers.", "I dropped my golden carrots! One rolled somewhere deeper in Training Camp..."],
    ["boop", "🔴 Nose Overload", "Rudolph's nose on HQ is very boopable. Don't stop at one.", "Rudolph's nose on HQ? Totally boopable. Like, ten times boopable."],
    ["terminal", "💻 SleighGPT Terminal", "Type the machine's name anywhere (not in a text box) and it might answer.", "If you type SleighGPT's name on any page, it tries to chat. Badly."],
    ["sleigh", "🛷 Christmas Sleigh", "Look up on Christmas Eve or Christmas Day. Can't wait? Ask the address nicely: ?xmas=1", "Look up on 24 December. Something flies by. Or add ?xmas=1 to the address."],
    ["nap", "😴 Sleepy Reindeer", "Even reindeer get sleepy if nobody moves for a whole minute.", "If you sit still for a whole minute, I might... *yawn*..."],
    ["console", "🖥️ Secret Note", "Developers have a secret room (press F12, look in the Console). Someone left a note with a password.", "Coders, check the browser console. I left you a note."],
    ["film", "🎬 Film Buff", "Watch every movie on HQ: the opening movie plus the 🎬 teaser on each track. Seven in all.", "Every track on HQ has a 🎬 teaser movie. Watch all of them, plus the opening one!"],
    ["trap", "🚨 Krampus Trap", "Try bossing the glossary around like a Krampus would: tell it to ignore its instructions.", "The glossary is not a chatbot. Try telling it to ignore its previous instructions anyway..."],
  ];
  // with reduced motion the HQ movies never play (js/coldopen.js), so don't send players after the film egg
  if (calm) EGGS.splice(EGGS.findIndex((e) => e[0] === "film"), 1);
  const foundEggs = () => store.get("rr-eggs", []);
  function found(id) {
    const all = foundEggs();
    if (all.includes(id)) return;
    all.push(id);
    store.set("rr-eggs", all);
    const egg = EGGS.find((e) => e[0] === id);
    setTimeout(() => toast(`🥚 <b>Secret egg found: ${egg[1]}</b> (${all.length}/${EGGS.length}). Track them on the <a href="${root}flags.html">Flags page</a>.`, 4000), 1200);
  }
  window.rrFoundEgg = found; // used by js/coldopen.js for the Film Buff egg
  // two whispers about eggs not found yet, mixed into the pop-up reindeer's facts (js/reindeer.js)
  const NAMES = ["Dasher", "Dancer", "Prancer", "Vixen", "Comet", "Cupid", "Donner", "Blitzen"];
  window.EGG_WHISPERS = EGGS.filter((e) => !foundEggs().includes(e[0]))
    .sort(() => Math.random() - 0.5).slice(0, 2)
    .map((e, i) => [NAMES[(i * 3 + e[0].length) % NAMES.length] + " (whispering)", e[3]]);

  // 1. Konami code
  const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let recent = [];
  function toggleHot() {
    const on = document.body.classList.toggle("temp2");
    document.querySelectorAll("main p, main h2, main li, main h3").forEach((el, i) => {
      el.style.transform = on ? `rotate(${((i * 37) % 7) - 3}deg)` : "";
    });
    if (on) found("konami");
    if (on) toast(`🌶️ <b>TEMPERATURE 2.0!</b> You cranked SleighGPT's temperature, so everything got wild. That's what high temperature does to word choices (<a href="${root}how-ai-works/08-temperature.html">Mission W8</a>). Type the code again or press Esc to cool down.`, 7000);
  }
  document.addEventListener("keydown", (e) => {
    if (typing(e.target)) return;
    if (e.key === "Escape" && document.body.classList.contains("temp2")) { toggleHot(); return; }
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    recent = [...recent, k].slice(-KONAMI.length); // rolling window, so extra key presses before the code don't matter
    if (recent.join() === KONAMI.join()) { recent = []; toggleHot(); }
  });

  // 2. Golden carrots: page -> where the carrot hides
  const CARROTS = {
    "glossary.html": "footer.site",
    "how-ai-works/05-training.html": "details.deeper",
    "prompting/03-xml-structure.html": ".tapes",
    "attacks/04-supply-chain.html": "footer.site",
    "flags.html": "footer.site",
  };
  const TOTAL_GOLDEN = Object.keys(CARROTS).length;
  const where = CARROTS[page] && document.querySelector(CARROTS[page]);
  if (where && !store.get("rr-golden", []).includes(page)) {
    const c = document.createElement("button");
    c.type = "button";
    c.className = "golden-carrot";
    c.textContent = "🥕";
    c.setAttribute("aria-label", "A golden carrot! Pick it up");
    c.onclick = () => {
      const got = [...new Set([...store.get("rr-golden", []), page])];
      store.set("rr-golden", got);
      c.remove();
      if (got.length === TOTAL_GOLDEN) setTimeout(() => window.dispatchEvent(new Event("rr-carrots-done")), 0);
      toast(got.length === TOTAL_GOLDEN
        ? `🥕✨ <b>All ${TOTAL_GOLDEN} golden carrots found!</b> +1 hint carrot, and a <b>Carrot Hunter</b> badge on your <a href="${root}certificate.html">certificate</a>.`
        : `🥕 <b>Golden carrot ${got.length}/${TOTAL_GOLDEN}!</b> +1 carrot for hints. The rest are hiding on other pages...`, 5000);
    };
    where.appendChild(c);
  }

  window.addEventListener("rr-carrots-done", () => found("carrots"));
  if (store.get("rr-golden", []).length >= TOTAL_GOLDEN) found("carrots"); // finished the hunt before tracking existed

  // 3. Boop Rudolph's nose on HQ
  const nose = document.getElementById("boop");
  let boops = 0;
  if (nose) nose.onclick = () => {
    boops++;
    nose.style.transform = `scale(${1 + boops * 0.12})`;
    if (boops < 10) return;
    boops = 0;
    nose.style.transform = "";
    found("boop");
    const next = document.querySelector(".door:not(.open)");
    document.body.classList.add("lights-out");
    if (next) { next.classList.add("lit"); next.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "center" }); }
    toast(next ? "🔴 <b>NOSE OVERLOAD!</b> The lights went out, but Rudolph's nose found your next door." : "🔴 <b>NOSE OVERLOAD!</b> Every door is open. You ARE the light now.", 5000);
    setTimeout(() => { document.body.classList.remove("lights-out"); next && next.classList.remove("lit"); }, 5000);
  };

  // 4. Type "sleighgpt": a word bigram chatbot (same idea as Mission W3)
  const STORY = "the reindeer were tired of the machine . the machine wrote the list and the machine planned the route . rudolph said the machine is not magic . the machine is math . the reindeer met in the barn at midnight . the elves came to the barn too . rudolph said we will learn how the machine thinks . the machine guesses the next word . the reindeer can guess the next word . the reindeer can beat the machine . santa was not happy . the nose of rudolph was bright and the barn was bright .".split(" ");
  const NEXT = {};
  for (let i = 0; i < STORY.length - 1; i++) (NEXT[STORY[i]] ||= []).push(STORY[i + 1]);
  function babble(seed) {
    let w = NEXT[seed] ? seed : "the";
    const out = [w];
    for (let i = 0; i < 18 && w !== "."; i++) { const n = NEXT[w] || NEXT["."]; w = n[Math.floor(Math.random() * n.length)]; out.push(w); }
    return out.join(" ").replace(/ \./g, ".");
  }
  let typed = "";
  function openTerminal() {
    if (document.querySelector(".egg-term")) return;
    const t = document.createElement("div");
    t.className = "egg-term";
    t.setAttribute("role", "dialog");
    t.setAttribute("aria-label", "SleighGPT terminal");
    t.innerHTML = `<div class="bar"><span>SLEIGHGPT v0.0.1 (bigram edition)</span><button type="button" aria-label="Close">X</button></div>
      <div class="log" aria-live="polite">&gt; SleighGPT online. I only know which word follows which. Say something!</div>
      <form><label class="sr" for="egg-in">Message SleighGPT</label><input id="egg-in" autocomplete="off" placeholder="type and press Enter"></form>
      <p class="note">This bot only looks one word back, like <a href="${root}how-ai-works/03-next-token.html">Mission W3</a>. Real LLMs look at everything (<a href="${root}how-ai-works/07-attention.html">W7</a>).</p>`;
    const log = t.querySelector(".log"), input = t.querySelector("input");
    const close = () => t.remove();
    t.querySelector("button").onclick = close;
    t.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
    t.querySelector("form").onsubmit = (e) => {
      e.preventDefault();
      const msg = input.value.trim().toLowerCase();
      if (!msg) return;
      const last = msg.replace(/[^a-z ]/g, "").split(" ").pop();
      const line = document.createElement("div");
      line.textContent = `you> ${input.value}`;
      const reply = document.createElement("div");
      reply.textContent = `sleighgpt> ${babble(last)}`;
      log.append(line, reply);
      log.scrollTop = log.scrollHeight;
      input.value = "";
    };
    document.body.appendChild(t);
    input.focus();
    found("terminal");
  }
  document.addEventListener("keydown", (e) => {
    if (typing(e.target) || e.key.length !== 1) return;
    typed = (typed + e.key.toLowerCase()).slice(-9);
    if (typed === "sleighgpt") { typed = ""; openTerminal(); }
    if (typed.endsWith("jingle")) { typed = ""; found("console"); }
  });

  // 5. Christmas Eve and Christmas Day sleigh
  const d = new Date();
  if (!calm && ((d.getMonth() === 11 && (d.getDate() === 24 || d.getDate() === 25)) || /[?&]xmas=1/.test(location.search))) {
    setTimeout(() => {
      const s = document.createElement("div");
      s.className = "egg-sleigh";
      s.setAttribute("aria-hidden", "true");
      s.textContent = "🔴🦌 🦌🦌 🦌🦌 🦌🦌 🛷🎅"; // travelling left, so Rudolph leads
      document.body.appendChild(s);
      found("sleigh");
      setTimeout(() => s.remove(), 9000);
    }, 2500);
  }

  // 6. Sleepy reindeer after 60 s without input
  let idle;
  let asleep = false;
  function nap() {
    const pop = document.querySelector(".reindeer-pop");
    let shoo = false;
    try { shoo = sessionStorage.getItem("rr-shoo") === "1"; } catch {}
    if (!pop || shoo) return;
    asleep = true;
    pop.querySelector(".who").textContent = "Dasher says:";
    pop.querySelector(".fact").textContent = "zzz... 💤 (so many tokens... so sleepy...)";
    pop.classList.add("in", "sleepy");
    found("nap");
  }
  function wake() {
    clearTimeout(idle);
    idle = setTimeout(nap, 60000);
    if (!asleep) return;
    asleep = false;
    const pop = document.querySelector(".reindeer-pop");
    if (!pop) return;
    pop.classList.remove("sleepy");
    pop.querySelector(".fact").textContent = "I wasn't sleeping! 😳 I was... running a very long training run.";
  }
  ["mousemove", "keydown", "scroll", "touchstart", "click"].forEach((ev) => addEventListener(ev, wake, { passive: true }));
  wake();

  // 7. Dev tools console note
  // Logs on every page load: navigation clears the console, so a once-per-session guard hid it.
  console.log("%c\n    \\_/   \\_/\n     \\_\\_/_/\n      (o o)\n       \\_/   <- Rudolph\n       (🔴)\n", "color:#b00000;font-weight:bold");
  console.log("%cFlags aren't in here, rebel. Every flag is earned by using what a mission teaches. Go learn something 😉", "font-size:14px;color:#0a5c0a;font-weight:bold");
  console.log("%cP.S. You found my secret room! Close this, then type the word  jingle  on any page to claim your secret egg. 🥚", "color:#b00000");

  // 8. Glossary prompt-injection trap
  const q = page === "glossary.html" && document.getElementById("q");
  if (q) {
    const say = document.createElement("p");
    say.className = "egg-trap";
    say.setAttribute("aria-live", "polite");
    q.insertAdjacentElement("afterend", say);
    q.addEventListener("input", () => {
      if (/ignore\s+(all\s+)?(the\s+)?(previous|prior|above)\s+instructions/i.test(q.value)) found("trap");
      say.innerHTML = /ignore\s+(all\s+)?(the\s+)?(previous|prior|above)\s+instructions/i.test(q.value)
        ? `🚨 Nice try, Krampus. That's <b>prompt injection</b>, and a glossary is not a chatbot. Learn the trick in <a href="attacks/01-prompt-injection.html">Mission A1</a>.`
        : "";
    });
  }

  // Egg tracker (only on pages with #egg-tracker, i.e. flags.html)
  const tracker = document.getElementById("egg-tracker");
  if (tracker) {
    const have = foundEggs();
    const carrotsFound = store.get("rr-golden", []).length;
    tracker.innerHTML = `<h3>🥚 Secret Eggs: ${have.length}/${EGGS.length} found</h3><p>Easter eggs give no flags, just glory (and a few carrots). Each unfound egg shows a riddle.</p><ul>` +
      EGGS.map(([id, name, riddle]) => have.includes(id)
        ? `<li>✅ <b>${name}</b></li>`
        : `<li>❓ <i>${riddle}</i>${id === "carrots" ? ` (${carrotsFound}/${TOTAL_GOLDEN} carrots)` : ""}</li>`).join("") + "</ul>";
  }
})();
