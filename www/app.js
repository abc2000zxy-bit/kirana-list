var NL = String.fromCharCode(10);

var uiText = {
  en: {
    title: "🛒 Kirana & Sabzi List",
    sub: "Tap items to add & send on WhatsApp",
    placeholder: "Add custom item (e.g. Kali Mirch, Besan)...",
    add: "+ Add",
    clear: "Uncheck All",
    wa: "Send to WhatsApp",
    alertEmpty: "Please select at least 1 item first!",
    confirmDel: "Remove this item from the list?",
    waHeader: "*🛒 Ghar Ki List:*",
    delSure: "Sure?",
    waCopy: "Copy message",
    waOpen: "Open WhatsApp",
    waCopied: "Copied!",
    waPanelTitle: "Send this list:",
    cats: { All: "All", Selected: "Selected", Ration: "Ration", Masale: "Masale", Sabzi: "Sabzi", Dairy: "Dairy" }
  },
  hi: {
    title: "🛒 राशन और सब्ज़ी लिस्ट",
    sub: "सामान चुनें और व्हाट्सएप पर भेजें",
    placeholder: "नया सामान लिखें (जैसे काली मिर्च, बेसन)...",
    add: "+ जोड़ें",
    clear: "सब हटाएं",
    wa: "व्हाट्सएप पर भेजें",
    alertEmpty: "कृपया पहले कम से कम 1 सामान चुनें!",
    confirmDel: "क्या आप इस सामान को लिस्ट से हटाना चाहते हैं?",
    waHeader: "*🛒 घर का सामान (लिस्ट):*",
    delSure: "पक्का?",
    waCopy: "संदेश कॉपी करें",
    waOpen: "व्हाट्सएप खोलें",
    waCopied: "कॉपी हो गया!",
    waPanelTitle: "यह लिस्ट भेजें:",
    cats: { All: "सभी", Selected: "चुने हुए", Ration: "राशन", Masale: "मसाले", Sabzi: "सब्ज़ी", Dairy: "डेयरी" }
  },
  pa: {
    title: "🛒 ਰਾਸ਼ਨ ਤੇ ਸਬਜ਼ੀ ਲਿਸਟ",
    sub: "ਸਮਾਨ ਚੁਣੋ ਤੇ ਵਟਸਐਪ 'ਤੇ ਭੇਜੋ",
    placeholder: "ਨਵਾਂ ਸਮਾਨ ਲਿਖੋ (ਜਿਵੇਂ ਕਾਲੀ ਮਿਰਚ, ਵੇਸਣ)...",
    add: "+ ਜੋੜੋ",
    clear: "ਸਭ ਅਣ-ਚੁਣੋ",
    wa: "ਵਟਸਐਪ 'ਤੇ ਭੇਜੋ",
    alertEmpty: "ਕਿਰਪਾ ਕਰਕੇ ਪਹਿਲਾਂ ਘੱਟੋ-ਘੱਟ 1 ਸਮਾਨ ਚੁਣੋ!",
    confirmDel: "ਕੀ ਤੁਸੀਂ ਇਸ ਸਮਾਨ ਨੂੰ ਲਿਸਟ ਵਿੱਚੋਂ ਹਟਾਉਣਾ ਚਾਹੁੰਦੇ ਹੋ?",
    waHeader: "*🛒 ਘਰ ਦੇ ਸਮਾਨ ਦੀ ਲਿਸਟ:*",
    delSure: "ਪੱਕਾ?",
    waCopy: "ਸੁਨੇਹਾ ਕਾਪੀ ਕਰੋ",
    waOpen: "ਵਟਸਐਪ ਖੋਲ੍ਹੋ",
    waCopied: "ਕਾਪੀ ਹੋ ਗਿਆ!",
    waPanelTitle: "ਇਹ ਲਿਸਟ ਭੇਜੋ:",
    cats: { All: "ਸਾਰਾ", Selected: "ਚੁਣਿਆ ਹੋਇਆ", Ration: "ਰਾਸ਼ਨ", Masale: "ਮਸਾਲੇ", Sabzi: "ਸਬਜ਼ੀ", Dairy: "ਡੇਅਰੀ" }
  }
};

