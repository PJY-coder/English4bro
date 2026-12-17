// Extracts every speakable line from data/*.js into audio/manifest.json
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const sandbox = { window: {} };
vm.createContext(sandbox);

[
  "data/phonics.js",
  "data/pep.js",
  "data/nce1.js",
  "data/nce1_s1b.js",
  "data/nce1_s2.js",
  "data/nce1_s3.js",
  "data/nce1_s4.js",
  "data/nce1_s5.js",
  "data/nce1_s6.js",
  "data/wordExpansions.js"
].forEach(rel => {
  const full = path.join(root, rel);
  if (fs.existsSync(full)) {
    const code = fs.readFileSync(full, "utf8");
    vm.runInContext(code, sandbox);
  }
});

const { PHONICS_DATA, PEP_DATA, NCE1_DATA, WORD_EXPANSIONS } = sandbox.window;
const items = new Map();

function normalizeKey(text, voice) {
  return `${voice}::${text.trim()}`;
}

function slugHash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

function addClip(text, voice = "jenny") {
  const clean = (text || "").trim();
  if (!clean) return;
  const k = normalizeKey(clean, voice);
  if (items.has(k)) return;
  const safeSlug = clean
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 32) || "clip";
  const file = `${voice}_${safeSlug}_${slugHash(k)}.mp3`;
  items.set(k, { key: k, text: clean, voice, file });
}

// 1. Phonics (48 IPA examples + PEP rules examples)
(PHONICS_DATA.ipaCategories || []).forEach(cat => {
  cat.items.forEach(it => {
    (it.examples || []).forEach(ex => addClip(ex.en, "jenny"));
  });
});
(PHONICS_DATA.pepRules || []).forEach(rule => {
  (rule.examples || []).forEach(ex => addClip(ex.en, "jenny"));
});

// 2. PEP
PEP_DATA.biomes.forEach(b => {
  b.words.forEach(w => {
    addClip(w.en, "jenny");
    addClip(w.exampleEn, "jenny");
  });
  b.sentences.forEach(s => {
    addClip(s.en, "jenny");
    s.bricks.forEach(br => addClip(br.en, "jenny"));
  });
  if (b.hinge) {
    [b.hinge.stateA, b.hinge.stateB].forEach(st => {
      addClip(st.full, "jenny");
      st.bricks.forEach(br => addClip(br.en, "jenny"));
    });
  }
});

// 3. NCE1 (Role-specific American voices!)
const avatarToVoice = {
  steve: "guy",
  alex: "aria",
  villager: "christopher"
};

NCE1_DATA.lessons.forEach(l => {
  l.words.forEach(w => {
    addClip(w.en, "jenny");
    addClip(w.exampleEn, "jenny");
  });
  l.dialogue.forEach(d => {
    const v = avatarToVoice[d.avatar] || "jenny";
    addClip(d.en, v);
    if (d.xray) {
      d.xray.forEach(x => addClip(x.en, v));
    }
    if (d.grammar && d.grammar.pattern) {
      addClip(d.grammar.pattern, "jenny");
    }
  });
  if (l.hinge) {
    [l.hinge.stateA, l.hinge.stateB].forEach(st => {
      addClip(st.full, "jenny");
      st.bricks.forEach(br => addClip(br.en, "jenny"));
    });
  }
  (l.sentences || []).forEach(st => {
    addClip(st.en, "jenny");
    (st.bricks || []).forEach(br => addClip(br.en, "jenny"));
  });
});

// 4. Word Expansions (related words, phrases, extra sentences)
Object.values(WORD_EXPANSIONS || {}).forEach(exp => {
  (exp.related || []).forEach(r => addClip(r.en, "jenny"));
  (exp.phrases || []).forEach(p => addClip(p.en, "jenny"));
  (exp.sentences || []).forEach(s => addClip(s.en, "jenny"));
});

const outDir = path.join(root, "audio");
fs.mkdirSync(path.join(outDir, "us"), { recursive: true });
fs.mkdirSync(path.join(outDir, "original"), { recursive: true });

const list = Array.from(items.values());
fs.writeFileSync(path.join(outDir, "manifest.json"), JSON.stringify(list, null, 2), "utf8");

// Also write a JS lookup file so file:// works without fetch() CORS issues!
const mapObj = {};
list.forEach(it => {
  mapObj[it.key] = `audio/us/${it.file}`;
  // Default lookup without voice prefix falls back to jenny or first available
  if (!mapObj[it.text.toLowerCase()]) {
    mapObj[it.text.toLowerCase()] = `audio/us/${it.file}`;
  }
});
fs.writeFileSync(
  path.join(root, "data/audioMap.js"),
  `// Auto-generated local studio American English audio map\nwindow.AUDIO_MAP = ${JSON.stringify(mapObj, null, 2)};\n`,
  "utf8"
);

console.log(`Extracted ${list.length} unique audio clips.`);
