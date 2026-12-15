const futhorcMap = {
  // --- Klassische 29 Runen (Altenglisches Runengedicht) ---
  f: { rune: "ᚠ", name: "Feoh", laut: "f (zwischen Vokalen oft v)", meaning: "Vieh / Besitz / Reichtum" },
  u: { rune: "ᚢ", name: "Ūr", laut: "u", meaning: "Auerochse" },
  th: { rune: "ᚦ", name: "Þorn (Thorn)", laut: "stimmloser/stimmhafter th-Laut", meaning: "Dorn" },
  o: { rune: "ᚩ", name: "Ōs", laut: "o", meaning: "Gott (Ase) / Mund" },
  r: { rune: "ᚱ", name: "Rād", laut: "r", meaning: "Ritt / Reise" },
  c: { rune: "ᚳ", name: "Cēn", laut: "k / ch (wie in church)", meaning: "Fackel / Kienspan" },
  k: { rune: "ᚳ", name: "Cēn", laut: "k", meaning: "Fackel / Kienspan" },
  g: { rune: "ᚷ", name: "Gyfu", laut: "g / j", meaning: "Gabe / Großzügigkeit" },
  w: { rune: "ᚹ", name: "Wynn", laut: "w", meaning: "Freude / Wonne" },
  h: { rune: "ᚻ", name: "Hægl", laut: "h / ch", meaning: "Hagel" },
  n: { rune: "ᚾ", name: "Nȳd (Neod)", laut: "n", meaning: "Not / Zwang" },
  i: { rune: "ᛁ", name: "Īs", laut: "i", meaning: "Eis" },
  j: { rune: "ᛄ", name: "Gēar", laut: "j", meaning: "Jahr / Ernte" },
  ï: { rune: "ᛇ", name: "Ēoh (Īw)", laut: "langes i / ih / ch", meaning: "Eibe" },
  p: { rune: "ᛈ", name: "Peorð", laut: "p", meaning: "Brettspiel / Schachfigur (unsicher)" },
  x: { rune: "ᛉ", name: "Eolh", laut: "x / ks", meaning: "Segge / Schilfgras (unsicher)" },
  s: { rune: "ᛋ", name: "Sigel", laut: "s (zwischen Vokalen oft z)", meaning: "Sonne" },
  t: { rune: "ᛏ", name: "Tīw", laut: "t", meaning: "Himmels- und Kriegsgott Tīw (Tyr)" },
  b: { rune: "ᛒ", name: "Beorc", laut: "b", meaning: "Birke" },
  e: { rune: "ᛖ", name: "Eh", laut: "e", meaning: "Pferd / Ross" },
  m: { rune: "ᛗ", name: "Mann", laut: "m", meaning: "Mensch" },
  l: { rune: "ᛚ", name: "Lagu", laut: "l", meaning: "Wasser / See / Meer" },
  ng: { rune: "ᛝ", name: "Ing", laut: "ng", meaning: "Ing (Stammvater / Gottheit)" },
  oe: { rune: "ᛟ", name: "Ēþel (Œ̄þel)", laut: "ö (oe)", meaning: "Erbland / Heimat / Stammgut" },
  ö: { rune: "ᛟ", name: "Ēþel (Œ̄þel)", laut: "ö", meaning: "Erbland / Heimat / Stammgut" },
  d: { rune: "ᛞ", name: "Dæg", laut: "d", meaning: "Tag" },
  a: { rune: "ᚪ", name: "Āc", laut: "a", meaning: "Eiche" },
  ae: { rune: "ᚫ", name: "Æsc", laut: "ä (ae)", meaning: "Esche" },
  æ: { rune: "ᚫ", name: "Æsc", laut: "ä (ae)", meaning: "Esche" },
  ä: { rune: "ᚫ", name: "Æsc", laut: "ä", meaning: "Esche" },
  y: { rune: "ᚣ", name: "Ȳr", laut: "ü / y", meaning: "Bogen / Horn (unsicher)" },
  ü: { rune: "ᚣ", name: "Ȳr", laut: "ü", meaning: "Bogen / Horn (unsicher)" },
  io: { rune: "ᛡ", name: "Īor", laut: "io / ia (Diphthong)", meaning: "Aal / Wasserwesen (unsicher)" },
  ia: { rune: "ᛡ", name: "Īor", laut: "ia / io (Diphthong)", meaning: "Aal / Wasserwesen (unsicher)" },
  ea: { rune: "ᛠ", name: "Ēar", laut: "ea (Diphthong)", meaning: "Erde / Grab / Staub" },

  // --- Späterweiterungen (33-Runen-Reihe) ---
  qu: { rune: "ᛢ", name: "Cweorð", laut: "qu / kw", meaning: "Künstliche Erweiterung (nach Peorð gebildet)" },
  cw: { rune: "ᛢ", name: "Cweorð", laut: "cw / kw", meaning: "Künstliche Erweiterung (nach Peorð gebildet)" },
  calc: { rune: "ᛣ", name: "Calc", laut: "k / c", meaning: "Kalk / Kelch / Sandale (unsicher)" },
  gar: { rune: "ᛤ", name: "Gar", laut: "g", meaning: "Speer / Ger" },
  st: { rune: "ᛥ", name: "Stan", laut: "st", meaning: "Stein" },

  // --- Fehlende Buchstaben & Ersatzmapping ---
  q: { rune: "ᛢ", name: "Cweorð (Ersatz für Q)", laut: "qu / k", meaning: "Ersatzmapping: Q als Cweorð (alternativ Cēn ᚳ)" },
  v: { rune: "ᚠ", name: "Feoh (Ersatz für V)", laut: "f / v", meaning: "Ersatzmapping: V wird historisch durch Feoh (f) dargestellt" },
  z: { rune: "ᛏᛋ", name: "Tīw + Sigel (Ersatz für Z)", laut: "ts / z", meaning: "Ersatzmapping: Kein eigenes Z im Futhorc (lautlich t + s)" },
  sch: { rune: "ᛋᚳ", name: "Sigel + Cēn (Ersatz für SCH)", laut: "sch", meaning: "Ersatzmapping: Deutsches sch als s + c/k" },
  sh: { rune: "ᛋᚻ", name: "Sigel + Hægl (Ersatz für SH)", laut: "sh", meaning: "Ersatzmapping: Englisches sh als s + h" },
  ch: { rune: "ᚳ", name: "Cēn (Ersatz für CH)", laut: "ch", meaning: "Ersatzmapping: Cēn (für dunkles ch auch Hægl ᚻ möglich)" },
  ß: { rune: "ᛋᛋ", name: "Sigel + Sigel (Ersatz für ß)", laut: "ss", meaning: "Ersatzmapping: Doppel-Sigel für scharfes s" }
};

export const futhorc = {
  title: "Futhorc (Angelsächsische Runen)",
  map: futhorcMap,
  multiChars: ["calc", "sch", "gar", "cw", "qu", "ea", "ia", "io", "ae", "oe", "ng", "th", "sh", "ch", "st",],
  description:
    "Das Angelsächsische Futhorc entwickelte sich ab dem 5. Jahrhunder aus dem älteren Futhark und wurde vor allem im altenglischen und altfriesischen Sprachraum genutzt. Es wuchs von 24 erst auf 29, in späten Handschriften sogar auf 33 Runen an. Für fehlende moderne Buchstaben wurden Runen mit ähnlichem Wortlaut gewählt.",
  theme: "futhark",
};