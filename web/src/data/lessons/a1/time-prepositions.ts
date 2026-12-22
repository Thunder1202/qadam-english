import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "./build";

/* A1 · Unit 14 · in / on / at for time, ordinal numbers and dates. Builds on unit 5 (days, times). */

const AT: Pair = ["*at* + a clock time or *night / the weekend*.", "*at* + soat yoki *night / the weekend*."];
const ON: Pair = ["*on* + a day or a date.", "*on* + kun yoki sana."];
const IN: Pair = ["*in* + a month, a year, a season, or *the morning / afternoon / evening*.", "*in* + oy, yil, fasl yoki *the morning / afternoon / evening*."];
const ORD: Pair = ["Dates use 1st, 2nd, 3rd, 4th…", "Sanalarda 1st, 2nd, 3rd, 4th… ishlatiladi."];

export const lesson: Lesson = {
  id: "a1-time-prepositions",
  n: 14,
  title: ["in / on / at for time, dates", "Vaqt uchun in / on / at, sanalar"],
  summary: [
    "How to say when things happen: *My birthday is **on** 5th May. The party is **at** six. Navruz is **in** March.*",
    "Narsalar qachon boʻlishini aytishni oʻrganasiz: *My birthday is **on** 5th May. The party is **at** six. Navruz is **in** March.*",
  ],
  glossary: { date: "sana", ordinal: "tartib son", month: "oy", season: "fasl" },
  sections: [
    sec("what",
      p("Uzbek adds an ending: *soat oltida, dushanba kuni, martda*. English puts a small word **before**: **at** six, **on** Monday, **in** March.",
        "Oʻzbekcha qoʻshimcha qoʻshiladi: *soat oltida, dushanba kuni, martda*. Inglizcha oldiga kichik soʻz qoʻyiladi: **at** six, **on** Monday, **in** March."),
      ex("The party is **on** Saturday **at** seven.", "Bayram shanba kuni soat yettida.", ["*on* + day, *at* + time.", "*on* + kun, *at* + soat."])),
    sec("built",
      table(["The three words", "Uchta soʻz"], ["", "For · uchun", "Examples · misollar"], [["at", "clock times, night, the weekend", "at 7 o'clock, at night, at the weekend"], ["on", "days, dates", "on Monday, on 1st September, on my birthday"], ["in", "months, years, seasons, parts of the day", "in May, in 2010, in summer, in the morning"]]),
      tip("Small → big: **at** (a point) → **on** (a day) → **in** (a long time).", "Kichikdan kattaga: **at** (nuqta) → **on** (kun) → **in** (uzun vaqt).")),
    sec("forms",
      table(["Ordinal numbers", "Tartib sonlar"], ["", "", ""], [["1st first", "2nd second", "3rd third"], ["4th fourth", "5th fifth", "8th eighth"], ["9th ninth", "12th twelfth", "20th twentieth"], ["21st twenty-first", "22nd twenty-second", "31st thirty-first"]]),
      p("Write *5th May* or *May 5th*. Say *the fifth of May*.", "*5th May* yoki *May 5th* deb yozing. *the fifth of May* deb ayting.")),
    sec("more",
      formula(["Asking", "Soʻrash"], [
        { form: "?", formula: "When is your birthday?", example: "– It's **on** 12th April.", uz: "Tugʻilgan kuningiz qachon? – 12-aprelda." },
        { form: "?", formula: "What's the date today?", example: "– It's the 3rd of March.", uz: "Bugun nechanchi sana? – 3-mart." },
        { form: "?", formula: "What time is the party?", example: "– It's **at** six.", uz: "Bayram soat nechada? – Oltida." }])),
    sec("exceptions",
      warn("No *in / on / at* before *today, tomorrow, every, next, last*: *See you tomorrow*, not *on tomorrow*.", "*today, tomorrow, every, next, last* dan oldin *in / on / at* qoʻyilmaydi: *See you tomorrow*, *on tomorrow* emas."),
      p("*in the morning* but *at night*. *on Monday morning* (a day + part of the day → *on*).", "*in the morning*, lekin *at night*. *on Monday morning* (kun + kun qismi → *on*).")),
    sec("use",
      table(["Months and seasons", "Oylar va fasllar"], ["Season · fasl", "Months · oylar"], [["winter · qish", "December, January, February"], ["spring · bahor", "March, April, May"], ["summer · yoz", "June, July, August"], ["autumn · kuz", "September, October, November"]])),
    sec("signals",
      words(["birthday", "tugʻilgan kun"], ["holiday", "bayram; taʼtil"], ["date", "sana"], ["month", "oy"], ["year", "yil"], ["invite", "taklif qilmoq"])),
    sec("uzbek",
      diff(["Uzbek: *1-sentabr* – a number and a dash.", "English: *1st September* – *st, nd, rd, th* after the number.", "Uzbek ending *-da* → English *in*, *on* or *at* before the word."],
        ["Oʻzbekcha: *1-sentabr* – son va chiziqcha.", "Inglizcha: *1st September* – sondan keyin *st, nd, rd, th*.", "Oʻzbekcha *-da* qoʻshimchasi → inglizcha soʻzdan oldin *in*, *on* yoki *at*."])),
    sec("mistakes",
      mistake("My birthday is in Monday.", "My birthday is **on** Monday.", ["Days → *on*.", "Kunlar → *on*."]),
      mistake("The lesson starts on 9 o'clock.", "The lesson starts **at** 9 o'clock.", ["Clock time → *at*.", "Soat → *at*."]),
      mistake("I'll see you on tomorrow.", "I'll see you tomorrow.", ["No preposition before *tomorrow*.", "*tomorrow* dan oldin predlog yoʻq."])),
    sec("summary",
      rule("at + time / night / the weekend. on + day / date. in + month / year / season / the morning. Dates: 1st, 2nd, 3rd, 4th.",
        "at + soat / night / the weekend. on + kun / sana. in + oy / yil / fasl / the morning. Sanalar: 1st, 2nd, 3rd, 4th.")),
  ],
  exercises: [
    exercise("a1tp-e1", 1, ["in, on or at", "in, on yoki at"], ["Write in, on or at.", "in, on yoki at ni yozing."], [
      t("a1tp-e1-q1", "The party is ___ Saturday.", ["on"], ON, ["A day → **on**.", "Kun → **on**."], "Bayram shanba kuni."),
      t("a1tp-e1-q2", "School starts ___ eight o'clock.", ["at"], AT, ["A clock time → **at**.", "Soat → **at**."], "Maktab soat sakkizda boshlanadi."),
      t("a1tp-e1-q3", "Navruz is ___ March.", ["in"], IN, ["A month → **in**.", "Oy → **in**."], "Navroʻz martda."),
      t("a1tp-e1-q4", "My birthday is ___ 5th May.", ["on"], ON, ["A date → **on**.", "Sana → **on**."], "Tugʻilgan kunim 5-mayda."),
      t("a1tp-e1-q5", "We go to the mountains ___ summer.", ["in"], IN, ["A season → **in**.", "Fasl → **in**."], "Biz yozda togʻlarga boramiz."),
      t("a1tp-e1-q6", "I do my homework ___ the evening.", ["in"], IN, ["*in the evening*.", "*in the evening*."], "Men uy vazifamni kechqurun qilaman."),
      t("a1tp-e1-q7", "My dad works ___ night.", ["at"], AT, ["*at night*.", "*at night*."], "Dadam kechasi ishlaydi."),
      t("a1tp-e1-q8", "My grandpa was born ___ 1955.", ["in"], IN, ["A year → **in**.", "Yil → **in**."], "Bobom 1955-yilda tugʻilgan."),
      t("a1tp-e1-q9", "We play football ___ the weekend.", ["at"], AT, ["*at the weekend*.", "*at the weekend*."], "Biz dam olish kunlari futbol oʻynaymiz."),
    ]),
    exercise("a1tp-e2", 2, ["Ordinal numbers", "Tartib sonlar"], ["Write the word.", "Soʻzni yozing."], [
      t("a1tp-e2-q1", "1st = ___", ["first"], ORD, ["1st = **first**.", "1st = **first**."], "birinchi"),
      t("a1tp-e2-q2", "2nd = ___", ["second"], ORD, ["2nd = **second**.", "2nd = **second**."], "ikkinchi"),
      t("a1tp-e2-q3", "3rd = ___", ["third"], ORD, ["3rd = **third**.", "3rd = **third**."], "uchinchi"),
      t("a1tp-e2-q4", "5th = ___", ["fifth"], ORD, ["5th = **fifth** (not *fiveth*).", "5th = **fifth** (*fiveth* emas)."], "beshinchi"),
      c("a1tp-e2-q5", "Independence Day in Uzbekistan is on the ___ of September.", ["1st", "1th", "1nd"], ORD, ["**1st** = first.", "**1st** = first."], "Oʻzbekistonda Mustaqillik kuni 1-sentabrda."),
      c("a1tp-e2-q6", "Today is the ___ of May.", ["22nd", "22th", "22st"], ORD, ["twenty-second → **22nd**.", "twenty-second → **22nd**."], "Bugun 22-may."),
    ]),
    exercise("a1tp-e3", 3, ["Pick the right words", "Toʻgʻri soʻzlarni tanlang"], ["Pick the right answer.", "Toʻgʻri javobni tanlang."], [
      c("a1tp-e3-q1", "See you ___!", ["tomorrow", "on tomorrow", "at tomorrow"], ["No preposition before *tomorrow*.", "*tomorrow* dan oldin predlog yoʻq."], ["**tomorrow** alone.", "Faqat **tomorrow**."], "Ertaga koʻrishguncha!"),
      c("a1tp-e3-q2", "We have English ___ Monday morning.", ["on", "in", "at"], ON, ["A day + morning → **on**.", "Kun + ertalab → **on**."], "Dushanba kuni ertalab ingliz tili darsimiz bor."),
      c("a1tp-e3-q3", "When is your birthday? – ___", ["It's on 12th April.", "It's at April.", "It's in 12th April."], ON, ["A date → **on**.", "Sana → **on**."], "Tugʻilgan kuningiz qachon? – 12-aprelda."),
      c("a1tp-e3-q4", "I go to bed ___ ten o'clock.", ["at", "on", "in"], AT, ["Clock time → **at**.", "Soat → **at**."], "Men soat oʻnda yotaman."),
      c("a1tp-e3-q5", "It's very cold ___ winter.", ["in", "on", "at"], IN, ["A season → **in**.", "Fasl → **in**."], "Qishda juda sovuq."),
      c("a1tp-e3-q6", "What's the date today? – It's the ___ of October.", ["third", "three", "thirty"], ORD, ["Dates → **third**.", "Sana → **third**."], "Bugun nechanchi sana? – 3-oktabr."),
    ]),
    exercise("a1tp-e4", 4, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a1tp-e4-q1", "The concert is in Friday.", 3, ["on"], ON, ["A day → *on*.", "Kun → *on*."], "Konsert juma kuni."),
      m("a1tp-e4-q2", "My lesson starts on 3 o'clock.", 3, ["at"], AT, ["Clock time → *at*.", "Soat → *at*."], "Darsim soat uchda boshlanadi."),
      m("a1tp-e4-q3", "We go to the sea at July.", 5, ["in"], IN, ["A month → *in*.", "Oy → *in*."], "Biz iyulda dengizga boramiz."),
      rw("a1tp-e4-q4", "My birthday is on 3rd June.", true, ON, ["*on* + date. Right!", "*on* + sana. Toʻgʻri!"], "Tugʻilgan kunim 3-iyunda."),
      rw("a1tp-e4-q5", "I play chess in the weekend.", false, AT, ["*at the weekend*.", "*at the weekend*."], "Men dam olish kunlari shaxmat oʻynayman."),
    ]),
    exercise("a1tp-e5", 5, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a1tp-e5-q1", "Bayram shanba kuni soat oltida.", ["The party is on Saturday at six.", "The party is on Saturday at 6.", "The party is at six on Saturday.", "The party is on Saturday at six o'clock."], ON, ["*on Saturday at six*.", "*on Saturday at six*."], "The party is on Saturday at six."),
      tl("a1tp-e5-q2", "Tugʻilgan kuning qachon?", ["When is your birthday?", "When's your birthday?"], ON, ["*When is your birthday?*", "*When is your birthday?*"], "When is your birthday?"),
      tl("a1tp-e5-q3", "Navroʻz martda.", ["Navruz is in March."], IN, ["*Navruz is in March.*", "*Navruz is in March.*"], "Navruz is in March."),
      tl("a1tp-e5-q4", "Men kechasi uxlayman.", ["I sleep at night."], AT, ["*at night*.", "*at night*."], "I sleep at night."),
    ]),
  ],
};