// Offline dictionary: typing any of these keys (English, Hindi or Punjabi) fills all three names.
var autoDict = [
  { keys: ["kali mirch", "black pepper", "काली मिर्च", "ਕਾਲੀ ਮਿਰਚ"], en: "Kali Mirch (Black Pepper)", hi: "काली मिर्च", pa: "ਕਾਲੀ ਮਿਰਚ" },
  { keys: ["besan", "gram flour", "बेसन", "ਵੇਸਣ"], en: "Besan (Gram Flour)", hi: "बेसन", pa: "ਵੇਸਣ" },
  { keys: ["sooji", "suji", "rava", "semolina", "सूजी", "ਸੂਜੀ"], en: "Sooji / Rava", hi: "सूजी", pa: "ਸੂਜੀ" },
  { keys: ["maida", "मैदा", "ਮੈਦਾ"], en: "Maida", hi: "मैदा", pa: "ਮੈਦਾ" },
  { keys: ["poha", "पोहा", "ਪੋਹਾ"], en: "Poha", hi: "पोहा", pa: "ਪੋਹਾ" },
  { keys: ["dalia", "daliya", "दलिया", "ਦਲੀਆ"], en: "Dalia", hi: "दलिया", pa: "ਦਲੀਆ" },
  { keys: ["rajma", "kidney beans", "राजमा", "ਰਾਜਮਾਂ"], en: "Rajma", hi: "राजमा", pa: "ਰਾਜਮਾਂ" },
  { keys: ["chole", "chhole", "kabuli chana", "छोले", "ਛੋਲੇ"], en: "Kabuli Chana (Chole)", hi: "काबुली चना (छोले)", pa: "ਕਾਬੁਲੀ ਛੋਲੇ" },
  { keys: ["kala chana", "काला चना", "ਕਾਲੇ ਛੋਲੇ"], en: "Kala Chana", hi: "काला चना", pa: "ਕਾਲੇ ਛੋਲੇ" },
  { keys: ["urad dal", "mah di dal", "उड़द दाल", "ਮਾਂਹ ਦੀ ਦਾਲ"], en: "Urad / Mah Dal", hi: "उड़द दाल", pa: "ਮਾਂਹ ਦੀ ਦਾਲ" },
  { keys: ["masoor dal", "मसूर दाल", "ਮਸਰਾਂ ਦੀ ਦਾਲ"], en: "Masoor Dal", hi: "मसूर दाल", pa: "ਮਸਰਾਂ ਦੀ ਦਾਲ" },
  { keys: ["sabudana", "साबूदाना", "ਸਾਬੂਦਾਨਾ"], en: "Sabudana", hi: "साबूदाना", pa: "ਸਾਬੂਦਾਨਾ" },
  { keys: ["gud", "jaggery", "गुड़", "ਗੁੜ"], en: "Gud (Jaggery)", hi: "गुड़", pa: "ਗੁੜ" },
  { keys: ["shakkar", "शक्कर", "ਸ਼ੱਕਰ"], en: "Shakkar", hi: "शक्कर", pa: "ਸ਼ੱਕਰ" },
  { keys: ["garam masala", "गरम मसाला", "ਗਰਮ ਮਸਾਲਾ"], en: "Garam Masala", hi: "गरम मसाला", pa: "ਗਰਮ ਮਸਾਲਾ" },
  { keys: ["elaichi", "cardamom", "इलायची", "ਇਲਾਇਚੀ"], en: "Elaichi (Cardamom)", hi: "इलायची", pa: "ਇਲਾਇਚੀ" },
  { keys: ["laung", "clove", "लौंग", "ਲੌਂਗ"], en: "Laung (Cloves)", hi: "लौंग", pa: "ਲੌਂਗ" },
  { keys: ["dalchini", "cinnamon", "दालचीनी", "ਦਾਲਚੀਨੀ"], en: "Dalchini (Cinnamon)", hi: "दालचीनी", pa: "ਦਾਲਚੀਨੀ" },
  { keys: ["hing", "heeng", "हींग", "ਹਿੰਗ"], en: "Hing (Asafoetida)", hi: "हींग", pa: "ਹਿੰਗ" },
  { keys: ["ajwain", "अजवाइन", "ਅਜਵਾਇਣ"], en: "Ajwain", hi: "अजवाइन", pa: "ਅਜਵਾਇਣ" },
  { keys: ["saunf", "fennel", "सौंफ", "ਸੌਂਫ"], en: "Saunf (Fennel)", hi: "सौंफ", pa: "ਸੌਂਫ" },
  { keys: ["rai", "sarson", "mustard seeds", "राई", "ਰਾਈ"], en: "Rai / Mustard Seeds", hi: "राई / सरसों", pa: "ਰਾਈ / ਸਰ੍ਹੋਂ" },
  { keys: ["methi", "fenugreek", "मेथी", "ਮੇਥੀ"], en: "Methi (Fenugreek)", hi: "मेथी", pa: "ਮੇਥੀ" },
  { keys: ["kasuri methi", "कसूरी मेथी", "ਕਸੂਰੀ ਮੇਥੀ"], en: "Kasuri Methi", hi: "कसूरी मेथी", pa: "ਕਸੂਰੀ ਮੇਥੀ" },
  { keys: ["amchur", "amchoor", "अमचूर", "ਅਮਚੂਰ"], en: "Amchur Powder", hi: "अमचूर पाउडर", pa: "ਅਮਚੂਰ ਪਾਊਡਰ" },
  { keys: ["chaat masala", "चाट मसाला", "ਚਾਟ ਮਸਾਲਾ"], en: "Chaat Masala", hi: "चाट मसाला", pa: "ਚਾਟ ਮਸਾਲਾ" },
  { keys: ["gobhi", "gobi", "cauliflower", "गोभी", "ਗੋਭੀ"], en: "Gobhi (Cauliflower)", hi: "फूलगोभी", pa: "ਫੁੱਲ ਗੋਭੀ" },
  { keys: ["patta gobhi", "band gobhi", "cabbage", "पत्ता गोभी", "ਪੱਤਾ ਗੋਭੀ"], en: "Patta Gobhi (Cabbage)", hi: "पत्ता गोभी", pa: "ਪੱਤਾ ਗੋਭੀ" },
  { keys: ["matar", "peas", "मटर", "ਮਟਰ"], en: "Matar (Peas)", hi: "मटर", pa: "ਮਟਰ" },
  { keys: ["bhindi", "ladyfinger", "okra", "भिंडी", "ਭਿੰਡੀ"], en: "Bhindi (Okra)", hi: "भिंडी", pa: "ਭਿੰਡੀ" },
  { keys: ["baingan", "brinjal", "eggplant", "बैंगन", "ਬੈਂਗਣ"], en: "Baingan (Brinjal)", hi: "बैंगन", pa: "ਬੈਂਗਣ" },
  { keys: ["lauki", "ghiya", "bottle gourd", "लौकी", "घीया", "ਲੌਕੀ", "ਘੀਆ"], en: "Lauki / Ghiya", hi: "लौकी (घीया)", pa: "ਲੌਕੀ (ਘੀਆ)" },
  { keys: ["karela", "bitter gourd", "करेला", "ਕਰੇਲਾ"], en: "Karela", hi: "करेला", pa: "ਕਰੇਲਾ" },
  { keys: ["shimla mirch", "capsicum", "शिमला मिर्च", "ਸ਼ਿਮਲਾ ਮਿਰਚ"], en: "Shimla Mirch (Capsicum)", hi: "शिमला मिर्च", pa: "ਸ਼ਿਮਲਾ ਮਿਰਚ" },
  { keys: ["gajar", "carrot", "गाजर", "ਗਾਜਰ"], en: "Gajar (Carrot)", hi: "गाजर", pa: "ਗਾਜਰ" },
  { keys: ["mooli", "radish", "मूली", "ਮੂਲੀ"], en: "Mooli (Radish)", hi: "मूली", pa: "ਮੂਲੀ" },
  { keys: ["palak", "spinach", "पालक", "ਪਾਲਕ"], en: "Palak (Spinach)", hi: "पालक", pa: "ਪਾਲਕ" },
  { keys: ["nimbu", "lemon", "नींबू", "ਨਿੰਬੂ"], en: "Nimbu (Lemon)", hi: "नींबू", pa: "ਨਿੰਬੂ" },
  { keys: ["kheera", "cucumber", "खीरा", "ਖੀਰਾ"], en: "Kheera (Cucumber)", hi: "खीरा", pa: "ਖੀਰਾ" },
  { keys: ["lassi", "लस्सी", "ਲੱਸੀ"], en: "Lassi", hi: "लस्सी", pa: "ਲੱਸੀ" },
  { keys: ["makhan", "butter", "मक्खन", "ਮੱਖਣ"], en: "Makhan (Butter)", hi: "मक्खन", pa: "ਮੱਖਣ" },
  { keys: ["malai", "cream", "मलाई", "ਮਲਾਈ"], en: "Malai / Cream", hi: "मलाई", pa: "ਮਲਾਈ" },
  { keys: ["khoya", "mawa", "खोया", "मावा", "ਖੋਆ", "ਮਾਵਾ"], en: "Khoya / Mawa", hi: "खोया (मावा)", pa: "ਖੋਆ (ਮਾਵਾ)" },
  { keys: ["kaju", "cashew", "काजू", "ਕਾਜੂ"], en: "Kaju (Cashews)", hi: "काजू", pa: "ਕਾਜੂ" },
  { keys: ["badam", "almond", "बादाम", "ਬਦਾਮ"], en: "Badam (Almonds)", hi: "बादाम", pa: "ਬਦਾਮ" },
  { keys: ["kishmish", "raisins", "किशमिश", "ਕਿਸ਼ਮਿਸ਼"], en: "Kishmish (Raisins)", hi: "किशमिश", pa: "ਕਿਸ਼ਮਿਸ਼" },
  { keys: ["sabun", "soap", "साबुन", "ਸਾਬਣ"], en: "Soap (Sabun)", hi: "साबुन", pa: "ਸਾਬਣ" },
  { keys: ["surf", "detergent", "सर्फ", "ਸਰਫ"], en: "Detergent / Surf", hi: "सर्फ / डिटर्जेंट", pa: "ਸਰਫ / ਡਿਟਰਜੈਂਟ" }
];

