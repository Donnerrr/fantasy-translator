# ᚱᚢᚾᛖᚾ Fantasy Translator (v1.0)

Ein interaktiver Web-Translator für historische Runenreihen, okkulte Alphabete und fantastische Schriftsysteme – komplett ohne Frameworks mit Vanilla JavaScript, CSS Custom Properties und HTML5 Canvas umgesetzt.

🌐 **Live-Demo:** [fantasy-translator.pottanker.de](https://fantasy-translator.pottanker.de)

---

## ✨ Features

* **Echtzeit-Übersetzung & Laut-Mapping:** Unterstützt Einzelzeichen sowie mehrbuchstabige Lautkombinationen (z. B. `th`, `ng`, `ei`).
* **Zeichen-für-Zeichen-Aufschlüsselung:** Zeigt unter der Ausgabe jedes verwendete Zeichen mit Originalname, Lautwert und Bedeutung an.
* **Dynamische Themes & Typografie:** Beim Wechsel zwischen Kategorien passen sich Farbpalette, Hintergrundbild und Überschriften-Schriftart automatisch an (`data-theme`).
* **Touch-freundliches Karussell:** Zweistufige Auswahl (Kategorie & Schriftvariante) mit Wischgesten-Unterstützung für Mobilgeräte.
* **PNG- & Tattoo-Export:** Generiert direkt im Browser hochauflösende Grafiken über die Canvas-API – wahlweise als atmosphärisch gravierte/leuchtende Stein-Ansicht oder als cleane Schwarz-Weiß-Vorlage für Tattoos.

---

## 📜 Unterstützte Schriftsysteme

### Runenreihen
* **Älteres Futhark** – Die älteste bekannte germanische Runenreihe (24 Zeichen).
* **Jüngeres Futhark** – Die skandinavische Runenreihe der Wikingerzeit (16 Zeichen).
* **Angelsächsisches Futhorc** – Die erweiterte altenglische Runenreihe.

### Mittelerde (Tolkien)
* **Mondrunen** – Bekannt aus *Der Hobbit* (Thrórs Karte), basierend auf dem angelsächsischen Futhorc mit eigenem Ithildin-Leucht-Theme.
* **Cirth (Erebor)** – Die Angerthas-Erebor-Variante der Zwergenrunen.
* **Cirth (Daeron)** – Die ursprüngliche Runenschrift von Daeron.
* **Tengwar – Sindarin** – Die Elbenschrift im Sindarin-Modus.
* **Tengwar – Quenya** – Die Elbenschrift im klassischen Quenya-Modus.
* **Tengwar – Schwarze Sprache** – Die Schrift für die Sprache Mordors.
* **Tengwar – Beleriand** – Der Beleriand-Modus der Tengwar.

### Historische & Okkulte Schriften
* **Ogham** – Das frühmittelalterliche irische Alphabet aus Kerben und Linien.
* **Thebanisch** – Das traditionelle, auch als „Hexenalphabet“ bekannte Schriftsystem.

### Sci-Fi & Gaming
* **Aurebesh** – Das Schriftsystem aus dem *Star Wars*-Universum.
* **Daedrisch** – Die Schrift der Daedra aus *The Elder Scrolls*.

---

## 🗂️ Projektstruktur

```text
fantasy-translator/
├── index.html              # Grundstruktur & Semantik
├── css/
│   └── style.css           # Themes, Layout & Karussell-Animationen
├── fonts/
│   ├── licenses/           # Schriftarten-Lizenzen
│   └── ...                 # Eingebundene Webfonts (BabelStone, Cinzel, Viking u. a.)
├── img/                    # Theme-Hintergründe
└── js/
    ├── main.js             # App-Steuerung, Events & Export-Vorschau
    ├── languages.js        # Konfiguration der Kategorien & Defaults
    ├── translator.js       # Übersetzungslogik inkl. Multi-Character-Erkennung
    ├── carousel.js         # Wiederverwendbare Karussell-Komponente (inkl. Touch)
    ├── exporter.js         # Canvas-Rendering & Download-Handling
    ├── runeStyle.js        # Gravur- und Leuchteffekte (Engraved & Glow)
    └── ...                 # Einzelne Sprach- & Runen-Mappings (futhark, mondrunen, cirth, tengwar, etc.)
```

---

## 🚀 Lokal ausführen

Da das Projekt ES-Module (`import`/`export`) verwendet, sollte es über einen lokalen Webserver geöffnet werden (nicht direkt per `file://`):

```bash
# Repository klonen
git clone https://github.com/Donnerrr/fantasy-translator.git
cd fantasy-translator

# Beispiel mit Node oder Python
npx serve .
# oder: python3 -m http.server 8080
```

Anschließend im Browser `http://localhost:8080` (bzw. den angezeigten Port) aufrufen.

---

## 🎨 Eigene Sprache hinzufügen

Neue Schriftsysteme lassen sich modular ergänzen:
1. Eine neue Mapping-Datei unter `js/` anlegen (mit `title`, `fontFamily`, `theme`, `map`, optional `multiChars` und `description`).
2. In `js/languages.js` importieren und einer bestehenden oder neuen Kategorie zuweisen.
3. Optional ein passendes `body[data-theme="..."]` in `css/style.css` definieren.

---

## 📄 Lizenzen

* **Code:** Dieses Projekt steht unter der **MIT-Lizenz**. Du kannst den Quellcode frei verwenden, verändern und weiterverbreiten.
* **Schriftarten (Fonts):** Alle eingebundenen Schriftarten sind für die private sowie kommerzielle Nutzung lizenziert. Die jeweiligen Lizenztexte liegen im Verzeichnis `fonts/licenses/`.
