# Checking the Malay: a guide for native speakers

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people actually say it this way?** The course teaches relaxed, polite Malay of Malaysia: *encik* and *puan* with strangers, *awak* with friends. If people would say it differently, change it.
2. **The pronunciation guide** under each phrase (*Selamat* → *suh-LA-mat*). It is made by rules in [app/lang.js](../app/lang.js): if an *e* is wrong (*uh* or *eh*), correct the `CLEAR` list there.
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The Sounds tab** in [app/letters.js](../app/letters.js) and [app/tones.js](../app/tones.js): the key words, how
  each sound is described for an English speaker, and the pairs for Tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js).
- **Word stories and families** in [app/etymology.js](../app/etymology.js). Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| the whole course | spoken but polite Malay of Kuala Lumpur: anything that sounds Indonesian, or too bookish? |
| `encik`, `puan`, `awak` | the right word in each place? |
| the two sounds of *e* | please check the guide: *uh* or *eh*? |
| `how-say` | *Macam mana nak cakap dalam bahasa Melayu?* |
| `pay` | *Tolong kira!* |
| `goodbye` | *Selamat tinggal* and *selamat jalan*: do people still say them? |
| `salam` | is the note right and respectful? |
| `god-willing`, `god-bless`, `thank-god`, `christmas`, `eid` | The faith unit is written so that Christians and Muslims can both use it. Is anything wrong or out of place? |
| `dont-say` | *Biar betul!* |
| `story-over` | the usual end of a fairy tale? |
| `ali` (song) | our own simple words to Frère Jacques: natural? |
| `kakaktua`, `sayang`, `geylang` | the words as they are usually sung? |
| `mazmur` | Psalm 23 in our own plain words, not from a printed Bible: is it natural and faithful? |