// Dictionary lookup first (case-insensitive); other English words are transliterated.
function translateCustom(rawName) {
  var clean = rawName.trim().replace(/\s+/g, " ").toLowerCase();
  for (var i = 0; i < autoDict.length; i++) {
    var entry = autoDict[i];
    for (var k = 0; k < entry.keys.length; k++) {
      if (clean === entry.keys[k].toLowerCase()) {
        return { en: entry.en, hi: entry.hi, pa: entry.pa };
      }
    }
  }
  var original = rawName.trim().replace(/\s+/g, " ");
  if (!/[a-zA-Z]/.test(original)) {
    // Already typed in Hindi or Punjabi: keep it as-is in all languages.
    return { en: original, hi: original, pa: original };
  }
  return {
    en: original.replace(/\b[a-z]/g, function (c) { return c.toUpperCase(); }),
    hi: transliterate(original, TRANS.hi),
    pa: transliterate(original, TRANS.pa)
  };
}

// ---- Offline phonetic transliteration: English letters -> Hindi / Punjabi script ----
// Approximate by design: it sounds out the English word the way it is usually read
// (banana -> बनाना / ਬਨਾਨਾ). Dictionary entries above take priority for exact names.
var TRANS = {
  hi: {
    cons: { b: "ब", c: "क", d: "ड", f: "फ़", g: "ग", h: "ह", j: "ज", k: "क", l: "ल", m: "म", n: "न",
            p: "प", r: "र", s: "स", t: "ट", v: "व", w: "व", y: "य", z: "ज़",
            ch: "च", sh: "श", th: "थ", ph: "फ", wh: "व", kh: "ख", gh: "घ" },
    mat:  { a: "", aa: "ा", i: "ि", ii: "ी", u: "ु", uu: "ू", e: "े", ai: "ै", o: "ो", au: "ौ" },
    ind:  { a: "अ", aa: "आ", i: "इ", ii: "ई", u: "उ", uu: "ऊ", e: "ए", ai: "ऐ", o: "ओ", au: "औ" },
    halant: "्",
    anus: "ं"
  },
  pa: {
    cons: { b: "ਬ", c: "ਕ", d: "ਡ", f: "ਫ਼", g: "ਗ", h: "ਹ", j: "ਜ", k: "ਕ", l: "ਲ", m: "ਮ", n: "ਨ",
            p: "ਪ", r: "ਰ", s: "ਸ", t: "ਟ", v: "ਵ", w: "ਵ", y: "ਯ", z: "ਜ਼",
            ch: "ਚ", sh: "ਸ਼", th: "ਥ", ph: "ਫ", wh: "ਵ", kh: "ਖ", gh: "ਘ" },
    mat:  { a: "", aa: "ਾ", i: "ਿ", ii: "ੀ", u: "ੁ", uu: "ੂ", e: "ੇ", ai: "ੈ", o: "ੋ", au: "ੌ" },
    ind:  { a: "ਅ", aa: "ਆ", i: "ਇ", ii: "ਈ", u: "ਉ", uu: "ਊ", e: "ਏ", ai: "ਐ", o: "ਓ", au: "ਔ" },
    halant: "੍",
    anus: "ੰ"
  }
};

