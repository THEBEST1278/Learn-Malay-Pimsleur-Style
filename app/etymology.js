// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Malay, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course, in small letters.
// Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  "selamat": { en: "safe, well", parts: [["salāmat", null, "safety, peace (Arabic)"]], note: "The same root as salaam." },
  "terima": { en: "to receive", parts: [["terima", null, "to receive"], ["kasih", null, "love"]], note: "With kasih, love, it makes thank you." },
  "matahari": { en: "the sun", parts: [["mata", null, "an eye"], ["hari", null, "a day"]], note: "The eye of the day." },
  "tandas": { en: "a toilet", parts: [["tandas", null, "an old word for a privy"]] },
  "sekejap": { en: "a moment", parts: [["se", null, "one"], ["kejap", null, "a blink"]], note: "One blink." },
  "sebelas": { en: "eleven", parts: [["se", null, "one"], ["belas", null, "-teen"]] },
  "seratus": { en: "a hundred", parts: [["se", null, "one"], ["ratus", null, "a hundred"]] },
  "seribu": { en: "a thousand", parts: [["se", null, "one"], ["ribu", null, "a thousand"]] },
  "ringgit": { en: "ringgit", parts: [["ringgit", null, "jagged"]], note: "Old silver coins had a jagged edge." },
  "makanan": { en: "food", parts: [["makan", null, "to eat"], ["an", null, "(a thing)"]] },
  "tempahan": { en: "a reservation", parts: [["tempah", null, "to order ahead"], ["an", null, "(a thing)"]] },
  "perhentian": { en: "a stop", parts: [["per", null, "(a place)"], ["henti", null, "to stop"], ["an", null, "(a thing)"]] },
  "penerbangan": { en: "a flight", parts: [["terbang", null, "to fly"], ["pen…an", null, "(a doing)"]] },
  "perjalanan": { en: "a journey", parts: [["jalan", null, "a road, to walk"], ["per…an", null, "(a doing)"]] },
  "pelancong": { en: "a tourist", parts: [["lancong", null, "to travel for pleasure"], ["pe", null, "(a person who)"]] },
  "pelajar": { en: "a student", parts: [["ajar", null, "to teach"], ["pe", null, "(a person who)"]] },
  "belajar": { en: "to learn", parts: [["ajar", null, "to teach"], ["bel", null, "(doing it yourself)"]], note: "Teaching yourself." },
  "perempuan": { en: "a woman", parts: [["empu", null, "a master"], ["per…an", null, "(around it)"]] },
  "datuk": { en: "a grandfather", parts: [["datu", null, "a chief"]], note: "Also a title that the king gives." },
  "tahniah": { en: "congratulations", parts: [["tahni’a", null, "a good wish (Arabic)"]] },
  "khabar": { en: "news", parts: [["khabar", null, "news (Arabic)"]] },
  "masjid": { en: "a mosque", parts: [["sajada", null, "to bow down (Arabic)"]], note: "The place of bowing down." },
  "kedai": { en: "a shop", parts: [["kadai", null, "a shop (Tamil)"]] },
  "roti": { en: "bread", parts: [["roti", null, "bread (Hindi)"]] },
  "bahasa": { en: "a language", parts: [["bhāṣā", null, "speech (Sanskrit)"]] },
  "guru": { en: "a teacher", parts: [["guru", null, "a teacher (Sanskrit)"]] },
  "suami": { en: "a husband", parts: [["svāmī", null, "a master (Sanskrit)"]] },
  "almari": { en: "a cupboard", parts: [["armário", null, "a cupboard (Portuguese)"]] },
  "sekolah": { en: "a school", parts: [["escola", null, "a school (Portuguese)"]] },
  "minggu": { en: "a week", parts: [["domingo", null, "Sunday (Portuguese)"]], note: "From the Portuguese of Malacca: the day of the Lord." },
  "gereja": { en: "a church", parts: [["igreja", null, "a church (Portuguese)"]] },
  "mesyuarat": { en: "a meeting", parts: [["mashwara", null, "advice (Arabic)"]] },
  "pejabat": { en: "an office", parts: [["jabat", null, "to hold in the hand"], ["pe", null, "(a place, a person)"]] },
  "istana": { en: "a palace", parts: [["āsthāna", null, "a hall (Sanskrit)"]] },
  "bahagia": { en: "happy", parts: [["bhāgya", null, "good fortune (Sanskrit)"]] },
  "cuaca": { en: "the weather", parts: [["svaccha", null, "clear (Sanskrit)"]], note: "First it meant bright weather." },
  "sayang": { en: "to love; darling; a pity", parts: [["sayang", null, "love"]] },
  "segalanya": { en: "everything", parts: [["segala", null, "all"], ["nya", null, "(the)"]] },
  "kegemaran": { en: "a favourite", parts: [["gemar", null, "to like"], ["ke…an", null, "(a thing)"]] },
  "kesilapan": { en: "a mistake", parts: [["silap", null, "wrong"], ["ke…an", null, "(a thing)"]] },
  "semalam": { en: "yesterday", parts: [["se", null, "one"], ["malam", null, "night"]], note: "One night ago." },
};

