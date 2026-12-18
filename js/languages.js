import { elderFuthark } from "./elderfuthark.js";
import { youngerFuthark } from "./youngerFuthark.js";
import { futhorc } from "./futhorc.js";
import { mondrunen } from "./mondrunen.js";
import { cirth } from "./cirth-erebor.js";
import { cirthDaeron } from "./cirth-daeron.js";
import { tengwarBeleriand } from "./tengwarBeleriand.js";
import { tengwarQuenya } from "./tengwar-quenya.js";
import { tengwarSindarin } from "./tengwar-sindarin.js";
import { tengwarBlackSpeech } from "./tengwar-black-speech.js";
import { ogham } from "./ogham.js";
import { thebanisch } from "./thebanisch.js";
import { daedrisch } from "./daedrisch.js";
import { aurebesh } from "./aurebesh.js";


/*
  Jede Sprache hat:
  - id:        interner Name (wird z. B. zum Merken der gewählten Variante genutzt)
  - title:     Text im oberen Karussell (die "Überschrift")
  - defaults:  Einstellungen, die für ALLE Varianten dieser Sprache gelten
  - variants:  Liste der Varianten (unteres Karussell)

  Eine Variante kann jeden Wert aus "defaults" überschreiben.
  Beispiel: Mondrunen könnten ein eigenes fontFamily oder exportBackground haben.

  Mögliche Felder (in defaults oder in der Variante):
  - theme:            Wert für <body data-theme="..."> (siehe CSS)
  - fontFamily:       Schrift für die Ausgabe UND den PNG-Export
  - headerFontFamily: Schrift für den Titel im PNG-Export
  - exportBackground: Hintergrundbild für den PNG-Export
  - description:      Text unter den Buttons
  - map / multiChars: Zuordnung Buchstabe -> Zeichen (map: null = Text bleibt, nur die Schrift wechselt)
  - caseSensitive:    true = Groß-/Kleinschreibung bleibt erhalten (z. B. für Klingonisch)
*/
export const languages = [
  {
    id: "runes",
    title: "Runenreihen",
    defaults: {
      theme: "futhark",
      fontFamily: '"BabelStoneRunic", sans-serif',
      headerFontFamily: '"Futhark", sans-serif',
      exportBackground: "./img/stone-bg.webp",
    },
    variants: [elderFuthark, youngerFuthark, futhorc],
  },

//Herr der Ringe /Mittelerde
  {
	id: "tolkien",
	title: "Mittelerde",
	defaults: {
      theme: "tolkien",
      fontFamily: '"CinzelDecorative", sans-serif',
      headerFontFamily: '"CinzelDecorative", sans-serif',
      exportBackground: "./img/stone-bg.webp",
    },
    variants: [mondrunen, cirth, cirthDaeron, tengwarBeleriand, tengwarQuenya, tengwarSindarin, tengwarBlackSpeech],
  },

  {
    id: "ogham",
    title: "Ogham",
    defaults: {
      theme: "ogham",
      fontFamily: '"NotoSansOgham", sans-serif',
      headerFontFamily: '"Uncial", serif',
      exportStyle: "engraved",
      exportBackground: "./img/ogham-export-bg.webp",
    },
    variants: [ogham],
  },

  {
    id: "theban",
    title: "Thebanisch",
    defaults: {
      theme: "theban",
      fontFamily: '"Theban", sans-serif',
      headerFontFamily: '"CinzelDecorative", serif',
      exportStyle: "thebanGlow",
      exportBackground: "./img/theban-export-bg.webp",
    },
    variants: [thebanisch],
  },

  {
    id: "daedric",
    title: "Daedrisch",
    defaults: {
      theme: "daedric",
      fontFamily: '"Daedra", sans-serif',
      headerFontFamily: '"MetalMania", serif',
      exportStyle: "daedricGlow",
      exportBackground: "./img/daedrisch-export-bg.webp",
    },
    variants: [daedrisch],
  },

  {
    id: "aurebesh",
    title: "Aurebesh",
    defaults: {
      theme: "aurebesh",
      fontFamily: '"Aurebesh", sans-serif',
      headerFontFamily: '"Audiowide", sans-serif',
      exportStyle: "glow",
      exportBackground: "./img/aurebesh-export-bg.webp",
    },
    // Nur eine Variante -> das untere Karussell wird automatisch ausgeblendet
    variants: [aurebesh],
  },
];