var VOWEL_LETTERS = "aeiou";
var VOWEL_DIGRAPHS = [
  ["ee", "ii"], ["ea", "ii"], ["ie", "ii"], ["oo", "uu"], ["ou", "au"], ["ow", "au"],
  ["oa", "o"], ["ai", "e"], ["ay", "e"], ["ei", "e"], ["ey", "e"], ["oi", "ai"], ["oy", "ai"],
  ["au", "au"], ["aw", "au"], ["ui", "uu"]
];
var CONS_DIGRAPHS = [
  ["tch", ["ch"]], ["ch", ["ch"]], ["sh", ["sh"]], ["th", ["th"]], ["ph", ["ph"]], ["wh", ["wh"]],
  ["kh", ["kh"]], ["gh", ["gh"]], ["ck", ["k"]], ["qu", ["k", "w"]], ["x", ["k", "s"]]
];

// Splits one English word into consonant and vowel tokens.
function tokenizeWord(w) {
  var toks = [];
  var i = 0, n = w.length, vowelSeen = false;
  while (i < n) {
    var ch = w.charAt(i);
    var prev = i > 0 ? w.charAt(i - 1) : "";
    var rest = w.substr(i);
    var prevIsVowel = VOWEL_LETTERS.indexOf(prev) !== -1;

    // Silent final "e" (apple, rice, make)
    if (ch === "e" && i === n - 1 && i > 0 && !prevIsVowel) { i++; continue; }
    // Final "y" after a consonant sounds like "ee" (candy, party)
    if (ch === "y" && i === n - 1 && i > 0 && !prevIsVowel) {
      toks.push({ t: "V", v: "ii" }); vowelSeen = true; i++; continue;
    }

    // "ea" before "d" is a short e (bread, head)
    if (rest.indexOf("ea") === 0 && w.charAt(i + 2) === "d") {
      toks.push({ t: "V", v: "e" }); vowelSeen = true; i += 2; continue;
    }

    // Vowel pairs (tea, moon, cow)
    var done = false;
    for (var d = 0; d < VOWEL_DIGRAPHS.length && !done; d++) {
      if (rest.indexOf(VOWEL_DIGRAPHS[d][0]) === 0) {
        var vv = VOWEL_DIGRAPHS[d][1];
        if (VOWEL_DIGRAPHS[d][0] === "ow" && i + 2 === n) vv = "o"; // "yellow", "tomato" end
        toks.push({ t: "V", v: vv }); vowelSeen = true; i += 2; done = true;
      }
    }
    if (done) continue;

    // Single vowels: the first "a" is short (banana -> ba), later "a" sounds long (na -> ना)
    if (VOWEL_LETTERS.indexOf(ch) !== -1) {
      // Vowel + one consonant + silent final "e" is long: cake, make, rice, time
      var longMap = { a: "e", i: "ai", u: "uu" };
      var longHere = (i === n - 3 && w.charAt(n - 1) === "e" && VOWEL_LETTERS.indexOf(w.charAt(i + 1)) === -1);
      if (longHere && longMap[ch]) {
        toks.push({ t: "V", v: longMap[ch] }); vowelSeen = true; i++; continue;
      }
      var v1 = (ch === "a") ? (vowelSeen ? "aa" : "a") : ch;
      toks.push({ t: "V", v: v1 }); vowelSeen = true; i++; continue;
    }

    // "ng" becomes a nasal (mango -> मंगो)
    if (rest.indexOf("ng") === 0) { toks.push({ t: "C", k: "g", nasal: true }); i += 2; continue; }

    // Consonant pairs (chicken, shop, think, phone)
    for (var c = 0; c < CONS_DIGRAPHS.length && !done; c++) {
      var pat = CONS_DIGRAPHS[c][0];
      if (rest.indexOf(pat) === 0) {
        var parts = CONS_DIGRAPHS[c][1];
        for (var p = 0; p < parts.length; p++) toks.push({ t: "C", k: parts[p] });
        i += pat.length; done = true;
      }
    }
    if (done) continue;

    // Doubled consonants are read once (apple, ball)
    if (i > 0 && prev === ch) { i++; continue; }

    var key = ch;
    if (ch === "c") key = (["e", "i", "y"].indexOf(w.charAt(i + 1)) !== -1) ? "s" : "k";
    if (ch === "q") key = "k";
    toks.push({ t: "C", k: key });
    i++;
  }
  return toks;
}

