/*
  Wiederverwendbares Karussell.
  Man übergibt die HTML-Elemente (track, prevBtn, nextBtn) und eine Funktion
  onSelect, die aufgerufen wird, sobald ein Eintrag aktiv wird.

  Zurück gibt es zwei Funktionen:
  - setItems(items, startIndex)  -> füllt das Karussell mit Einträgen (Objekte mit "title")
  - select(index)                -> wählt einen Eintrag aus
*/
export function createCarousel({ track, prevBtn, nextBtn, onSelect }) {
  let items = []; // alle Einträge dieses Karussells
  let active = 0; // Index des aktuell aktiven Eintrags
  let touchStartX = 0; // merkt sich, wo ein Wisch begonnen hat

  // Setzt bei jedem Button die Position relativ zum aktiven Eintrag.
  // data-offset="0" = aktiv, "-1" = links daneben, "1" = rechts daneben ...
  // Das CSS liest dieses Attribut und verschiebt die Buttons entsprechend.
  function updateOffsets() {
    const total = items.length;

    [...track.children].forEach((btn, index) => {
      let diff = index - active;

      // "Im Kreis" denken: Der Eintrag nach dem letzten ist wieder der erste.
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;

      btn.dataset.offset = String(diff);
      btn.setAttribute("aria-pressed", String(index === active));
    });
  }

  // Wählt einen Eintrag aus. Der Modulo-Trick sorgt dafür, dass man
  // vom letzten Eintrag wieder zum ersten springt (und umgekehrt).
  function select(index) {
    const total = items.length;
    active = ((index % total) + total) % total;
    updateOffsets();
    if (onSelect) onSelect(items[active], active);
  }

  // Erzeugt die Buttons EINMAL. Beim späteren Wechseln ändert sich nur
  // data-offset. Dadurch kann das CSS die Buttons sanft verschieben (Animation).
  function setItems(newItems, startIndex = 0) {
    items = newItems;
    track.replaceChildren();

    items.forEach((item, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "carousel-item";
      btn.textContent = item.title;
      btn.addEventListener("click", () => select(index));
      track.appendChild(btn);
    });

    // Bei nur einem Eintrag gibt es nichts zu blättern: Pfeile unsichtbar machen.
    // (visibility statt hidden, damit das Layout nicht verrutscht)
    const showArrows = items.length > 1;
    prevBtn.style.visibility = showArrows ? "visible" : "hidden";
    nextBtn.style.visibility = showArrows ? "visible" : "hidden";

    select(startIndex);
  }

  // Pfeile
  prevBtn.addEventListener("click", () => select(active - 1));
  nextBtn.addEventListener("click", () => select(active + 1));

  // Wischen auf dem Handy: Startpunkt merken ...
  track.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true }
  );

  // ... und am Ende vergleichen. Ab 35px gilt es als Wisch.
  track.addEventListener(
    "touchend",
    (e) => {
      const deltaX = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(deltaX) > 35) {
        select(active + (deltaX < 0 ? 1 : -1));
      }
    },
    { passive: true }
  );

  return { setItems, select };
}
