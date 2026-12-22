import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "./build";

/* A1 · Unit 5 · Present simple with I / you / we / they, and telling the time. He / she / it comes in unit 6. */

const BASE: Pair = ["With I, you, we and they the verb stays as it is.", "I, you, we va they bilan feʼl oʻzgarmaydi."];
const NEG: Pair = ["Put *don't* before the verb.", "Feʼldan oldin *don't* qoʻying."];
const Q: Pair = ["A question starts with *Do*.", "Soʻroq gap *Do* bilan boshlanadi."];
const TIME: Pair = ["Clock time takes one small word; parts of the day take another.", "Soat vaqti bitta kichik soʻz oladi, kun qismlari boshqasini."];

export const lesson: Lesson = {
  id: "a1-present-simple-1",
  n: 5,
  title: ["Present simple: I / you / we / they", "Hozirgi oddiy zamon: I / you / we / they"],
  summary: [
    "How to talk about what you do every day and when: *I get up at seven o'clock.*",
    "Har kuni nima qilishingiz va qachon qilishingiz haqida gapirishni oʻrganasiz: *I get up at seven o'clock.*",
  ],
  glossary: { verb: "feʼl", "every day": "har kuni", habit: "odat", time: "vaqt" },
  sections: [
    sec("what",
      p("For things we do again and again – every day, every week – English uses the **present simple**: *I go to school.*",
        "Qayta-qayta – har kuni, har hafta – qiladigan ishlarimiz uchun ingliz tilida **present simple** ishlatiladi: *I go to school.*"),
      ex("I **get up** at seven o'clock.", "Men soat yettida turaman.", ["Every day → present simple.", "Har kuni → present simple."]),
      ex("We **play** football after school.", "Biz maktabdan keyin futbol oʻynaymiz.", ["A habit → present simple.", "Odat → present simple."])),
    sec("built",
      formula(["The formula", "Formula"], [{ form: "+", formula: "I / you / we / they + verb", example: "They **live** in Termez.", uz: "Ular Termizda yashaydi." }]),
      tip("No *am / is / are* here! *I go*, not *I am go*.", "Bu yerda *am / is / are* yoʻq! *I go* deyiladi, *I am go* emas.")),
    sec("forms",
      formula(["Negative and question", "Inkor va soʻroq"], [
        { form: "-", formula: "I / you / we / they + don't + verb", example: "We **don't watch** TV in the morning.", uz: "Biz ertalab televizor koʻrmaymiz." },
        { form: "?", formula: "Do + I / you / we / they + verb?", example: "**Do** you **like** maths?", uz: "Matematikani yoqtirasizmi?" }]),
      table(["Short answers", "Qisqa javoblar"], ["Question", "Yes", "No"], [["Do you walk to school?", "Yes, I do.", "No, I don't."], ["Do they live here?", "Yes, they do.", "No, they don't."]])),
    sec("more",
      table(["Telling the time", "Vaqtni aytish"], ["Clock · soat", "English"], [["7:00", "seven o'clock"], ["7:30", "half past seven"], ["7:15", "quarter past seven"], ["7:45", "quarter to eight"]]),
      p("Ask: *What time is it?* or *What time do you get up?*", "Soʻrang: *What time is it?* yoki *What time do you get up?*")),
    sec("exceptions",
      table(["at or in?", "at yoki in?"], ["Word · soʻz", "Example · misol"], [["**at** + clock time", "at seven o'clock, at half past two"], ["**in** + the morning / afternoon / evening", "in the morning"], ["**at** night", "at night (not *in the night*)"]])),
    sec("use",
      table(["Everyday verbs", "Kundalik feʼllar"], ["English", "Uzbek"], [["get up", "oʻrnidan turmoq"], ["have breakfast", "nonushta qilmoq"], ["go to school", "maktabga bormoq"], ["have lunch", "tushlik qilmoq"], ["do homework", "uy vazifasini bajarmoq"], ["go to bed", "uxlashga yotmoq"]])),
    sec("signals",
      words(["every day", "har kuni"], ["after school", "maktabdan keyin"], ["then", "keyin"], ["in the morning", "ertalab"], ["in the evening", "kechqurun"], ["at night", "kechasi"])),
    sec("uzbek",
      diff(["Uzbek changes the ending: *boraman, borasan, boramiz*.", "English keeps one form for I, you, we, they: *go, go, go*.", "Uzbek *soat yettida* → English *at seven o'clock*."],
        ["Oʻzbekcha qoʻshimcha oʻzgaradi: *boraman, borasan, boramiz*.", "Inglizcha I, you, we, they uchun bitta shakl: *go, go, go*.", "Oʻzbekcha *soat yettida* → inglizcha *at seven o'clock*."])),
    sec("mistakes",
      mistake("I am go to school at eight.", "I **go** to school at eight.", ["No *am* with a verb in the present simple.", "Present simple da feʼl bilan *am* ishlatilmaydi."]),
      mistake("I not like fish.", "I **don't** like fish.", ["Negative: *don't* + verb.", "Inkor: *don't* + feʼl."]),
      mistake("You like tea?", "**Do** you like tea?", ["Questions start with *Do*.", "Soʻroq *Do* bilan boshlanadi."])),
    sec("summary",
      rule("I / you / we / they + verb. Negative: don't + verb. Question: Do … + verb? Time: at seven o'clock, in the morning.",
        "I / you / we / they + feʼl. Inkor: don't + feʼl. Soʻroq: Do … + feʼl? Vaqt: at seven o'clock, in the morning.")),
  ],
  exercises: [
    exercise("a1p1-e1", 1, ["Write the verb", "Feʼlni yozing"], ["Write the verb in the present simple.", "Feʼlni present simple da yozing."], [
      t("a1p1-e1-q1", "I ___ up at seven o'clock. (get)", ["get"], BASE, ["*I* + **get**.", "*I* + **get**."], "Men soat yettida turaman."),
      t("a1p1-e1-q2", "We ___ breakfast at half past seven. (have)", ["have"], BASE, ["*We* + **have**.", "*We* + **have**."], "Biz yetti yarimda nonushta qilamiz."),
      t("a1p1-e1-q3", "They ___ to school by bus. (go)", ["go"], BASE, ["*They* + **go**.", "*They* + **go**."], "Ular maktabga avtobusda borishadi."),
      t("a1p1-e1-q4", "You ___ English very well. (speak)", ["speak"], BASE, ["*You* + **speak**.", "*You* + **speak**."], "Siz inglizchada juda yaxshi gapirasiz."),
      t("a1p1-e1-q5", "My friends ___ football after school. (play)", ["play"], BASE, ["*My friends* = they → **play**.", "*My friends* = they → **play**."], "Doʻstlarim maktabdan keyin futbol oʻynashadi."),
      t("a1p1-e1-q6", "I ___ my homework in the evening. (do)", ["do"], BASE, ["*I* + **do**.", "*I* + **do**."], "Men uy vazifamni kechqurun bajaraman."),
      t("a1p1-e1-q7", "We ___ in a flat in Tashkent. (live)", ["live"], BASE, ["*We* + **live**.", "*We* + **live**."], "Biz Toshkentdagi kvartirada yashaymiz."),
      t("a1p1-e1-q8", "My parents ___ at a hospital. (work)", ["work"], BASE, ["*My parents* = they → **work**.", "*My parents* = they → **work**."], "Ota-onam kasalxonada ishlaydi."),
    ]),
    exercise("a1p1-e2", 2, ["Negative", "Inkor"], ["Write the sentence with don't.", "Gapni don't bilan yozing."], [
      f("a1p1-e2-q1", "I like fish.", ["I don't like fish.", "I do not like fish."], NEG, ["*don't* + *like*.", "*don't* + *like*."], "Men baliqni yoqtirmayman."),
      f("a1p1-e2-q2", "We watch TV in the morning.", ["We don't watch TV in the morning.", "We do not watch TV in the morning."], NEG, ["*don't* + *watch*.", "*don't* + *watch*."], "Biz ertalab televizor koʻrmaymiz."),
      f("a1p1-e2-q3", "They go to bed at nine.", ["They don't go to bed at nine.", "They do not go to bed at nine."], NEG, ["*don't* + *go*.", "*don't* + *go*."], "Ular soat toʻqqizda uxlashga yotishmaydi."),
      f("a1p1-e2-q4", "You drink coffee.", ["You don't drink coffee.", "You do not drink coffee."], NEG, ["*don't* + *drink*.", "*don't* + *drink*."], "Siz qahva ichmaysiz."),
    ]),
    exercise("a1p1-e3", 3, ["Questions and short answers", "Savol va qisqa javoblar"], ["Put the words in order or pick the answer.", "Soʻzlarni tartib bilan qoʻying yoki javobni tanlang."], [
      o("a1p1-e3-q1", ["you", "Do", "maths", "like", "?"], ["Do you like maths?"], Q, ["*Do* + *you* + *like* …?", "*Do* + *you* + *like* …?"], "Matematikani yoqtirasizmi?"),
      o("a1p1-e3-q2", ["walk", "they", "Do", "to school", "?"], ["Do they walk to school?"], Q, ["*Do* + *they* + *walk* …?", "*Do* + *they* + *walk* …?"], "Ular maktabga piyoda borishadimi?"),
      o("a1p1-e3-q3", ["do", "What time", "get up", "you", "?"], ["What time do you get up?"], ["*What time* first, then *do*.", "Avval *What time*, keyin *do*."], ["*What time* + *do* + *you* + *get up*?", "*What time* + *do* + *you* + *get up*?"], "Soat nechada turasiz?"),
      c("a1p1-e3-q4", "Do you have lunch at school? – Yes, ___.", ["I do", "I have", "I am"], ["Answer with the word from the question.", "Savoldagi soʻz bilan javob bering."], ["*Yes, I do.*", "*Yes, I do.*"], "Maktabda tushlik qilasizmi? – Ha."),
      c("a1p1-e3-q5", "Do they live in Nukus? – No, ___.", ["they don't", "they aren't", "they not"], ["Answer with the word from the question.", "Savoldagi soʻz bilan javob bering."], ["*No, they don't.*", "*No, they don't.*"], "Ular Nukusda yashaydimi? – Yoʻq."),
    ]),
    exercise("a1p1-e4", 4, ["Time: at or in", "Vaqt: at yoki in"], ["Pick the right word.", "Toʻgʻri soʻzni tanlang."], [
      c("a1p1-e4-q1", "I get up ___ seven o'clock.", ["at", "in", "on"], TIME, ["Clock time → **at**.", "Soat → **at**."], "Men soat yettida turaman."),
      c("a1p1-e4-q2", "We go to school ___ the morning.", ["in", "at", "on"], TIME, ["Part of the day → **in**.", "Kun qismi → **in**."], "Biz ertalab maktabga boramiz."),
      c("a1p1-e4-q3", "I sleep ___ night.", ["at", "in", "on"], TIME, ["*night* is special → **at** night.", "*night* maxsus → **at** night."], "Men kechasi uxlayman."),
      c("a1p1-e4-q4", "7:30 = ___", ["half past seven", "half to seven", "seven half"], ["*half* = 30 minutes. After the hour or before?", "*half* = 30 daqiqa. Soatdan keyinmi yoki oldinmi?"], ["30 minutes after seven → **half past seven**.", "Yettidan 30 daqiqa oʻtdi → **half past seven**."], "yetti yarim"),
      c("a1p1-e4-q5", "8:15 = ___", ["quarter past eight", "quarter to eight", "eight quarter"], ["*quarter* = 15 minutes.", "*quarter* = 15 daqiqa."], ["15 after eight → **quarter past eight**.", "Sakkizdan 15 oʻtdi → **quarter past eight**."], "sakkizdan chorak oʻtdi"),
    ]),
    exercise("a1p1-e5", 5, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      rw("a1p1-e5-q1", "I am live in Samarkand.", false, ["Is *am* needed here?", "Bu yerda *am* kerakmi?"], ["No *am*: *I live in Samarkand.*", "*am* kerak emas: *I live in Samarkand.*"], "Men Samarqandda yashayman."),
      m("a1p1-e5-q2", "We not play chess.", 1, ["don't"], NEG, ["*We don't play chess.*", "*We don't play chess.*"], "Biz shaxmat oʻynamaymiz."),
      m("a1p1-e5-q3", "They go to bed in ten o'clock.", 4, ["at"], TIME, ["Clock time → *at*.", "Soat → *at*."], "Ular soat oʻnda uxlashga yotishadi."),
      rw("a1p1-e5-q4", "Do you walk to school?", true, Q, ["*Do* + *you* + verb. Right!", "*Do* + *you* + feʼl. Toʻgʻri!"], "Maktabga piyoda borasizmi?"),
      rw("a1p1-e5-q5", "You like plov?", false, Q, ["A question needs *Do*: *Do you like plov?*", "Soʻroqqa *Do* kerak: *Do you like plov?*"], "Palovni yoqtirasizmi?"),
    ]),
    exercise("a1p1-e6", 6, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a1p1-e6-q1", "Men soat sakkizda maktabga boraman.", ["I go to school at eight o'clock.", "I go to school at eight."], ["*I* + *go* + where + when.", "*I* + *go* + qayerga + qachon."], ["*I go to school at eight o'clock.*", "*I go to school at eight o'clock.*"], "I go to school at eight o'clock."),
      tl("a1p1-e6-q2", "Biz kechqurun televizor koʻramiz.", ["We watch TV in the evening."], BASE, ["*We watch TV in the evening.*", "*We watch TV in the evening.*"], "We watch TV in the evening."),
      tl("a1p1-e6-q3", "Siz qahva ichasizmi?", ["Do you drink coffee?"], Q, ["*Do you drink coffee?*", "*Do you drink coffee?*"], "Do you drink coffee?"),
    ]),
  ],
};
