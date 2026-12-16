# ᚱᚢᚾᛖᚾ Fantasy Translator

Ein interaktiver Web-Translator für historische Runenreihen und fantastische Schriftsysteme – komplett ohne Frameworks mit Vanilla JavaScript, CSS Custom Properties und HTML5 Canvas umgesetzt.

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

### Geplant / Roadmap
* [ ] **Elbisch (Tengwar)** – Feanors geschwungene Elbenschrift
* [ ] **Cirth (Angerthas)** – Tolkiens Zwergenrunen (*Der Herr der Ringe*)
* [ ] **Aurebesh** – Star-Wars-Schriftsystem

---

## 🗂️ Projektstruktur

    fantasy-translator/
    ├── index.html              # Grundstruktur & Semantik
    ├── css/
    │   └── style.css           # Themes, Layout & Karussell-Animationen
    ├── fonts/
    │   ├── licenses/           # Schriftarten-Lizenzen
    │   └── ...                 # Eingebundene Webfonts (BabelStone, Cinzel, Viking)
    ├── img/                    # Theme-Hintergründe
    └── js/
        ├── main.js             # App-Steuerung, Events & Export-Vorschau
        ├── languages.js        # Konfiguration der Kategorien & Defaults
        ├── translator.js       # Übersetzungslogik inkl. Multi-Character-Erkennung
        ├── carousel.js         # Wiederverwendbare Karussell-Komponente (inkl. Touch)
        ├── exporter.js         # Canvas-Rendering & Download-Handling
        ├── runeStyle.js        # Gravur- und Leuchteffekte (Engraved & Glow)
        └── ...                 # Einzelne Sprach- & Runen-Mappings (futhark, mondrunen, etc.)

---

## 🚀 Lokal ausführen

Da das Projekt ES-Module (`import`/`export`) verwendet, sollte es über einen lokalen Webserver geöffnet werden (nicht direkt per `file://`):

    # Repository klonen
    git clone [https://github.com/Donnerrr/fantasy-translator.git](https://github.com/Donnerrr/fantasy-translator.git)
    cd fantasy-translator

    # Beispiel mit Python oder Node
    npx serve .
    # oder: python3 -m http.server 8080

Anschließend im Browser `http://localhost:8080` (bzw. den angezeigten Port) aufrufen.

---

## 🎨 Eigene Sprache hinzufügen

Neue Schriftsysteme lassen sich modular ergänzen:
1. Eine neue Mapping-Datei unter `js/` anlegen (mit `title`, `fontFamily`, `theme`, `map`, optional `multiChars` und `description`).
2. In `js/languages.js` importieren und einer bestehenden oder neuen Kategorie zuweisen.
3. Optional ein passendes `body[data-theme="..."]` in `css/style.css` definieren.