// Word families: one piece, many words. Shown on the Words page.
window.ROOTS = [
  { root: "ajar", en: "teach", words: [["belajar", null, "to learn"], ["pelajar", null, "a student"], ["mengajar", null, "to teach"], ["pelajaran", null, "a lesson"]] },
  { root: "jalan", en: "a road", words: [["jalan-jalan", null, "to stroll"], ["perjalanan", null, "a journey"], ["berjalan", null, "to walk"], ["selamat jalan", null, "goodbye"]] },
  { root: "makan", en: "to eat", words: [["makanan", null, "food"], ["pemakan", null, "an eater"], ["dah makan?", null, "have you eaten?"]] },
  { root: "air", en: "water", words: [["air mata", null, "tears: eye water"], ["air laut", null, "sea water"], ["air terjun", null, "a waterfall"], ["mata air", null, "a spring"]] },
  { root: "hati", en: "the liver, the heart", words: [["hati-hati", null, "careful"], ["baik hati", null, "kind"], ["sakit hati", null, "hurt, offended"], ["buah hati", null, "a sweetheart"]] },
  { root: "mata", en: "an eye", words: [["matahari", null, "the sun"], ["air mata", null, "tears"], ["cermin mata", null, "glasses"], ["mata-mata", null, "a policeman: eyes"]] },
  { root: "rumah", en: "a house", words: [["rumah sakit", null, "a hospital, in Indonesia"], ["rumah panjang", null, "a longhouse"], ["rumah tangga", null, "a household"]] },
  { root: "orang", en: "a person", words: [["orang utan", null, "an orang-utan: a forest person"], ["seorang", null, "one person"], ["orang Melayu", null, "a Malay"], ["orang putih", null, "a white person"]] },
  { root: "Portuguese gifts", en: "from Malacca, 1511", words: [["almari", null, "a cupboard"], ["sekolah", null, "a school"], ["gereja", null, "a church"], ["mentega", null, "butter"], ["meja", null, "a table"], ["bendera", null, "a flag"]] },
  { root: "English cousins", en: "words in new clothes", words: [["teksi", null, "a taxi"], ["bas", null, "a bus"], ["polis", null, "police"], ["ais", null, "ice"], ["stesen", null, "a station"], ["telefon", null, "a telephone"], ["tiket", null, "a ticket"]] },
  { root: "words Malay gave the world", en: "from Malaysia", words: [["orang utan", null, "a forest person"], ["amuk", null, "amok"], ["kampung", null, "a village: compound"], ["buluh", null, "bamboo"], ["sago", null, "sago"], ["pandan", null, "pandan"]] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
