/*
  Zeichnet Textzeilen so, als wären sie mit Gold ausgelegt in den Stein gemeißelt.
  Dafür werden mehrere Ebenen übereinandergelegt (von unten nach oben):

  1. Heller Rand unten rechts   -> die Kante der Rille fängt das Licht
  2. Dunkle Rille um die Rune   -> Schatten in der Vertiefung
  3. Goldfüllung mit Verlauf    -> das eingelegte Gold
  4. Innenschatten oben links   -> die Rune sitzt TIEFER als die Oberfläche
  5. Feine Lichtkante           -> Glanz am Gold

  Licht kommt dabei von oben links.
*/

function defaultMakeCanvas(width, height) {
  const c = document.createElement("canvas");
  c.width = width;
  c.height = height;
  return c;
}

export function drawEngravedLines(
  ctx,
  lines,
  { x, startY, lineHeight, fontSize, font, makeCanvas = defaultMakeCanvas }
) {
  const w = ctx.canvas.width;
  const h = ctx.canvas.height;
  const d = Math.max(1, Math.round(fontSize * 0.02)); // "Tiefe" in Pixeln, skaliert mit der Schriftgröße

  // Hilfsfunktion: alle Zeilen mit einem Versatz zeichnen (fill oder stroke)
  function paint(c, mode, dx = 0, dy = 0) {
    let y = startY;
    for (const line of lines) {
      if (mode === "stroke") c.strokeText(line, x + dx, y + dy);
      else c.fillText(line, x + dx, y + dy);
      y += lineHeight;
    }
  }

  function setup(c) {
    c.font = font;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.lineJoin = "round";
  }

  ctx.save();
  setup(ctx);

  // 1. Heller Rand: Kopie leicht nach unten rechts versetzt (wird später überdeckt,
  //    nur ein schmaler Streifen unten rechts bleibt sichtbar)
  ctx.fillStyle = "rgba(255, 238, 205, 0.45)";
  paint(ctx, "fill", d * 1.5, d * 1.5);

  // 2. Dunkle Rille: Umriss um die Rune, mit weichem Schatten
  ctx.lineWidth = d * 2.6;
  ctx.strokeStyle = "rgba(0, 0, 0, 0.85)";
  ctx.shadowColor = "rgba(0, 0, 0, 0.7)";
  ctx.shadowBlur = d * 3;
  paint(ctx, "stroke");
  ctx.shadowColor = "transparent";
  ctx.shadowBlur = 0;

  // 3. Goldfüllung mit senkrechtem Verlauf (oben heller, unten dunkler)
  const top = startY - lineHeight / 2;
  const bottom = startY + (lines.length - 0.5) * lineHeight;
  const gold = ctx.createLinearGradient(0, top, 0, bottom);
  gold.addColorStop(0, "#ffe6a8");
  gold.addColorStop(0.55, "#e2aa55");
  gold.addColorStop(1, "#b57b2e");
  ctx.fillStyle = gold;
  ctx.shadowColor = "rgba(235, 175, 85, 0.28)"; // dezenter warmer Schein
  ctx.shadowBlur = fontSize * 0.1;
  paint(ctx, "fill");
  ctx.shadowColor = "transparent";
  ctx.shadowBlur = 0;

  // 4. Innenschatten oben links (in einem Hilfs-Canvas gebaut)
  const inner = makeCanvas(w, h);
  const ic = inner.getContext("2d");
  setup(ic);

  ic.fillStyle = "rgba(60, 30, 0, 0.75)";
  ic.fillRect(0, 0, w, h); // 4a. alles dunkel einfärben
  ic.globalCompositeOperation = "destination-out";
  ic.fillStyle = "#000";
  paint(ic, "fill", d * 1.4, d * 1.4); // 4b. Rune nach unten rechts versetzt ausstanzen
  ic.globalCompositeOperation = "destination-in";
  paint(ic, "fill"); // 4c. nur den Teil behalten, der innerhalb der echten Rune liegt
  ctx.drawImage(inner, 0, 0);

  // 5. Feine Lichtkante oben links auf dem Gold
  ctx.lineWidth = Math.max(1, d * 0.6);
  ctx.strokeStyle = "rgba(255, 245, 215, 0.35)";
  paint(ctx, "stroke", -d * 0.4, -d * 0.4);

  ctx.restore();
}

export function drawGlowLines(
  ctx,
  lines,
  { x, startY, lineHeight, fontSize, font, makeCanvas = defaultMakeCanvas }
) {
  const w = ctx.canvas.width;
  const h = ctx.canvas.height;
  if (!w || !h) return;

  const d = Math.max(1, Math.round(fontSize * 0.02));
  const blurScale = Math.min(fontSize, 150);

  function paint(c, mode, dx = 0, dy = 0) {
    let y = startY;
    for (const line of lines) {
      if (mode === "stroke") c.strokeText(line, x + dx, y + dy);
      else c.fillText(line, x + dx, y + dy);
      y += lineHeight;
    }
  }

  function setup(c) {
    c.font = font;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.lineJoin = "round";
  }

  ctx.save();
  setup(ctx);

  // 1. Dunkler Untergrund-Schatten für Tiefe im Stein
  ctx.lineWidth = d * 2;
  ctx.strokeStyle = "rgba(0, 14, 34, 0.75)";
  ctx.shadowColor = "rgba(0, 10, 26, 0.85)";
  ctx.shadowBlur = blurScale * 0.12;
  paint(ctx, "stroke", d * 0.5, d * 0.7);

  // 2. Weites Umgebungslicht auf dem Stein (zart, damit der Stein sichtbar bleibt)
  ctx.shadowColor = "rgba(0, 145, 255, 0.34)";
  ctx.shadowBlur = blurScale * 0.65;
  ctx.fillStyle = "rgba(25, 165, 255, 0.14)";
  paint(ctx, "fill");

  // 3. Kräftigerer blauer Hof direkt um die Rune
  ctx.shadowColor = "rgba(0, 165, 255, 0.9)";
  ctx.shadowBlur = blurScale * 0.28;
  ctx.fillStyle = "#38b8ff";
  paint(ctx, "fill");

  // 4. Heller Gischt-Kern mit spürbarem Blaustich
  ctx.shadowColor = "rgba(120, 215, 255, 0.9)";
  ctx.shadowBlur = blurScale * 0.08;
  ctx.fillStyle = "#d8f3ff";
  paint(ctx, "fill");

  // 5. Innenschatten für Tiefe
  ctx.shadowColor = "transparent";
  ctx.shadowBlur = 0;

  const inner = makeCanvas(w, h);
  const ic = inner.getContext("2d");
  setup(ic);

  ic.fillStyle = "rgba(0, 60, 130, 0.36)";
  ic.fillRect(0, 0, w, h);
  ic.globalCompositeOperation = "destination-out";
  ic.fillStyle = "#000";
  paint(ic, "fill", d, d);
  ic.globalCompositeOperation = "destination-in";
  paint(ic, "fill");
  ctx.drawImage(inner, 0, 0);

  // 6. Feine helle Kante oben links
  ctx.lineWidth = Math.max(1, d * 0.5);
  ctx.strokeStyle = "rgba(220, 246, 255, 0.55)";
  paint(ctx, "stroke", -d * 0.3, -d * 0.3);

  ctx.restore();
}

export const runeStyles = { engraved: drawEngravedLines, glow: drawGlowLines }
