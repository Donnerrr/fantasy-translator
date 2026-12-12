import { translateLanguage } from "./translator.js";
import { elderFuthark } from "./elderfuthark.js";
import { youngerFuthark } from "./youngerFuthark.js";

const inputText = document.getElementById("inputText");

const outputText = document.getElementById("outputText");

const runeDetails = document.getElementById("runeDetails");

const languageDescription = document.getElementById("languageDescription");

const languageTitle = document.getElementById("languageTitle");

const elderButton = document.getElementById("elderFutharkBtn");

const youngerButton = document.getElementById("youngerFutharkBtn");

function autoResizeTextarea(el) {
  el.style.height = "auto";

  el.style.height = `${el.scrollHeight}px`;
}

renderTitle(elderFuthark);
renderDescription(elderFuthark);

elderButton.addEventListener("click", () => {
  switchLanguage(elderFuthark);
});

youngerButton.addEventListener("click", () => {
  switchLanguage(youngerFuthark);
});

inputText.addEventListener("input", () => {
  autoResizeTextarea(inputText);
  updateTranslation();

  const text = inputText.value;

  if (!text.trim()) {
    outputText.textContent = "";

    runeDetails.replaceChildren();

    return;
  }

  const { runeText, details } = translateLanguage(text, elderFuthark);

  outputText.textContent = runeText;

  renderDescription(elderFuthark);

  const list = document.createElement("ul");

  for (const item of details) {
    const li = document.createElement("li");

    li.textContent = `${item.char} → ${item.rune} (${item.name}, Laut: „${item.laut}“) – ${item.meaning}`;

    list.appendChild(li);
  }

  runeDetails.replaceChildren(list);
});

setLanguage(elderFuthark);

function renderTitle(langData) {
  languageTitle.textContent = langData.title || "";
}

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
    li.textContent = `${item.char} -> ${item.rune} (${item.name}, Laut: „${item.laut}“) – ${item.meaning}`;
    list.appendChild(li);
  }
  runeDetails.replaceChildren(list);
}

function setLanguage(langData) {
  currentLanguage = langData;
  renderTitle(currentLanguage);
  renderDescription(currentLanguage);
  updateTranslation();
}
