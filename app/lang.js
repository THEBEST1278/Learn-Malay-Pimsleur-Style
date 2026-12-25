// The language this app teaches: Malay. Everything the engine (app.js) needs to know about it is here.
//
// The pronunciation guide is made here from the spelling: Malay is written almost exactly as it is said. The guide
// spells each word with English letters, the stressed syllable in capitals:
// terima kasih tuh-REE-muh KA-seeh, selamat pagi suh-LA-mat PA-gee.
//   c is ch, ng is the ng of sing (dengan duh-NGAN), ngg is the ng-g of finger, sy is sh;
//   i is ee, u is oo; an a at the very end of a word fades to uh (saya SA-yuh); ai at the end is as in Thai, au is ow.
// The one thing the spelling hides: e is two sounds. Most are a weak uh (besar buh-SAR); some are a clear
// eh (boleh BO-leh). The words with a clear e are listed in CLEAR, written with é.
// The stress is light, on the last syllable but one; when that one has the weak e, it moves to the last.
(function () {
  const VOW = 'aeéiou';
  const isV = c => VOW.includes(c);
  const lower = s => String(s).toLowerCase();
  const upper = s => String(s).toUpperCase();

  // Words with a clear e (eh), marked é.
  const CLEAR = `
    boléh boléhlah teh téh héllo hélo ésok téngok béza réhat réhatlah restoran réstoran résit télefon télefonlah hotél bég kad stésén kémpin perempuan méja
    keréta geréja mérah Ipoh yésus belok bélok séwa mésej batéri féri tékan végetarian séluar kék comél tékси téksi kemeja keméja
    kaséh otéh nenek nénék péndék mésin seléséma léwat keléna méréka meréka jéti ménu dompét jendéla léna rambutan sén oké okéy apoték sélésa serius sérius
  `.split(/\s+/).filter(Boolean);
  const plain = s => s.replace(/é/g, 'e');
  const ACUTE = Object.fromEntries(CLEAR.map(w => [plain(w), w]));
  // Words whose syllables the rules below get wrong: the syllables as written, the stressed one in capitals.
  const SPLIT = {
    assalamualaikum: 'as-sa-la-mu-a-LAI-kum', waalaikumsalam: 'wa-a-lai-kum-sa-LAM', alhamdulillah: 'al-ham-du-LIL-lah', bagaimanapun: 'ba-gai-ma-na-PUN', bagaimana: 'ba-gai-MA-na',
    mulanya: 'mu-LA-nya', memberkati: 'mem-ber-KA-ti', cantiknya: 'can-TIK-nya', tentulah: 'ten-TU-lah',
  };
  // Words said other than their letters suggest: the guide, then after | the same syllables as written.
  const SAID = {
    malaysia: 'muh-LAY-syuh|ma-lay-sia', wi: 'wai', fi: 'fai', atm: 'ay-tee-EM|a-t-m', lrt: 'el-ahr-TEE|l-r-t', kl: 'kay-EL|k-l', sim: 'sim', ais: 'ais',
    allah: 'al-LAH|al-lah', insya: 'IN-shah|in-sya', filem: 'FEE-luhm|fi-lem', idea: 'ai-DEE-uh|i-de-a', serius: 'SEE-ree-us|se-ri-us', bir: 'beer', tan: 'tan', aircond: 'EH-kon|air-cond',
    encik: 'uhn-CHEEK|en-cik', london: 'LUN-duhn|lon-don', badminton: 'BAD-min-tuhn|bad-min-ton', platform: 'PLAT-form|plat-form', krismas: 'KREES-mas|kris-mas', geylang: 'gay-LANG|gey-lang', hey: 'hay', line: 'lain', saiz: 'saiz', okey: 'o-KAY|o-key', vegetarian: 'veh-juh-TEH-ree-uhn|ve-ge-ta-ri-an', komputer: 'kom-PYOO-tuhr|kom-pu-ter', filemnya: 'fee-LUHM-nyuh|fi-lem-nya',
  };

  // ---- letters to sounds ----
  // Each sound: { s: the letters it is written with, c: the sound, v: is it a vowel }.
  function sounds(w) {
    const out = [];
    for (let i = 0; i < w.length; i++) {
      const two = w.slice(i, i + 2);
      if (['ng', 'ny', 'sy', 'kh'].includes(two)) { out.push({ s: two, c: two, v: false }); i++; continue; }
      if (w[i] === "'" || w[i] === '’') { if (out.length) out[out.length - 1].s += w[i]; continue; }
      out.push({ s: w[i], c: w[i], v: isV(w[i]) });
    }
    // ai, au, oi at the end of a word are one sound (pantai, pulau), but not in the short words mau, bau
    const n = out.length;
    if (n > 3 && out[n - 2].v && ['ai', 'au', 'oi'].includes(out[n - 2].c + out[n - 1].c)) {
      const last = out.pop();
      out[n - 2] = { s: out[n - 2].s + last.s, c: out[n - 2].c + last.c, v: true };
    }
    return out;
  }
  // Syllables: one consonant between vowels starts the next syllable (se-la-mat); two are split
  // (pin-tu); of three, the last two start it (is-tri, Ing-gris). Two vowels are two syllables (a-ir).
  function split(t) {
    const nuc = t.map((x, i) => (x.v ? i : -1)).filter(i => i >= 0);
    const cuts = [];
    for (let j = 0; j + 1 < nuc.length; j++) {
      const a = nuc[j], b = nuc[j + 1], n = b - a - 1;
      cuts.push(n === 0 ? b : n >= 3 ? a + 2 : b - 1);
    }
    return cuts;
  }
  const SOUND = { c: 'ch', sy: 'sh', a: 'a', e: 'uh', i: 'ee', o: 'o', u: 'oo', ai: 'ai', au: 'ow', oi: 'oy', v: 'v', x: 'ks', q: 'k' };
  // the a at the very end of a word is a weak uh: saya SA-yuh
  const spell = (t, k, last) => (last && t[k].c === 'a' && k === t.length - 1 ? 'uh' : t[k].c === 'é' ? (t[k + 1] && t[k + 1].c === 'h' ? 'e' : 'eh') : SOUND[t[k].c] !== undefined ? SOUND[t[k].c] : t[k].c);

  function syllablesOf(word) {
    const bare = lower(word).replace(/['’]/g, '');
    if (SAID[bare]) {
      const [guide, letters] = SAID[bare].split('|');
      const g = guide.split('-'), l = (letters || bare).split('-');
      let pos = 0;
      return g.map((s, i) => {
        const ch = g.length === 1 ? word : word.slice(pos, pos + l[i].length);
        pos += (l[i] || '').length;
        return { ch, text: s.toLowerCase(), stressed: g.length < 2 || s !== s.toLowerCase() };
      });
    }
    let groups, st = -1;
    if (SPLIT[bare]) {
      const sy = SPLIT[bare].split('-');
      st = sy.findIndex(s => s !== lower(s));
      groups = sy.map(s => sounds(lower(s) + '|').slice(0, -1)).map(g => {
        // ai, au in one given syllable are one sound
        const out = [];
        for (const x of g) { const p = out[out.length - 1]; if (p && p.v && x.v) out[out.length - 1] = { s: p.s + x.s, c: p.c + x.c, v: true }; else out.push(x); }
        return out;
      });
    } else {
      const t = sounds(ACUTE[bare] || bare);
      const bounds = [0, ...split(t), t.length];
      groups = [];
      for (let j = 0; j + 1 < bounds.length; j++) groups.push(t.slice(bounds[j], bounds[j + 1]));
    }
    const n = groups.length;
    if (st < 0) st = n < 2 ? 0 : groups[n - 2].some(x => x.c === 'e') ? n - 1 : n - 2;
    let pos = 0;
    return groups.map((g, j) => {
      const len = g.reduce((a, x) => a + x.s.length, 0);
      const ch = word.slice(pos, pos + len);
      pos += len;
      return { ch, text: g.map((x, k) => spell(g, k, n > 1 && j === n - 1)).join(''), stressed: j === st };
    });
  }
  // One word in the guide: its syllables joined with hyphens, the stressed one in capitals.
  function word(wd) {
    if (!/[a-z]/i.test(wd)) return wd;
    return wd.split('-').filter(Boolean).map(p => {
      const s = syllablesOf(p);
      return s.map(x => (s.length > 1 && x.stressed ? x.text.toUpperCase() : x.text)).join('-');
    }).join('-');
  }
  // Names keep their capital when they start a sentence (any other capital there is lowered, so a word
  // has one recording and one meaning however it is written). tools/ms.py reads this list too.
  const NAMES = ['amir', 'aina', 'hakim', 'siti', 'aminah', 'ali', 'tan', 'malaysia', 'melayu', 'kuala', 'pulau pinang', 'langkawi', 'melaka', 'ipoh', 'sabah', 'sarawak', 'london', 'amerika', 'inggeris', 'tuhan', 'allah', 'insya-allah', 'yesus', 'kristus', 'alkitab', 'isnin', 'selasa', 'rabu', 'khamis', 'jumaat', 'sabtu', 'ahad', 'natal', 'krismas', 'raya', 'wi-fi', 'perhentian'];
  const LET = 'A-Za-z';
  const WORD = new RegExp(`[${LET}]+(?:['’][${LET}]+)?(?:-[${LET}]+)*`, 'g');

  const api = {
    code: 'ms',
    bcp47: 'ms-MY',
    name: 'Malay',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Osman and Yasmin, until native
    // recordings replace them).
    speakers: { male: 'Amir', female: 'Aina' },
    testPhrase: 'Selamat pagi! Apa khabar?',
    notLetters: new RegExp(`[^${LET}'’-]`, 'g'),
    wordRe: new RegExp(`[${LET}]`),
    // The guide has one unit per word.
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    lower,
    upper,
    // Speech recognition: compare without capitals or punctuation.
    speechNorm: s => lower(s).replace(/[\s.,!?…'’"“”«»:;()—–-]/g, ''),
    syncUrl: 'https://learn-malay-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` spell the sound of the card `it` (it.spell: the ways
    // to write it, e.g. ['ng']).
    part(it, text) {
      const on = [...text].map(() => false);
      const low = lower(text);
      for (const s of it.spell || [lower(it.th)]) {
        let i = low.indexOf(s);
        while (i >= 0) { for (let k = i; k < i + s.length; k++) on[k] = true; i = low.indexOf(s, i + 1); }
      }
      return on;
    },

    // The Sounds tab: what the letters say, and how words are built.
    letters: {
      tab: 'Sounds',
      kinds: { vowel: 'sound', cons: 'sound', end: 'sound', spell: 'spelling' },
      intro: k => 'This is said like this:',
      ask: k => 'How do you say this?',
      which: k => 'Which letters spell this sound? Picture them.',
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} sounds, a few new ones each round`,
      spoken: true,
      today: 'Five minutes on Malay sounds and spelling.',
    },

    // The pronunciation guide: English letters, one unit per word, the stressed syllable in capitals.
    romanize(text) {
      return String(text || '').replace(WORD, w => word(w)).replace(/[“”]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself, with the capital lowered when it
    // is only there because the sentence starts (not for names).
    wordKey(text, from, to) {
      const w = text.slice(from, to).replace(api.notLetters, '').replace(/^[-'’]+|[-'’]+$/g, '');
      const at = from + Math.max(0, text.slice(from, to).search(api.wordRe));
      const before = text.slice(0, at).replace(/[\s"“”'()—–-]+$/, '');
      const starts = !before || /[.!?…:]$/.test(before);
      const bare = lower(w).replace(/['’].*$/, '');
      return starts && /^[A-Z]/.test(w) && !NAMES.includes(bare) && !/^[A-Z]{2,}$/.test(w) ? lower(w.charAt(0)) + w.slice(1) : w;
    },
    // Syllables of a word: [{ ch, text, stressed }] (ch as written, text in the guide).
    syllables(w) { return syllablesOf(w); },
    word,

    // Malay does not change for a man or a woman, speaking or spoken to. The forms below are kept for
    // the learner's own name in the lessons ({Budi|Sari}) and for Pak and Bu, Mas and Mbak ({>Pak|Bu}).
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
