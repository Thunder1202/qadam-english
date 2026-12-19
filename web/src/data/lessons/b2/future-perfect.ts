import type { Lesson } from "../../../lib/types";

/* B2 · Lesson 6 · Future continuous and future perfect. */

export const lesson: Lesson = {
  id: "b2-future-perfect",
  n: 6,
  title: ["Future continuous and future perfect", "Kelasi davomli va kelasi tugallangan zamon"],
  summary: [
    "Look at a moment in the future: *This time tomorrow I'**ll be flying** to Istanbul. By Friday I'**ll have finished** the project.*",
    "Kelajakdagi bir lahzaga nazar tashlaysiz: *This time tomorrow I'll be flying to Istanbul. By Friday I'll have finished the project.*",
  ],

  glossary: {
    "in progress": "davom etayotgan",
    "completed": "tugallangan",
    "by (a time)": "… gacha, … ga qadar",
    "this time tomorrow": "ertaga shu paytda",
    deadline: "muddat, oxirgi kun",
  },

  sections: [
    {
      id: "what",
      title: ["What is it? (the big idea)", "Bu nima? (asosiy gʻoya)"],
      blocks: [
        { t: "words", items: [["in progress", "davom etayotgan"], ["completed", "tugallangan"]] },
        {
          t: "p",
          en: "Imagine a **moment in the future**. **Future continuous (will be + -ing)** = an action **in progress** at that moment. **Future perfect (will have + V3)** = an action **finished before** that moment.",
          uz: "Kelajakdagi **bir lahzani** tasavvur qiling. **Future continuous (will be + -ing)** = oʻsha lahzada **davom etayotgan** harakat. **Future perfect (will have + V3)** = oʻsha lahzadan **oldin tugagan** harakat.",
        },
        {
          t: "table",
          caption: ["Tomorrow at 8 pm", "Ertaga soat 20:00 da"],
          head: ["Sentence", "Meaning"],
          rows: [
            ["At 8 pm I'**ll be watching** the match.", "The match started before 8 and is still going on at 8."],
            ["By 8 pm I'**ll have finished** my homework.", "My homework will be done before 8."],
          ],
        },
      ],
    },
    {
      id: "built",
      title: ["How it's built", "Qanday tuziladi"],
      blocks: [
        {
          t: "formula",
          title: ["Future continuous", "Future continuous"],
          rows: [
            { form: "+", formula: "subject + **will be** + -ing", example: "I **will be working** at 10.", uz: "ega + will be + -ing" },
            { form: "-", formula: "subject + **won't be** + -ing", example: "She **won't be sleeping**.", uz: "ega + won't be + -ing" },
            { form: "?", formula: "**Will** + subject + **be** + -ing?", example: "**Will** you **be using** the car?", uz: "Will + ega + be + -ing?" },
          ],
        },
        {
          t: "formula",
          title: ["Future perfect", "Future perfect"],
          rows: [
            { form: "+", formula: "subject + **will have** + V3", example: "They **will have left** by noon.", uz: "ega + will have + V3" },
            { form: "-", formula: "subject + **won't have** + V3", example: "He **won't have finished**.", uz: "ega + won't have + V3" },
            { form: "?", formula: "**Will** + subject + **have** + V3?", example: "**Will** you **have eaten** by then?", uz: "Will + ega + have + V3?" },
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**Same for every person:** *I / he / they will be + -ing; will have + V3.* Never *will has* or *will being*.",
          uz: "**Hamma shaxs uchun bir xil:** *I / he / they will be + -ing; will have + V3.* Hech qachon *will has* yoki *will being* emas.",
        },
      ],
    },
    {
      id: "forms",
      title: ["Side by side", "Yonma-yon"],
      blocks: [
        {
          t: "table",
          head: ["Tense", "Picture", "Example"],
          rows: [
            ["Future simple (will + verb)", "a future fact / decision", "I'**ll call** you tomorrow."],
            ["Future continuous", "in the middle of an action", "Don't call at 9. I'**ll be driving**."],
            ["Future perfect", "done before a future time", "Call at 10. I'**ll have arrived** by then."],
          ],
        },
        {
          t: "example",
          en: "In 2030 I **will have finished** university and I **will be working** as a doctor.",
          uz: "2030-yilga kelib universitetni tugatgan boʻlaman va shifokor boʻlib ishlayotgan boʻlaman.",
          why: ["University: done before 2030. Working: in progress in 2030.", "Universitet: 2030 gacha tugagan. Ishlash: 2030 da davom etmoqda."],
        },
      ],
    },
    {
      id: "more",
      title: ["by, by the time, this time next…", "by, by the time, this time next…"],
      blocks: [
        { t: "words", items: [["by (a time)", "… gacha, … ga qadar"], ["deadline", "muddat"]] },
        {
          t: "table",
          head: ["Phrase", "Example"],
          rows: [
            ["**by** + time (= not later than)", "I'll have finished **by** Friday."],
            ["**by the time** + present simple", "**By the time** you **get** home, I'll have cooked dinner."],
            ["**this time next** week / year", "**This time next week** we'll be lying on the beach."],
            ["**in** + period (= after)", "**In** ten years, they'll have built a new city."],
          ],
        },
        {
          t: "note",
          tone: "warn",
          en: "**After by the time / when / before use the present simple**, not will: *By the time you ~~will arrive~~ **arrive**, we'll have left.*",
          uz: "**by the time / when / before dan keyin present simple ishlating**, will emas: *By the time you arrive, we'll have left.*",
        },
      ],
    },
    {
      id: "exceptions",
      title: ["Tricky cases", "Qiyin holatlar"],
      blocks: [
        {
          t: "p",
          en: "**Polite questions about plans:** *Will you be using the computer tonight?* sounds softer than *Will you use…?* (We ask about the plan, not make a request.)",
          uz: "**Rejalar haqida muloyim savollar:** *Will you be using the computer tonight?* *Will you use…?* dan yumshoqroq eshitiladi (iltimos emas, reja haqida soʻraymiz).",
        },
        {
          t: "p",
          en: "**Future perfect continuous** (will have been + -ing) shows how long until a future moment: *By June I **will have been learning** English for five years.*",
          uz: "**Future perfect continuous** (will have been + -ing) kelajakdagi lahzagacha qancha vaqt boʻlishini koʻrsatadi: *By June I will have been learning English for five years.*",
        },
        {
          t: "note",
          tone: "tip",
          en: "Stative verbs (know, like, own) don't use the continuous: *This time next year I'**ll know** more* (not *will be knowing*).",
          uz: "Holat feʼllari (know, like, own) davomli shaklda ishlatilmaydi: *This time next year I'll know more* (*will be knowing* emas).",
        },
      ],
    },
    {
      id: "use",
      title: ["When we use it", "Qachon ishlatamiz"],
      blocks: [
        {
          t: "steps",
          title: ["Common uses", "Keng tarqalgan qoʻllanishlar"],
          en: [
            "**Plans at a time:** *At 3 tomorrow I'll be sitting my exam.*",
            "**Deadlines and goals:** *By the end of the month we'll have saved enough money.*",
            "**Predictions about the future:** *In 20 years robots will be doing most jobs.*",
          ],
          uz: [
            "**Maʼlum vaqtdagi rejalar:** *At 3 tomorrow I'll be sitting my exam.*",
            "**Muddatlar va maqsadlar:** *By the end of the month we'll have saved enough money.*",
            "**Kelajak haqida bashoratlar:** *In 20 years robots will be doing most jobs.*",
          ],
        },
      ],
    },
    {
      id: "signals",
      title: ["Signal words", "Belgi soʻzlar"],
      blocks: [
        {
          t: "table",
          head: ["Signal", "Think…"],
          rows: [
            ["**at** 6 tomorrow, **this time next** week, **all day** tomorrow", "future continuous"],
            ["**by** Friday, **by the time**, **by then**, **in** five years", "future perfect"],
            ["**for** + period + **by** + time", "future perfect continuous"],
          ],
        },
      ],
    },
    {
      id: "uzbek",
      title: ["English vs Uzbek", "Ingliz tili va oʻzbek tili"],
      blocks: [
        {
          t: "table",
          head: ["Uzbek", "English", "Careful"],
          rows: [
            ["ishlayotgan **boʻlaman**", "I **will be working**", "*…ayotgan boʻlaman* = will be + -ing."],
            ["tugatgan **boʻlaman**", "I **will have finished**", "*…gan boʻlaman* = will have + V3."],
            ["sen kel**guningcha**", "**by the time** you **come**", "Present simple after *by the time*."],
          ],
        },
        {
          t: "p",
          en: "Good news: Uzbek *…gan boʻlaman* and *…ayotgan boʻlaman* match these tenses very well. Just remember **will be** and **will have**.",
          uz: "Yaxshi xabar: oʻzbekchadagi *…gan boʻlaman* va *…ayotgan boʻlaman* bu zamonlarga juda mos keladi. Faqat **will be** va **will have** ni eslab qoling.",
        },
      ],
    },
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Keng tarqalgan xatolar va ular nega xato"],
      blocks: [
        { t: "mistake", wrong: "This time tomorrow I will lie on the beach.", right: "This time tomorrow I **will be lying** on the beach.", why: ["In progress at that moment → will be + -ing.", "Oʻsha lahzada davom etmoqda → will be + -ing."] },
        { t: "mistake", wrong: "By Friday I will finish the book.", right: "By Friday I **will have finished** the book.", why: ["Done before Friday → will have + V3.", "Jumagacha tugaydi → will have + V3."] },
        { t: "mistake", wrong: "She will has left by then.", right: "She will **have** left by then.", why: ["will + have (never has).", "will + have (hech qachon has emas)."] },
        { t: "mistake", wrong: "By the time you will come, I'll have gone.", right: "By the time you **come**, I'll have gone.", why: ["Present simple after *by the time*.", "*by the time* dan keyin present simple."] },
      ],
    },
    {
      id: "summary",
      title: ["Summary: cheat sheet", "Xulosa: qisqa eslatma"],
      blocks: [
        {
          t: "table",
          head: ["Tense", "Form", "Meaning"],
          rows: [
            ["Future continuous", "will be + -ing", "in progress at a future moment"],
            ["Future perfect", "will have + V3", "finished before a future moment"],
            ["Future perfect continuous", "will have been + -ing", "how long, up to a future moment"],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "Picture a future moment first.",
            "In progress then → will be + -ing.",
            "Done before then → will have + V3.",
            "by / by the time → future perfect.",
            "Present simple after by the time / when / before.",
          ],
          uz: [
            "Avval kelajakdagi lahzani tasavvur qiling.",
            "Oʻshanda davom etmoqda → will be + -ing.",
            "Oʻshangacha tugagan → will have + V3.",
            "by / by the time → future perfect.",
            "by the time / when / before dan keyin present simple.",
          ],
        },
      ],
    },
  ],

  exercises: [
    {
      id: "fp-e1",
      title: ["Future continuous", "Future continuous"],
      instr: ["Type will be + -ing.", "will be + -ing yozing."],
      questions: [
        { id: "fp-e1-q1", kind: "type", prompt: "This time tomorrow I ___ (fly) to Dubai.", accepted: ["will be flying", "'ll be flying"], hint: ["In progress at that moment.", "Oʻsha lahzada davom etmoqda."], why: ["**will be flying**.", "**will be flying**."], tr: "Ertaga shu paytda Dubayga uchayotgan boʻlaman." },
        { id: "fp-e1-q2", kind: "type", prompt: "Don't phone at 7. We ___ (have) dinner.", accepted: ["will be having", "'ll be having"], hint: ["At 7 = in the middle of dinner.", "Soat 7 da = kechki ovqat oʻrtasida."], why: ["**will be having**.", "**will be having**."], tr: "Soat 7 da qoʻngʻiroq qilmang. Kechki ovqat qilayotgan boʻlamiz." },
        { id: "fp-e1-q3", kind: "type", prompt: "___ (you / use) your laptop this evening?", accepted: ["Will you be using"], hint: ["Will + you + be + -ing.", "Will + you + be + -ing."], why: ["**Will** you **be using**…?", "**Will** you **be using**…?"], tr: "Bugun kechqurun noutbukingizdan foydalanasizmi?" },
        { id: "fp-e1-q4", kind: "type", prompt: "At midnight she ___ (not sleep). She'll be studying.", accepted: ["won't be sleeping", "will not be sleeping"], hint: ["Negative: won't be + -ing.", "Inkor: won't be + -ing."], why: ["**won't be sleeping**.", "**won't be sleeping**."], tr: "Yarim tunda u uxlamayotgan boʻladi. Oʻqiyotgan boʻladi." },
        { id: "fp-e1-q5", kind: "type", prompt: "In ten years, people ___ (drive) electric cars.", accepted: ["will be driving", "'ll be driving"], hint: ["A prediction about the future.", "Kelajak haqida bashorat."], why: ["**will be driving**.", "**will be driving**."], tr: "Oʻn yildan keyin odamlar elektr mashinalarini haydayotgan boʻladi." },
        { id: "fp-e1-q6", kind: "type", prompt: "Wait for me at the gate. I ___ (wear) a red jacket.", accepted: ["will be wearing", "'ll be wearing"], hint: ["What you'll have on at that time.", "Oʻsha paytda ustingizda nima boʻladi."], why: ["**will be wearing**.", "**will be wearing**."], tr: "Meni darvoza oldida kuting. Qizil kurtka kiygan boʻlaman." },
      ],
    },
    {
      id: "fp-e2",
      title: ["Future perfect", "Future perfect"],
      instr: ["Type will have + V3.", "will have + V3 yozing."],
      questions: [
        { id: "fp-e2-q1", kind: "type", prompt: "By 6 o'clock I ___ (finish) my homework.", accepted: ["will have finished", "'ll have finished"], hint: ["Done before 6.", "Soat 6 gacha tugagan."], why: ["**will have finished**.", "**will have finished**."], tr: "Soat 6 gacha uy vazifamni tugatgan boʻlaman." },
        { id: "fp-e2-q2", kind: "type", prompt: "By the time we arrive, the film ___ (start).", accepted: ["will have started", "'ll have started", "will have already started"], hint: ["The film starts first.", "Film avval boshlanadi."], why: ["**will have started**.", "**will have started**."], tr: "Biz yetib borgunimizcha film boshlangan boʻladi." },
        { id: "fp-e2-q3", kind: "type", prompt: "She ___ (not finish) the report by Monday. It's too long.", accepted: ["won't have finished", "will not have finished"], hint: ["Negative: won't have + V3.", "Inkor: won't have + V3."], why: ["**won't have finished**.", "**won't have finished**."], tr: "U hisobotni dushanbagacha tugatmagan boʻladi. U juda uzun." },
        { id: "fp-e2-q4", kind: "type", prompt: "In 2027 they ___ (be) married for 25 years.", accepted: ["will have been", "'ll have been"], hint: ["be → was/were → been.", "be → was/were → been."], why: ["**will have been**.", "**will have been**."], tr: "2027-yilda ular turmush qurganiga 25 yil boʻladi." },
        { id: "fp-e2-q5", kind: "type", prompt: "Next month I ___ (save) enough money for a new phone.", accepted: ["will have saved", "'ll have saved"], hint: ["Done by next month.", "Keyingi oygacha tugagan."], why: ["**will have saved**.", "**will have saved**."], tr: "Keyingi oyga kelib yangi telefon uchun yetarli pul yigʻgan boʻlaman." },
        { id: "fp-e2-q6", kind: "type", prompt: "___ (you / eat) by 8?", accepted: ["Will you have eaten"], hint: ["Will + you + have + V3.", "Will + you + have + V3."], why: ["**Will** you **have eaten**…?", "**Will** you **have eaten**…?"], tr: "Soat 8 gacha ovqatlangan boʻlasizmi?" },
      ],
    },
    {
      id: "fp-e3",
      title: ["Continuous or perfect?", "Davomlimi yoki tugallanganmi?"],
      instr: ["Choose the right form.", "Toʻgʻri shaklni tanlang."],
      questions: [
        { id: "fp-e3-q1", kind: "choose", prompt: "By the end of the year, I ___ ten books.", options: ["will have read", "will be reading", "will read"], accepted: ["will have read"], hint: ["by + a time.", "by + vaqt."], why: ["**will have read**.", "**will have read**."], tr: "Yil oxirigacha oʻnta kitob oʻqigan boʻlaman." },
        { id: "fp-e3-q2", kind: "choose", prompt: "This time next week we ___ in the mountains.", options: ["will be walking", "will have walked", "walk"], accepted: ["will be walking"], hint: ["this time next week.", "this time next week (kelasi hafta shu paytda)."], why: ["**will be walking**.", "**will be walking**."], tr: "Kelasi hafta shu paytda togʻlarda sayr qilayotgan boʻlamiz." },
        { id: "fp-e3-q3", kind: "choose", prompt: "Come at 9. The guests ___ by then.", options: ["will have gone", "will be going", "go"], accepted: ["will have gone", "will have left"], hint: ["by then.", "by then (oʻshangacha)."], why: ["**will have gone**.", "**will have gone**."], tr: "Soat 9 da keling. Mehmonlar oʻshangacha ketgan boʻladi." },
        { id: "fp-e3-q4", kind: "choose", prompt: "At 10 tomorrow Malika ___ her driving test.", options: ["will be taking", "will have taken", "takes already"], accepted: ["will be taking"], hint: ["At that exact time.", "Aynan oʻsha vaqtda."], why: ["**will be taking**.", "**will be taking**."], tr: "Ertaga soat 10 da Malika haydovchilik imtihonini topshirayotgan boʻladi." },
        { id: "fp-e3-q5", kind: "choose", prompt: "By June, I ___ English for three years.", options: ["will have been learning", "will be learning", "learn"], accepted: ["will have been learning"], hint: ["for + by → how long.", "for + by → qancha vaqt."], why: ["**will have been learning**.", "**will have been learning**."], tr: "Iyunga kelib ingliz tilini oʻrganayotganimga uch yil boʻladi." },
        { id: "fp-e3-q6", kind: "choose", prompt: "By the time you ___, I'll have cleaned the flat.", options: ["get back", "will get back", "will have got back"], accepted: ["get back"], hint: ["After *by the time*.", "*by the time* dan keyin."], why: ["Present simple → **get back**.", "Present simple → **get back**."], tr: "Siz qaytguningizcha kvartirani tozalagan boʻlaman." },
      ],
    },
    {
      id: "fp-e4",
      title: ["Right or wrong?", "Toʻgʻrimi yoki xato?"],
      instr: ["Is the sentence correct?", "Gap toʻgʻrimi?"],
      questions: [
        { id: "fp-e4-q1", kind: "rightwrong", prompt: "This time tomorrow I'll be sitting on a plane.", accepted: ["right"], hint: ["In progress at that time?", "Oʻsha vaqtda davom etmoqdami?"], why: ["Correct.", "Toʻgʻri."], tr: "Ertaga shu paytda samolyotda oʻtirgan boʻlaman." },
        { id: "fp-e4-q2", kind: "rightwrong", prompt: "By next year she will finish school.", accepted: ["wrong"], hint: ["by + a future time.", "by + kelajak vaqti."], why: ["→ *she **will have finished** school.*", "→ *she will have finished school.*"], tr: "Kelasi yilga kelib u maktabni tugatgan boʻladi." },
        { id: "fp-e4-q3", kind: "rightwrong", prompt: "When you will arrive, we'll be waiting for you.", accepted: ["wrong"], hint: ["After *when*.", "*when* dan keyin."], why: ["→ *When you **arrive**…*", "→ *When you arrive…*"], tr: "Siz kelganingizda biz sizni kutayotgan boʻlamiz." },
        { id: "fp-e4-q4", kind: "rightwrong", prompt: "They will have built the new bridge by 2028.", accepted: ["right"], hint: ["will have + V3 + by?", "will have + V3 + by?"], why: ["Correct.", "Toʻgʻri."], tr: "2028-yilgacha ular yangi koʻprik qurib boʻlgan boʻladi." },
        { id: "fp-e4-q5", kind: "rightwrong", prompt: "This time next year I will be knowing much more English.", accepted: ["wrong"], hint: ["*know* is a state verb.", "*know* – holat feʼli."], why: ["→ *I **will know** much more English.*", "→ *I will know much more English.*"], tr: "Kelasi yil shu paytda ingliz tilini ancha yaxshiroq bilaman." },
        { id: "fp-e4-q6", kind: "rightwrong", prompt: "Will you be going to the shop later? Could you get some bread?", accepted: ["right"], hint: ["A polite question about plans.", "Rejalar haqida muloyim savol."], why: ["Correct: a polite question.", "Toʻgʻri: muloyim savol."], tr: "Keyinroq doʻkonga borasizmi? Non olib kela olasizmi?" },
      ],
    },
    {
      id: "fp-e5",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing."],
      questions: [
        { id: "fp-e5-q1", kind: "mistake", prompt: "By Sunday I will has read the whole book.", badIndex: 4, accepted: ["have"], hint: ["will + ?", "will + ?"], why: ["*will **have** read*.", "*will have read*."], tr: "Yakshanbagacha butun kitobni oʻqib chiqqan boʻlaman." },
        { id: "fp-e5-q2", kind: "mistake", prompt: "At 5 pm I will be play tennis with Aziz.", badIndex: 6, accepted: ["playing"], hint: ["will be + -ing.", "will be + -ing."], why: ["*will be **playing***.", "*will be playing*."], tr: "Soat 17 da Aziz bilan tennis oʻynayotgan boʻlaman." },
        { id: "fp-e5-q3", kind: "mistake", prompt: "By then they will have went home.", badIndex: 5, accepted: ["gone"], hint: ["will have + V3.", "will have + V3."], why: ["*will have **gone***.", "*will have gone*."], tr: "Oʻshangacha ular uyga ketgan boʻladi." },
        { id: "fp-e5-q4", kind: "mistake", prompt: "This time tomorrow we will lying on the beach.", badIndex: 5, accepted: ["be lying"], hint: ["will + be + -ing.", "will + be + -ing."], why: ["*we will **be** lying*.", "*we will be lying*."], tr: "Ertaga shu paytda plyajda yotgan boʻlamiz." },
        { id: "fp-e5-q5", kind: "mistake", prompt: "I will have finish the project by Friday.", badIndex: 3, accepted: ["finished"], hint: ["have + V3.", "have + V3."], why: ["*will have **finished***.", "*will have finished*."], tr: "Loyihani jumagacha tugatgan boʻlaman." },
        { id: "fp-e5-q6", kind: "mistake", prompt: "By the time she calls, I'll have leave.", badIndex: 7, accepted: ["left"], hint: ["will have + V3.", "will have + V3."], why: ["*I'll have **left***.", "*I'll have left*."], tr: "U qoʻngʻiroq qilguncha men ketgan boʻlaman." },
      ],
    },
    {
      id: "fp-e6",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English.", "Gapni ingliz tilida yozing."],
      questions: [
        { id: "fp-e6-q1", kind: "translate", prompt: "Ertaga shu paytda men ishlayotgan boʻlaman.", accepted: ["This time tomorrow I will be working.", "This time tomorrow I'll be working.", "I will be working this time tomorrow.", "I'll be working this time tomorrow.", "At this time tomorrow I will be working.", "At this time tomorrow I'll be working."], hint: ["will be + -ing.", "will be + -ing."], why: ["This time tomorrow I **will be working**.", "This time tomorrow I **will be working**."], tr: "This time tomorrow I will be working." },
        { id: "fp-e6-q2", kind: "translate", prompt: "Soat 5 gacha men uy vazifamni tugatgan boʻlaman.", accepted: ["I will have finished my homework by 5.", "I'll have finished my homework by 5.", "By 5 I will have finished my homework.", "By 5 I'll have finished my homework.", "I will have finished my homework by five.", "I'll have finished my homework by five.", "By five I will have finished my homework.", "I will have done my homework by 5.", "I'll have done my homework by 5."], hint: ["will have + V3 + by.", "will have + V3 + by."], why: ["I **will have finished** my homework **by** 5.", "I **will have finished** my homework **by** 5."], tr: "I will have finished my homework by 5." },
        { id: "fp-e6-q3", kind: "translate", prompt: "Siz kelguningizcha biz ketgan boʻlamiz.", accepted: ["By the time you come, we will have left.", "By the time you come, we'll have left.", "By the time you arrive, we will have left.", "By the time you arrive, we'll have left.", "By the time you come, we will have gone.", "By the time you come, we'll have gone.", "By the time you arrive, we will have gone.", "By the time you arrive, we'll have gone."], hint: ["By the time + present simple, will have + V3.", "By the time + present simple, will have + V3."], why: ["By the time you **come**, we **will have left**.", "By the time you **come**, we **will have left**."], tr: "By the time you come, we will have left." },
        { id: "fp-e6-q4", kind: "translate", prompt: "Kechqurun kompyuterdan foydalanasizmi?", accepted: ["Will you be using the computer this evening?", "Will you be using the computer in the evening?", "Will you be using the computer tonight?"], hint: ["A polite question: Will you be + -ing?", "Muloyim savol: Will you be + -ing?"], why: ["**Will** you **be using** the computer this evening?", "**Will** you **be using** the computer this evening?"], tr: "Will you be using the computer this evening?" },
      ],
    },
    {
      id: "fp-e7",
      title: ["Mixed practice", "Aralash mashq"],
      instr: ["Type the right future form.", "Kelasi zamonning toʻgʻri shaklini yozing."],
      questions: [
        { id: "fp-e7-q1", kind: "type", prompt: "Don't visit at 3. I ___ (sleep) after my night shift.", accepted: ["will be sleeping", "'ll be sleeping"], hint: ["In progress at 3.", "Soat 3 da davom etmoqda."], why: ["**will be sleeping**.", "**will be sleeping**."], tr: "Soat 3 da kelmang. Tungi smenadan keyin uxlayotgan boʻlaman." },
        { id: "fp-e7-q2", kind: "type", prompt: "By the end of this course, you ___ (learn) 500 new words.", accepted: ["will have learned", "will have learnt", "'ll have learned", "'ll have learnt"], hint: ["Done by the end.", "Oxirigacha tugagan."], why: ["**will have learned**.", "**will have learned**."], tr: "Bu kurs oxirigacha 500 ta yangi soʻz oʻrgangan boʻlasiz." },
        { id: "fp-e7-q3", kind: "type", prompt: "By 2030, I ___ (work) here for ten years.", accepted: ["will have been working", "'ll have been working", "will have worked", "'ll have worked"], hint: ["for + by → how long.", "for + by → qancha vaqt."], why: ["**will have been working**.", "**will have been working**."], tr: "2030-yilga kelib bu yerda ishlayotganimga oʻn yil boʻladi." },
        { id: "fp-e7-q4", kind: "type", prompt: "Look for me at the station. I ___ (stand) near the café.", accepted: ["will be standing", "'ll be standing"], hint: ["In progress at that time.", "Oʻsha paytda davom etmoqda."], why: ["**will be standing**.", "**will be standing**."], tr: "Meni vokzalda qidiring. Kafe yonida turgan boʻlaman." },
        { id: "fp-e7-q5", kind: "type", prompt: "When you ___ (wake) up, I'll have made breakfast.", accepted: ["wake"], hint: ["Present simple after *when*.", "*when* dan keyin present simple."], why: ["**wake**.", "**wake**."], tr: "Siz uygʻonganingizda nonushta tayyorlagan boʻlaman." },
        { id: "fp-e7-q6", kind: "type", prompt: "Hurry! The shop ___ (close) by the time we get there.", accepted: ["will have closed", "'ll have closed"], hint: ["Done before we get there.", "Biz yetib borgunimizcha tugagan."], why: ["**will have closed**.", "**will have closed**."], tr: "Shoshiling! Biz yetib borgunimizcha doʻkon yopilib boʻladi." },
      ],
    },
  ],
};
