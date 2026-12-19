import type { Lesson } from "../../../lib/types";

/* B2 · Lesson 9 · The passive: all tenses, modals, and "It is said that…". */

export const lesson: Lesson = {
  id: "b2-passive-all",
  n: 9,
  title: ["The passive: all tenses", "Majhul nisbat: barcha zamonlar"],
  summary: [
    "Use the passive in every tense: *The road **is being repaired**. The thief **has been caught**. The results **will have been published** by Monday.*",
    "Majhul nisbatni barcha zamonlarda ishlatasiz: *The road is being repaired. The thief has been caught. The results will have been published by Monday.*",
  ],

  glossary: {
    passive: "majhul nisbat",
    active: "aniq nisbat",
    "agent (by …)": "harakatni bajaruvchi (by …)",
    "be + V3": "be + V3 (majhul shakl)",
    "it is said that": "aytilishicha",
    "believe": "ishonmoq, deb hisoblamoq",
  },

  sections: [
    {
      id: "what",
      title: ["What is it? (the big idea)", "Bu nima? (asosiy gʻoya)"],
      blocks: [
        { t: "words", items: [["passive", "majhul nisbat"], ["agent (by …)", "bajaruvchi"]] },
        {
          t: "p",
          en: "In B1 you learned the passive in the present and past simple (*is made, was built*). The rule is the same in **every** tense: **be** (in the right tense) + **V3**. We use it when the action is more important than **who** did it.",
          uz: "B1 da majhul nisbatni present va past simple da oʻrgandingiz (*is made, was built*). Qoida **har bir** zamonda bir xil: **be** (toʻgʻri zamonda) + **V3**. Biz uni harakat **kim** tomonidan qilinganidan koʻra muhimroq boʻlganda ishlatamiz.",
        },
        {
          t: "example",
          en: "A new school **is being built** in our town.",
          uz: "Shahrimizda yangi maktab qurilmoqda.",
          why: ["Present continuous passive: **is being** + V3. Who builds it is not important.", "Present continuous majhul: **is being** + V3. Kim qurayotgani muhim emas."],
        },
      ],
    },
    {
      id: "built",
      title: ["How it's built", "Qanday tuziladi"],
      blocks: [
        {
          t: "formula",
          title: ["The formula", "Formula"],
          rows: [
            { form: "+", formula: "subject + **be** (any tense) + **V3** (+ by …)", example: "The film **has been seen** by millions.", uz: "ega + be (har qanday zamonda) + V3" },
            { form: "-", formula: "subject + **be + not** + V3", example: "The email **wasn't sent**.", uz: "ega + be + not + V3" },
            { form: "?", formula: "(first part of be) + subject + rest + V3?", example: "**Has** the problem **been solved**?", uz: "be ning birinchi qismi + ega + qolgani + V3?" },
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**The V3 never changes.** Only the **be** part changes with the tense.",
          uz: "**V3 hech qachon oʻzgarmaydi.** Zamon bilan faqat **be** qismi oʻzgaradi.",
        },
      ],
    },
    {
      id: "forms",
      title: ["Every tense", "Barcha zamonlar"],
      blocks: [
        {
          t: "table",
          head: ["Tense", "Active", "Passive"],
          rows: [
            ["Present simple", "They **clean** the room.", "The room **is cleaned**."],
            ["Present continuous", "They **are cleaning** it.", "It **is being cleaned**."],
            ["Past simple", "They **cleaned** it.", "It **was cleaned**."],
            ["Past continuous", "They **were cleaning** it.", "It **was being cleaned**."],
            ["Present perfect", "They **have cleaned** it.", "It **has been cleaned**."],
            ["Past perfect", "They **had cleaned** it.", "It **had been cleaned**."],
            ["Future (will)", "They **will clean** it.", "It **will be cleaned**."],
            ["going to", "They **are going to clean** it.", "It **is going to be cleaned**."],
            ["Future perfect", "They **will have cleaned** it.", "It **will have been cleaned**."],
            ["Modal", "They **must clean** it.", "It **must be cleaned**."],
          ],
        },
      ],
    },
    {
      id: "more",
      title: ["It is said that… / He is believed to…", "It is said that… / He is believed to…"],
      blocks: [
        { t: "words", items: [["it is said that", "aytilishicha"], ["believe", "deb hisoblamoq"], ["report", "xabar bermoq"]] },
        {
          t: "p",
          en: "In news and formal writing, we report what **people in general** say or think with verbs like *say, believe, think, know, report, expect*:",
          uz: "Yangiliklar va rasmiy yozuvda **odamlar umuman** nima deyishini yoki oʻylashini *say, believe, think, know, report, expect* kabi feʼllar bilan yetkazamiz:",
        },
        {
          t: "table",
          head: ["Pattern", "Example"],
          rows: [
            ["**It is** + V3 + **that** …", "**It is said that** the city is 2,700 years old."],
            ["subject + **is** + V3 + **to** + verb (now)", "The city **is said to be** 2,700 years old."],
            ["subject + **is** + V3 + **to have** + V3 (past)", "He **is believed to have left** the country."],
          ],
        },
      ],
    },
    {
      id: "exceptions",
      title: ["Tricky cases", "Qiyin holatlar"],
      blocks: [
        {
          t: "p",
          en: "**Verbs with two objects** (give, send, show, offer, tell) have two passives. The person-first one is more common: *I **was given** a prize* / *A prize **was given** to me.*",
          uz: "**Ikki toʻldiruvchili feʼllar** (give, send, show, offer, tell) ikki xil majhul shaklga ega. Kishi bilan boshlanadigani koʻproq ishlatiladi: *I was given a prize / A prize was given to me.*",
        },
        {
          t: "p",
          en: "**Intransitive verbs have no passive:** *happen, arrive, die, sleep*. *The accident ~~was happened~~ **happened** at night.*",
          uz: "**Oʻtimsiz feʼllarda majhul shakl yoʻq:** *happen, arrive, die, sleep*. *The accident happened at night.*",
        },
        {
          t: "note",
          tone: "tip",
          en: "**Use by + agent only if it's useful.** *The window was broken **by someone*** adds nothing. *The book was written **by Navoi*** is useful.",
          uz: "**by + bajaruvchi ni faqat foydali boʻlsa ishlating.** *The window was broken by someone* hech narsa qoʻshmaydi. *The book was written by Navoi* foydali.",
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
            "**The doer is unknown or obvious:** *My bike has been stolen. He was arrested.*",
            "**News, science and reports:** *The results will be announced tomorrow. The water is heated to 100°C.*",
            "**Formal notices:** *Mobile phones must be switched off.*",
          ],
          uz: [
            "**Bajaruvchi nomaʼlum yoki aniq:** *My bike has been stolen. He was arrested.*",
            "**Yangiliklar, fan va hisobotlar:** *The results will be announced tomorrow. The water is heated to 100°C.*",
            "**Rasmiy eʼlonlar:** *Mobile phones must be switched off.*",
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
          head: ["Signal", "Passive form"],
          rows: [
            ["now, at the moment", "is / are **being** + V3"],
            ["already, just, yet, since", "has / have **been** + V3"],
            ["tomorrow, next…", "will **be** + V3"],
            ["by + future time", "will have **been** + V3"],
            ["must, can, should", "modal + **be** + V3"],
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
            ["qur**il**moqda", "is **being built**", "*…il-* = be + V3."],
            ["topshir**il**di", "**has been** / **was** handed in", "Choose the English tense."],
            ["eʼlon qilin**adi**", "**will be** announced", "Future → will be + V3."],
            ["**aytilishicha**", "**it is said that** …", "A fixed phrase."],
          ],
        },
        {
          t: "p",
          en: "Uzbek makes the passive with *-il- / -in-* (*qurildi, yozildi*). English needs **two parts**: be + V3. Don't forget the *be*.",
          uz: "Oʻzbek tilida majhul nisbat *-il- / -in-* bilan yasaladi (*qurildi, yozildi*). Ingliz tilida esa **ikki qism** kerak: be + V3. *be* ni unutmang.",
        },
      ],
    },
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Keng tarqalgan xatolar va ular nega xato"],
      blocks: [
        { t: "mistake", wrong: "The house is building now.", right: "The house is **being built** now.", why: ["Continuous passive → being + V3.", "Davomli majhul → being + V3."] },
        { t: "mistake", wrong: "The letter has sent.", right: "The letter has **been** sent.", why: ["Perfect passive → been + V3.", "Perfect majhul → been + V3."] },
        { t: "mistake", wrong: "The accident was happened yesterday.", right: "The accident **happened** yesterday.", why: ["*happen* has no passive.", "*happen* da majhul shakl yoʻq."] },
        { t: "mistake", wrong: "The work must finished today.", right: "The work must **be** finished today.", why: ["modal + be + V3.", "modal + be + V3."] },
      ],
    },
    {
      id: "summary",
      title: ["Summary: cheat sheet", "Xulosa: qisqa eslatma"],
      blocks: [
        {
          t: "table",
          head: ["Tense", "Passive"],
          rows: [
            ["continuous", "is / was **being** + V3"],
            ["perfect", "has / had / will have **been** + V3"],
            ["future and modals", "will / must / can **be** + V3"],
            ["reporting", "It is said that… / He is said to…"],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "Passive = be (right tense) + V3.",
            "Continuous → being; perfect → been; modal / will → be.",
            "by + agent only when it helps.",
            "No passive for happen, arrive, die.",
            "News style: It is said that… / is believed to…",
          ],
          uz: [
            "Majhul = be (toʻgʻri zamonda) + V3.",
            "Davomli → being; perfect → been; modal / will → be.",
            "by + bajaruvchi faqat foydali boʻlganda.",
            "happen, arrive, die da majhul yoʻq.",
            "Yangilik uslubi: It is said that… / is believed to…",
          ],
        },
      ],
    },
  ],

  exercises: [
    {
      id: "pa-e1",
      title: ["Make it passive", "Majhul qiling"],
      instr: ["Type the passive form of the verb in brackets.", "Qavsdagi feʼlning majhul shaklini yozing."],
      questions: [
        { id: "pa-e1-q1", kind: "type", prompt: "The bridge ___ (repair) at the moment.", accepted: ["is being repaired"], hint: ["Now → is being + V3.", "Hozir → is being + V3."], why: ["**is being repaired**.", "**is being repaired**."], tr: "Koʻprik hozir taʼmirlanmoqda." },
        { id: "pa-e1-q2", kind: "type", prompt: "My wallet ___ (steal)! I can't find it anywhere.", accepted: ["has been stolen", "'s been stolen"], hint: ["Present perfect → has been + V3.", "Present perfect → has been + V3."], why: ["**has been stolen**.", "**has been stolen**."], tr: "Hamyonim oʻgʻirlangan! Uni hech qayerdan topa olmayapman." },
        { id: "pa-e1-q3", kind: "type", prompt: "The winners ___ (announce) tomorrow.", accepted: ["will be announced", "are going to be announced"], hint: ["Future → will be + V3.", "Kelasi → will be + V3."], why: ["**will be announced**.", "**will be announced**."], tr: "Gʻoliblar ertaga eʼlon qilinadi." },
        { id: "pa-e1-q4", kind: "type", prompt: "When I arrived, the food ___ (already / eat).", accepted: ["had already been eaten"], hint: ["Past perfect → had been + V3.", "Past perfect → had been + V3."], why: ["**had already been eaten**.", "**had already been eaten**."], tr: "Men kelganimda ovqat allaqachon yeb boʻlingan edi." },
        { id: "pa-e1-q5", kind: "type", prompt: "Phones must ___ (switch) off during the exam.", accepted: ["be switched", "be turned"], hint: ["modal + be + V3.", "modal + be + V3."], why: ["must **be switched** off.", "must **be switched** off."], tr: "Imtihon vaqtida telefonlar oʻchirilishi shart." },
        { id: "pa-e1-q6", kind: "type", prompt: "The room ___ (clean) when I came in, so I waited outside.", accepted: ["was being cleaned"], hint: ["Past continuous → was being + V3.", "Past continuous → was being + V3."], why: ["**was being cleaned**.", "**was being cleaned**."], tr: "Men kirganimda xona tozalanayotgan edi, shuning uchun tashqarida kutdim." },
        { id: "pa-e1-q7", kind: "type", prompt: "By 2030 the new airport ___ (build).", accepted: ["will have been built"], hint: ["Future perfect → will have been + V3.", "Future perfect → will have been + V3."], why: ["**will have been built**.", "**will have been built**."], tr: "2030-yilga kelib yangi aeroport qurib boʻlingan boʻladi." },
      ],
    },
    {
      id: "pa-e2",
      title: ["Active or passive?", "Aniqmi yoki majhulmi?"],
      instr: ["Choose the right form.", "Toʻgʻri shaklni tanlang."],
      questions: [
        { id: "pa-e2-q1", kind: "choose", prompt: "This song ___ by millions of people.", options: ["has been downloaded", "has downloaded", "is downloading"], accepted: ["has been downloaded"], hint: ["The song doesn't download anything.", "Qoʻshiq hech narsa yuklamaydi."], why: ["Passive → **has been downloaded**.", "Majhul → **has been downloaded**."], tr: "Bu qoʻshiq millionlab odamlar tomonidan yuklab olingan." },
        { id: "pa-e2-q2", kind: "choose", prompt: "The accident ___ at 6 pm.", options: ["happened", "was happened", "has been happened"], accepted: ["happened"], hint: ["Can *happen* be passive?", "*happen* majhul boʻla oladimi?"], why: ["No passive → **happened**.", "Majhul yoʻq → **happened**."], tr: "Avariya soat 18 da sodir boʻldi." },
        { id: "pa-e2-q3", kind: "choose", prompt: "I ___ a new laptop for my birthday.", options: ["was given", "gave", "was giving"], accepted: ["was given"], hint: ["Someone gave it to you.", "Uni sizga kimdir berdi."], why: ["**was given**.", "**was given**."], tr: "Tugʻilgan kunimga menga yangi noutbuk sovgʻa qilishdi." },
        { id: "pa-e2-q4", kind: "choose", prompt: "The police ___ the thief yesterday.", options: ["caught", "were caught", "have been caught"], accepted: ["caught"], hint: ["Who did the action?", "Harakatni kim qildi?"], why: ["The police did it → active **caught**.", "Politsiya qildi → aniq **caught**."], tr: "Politsiya kecha oʻgʻrini qoʻlga oldi." },
        { id: "pa-e2-q5", kind: "choose", prompt: "Our flat ___ next month.", options: ["is going to be painted", "is going to paint", "is painting"], accepted: ["is going to be painted"], hint: ["The flat doesn't paint.", "Kvartira boʻyamaydi."], why: ["**is going to be painted**.", "**is going to be painted**."], tr: "Kvartiramiz keyingi oy boʻyaladi." },
        { id: "pa-e2-q6", kind: "choose", prompt: "Has your car ___ yet?", options: ["been repaired", "repaired", "being repaired"], accepted: ["been repaired"], hint: ["Has + subject + been + V3?", "Has + ega + been + V3?"], why: ["**been repaired**.", "**been repaired**."], tr: "Mashinangiz taʼmirlandimi?" },
      ],
    },
    {
      id: "pa-e3",
      title: ["Rewrite in the passive", "Majhulda qayta yozing"],
      instr: ["Type the passive verb.", "Majhul feʼlni yozing."],
      questions: [
        { id: "pa-e3-q1", kind: "type", prompt: "They are building a new hospital. → A new hospital ___.", accepted: ["is being built"], hint: ["are building → is being + V3.", "are building → is being + V3."], why: ["**is being built**.", "**is being built**."], tr: "Yangi kasalxona qurilmoqda." },
        { id: "pa-e3-q2", kind: "type", prompt: "Someone has broken the window. → The window ___.", accepted: ["has been broken"], hint: ["has broken → has been + V3.", "has broken → has been + V3."], why: ["**has been broken**.", "**has been broken**."], tr: "Deraza sindirilgan." },
        { id: "pa-e3-q3", kind: "type", prompt: "They will deliver the parcel on Monday. → The parcel ___ on Monday.", accepted: ["will be delivered"], hint: ["will + be + V3.", "will + be + V3."], why: ["**will be delivered**.", "**will be delivered**."], tr: "Posilka dushanba kuni yetkaziladi." },
        { id: "pa-e3-q4", kind: "type", prompt: "You can't use this lift. → This lift ___.", accepted: ["can't be used", "cannot be used"], hint: ["can't + be + V3.", "can't + be + V3."], why: ["**can't be used**.", "**can't be used**."], tr: "Bu liftdan foydalanib boʻlmaydi." },
        { id: "pa-e3-q5", kind: "type", prompt: "They had sold all the tickets. → All the tickets ___.", accepted: ["had been sold"], hint: ["had sold → had been + V3.", "had sold → had been + V3."], why: ["**had been sold**.", "**had been sold**."], tr: "Barcha chiptalar sotib boʻlingan edi." },
        { id: "pa-e3-q6", kind: "type", prompt: "People say that he is very rich. → He is said ___ very rich.", accepted: ["to be"], hint: ["is said + to + verb.", "is said + to + feʼl."], why: ["is said **to be**.", "is said **to be**."], tr: "Aytishlaricha, u juda boy." },
      ],
    },
    {
      id: "pa-e4",
      title: ["News style", "Yangilik uslubi"],
      instr: ["Type the missing words.", "Tushib qolgan soʻzlarni yozing."],
      questions: [
        { id: "pa-e4-q1", kind: "type", prompt: "___ is believed that the painting is worth $1 million.", accepted: ["It"], hint: ["___ is believed that …", "___ is believed that …"], why: ["**It** is believed that…", "**It** is believed that…"], tr: "Rasm 1 million dollar turadi, deb hisoblanadi." },
        { id: "pa-e4-q2", kind: "type", prompt: "The thief is thought ___ (escape) through the window.", accepted: ["to have escaped"], hint: ["Past → to have + V3.", "Oʻtmish → to have + V3."], why: ["**to have escaped**.", "**to have escaped**."], tr: "Oʻgʻri derazadan qochgan, deb oʻylanmoqda." },
        { id: "pa-e4-q3", kind: "type", prompt: "Samarkand is said ___ (be) one of the oldest cities in the world.", accepted: ["to be"], hint: ["Now → to + verb.", "Hozir → to + feʼl."], why: ["**to be**.", "**to be**."], tr: "Samarqand dunyodagi eng qadimiy shaharlardan biri ekani aytiladi." },
        { id: "pa-e4-q4", kind: "type", prompt: "It ___ (report) that the storm has caused serious damage.", accepted: ["is reported", "has been reported", "was reported"], hint: ["It + be + V3 + that.", "It + be + V3 + that."], why: ["It **is reported** that…", "It **is reported** that…"], tr: "Boʻron jiddiy zarar yetkazgani xabar qilinmoqda." },
        { id: "pa-e4-q5", kind: "type", prompt: "The singer is expected ___ (arrive) at 8 pm.", accepted: ["to arrive"], hint: ["is expected + to + verb.", "is expected + to + feʼl."], why: ["**to arrive**.", "**to arrive**."], tr: "Qoʻshiqchi soat 20:00 da kelishi kutilmoqda." },
        { id: "pa-e4-q6", kind: "rightwrong", prompt: "He is known to have won three gold medals.", accepted: ["right"], hint: ["is known + to have + V3?", "is known + to have + V3?"], why: ["Correct.", "Toʻgʻri."], tr: "U uchta oltin medal yutgani maʼlum." },
      ],
    },
    {
      id: "pa-e5",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one. For 'right or wrong', choose.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing. 'Toʻgʻri yoki xato' savollarida tanlang."],
      questions: [
        { id: "pa-e5-q1", kind: "mistake", prompt: "The road is been repaired this week.", badIndex: 3, accepted: ["being"], hint: ["Continuous passive.", "Davomli majhul."], why: ["*is **being** repaired*.", "*is being repaired*."], tr: "Bu hafta yoʻl taʼmirlanmoqda." },
        { id: "pa-e5-q2", kind: "mistake", prompt: "The results have being published online.", badIndex: 3, accepted: ["been"], hint: ["Perfect passive.", "Perfect majhul."], why: ["*have **been** published*.", "*have been published*."], tr: "Natijalar internetda eʼlon qilindi." },
        { id: "pa-e5-q3", kind: "mistake", prompt: "This form must be sign by your parents.", badIndex: 4, accepted: ["signed"], hint: ["be + V3.", "be + V3."], why: ["*must be **signed***.", "*must be signed*."], tr: "Bu anketa ota-onangiz tomonidan imzolanishi shart." },
        { id: "pa-e5-q4", kind: "mistake", prompt: "The new park will opened next spring.", badIndex: 4, accepted: ["be opened"], hint: ["will + be + V3.", "will + be + V3."], why: ["*will **be opened***.", "*will be opened*."], tr: "Yangi bogʻ kelasi bahorda ochiladi." },
        { id: "pa-e5-q5", kind: "mistake", prompt: "The parcel was deliver yesterday morning.", badIndex: 3, accepted: ["delivered"], hint: ["was + V3.", "was + V3."], why: ["*was **delivered***.", "*was delivered*."], tr: "Posilka kecha ertalab yetkazildi." },
        { id: "pa-e5-q6", kind: "rightwrong", prompt: "The thief was being followed by two police officers.", accepted: ["right"], hint: ["was being + V3?", "was being + V3?"], why: ["Correct.", "Toʻgʻri."], tr: "Oʻgʻrini ikki politsiyachi kuzatib borayotgan edi." },
      ],
    },
    {
      id: "pa-e6",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English.", "Gapni ingliz tilida yozing."],
      questions: [
        { id: "pa-e6-q1", kind: "translate", prompt: "Yangi maktab qurilmoqda.", accepted: ["A new school is being built.", "The new school is being built."], hint: ["is being + V3.", "is being + V3."], why: ["A new school **is being built**.", "A new school **is being built**."], tr: "A new school is being built." },
        { id: "pa-e6-q2", kind: "translate", prompt: "Mashinam oʻgʻirlangan.", accepted: ["My car has been stolen.", "My car was stolen.", "My car's been stolen."], hint: ["has been + V3.", "has been + V3."], why: ["My car **has been stolen**.", "My car **has been stolen**."], tr: "My car has been stolen." },
        { id: "pa-e6-q3", kind: "translate", prompt: "Natijalar ertaga eʼlon qilinadi.", accepted: ["The results will be announced tomorrow.", "The results will be published tomorrow.", "Results will be announced tomorrow.", "Tomorrow the results will be announced."], hint: ["will be + V3.", "will be + V3."], why: ["The results **will be announced** tomorrow.", "The results **will be announced** tomorrow."], tr: "The results will be announced tomorrow." },
        { id: "pa-e6-q4", kind: "translate", prompt: "Bu ish bugun tugatilishi kerak.", accepted: ["This work must be finished today.", "This work has to be finished today.", "This work should be finished today.", "This job must be finished today.", "This job has to be finished today.", "This job should be finished today.", "This work must be done today.", "This job must be done today."], hint: ["must + be + V3.", "must + be + V3."], why: ["This work **must be finished** today.", "This work **must be finished** today."], tr: "This work must be finished today." },
      ],
    },
    {
      id: "pa-e7",
      title: ["Mixed practice", "Aralash mashq"],
      instr: ["Choose the best form.", "Eng mos shaklni tanlang."],
      questions: [
        { id: "pa-e7-q1", kind: "choose", prompt: "English ___ in many countries.", options: ["is spoken", "speaks", "is speaking"], accepted: ["is spoken"], hint: ["A general fact, passive.", "Umumiy fakt, majhul."], why: ["**is spoken**.", "**is spoken**."], tr: "Ingliz tilida koʻp mamlakatlarda gapiriladi." },
        { id: "pa-e7-q2", kind: "choose", prompt: "The letter ___ yet. It's still on the desk.", options: ["hasn't been sent", "didn't send", "isn't sending"], accepted: ["hasn't been sent"], hint: ["*yet* + passive.", "*yet* + majhul."], why: ["**hasn't been sent**.", "**hasn't been sent**."], tr: "Xat hali yuborilmagan. U hali ham stol ustida." },
        { id: "pa-e7-q3", kind: "choose", prompt: "The thieves ___ by the time the shop opened.", options: ["had been caught", "had caught", "were catching"], accepted: ["had been caught"], hint: ["Earlier past, passive.", "Oldingi oʻtmish, majhul."], why: ["**had been caught**.", "**had been caught**."], tr: "Doʻkon ochilgunicha oʻgʻrilar qoʻlga olingan edi." },
        { id: "pa-e7-q4", kind: "choose", prompt: "The meeting ___ until next week.", options: ["has been postponed", "has postponed", "postponed"], accepted: ["has been postponed"], hint: ["The meeting can't postpone itself.", "Yigʻilish oʻzini qoldira olmaydi."], why: ["**has been postponed**.", "**has been postponed**."], tr: "Yigʻilish kelasi haftaga qoldirildi." },
        { id: "pa-e7-q5", kind: "choose", prompt: "Plov ___ with rice, meat and carrots.", options: ["is made", "makes", "is making"], accepted: ["is made", "is cooked"], hint: ["A recipe, passive.", "Retsept, majhul."], why: ["**is made**.", "**is made**."], tr: "Plov guruch, goʻsht va sabzidan tayyorlanadi." },
        { id: "pa-e7-q6", kind: "choose", prompt: "I felt like I ___ by someone, so I turned round.", options: ["was being watched", "was watching", "had watched"], accepted: ["was being watched"], hint: ["Someone was watching you.", "Kimdir sizni kuzatayotgan edi."], why: ["**was being watched**.", "**was being watched**."], tr: "Kimdir meni kuzatayotgandek tuyuldi, shuning uchun orqaga qaradim." },
      ],
    },
  ],
};
