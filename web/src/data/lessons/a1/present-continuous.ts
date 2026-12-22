import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "./build";

/* A1 · Unit 12 · Present continuous: am / is / are + -ing for now. Builds on unit 1 (be) and unit 10 (-ing spelling). */

const be = (s: string, form: string): Pair => [`*${s}* → **${form}** + *-ing*.`, `*${s}* → **${form}** + *-ing*.`];
const BE: Pair = ["Two parts: am / is / are + verb-ing. Which form of *be* goes with the subject?", "Ikki qism: am / is / are + feʼl-ing. Egaga *be* ning qaysi shakli mos?"];
const NOW: Pair = ["Is it happening now, or every day?", "Bu hozir boʻlyaptimi yoki har kunimi?"];

export const lesson: Lesson = {
  id: "a1-present-continuous",
  n: 12,
  title: ["Present continuous", "Hozirgi davomli zamon"],
  summary: [
    "How to say what is happening now: *I'm doing my homework. Mum is cooking.*",
    "Hozir nima boʻlayotganini aytishni oʻrganasiz: *I'm doing my homework. Mum is cooking.*",
  ],
  glossary: { now: "hozir", "at the moment": "ayni paytda", "-ing form": "-ing shakli" },
  sections: [
    sec("what",
      p("For something happening **now**, English uses **am / is / are + verb-ing**: *I **am reading**.* Uzbek says *oʻqiyapman*.",
        "**Hozir** boʻlayotgan ish uchun ingliz tilida **am / is / are + feʼl-ing** ishlatiladi: *I **am reading**.* Oʻzbekcha *oʻqiyapman*."),
      ex("Look! It**'s raining**.", "Qara! Yomgʻir yogʻyapti.", ["Happening now.", "Hozir boʻlyapti."]),
      ex("We**'re watching** a film now.", "Biz hozir film koʻryapmiz.", ["*now* → present continuous.", "*now* → present continuous."])),
    sec("built",
      table(["The two parts", "Ikki qism"], ["Subject · ega", "be", "verb-ing"], [["I", "am ('m)", "reading"], ["he / she / it", "is ('s)", "reading"], ["you / we / they", "are ('re)", "reading"]]),
      tip("Spelling -ing is the same as in unit 10: *write → writing, sit → sitting*.", "-ing ning yozilishi 10-darsdagidek: *write → writing, sit → sitting*.")),
    sec("forms",
      formula(["Negative and question", "Inkor va soʻroq"], [
        { form: "-", formula: "am not / isn't / aren't + verb-ing", example: "She **isn't sleeping**.", uz: "U uxlamayapti." },
        { form: "?", formula: "Am / Is / Are + subject + verb-ing?", example: "**Are** you **listening**?", uz: "Tinglayapsizmi?" }]),
      table(["Short answers", "Qisqa javoblar"], ["Question", "Yes", "No"], [["Are you working?", "Yes, I am.", "No, I'm not."], ["Is he playing?", "Yes, he is.", "No, he isn't."]])),
    sec("more",
      p("Ask *What are you doing?* (= Nima qilyapsan?). Answer with the present continuous.", "*What are you doing?* (= Nima qilyapsan?) deb soʻrang. Present continuous bilan javob bering."),
      ex("What **is** Aziz **doing**? – He**'s playing** chess.", "Aziz nima qilyapti? – U shaxmat oʻynayapti.", ["Question and answer, both now.", "Savol ham, javob ham – hozir."])),
    sec("exceptions",
      warn("Some verbs don't take *-ing* for now: *like, love, want, know, have (= own)*. Say *I want an apple*, not *I'm wanting*.", "Baʼzi feʼllar hozir uchun ham *-ing* olmaydi: *like, love, want, know, have (= egalik)*. *I want an apple* deng, *I'm wanting* emas.")),
    sec("use",
      table(["Every day or now?", "Har kunmi yoki hozirmi?"], ["Present simple (unit 5–6)", "Present continuous (now)"], [["I **walk** to school every day.", "I**'m walking** to school now."], ["She usually **reads** at night.", "Look! She**'s reading**."], ["We **play** football on Sundays.", "We**'re playing** football at the moment."]])),
    sec("signals",
      words(["now", "hozir"], ["right now", "aynan hozir"], ["at the moment", "ayni paytda"], ["Look!", "Qara!"], ["Listen!", "Eshit!"], ["today", "bugun"])),
    sec("uzbek",
      diff(["Uzbek: *-yap-*: *oʻqiyapman, yozyapti*.", "English: am / is / are + *-ing*: *I'm reading, she's writing*.", "Don't forget *am / is / are* – Uzbek has no extra word."],
        ["Oʻzbekcha: *-yap-*: *oʻqiyapman, yozyapti*.", "Inglizcha: am / is / are + *-ing*: *I'm reading, she's writing*.", "*am / is / are* ni unutmang – oʻzbek tilida alohida soʻz yoʻq."])),
    sec("mistakes",
      mistake("I reading a book.", "I **am** reading a book.", ["Don't drop *am / is / are*.", "*am / is / are* ni tashlab ketmang."]),
      mistake("She is write a letter.", "She is **writing** a letter.", ["*is* + verb**-ing**.", "*is* + feʼl**-ing**."]),
      mistake("Look! It rains.", "Look! It**'s raining**.", ["Now → present continuous.", "Hozir → present continuous."])),
    sec("summary",
      rule("am / is / are + verb-ing for now. Negative: + not. Question: Am / Is / Are first. Every day → present simple.",
        "Hozir uchun am / is / are + feʼl-ing. Inkor: + not. Soʻroq: Am / Is / Are oldinda. Har kuni → present simple.")),
  ],
  exercises: [
    exercise("a1pc-e1", 1, ["am / is / are + -ing", "am / is / are + -ing"], ["Write the verb in the present continuous.", "Feʼlni present continuous da yozing."], [
      t("a1pc-e1-q1", "I ___ my homework now. (do)", ["am doing", "'m doing"], BE, be("I", "am"), "Men hozir uy vazifamni qilyapman."),
      t("a1pc-e1-q2", "Mum ___ dinner. (cook)", ["is cooking", "'s cooking"], BE, be("Mum", "is"), "Onam kechki ovqat pishiryapti."),
      t("a1pc-e1-q3", "The children ___ in the garden. (play)", ["are playing", "'re playing"], BE, be("The children", "are"), "Bolalar bogʻda oʻynashyapti."),
      t("a1pc-e1-q4", "Look! It ___ . (rain)", ["is raining", "'s raining"], BE, be("It", "is"), "Qara! Yomgʻir yogʻyapti."),
      t("a1pc-e1-q5", "We ___ for the bus. (wait)", ["are waiting", "'re waiting"], BE, be("We", "are"), "Biz avtobusni kutyapmiz."),
      t("a1pc-e1-q6", "My sister ___ a letter. (write)", ["is writing", "'s writing"], BE, ["*is* + *writing* (drop the *e*).", "*is* + *writing* (*e* tushadi)."], "Singlim xat yozyapti."),
      t("a1pc-e1-q7", "Dad ___ on the sofa. (sit)", ["is sitting", "'s sitting"], BE, ["*is* + *sitting* (double *t*).", "*is* + *sitting* (*t* ikkilanadi)."], "Dadam divanda oʻtiribdi."),
      t("a1pc-e1-q8", "They ___ to music. (listen)", ["are listening", "'re listening"], BE, be("They", "are"), "Ular musiqa tinglashyapti."),
      t("a1pc-e1-q9", "I ___ my new T-shirt today. (wear)", ["am wearing", "'m wearing"], BE, be("I", "am"), "Bugun yangi futbolkamni kiyib oldim."),
    ]),
    exercise("a1pc-e2", 2, ["Negative and questions", "Inkor va soʻroq"], ["Write the sentence.", "Gapni yozing."], [
      f("a1pc-e2-q1", "I am sleeping. (−)", ["I'm not sleeping.", "I am not sleeping."], ["*am* + *not*.", "*am* + *not*."], ["*I'm not sleeping.*", "*I'm not sleeping.*"], "Men uxlamayapman."),
      f("a1pc-e2-q2", "He is working. (−)", ["He isn't working.", "He is not working.", "He's not working."], ["*is* + *not*.", "*is* + *not*."], ["*He isn't working.*", "*He isn't working.*"], "U ishlamayapti."),
      f("a1pc-e2-q3", "You are listening. (?)", ["Are you listening?"], ["*Are* first.", "*Are* oldinga."], ["*Are you listening?*", "*Are you listening?*"], "Tinglayapsizmi?"),
      f("a1pc-e2-q4", "She is reading. (?)", ["Is she reading?"], ["*Is* first.", "*Is* oldinga."], ["*Is she reading?*", "*Is she reading?*"], "U oʻqiyaptimi?"),
      c("a1pc-e2-q5", "Are they playing football? – Yes, ___.", ["they are", "they do", "they is"], ["Answer with the word from the question.", "Savoldagi soʻz bilan javob bering."], ["*Yes, they are.*", "*Yes, they are.*"], "Ular futbol oʻynashyaptimi? – Ha."),
      c("a1pc-e2-q6", "Is your dad driving? – No, ___.", ["he isn't", "he doesn't", "he not"], ["Answer with the word from the question.", "Savoldagi soʻz bilan javob bering."], ["*No, he isn't.*", "*No, he isn't.*"], "Dadangiz mashina haydayaptimi? – Yoʻq."),
    ]),
    exercise("a1pc-e3", 3, ["Now or every day?", "Hozirmi yoki har kunmi?"], ["Pick the right verb.", "Toʻgʻri feʼlni tanlang."], [
      c("a1pc-e3-q1", "I ___ to school every day.", ["walk", "am walking", "walking"], NOW, ["*every day* → **walk**.", "*every day* → **walk**."], "Men har kuni maktabga piyoda boraman."),
      c("a1pc-e3-q2", "Look! The baby ___ .", ["is sleeping", "sleeps", "sleep"], NOW, ["*Look!* = now → **is sleeping**.", "*Look!* = hozir → **is sleeping**."], "Qara! Chaqaloq uxlayapti."),
      c("a1pc-e3-q3", "Be quiet! Grandpa ___ the news.", ["is watching", "watches", "watch"], NOW, ["*Be quiet!* = now → **is watching**.", "*Be quiet!* = hozir → **is watching**."], "Jim! Bobom yangiliklarni koʻryapti."),
      c("a1pc-e3-q4", "My mum usually ___ at six.", ["gets up", "is getting up", "get up"], NOW, ["*usually* → **gets up**.", "*usually* → **gets up**."], "Onam odatda soat oltida turadi."),
      c("a1pc-e3-q5", "I ___ an ice cream now.", ["want", "am wanting", "wanting"], ["*want* is a special verb.", "*want* – maxsus feʼl."], ["*want* doesn't take *-ing*: **want**.", "*want* *-ing* olmaydi: **want**."], "Men hozir muzqaymoq xohlayman."),
    ]),
    exercise("a1pc-e4", 4, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a1pc-e4-q1", "She is write an email.", 2, ["writing"], BE, ["*is* + *writing*.", "*is* + *writing*."], "U email yozyapti."),
      m("a1pc-e4-q2", "We is waiting for you.", 1, ["are"], BE, be("We", "are"), "Biz seni kutyapmiz."),
      m("a1pc-e4-q3", "They are swiming in the river.", 2, ["swimming"], BE, ["*swim* → *swimming*.", "*swim* → *swimming*."], "Ular daryoda suzishyapti."),
      m("a1pc-e4-q6", "He is runing to the bus.", 2, ["running"], BE, ["*run* → *running*.", "*run* → *running*."], "U avtobusga yuguryapti."),
      rw("a1pc-e4-q4", "I reading a book now.", false, BE, ["*am* is missing: *I am reading a book now.*", "*am* yoʻq: *I am reading a book now.*"], "Men hozir kitob oʻqiyapman."),
      rw("a1pc-e4-q5", "What are you doing?", true, BE, ["*are* + *doing*. Right!", "*are* + *doing*. Toʻgʻri!"], "Nima qilyapsan?"),
    ]),
    exercise("a1pc-e5", 5, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a1pc-e5-q1", "Men hozir televizor koʻryapman.", ["I'm watching TV now.", "I am watching TV now."], BE, ["*I'm watching TV now.*", "*I'm watching TV now.*"], "I'm watching TV now."),
      tl("a1pc-e5-q2", "Nima qilyapsan?", ["What are you doing?"], BE, ["*What are you doing?*", "*What are you doing?*"], "What are you doing?"),
      tl("a1pc-e5-q3", "Yomgʻir yogʻmayapti.", ["It isn't raining.", "It is not raining.", "It's not raining."], BE, ["*It isn't raining.*", "*It isn't raining.*"], "It isn't raining."),
      tl("a1pc-e5-q4", "Onam ovqat pishiryapti.", ["My mum is cooking.", "My mother is cooking.", "Mum is cooking."], BE, ["*My mum is cooking.*", "*My mum is cooking.*"], "My mum is cooking."),
    ]),
  ],
};
