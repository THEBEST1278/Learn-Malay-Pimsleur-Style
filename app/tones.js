// Malay's part of the engine's tone tools (from the Thai course), which stay switched off: check() never
// finds a tone. What is used here:
//   CHANGES – Sounds › Word building: how Malay builds its words, one card for each pattern.
//   SOUNDS  – the pairs for Listen › Tricky sounds: words one sound apart; KINDS, their labels.
//   { key, title, note, words: [[Malay, pronunciation, meaning], ...] }   (pronunciation from app/lang.js)
// Every word should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const R = th => (typeof window !== 'undefined' && window.LANG ? window.LANG.romanize(th) : require('./lang.js').romanize(th));
  const W = (th, en) => [th, R(th), en];
  const CHANGES = [
    { key: 'order', title: 'First the thing, then the rest', note: 'What describes a thing comes after it, and so does its owner.',
      words: [W('rumah', 'a house'), W('rumah besar', 'a big house'), W('rumah saya', 'my house'), W('teh ais', 'iced tea'), W('orang Malaysia', 'a Malaysian')] },
    { key: 'not', title: 'Not, not yet, don’t', note: 'Four small words for no. Tak is for doing, bukan for things, belum is not yet, jangan is don’t.',
      words: [W('saya tahu', 'I know'), W('saya tak tahu', 'I don’t know'), W('bukan saya', 'not me'), W('belum lagi', 'not yet'), W('jangan risau', 'don’t worry')] },
    { key: 'time', title: 'Already, right now, will', note: 'The verb never changes. A small word in front puts it in time.',
      words: [W('saya makan', 'I eat'), W('saya dah makan', 'I’ve eaten'), W('saya tengah makan', 'I’m eating'), W('saya akan makan', 'I will eat'), W('saya belum makan', 'I haven’t eaten yet')] },
    { key: 'ber', title: 'Ber-: doing it yourself', note: 'Ber on the front makes a verb of having or doing.',
      words: [W('jalan', 'a road'), W('berjalan', 'to walk'), W('henti', 'a stop'), W('berhenti', 'to stop'), W('ajar', 'to teach'), W('belajar', 'to learn'), W('cakap', 'a word'), W('bercakap', 'to talk')] },
    { key: 'me', title: 'Me-: doing it to something', note: 'In writing and careful speech the verb gets me in front, and its first sound may change. At home people leave it off.',
      words: [W('baca', 'read'), W('membaca', 'to read'), W('masak', 'cook'), W('memasak', 'to cook'), W('tolong', 'help'), W('menolong', 'to help'), W('ajar', 'teach'), W('mengajar', 'to teach')] },
    { key: 'di', title: 'Di-: done to it', note: 'Di turns it round: what matters is what happens to the thing.',
      words: [W('buat', 'to make'), W('dibuat', 'made'), W('buka', 'to open'), W('dibuka', 'opened'), W('tulis', 'to write'), W('ditulis', 'written')] },
    { key: 'pe', title: 'Pe-: the one who', note: 'Pe makes the person who does it.',
      words: [W('ajar', 'to teach'), W('pelajar', 'a student'), W('lancong', 'to tour'), W('pelancong', 'a tourist'), W('main', 'to play'), W('pemain', 'a player'), W('nyanyi', 'to sing'), W('penyanyi', 'a singer')] },
    { key: 'an', title: '-an: the thing', note: 'An on the end makes a thing out of a doing.',
      words: [W('makan', 'to eat'), W('makanan', 'food'), W('minum', 'to drink'), W('minuman', 'a drink'), W('tulis', 'to write'), W('tulisan', 'writing'), W('tempah', 'to book'), W('tempahan', 'a booking')] },
    { key: 'kean', title: 'Ke- and -an together', note: 'They make an idea out of a describing word.',
      words: [W('silap', 'wrong'), W('kesilapan', 'a mistake'), W('sihat', 'healthy'), W('kesihatan', 'health'), W('baik', 'good'), W('kebaikan', 'goodness')] },
    { key: 'ter', title: 'Ter-: by accident', note: 'Ter says it happened by itself, or that it is the most.',
      words: [W('lupa', 'to forget'), W('terlupa', 'forgot, without meaning to'), W('tidur', 'to sleep'), W('tertidur', 'fell asleep'), W('besar', 'big'), W('terbesar', 'the biggest')] },
    { key: 'twice', title: 'Say it twice', note: 'Twice is many, or longer and gentler.',
      words: [W('buku', 'a book'), W('buku-buku', 'books'), W('jalan', 'to walk'), W('jalan-jalan', 'to stroll'), W('tengok', 'to look'), W('tengok-tengok', 'to look around'), W('sama', 'same'), W('sama-sama', 'you’re welcome')] },
    { key: 'nya', title: '-nya: his, hers, how…!', note: 'Nya is his, her, its, or the. After a describing word it is an exclamation.',
      words: [W('nama', 'a name'), W('namanya', 'his name, her name'), W('harga', 'a price'), W('harganya', 'its price'), W('cantik', 'pretty'), W('cantiknya!', 'how pretty!'), W('mahal', 'expensive'), W('mahalnya!', 'how expensive!')] },
    { key: 'more', title: 'More and most', note: 'Lebih is more, paling is most, daripada is than.',
      words: [W('besar', 'big'), W('lebih besar', 'bigger'), W('paling besar', 'the biggest'), W('lebih besar daripada ini', 'bigger than this')] },
    { key: 'question', title: 'Asking', note: 'Say it with your voice going up. Or put ke or tak at the end.',
      words: [W('jauh', 'far'), W('jauh tak?', 'is it far?'), W('betul', 'true'), W('betul ke?', 'really?'), W('awak nak', 'you want'), W('awak nak tak?', 'do you want it?')] },
  ];
  // Words one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'cj-1', kind: 'cj', title: 'cari or jari', words: [W('cari', 'to look for'), W('jari', 'a finger')] },
    { key: 'td-1', kind: 'td', title: 'tua or dua', words: [W('tua', 'old'), W('dua', 'two')] },
    { key: 'td-2', kind: 'td', title: 'tari or dari', words: [W('tari', 'a dance'), W('dari', 'from')] },
    { key: 'pb-1', kind: 'pb', title: 'pagi or bagi', words: [W('pagi', 'morning'), W('bagi', 'to give')] },
    { key: 'pb-2', kind: 'pb', title: 'paru or baru', words: [W('paru', 'a lung'), W('baru', 'new')] },
    { key: 'vow-1', kind: 'vow', title: 'murah or merah', words: [W('murah', 'cheap'), W('merah', 'red')] },
    { key: 'vow-2', kind: 'vow', title: 'lama or lima', words: [W('lama', 'old, long'), W('lima', 'five')] },
    { key: 'vow-3', kind: 'vow', title: 'bila or bola', words: [W('bila', 'when'), W('bola', 'a ball')] },
    { key: 'ng-1', kind: 'ng', title: 'malam or malang', words: [W('malam', 'night'), W('malang', 'unlucky')] },
    { key: 'h-1', kind: 'h', title: 'muda or mudah', words: [W('muda', 'young'), W('mudah', 'easy')] },
    { key: 'ng-2', kind: 'ng', title: 'dalam or dalang', words: [W('dalam', 'inside'), W('dalang', 'a puppet master')] },
    { key: 'h-2', kind: 'h', title: 'buka or bukan', words: [W('buka', 'to open'), W('bukan', 'not')] },
    { key: 'kg-1', kind: 'kg', title: 'kalah or galah', words: [W('kalah', 'to lose'), W('galah', 'a pole')] },
    { key: 'td-3', kind: 'td', title: 'pati or padi', words: [W('pati', 'essence, juice'), W('padi', 'rice in the field')] },
  ];
  const KINDS = { cj: 'c or j', td: 't or d', pb: 'p or b', kg: 'k or g', vow: 'which vowel?', ng: 'the last sound', h: 'the end of the word' };

  const api = {
    check: () => null,
    tagFor: () => '',
    CONTRASTS: [], CHANGES, SOUNDS, KINDS,
    CHART: { heads: [], cols: [], rows: {} },
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, TONE_NAMES: {}, TONE_HOW: {}, TONE_SHORT: {}, BY_SYLLABLE: true,
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
