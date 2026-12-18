/*
  Cirth im Erebor-Modus (Angerthas Erebor)

  Grundlage ist Tolkiens nummerierte Tabelle der Lautwerte (1 bis 58).
  Der Erebor-Modus baut auf dem Zwergen-Modus Moria auf (rechte Spalte der Tabelle)
  und ändert davon nur wenige Dinge:
    - z bekommt Nr. 43
    - x (ks) bekommt Nr. 17
    - ps und ts haben eigene Zeichen (Nr. 57 und 58)
    - j und zh nutzen wieder Nr. 14 und 16
    - g und gh nutzen Nr. 29 und 30 oder als Varianten Nr. 19 und 21

  Regel für die Zuordnung (wie bei Futhark und Futhorc):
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
const tsEntry = certh(
  58,
  "\uE0BF",
  "ts",
  "Erebor-Neuerung: eigenes Zeichen für ts (wird auch für das lautgleiche tz benutzt)."
);
const psEntry = certh(
  57,
  "\uE0BE",
  "ps",
  "Erebor-Neuerung: eigenes Zeichen für die Buchstabenfolge ps."
);

const cirthMap = {
  // --- Konsonanten (eigenes Zeichen vorhanden) ---
  p: certh(1, "\uE080", "p"),
  b: certh(2, "\uE081", "b"),
  f: fEntry,
  v: certh(4, "\uE083", "v"),
  w: certh(44, "\uE0AC", "w"),
  m: certh(6, "\uE085", "m"),
  t: certh(8, "\uE087", "t"),
  d: certh(9, "\uE088", "d"),
  r: certh(
    12,
    "\uE08B",
    "r",
    "Im Zwergen-Modus steht dieses Zeichen für r (im Elben-Modus für n)."
  ),
  j: certh(
    14,
    "\uE08D",
    "j",
    "Der Erebor-Modus nutzt dieses Zeichen wieder für j."
  ),
  y: certh(40, "\uE0A8", "y", "Eigenes Zeichen der Zwergen-Modi für y."),
  x: certh(
    17,
    "\uE090",
    "ks",
    "Erebor-Besonderheit: eigenes Zeichen für x (ks)."
  ),
  k: kEntry,
  g: certh(19, "\uE092", "g"),
  l: certh(31, "\uE09E", "l"),
  h: certh(
    34,
    "\uE0A1",
    "h",
    "Im Zwergen-Modus steht dieses Zeichen für h (im Elben-Modus für s)."
  ),
  s: certh(
    54,
    "\uE0B9",
    "s",
    "Im Zwergen-Modus steht dieses Zeichen für s (im Elben-Modus für h)."
  ),
  z: certh(
    43,
    "\uE0AB",
    "z",
    "Erebor-Besonderheit: eigenes Zeichen für z (kein Laut-Ersatz nötig)."
  ),
  n: certh(53, "\uE0B8", "n", "Eigenes Zeichen der Zwergen-Modi für n."),

  // --- Konsonanten (kein eigenes Zeichen → Laut-Ersatz) ---
  c: kEntry,
  q: kwEntry,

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
    rune: "\uE0B9\uE0B9",
    name: "Certh Nr. 54 + 54",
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
  ng: certh(37, "\uE0A4", "ng", "Eigenes Zeichen der Zwergen-Modi für ng."),
  ps: psEntry,
  ts: tsEntry,
  tz: tsEntry,
  ck: kEntry,
  qu: kwEntry,
  ph: fEntry,
};

export const cirth = {
  title: "Cirth (Erebor)",
  map: cirthMap,
  // Längere Kombinationen zuerst, jeder Eintrag muss auch in der map stehen!
  multiChars: ["sch", "ch", "ck", "qu", "th", "ps", "ts", "tz", "ng", "ph"],
  description:
    "Die Cirth sind eckige Runen aus Tolkiens Mittelerde, gemacht zum Einritzen in Stein und Metall. Der Erebor-Modus (Angerthas Erebor) wurde von den Zwergen für die Sprachen der Menschen benutzt. Gibt es ein eigenes Zeichen für einen Buchstaben oder eine Buchstabenfolge (wie z, x, ps oder ts), wird dieses direkt verwendet; nur fehlende Zeichen werden nach Laut ersetzt: c und ck wie k, ph wie f, q und qu als kw, tz als ts und ä als a und e.",
  fontFamily: '"Constructium", sans-serif',
  exportStyle: "engraved",
  copyWarning: true,

};