// Turns tokens into script text. A consonant followed by a vowel takes that vowel's sign;
// a consonant followed by another consonant gets a halant (virama).
function buildScript(toks, S) {
  var out = "";
  for (var k = 0; k < toks.length; k++) {
    var tk = toks[k];
    if (tk.t === "V") { out += S.ind[tk.v]; continue; }
    if (tk.nasal) out += S.anus;
    out += S.cons[tk.k];
    var nx = toks[k + 1];
    if (nx && nx.t === "V") { out += S.mat[nx.v]; k++; }
    else if (nx && nx.t === "C") { out += S.halant; }
  }
  return out;
}

// Converts only the English letter runs; spaces, numbers and symbols are kept.
function transliterate(text, S) {
  return text.replace(/[a-zA-Z]+/g, function (word) {
    return buildScript(tokenizeWord(word.toLowerCase()), S);
  });
}

var defaultItems = [
  { id: 1, cat: "Ration", en: "Atta (Wheat Flour)", hi: "आटा", pa: "ਆਟਾ (ਕਣਕ)", qty: "5 kg", selected: false },
  { id: 2, cat: "Ration", en: "Basmati Rice", hi: "बासमती चावल", pa: "ਬਾਸਮਤੀ ਚੌਲ", qty: "2 kg", selected: false },
  { id: 3, cat: "Ration", en: "Toor / Arhar Dal", hi: "अरहर दाल", pa: "ਅਰਹਰ ਦਾਲ", qty: "1 kg", selected: false },
  { id: 4, cat: "Ration", en: "Moong Dal", hi: "मूंग दाल", pa: "ਮੂੰਗੀ ਦੀ ਦਾਲ", qty: "500 g", selected: false },
  { id: 5, cat: "Ration", en: "Chana Dal", hi: "चना दाल", pa: "ਛੋਲਿਆਂ ਦੀ ਦਾਲ", qty: "500 g", selected: false },
  { id: 6, cat: "Ration", en: "Sugar (Cheeni)", hi: "चीनी", pa: "ਖੰਡ", qty: "2 kg", selected: false },
  { id: 7, cat: "Ration", en: "Tea Leaves (Chai Patti)", hi: "चाय पत्ती", pa: "ਚਾਹ ਪੱਤੀ", qty: "500 g", selected: false },
  { id: 8, cat: "Ration", en: "Cooking / Mustard Oil", hi: "सरसों / खाना पकाने का तेल", pa: "ਸਰ੍ਹੋਂ / ਖਾਣਾ ਬਣਾਉਣ ਵਾਲਾ ਤੇਲ", qty: "1 L", selected: false },
  { id: 9, cat: "Ration", en: "Desi Ghee", hi: "देसी घी", pa: "ਦੇਸੀ ਘਿਓ", qty: "1 kg", selected: false },
  { id: 10, cat: "Masale", en: "Haldi Powder", hi: "हल्दी पाउडर", pa: "ਹਲਦੀ ਪਾਊਡਰ", qty: "250 g", selected: false },
  { id: 11, cat: "Masale", en: "Lal Mirch Powder", hi: "लाल मिर्च पाउडर", pa: "ਲਾਲ ਮਿਰਚ ਪਾਊਡਰ", qty: "250 g", selected: false },
  { id: 12, cat: "Masale", en: "Dhaniya Powder", hi: "धनिया पाउडर", pa: "ਧਨੀਆ ਪਾਊਡਰ", qty: "250 g", selected: false },
  { id: 13, cat: "Masale", en: "Jeera (Cumin)", hi: "जीरा", pa: "ਜ਼ੀਰਾ", qty: "100 g", selected: false },
  { id: 14, cat: "Masale", en: "Salt (Namak)", hi: "नमक", pa: "ਲੂਣ (ਨਮਕ)", qty: "1 pkt", selected: false },
  { id: 15, cat: "Sabzi", en: "Aloo (Potato)", hi: "आलू", pa: "ਆਲੂ", qty: "2 kg", selected: false },
  { id: 16, cat: "Sabzi", en: "Pyaz (Onion)", hi: "प्याज़", pa: "ਪਿਆਜ਼", qty: "2 kg", selected: false },
  { id: 17, cat: "Sabzi", en: "Tamatar (Tomato)", hi: "टमाटर", pa: "ਟਮਾਟਰ", qty: "1 kg", selected: false },
  { id: 18, cat: "Sabzi", en: "Adrak & Lehsun", hi: "अदरक और लहसुन", pa: "ਅਦਰਕ ਤੇ ਲਸਣ", qty: "250 g", selected: false },
  { id: 19, cat: "Sabzi", en: "Hari Mirch & Dhaniya", hi: "हरी मिर्च और हरा धनिया", pa: "ਹਰੀ ਮਿਰਚ ਤੇ ਹਰਾ ਧਨੀਆ", qty: "100 g", selected: false },
  { id: 20, cat: "Dairy", en: "Milk (Doodh)", hi: "दूध", pa: "ਦੁੱਧ", qty: "1 L", selected: false },
  { id: 21, cat: "Dairy", en: "Dahi (Curd)", hi: "दही", pa: "ਦਹੀਂ", qty: "500 g", selected: false },
  { id: 22, cat: "Dairy", en: "Paneer", hi: "पनीर", pa: "ਪਨੀਰ", qty: "250 g", selected: false },
  { id: 23, cat: "Dairy", en: "Bread / Butter", hi: "ब्रेड / मक्खन", pa: "ਬ੍ਰੈੱਡ / ਮੱਖਣ", qty: "1 pkt", selected: false }
];

