import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* A2 · Unit 4 · Past continuous (was / were + -ing) and past simple together: when / while. Builds on A1 units 12, 15–17. */

const PC: Pair = ["was / were + verb-ing: an action in progress in the past.", "was / were + feʼl-ing: oʻtmishda davom etayotgan ish."];
const WAS: Pair = ["I / he / she / it → *was*; you / we / they → *were*.", "I / he / she / it → *was*; you / we / they → *were*."];
const WHEN: Pair = ["The long action → past continuous. The short action that stops it → past simple.", "Uzun ish → past continuous. Uni toʻxtatgan qisqa ish → past simple."];
const WHILE: Pair = ["*while* + the long action (past continuous).", "*while* + uzun ish (past continuous)."];

export const lesson: Lesson = {
  id: "a2-past-continuous",
  n: 4,
  title: ["Past continuous and past simple", "Oʻtgan davomli va oʻtgan oddiy zamon"],
  summary: [
    "How to tell a story: what was happening, and what happened: *I was walking home when I saw two children waving.*",
    "Hikoya aytishni oʻrganasiz: nima boʻlayotgan edi va nima boʻldi: *I was walking home when I saw two children waving.*",
  ],
  glossary: { background: "fon, sharoit", interrupt: "boʻlmoq, toʻxtatmoq", "in progress": "davom etayotgan" },
  sections: [
    sec("what",
      p("The **past continuous** (*was / were + -ing*) shows an action that was in progress at a time in the past. It sets the scene of a story. The **past simple** shows the short, finished events.",
        "**Past continuous** (*was / were + -ing*) oʻtmishdagi maʼlum vaqtda davom etayotgan ishni bildiradi. U hikoyaning fonini yaratadi. **Past simple** qisqa, tugagan voqealarni bildiradi."),
      ex("At eight o'clock last night I **was doing** my homework.", "Kecha soat sakkizda uy vazifamni qilayotgan edim.", ["In progress at 8 → *was doing*.", "Soat 8 da davom etayotgan → *was doing*."]),
      ex("I **was walking** home when it **started** to rain.", "Uyga ketayotganimda yomgʻir yogʻa boshladi.", ["Long action + short action.", "Uzun ish + qisqa ish."])),
    sec("built",
      table(["was / were + -ing", "was / were + -ing"], ["Subject", "+", "-", "?"], [["I / he / she / it", "was playing", "wasn't playing", "Was … playing?"], ["you / we / they", "were playing", "weren't playing", "Were … playing?"]]),
      tip("The *-ing* spelling is the same as A1: *run → running, write → writing*.", "*-ing* ning yozilishi A1 dagidek: *run → running, write → writing*.")),
    sec("forms",
      formula(["when and while", "when va while"], [
        { form: "+", formula: "past continuous + when + past simple", example: "We **were having** dinner **when** the phone **rang**.", uz: "Kechki ovqat qilayotganimizda telefon jiringladi." },
        { form: "+", formula: "While + past continuous, past simple", example: "**While** I **was cooking**, I **cut** my finger.", uz: "Ovqat pishirayotganimda barmogʻimni kesib oldim." },
        { form: "?", formula: "What were you doing when…?", example: "What **were** you **doing when** I **called**?", uz: "Men qoʻngʻiroq qilganimda nima qilayotgan eding?" }])),
    sec("more",
      p("Two long actions at the same time: past continuous + **while** + past continuous.", "Bir vaqtda ikkita uzun ish: past continuous + **while** + past continuous."),
      ex("Mum **was cooking while** Dad **was cleaning**.", "Onam ovqat pishirayotganida dadam tozalayotgan edi.", ["Both long → both continuous.", "Ikkalasi uzun → ikkalasi continuous."])),
    sec("exceptions",
      warn("State verbs (*know, like, want*) don't take *-ing*, in the past too: *I **knew** the answer*, not *I was knowing*.", "Holat feʼllari (*know, like, want*) oʻtmishda ham *-ing* olmaydi: *I **knew** the answer*, *I was knowing* emas."),
      p("A list of events one after another → all past simple: *I **got up**, **had** breakfast and **left**.*", "Ketma-ket voqealar → hammasi past simple: *I **got up**, **had** breakfast and **left**.*")),
    sec("use",
      p("Start a story with the scene, then the events:", "Hikoyani fon bilan boshlang, keyin voqealarni ayting:"),
      ex("It **was raining** and people **were hurrying** home. Suddenly I **heard** a strange noise.", "Yomgʻir yogʻayotgan va odamlar uyga shoshilayotgan edi. Toʻsatdan gʻalati ovoz eshitdim.", ["Scene → continuous; event → simple.", "Fon → continuous; voqea → simple."])),
    sec("signals",
      words(["when", "…ganda"], ["while", "…ayotganda"], ["suddenly", "toʻsatdan"], ["at that moment", "oʻsha paytda"], ["at 8 o'clock yesterday", "kecha soat 8 da"], ["all evening", "kechqurun boʻyi"])),
    sec("uzbek",
      diff(["Uzbek: *-ayotgan edi*: *yurayotgan edim*.", "English: *was / were + -ing*: *I was walking*.", "Uzbek *…ayotganimda* → English *while I was …* or *when* + past simple on the other part."],
        ["Oʻzbekcha: *-ayotgan edi*: *yurayotgan edim*.", "Inglizcha: *was / were + -ing*: *I was walking*.", "Oʻzbekcha *…ayotganimda* → inglizcha *while I was …* yoki boshqa qismda *when* + past simple."])),
    sec("mistakes",
      mistake("I was walk home when I saw him.", "I was **walking** home when I saw him.", PC),
      mistake("They was playing football.", "They **were** playing football.", WAS),
      mistake("While I watched TV, the lights went out.", "While I **was watching** TV, the lights went out.", WHILE)),
    sec("summary",
      rule("was / were + -ing = in progress in the past (the scene). Past simple = the event. Long action + when + short action. While + long action.",
        "was / were + -ing = oʻtmishda davom etayotgan (fon). Past simple = voqea. Uzun ish + when + qisqa ish. While + uzun ish.")),
  ],
  exercises: [
    exercise("a2pc-e1", 1, ["was / were + -ing", "was / were + -ing"], ["Write the verb in the past continuous.", "Feʼlni past continuous da yozing."], [
      t("a2pc-e1-q1", "At 9 pm I ___ a film. (watch)", ["was watching"], PC, ["*I* → **was watching**.", "*I* → **was watching**."], "Kechki soat 9 da film koʻrayotgan edim."),
      t("a2pc-e1-q2", "The children ___ in the yard. (play)", ["were playing"], WAS, ["*The children* (they) → **were playing**.", "*The children* (they) → **were playing**."], "Bolalar hovlida oʻynayotgan edi."),
      t("a2pc-e1-q3", "It ___ when we left the house. (rain)", ["was raining"], PC, ["*It* → **was raining**.", "*It* → **was raining**."], "Uydan chiqqanimizda yomgʻir yogʻayotgan edi."),
      t("a2pc-e1-q4", "We ___ for the bus at that moment. (wait)", ["were waiting"], WAS, ["*We* → **were waiting**.", "*We* → **were waiting**."], "Oʻsha paytda avtobus kutayotgan edik."),
      t("a2pc-e1-q5", "My sister ___ on the phone all evening. (talk)", ["was talking"], PC, ["*My sister* (she) → **was talking**.", "*My sister* (she) → **was talking**."], "Opam kechqurun boʻyi telefonda gaplashayotgan edi."),
      t("a2pc-e1-q6", "You ___ very fast! (run)", ["were running"], WAS, ["*You* → **were running**.", "*You* → **were running**."], "Sen juda tez yugurayotgan eding!"),
    ]),
    exercise("a2pc-e2", 2, ["Continuous or simple?", "Continuous yoki simple?"], ["Write the right form.", "Toʻgʻri shaklni yozing."], [
      t("a2pc-e2-q1", "I was walking home when I ___ my teacher. (see)", ["saw"], WHEN, ["The short event → **saw**.", "Qisqa voqea → **saw**."], "Uyga ketayotganimda oʻqituvchimni koʻrdim."),
      t("a2pc-e2-q2", "We ___ dinner when the lights went out. (have)", ["were having"], WHEN, ["The long action → **were having**.", "Uzun ish → **were having**."], "Kechki ovqat qilayotganimizda chiroq oʻchib qoldi."),
      t("a2pc-e2-q3", "While she was cooking, she ___ her finger. (cut)", ["cut"], WHILE, ["The short event → **cut** (irregular).", "Qisqa voqea → **cut** (notoʻgʻri feʼl)."], "U ovqat pishirayotganda barmogʻini kesib oldi."),
      t("a2pc-e2-q4", "The phone rang while I ___ a shower. (have)", ["was having"], WHILE, ["*while* + **was having**.", "*while* + **was having**."], "Dush qabul qilayotganimda telefon jiringladi."),
      t("a2pc-e2-q5", "He ___ off his bike when he was riding to school. (fall)", ["fell"], WHEN, ["The short event → **fell**.", "Qisqa voqea → **fell**."], "U maktabga velosipedda ketayotganda yiqildi."),
      t("a2pc-e2-q6", "When I ___ the room, everyone was laughing. (enter)", ["entered"], WHEN, ["The short event → **entered**.", "Qisqa voqea → **entered**."], "Xonaga kirganimda hamma kulayotgan edi."),
    ]),
    exercise("a2pc-e3", 3, ["Pick the right words", "Toʻgʻri soʻzlarni tanlang"], ["Pick the right answer.", "Toʻgʻri javobni tanlang."], [
      c("a2pc-e3-q1", "What ___ you doing at 7 o'clock yesterday?", ["were", "did", "was"], WAS, ["*you* → **were**.", "*you* → **were**."], "Kecha soat 7 da nima qilayotgan eding?"),
      c("a2pc-e3-q2", "I ___ sleeping when you called.", ["wasn't", "weren't", "didn't"], WAS, ["*I* → **wasn't**.", "*I* → **wasn't**."], "Sen qoʻngʻiroq qilganingda uxlamayotgan edim."),
      c("a2pc-e3-q3", "___ I was walking in the park, I met an old friend.", ["While", "During", "Then"], WHILE, ["Long action → **While**.", "Uzun ish → **While**."], "Parkda sayr qilayotganimda eski doʻstimni uchratdim."),
      c("a2pc-e3-q4", "Suddenly the dog ___ at me.", ["barked", "was barking", "barking"], ["*Suddenly* = a short event.", "*Suddenly* = qisqa voqea."], ["**barked**.", "**barked**."], "Toʻsatdan it menga hurdi."),
      c("a2pc-e3-q5", "I ___ the answer, so I put up my hand.", ["knew", "was knowing", "know"], ["*know* is a state verb.", "*know* – holat feʼli."], ["**knew**.", "**knew**."], "Men javobni bilardim, shuning uchun qoʻl koʻtardim."),
      c("a2pc-e3-q6", "Were they waiting for us? – Yes, they ___ .", ["were", "did", "was"], WAS, ["*Yes, they were.*", "*Yes, they were.*"], "Ular bizni kutayotgan edimi? – Ha."),
    ]),
    exercise("a2pc-e4", 4, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a2pc-e4-q1", "We was watching a match when Dad came home.", 1, ["were"], WAS, ["*We* → *were*.", "*We* → *were*."], "Dadam uyga kelganda biz oʻyin koʻrayotgan edik."),
      m("a2pc-e4-q2", "I was read a book when I fell asleep.", 2, ["reading"], PC, ["*was* + *reading*.", "*was* + *reading*."], "Kitob oʻqiyotganimda uxlab qoldim."),
      rw("a2pc-e4-q3", "She cooking when the guests arrived.", false, WHEN, ["*was* is missing: *She **was** cooking when the guests arrived.*", "*was* tushib qolgan: *She **was** cooking when the guests arrived.*"], "Mehmonlar kelganda u ovqat pishirayotgan edi."),
      rw("a2pc-e4-q4", "While I was waving at the children, I saw their dad behind me.", true, WHILE, ["*While* + long action; *saw* = short event. Right!", "*While* + uzun ish; *saw* = qisqa voqea. Toʻgʻri!"], "Bolalarga qoʻl siltayotganimda orqamda ularning dadasini koʻrdim."),
      rw("a2pc-e4-q5", "What did you doing when the teacher came in?", false, WAS, ["*What **were** you doing…?*", "*What **were** you doing…?*"], "Oʻqituvchi kirganda nima qilayotgan eding?"),
      m("a2pc-e4-q6", "My brothers wasn't listening to the teacher.", 2, ["weren't"], WAS, ["*My brothers* (they) → *weren't*.", "*My brothers* (they) → *weren't*."], "Akalarim oʻqituvchini tinglamayotgan edi."),
    ]),
    exercise("a2pc-e5", 5, ["Join the sentences", "Gaplarni birlashtiring"], ["Write one sentence with when or while.", "when yoki while bilan bitta gap yozing."], [
      f("a2pc-e5-q1", "I was walking to school. I found some money. (when)", ["I was walking to school when I found some money."], WHEN, ["Long + *when* + short.", "Uzun + *when* + qisqa."], "Maktabga ketayotganimda pul topib oldim."),
      f("a2pc-e5-q2", "We were playing football. It started to rain. (when)", ["We were playing football when it started to rain.", "We were playing football when it started raining."], WHEN, ["Long + *when* + short.", "Uzun + *when* + qisqa."], "Futbol oʻynayotganimizda yomgʻir yogʻa boshladi."),
      f("a2pc-e5-q3", "My dad was driving. He saw an accident. (while)", ["While my dad was driving, he saw an accident.", "While he was driving, my dad saw an accident.", "My dad saw an accident while he was driving."], WHILE, ["*While* + long, short.", "*While* + uzun, qisqa."], "Dadam mashina haydayotganda avariyani koʻrdi."),
    ]),
    exercise("a2pc-e6", 6, ["Make a sentence", "Gap tuzing"], ["Put the words in order.", "Soʻzlarni tartib bilan qoʻying."], [
      o("a2pc-e6-q1", ["were", "What", "doing", "you", "?"], ["What were you doing?"], WAS, ["*What were you doing?*", "*What were you doing?*"], "Nima qilayotgan eding?"),
      o("a2pc-e6-q2", ["was shining", "The sun", "and", "were singing", "the birds"], ["The sun was shining and the birds were singing."], PC, ["Two background actions.", "Ikkita fon ishi."], "Quyosh charaqlab, qushlar sayrayotgan edi."),
      o("a2pc-e6-q3", ["when", "I was sleeping", "rang", "the phone"], ["I was sleeping when the phone rang."], WHEN, ["Long + *when* + short.", "Uzun + *when* + qisqa."], "Uxlayotganimda telefon jiringladi."),
      o("a2pc-e6-q4", ["weren't", "We", "TV", "watching"], ["We weren't watching TV."], WAS, ["*weren't* + *watching*.", "*weren't* + *watching*."], "Biz televizor koʻrmayotgan edik."),
    ]),
    exercise("a2pc-e7", 7, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a2pc-e7-q1", "Kecha soat sakkizda uy vazifamni qilayotgan edim.", ["I was doing my homework at eight o'clock yesterday.", "At eight o'clock yesterday I was doing my homework.", "I was doing my homework at 8 o'clock yesterday.", "At 8 o'clock yesterday I was doing my homework.", "Yesterday at eight o'clock I was doing my homework."], PC, ["*I was doing my homework at eight o'clock yesterday.*", "*I was doing my homework at eight o'clock yesterday.*"], "I was doing my homework at eight o'clock yesterday."),
      tl("a2pc-e7-q2", "Telefon jiringlaganda biz ovqatlanayotgan edik.", ["We were eating when the phone rang.", "We were having dinner when the phone rang.", "We were having lunch when the phone rang.", "When the phone rang, we were eating."], WHEN, ["*We were eating when the phone rang.*", "*We were eating when the phone rang.*"], "We were eating when the phone rang."),
      tl("a2pc-e7-q3", "Parkda sayr qilayotganimda eski doʻstimni uchratdim.", ["While I was walking in the park, I met an old friend.", "I met an old friend while I was walking in the park.", "When I was walking in the park, I met an old friend.", "I was walking in the park when I met an old friend."], WHILE, ["*While I was walking in the park, I met an old friend.*", "*While I was walking in the park, I met an old friend.*"], "While I was walking in the park, I met an old friend."),
      tl("a2pc-e7-q4", "Ular nima qilayotgan edi?", ["What were they doing?"], WAS, ["*What were they doing?*", "*What were they doing?*"], "What were they doing?"),
    ]),
  ],
};
