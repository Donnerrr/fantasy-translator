export const elderFutharkMap = {
    "f": {rune: "ᚠ", name:"fehu", laut: "f", meaning: "Vieh/Viehstück/Fahrnis/Wohlstand"},
    "u": {rune: "ᚢ", name: "ūruz", laut: "u", meaning: "Auerochse"},
    "th": {rune: "ᚦ", name: "þurisaz (Thurisaz)", laut:"stimmloser/stimmhafter th-Laut", meaning: "Riese"},
    "a": {rune: "ᚨ", name: "ansuz", laut: "a", meaning: "Ase"},
    "r": {rune: "ᚱ", name: "raidō(Raidho)", laut: "r", meaning: "Ritt / reiten"},
    "k": {rune: "ᚲ", name: "kenaz", laut: "k", meaning: "Kien(Harz der Kiefer) / Kahn"},
    "g": {rune: "ᚷ", name: "gibō(Gebo)", laut: "g", meaning: "Gabe"},
    "w": {rune: "ᚹ", name: "wunjō(Wunjo)", laut: "w", meaning: "Wonne"},
    "h": {rune: "ᚻ", name: "haglaz", luat: "h", meaning: "Hagel"},
    "n": {rune: "ᚾ", name: "naudiz", laut: "n", meaning: "Not"},
    "i": {rune: "ᛁ", name: "īsan(Isa)", laut: "i", meaning: "Eis"},
    "j": {rune: "ᛃ", name: "jēran(Jera/Jara)", laut: "j", meaning: "(gutes) Jahr"},
    "ei": {rune: "ᛇ", name: "īwaz(Ihwa)", laut: "ei", meaning: "Eibe"},
    "p": {rune: "ᛈ", name: "perþrō(Perthro/Pertho)", laut: "p (extrem seltener Laut)", meaning: "Obstbaum"},
    "z": {rune: "ᛉ", name: "algiz/elhaz", laut: "z", meaning: "Elch"},
    "s": {rune: "ᛊ", name: "sōwulō(Sowilō)", laut: "s", meaning: "Sonne"},
    "t": {rune: "ᛏ",name: "tīwaz(Teiwaz)", laut: "t", meaning: "Himmels- und Kriegsgott Tyr"},
    "b": {rune: "ᛒ", name: "berkanan,berk(a)nō, berkō", laut: "b", meaning: "Birkenzweig, Birke"},
    "e": {rune: "ᛖ", name: "ehwaz", laut: "e", meaning: "Pferd"},
    "m": {rune: "ᛗ", name: "mann", laut: "m", meaning: "Mensch"},
    "l": {rune: "ᛚ", name: "laguz", laut: "l", meaning: "Wasser, See"},
    "ng": {rune: "ᛜ", name: "ingwaz", laut: "ng", meaning: "Gott Ing(Yngvi) sowie Feuer"},
    "d": {rune: "ᛞ", name: "dagaz", laut: "d", meaning: "Tag"},
    "o": {rune: "ᛟ", name: "ōþalan(Othala)", laut: "o", meaning: "Stammgut, Grundstück"},
    "c": {rune: "ᚲ", name: "kenaz", laut: "k", meaning: "Im Originalem älteren Futhark nicht enthalten, aufgrund ähnlichem Wortlautes derselben Rune wie 'k' zugewiesen."},
    "q": {rune: "ᚲᚹ", name: "kenaz-wunjō", laut: "kw", meaning: "Im Originalem älteren Futhark nicht enthalten, aufgrund ähnlichem Wortlautes die Runen für 'k' und 'w' kombiniert."},
    "v": {rune: "ᚠ", name: "fehu", laut: "f", meaning: "Im Originalem älteren Futhark nicht enthalten, aufgrund ähnlichem Wortlautes derselben Rune wie 'k' zugewiesen."},
    "x": {rune: "ᚲᛊ", name: "kenaz-sōwulō", laut: "ks", meaning: "Im Originalem älteren Futhark nicht enthalten, aufgrund ähnlichem Wortlautes die Runen für 'k' und 's' kombiniert."},
    "y": {rune: "ᛁ", name: "īsan(Isa)", laut: "i", meaning: "Im Originalem älteren Futhark nicht enthalten, aufgrund ähnlichem Wortlautes derselben Rune wie 'i' zugewiesen."},
    "ä": {rune: "ᚨᛖ", name: "ansuz-ehwaz", laut: "ae", meaning: "Im Originalem älteren Futhark nicht enthalten, aufgrund ähnlichem Wortlautes die Runen für 'a' und 'e' kombiniert."},
    "ö": {rune: "ᛟᛖ", name: "ōþalan(Othala)-ehwaz", laut: "oe", meaning: "Im Originalem älteren Futhark nicht enthalten, aufgrund ähnlichem Wortlautes die Runen für 'o' und 'e' kombiniert."},
    "ü": {rune: "ᚢᛖ", name: "ūruz-ehwaz", laut: "ue", meaning: "Im Originalem älteren Futhark nicht enthalten, aufgrund ähnlichem Wortlautes die Runen für 'o' und 'e' kombiniert."},
    "ß": {rune: "ᛊᛊ", name: "sōwulō(Sowilō)-sōwulō(Sowilō)", laut: "ss", meaning: "Im Originalem älteren Futhark nicht enthalten, aufgrund ähnlichem Wortlautes doppelt die Rune für 's' eingesetzt."},
    "sch": {rune: "ᛊᚲᚻ", name: "sōwulō(Sowilō)-kenaz-haglaz", laut: "Zischlaut", meaning: "Im Originalem älteren Futhark nicht enthalten, aufgrund ähnlichem Wortlautes die Runen für 's', 'c' und 'h' kombiniert."};
}

export function translateToElderFuthark(text) {
    let input = text.toLowerCase();
    let result = "";

    for(let i = 0; i<input.length; i++){
        if(input.startsWith("th", i)){
            result += elderFutharkMap["th"].rune;
            i++; 
        } else {
            result += elderFutharkMap["t"].rune;
        }

        else if(input.startsWith("sch", i)){
            result += elderFutharkMap["sch"].rune;
            i+=2;
        }else {
            result += elderFutharkMap["s"].rune;
        }

        else if(input.startsWith("ei", i)){
            result += elderFutharkMap["ei"].rune;
            i++;
        } else {
            result += elderFutharkMap["e"].rune;
        }

        else if(input.startsWith("ng", i)) {
            result += elderFutharkMap["ng"].rune;
            i++;
        }else{
            result += elderFutharkMap["n"].rune;
        }

        else{
            if (elderFutharkMap[input[i]]){
                result += elderFutharkMap[input[i]].rune;
            } else{
                result += input[i];
            }       
        }
    }

    return result;
}


