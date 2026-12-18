const oghamMap = {
  // --- Die 20 klassischen Ogham-Zeichen (Unicode-Block "Ogham") ---
  b: { rune: "ᚁ", name: "Beith", laut: "b", meaning: "Birke" },
  l: { rune: "ᚂ", name: "Luis", laut: "l", meaning: "Eberesche (Vogelbeere)" },
  f: { rune: "ᚃ", name: "Fearn", laut: "f / v", meaning: "Erle" },
  s: { rune: "ᚄ", name: "Sail", laut: "s", meaning: "Weide" },
  n: { rune: "ᚅ", name: "Nion", laut: "n", meaning: "Esche" },
  h: { rune: "ᚆ", name: "Úath", laut: "h", meaning: "Weißdorn" },
  d: { rune: "ᚇ", name: "Dair", laut: "d", meaning: "Eiche" },
  t: { rune: "ᚈ", name: "Tinne", laut: "t", meaning: "Stechpalme" },
  c: { rune: "ᚉ", name: "Coll", laut: "k / c", meaning: "Haselnuss" },
  q: { rune: "ᚊ", name: "Ceirt", laut: "q / kw", meaning: "Apfelbaum (Überlieferung schwankt)" },
  m: { rune: "ᚋ", name: "Muin", laut: "m", meaning: "Weinrebe" },
  g: { rune: "ᚌ", name: "Gort", laut: "g", meaning: "Efeu" },
  ng: { rune: "ᚍ", name: "nGéadal", laut: "ng", meaning: "Schilfrohr / Ginster (Überlieferung schwankt)" },
  z: { rune: "ᚎ", name: "Straif", laut: "z / st", meaning: "Schlehe" },
  r: { rune: "ᚏ", name: "Ruis", laut: "r", meaning: "Holunder" },
  a: { rune: "ᚐ", name: "Ailm", laut: "a", meaning: "Tanne / Kiefer" },
  o: { rune: "ᚑ", name: "Onn", laut: "o", meaning: "Stechginster" },
  u: { rune: "ᚒ", name: "Úr", laut: "u", meaning: "Heidekraut" },
  e: { rune: "ᚓ", name: "Edad", laut: "e", meaning: "Espe / Pappel" },
  i: { rune: "ᚔ", name: "Idad", laut: "i", meaning: "Eibe" },

  // --- Forfeda (später ergänzte Zeichen), hier für Umlaute genutzt ---
  ä: { rune: "ᚙ", name: "Emancholl (Ersatz für Ä)", laut: "ä / ae", meaning: "Ersatzmapping: Forfid für ae (Bedeutung des Namens unsicher)" },
  ae: { rune: "ᚙ", name: "Emancholl", laut: "ae", meaning: "Forfid für ae (Bedeutung des Namens unsicher)" },
  ö: { rune: "ᚖ", name: "Or (Ersatz für Ö)", laut: "ö / oi", meaning: "Ersatzmapping: Forfid für oi (Gold / Spindelbaum)" },
  ü: { rune: "ᚗ", name: "Uilleann (Ersatz für Ü)", laut: "ü / ui", meaning: "Ersatzmapping: Forfid für ui (Geißblatt)" },
  p: { rune: "ᚚ", name: "Peith", laut: "p", meaning: "Späte Ergänzung für p (Bedeutung unsicher)" },

  // --- Fehlende Buchstaben & Ersatzmapping ---
  k: { rune: "ᚉ", name: "Coll (Ersatz für K)", laut: "k", meaning: "Ersatzmapping: K wird durch Coll (c) dargestellt" },
  v: { rune: "ᚃ", name: "Fearn (Ersatz für V)", laut: "v / f", meaning: "Ersatzmapping: V wird durch Fearn (f) dargestellt" },
  w: { rune: "ᚃ", name: "Fearn (Ersatz für W)", laut: "w / v", meaning: "Ersatzmapping: W wird durch Fearn (f) dargestellt" },
  j: { rune: "ᚔ", name: "Idad (Ersatz für J)", laut: "j", meaning: "Ersatzmapping: J wird durch Idad (i) dargestellt" },
  y: { rune: "ᚔ", name: "Idad (Ersatz für Y)", laut: "y / ü", meaning: "Ersatzmapping: Y wird durch Idad (i) dargestellt" },
  x: { rune: "ᚉᚄ", name: "Coll + Sail (Ersatz für X)", laut: "ks", meaning: "Ersatzmapping: X als c + s" },
  qu: { rune: "ᚊ", name: "Ceirt", laut: "qu / kw", meaning: "Apfelbaum (Überlieferung schwankt)" },
  ch: { rune: "ᚉᚆ", name: "Coll + Úath (Ersatz für CH)", laut: "ch", meaning: "Ersatzmapping: ch als c + h" },
  sch: { rune: "ᚄᚉᚆ", name: "Sail + Coll + Úath (Ersatz für SCH)", laut: "sch", meaning: "Ersatzmapping: sch als s + c + h" },
  sh: { rune: "ᚄᚆ", name: "Sail + Úath (Ersatz für SH)", laut: "sh", meaning: "Ersatzmapping: sh als s + h" },
  th: { rune: "ᚈᚆ", name: "Tinne + Úath (Ersatz für TH)", laut: "th", meaning: "Ersatzmapping: th als t + h" },
  ß: { rune: "ᚄᚄ", name: "Sail + Sail (Ersatz für ß)", laut: "ss", meaning: "Ersatzmapping: Doppel-Sail für scharfes s" }
};

export const ogham = {
  title: "Ogham",
  map: oghamMap,
  multiChars: ["sch", "ng", "ch", "th", "sh", "qu", "ae"],
  description:
    "Ogham ist die keltische Baumschrift Irlands und Britanniens (ab etwa dem 4. Jahrhundert). Die Zeichen waren ursprünglich Striche und Kerben entlang der Kante eines Steins und tragen traditionell Baumnamen. Für Buchstaben, die es nicht gibt, wurden Ersatzzeichen gewählt, für Umlaute dienen die späteren Forfeda-Zeichen.",
  theme: "ogham",
};
