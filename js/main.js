


import { translateToElderFuthark } from "./futhark.js";



const inputText = document.getElementById("inputText");

const outputText = document.getElementById("outputText");

const runeDetails = document.getElementById("runeDetails");

const languageDescription = document.getElementById("languageDescription");



inputText.addEventListener("input", () => {
    adjustInputFontSize(inputText);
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


function adjustInputFontSize(textarea) {

    const maxFont = 48; // Startgröße (3rem)

    const minFont = 16; // Kleinste Größe für lange Sätze



    textarea.style.fontSize = `${maxFont}px`;



    let size = maxFont;

    while (

        (textarea.scrollHeight > textarea.clientHeight || textarea.scrollWidth > textarea.clientWidth) &&

        size > minFont

    ) {

        size -= 2;

        textarea.style.fontSize = `${size}px`;

    }



    // Falls jemand einen extrem langen Absatz reinkopiert, ab minFont wieder Scrollen erlauben

    textarea.style.overflowY = size <= minFont ? "auto" : "hidden";

}