const feEntry = {
  rune: "ᚠ",
  name: "fe",
  laut: "f/v",
  meaning: "Reichtum, Vieh, Besitz",
};

const urEntry = {
  rune: "ᚢ",
  name: "úr",
  laut: "u/v/w/o/y/ø/ö/ü",
  meaning: "Auerochse, Nieselregen",
};

const kaunEntry = {
  rune: "ᚴ",
  name: "kaun",
  laut: "k/g/c",
  meaning: "Geschwür, Wunde, Krankheit",
};

const issEntry = {
  rune: "ᛁ",
  name: "iss",
  laut: "i/e/j",
  meaning: "Eis, Kälte, Stillstand",
};

const arEntry = {
  rune: "ᛅ",
  name: "ár",
  laut: "a/ä/å",
  meaning: "Ernte, Ertrag, Erfolg",
};

const tyrEntry = {
  rune: "ᛏ",
  name: "týr",
  laut: "t/d",
  meaning: "Kriegsgott Týr",
};

const bjarkanEntry = {
  rune: "ᛒ",
  name: "bjarkan",
  laut: "b/p",
  meaning: "Birke, Birkenzweig",
};

const yrEntry = {
  rune: "ᛦ",
  name: "yr",
  laut: "y (hist. ʀ)",
  meaning: "Eibe, Eibenbogen",
};

const youngerFutharkMap = {
  f: feEntry,
  v: feEntry,
  u: urEntry,
  w: urEntry,
  o: {
    rune: "ᚬ",
    name: "óss",
    laut: "o",
    meaning: "Gottheit, Flussmündung",
  },
  y: yrEntry,
  ø: urEntry,
  ö: urEntry,
  ü: urEntry,
  k: kaunEntry,
  c: kaunEntry,
  q: {
    rune: "ᚴᚢ",
    name: "kaun-úr",
    laut: "kw",
    meaning:
      "Im Jüngeren Futhark wird der Laut 'kw' durch die Kombination der Runen für 'k' und 'u' dargestellt, da es keine eigene Rune für 'q' gibt.",
  },
  x: {
    rune: "ᚴᛋ",
    name: "kaun-sól",
    laut: "ks",
    meaning:
      "Im Jüngeren Futhark wird der Laut 'ks' durch die Kombination der Runen für 'k' und 's' dargestellt, da es keine eigene Rune für 'x' gibt.",
  },
  g: kaunEntry,
  i: issEntry,
  e: issEntry,
  j: issEntry,
  a: arEntry,
  ä: arEntry,
  å: arEntry,
  t: tyrEntry,
  d: tyrEntry,
  b: bjarkanEntry,
  p: bjarkanEntry,
  th: {
    rune: "ᚦ",
    name: "þurs",
    laut: "th",
    meaning: "Riese, Unhold",
  },
  h: {
    rune: "ᚼ",
    name: "hagall",
    laut: "h",
    meaning: "Hagel, Zerstörung, Unheil",
  },
  r: {
    rune: "ᚱ",
    name: "reið",
    laut: "r",
    meaning: "Ritt, Reise, Wagen",
  },
  n: {
    rune: "ᚾ",
    name: "nauðr",
    laut: "n",
    meaning: "Not, Zwang, Mangel",
  },
  s: {
    rune: "ᛋ",
    name: "sól",
    laut: "s",
    meaning: "Sonne, Licht, Wärme",
  },
  m: {
    rune: "ᛘ",
    name: "maðr",
    laut: "m",
    meaning: "Mensch, Mann, Menschheit",
  },
  l: {
    rune: "ᛚ",
    name: "lögr",
    laut: "l",
    meaning: "Wasser, See, Fluss",
  },
  z: {
    rune: "ᛏᛋ",
    name: "týr-sól",
    laut: "z",
    meaning:
      "Im Jüngeren Futhark wird der Laut 'z' durch die Kombination der Runen für 't' und 's' dargestellt, da es keine eigene Rune für 'z' gibt.",
  },
  sch: {
    rune: "ᛋᚴᚼ",
    name: "sól-kaun-hagall",
    laut: "sch",
    meaning:
      "Im Jüngeren Futhark wird der Laut 'sch' durch die Kombination der Runen für 's', 'k' und 'h' dargestellt, da es keine eigene Rune für 'sch' gibt.",
  },
  ß: {
    rune: "ᛋᛋ",
    name: "sól-sól",
    laut: "ß",
    meaning:
      "Im Jüngeren Futhark wird der Laut 'ß' durch die Kombination der Runen für 's' dargestellt, da es keine eigene Rune für 'ß' gibt.",
  },
};

export const youngerFuthark = {
  title: "Jüngeres Futhark",
  map: youngerFutharkMap,
  multiChars: ["sch", "th"],
  description:
    "Das jüngere Futhark ist eine vereinfachte Version des älteren Futharks, das im skandinavischen Raum verwendet wurde. Es umfasst 16 Runen und wurde hauptsächlich in der Wikingerzeit verwendet. In diesem Übersetzer werden zusätzliche moderne Behelfszuweisungen und Mehrzeichen-Kombinationen wie 'sch' und 'th' abgebildet.",
  theme: "futhark",
};
