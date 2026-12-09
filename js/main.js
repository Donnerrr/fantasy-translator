window.addEventListener("error", e => { document.getElementById("outputText").textContent = "ERR: " + e.message; }); und window.addEventListener("unhandledrejection", e => { document.getElementById("outputText").textContent = "PROMISE: " + e.reason; });



import { translateToElderFuthark} from "./futhark.js";

const origin = document.getElementById("inputText");
const output = document.getElementById("outputText");

origin.addEventListener("input", () => {
	output.textContent = translateToElderFuthark(origin.value)
});

