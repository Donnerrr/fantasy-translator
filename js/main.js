



import { translateToElderFuthark} from "./futhark.js";

const origin = document.getElementById("inputText");
const output = document.getElementById("outputText");

origin.addEventListener("input", () => {
	output.textContent = translateToElderFuthark(origin.value)
});

