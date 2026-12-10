



import { translateToElderFuthark} from "./futhark.js";

const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const runeDetails = document.getElementById("RuneDescription");
const languageDescription = document.getElementById("LanguageDescription");

origin.addEventListener("input", () => {
	const text = inputText.value;

	if(!text.trim()){
		outputText.textContent = "";
		runeDetails.innerHTML = "";
		languageDescription.textContent = "";
		return;
	}

	const {runeText, details, description} = translateToElderFuthark(text);
});

