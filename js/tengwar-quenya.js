/*
  Tengwar im Quenya-Modus (Tehtar-Modus / Hochelbisch)

  Besonderheit:
  Vokale (Tehtar) werden als kleine Diakritika ÜBER den VORHERIGEN Konsonanten gesetzt.
  Steht ein Vokal am Wortanfang oder direkt nach einem anderen Vokal, wird er
  auf den kurzen Vokalträger (Telco, U+E02E) gesetzt.

  Die Zeichen liegen im Unicode-Privatbereich (CSUR) der Schrift Constructium.
*/

const SHORT_CARRIER = "\uE02E"; // Telco

// Tehtar (Vokalzeichen über dem Konsonanten) in Constructium CSUR
const tehtarMap = {
  a: { rune: "\uE040", name: "Tehta a (3 Punkte)", laut: "a" },
  e: { rune: "\uE042", name: "Tehta e (Akut)", laut: "e" },
  i: { rune: "\uE044", name: "Tehta i (Punkt)", laut: "i" },
  o: { rune: "\uE046", name: "Tehta o (Rechtsbogen)", laut: "o" },
  u: { rune: "\uE048", name: "Tehta u (Linksbogen)", laut: "u" },
  y: { rune: "\uE04A", name: "Tehta y (2 Punkte)", laut: "y/ü" },
};

// Konsonanten (Tengwar) in Constructium CSUR
const consonantMap = {
  t: { rune: "\uE000", name: "Tinco", laut: "t" },
  p: { rune: "\uE001", name: "Parma", laut: "p" },
  k: { rune: "\uE002", name: "Calma", laut: "k" },
  c: { rune: "\uE002", name: "Calma", laut: "k" },
  q: { rune: "\uE003", name: "Quesse", laut: "kw" },
  d: { rune: "\uE004", name: "Ando", laut: "d" },
  b: { rune: "\uE005", name: "Umbar", laut: "b" },
  g: { rune: "\uE006", name: "Anga", laut: "g" },
  th: { rune: "\uE008", name: "Thúle", laut: "th" },
  f: { rune: "\uE009", name: "Formen", laut: "f" },
  ch: { rune: "\uE00A", name: "Harma", laut: "ch" },
  dh: { rune: "\uE00C", name: "Anto", laut: "dh" },
  v: { rune: "\uE00D", name: "Ampa", laut: "v" },
  n: { rune: "\uE010", name: "Númen", laut: "n" },
  m: { rune: "\uE011", name: "Malta", laut: "m" },
  ng: { rune: "\uE013", name: "Nwalme", laut: "ng" },
  r: { rune: "\uE020", name: "Rómen", laut: "r" },
  l: { rune: "\uE022", name: "Lambe", laut: "l" },
  s: { rune: "\uE024", name: "Silme", laut: "s" },
  sch: { rune: "\uE026", name: "Aare", laut: "sch" },
  h: { rune: "\uE028", name: "Hyarmen", laut: "h" },
  w: { rune: "\uE017", name: "Vilya", laut: "w" },
  j: { rune: "\uE016", name: "Anna", laut: "j" },
  ph: { rune: "\uE009", name: "Formen", laut: "f" },
  ck: { rune: "\uE002", name: "Calma", laut: "k" },
  qu: { rune: "\uE003", name: "Quesse", laut: "kw" },
};

const multiChars = ["sch", "ch", "ck", "qu", "th", "dh", "ng", "ph"];

/**
 * Zerlegt Text in Tokens und setzt Vokale (Tehtar) im Quenya-Modus
 * über den VORHERIGEN Konsonanten.
 */
function translateQuenyaTehtar(text) {
  const input = text.toLowerCase();
  const tokens = [];
  let i = 0;

  while (i < input.length) {
    let matched = false;
    for (const seq of multiChars) {
      if (input.startsWith(seq, i)) {
        tokens.push({ type: "consonant", raw: seq, ...consonantMap[seq] });
        i += seq.length;
        matched = true;
        break;
      }
    }
    if (matched) continue;

    const ch = input[i];
    if (tehtarMap[ch]) {
      tokens.push({ type: "vowel", raw: ch, ...tehtarMap[ch] });
    } else if (consonantMap[ch]) {
      tokens.push({ type: "consonant", raw: ch, ...consonantMap[ch] });
    } else {
      tokens.push({ type: "other", raw: ch, rune: ch });
    }
    i++;
  }

  let result = "";
  const details = [];
  let lastConsonant = null;

  for (const token of tokens) {
    if (token.type === "consonant") {
      // Falls noch ein vorheriger Konsonant ohne Vokal offen ist, ausgeben
      if (lastConsonant) {
        result += lastConsonant.rune;
        details.push({
          rune: lastConsonant.rune,
          name: lastConsonant.name,
          laut: lastConsonant.laut,
          meaning: "Elbisches Lautzeichen (Tengwa).",
        });
      }
      lastConsonant = token;
    } else if (token.type === "vowel") {
      if (lastConsonant) {
        // Vokal wird AUF den vorherigen Konsonanten gesetzt
        const combined = lastConsonant.rune + token.rune;
        result += combined;
        details.push({
          rune: combined,
          name: `${lastConsonant.name} + ${token.name}`,
          laut: lastConsonant.laut + token.laut,
          meaning: "Vokal (Tehta) über dem vorherigen Konsonanten.",
        });
        lastConsonant = null;
      } else {
        // Kein vorheriger Konsonant vorhanden → auf kurzen Träger setzen
        const combined = SHORT_CARRIER + token.rune;
        result += combined;
        details.push({
          rune: combined,
          name: `Träger + ${token.name}`,
          laut: token.laut,
          meaning: "Vokal am Wortanfang oder nach Vokal auf kurzem Träger (Telco).",
        });
      }
    } else {
      if (lastConsonant) {
        result += lastConsonant.rune;
        details.push({
          rune: lastConsonant.rune,
          name: lastConsonant.name,
          laut: lastConsonant.laut,
          meaning: "Elbisches Lautzeichen (Tengwa).",
        });
        lastConsonant = null;
      }
      result += token.rune;
    }
  }

  if (lastConsonant) {
    result += lastConsonant.rune;
    details.push({
      rune: lastConsonant.rune,
      name: lastConsonant.name,
      laut: lastConsonant.laut,
      meaning: "Elbisches Lautzeichen (Tengwa).",
    });
  }

  return { text: result, details };
}

export const tengwarQuenya = {
  title: "Tengwar (Quenya)",
  map: { ...consonantMap, ...tehtarMap },
  multiChars,
  customTranslate: translateQuenyaTehtar,
  description:
    "Klassischer Quenya-Modus (Hochelbisch) mit Tehtar-Vokalzeichen: Die Vokale wandern als Punkte oder Häkchen über den jeweils vorherigen Konsonanten. Steht ein Vokal am Wortanfang, sitzt er auf einem kurzen Träger (Telco).",
  fontFamily: '"Constructium", sans-serif',
  theme: "elvish",
  exportStyle: "glow",
};