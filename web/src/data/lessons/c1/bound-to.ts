import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* C1 · Unit 16 · Future certainty and nearness: be bound to, be set to, be (un)likely to, be due to, be on the verge / brink / point of + -ing / noun, be about to. */

const BOUND: Pair = ["*be bound to* + verb = certain: *Something **is bound to** go wrong.*", "*be bound to* + feʼl = albatta, aniq: *Something is bound to go wrong.*"];
const SET: Pair = ["*be set to* + verb = planned, expected (news style): *The rocket **is set to** launch on Friday.*", "*be set to* + feʼl = rejalashtirilgan (yangiliklar uslubi)."];
const LIKELY: Pair = ["*be likely / unlikely to* + verb = probable / not probable. *It is likely that* + clause.", "*be likely / unlikely to* + feʼl = ehtimoli bor / yoʻq."];
const VERGE: Pair = ["*on the verge / brink / point of* + *-ing* or noun = very near: *on the verge **of discovering***.", "*on the verge / brink / point of* + *-ing* yoki ot = juda yaqin."];
const DUE: Pair = ["*be due to* + verb = timetabled: *The astronauts **are due to** return in May.*", "*be due to* + feʼl = jadval boʻyicha: *are due to return*."];

export const lesson: Lesson = {
  id: "c1-bound-to",
  n: 16,
  title: ["be bound to, be set to, on the verge of", "be bound to, be set to, on the verge of"],
  summary: [
    "Say how certain and how near the future is: *Space travel **is bound to** become cheaper. A new mission **is set to** launch next year. Scientists **are on the verge of** finding water on Mars.*",
    "Kelajak qanchalik aniq va yaqin ekanini ayting: *is bound to · is set to · are on the verge of*.",
  ],
  glossary: { launch: "uchirmoq; uchirish", mission: "missiya, vazifa", astronaut: "astronavt", orbit: "orbita", "space station": "kosmik stansiya" },
  sections: [
    sec("what",
      p("Beyond *will* and *going to*, C1 English has precise phrases for the future: how **certain** (*bound to, likely to*), how **planned** (*set to, due to*) and how **near** (*about to, on the verge of*).",
        "*will* va *going to* dan tashqari, C1 ingliz tilida kelajak uchun aniq iboralar bor: qanchalik **aniq** (*bound to, likely to*), qanchalik **rejalashtirilgan** (*set to, due to*) va qanchalik **yaqin** (*about to, on the verge of*)."),
      ex("With so many satellites in orbit, a collision **is bound to** happen sooner or later.", "Orbitada shuncha koʻp sunʼiy yoʻldosh boʻlsa, ertami-kechmi toʻqnashuv albatta yuz beradi.", ["*bound to* = certain.", "*bound to* = aniq."])),
    sec("built",
      formula(["Phrases", "Iboralar"], [
        { form: "+", formula: "be bound to + base verb", example: "You**'re bound to** feel nervous before a launch.", uz: "Uchirish oldidan albatta hayajonlanasan." },
        { form: "+", formula: "be set to + base verb", example: "The mission **is set to** begin in 2027.", uz: "Missiya 2027-yilda boshlanishi kutilmoqda." },
        { form: "+", formula: "be (un)likely to + base verb", example: "Humans **are unlikely to** live on Mars this decade.", uz: "Bu oʻn yillikda odamlar Marsda yashashi dargumon." },
        { form: "+", formula: "be due to + base verb", example: "The crew **is due to** return on 12 May.", uz: "Ekipaj 12-may kuni qaytishi kerak." },
        { form: "+", formula: "be on the verge / brink / point of + -ing / noun", example: "They **were on the point of giving up**.", uz: "Ular taslim boʻlish arafasida edi." }])),
    sec("forms",
      table(["How sure? How near?", "Qanchalik aniq? Qanchalik yaqin?"], ["Phrase", "Meaning", "Example"], [
        ["bound to", "certain", "Prices are bound to rise."],
        ["likely to", "probable", "It's likely to rain later."],
        ["unlikely to", "not probable", "He's unlikely to win."],
        ["set to", "planned, expected", "The film is set to break records."],
        ["due to", "timetabled", "The plane is due to land at 5."],
        ["on the verge of", "very near", "They're on the verge of a breakthrough."]])),
    sec("more",
      p("All these phrases work in the past too: *The rocket **was set to** launch, but the weather changed. He **was on the verge of** tears.*",
        "Bu iboralar oʻtgan zamonda ham ishlaydi: *was set to launch · was on the verge of tears*."),
      tip("*on the brink of* is often used for something bad: *on the brink of war / disaster*. *on the verge of* is neutral.", "*on the brink of* koʻpincha yomon narsa uchun: *on the brink of war*.")),
    sec("exceptions",
      warn("*on the verge of* + *-ing*, not *to*: *on the verge of **finding***, not *on the verge to find*.", "*on the verge of* + *-ing*: *on the verge of finding*."),
      warn("Don't confuse *be due to + verb* (timetable) with *due to + noun* (because of): *The flight is due to leave* vs *The flight was cancelled **due to** fog*.", "*be due to + feʼl* (jadval) va *due to + ot* (sabab) farqli.")),
    sec("use",
      table(["Space", "Koinot"], ["Idea", "Sentence"], [
        ["certain", "Accidents are bound to happen in such a dangerous job."],
        ["planned", "A new crew is set to fly to the space station next month."],
        ["timetable", "The astronauts are due to return in May."],
        ["very near", "Scientists may be on the verge of finding life beyond Earth."]])),
    sec("signals",
      words(["bound to", "albatta"], ["set to", "kutilmoqda"], ["likely to", "ehtimoli bor"], ["due to", "… kerak (jadval)"], ["on the verge of", "… arafasida"], ["sooner or later", "ertami-kechmi"])),
    sec("uzbek",
      diff(["Uzbek *albatta boʻladi* = *is bound to happen*.", "Uzbek *… arafasida* = *on the verge of*.", "Uzbek *… kutilmoqda* (news) = *is set to*."],
        ["*albatta boʻladi* = *is bound to happen*.", "*… arafasida* = *on the verge of*.", "*… kutilmoqda* = *is set to*."])),
    sec("mistakes",
      mistake("Something is bound to going wrong.", "Something is bound to **go** wrong.", BOUND),
      mistake("Scientists are on the verge to find water.", "Scientists are on the verge **of finding** water.", VERGE),
      mistake("The rocket is set launching on Friday.", "The rocket is set **to launch** on Friday.", SET)),
    sec("summary",
      rule("bound to (certain), likely / unlikely to (probable), set to (planned), due to (timetable) + base verb. on the verge / brink / point of + -ing or noun.",
        "bound to (aniq), likely / unlikely to (ehtimol), set to (reja), due to (jadval) + oddiy feʼl. on the verge / brink / point of + -ing yoki ot.")),
  ],
  exercises: [
    exercise("c1bt-e1", 1, ["Complete the phrase", "Iborani toʻldiring"], ["Write the missing word.", "Tushib qolgan soʻzni yozing."], [
      t("c1bt-e1-q1", "Something is ___ to go wrong – it always does. (certain)", ["bound"], BOUND, ["**bound** to.", "**bound** to."], "Albatta biror narsa notoʻgʻri ketadi – doim shunday."),
      t("c1bt-e1-q2", "The rocket is ___ to launch on Friday. (planned, news)", ["set", "due"], SET, ["**set** to.", "**set** to."], "Raketa juma kuni uchirilishi kutilmoqda."),
      t("c1bt-e1-q3", "Scientists are on the verge ___ finding water on Mars.", ["of"], VERGE, ["*on the verge **of***.", "*on the verge of*."], "Olimlar Marsda suv topish arafasida."),
      t("c1bt-e1-q4", "Humans are ___ to live on Mars this decade. (not probable)", ["unlikely"], LIKELY, ["**unlikely** to.", "**unlikely** to."], "Bu oʻn yillikda odamlar Marsda yashashi dargumon."),
      t("c1bt-e1-q5", "The crew is due ___ return on 12 May.", ["to"], DUE, ["*due **to** return*.", "*due to return*."], "Ekipaj 12-may kuni qaytishi kerak."),
      t("c1bt-e1-q6", "The two countries were on the ___ of war. (something bad)", ["brink", "verge"], VERGE, ["**brink** of war.", "**brink** of war."], "Ikki mamlakat urush yoqasida edi."),
      t("c1bt-e1-q7", "You're bound to ___ nervous before your first flight. (feel)", ["feel"], BOUND, ["*bound to **feel***.", "*bound to feel*."], "Birinchi parvozdan oldin albatta hayajonlanasan."),
      t("c1bt-e1-q8", "We were on the point ___ giving up when we found the answer.", ["of"], VERGE, ["*on the point **of***.", "*on the point of*."], "Javobni topganimizda taslim boʻlish arafasida edik."),
    ]),
    exercise("c1bt-e2", 2, ["Choose the best answer", "Eng yaxshi javobni tanlang"], ["Pick the best answer.", "Eng toʻgʻri javobni tanlang."], [
      c("c1bt-e2-q1", "With so many satellites, a collision is ___ happen one day.", ["bound to", "bound of", "on the verge to"], BOUND, ["**bound to** + verb.", "**bound to** + feʼl."], "Shuncha koʻp yoʻldosh boʻlsa, bir kun toʻqnashuv albatta boʻladi."),
      c("c1bt-e2-q2", "The new film is ___ break box-office records.", ["set to", "set for", "on the verge to"], SET, ["**set to** + verb.", "**set to** + feʼl."], "Yangi film kassa rekordlarini yangilashi kutilmoqda."),
      c("c1bt-e2-q3", "They are on the verge of ___ a cure.", ["finding", "find", "to find"], VERGE, ["*of* + **finding**.", "*of* + **finding**."], "Ular davo topish arafasida."),
      c("c1bt-e2-q4", "The plane is ___ land at 5 pm.", ["due to", "bound of", "on the point to"], DUE, ["Timetable → **due to**.", "Jadval → **due to**."], "Samolyot soat 17 da qoʻnishi kerak."),
      c("c1bt-e2-q5", "It's ___ to rain later, so take an umbrella.", ["likely", "bound of", "verge"], LIKELY, ["**likely** to.", "**likely** to."], "Keyinroq yomgʻir yogʻishi ehtimoli bor, soyabon ol."),
      c("c1bt-e2-q6", "The flight was cancelled ___ fog.", ["due to", "bound to", "set to"], DUE, ["*due to* + noun = because of.", "*due to* + ot = sababli."], "Tuman sababli reys bekor qilindi."),
      c("c1bt-e2-q7", "He was on the verge ___ tears when he heard the news.", ["of", "to", "for"], VERGE, ["*on the verge **of** tears*.", "*on the verge of tears*."], "Yangilikni eshitib, u yigʻlab yuborishiga oz qoldi."),
      c("c1bt-e2-q8", "Our team is ___ win – we're much weaker.", ["unlikely to", "bound to", "on the verge of"], LIKELY, ["Not probable → **unlikely to**.", "Ehtimoli yoʻq → **unlikely to**."], "Jamoamiz yutishi dargumon – biz ancha kuchsizmiz."),
    ]),
    exercise("c1bt-e3", 3, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("c1bt-e3-q1", "Something is bound to going wrong.", 4, ["go"], BOUND, ["*bound to **go***.", "*bound to go*."], "Albatta biror narsa notoʻgʻri ketadi."),
      m("c1bt-e3-q2", "Scientists are on the verge to finding water.", 5, ["of"], VERGE, ["*on the verge **of***.", "*on the verge of*."], "Olimlar suv topish arafasida."),
      m("c1bt-e3-q3", "The rocket is set to launches on Friday.", 5, ["launch"], SET, ["*set to **launch***.", "*set to launch*."], "Raketa juma kuni uchirilishi kutilmoqda."),
      m("c1bt-e3-q4", "The astronauts are due to returned in May.", 5, ["return"], DUE, ["*due to **return***.", "*due to return*."], "Astronavtlar may oyida qaytishi kerak."),
      m("c1bt-e3-q5", "He is unlikely for win the race.", 3, ["to"], LIKELY, ["*unlikely **to***.", "*unlikely to*."], "Uning poygada yutishi dargumon."),
      m("c1bt-e3-q6", "They were on the point of give up.", 6, ["giving"], VERGE, ["*of **giving** up*.", "*of giving up*."], "Ular taslim boʻlish arafasida edi."),
      rw("c1bt-e3-q7", "A new crew is set to fly to the space station next month.", true, SET, ["Right!", "Toʻgʻri!"], "Kelasi oy kosmik stansiyaga yangi ekipaj uchishi kutilmoqda."),
      rw("c1bt-e3-q8", "Prices are bound rising next year.", false, BOUND, ["*Prices are bound to rise next year.*", "*Prices are bound to rise next year.*"], "Kelasi yil narxlar albatta oshadi."),
    ]),
    exercise("c1bt-e4", 4, ["Rewrite the sentence", "Gapni qayta yozing"], ["Use the words given.", "Berilgan soʻzlardan foydalaning."], [
      f("c1bt-e4-q1", "Prices will certainly rise. (bound)", ["Prices are bound to rise."], BOUND, ["*Prices are bound to rise.*", "*Prices are bound to rise.*"], "Narxlar albatta oshadi."),
      f("c1bt-e4-q2", "The mission will probably be delayed. (likely)", ["The mission is likely to be delayed.", "It is likely that the mission will be delayed."], LIKELY, ["*The mission is likely to be delayed.*", "*The mission is likely to be delayed.*"], "Missiya kechiktirilishi ehtimoli bor."),
      f("c1bt-e4-q3", "Scientists will very soon discover a cure. (verge)", ["Scientists are on the verge of discovering a cure.", "Scientists are on the verge of finding a cure."], VERGE, ["*Scientists are on the verge of discovering a cure.*", "*Scientists are on the verge of discovering a cure.*"], "Olimlar davo kashf qilish arafasida."),
      f("c1bt-e4-q4", "The timetable says the train leaves at 6. (due)", ["The train is due to leave at 6.", "The train is due to leave at six."], DUE, ["*The train is due to leave at 6.*", "*The train is due to leave at 6.*"], "Poyezd soat 6 da joʻnashi kerak."),
      o("c1bt-e4-q5", ["Space travel", "is", "bound to", "become", "cheaper"], ["Space travel is bound to become cheaper."], BOUND, ["*Space travel is bound to become cheaper.*", "*Space travel is bound to become cheaper.*"], "Koinot sayohati albatta arzonlashadi."),
      o("c1bt-e4-q6", ["The company", "is", "on the brink of", "collapse"], ["The company is on the brink of collapse."], VERGE, ["*The company is on the brink of collapse.*", "*The company is on the brink of collapse.*"], "Kompaniya inqiroz yoqasida."),
    ]),
    exercise("c1bt-e5", 5, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("c1bt-e5-q1", "Albatta biror narsa notoʻgʻri ketadi. (bound)", ["Something is bound to go wrong."], BOUND, ["*Something is bound to go wrong.*", "*Something is bound to go wrong.*"], "Something is bound to go wrong."),
      tl("c1bt-e5-q2", "Raketa juma kuni uchirilishi kutilmoqda. (set)", ["The rocket is set to launch on Friday.", "The rocket is set to be launched on Friday."], SET, ["*The rocket is set to launch on Friday.*", "*The rocket is set to launch on Friday.*"], "The rocket is set to launch on Friday."),
      tl("c1bt-e5-q3", "Olimlar Marsda suv topish arafasida. (verge)", ["Scientists are on the verge of finding water on Mars.", "Scientists are on the verge of discovering water on Mars."], VERGE, ["*Scientists are on the verge of finding water on Mars.*", "*Scientists are on the verge of finding water on Mars.*"], "Scientists are on the verge of finding water on Mars."),
      tl("c1bt-e5-q4", "Uning yutishi dargumon. (unlikely)", ["He is unlikely to win.", "She is unlikely to win.", "He's unlikely to win.", "She's unlikely to win."], LIKELY, ["*He is unlikely to win.*", "*He is unlikely to win.*"], "He is unlikely to win."),
      tl("c1bt-e5-q5", "Astronavtlar may oyida qaytishi kerak. (due)", ["The astronauts are due to return in May.", "The astronauts are due to come back in May."], DUE, ["*The astronauts are due to return in May.*", "*The astronauts are due to return in May.*"], "The astronauts are due to return in May."),
      tl("c1bt-e5-q6", "Ikki mamlakat urush yoqasida edi. (brink)", ["The two countries were on the brink of war."], VERGE, ["*The two countries were on the brink of war.*", "*The two countries were on the brink of war.*"], "The two countries were on the brink of war."),
      tl("c1bt-e5-q7", "Keyinroq yomgʻir yogʻishi ehtimoli bor. (likely)", ["It is likely to rain later.", "It's likely to rain later."], LIKELY, ["*It is likely to rain later.*", "*It is likely to rain later.*"], "It is likely to rain later."),
      tl("c1bt-e5-q8", "Tuman sababli reys bekor qilindi. (due to)", ["The flight was cancelled due to fog.", "The flight was canceled due to fog.", "Due to fog, the flight was cancelled.", "The flight was cancelled due to the fog."], DUE, ["*The flight was cancelled due to fog.*", "*The flight was cancelled due to fog.*"], "The flight was cancelled due to fog."),
      tl("c1bt-e5-q9", "Birinchi parvozdan oldin albatta hayajonlanasan. (bound)", ["You're bound to feel nervous before your first flight.", "You are bound to feel nervous before your first flight.", "You're bound to be nervous before your first flight.", "You are bound to be nervous before your first flight."], BOUND, ["*You're bound to feel nervous before your first flight.*", "*You're bound to feel nervous before your first flight.*"], "You're bound to feel nervous before your first flight."),
      tl("c1bt-e5-q10", "Javobni topganimizda taslim boʻlish arafasida edik. (point)", ["We were on the point of giving up when we found the answer."], VERGE, ["*We were on the point of giving up when we found the answer.*", "*We were on the point of giving up when we found the answer.*"], "We were on the point of giving up when we found the answer."),
    ]),
  ],
};
