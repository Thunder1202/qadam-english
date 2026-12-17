import type { Lesson } from "../../lib/types";

/* B1 · Lesson 2 · Present Simple
   Students know only lesson 1 (to be) before this one.
   Lesson text and questions use only *be* and the present simple. */

export const lesson: Lesson = {
  id: "present-simple",
  n: 2,
  title: ["Present Simple", "Hozirgi oddiy zamon"],
  summary: [
    "How to talk about habits, routines and facts: *I work, she works, I don't work, Do you work?*",
    "Odatlar, kun tartibi va faktlar haqida qanday gapirish: *I work, she works, I don't work, Do you work?*",
  ],
  glossary: {
    habit: "odat",
    routine: "kun tartibi, har kungi ishlar",
    fact: "fakt, haqiqat",
    subject: "ega",
    verb: "feʼl",
    "base form": "feʼlning 1-shakli (lugʻatdagi shakli)",
    "helper verb": "yordamchi feʼl",
    positive: "darak gap",
    negative: "inkor gap",
    question: "soʻroq gap",
    "short answer": "qisqa javob",
    "question word": "soʻroq soʻzi",
    spelling: "imlo, yozilish",
    vowel: "unli tovush (a, e, i, o, u)",
    consonant: "undosh tovush",
    ending: "qoʻshimcha",
    syllable: "boʻgʻin",
    "adverb of frequency": "takroriylik ravishi (qanchalik tez-tez)",
    "signal word": "belgi soʻz",
    timetable: "jadval",
    permanent: "doimiy",
    adjective: "sifat",
    noun: "ot",
    carry: "olib yurmoq, oʻzida tashimoq",
    repeat: "takrorlamoq",
    drop: "tushirib qoldirmoq",
    separate: "alohida",
    "word order": "soʻz tartibi",
  },

  sections: [
    /* ───────────────────────── 1. What is it? ───────────────────────── */
    {
      id: "what",
      title: ["What is it? (the big idea)", "Bu nima? (asosiy gʻoya)"],
      blocks: [
        {
          t: "words",
          items: [
            ["habit", "odat"],
            ["routine", "kun tartibi, har kungi ishlar"],
            ["fact", "fakt, haqiqat"],
            ["again and again", "qayta-qayta"],
            ["always true", "doim rost"],
            ["happen", "sodir boʻlmoq"],
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "**You already know *be*** from lesson 1: *I **am**, she **is**, they **are***. *be* is a verb, but a very special one. In this lesson you learn how **all the other verbs** work: *play, live, go, like, eat…*",
          uz: "**Siz *be* ni allaqachon bilasiz** (1-dars): *I am, she is, they are*. *be* ham feʼl, lekin juda alohida feʼl. Bu darsda **qolgan barcha feʼllar** qanday ishlashini oʻrganasiz: *play, live, go, like, eat…*",
        },
        {
          t: "p",
          en: "The **present simple** tells us about things that happen **again and again** (habits and routines) and about **facts** that are always true. It does **not** tell us what is happening at this exact moment.",
          uz: "**Present Simple** (hozirgi oddiy zamon) **qayta-qayta** boʻlib turadigan ishlar (odatlar, kun tartibi) va **doim rost** boʻlgan faktlar haqida gapiradi. U aynan shu daqiqada boʻlayotgan ishni **bildirmaydi**.",
        },
        {
          t: "table",
          caption: [
            "*I **go** to school every day.* The same thing, again and again:",
            "*Har kuni maktabga boraman.* Bir xil ish, qayta-qayta:",
          ],
          head: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          rows: [["✓ school", "✓ school", "✓ school", "✓ school", "✓ school"]],
        },
        {
          t: "example",
          en: "I **go** to school every day.",
          uz: "Har kuni maktabga boraman.",
          why: [
            "*Every day* means again and again. It's a habit, so we use the present simple: **go**.",
            "*Every day* (har kuni) – qayta-qayta degani. Bu odat, shuning uchun Present Simple: **go**.",
          ],
        },
        {
          t: "example",
          en: "My dad **works** in a hospital.",
          uz: "Dadam kasalxonada ishlaydi.",
          why: [
            "This is true for a long time, not only today. *My dad* = *he*, so the verb gets **-s**: **works**.",
            "Bu faqat bugun emas, uzoq vaqtdan beri rost. *My dad* (dadam) = *he*, shuning uchun feʼlga **-s** qoʻshiladi: **works**.",
          ],
        },
        {
          t: "example",
          en: "Water **boils** at 100 degrees.",
          uz: "Suv 100 darajada qaynaydi.",
          why: [
            "This is a fact. It is always true, everywhere. *Water* = *it*, so the verb is **boils**.",
            "Bu fakt – doim va hamma joyda rost. *Water* (suv) = *it*, shuning uchun feʼl **boils**.",
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**The good news:** the present simple is the easiest English tense. The verb is just the dictionary word: *I **play**, we **play**, they **play***. **The one thing to remember:** with **he / she / it**, we add **-s**: *she **plays***. A big part of this lesson is about that little **-s**.",
          uz: "**Yaxshi xabar:** Present Simple – ingliz tilidagi eng oson zamon. Feʼl lugʻatdagi koʻrinishida qoladi: *I play, we play, they play*. **Esda tutish kerak boʻlgan bitta narsa:** **he / she / it** bilan feʼlga **-s** qoʻshiladi: *she plays*. Bu darsning katta qismi shu kichkina **-s** haqida.",
        },
      ],
    },

    /* ───────────────────────── 2. How it's built ───────────────────────── */
    {
      id: "built",
      title: ["How it's built: the formula, part by part", "Qanday tuziladi: formula, qismma-qism"],
      blocks: [
        {
          t: "words",
          items: [
            ["subject", "ega"],
            ["verb", "feʼl"],
            ["base form (V1)", "feʼlning 1-shakli, lugʻatdagi shakli"],
            ["the rest", "gapning qolgan qismi"],
            ["ending", "qoʻshimcha"],
            ["one person or thing", "bitta odam yoki narsa"],
            ["more than one", "bittadan koʻp"],
          ],
        },
        {
          t: "formula",
          title: ["The formula (positive sentence)", "Formula (darak gap)"],
          rows: [
            { form: "+", formula: "Subject + verb (V1) + the rest", example: "I **live** in Samarkand.", uz: "Men Samarqandda yashayman." },
            { form: "+", formula: "he / she / it + verb**-s** + the rest", example: "Malika **lives** in Samarkand.", uz: "Malika Samarqandda yashaydi." },
          ],
        },
        {
          t: "table",
          head: ["Subject", "Verb", "The rest", "🇺🇿"],
          rows: [
            ["Malika", "**reads**", "books every evening.", "Malika har kuni kechqurun kitob oʻqiydi."],
            ["My brothers", "**play**", "football on Sundays.", "Akalarim yakshanba kunlari futbol oʻynashadi."],
            ["I", "**get up**", "at seven.", "Men soat yettida turaman."],
            ["Our cat", "**sleeps**", "on the sofa.", "Mushugimiz divanda uxlaydi."],
          ],
        },
        {
          t: "p",
          en: "**1. Subject** = *who* or *what* does the action. It can be **I, you, he, she, it, we, they**, or a name or a noun: **Aziz, my mum, the children, our school, water**. In English, the subject **always** has to be there.",
          uz: "**1. Ega (subject)** – ishni *kim* yoki *nima* qilishi. Bu **I, you, he, she, it, we, they** kabi olmosh yoki ism, ot boʻlishi mumkin: **Aziz, my mum, the children, our school, water**. Ingliz tilida ega **doim** boʻlishi shart.",
        },
        {
          t: "p",
          en: "**2. Verb** = the action word: *play, live, read, eat, go*. In the present simple, we use the **base form (V1)**: the verb as it is in the dictionary. Only with **he / she / it** do we add **-s** (or **-es**): *play → play**s***, *watch → watch**es***.",
          uz: "**2. Feʼl (verb)** – ish-harakatni bildiruvchi soʻz: *play, live, read, eat, go*. Present Simple da feʼlning **1-shakli (V1)**, yaʼni lugʻatdagi koʻrinishi ishlatiladi. Faqat **he / she / it** bilan **-s** (yoki **-es**) qoʻshiladi: *play → plays*, *watch → watches*.",
        },
        {
          t: "p",
          en: "**3. The rest** = more information: **what?** (*books, football*), **where?** (*in Samarkand, on the sofa*), **when?** (*every evening, on Sundays, at seven*).",
          uz: "**3. Gapning qolgan qismi** – qoʻshimcha maʼlumot: **nima?** (*books, football*), **qayerda?** (*in Samarkand, on the sofa*), **qachon?** (*every evening, on Sundays, at seven*).",
        },
        {
          t: "table",
          caption: ["Who gets the -s?", "-s kimga qoʻshiladi?"],
          head: ["Subject", "Verb", "Example", "🇺🇿"],
          rows: [
            ["I · you · we · they", "**work** (no -s)", "They **work** in a bank.", "Ular bankda ishlashadi."],
            ["he · she · it", "**works** (+ s)", "She **works** in a bank.", "U bankda ishlaydi."],
            ["one person or thing: *Aziz, my mum, the dog*", "**works** (+ s)", "My mum **works** in a bank.", "Oyim bankda ishlaydi."],
            ["more than one: *my parents, the children*", "**work** (no -s)", "My parents **work** in a bank.", "Ota-onam bankda ishlashadi."],
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**The -s test:** can you say **he**, **she** or **it** instead of the subject? Then the verb gets **-s**. *Aziz* = he → Aziz **plays**. *The dog* = it → the dog **sleeps**. *My parents* = they → my parents **live** (no -s).",
          uz: "**-s testi:** egani **he**, **she** yoki **it** bilan almashtira olasizmi? Unda feʼlga **-s** qoʻshiladi. *Aziz* = he → Aziz plays. *The dog* (it) → the dog sleeps. *My parents* (they) → my parents live (-s yoʻq).",
        },
        {
          t: "note",
          tone: "warn",
          en: "**No -s with I and you!** ~~I works~~ ~~You likes~~. And remember: **you** has no -s even when it means one person: *You **speak** English well.*",
          uz: "**I va you bilan -s yoʻq!** ~~I works~~, ~~You likes~~ – notoʻgʻri. Esda tuting: **you** bitta odamni bildirsa ham -s qoʻshilmaydi: *You speak English well.* (Sen inglizchada yaxshi gapirasan.)",
        },
        {
          t: "example",
          en: "I **get up** at seven every day.",
          uz: "Har kuni soat yettida turaman.",
          why: [
            "*I* never takes -s. The verb stays in V1: **get up**.",
            "*I* bilan hech qachon -s qoʻshilmaydi. Feʼl 1-shaklda qoladi: **get up**.",
          ],
        },
        {
          t: "example",
          en: "Dilnoza **speaks** three languages.",
          uz: "Dilnoza uchta tilda gapiradi.",
          why: [
            "*Dilnoza* = *she*, so **speak + s = speaks**.",
            "*Dilnoza* = *she*, shuning uchun **speak + s = speaks**.",
          ],
        },
        {
          t: "example",
          en: "The children **play** in the yard after school.",
          uz: "Bolalar darsdan keyin hovlida oʻynashadi.",
          why: [
            "*The children* = *they* (more than one), so there is **no -s**: **play**.",
            "*The children* (bolalar) = *they* (bittadan koʻp), shuning uchun **-s yoʻq**: **play**.",
          ],
        },
        {
          t: "example",
          en: "Our school **starts** at eight.",
          uz: "Maktabimiz soat sakkizda boshlanadi.",
          why: [
            "*Our school* is one thing = *it*, so the verb is **starts**.",
            "*Our school* (maktabimiz) – bitta narsa = *it*, shuning uchun feʼl **starts**.",
          ],
        },
      ],
    },

    /* ───────────────────────── 3. Positive → Negative → Question ───────────────────────── */
    {
      id: "forms",
      title: ["Positive → Negative → Question", "Darak → Inkor → Soʻroq"],
      blocks: [
        {
          t: "words",
          items: [
            ["positive", "darak gap"],
            ["negative", "inkor gap"],
            ["question", "soʻroq gap"],
            ["helper verb", "yordamchi feʼl"],
            ["front", "gap boshi"],
            ["lose", "yoʻqotmoq"],
            ["carry", "oʻzida olib yurmoq"],
            ["short form", "qisqa shakl"],
          ],
        },
        {
          t: "p",
          en: "For negatives and questions, English uses a **helper verb**: **do** or **does**. Here *do* has no meaning of its own (it doesn't mean “qilmoq”). It is a tool, like a key that opens the sentence. Uzbek has no word like this, so look at it carefully.",
          uz: "Inkor va soʻroq gaplar uchun ingliz tili **yordamchi feʼl** ishlatadi: **do** yoki **does**. Bu yerda *do* ning oʻz maʼnosi yoʻq (“qilmoq” degani emas). U shunchaki asbob, gapni ochadigan kalitga oʻxshaydi. Oʻzbek tilida bunday soʻz yoʻq, shuning uchun unga diqqat bilan qarang.",
        },

        /* ➕ Positive */
        {
          t: "formula",
          title: ["➕ Positive", "➕ Darak gap"],
          rows: [
            { form: "+", formula: "I / you / we / they + V1 + the rest", example: "They **work** here.", uz: "Ular shu yerda ishlashadi." },
            { form: "+", formula: "he / she / it + V1**-s** + the rest", example: "She **works** here.", uz: "U shu yerda ishlaydi." },
          ],
        },
        {
          t: "example",
          en: "I **like** plov.",
          uz: "Men palovni yoqtiraman.",
          why: [
            "*I* → no -s. **like** is V1, the dictionary form.",
            "*I* → -s yoʻq. **like** – 1-shakl, lugʻatdagi koʻrinishi.",
          ],
        },
        {
          t: "example",
          en: "Javohir **plays** the dutar.",
          uz: "Javohir dutor chaladi.",
          why: [
            "*Javohir* = *he* → **plays**. He can play it: it's something he does again and again.",
            "*Javohir* = *he* → **plays**. U dutor chala oladi, bu uning qayta-qayta qiladigan ishi.",
          ],
        },
        {
          t: "example",
          en: "My grandparents **live** in a village.",
          uz: "Bobom va buvim qishloqda yashashadi.",
          why: [
            "*My grandparents* = *they* → no -s: **live**.",
            "*My grandparents* (bobom va buvim) = *they* → -s yoʻq: **live**.",
          ],
        },

        /* ➖ Negative */
        {
          t: "formula",
          title: ["➖ Negative", "➖ Inkor gap"],
          rows: [
            { form: "-", formula: "I / you / we / they + **don't** (do not) + V1 + the rest", example: "They **don't work** here.", uz: "Ular shu yerda ishlashmaydi." },
            { form: "-", formula: "he / she / it + **doesn't** (does not) + V1 + the rest", example: "She **doesn't work** here.", uz: "U shu yerda ishlamaydi." },
          ],
        },
        {
          t: "steps",
          title: ["Step by step: make it negative", "Qadamma-qadam: inkor gap yasash"],
          en: [
            "Take the positive sentence: *Aziz **plays** chess.*",
            "Is the subject he / she / it? Aziz = he → use **doesn't**. (I / you / we / they → **don't**.)",
            "Put **doesn't** after the subject: *Aziz **doesn't** … chess.*",
            "Take the -s away from the verb: plays → **play**. *Aziz **doesn't play** chess.*",
          ],
          uz: [
            "Darak gapni oling: *Aziz plays chess.*",
            "Ega he / she / it mi? Aziz = he → **doesn't** ishlatamiz. (I / you / we / they → **don't**.)",
            "Egadan keyin **doesn't** qoʻying: *Aziz doesn't … chess.*",
            "Feʼldan -s ni olib tashlang: plays → **play**. *Aziz doesn't play chess.*",
          ],
        },
        {
          t: "example",
          en: "I **don't like** fish.",
          uz: "Men baliqni yoqtirmayman.",
          why: [
            "*I* → **don't**. The verb is V1: **like**.",
            "*I* → **don't**. Feʼl 1-shaklda: **like**.",
          ],
        },
        {
          t: "example",
          en: "Malika **doesn't eat** meat.",
          uz: "Malika goʻsht yemaydi.",
          why: [
            "*Malika* = *she* → **doesn't**. The verb has **no -s**: **eat**, not ~~eats~~. The -s is already in *does*.",
            "*Malika* = *she* → **doesn't**. Feʼlda **-s yoʻq**: ~~eats~~ emas, **eat**. -s allaqachon *does* da bor.",
          ],
        },
        {
          t: "example",
          en: "We **don't have** lessons on Sunday.",
          uz: "Yakshanba kuni darsimiz yoʻq.",
          why: [
            "*We* → **don't**. After don't, the verb stays **have**.",
            "*We* → **don't**. don't dan keyin feʼl **have** boʻlib qoladi.",
          ],
        },
        {
          t: "example",
          en: "This pen **doesn't work**.",
          uz: "Bu ruchka yozmaydi.",
          why: [
            "*This pen* = *it* → **doesn't work**. (In English a pen “works” or “doesn't work”.)",
            "*This pen* (bu ruchka) = *it* → **doesn't work**. (Inglizchada ruchka “ishlaydi” yoki “ishlamaydi” deyiladi.)",
          ],
        },

        /* ❓ Question */
        {
          t: "formula",
          title: ["❓ Question", "❓ Soʻroq gap"],
          rows: [
            { form: "?", formula: "**Do** + I / you / we / they + V1 + the rest?", example: "**Do** they **work** here?", uz: "Ular shu yerda ishlashadimi?" },
            { form: "?", formula: "**Does** + he / she / it + V1 + the rest?", example: "**Does** she **work** here?", uz: "U shu yerda ishlaydimi?" },
          ],
        },
        {
          t: "steps",
          title: ["Step by step: make a question", "Qadamma-qadam: soʻroq gap yasash"],
          en: [
            "Take the positive sentence: *Your sister **speaks** Russian.*",
            "Is the subject he / she / it? *Your sister* = she → use **Does**. (I / you / we / they → **Do**.)",
            "Put **Does** at the front, before the subject: ***Does** your sister … Russian?*",
            "Take the -s away from the verb: speaks → **speak**. Put **?** at the end: ***Does** your sister **speak** Russian?*",
          ],
          uz: [
            "Darak gapni oling: *Your sister speaks Russian.*",
            "Ega he / she / it mi? *Your sister* (opang) = she → **Does** ishlatamiz. (I / you / we / they → **Do**.)",
            "Gap boshiga, egadan oldin **Does** qoʻying: *Does your sister … Russian?*",
            "Feʼldan -s ni olib tashlang: speaks → **speak**. Oxiriga **?** qoʻying: *Does your sister speak Russian?*",
          ],
        },
        {
          t: "example",
          en: "**Do** you **like** football?",
          uz: "Futbolni yoqtirasanmi?",
          why: [
            "*you* → **Do**. The verb stays V1: **like**.",
            "*you* → **Do**. Feʼl 1-shaklda qoladi: **like**.",
          ],
        },
        {
          t: "example",
          en: "**Does** Aziz **live** near the school?",
          uz: "Aziz maktab yaqinida yashaydimi?",
          why: [
            "*Aziz* = *he* → **Does**. Not ~~Does Aziz lives~~: *Does* already has the -s.",
            "*Aziz* = *he* → **Does**. ~~Does Aziz lives~~ emas: -s allaqachon *Does* da bor.",
          ],
        },
        {
          t: "example",
          en: "**Do** your parents **speak** English?",
          uz: "Ota-onang inglizcha gapirishadimi?",
          why: [
            "*your parents* = *they* → **Do**, not ~~Does~~.",
            "*your parents* (ota-onang) = *they* → ~~Does~~ emas, **Do**.",
          ],
        },

        /* 🔍 What's the difference? */
        {
          t: "table",
          caption: ["All three forms side by side", "Uch shakl yonma-yon"],
          head: ["", "I / you / we / they", "he / she / it", "Where is the -s?"],
          rows: [
            ["➕", "I **play**.", "She **plays**.", "in the **verb**"],
            ["➖", "I **don't play**.", "She **doesn't play**.", "in **doesn't**"],
            ["❓", "**Do** you **play**?", "**Does** she **play**?", "in **Does**"],
          ],
        },
        {
          t: "diff",
          en: [
            "In the **positive**, the verb itself carries the -s: *She **works**.*",
            "In the **negative**, we add **doesn't** after the subject, and the verb loses its -s: works → *She doesn't **work**.*",
            "In the **question**, **Does** moves to the front, before the subject, and the verb again has no -s: works → *Does she **work**?*",
            "So the difference is: **doesn't** stands **after** the subject. **Does** stands **before** the subject.",
            "**The golden rule: only ONE word carries the -s.** *does* = do + **es**. When *does / doesn't* is in the sentence, it has taken the -s, so the main verb has none. ~~She doesn't works.~~ and ~~Does she works?~~ have the -s two times, so they are wrong.",
            "With **I / you / we / they** it works the same way, but with **do / don't**, and there is no -s anywhere: *They work. They don't work. Do they work?*",
          ],
          uz: [
            "**Darak gapda** -s ni feʼlning oʻzi oladi: *She works.*",
            "**Inkor gapda** egadan keyin **doesn't** qoʻshamiz, feʼl esa -s ni yoʻqotadi: works → *She doesn't work.*",
            "**Soʻroq gapda** **Does** gap boshiga, egadan oldinga chiqadi, feʼl yana -s siz qoladi: works → *Does she work?*",
            "Demak farq shunda: **doesn't** egadan **keyin** turadi. **Does** egadan **oldin** turadi.",
            "**Oltin qoida: -s ni faqat BITTA soʻz oladi.** *does* = do + **es**. Gapda *does / doesn't* boʻlsa, -s ni u olgan, shuning uchun asosiy feʼlda -s boʻlmaydi. ~~She doesn't works.~~ va ~~Does she works?~~ da -s ikki marta bor, shuning uchun ular xato.",
            "**I / you / we / they** bilan ham xuddi shunday, faqat **do / don't** ishlatiladi va hech qayerda -s yoʻq: *They work. They don't work. Do they work?*",
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "**Short and full forms:** **don't** = do not, **doesn't** = does not. Both are right. In speaking and in messages we usually use the short forms.",
          uz: "**Qisqa va toʻliq shakllar:** **don't** = do not, **doesn't** = does not. Ikkalasi ham toʻgʻri. Ogʻzaki nutqda va xabarlarda odatda qisqa shakl ishlatiladi.",
        },
      ],
    },

    /* ───────────────────────── 4. Short answers, wh- questions, do or be ───────────────────────── */
    {
      id: "more",
      title: ["Short answers, wh- questions, and do or be?", "Qisqa javoblar, soʻroq soʻzli savollar va do yoki be?"],
      blocks: [
        {
          t: "words",
          items: [
            ["short answer", "qisqa javob"],
            ["question word", "soʻroq soʻzi"],
            ["repeat", "takrorlamoq"],
            ["action verb", "ish-harakat feʼli"],
            ["noun", "ot"],
            ["adjective", "sifat"],
            ["place", "joy"],
          ],
        },
        {
          t: "p",
          en: "**Short answers.** When someone asks a **Do / Does** question, we answer with **do / does / don't / doesn't**. We don't repeat the main verb.",
          uz: "**Qisqa javoblar.** Kimdir **Do / Does** bilan savol bersa, **do / does / don't / doesn't** bilan javob beramiz. Asosiy feʼlni takrorlamaymiz.",
        },
        {
          t: "table",
          head: ["Question", "✅ Yes", "❌ No", "🇺🇿"],
          rows: [
            ["**Do** you like tea?", "Yes, I **do**.", "No, I **don't**.", "Choyni yoqtirasanmi? – Ha, yoqtiraman. / Yoʻq, yoqtirmayman."],
            ["**Does** Aziz play chess?", "Yes, he **does**.", "No, he **doesn't**.", "Aziz shaxmat oʻynaydimi? – Ha, oʻynaydi. / Yoʻq, oʻynamaydi."],
            ["**Do** your friends live here?", "Yes, they **do**.", "No, they **don't**.", "Doʻstlaring shu yerda yashashadimi? – Ha. / Yoʻq."],
            ["**Is** she your sister? *(be)*", "Yes, she **is**.", "No, she **isn't**.", "U opangmi? – Ha, opam. / Yoʻq."],
            ["**Are** you hungry? *(be)*", "Yes, I **am**.", "No, I**'m not**.", "Qorning ochmi? – Ha, ochman. / Yoʻq, och emasman."],
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "**Why** *Yes, I do* and not ~~Yes, I like~~? The question asks with **do**, so the short answer uses **do**. Always use the **same helper** as the question: *Does…? → he does / he doesn't*. *Are…? → I am / I'm not*.",
          uz: "**Nega** ~~Yes, I like~~ emas, *Yes, I do*? Savol **do** bilan berilgan, shuning uchun qisqa javob ham **do** bilan. Doim savoldagi **yordamchi feʼlni** ishlating: *Does…? → he does / he doesn't*. *Are…? → I am / I'm not*.",
        },
        {
          t: "p",
          en: "**Wh- questions** (*What do you…? Where does she…?*). The question word comes **first**. Then it's the same as a yes/no question: **do / does + subject + V1**.",
          uz: "**Soʻroq soʻzli savollar** (*What do you…? Where does she…?*). Soʻroq soʻzi **birinchi** keladi. Keyin hammasi oddiy savoldagidek: **do / does + ega + V1**.",
        },
        {
          t: "formula",
          title: ["Wh- question", "Soʻroq soʻzli savol"],
          rows: [
            { form: "?", formula: "Question word + **do / does** + subject + V1 + the rest?", example: "Where **does** she **live**?", uz: "U qayerda yashaydi?" },
          ],
        },
        {
          t: "table",
          head: ["Question word", "do / does", "Subject", "V1", "The rest", "🇺🇿"],
          rows: [
            ["**What**", "do", "you", "**eat**", "for breakfast?", "Nonushtaga nima yeysan?"],
            ["**Where**", "does", "Malika", "**live**?", "", "Malika qayerda yashaydi?"],
            ["**When**", "does", "the lesson", "**start**?", "", "Dars qachon boshlanadi?"],
            ["**What time**", "do", "you", "**get up**?", "", "Soat nechada turasan?"],
            ["**Why**", "does", "he", "**walk**", "to school?", "U nega maktabga piyoda boradi?"],
            ["**How**", "do", "you", "**go**", "to school?", "Maktabga qanday borasan?"],
            ["**How often**", "do", "they", "**play**", "football?", "Ular qanchalik tez-tez futbol oʻynashadi?"],
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "**Good to know: “Who lives here?”** When **who** is the subject (we ask *who does the action*), we don't use do / does. The verb gets **-s**: ***Who lives** in this house?* (not ~~Who does live~~) · ***Who wants** tea?*",
          uz: "**Bilib qoʻying:** agar **who** ishni *kim qilishini* soʻrasa (yaʼni ega boʻlsa), do / does ishlatilmaydi, feʼlga esa **-s** qoʻshiladi: *Who lives in this house?* = Bu uyda kim yashaydi? · *Who wants tea?* = Kim choy xohlaydi?",
        },
        {
          t: "p",
          en: "**do or be?** English has two kinds of sentences. Some have an **action verb** (*play, live, like, go*): they use **do / does** for negatives and questions. Others have **be** (*am / is / are*) with a noun, an adjective or a place: they **never** use do / does. You learned *be* in lesson 1.",
          uz: "**do yoki be?** Ingliz tilida ikki xil gap bor. Baʼzilarida **ish-harakat feʼli** bor (*play, live, like, go*): ular inkor va soʻroq uchun **do / does** ishlatadi. Boshqalarida esa ot, sifat yoki joy bilan **be** (*am / is / are*) keladi: ular **hech qachon** do / does ishlatmaydi. *be* ni 1-darsda oʻrgangansiz.",
        },
        {
          t: "table",
          caption: ["do or be?", "do yoki be?"],
          head: ["", "with **be** (am / is / are)", "with an action verb (do / does)", "🇺🇿"],
          rows: [
            ["➕", "She **is** a teacher.", "She **teaches** English.", "U oʻqituvchi. / U ingliz tilidan dars beradi."],
            ["➖", "She **isn't** a teacher.", "She **doesn't teach** English.", "U oʻqituvchi emas. / U ingliz tilidan dars bermaydi."],
            ["❓", "**Is** she a teacher?", "**Does** she **teach** English?", "U oʻqituvchimi? / U ingliz tilidan dars beradimi?"],
          ],
        },
        {
          t: "steps",
          title: ["How to choose: do or be?", "Qanday tanlash kerak: do yoki be?"],
          en: [
            "Look at the word after the subject.",
            "Is it **am / is / are**? Then don't add do. Just move *be* to the front, or add *not*: *Are you…? · I'm not…*",
            "Is it an action verb (*like, live, go, play*)? Then use **do / does**: *Do you like…? · I don't like…*",
            "Never both together: ~~Do you are…?~~ ~~I am not like…~~ ~~She is go…~~",
          ],
          uz: [
            "Egadan keyingi soʻzga qarang.",
            "U **am / is / are** mi? Unda do qoʻshmang. *be* ni gap boshiga chiqaring yoki *not* qoʻshing: *Are you…? · I'm not…*",
            "U ish-harakat feʼlimi (*like, live, go, play*)? Unda **do / does** ishlating: *Do you like…? · I don't like…*",
            "Hech qachon ikkalasi birga emas: ~~Do you are…?~~ ~~I am not like…~~ ~~She is go…~~",
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**The rule:** a sentence has **either** *be* **or** *do / does*, never both. ~~Do you are hungry?~~ → **Are** you hungry? · ~~I am play football.~~ → I **play** football.",
          uz: "**Qoida:** gapda **yo** *be*, **yo** *do / does* boʻladi, hech qachon ikkalasi birga emas. ~~Do you are hungry?~~ → **Are** you hungry? · ~~I am play football.~~ → I **play** football.",
        },
      ],
    },

    /* ───────────────────────── 5. Exceptions ───────────────────────── */
    {
      id: "exceptions",
      title: ["Exceptions: spelling and the sound of -s", "Istisnolar: -s ning yozilishi va talaffuzi"],
      blocks: [
        {
          t: "words",
          items: [
            ["spelling", "imlo, yozilish"],
            ["rule", "qoida"],
            ["vowel", "unli (a, e, i, o, u)"],
            ["consonant", "undosh"],
            ["sound", "tovush"],
            ["syllable", "boʻgʻin"],
            ["voiced", "jarangli"],
            ["voiceless", "jarangsiz"],
            ["learn by heart", "yod olmoq"],
          ],
        },
        {
          t: "p",
          en: "With **he / she / it**, most verbs just add **-s**. But some verbs change their spelling, and a few are special. Here are all the rules.",
          uz: "**he / she / it** bilan koʻp feʼllarga shunchaki **-s** qoʻshiladi. Lekin baʼzi feʼllarning yozilishi oʻzgaradi, bir nechtasi esa alohida. Mana barcha qoidalar.",
        },
        {
          t: "table",
          caption: ["Spelling: -s, -es or -ies? (4 rules)", "Yozilishi: -s, -es yoki -ies? (4 qoida)"],
          head: ["Rule", "Examples", "🇺🇿 Qoida"],
          rows: [
            ["**1. Most verbs:** add **-s**", "work → work**s** · read → read**s** · live → live**s**", "Koʻp feʼllarga shunchaki **-s** qoʻshiladi."],
            ["**2. Ends in -s, -ss, -sh, -ch, -x, -o:** add **-es**", "miss → miss**es** · wash → wash**es** · watch → watch**es** · fix → fix**es** · go → go**es** · do → do**es**", "Feʼl **-s, -ss, -sh, -ch, -x, -o** bilan tugasa, **-es** qoʻshiladi."],
            ["**3. Consonant + y:** y → **ies**", "study → stud**ies** · try → tr**ies** · fly → fl**ies** · cry → cr**ies**", "Undosh + **y** boʻlsa, y → **ies**."],
            ["**4. Vowel + y:** just **-s**", "play → play**s** · buy → buy**s** · enjoy → enjoy**s** · say → say**s**", "Unli + **y** boʻlsa, y oʻzgarmaydi, faqat **-s** qoʻshiladi."],
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "**Why -es?** Try to say ~~watchs~~ or ~~washs~~. It's very hard! The extra **e** gives us a small extra sound, so we can say it easily: *watch-iz, wash-iz*.",
          uz: "**Nega -es?** ~~watchs~~ yoki ~~washs~~ deb aytib koʻring. Juda qiyin! Qoʻshimcha **e** kichkina qoʻshimcha tovush beradi, shunda oson aytiladi: *watch-iz, wash-iz*.",
        },
        {
          t: "table",
          caption: ["Special verbs: learn them by heart", "Alohida feʼllar: yod oling"],
          head: ["V1", "he / she / it", "Say it", "🇺🇿"],
          rows: [
            ["have", "**has**", "/hæz/ “haz”", "ega boʻlmoq, …i bor boʻlmoq"],
            ["do", "**does**", "/dʌz/ “daz” (not “duz”)", "qilmoq"],
            ["go", "**goes**", "/ɡəʊz/ “gouz”", "bormoq"],
            ["say", "**says**", "/sez/ “sez” (not “seyz”)", "aytmoq"],
            ["be", "**is**", "(lesson 1)", "boʻlmoq"],
          ],
        },
        {
          t: "p",
          en: "**have → has.** This is the only verb that really changes: not ~~haves~~. But **only in the positive**! In negatives and questions, *does* takes the -s, so we go back to **have**: *She **has** a cat. → She **doesn't have** a cat. → **Does** she **have** a cat?* (not ~~doesn't has~~, not ~~Does she has~~)",
          uz: "**have → has.** Haqiqatan oʻzgaradigan yagona feʼl shu: ~~haves~~ emas. Lekin **faqat darak gapda**! Inkor va soʻroqda -s ni *does* oladi, shuning uchun yana **have** ga qaytamiz: *She has a cat. → She doesn't have a cat. → Does she have a cat?* (~~doesn't has~~ ham, ~~Does she has~~ ham emas.)",
        },
        {
          t: "example",
          en: "My brother **has** a new phone.",
          uz: "Akamning yangi telefoni bor.",
          why: [
            "*My brother* = *he*, and *have* → **has**.",
            "*My brother* (akam) = *he*, *have* esa → **has**.",
          ],
        },
        {
          t: "example",
          en: "Dilnoza **doesn't have** a brother.",
          uz: "Dilnozaning aka-ukasi yoʻq.",
          why: [
            "*doesn't* already has the -s, so the verb is **have**, not ~~has~~.",
            "-s *doesn't* da bor, shuning uchun feʼl ~~has~~ emas, **have**.",
          ],
        },
        {
          t: "example",
          en: "Javohir **does** his homework after dinner.",
          uz: "Javohir uy vazifasini kechki ovqatdan keyin qiladi.",
          why: [
            "Here *do* is the **main verb** (qilmoq), so with *he* it gets **-es**: **does**. Say it “daz”.",
            "Bu yerda *do* – **asosiy feʼl** (qilmoq), shuning uchun *he* bilan **-es** oladi: **does**. “daz” deb oʻqiladi.",
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "**do two times?** *do* can be a helper **and** a main verb in the same sentence: ***Does** he **do** his homework?* · *I **don't do** sport.* This is correct! The first one is the helper, the second one means *qilmoq*.",
          uz: "**do ikki marta?** *do* bir gapning oʻzida ham yordamchi, ham asosiy feʼl boʻlishi mumkin: *Does he do his homework?* · *I don't do sport.* Bu toʻgʻri! Birinchisi – yordamchi feʼl, ikkinchisi – “qilmoq” degani.",
        },
        {
          t: "table",
          caption: ["How to say -s (3 sounds)", "-s qanday talaffuz qilinadi (3 xil tovush)"],
          head: ["Sound", "When", "Examples"],
          rows: [
            ["**/s/**", "after voiceless sounds: p, t, k, f", "stop**s** · eat**s** · work**s** · like**s**"],
            ["**/z/**", "after voiced sounds and vowels: b, d, g, l, m, n, v, r, vowels", "play**s** · live**s** · read**s** · clean**s** · go**es**"],
            ["**/ɪz/**", "after hissing sounds: s, z, sh, ch, x, ge", "watch**es** · wash**es** · miss**es** · fix**es** · use**s** · change**s**"],
          ],
        },
        {
          t: "p",
          en: "**-s is NOT always said “s”.** It has three sounds. Only after hissing sounds (s, z, sh, ch, x, ge) does it make an **extra syllable**: *watch-es* has two syllables, but *plays* has only one.",
          uz: "**-s har doim “s” deb oʻqilmaydi.** Uning uch xil talaffuzi bor: **/s/** – jarangsiz tovushlardan keyin (p, t, k, f): works = “works”. **/z/** – jarangli tovushlar va unlilardan keyin: plays = “pleyz”, lives = “livz”. **/ɪz/** – shivirlovchi tovushlardan keyin (s, z, sh, ch, x, ge). Faqat shu holda qoʻshimcha boʻgʻin paydo boʻladi: watches = “wotch-iz” (ikki boʻgʻin), lekin plays – bitta boʻgʻin.",
        },
        {
          t: "table",
          caption: ["Exceptions: short list", "Istisnolar: qisqa roʻyxat"],
          head: ["#", "Exception", "Example", "🇺🇿"],
          rows: [
            ["1", "Spelling: **-es**, **-ies**", "watches, goes, studies", "Yozilishdagi oʻzgarishlar: -es, -ies"],
            ["2", "**have → has** (positive only)", "She has… / She doesn't have…", "have → has (faqat darak gapda)"],
            ["3", "**be** uses am / is / are, never do", "Are you…? (not ~~Do you are…?~~)", "be – am / is / are, do bilan ishlatilmaydi"],
            ["4", "**Who** as the subject: no do / does", "Who lives here?", "Ega boʻlgan who: do / does ishlatilmaydi"],
          ],
        },
      ],
    },

    /* ───────────────────────── 6. When we use it ───────────────────────── */
    {
      id: "use",
      title: ["When we use it", "Qachon ishlatiladi"],
      blocks: [
        {
          t: "words",
          items: [
            ["habit", "odat"],
            ["routine", "kun tartibi"],
            ["permanent", "doimiy"],
            ["timetable", "jadval"],
            ["feelings", "his-tuygʻular"],
            ["nature", "tabiat"],
          ],
        },
        {
          t: "p",
          en: "**1. Habits and routines:** things we do again and again.",
          uz: "**1. Odatlar va kun tartibi:** qayta-qayta qiladigan ishlarimiz.",
        },
        {
          t: "example",
          en: "I **brush** my teeth twice a day.",
          uz: "Kuniga ikki marta tishimni yuvaman.",
          why: [
            "*twice a day* = again and again. It's a habit.",
            "*twice a day* (kuniga ikki marta) – qayta-qayta. Bu odat.",
          ],
        },
        {
          t: "example",
          en: "Aziz **walks** to school every morning.",
          uz: "Aziz har kuni ertalab maktabga piyoda boradi.",
          why: [
            "*every morning* shows a routine. *Aziz* = he → **walks**.",
            "*every morning* (har kuni ertalab) kun tartibini koʻrsatadi. *Aziz* = he → **walks**.",
          ],
        },
        {
          t: "p",
          en: "**2. Facts that are always true:** about nature, the world, science.",
          uz: "**2. Doim rost boʻlgan faktlar:** tabiat, dunyo va fan haqida.",
        },
        {
          t: "example",
          en: "The sun **rises** in the east.",
          uz: "Quyosh sharqdan chiqadi.",
          why: [
            "This is true every day, everywhere. It never changes. *The sun* = it → **rises**.",
            "Bu har kuni, hamma joyda rost, hech qachon oʻzgarmaydi. *The sun* (quyosh) = it → **rises**.",
          ],
        },
        {
          t: "example",
          en: "Cows **eat** grass.",
          uz: "Sigirlar oʻt yeydi.",
          why: [
            "A fact about animals. *Cows* = they → no -s: **eat**.",
            "Hayvonlar haqidagi fakt. *Cows* (sigirlar) = they → -s yoʻq: **eat**.",
          ],
        },
        {
          t: "p",
          en: "**3. Things that are true for a long time:** where we live, work or study.",
          uz: "**3. Uzoq vaqt rost boʻladigan narsalar:** qayerda yashashimiz, ishlashimiz yoki oʻqishimiz.",
        },
        {
          t: "example",
          en: "My uncle **lives** in Andijan. He **works** at a bank.",
          uz: "Amakim Andijonda yashaydi. U bankda ishlaydi.",
          why: [
            "Not only today: this is his life, for a long time.",
            "Faqat bugun emas: bu uning hayoti, uzoq vaqtdan beri shunday.",
          ],
        },
        {
          t: "p",
          en: "**4. Likes, feelings, and what we think or know:** *like, love, hate, want, need, know, think, understand*.",
          uz: "**4. Yoqtirish, his-tuygʻular, fikr va bilim:** *like, love, hate, want, need, know, think, understand*.",
        },
        {
          t: "example",
          en: "Dilnoza **loves** cats, but she **doesn't like** dogs.",
          uz: "Dilnoza mushuklarni yaxshi koʻradi, lekin itlarni yoqtirmaydi.",
          why: [
            "Feelings like *love* and *like* are usually in the present simple.",
            "*love*, *like* kabi his-tuygʻu feʼllari odatda Present Simple da boʻladi.",
          ],
        },
        {
          t: "example",
          en: "I **know** the answer.",
          uz: "Men javobni bilaman.",
          why: [
            "*know* is about the mind, not an action. Verbs like this almost always use the present simple, even when we mean *now*.",
            "*know* (bilmoq) – harakat emas, aql bilan bogʻliq. Bunday feʼllar *hozir* haqida gapirganda ham deyarli doim Present Simple da boʻladi.",
          ],
        },
        {
          t: "p",
          en: "**5. Timetables:** buses, trains, lessons, films.",
          uz: "**5. Jadvallar:** avtobus, poyezd, darslar, filmlar vaqti.",
        },
        {
          t: "example",
          en: "The train to Bukhara **leaves** at 8:15.",
          uz: "Buxoroga poyezd 8:15 da joʻnaydi.",
          why: [
            "It's on the timetable. It happens like this every day.",
            "Bu jadvalda yozilgan. Har kuni shunday boʻladi.",
          ],
        },
        {
          t: "note",
          tone: "warn",
          en: "**Not for “right now”.** *I play football* means I play it often (a habit), not at this moment. For things happening **right now** (*Men hozir futbol oʻynayapman*), English uses another tense. You will learn it in lesson 3.",
          uz: "**“Ayni hozir” uchun emas.** *I play football* – men futbolni tez-tez oʻynayman (odat) degani, aynan shu daqiqada degani emas. **Ayni paytda** boʻlayotgan ish uchun (*Men hozir futbol oʻynayapman*) ingliz tilida boshqa zamon ishlatiladi. Uni 3-darsda oʻrganasiz.",
        },
      ],
    },

    /* ───────────────────────── 7. Signal words ───────────────────────── */
    {
      id: "signals",
      title: ["Signal words and adverbs of frequency", "Belgi soʻzlar va takroriylik ravishlari"],
      blocks: [
        {
          t: "words",
          items: [
            ["signal word", "belgi soʻz"],
            ["adverb of frequency", "takroriylik ravishi"],
            ["how often", "qanchalik tez-tez"],
            ["once", "bir marta"],
            ["twice", "ikki marta"],
            ["main verb", "asosiy feʼl"],
            ["between", "oʻrtasida"],
          ],
        },
        {
          t: "p",
          en: "**Adverbs of frequency** answer the question **How often?** They are the best friends of the present simple.",
          uz: "**Takroriylik ravishlari** (adverbs of frequency) **How often?** (Qanchalik tez-tez?) savoliga javob beradi. Ular Present Simple ning eng yaqin doʻstlari.",
        },
        {
          t: "table",
          caption: ["How often? From 100% to 0%", "Qanchalik tez-tez? 100% dan 0% gacha"],
          head: ["Word", "%", "Example", "🇺🇿"],
          rows: [
            ["**always**", "100%", "I **always** have breakfast.", "doim, har doim"],
            ["**usually**", "90%", "She **usually** walks to school.", "odatda"],
            ["**often**", "70%", "We **often** play chess.", "tez-tez, koʻpincha"],
            ["**sometimes**", "50%", "He **sometimes** cooks dinner.", "baʼzan"],
            ["**rarely**", "10%", "They **rarely** watch TV.", "kamdan-kam"],
            ["**never**", "0%", "Malika **never** drinks coffee.", "hech qachon"],
          ],
        },
        {
          t: "p",
          en: "**Where do they go?** Remember three places:",
          uz: "**Ular gapda qayerda turadi?** Uchta joyni eslab qoling:",
        },
        {
          t: "table",
          head: ["Rule", "Example", "🇺🇿"],
          rows: [
            ["**1. Before** the main verb", "I **often** play football. · She **usually** gets up at seven.", "Asosiy feʼldan **oldin**"],
            ["**2. After** am / is / are", "He **is always** late. · We **are never** bored.", "am / is / are dan **keyin**"],
            ["**3.** In negatives and questions: **between** the subject and the verb", "I **don't often** watch TV. · **Do** you **usually** walk?", "Inkor va soʻroqda: ega va feʼlning **oʻrtasida**"],
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**never is already negative.** Don't use it with don't / doesn't: ~~I don't never eat meat.~~ → I **never** eat meat. And the verb still gets -s: *She **never** eats meat.*",
          uz: "**never ning oʻzi inkor.** Uni don't / doesn't bilan ishlatmang: ~~I don't never eat meat.~~ → I never eat meat. Feʼl esa baribir -s oladi: *She never eats meat.* (Oʻzbekchada “hech qachon yemayman” deymiz – ikkita inkor. Inglizchada esa bittasi yetarli.)",
        },
        {
          t: "note",
          tone: "tip",
          en: "**sometimes** can also go at the start: ***Sometimes** I walk to school.*",
          uz: "**sometimes** gap boshida ham kelishi mumkin: *Sometimes I walk to school.*",
        },
        {
          t: "table",
          caption: ["Time expressions: they go at the end (or at the start)", "Vaqt iboralari: gap oxirida (yoki boshida) keladi"],
          head: ["Expression", "Example", "🇺🇿"],
          rows: [
            ["**every** day / morning / week / summer", "I read **every evening**.", "har kuni / har kuni ertalab / har hafta / har yozda"],
            ["**on** Mondays / **at** the weekend", "We play football **on Sundays**.", "dushanba kunlari / dam olish kunlari"],
            ["**in** the morning / afternoon / evening", "She studies **in the evening**.", "ertalab / tushdan keyin / kechqurun"],
            ["**once / twice / three times** a day / week", "I visit my grandma **twice a week**.", "kuniga / haftasiga bir / ikki / uch marta"],
          ],
        },
        {
          t: "p",
          en: "**Ask with How often:** ***How often** do you play football?* — *Twice a week.* / *Every day.* / *Sometimes.*",
          uz: "**How often bilan soʻrang:** *How often do you play football?* (Qanchalik tez-tez futbol oʻynaysan?) – *Twice a week.* (Haftasiga ikki marta.) / *Every day.* (Har kuni.) / *Sometimes.* (Baʼzan.)",
        },
        {
          t: "note",
          tone: "warn",
          en: "**Watch out:** ~~every days~~ → **every day** (no -s after *every*). ~~I every day go to school~~ → I go to school **every day** (long time words go at the end, not before the verb). ~~in Monday~~ → **on** Monday(s).",
          uz: "**Ehtiyot boʻling:** ~~every days~~ → **every day** (*every* dan keyin -s yoʻq). ~~I every day go to school~~ → I go to school every day (uzun vaqt iboralari feʼldan oldin emas, gap oxirida keladi). ~~in Monday~~ → **on** Monday(s).",
        },
      ],
    },

    /* ───────────────────────── 8. English vs Uzbek ───────────────────────── */
    {
      id: "uzbek",
      title: ["English vs Uzbek", "Ingliz tili va oʻzbek tili"],
      blocks: [
        {
          t: "words",
          items: [
            ["ending", "qoʻshimcha"],
            ["person", "shaxs"],
            ["word order", "soʻz tartibi"],
            ["separate word", "alohida soʻz"],
            ["drop", "tushirib qoldirmoq"],
            ["translate", "tarjima qilmoq"],
          ],
        },
        {
          t: "table",
          caption: ["Uzbek changes the ending for every person. English has only two forms.", "Oʻzbek tilida qoʻshimcha har bir shaxs uchun oʻzgaradi. Ingliz tilida esa faqat ikki shakl bor."],
          head: ["Person", "Uzbek", "English"],
          rows: [
            ["men", "bor**aman**", "I **go**"],
            ["sen", "bor**asan**", "you **go**"],
            ["u", "bor**adi**", "he / she **goes**"],
            ["biz", "bor**amiz**", "we **go**"],
            ["siz", "bor**asiz**", "you **go**"],
            ["ular", "bor**adi** / bor**ishadi**", "they **go**"],
          ],
        },
        {
          t: "p",
          en: "In Uzbek, the ending shows who does it: **-man, -san, -di, -miz, -siz**. In English, the verb has only **two** forms: **go** and **goes**. The **subject** shows who does it.",
          uz: "Oʻzbek tilida ishni kim qilishini qoʻshimcha koʻrsatadi: **-man, -san, -di, -miz, -siz**. Ingliz tilida feʼlning faqat **ikki** shakli bor: **go** va **goes**. Ishni kim qilishini **ega** koʻrsatadi.",
        },
        {
          t: "note",
          tone: "warn",
          en: "**So the subject can't be dropped in English.** In Uzbek, *Maktabga boraman* is a full sentence: the ending **-man** means “I”. In English, ~~Go to school every day.~~ is wrong. You need **I go to school every day.**",
          uz: "**Shuning uchun inglizchada egani tushirib qoldirib boʻlmaydi.** Oʻzbekchada *Maktabga boraman* – toʻliq gap, **-man** qoʻshimchasi “men” degani. Inglizchada ~~Go to school every day.~~ xato, **I go to school every day.** deyish kerak.",
        },
        {
          t: "p",
          en: "**-man is not *am*.** In Uzbek, *oʻquvchi**man*** (I am a student) and *bor**aman*** (I go) end the same way. So many students think *-man* = *am* and write ~~I am go~~. But **am / is / are** is only for *be* sentences (with a noun, an adjective or a place). With an action verb, there is **no am**:",
          uz: "**-man – bu *am* emas.** Oʻzbekchada *oʻquvchiman* (I am a student) va *boraman* (I go) bir xil tugaydi. Shuning uchun koʻp oʻquvchilar *-man* = *am* deb oʻylab, ~~I am go~~ deb yozadi. Lekin **am / is / are** faqat *be* li gaplar uchun (ot, sifat yoki joy bilan). Ish-harakat feʼli bilan **am boʻlmaydi**:",
        },
        {
          t: "table",
          head: ["Uzbek", "English", "Why"],
          rows: [
            ["Oʻquvchi**man**.", "I **am** a student.", "a noun → *am*"],
            ["Uyda**man**.", "I **am** at home.", "a place → *am*"],
            ["Maktabga bor**aman**.", "I **go** to school. (not ~~I am go~~)", "an action → no *am*"],
          ],
        },
        {
          t: "p",
          en: "**The negative.** In Uzbek, **-ma** goes **inside** the verb: *bor**may**man*. In English, the negative is a **separate word**, **don't / doesn't**, and it comes **before** the verb: *I **don't** go. She **doesn't** go.*",
          uz: "**Inkor.** Oʻzbekchada **-ma** feʼlning **ichiga** qoʻshiladi: *bormayman*. Inglizchada inkor – **alohida soʻz** (**don't / doesn't**), u feʼldan **oldin** keladi: *I don't go. She doesn't go.*",
        },
        {
          t: "p",
          en: "**The question.** In Uzbek, we just add **-mi** at the end: *Bor**asanmi**?* The word order doesn't change. In English, we add **Do / Does** at the **front**: ***Do** you go?* With a question word, the question word comes first: *U qayerda yashaydi?* = ***Where does** she live?* ~~You like plov?~~ without *do* is not a correct question.",
          uz: "**Soʻroq.** Oʻzbekchada oxiriga **-mi** qoʻshamiz: *Borasanmi?* Soʻz tartibi oʻzgarmaydi. Inglizchada gap **boshiga** **Do / Does** qoʻshiladi: *Do you go?* Soʻroq soʻzi boʻlsa, u eng boshida turadi: *U qayerda yashaydi?* = *Where does she live?* *do* siz ~~You like plov?~~ – toʻgʻri savol emas.",
        },
        {
          t: "p",
          en: "**“…im bor” = I have.** Uzbek says *Akam **bor***. English uses the verb **have / has**: *I **have** a brother.* And *…im yoʻq* = *I **don't have**…*",
          uz: "**“…im bor” = I have.** Oʻzbekchada *Akam bor* deymiz. Inglizchada **have / has** feʼli ishlatiladi: *I have a brother.* *…im yoʻq* esa *I don't have…* boʻladi.",
        },
        {
          t: "table",
          head: ["Uzbek", "English"],
          rows: [
            ["Akam **bor**.", "I **have** a brother."],
            ["Uning mushugi **bor**.", "She **has** a cat."],
            ["Velosipedim **yoʻq**.", "I **don't have** a bike."],
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "**boraman or borayapman?** Uzbek *boraman* (I usually go) = the present simple. Uzbek *borayapman* (right now) is a different English tense: lesson 3. So when you translate a verb like *bor**a**man* or *oʻqi**y**man*, think present simple.",
          uz: "**boraman yoki borayapman?** Oʻzbekcha *boraman* (odatda boraman) = Present Simple. *borayapman* (ayni hozir) esa boshqa inglizcha zamon: 3-dars. Shuning uchun *boraman*, *oʻqiyman* kabi feʼllarni tarjima qilganda Present Simple ni oʻylang.",
        },
        {
          t: "table",
          caption: ["Mistakes this causes", "Bu farqlar keltirib chiqaradigan xatolar"],
          head: ["Uzbek habit", "Mistake", "✅ Right"],
          rows: [
            ["Every person has its own ending, so the English -s feels unimportant", "~~He go to school.~~", "He **goes** to school."],
            ["The subject can be dropped (bor**aman**)", "~~Go to school every day.~~", "**I** go to school every day."],
            ["*-man* sounds like *am*", "~~I am go to school.~~", "I **go** to school."],
            ["Questions are only *-mi*, no extra word", "~~You like plov?~~ · ~~Where she lives?~~", "**Do** you like plov? · **Where does** she live?"],
            ["The negative is inside the verb (*-ma*)", "~~I not like fish.~~", "I **don't** like fish."],
            ["Two negatives are normal (*hech qachon … -ma-*)", "~~I don't never eat fish.~~", "I **never** eat fish."],
            ["*…im bor*", "~~My brother is.~~", "I **have** a brother."],
          ],
        },
        {
          t: "p",
          en: "Uzbek students usually know the rule, but the Uzbek habit is strong. When you write, check three things: **the subject is there**, **-s with he / she / it**, and **do / does in questions and negatives**.",
          uz: "Oʻzbek oʻquvchilari odatda qoidani biladi, lekin oʻzbekcha odat kuchli. Yozayotganda uchta narsani tekshiring: **ega bormi**, **he / she / it bilan -s bormi**, **soʻroq va inkorda do / does bormi**.",
        },
      ],
    },

    /* ───────────────────────── 9. Common mistakes ───────────────────────── */
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Koʻp uchraydigan xatolar va ular nega xato"],
      blocks: [
        {
          t: "mistake",
          wrong: "He **go** to school every day.",
          right: "He **goes** to school every day.",
          why: ["he / she / it → the verb gets -s / -es. *go* → **goes**.", "he / she / it → feʼlga -s / -es qoʻshiladi. *go* → **goes**."],
        },
        {
          t: "mistake",
          wrong: "She doesn't **likes** fish.",
          right: "She doesn't **like** fish.",
          why: ["Only ONE word carries the -s. *doesn't* has it, so the verb is V1.", "-s ni faqat BITTA soʻz oladi. U *doesn't* da bor, shuning uchun feʼl 1-shaklda."],
        },
        {
          t: "mistake",
          wrong: "Does he **plays** football?",
          right: "Does he **play** football?",
          why: ["*Does* already has the -s. After *Does*, always V1.", "-s *Does* da bor. *Does* dan keyin doim 1-shakl."],
        },
        {
          t: "mistake",
          wrong: "**You like** plov?",
          right: "**Do you like** plov?",
          why: ["A question needs **Do / Does** before the subject.", "Soʻroq gapda egadan oldin **Do / Does** kerak."],
        },
        {
          t: "mistake",
          wrong: "I **am go** to school by bus.",
          right: "I **go** to school by bus.",
          why: ["Don't put am / is / are before an action verb. *-man* is not *am*.", "Ish-harakat feʼli oldidan am / is / are qoʻymang. *-man* – bu *am* emas."],
        },
        {
          t: "mistake",
          wrong: "**Do you are** hungry?",
          right: "**Are you** hungry?",
          why: ["*be* never uses do. *Are* moves to the front by itself.", "*be* hech qachon do bilan ishlatilmaydi. *Are* oʻzi gap boshiga chiqadi."],
        },
        {
          t: "mistake",
          wrong: "My parents **doesn't** speak English.",
          right: "My parents **don't** speak English.",
          why: ["*My parents* = they → **don't**. *doesn't* is only for he / she / it.", "*My parents* (ota-onam) = they → **don't**. *doesn't* faqat he / she / it uchun."],
        },
        {
          t: "mistake",
          wrong: "Where **your sister lives**?",
          right: "Where **does** your sister **live**?",
          why: ["Question word + **does** + subject + V1.", "Soʻroq soʻzi + **does** + ega + 1-shakl."],
        },
        {
          t: "mistake",
          wrong: "He **haves** a bike.",
          right: "He **has** a bike.",
          why: ["*have* → **has** with he / she / it.", "he / she / it bilan *have* → **has**."],
        },
        {
          t: "mistake",
          wrong: "She **studys** every evening.",
          right: "She **studies** every evening.",
          why: ["consonant + y → **ies**.", "undosh + y → **ies**."],
        },
        {
          t: "mistake",
          wrong: "He **watchs** TV every evening.",
          right: "He **watches** TV every evening.",
          why: ["-ch → add **-es**.", "-ch bilan tugasa → **-es** qoʻshiladi."],
        },
        {
          t: "mistake",
          wrong: "I **don't never** drink coffee.",
          right: "I **never** drink coffee.",
          why: ["*never* is already negative. One negative word is enough.", "*never* ning oʻzi inkor. Bitta inkor soʻz yetarli."],
        },
        {
          t: "mistake",
          wrong: "She **always is** late.",
          right: "She **is always** late.",
          why: ["With *be*, the adverb goes **after** it.", "*be* bilan ravish undan **keyin** keladi."],
        },
      ],
    },

    /* ───────────────────────── 10. Summary ───────────────────────── */
    {
      id: "summary",
      title: ["Summary: cheat sheet", "Xulosa: qisqa eslatma"],
      blocks: [
        {
          t: "table",
          head: ["", "I / you / we / they", "he / she / it", "be"],
          rows: [
            ["➕", "I **work**.", "She **works**.", "I **am** · he **is** · they **are**"],
            ["➖", "I **don't work**.", "She **doesn't work**.", "I**'m not** · he **isn't** · they **aren't**"],
            ["❓", "**Do** you **work**?", "**Does** she **work**?", "**Am** I…? · **Is** he…? · **Are** they…?"],
            ["Short answer", "Yes, I **do**. / No, I **don't**.", "Yes, she **does**. / No, she **doesn't**.", "Yes, I **am**. / No, he **isn't**."],
            ["Wh-", "**Where do** you **live**?", "**Where does** she **live**?", "**Where is** he?"],
          ],
        },
        {
          t: "steps",
          title: ["6 golden rules", "6 ta oltin qoida"],
          en: [
            "he / she / it → verb + **-s**: *she works, he goes, it has*.",
            "Only ONE word carries the -s: *works*, or *does / doesn't* + V1. Never both.",
            "*don't / doesn't* stands after the subject. *Do / Does* stands before the subject.",
            "*am / is / are* → no do. ~~Do you are…?~~ ~~I am go.~~",
            "Spelling: watch**es**, go**es**, stud**ies**, play**s**, **has**.",
            "*always, usually, often, sometimes, never* → before the main verb, but after *am / is / are*.",
          ],
          uz: [
            "he / she / it → feʼl + **-s**: *she works, he goes, it has*.",
            "-s ni faqat BITTA soʻz oladi: *works* yoki *does / doesn't* + V1. Hech qachon ikkalasi birga emas.",
            "*don't / doesn't* egadan keyin turadi. *Do / Does* egadan oldin turadi.",
            "*am / is / are* boʻlsa → do kerak emas. ~~Do you are…?~~ ~~I am go.~~",
            "Yozilishi: watches, goes, studies, plays, has.",
            "*always, usually, often, sometimes, never* → asosiy feʼldan oldin, lekin *am / is / are* dan keyin.",
          ],
        },
        {
          t: "p",
          en: "**Signal words:** always · usually · often · sometimes · rarely · never · every day · on Mondays · once a week",
          uz: "**Belgi soʻzlar:** doim · odatda · tez-tez · baʼzan · kamdan-kam · hech qachon · har kuni · dushanba kunlari · haftasiga bir marta",
        },
      ],
    },
  ],

  /* ═════════════════════════ Practice: 48 questions ═════════════════════════ */
  exercises: [
    /* ── Exercise 1 ── */
    {
      id: "ps2-e1",
      title: ["Add -s, -es or -ies", "-s, -es yoki -ies qoʻshing"],
      instr: ["Write the right form of the verb in brackets.", "Qavs ichidagi feʼlning toʻgʻri shaklini yozing."],
      questions: [
        {
          id: "ps2-e1-q1",
          kind: "type",
          prompt: "My dad ___ (watch) the news every evening.",
          accepted: ["watches"],
          hint: ["*watch* ends in -ch. What do we add after -ch?", "*watch* -ch bilan tugaydi. -ch dan keyin nima qoʻshiladi?"],
          why: ["*My dad* = he. *watch* ends in **-ch**, so add **-es**: watch**es**.", "*My dad* (dadam) = he. *watch* **-ch** bilan tugaydi, shuning uchun **-es** qoʻshiladi: watches."],
          tr: "Dadam har kuni kechqurun yangiliklarni koʻradi.",
        },
        {
          id: "ps2-e1-q2",
          kind: "type",
          prompt: "Dilnoza ___ (study) English after school.",
          accepted: ["studies"],
          hint: ["Look at the letter before *y*. Is it a vowel or a consonant?", "*y* dan oldingi harfga qarang. U unlimi yoki undoshmi?"],
          why: ["consonant (*d*) + *y* → **ies**: stud**ies**.", "undosh (*d*) + *y* → **ies**: studies."],
          tr: "Dilnoza darsdan keyin ingliz tilini oʻrganadi.",
        },
        {
          id: "ps2-e1-q3",
          kind: "type",
          prompt: "Aziz ___ (play) the dutar very well.",
          accepted: ["plays"],
          hint: ["Look at the letter before *y*. Is it a vowel or a consonant?", "*y* dan oldingi harfga qarang. U unlimi yoki undoshmi?"],
          why: ["vowel (*a*) + *y* → the *y* stays, just add **-s**: play**s**. (Not ~~plaies~~.)", "unli (*a*) + *y* → *y* oʻzgarmaydi, faqat **-s** qoʻshiladi: plays. (~~plaies~~ emas.)"],
          tr: "Aziz dutorni juda yaxshi chaladi.",
        },
        {
          id: "ps2-e1-q4",
          kind: "type",
          prompt: "My sister ___ (have) long hair.",
          accepted: ["has"],
          hint: ["*have* is a special verb with he / she / it. It doesn't just add -s.", "*have* – he / she / it bilan alohida feʼl. Unga shunchaki -s qoʻshilmaydi."],
          why: ["*have* → **has** with he / she / it. ~~haves~~ is not a word.", "he / she / it bilan *have* → **has**. ~~haves~~ degan soʻz yoʻq."],
          tr: "Opamning sochi uzun.",
        },
        {
          id: "ps2-e1-q5",
          kind: "type",
          prompt: "The bus ___ (go) to the city centre.",
          accepted: ["goes"],
          hint: ["*go* ends in -o. Look at rule 2 in the spelling table.", "*go* -o bilan tugaydi. Imlo jadvalidagi 2-qoidaga qarang."],
          why: ["*The bus* = it. *go* ends in **-o**, so add **-es**: go**es**.", "*The bus* (avtobus) = it. *go* **-o** bilan tugaydi, shuning uchun **-es**: goes."],
          tr: "Avtobus shahar markaziga boradi.",
        },
        {
          id: "ps2-e1-q6",
          kind: "type",
          prompt: "My friends ___ (live) near the school.",
          accepted: ["live"],
          hint: ["Who is the subject? Can you say *he* or *she* instead of it?", "Ega kim? Uni *he* yoki *she* bilan almashtirsa boʻladimi?"],
          why: ["*My friends* = they (more than one), so **no -s**: live.", "*My friends* (doʻstlarim) = they (bittadan koʻp), shuning uchun **-s yoʻq**: live."],
          tr: "Doʻstlarim maktab yaqinida yashashadi.",
        },
      ],
    },

    /* ── Exercise 2 ── */
    {
      id: "ps2-e2",
      title: ["Choose the right form", "Toʻgʻri shaklni tanlang"],
      instr: ["Choose the right answer.", "Toʻgʻri javobni tanlang."],
      questions: [
        {
          id: "ps2-e2-q1",
          kind: "choose",
          prompt: "Malika ___ to school by bus.",
          options: ["goes", "go", "is go"],
          accepted: ["goes"],
          hint: ["Is Malika *he*, *she* or *they*? And can *is* stand before an action verb?", "Malika – he, she yoki they? *is* ish-harakat feʼlidan oldin tura oladimi?"],
          why: ["Malika = she → **goes**. ~~is go~~ is wrong: no *is* before an action verb.", "Malika = she → **goes**. ~~is go~~ xato: ish-harakat feʼlidan oldin *is* qoʻyilmaydi."],
          tr: "Malika maktabga avtobusda boradi.",
        },
        {
          id: "ps2-e2-q2",
          kind: "choose",
          prompt: "My parents ___ coffee.",
          options: ["don't drink", "doesn't drink", "not drink"],
          accepted: ["don't drink"],
          hint: ["*My parents*: is it one person, or more than one?", "*My parents* – bitta odammi yoki bittadan koʻpmi?"],
          why: ["*My parents* = they → **don't**. *doesn't* is only for he / she / it. ~~not drink~~ has no helper.", "*My parents* (ota-onam) = they → **don't**. *doesn't* faqat he / she / it uchun. ~~not drink~~ da yordamchi feʼl yoʻq."],
          tr: "Ota-onam qahva ichishmaydi.",
        },
        {
          id: "ps2-e2-q3",
          kind: "choose",
          prompt: "___ your brother speak English?",
          options: ["Does", "Do", "Is"],
          accepted: ["Does"],
          hint: ["*speak* is an action verb, so we need do or does. Is *your brother* he or they?", "*speak* – ish-harakat feʼli, demak do yoki does kerak. *your brother* – he mi yoki they mi?"],
          why: ["*your brother* = he → **Does**. Not *Is*: *speak* is an action verb.", "*your brother* (akang) = he → **Does**. *Is* emas: *speak* – ish-harakat feʼli."],
          tr: "Akang inglizcha gapiradimi?",
        },
        {
          id: "ps2-e2-q4",
          kind: "choose",
          prompt: "Javohir doesn't ___ milk.",
          options: ["like", "likes", "to like"],
          accepted: ["like"],
          hint: ["Which word in this sentence already has the -s?", "Bu gapda qaysi soʻz -s ni allaqachon olgan?"],
          why: ["After **doesn't**, the verb is V1: **like**. *doesn't* already carries the -s.", "**doesn't** dan keyin feʼl 1-shaklda: **like**. -s *doesn't* da allaqachon bor."],
          tr: "Javohir sutni yoqtirmaydi.",
        },
        {
          id: "ps2-e2-q5",
          kind: "choose",
          prompt: "___ you hungry?",
          options: ["Are", "Do", "Does"],
          accepted: ["Are"],
          hint: ["Is there an action verb in this sentence? *hungry* is an adjective.", "Bu gapda ish-harakat feʼli bormi? *hungry* – sifat."],
          why: ["*hungry* is an adjective and there is no action verb, so we use *be*: **Are** you hungry? ~~Do you hungry?~~ is wrong.", "*hungry* (och) – sifat, gapda ish-harakat feʼli yoʻq, shuning uchun *be* ishlatamiz: **Are** you hungry? ~~Do you hungry?~~ xato."],
          tr: "Qorning ochmi?",
        },
      ],
    },

    /* ── Exercise 3 ── */
    {
      id: "ps2-e3",
      title: ["Make it negative", "Inkor gapga aylantiring"],
      instr: ["Write the whole sentence in the negative.", "Butun gapni inkor shaklda yozing."],
      questions: [
        {
          id: "ps2-e3-q1",
          kind: "full",
          prompt: "I like football.",
          accepted: ["I don't like football.", "I do not like football."],
          hint: ["*I* → don't or doesn't? Put it after the subject.", "*I* → don't mi yoki doesn't mi? Uni egadan keyin qoʻying."],
          why: ["*I* → **don't** + V1: I **don't like** football.", "*I* → **don't** + 1-shakl: I don't like football."],
          tr: "Men futbolni yoqtirmayman.",
        },
        {
          id: "ps2-e3-q2",
          kind: "full",
          prompt: "Aziz plays chess.",
          accepted: ["Aziz doesn't play chess.", "Aziz does not play chess."],
          hint: ["Aziz = he. What happens to the -s of *plays* in the negative?", "Aziz = he. Inkor gapda *plays* dagi -s ga nima boʻladi?"],
          why: ["Aziz = he → **doesn't**, and *plays* loses its -s: **doesn't play**. Not ~~doesn't plays~~.", "Aziz = he → **doesn't**, *plays* esa -s ni yoʻqotadi: **doesn't play**. ~~doesn't plays~~ emas."],
          tr: "Aziz shaxmat oʻynamaydi.",
        },
        {
          id: "ps2-e3-q3",
          kind: "full",
          prompt: "My sister has a phone.",
          accepted: ["My sister doesn't have a phone.", "My sister does not have a phone."],
          hint: ["*has* is the he / she / it form of which verb? After the helper, use V1.", "*has* – qaysi feʼlning he / she / it shakli? Yordamchi feʼldan keyin 1-shaklni ishlating."],
          why: ["*has* goes back to **have** after doesn't: **doesn't have**. Not ~~doesn't has~~.", "doesn't dan keyin *has* yana **have** ga qaytadi: **doesn't have**. ~~doesn't has~~ emas."],
          tr: "Opamning telefoni yoʻq.",
        },
        {
          id: "ps2-e3-q4",
          kind: "full",
          prompt: "They are at home.",
          accepted: ["They aren't at home.", "They are not at home.", "They're not at home."],
          hint: ["Is there an action verb here, or *be*? *be* doesn't use do.", "Bu yerda ish-harakat feʼli bormi yoki *be*mi? *be* do bilan ishlatilmaydi."],
          why: ["This sentence has *are* (*be*), so **no do**. Just add **not** after *are*.", "Bu gapda *are* (*be*) bor, shuning uchun **do kerak emas**. *are* dan keyin **not** qoʻshiladi, xolos."],
          tr: "Ular uyda emas.",
        },
        {
          id: "ps2-e3-q5",
          kind: "full",
          prompt: "The shop opens on Sunday.",
          accepted: ["The shop doesn't open on Sunday.", "The shop does not open on Sunday."],
          hint: ["*The shop* = it. Which helper goes with *it*?", "*The shop* = it. *it* bilan qaysi yordamchi feʼl ishlatiladi?"],
          why: ["*The shop* = it → **doesn't open**. The -s moves to *doesn't*.", "*The shop* (doʻkon) = it → **doesn't open**. -s *doesn't* ga oʻtadi."],
          tr: "Doʻkon yakshanba kuni ochilmaydi.",
        },
      ],
    },

    /* ── Exercise 4 ── */
    {
      id: "ps2-e4",
      title: ["Questions and short answers", "Soʻroq gaplar va qisqa javoblar"],
      instr: ["Make a question (write the whole question), or write the short answer.", "Savol tuzing (butun savolni yozing) yoki qisqa javob yozing."],
      questions: [
        {
          id: "ps2-e4-q1",
          kind: "full",
          prompt: "Make a question: You speak Russian.",
          accepted: ["Do you speak Russian?"],
          hint: ["Which helper goes at the front with *you*?", "*you* bilan gap boshiga qaysi yordamchi feʼl chiqadi?"],
          why: ["*you* → **Do** at the front, before the subject: **Do you speak** Russian?", "*you* → gap boshiga, egadan oldin **Do**: Do you speak Russian?"],
          tr: "Ruscha gapirasanmi?",
        },
        {
          id: "ps2-e4-q2",
          kind: "full",
          prompt: "Make a question: Malika lives in Tashkent.",
          accepted: ["Does Malika live in Tashkent?"],
          hint: ["Malika = she. Put the helper first, then check the -s on the verb.", "Malika = she. Yordamchi feʼlni boshiga qoʻying, keyin feʼldagi -s ni tekshiring."],
          why: ["Malika = she → **Does** first, and *lives* goes back to **live**. Not ~~Does Malika lives~~.", "Malika = she → boshida **Does**, *lives* esa **live** ga qaytadi. ~~Does Malika lives~~ emas."],
          tr: "Malika Toshkentda yashaydimi?",
        },
        {
          id: "ps2-e4-q3",
          kind: "full",
          prompt: "Make a question: Your brother is a doctor.",
          accepted: ["Is your brother a doctor?"],
          hint: ["Look for *be* in the sentence. Does *be* need do / does?", "Gapda *be* bormi? *be* ga do / does kerakmi?"],
          why: ["The sentence has *is*, so no do. **Is** just moves to the front.", "Gapda *is* bor, shuning uchun do kerak emas. **Is** shunchaki gap boshiga chiqadi."],
          tr: "Akang shifokormi?",
        },
        {
          id: "ps2-e4-q4",
          kind: "type",
          prompt: "“Do you like plov?” “Yes, I ___.”",
          accepted: ["do"],
          hint: ["Use the same helper as the question. Don't repeat *like*.", "Savoldagi yordamchi feʼlni ishlating. *like* ni takrorlamang."],
          why: ["The question uses *Do*, so the short answer is **Yes, I do**.", "Savol *Do* bilan berilgan, shuning uchun qisqa javob: **Yes, I do**."],
          tr: "– Palovni yoqtirasanmi? – Ha, yoqtiraman.",
        },
        {
          id: "ps2-e4-q5",
          kind: "type",
          prompt: "“Does Aziz play the piano?” “No, he ___.”",
          accepted: ["doesn't", "does not"],
          hint: ["A “No” answer to a *Does* question. Which negative word fits *he*?", "*Does* savoliga “Yoʻq” javobi. *he* ga qaysi inkor soʻz mos keladi?"],
          why: ["*Does…?* + No → **doesn't**. We don't repeat *play*.", "*Does…?* + Yoʻq → **doesn't**. *play* takrorlanmaydi."],
          tr: "– Aziz pianino chaladimi? – Yoʻq, chalmaydi.",
        },
        {
          id: "ps2-e4-q6",
          kind: "type",
          prompt: "“Are you tired?” “Yes, I ___.”",
          accepted: ["am"],
          hint: ["The question uses *be*, not do. Which form of *be* goes with *I*?", "Savol do bilan emas, *be* bilan. *I* bilan *be* ning qaysi shakli keladi?"],
          why: ["*Are you…?* is a *be* question, so the answer uses *be*: **Yes, I am**. Not ~~Yes, I do~~.", "*Are you…?* – *be* li savol, javob ham *be* bilan: **Yes, I am**. ~~Yes, I do~~ emas."],
          tr: "– Charchadingmi? – Ha, charchadim.",
        },
      ],
    },

    /* ── Exercise 5 ── */
    {
      id: "ps2-e5",
      title: ["Wh- questions", "Soʻroq soʻzli savollar"],
      instr: ["Fill in the missing word(s), or write the whole question.", "Tushib qolgan soʻz(lar)ni yozing yoki butun savolni yozing."],
      questions: [
        {
          id: "ps2-e5-q1",
          kind: "type",
          prompt: "Where ___ your grandparents live?",
          accepted: ["do"],
          hint: ["*your grandparents*: one person, or more than one? Choose the helper.", "*your grandparents* – bitta odammi yoki koʻp? Yordamchi feʼlni tanlang."],
          why: ["*your grandparents* = they → **do**.", "*your grandparents* (bobong va buving) = they → **do**."],
          tr: "Bobong va buving qayerda yashashadi?",
        },
        {
          id: "ps2-e5-q2",
          kind: "type",
          prompt: "What time ___ the film start?",
          accepted: ["does"],
          hint: ["*the film* = he, she, it or they?", "*the film* – he, she, it yoki they?"],
          why: ["*the film* = it → **does**. Then *start* has no -s.", "*the film* (film) = it → **does**. Keyin *start* -s olmaydi."],
          tr: "Film soat nechada boshlanadi?",
        },
        {
          id: "ps2-e5-q3",
          kind: "type",
          prompt: "What does your mum ___ (cook) for breakfast?",
          accepted: ["cook"],
          hint: ["*does* is already in the question. Does the verb need -s too?", "Savolda *does* allaqachon bor. Feʼlga ham -s kerakmi?"],
          why: ["After *does* → V1: **cook**, not ~~cooks~~.", "*does* dan keyin → 1-shakl: **cook**, ~~cooks~~ emas."],
          tr: "Oying nonushtaga nima pishiradi?",
        },
        {
          id: "ps2-e5-q4",
          kind: "type",
          prompt: "“___ do you play football?” “Twice a week.”",
          accepted: ["How often"],
          hint: ["The answer tells us how many times. Which question asks that?", "Javob necha marta ekanini aytyapti. Buni qaysi savol soʻraydi?"],
          why: ["*Twice a week* answers **How often**.", "*Twice a week* (haftasiga ikki marta) – **How often** (qanchalik tez-tez) savoliga javob."],
          tr: "– Qanchalik tez-tez futbol oʻynaysan? – Haftasiga ikki marta.",
        },
        {
          id: "ps2-e5-q5",
          kind: "full",
          prompt: "Write a question about the **bold** part: Javohir lives **in Namangan**.",
          accepted: ["Where does Javohir live?"],
          hint: ["*in Namangan* is a place. Which question word? Then: helper + subject + V1.", "*in Namangan* – joy. Qaysi soʻroq soʻzi? Keyin: yordamchi feʼl + ega + 1-shakl."],
          why: ["A place → **Where**. Javohir = he → **does**. *lives* → **live**.", "Joy → **Where** (qayerda). Javohir = he → **does**. *lives* → **live**."],
          tr: "Javohir qayerda yashaydi?",
        },
      ],
    },

    /* ── Exercise 6 ── */
    {
      id: "ps2-e6",
      title: ["Put the words in order", "Soʻzlarni tartib bilan joylashtiring"],
      instr: ["Make a sentence from the words.", "Soʻzlardan gap tuzing."],
      questions: [
        {
          id: "ps2-e6-q1",
          kind: "order",
          prompt: "Put the words in order.",
          words: ["usually", "I", "at seven", "get up"],
          accepted: ["I usually get up at seven.", "Usually I get up at seven."],
          hint: ["Subject first. Does *usually* go before or after the main verb?", "Avval ega. *usually* asosiy feʼldan oldin keladimi yoki keyin?"],
          why: ["subject + **usually** + verb + time. The adverb goes **before** the main verb.", "ega + **usually** + feʼl + vaqt. Ravish asosiy feʼldan **oldin** keladi."],
          tr: "Odatda soat yettida turaman.",
        },
        {
          id: "ps2-e6-q2",
          kind: "order",
          prompt: "Put the words in order.",
          words: ["late", "is", "Aziz", "always"],
          accepted: ["Aziz is always late."],
          hint: ["There is *is* in the sentence. Does the adverb go before or after *be*?", "Gapda *is* bor. Ravish *be* dan oldin keladimi yoki keyin?"],
          why: ["With *be*, the adverb goes **after** it: Aziz **is always** late.", "*be* bilan ravish undan **keyin** keladi: Aziz is always late."],
          tr: "Aziz doim kechikadi.",
        },
        {
          id: "ps2-e6-q3",
          kind: "order",
          prompt: "Put the words in order.",
          words: ["doesn't", "meat", "my dad", "eat"],
          accepted: ["My dad doesn't eat meat."],
          hint: ["Subject, then the helper, then the verb, then the rest.", "Ega, keyin yordamchi feʼl, keyin feʼl, keyin qolgan qism."],
          why: ["subject + **doesn't** + V1 + the rest. *doesn't* comes right after the subject.", "ega + **doesn't** + 1-shakl + qolgan qism. *doesn't* egadan darhol keyin keladi."],
          tr: "Dadam goʻsht yemaydi.",
        },
        {
          id: "ps2-e6-q4",
          kind: "order",
          prompt: "Put the words in order.",
          words: ["live", "does", "Dilnoza", "where"],
          accepted: ["Where does Dilnoza live?"],
          hint: ["Question word first. Then the helper, the subject and the verb.", "Avval soʻroq soʻzi. Keyin yordamchi feʼl, ega va feʼl."],
          why: ["**Where** + **does** + subject + V1.", "**Where** + **does** + ega + 1-shakl."],
          tr: "Dilnoza qayerda yashaydi?",
        },
        {
          id: "ps2-e6-q5",
          kind: "order",
          prompt: "Put the words in order.",
          words: ["chess", "often", "you", "play", "do"],
          accepted: ["Do you often play chess?"],
          hint: ["Helper first. In a question, the adverb goes between the subject and the verb.", "Avval yordamchi feʼl. Soʻroq gapda ravish ega va feʼl oʻrtasida turadi."],
          why: ["**Do** + subject + **often** + V1 + the rest.", "**Do** + ega + **often** + 1-shakl + qolgan qism."],
          tr: "Shaxmatni tez-tez oʻynaysanmi?",
        },
        {
          id: "ps2-e6-q6",
          kind: "order",
          prompt: "Put the words in order.",
          words: ["coffee", "drinks", "never", "Malika"],
          accepted: ["Malika never drinks coffee."],
          hint: ["Subject, then the adverb, then the verb. *never* is already negative.", "Ega, keyin ravish, keyin feʼl. *never* ning oʻzi inkor."],
          why: ["subject + **never** + verb-s. No *doesn't* with never, and *drinks* keeps its -s.", "ega + **never** + feʼl-s. never bilan *doesn't* ishlatilmaydi, *drinks* esa -s ni saqlaydi."],
          tr: "Malika hech qachon qahva ichmaydi.",
        },
      ],
    },

    /* ── Exercise 7 ── */
    {
      id: "ps2-e7",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then write the right one.", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing."],
      questions: [
        {
          id: "ps2-e7-q1",
          kind: "mistake",
          prompt: "My brother go to school by bike.",
          badIndex: 2,
          accepted: ["goes"],
          hint: ["Who is the subject? Does the verb match it?", "Ega kim? Feʼl unga mos keladimi?"],
          why: ["*My brother* = he → **goes**.", "*My brother* (akam) = he → **goes**."],
          tr: "Akam maktabga velosipedda boradi.",
        },
        {
          id: "ps2-e7-q2",
          kind: "mistake",
          prompt: "She doesn't speaks German.",
          badIndex: 2,
          accepted: ["speak"],
          hint: ["How many words in this sentence carry an -s?", "Bu gapda nechta soʻz -s olgan?"],
          why: ["Only one word carries the -s. *doesn't* has it, so the verb is **speak**.", "-s ni faqat bitta soʻz oladi. U *doesn't* da bor, shuning uchun feʼl **speak**."],
          tr: "U nemischa gapirmaydi.",
        },
        {
          id: "ps2-e7-q3",
          kind: "mistake",
          prompt: "Do your sister like music?",
          badIndex: 0,
          accepted: ["Does"],
          hint: ["*your sister* = he, she, it or they? Check the first word.", "*your sister* – he, she, it yoki they? Birinchi soʻzni tekshiring."],
          why: ["*your sister* = she → **Does**.", "*your sister* (opang) = she → **Does**."],
          tr: "Opang musiqani yoqtiradimi?",
        },
        {
          id: "ps2-e7-q4",
          kind: "mistake",
          prompt: "He watchs cartoons every Saturday.",
          badIndex: 1,
          accepted: ["watches"],
          hint: ["*watch* ends in -ch. Check the spelling rule.", "*watch* -ch bilan tugaydi. Imlo qoidasini tekshiring."],
          why: ["-ch → add **-es**: watch**es**.", "-ch bilan tugasa → **-es** qoʻshiladi: watches."],
          tr: "U har shanba multfilm koʻradi.",
        },
        {
          id: "ps2-e7-q5",
          kind: "mistake",
          prompt: "My parents doesn't work on Sunday.",
          badIndex: 2,
          accepted: ["don't", "do not"],
          hint: ["*My parents*: one person, or more than one?", "*My parents* – bitta odammi yoki bittadan koʻpmi?"],
          why: ["*My parents* = they → **don't**.", "*My parents* (ota-onam) = they → **don't**."],
          tr: "Ota-onam yakshanba kuni ishlashmaydi.",
        },
      ],
    },

    /* ── Exercise 8 ── */
    {
      id: "ps2-e8",
      title: ["Right or wrong?", "Toʻgʻrimi yoki notoʻgʻri?"],
      instr: ["Is the sentence right or wrong?", "Gap toʻgʻrimi yoki notoʻgʻri?"],
      questions: [
        {
          id: "ps2-e8-q1",
          kind: "rightwrong",
          prompt: "Do you are a student?",
          accepted: ["wrong"],
          hint: ["Is there an action verb here, or only *be*?", "Bu yerda ish-harakat feʼli bormi yoki faqat *be*mi?"],
          why: ["*be* never uses do. Right: **Are you a student?**", "*be* hech qachon do bilan ishlatilmaydi. Toʻgʻrisi: **Are you a student?**"],
          tr: "Sen oʻquvchimisan?",
        },
        {
          id: "ps2-e8-q2",
          kind: "rightwrong",
          prompt: "My grandmother makes very good samsa.",
          accepted: ["right"],
          hint: ["Check the subject and the ending of the verb.", "Ega va feʼl qoʻshimchasini tekshiring."],
          why: ["*My grandmother* = she → **makes**. Correct!", "*My grandmother* (buvim) = she → **makes**. Toʻgʻri!"],
          tr: "Buvim juda mazali somsa qiladi.",
        },
        {
          id: "ps2-e8-q3",
          kind: "rightwrong",
          prompt: "I don't never watch scary films.",
          accepted: ["wrong"],
          hint: ["Count the negative words.", "Inkor soʻzlarni sanang."],
          why: ["*never* is already negative. Right: **I never watch scary films.**", "*never* ning oʻzi inkor. Toʻgʻrisi: **I never watch scary films.**"],
          tr: "Men hech qachon qoʻrqinchli film koʻrmayman.",
        },
        {
          id: "ps2-e8-q4",
          kind: "rightwrong",
          prompt: "Does Javohir have a bike?",
          accepted: ["right"],
          hint: ["After *Does*, is the verb in V1?", "*Does* dan keyin feʼl 1-shakldami?"],
          why: ["*Does* + subject + V1 (**have**). Correct! Not ~~Does Javohir has~~.", "*Does* + ega + 1-shakl (**have**). Toʻgʻri! ~~Does Javohir has~~ emas."],
          tr: "Javohirning velosipedi bormi?",
        },
        {
          id: "ps2-e8-q5",
          kind: "rightwrong",
          prompt: "She always is busy on Mondays.",
          accepted: ["wrong"],
          hint: ["Where does *always* go when the verb is *be*?", "Feʼl *be* boʻlsa, *always* qayerda turadi?"],
          why: ["With *be*, the adverb goes **after** it. Right: **She is always busy on Mondays.**", "*be* bilan ravish undan **keyin** keladi. Toʻgʻrisi: **She is always busy on Mondays.**"],
          tr: "U dushanba kunlari doim band.",
        },
      ],
    },

    /* ── Exercise 9 ── */
    {
      id: "ps2-e9",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English.", "Gapni inglizcha yozing."],
      questions: [
        {
          id: "ps2-e9-q1",
          kind: "translate",
          prompt: "Har kuni maktabga piyoda boraman.",
          accepted: [
            "I walk to school every day.",
            "Every day I walk to school.",
            "I go to school on foot every day.",
            "Every day I go to school on foot.",
          ],
          hint: ["*boraman* has the ending -man. What do you need in English instead?", "*boraman* da -man qoʻshimchasi bor. Inglizchada uning oʻrniga nima kerak?"],
          why: ["*-man* = **I**. In English the subject must be there: **I walk** to school every day.", "*-man* = **I**. Inglizchada ega shart: **I walk** to school every day."],
          tr: "I walk to school every day.",
        },
        {
          id: "ps2-e9-q2",
          kind: "translate",
          prompt: "Malika goʻsht yemaydi.",
          accepted: ["Malika doesn't eat meat.", "Malika does not eat meat."],
          hint: ["Malika = she. Negative: which helper, and what happens to the verb?", "Malika = she. Inkor: qaysi yordamchi feʼl, feʼlga esa nima boʻladi?"],
          why: ["*yemaydi* is negative → Malika **doesn't eat** meat. Not ~~doesn't eats~~.", "*yemaydi* – inkor → Malika doesn't eat meat. ~~doesn't eats~~ emas."],
          tr: "Malika doesn't eat meat.",
        },
        {
          id: "ps2-e9-q3",
          kind: "translate",
          prompt: "Ukang futbol oʻynaydimi?",
          accepted: [
            "Does your brother play football?",
            "Does your little brother play football?",
            "Does your younger brother play football?",
          ],
          hint: ["*-mi* = a question. Which helper goes at the front for *your brother*?", "*-mi* – savol. *your brother* uchun gap boshiga qaysi yordamchi feʼl chiqadi?"],
          why: ["*-mi* → **Does** at the front + subject + V1: **Does** your brother **play** football?", "*-mi* → boshida **Does** + ega + 1-shakl: Does your brother play football?"],
          tr: "Does your brother play football?",
        },
        {
          id: "ps2-e9-q4",
          kind: "translate",
          prompt: "Ular qayerda yashashadi?",
          accepted: ["Where do they live?"],
          hint: ["Question word first. *they* → do or does?", "Avval soʻroq soʻzi. *they* → do mi yoki does mi?"],
          why: ["**Where** + **do** + they + **live**? Not ~~Where they live?~~", "**Where** + **do** + they + **live**? ~~Where they live?~~ emas."],
          tr: "Where do they live?",
        },
        {
          id: "ps2-e9-q5",
          kind: "translate",
          prompt: "Opamning mushugi bor.",
          accepted: ["My sister has a cat.", "My older sister has a cat.", "My big sister has a cat."],
          hint: ["*…ning … bor* is said with a verb in English. Which verb, and which form for *my sister*?", "*…ning … bor* inglizchada feʼl bilan aytiladi. Qaysi feʼl va *my sister* uchun uning qaysi shakli?"],
          why: ["*bor* = **have / has**. *My sister* = she → **has**.", "*bor* = **have / has**. *My sister* (opam) = she → **has**."],
          tr: "My sister has a cat.",
        },
      ],
    },
  ],
};
