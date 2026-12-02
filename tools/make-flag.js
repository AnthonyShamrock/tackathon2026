// Make a new flag: prints the SHA-256 line for js/flags.js and the reveal() blob for the page.
// Usage: node tools/make-flag.js X1 "RUDOLPH{your_flag_here}"
const crypto = require("crypto");
const [key, flag] = process.argv.slice(2);
if (!key || !flag || !/^RUDOLPH\{[a-z0-9_]+\}$/.test(flag)) {
  console.error('Usage: node tools/make-flag.js X1 "RUDOLPH{lowercase_words}"');
  process.exit(1);
}
const KEY = "sleigh"; // must match reveal() in js/flags.js
const blob = Buffer.from([...Buffer.from(flag)].map((b, i) => b ^ KEY.charCodeAt(i % KEY.length))).toString("base64");
const back = String.fromCharCode(...Buffer.from(blob, "base64").map((b, i) => b ^ KEY.charCodeAt(i % KEY.length)));
console.assert(back === flag, "blob does not decode back to the flag");
console.log(`js/flags.js FLAG_HASHES entry:\n  ${key}: "${crypto.createHash("sha256").update(flag).digest("hex")}",\n`);
console.log(`In the page, show it only when the challenge is solved:\n  reveal("${blob}")`);
