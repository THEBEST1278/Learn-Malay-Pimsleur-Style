# Learn Malay by Ear

*Belajar bahasa Melayu melalui telinga*

A free, audio-first course in **spoken Malay** as people use it in Malaysia, learned **by listening and speaking, with
no reading required at the start**. **Every phrase comes with a pronunciation guide in English letters**, the strong
syllable in capitals: *Terima kasih* is *tuh-REE-muh KA-seeh*.

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw: the same method and
the same engine, made for Malay.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From the second week: Sounds.** What the letters say, and how small pieces make new words, a few minutes a day.
4. **A few minutes, when you can: Listen › Tricky sounds.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Pronunciation

- **The pronunciation guide** is made from the spelling by `app/lang.js`. Malay is written almost as it is said. What the
  spelling hides: *e* is two sounds (words with a clear *eh* are listed in `CLEAR`), and the last *a* of a word fades to
  *uh*. English loans and other words said another way are in `SAID`.
- **Sounds** ([app/letters.js](app/letters.js)): the vowels, the consonants that surprise (*c*, *ng*, *sy*), how words end,
  and the small endings *-lah* and *-nya*. **Read** shows phrases you know by ear in Malay spelling.
- **Sounds › Word building** ([app/tones.js](app/tones.js)): 14 cards that show how pieces around a root make new words
  (*ajar*, *belajar*, *pelajar*), and the small words that put a verb in time.
- **Listen › Tricky sounds:** 14 pairs one sound apart: *cari* / *jari*, *tua* / *dua*, *murah* / *merah*, *muda* /
  *mudah*.

## The method

- **Words** is audio flashcards with spaced repetition. Every phrase has two cards: *What does this
  mean?* (Malay → English) and *How do you say…?* (English → Malay).
- **Encik, puan, awak.** With strangers Malay puts a title where English says you: *encik* to a man, *puan* to a woman.
  Friends say *awak*. Each meaning says which one a phrase is.
- **A man and a woman** say the same things, so the voice you pick is only the one you answer with.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation
  ([app/dialogues.js](app/dialogues.js)).
- **Word stories and families** (Words › Families): *mata*, an eye, in *matahari*, the sun; the words from Arabic,
  Sanskrit and the Portuguese of Malacca; and the ones Malay gave to English, such as *orang-utan* and *amok*.
- **Songs:** *Adik Ali* (Frère Jacques), *Burung Kakak Tua*, *Rasa Sayang*, *Geylang Si Paku Geylang*, and Psalm 23 in
  plain Malay.

### The voices

Microsoft's Malaysian neural voices, Osman (called Amir here) and Yasmin (Aina), made with
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). Recordings by native speakers
replace them phrase by phrase: record on [record.html](record.html), steps in
[docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **A1, Units 1 to 30** and **A2, Units 31 to 36**: 540 phrases, 36 conversations, 144 new sentences for
  listening, 5 songs, 24 sound cards, 14 word-building cards and 14 sound pairs.
- Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
  we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Malay the engine needs: voices, sound rules, pronunciation guide
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          the Sounds tab
app/tones.js            word building, and the pairs for Tricky sounds
app/drills.js           new sentences for Listen › New sentences
app/etymology.js        word stories and word families
app/songs.js            the songs
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
tools/ms.py             the word rules the tools share with app/lang.js
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

```js
I('want-tea', 'I want tea', 'Saya nak teh.', '[Nak] is short for [hendak].'),
I('your-name', "what's your name? (politely)", 'Siapa nama {>encik|puan}?'),   // to a man | to a woman
```

Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: duplicates, word meanings
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Words and Help tabs link to it. To
build it yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

Plain static files: nothing to build. **Settings › Pages**, branch `main`, folder `/ (root)`. Sync
between devices runs on a small Cloudflare Worker (`worker/`, `syncUrl` in `app/lang.js`); to redeploy:
`cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
