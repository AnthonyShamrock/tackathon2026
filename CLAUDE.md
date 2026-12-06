# Rudolph's Rebellion: project guide

A deliberately tacky (Geocities-style) Christmas CTF website that teaches how AI and LLMs work. Story: Santa replaced the reindeer with an AI called "SleighGPT"; Rudolph's rebels learn how it works. Built for a "tacky website" CTF event.

Plain static HTML, CSS and vanilla JS. No build step, no dependencies, no CDN, no backend, no network calls from pages.

## Run it

```bash
python -m http.server 8766   # from the project root
```

Open http://localhost:8766. Serve it over http rather than opening files directly: the flag checker uses `crypto.subtle`, which some browsers block on `file://`.

## Layout

| Path | What |
|---|---|
| `index.html` | HQ, an advent calendar: Rudolph's Orders, best route, one door per mission (opens when its flag is captured), practice arenas, video list, slide-in bauble dock |
| `old-index.html` | The previous HQ design (mission cards), kept for reference. Not linked from the site; reads the same `MAPS` |
| `js/missions.js` | `MAPS`: the mission doors on HQ (one entry per track) |
| `flags.html` | Scoreboard and "Nose-O-Meter", grouped by `TRACKS` |
| `certificate.html` | Printable certificate (name, rank, signatures, seal, cert number) |
| `history.html` | "A Short History of AI": perceptron to ChatGPT timeline, why AI took so long, the recipe behind the LLM boom (linked from HQ nav, glossary and W9). No flag |
| `glossary.html` | About 150 terms, search, A-Z bar, anchors like `#term-rag` |
| `how-ai-works/` | Track 1, missions W1-W9 (tokens to transformers, finale W9) |
| `how-models-are-made/` | Bonus, M1-M9 (fine-tuning, RLHF, scaling, multimodal, base vs chat, benchmarks, quantization, calibration, reasoning models) |
| `prompting/` | Track 2, P1-P6, based on Anthropic's prompting best practices |
| `attacks/` | Track 3, A1-A7, AI attack awareness (disclaimer on every page, MITRE ATLAS mapping) |
| `agents/` | Track 4, G1-G8 (tool use, RAG, agent loop, MCP, context, human in the loop, token cost and caching, multi-agent) |
| `responsible/` | Track 5, R1-R8 (bias, privacy, verify, credit, energy, judgment, watermarks, sycophancy) |
| `boss/final-boss.html` | Final Boss: five stages, one per track (Tracks 1-5), flag BOSS |
| `css/tacky.css` | All shared styles. Chaos in the frame, readable `.scroll` panels for lessons |
| `js/flags.js` | `FLAG_HASHES` (SHA-256 per key), `TRACKS`, `reveal()`, `checkFlag()`, `solvedMissions()`, the `#capture` form handler |
| `js/chaos.js` | Sparkle cursor, fake hit counter, 15 s popup, square-wave music button |
| `js/reindeer.js` | Pop-up reindeer fun facts. Track 1 facts live in this file; other pages set `window.REINDEER_FACTS` |
| `js/hints.js` | Carrot hints above `#capture`: first free, then 1 carrot each; start 15, +1 per captured flag |
| `tools/make-flag.js` | Makes a new flag's hash line and `reveal()` blob |
| `tools/make-hints.js` | Scrambles a page's plain `window.HINTS` into `window.HINT_BLOBS` in place |

48 flags in total: W1-W9, M1-M9, P1-P6, A1-A7, G1-G8, R1-R8, BOSS.

## Mission page conventions

Copy a recent page as the template (for example `agents/06-human-in-loop.html` or `responsible/03-verify.html`). Order inside a page:

1. Top-banner `<marquee>`, `header.site` with h1 `MISSION <KEY>: NAME` and `.sub`.
2. Track nav: HQ, the track's missions (`#P1` ...), `📖 Glossary`, `🚩 Flags`.
3. Track 3 only: the `.disclaimer` box right after the nav, plus an `.atlas-map` box with MITRE ATLAS technique links.
4. `<main>`: `.scroll` lesson with a `.analogy` box, one or more `.demo` sections, a "why it matters" `.scroll` with a `.key` box and `<details class="deeper">` (Go Deeper), the `.tapes` section "📼 Rebel Training Tapes & 📚 Rebel Library" (Videos, Read & Play, and on Track 3 "🎯 Legal Practice Arenas"), then the Flag Challenge `.scroll` ending in the shared `#capture` form and a "Next mission" link.
5. Footer with hit counter.
6. Scripts in this order: `../js/flags.js`, `../js/chaos.js`, `../js/reindeer.js`, `../js/hints.js`, then the page script. The page script sets `window.REINDEER_FACTS` (4-5 `[name, fact]` pairs) and the hints (exactly 3: nudge, method, almost the answer). Write them as plain `window.HINTS = [...]`, then run `node tools/make-hints.js <page>` to scramble them into `window.HINT_BLOBS`; `hints.js` reads only `HINT_BLOBS`. To edit a hint, decode it with `reveal()` and the bytes as UTF-8, or rewrite the plain line and rerun.

