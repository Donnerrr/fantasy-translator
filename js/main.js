import { translateLanguage } from "./translator.js";
import { elderFuthark } from "./elderfuthark.js";
import { youngerFuthark } from "./youngerFuthark.js";
import { exportTranslationAsPng } from "./exporter.js";

const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const runeDetails = document.getElementById("runeDetails");
const languageDescription = document.getElementById("languageDescription");
const elderButton = document.getElementById("elderFutharkBtn");
const youngerButton = document.getElementById("youngerFutharkBtn");
const bodyTheme = document.body;
const exportOriginalBtn = document.getElementById("exportOriginalBtn");
const exportTattooBtn = document.getElementById("exportTattooBtn");

let currentLanguage = elderFuthark;

function autoResizeTextarea(el) {
  el.style.height = "auto";
  el.style.height = `${el.scrollHeight}px`;
}

elderButton.addEventListener("click", () => {
  setLanguage(elderFuthark);
});

youngerButton.addEventListener("click", () => {
  setLanguage(youngerFuthark);
});

exportOriginalBtn.addEventListener("click", () => {
  exportTranslationAsPng({
    text: outputText.textContent,
    seriesTitle: currentLanguage.title,
    mode: "original",
    filename: `${currentLanguage.title.toLowerCase().replace(/\s+/g, "-")}-bild.png`,
  });
});

exportTattooBtn.addEventListener("click", () => {
  exportTranslationAsPng({
    text: outputText.textContent,
    seriesTitle: currentLanguage.title,
    mode: "tattoo",
    filename: `${currentLanguage.title.toLowerCase().replace(/\s+/g, "-")}-tattoo.png`,
  });
});



inputText.addEventListener("input", () => {
  autoResizeTextarea(inputText);
  updateTranslation();
});

function renderDescription(langData) {
  languageDescription.textContent = langData.description || "";
}

function updateTranslation() {
  const text = inputText.value;

  if (!text.trim()) {
    outputText.textContent = "";
    runeDetails.replaceChildren();
    renderDescription(currentLanguage);
    return;
  }

  const { runeText, details } = translateLanguage(text, currentLanguage);
  outputText.textContent = runeText;
  renderDescription(currentLanguage);

  const list = document.createElement("ul");
  for (const item of details) {
    const li = document.createElement("li");
    li.textContent = `${item.char} → ${item.rune} (${item.name}, Laut: „${item.laut}“) – ${item.meaning}`;
    list.appendChild(li);
  }
  runeDetails.replaceChildren(list);
}

function renderTheme(langData) {
  const theme = langData.theme || "futhark";
  bodyTheme.dataset.theme = theme;
}

function setLanguage(langData) {
  currentLanguage = langData;
  renderDescription(currentLanguage);
  renderTheme(currentLanguage);
  updateTranslation();
  elderButton.classList.toggle("is-active", langData === elderFuthark);
  youngerButton.classList.toggle("is-active", langData === youngerFuthark);
}

setLanguage(elderFuthark);