var quantities = ["100 g", "250 g", "500 g", "1 kg", "2 kg", "5 kg", "10 kg", "500 ml", "1 L", "1 pkt", "2 pkt", "1 doz"];
var catKeys = ["All", "Selected", "Ration", "Masale", "Sabzi", "Dairy"];

var ITEMS_KEY = "kirana_items_v4";
var SEEN_KEY = "kirana_seen_defaults_v1";
var LANG_KEY = "kirana_lang";

var lang = "en";
var currentTab = "All";
var items = [];

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function readJSON(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; }
}

function writeJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
}

function cloneItem(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function defaultIds() {
  return defaultItems.map(function (d) { return d.id; });
}

// Restores saved language and list. New default items from future updates are added,
// but defaults the user deleted are not brought back.
function loadState() {
  try {
    var savedLang = localStorage.getItem(LANG_KEY);
    if (savedLang && uiText[savedLang]) lang = savedLang;
  } catch (e) {}

  var saved = readJSON(ITEMS_KEY);
  var seen = readJSON(SEEN_KEY);

  if (Array.isArray(saved) && saved.length > 0) {
    items = saved;
    if (!Array.isArray(seen)) {
      seen = defaultIds();
    } else {
      defaultItems.forEach(function (d) {
        if (seen.indexOf(d.id) === -1) {
          items.push(cloneItem(d));
          seen.push(d.id);
        }
      });
    }
  } else {
    items = defaultItems.map(cloneItem);
    seen = defaultIds();
  }

  writeJSON(SEEN_KEY, seen);
  writeJSON(ITEMS_KEY, items);
}

function setLang(newLang) {
  lang = newLang;
  try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  render();
}

function setTab(newTab) {
  currentTab = newTab;
  render();
}

function save() {
  writeJSON(ITEMS_KEY, items);
  render();
}

function toggleItem(id) {
  items.forEach(function (it) {
    if (it.id === id) it.selected = !it.selected;
  });
  save();
}

// First tap asks "Sure?", second tap deletes. Avoids confirm(), which some browsers block.
var pendingDeleteId = null;
function deleteItem(id) {
  if (pendingDeleteId !== id) {
    pendingDeleteId = id;
    render();
    return;
  }
  pendingDeleteId = null;
  items = items.filter(function (it) { return it.id !== id; });
  save();
}

function changeQty(id, val) {
  items.forEach(function (it) {
    if (it.id === id) {
      it.qty = val;
      it.selected = true;
    }
  });
  save();
}

function addCustom() {
  var input = document.getElementById("customItem");
  var name = input.value.trim();
  if (!name) return;
  var targetCat = (currentTab === "All" || currentTab === "Selected") ? "Ration" : currentTab;
  var translated = translateCustom(name);
  items.unshift({
    id: Date.now(),
    cat: targetCat,
    en: translated.en,
    hi: translated.hi,
    pa: translated.pa,
    qty: "1 pkt",
    selected: true
  });
  input.value = "";
  save();
}

function clearAll() {
  items.forEach(function (it) { it.selected = false; });
  save();
}

function showPanel(html) {
  var p = document.getElementById("panel");
  p.innerHTML = html + '<button type="button" class="panel-close" onclick="hidePanel()">✕</button>';
  p.style.display = "block";
}

function hidePanel() {
  var p = document.getElementById("panel");
  p.style.display = "none";
  p.innerHTML = "";
}

// Shows the message with a copy button and a real WhatsApp link (a tapped link is not blocked).
function showWaPanel(text) {
  var t = uiText[lang] || uiText.en;
  showPanel(
    '<div class="panel-title">' + esc(t.waPanelTitle) + "</div>" +
    '<textarea id="waText" readonly rows="6">' + esc(text) + "</textarea>" +
    '<div class="panel-row">' +
      '<button type="button" class="panel-btn" onclick="copyWaText()">' + esc(t.waCopy) + "</button>" +
      '<a class="panel-btn panel-link" href="https://wa.me/?text=' + encodeURIComponent(text) +
        '" target="_blank" rel="noopener">' + esc(t.waOpen) + "</a>" +
    "</div>"
  );
}

function copyWaText() {
  var t = uiText[lang] || uiText.en;
  var text = document.getElementById("waText").value;
  var btn = document.querySelector(".panel-btn");
  function done() { if (btn) btn.innerText = t.waCopied; }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(done); });
  } else {
    fallbackCopy(done);
  }
}

