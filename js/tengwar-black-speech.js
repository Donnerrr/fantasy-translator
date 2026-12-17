/*
  Tengwar im Modus der Schwarzen Sprache (Mordor / Inschrift des Einen Rings)

  Besonderheit:
  Wie bei den meisten Tehtar-Modi sitzen Vokale als Diakritika über Zeichen
  (hier über dem vorangehenden Konsonanten bzw. auf dem kurzen Vokalträger Telco U+E02E,
  wenn kein vorheriger Konsonant vorhanden ist).
*/

const SHORT_CARRIER = "\uE02E"; // Telco

const tehtarMap = {
  a: { rune: "\uE040", name: "Tehta a (3 Punkte)", laut: "a" },
  e: { rune: "\uE042", name: "Tehta e (Akut)", laut: "e" },
  i: { rune: "\uE044", name: "Tehta i (Punkt)", laut: "i" },
  o: { rune: "\uE046", name: "Tehta o (Rechtsbogen)", laut: "o" },
  u: { rune: "\uE048", name: "Tehta u (Linksbogen)", laut: "u" },
  y: { rune: "\uE04A", name: "Tehta y (2 Punkte)", laut: "y/ü" },
};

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
  kh: { rune: "\uE00A", name: "Harma", laut: "kh" },
  dh: { rune: "\uE00C", name: "Anto", laut: "dh" },
  gh: { rune: "\uE00E", name: "Ungwe", laut: "gh" },
  v: { rune: "\uE00D", name: "Ampa", laut: "v" },
  n: { rune: "\uE010", name: "Númen", laut: "n" },
  m: { rune: "\uE011", name: "Malta", laut: "m" },
  ng: { rune: "\uE013", name: "Nwalme", laut: "ng" },
  r: { rune: "\uE020", name: "Rómen", laut: "r" },
  l: { rune: "\uE022", name: "Lambe", laut: "l" },
  s: { rune: "\uE024", name: "Silme", laut: "s" },
  sh: { rune: "\uE026", name: "Aare", laut: "sh" },
  sch: { rune: "\uE026", name: "Aare", laut: "sch" },
  h: { rune: "\uE028", name: "Hyarmen", laut: "h" },
  w: { rune: "\uE017", name: "Vilya", laut: "w" },
  j: { rune: "\uE016", name: "Anna", laut: "j" },
  z: { rune: "\uE025", name: "Esse", laut: "z" },
  ph: { rune: "\uE009", name: "Formen", laut: "f" },
  ck: { rune: "\uE002", name: "Calma", laut: "k" },
  qu: { rune: "\uE003", name: "Quesse", laut: "kw" },
};

const multiChars = ["sch", "sh", "kh", "gh", "ch", "ck", "qu", "th", "dh", "ng", "ph"];

function translateBlackSpeechTehtar(text) {
  try {
    const input = String(text ?? "").toLowerCase();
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
        if (lastConsonant) {
          result += lastConsonant.rune;
          details.push({
            char: lastConsonant.raw,
            rune: lastConsonant.rune,
            name: lastConsonant.name,
            laut: lastConsonant.laut,
            meaning: "Tengwa-Konsonant (Schwarze Sprache).",
          });
        }
        lastConsonant = token;
      } else if (token.type === "vowel") {
        if (lastConsonant) {
          const combined = lastConsonant.rune + token.rune;
          result += combined;
          details.push({
            char: `${lastConsonant.raw} + ${token.raw}`,
            rune: combined,
            name: `${lastConsonant.name} + ${token.name}`,
            laut: lastConsonant.laut + token.laut,
            meaning: "Vokalzeichen (Tehta) über dem vorherigen Konsonanten.",
          });
          lastConsonant = null;
        } else {
          const combined = SHORT_CARRIER + token.rune;
          result += combined;
          details.push({
            char: token.raw,
            rune: combined,
            name: `Träger + ${token.name}`,
            laut: token.laut,
            meaning: "Vokal auf kurzem Träger (Telco) ohne vorherigen Konsonanten.",
          });
        }
      } else {
        if (lastConsonant) {
          result += lastConsonant.rune;
          details.push({
            char: lastConsonant.raw,
            rune: lastConsonant.rune,
            name: lastConsonant.name,
            laut: lastConsonant.laut,
            meaning: "Tengwa-Konsonant (Schwarze Sprache).",
          });
          lastConsonant = null;
        }
        result += token.rune;
      }
    }

    if (lastConsonant) {
      result += lastConsonant.rune;
      details.push({
        char: lastConsonant.raw,
        rune: lastConsonant.rune,
        name: lastConsonant.name,
        laut: lastConsonant.laut,
        meaning: "Tengwa-Konsonant (Schwarze Sprache).",
      });
    }

    return { runeText: result, details };
  } catch (err) {
    return {
      runeText: String(text ?? ""),
      details: [],
      description: `Fehler bei der Übersetzung: ${err?.message ?? "Unbekannter Fehler"}`,
    };
  }
}

export const tengwarBlackSpeech = {
  title: "Tengwar (Schwarze Sprache)",
  map: { ...consonantMap, ...tehtarMap },
  multiChars,
  customTranslate: translateBlackSpeechTehtar,
  description:
    "Tengwar im Modus der Schwarzen Sprache (bekannt von der Inschrift des Einen Rings, z. B. „Ash nazg durbatulûk“). Vokale sitzen als Tehtar über Zeichen oder auf dem kurzen Träger (Telco).",
  fontFamily: '"Constructium", sans-serif',
  theme: "mordor",
  exportStyle: "glow",
  exportBackground: "./img/metal-bg.webp",
  copyWarning: true,
};