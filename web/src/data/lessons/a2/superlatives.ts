import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* A2 · Unit 3 · Superlatives: the -est, the most …, the best / worst, one of the …, in / of. Builds on unit 2. */

const EST: Pair = ["Short adjective: *the* + *-est*.", "Qisqa sifat: *the* + *-est*."];
const MOST: Pair = ["Long adjective: *the most* + adjective.", "Uzun sifat: *the most* + sifat."];
const IRR: Pair = ["*good → the best, bad → the worst, far → the furthest*.", "*good → the best, bad → the worst, far → the furthest*."];
const THE: Pair = ["Superlatives need *the*.", "Orttirma daraja *the* talab qiladi."];
const sup = (a: string, b: string): Pair => [`*${a}* → **${b}**.`, `*${a}* → **${b}**.`];

export const lesson: Lesson = {
  id: "a2-superlatives",
  n: 3,
  title: ["Superlatives", "Orttirma daraja"],
  summary: [
    "How to say something is number one: *the oldest city, the most famous building, the best plov in the world*.",
    "Biror narsa birinchi raqamli ekanini aytishni oʻrganasiz: *the oldest city, the most famous building, the best plov in the world*.",
  ],
  glossary: { superlative: "orttirma daraja", landmark: "mashhur joy, diqqatga sazovor joy", famous: "mashhur" },
  sections: [
    sec("what",
      p("A comparative compares two things (unit 2). A **superlative** picks one from a group: it is number one. Use **the** + **-est** or **the most**.",
        "Qiyosiy daraja ikki narsani solishtiradi (2-dars). **Orttirma daraja** guruhdan bittasini tanlaydi: u birinchi raqam. **the** + **-est** yoki **the most** ishlatiladi."),
      ex("Bukhara is one of **the oldest** cities in Central Asia.", "Buxoro Markaziy Osiyodagi eng qadimgi shaharlardan biri.", ["*old* → *the oldest*.", "*old* → *the oldest*."]),
      ex("The Registan is **the most famous** place in Samarkand.", "Registon – Samarqanddagi eng mashhur joy.", ["Long adjective → *the most*.", "Uzun sifat → *the most*."])),
    sec("built",
      table(["Comparative and superlative", "Qiyosiy va orttirma"], ["Adjective", "Comparative", "Superlative"], [["old", "older", "the oldest"], ["nice", "nicer", "the nicest"], ["big", "bigger", "the biggest"], ["busy", "busier", "the busiest"], ["famous", "more famous", "the most famous"], ["good", "better", "the best"], ["bad", "worse", "the worst"]])),
    sec("forms",
      formula(["Useful patterns", "Foydali qoliplar"], [
        { form: "+", formula: "the -est / the most … + in + place", example: "the highest mountain **in** Uzbekistan", uz: "Oʻzbekistondagi eng baland togʻ" },
        { form: "+", formula: "the -est / the most … + of + group", example: "the youngest **of** my cousins", uz: "amakivachchalarimning eng kichigi" },
        { form: "+", formula: "one of the + -est + plural noun", example: "**one of the best** restaurants", uz: "eng yaxshi restoranlardan biri" },
        { form: "?", formula: "What's the … you have ever …?", example: "What's **the most beautiful** place in your town?", uz: "Shaharchangizdagi eng chiroyli joy qayer?" }])),
    sec("more",
      p("With *my, your, his* you don't need *the*: *my **best** friend*, *her **oldest** brother*.", "*my, your, his* bilan *the* kerak emas: *my **best** friend*, *her **oldest** brother*."),
      ex("My **best** friend lives next door.", "Eng yaqin doʻstim qoʻshni uyda yashaydi.", ["*my* replaces *the*.", "*my* *the* oʻrnida."])),
    sec("exceptions",
      warn("*one of the* + plural: *one of the best **cities***, not *one of the best city*.", "*one of the* + koʻplik: *one of the best **cities***, *one of the best city* emas."),
      p("Don't use *more* and *most* together, or *most* with *-est*: *the biggest*, not *the most biggest*.", "*most* ni *-est* bilan birga ishlatmang: *the biggest*, *the most biggest* emas.")),
    sec("use",
      table(["Uzbekistan's top places", "Oʻzbekistonning eng mashhur joylari"], ["Fact", "Uzbek"], [["Khazret Sultan is one of the highest mountains.", "Hazrati Sulton – eng baland togʻ."], ["Tashkent is the biggest city.", "Toshkent – eng katta shahar."], ["The Registan is the most famous square.", "Registon – eng mashhur maydon."], ["Termez is one of the hottest places.", "Termiz – eng issiq joylardan biri."]])),
    sec("signals",
      words(["the", "eng (orttirma bilan)"], ["in the world", "dunyoda"], ["in my class", "sinfimda"], ["of all", "hammasidan"], ["one of the…", "…lardan biri"], ["ever", "hech qachon (savolda)"])),
    sec("uzbek",
      diff(["Uzbek: *eng* before the adjective: *eng katta*.", "English: *the* + *-est* or *the most*: *the biggest, the most famous*.", "Uzbek *dunyodagi eng katta* → English *the biggest … in the world* (the place goes at the end)."],
        ["Oʻzbekcha: sifatdan oldin *eng*: *eng katta*.", "Inglizcha: *the* + *-est* yoki *the most*: *the biggest, the most famous*.", "Oʻzbekcha *dunyodagi eng katta* → inglizcha *the biggest … in the world* (joy oxirida keladi)."])),
    sec("mistakes",
      mistake("It's the most big city in the country.", "It's **the biggest** city in the country.", EST),
      mistake("She is best student in our class.", "She is **the best** student in our class.", THE),
      mistake("It's one of the oldest building in Khiva.", "It's one of the oldest **buildings** in Khiva.", ["*one of the* + plural.", "*one of the* + koʻplik."])),
    sec("summary",
      rule("Short: the + -est (the oldest, the biggest, the busiest). Long: the most … (the most famous). good → the best, bad → the worst. in + place, of + group, one of the + plural.",
        "Qisqa: the + -est (the oldest, the biggest, the busiest). Uzun: the most … (the most famous). good → the best, bad → the worst. in + joy, of + guruh, one of the + koʻplik.")),
  ],
  exercises: [
    exercise("a2sp-e1", 1, ["Make the superlative", "Orttirma darajani yasang"], ["Write the superlative with the.", "Orttirma darajani the bilan yozing."], [
      t("a2sp-e1-q1", "old → ___", ["the oldest"], EST, sup("old", "the oldest"), "eng qadimgi, eng keksa"),
      t("a2sp-e1-q2", "big → ___", ["the biggest"], EST, sup("big", "the biggest"), "eng katta"),
      t("a2sp-e1-q3", "happy → ___", ["the happiest"], ["*y → iest*.", "*y → iest*."], sup("happy", "the happiest"), "eng baxtli"),
      t("a2sp-e1-q4", "famous → ___", ["the most famous"], MOST, sup("famous", "the most famous"), "eng mashhur"),
      t("a2sp-e1-q5", "good → ___", ["the best"], IRR, sup("good", "the best"), "eng yaxshi"),
      t("a2sp-e1-q6", "bad → ___", ["the worst"], IRR, sup("bad", "the worst"), "eng yomon"),
      t("a2sp-e1-q7", "beautiful → ___", ["the most beautiful"], MOST, sup("beautiful", "the most beautiful"), "eng chiroyli"),
      t("a2sp-e1-q8", "hot → ___", ["the hottest"], EST, sup("hot", "the hottest"), "eng issiq"),
    ]),
    exercise("a2sp-e2", 2, ["Complete the sentence", "Gapni toʻldiring"], ["Write the superlative.", "Orttirma darajani yozing."], [
      t("a2sp-e2-q1", "Tashkent is ___ city in Uzbekistan. (big)", ["the biggest"], EST, ["**the biggest**.", "**the biggest**."], "Toshkent – Oʻzbekistondagi eng katta shahar."),
      t("a2sp-e2-q2", "My mum makes ___ plov in the world! (good)", ["the best"], IRR, ["**the best**.", "**the best**."], "Onam dunyodagi eng zoʻr palovni pishiradi!"),
      t("a2sp-e2-q3", "The Registan is ___ place in Samarkand. (famous)", ["the most famous"], MOST, ["**the most famous**.", "**the most famous**."], "Registon – Samarqanddagi eng mashhur joy."),
      t("a2sp-e2-q4", "January is ___ month of the year. (cold)", ["the coldest"], EST, ["**the coldest**.", "**the coldest**."], "Yanvar – yilning eng sovuq oyi."),
      t("a2sp-e2-q5", "That was ___ day of my life! (bad)", ["the worst"], IRR, ["**the worst**.", "**the worst**."], "Bu hayotimdagi eng yomon kun edi!"),
      t("a2sp-e2-q6", "This is ___ exercise in the book. (easy)", ["the easiest"], ["*y → iest*.", "*y → iest*."], ["**the easiest**.", "**the easiest**."], "Bu kitobdagi eng oson mashq."),
      t("a2sp-e2-q7", "Who is ___ person in your family? (tall)", ["the tallest"], EST, ["**the tallest**.", "**the tallest**."], "Oilangizda kim eng baland boʻyli?"),
    ]),
    exercise("a2sp-e3", 3, ["Pick the right words", "Toʻgʻri soʻzlarni tanlang"], ["Pick the right answer.", "Toʻgʻri javobni tanlang."], [
      c("a2sp-e3-q1", "Khiva is one of the ___ cities in the world.", ["oldest", "older", "old"], EST, ["*one of the* + **oldest**.", "*one of the* + **oldest**."], "Xiva dunyodagi eng qadimgi shaharlardan biri."),
      c("a2sp-e3-q2", "Malika is the cleverest student ___ our class.", ["in", "of", "at"], ["A place or group of people as a place → *in*.", "Joy sifatida guruh → *in*."], ["**in** our class.", "**in** our class."], "Malika sinfimizdagi eng aqlli oʻquvchi."),
      c("a2sp-e3-q3", "Bobur is the youngest ___ the three brothers.", ["of", "in", "than"], ["*of* + a number or group.", "*of* + son yoki guruh."], ["**of** the three brothers.", "**of** the three brothers."], "Bobur uch aka-ukaning eng kichigi."),
      c("a2sp-e3-q4", "It's one of the best ___ in Tashkent.", ["restaurants", "restaurant", "restaurant's"], ["*one of the* + plural.", "*one of the* + koʻplik."], ["**restaurants**.", "**restaurants**."], "Bu Toshkentdagi eng yaxshi restoranlardan biri."),
      c("a2sp-e3-q5", "Aziz is my ___ friend.", ["best", "the best", "most good"], ["*my* replaces *the*.", "*my* *the* oʻrnida."], ["*my **best** friend*.", "*my **best** friend*."], "Aziz – mening eng yaqin doʻstim."),
      c("a2sp-e3-q6", "This is ___ film I have seen.", ["the most interesting", "the interestingest", "more interesting"], MOST, ["**the most interesting**.", "**the most interesting**."], "Bu men koʻrgan eng qiziqarli film."),
    ]),
    exercise("a2sp-e4", 4, ["Comparative or superlative?", "Qiyosiy yoki orttirma?"], ["Pick the right answer.", "Toʻgʻri javobni tanlang."], [
      c("a2sp-e4-q1", "My sister is ___ than me.", ["older", "the oldest", "oldest"], ["Two people + *than* → comparative.", "Ikki kishi + *than* → qiyosiy."], ["**older** than.", "**older** than."], "Opam mendan katta."),
      c("a2sp-e4-q2", "She is ___ girl in the school.", ["the tallest", "taller", "tallest"], THE, ["The whole school → **the tallest**.", "Butun maktab → **the tallest**."], "U maktabdagi eng baland boʻyli qiz."),
      c("a2sp-e4-q3", "Is a train ___ than a bus?", ["faster", "the fastest", "fastest"], ["Two things → comparative.", "Ikki narsa → qiyosiy."], ["**faster** than.", "**faster** than."], "Poyezd avtobusdan tezroqmi?"),
      c("a2sp-e4-q4", "What's ___ way to learn English?", ["the best", "better", "the better"], IRR, ["All the ways → **the best**.", "Barcha yoʻllar → **the best**."], "Ingliz tilini oʻrganishning eng yaxshi yoʻli qanday?"),
    ]),
    exercise("a2sp-e5", 5, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a2sp-e5-q1", "It's the bigest mosque in the city.", 2, ["biggest"], EST, sup("big", "biggest"), "Bu shahardagi eng katta masjid."),
      m("a2sp-e5-q2", "This is the most expensivest phone in the shop.", 4, ["expensive"], MOST, ["*the most expensive* – no *-est*.", "*the most expensive* – *-est* siz."], "Bu doʻkondagi eng qimmat telefon."),
      m("a2sp-e5-q3", "He is the goodest player in the team.", 3, ["best"], IRR, sup("good", "best"), "U jamoadagi eng yaxshi oʻyinchi."),
      rw("a2sp-e5-q4", "Termez is one of the hottest places in Uzbekistan.", true, EST, ["*one of the hottest places*. Right!", "*one of the hottest places*. Toʻgʻri!"], "Termiz Oʻzbekistondagi eng issiq joylardan biri."),
      rw("a2sp-e5-q5", "She is happiest person I know.", false, THE, ["*She is **the** happiest person I know.*", "*She is **the** happiest person I know.*"], "U men taniydigan eng baxtli odam."),
    ]),
    exercise("a2sp-e6", 6, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a2sp-e6-q1", "Toshkent – Oʻzbekistondagi eng katta shahar.", ["Tashkent is the biggest city in Uzbekistan.", "Tashkent is the largest city in Uzbekistan."], EST, ["*Tashkent is the biggest city in Uzbekistan.*", "*Tashkent is the biggest city in Uzbekistan.*"], "Tashkent is the biggest city in Uzbekistan."),
      tl("a2sp-e6-q2", "U mening eng yaqin doʻstim.", ["He is my best friend.", "He's my best friend.", "She is my best friend.", "She's my best friend."], ["*my* replaces *the*.", "*my* *the* oʻrnida."], ["*He is my best friend.*", "*He is my best friend.*"], "He is my best friend."),
      tl("a2sp-e6-q3", "Bu eng qiziqarli kitob.", ["This is the most interesting book.", "It's the most interesting book.", "It is the most interesting book."], MOST, ["*This is the most interesting book.*", "*This is the most interesting book.*"], "This is the most interesting book."),
      tl("a2sp-e6-q4", "Buxoro eng qadimgi shaharlardan biri.", ["Bukhara is one of the oldest cities.", "Bukhara is one of the most ancient cities."], EST, ["*Bukhara is one of the oldest cities.*", "*Bukhara is one of the oldest cities.*"], "Bukhara is one of the oldest cities."),
      tl("a2sp-e6-q5", "Bu yilning eng sovuq kuni.", ["This is the coldest day of the year.", "It's the coldest day of the year.", "It is the coldest day of the year.", "Today is the coldest day of the year."], EST, ["*This is the coldest day of the year.*", "*This is the coldest day of the year.*"], "This is the coldest day of the year."),
    ]),
  ],
};
