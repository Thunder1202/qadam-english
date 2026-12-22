import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* A2 · Unit 7 · will / won't: predictions, promises, offers, decisions made now; I think … will, probably. Builds on A1 unit 18 (going to). */

const WILL: Pair = ["will + verb (no *to*, no *-s*), the same for everyone.", "will + feʼl (*to* siz, *-s* siz), hamma uchun bir xil."];
const WONT: Pair = ["Negative: *won't* (= will not) + verb.", "Inkor: *won't* (= will not) + feʼl."];
const PRED: Pair = ["Predictions (what you think about the future): *I think … will …*", "Bashorat (kelajak haqida fikr): *I think … will …*"];
const NOW: Pair = ["A decision you make now, a promise or an offer → *will*.", "Hozir qabul qilingan qaror, vaʼda yoki taklif → *will*."];
const GOING: Pair = ["A plan you made before → *going to*.", "Oldindan qilingan reja → *going to*."];

export const lesson: Lesson = {
  id: "a2-will",
  n: 7,
  title: ["will and won't", "will va won't"],
  summary: [
    "How to talk about the future you imagine: *Robots will do our homework. I think it will rain. I'll help you!*",
    "Tasavvurdagi kelajak haqida gapirishni oʻrganasiz: *Robots will do our homework. I think it will rain. I'll help you!*",
  ],
  glossary: { prediction: "bashorat", promise: "vaʼda", offer: "taklif", decision: "qaror" },
  sections: [
    sec("what",
      p("**will** + verb talks about the future. Use it for **predictions** (what you think will happen), **promises**, **offers** and **decisions** you make at the moment of speaking.",
        "**will** + feʼl kelajak haqida gapiradi. U **bashorat** (nima boʻladi deb oʻylaysiz), **vaʼda**, **taklif** va gapirayotgan paytda qabul qilingan **qaror** uchun ishlatiladi."),
      ex("In 2050 people **will live** on the Moon.", "2050-yilda odamlar Oyda yashaydi.", ["A prediction.", "Bashorat."]),
      ex("Don't worry, I**'ll help** you with your homework.", "Xavotir olma, uy vazifangga yordam beraman.", ["An offer / a promise.", "Taklif / vaʼda."])),
    sec("built",
      formula(["will for everyone", "Hamma uchun will"], [
        { form: "+", formula: "subject + will ('ll) + verb", example: "She**'ll be** a great doctor.", uz: "U ajoyib shifokor boʻladi." },
        { form: "-", formula: "subject + won't (will not) + verb", example: "It **won't rain** tomorrow.", uz: "Ertaga yomgʻir yogʻmaydi." },
        { form: "?", formula: "Will + subject + verb?", example: "**Will** you **come** to my party? – Yes, I **will**. / No, I **won't**.", uz: "Bazmimga kelasanmi? – Ha. / Yoʻq." }]),
      tip("No *to* and no *-s* after *will*: *he will go*, not *he will goes* or *he will to go*.", "*will* dan keyin *to* ham, *-s* ham yoʻq: *he will go*, *he will goes* emas.")),
    sec("forms",
      table(["Four uses", "Toʻrt xil ishlatilishi"], ["Use", "Example"], [["prediction", "I think robots **will** teach in schools."], ["promise", "I **won't** tell anyone. I promise!"], ["offer", "That bag looks heavy. I**'ll** carry it."], ["decision now", "I'm hungry. I**'ll** have a sandwich."]])),
    sec("more",
      p("Predictions often start with *I think / I don't think / I'm sure / maybe*, or use *probably*.", "Bashoratlar koʻpincha *I think / I don't think / I'm sure / maybe* bilan boshlanadi yoki *probably* ishlatiladi."),
      ex("I **don't think** it **will** be cold tomorrow.", "Ertaga sovuq boʻladi deb oʻylamayman.", ["*I don't think … will*, not *I think … won't*.", "*I don't think … will*, *I think … won't* emas."]),
      ex("We**'ll probably** win the match.", "Ehtimol, oʻyinda yutamiz.", ["*will probably* / *probably won't*.", "*will probably* / *probably won't*."])),
    sec("exceptions",
      warn("A plan you made before → *going to* (A1): *I'm going to visit Grandma on Sunday* (I decided yesterday). A decision now → *will*: *Oh, the phone! I'll answer it.*", "Oldindan rejalashtirilgan → *going to* (A1): *I'm going to visit Grandma on Sunday* (kecha qaror qildim). Hozirgi qaror → *will*: *Oh, the phone! I'll answer it.*"),
      p("*probably* goes after *will* but before *won't*: *He**'ll probably** come. He **probably won't** come.*", "*probably* *will* dan keyin, lekin *won't* dan oldin keladi: *He**'ll probably** come. He **probably won't** come.*")),
    sec("use",
      table(["The world in 2050", "2050-yildagi dunyo"], ["I think…", "I don't think…"], [["cars will drive themselves", "people will drive cars"], ["robots will cook our food", "we will cook every day"], ["people will travel to Mars", "we will use paper money"], ["schools will be online", "children will carry heavy bags"]])),
    sec("signals",
      words(["tomorrow / next year", "ertaga / kelasi yil"], ["in 2050 / in ten years", "2050-yilda / oʻn yildan keyin"], ["in the future", "kelajakda"], ["I think / I'm sure", "menimcha / ishonamanki"], ["probably", "ehtimol"], ["I promise", "vaʼda beraman"])),
    sec("uzbek",
      diff(["Uzbek: the future is an ending: *boraman, boʻladi*.", "English: *will* before the verb: *I will go, it will be*.", "Uzbek *ertaga yomgʻir yogʻmaydi* → English *it won't rain tomorrow* (*won't*, not *will not rains*)."],
        ["Oʻzbekcha: kelasi zamon qoʻshimcha bilan: *boraman, boʻladi*.", "Inglizcha: feʼldan oldin *will*: *I will go, it will be*.", "Oʻzbekcha *ertaga yomgʻir yogʻmaydi* → inglizcha *it won't rain tomorrow* (*won't*, *will not rains* emas)."])),
    sec("mistakes",
      mistake("She will goes to university.", "She will **go** to university.", WILL),
      mistake("I will to help you.", "I will **help** you.", WILL),
      mistake("I think it not will rain.", "I **don't think** it **will** rain.", PRED)),
    sec("summary",
      rule("will / won't + verb: predictions (I think it will…), promises, offers and decisions now. Plans made before → going to.",
        "will / won't + feʼl: bashorat (I think it will…), vaʼda, taklif va hozirgi qaror. Oldindan reja → going to.")),
  ],
  exercises: [
    exercise("a2wl-e1", 1, ["will or won't", "will yoki won't"], ["Write will or won't + the verb.", "will yoki won't + feʼlni yozing."], [
      t("a2wl-e1-q1", "In the future, robots ___ our houses. (clean)", ["will clean", "'ll clean"], WILL, ["**will clean**.", "**will clean**."], "Kelajakda robotlar uylarimizni tozalaydi."),
      t("a2wl-e1-q2", "Don't worry. The test ___ difficult. (not / be)", ["won't be", "will not be"], WONT, ["**won't be**.", "**won't be**."], "Xavotir olma. Test qiyin boʻlmaydi."),
      t("a2wl-e1-q3", "I think my brother ___ a doctor. (become)", ["will become", "'ll become"], PRED, ["**will become**.", "**will become**."], "Menimcha, akam shifokor boʻladi."),
      t("a2wl-e1-q4", "I promise I ___ late again. (not / be)", ["won't be", "will not be"], WONT, ["A promise → **won't be**.", "Vaʼda → **won't be**."], "Vaʼda beraman, boshqa kechikmayman."),
      t("a2wl-e1-q5", "People ___ on other planets one day. (live)", ["will live", "'ll live"], PRED, ["**will live**.", "**will live**."], "Bir kun odamlar boshqa sayyoralarda yashaydi."),
      t("a2wl-e1-q6", "It's cold. I ___ the window. (close)", ["will close", "'ll close"], NOW, ["A decision now → **'ll close**.", "Hozirgi qaror → **'ll close**."], "Sovuq. Derazani yopaman."),
      t("a2wl-e1-q7", "We ___ paper books in the future. (not / need)", ["won't need", "will not need"], WONT, ["**won't need**.", "**won't need**."], "Kelajakda bizga qogʻoz kitoblar kerak boʻlmaydi."),
    ]),
    exercise("a2wl-e2", 2, ["Questions and short answers", "Savol va qisqa javoblar"], ["Pick the right answer.", "Toʻgʻri javobni tanlang."], [
      c("a2wl-e2-q1", "___ you help me with this box?", ["Will", "Do", "Are"], WILL, ["**Will** you help…?", "**Will** you help…?"], "Bu qutiga yordam berasanmi?"),
      c("a2wl-e2-q2", "Will it be sunny tomorrow? – No, it ___ .", ["won't", "doesn't", "isn't"], WONT, ["*No, it **won't**.*", "*No, it **won't**.*"], "Ertaga quyoshli boʻladimi? – Yoʻq."),
      c("a2wl-e2-q3", "Will your parents come to the concert? – Yes, they ___ .", ["will", "do", "are"], WILL, ["*Yes, they **will**.*", "*Yes, they **will**.*"], "Ota-onang konsertga keladimi? – Ha."),
      c("a2wl-e2-q4", "What ___ the world be like in 2050?", ["will", "does", "is"], WILL, ["*What **will** … be like?*", "*What **will** … be like?*"], "2050-yilda dunyo qanday boʻladi?"),
      c("a2wl-e2-q5", "Where will you ___ next summer?", ["go", "goes", "to go"], WILL, ["*will* + **go**.", "*will* + **go**."], "Kelasi yoz qayerga borasan?"),
      c("a2wl-e2-q6", "I ___ forget your birthday. I promise!", ["won't", "don't", "am not"], WONT, ["A promise → **won't**.", "Vaʼda → **won't**."], "Tugʻilgan kuningni unutmayman. Vaʼda beraman!"),
    ]),
    exercise("a2wl-e3", 3, ["will or going to?", "will yoki going to?"], ["Pick the right answer.", "Toʻgʻri javobni tanlang."], [
      c("a2wl-e3-q1", "The phone is ringing! – OK, I ___ answer it.", ["'ll", "'m going to", "am"], NOW, ["Decision now → **'ll**.", "Hozirgi qaror → **'ll**."], "Telefon jiringlayapti! – Mayli, men olaman."),
      c("a2wl-e3-q2", "We ___ visit Samarkand next week. We bought the tickets yesterday.", ["are going to", "will", "won't"], GOING, ["A plan made before → **are going to**.", "Oldindan reja → **are going to**."], "Kelasi hafta Samarqandga boramiz. Chiptalarni kecha oldik."),
      c("a2wl-e3-q3", "I'm thirsty. – Wait, I ___ get you some water.", ["'ll", "'m going to", "going to"], NOW, ["An offer now → **'ll**.", "Hozirgi taklif → **'ll**."], "Chanqadim. – Shoshma, senga suv olib kelaman."),
      c("a2wl-e3-q4", "My sister ___ study in Tashkent. She decided last year.", ["is going to", "will", "won't"], GOING, ["A plan → **is going to**.", "Reja → **is going to**."], "Opam Toshkentda oʻqimoqchi. U oʻtgan yili qaror qilgan."),
      c("a2wl-e3-q5", "I think Uzbekistan ___ win the next match.", ["will", "is going", "going to"], PRED, ["Opinion about the future → **will**.", "Kelajak haqida fikr → **will**."], "Menimcha, Oʻzbekiston keyingi oʻyinda yutadi."),
    ]),
    exercise("a2wl-e4", 4, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a2wl-e4-q1", "Robots will cooks our dinner.", 2, ["cook"], WILL, ["*will* + *cook*.", "*will* + *cook*."], "Robotlar kechki ovqatimizni pishiradi."),
      rw("a2wl-e4-q2", "I will to call you tomorrow.", false, WILL, ["No *to* after *will*: *I will call*.", "*will* dan keyin *to* yoʻq: *I will call*."], "Ertaga senga qoʻngʻiroq qilaman."),
      m("a2wl-e4-q3", "She willn't be at school tomorrow.", 1, ["won't"], WONT, ["*will not* → *won't*.", "*will not* → *won't*."], "U ertaga maktabda boʻlmaydi."),
      rw("a2wl-e4-q4", "I'll probably stay at home this evening.", true, PRED, ["*will probably*. Right!", "*will probably*. Toʻgʻri!"], "Ehtimol, bu kecha uyda qolaman."),
      rw("a2wl-e4-q5", "I don't think it will to be cold tomorrow.", false, PRED, ["No *to* after *will*: *I don't think it will be cold tomorrow.*", "*will* dan keyin *to* yoʻq: *I don't think it will be cold tomorrow.*"], "Ertaga sovuq boʻladi deb oʻylamayman."),
      rw("a2wl-e4-q6", "He probably won't come to the party.", true, PRED, ["*probably* before *won't*. Right!", "*won't* dan oldin *probably*. Toʻgʻri!"], "U ehtimol bazmga kelmaydi."),
    ]),
    exercise("a2wl-e5", 5, ["Make a sentence", "Gap tuzing"], ["Put the words in order.", "Soʻzlarni tartib bilan qoʻying."], [
      o("a2wl-e5-q1", ["will", "I think", "it", "rain", "tomorrow"], ["I think it will rain tomorrow."], PRED, ["*I think it will rain tomorrow.*", "*I think it will rain tomorrow.*"], "Menimcha, ertaga yomgʻir yogʻadi."),
      o("a2wl-e5-q2", ["won't", "I", "anyone", "tell"], ["I won't tell anyone."], WONT, ["*I won't tell anyone.*", "*I won't tell anyone.*"], "Hech kimga aytmayman."),
      o("a2wl-e5-q3", ["you", "Will", "me", "help", "?"], ["Will you help me?"], WILL, ["*Will you help me?*", "*Will you help me?*"], "Menga yordam berasanmi?"),
    ]),
    exercise("a2wl-e6", 6, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a2wl-e6-q1", "Menimcha, kelajakda robotlar oʻqituvchi boʻladi.", ["I think robots will be teachers in the future.", "I think in the future robots will be teachers.", "In the future, I think robots will be teachers."], PRED, ["*I think robots will be teachers in the future.*", "*I think robots will be teachers in the future.*"], "I think robots will be teachers in the future."),
      tl("a2wl-e6-q2", "Vaʼda beraman, kechikmayman.", ["I promise I won't be late.", "I promise I will not be late.", "I promise, I won't be late."], WONT, ["*I promise I won't be late.*", "*I promise I won't be late.*"], "I promise I won't be late."),
      tl("a2wl-e6-q3", "Sumkangni koʻtarib beraman.", ["I'll carry your bag.", "I will carry your bag."], NOW, ["An offer: *I'll carry your bag.*", "Taklif: *I'll carry your bag.*"], "I'll carry your bag."),
      tl("a2wl-e6-q4", "Ertaga yomgʻir yogʻadimi?", ["Will it rain tomorrow?"], WILL, ["*Will it rain tomorrow?*", "*Will it rain tomorrow?*"], "Will it rain tomorrow?"),
      tl("a2wl-e6-q5", "Ehtimol, biz yutamiz.", ["We'll probably win.", "We will probably win.", "Probably we will win."], PRED, ["*We'll probably win.*", "*We'll probably win.*"], "We'll probably win."),
      tl("a2wl-e6-q6", "Bizga qogʻoz pul kerak boʻlmaydi.", ["We won't need paper money.", "We will not need paper money."], WONT, ["*We won't need paper money.*", "*We won't need paper money.*"], "We won't need paper money."),
      tl("a2wl-e6-q7", "U kelasi yil oʻn besh yoshga toʻladi.", ["She will be fifteen next year.", "He will be fifteen next year.", "She'll be fifteen next year.", "He'll be fifteen next year.", "Next year she will be fifteen.", "Next year he will be fifteen."], WILL, ["*She will be fifteen next year.*", "*She will be fifteen next year.*"], "She will be fifteen next year."),
      tl("a2wl-e6-q8", "Men choy ichaman (hozir qaror qildim).", ["I'll have tea.", "I will have tea.", "I'll have some tea.", "I will have some tea.", "I'll drink tea.", "I'll have a tea."], NOW, ["A decision now: *I'll have tea.*", "Hozirgi qaror: *I'll have tea.*"], "I'll have tea."),
    ]),
  ],
};