function fallbackCopy(done) {
  var ta = document.getElementById("waText");
  ta.focus();
  ta.select();
  try { document.execCommand("copy"); done(); } catch (e) {}
}

function sendWhatsApp() {
  var picked = items.filter(function (it) { return it.selected; });
  var t = uiText[lang] || uiText.en;
  if (picked.length === 0) {
    showPanel('<div class="panel-title">' + esc(t.alertEmpty) + "</div>");
    return;
  }
  var lines = [t.waHeader, ""];
  picked.forEach(function (it, i) {
    var displayName = it[lang] || it.en;
    lines.push((i + 1) + ". " + displayName + " — *" + it.qty + "*");
  });
  var text = lines.join(NL);

  if (navigator.share) {
    navigator.share({ text: text }).catch(function (err) {
      if (err && err.name !== "AbortError") showWaPanel(text);
    });
  } else {
    showWaPanel(text);
  }
}

function render() {
  var t = uiText[lang] || uiText.en;
  document.getElementById("appTitle").innerText = t.title;
  document.getElementById("appSub").innerText = t.sub;
  document.getElementById("customItem").placeholder = t.placeholder;
  document.getElementById("addBtn").innerText = t.add;
  document.getElementById("clearBtn").innerText = t.clear;
  document.getElementById("waLabel").innerText = t.wa;

  ["en", "hi", "pa"].forEach(function (l) {
    var btn = document.getElementById("btn-" + l);
    if (btn) btn.className = "lang-btn" + (lang === l ? " active" : "");
  });

  var tabsHtml = "";
  catKeys.forEach(function (key) {
    tabsHtml += '<button type="button" class="tab ' + (currentTab === key ? "active" : "") +
      '" onclick="setTab(\'' + key + '\')">' + esc(t.cats[key]) + "</button>";
  });
  document.getElementById("tabs").innerHTML = tabsHtml;

  var listHtml = "";
  var selectedCount = 0;

  items.forEach(function (item) {
    if (item.selected) selectedCount++;
    if (currentTab === "Selected" && !item.selected) return;
    if (currentTab !== "All" && currentTab !== "Selected" && item.cat !== currentTab) return;

    var mainTitle = esc(item[lang] || item.en);
    var subTitle;
    if (item.en !== item.hi || item.en !== item.pa) {
      subTitle = (lang === "en") ? esc(item.hi + " • " + item.pa) : esc(item.en);
    } else {
      subTitle = esc(t.cats[item.cat] || item.cat);
    }

    var qtyList = quantities.slice();
    if (qtyList.indexOf(item.qty) === -1) qtyList.unshift(item.qty);

    var optsHtml = "";
    qtyList.forEach(function (q) {
      optsHtml += '<option value="' + esc(q) + '"' + (item.qty === q ? " selected" : "") + ">" + esc(q) + "</option>";
    });

    listHtml +=
      '<div class="card ' + (item.selected ? "selected" : "") + '">' +
        '<div class="item-info" onclick="toggleItem(' + item.id + ')">' +
          '<div class="item-name">' + mainTitle + "</div>" +
          '<div class="item-sub">' + subTitle + "</div>" +
        "</div>" +
        '<div class="qty-controls">' +
          '<select aria-label="Quantity" onchange="changeQty(' + item.id + ', this.value)">' + optsHtml + "</select>" +
          '<button type="button" class="check-btn" aria-label="Select item" onclick="toggleItem(' + item.id + ')">' +
            (item.selected ? "✓" : "+") + "</button>" +
          '<button type="button" class="del-btn' + (pendingDeleteId === item.id ? " sure" : "") +
            '" aria-label="Delete item" onclick="deleteItem(' + item.id + ')">' +
            (pendingDeleteId === item.id ? esc(t.delSure) : "🗑️") + "</button>" +
        "</div>" +
      "</div>";
  });

  document.getElementById("itemList").innerHTML = listHtml;
  document.getElementById("count").innerText = selectedCount;
}

loadState();
window.onload = render;
