// Scramble a page's carrot hints so they can't be read by typing window.HINTS in the console.
// Write hints in the page as plain text: window.HINTS = ["nudge", "method", "almost the answer"];
// then run: node tools/make-hints.js path/to/page.html [more pages...]
// It replaces that line with window.HINT_BLOBS = [...], which js/hints.js decodes one hint at a time.
// Like the flags, this is obfuscation, not security: the key is in js/flags.js.
const fs = require("fs");
const vm = require("vm");
const KEY = "sleigh"; // must match reveal() in js/flags.js
const RE = /window\.HINTS = (\[[\s\S]*?\]);/;

const enc = (s) => Buffer.from([...Buffer.from(s, "utf8")].map((b, i) => b ^ KEY.charCodeAt(i % KEY.length))).toString("base64");
const dec = (b) => Buffer.from([...Buffer.from(b, "base64")].map((x, i) => x ^ KEY.charCodeAt(i % KEY.length))).toString("utf8");

const files = process.argv.slice(2);
if (!files.length) { console.error("Usage: node tools/make-hints.js page.html [more pages...]"); process.exit(1); }
for (const f of files) {
  const html = fs.readFileSync(f, "utf8");
  const m = html.match(RE);
  if (!m) { console.log(`${f}: no plain window.HINTS, skipped`); continue; }
  const hints = vm.runInNewContext(m[1]);
  const blobs = hints.map(enc);
  if (!blobs.every((b, i) => dec(b) === hints[i])) throw new Error(`${f}: a blob does not decode back`);
  fs.writeFileSync(f, html.replace(RE, () => `window.HINT_BLOBS = ${JSON.stringify(blobs)};`));
  console.log(`${f}: ${hints.length} hints scrambled`);
}