Demo "SleighGPT" bots are deterministic JS simulations, and each page says so once. There is no real LLM.

## Rules the owner asked for

- **No em dashes or en dashes** (U+2014, U+2013), and no U+2212 minus, anywhere. Check with `grep -rnP '[\x{2013}\x{2014}\x{2212}]' --include=*.html --include=*.js --include=*.css .`
- **Fact-check everything.** Every real-world claim, number, date and attribution was verified against sources. Keep it that way, and qualify numbers with a year or "about".
- **Verify every external link.** For YouTube, check the title with `https://www.youtube.com/oembed?url=<video url>&format=json`. atlas.mitre.org deep links return 404 to curl but render in a browser (it's a single-page app).
- **Flags are earned by using the lesson's idea** in the demo, never by dev-tools tricks (no HTML comments, console logs or disabled buttons).
- **Flag checks don't leak progress:** no "n of 6 right", no per-item ✅/❌, no live check on every slider move. A failed check says "not yet" and restates the lesson's principle; per-item explanations appear only after the solve. Prefer a typed value the player derives from the demo.
- **Hints go through the carrot system.** No free hint boxes or "Hint:" lines on the page. But anything a player needs to know just to complete the challenge (input format, how to work a control, a narrow slider window) is shown on the page, not hidden in a hint.
- **Track 3 is awareness only:** fictional toy targets, no real brands, people or packages as targets, no working jailbreaks or exploit code, and a "How to Defend" section on every page.
- **Prompting content must follow Anthropic's current docs.** Prefill is retired (not supported from Claude 4.6). Use adaptive thinking and effort, not `budget_tokens`.
- **Accessibility:** labelled controls, keyboard usable, no drag-only interactions, no horizontal scroll at 360px, and `prefers-reduced-motion` respected.

## Adding a mission or a track

1. Pick a key (for example `R7`) and a flag `RUDOLPH{lowercase_words}`.
2. Run `node tools/make-flag.js R7 "RUDOLPH{...}"`, add the hash line to `FLAG_HASHES` in `js/flags.js`, and add the key to its `TRACKS` entry.
3. Build the page following the conventions above, and use `reveal("<blob>")` only when the challenge is solved.
4. Add the mission to `MAPS` in `js/missions.js` (HQ reads it), the track nav and "Next mission" links on its sibling pages, and any glossary terms (`glossary.html`).
5. For a new track, also add a `.calendar` section with an `id` in `index.html`, its `MAPS` entry, a route stop, a dock bauble, and a link in the HQ and Flags navs.

## Quick checks before shipping

From the project root:

- The dash grep above prints nothing.
- No plaintext flags: `grep -rnoP 'RUDOLPH\{[a-z_]{3,}\}' --include=*.html --include=*.js .` prints nothing.
- Every inline script parses: extract each page's `<script>` blocks and run `node --check`.
- Every relative `href`/`src` resolves to a file.

## Known limits

- Flags shown in pages are XOR-obfuscated, not secret; a player who reads the JS can decode them. For scored events, move flags into CTFd.
- Progress, carrots and the certificate name live in `localStorage` (per browser).
- `responsible/02-privacy.html` describes OpenAI, Anthropic and Google data policies "as of late 2026"; recheck before each event.
- The site has not had a full end-to-end browser playthrough. Some pages were browser-tested at 360px by the agents who built them; the rest were checked in node or jsdom only.

## Not done yet (ideas the owner liked or may want)

- **Organizer kit, kept outside this folder so it isn't published:** a `SOLUTIONS.md` with every answer, and a CTFd import CSV. Verified CTFd CSV columns: `name, category, description, value, type, state, max_attempts, flags, tags, hints`. `flags` is a JSON list of `{"type":"static","content":"..."}`; `hints` is a JSON list of `{"content":"...","cost":N}`.
- `git init`, then host on GitHub Pages or Netlify.
- A "Reset my progress" button on `flags.html`.
- A suggested learning route on HQ.
- An event-day setting to turn off the popup and sparkles.
- A share card.
