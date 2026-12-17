export function translateLanguage(input, languageData) {
     if (typeof languageData.customTranslate === "function") {
  return languageData.customTranslate(input);
}
  const normalizedInput = languageData.caseSensitive ? input : input.toLowerCase();
  const map = languageData.map ?? {}; // map: null = Text bleibt, nur die Schrift wechselt
  const multiChars = languageData.multiChars || [];

  let result = "";
  const details = [];
  const seenChars = new Set();

  function addDetail(char, entry) {
    if (!seenChars.has(char)) {
      seenChars.add(char);
      details.push({ char, ...entry });
    }
  }

  for (let i = 0; i < normalizedInput.length; i++) {
    let foundMultiChar = false;

    for (const multiChar of multiChars) {
      if (normalizedInput.startsWith(multiChar, i)) {
        const entry = map[multiChar];
        result += entry.rune;
        addDetail(multiChar, entry);
        foundMultiChar = true;
        i += multiChar.length - 1;
        break;
      }
    }

    if (foundMultiChar) {
      continue;
    }

    const singleChar = normalizedInput[i];
    if (map[singleChar]) {
      const entry = map[singleChar];
      result += entry.rune;
      addDetail(singleChar, entry);
    } else {
      result += singleChar; // If character is not in the map, keep it as is
    }
  }

  return {
    runeText: result,
    details,
    description: languageData.description || "",
  };
}
