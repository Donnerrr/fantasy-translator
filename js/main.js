import { translateLanguage } from "./translator.js";
import { elderFuthark } from "./elderfuthark.js";

const inputText = document.getElementById("inputText");

const outputText = document.getElementById("outputText");

const runeDetails = document.getElementById("runeDetails");

const languageDescription = document.getElementById("languageDescription");

const languageTitle = document.getElementById("languageTitle");

function autoResizeTextarea(el) {
  el.style.height = "auto";

  el.style.height = `${el.scrollHeight}px`;
}

renderTitle(elderFuthark);
renderDescription(elderFuthark);

inputText.addEventListener("input", () => {
  autoResizeTextarea(inputText);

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

function renderTitle(langData) {
  languageTitle.textContent = langData.title || "";
}

function renderDescription(langData) {
  languageDescription.textContent = langData.description || "";
}
