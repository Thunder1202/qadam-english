import type { Lesson } from "../../lib/types";

/* B1 · Lesson 17 · The passive (Present Simple and Past Simple passive, plus will / can / has been).
   Written to the standard of the owner-approved Past Simple sample (plan/samples/b1-05-past-simple.md). */

export const lesson: Lesson = {
  id: "passive",
  n: 17,
  title: ["Passive voice", "Passive voice (majhul nisbat)"],
  summary: [
    "Say what happens to something when the doer isn't important: *Plov **is made** with rice. The pyramids **were built** 4,500 years ago. My bike **was stolen**!*",
    "Bajaruvchi muhim boʻlmaganda biror narsaga nima boʻlishini aytishni oʻrganasiz: *Plov is made with rice. The pyramids were built 4,500 years ago. My bike was stolen!*",
  ],

  glossary: {
    active: "aniq nisbat (bajaruvchi bilan)",
    passive: "majhul nisbat",
    doer: "bajaruvchi",
    object: "toʻldiruvchi",
    "past participle (V3)": "feʼlning 3-shakli (V3)",
    "by": "… tomonidan",
    invent: "ixtiro qilmoq",
    produce: "ishlab chiqarmoq",
    "signal word": "belgi soʻz",
  },

  sections: [
    /* ───────────── 1. What is it? ───────────── */
    {
      id: "what",
      title: ["What is it? (the big idea)", "Bu nima? (asosiy gʻoya)"],
      blocks: [
        {
          t: "words",
          items: [
            ["active", "aniq nisbat (bajaruvchi bilan)"],
            ["passive", "majhul nisbat"],
            ["doer", "bajaruvchi"],
          ],
        },
        {
          t: "p",
          en: "In an **active** sentence, the subject **does** the action: *Someone **stole** my bike.* In a **passive** sentence, the subject **receives** the action: *My bike **was stolen**.* Uzbek has the same idea with **-il / -in**: *Velosipedim oʻgʻirla**n**di. Uy qur**il**di.*",
          uz: "**Aniq nisbat**dagi gapda ega harakatni **bajaradi**: *Someone stole my bike.* **Majhul nisbat**dagi gapda ega harakatni **qabul qiladi**: *My bike was stolen.* Oʻzbek tilida ham shu gʻoya bor, **-il / -in** bilan: *Velosipedim oʻgʻirlandi. Uy qurildi.*",
        },
        {
          t: "example",
          en: "This mosque **was built** in the 15th century.",
          uz: "Bu masjid XV asrda qurilgan.",
          why: [
            "We don't know or care **who** built it. The mosque is the important thing.",
            "Kim qurgani bizga nomaʼlum yoki muhim emas. Masjid muhim.",
          ],
        },
        {
          t: "example",
          en: "English **is spoken** all over the world.",
          uz: "Ingliz tilida butun dunyoda gapiriladi.",
          why: [
            "The doer is *people*, but that's obvious, so we don't say it.",
            "Bajaruvchi – *odamlar*, lekin bu aniq, shuning uchun aytmaymiz.",
          ],
        },
      ],
    },

    /* ───────────── 2. How it's built ───────────── */
    {
      id: "built",
      title: ["How it's built: be + V3", "Qanday tuziladi: be + V3"],
      blocks: [
        {
          t: "formula",
          title: ["The formula", "Formula"],
          rows: [
            { form: "+", formula: "Present: **am / is / are** + V3", example: "Cars **are made** in Asaka.", uz: "am / is / are + V3" },
            { form: "+", formula: "Past: **was / were** + V3", example: "The car **was made** in 2020.", uz: "was / were + V3" },
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**The passive = be + V3 (past participle).** The tense is in **be**; the main verb is **always V3**. Regular: *clean → **cleaned***. Irregular: *write → **written***, *steal → **stolen***, *make → **made*** (see the Irregular verbs page).",
          uz: "**Majhul nisbat = be + V3 (oʻtgan zamon sifatdoshi).** Zamon **be** da; asosiy feʼl **har doim V3**. Toʻgʻri: *clean → cleaned*. Notoʻgʻri: *write → written*, *steal → stolen*, *make → made* (Notoʻgʻri feʼllar sahifasiga qarang).",
        },
        {
          t: "steps",
          title: ["Active → passive in 3 steps", "Aniqdan majhulga 3 qadamda"],
          en: [
            "Take the **object** of the active sentence and make it the **subject**: *Ali painted **the wall**.* → ***The wall***…",
            "Add **be** in the same tense: *painted* (past) → *was*.",
            "Add **V3** of the main verb: ***The wall was painted** (by Ali).*",
          ],
          uz: [
            "Aniq gapning **toʻldiruvchi**sini oling va uni **ega** qiling: *Ali painted the wall.* → *The wall*…",
            "Xuddi shu zamonda **be** qoʻshing: *painted* (oʻtgan) → *was*.",
            "Asosiy feʼlning **V3** shaklini qoʻshing: *The wall was painted (by Ali).*",
          ],
        },
        {
          t: "p",
          en: "**by + the doer** (only if it's important or new information): *Hamlet **was written by** Shakespeare.*",
          uz: "**by + bajaruvchi** (faqat muhim yoki yangi maʼlumot boʻlsa): *Hamlet was written by Shakespeare.*",
        },
      ],
    },

    /* ───────────── 3. Forms ───────────── */
    {
      id: "forms",
      title: ["Positive → Negative → Question", "Darak → Inkor → Soʻroq"],
      blocks: [
        {
          t: "table",
          head: ["", "Present", "Past"],
          rows: [
            ["➕", "The room **is cleaned** every day.", "The room **was cleaned** yesterday."],
            ["➖", "The room **isn't cleaned** every day.", "The room **wasn't cleaned** yesterday."],
            ["❓", "**Is** the room **cleaned** every day?", "**Was** the room **cleaned** yesterday?"],
            ["Wh-", "Where **are** these phones **made**?", "When **was** this bridge **built**?"],
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "**No do / does / did in the passive!** The helper is **be**: *Is it made…?*, not ~~Does it made…?~~ / *It wasn't built*, not ~~It didn't built~~.",
          uz: "**Majhul nisbatda do / does / did yoʻq!** Yordamchi – **be**: *Is it made…?*, ~~Does it made…?~~ emas / *It wasn't built*, ~~It didn't built~~ emas.",
        },
        {
          t: "p",
          en: "**is or are? was or were?** Look at the new subject: *The **letter** was sent.* / *The **letters** were sent.*",
          uz: "**is mi yoki are mi? was mi yoki were mi?** Yangi egaga qarang: *The letter was sent.* / *The letters were sent.*",
        },
      ],
    },

    /* ───────────── 4. Other tenses ───────────── */
    {
      id: "more",
      title: ["Other forms: will, can, has been", "Boshqa shakllar: will, can, has been"],
      blocks: [
        {
          t: "table",
          head: ["Form", "Passive", "Example"],
          rows: [
            ["future", "**will be** + V3", "The results **will be announced** tomorrow."],
            ["modal", "**can / must / should be** + V3", "This box **can't be opened**."],
            ["Present Perfect", "**has / have been** + V3", "My phone **has been stolen**!"],
            ["Present Continuous", "**is / are being** + V3", "The road **is being repaired**."],
          ],
        },
        {
          t: "p",
          en: "**The pattern is always the same:** put **be** in the right form, then **V3**. *will → will **be** done; must → must **be** done; has → has **been** done.*",
          uz: "**Qolip har doim bir xil:** **be** ni toʻgʻri shaklga qoʻying, keyin **V3**. *will → will be done; must → must be done; has → has been done.*",
        },
        {
          t: "example",
          en: "Phones **must be switched** off during the exam.",
          uz: "Imtihon vaqtida telefonlar oʻchirilgan boʻlishi shart.",
          why: [
            "A rule → *must be* + V3.",
            "Qoida → *must be* + V3.",
          ],
        },
      ],
    },

    /* ───────────── 5. Exceptions ───────────── */
    {
      id: "exceptions",
      title: ["Tricky cases", "Qiyin holatlar"],
      blocks: [
        {
          t: "p",
          en: "**Only verbs with an object can be passive.** *Ali opened the door* → *The door was opened.* ✓ But *The accident happened* has no object, so no passive: ~~The accident was happened~~. Same with *arrive, die, go, come, sleep*.",
          uz: "**Faqat toʻldiruvchisi bor feʼllar majhul boʻla oladi.** *Ali opened the door* → *The door was opened.* ✓ Lekin *The accident happened* da toʻldiruvchi yoʻq, shuning uchun majhul nisbat yoʻq: ~~The accident was happened~~. *arrive, die, go, come, sleep* bilan ham shunday.",
        },
        {
          t: "p",
          en: "**be born:** in English, *born* is always passive: *I **was born** in 2010.* (not ~~I born~~, not ~~I am born in 2010~~).",
          uz: "**be born:** ingliz tilida *born* har doim majhul: *I was born in 2010.* (~~I born~~ emas, ~~I am born in 2010~~ emas).",
        },
        {
          t: "p",
          en: "**made of / made from / made in / made by:** *made **of** wood* (material you can see), *made **from** grapes* (changed), *made **in** Uzbekistan* (place), *made **by** my grandma* (person).",
          uz: "**made of / made from / made in / made by:** *made of wood* (koʻrinadigan material), *made from grapes* (oʻzgargan), *made in Uzbekistan* (joy), *made by my grandma* (odam).",
        },
        {
          t: "note",
          tone: "warn",
          en: "**V2 or V3?** For many verbs they're the same (*made, built, sold*), but not for all: *The letter was **written*** (not ~~wrote~~), *The window was **broken*** (not ~~broke~~), *It was **stolen*** (not ~~stole~~).",
          uz: "**V2 mi yoki V3 mi?** Koʻp feʼllarda ular bir xil (*made, built, sold*), lekin hammasida emas: *The letter was written* (~~wrote~~ emas), *The window was broken* (~~broke~~ emas), *It was stolen* (~~stole~~ emas).",
        },
      ],
    },

    /* ───────────── 6. When we use it ───────────── */
    {
      id: "use",
      title: ["When we use it", "Qachon ishlatamiz"],
      blocks: [
        {
          t: "steps",
          title: ["Use the passive when…", "Majhul nisbatni qachon ishlatamiz…"],
          en: [
            "**We don't know the doer:** *My bike was stolen.*",
            "**The doer is obvious:** *The thief was arrested.* (by the police, of course)",
            "**The thing is more important than the person:** *Penicillin was discovered in 1928.*",
            "**Processes, news, science, history:** *The tea leaves are dried, then they are packed.*",
          ],
          uz: [
            "**Bajaruvchini bilmaymiz:** *My bike was stolen.*",
            "**Bajaruvchi aniq:** *The thief was arrested.* (albatta, politsiya tomonidan)",
            "**Narsa odamdan muhimroq:** *Penicillin was discovered in 1928.*",
            "**Jarayonlar, yangiliklar, fan, tarix:** *The tea leaves are dried, then they are packed.*",
          ],
        },
        {
          t: "example",
          en: "First, the cotton **is picked**. Then it **is cleaned** and **sent** to the factory.",
          uz: "Avval paxta teriladi. Keyin u tozalanadi va fabrikaga yuboriladi.",
          why: [
            "A process: what happens to the cotton matters, not who does it.",
            "Jarayon: kim qilgani emas, paxtaga nima boʻlishi muhim.",
          ],
        },
      ],
    },

    /* ───────────── 7. Signal words ───────────── */
    {
      id: "signals",
      title: ["Signal words", "Belgi soʻzlar"],
      blocks: [
        {
          t: "table",
          head: ["Signal", "Example"],
          rows: [
            ["**by** + person", "*The film was directed **by** a young woman.*"],
            ["**made / built / invented / discovered / written** (+ year)", "*The telephone was invented in 1876.*"],
            ["no clear person as subject: *the book, the city, cars, rice*", "*Rice **is grown** in Khorezm.*"],
          ],
        },
      ],
    },

    /* ───────────── 8. English vs Uzbek ───────────── */
    {
      id: "uzbek",
      title: ["English vs Uzbek", "Ingliz tili va oʻzbek tili"],
      blocks: [
        {
          t: "table",
          head: ["Uzbek", "English", "Careful"],
          rows: [
            ["Uy **qurildi**.", "The house **was built**.", "*-il / -in* + past = was / were + V3."],
            ["Bu yerda paxta **yetishtiriladi**.", "Cotton **is grown** here.", "*-il* + present = is / are + V3."],
            ["Men 2010-yilda **tugʻilganman**.", "I **was born** in 2010.", "Past: **was** born, not ~~am born~~."],
            ["Uni **onam tomonidan** tikilgan.", "It was made **by** my mum.", "*… tomonidan* = by."],
          ],
        },
        {
          t: "p",
          en: "**Uzbek often uses -ilgan / -ingan for a finished passive:** *Bu kitob 1990-yilda yozilgan.* In English, a finished action with a date is **Past Simple passive**: *This book **was written** in 1990*, not ~~is written in 1990~~.",
          uz: "**Oʻzbek tilida tugagan majhul uchun koʻpincha -ilgan / -ingan ishlatiladi:** *Bu kitob 1990-yilda yozilgan.* Ingliz tilida sanasi bor tugagan harakat – **Past Simple passive**: *This book was written in 1990*, ~~is written in 1990~~ emas.",
        },
      ],
    },

    /* ───────────── 9. Common mistakes ───────────── */
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Keng tarqalgan xatolar va ular nega xato"],
      blocks: [
        { t: "mistake", wrong: "The book was wrote in 1990.", right: "The book was **written** in 1990.", why: ["Passive needs V3, not V2.", "Majhul nisbatga V2 emas, V3 kerak."] },
        { t: "mistake", wrong: "My phone stolen yesterday.", right: "My phone **was** stolen yesterday.", why: ["The passive needs **be**.", "Majhul nisbatga **be** kerak."] },
        { t: "mistake", wrong: "Did the house built in 2000?", right: "**Was** the house built in 2000?", why: ["Passive questions use *be*, not *did*.", "Majhul soʻroqda *did* emas, *be* ishlatiladi."] },
        { t: "mistake", wrong: "The letters was sent last week.", right: "The letters **were** sent last week.", why: ["*letters* is plural → were.", "*letters* koʻplikda → were."] },
        { t: "mistake", wrong: "I am born in 2011.", right: "I **was** born in 2011.", why: ["Your birth is in the past.", "Tugʻilish oʻtmishda boʻlgan."] },
        { t: "mistake", wrong: "The accident was happened at night.", right: "The accident **happened** at night.", why: ["*happen* has no object: no passive.", "*happen* ning toʻldiruvchisi yoʻq: majhul yoʻq."] },
      ],
    },

    /* ───────────── 10. Summary ───────────── */
    {
      id: "summary",
      title: ["Summary: cheat sheet", "Xulosa: qisqa eslatma"],
      blocks: [
        {
          t: "table",
          head: ["Tense", "Passive", "Example"],
          rows: [
            ["Present Simple", "am / is / are + V3", "It is made."],
            ["Past Simple", "was / were + V3", "It was made."],
            ["will", "will be + V3", "It will be made."],
            ["can / must", "can / must be + V3", "It can be made."],
            ["Present Perfect", "has / have been + V3", "It has been made."],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "Passive = be + V3. The tense is in be.",
            "Use it when the doer is unknown, obvious or not important.",
            "by + doer only when it matters.",
            "No do / does / did: Was it made…? It wasn't made.",
            "Verbs with no object (happen, arrive, die) have no passive.",
          ],
          uz: [
            "Majhul = be + V3. Zamon be da.",
            "Bajaruvchi nomaʼlum, aniq yoki muhim boʻlmaganda ishlating.",
            "by + bajaruvchi faqat muhim boʻlsa.",
            "do / does / did yoʻq: Was it made…? It wasn't made.",
            "Toʻldiruvchisiz feʼllarning (happen, arrive, die) majhuli yoʻq.",
          ],
        },
      ],
    },
  ],

  exercises: [
    {
      id: "pv-e1",
      title: ["Present Simple passive", "Present Simple passive"],
      instr: ["Type is / are + V3.", "is / are + V3 yozing."],
      questions: [
        { id: "pv-e1-q1", kind: "type", prompt: "English ___ (speak) in many countries.", accepted: ["is spoken"], hint: ["is + V3 of *speak*.", "is + *speak* ning V3 shakli."], why: ["**is spoken**.", "**is spoken**."], tr: "Ingliz tilida koʻp mamlakatlarda gapiriladi." },
        { id: "pv-e1-q2", kind: "type", prompt: "These cars ___ (make) in Asaka.", accepted: ["are made"], hint: ["*cars* = plural.", "*cars* = koʻplik."], why: ["**are made**.", "**are made**."], tr: "Bu mashinalar Asakada ishlab chiqariladi." },
        { id: "pv-e1-q3", kind: "type", prompt: "Plov ___ (cook) in a big pot called a kazan.", accepted: ["is cooked"], hint: ["*plov* = singular.", "*plov* = birlik."], why: ["**is cooked**.", "**is cooked**."], tr: "Palov qozon deb ataladigan katta idishda pishiriladi." },
        { id: "pv-e1-q4", kind: "type", prompt: "Rice ___ (grow) in Khorezm.", accepted: ["is grown"], hint: ["grow → grew → grown.", "grow → grew → grown."], why: ["**is grown**.", "**is grown**."], tr: "Xorazmda sholi yetishtiriladi." },
        { id: "pv-e1-q5", kind: "type", prompt: "The classroom ___ (not clean) on Sundays.", accepted: ["isn't cleaned", "is not cleaned"], hint: ["Negative: isn't + V3.", "Inkor: isn't + V3."], why: ["**isn't cleaned**.", "**isn't cleaned**."], tr: "Sinfxona yakshanba kunlari tozalanmaydi." },
        { id: "pv-e1-q6", kind: "type", prompt: "___ breakfast included in the price?", accepted: ["Is"], hint: ["Question with *be*.", "*be* bilan savol."], why: ["**Is** breakfast included…?", "**Is** breakfast included…?"], tr: "Nonushta narxga kiritilganmi?" },
      ],
    },
    {
      id: "pv-e2",
      title: ["Past Simple passive", "Past Simple passive"],
      instr: ["Type was / were + V3.", "was / were + V3 yozing."],
      questions: [
        { id: "pv-e2-q1", kind: "type", prompt: "The Registan ___ (build) many centuries ago.", accepted: ["was built"], hint: ["build → built → built.", "build → built → built."], why: ["**was built**.", "**was built**."], tr: "Registon koʻp asrlar oldin qurilgan." },
        { id: "pv-e2-q2", kind: "type", prompt: "My bike ___ (steal) last night!", accepted: ["was stolen"], hint: ["steal → stole → stolen.", "steal → stole → stolen."], why: ["**was stolen**.", "**was stolen**."], tr: "Kecha kechasi velosipedim oʻgʻirlandi!" },
        { id: "pv-e2-q3", kind: "type", prompt: "The telephone ___ (invent) by Alexander Graham Bell.", accepted: ["was invented"], hint: ["Regular: -ed.", "Toʻgʻri feʼl: -ed."], why: ["**was invented**.", "**was invented**."], tr: "Telefon Aleksandr Grem Bell tomonidan ixtiro qilingan." },
        { id: "pv-e2-q4", kind: "type", prompt: "The windows ___ (break) in the storm.", accepted: ["were broken"], hint: ["*windows* = plural; break → broken.", "*windows* = koʻplik; break → broken."], why: ["**were broken**.", "**were broken**."], tr: "Boʻronda derazalar sindi." },
        { id: "pv-e2-q5", kind: "type", prompt: "I ___ (be born) in Fergana in 2011.", accepted: ["was born"], hint: ["The special phrase for birth.", "Tugʻilish uchun maxsus ibora."], why: ["**was born**.", "**was born**."], tr: "Men 2011-yilda Fargʻonada tugʻilganman." },
        { id: "pv-e2-q6", kind: "type", prompt: "These photos ___ (take) by my uncle.", accepted: ["were taken"], hint: ["take → took → taken.", "take → took → taken."], why: ["**were taken**.", "**were taken**."], tr: "Bu rasmlarni amakim olgan." },
        { id: "pv-e2-q7", kind: "type", prompt: "When ___ this book written?", accepted: ["was"], hint: ["Question: was / were + subject + V3.", "Savol: was / were + ega + V3."], why: ["When **was** this book written?", "When **was** this book written?"], tr: "Bu kitob qachon yozilgan?" },
      ],
    },
    {
      id: "pv-e3",
      title: ["Active or passive?", "Aniq mi yoki majhul mi?"],
      instr: ["Choose the right answer.", "Toʻgʻri javobni tanlang."],
      questions: [
        { id: "pv-e3-q1", kind: "choose", prompt: "Shakespeare ___ Romeo and Juliet.", options: ["wrote", "was written", "is written"], accepted: ["wrote"], hint: ["Shakespeare did the action.", "Harakatni Shekspir bajargan."], why: ["Active → **wrote**.", "Aniq → **wrote**."], tr: "Shekspir Romeo va Julettani yozgan." },
        { id: "pv-e3-q2", kind: "choose", prompt: "Romeo and Juliet ___ by Shakespeare.", options: ["was written", "wrote", "was wrote"], accepted: ["was written"], hint: ["The play received the action.", "Asar harakatni qabul qilgan."], why: ["Passive → **was written**.", "Majhul → **was written**."], tr: "Romeo va Juletta Shekspir tomonidan yozilgan." },
        { id: "pv-e3-q3", kind: "choose", prompt: "The accident ___ at 9 p.m.", options: ["happened", "was happened", "is happened"], accepted: ["happened"], hint: ["Can *happen* be passive?", "*happen* majhul boʻla oladimi?"], why: ["*happen* has no object → **happened**.", "*happen* ning toʻldiruvchisi yoʻq → **happened**."], tr: "Baxtsiz hodisa kechki soat 9 da sodir boʻldi." },
        { id: "pv-e3-q4", kind: "choose", prompt: "The thief ___ by the police yesterday.", options: ["was caught", "caught", "is caught"], accepted: ["was caught"], hint: ["The thief received the action; yesterday.", "Oʻgʻri harakatni qabul qilgan; kecha."], why: ["**was caught**.", "**was caught**."], tr: "Oʻgʻri kecha politsiya tomonidan qoʻlga olindi." },
        { id: "pv-e3-q5", kind: "choose", prompt: "Our teacher ___ us a lot of homework every day.", options: ["gives", "is given", "was given"], accepted: ["gives"], hint: ["Who does the action?", "Harakatni kim bajaradi?"], why: ["The teacher does it → active: **gives**.", "Oʻqituvchi bajaradi → aniq: **gives**."], tr: "Oʻqituvchimiz har kuni bizga koʻp uy vazifasi beradi." },
        { id: "pv-e3-q6", kind: "choose", prompt: "This sweater was made ___ my grandma.", options: ["by", "of", "from"], accepted: ["by"], hint: ["A person.", "Odam."], why: ["Person → **by**.", "Odam → **by**."], tr: "Bu sviterni buvim toʻqigan." },
      ],
    },
    {
      id: "pv-e4",
      title: ["will, can, must, has been", "will, can, must, has been"],
      instr: ["Choose the right passive form.", "Toʻgʻri majhul shaklni tanlang."],
      questions: [
        { id: "pv-e4-q1", kind: "choose", prompt: "The results ___ tomorrow.", options: ["will be announced", "will announced", "will be announce"], accepted: ["will be announced"], hint: ["will + be + V3.", "will + be + V3."], why: ["**will be announced**.", "**will be announced**."], tr: "Natijalar ertaga eʼlon qilinadi." },
        { id: "pv-e4-q2", kind: "choose", prompt: "Phones must ___ off in the exam room.", options: ["be switched", "switched", "be switch"], accepted: ["be switched"], hint: ["must + be + V3.", "must + be + V3."], why: ["**must be switched**.", "**must be switched**."], tr: "Imtihon xonasida telefonlar oʻchirilishi shart." },
        { id: "pv-e4-q3", kind: "choose", prompt: "Oh no! My wallet ___!", options: ["has been stolen", "has stolen", "has been stole"], accepted: ["has been stolen"], hint: ["has + been + V3.", "has + been + V3."], why: ["**has been stolen**.", "**has been stolen**."], tr: "Voy! Hamyonim oʻgʻirlangan!" },
        { id: "pv-e4-q4", kind: "choose", prompt: "This door can't ___ from the outside.", options: ["be opened", "opened", "be open"], accepted: ["be opened"], hint: ["can't + be + V3.", "can't + be + V3."], why: ["**be opened**.", "**be opened**."], tr: "Bu eshikni tashqaridan ochib boʻlmaydi." },
        { id: "pv-e4-q5", kind: "choose", prompt: "Look! The road ___ right now.", options: ["is being repaired", "is repairing", "is repaired being"], accepted: ["is being repaired"], hint: ["Now → is being + V3.", "Hozir → is being + V3."], why: ["**is being repaired**.", "**is being repaired**."], tr: "Qara! Yoʻl hozir taʼmirlanyapti." },
        { id: "pv-e4-q6", kind: "type", prompt: "A new school ___ (will / build) in our village next year.", accepted: ["will be built"], hint: ["will + be + V3.", "will + be + V3."], why: ["**will be built**.", "**will be built**."], tr: "Kelasi yili qishlogʻimizda yangi maktab quriladi." },
      ],
    },
    {
      id: "pv-e5",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one. For 'right or wrong', choose.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing. 'Toʻgʻri yoki xato' savollarida tanlang."],
      questions: [
        { id: "pv-e5-q1", kind: "mistake", prompt: "The letter was wrote by my sister.", badIndex: 3, accepted: ["written"], hint: ["Passive needs V3.", "Majhul nisbatga V3 kerak."], why: ["*was **written***.", "*was written*."], tr: "Xatni opam yozgan." },
        { id: "pv-e5-q2", kind: "mistake", prompt: "The new bridge were opened last year.", badIndex: 3, accepted: ["was"], hint: ["*bridge* = singular.", "*bridge* = birlik."], why: ["*The bridge **was** opened*.", "*The bridge was opened*."], tr: "Yangi koʻprik oʻtgan yili ochilgan." },
        { id: "pv-e5-q3", kind: "mistake", prompt: "These shoes are make in Italy.", badIndex: 3, accepted: ["made"], hint: ["be + V3.", "be + V3."], why: ["*are **made***.", "*are made*."], tr: "Bu poyabzallar Italiyada ishlab chiqarilgan." },
        { id: "pv-e5-q4", kind: "mistake", prompt: "Did the window broken by the ball?", badIndex: 0, accepted: ["Was"], hint: ["Passive questions use *be*.", "Majhul soʻroqda *be* ishlatiladi."], why: ["***Was** the window broken…?*", "*Was the window broken…?*"], tr: "Derazani toʻp sindirdimi?" },
        { id: "pv-e5-q5", kind: "mistake", prompt: "My grandpa is born in 1950.", badIndex: 2, accepted: ["was"], hint: ["Birth in the past.", "Oʻtmishdagi tugʻilish."], why: ["*My grandpa **was** born in 1950.*", "*My grandpa was born in 1950.*"], tr: "Bobom 1950-yilda tugʻilgan." },
        { id: "pv-e5-q6", kind: "rightwrong", prompt: "The accident was happened on the main road.", accepted: ["wrong"], hint: ["Can *happen* be passive?", "*happen* majhul boʻla oladimi?"], why: ["*The accident **happened** on the main road.*", "*The accident happened on the main road.*"], tr: "Baxtsiz hodisa katta yoʻlda sodir boʻldi." },
        { id: "pv-e5-q7", kind: "rightwrong", prompt: "Football is played all over the world.", accepted: ["right"], hint: ["is + V3.", "is + V3."], why: ["Correct.", "Toʻgʻri."], tr: "Futbol butun dunyoda oʻynaladi." },
      ],
    },
    {
      id: "pv-e6",
      title: ["Make it passive", "Majhul nisbatga oʻtkazing"],
      instr: ["Put the words in order to make a passive sentence.", "Majhul gap tuzish uchun soʻzlarni tartibga qoʻying."],
      questions: [
        { id: "pv-e6-q1", kind: "order", prompt: "Someone cleaned the room. → was / room / the / cleaned", words: ["The", "room", "was", "cleaned"], accepted: ["The room was cleaned."], hint: ["Object → subject + was + V3.", "Toʻldiruvchi → ega + was + V3."], why: ["**The room was cleaned.**", "**The room was cleaned.**"], tr: "Xona tozalandi." },
        { id: "pv-e6-q2", kind: "order", prompt: "They grow cotton here. → is / cotton / here / grown", words: ["Cotton", "is", "grown", "here"], accepted: ["Cotton is grown here."], hint: ["Present → is + V3.", "Hozirgi → is + V3."], why: ["**Cotton is grown here.**", "**Cotton is grown here.**"], tr: "Bu yerda paxta yetishtiriladi." },
        { id: "pv-e6-q3", kind: "order", prompt: "Edison invented the light bulb. → light bulb / was / by / the / invented / Edison", words: ["The", "light bulb", "was", "invented", "by", "Edison"], accepted: ["The light bulb was invented by Edison."], hint: ["… was invented by …", "… was invented by …"], why: ["**The light bulb was invented by Edison.**", "**The light bulb was invented by Edison.**"], tr: "Elektr lampochkasi Edison tomonidan ixtiro qilingan." },
        { id: "pv-e6-q4", kind: "order", prompt: "Where do they make these phones? → are / where / phones / these / made", words: ["Where", "are", "these", "phones", "made"], accepted: ["Where are these phones made?"], hint: ["Where + are + subject + V3?", "Where + are + ega + V3?"], why: ["**Where are these phones made?**", "**Where are these phones made?**"], tr: "Bu telefonlar qayerda ishlab chiqariladi?" },
      ],
    },
    {
      id: "pv-e7",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English. Use the passive.", "Gapni ingliz tilida yozing. Majhul nisbat ishlating."],
      questions: [
        { id: "pv-e7-q1", kind: "translate", prompt: "Bu uy 1995-yilda qurilgan.", accepted: ["This house was built in 1995.", "The house was built in 1995."], hint: ["A date → Past Simple passive.", "Sana → Past Simple passive."], why: ["This house **was built** in 1995.", "This house **was built** in 1995."], tr: "This house was built in 1995." },
        { id: "pv-e7-q2", kind: "translate", prompt: "Mening telefonim oʻgʻirlandi.", accepted: ["My phone was stolen.", "My phone has been stolen."], hint: ["steal → stolen.", "steal → stolen."], why: ["My phone **was stolen**.", "My phone **was stolen**."], tr: "My phone was stolen." },
        { id: "pv-e7-q3", kind: "translate", prompt: "Oʻzbekistonda paxta yetishtiriladi.", accepted: ["Cotton is grown in Uzbekistan.", "In Uzbekistan cotton is grown."], hint: ["A general fact → Present Simple passive.", "Umumiy fakt → Present Simple passive."], why: ["Cotton **is grown** in Uzbekistan.", "Cotton **is grown** in Uzbekistan."], tr: "Cotton is grown in Uzbekistan." },
        { id: "pv-e7-q4", kind: "translate", prompt: "Men Toshkentda tugʻilganman.", accepted: ["I was born in Tashkent."], hint: ["The birth phrase.", "Tugʻilish iborasi."], why: ["I **was born** in Tashkent.", "I **was born** in Tashkent."], tr: "I was born in Tashkent." },
        { id: "pv-e7-q5", kind: "translate", prompt: "Bu kitob ingliz tiliga tarjima qilingan.", accepted: ["This book was translated into English.", "This book has been translated into English.", "The book was translated into English.", "The book has been translated into English."], hint: ["translate into → was / has been translated into.", "translate into → was / has been translated into."], why: ["This book **was translated** into English.", "This book **was translated** into English."], tr: "This book was translated into English." },
      ],
    },
  ],
};
