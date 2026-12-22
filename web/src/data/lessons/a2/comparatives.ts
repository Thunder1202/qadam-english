import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* A2 · Unit 2 · Comparatives: -er than, more … than, better / worse, (not) as … as. */

const ER: Pair = ["Short adjective (one syllable): + *-er than*.", "Qisqa sifat (bir boʻgʻin): + *-er than*."];
const MORE: Pair = ["Long adjective (two or more syllables): *more … than*.", "Uzun sifat (ikki va undan koʻp boʻgʻin): *more … than*."];
const Y: Pair = ["Ends in consonant + *y*: *y → ier*.", "Undosh + *y* bilan tugasa: *y → ier*."];
const IRR: Pair = ["*good → better, bad → worse, far → further*.", "*good → better, bad → worse, far → further*."];
const cmp = (a: string, b: string): Pair => [`*${a}* → **${b}**.`, `*${a}* → **${b}**.`];

export const lesson: Lesson = {
  id: "a2-comparatives",
  n: 2,
  title: ["Comparatives", "Qiyosiy daraja"],
  summary: [
    "How to compare two things: *Tashkent is bigger than Andijan. The village is quieter. Buses are more convenient than taxis.*",
    "Ikki narsani solishtirishni oʻrganasiz: *Tashkent is bigger than Andijan. The village is quieter. Buses are more convenient than taxis.*",
  ],
  glossary: { comparative: "qiyosiy daraja", syllable: "boʻgʻin", compare: "solishtirmoq" },
  sections: [
    sec("what",
      p("To compare two people, places or things, English changes the adjective: *big → **bigger***, or puts **more** before it: *more **beautiful***. Then comes **than**.",
        "Ikki odam, joy yoki narsani solishtirish uchun ingliz tilida sifat oʻzgaradi: *big → **bigger***, yoki oldiga **more** qoʻyiladi: *more **beautiful***. Keyin **than** keladi."),
      ex("Tashkent is **bigger than** Samarkand.", "Toshkent Samarqanddan kattaroq.", ["*big* → *bigger* + *than*.", "*big* → *bigger* + *than*."]),
      ex("The countryside is **more peaceful than** the city.", "Qishloq joylar shahardan tinchroq.", ["Long adjective → *more … than*.", "Uzun sifat → *more … than*."])),
    sec("built",
      table(["How to make it", "Qanday yasaladi"], ["Adjective", "Rule · qoida", "Comparative"], [["old, cheap, fast", "+ er", "older, cheaper, faster"], ["nice, large", "+ r", "nicer, larger"], ["big, hot, thin", "double + er", "bigger, hotter, thinner"], ["busy, easy, noisy", "y → ier", "busier, easier, noisier"], ["modern, expensive, beautiful", "more …", "more modern, more expensive, more beautiful"], ["good, bad, far", "irregular", "better, worse, further"]])),
    sec("forms",
      formula(["Three ways to compare", "Solishtirishning uch yoʻli"], [
        { form: "+", formula: "A is bigger / more … than B", example: "My bag is **heavier than** yours.", uz: "Mening sumkam seniknidan ogʻirroq." },
        { form: "-", formula: "A isn't as … as B", example: "My village **isn't as busy as** Tashkent.", uz: "Qishlogʻim Toshkentdek gavjum emas." },
        { form: "?", formula: "Which is … , A or B?", example: "**Which is cheaper**, the bus or the taxi?", uz: "Qaysi biri arzonroq, avtobusmi yoki taksimi?" }])),
    sec("more",
      p("Make the difference big with **much** or **a lot**, small with **a bit**: *much bigger, a bit cheaper*.", "Farqni kattalashtirish uchun **much** yoki **a lot**, kichik farq uchun **a bit**: *much bigger, a bit cheaper*."),
      ex("The new phone is **much more expensive** than the old one.", "Yangi telefon eskisidan ancha qimmatroq.", ["*much* + comparative.", "*much* + qiyosiy daraja."])),
    sec("exceptions",
      warn("Never use *more* and *-er* together: *bigger*, not *more bigger*.", "*more* va *-er* ni hech qachon birga ishlatmang: *bigger*, *more bigger* emas."),
      p("After *than* you can use *me / him / her*: *My brother is taller than **me**.*", "*than* dan keyin *me / him / her* ishlatish mumkin: *My brother is taller than **me**.*")),
    sec("use",
      table(["City or countryside?", "Shaharmi yoki qishloqmi?"], ["The city is…", "The countryside is…"], [["busier, noisier", "quieter, more peaceful"], ["more convenient", "more beautiful"], ["more expensive", "cheaper"], ["more crowded", "greener, cleaner"]])),
    sec("signals",
      words(["than", "…dan, …ga qaraganda"], ["much / a lot", "ancha"], ["a bit", "biroz"], ["as … as", "…dek, …chalik"], ["Which…?", "Qaysi…?"], ["prefer", "afzal koʻrmoq"])),
    sec("uzbek",
      diff(["Uzbek: *-roq* on the adjective and *-dan* on the other thing: *Toshkentdan kattaroq*.", "English: *-er* or *more* on the adjective and *than* before the other thing: *bigger than Tashkent*.", "Word order changes: English puts the adjective first, then *than* + the thing."],
        ["Oʻzbekcha: sifatga *-roq*, ikkinchi narsaga *-dan*: *Toshkentdan kattaroq*.", "Inglizcha: sifatga *-er* yoki *more*, ikkinchi narsadan oldin *than*: *bigger than Tashkent*.", "Soʻz tartibi oʻzgaradi: inglizchada avval sifat, keyin *than* + narsa."])),
    sec("mistakes",
      mistake("Samarkand is more old than Tashkent.", "Samarkand is **older** than Tashkent.", ER),
      mistake("My room is more bigger than yours.", "My room is **bigger** than yours.", ["Not *more* + *-er*.", "*more* + *-er* birga emas."]),
      mistake("This test is gooder than the last one.", "This test is **better** than the last one.", IRR)),
    sec("summary",
      rule("Short: + er (older, bigger, busier). Long: more … (more modern). good → better, bad → worse. A is … than B. A isn't as … as B.",
        "Qisqa: + er (older, bigger, busier). Uzun: more … (more modern). good → better, bad → worse. A is … than B. A isn't as … as B.")),
  ],
  exercises: [
    exercise("a2cm-e1", 1, ["Make the comparative", "Qiyosiy darajani yasang"], ["Write the comparative.", "Qiyosiy darajani yozing."], [
      t("a2cm-e1-q1", "old → ___", ["older"], ER, cmp("old", "older"), "eskiroq, kattaroq (yoshda)"),
      t("a2cm-e1-q2", "big → ___", ["bigger"], ["One vowel + one consonant: double it.", "Bitta unli + bitta undosh: ikkilanadi."], cmp("big", "bigger"), "kattaroq"),
      t("a2cm-e1-q3", "busy → ___", ["busier"], Y, cmp("busy", "busier"), "bandroq, gavjumroq"),
      t("a2cm-e1-q4", "expensive → ___", ["more expensive"], MORE, cmp("expensive", "more expensive"), "qimmatroq"),
      t("a2cm-e1-q5", "good → ___", ["better"], IRR, cmp("good", "better"), "yaxshiroq"),
      t("a2cm-e1-q6", "nice → ___", ["nicer"], ["Ends in *e*: + r.", "*e* bilan tugaydi: + r."], cmp("nice", "nicer"), "yoqimliroq"),
      t("a2cm-e1-q7", "bad → ___", ["worse"], IRR, cmp("bad", "worse"), "yomonroq"),
      t("a2cm-e1-q8", "modern → ___", ["more modern"], MORE, cmp("modern", "more modern"), "zamonaviyroq"),
    ]),
    exercise("a2cm-e2", 2, ["Compare", "Solishtiring"], ["Write the comparative and than.", "Qiyosiy daraja va than ni yozing."], [
      t("a2cm-e2-q1", "Tashkent is ___ Namangan. (big)", ["bigger than"], ER, ["**bigger than**.", "**bigger than**."], "Toshkent Namangandan kattaroq."),
      t("a2cm-e2-q2", "The village is ___ the city. (quiet)", ["quieter than"], ER, ["**quieter than**.", "**quieter than**."], "Qishloq shahardan tinchroq."),
      t("a2cm-e2-q3", "Planes are ___ trains. (fast)", ["faster than"], ER, ["**faster than**.", "**faster than**."], "Samolyotlar poyezdlardan tezroq."),
      t("a2cm-e2-q4", "Maths is ___ history for me. (difficult)", ["more difficult than"], MORE, ["**more difficult than**.", "**more difficult than**."], "Men uchun matematika tarixdan qiyinroq."),
      t("a2cm-e2-q5", "Today the weather is ___ yesterday. (bad)", ["worse than"], IRR, ["**worse than**.", "**worse than**."], "Bugun havo kechagidan yomonroq."),
      t("a2cm-e2-q6", "The bus is ___ a taxi. (cheap)", ["cheaper than"], ER, ["**cheaper than**.", "**cheaper than**."], "Avtobus taksidan arzonroq."),
    ]),
    exercise("a2cm-e3", 3, ["Pick the right words", "Toʻgʻri soʻzlarni tanlang"], ["Pick the right answer.", "Toʻgʻri javobni tanlang."], [
      c("a2cm-e3-q1", "My sister is ___ than me.", ["taller", "more tall", "tallest"], ER, ["**taller**.", "**taller**."], "Opam mendan baland boʻyli."),
      c("a2cm-e3-q2", "This book is ___ interesting than the film.", ["more", "much", "as"], MORE, ["**more** interesting.", "**more** interesting."], "Bu kitob filmdan qiziqroq."),
      c("a2cm-e3-q3", "My town isn't ___ big as Tashkent.", ["as", "so much", "than"], ["*not as … as*.", "*not as … as*."], ["**as** big as.", "**as** big as."], "Shaharcham Toshkentdek katta emas."),
      c("a2cm-e3-q4", "___ is hotter, Termez or Nukus?", ["Which", "What", "Who"], ["Choosing between two → *Which*.", "Ikkitadan tanlash → *Which*."], ["**Which** is hotter…?", "**Which** is hotter…?"], "Qaysi biri issiqroq, Termizmi yoki Nukusmi?"),
      c("a2cm-e3-q5", "The new school is ___ bigger than the old one.", ["much", "more", "very"], ["*much* + comparative.", "*much* + qiyosiy daraja."], ["**much** bigger.", "**much** bigger."], "Yangi maktab eskisidan ancha katta."),
      c("a2cm-e3-q6", "My brother is older than ___ .", ["me", "I'm", "my"], ["After *than*: *me*.", "*than* dan keyin: *me*."], ["*than **me***.", "*than **me***."], "Akam mendan katta."),
      c("a2cm-e3-q7", "Living in the city is ___ than living in a village.", ["more convenient", "convenient", "most convenient"], MORE, ["**more convenient**.", "**more convenient**."], "Shaharda yashash qishloqda yashashdan qulayroq."),
    ]),
    exercise("a2cm-e4", 4, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a2cm-e4-q1", "Summer is hoter than spring.", 2, ["hotter"], ["*hot* → *hotter* (double *t*).", "*hot* → *hotter* (*t* ikkilanadi)."], cmp("hot", "hotter"), "Yoz bahordan issiqroq."),
      rw("a2cm-e4-q2", "Your phone is more cheaper than mine.", false, ["Not *more* + *-er*.", "*more* + *-er* birga emas."], ["Just *cheaper than mine*.", "Faqat *cheaper than mine*."], "Telefoning menikidan arzonroq."),
      m("a2cm-e4-q3", "This exercise is easyer than the first one.", 3, ["easier"], Y, cmp("easy", "easier"), "Bu mashq birinchisidan osonroq."),
      m("a2cm-e4-q4", "Ali is better at football then me.", 5, ["than"], ["Comparing → *than*.", "Solishtirish → *than*."], ["*then* = keyin; *than* = …dan.", "*then* = keyin; *than* = …dan."], "Ali futbolda mendan yaxshiroq."),
      rw("a2cm-e4-q5", "The city is noisier and more crowded than the village.", true, ER, ["*noisier* and *more crowded*. Right!", "*noisier* va *more crowded*. Toʻgʻri!"], "Shahar qishloqdan shovqinliroq va gavjumroq."),
      rw("a2cm-e4-q6", "My homework is more good than yours.", false, IRR, ["*better than yours*.", "*better than yours*."], "Mening uy vazifam seniknidan yaxshiroq."),
    ]),
    exercise("a2cm-e5", 5, ["Not as … as", "Not as … as"], ["Write the sentence with isn't / aren't as … as.", "Gapni isn't / aren't as … as bilan yozing."], [
      f("a2cm-e5-q1", "Andijan is smaller than Tashkent. (Andijan / big)", ["Andijan isn't as big as Tashkent.", "Andijan is not as big as Tashkent."], ["*isn't as big as*.", "*isn't as big as*."], ["*Andijan isn't as big as Tashkent.*", "*Andijan isn't as big as Tashkent.*"], "Andijon Toshkentdek katta emas."),
      f("a2cm-e5-q2", "Buses are slower than trains. (buses / fast)", ["Buses aren't as fast as trains.", "Buses are not as fast as trains."], ["*aren't as fast as*.", "*aren't as fast as*."], ["*Buses aren't as fast as trains.*", "*Buses aren't as fast as trains.*"], "Avtobuslar poyezdlardek tez emas."),
      f("a2cm-e5-q3", "My room is cleaner than my brother's room. (my brother's room / clean)", ["My brother's room isn't as clean as my room.", "My brother's room is not as clean as my room.", "My brother's room isn't as clean as mine.", "My brother's room is not as clean as mine."], ["*isn't as clean as*.", "*isn't as clean as*."], ["*My brother's room isn't as clean as mine.*", "*My brother's room isn't as clean as mine.*"], "Akamning xonasi menikidek toza emas."),
    ]),
    exercise("a2cm-e6", 6, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a2cm-e6-q1", "Toshkent Samarqanddan kattaroq.", ["Tashkent is bigger than Samarkand."], ER, ["*Tashkent is bigger than Samarkand.*", "*Tashkent is bigger than Samarkand.*"], "Tashkent is bigger than Samarkand."),
      tl("a2cm-e6-q2", "Qishloq shahardan tinchroq.", ["The village is quieter than the city.", "The countryside is quieter than the city.", "A village is quieter than a city."], ER, ["*The village is quieter than the city.*", "*The village is quieter than the city.*"], "The village is quieter than the city."),
      tl("a2cm-e6-q3", "Bu telefon ancha qimmatroq.", ["This phone is much more expensive.", "This phone is a lot more expensive."], MORE, ["*much more expensive*.", "*much more expensive*."], "This phone is much more expensive."),
      tl("a2cm-e6-q4", "Qaysi biri yaxshiroq, choymi yoki qahvami?", ["Which is better, tea or coffee?"], IRR, ["*Which is better, tea or coffee?*", "*Which is better, tea or coffee?*"], "Which is better, tea or coffee?"),
      tl("a2cm-e6-q5", "Akam mendan baland boʻyli.", ["My brother is taller than me.", "My brother is taller than I am."], ER, ["*My brother is taller than me.*", "*My brother is taller than me.*"], "My brother is taller than me."),
    ]),
  ],
};
