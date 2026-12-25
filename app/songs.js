// Songs for the Song tab. Only words that are free to use: old songs whose writers died long ago, traditional
// children's songs, and a Bible verse from an old translation. (A modern song needs its writer's permission;
// one without it can still be "words only", with sections: [], teaching its vocabulary.)
//   sections: lines of th (Malay), en (meaning), gloss: [English, Malay] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: "ali",
    title: "Adik Ali",
    titleEn: "Little brother Ali",
    artist: "Traditional tune · words for this course",
    source: yt("Frere Jacques Bahasa Melayu lagu kanak-kanak"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "You already know the tune: Frère Jacques. The words are ones you can use tomorrow morning. The easiest place to start.",
    sections: [
      { name: "Song", lines: [
        { th: "adik Ali, adik Ali", en: "little brother Ali, little brother Ali", gloss: [["little brother", "adik"], ["Ali", "Ali"]] },
        { th: "masih tidur? masih tidur?", en: "still sleeping? still sleeping?", gloss: [["still", "masih"], ["sleeping", "tidur"]] },
        { th: "hari sudah pagi, hari sudah pagi", en: "it is morning already, it is morning already", gloss: [["it is", "hari"], ["already", "sudah"], ["morning", "pagi"]] },
        { th: "bangun, bangun!", en: "wake up, wake up!", gloss: [["wake up", "bangun"]] },
      ] },
    ],
    words: [
      { id: "song-still-sleep", en: "are you still sleeping?", th: "Awak masih tidur?" },
      { id: "song-already-morning", en: "it's morning already", th: "Hari sudah pagi." },
      { id: "song-wake", en: "wake up! get up!", th: "Bangun!" },
    ],
  },
  {
    id: "kakaktua",
    title: "Burung Kakak Tua",
    titleEn: "The cockatoo",
    artist: "Traditional",
    source: yt("Burung Kakak Tua lagu kanak-kanak"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Everyone from Penang to Papua knows it. The cockatoo is the kakak tua, the old big sister, and grandma has two teeth left.",
    sections: [
      { name: "Song", lines: [
        { th: "burung kakak tua", en: "the cockatoo bird", gloss: [["bird", "burung"], ["cockatoo", "kakak tua"]] },
        { th: "hinggap di jendela", en: "perches at the window", gloss: [["perches", "hinggap"], ["at", "di"], ["window", "jendela"]] },
        { th: "nenek sudah tua", en: "grandma is already old", gloss: [["grandma", "nenek"], ["already", "sudah"], ["old", "tua"]] },
        { th: "giginya tinggal dua", en: "only two of her teeth are left", gloss: [["teeth", "giginya"], ["left", "tinggal"], ["two", "dua"]] },
      ] },
    ],
    words: [
      { id: "song-bird", en: "a bird", th: "Burung." },
      { id: "song-window", en: "a window", th: "Tingkap." },
      { id: "song-old", en: "grandma is already old", th: "Nenek dah tua." },
      { id: "song-teeth", en: "teeth", th: "Gigi." },
    ],
  },
  {
    id: "sayang",
    title: "Rasa Sayang",
    titleEn: "The feeling of love",
    artist: "Traditional",
    source: yt("Rasa Sayang lagu rakyat"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Between the choruses anyone may put in a pantun, a verse of four lines: two about anything at all, only for the rhyme, and two that say what you mean. This is the best-loved one, and it fits a learner perfectly.",
    sections: [
      { name: "Chorus", lines: [
        { th: "rasa sayang, hey!", en: "I feel love, hey!", gloss: [["I feel", "rasa"], ["love", "sayang"], ["hey", "hey"]] },
        { th: "rasa sayang-sayang, hey!", en: "I feel so much love, hey!", gloss: [["I feel", "rasa"], ["love", "sayang-sayang"], ["hey", "hey"]] },
        { th: "hey, lihat nona jauh", en: "hey, see the young lady far away", gloss: [["hey", "hey"], ["see", "lihat"], ["young lady", "nona"], ["far away", "jauh"]] },
        { th: "rasa sayang-sayang, hey!", en: "I feel so much love, hey!", gloss: [["I feel", "rasa"], ["love", "sayang-sayang"], ["hey", "hey"]] },
      ] },
      { name: "The pantun", lines: [
        { th: "buah cempedak di luar pagar", en: "a jackfruit outside the fence", gloss: [["jackfruit", "buah cempedak"], ["outside", "di luar"], ["the fence", "pagar"]] },
        { th: "ambil galah tolong jolokkan", en: "take a pole, please knock it down", gloss: [["take", "ambil"], ["a pole", "galah"], ["please", "tolong"], ["knock it down", "jolokkan"]] },
        { th: "saya budak baru belajar", en: "I am a child who has just begun to learn", gloss: [["I am", "saya"], ["a child", "budak"], ["just", "baru"], ["to learn", "belajar"]] },
        { th: "kalau salah tolong tunjukkan", en: "if I am wrong, please show me", gloss: [["if", "kalau"], ["wrong", "salah"], ["please", "tolong"], ["show me", "tunjukkan"]] },
      ] },
    ],
    words: [
      { id: "song-just-learning", en: "I've just begun to learn", th: "Saya baru belajar." },
      { id: "song-if-wrong", en: "if I'm wrong, please show me", th: "Kalau salah, tolong tunjukkan." },
      { id: "song-outside", en: "outside", th: "Di luar." },
    ],
  },
  {
    id: "geylang",
    title: "Geylang Si Paku Geylang",
    titleEn: "Geylang, the fern of Geylang",
    artist: "Traditional · a song for going home",
    source: yt("Geylang Si Paku Geylang lagu rakyat"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "It is sung at the end of a party, when no one quite wants to leave. The first two lines are there for the sound. The last two say it: come, let’s go home together.",
    sections: [
      { name: "Song", lines: [
        { th: "geylang si paku geylang", en: "geylang, the fern of geylang", gloss: [["geylang", "geylang"], ["the fern", "paku"]] },
        { th: "geylang si rama-rama", en: "geylang, the butterfly", gloss: [["geylang", "geylang"], ["the butterfly", "rama-rama"]] },
        { th: "pulang, marilah pulang", en: "go home, come, let’s go home", gloss: [["go home", "pulang"], ["come", "marilah"]] },
        { th: "marilah pulang bersama-sama", en: "come, let’s go home together", gloss: [["come", "marilah"], ["go home", "pulang"], ["together", "bersama-sama"]] },
      ] },
    ],
    words: [
      { id: "song-go-home", en: "let's go home", th: "Jom pulang." },
      { id: "song-together", en: "together", th: "Bersama-sama." },
      { id: "song-butterfly", en: "a butterfly", th: "Rama-rama." },
    ],
  },
  {
    id: "mazmur",
    title: "Tuhan ialah gembalaku",
    titleEn: "Psalm 23",
    artist: "Psalm 23 · in plain Malay, written for this course",
    source: '',
    video: '',
    about: "The Lord is my shepherd, in simple words of today. Read slowly, and let each phrase rest.",
    sections: [
      { name: "Verses 1 and 2", lines: [
        { th: "Tuhan ialah gembalaku", en: "the Lord is my shepherd", gloss: [["the Lord", "Tuhan"], ["is", "ialah"], ["my shepherd", "gembalaku"]] },
        { th: "aku tidak kekurangan apa-apa", en: "I do not lack anything", gloss: [["I", "aku"], ["not", "tidak"], ["lack", "kekurangan"], ["anything", "apa-apa"]] },
        { th: "Dia membaringkan aku di padang hijau", en: "he lets me lie down in green fields", gloss: [["he", "Dia"], ["lie down", "membaringkan"], ["me", "aku"], ["in", "di"], ["green", "hijau"], ["fields", "padang"]] },
        { th: "Dia memimpin aku ke air yang tenang", en: "he leads me to quiet water", gloss: [["he", "Dia"], ["leads", "memimpin"], ["me", "aku"], ["to", "ke"], ["quiet", "tenang"], ["water", "air"]] },
      ] },
    ],
    words: [
      { id: "song-shepherd", en: "a shepherd", th: "Gembala." },
      { id: "song-calm", en: "calm, quiet", th: "Tenang." },
      { id: "song-field", en: "a green field", th: "Padang hijau." },
      { id: "song-anything", en: "nothing, not anything", th: "Tak ada apa-apa." },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
