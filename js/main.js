


import { translateToElderFuthark } from "./futhark.js";



const inputText = document.getElementById("inputText");

const outputText = document.getElementById("outputText");

const runeDetails = document.getElementById("runeDetails");

const languageDescription = document.getElementById("languageDescription");

function autoResizeTextarea(el) {

    el.style.height = "auto";

    el.style.height = `${el.scrollHeight}px`;

}

inputText.addEventListener("input", () => {
    autoResizeTextarea(inputText);
    
    const text = inputText.value;

    if (!text.trim()) {
        outputText.textContent = "";
        runeDetails.replaceChildren();
        languageDescription.textContent = "";

        return;
    }

    const { runeText, details, description } = translateToElderFuthark(text);
    outputText.textContent = runeText;
    languageDescription.textContent = description;
    const list = document.createElement("ul");
        for (const item of details) {
        const li = document.createElement("li");

        li.textContent = `${item.char} → ${item.rune} (${item.name}, Laut: „${item.laut}“) – ${item.meaning}`;

        list.appendChild(li);
    }

    runeDetails.replaceChildren(list);
});
