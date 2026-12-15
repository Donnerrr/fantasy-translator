import { languages } from "./languages.js";
import { translateLanguage } from "./translator.js";
import { exportTranslationAsPng } from "./exporter.js";
import { createCarousel } from "./carousel.js";

// ---------- HTML-Elemente ----------
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const runeDetails = document.getElementById("runeDetails");
const languageDescription = document.getElementById("languageDescription");
const exportOriginalBtn = document.getElementById("exportOriginalBtn");
const exportTattooBtn = document.getElementById("exportTattooBtn");
const variantCarouselEl = document.getElementById("variantCarousel");

// ---------- Zustand ----------
let language = languages[0]; // aktive Sprache, z. B. "Runenreihen"
let variant = language.variants[0]; // aktive Variante, z. B. "Älteres Futhark"

// Merkt sich pro Sprache die zuletzt gewählte Variante.
// Beispiel: Du stellst Jüngeres Futhark ein, wechselst zu einer anderen Sprache
// und kommst zurück -> es ist wieder "Jüngeres Futhark" aktiv.
const lastVariantIndex = new Map();

// Fasst Sprach-Defaults und Variante zu EINER Konfiguration zusammen.
// Bei gleichen Schlüsseln gewinnt die Variante (sie steht weiter hinten).
function getConfig() {
  return { ...language.defaults, ...variant };
}

// ---------- Anzeige aktualisieren ----------
function autoResizeTextarea(el) {
  el.style.height = "auto";
  el.style.height = `${el.scrollHeight}px`;
}

// Wendet die aktuelle Konfiguration auf die Seite an:
// Theme (Farben/Hintergrund), Schrift der Ausgabe und Beschreibung.
function applyConfig() {
  const cfg = getConfig();

  document.body.dataset.theme = cfg.theme || "futhark";
  outputText.style.fontFamily = cfg.fontFamily;
  languageDescription.textContent = cfg.description || "";

  updateTranslation();
}

// Übersetzt den eingegebenen Text und zeigt Ergebnis + Detail-Liste.
function updateTranslation() {
  const text = inputText.value;

  if (!text.trim()) {
    outputText.textContent = "";
    runeDetails.replaceChildren();
    return;
  }

  const { runeText, details } = translateLanguage(text, getConfig());
  outputText.textContent = runeText;

  const list = document.createElement("ul");
  for (const item of details) {
    const li = document.createElement("li");
    li.textContent = `${item.char} → ${item.rune} (${item.name}, Laut: „${item.laut}“) – ${item.meaning}`;
    list.appendChild(li);
  }
  runeDetails.replaceChildren(list);
}

// ---------- Karussells ----------
// Unteres Karussell: Varianten der aktiven Sprache.
// Wird zuerst angelegt, weil das obere Karussell es benutzt.
const variantCarousel = createCarousel({
  track: document.getElementById("variantTrack"),
  prevBtn: document.getElementById("prevVariantBtn"),
  nextBtn: document.getElementById("nextVariantBtn"),
  onSelect: (selectedVariant, index) => {
    variant = selectedVariant;
    lastVariantIndex.set(language.id, index);
    applyConfig();
  },
});

// Oberes Karussell: Sprachen.
const languageCarousel = createCarousel({
  track: document.getElementById("languageTrack"),
  prevBtn: document.getElementById("prevLangBtn"),
  nextBtn: document.getElementById("nextLangBtn"),
  onSelect: (selectedLanguage) => {
    language = selectedLanguage;

    // Untere Reihe nur zeigen, wenn es wirklich etwas zu wählen gibt.
    variantCarouselEl.hidden = language.variants.length < 1;

    // Varianten der neuen Sprache ins untere Karussell laden.
    // Das löst dessen onSelect aus, und das ruft applyConfig() auf.
    variantCarousel.setItems(
      language.variants,
      lastVariantIndex.get(language.id) ?? 0
    );
  },
});

// ---------- Export ----------
function exportAs(mode, suffix) {
  const cfg = getConfig();
  

  exportTranslationAsPng({
    text: outputText.textContent,
    subText: inputText.value,
    seriesTitle: cfg.title,
    mode,
    runeFontFamily: cfg.fontFamily,
    headerFontFamily: cfg.headerFontFamily,
    runeStyle: cfg.exportStyle,
    backgroundSrc: cfg.exportBackground,
    filename: `${cfg.title.toLowerCase().replace(/\s+/g, "-")}-${suffix}.png`,
  });
}

exportOriginalBtn.addEventListener("click", () => exportAs("original", "bild"));
exportTattooBtn.addEventListener("click", () => exportAs("tattoo", "tattoo"));

// ---------- Eingabe ----------
inputText.addEventListener("input", () => {
  autoResizeTextarea(inputText);
  updateTranslation();
});

// ---------- Start ----------
languageCarousel.setItems(languages);
