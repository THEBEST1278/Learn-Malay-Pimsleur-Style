// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Malay, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S("greetings", ["Nama saya Siti.", "My name is Siti."], ["Saya baik, terima kasih.", "I'm fine, thank you."], ["Selamat pagi, apa khabar?", "Good morning, how are you?"], ["Selamat malam, jumpa lagi!", "Good night, see you!"]),
  S("getting-by", ["Maaf, saya tak tahu.", "Excuse me, I don't know."], ["Boleh cakap Inggeris sikit?", "Do you speak a little English?"], ["Sekali lagi, perlahan sikit, boleh?", "Once more, more slowly, please."], ["Saya tahu maksudnya.", "I know what it means."]),
  S("numbers", ["Dua puluh lima.", "Twenty-five."], ["Tiga puluh lapan.", "Thirty-eight."], ["Umur saya lima puluh tahun.", "I'm fifty years old."], ["Seribu dua ratus.", "One thousand two hundred."]),
  S("money", ["Kopi ini berapa harganya?", "How much is the coffee?"], ["Ini mahal sangat.", "It's very expensive."], ["Saya tak ada kad.", "I don't have a card."], ["Di sini ada mesin ATM?", "Where is there a cash machine here?"]),
  S("want-have-can", ["Saya tak nak teh.", "I don't want tea."], ["Saya tak ada masa untuk minum kopi.", "I don't have time for coffee."], ["Boleh bagi air kosong?", "Can I have some water?"], ["Awak kena pergi?", "Do you have to go?"]),
  S("question-words", ["Siapa di sana?", "Who is there?"], ["Bila awak nak balik rumah?", "When are you going home?"], ["Kenapa awak tak tahu?", "Why don't you know?"], ["Siti dari mana?", "Where is Siti from?"]),
  S("cafe", ["Kopi dua.", "Two coffees, please."], ["Teh dengan susu, tanpa gula.", "Tea with milk and without sugar."], ["Bir satu lagi.", "One more beer."], ["Meja untuk tiga orang.", "A table for three, please."]),
  S("food", ["Saya tak makan ikan.", "I don't eat fish."], ["Saya suka sup.", "I like soup."], ["Ada sayur?", "Do you have vegetables?"], ["Nasi dan ayam, ya.", "Rice and chicken, please."]),
  S("market", ["Yang ini berapa harganya?", "How much is this one?"], ["Ada saiz kecil sikit?", "Do you have a smaller size?"], ["Setengah kilo mangga.", "Half a kilo of mangoes, please."], ["Kedai dah tutup.", "The shop is closed."]),
  S("directions", ["Bank di sebelah kanan.", "The bank is on the right."], ["Hotel jauh tak?", "Is the hotel far?"], ["Jalan terus, lepas itu belok kanan.", "Go straight on and then right."], ["Masjid di depan stesen.", "The mosque is in front of the station."]),
  S("transport", ["Bas ke Kuala Lumpur pukul berapa?", "What time is the bus to Kuala Lumpur?"], ["Tiket dua, ya.", "Two tickets, please."], ["Kereta api lambat.", "The train is late."], ["Stesen kereta api di mana?", "Where is the train station?"]),
  S("airport", ["Beg saya di mana?", "Where is my suitcase?"], ["Saya tinggal seminggu.", "I'm staying one week."], ["Saya datang dengan keluarga.", "I'm here with my family."], ["Saya perlukan teksi.", "I need a taxi."]),
  S("hotel", ["Bilik untuk dua malam.", "A room for two nights."], ["Kunci saya di mana?", "Where is my key?"], ["Lif rosak.", "The lift is broken."], ["Sarapan pukul berapa?", "What time is breakfast?"]),
  S("about-you", ["Saya tinggal di Kuala Lumpur.", "I live in Kuala Lumpur."], ["Suami saya guru.", "My husband is a teacher."], ["Awak belajar bahasa Melayu?", "Are you learning Malay?"], ["Kakak saya tinggal di London.", "My older sister lives in London."]),
  S("family", ["Abang saya ada dua orang anak.", "My older brother has two children."], ["Ini datuk saya.", "This is my grandpa."], ["Awak ada kakak?", "Do you have an older sister?"], ["Mak saya dari Ipoh.", "My mum is from Ipoh."]),
  S("free-time", ["Awak pandai masak?", "Can you cook?"], ["Hujung minggu saya main badminton.", "At the weekend I play badminton."], ["Saya suka berenang.", "I like swimming."], ["Jom pergi ke pantai esok!", "Let's go to the beach tomorrow!"]),
  S("days", ["Esok hari Sabtu.", "Tomorrow is Saturday."], ["Hari Isnin saya kerja.", "On Monday I work."], ["Semalam hari Ahad.", "Yesterday was Sunday."], ["Jumpa malam Jumaat.", "See you on Friday night."]),
  S("telling-time", ["Sekarang pukul lima.", "It's five o'clock."], ["Filem mula pukul lapan.", "The film is at eight."], ["Dua puluh minit lagi saya sampai.", "I'm coming in twenty minutes."], ["Pukul satu setengah.", "Half past one."]),
  S("weather", ["Esok cuaca baik.", "Tomorrow the weather will be nice."], ["Hari ini tak hujan.", "It isn't raining today."], ["Pada waktu malam di sini sejuk.", "At night it's cold here."], ["Payung saya di mana?", "Where is my umbrella?"]),
  S("feelings", ["Kenapa awak sedih?", "Why are you sad?"], ["Hari ini saya penat sangat.", "I'm very tired today."], ["Awak takut?", "Are you scared?"], ["Saya rindu mak dan ayah.", "I miss mum and dad."]),
  S("health", ["Awak sakit kepala?", "Does your head hurt?"], ["Tangan saya sakit.", "My hand hurts."], ["Saya perlukan ubat.", "I need medicine."], ["Hari ini dah okey.", "I'm better today."]),
  S("phone", ["Telefon saya esok.", "Call me tomorrow."], ["Hantar mesej kepada saya.", "Send me a message."], ["Telefon saya di mana?", "Where is my phone?"], ["Aminah tak ada di rumah.", "Aminah is not at home."]),
  S("city", ["Di sini ada hospital?", "Where is there a hospital here?"], ["Kuala Lumpur bandar yang cantik.", "Kuala Lumpur is a beautiful city."], ["Satu tiket muzium.", "One ticket for the museum, please."], ["Jambatan dekat saja.", "The bridge is near."]),
  S("faith", ["Saya baca Alkitab setiap hari.", "I read the Bible every day."], ["Tuhan itu kasih.", "God is love."], ["Kita berdoa sama-sama.", "We pray together."], ["Selamat Hari Natal kepada semua!", "Merry Christmas to everyone!"]),
  S("reactions", ["Saya rasa tidak.", "I don't think so."], ["Itu idea yang hebat!", "That's a super idea!"], ["Mungkin awak betul.", "Maybe you're right."], ["Betul ke awak tak tahu?", "You really don't know?"]),
  S("home", ["Mak di dapur.", "Mum is in the kitchen."], ["Nak teh lagi?", "Do you want more tea?"], ["Makanan tadi memang sedap.", "The food was really delicious."], ["Lampu di mana?", "Where is the light?"]),
  S("problems", ["Telefon ini rosak.", "This phone is broken."], ["Kunci saya hilang.", "I've lost my key."], ["Tolong bantu saya.", "Help me, please."], ["Panggil polis!", "Call the police!"]),
  S("opinions", ["Itu tak penting sangat.", "It isn't very important."], ["Bahasa Melayu tak susah.", "Malay isn't difficult."], ["Saya rasa itu betul.", "I think it's true."], ["Apa pendapat awak?", "What do you think?"]),
  S("work", ["Bos saya orang Amerika.", "My boss is American."], ["Esok saya tak kerja.", "I'm not working tomorrow."], ["Mesyuarat pukul sepuluh.", "The meeting is at ten."], ["Saya perlukan komputer baru.", "I need a new computer."]),
  S("describing", ["Awak ada kereta baru?", "Do you have a new car?"], ["Air ini sejuk.", "The water is cold."], ["Istana itu sangat lama.", "That palace is very old."], ["Saya suka warna biru.", "I like the colour blue."]),
  S("past", ["Semalam hujan.", "It rained yesterday."], ["Tadi awak di mana?", "Where were you?"], ["Saya dah tengok Kuala Lumpur.", "I've seen Kuala Lumpur."], ["Tahun lepas saya kerja di Ipoh.", "Last year I worked in Ipoh."]),
  S("future", ["Esok saya akan kerja.", "I'll be working tomorrow."], ["Tahun depan saya nak pergi ke Malaysia.", "Next year I'm going to Malaysia."], ["Awak nak datang hari Ahad?", "Will you come on Sunday?"], ["Kami tunggu di sini.", "We'll wait here."]),
  S("doing-now", ["Saya tengah minum kopi.", "I'm drinking coffee."], ["Budak-budak tengah tidur.", "The children are sleeping."], ["Awak baca apa?", "What are you reading?"], ["Sekarang saya tak boleh cakap.", "I can't talk now."]),
  S("comparing", ["Kopi ini lebih sedap.", "This coffee is better."], ["Abang saya lebih tinggi daripada ayah.", "My older brother is taller than dad."], ["Kereta api lebih cepat daripada bas.", "The train is faster than the bus."], ["Di mana kopi yang paling sedap?", "Where is the best coffee?"]),
  S("connectors", ["Saya nak datang, tapi tak ada masa.", "I want to come, but I have no time."], ["Saya lapar dan haus.", "I'm hungry and thirsty."], ["Kalau ada masa, telefon saya.", "If you have time, call me."], ["Saya tak datang sebab hujan.", "I won't come, because it's raining."]),
  S("story", ["Satu hari nanti saya nak pergi ke Malaysia.", "One day I'm going to Malaysia."], ["Akhirnya semua baik.", "In the end everything was fine."], ["Selepas itu kami balik rumah.", "After that we went home."], ["Ceritanya panjang.", "That's a long story."]),
];
for (const set of window.SENTENCES) for (const it of set.items) it[1] = window.LANG.romanize(it[0]);
})();
