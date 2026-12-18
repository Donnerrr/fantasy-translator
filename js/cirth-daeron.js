/*
  Cirth im Daeron-Modus (Angerthas Daeron – Elben-Modus)

  Grundlage ist Tolkiens nummerierte Tabelle der Lautwerte (1 bis 58),
  hier nach der älteren, von den Elben in Doriath verwendeten Spalte.

  Regel für die Zuordnung (wie bei Futhark, Futhorc und Cirth Erebor):
    Gibt es ein eigenes Zeichen für den Buchstaben bzw. die Buchstabenfolge, wird es benutzt.
    Nur wenn es keins gibt, wird nach Laut ersetzt (z. B. c wie k, tz wie ts).

  Die Zeichen liegen im Unicode-Privatbereich der Schrift Constructium.
  Darum stehen sie als Escape-Code im Text, z. B. "\uE080" für Nr. 1 (p).
*/

function certh(
  nr,
  rune,
  laut,
  meaning = "Reines Lautzeichen, ohne überlieferte Bedeutung."
) {
  return { rune, name: `Certh Nr. ${nr}`, laut, meaning };
}

// Einträge, die für mehrere Buchstaben / Kombinationen gebraucht werden
const kEntry = certh(
  18,
  "\uE091",
  "k",
  "Reines Lautzeichen. Für c, ck und k wird dasselbe Zeichen benutzt."
);
const fEntry = certh(
  3,
  "\uE082",
  "f",
  "Reines Lautzeichen. Für f und ph wird dasselbe Zeichen benutzt."
);
const kwEntry = certh(
  23,
  "\uE096",
  "kw",
  "Zeichen für kw. Für q und qu wird dasselbe Zeichen benutzt."
);
const sEntry = certh(
  34,
  "\uE0A1",
  "s",
  "Im Elben-Modus steht dieses Zeichen für s (im Zwergen-Modus für h)."
);
const tsEntry = {
  rune: "\uE087\uE0A1",
  name: "Certh Nr. 8 + 34",
  laut: "ts",
  meaning: "Kein eigenes Zeichen im Daeron-Modus: t und s werden kombiniert.",
};
const psEntry = {
  rune: "\uE080\uE0A1",
  name: "Certh Nr. 1 + 34",
  laut: "ps",
  meaning: "Kein eigenes Zeichen im Daeron-Modus: p und s werden kombiniert.",
};

const cirthDaeronMap = {
  // --- Konsonanten (eigenes Zeichen vorhanden) ---
  p: certh(1, "\uE080", "p"),
  b: certh(2, "\uE081", "b"),
  f: fEntry,
  v: certh(4, "\uE083", "v"),
  w: certh(44, "\uE0AC", "w"),
  m: certh(6, "\uE085", "m"),
  t: certh(8, "\uE087", "t"),
  d: certh(9, "\uE088", "d"),
  n: certh(
    12,
    "\uE08B",
    "n",
    "Im Elben-Modus steht dieses Zeichen für n (im Zwergen-Modus für r)."
  ),
  r: certh(
    13,
    "\uE08C",
    "r",
    "Im Elben-Modus steht dieses Zeichen für r."
  ),
  j: certh(14, "\uE08D", "j"),
  k: kEntry,
  g: certh(19, "\uE092", "g"),
  l: certh(31, "\uE09E", "l"),
  s: sEntry,
  h: certh(
    54,
    "\uE0B9",
    "h",
    "Im Elben-Modus steht dieses Zeichen für h (im Zwergen-Modus für s)."
  ),
  z: certh(
    43,
    "\uE0AB",
    "z",
    "Reines Lautzeichen für z."
  ),

  // --- Konsonanten (kein eigenes Zeichen → Laut-Ersatz / Kombination) ---
  c: kEntry,
  q: kwEntry,
  y: certh(
    39,
    "\uE0A7",
    "i",
    "Kein eigenes Zeichen im Daeron-Modus: wird über den Laut i abgebildet."
  ),
  x: {
    rune: "\uE091\uE0A1",
    name: "Certh Nr. 18 + 34",
    laut: "ks",
    meaning: "Kein eigenes Zeichen im Daeron-Modus: k und s werden kombiniert.",
  },

  // --- Vokale & Umlaute (eigenes Zeichen vorhanden) ---
  i: certh(39, "\uE0A7", "i"),
  u: certh(42, "\uE0AA", "u"),
  e: certh(46, "\uE0AF", "e"),
  a: certh(48, "\uE0B1", "a"),
  o: certh(50, "\uE0B3", "o"),
  ö: certh(52, "\uE0B6", "ö"),
  ü: certh(45, "\uE0AD", "ü"),

  // --- Umlaut & ß (kein eigenes Zeichen → kombiniert) ---
  ä: {
    rune: "\uE0B1\uE0AF",
    name: "Certh Nr. 48 + 46",
    laut: "ae",
    meaning: "Kein eigenes Zeichen: a und e werden kombiniert.",
  },
  ß: {
    rune: "\uE0A1\uE0A1",
    name: "Certh Nr. 34 + 34",
    laut: "ss",
    meaning: "Kein eigenes Zeichen: das Zeichen für s wird doppelt gesetzt.",
  },

  // --- Mehrzeichen-Kombinationen (siehe multiChars unten) ---
  sch: certh(15, "\uE08E", "sch", "Das Zeichen sh steht für den Zischlaut sch."),
  ch: certh(
    20,
    "\uE093",
    "ch",
    "Das Zeichen kh steht für den Ach-Laut und wird für das deutsche ch benutzt."
  ),
  th: certh(10, "\uE089", "th"),
  ng: certh(36, "\uE0A3", "ng", "Elben-Modus-Zeichen für ng."),
  ps: psEntry,
  ts: tsEntry,
  tz: tsEntry,
  ck: kEntry,
  qu: kwEntry,
  ph: fEntry,
};

export const cirthDaeron = {
  title: "Cirth (Daeron)",
  map: cirthDaeronMap,
  // Längere Kombinationen zuerst, jeder Eintrag muss auch in der map stehen!
  multiChars: ["sch", "ch", "ck", "qu", "th", "ps", "ts", "tz", "ng", "ph"],
  description:
    "Angerthas Daeron ist die ältere, elben-typische Anordnung der Cirth aus Mittelerde (erfunden von Daeron in Doriath). Sie unterscheidet sich in einigen Zeichen deutlich vom Zwergen-Modus (z. B. bei n, r, s, h und ng). Fehlende Zeichen werden nach Laut ersetzt oder kombiniert: c und ck wie k, ph wie f, q und qu als kw, x als ks, ps als p+s, ts/tz als t+s und ä als a+e.",
  fontFamily: '"Constructium", sans-serif',
  exportStyle: "engraved",
  copyWarning: true,

};