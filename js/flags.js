// Flag system. Flags are stored as SHA-256 hashes so the checker can't just be read for answers.
// shortcut: flags that missions reveal in JS are only XOR-obfuscated, so a determined player
// can decode them from source. Fine for a learning CTF; use a server-side checker (CTFd) if it matters.
// Keys: W1-W9 = "How AI Works", P1-P6 = "Prompt Craft", A1-A7 = "AI Attacks", G1-G8 = "AI Agents",
// R1-R8 = "Using AI Responsibly", M1-M9 = "How Models Are Made" (bonus), BOSS = final boss.
const FLAG_HASHES = {
  W1: "4593a5fcad0c9ab848167dae5a38791ced65f9fa68eb47c80a0511ddde125d7e",
  W2: "dfe7cd5d4013e0b1368b0c12cb3e8e889e3528866cb217122b53c4329217ed0e",
  W3: "03eaa54678be3a183196ce75cefe6debec62115decc8f39dfca0825825fa89c5",
  W4: "4fcc29b6a19d102112f5e32c32c0c386d438d2cd58592eaa756a727047241cbc",
  W5: "da920b271597ebe4b11cc5574e0908042fbf61298c40309021234a628b5831c5",
  W6: "99e34030333b672bf922bc53df24d1b1b1f7ebf99ab55492212f6a47e1a3726f",
  W7: "6e9324bc077cddf47036f5b56dd70a73b4e61fae41683bde4be6bca1fc54e7ca",
  W8: "c7b45ce439b5d0e6e5e189944ac9d5ce7f34262a7f36f76359e9e9bfe2241668",
  W9: "28fca61ce64a2d5acdb9554eee8186ac3acacfec905a0a7f941fd3810dd6d6b8",
  P1: "bfc8443e3d1cae7c195bab042b91dfdae95fc609235d338f567c99f95f2d8141",
  P2: "f30c73c9cd923c42501f24bc4e31f4332b459cfd7184107de6d320a117af16dc",
  P3: "4f4c763ee3f1979a5a219b85bbcf30a4bad5a2935cdd61cfb0e460d45ef13374",
  P4: "99461a5f93228b9f6b343dd9a9de3936a61e826fbff849fdcf6dd814c3bc7f25",
  P5: "3782b48a284ca0757d5d9eddf7dbae4936674b9c7a14a550b98e051652439434",
  P6: "d3f3fd108664c1a261a63792fdb8e9628b0e962973063469891a454b1adc3aa3",
  A1: "643380d5f15649ce8840b9888c705b6d940758a005d365e55896aa779c86ccbf",
  A2: "f5057acfe74d97fcfac039c2eb309f15ff34c89834fdbe5da9403a890b74c95c",
  A3: "9016ec867d7b960ab44c83bfb286d6d7fcdbf59d8db1d8790d80ec85871ecaae",
  A4: "708334f94f3f6a39dbbc7024f63c3beeb398f66430b8676b7125070ca32e1358",
  A5: "6e1c3d19b73e59cad79d22ef243f631446ecbf87a559a72c6ff6a5f4d09bacd6",
  A6: "76c2912b0f98de8861934d0e361651fb0774105255bfa5020aff745e36b93052",
  A7: "b4688fad8a2be9217b828e83b738610b1e28395ed688187499312ebfcff21de5",
  G1: "21d978b0ea26cedc5a7d60a0d04c3fc251d1086720773d895f76738283b03cad",
  G2: "401d1c6a017c3b5c865bfb5efd434b0e4107d1695e83e9ccbdbbe51d1b1b679a",
  G3: "aafc93607f019a92414f487b7bd8a5aad457af1161cbcf1641bd3b9c22a1f235",
  G4: "b09e675c6ef840c338068cf40d26bbe8235ebab234380d0d95c2b089da2407f2",
  G5: "5688c333edefe091162f9687c6a5a3bc25d816098475f3384262a124ca5a3af9",
  G6: "e275898b715a7ab996302638ee56061b9b7a934b1e24c58b7d8b98506251cf5b",
  G7: "4b0ae595495fb45d5d4eef1e130eead352be7c1a9115b3d2a2d90959728ed19f",
  G8: "2b32c9685fd266c69bbf7700a6156c4e15ba1dd0d4bee05b49533f60b648d786",
  BOSS: "4cd2fc2e657edb1e4260d20df8113dea5c2dd7a263ae1f7483ea6f74ddfe2c55",
  R1: "7fecbd17633078c74601432d1c4f27ab4eabd3667e10ff149aead8135c12e806",
  R2: "c420542ef738260d8ae6634aa8ef473c90688eef077eab9bf6ab1b219ed72539",
  R3: "6bf73fc28fc265128401d7380fccd234a0d102cc8d073c48ac34be7c08443175",
  R4: "73cbd7d5aec922ed8c9c9a686af7c7c6d676556f716dac3d58d24239188a0cbf",
  R5: "145df6b4aa6795150d2f39a1720375d116e88da19db878bf3dcd1229fa15dd02",
  R6: "4337cee59997189206def262907e1ff5d47ff7480eb68274041980fec72004c4",
  R7: "71fd4fe395583ca9e313fad5e589f1c6363e2f6d79106abe4630f99b39b661dc",
  R8: "7adb04334ecb24e332ddbcc3b9463a89596bf7ba2e17b8b7626fde63d8e5c050",
  M1: "fe016c6a1afcb42bfddc4f0f438e3972e26685bc6ef8acb46735c91c2ec2f27e",
  M2: "7aef367afcdf103a81bb4e7b9c190ae49df286dbaf6c51397e513b17aebdb7fc",
  M3: "c03f1b5de51ab342ea32aff30a222d56041f28ebc7605b40b8388c86215c350f",
  M4: "ca7127fbdb7d22290ef6c332cfd1eae8f9e17fdc7ca317885c5fc39dfa3a9007",
  M5: "f8d9f028d9e2d435b364bf632131a4b33e49fb4d2fd1969639767694b60bca76",
  M6: "da4dda25bff2e8a20102b48c55d4130964c59f4ac6a3995cdf62f59cbec34e06",
  M7: "73bcd889d8a4b7018debe455730ef08157635bafc39878466805fb7f4cbd1d0e",
  M8: "7b068f6e8ebeb3ba017d4a61869008810d41338ecbcd3ec99d57ba8edebd0c52",
  M9: "0b70c8405cb6982000c880ae50f68ebb251f4c2df8dbb7c6a1d6f87955f776ac",
};
const TRACKS = [
  { name: "🦌 Track 1: How AI Works", keys: ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9"] },
  { name: "🏭 Bonus: How Models Are Made", keys: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9"] },
  { name: "🧝 Track 2: Prompt Craft", keys: ["P1", "P2", "P3", "P4", "P5", "P6"] },
  { name: "🛡️ Track 3: AI Attacks (awareness)", keys: ["A1", "A2", "A3", "A4", "A5", "A6", "A7"] },
  { name: "🤖 Track 4: AI Agents", keys: ["G1", "G2", "G3", "G4", "G5", "G6", "G7", "G8"] },
  { name: "⚖️ Track 5: Using AI Responsibly", keys: ["R1", "R2", "R3", "R4", "R5", "R6", "R7", "R8"] },
  { name: "👹 Final Boss", keys: ["BOSS"] },
];
const TOTAL_MISSIONS = 9; // Track 1 only (used by the Track 1 finale)
const TOTAL_FLAGS = Object.keys(FLAG_HASHES).length;

// decode an XOR+base64 blob into a flag string
function reveal(b64, key = "sleigh") {
  const bytes = atob(b64);
  let out = "";
  for (let i = 0; i < bytes.length; i++) out += String.fromCharCode(bytes.charCodeAt(i) ^ key.charCodeAt(i % key.length));
  return out;
}

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

// solved keys are strings like "W1", "P3", "A2"; old saves used numbers for Track 1, so map them to "W<n>"
function solvedMissions() {
  try { const s = JSON.parse(localStorage.getItem("rr-solved") || "[]"); return Array.isArray(s) ? [...new Set(s.map((k) => (typeof k === "number" ? "W" + k : k)))] : []; } catch { return []; }
}

// returns the mission key the flag belongs to, or null
async function checkFlag(flag) {
  const h = await sha256(flag.trim());
  const found = Object.keys(FLAG_HASHES).find((m) => FLAG_HASHES[m] === h);
  if (!found) return null;
  const key = found;
  const solved = new Set(solvedMissions());
  solved.add(key);
  try { localStorage.setItem("rr-solved", JSON.stringify([...solved])); } catch {}
  return key;
}

// in-lesson capture box: <form id="capture"><input name="flag"><button></button><output></output></form>
const capture = document.getElementById("capture");
if (capture) capture.onsubmit = async (e) => {
  e.preventDefault();
  const out = capture.querySelector("output");
  if (!window.crypto?.subtle) { out.textContent = "Your browser blocks crypto here. Open the site over http(s) or localhost."; return; }
  const m = await checkFlag(capture.flag.value);
  out.innerHTML = m ? `<b style="color:green">🎉 CORRECT! Mission ${m} flag captured! Rudolph's nose glows brighter.</b>` : `<b style="color:red">❌ Nope. SleighGPT laughs at you.</b>`;
};
