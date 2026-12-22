import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "./build";

/* A1 · Unit 18 · be going to for plans. Builds on unit 1 (am / is / are) and unit 12 (am / is / are + -ing). */

const GT: Pair = ["am / is / are + going to + verb.", "am / is / are + going to + feʼl."];
const gt = (s: string, form: string): Pair => [`*${s}* → **${form} going to** + verb.`, `*${s}* → **${form} going to** + feʼl.`];
const Q: Pair = ["A question starts with *Am / Is / Are*.", "Soʻroq gap *Am / Is / Are* bilan boshlanadi."];
const NOT: Pair = ["Negative: *'m not / isn't / aren't going to*.", "Inkor: *'m not / isn't / aren't going to*."];

export const lesson: Lesson = {
  id: "a1-going-to",
  n: 18,
  title: ["be going to for plans", "be going to – rejalar"],
  summary: [
    "How to talk about your plans: *I'm going to visit my grandma. We aren't going to watch TV. What are you going to do this summer?*",
    "Rejalaringiz haqida gapirishni oʻrganasiz: *I'm going to visit my grandma. We aren't going to watch TV. What are you going to do this summer?*",
  ],
  glossary: { plan: "reja", future: "kelasi zamon", decide: "qaror qilmoq" },
  sections: [
    sec("what",
      p("For a plan you have already decided, English uses **be going to + verb**. Uzbek says *-moqchiman*: *boraman → bormoqchiman*.",
        "Allaqachon qaror qilgan rejangiz uchun ingliz tilida **be going to + feʼl** ishlatiladi. Oʻzbekcha *-moqchiman*: *boraman → bormoqchiman*."),
      ex("I**'m going to visit** my grandma on Sunday.", "Yakshanba kuni buvimnikiga bormoqchiman.", ["*'m going to* + *visit*.", "*'m going to* + *visit*."]),
      ex("We**'re going to watch** a film tonight.", "Bugun kechqurun film koʻrmoqchimiz.", ["*'re going to* + *watch*.", "*'re going to* + *watch*."])),
    sec("built",
      table(["The three parts", "Uch qism"], ["Subject", "be", "going to + verb"], [["I", "am ('m)", "going to play"], ["he / she / it", "is ('s)", "going to play"], ["you / we / they", "are ('re)", "going to play"]]),
      tip("The *be* part is the same as unit 1. After *to*, the verb has no *-s* and no *-ing*.", "*be* qismi 1-darsdagidek. *to* dan keyin feʼl *-s* ham, *-ing* ham olmaydi.")),
    sec("forms",
      formula(["Negative and question", "Inkor va soʻroq"], [
        { form: "-", formula: "'m not / isn't / aren't going to + verb", example: "He **isn't going to come**.", uz: "U kelmoqchi emas." },
        { form: "?", formula: "Am / Is / Are + subject + going to + verb?", example: "**Are** you **going to buy** it?", uz: "Uni sotib olmoqchimisan?" }]),
      table(["Short answers", "Qisqa javoblar"], ["Question", "Yes", "No"], [["Are you going to play?", "Yes, I am.", "No, I'm not."], ["Is she going to come?", "Yes, she is.", "No, she isn't."]])),
    sec("more",
      p("Ask about plans with **What / Where / When + be going to…?**", "Rejalar haqida **What / Where / When + be going to…?** bilan soʻrang."),
      ex("What **are** you **going to do** this summer? – I**'m going to learn** to swim.", "Bu yoz nima qilmoqchisan? – Suzishni oʻrganmoqchiman.", ["Question and answer.", "Savol va javob."])),
    sec("exceptions",
      warn("*I'm going to the park* (= I'm walking there now) is unit 12. *I'm going **to go** to the park* is a plan. Both are fine.", "*I'm going to the park* (= hozir ketyapman) – 12-dars. *I'm going **to go** to the park* – reja. Ikkalasi ham toʻgʻri.")),
    sec("use",
      table(["Future time words", "Kelajak vaqt soʻzlari"], ["English", "Uzbek"], [["tonight", "bugun kechqurun"], ["tomorrow", "ertaga"], ["this weekend", "shu dam olish kunlari"], ["next week", "kelasi hafta"], ["next year", "kelasi yil"], ["this summer", "bu yoz"]])),
    sec("signals",
      words(["plan", "reja"], ["tomorrow", "ertaga"], ["next", "kelasi"], ["soon", "tez orada"], ["holiday", "taʼtil"], ["start", "boshlamoq"])),
    sec("uzbek",
      diff(["Uzbek: *-moqchi* + person ending: *bormoqchiman, bormoqchisan*.", "English: *am / is / are* changes, *going to* stays: *I'm going to go, you're going to go*.", "Uzbek *bormoqchi emasman* → English *I'm not going to go*."],
        ["Oʻzbekcha: *-moqchi* + shaxs qoʻshimchasi: *bormoqchiman, bormoqchisan*.", "Inglizcha: *am / is / are* oʻzgaradi, *going to* oʻzgarmaydi: *I'm going to go, you're going to go*.", "Oʻzbekcha *bormoqchi emasman* → inglizcha *I'm not going to go*."])),
    sec("mistakes",
      mistake("I going to play football.", "I**'m** going to play football.", ["Don't drop *am*.", "*am* ni tashlab ketmang."]),
      mistake("She is going to visits us.", "She is going to **visit** us.", ["After *to*: no *-s*.", "*to* dan keyin *-s* yoʻq."]),
      mistake("Do you going to come?", "**Are** you going to come?", ["Questions start with *Are*, not *Do*.", "Soʻroq *Do* bilan emas, *Are* bilan boshlanadi."])),
    sec("summary",
      rule("am / is / are + going to + verb for plans. Negative: + not. Question: Am / Is / Are first. tonight, tomorrow, next week.",
        "Rejalar uchun am / is / are + going to + feʼl. Inkor: + not. Soʻroq: Am / Is / Are oldinda. tonight, tomorrow, next week.")),
  ],
  exercises: [
    exercise("a1gt-e1", 1, ["am / is / are going to", "am / is / are going to"], ["Write the verb with be going to.", "Feʼlni be going to bilan yozing."], [
      t("a1gt-e1-q1", "I ___ my grandma on Sunday. (visit)", ["am going to visit", "'m going to visit"], GT, gt("I", "am"), "Yakshanba kuni buvimnikiga bormoqchiman."),
      t("a1gt-e1-q2", "We ___ a film tonight. (watch)", ["are going to watch", "'re going to watch"], GT, gt("We", "are"), "Bugun kechqurun film koʻrmoqchimiz."),
      t("a1gt-e1-q3", "My sister ___ to swim. (learn)", ["is going to learn", "'s going to learn"], GT, gt("My sister", "is"), "Singlim suzishni oʻrganmoqchi."),
      t("a1gt-e1-q4", "They ___ a new car. (buy)", ["are going to buy", "'re going to buy"], GT, gt("They", "are"), "Ular yangi mashina sotib olmoqchi."),
      t("a1gt-e1-q5", "Dad ___ plov tomorrow. (cook)", ["is going to cook", "'s going to cook"], GT, gt("Dad", "is"), "Dadam ertaga palov pishirmoqchi."),
      t("a1gt-e1-q6", "I ___ football after school. (play)", ["am going to play", "'m going to play"], GT, gt("I", "am"), "Maktabdan keyin futbol oʻynamoqchiman."),
      t("a1gt-e1-q7", "You ___ late! (be)", ["are going to be", "'re going to be"], GT, gt("You", "are"), "Kechikasan!"),
      t("a1gt-e1-q8", "Our class ___ a trip to Khiva. (take)", ["is going to take", "'s going to take"], GT, gt("Our class", "is"), "Sinfimiz Xivaga sayohatga bormoqchi."),
    ]),
    exercise("a1gt-e2", 2, ["Negative and questions", "Inkor va soʻroq"], ["Write the sentence.", "Gapni yozing."], [
      f("a1gt-e2-q1", "I'm going to watch TV. (−)", ["I'm not going to watch TV.", "I am not going to watch TV."], NOT, ["*I'm not going to watch TV.*", "*I'm not going to watch TV.*"], "Men televizor koʻrmoqchi emasman."),
      f("a1gt-e2-q2", "She's going to come. (−)", ["She isn't going to come.", "She is not going to come.", "She's not going to come."], NOT, ["*She isn't going to come.*", "*She isn't going to come.*"], "U kelmoqchi emas."),
      f("a1gt-e2-q3", "You're going to buy it. (?)", ["Are you going to buy it?"], Q, ["*Are you going to buy it?*", "*Are you going to buy it?*"], "Uni sotib olmoqchimisan?"),
      f("a1gt-e2-q4", "He's going to call you. (?)", ["Is he going to call you?"], Q, ["*Is he going to call you?*", "*Is he going to call you?*"], "U senga qoʻngʻiroq qilmoqchimi?"),
      c("a1gt-e2-q5", "Are you going to play tennis? – Yes, ___.", ["I am", "I do", "I going"], Q, ["*Yes, I am.*", "*Yes, I am.*"], "Tennis oʻynamoqchimisan? – Ha."),
      c("a1gt-e2-q6", "Is your mum going to cook? – No, ___.", ["she isn't", "she doesn't", "she not"], Q, ["*No, she isn't.*", "*No, she isn't.*"], "Onang ovqat pishirmoqchimi? – Yoʻq."),
    ]),
    exercise("a1gt-e3", 3, ["Pick the right words", "Toʻgʻri soʻzlarni tanlang"], ["Pick the right answer.", "Toʻgʻri javobni tanlang."], [
      c("a1gt-e3-q1", "What ___ you going to do this summer?", ["are", "do", "is"], Q, ["*you* → **are**.", "*you* → **are**."], "Bu yoz nima qilmoqchisan?"),
      c("a1gt-e3-q2", "We're going to ___ Bukhara next week.", ["visit", "visiting", "visits"], GT, ["*to* + **visit**.", "*to* + **visit**."], "Kelasi hafta Buxoroga bormoqchimiz."),
      c("a1gt-e3-q3", "Last summer we went to the sea. Next summer we ___ to the mountains.", ["are going to go", "went", "go"], GT, ["A plan → **are going to go**.", "Reja → **are going to go**."], "Oʻtgan yoz dengizga bordik. Kelasi yoz togʻlarga bormoqchimiz."),
      c("a1gt-e3-q4", "My brother ___ going to study in Tashkent.", ["is", "are", "–"], GT, ["*My brother* → **is**.", "*My brother* → **is**."], "Akam Toshkentda oʻqimoqchi."),
      c("a1gt-e3-q5", "Look at the clouds! It's going to ___ .", ["rain", "rains", "raining"], GT, ["*to* + **rain**.", "*to* + **rain**."], "Bulutlarga qara! Yomgʻir yogʻadi."),
    ]),
    exercise("a1gt-e4", 4, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a1gt-e4-q1", "She is going to visits her aunt.", 4, ["visit"], GT, ["After *to*: *visit*.", "*to* dan keyin: *visit*."], "U xolasinikiga bormoqchi."),
      m("a1gt-e4-q2", "We is going to play chess.", 1, ["are"], GT, gt("We", "are"), "Biz shaxmat oʻynamoqchimiz."),
      m("a1gt-e4-q3", "They are going to cooking dinner.", 4, ["cook"], GT, ["After *to*: *cook*.", "*to* dan keyin: *cook*."], "Ular kechki ovqat pishirmoqchi."),
      rw("a1gt-e4-q4", "I going to start guitar lessons.", false, GT, ["*am* is missing: *I'm going to start…*", "*am* yoʻq: *I'm going to start…*"], "Men gitara darslarini boshlamoqchiman."),
      rw("a1gt-e4-q5", "Are you going to come to my party?", true, Q, ["*Are* + *you* + *going to come*. Right!", "*Are* + *you* + *going to come*. Toʻgʻri!"], "Bayramimga kelmoqchimisan?"),
    ]),
    exercise("a1gt-e5", 5, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a1gt-e5-q1", "Men buvimnikiga bormoqchiman.", ["I'm going to visit my grandma.", "I am going to visit my grandma.", "I'm going to visit my grandmother.", "I am going to visit my grandmother."], GT, ["*I'm going to visit my grandma.*", "*I'm going to visit my grandma.*"], "I'm going to visit my grandma."),
      tl("a1gt-e5-q2", "Bu yoz nima qilmoqchisan?", ["What are you going to do this summer?"], Q, ["*What are you going to do this summer?*", "*What are you going to do this summer?*"], "What are you going to do this summer?"),
      tl("a1gt-e5-q3", "Biz televizor koʻrmoqchi emasmiz.", ["We aren't going to watch TV.", "We are not going to watch TV.", "We're not going to watch TV."], NOT, ["*We aren't going to watch TV.*", "*We aren't going to watch TV.*"], "We aren't going to watch TV."),
      tl("a1gt-e5-q4", "U (qiz) ingliz tilini oʻrganmoqchi.", ["She's going to learn English.", "She is going to learn English.", "She's going to study English.", "She is going to study English."], GT, ["*She's going to learn English.*", "*She's going to learn English.*"], "She's going to learn English."),
      tl("a1gt-e5-q5", "Ertaga yomgʻir yogʻadi.", ["It's going to rain tomorrow.", "It is going to rain tomorrow.", "Tomorrow it's going to rain.", "It will rain tomorrow."], GT, ["*It's going to rain tomorrow.*", "*It's going to rain tomorrow.*"], "It's going to rain tomorrow."),
      tl("a1gt-e5-q6", "Ular kelasi hafta kelmoqchi.", ["They're going to come next week.", "They are going to come next week.", "Next week they're going to come.", "Next week they are going to come."], GT, ["*They're going to come next week.*", "*They're going to come next week.*"], "They're going to come next week."),
    ]),
  ],
};
