import { languages } from "./languages.js";
import { translateLanguage } from "./translator.js";
import { createCarousel } from "./carousel.js";
import { exportTranslationAsPng, saveBlob } from "./exporter.js";

// ---------- HTML-Elemente ----------
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const runeDetails = document.getElementById("runeDetails");
const languageDescription = document.getElementById("languageDescription");
const exportOriginalBtn = document.getElementById("exportOriginalBtn");
const exportTattooBtn = document.getElementById("exportTattooBtn");
const variantCarouselEl = document.getElementById("variantCarousel");
const previewDialog = document.getElementById("previewDialog");
const previewImg = document.getElementById("previewImg");
const copyWarningEl = document.getElementById("copyWarning");
const openFontDialogLink = document.getElementById("openFontDialogLink");
const closeFontDialogBtn = document.getElementById("closeFontDialogBtn");
const fontDialog = document.getElementById("fontDialog");

// ---------- Zustand ----------
let language = languages[0]; // aktive Sprache, z. B. "Runenreihen"
let variant = language.variants[0]; // aktive Variante, z. B. "Älteres Futhark"
let pendingExport = null;
let previewUrl = null;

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
	if (copyWarningEl) copyWarningEl.hidden = !cfg.copyWarning;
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

	const cfg = getConfig();
	const { runeText, details } = translateLanguage(text, cfg);
	outputText.textContent = runeText;

	const list = document.createElement("ul");
	for (const item of details) {
		const li = document.createElement("li");
		const runeSpan = document.createElement("span");
		runeSpan.className = "runeChar";
		runeSpan.textContent = item.rune;
		runeSpan.style.fontFamily = cfg.fontFamily;
		li.append(
			`${item.char} → `,
			runeSpan,
			` (${item.name}, Laut: „${item.laut}“) – ${item.meaning}`
		);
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
		variantCarouselEl.hidden = language.variants.length <= 1;

		// Varianten der neuen Sprache ins untere Karussell laden.
		// Das löst dessen onSelect aus, und das ruft applyConfig() auf.
		variantCarousel.setItems(
			language.variants,
			lastVariantIndex.get(language.id) ?? 0
		);
	},
});

// ---------- Export ----------
async function exportAs(mode, suffix) {
	const cfg = getConfig();
	const result = await exportTranslationAsPng({
		text: outputText.textContent,
		subText: inputText.value,
		seriesTitle: cfg.title,
		mode,
		runeFontFamily: cfg.fontFamily,
		headerFontFamily: cfg.headerFontFamily,
		headerFontWeight: cfg.headerFontWeight,
		headerFontScale: cfg.headerFontScale,
		runeStyle: cfg.exportStyle,
		backgroundSrc: cfg.exportBackground,
		filename: `${cfg.title
			.toLowerCase()
			.replace(/\s+/g, "-")}-${suffix}.png`,
	});
	if (!result) return; // leerer Text

	pendingExport = result;
	previewUrl = URL.createObjectURL(result.blob);
	previewImg.src = previewUrl;
	previewDialog.showModal();
}

document.getElementById("previewSaveBtn").addEventListener("click", () => {
	if (pendingExport) saveBlob(pendingExport.blob, pendingExport.filename);
});

document
	.getElementById("previewCloseBtn")
	.addEventListener("click", () => previewDialog.close());

// Wird bei "Schließen" und bei Esc ausgelöst und räumt auf
previewDialog.addEventListener("close", () => {
	URL.revokeObjectURL(previewUrl);
	previewImg.removeAttribute("src");
	pendingExport = null;
});

exportOriginalBtn.addEventListener("click", () => exportAs("original", "bild"));
exportTattooBtn.addEventListener("click", () => exportAs("tattoo", "tattoo"));

// ---------- Eingabe ----------
inputText.addEventListener("input", () => {
	autoResizeTextarea(inputText);
	updateTranslation();
});

// ---------- Kopier Warnung -----
openFontDialogLink?.addEventListener("click", (e) => {
	e.preventDefault();
	fontDialog?.showModal();
});

closeFontDialogBtn?.addEventListener("click", () => fontDialog?.close());

// ---------- Schriften-Liste im Info-Dialog ----------
// ---------- Schriften-Liste im Info-Dialog ----------
const fontList = document.getElementById("fontList");

const FONT_LEGEND = [
	{ name: "BabelStone Runic", usage: "Runenreihen (Älteres/Jüngeres Futhark, Futhorc) & Export" },
	{ name: "BabelStone Moon Runes", usage: "Mittelerde – Mondrunen (Theme-Ausgabe)" },
	{ name: "Viking (Futhark)", usage: "Überschriften & Titel (Runenreihen)" },
	{ name: "Cinzel Decorative", usage: "Überschriften & Mittelerde-Themes (Tolkien, Elbisch, Mordor, Thebanisch)" },
	{ name: "Constructium", usage: "Mittelerde – Schwarze Sprache / Mordor-Theme" },
	{ name: "Noto Sans Ogham", usage: "Ogham-Ausgabe & Export" },
	{ name: "Uncial Antiqua", usage: "Überschriften & Titel (Ogham)" },
	{ name: "Witch of the Besht / Theban", usage: "Thebanisch-Ausgabe & Export" },
	{ name: "Daedra", usage: "Daedrisch-Ausgabe & Export" },
	{ name: "Metal Mania", usage: "Überschriften & Titel (Daedrisch)" },
	{ name: "Aurebesh", usage: "Aurebesh-Ausgabe & Export" },
	{ name: "Audiowide", usage: "Überschriften & Titel (Aurebesh)" },
];

function buildFontList() {
	if (!fontList) return;

	const items = FONT_LEGEND.map(({ name, usage }) => {
		const li = document.createElement("li");
		const strong = document.createElement("strong");
		strong.textContent = name;
		li.append(strong, ` – ${usage}`);
		return li;
	});

	fontList.replaceChildren(...items);
}

// ---------- Start ----------
buildFontList();
languageCarousel.setItems(languages);

// Hintergrundbilder aller Themes vorladen, damit der Wechsel sofort klappt
window.addEventListener("load", () => {
	const themeBackgrounds = ["./img/IMG_2890.webp", "./img/IMG_2986.webp"];
	themeBackgrounds.forEach((src) => {
		const img = new Image();
		img.src = src;
	});

	// Theme-Schriften im Hintergrund vorladen, damit nichts springt
	document.fonts.load('700 2rem "CinzelDecorative"');
});
