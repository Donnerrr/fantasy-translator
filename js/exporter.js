import { drawEngravedLines } from "./runeStyle.js";



function loadImage(src) {

  return new Promise((resolve, reject) => {

    const img = new Image();

    img.onload = () => resolve(img);

    img.onerror = () =>

      reject(new Error(`Hintergrundbild konnte nicht geladen werden: ${src}`));

    img.src = src;

  });

}



//Bricht bei langem Text sauber um damit rahmen frei bleibt

function wrapTextLines(ctx, text, maxWidth){

    const paragraphs = text.split("\n");

    const lines = [];



    for(const paragraph of paragraphs){

        const words = paragraph.split(" ");

        let currentLine = "";



        for(const word of words){

            const testLine = currentLine ? `${currentLine} ${word}` : word;

            if (ctx.measureText(testLine).width <= maxWidth) {

                currentLine = testLine;

            } else {

                if (currentLine) {

                    lines.push(currentLine);

                }

                    currentLine = word;

            }

        }

        if(currentLine){ lines.push(currentLine);}

    }

    return lines;

}



function triggerBlobDownload(blob, filename) {

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;

  link.download = filename;

  document.body.appendChild(link);

  link.click();

  link.remove();



  setTimeout(() => URL.revokeObjectURL(url), 1500);

}



async function finishCanvasExport(canvas, filename) {

  const blob = await new Promise((resolve) => {

    canvas.toBlob((b) => resolve(b), "image/png");

  });

  if (!blob) return;



  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  const file = new File([blob], filename, { type: "image/png" });



  if (isMobile && navigator.canShare && navigator.canShare({ files: [file] })) {

    try {

      await navigator.share({ files: [file], title: filename });

      return;

    } catch (err) {

      if (err && err.name === "AbortError") return;

    }

  }



  triggerBlobDownload(blob, filename);

}



