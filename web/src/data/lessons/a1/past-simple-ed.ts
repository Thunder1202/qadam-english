import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "./build";

/* A1 · Unit 16 · Past simple of regular verbs (-ed), did / didn't. Builds on unit 15 (was / were) and units 5–6 (do / does). */

const ED: Pair = ["Past simple: verb + *-ed*. The same for everyone.", "Past simple: feʼl + *-ed*. Hamma uchun bir xil."];
const ed = (v: string, out: string, how: [string, string]): Pair => [`*${v}* → **${out}** (${how[0]}).`, `*${v}* → **${out}** (${how[1]}).`];
const PLUS: [string, string] = ["+ ed", "+ ed"];
const D: [string, string] = ["ends in *e*: + d", "*e* bilan tugaydi: + d"];
const Y: [string, string] = ["consonant + *y*: y → ied", "undosh + *y*: y → ied"];
const DBL: [string, string] = ["short word, one vowel + one consonant: double it", "qisqa soʻz, bitta unli + bitta undosh: ikkilanadi"];
const DID: Pair = ["Negative and question use *did* + the verb with no *-ed*.", "Inkor va soʻroqda *did* + *-ed* siz feʼl."];

export const lesson: Lesson = {
  id: "a1-past-simple-ed",
  n: 16,
  title: ["Past simple: -ed, did / didn't", "Oʻtgan zamon: -ed, did / didn't"],
  summary: [
    "How to say what you did: *I watched a film. I didn't play football. Did you finish your homework?*",
    "Nima qilganingizni aytishni oʻrganasiz: *I watched a film. I didn't play football. Did you finish your homework?*",
  ],
  glossary: { "past simple": "oʻtgan oddiy zamon", regular: "toʻgʻri (feʼl)", ending: "qoʻshimcha" },
  sections: [
    sec("what",
      p("For finished actions in the past, most verbs add **-ed**: *play → play**ed**, watch → watch**ed***. Uzbek adds *-di*: *oʻynadim*.",
        "Oʻtmishda tugagan ishlar uchun koʻp feʼllar **-ed** oladi: *play → play**ed**, watch → watch**ed***. Oʻzbekcha *-di* qoʻshiladi: *oʻynadim*."),
      ex("I **watched** a film yesterday.", "Kecha film koʻrdim.", ["*watch* + *-ed*.", "*watch* + *-ed*."]),
      ex("We **didn't play** football.", "Biz futbol oʻynamadik.", ["*didn't* + *play* (no *-ed*).", "*didn't* + *play* (*-ed* siz)."])),
    sec("built",
      formula(["The formula", "Formula"], [
        { form: "+", formula: "Subject + verb-ed", example: "She **cleaned** her room.", uz: "U xonasini tozaladi." },
        { form: "-", formula: "Subject + didn't + verb", example: "She **didn't clean** her room.", uz: "U xonasini tozalamadi." },
        { form: "?", formula: "Did + subject + verb?", example: "**Did** she **clean** her room?", uz: "U xonasini tozaladimi?" }]),
      tip("*did* is the past of *do / does*. After *did*, the verb has no *-ed*.", "*did* – *do / does* ning oʻtgan shakli. *did* dan keyin feʼl *-ed* olmaydi.")),
    sec("forms",
      table(["Spelling -ed", "-ed ni yozish"], ["Rule · qoida", "Verb · feʼl", "Past"], [["most verbs: + ed", "play, watch, help", "played, watched, helped"], ["ends in -e: + d", "like, dance, live", "liked, danced, lived"], ["consonant + y: → ied", "study, try, carry", "studied, tried, carried"], ["one vowel + one consonant: double", "stop, plan", "stopped, planned"]]),
      table(["Short answers", "Qisqa javoblar"], ["Question", "Yes", "No"], [["Did you like it?", "Yes, I did.", "No, I didn't."], ["Did he call you?", "Yes, he did.", "No, he didn't."]])),
    sec("more",
      p("Say *-ed* three ways: /t/ *walked*, /d/ *played*, /ɪd/ *wanted*. Only after *t* or *d* do you hear an extra sound.", "*-ed* uch xil oʻqiladi: /t/ *walked*, /d/ *played*, /ɪd/ *wanted*. Faqat *t* yoki *d* dan keyin qoʻshimcha boʻgʻin eshitiladi."),
      ex("What **did** you **do** at the weekend? – I **visited** my grandma.", "Dam olish kunlari nima qildingiz? – Buvimnikiga bordim.", ["Question with *did* + answer with *-ed*.", "*did* li savol + *-ed* li javob."])),
    sec("exceptions",
      warn("Some verbs don't use *-ed*: *go → went, see → saw*. That is unit 17.", "Baʼzi feʼllar *-ed* olmaydi: *go → went, see → saw*. Bu 17-dars."),
      p("*was / were* (unit 15) don't use *did*: *Were you tired?* not *Did you be tired?*", "*was / were* (15-dars) bilan *did* ishlatilmaydi: *Were you tired?*, *Did you be tired?* emas.")),
    sec("use",
      table(["Useful -ed verbs", "Foydali -ed feʼllar"], ["Verb", "Past", "Uzbek"], [["watch", "watched", "koʻrdi"], ["play", "played", "oʻynadi"], ["visit", "visited", "borib koʻrdi"], ["cook", "cooked", "pishirdi"], ["study", "studied", "oʻqidi, oʻrgandi"], ["walk", "walked", "piyoda yurdi"]])),
    sec("signals",
      words(["yesterday", "kecha"], ["last weekend", "oʻtgan dam olish kunlari"], ["ago", "…oldin"], ["then", "keyin"], ["after that", "shundan keyin"], ["finally", "nihoyat"])),
    sec("uzbek",
      diff(["Uzbek: *-di* + person ending: *oʻynadim, oʻynading, oʻynadi*.", "English: *played* for everyone – no person ending.", "Uzbek *oʻynamadim* → English *I didn't play* (*didn't* + plain verb)."],
        ["Oʻzbekcha: *-di* + shaxs qoʻshimchasi: *oʻynadim, oʻynading, oʻynadi*.", "Inglizcha: hamma uchun *played* – shaxs qoʻshimchasi yoʻq.", "Oʻzbekcha *oʻynamadim* → inglizcha *I didn't play* (*didn't* + oddiy feʼl)."])),
    sec("mistakes",
      mistake("I didn't played football.", "I didn't **play** football.", ["After *didn't*: no *-ed*.", "*didn't* dan keyin *-ed* yoʻq."]),
      mistake("Did you watched the film?", "Did you **watch** the film?", ["After *did*: no *-ed*.", "*did* dan keyin *-ed* yoʻq."]),
      mistake("She studyed English.", "She **studied** English.", ["*study* → *studied*.", "*study* → *studied*."])),
    sec("summary",
      rule("verb + ed (liked, studied, stopped). Negative: didn't + verb. Question: Did + subject + verb? Short answers: Yes, I did. / No, I didn't.",
        "feʼl + ed (liked, studied, stopped). Inkor: didn't + feʼl. Soʻroq: Did + ega + feʼl? Qisqa javob: Yes, I did. / No, I didn't.")),
  ],
  exercises: [
    exercise("a1pe-e1", 1, ["Write the past", "Oʻtgan shaklni yozing"], ["Write the verb in the past simple.", "Feʼlni past simple da yozing."], [
      t("a1pe-e1-q1", "I ___ TV last night. (watch)", ["watched"], ED, ed("watch", "watched", PLUS), "Kecha kechqurun televizor koʻrdim."),
      t("a1pe-e1-q2", "We ___ football after school. (play)", ["played"], ED, ed("play", "played", PLUS), "Maktabdan keyin futbol oʻynadik."),
      t("a1pe-e1-q3", "She ___ the song. (like)", ["liked"], ED, ed("like", "liked", D), "U qoʻshiqni yoqtirdi."),
      t("a1pe-e1-q4", "He ___ for the test. (study)", ["studied"], ED, ed("study", "studied", Y), "U testga tayyorlandi."),
      t("a1pe-e1-q5", "The bus ___ near the school. (stop)", ["stopped"], ED, ed("stop", "stopped", DBL), "Avtobus maktab yonida toʻxtadi."),
      t("a1pe-e1-q6", "My mum ___ plov on Sunday. (cook)", ["cooked"], ED, ed("cook", "cooked", PLUS), "Onam yakshanba kuni palov pishirdi."),
      t("a1pe-e1-q7", "We ___ our grandparents. (visit)", ["visited"], ED, ed("visit", "visited", PLUS), "Biz bobo-buvimiznikiga bordik."),
      t("a1pe-e1-q8", "They ___ at the party. (dance)", ["danced"], ED, ed("dance", "danced", D), "Ular bayramda raqsga tushishdi."),
      t("a1pe-e1-q9", "I ___ to open the door. (try)", ["tried"], ED, ed("try", "tried", Y), "Men eshikni ochishga urindim."),
    ]),
    exercise("a1pe-e2", 2, ["Negative and questions", "Inkor va soʻroq"], ["Write the sentence.", "Gapni yozing."], [
      f("a1pe-e2-q1", "I played chess. (−)", ["I didn't play chess.", "I did not play chess."], DID, ["*didn't* + *play*.", "*didn't* + *play*."], "Men shaxmat oʻynamadim."),
      f("a1pe-e2-q2", "She cleaned her room. (−)", ["She didn't clean her room.", "She did not clean her room."], DID, ["*didn't* + *clean*.", "*didn't* + *clean*."], "U xonasini tozalamadi."),
      f("a1pe-e2-q3", "You watched the match. (?)", ["Did you watch the match?"], DID, ["*Did* + *you* + *watch*?", "*Did* + *you* + *watch*?"], "Oʻyinni koʻrdingmi?"),
      f("a1pe-e2-q4", "Your dad called you. (?)", ["Did your dad call you?"], DID, ["*Did* + *your dad* + *call*?", "*Did* + *your dad* + *call*?"], "Dadang senga qoʻngʻiroq qildimi?"),
      c("a1pe-e2-q5", "Did you like the film? – Yes, ___.", ["I did", "I liked", "I was"], DID, ["*Yes, I did.*", "*Yes, I did.*"], "Film yoqdimi? – Ha."),
      c("a1pe-e2-q6", "Did they walk to school? – No, ___.", ["they didn't", "they don't", "they weren't"], DID, ["*No, they didn't.*", "*No, they didn't.*"], "Ular maktabga piyoda borishdimi? – Yoʻq."),
    ]),
    exercise("a1pe-e3", 3, ["Pick the right words", "Toʻgʻri soʻzlarni tanlang"], ["Pick the right answer.", "Toʻgʻri javobni tanlang."], [
      c("a1pe-e3-q1", "I ___ my homework yesterday.", ["finished", "finish", "finishing"], ED, ["*yesterday* → **finished**.", "*yesterday* → **finished**."], "Kecha uy vazifamni tugatdim."),
      c("a1pe-e3-q2", "We didn't ___ the museum.", ["visit", "visited", "visits"], DID, ["*didn't* + **visit**.", "*didn't* + **visit**."], "Biz muzeyga bormadik."),
      c("a1pe-e3-q3", "What ___ you do last weekend?", ["did", "do", "were"], DID, ["Past question → **did**.", "Oʻtgan zamon savoli → **did**."], "Oʻtgan dam olish kunlari nima qildingiz?"),
      c("a1pe-e3-q4", "My sister ___ tired after school.", ["was", "did", "tired"], ["*tired* is an adjective: use *was*.", "*tired* – sifat: *was* ishlating."], ["**was** tired (unit 15).", "**was** tired (15-dars)."], "Singlim maktabdan keyin charchagan edi."),
      c("a1pe-e3-q5", "He ___ Russian at university.", ["studied", "studyed", "studed"], ED, ed("study", "studied", Y), "U universitetda rus tilini oʻrgandi."),
    ]),
    exercise("a1pe-e4", 4, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a1pe-e4-q1", "I didn't watched the news.", 2, ["watch"], DID, ["After *didn't*: *watch*.", "*didn't* dan keyin: *watch*."], "Men yangiliklarni koʻrmadim."),
      m("a1pe-e4-q2", "Did she cooked dinner?", 2, ["cook"], DID, ["After *did*: *cook*.", "*did* dan keyin: *cook*."], "U kechki ovqat pishirdimi?"),
      m("a1pe-e4-q3", "We play tennis last Sunday.", 1, ["played"], ED, ["*last Sunday* → *played*.", "*last Sunday* → *played*."], "Oʻtgan yakshanba tennis oʻynadik."),
      m("a1pe-e4-q4", "The car stoped at the corner.", 2, ["stopped"], ED, ed("stop", "stopped", DBL), "Mashina burchakda toʻxtadi."),
      rw("a1pe-e4-q5", "Did you enjoy the party?", true, DID, ["*Did* + *enjoy*. Right!", "*Did* + *enjoy*. Toʻgʻri!"], "Bayram sizga yoqdimi?"),
    ]),
    exercise("a1pe-e5", 5, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a1pe-e5-q1", "Kecha film koʻrdim.", ["I watched a film yesterday.", "Yesterday I watched a film.", "I watched a movie yesterday.", "Yesterday I watched a movie."], ED, ["*I watched a film yesterday.*", "*I watched a film yesterday.*"], "I watched a film yesterday."),
      tl("a1pe-e5-q2", "Biz futbol oʻynamadik.", ["We didn't play football.", "We did not play football."], DID, ["*We didn't play football.*", "*We didn't play football.*"], "We didn't play football."),
      tl("a1pe-e5-q3", "Uy vazifangni tugatdingmi?", ["Did you finish your homework?"], DID, ["*Did you finish your homework?*", "*Did you finish your homework?*"], "Did you finish your homework?"),
      tl("a1pe-e5-q4", "Onam palov pishirdi.", ["My mum cooked plov.", "My mother cooked plov.", "Mum cooked plov."], ED, ["*My mum cooked plov.*", "*My mum cooked plov.*"], "My mum cooked plov."),
      tl("a1pe-e5-q5", "U (qiz) menga qoʻngʻiroq qilmadi.", ["She didn't call me.", "She did not call me."], DID, ["*She didn't call me.*", "*She didn't call me.*"], "She didn't call me."),
    ]),
  ],
};
