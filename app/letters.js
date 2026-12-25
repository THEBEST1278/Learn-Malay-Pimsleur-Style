// Malay sounds and spelling, for the Sounds tab: the vowels (e is two sounds, and the last a fades), the consonants
// that surprise (c, ng, ny, sy), how words end, and the small endings.
//
// Each item is one sound.
//   th      – how it is written (shown big)
//   name    – a key word with it, said by the Malay voice
//   rom     – the key word in the pronunciation guide (from app/lang.js)
//   kind    – 'vowel', 'cons', 'end' or 'spell'
//   sound   – the sound in the guide, short: shown big on the card
//   say     – what the English narrator says about it
//   example – a phrase with it {th, en}
//   spell   – the letters that spell it, to light them up in the example
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (key, kind, th, name, sound, say, example, spell) => ({ id: 'L:' + key, th, name, kind, sound, say, example, spell: spell || [window.LANG.lower(th)] });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: "vowels", title: "Sounds 1 · The vowels",
        items: [
          S("a", "vowel", "a", "masa", "a", "A is a, as in father. At the very end of a word it fades to uh, the a of sofa: masa, time, is MA-suh; saya, I, is SA-yuh", ex("Apa khabar?", "How are you?")),
          S("i", "vowel", "i", "ini", "ee", "I is ee, as in see, but short", ex("Ini kawan saya.", "This is my friend.")),
          S("u", "vowel", "u", "buku", "oo", "U is oo, as in food, but short. Never the yoo of music", ex("Satu buku.", "One book.")),
          S("o", "vowel", "o", "kopi", "o", "O is o, with rounded lips, and it stays still: don't let it glide to oh-oo", ex("Kopi satu.", "One coffee.")),
          S("e-weak", "vowel", "e", "besar", "uh", "Most of the time e is a quick, weak uh, like the a of about: besar, big. In fast speech it almost disappears", ex("Sekejap!", "One moment!"), ["e"]),
          S("e-clear", "vowel", "é", "boleh", "eh", "In some words e is a clear eh, as in bed: boleh, can. The spelling doesn't show it, so learn it with the word: the guide always writes it eh", ex("Teh satu.", "One tea."), ["e"]),
          S("ai", "vowel", "ai", "pantai", "ai", "At the end of a word, a and i run together, as in Thai: pantai, the beach", ex("Jom ke pantai!", "Let's go to the beach!")),
          S("au", "vowel", "au", "pulau", "ow", "At the end of a word, a and u run together as ow, as in now: pulau, an island", ex("Pulau Pinang.", "Penang.")),
          S("two-vowels", "vowel", "a·i, a·u", "air", "a-ee", "Before a last consonant the two vowels are two syllables: air, water, is A-eer; laut, the sea, is LA-oot; baik, good, is BA-eek", ex("Air laut.", "Sea water."), ["ai", "au"]),
        ],
      },
      {
        key: "cons", title: "Sounds 2 · Consonants that surprise",
        items: [
          S("c", "cons", "c", "cepat", "ch", "C is always ch, as in church: cepat, quick, is chuh-PAT. Never k, never s", ex("Cantiknya!", "How beautiful!")),
          S("g", "cons", "g", "gigi", "g", "G is always hard, as in go, even before e and i: gigi, teeth", ex("Selamat pagi!", "Good morning!")),
          S("r", "cons", "r", "rumah", "r", "R is a light tap at the start. At the end of a word most Malaysians leave it out: besar sounds like buh-SAH", ex("Rumah besar.", "A big house.")),
          S("sy", "cons", "sy", "syukur", "sh", "Sy is sh, in words from Arabic: syukur, thanks to God; mesyuarat, a meeting", ex("Syabas!", "Well done!")),
          S("kh", "cons", "kh", "khabar", "kh", "Kh is the ch of Scottish loch, in words from Arabic. Many people just say h or k", ex("Khabar baik.", "I'm fine.")),
          S("ng", "cons", "ng", "dengan", "ng", "Ng is the end of sing, never with a g after it: dengan, with, is duh-NGAN", ex("Dengan susu.", "With milk.")),
          S("ngg", "cons", "ngg", "tinggal", "ng-g", "With a second g, you hear one: ngg is the ng-g of finger. Tinggal, to live, is TEENG-gal", ex("Saya tinggal di sini.", "I live here.")),
          S("ny", "cons", "ny", "banyak", "ny", "Ny is one sound, the ny of canyon: banyak, many; nyamuk, a mosquito", ex("Banyak nyamuk.", "There are a lot of mosquitoes.")),
        ],
      },
      {
        key: "ends", title: "Sounds 3 · How words end",
        items: [
          S("final-k", "end", "-k", "kakak", "k", "K at the end of a word is swallowed: stop the air in your throat, as in uh-oh, and never let the k out. Tak, not; kakak, a big sister", ex("Tak nak.", "I don't want to."), ["k"]),
          S("final-pt", "end", "-p, -t", "empat", "t", "P and t at the end of a word are only closed, not popped: empat, four; cukup, enough", ex("Empat tiket.", "Four tickets."), ["t"]),
          S("final-h", "end", "-h", "merah", "h", "H at the end of a word is a little breath, and it counts: merah, red; murah, cheap", ex("Rumah merah.", "A red house."), ["h"]),
          S("puff", "end", "p, t, k", "pintu", "p", "At the start of a word, p, t and k have no puff of air, as in English spin, still, skin", ex("Tolong tutup pintu.", "Please close the door."), ["p", "t", "k"]),
        ],
      },
      {
        key: "special", title: "Sounds 4 · What makes Malay Malay",
        items: [
          S("lah", "spell", "-lah", "bolehlah", "lah", "The little ending -lah makes a word softer and warmer. Bolehlah: all right then. It has moved into English too: OK lah!", ex("Marilah!", "Come on!"), ["lah"]),
          S("nya", "spell", "-nya", "namanya", "nya", "The ending -nya is his, her or its. After a describing word it is how…!: mahalnya, how expensive", ex("Sedapnya!", "How delicious!"), ["nya"]),
          S("twice", "spell", "×2", "jalan-jalan", "twice", "A word written twice is said twice. It can mean many, or a gentler, longer doing: jalan, to walk; jalan-jalan, to stroll", ex("Hati-hati!", "Careful!"), ["hati"]),
          S("stress", "spell", "se-LA-mat", "selamat", "suh-LA-mat", "The stress is light, on the last syllable but one. If that has the weak e, it goes to the last: puhr-GEE, buh-SAR. Get it wrong, and everyone still understands", ex("Selamat jalan!", "Goodbye!"), ["lam"]),
        ],
      },
    ],
  };

  // The pronunciation guide comes from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = window.LANG.romanize(it.name);
    it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
