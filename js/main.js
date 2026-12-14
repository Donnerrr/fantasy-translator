import { translateLanguage } from "./translator.js";
import { elderFuthark } from "./elderfuthark.js";
import { youngerFuthark } from "./youngerFuthark.js";
import { exportTranslationAsPng } from "./exporter.js";

window.addEventListener("error", (e) => {
  alert(`JS-Fehler: ${e.message} (${e.filename}:${e.lineno})`);
});

window.addEventListener("unhandledrejection", (e) => {
  alert(`Promise-Fehler: ${e.reason?.message || e.reason}`);
});

const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const runeDetails = document.getElementById("runeDetails");
const languageDescription = document.getElementById("languageDescription");
const bodyTheme = document.body;
const exportOriginalBtn = document.getElementById("exportOriginalBtn");
const exportTattooBtn = document.getElementById("exportTattooBtn");

const carouselTrack = document.getElementById("runeCarouselTrack");
const prevRuneBtn = document.getElementById("prevRuneBtn");
const nextRuneBtn = document.getElementById("nextRuneBtn");

const runeSeries = [elderFuthark, youngerFuthark];
let currentLanguage = runeSeries[0];
let activeIndex = 0;
let touchStartX = 0;

function autoResizeTextarea(el) {
  el.style.height = "auto";
  el.style.height = `${el.scrollHeight}px`;
}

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

function renderCarousel() {
  carouselTrack.replaceChildren();
  const total = runeSeries.length;

  runeSeries.forEach((lang, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "carousel-item";
    btn.textContent = lang.title;

    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;

    btn.dataset.offset = String(diff);
    btn.setAttribute("aria-pressed", String(index === activeIndex));

    btn.addEventListener("click", () => {
      selectSeries(index);
    });

    carouselTrack.appendChild(btn);
  });
}

function selectSeries(index) {
  const total = runeSeries.length;
  activeIndex = ((index % total) + total) % total;
  setLanguage(runeSeries[activeIndex]);
  renderCarousel();
}

prevRuneBtn.addEventListener("click", () => selectSeries(activeIndex - 1));
nextRuneBtn.addEventListener("click", () => selectSeries(activeIndex + 1));

carouselTrack.addEventListener(
  "touchstart",
  (e) => {
    touchStartX = e.changedTouches[0].clientX;
  },
  { passive: true }
);

carouselTrack.addEventListener(
  "touchend",
  (e) => {
    const deltaX = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(deltaX) > 35) {
      if (deltaX < 0) selectSeries(activeIndex + 1);
      else selectSeries(activeIndex - 1);
    }
  },
  { passive: true }
);

function setLanguage(langData) {
  currentLanguage = langData;
  renderDescription(currentLanguage);
  renderTheme(currentLanguage);
  updateTranslation();
}

selectSeries(0);