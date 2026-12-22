import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "./build";

/* A1 · Unit 15 · was / were: the past of be. Builds on unit 1 (am / is / are). */

const WAS: Pair = ["I / he / she / it → *was*.", "I / he / she / it → *was*."];
const WERE: Pair = ["you / we / they → *were*.", "you / we / they → *were*."];
const ww = (s: string, form: string): Pair => [`*${s}* → **${form}**.`, `*${s}* → **${form}**.`];
const Q: Pair = ["A question starts with *Was / Were*.", "Soʻroq gap *Was / Were* bilan boshlanadi."];
const NOT: Pair = ["Negative: *wasn't / weren't*.", "Inkor: *wasn't / weren't*."];

export const lesson: Lesson = {
  id: "a1-was-were",
  n: 15,
  title: ["was / were", "was / were (edi)"],
  summary: [
    "How to talk about the past with *be*: *I was at home yesterday. We were in Bukhara last week.*",
    "*be* bilan oʻtgan zamon haqida gapirishni oʻrganasiz: *I was at home yesterday. We were in Bukhara last week.*",
  ],
  glossary: { past: "oʻtgan zamon", yesterday: "kecha", ago: "…oldin" },
  sections: [
    sec("what",
      p("In unit 1 you learned *am / is / are* for now. For the past, English uses **was** and **were**: *I **am** at school now. I **was** at home yesterday.*",
        "1-darsda hozir uchun *am / is / are* ni oʻrgandingiz. Oʻtgan zamon uchun **was** va **were** ishlatiladi: *I **am** at school now. I **was** at home yesterday.*"),
      ex("I **was** tired yesterday.", "Kecha charchagan edim.", ["*am* → *was*.", "*am* → *was*."]),
      ex("We **were** in Samarkand last summer.", "Oʻtgan yozda Samarqandda edik.", ["*are* → *were*.", "*are* → *were*."])),
    sec("built",
      table(["Now and past", "Hozir va oʻtgan"], ["Subject · ega", "Now · hozir", "Past · oʻtgan"], [["I", "am", "was"], ["he / she / it", "is", "was"], ["you / we / they", "are", "were"]]),
      tip("Two forms only: **was** goes with *am* and *is*, **were** goes with *are*.", "Faqat ikki shakl: **was** – *am* va *is* oʻrnida, **were** – *are* oʻrnida.")),
    sec("forms",
      formula(["Negative and question", "Inkor va soʻroq"], [
        { form: "-", formula: "wasn't (was not) / weren't (were not)", example: "It **wasn't** cold.", uz: "Sovuq emas edi." },
        { form: "?", formula: "Was / Were + subject …?", example: "**Were** you at school?", uz: "Maktabda edingmi?" }]),
      table(["Short answers", "Qisqa javoblar"], ["Question", "Yes", "No"], [["Was it fun?", "Yes, it was.", "No, it wasn't."], ["Were they at home?", "Yes, they were.", "No, they weren't."]])),
    sec("more",
      p("Ask about the past with **Where / How / Who + was / were**:", "Oʻtgan zamon haqida **Where / How / Who + was / were** bilan soʻrang:"),
      ex("Where **were** you yesterday? – I **was** at my grandma's.", "Kecha qayerda eding? – Buvimnikida edim.", ["*were* + *you*.", "*were* + *you*."]),
      ex("How **was** the film? – It **was** great!", "Film qanday edi? – Zoʻr edi!", ["*was* + *the film* (= it).", "*was* + *the film* (= it)."])),
    sec("exceptions",
      warn("*there was / there were* = *there is / there are* in the past: *There **was** a cat in the garden. There **were** many people.*", "*there was / there were* – *there is / there are* ning oʻtgan zamoni: *There **was** a cat in the garden. There **were** many people.*")),
    sec("use",
      table(["Past time words", "Oʻtgan vaqt soʻzlari"], ["English", "Uzbek"], [["yesterday", "kecha"], ["yesterday morning", "kecha ertalab"], ["last night", "kecha kechqurun"], ["last week / month / year", "oʻtgan hafta / oy / yil"], ["two days ago", "ikki kun oldin"], ["in 2020", "2020-yilda"]])),
    sec("signals",
      words(["yesterday", "kecha"], ["last week", "oʻtgan hafta"], ["ago", "…oldin"], ["at home", "uyda"], ["interesting", "qiziqarli"], ["amazing", "ajoyib"])),
    sec("uzbek",
      diff(["Uzbek: *edi* goes at the end: *uyda edim*.", "English: *was / were* goes after the subject: *I was at home*.", "Uzbek *kecha* = English *yesterday* (and *last night* for the evening)."],
        ["Oʻzbekcha: *edi* oxirida keladi: *uyda edim*.", "Inglizcha: *was / were* egadan keyin keladi: *I was at home*.", "Oʻzbekcha *kecha* = inglizcha *yesterday* (kechqurun uchun *last night*)."])),
    sec("mistakes",
      mistake("We was at the park.", "We **were** at the park.", ["We → *were*.", "We → *were*."]),
      mistake("I were tired.", "I **was** tired.", ["I → *was*.", "I → *was*."]),
      mistake("Did you be at school yesterday?", "**Were** you at school yesterday?", ["No *did*: *Were* starts the question.", "*did* yoʻq: soʻroq *Were* bilan boshlanadi."])),
    sec("summary",
      rule("I / he / she / it was. You / we / they were. Negative: wasn't / weren't. Question: Was / Were first. There was / There were.",
        "I / he / she / it was. You / we / they were. Inkor: wasn't / weren't. Soʻroq: Was / Were oldinda. There was / There were.")),
  ],
  exercises: [
    exercise("a1ww-e1", 1, ["was or were", "was yoki were"], ["Write was or were.", "was yoki were ni yozing."], [
      t("a1ww-e1-q1", "I ___ at home yesterday.", ["was"], WAS, ww("I", "was"), "Kecha uyda edim."),
      t("a1ww-e1-q2", "We ___ in Bukhara last week.", ["were"], WERE, ww("We", "were"), "Oʻtgan hafta Buxoroda edik."),
      t("a1ww-e1-q3", "The film ___ really interesting.", ["was"], WAS, ww("The film (= it)", "was"), "Film juda qiziqarli edi."),
      t("a1ww-e1-q4", "My parents ___ at work.", ["were"], WERE, ww("My parents (= they)", "were"), "Ota-onam ishda edi."),
      t("a1ww-e1-q5", "You ___ late this morning!", ["were"], WERE, ww("You", "were"), "Bugun ertalab kechikding!"),
      t("a1ww-e1-q6", "It ___ very cold last night.", ["was"], WAS, ww("It", "was"), "Kecha kechqurun juda sovuq edi."),
      t("a1ww-e1-q7", "My sister ___ ill on Monday.", ["was"], WAS, ww("My sister (= she)", "was"), "Singlim dushanba kuni kasal edi."),
      t("a1ww-e1-q8", "There ___ a lot of people at the party.", ["were"], WERE, ["*a lot of people* (many) → **were**.", "*a lot of people* (koʻp) → **were**."], "Bayramda koʻp odam bor edi."),
    ]),
    exercise("a1ww-e2", 2, ["Now → past", "Hozir → oʻtgan"], ["Write the sentence in the past.", "Gapni oʻtgan zamonda yozing."], [
      f("a1ww-e2-q1", "I am tired. (yesterday)", ["I was tired yesterday.", "Yesterday I was tired."], WAS, ["*am* → *was*.", "*am* → *was*."], "Kecha charchagan edim."),
      f("a1ww-e2-q2", "They are at the market. (yesterday)", ["They were at the market yesterday.", "Yesterday they were at the market."], WERE, ["*are* → *were*.", "*are* → *were*."], "Kecha ular bozorda edi."),
      f("a1ww-e2-q3", "The test is easy. (yesterday)", ["The test was easy yesterday.", "Yesterday the test was easy."], WAS, ["*is* → *was*.", "*is* → *was*."], "Kecha test oson edi."),
      f("a1ww-e2-q4", "We aren't at school. (yesterday)", ["We weren't at school yesterday.", "We were not at school yesterday.", "Yesterday we weren't at school."], NOT, ["*aren't* → *weren't*.", "*aren't* → *weren't*."], "Kecha maktabda emas edik."),
    ]),
    exercise("a1ww-e3", 3, ["Questions and short answers", "Savollar va qisqa javoblar"], ["Pick the right answer.", "Toʻgʻri javobni tanlang."], [
      c("a1ww-e3-q1", "___ you at the party?", ["Were", "Was", "Did"], Q, ["*you* → **Were**.", "*you* → **Were**."], "Bayramda edingmi?"),
      c("a1ww-e3-q2", "___ the lesson boring?", ["Was", "Were", "Did"], Q, ["*the lesson* (= it) → **Was**.", "*the lesson* (= it) → **Was**."], "Dars zerikarli edimi?"),
      c("a1ww-e3-q3", "Was your dad at home? – No, ___.", ["he wasn't", "he weren't", "he didn't"], NOT, ["*No, he wasn't.*", "*No, he wasn't.*"], "Dadang uyda edimi? – Yoʻq."),
      c("a1ww-e3-q4", "Were your friends happy? – Yes, ___.", ["they were", "they was", "they did"], WERE, ["*Yes, they were.*", "*Yes, they were.*"], "Doʻstlaring xursand edimi? – Ha."),
      c("a1ww-e3-q5", "Where ___ you yesterday?", ["were", "was", "did"], WERE, ["*you* → **were**.", "*you* → **were**."], "Kecha qayerda eding?"),
      c("a1ww-e3-q6", "How ___ your holiday? – It was amazing!", ["was", "were", "did"], WAS, ["*your holiday* (= it) → **was**.", "*your holiday* (= it) → **was**."], "Taʼtiling qanday oʻtdi? – Ajoyib!"),
    ]),
    exercise("a1ww-e4", 4, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a1ww-e4-q1", "We was at the cinema last night.", 1, ["were"], WERE, ww("We", "were"), "Kecha kechqurun kinoteatrda edik."),
      m("a1ww-e4-q2", "I were very hungry.", 1, ["was"], WAS, ww("I", "was"), "Men juda och edim."),
      m("a1ww-e4-q3", "My brothers wasn't at home.", 2, ["weren't"], NOT, ["*My brothers* (= they) → *weren't*.", "*My brothers* (= they) → *weren't*."], "Akalarim uyda emas edi."),
      m("a1ww-e4-q4", "The weather is cold yesterday.", 2, ["was"], WAS, ["*yesterday* → past: *was*.", "*yesterday* → oʻtgan: *was*."], "Kecha havo sovuq edi."),
      rw("a1ww-e4-q5", "Was it hot in Termez last summer?", true, Q, ["*Was* + *it*. Right!", "*Was* + *it*. Toʻgʻri!"], "Oʻtgan yozda Termizda issiq edimi?"),
      rw("a1ww-e4-q6", "There was two cats in the garden.", false, WERE, ["*two cats* → *There **were***.", "*two cats* → *There **were***."], "Bogʻda ikkita mushuk bor edi."),
    ]),
    exercise("a1ww-e5", 5, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a1ww-e5-q1", "Kecha uyda edim.", ["I was at home yesterday.", "Yesterday I was at home."], WAS, ["*I was at home yesterday.*", "*I was at home yesterday.*"], "I was at home yesterday."),
      tl("a1ww-e5-q2", "Kecha qayerda eding?", ["Where were you yesterday?"], WERE, ["*Where were you yesterday?*", "*Where were you yesterday?*"], "Where were you yesterday?"),
      tl("a1ww-e5-q3", "Film qiziqarli emas edi.", ["The film wasn't interesting.", "The film was not interesting.", "The movie wasn't interesting.", "The movie was not interesting."], NOT, ["*The film wasn't interesting.*", "*The film wasn't interesting.*"], "The film wasn't interesting."),
      tl("a1ww-e5-q4", "Oʻtgan hafta biz Samarqandda edik.", ["We were in Samarkand last week.", "Last week we were in Samarkand."], WERE, ["*We were in Samarkand last week.*", "*We were in Samarkand last week.*"], "We were in Samarkand last week."),
      tl("a1ww-e5-q5", "Test oson edimi?", ["Was the test easy?"], Q, ["*Was the test easy?*", "*Was the test easy?*"], "Was the test easy?"),
      tl("a1ww-e5-q6", "Ular xursand edi.", ["They were happy."], WERE, ["*They were happy.*", "*They were happy.*"], "They were happy."),
    ]),
  ],
};