export async function exportTranslationAsPng({

    text,

    subText = "", //lateinischer Eingabetext, wird dezent unter den Runen gezeigt

    seriesTitle = "Elder Futhark",

    watermark = "fantasy-translator.pottanker.de",

    runeFontFamily = '"BabelStoneRunic", sans-serif',

    uiFontFamily = "system-ui, sans-serif",

    headerFontFamily = '"Futhark", sans-serif',

    backgroundSrc = "./img/stone-bg.jpeg",

    mode = "original", //original | Tattoo

    filename = "runen-export.png",

}) {

    if(!text || !text.trim()) return;



    // Schriften gezielt laden: fonts.ready wartet nur auf Schriften, die auf der Seite

    // schon benutzt werden. Die Schrift der gewählten Sprache muss evtl. erst geladen werden.

    await Promise.all([

        document.fonts.load(`400 40px ${runeFontFamily}`),

        document.fonts.load(`600 40px ${headerFontFamily}`),

    ]);

    await document.fonts.ready;



    const canvas = document.createElement("canvas");

    const ctx = canvas.getContext("2d");



    if(mode === "original"){

        let bgImg = null;

        try {

            bgImg = await loadImage(backgroundSrc);

        } catch (err)

         {

            console.warn(err.message);    

        }



        canvas.width = bgImg ? bgImg.naturalWidth : 1280;

        canvas.height = bgImg ? bgImg.naturalHeight : 720;



        if(bgImg){

            ctx.drawImage(bgImg, 0, 0, canvas.width, canvas.height);

        } else {

            ctx.fillStyle = "#181b1f";

            ctx.fillRect(0, 0, canvas.width, canvas.height);

        }



        //1. Oben mittig Aktive Runenreihe in die Lücke zwischen den Ornamenten

        let headerSize = Math.round(canvas.height * 0.032);

        const maxHeaderWidth = canvas.width * 0.46;



        ctx.save();

        ctx.font = `600 ${headerSize}px ${headerFontFamily}`;

        while(ctx.measureText(seriesTitle.toUpperCase()).width > maxHeaderWidth && headerSize > 14){

            headerSize -= 2;

            ctx.font = `600 ${headerSize}px ${headerFontFamily}`;



        }

        ctx.fillStyle = "#d8d2c5";

        ctx.textAlign = "center";

        ctx.fillText(seriesTitle.toUpperCase(), canvas.width/2, canvas.height*0.075);

        ctx.restore();



        //2. Unten mittig: Domain-Wasserzeichen in die Lücke

        const footerSize = Math.round(canvas.height * 0.028);

        ctx.save();

        ctx.font = `400 ${footerSize}px ${uiFontFamily}`;

        ctx.fillStyle = "rgba(216, 210, 197, 0.78)";

        ctx.textAlign = "center";

        ctx.textBaseline = "middle";

        ctx.fillText(watermark, canvas.width/2, canvas.height*0.928);

        ctx.restore();



        //3. Mitte: eingravierte Runen + dezent der lateinische Text darunter

        const maxTextWidth = canvas.width * 0.76;

        let runeFontSize = Math.round(canvas.height * 0.16);

        ctx.font = `400 ${runeFontSize}px ${runeFontFamily}`;



        let lines = wrapTextLines(ctx, text.trim(), maxTextWidth);

        while (lines.length > 3 && runeFontSize > 32) {

            runeFontSize -=6;

            ctx.font = `400 ${runeFontSize}px ${runeFontFamily}`;

            lines = wrapTextLines(ctx, text.trim(), maxTextWidth);

        }



        const lineHeight = runeFontSize * 1.25;



        //Lateinischer Text: Zeilenumbrüche glätten, höchstens 2 Zeilen

        const cleanSub = subText.replace(/\s+/g, " ").trim();

        const subFontSize = Math.max(Math.round(canvas.height * 0.03), Math.round(runeFontSize * 0.2));

        ctx.font = `400 ${subFontSize}px ${uiFontFamily}`;

        let subLines = cleanSub ? wrapTextLines(ctx, cleanSub, maxTextWidth) : [];

        if (subLines.length > 2) {

            subLines = subLines.slice(0, 2);

            subLines[1] += "…";

        }

        const subLineHeight = subFontSize * 1.35;

        const gap = subLines.length ? runeFontSize * 0.22 : 0;



        //Runen + Text als EIN Block mittig auf dem Bild platzieren

        const runesHeight = lines.length * lineHeight;

        const blockHeight = runesHeight + gap + subLines.length * subLineHeight;

        const blockTop = canvas.height / 2 - blockHeight / 2;



        drawEngravedLines(ctx, lines, {

            x: canvas.width / 2,

            startY: blockTop + lineHeight / 2,

            lineHeight,

            fontSize: runeFontSize,

            font: `400 ${runeFontSize}px ${runeFontFamily}`,

        });



        if (subLines.length) {

            ctx.save();

            ctx.font = `400 ${subFontSize}px ${uiFontFamily}`;

            ctx.textAlign = "center";

            ctx.textBaseline = "middle";

            ctx.fillStyle = "rgba(216, 210, 197, 0.55)";

            ctx.shadowColor = "rgba(0, 0, 0, 0.6)";

            ctx.shadowOffsetY = 1;

            ctx.shadowBlur = 2;



            let y = blockTop + runesHeight + gap + subLineHeight / 2;

            for (const line of subLines) {

                ctx.fillText(line, canvas.width / 2, y);

                y += subLineHeight;

            }

            ctx.restore();

        }

    } else{

        //Tattoo Vorlage: Transparenter Hintergrund und schwarze Runen

        canvas.width = 1400;

        canvas.height = 600;



        const maxTextWidth = canvas.width * 0.86;

        let runeFontSize = 140;

        ctx.font = `400 ${runeFontSize}px ${runeFontFamily}`;



        let lines = wrapTextLines(ctx, text.trim(), maxTextWidth);

        while (lines.length > 3 && runeFontSize > 36) {

            runeFontSize -=8;

            ctx.font = `400 ${runeFontSize}px ${runeFontFamily}`;

            lines = wrapTextLines(ctx, text.trim(), maxTextWidth);

        }



        const lineHeight = runeFontSize * 1.25;

        const totalHeight = lines.length * lineHeight;

        let startY = canvas.height / 2 - totalHeight / 2 + lineHeight / 2;



        ctx.textAlign = "center";

        ctx.textBaseline = "middle";

        ctx.fillStyle = "#000000";



        for(const line of lines){

            ctx.fillText(line, canvas.width / 2, startY);

            startY += lineHeight;

        }

    }



        await finishCanvasExport(canvas, filename);

}

