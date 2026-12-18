/*
  Tengwar im Beleriand-Modus (Vollmodus / Mode of Beleriand)

  Dieser Modus wurde von den Elben in Beleriand verwendet und ist unter anderem
  von der Inschrift auf dem Westtor von Moria bekannt.
  Im Gegensatz zum Tehtar-Modus sind Vokale hier eigenständige Buchstaben
  (Vollzeichen) und keine Diakritika über Konsonanten. Dadurch passt der Modus
  perfekt zur bestehenden 1:1-Übersetzungs- und Export-Logik.

  Die Zeichen liegen im Unicode-Privatbereich (CSUR) der Schrift Constructium
  (U+E000 bis U+E03D).
*/

function tengwa(
  name,
  rune,
  laut,
  meaning = "Elbisches Lautzeichen (Tengwa)."
) {
  return { rune, name, laut, meaning };
}

// Einträge, die für mehrere Buchstaben / Kombinationen genutzt werden
const kEntry = tengwa(
  "Calma",
  "\uE002",
  "k",
  "Steht für k, c (hart) und ck."
);
const fEntry = tengwa(
  "Formen",
  "\uE009",
  "f",
  "Steht für f und ph."
);
const kwEntry = tengwa(
  "Quesse",
  "\uE003",
  "kw",
  "Steht für q und qu."
);
const sEntry = tengwa(
  "Silme",
  "\uE024",
  "s",
  "Das geschwungene s-Zeichen."
);
const tsEntry = {
  rune: "\uE000\uE024",
  name: "Tinco + Silme",
  laut: "ts",
  meaning: "Kombination für ts, tz und z.",
};

const tengwarMap = {
  // --- Konsonanten ---
  t: tengwa("Tinco", "\uE000", "t"),
  p: tengwa("Parma", "\uE001", "p"),
  k: kEntry,
  c: kEntry,
  q: kwEntry,
  d: tengwa("Ando", "\uE004", "d"),
  b: tengwa("Umbar", "\uE005", "b"),
  g: tengwa("Anga", "\uE006", "g"),
  f: fEntry,
  v: tengwa("Ampa", "\uE00D", "v"),
  w: tengwa("Vilya", "\uE017", "w"),
  m: tengwa("Malta", "\uE011", "m"),
  n: tengwa("Númen", "\uE010", "n"),
  r: tengwa(
    "Rómen",
    "\uE020",
    "r",
    "Das gerollte r (im Beleriand-Modus Standard für r)."
  ),
  l: tengwa("Lambe", "\uE022", "l"),
  s: sEntry,
  h: tengwa("Hyarmen", "\uE028", "h"),
  j: tengwa(
    "Anna",
    "\uE016",
    "j",
    "Wird im Beleriand-Modus für j bzw. konsonantisches i verwendet."
  ),
  x: {
    rune: "\uE002\uE024",
    name: "Calma + Silme",
    laut: "ks",
    meaning: "Kein eigenes Einzelzeichen: k und s werden kombiniert.",
  },
  z: tsEntry,

  // --- Vokale (Vollzeichen im Beleriand-Modus) ---
  a: tengwa(
    "Óre",
    "\uE014",
    "a",
    "Im Beleriand-Modus wird das kleine Óre als Vokalzeichen für a verwendet."
  ),
  e: tengwa(
    "Yanta",
    "\uE02A",
    "e",
    "Im Beleriand-Modus steht Yanta für den Vokal e."
  ),
  i: tengwa(
    "Kurzer Träger",
    "\uE02E",
    "i",
    "Der kurze Träger (Telco) ohne Punkt steht im Beleriand-Modus für i."
  ),
  o: tengwa(
    "Anna",
    "\uE016",
    "o",
    "Wird im Beleriand-Modus auch als Vokalzeichen für o verwendet."
  ),
  u: tengwa(
    "Úre",
    "\uE02B",
    "u",
    "Der offene Bogen Úre steht für den Vokal u."
  ),
  y: tengwa(
    "Silme (Variant)",
    "\uE025",
    "ü/y",
    "Wird im Beleriand-Modus für den y/ü-Laut genutzt."
  ),

  // --- Umlaute & ß ---
  ä: {
    rune: "\uE014\uE02A",
    name: "Óre + Yanta",
    laut: "ae",
    meaning: "Kein eigenes Zeichen: a und e werden kombiniert.",
  },
  ö: {
    rune: "\uE016\uE02A",
    name: "Anna + Yanta",
    laut: "oe",
    meaning: "Kein eigenes Zeichen: o und e werden kombiniert.",
  },
  ü: {
    rune: "\uE02B\uE02A",
    name: "Úre + Yanta",
    laut: "ue",
    meaning: "Kein eigenes Zeichen: u und e werden kombiniert.",
  },
  ß: {
    rune: "\uE024\uE024",
    name: "Silme + Silme",
    laut: "ss",
    meaning: "Kein eigenes Zeichen: das Zeichen für s wird verdoppelt.",
  },

  // --- Mehrzeichen-Kombinationen (siehe multiChars unten) ---
  th: tengwa("Thúle", "\uE008", "th", "Stimmloser th-Laut."),
  dh: tengwa("Anto", "\uE00C", "dh", "Stimmhafter th-Laut."),
  ch: tengwa("Harma", "\uE00A", "ch", "Der deutsche Ach-/Ich-Laut."),
  sch: tengwa("Aare", "\uE026", "sch", "Zischlaut sch."),
  ng: tengwa("Nwalme", "\uE013", "ng", "Das Zeichen für den ng-Laut."),
  ph: fEntry,
  ck: kEntry,
  qu: kwEntry,
  ts: tsEntry,
  tz: tsEntry,
  mh: tengwa("MH", "\uE03A", "mh", "Spezielles Zeichen für mh (v-artig)."),
  hw: tengwa("Hwesta Sindarinwa", "\uE029", "hw", "Behauchtes w (hw)."),
};

export const tengwarBeleriand = {
  title: "Beleriand",
  map: tengwarMap,
  // Längere Kombinationen zuerst, jeder Eintrag muss auch in der map stehen!
  multiChars: ["sch", "ch", "ck", "qu", "th", "dh", "ng", "ph", "ts", "tz", "mh", "hw"],
  description:
    "Die Tengwar sind Feanors geschwungene Elbenschrift aus Mittelerde. Der hier verwendete Beleriand-Modus (bekannt vom Westtor Morias) nutzt für Vokale eigenständige Buchstaben statt übergesetzter Zeichen. Fehlende Laute werden kombiniert: ä als a+e, ö als o+e, ü als u+e, x als k+s, z/tz als t+s, c/ck wie k, ph wie f und q/qu als kw.",
  fontFamily: '"Constructium", sans-serif',
  theme: "elvish",
  exportStyle: "elvishGlow",
  copyWarning: true,

};