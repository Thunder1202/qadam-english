import type { Lesson } from "../../lib/types";

/* B1 · Lesson 7 · Present Perfect.
   Written to the standard of the owner-approved Past Simple sample (plan/samples/b1-05-past-simple.md). */

export const lesson: Lesson = {
  id: "present-perfect",
  n: 7,
  title: ["Present Perfect", "Hozirgi tugallangan zamon"],
  summary: [
    "Talk about your experiences, about news, and about things that started in the past and are still true: *I have been to Samarkand*, *She has just left*, *We have lived here for five years*.",
    "Tajribangiz, yangiliklar va oʻtmishda boshlanib hozir ham davom etayotgan narsalar haqida gapirishni oʻrganasiz: *I have been to Samarkand*, *She has just left*, *We have lived here for five years*.",
  ],

  glossary: {
    // 1. What is it?
    experience: "tajriba",
    result: "natija",
    connected: "bogʻlangan",
    "still true": "hali ham toʻgʻri",
    news: "yangilik",
    // 2. How it's built
    "helper verb": "yordamchi feʼl",
    "past participle": "feʼlning 3-shakli (V3)",
    subject: "ega",
    contraction: "qisqartma",
    // 3. Positive → Negative → Question
    positive: "darak gap",
    negative: "inkor gap",
    question: "soʻroq gap",
    front: "boshi, oldi",
    // 4. More
    "short answer": "qisqa javob",
    "question word": "soʻroq soʻzi",
    "how long": "qancha vaqtdan beri",
    // 5. Exceptions
    exception: "istisno",
    "come back": "qaytib kelmoq",
    // 6. Use
    "life so far": "shu paytgacha boʻlgan hayot",
    "unfinished time": "hali tugamagan vaqt",
    recently: "yaqinda",
    // 7. Signal words
    "signal word": "belgi soʻz",
    already: "allaqachon",
    yet: "hali (inkor/soʻroqda)",
    since: "…dan beri",
    "period of time": "vaqt oraligʻi",
    "point in time": "vaqt nuqtasi",
    // 8. English vs Uzbek
    ending: "qoʻshimcha",
    "word for word": "soʻzma-soʻz",
  },

  sections: [
    /* ───────────── 1. What is it? ───────────── */
    {
      id: "what",
      title: ["What is it? (the big idea)", "Bu nima? (asosiy gʻoya)"],
      blocks: [
        {
          t: "note",
          tone: "tip",
          en: "**Before you start: you already know half of this!** In lesson 5 you learned the past simple and **V2** (*went, saw, played*). Now you need **V3**, the third form of the verb (*gone, seen, played*). Open the **Irregular verbs** page in the menu: the V3 column is there.",
          uz: "**Boshlashdan oldin: buning yarmini allaqachon bilasiz!** 5-darsda Past Simple va **V2** ni oʻrgangansiz (*went, saw, played*). Endi sizga **V3** – feʼlning uchinchi shakli kerak (*gone, seen, played*). Menyudagi **Irregular verbs** sahifasini oching: V3 ustuni oʻsha yerda.",
        },
        {
          t: "words",
          items: [
            ["experience", "tajriba"],
            ["result", "natija"],
            ["connected", "bogʻlangan"],
            ["still true", "hali ham toʻgʻri"],
            ["news", "yangilik"],
          ],
        },
        {
          t: "p",
          en: "The **present perfect** joins the **past** and **now**. Something happened in the past, but we talk about it because it matters **now**. We don't say *when* it happened. The time is not important: the **result**, the **experience** or the **news** is important.",
          uz: "**Present Perfect** **oʻtmish** bilan **hozirni** bogʻlaydi. Biror narsa oʻtmishda boʻlgan, lekin biz u haqida gapiramiz, chunki u **hozir** muhim. Biz u *qachon* boʻlganini aytmaymiz. Vaqt muhim emas: **natija**, **tajriba** yoki **yangilik** muhim.",
        },
        {
          t: "table",
          caption: ["PAST ──●───────► NOW (it still matters)", "OʻTMISH ──●───────► HOZIR (hali ham muhim)"],
          head: ["What happened", "Why it matters now"],
          rows: [
            ["I **have lost** my keys.", "I can't open the door now."],
            ["She **has been** to London.", "She knows London: it is her experience."],
            ["We **have lived** here for 5 years.", "We still live here."],
          ],
        },
        {
          t: "example",
          en: "I **have lost** my keys.",
          uz: "Kalitlarimni yoʻqotib qoʻydim.",
          why: [
            "We don't say when. The important thing is the **result now**: I don't have my keys, so I can't get in.",
            "Qachonligini aytmayapmiz. Muhimi – **hozirgi natija**: kalitlarim yoʻq, uyga kira olmayman.",
          ],
        },
        {
          t: "example",
          en: "Aziz **has been** to Samarkand three times.",
          uz: "Aziz Samarqandga uch marta borgan.",
          why: [
            "This is about Aziz's **experience** in his life so far. When did he go? It doesn't matter here.",
            "Bu Azizning shu paytgacha boʻlgan **tajribasi** haqida. U qachon borgan? Bu yerda muhim emas.",
          ],
        },
        {
          t: "example",
          en: "We **have lived** in Tashkent since 2019.",
          uz: "2019-yildan beri Toshkentda yashaymiz.",
          why: [
            "It started in 2019 and it is **still true** now. We still live in Tashkent.",
            "Bu 2019-yilda boshlangan va **hozir ham toʻgʻri**. Biz hali ham Toshkentda yashaymiz.",
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**The key question:** is the time finished and named (*yesterday, in 2020, last week*)? Then use the **past simple**. Is it about life so far, a result now, or something still going on? Then use the **present perfect**. You will learn this difference fully in lesson 8.",
          uz: "**Asosiy savol:** vaqt tugaganmi va aniq aytilganmi (*yesterday, in 2020, last week*)? Unda **Past Simple**. Shu paytgacha boʻlgan hayot, hozirgi natija yoki hali davom etayotgan narsa haqidami? Unda **Present Perfect**. Bu farqni 8-darsda toʻliq oʻrganasiz.",
        },
      ],
    },

    /* ───────────── 2. How it's built ───────────── */
    {
      id: "built",
      title: ["How it's built: the formula, part by part", "Qanday tuziladi: formula qismma-qism"],
      blocks: [
        {
          t: "words",
          items: [
            ["helper verb", "yordamchi feʼl"],
            ["past participle", "feʼlning 3-shakli (V3)"],
            ["subject", "ega"],
            ["contraction", "qisqartma"],
          ],
        },
        {
          t: "formula",
          title: ["The formula (positive sentence)", "Formula (darak gap)"],
          rows: [
            {
              form: "+",
              formula: "Subject + **have / has** + **V3** + the rest",
              example: "Malika **has finished** her homework.",
              uz: "Ega + have / has + V3 + gapning qolgan qismi",
            },
          ],
        },
        {
          t: "table",
          head: ["Subject", "have / has", "V3", "The rest", "🇺🇿"],
          rows: [
            ["I", "**have**", "**seen**", "this film.", "Bu filmni koʻrganman."],
            ["You", "**have**", "**grown**", "a lot!", "Juda katta boʻlib qolibsan!"],
            ["Malika", "**has**", "**finished**", "her homework.", "Malika uy vazifasini tugatdi."],
            ["We", "**have**", "**bought**", "a new car.", "Yangi mashina sotib oldik."],
          ],
        },
        {
          t: "p",
          en: "**Each part of the formula. 1. Subject** = *who*. **I, you, he, she, it, we, they**, or a name: *Aziz, my sister, the students*.",
          uz: "**Formulaning har bir qismi. 1. Ega** – *kim*. **I, you, he, she, it, we, they** yoki ism: *Aziz, my sister, the students*.",
        },
        {
          t: "p",
          en: "**2. have / has** = the helper verb. It's like *do / does* in the present simple: it changes with the subject. **I / you / we / they → have.** **He / she / it → has.** Here *have* doesn't mean *to own something*. It is only a helper.",
          uz: "**2. have / has** – yordamchi feʼl. U Present Simple dagi *do / does* ga oʻxshaydi: egaga qarab oʻzgaradi. **I / you / we / they → have.** **He / she / it → has.** Bu yerda *have* 'egalik qilmoq' degani emas. U faqat yordamchi.",
        },
        {
          t: "p",
          en: "**3. V3 (past participle)** = the third form of the verb. **Regular verbs:** V3 is the same as V2, with **-ed**: *play → played → **played***, *visit → visited → **visited***. **Irregular verbs** have their own V3: *go → went → **gone***, *see → saw → **seen***, *eat → ate → **eaten***.",
          uz: "**3. V3 (past participle)** – feʼlning uchinchi shakli. **Toʻgʻri feʼllar:** V3 V2 bilan bir xil, **-ed** bilan: *play → played → played*, *visit → visited → visited*. **Notoʻgʻri feʼllar** ning oʻz V3 shakli bor: *go → went → gone*, *see → saw → seen*, *eat → ate → eaten*.",
        },
        {
          t: "table",
          caption: ["V1, V2, V3: three forms of a verb", "V1, V2, V3: feʼlning uch shakli"],
          head: ["V1 (base)", "V2 (past simple)", "V3 (present perfect)"],
          rows: [
            ["play", "played", "**played**"],
            ["study", "studied", "**studied**"],
            ["go", "went", "**gone** / **been**"],
            ["see", "saw", "**seen**"],
            ["eat", "ate", "**eaten**"],
            ["write", "wrote", "**written**"],
            ["buy", "bought", "**bought**"],
            ["make", "made", "**made**"],
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "**Good news:** for many irregular verbs V2 and V3 are the **same** (*buy – bought – **bought***, *make – made – **made***, *find – found – **found***). On the Irregular verbs page they are in the group 'V2 = V3'. Learn the others in small groups, ten a day.",
          uz: "**Yaxshi xabar:** koʻp notoʻgʻri feʼllarda V2 va V3 **bir xil** (*buy – bought – bought*, *make – made – made*, *find – found – found*). Irregular verbs sahifasida ular 'V2 = V3' guruhida. Qolganlarini kuniga oʻntadan, kichik guruhlarda yodlang.",
        },
        {
          t: "p",
          en: "**4. The rest** = more information: *what?* (*this film*), *where?* (*to Bukhara*), *how long?* (*for two years*).",
          uz: "**4. Gapning qolgan qismi** – qoʻshimcha maʼlumot: *nima?* (*this film*), *qayerga?* (*to Bukhara*), *qancha vaqt?* (*for two years*).",
        },
        {
          t: "table",
          caption: ["Short forms (contractions) in speaking", "Ogʻzaki nutqdagi qisqa shakllar"],
          head: ["Long", "Short"],
          rows: [
            ["I have / you have / we have / they have", "**I've** / **you've** / **we've** / **they've**"],
            ["he has / she has / it has", "**he's** / **she's** / **it's**"],
            ["have not / has not", "**haven't** / **hasn't**"],
          ],
        },
        {
          t: "note",
          tone: "warn",
          en: "**Careful with 's!** *She's* can be *she **is*** or *she **has***. Look at the next word: *She's **tired*** = she is. *She's **gone*** (V3) = she has. If a V3 comes after it, it is **has**.",
          uz: "**'s ga ehtiyot boʻling!** *She's* – *she is* yoki *she has* boʻlishi mumkin. Keyingi soʻzga qarang: *She's tired* = she is. *She's gone* (V3) = she has. Undan keyin V3 kelsa, demak bu **has**.",
        },
      ],
    },

    /* ───────────── 3. Positive → Negative → Question ───────────── */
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
            ["front", "boshi, oldi"],
          ],
        },

        // ➕ Positive
        {
          t: "formula",
          title: ["➕ Positive", "➕ Darak gap"],
          rows: [
            {
              form: "+",
              formula: "Subject + **have / has** + V3",
              example: "I **have finished**. She **has finished**.",
              uz: "Ega + have / has + V3",
            },
          ],
        },
        {
          t: "table",
          head: ["I / you / we / they", "he / she / it"],
          rows: [["I **have** (I've) **finished**.", "She **has** (she's) **finished**."]],
        },
        {
          t: "example",
          en: "I **have** already **eaten**.",
          uz: "Men allaqachon ovqatlanib boʻldim.",
          why: [
            "**I → have.** *eat* is irregular: eat – ate – **eaten**. The result now: I'm not hungry.",
            "**I → have.** *eat* – notoʻgʻri feʼl: eat – ate – **eaten**. Hozirgi natija: qornim och emas.",
          ],
        },
        {
          t: "example",
          en: "My brother **has passed** his exam!",
          uz: "Akam imtihondan oʻtdi!",
          why: [
            "*my brother* = **he → has**. *pass* is regular: V3 = **passed**. It's fresh news.",
            "*my brother* = **he → has**. *pass* – toʻgʻri feʼl: V3 = **passed**. Bu yangi xabar.",
          ],
        },
        {
          t: "example",
          en: "They **have known** each other for ten years.",
          uz: "Ular bir-birini oʻn yildan beri taniydi.",
          why: [
            "**They → have.** know – knew – **known**. They met ten years ago and they still know each other.",
            "**They → have.** know – knew – **known**. Ular oʻn yil oldin tanishgan va hali ham bir-birini taniydi.",
          ],
        },

        // ➖ Negative
        {
          t: "formula",
          title: ["➖ Negative", "➖ Inkor gap"],
          rows: [
            {
              form: "-",
              formula: "Subject + **haven't / hasn't** + V3",
              example: "I **haven't finished**. She **hasn't finished**.",
              uz: "Ega + haven't / hasn't + V3",
            },
          ],
        },
        {
          t: "steps",
          title: ["Step by step", "Qadamma-qadam"],
          en: [
            "Take the positive sentence: *She **has finished** her project.*",
            "Add **not** to *has*: has not = **hasn't**.",
            "The V3 **stays the same**: *She **hasn't finished** her project.*",
          ],
          uz: [
            "Darak gapni oling: *She has finished her project.*",
            "*has* ga **not** qoʻshing: has not = **hasn't**.",
            "V3 **oʻzgarmaydi**: *She hasn't finished her project.*",
          ],
        },
        {
          t: "example",
          en: "I **haven't seen** that film.",
          uz: "Men u filmni koʻrmaganman.",
          why: [
            "**haven't** + V3 (**seen**). Not ~~haven't see~~ and not ~~haven't saw~~: after have / has it is always **V3**.",
            "**haven't** + V3 (**seen**). ~~haven't see~~ ham, ~~haven't saw~~ ham emas: have / has dan keyin doim **V3**.",
          ],
        },
        {
          t: "example",
          en: "Javohir **hasn't called** me yet.",
          uz: "Javohir menga hali qoʻngʻiroq qilmadi.",
          why: [
            "Javohir = **he → hasn't**. *yet* at the end means: I'm still waiting, maybe he will call later.",
            "Javohir = **he → hasn't**. Oxiridagi *yet* shuni bildiradi: hali kutyapman, balki keyinroq qoʻngʻiroq qilar.",
          ],
        },

        // ❓ Question
        {
          t: "formula",
          title: ["❓ Question", "❓ Soʻroq gap"],
          rows: [
            {
              form: "?",
              formula: "**Have / Has** + subject + V3 + the rest?",
              example: "**Have** you **finished**? **Has** she **finished**?",
              uz: "Have / Has + ega + V3 + qolgan qism?",
            },
          ],
        },
        {
          t: "steps",
          title: ["Step by step", "Qadamma-qadam"],
          en: [
            "Take the positive sentence: *You **have been** to Bukhara.*",
            "Move **have** to the front, before the subject: ***Have** you … to Bukhara?*",
            "The V3 stays: ***Have** you **been** to Bukhara?*",
          ],
          uz: [
            "Darak gapni oling: *You have been to Bukhara.*",
            "**have** ni gap boshiga, egadan oldinga chiqaring: *Have you … to Bukhara?*",
            "V3 joyida qoladi: *Have you been to Bukhara?*",
          ],
        },
        {
          t: "example",
          en: "**Have** you **done** your homework?",
          uz: "Uy vazifangni qildingmi?",
          why: [
            "**Have** goes to the front. do – did – **done**. We don't use *do / did* here: *have* is the helper now.",
            "**Have** gap boshiga chiqadi. do – did – **done**. Bu yerda *do / did* ishlatilmaydi: endi yordamchi *have*.",
          ],
        },
        {
          t: "example",
          en: "**Has** the lesson **started**?",
          uz: "Dars boshlandimi?",
          why: [
            "*the lesson* = **it → Has**. start – started – **started** (regular).",
            "*the lesson* = **it → Has**. start – started – **started** (toʻgʻri feʼl).",
          ],
        },

        // 🔍 What's the difference?
        {
          t: "table",
          caption: ["🔍 What's the difference?", "🔍 Farqi nimada?"],
          head: ["", "Formula", "Where is have / has?", "Example"],
          rows: [
            ["➕", "Subject + **have / has** + V3", "after the subject", "She **has gone** home."],
            ["➖", "Subject + **haven't / hasn't** + V3", "after the subject, + not", "She **hasn't gone** home."],
            ["❓", "**Have / Has** + subject + V3?", "**before** the subject", "**Has** she **gone** home?"],
          ],
        },
        {
          t: "diff",
          en: [
            "In all three forms the main verb is **V3**. It never changes: *gone, gone, gone*.",
            "Only **have / has** moves. In the negative it gets **not**. In the question it goes **in front of** the subject.",
            "**have** or **has**? Look only at the subject: he / she / it / one person or thing → **has**. Everything else → **have**.",
            "**No do / does / did** in the present perfect. ~~Did you have seen?~~ ~~Do you have finished?~~ are wrong.",
          ],
          uz: [
            "Uchala shaklda ham asosiy feʼl – **V3**. U hech qachon oʻzgarmaydi: *gone, gone, gone*.",
            "Faqat **have / has** harakat qiladi. Inkorda unga **not** qoʻshiladi. Soʻroqda u egadan **oldinga** chiqadi.",
            "**have** mi yoki **has** mi? Faqat egaga qarang: he / she / it / bitta odam yoki narsa → **has**. Qolganlari → **have**.",
            "Present Perfect da **do / does / did yoʻq**. ~~Did you have seen?~~ ~~Do you have finished?~~ – xato.",
          ],
        },
      ],
    },

    /* ───────────── 4. Short answers, wh- questions, ever ───────────── */
    {
      id: "more",
      title: ["Short answers, wh- questions and 'Have you ever…?'", "Qisqa javoblar, soʻroq soʻzli savollar va 'Have you ever…?'"],
      blocks: [
        {
          t: "words",
          items: [
            ["short answer", "qisqa javob"],
            ["question word", "soʻroq soʻzi"],
            ["how long", "qancha vaqtdan beri"],
            ["ever", "hech, biror marta"],
          ],
        },
        {
          t: "p",
          en: "**Short answers** use **have / has** again, not the V3. We answer with the helper verb, like *Yes, I do* in the present simple.",
          uz: "**Qisqa javoblarda** yana **have / has** ishlatiladi, V3 emas. Present Simple dagi *Yes, I do* kabi yordamchi feʼl bilan javob beramiz.",
        },
        {
          t: "table",
          head: ["Question", "Yes", "No"],
          rows: [
            ["**Have** you **finished**?", "Yes, I **have**.", "No, I **haven't**."],
            ["**Has** she **called**?", "Yes, she **has**.", "No, she **hasn't**."],
            ["**Have** they **arrived**?", "Yes, they **have**.", "No, they **haven't**."],
          ],
        },
        {
          t: "note",
          tone: "warn",
          en: "Don't say ~~Yes, I have finished~~ as a short answer, and never ~~Yes, I've~~. The short answer ends with the long form: **Yes, I have.**",
          uz: "Qisqa javobda ~~Yes, I have finished~~ demang, ~~Yes, I've~~ esa hech qachon notoʻgʻri. Qisqa javob toʻliq shakl bilan tugaydi: **Yes, I have.**",
        },
        {
          t: "formula",
          title: ["Wh- questions", "Soʻroq soʻzli savollar"],
          rows: [
            {
              form: "?",
              formula: "Question word + **have / has** + subject + V3?",
              example: "**Where have** you **been**? **What has** she **done**?",
              uz: "Soʻroq soʻzi + have / has + ega + V3?",
            },
          ],
        },
        {
          t: "example",
          en: "**How long have** you **lived** here?",
          uz: "Bu yerda qancha vaqtdan beri yashaysiz?",
          why: [
            "**How long** asks about a time that started in the past and is still going on. The answer uses *for* or *since*: *For six years.*",
            "**How long** oʻtmishda boshlanib hali davom etayotgan vaqt haqida soʻraydi. Javobda *for* yoki *since* ishlatiladi: *For six years.*",
          ],
        },
        {
          t: "example",
          en: "**Where have** you **been**? We were worried!",
          uz: "Qayerda eding? Xavotir oldik!",
          why: [
            "You have come back now, and I want to know about the time until now. *been* is the V3 of *be*.",
            "Sen hozir qaytib kelding, men shu paytgacha boʻlgan vaqt haqida bilmoqchiman. *been* – *be* ning V3 shakli.",
          ],
        },
        {
          t: "formula",
          title: ["Experience questions with 'ever'", "'ever' bilan tajriba haqidagi savollar"],
          rows: [
            {
              form: "?",
              formula: "**Have / Has** + subject + **ever** + V3?",
              example: "**Have** you **ever eaten** sushi?",
              uz: "Have / Has + ega + ever + V3?",
            },
          ],
        },
        {
          t: "p",
          en: "**ever** means 'at any time in your life until now'. It goes **before the V3**. We use it in questions. In answers we often say **never** (= not at any time).",
          uz: "**ever** 'hayotingizda shu paytgacha biror marta' degani. U **V3 dan oldin** turadi. Biz uni savollarda ishlatamiz. Javoblarda koʻpincha **never** (= hech qachon) deymiz.",
        },
        {
          t: "example",
          en: "– **Have** you **ever been** on a plane? – No, I've **never been** on a plane.",
          uz: "– Hech samolyotda uchganmisiz? – Yoʻq, hech qachon samolyotda uchmaganman.",
          why: [
            "A question about experience. **never** already means 'not', so we don't add *haven't*: ~~I haven't never~~ is wrong.",
            "Tajriba haqida savol. **never** ning oʻzi 'yoʻq' maʼnosini beradi, shuning uchun *haven't* qoʻshmaymiz: ~~I haven't never~~ – xato.",
          ],
        },
        {
          t: "p",
          en: "**Then the story continues in the past simple.** After the first sentence about experience, we give details with a finished time: *– Have you ever been to Khiva? – Yes, I have. I **went** there **last spring**. It **was** beautiful.*",
          uz: "**Keyin hikoya Past Simple da davom etadi.** Tajriba haqidagi birinchi gapdan keyin tafsilotlarni tugagan vaqt bilan aytamiz: *– Have you ever been to Khiva? – Yes, I have. I went there last spring. It was beautiful.*",
        },
      ],
    },

    /* ───────────── 5. Exceptions and things to watch ───────────── */
    {
      id: "exceptions",
      title: ["Exceptions and things to watch", "Istisnolar va eʼtibor beriladigan joylar"],
      blocks: [
        {
          t: "words",
          items: [
            ["exception", "istisno"],
            ["come back", "qaytib kelmoq"],
            ["been", "borib kelgan"],
            ["gone", "ketgan (hali qaytmagan)"],
          ],
        },
        {
          t: "table",
          caption: ["⚠️ been or gone?", "⚠️ been mi yoki gone mi?"],
          head: ["", "Meaning", "Example", "🇺🇿"],
          rows: [
            ["**has been** to", "went **and came back**", "Aziz **has been** to Moscow.", "Aziz Moskvada boʻlgan (qaytib kelgan)."],
            ["**has gone** to", "went and is **there now**", "Aziz **has gone** to Moscow.", "Aziz Moskvaga ketgan (hozir oʻsha yerda)."],
          ],
        },
        {
          t: "example",
          en: "– Where's Malika? – She **has gone** to the shop.",
          uz: "– Malika qayerda? – Doʻkonga ketdi.",
          why: [
            "She is **not here now**: she is at the shop. That's **gone**.",
            "U hozir **bu yerda emas**: doʻkonda. Bu – **gone**.",
          ],
        },
        {
          t: "example",
          en: "I **have been** to the new park. It's great!",
          uz: "Yangi bogʻda boʻldim. Zoʻr ekan!",
          why: [
            "I went there **and came back**. Now I can tell you about it. That's **been**.",
            "Men u yerga borib, **qaytib keldim**. Endi sizga u haqida aytib bera olaman. Bu – **been**.",
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**have / has + V3, never V2.** ~~I have went~~, ~~She has saw~~, ~~We have ate~~ are very common mistakes. Check the third column: **gone, seen, eaten**.",
          uz: "**have / has + V3, hech qachon V2 emas.** ~~I have went~~, ~~She has saw~~, ~~We have ate~~ – juda keng tarqalgan xatolar. Uchinchi ustunni tekshiring: **gone, seen, eaten**.",
        },
        {
          t: "p",
          en: "**Spelling of regular V3** is the same as V2 (lesson 5): *stop → stop**ped***, *study → stud**ied***, *live → liv**ed***, *plan → plan**ned***.",
          uz: "**Toʻgʻri feʼllarning V3 imlosi** V2 bilan bir xil (5-dars): *stop → stopped*, *study → studied*, *live → lived*, *plan → planned*.",
        },
        {
          t: "p",
          en: "**have as a main verb.** *have* can be the helper **and** the main verb in one sentence: *I **have had** a cold for a week.* (have = helper, **had** = V3 of *have*). It looks strange, but it is right.",
          uz: "**have asosiy feʼl sifatida.** *have* bir gapda ham yordamchi, **ham** asosiy feʼl boʻlishi mumkin: *I have had a cold for a week.* (have – yordamchi, **had** – *have* ning V3 shakli). Gʻalati koʻrinadi, lekin toʻgʻri.",
        },
        {
          t: "note",
          tone: "warn",
          en: "**No present perfect with a finished time.** ~~I have seen him yesterday.~~ → *I **saw** him yesterday.* When you say *yesterday, last week, in 2020, two days ago*, the past simple wins.",
          uz: "**Tugagan vaqt bilan Present Perfect ishlatilmaydi.** ~~I have seen him yesterday.~~ → *I saw him yesterday.* *yesterday, last week, in 2020, two days ago* desangiz, Past Simple ishlatiladi.",
        },
        {
          t: "p",
          en: "**Some verbs don't like -ing**, so for things that are still true we use the present perfect with them: *I **have known** him for years* (not ~~I have been knowing~~). The same with *be, have (= own), like, love, want*.",
          uz: "**Baʼzi feʼllar -ing olmaydi**, shuning uchun hali toʻgʻri boʻlgan narsalar uchun ular bilan Present Perfect ishlatamiz: *I have known him for years* (~~I have been knowing~~ emas). *be, have (= egalik), like, love, want* ham shunday.",
        },
      ],
    },

    /* ───────────── 6. When we use it ───────────── */
    {
      id: "use",
      title: ["When we use it: 4 jobs", "Qachon ishlatiladi: 4 ta vazifa"],
      blocks: [
        {
          t: "words",
          items: [
            ["life so far", "shu paytgacha boʻlgan hayot"],
            ["unfinished time", "hali tugamagan vaqt"],
            ["recently", "yaqinda"],
          ],
        },
        {
          t: "steps",
          title: ["The 4 jobs of the present perfect", "Present Perfect ning 4 ta vazifasi"],
          en: [
            "**Experience** (life so far): *I **have been** to Turkey twice.*",
            "**A result you can see now**: *Oh no, I **have broken** my phone!*",
            "**Started in the past and still true** (with *for / since*): *She **has worked** here since 2021.*",
            "**News and recent actions** (with *just, already, yet*): *We **have just bought** a puppy!*",
          ],
          uz: [
            "**Tajriba** (shu paytgacha boʻlgan hayot): *I have been to Turkey twice.*",
            "**Hozir koʻrinib turgan natija**: *Oh no, I have broken my phone!*",
            "**Oʻtmishda boshlanib, hali ham toʻgʻri** (*for / since* bilan): *She has worked here since 2021.*",
            "**Yangiliklar va yaqinda boʻlgan ishlar** (*just, already, yet* bilan): *We have just bought a puppy!*",
          ],
        },
        {
          t: "example",
          en: "I **have read** all the Harry Potter books.",
          uz: "Men Garri Potter haqidagi hamma kitoblarni oʻqiganman.",
          why: [
            "**Job 1, experience.** When did I read them? It's not important. It's part of my life so far.",
            "**1-vazifa, tajriba.** Ularni qachon oʻqiganman? Muhim emas. Bu mening shu paytgacha boʻlgan hayotimning bir qismi.",
          ],
        },
        {
          t: "example",
          en: "Look! It **has snowed**. Everything is white.",
          uz: "Qara! Qor yogʻibdi. Hamma yoq oppoq.",
          why: [
            "**Job 2, result now.** The snow fell earlier, and we can see the result now.",
            "**2-vazifa, hozirgi natija.** Qor ertaroq yoqqan, natijasini hozir koʻryapmiz.",
          ],
        },
        {
          t: "example",
          en: "My grandparents **have lived** in Fergana **for** forty years.",
          uz: "Bobom va buvim Fargʻonada qirq yildan beri yashaydi.",
          why: [
            "**Job 3, still true.** They started living there forty years ago and they still live there.",
            "**3-vazifa, hali ham toʻgʻri.** Ular u yerda qirq yil oldin yashay boshlagan va hali ham oʻsha yerda yashaydi.",
          ],
        },
        {
          t: "example",
          en: "The film **has already started**! Hurry up!",
          uz: "Film allaqachon boshlanib ketdi! Tezroq!",
          why: [
            "**Job 4, news.** It happened a moment ago and it matters now: we are late.",
            "**4-vazifa, yangilik.** Bu hozirgina boʻldi va hozir muhim: biz kechikdik.",
          ],
        },
        {
          t: "diff",
          en: [
            "**Present perfect:** the time is **not finished** or **not said**. *I have lost my keys.* (I still don't have them.)",
            "**Past simple:** the time is **finished** and we say it, or it's a story. *I lost my keys yesterday, but I found them in the evening.*",
            "Ask yourself: **is it about now, or only about then?**",
          ],
          uz: [
            "**Present Perfect:** vaqt **tugamagan** yoki **aytilmagan**. *I have lost my keys.* (Kalitlarim hali ham yoʻq.)",
            "**Past Simple:** vaqt **tugagan** va biz uni aytamiz yoki bu hikoya. *I lost my keys yesterday, but I found them in the evening.*",
            "Oʻzingizdan soʻrang: **bu hozir haqidami yoki faqat oʻsha vaqt haqidami?**",
          ],
        },
      ],
    },

    /* ───────────── 7. Signal words ───────────── */
    {
      id: "signals",
      title: ["Signal words: ever, never, just, already, yet, for, since", "Belgi soʻzlar: ever, never, just, already, yet, for, since"],
      blocks: [
        {
          t: "words",
          items: [
            ["signal word", "belgi soʻz"],
            ["already", "allaqachon"],
            ["yet", "hali (inkor/soʻroqda)"],
            ["since", "…dan beri"],
            ["period of time", "vaqt oraligʻi"],
            ["point in time", "vaqt nuqtasi"],
          ],
        },
        {
          t: "table",
          caption: ["Where does each word go?", "Har bir soʻz qayerga qoʻyiladi?"],
          head: ["Word", "Meaning", "Position", "Example"],
          rows: [
            ["**ever**", "at any time (questions)", "before V3", "Have you **ever** tried plov from Samarkand?"],
            ["**never**", "not at any time", "before V3", "I have **never** seen snow in May."],
            ["**just**", "a very short time ago", "before V3", "She has **just** left."],
            ["**already**", "sooner than we thought", "before V3 (or at the end)", "I have **already** done it."],
            ["**yet**", "until now (− and ?)", "at the **end**", "Have you finished **yet**? / Not **yet**."],
            ["**for**", "a period of time", "before the time", "**for** two hours / **for** a week / **for** ages"],
            ["**since**", "from a point in time", "before the start", "**since** Monday / **since** 2020 / **since** I was ten"],
          ],
        },
        {
          t: "diff",
          en: [
            "**already** is for positive sentences: *I've **already** eaten.* **yet** is for negatives and questions: *I haven't eaten **yet**. Have you eaten **yet**?*",
            "**for** + how long (a period): *for 3 years, for a month, for a long time*.",
            "**since** + when it started (a point): *since 2019, since Monday, since 8 o'clock, since I was a child*.",
            "Test: can you put *during* in front of it? *during 3 years* → it's a period → **for**. Is it a moment or a date? → **since**.",
          ],
          uz: [
            "**already** darak gaplar uchun: *I've already eaten.* **yet** inkor va soʻroq uchun: *I haven't eaten yet. Have you eaten yet?*",
            "**for** + qancha vaqt (oraliq): *for 3 years, for a month, for a long time*.",
            "**since** + qachon boshlangan (nuqta): *since 2019, since Monday, since 8 o'clock, since I was a child*.",
            "Sinov: oldiga *during* qoʻya olasizmi? *during 3 years* → bu oraliq → **for**. Bu lahza yoki sana boʻlsa → **since**.",
          ],
        },
        {
          t: "example",
          en: "I've **just** finished the test. It was easy!",
          uz: "Testni hozirgina tugatdim. Oson ekan!",
          why: [
            "**just** = a moment ago. It goes between *have* and the V3. (The second sentence, *It was easy*, is about the finished test, so it's past simple.)",
            "**just** = hozirgina. U *have* va V3 orasida turadi. (Ikkinchi gap, *It was easy*, tugagan test haqida, shuning uchun Past Simple.)",
          ],
        },
        {
          t: "example",
          en: "We have studied English **since** September.",
          uz: "Sentyabrdan beri ingliz tilini oʻrganyapmiz.",
          why: [
            "*September* is the **point** when it started → **since**.",
            "*September* – boshlangan **nuqta** → **since**.",
          ],
        },
        {
          t: "example",
          en: "We have studied English **for** four months.",
          uz: "Toʻrt oydan beri ingliz tilini oʻrganyapmiz.",
          why: [
            "*four months* is a **period** of time → **for**. Same meaning as the last example, different signal word.",
            "*four months* – vaqt **oraligʻi** → **for**. Maʼnosi oldingi misol bilan bir xil, belgi soʻz boshqa.",
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "Other friends of the present perfect: **so far** (until now), **recently / lately**, **today / this week / this year** (when the day or week is not finished yet), **how many times**.",
          uz: "Present Perfect ning boshqa doʻstlari: **so far** (shu paytgacha), **recently / lately** (yaqinda), **today / this week / this year** (kun yoki hafta hali tugamagan boʻlsa), **how many times** (necha marta).",
        },
      ],
    },

    /* ───────────── 8. English vs Uzbek ───────────── */
    {
      id: "uzbek",
      title: ["English vs Uzbek", "Ingliz tili va oʻzbek tili"],
      blocks: [
        {
          t: "words",
          items: [
            ["ending", "qoʻshimcha"],
            ["word for word", "soʻzma-soʻz"],
          ],
        },
        {
          t: "p",
          en: "Uzbek has no exact present perfect, but you already have a very close friend: the **-gan** form. *Men Samarqandga **borganman*** is almost exactly *I **have been** to Samarkand*. Both talk about **experience**, without a date.",
          uz: "Oʻzbek tilida aynan Present Perfect yoʻq, lekin sizda juda yaqin doʻst bor: **-gan** shakli. *Men Samarqandga borganman* deyarli aynan *I have been to Samarkand* degani. Ikkalasi ham sanasiz, **tajriba** haqida gapiradi.",
        },
        {
          t: "table",
          caption: ["-gan / -di and the two English tenses", "-gan / -di va ikki ingliz zamoni"],
          head: ["Uzbek", "English", "Why"],
          rows: [
            ["Samarqandga **borganman**.", "I **have been** to Samarkand.", "experience, no time → present perfect"],
            ["Kecha Samarqandga **bordim**.", "I **went** to Samarkand yesterday.", "finished time (*kecha*) → past simple"],
            ["Bu filmni **koʻrganman**.", "I **have seen** this film.", "experience → present perfect"],
            ["Bu filmni oʻtgan hafta **koʻrdim**.", "I **saw** this film last week.", "finished time → past simple"],
          ],
        },
        {
          t: "p",
          en: "**The big trap: '…dan beri'.** In Uzbek we use the **present** here: *Toshkentda besh yil**dan beri yashayman***. If you translate word for word, you get ~~I live in Tashkent for five years~~. That's wrong! English needs the present perfect: *I **have lived** in Tashkent **for** five years.*",
          uz: "**Katta tuzoq: '…dan beri'.** Oʻzbek tilida bu yerda **hozirgi zamon** ishlatiladi: *Toshkentda besh yildan beri yashayman*. Soʻzma-soʻz tarjima qilsangiz, ~~I live in Tashkent for five years~~ chiqadi. Bu xato! Inglizchada Present Perfect kerak: *I have lived in Tashkent for five years.*",
        },
        {
          t: "table",
          caption: ["'…dan beri' → present perfect", "'…dan beri' → Present Perfect"],
          head: ["Uzbek (present)", "❌ word for word", "✅ English"],
          rows: [
            ["Uni bolaligimdan beri **taniyman**.", "~~I know him since I was a child.~~", "I **have known** him since I was a child."],
            ["Ikki yildan beri gitara **chalaman**.", "~~I play the guitar for two years.~~", "I **have played** the guitar for two years."],
            ["Ertalabdan beri **kasalman**.", "~~I am ill since morning.~~", "I **have been** ill since this morning."],
          ],
        },
        {
          t: "p",
          en: "**Fresh news with -di.** For news, Uzbek often uses the simple past: *Akam imtihondan **oʻtdi**!* English uses the present perfect for news without a time: *My brother **has passed** his exam!* When you add the details (*when, how*), switch to the past simple: *He **passed** it on Monday.*",
          uz: "**-di bilan yangi xabar.** Yangiliklar uchun oʻzbek tilida koʻpincha oddiy oʻtgan zamon ishlatiladi: *Akam imtihondan oʻtdi!* Inglizchada vaqt aytilmagan yangilik uchun Present Perfect ishlatiladi: *My brother has passed his exam!* Tafsilot qoʻshsangiz (*qachon, qanday*), Past Simple ga oʻting: *He passed it on Monday.*",
        },
        {
          t: "note",
          tone: "tip",
          en: "**Quick test for Uzbek speakers:** if your Uzbek sentence has **-gan(man)** for experience, or **…dan beri**, your English sentence probably needs **have / has + V3**.",
          uz: "**Oʻzbek tilida soʻzlashuvchilar uchun tezkor sinov:** agar oʻzbekcha gapingizda tajriba maʼnosida **-gan(man)** yoki **…dan beri** boʻlsa, inglizcha gapingizga katta ehtimol bilan **have / has + V3** kerak.",
        },
      ],
    },

    /* ───────────── 9. Common mistakes ───────────── */
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Keng tarqalgan xatolar va ular nega xato"],
      blocks: [
        {
          t: "mistake",
          wrong: "I have seen him yesterday.",
          right: "I **saw** him yesterday.",
          why: [
            "*yesterday* is a finished time. With a finished time we use the **past simple**.",
            "*yesterday* – tugagan vaqt. Tugagan vaqt bilan **Past Simple** ishlatiladi.",
          ],
        },
        {
          t: "mistake",
          wrong: "I live here since 2018.",
          right: "I **have lived** here since 2018.",
          why: [
            "It started in 2018 and is still true. That needs **have + V3**, not the present simple (the Uzbek '…dan beri' trap).",
            "Bu 2018-yilda boshlangan va hali ham toʻgʻri. Bunga **have + V3** kerak, Present Simple emas (oʻzbekcha '…dan beri' tuzogʻi).",
          ],
        },
        {
          t: "mistake",
          wrong: "She have finished her work.",
          right: "She **has** finished her work.",
          why: [
            "*she* → **has**. Just like *she does*, *she goes*: he / she / it gets the -s form.",
            "*she* → **has**. *she does*, *she goes* kabi: he / she / it -s shaklini oladi.",
          ],
        },
        {
          t: "mistake",
          wrong: "Have you ever went to Bukhara?",
          right: "Have you ever **been** to Bukhara?",
          why: [
            "After *have* we need **V3**. *went* is V2. For trips, we usually say **been** to.",
            "*have* dan keyin **V3** kerak. *went* – V2. Sayohatlar haqida odatda **been to** deymiz.",
          ],
        },
        {
          t: "mistake",
          wrong: "I have finished it yet.",
          right: "I have **already** finished it. / I **haven't** finished it **yet**.",
          why: [
            "**yet** is only for negatives and questions. In a positive sentence use **already**.",
            "**yet** faqat inkor va soʻroq gaplar uchun. Darak gapda **already** ishlating.",
          ],
        },
        {
          t: "mistake",
          wrong: "We have been friends since five years.",
          right: "We have been friends **for** five years.",
          why: [
            "*five years* is a **period** → **for**. **since** needs a starting point: *since 2020*.",
            "*five years* – vaqt **oraligʻi** → **for**. **since** ga boshlanish nuqtasi kerak: *since 2020*.",
          ],
        },
        {
          t: "mistake",
          wrong: "Did you have finished your project?",
          right: "**Have** you finished your project?",
          why: [
            "The present perfect makes questions with **have / has** at the front. There is no *did* here.",
            "Present Perfect soʻroq gapni boshida **have / has** bilan yasaydi. Bu yerda *did* yoʻq.",
          ],
        },
        {
          t: "mistake",
          wrong: "I haven't never been to London.",
          right: "I've **never** been to London. / I **haven't ever** been to London.",
          why: [
            "**never** is already negative. Two negatives in one sentence are wrong in English.",
            "**never** ning oʻzi inkor. Ingliz tilida bir gapda ikki inkor boʻlishi xato.",
          ],
        },
      ],
    },

    /* ───────────── 10. Summary ───────────── */
    {
      id: "summary",
      title: ["Summary: cheat sheet", "Xulosa: qisqa eslatma"],
      blocks: [
        {
          t: "table",
          head: ["", "I / you / we / they", "he / she / it"],
          rows: [
            ["➕", "I **have** (I've) **seen** it.", "She **has** (she's) **seen** it."],
            ["➖", "I **haven't seen** it.", "She **hasn't seen** it."],
            ["❓", "**Have** you **seen** it?", "**Has** she **seen** it?"],
            ["Short answer", "Yes, I **have**. / No, I **haven't**.", "Yes, she **has**. / No, she **hasn't**."],
            ["Wh-", "**Where have** you **been**?", "**What has** she **done**?"],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "have / has + **V3** (gone, seen, done), never V2.",
            "he / she / it → **has**; everyone else → **have**.",
            "No *do / does / did*: *have / has* makes the negative and the question.",
            "Finished time (*yesterday, in 2020, ago*) → **past simple**, not present perfect.",
            "*for* + a period, *since* + a starting point. '…dan beri' → have / has + V3.",
          ],
          uz: [
            "have / has + **V3** (gone, seen, done), hech qachon V2 emas.",
            "he / she / it → **has**; qolganlar → **have**.",
            "*do / does / did* yoʻq: inkor va soʻroqni *have / has* yasaydi.",
            "Tugagan vaqt (*yesterday, in 2020, ago*) → **Past Simple**, Present Perfect emas.",
            "*for* + oraliq, *since* + boshlanish nuqtasi. '…dan beri' → have / has + V3.",
          ],
        },
        {
          t: "p",
          en: "**Signal words:** ever · never · just · already · yet · for · since · so far · recently · today / this week (not finished)",
          uz: "**Belgi soʻzlar:** ever · never · just · already · yet · for · since · so far · recently · today / this week (tugamagan)",
        },
      ],
    },
  ],

  exercises: [
    /* ───────────── Exercise 1 ───────────── */
    {
      id: "pp-e1",
      title: ["have / has + V3", "have / has + V3"],
      instr: ["Type the present perfect of the verb in brackets: have / has + V3.", "Qavs ichidagi feʼlning Present Perfect shaklini yozing: have / has + V3."],
      questions: [
        {
          id: "pp-e1-q1",
          kind: "type",
          prompt: "I ___ (finish) my homework.",
          accepted: ["have finished", "'ve finished"],
          hint: [
            "Two words: the helper for *I*, then the third form of *finish*.",
            "Ikki soʻz: *I* uchun yordamchi feʼl, keyin *finish* ning uchinchi shakli.",
          ],
          why: [
            "**I → have.** *finish* is regular, so V3 = **finished**.",
            "**I → have.** *finish* – toʻgʻri feʼl, V3 = **finished**.",
          ],
          tr: "Uy vazifamni tugatdim.",
        },
        {
          id: "pp-e1-q2",
          kind: "type",
          prompt: "Malika ___ (lose) her phone.",
          accepted: ["has lost", "'s lost"],
          hint: [
            "Malika = she. Which helper goes with *she*? And *lose* is irregular.",
            "Malika = she. *she* bilan qaysi yordamchi keladi? *lose* esa notoʻgʻri feʼl.",
          ],
          why: [
            "Malika = **she → has**. lose – lost – **lost**.",
            "Malika = **she → has**. lose – lost – **lost**.",
          ],
          tr: "Malika telefonini yoʻqotib qoʻydi.",
        },
        {
          id: "pp-e1-q3",
          kind: "type",
          prompt: "We ___ (see) this film three times.",
          accepted: ["have seen", "'ve seen"],
          hint: [
            "*see* is irregular. Not the V2 *saw*: you need the third form.",
            "*see* – notoʻgʻri feʼl. V2 *saw* emas: uchinchi shakl kerak.",
          ],
          why: [
            "**We → have.** see – saw – **seen**. Three times = experience.",
            "**We → have.** see – saw – **seen**. Uch marta = tajriba.",
          ],
          tr: "Biz bu filmni uch marta koʻrganmiz.",
        },
        {
          id: "pp-e1-q4",
          kind: "type",
          prompt: "My father ___ (write) a book about Khiva.",
          accepted: ["has written", "'s written"],
          hint: [
            "*my father* = he. *write* is irregular: write – wrote – …?",
            "*my father* = he. *write* – notoʻgʻri feʼl: write – wrote – …?",
          ],
          why: [
            "**He → has.** write – wrote – **written** (with two *t*).",
            "**He → has.** write – wrote – **written** (ikkita *t* bilan).",
          ],
          tr: "Dadam Xiva haqida kitob yozgan.",
        },
        {
          id: "pp-e1-q5",
          kind: "type",
          prompt: "They ___ (study) English for two years.",
          accepted: ["have studied", "'ve studied"],
          hint: [
            "*study* is regular, but check the spelling: consonant + *y*.",
            "*study* – toʻgʻri feʼl, lekin imlosiga qarang: undosh + *y*.",
          ],
          why: [
            "**They → have.** study → stud**ied**: *y* becomes *i* + **-ed**.",
            "**They → have.** study → stud**ied**: *y* harfi *i* ga aylanadi + **-ed**.",
          ],
          tr: "Ular ikki yildan beri ingliz tilini oʻrganadi.",
        },
        {
          id: "pp-e1-q6",
          kind: "type",
          prompt: "The bus ___ (go). We're too late!",
          accepted: ["has gone", "'s gone"],
          hint: [
            "The bus is not here now. Which V3 of *go* means 'went and is not here'?",
            "Avtobus hozir bu yerda emas. *go* ning qaysi V3 shakli 'ketgan va bu yerda yoʻq' degani?",
          ],
          why: [
            "*the bus* = **it → has**. It left and it is not here now → **gone**.",
            "*the bus* = **it → has**. U ketgan va hozir bu yerda emas → **gone**.",
          ],
          tr: "Avtobus ketib qoldi. Biz juda kechikdik!",
        },
      ],
    },

    /* ───────────── Exercise 2 ───────────── */
    {
      id: "pp-e2",
      title: ["have or has? V2 or V3?", "have mi yoki has mi? V2 mi yoki V3 mi?"],
      instr: ["Choose the right words.", "Toʻgʻri soʻzlarni tanlang."],
      questions: [
        {
          id: "pp-e2-q1",
          kind: "choose",
          prompt: "Aziz ___ his room.",
          options: ["has cleaned", "have cleaned", "has clean"],
          accepted: ["has cleaned"],
          hint: [
            "Who is Aziz: *he* or *they*? And after the helper, which form of the verb?",
            "Aziz kim: *he* mi yoki *they* mi? Yordamchidan keyin feʼlning qaysi shakli keladi?",
          ],
          why: [
            "Aziz = **he → has**, and after *has* we need V3: **cleaned**.",
            "Aziz = **he → has**, *has* dan keyin V3 kerak: **cleaned**.",
          ],
          tr: "Aziz xonasini yigʻishtirdi.",
        },
        {
          id: "pp-e2-q2",
          kind: "choose",
          prompt: "I have ___ a new word today.",
          options: ["learnt", "learn", "learning"],
          accepted: ["learnt", "learned"],
          hint: [
            "After *have*, the verb is in its third form.",
            "*have* dan keyin feʼl uchinchi shaklda boʻladi.",
          ],
          why: [
            "learn – learnt – **learnt** (or *learned*). *today* is not finished, so the present perfect is right.",
            "learn – learnt – **learnt** (yoki *learned*). *today* hali tugamagan, shuning uchun Present Perfect toʻgʻri.",
          ],
          tr: "Bugun yangi soʻz oʻrgandim.",
        },
        {
          id: "pp-e2-q3",
          kind: "choose",
          prompt: "My friends ___ to the new café.",
          options: ["have been", "has been", "have went"],
          accepted: ["have been"],
          hint: [
            "*my friends* = they. And check the V3 of *go*.",
            "*my friends* = they. *go* ning V3 shaklini tekshiring.",
          ],
          why: [
            "**They → have.** *have went* is wrong: *went* is V2. **been** = went and came back.",
            "**They → have.** *have went* – xato: *went* bu V2. **been** = borib qaytib kelgan.",
          ],
          tr: "Doʻstlarim yangi kafeda boʻlishgan.",
        },
        {
          id: "pp-e2-q4",
          kind: "choose",
          prompt: "The children ___ their lunch.",
          options: ["have eaten", "have ate", "has eaten"],
          accepted: ["have eaten"],
          hint: [
            "*the children* = more than one person. eat – ate – …?",
            "*the children* = bir nechta odam. eat – ate – …?",
          ],
          why: [
            "*the children* = **they → have**. eat – ate – **eaten**.",
            "*the children* = **they → have**. eat – ate – **eaten**.",
          ],
          tr: "Bolalar tushlik qilib boʻlishdi.",
        },
        {
          id: "pp-e2-q5",
          kind: "choose",
          prompt: "It ___ all day.",
          options: ["has rained", "have rained", "has rain"],
          accepted: ["has rained"],
          hint: [
            "*It* is like he / she. Which helper? Which form of *rain*?",
            "*It* he / she ga oʻxshaydi. Qaysi yordamchi? *rain* ning qaysi shakli?",
          ],
          why: [
            "**It → has**, + V3 **rained**. *all day* = from the morning until now.",
            "**It → has**, + V3 **rained**. *all day* = ertalabdan hozirgacha.",
          ],
          tr: "Kun boʻyi yomgʻir yogʻdi.",
        },
      ],
    },

    /* ───────────── Exercise 3 ───────────── */
    {
      id: "pp-e3",
      title: ["Make it negative or a question", "Inkor yoki soʻroq gapga aylantiring"],
      instr: ["Rewrite the sentence as the task says.", "Gapni topshiriqda aytilganidek qayta yozing."],
      questions: [
        {
          id: "pp-e3-q1",
          kind: "full",
          prompt: "Negative: I have finished the book.",
          accepted: ["I haven't finished the book.", "I have not finished the book.", "I've not finished the book."],
          hint: [
            "Add *not* to *have*. Does *finished* change?",
            "*have* ga *not* qoʻshing. *finished* oʻzgaradimi?",
          ],
          why: [
            "**have + not = haven't.** The V3 **finished** stays.",
            "**have + not = haven't.** V3 **finished** oʻzgarmaydi.",
          ],
          tr: "Men kitobni tugatmadim.",
        },
        {
          id: "pp-e3-q2",
          kind: "full",
          prompt: "Negative: She has called her grandmother.",
          accepted: ["She hasn't called her grandmother.", "She has not called her grandmother."],
          hint: [
            "*she* → has. Put *not* with it.",
            "*she* → has. Unga *not* qoʻshing.",
          ],
          why: [
            "**has + not = hasn't.** *called* stays V3.",
            "**has + not = hasn't.** *called* V3 boʻlib qoladi.",
          ],
          tr: "U buvisiga qoʻngʻiroq qilmadi.",
        },
        {
          id: "pp-e3-q3",
          kind: "full",
          prompt: "Question: You have been to Tashkent.",
          accepted: ["Have you been to Tashkent?", "Have you ever been to Tashkent?"],
          hint: [
            "Which word moves to the front? Don't use *do* or *did*.",
            "Qaysi soʻz gap boshiga chiqadi? *do* yoki *did* ishlatmang.",
          ],
          why: [
            "**Have** goes before the subject: **Have you been** to Tashkent?",
            "**Have** egadan oldinga chiqadi: **Have you been** to Tashkent?",
          ],
          tr: "Siz Toshkentda boʻlganmisiz?",
        },
        {
          id: "pp-e3-q4",
          kind: "full",
          prompt: "Question: Javohir has done his homework.",
          accepted: ["Has Javohir done his homework?"],
          hint: [
            "Javohir = he. Move his helper to the front.",
            "Javohir = he. Uning yordamchi feʼlini gap boshiga chiqaring.",
          ],
          why: [
            "**Has** + Javohir + **done**? The V3 *done* stays.",
            "**Has** + Javohir + **done**? V3 *done* oʻzgarmaydi.",
          ],
          tr: "Javohir uy vazifasini qildimi?",
        },
        {
          id: "pp-e3-q5",
          kind: "full",
          prompt: "Question with 'How long': They have lived in Samarkand. (ask how long)",
          accepted: ["How long have they lived in Samarkand?"],
          hint: [
            "Start with *How long*, then the helper, then the subject.",
            "*How long* bilan boshlang, keyin yordamchi, keyin ega.",
          ],
          why: [
            "**How long + have + they + lived** + the rest?",
            "**How long + have + they + lived** + qolgan qism?",
          ],
          tr: "Ular Samarqandda qancha vaqtdan beri yashaydi?",
        },
        {
          id: "pp-e3-q6",
          kind: "full",
          prompt: "Short answer (yes): Has your sister arrived?",
          accepted: ["Yes, she has."],
          hint: [
            "Answer with the helper, not with the V3. Who is *your sister*?",
            "V3 bilan emas, yordamchi feʼl bilan javob bering. *your sister* kim?",
          ],
          why: [
            "*your sister* = **she**. Short answer: **Yes, she has.** (not ~~Yes, she has arrived~~ or ~~Yes, she's~~)",
            "*your sister* = **she**. Qisqa javob: **Yes, she has.** (~~Yes, she has arrived~~ yoki ~~Yes, she's~~ emas)",
          ],
          tr: "Ha, keldi.",
        },
      ],
    },

    /* ───────────── Exercise 4 ───────────── */
    {
      id: "pp-e4",
      title: ["ever, never, just, already, yet", "ever, never, just, already, yet"],
      instr: ["Choose the right signal word.", "Toʻgʻri belgi soʻzni tanlang."],
      questions: [
        {
          id: "pp-e4-q1",
          kind: "choose",
          prompt: "Have you ___ ridden a horse?",
          options: ["ever", "yet", "already"],
          accepted: ["ever"],
          hint: [
            "It's a question about life experience: 'at any time in your life'.",
            "Bu hayotiy tajriba haqidagi savol: 'hayotingizda biror marta'.",
          ],
          why: [
            "**ever** = at any time until now. It goes before the V3 in questions.",
            "**ever** = shu paytgacha biror marta. Soʻroq gapda V3 dan oldin turadi.",
          ],
          tr: "Hech otga minganmisiz?",
        },
        {
          id: "pp-e4-q2",
          kind: "choose",
          prompt: "I haven't packed my bag ___.",
          options: ["yet", "already", "just"],
          accepted: ["yet"],
          hint: [
            "The sentence is negative, and the word is at the end.",
            "Gap inkor, soʻz esa oxirida turibdi.",
          ],
          why: [
            "**yet** is for negatives and questions, at the end: I'm still going to do it.",
            "**yet** inkor va soʻroq uchun, oxirida: hali qilmoqchiman.",
          ],
          tr: "Sumkamni hali yigʻmadim.",
        },
        {
          id: "pp-e4-q3",
          kind: "choose",
          prompt: "Don't worry, I've ___ bought the tickets.",
          options: ["already", "yet", "ever"],
          accepted: ["already"],
          hint: [
            "A positive sentence: it's done, sooner than you thought.",
            "Darak gap: siz oʻylagandan tezroq bajarilgan.",
          ],
          why: [
            "**already** = done, sooner than expected. *yet* can't be in a positive sentence.",
            "**already** = kutilganidan tezroq bajarilgan. *yet* darak gapda kelmaydi.",
          ],
          tr: "Xavotir olmang, chiptalarni allaqachon sotib oldim.",
        },
        {
          id: "pp-e4-q4",
          kind: "choose",
          prompt: "My grandfather has ___ used a smartphone. He doesn't like them.",
          options: ["never", "ever", "yet"],
          accepted: ["never"],
          hint: [
            "The meaning is negative, but there is no *not* in the sentence.",
            "Maʼnosi inkor, lekin gapda *not* yoʻq.",
          ],
          why: [
            "**never** = not at any time. It makes the sentence negative by itself.",
            "**never** = hech qachon. U gapni oʻzi inkor qiladi.",
          ],
          tr: "Bobom hech qachon smartfon ishlatmagan. Ularni yoqtirmaydi.",
        },
        {
          id: "pp-e4-q5",
          kind: "choose",
          prompt: "– Where's Dad? – He's ___ gone out. You can still catch him!",
          options: ["just", "yet", "ever"],
          accepted: ["just"],
          hint: [
            "It happened a moment ago.",
            "Bu hozirgina boʻldi.",
          ],
          why: [
            "**just** = a very short time ago. That's why you can still catch him.",
            "**just** = hozirgina. Shuning uchun uni hali ham ushlab qolishingiz mumkin.",
          ],
          tr: "– Dadam qayerda? – Hozirgina chiqib ketdi. Hali yetib olasan!",
        },
        {
          id: "pp-e4-q6",
          kind: "choose",
          prompt: "Has the teacher checked our tests ___?",
          options: ["yet", "already", "never"],
          accepted: ["yet"],
          hint: [
            "A question, and the word is at the end.",
            "Soʻroq gap, soʻz esa oxirida.",
          ],
          why: [
            "In questions at the end → **yet** (= until now).",
            "Soʻroq gapning oxirida → **yet** (= shu paytgacha).",
          ],
          tr: "Oʻqituvchi testlarimizni tekshirdimi?",
        },
      ],
    },

    /* ───────────── Exercise 5 ───────────── */
    {
      id: "pp-e5",
      title: ["for or since?", "for mi yoki since mi?"],
      instr: ["Type for or since.", "for yoki since ni yozing."],
      questions: [
        {
          id: "pp-e5-q1",
          kind: "type",
          prompt: "I have known Aziz ___ 2015.",
          accepted: ["since"],
          hint: [
            "Is *2015* a period of time or the point when it started?",
            "*2015* vaqt oraligʻimi yoki boshlangan nuqtami?",
          ],
          why: [
            "*2015* is a **point** (when it started) → **since**.",
            "*2015* – **nuqta** (boshlangan vaqt) → **since**.",
          ],
          tr: "Men Azizni 2015-yildan beri taniyman.",
        },
        {
          id: "pp-e5-q2",
          kind: "type",
          prompt: "She has been ill ___ three days.",
          accepted: ["for"],
          hint: [
            "*three days* = how long?",
            "*three days* = qancha vaqt?",
          ],
          why: [
            "*three days* is a **period** → **for**.",
            "*three days* – **oraliq** → **for**.",
          ],
          tr: "U uch kundan beri kasal.",
        },
        {
          id: "pp-e5-q3",
          kind: "type",
          prompt: "We have waited here ___ half past eight!",
          accepted: ["since"],
          hint: [
            "*half past eight* is a time on the clock. Period or point?",
            "*half past eight* soatdagi vaqt. Oraliqmi yoki nuqtami?",
          ],
          why: [
            "A time on the clock is a **point** → **since**.",
            "Soatdagi vaqt – **nuqta** → **since**.",
          ],
          tr: "Biz bu yerda sakkiz yarimdan beri kutyapmiz!",
        },
        {
          id: "pp-e5-q4",
          kind: "type",
          prompt: "They have had this car ___ ages.",
          accepted: ["for"],
          hint: [
            "*ages* = a very long time. Period or point?",
            "*ages* = juda uzoq vaqt. Oraliqmi yoki nuqtami?",
          ],
          why: [
            "*ages* is a (long) **period** → **for**.",
            "*ages* – (uzun) **oraliq** → **for**.",
          ],
          tr: "Bu mashina ularda juda uzoq vaqtdan beri bor.",
        },
        {
          id: "pp-e5-q5",
          kind: "type",
          prompt: "I have played football ___ I was six.",
          accepted: ["since"],
          hint: [
            "*I was six* tells us when it started.",
            "*I was six* qachon boshlanganini bildiradi.",
          ],
          why: [
            "*since I was six* = from the moment I was six → **since**.",
            "*since I was six* = olti yoshligimdan beri → **since**.",
          ],
          tr: "Olti yoshligimdan beri futbol oʻynayman.",
        },
        {
          id: "pp-e5-q6",
          kind: "type",
          prompt: "My parents have been married ___ twenty years.",
          accepted: ["for"],
          hint: [
            "*twenty years* answers 'how long?'",
            "*twenty years* 'qancha vaqt?' savoliga javob beradi.",
          ],
          why: [
            "*twenty years* is a **period** → **for**.",
            "*twenty years* – **oraliq** → **for**.",
          ],
          tr: "Ota-onam yigirma yildan beri turmush qurgan.",
        },
      ],
    },

    /* ───────────── Exercise 6 ───────────── */
    {
      id: "pp-e6",
      title: ["been or gone?", "been mi yoki gone mi?"],
      instr: ["Choose been or gone.", "been yoki gone ni tanlang."],
      questions: [
        {
          id: "pp-e6-q1",
          kind: "choose",
          prompt: "Javohir isn't at home. He has ___ to the gym.",
          options: ["gone", "been"],
          accepted: ["gone"],
          hint: [
            "Is Javohir there now, or did he come back?",
            "Javohir hozir oʻsha yerdami yoki qaytib keldimi?",
          ],
          why: [
            "He is at the gym **now** → **gone**.",
            "U **hozir** sport zalida → **gone**.",
          ],
          tr: "Javohir uyda emas. U sport zaliga ketgan.",
        },
        {
          id: "pp-e6-q2",
          kind: "choose",
          prompt: "I have ___ to Bukhara twice. It's beautiful!",
          options: ["been", "gone"],
          accepted: ["been"],
          hint: [
            "The speaker is here now, telling us about the trip.",
            "Gapiruvchi hozir shu yerda, sayohat haqida aytib beryapti.",
          ],
          why: [
            "I went and **came back**, twice → **been** (experience).",
            "Bordim va **qaytib keldim**, ikki marta → **been** (tajriba).",
          ],
          tr: "Men Buxoroda ikki marta boʻlganman. U juda chiroyli!",
        },
        {
          id: "pp-e6-q3",
          kind: "choose",
          prompt: "– Have you ever ___ to a concert? – Yes, lots of times.",
          options: ["been", "gone"],
          accepted: ["been"],
          hint: [
            "*ever* + experience. The person came back from the concerts.",
            "*ever* + tajriba. Odam konsertlardan qaytib kelgan.",
          ],
          why: [
            "Experience questions use **been**: *Have you ever been to…?*",
            "Tajriba haqidagi savollarda **been** ishlatiladi: *Have you ever been to…?*",
          ],
          tr: "– Hech konsertga borganmisiz? – Ha, koʻp marta.",
        },
        {
          id: "pp-e6-q4",
          kind: "choose",
          prompt: "My parents have ___ to Turkey. They're coming back on Sunday.",
          options: ["gone", "been"],
          accepted: ["gone"],
          hint: [
            "Are the parents back yet?",
            "Ota-onalar qaytib kelishdimi?",
          ],
          why: [
            "They are in Turkey **now** and come back on Sunday → **gone**.",
            "Ular **hozir** Turkiyada, yakshanba kuni qaytishadi → **gone**.",
          ],
          tr: "Ota-onam Turkiyaga ketgan. Ular yakshanba kuni qaytib kelishadi.",
        },
      ],
    },

    /* ───────────── Exercise 7 ───────────── */
    {
      id: "pp-e7",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one. For 'right or wrong', choose.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing. 'Toʻgʻri yoki xato' savollarida tanlang."],
      questions: [
        {
          id: "pp-e7-q1",
          kind: "mistake",
          prompt: "She have visited her aunt in Namangan.",
          badIndex: 1,
          accepted: ["has"],
          hint: [
            "Check the helper verb. Who is the subject?",
            "Yordamchi feʼlni tekshiring. Ega kim?",
          ],
          why: [
            "*she* → **has**, not *have*.",
            "*she* → **has**, *have* emas.",
          ],
          tr: "U Namangandagi xolasinikiga borib kelgan.",
        },
        {
          id: "pp-e7-q2",
          kind: "mistake",
          prompt: "I have wrote three emails today.",
          badIndex: 2,
          accepted: ["written"],
          hint: [
            "After *have*, which form of the verb? *wrote* is V2.",
            "*have* dan keyin feʼlning qaysi shakli? *wrote* – V2.",
          ],
          why: [
            "have + **V3**: write – wrote – **written**.",
            "have + **V3**: write – wrote – **written**.",
          ],
          tr: "Bugun uchta email yozdim.",
        },
        {
          id: "pp-e7-q3",
          kind: "mistake",
          prompt: "We have lived here since ten years.",
          badIndex: 4,
          accepted: ["for"],
          hint: [
            "*ten years* is a period of time. Which word goes with a period?",
            "*ten years* – vaqt oraligʻi. Oraliq bilan qaysi soʻz keladi?",
          ],
          why: [
            "A period → **for**: *for ten years*.",
            "Oraliq → **for**: *for ten years*.",
          ],
          tr: "Biz bu yerda oʻn yildan beri yashaymiz.",
        },
        {
          id: "pp-e7-q4",
          kind: "mistake",
          prompt: "We have know each other since primary school.",
          badIndex: 2,
          accepted: ["known"],
          hint: [
            "After *have*, which form of the verb do we need? Is *know* that form?",
            "*have* dan keyin feʼlning qaysi shakli kerak? *know* oʻsha shaklmi?",
          ],
          why: [
            "have + **V3**: know – knew – **known**.",
            "have + **V3**: know – knew – **known**.",
          ],
          tr: "Biz bir-birimizni boshlangʻich maktabdan beri taniymiz.",
        },
        {
          id: "pp-e7-q5",
          kind: "rightwrong",
          prompt: "I have seen a great film last night.",
          accepted: ["wrong"],
          hint: [
            "Look at the time words at the end. Is that time finished?",
            "Oxiridagi vaqt soʻzlariga qarang. U vaqt tugaganmi?",
          ],
          why: [
            "*last night* is a finished time → past simple: *I **saw** a great film last night.*",
            "*last night* – tugagan vaqt → Past Simple: *I saw a great film last night.*",
          ],
          tr: "Kecha kechqurun zoʻr film koʻrdim.",
        },
        {
          id: "pp-e7-q6",
          kind: "rightwrong",
          prompt: "Malika has just finished her piano lesson.",
          accepted: ["right"],
          hint: [
            "Check: has or have? V3? Where is *just*?",
            "Tekshiring: has mi yoki have mi? V3 mi? *just* qayerda?",
          ],
          why: [
            "Malika → **has**, **just** before the V3, **finished** = V3. All correct.",
            "Malika → **has**, **just** V3 dan oldin, **finished** = V3. Hammasi toʻgʻri.",
          ],
          tr: "Malika fortepiano darsini hozirgina tugatdi.",
        },
        {
          id: "pp-e7-q7",
          kind: "rightwrong",
          prompt: "I live in this flat since 2020.",
          accepted: ["wrong"],
          hint: [
            "It started in 2020 and it is still true. Which tense do we need?",
            "Bu 2020-yilda boshlangan va hali ham toʻgʻri. Qaysi zamon kerak?",
          ],
          why: [
            "The '…dan beri' trap! Right: *I **have lived** in this flat since 2020.*",
            "'…dan beri' tuzogʻi! Toʻgʻrisi: *I have lived in this flat since 2020.*",
          ],
          tr: "Men 2020-yildan beri shu kvartirada yashayman.",
        },
      ],
    },

    /* ───────────── Exercise 8 ───────────── */
    {
      id: "pp-e8",
      title: ["Word order", "Soʻz tartibi"],
      instr: ["Put the words in the right order.", "Soʻzlarni toʻgʻri tartibda joylashtiring."],
      questions: [
        {
          id: "pp-e8-q1",
          kind: "order",
          prompt: "been / never / I / have / to / Khiva",
          words: ["been", "never", "I", "have", "to", "Khiva"],
          accepted: ["I have never been to Khiva."],
          hint: [
            "Subject + have + … + V3. Where does *never* go?",
            "Ega + have + … + V3. *never* qayerga qoʻyiladi?",
          ],
          why: [
            "**I have never been** to Khiva: *never* goes between *have* and the V3.",
            "**I have never been** to Khiva: *never* *have* va V3 orasida turadi.",
          ],
          tr: "Men hech qachon Xivada boʻlmaganman.",
        },
        {
          id: "pp-e8-q2",
          kind: "order",
          prompt: "you / ever / have / sushi / eaten",
          words: ["you", "ever", "have", "sushi", "eaten"],
          accepted: ["Have you ever eaten sushi?"],
          hint: [
            "It's a question. What comes first?",
            "Bu soʻroq gap. Birinchi nima keladi?",
          ],
          why: [
            "**Have** + you + **ever** + **eaten** + sushi?",
            "**Have** + you + **ever** + **eaten** + sushi?",
          ],
          tr: "Hech sushi yeganmisiz?",
        },
        {
          id: "pp-e8-q3",
          kind: "order",
          prompt: "yet / hasn't / the / arrived / bus",
          words: ["yet", "hasn't", "the", "arrived", "bus"],
          accepted: ["The bus hasn't arrived yet."],
          hint: [
            "Start with the subject. *yet* goes at the end.",
            "Egadan boshlang. *yet* oxiriga qoʻyiladi.",
          ],
          why: [
            "**The bus hasn't arrived yet.** Subject + hasn't + V3 + yet.",
            "**The bus hasn't arrived yet.** Ega + hasn't + V3 + yet.",
          ],
          tr: "Avtobus hali kelmadi.",
        },
        {
          id: "pp-e8-q4",
          kind: "order",
          prompt: "long / you / how / known / have / her",
          words: ["long", "you", "how", "known", "have", "her"],
          accepted: ["How long have you known her?"],
          hint: [
            "Start with the question words *How long*.",
            "*How long* soʻroq soʻzlari bilan boshlang.",
          ],
          why: [
            "**How long** + have + you + **known** + her?",
            "**How long** + have + you + **known** + her?",
          ],
          tr: "Uni qancha vaqtdan beri taniysiz?",
        },
      ],
    },

    /* ───────────── Exercise 9 ───────────── */
    {
      id: "pp-e9",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English.", "Gapni ingliz tilida yozing."],
      questions: [
        {
          id: "pp-e9-q1",
          kind: "translate",
          prompt: "Men Samarqandda boʻlganman.",
          accepted: ["I have been to Samarkand.", "I've been to Samarkand.", "I have been in Samarkand.", "I've been in Samarkand."],
          hint: [
            "*boʻlganman* = experience, no date. Which tense? *go* or *be*?",
            "*boʻlganman* = tajriba, sanasiz. Qaysi zamon? *go* mi yoki *be* mi?",
          ],
          why: [
            "Experience → **I have been to** Samarkand. (*-ganman* ≈ have + V3.)",
            "Tajriba → **I have been to** Samarkand. (*-ganman* ≈ have + V3.)",
          ],
          tr: "I have been to Samarkand.",
        },
        {
          id: "pp-e9-q2",
          kind: "translate",
          prompt: "Biz bu yerda besh yildan beri yashaymiz.",
          accepted: ["We have lived here for five years.", "We've lived here for five years.", "We have lived here for 5 years.", "We've lived here for 5 years.", "We have been living here for five years.", "We've been living here for five years."],
          hint: [
            "Careful: Uzbek uses the present here, but English doesn't. *besh yil* – for or since?",
            "Ehtiyot boʻling: oʻzbekcha bu yerda hozirgi zamon, inglizcha esa yoʻq. *besh yil* – for mi yoki since mi?",
          ],
          why: [
            "'…dan beri' → **have lived**. *five years* is a period → **for**.",
            "'…dan beri' → **have lived**. *five years* – oraliq → **for**.",
          ],
          tr: "We have lived here for five years.",
        },
        {
          id: "pp-e9-q3",
          kind: "translate",
          prompt: "U hali uy vazifasini qilmadi.",
          accepted: ["He hasn't done his homework yet.", "She hasn't done her homework yet.", "He has not done his homework yet.", "She has not done her homework yet."],
          hint: [
            "*hali … -madi* = not until now. Which signal word goes at the end?",
            "*hali … -madi* = shu paytgacha yoʻq. Oxiriga qaysi belgi soʻz qoʻyiladi?",
          ],
          why: [
            "**He / She hasn't done** his / her homework **yet**. (*U* can be he or she.)",
            "**He / She hasn't done** his / her homework **yet**. (*U* – he ham, she ham boʻlishi mumkin.)",
          ],
          tr: "He hasn't done his homework yet.",
        },
        {
          id: "pp-e9-q4",
          kind: "translate",
          prompt: "Telefonimni yoʻqotib qoʻydim!",
          accepted: ["I have lost my phone!", "I've lost my phone!", "I have lost my phone.", "I've lost my phone."],
          hint: [
            "No time is said, and the result is now: you don't have the phone.",
            "Vaqt aytilmagan, natija esa hozir: telefoningiz yoʻq.",
          ],
          why: [
            "A result now → **I have lost** my phone. lose – lost – **lost**.",
            "Hozirgi natija → **I have lost** my phone. lose – lost – **lost**.",
          ],
          tr: "I have lost my phone!",
        },
      ],
    },
  ],
};
