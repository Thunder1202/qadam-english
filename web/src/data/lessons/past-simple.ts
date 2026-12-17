import type { Lesson } from "../../lib/types";

/* B1 · Lesson 5 · Past Simple.
   Source: plan/samples/b1-05-past-simple.md (owner-approved). Content kept as written. */

export const lesson: Lesson = {
  id: "past-simple",
  n: 5,
  title: ["Past Simple", "Oʻtgan oddiy zamon"],
  summary: [
    "Talk about finished actions in the past: *I went*, *I didn't go*, *Did you go?*, and *was / were*.",
    "Oʻtmishda tugagan ishlar haqida gapirishni oʻrganasiz: *I went*, *I didn't go*, *Did you go?* va *was / were*.",
  ],

  glossary: {
    // 1. What is it?
    past: "oʻtmish",
    finished: "tugagan",
    action: "ish-harakat",
    happen: "sodir boʻlmoq",
    over: "tugadi, oʻtib ketdi",
    form: "shakl",
    // 2. How it's built
    subject: "ega",
    verb: "feʼl",
    regular: "toʻgʻri (qoidali)",
    irregular: "notoʻgʻri (qoidasiz)",
    "base form": "feʼlning 1-shakli",
    "past form": "feʼlning 2-shakli",
    "the rest": "gapning qolgan qismi",
    "learn by heart": "yod olmoq",
    // 3. Positive → Negative → Question
    positive: "darak gap",
    negative: "inkor gap",
    question: "soʻroq gap",
    "helper verb": "yordamchi feʼl",
    move: "koʻchmoq, siljimoq",
    front: "boshi, oldi",
    "goes back": "qaytadi",
    // 4. Short answers and wh- questions
    "short answer": "qisqa javob",
    "question word": "soʻroq soʻzi",
    repeat: "takrorlamoq",
    because: "chunki",
    // 5. Exceptions and spelling
    spelling: "imlo, yozilish",
    rule: "qoida",
    vowel: "unli (a, e, i, o, u)",
    consonant: "undosh",
    double: "ikkilantirmoq",
    sound: "tovush",
    syllable: "boʻgʻin",
    stress: "urgʻu",
    voiced: "jarangli",
    voiceless: "jarangsiz",
    // 6. When we use it
    "one after another": "ketma-ket",
    habit: "odat",
    story: "hikoya",
    state: "holat",
    "used to be": "avval … edi",
    // 7. Signal words
    "signal word": "belgi soʻz",
    ago: "…oldin",
    last: "oʻtgan",
    "the day before yesterday": "oʻtgan kuni (kechadan oldingi kun)",
    // 8. English vs Uzbek
    ending: "qoʻshimcha",
    person: "shaxs",
    "word order": "soʻz tartibi",
    drop: "tushirib qoldirmoq",
  },

  sections: [
    /* ───────────── 0 + 1. What is it? ───────────── */
    {
      id: "what",
      title: ["What is it? (the big idea)", "Bu nima? (asosiy gʻoya)"],
      blocks: [
        {
          t: "note",
          tone: "tip",
          en: "**Before you start: you already know most of this!** In lesson 2 you learned **do / does / don't / doesn't**: *She **doesn't** play. **Does** she play?* The past simple works in **the same way**. Only **do / does** changes to **did**: *She **didn't** play. **Did** she play?* And in lesson 1 you learned **was / were**. That is the past of *be*, and it is part of this lesson too.",
          uz: "**Boshlashdan oldin: buning koʻp qismini allaqachon bilasiz!** 2-darsda siz **do / does / don't / doesn't** ni oʻrgangansiz: *She doesn't play. Does she play?* Past Simple ham **xuddi shunday** ishlaydi, faqat **do / does** oʻrniga **did** keladi: *She didn't play. Did she play?* 1-darsda esa **was / were** ni oʻrgangansiz. Bu *be* feʼlining oʻtgan zamoni, u ham shu darsning bir qismi.",
        },
        {
          t: "words",
          items: [
            ["past", "oʻtmish"],
            ["finished", "tugagan"],
            ["action", "ish-harakat"],
            ["happen", "sodir boʻlmoq"],
            ["over", "tugadi, oʻtib ketdi"],
            ["form", "shakl"],
          ],
        },
        {
          t: "p",
          en: "The **past simple** tells us about actions that **started and finished in the past**. The time is over. It is not happening now.",
          uz: "**Past Simple** (oddiy oʻtgan zamon) oʻtmishda **boshlanib, oʻtmishda tugagan** ishlar haqida gapiradi. U vaqt allaqachon oʻtib ketgan. Bu ish hozir boʻlayotgani yoʻq.",
        },
        {
          t: "table",
          caption: ["PAST ──●──●── NOW ── FUTURE", "OʻTMISH ──●──●── HOZIR ── KELAJAK"],
          head: ["When?", "What happened?", ""],
          rows: [
            ["last year", "We went to Khiva.", "(finished)"],
            ["yesterday", "I cleaned my room.", "(finished)"],
          ],
        },
        {
          t: "example",
          en: "I **cleaned** my room yesterday.",
          uz: "Kecha xonamni yigʻishtirdim.",
          why: [
            "*Yesterday* is over. The cleaning started and finished yesterday. It is not happening now, so we use the past simple: **cleaned**.",
            "*Yesterday* (kecha) oʻtib ketgan. Yigʻishtirish kecha boshlanib, kecha tugagan. Hozir davom etmayapti, shuning uchun Past Simple: **cleaned**.",
          ],
        },
        {
          t: "example",
          en: "We **went** to Khiva last year.",
          uz: "Oʻtgan yili Xivaga bordik.",
          why: [
            "*Last year* is a finished time. **went** is the past of **go**.",
            "*Last year* (oʻtgan yil) – tugagan vaqt. **went** – **go** feʼlining oʻtgan zamon shakli.",
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**The best news:** in the past simple, the verb has **one form for everybody**. *I worked, you worked, he worked, she worked, we worked, they worked.* There is no **-s** for he / she / it, like in the present simple.",
          uz: "**Eng yaxshi xabar:** Past Simple da feʼl **hamma uchun bitta shaklda** boʻladi: *I worked, you worked, he worked, she worked, we worked, they worked.* Present Simple dagidek he / she / it uchun **-s** qoʻshilmaydi.",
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
            ["subject", "ega"],
            ["verb", "feʼl"],
            ["regular", "toʻgʻri (qoidali)"],
            ["irregular", "notoʻgʻri (qoidasiz)"],
            ["base form", "feʼlning 1-shakli"],
            ["past form", "feʼlning 2-shakli"],
            ["the rest", "gapning qolgan qismi"],
            ["learn by heart", "yod olmoq"],
          ],
        },
        {
          t: "formula",
          title: ["The formula (positive sentence)", "Formula (darak gap)"],
          rows: [
            {
              form: "+",
              formula: "Subject + verb in the past (V2) + the rest",
              example: "Malika **watched** a film last night.",
              uz: "Ega + feʼlning oʻtgan zamon shakli (V2) + gapning qolgan qismi",
            },
          ],
        },
        {
          t: "table",
          head: ["Subject", "Verb in the past (V2)", "The rest", "🇺🇿"],
          rows: [
            ["Malika", "**watched**", "a film last night.", "Malika kecha kechqurun film koʻrdi."],
            ["My brother", "**played**", "football after school.", "Akam darsdan keyin futbol oʻynadi."],
            ["We", "**went**", "to the bazaar on Sunday.", "Yakshanba kuni bozorga bordik."],
            ["I", "**was**", "at home yesterday.", "Kecha uyda edim."],
          ],
        },
        {
          t: "p",
          en: "**Each part of the formula. 1. Subject** = *who* does the action. It can be a word like **I, you, he, she, it, we, they**, or a name or a person: **Aziz, my mum, the children, our teacher**. In English the subject **always** has to be there.",
          uz: "**Formulaning har bir qismi. 1. Ega (subject)** – ishni *kim* qilgani. Bu **I, you, he, she, it, we, they** kabi olmosh yoki ism boʻlishi mumkin: **Aziz, my mum, the children, our teacher**. Ingliz tilida ega **doim** boʻlishi shart.",
        },
        {
          t: "p",
          en: "**2. Verb in the past (V2)** = the action word, in its past form. There are two kinds of verbs:",
          uz: "**2. Oʻtgan zamondagi feʼl (V2)** – ish-harakatni bildiruvchi soʻz, oʻtgan zamon shaklida. Feʼllar ikki xil boʻladi:",
        },
        {
          t: "p",
          en: "**Regular verbs** add **-ed**: *play → play**ed**, watch → watch**ed**, clean → clean**ed***. Most verbs are regular.",
          uz: "**Toʻgʻri feʼllar (regular verbs)** **-ed** oladi: *play → played, watch → watched, clean → cleaned*. Feʼllarning koʻpchiligi toʻgʻri feʼl.",
        },
        {
          t: "p",
          en: "**Irregular verbs** have their **own** past form: *go → **went**, see → **saw**, buy → **bought***. There is no rule for them, so we learn them by heart, like new words. The most important ones are in part 5.",
          uz: "**Notoʻgʻri feʼllar (irregular verbs)** ning **oʻz** oʻtgan zamon shakli bor: *go → went, see → saw, buy → bought*. Ular uchun qoida yoʻq, shuning uchun ularni yangi soʻzlar kabi yod olamiz. Eng muhimlari 5-qismda.",
        },
        {
          t: "p",
          en: "**3. The rest** = more information: **what?** (*a film*), **where?** (*at home, to the bazaar*), **when?** (*yesterday, last night*).",
          uz: "**3. Gapning qolgan qismi** – qoʻshimcha maʼlumot: **nima?** (*a film*), **qayerda / qayerga?** (*at home, to the bazaar*), **qachon?** (*yesterday, last night*).",
        },
        {
          t: "table",
          caption: ["V1 and V2: two names you will see in this lesson", "V1 va V2: bu darsda koʻp uchraydigan ikki nom"],
          head: ["Name", "What it is", "Examples"],
          rows: [
            ["**V1** (base form)", "the verb as it is in the dictionary", "play, go, see, have"],
            ["**V2** (past form)", "the verb in the past simple", "played, went, saw, had"],
          ],
        },
        {
          t: "p",
          en: "**V1** is the base form, the verb as it is in the dictionary (play, go, see, have). **V2** is the past form (played, went, saw, had). You will see these names a lot in this lesson.",
          uz: "**V1** – feʼlning 1-shakli, lugʻatdagi koʻrinishi (play, go, see, have). **V2** – feʼlning 2-shakli, yaʼni oʻtgan zamon shakli (played, went, saw, had). Bu nomlar darsda koʻp uchraydi.",
        },
        {
          t: "note",
          tone: "warn",
          en: "**No -s in the past!** In the present: *She **plays**.* In the past: *She **played**.* (not ~~She playeds~~, not ~~He wents~~)",
          uz: "**Oʻtgan zamonda -s yoʻq!** Hozirgi zamonda: *She plays.* Oʻtgan zamonda: *She played.* (~~She playeds~~ yoki ~~He wents~~ emas.)",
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
            ["helper verb", "yordamchi feʼl"],
            ["move", "koʻchmoq, siljimoq"],
            ["front", "boshi, oldi"],
            ["goes back", "qaytadi"],
          ],
        },

        // ➕ Positive
        {
          t: "formula",
          title: ["➕ Positive", "➕ Darak gap"],
          rows: [
            {
              form: "+",
              formula: "Subject + V2 + the rest",
              example: "I **worked**. You **went**. He **worked**. She **went**.",
              uz: "Ega + V2 + qolgan qism",
            },
          ],
        },
        {
          t: "table",
          head: ["I / you / we / they", "he / she / it"],
          rows: [["I **worked**. You **went**.", "He **worked**. She **went**."]],
        },
        { t: "note", tone: "tip", en: "(The same form for everybody.)", uz: "(Hamma uchun bir xil shakl.)" },
        {
          t: "example",
          en: "I **cleaned** my room yesterday.",
          uz: "Kecha xonamni yigʻishtirdim.",
          why: [
            "*clean* is regular, so we add **-ed**. *Yesterday* is finished, so it's the past.",
            "*clean* – toʻgʻri feʼl, shuning uchun **-ed** qoʻshdik. *Yesterday* oʻtib ketgan, demak oʻtgan zamon.",
          ],
        },
        {
          t: "example",
          en: "Malika **went** to Bukhara last summer.",
          uz: "Malika oʻtgan yozda Buxoroga bordi.",
          why: [
            "*go* is irregular. Its past is **went** (not ~~goed~~). Malika = *she*, but there is **no -s**: in the past, the verb is the same for everybody.",
            "*go* – notoʻgʻri feʼl, oʻtgan zamoni **went** (~~goed~~ emas). Malika = *she*, lekin **-s yoʻq**: oʻtgan zamonda feʼl hamma uchun bir xil.",
          ],
        },
        {
          t: "example",
          en: "My dad **fixed** my bike two days ago.",
          uz: "Dadam ikki kun oldin velosipedimni tuzatdi.",
          why: [
            "*fix* + **-ed** = **fixed**. *Two days ago* tells us it's finished.",
            "*fix* + **-ed** = **fixed**. *Two days ago* (ikki kun oldin) ish tugaganini bildiradi.",
          ],
        },
        {
          t: "example",
          en: "We **were** very happy at the wedding.",
          uz: "Toʻyda juda xursand edik.",
          why: [
            "there is no action here. We say how we felt, so we use *be*. **We → were.** (More about was/were in part 5.)",
            "bu yerda ish-harakat yoʻq, qanday his qilganimizni aytyapmiz, shuning uchun *be* ishlatamiz. **We → were.** (was/were haqida 5-qismda batafsil.)",
          ],
        },

        // ➖ Negative
        {
          t: "formula",
          title: ["➖ Negative", "➖ Inkor gap"],
          rows: [
            {
              form: "-",
              formula: "Subject + **didn't** (did not) + **V1** + the rest",
              example: "I **didn't work**. She **didn't work**.",
              uz: "Ega + didn't (did not) + V1 + qolgan qism",
            },
          ],
        },
        {
          t: "table",
          head: ["I / you / we / they", "he / she / it"],
          rows: [["I **didn't work**.", "She **didn't work**."]],
        },
        {
          t: "steps",
          title: ["Step by step", "Qadamma-qadam"],
          en: [
            "Take the positive sentence: *She **went** to school.*",
            "Put **didn't** after the subject: *She **didn't** … to school.*",
            "Put the verb back into **V1**: went → **go**. *She **didn't go** to school.*",
          ],
          uz: [
            "Darak gapni oling: *She went to school.*",
            "Egadan keyin **didn't** qoʻying: *She didn't … to school.*",
            "Feʼlni **1-shaklga** qaytaring: went → **go**. *She didn't go to school.*",
          ],
        },
        {
          t: "example",
          en: "I **didn't clean** my room.",
          uz: "Xonamni yigʻishtirmadim.",
          why: [
            "**didn't** already shows the past, so the verb stays **clean**, not ~~cleaned~~.",
            "**didn't** oʻtgan zamonni allaqachon koʻrsatyapti, shuning uchun feʼl **clean** boʻlib qoladi, ~~cleaned~~ emas.",
          ],
        },
        {
          t: "example",
          en: "Malika **didn't go** to school yesterday.",
          uz: "Malika kecha maktabga bormadi.",
          why: [
            "**went** goes back to **go** after didn't. And it's **didn't** for Malika (she), not ~~doesn't~~: in the past, there is no doesn't.",
            "didn't dan keyin **went** yana **go** ga qaytadi. Malika (she) uchun ham **didn't**, ~~doesn't~~ emas: oʻtgan zamonda doesn't yoʻq.",
          ],
        },
        {
          t: "example",
          en: "We **didn't have** time.",
          uz: "Vaqtimiz boʻlmadi.",
          why: [
            "**had** is the past of **have**. After didn't, we use **have**.",
            "**had** – **have** ning oʻtgan zamoni. didn't dan keyin **have** ishlatamiz.",
          ],
        },

        // ❓ Question
        {
          t: "formula",
          title: ["❓ Question", "❓ Soʻroq gap"],
          rows: [
            {
              form: "?",
              formula: "**Did** + subject + **V1** + the rest?",
              example: "**Did** you **work**? **Did** she **work**?",
              uz: "Did + ega + V1 + qolgan qism?",
            },
          ],
        },
        {
          t: "table",
          head: ["I / you / we / they", "he / she / it"],
          rows: [["**Did** you **work**?", "**Did** she **work**?"]],
        },
        {
          t: "steps",
          title: ["Step by step", "Qadamma-qadam"],
          en: [
            "Take the positive sentence: *She **went** to the park.*",
            "Put **Did** at the front, before the subject: ***Did** she … to the park?*",
            "Put the verb back into **V1**: went → **go**. ***Did** she **go** to the park?*",
          ],
          uz: [
            "Darak gapni oling: *She went to the park.*",
            "Gap boshiga, egadan oldin **Did** qoʻying: *Did she … to the park?*",
            "Feʼlni **1-shaklga** qaytaring: went → **go**. *Did she go to the park?*",
          ],
        },
        {
          t: "example",
          en: "**Did** you **clean** your room?",
          uz: "Xonangni yigʻishtirdingmi?",
          why: [
            "**Did** comes first and shows the past. The verb stays **clean**.",
            "**Did** birinchi keladi va oʻtgan zamonni koʻrsatadi. Feʼl **clean** boʻlib qoladi.",
          ],
        },
        {
          t: "example",
          en: "**Did** Malika **go** to Bukhara?",
          uz: "Malika Buxoroga bordimi?",
          why: [
            "not ~~Did Malika went~~. *Did* already says \"past\", so we don't need *went*.",
            "~~Did Malika went~~ emas. *Did* \"oʻtgan zamon\" deb aytib boʻldi, shuning uchun *went* kerak emas.",
          ],
        },
        {
          t: "example",
          en: "**Did** they **enjoy** the trip?",
          uz: "Sayohat ularga yoqdimi?",
          why: [
            "*they* or *she*, it's always **Did**. In the past there is no *Do / Does*.",
            "*they* boʻlsin, *she* boʻlsin – doim **Did**. Oʻtgan zamonda *Do / Does* yoʻq.",
          ],
        },

        // 🔍 What's the difference?
        {
          t: "table",
          caption: ["🔍 What's the difference?", "🔍 Farqi nimada?"],
          head: ["", "Formula", "Where is the past?", "Example"],
          rows: [
            ["➕", "Subject + **V2**", "in the **verb**", "She **went** home."],
            ["➖", "Subject + **didn't** + V1", "in **didn't**", "She **didn't go** home."],
            ["❓", "**Did** + subject + V1?", "in **Did**", "**Did** she **go** home?"],
          ],
        },
        {
          t: "diff",
          en: [
            "In the **positive**, the verb itself shows the past: **went, played**.",
            "In the **negative**, we add **didn't** after the subject, and the verb goes back to **V1**: went → didn't **go**.",
            "In the **question**, **Did** moves to the front, before the subject, and the verb goes back to **V1**: went → Did she **go**?",
            "So the difference is: **didn't** stands **after** the subject. **Did** stands **before** the subject.",
            "**The golden rule: only ONE word shows the past.** In the positive, it's the verb. In the negative and the question, it's **did / didn't**. Never both. ~~Did she went?~~ shows the past two times, so it's wrong.",
            "**did / didn't is the same for everybody** (I, you, he, she, it, we, they).",
          ],
          uz: [
            "**Darak gapda** oʻtgan zamonni feʼlning oʻzi koʻrsatadi: **went, played**.",
            "**Inkor gapda** egadan keyin **didn't** qoʻshamiz, feʼl esa **1-shaklga** qaytadi: went → didn't **go**.",
            "**Soʻroq gapda** **Did** gap boshiga, egadan oldinga chiqadi, feʼl **1-shaklga** qaytadi: went → Did she **go**?",
            "Demak farq shunda: **didn't** egadan **keyin** turadi. **Did** egadan **oldin** turadi.",
            "**Oltin qoida: oʻtgan zamonni faqat BITTA soʻz koʻrsatadi.** Darak gapda – feʼl. Inkor va soʻroqda – **did / didn't**. Hech qachon ikkalasi birga emas. ~~Did she went?~~ da oʻtgan zamon ikki marta koʻrsatilgan, shuning uchun xato.",
            "**did / didn't hamma uchun bir xil** (I, you, he, she, it, we, they).",
          ],
        },

        // Present simple → past simple
        {
          t: "table",
          caption: ["Present simple → past simple: what changes?", "Present Simple → Past Simple: nima oʻzgaradi?"],
          head: ["", "Present simple (lesson 2)", "Past simple (now)"],
          rows: [
            ["➕", "She **plays** chess.", "She **played** chess."],
            ["➖", "She **doesn't** play chess.", "She **didn't** play chess."],
            ["❓", "**Does** she play chess?", "**Did** she play chess?"],
          ],
        },
        {
          t: "p",
          en: "Look at the table: **does / doesn't** in the present becomes **did / didn't** in the past. The rest is almost the same: in the negative and the question, the verb is V1 again (*play*).",
          uz: "Jadvalga qarang: hozirgi zamondagi **does / doesn't** oʻtgan zamonda **did / didn't** ga aylanadi. Qolgani deyarli bir xil: inkor va soʻroqda feʼl yana 1-shaklda (*play*).",
        },
      ],
    },

    /* ───────────── 4. Short answers and wh- questions ───────────── */
    {
      id: "more",
      title: ["Short answers and wh- questions", "Qisqa javoblar va soʻroq soʻzli savollar"],
      blocks: [
        {
          t: "words",
          items: [
            ["short answer", "qisqa javob"],
            ["question word", "soʻroq soʻzi"],
            ["repeat", "takrorlamoq"],
            ["because", "chunki"],
          ],
        },
        {
          t: "p",
          en: "**Short answers.** When someone asks a **Did** question, we answer with **did / didn't**. We don't repeat the main verb.",
          uz: "**Qisqa javoblar.** Kimdir **Did** bilan savol bersa, **did / didn't** bilan javob beramiz. Asosiy feʼlni takrorlamaymiz.",
        },
        {
          t: "table",
          head: ["Question", "✅ Yes", "❌ No", "🇺🇿"],
          rows: [
            ["**Did** you see the match?", "Yes, I **did**.", "No, I **didn't**.", "Oʻyinni koʻrdingmi? – Ha, koʻrdim. / Yoʻq, koʻrmadim."],
            ["**Did** Aziz call you?", "Yes, he **did**.", "No, he **didn't**.", "Aziz senga qoʻngʻiroq qildimi? – Ha, qildi. / Yoʻq, qilmadi."],
            ["**Did** they win?", "Yes, they **did**.", "No, they **didn't**.", "Ular yutdimi? – Ha, yutdi. / Yoʻq, yutmadi."],
            ["**Were** you tired? *(be)*", "Yes, I **was**.", "No, I **wasn't**.", "Charchadingmi? – Ha, charchadim. / Yoʻq, charchamadim."],
            ["**Was** the test easy? *(be)*", "Yes, it **was**.", "No, it **wasn't**.", "Test oson edimi? – Ha, oson edi. / Yoʻq, oson emas edi."],
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "**Why** *Yes, I did* and not ~~Yes, I saw~~ or ~~Yes, I did see~~? The question asks with **did**, so the short answer uses **did**. With *was / were* questions, the short answer uses **was / were**.",
          uz: "**Nega** ~~Yes, I saw~~ emas, *Yes, I did*? Savol **did** bilan berilgan, shuning uchun qisqa javob ham **did** bilan. *was / were* bilan berilgan savolga esa **was / were** bilan javob beriladi.",
        },
        {
          t: "formula",
          title: ["Wh- questions (What did you…? Where did she…?)", "Soʻroq soʻzli savollar (What did you…? Where did she…?)"],
          rows: [
            {
              form: "?",
              formula: "Question word + **did** + subject + **V1** + the rest?",
              example: "**Where** did Malika **go** yesterday?",
              uz: "Soʻroq soʻzi + did + ega + V1 + qolgan qism?",
            },
          ],
        },
        {
          t: "table",
          head: ["Question word", "did", "Subject", "V1", "The rest", "🇺🇿"],
          rows: [
            ["**What**", "did", "you", "**eat**", "for lunch?", "Tushlikka nima yeding?"],
            ["**Where**", "did", "Malika", "**go**", "yesterday?", "Malika kecha qayerga bordi?"],
            ["**When**", "did", "the film", "**start**?", "", "Film qachon boshlandi?"],
            ["**Who**", "did", "you", "**meet**", "at the park?", "Parkda kimni uchratding?"],
            ["**Why**", "did", "he", "**leave**", "early?", "U nega erta ketdi?"],
            ["**How**", "did", "you", "**get**", "to school?", "Maktabga qanday bording?"],
            ["**What time**", "did", "they", "**arrive**?", "", "Ular soat nechada yetib kelishdi?"],
          ],
        },
        {
          t: "p",
          en: "**The question word comes first.** Then it's the same as a yes/no question: **did + subject + V1**.",
          uz: "**Soʻroq soʻzi birinchi keladi.** Keyin hammasi oddiy savoldagidek: **did + ega + V1**.",
        },
        {
          t: "p",
          en: "With **be**, we don't use did. The question word goes before **was / were**:",
          uz: "**be** bilan did ishlatilmaydi. Soʻroq soʻzi **was / were** dan oldin keladi.",
        },
        {
          t: "table",
          head: ["Question word", "was / were", "Subject", "The rest", "🇺🇿"],
          rows: [
            ["**Where**", "**were**", "you", "yesterday?", "Kecha qayerda eding?"],
            ["**Why**", "**was**", "Aziz", "late?", "Aziz nega kechikdi?"],
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "**Good to know: \"Who called you?\"** When **who** or **what** is the subject (the person or thing that did the action), we don't use did. The verb stays in the past: ***Who called** you?* (not ~~Who did call you?~~) · ***What happened**?* (not ~~What did happen?~~)",
          uz: "**Bilib qoʻying:** agar **who** yoki **what** ishni *qilgan* kim yoki nima ekanini soʻrasa (yaʼni ega boʻlsa), did ishlatilmaydi, feʼl oʻtgan zamonda qoladi: *Who called you?* = Senga kim qoʻngʻiroq qildi? · *What happened?* = Nima boʻldi?",
        },
      ],
    },

    /* ───────────── 5. Exceptions and spelling ───────────── */
    {
      id: "exceptions",
      title: ["Exceptions and spelling", "Istisnolar va imlo"],
      blocks: [
        {
          t: "words",
          items: [
            ["spelling", "imlo, yozilish"],
            ["rule", "qoida"],
            ["vowel", "unli (a, e, i, o, u)"],
            ["consonant", "undosh"],
            ["double", "ikkilantirmoq"],
            ["sound", "tovush"],
            ["syllable", "boʻgʻin"],
            ["stress", "urgʻu"],
            ["voiced", "jarangli"],
            ["voiceless", "jarangsiz"],
          ],
        },

        // 5a
        {
          t: "table",
          caption: ["5a. Spelling of -ed (4 rules)", "5a. -ed ning yozilishi (4 qoida)"],
          head: ["Rule", "Examples", "🇺🇿 Qoida"],
          rows: [
            ["**1. Most verbs:** add **-ed**", "work → work**ed** · watch → watch**ed** · clean → clean**ed**", "Koʻp feʼllarga shunchaki **-ed** qoʻshiladi."],
            ["**2. Verb ends in -e:** add only **-d**", "like → like**d** · live → live**d** · dance → dance**d**", "Feʼl **-e** bilan tugasa, faqat **-d** qoʻshiladi."],
            ["**3. Consonant + y:** y → **ied**", "study → stud**ied** · try → tr**ied** · cry → cr**ied**", "Undosh + **y** boʻlsa, y → **ied**."],
            ["**but vowel + y:** just **-ed**", "play → play**ed** · stay → stay**ed** · enjoy → enjoy**ed**", "Unli + **y** boʻlsa, y oʻzgarmaydi, faqat **-ed**."],
            ["**4. Short verb, 1 vowel + 1 consonant at the end:** double the last letter", "stop → sto**pp**ed · plan → pla**nn**ed · chat → cha**tt**ed · drop → dro**pp**ed", "Qisqa feʼl bitta unli + bitta undosh bilan tugasa, oxirgi undosh **ikkilanadi**."],
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "**Why double the letter?** It keeps the short sound. *stopped* sounds like \"stopt\". If we wrote ~~stoped~~, it would look like *hoped* (a long \"o\").",
          uz: "**Nega harf ikkilanadi?** Qisqa tovush saqlanib qolishi uchun. *stopped* \"stopt\" deb oʻqiladi. ~~stoped~~ deb yozsak, u *hoped* ga oʻxshab, uzun \"o\" bilan oʻqilardi.",
        },
        {
          t: "steps",
          title: ["When we DON'T double:", "Qachon ikkilanmaydi:"],
          en: [
            "the verb ends in **w, x or y**: snow → snow**ed**, fix → fix**ed**, play → play**ed**",
            "the verb is longer and the stress is at the **start**: **VIS**it → visit**ed**, **O**pen → open**ed**, **LIS**ten → listen**ed**",
            "*travel*: British English **travelled**, American English **traveled**. Both are right.",
          ],
          uz: [
            "feʼl **w, x yoki y** bilan tugasa: snowed, fixed, played",
            "feʼl uzunroq boʻlib, urgʻu **boshida** boʻlsa: **VIS**it → visited, **O**pen → opened, **LIS**ten → listened",
            "*travel*: Britaniya inglizchasida **travelled**, Amerika inglizchasida **traveled**. Ikkalasi ham toʻgʻri.",
          ],
        },

        // 5b
        {
          t: "p",
          en: "**5b. How to say -ed (3 sounds).** **-ed is NOT always said \"ed\".** It has three sounds:",
          uz: "**5b. -ed qanday oʻqiladi (3 xil tovush).** **-ed har doim \"ed\" deb oʻqilmaydi.** Uning uch xil talaffuzi bor:",
        },
        {
          t: "table",
          head: ["Sound", "When", "Examples", "🇺🇿"],
          rows: [
            ["**/t/**", "after voiceless sounds: p, k, f, s, sh, ch", "stop**ped** (stopt) · work**ed** (workt) · wash**ed** · watch**ed** · miss**ed**", "jarangsiz tovushlardan keyin (p, k, f, s, sh, ch): stopped = \"stopt\", worked = \"workt\"."],
            ["**/d/**", "after voiced sounds and vowels: b, g, l, m, n, v, z, r, vowels", "play**ed** (playd) · liv**ed** · clean**ed** · call**ed** · open**ed**", "jarangli tovushlar va unlilardan keyin: played = \"pleyd\", lived = \"livd\"."],
            ["**/ɪd/**", "only after **t** or **d**", "want**ed** (want-id) · need**ed** · visit**ed** · decid**ed** · start**ed**", "faqat **t** yoki **d** dan keyin, bu holda **-ed** alohida boʻgʻin boʻladi: wanted = \"vonted\", needed = \"nided\"."],
          ],
        },
        {
          t: "note",
          tone: "warn",
          en: "Many students say \"play-ed\" or \"work-ed\" with two parts. This is wrong. Only verbs ending in **t** or **d** get an extra syllable.",
          uz: "Koʻp oʻquvchilar \"pley-ed\", \"vork-ed\" deb ikki boʻgʻin qilib aytadi. Bu xato. Faqat **t** yoki **d** bilan tugagan feʼllarda qoʻshimcha boʻgʻin paydo boʻladi.",
        },

        // 5c
        {
          t: "p",
          en: "**5c. Irregular verbs: the 30 you need most.** There is no rule for these. Learn them like new words. Groups help: verbs in one group change in a similar way.",
          uz: "**5c. Notoʻgʻri feʼllar: eng kerakli 30 tasi.** Bularning qoidasi yoʻq, ularni yangi soʻzlar kabi yodlang. Guruhlar yordam beradi: bir guruhdagi feʼllar oʻxshash tarzda oʻzgaradi.",
        },
        {
          t: "table",
          head: ["Group", "V1 (base)", "V2 (past)", "🇺🇿 Maʼnosi"],
          rows: [
            ["**A. No change**", "put", "put", "qoʻymoq"],
            ["", "cut", "cut", "kesmoq"],
            ["", "read", "read *(say \"red\")*", "oʻqimoq"],
            ["**B. -ought / -aught**", "buy", "bought", "sotib olmoq"],
            ["", "bring", "brought", "olib kelmoq"],
            ["", "think", "thought", "oʻylamoq"],
            ["", "teach", "taught", "oʻrgatmoq, dars bermoq"],
            ["**C. i → a**", "begin", "began", "boshlamoq, boshlanmoq"],
            ["", "drink", "drank", "ichmoq"],
            ["", "swim", "swam", "suzmoq"],
            ["", "sit", "sat", "oʻtirmoq"],
            ["", "give", "gave", "bermoq"],
            ["**D. Long sound → short + t**", "sleep", "slept", "uxlamoq"],
            ["", "feel", "felt", "his qilmoq"],
            ["", "leave", "left", "ketmoq, tark etmoq"],
            ["", "meet", "met", "uchrashmoq, uchratmoq"],
            ["**E. → o**", "write", "wrote", "yozmoq"],
            ["", "speak", "spoke", "gapirmoq"],
            ["", "get", "got", "olmoq, boʻlib qolmoq"],
            ["", "forget", "forgot", "unutmoq"],
            ["**F. Learn by heart**", "be", "was / were", "boʻlmoq"],
            ["", "go", "went", "bormoq"],
            ["", "have", "had", "ega boʻlmoq, …i bor boʻlmoq"],
            ["", "do", "did", "qilmoq"],
            ["", "see", "saw", "koʻrmoq"],
            ["", "eat", "ate", "yemoq"],
            ["", "come", "came", "kelmoq"],
            ["", "make", "made", "yasamoq, tayyorlamoq"],
            ["", "say", "said *(say \"sed\")*", "aytmoq"],
            ["", "take", "took", "olmoq, olib ketmoq"],
          ],
        },
        {
          t: "table",
          caption: ["More useful ones", "Yana foydali feʼllar"],
          head: ["V1 (base)", "V2 (past)", "🇺🇿 Maʼnosi"],
          rows: [
            ["know", "knew", "bilmoq"],
            ["tell", "told", "aytib bermoq"],
            ["find", "found", "topmoq"],
            ["run", "ran", "yugurmoq"],
            ["lose", "lost", "yoʻqotmoq"],
            ["win", "won", "yutmoq"],
            ["fly", "flew", "uchmoq"],
            ["hear", "heard", "eshitmoq"],
            ["stand", "stood", "turmoq"],
            ["sell", "sold", "sotmoq"],
            ["send", "sent", "yubormoq"],
            ["wear", "wore", "kiymoq"],
            ["wake up", "woke up", "uygʻonmoq"],
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "**Remember:** irregular verbs are irregular **only in the positive**. In the negative and question we use **did + V1**, so they are easy again: *I **went**. → I didn't **go**. → Did you **go**?*",
          uz: "**Esda tuting:** notoʻgʻri feʼllar **faqat darak gapda** \"notoʻgʻri\". Inkor va soʻroqda **did + V1** ishlatamiz, shuning uchun ular yana oson boʻladi: *I went. → I didn't go. → Did you go?*",
        },

        // 5d
        {
          t: "p",
          en: "**5d. was / were: the past of *be* (link to lesson 1).** *be* is the most special verb. It has **two** past forms, and it **never uses did**.",
          uz: "**5d. was / were: *be* ning oʻtgan zamoni (1-dars bilan bogʻliq).** *be* – eng alohida feʼl. Uning oʻtgan zamonda **ikkita** shakli bor va u **hech qachon did bilan ishlatilmaydi**.",
        },
        {
          t: "table",
          head: ["", "I / he / she / it", "you / we / they", "🇺🇿"],
          rows: [
            ["➕", "I **was** tired.", "They **were** tired.", "Men charchagan edim. · Ular charchagan edi."],
            ["➖", "She **wasn't** (was not) tired.", "We **weren't** (were not) tired.", "U charchamagan edi. · Biz charchamagan edik."],
            ["❓", "**Was** he tired?", "**Were** you tired?", "U charchagan edimi? · Sen charchagan edingmi?"],
          ],
        },
        {
          t: "table",
          caption: ["**be or did?** Look at the sentence:", "**be mi yoki did mi?** Gapga qarang:"],
          head: ["", "with **be** (was / were)", "with other verbs (did)", "🇺🇿"],
          rows: [
            ["➕", "I **was** at home.", "I **stayed** at home.", "Uyda edim. / Uyda qoldim."],
            ["➖", "I **wasn't** at home.", "I **didn't stay** at home.", "Uyda emas edim. / Uyda qolmadim."],
            ["❓", "**Were** you at home?", "**Did** you **stay** at home?", "Uyda edingmi? / Uyda qoldingmi?"],
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**The rule:** if the sentence has **was / were**, there is **no did**. ~~Did you were at home?~~ ❌ ~~I didn't was there.~~ ❌ It's the same rule as lesson 2 (~~Do you are…?~~).",
          uz: "**Qoida:** gapda **was / were** boʻlsa, **did boʻlmaydi**. ~~Did you were at home?~~ ❌ ~~I didn't was there.~~ ❌ Bu 2-darsdagi qoida bilan bir xil (~~Do you are…?~~ deyilmaydi).",
        },
        {
          t: "steps",
          title: ["Exceptions: short list", "Istisnolar: qisqa roʻyxat"],
          en: [
            "**Irregular verbs** have their own V2 (go → went).",
            "**be** uses was / were and never did.",
            "**Spelling** changes: liked, studied, stopped.",
            "**Who / What as the subject:** *Who called? What happened?* (no did).",
          ],
          uz: [
            "Notoʻgʻri feʼllarning oʻz V2 shakli bor.",
            "**be** – was / were, did bilan ishlatilmaydi.",
            "Yozilishdagi oʻzgarishlar: liked, studied, stopped.",
            "Ega boʻlgan **who / what**: did ishlatilmaydi.",
          ],
        },
      ],
    },

    /* ───────────── 6. When we use it ───────────── */
    {
      id: "use",
      title: ["When we use it", "Qachon ishlatiladi"],
      blocks: [
        {
          t: "words",
          items: [
            ["one after another", "ketma-ket"],
            ["habit", "odat"],
            ["story", "hikoya"],
            ["state", "holat"],
            ["used to be", "avval … edi"],
          ],
        },
        { t: "p", en: "**1. A finished action at a finished time.**", uz: "**1. Tugagan vaqtdagi tugagan ish.**" },
        {
          t: "example",
          en: "I **lost** my phone yesterday.",
          uz: "Kecha telefonimni yoʻqotib qoʻydim.",
          why: [
            "*yesterday* is over, and losing the phone happened at one moment.",
            "*yesterday* oʻtib ketgan, telefon bir lahzada yoʻqolgan.",
          ],
        },
        { t: "p", en: "**2. Actions one after another (a story).**", uz: "**2. Ketma-ket ishlar (hikoya).**" },
        {
          t: "example",
          en: "Javohir **got up**, **washed** his face and **had** breakfast.",
          uz: "Javohir turdi, yuzini yuvdi va nonushta qildi.",
          why: [
            "first one action, then the next, then the next. All three are finished, so all three verbs are in the past.",
            "avval bir ish, keyin ikkinchisi, keyin uchinchisi. Uchalasi ham tugagan, shuning uchun uchala feʼl ham oʻtgan zamonda.",
          ],
        },
        {
          t: "p",
          en: "**3. Past habits: things we did again and again.**",
          uz: "**3. Oʻtmishdagi odatlar: qayta-qayta qilgan ishlarimiz.**",
        },
        {
          t: "example",
          en: "When I was a child, I **played** in the street every evening.",
          uz: "Bolaligimda har kuni kechqurun koʻchada oʻynardim.",
          why: [
            "*every evening* means a habit, but *when I was a child* puts it in the past. Now I don't do it.",
            "*every evening* odatni bildiradi, lekin *when I was a child* uni oʻtmishga olib ketadi. Hozir bunday qilmayman.",
          ],
        },
        {
          t: "p",
          en: "**4. A situation that lasted some time and ended.**",
          uz: "**4. Maʼlum vaqt davom etib, tugagan holat.**",
        },
        {
          t: "example",
          en: "We **lived** in Fergana for five years. (Now we live in Tashkent.)",
          uz: "Biz Fargʻonada besh yil yashadik. (Hozir Toshkentda yashaymiz.)",
          why: [
            "the five years are finished. We don't live in Fergana now.",
            "besh yil tugagan. Endi biz Fargʻonada yashamaymiz.",
          ],
        },
        { t: "p", en: "**5. Facts about the past.**", uz: "**5. Oʻtmish haqidagi faktlar.**" },
        {
          t: "example",
          en: "The first mobile phones **were** very big.",
          uz: "Birinchi mobil telefonlar juda katta edi.",
          why: [
            "this was true then, not now. So it's **were**, not *are*.",
            "bu oʻsha paytda rost edi, hozir emas. Shuning uchun *are* emas, **were**.",
          ],
        },
        {
          t: "table",
          caption: ["Present or past? Compare:", "Hozirgimi yoki oʻtganmi? Solishtiring:"],
          head: ["Present simple (habit now)", "Past simple (finished)", "🇺🇿"],
          rows: [
            ["I **play** football every day.", "I **played** football yesterday.", "Har kuni futbol oʻynayman. / Kecha futbol oʻynadim."],
            ["She **lives** in Namangan.", "She **lived** in Namangan in 2019.", "U Namanganda yashaydi. / U 2019-yilda Namanganda yashagan."],
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "The time word decides: *every day* → present, *yesterday* → past.",
          uz: "Vaqt soʻzi hal qiladi: *every day* → hozirgi, *yesterday* → oʻtgan zamon.",
        },
      ],
    },

    /* ───────────── 7. Signal words ───────────── */
    {
      id: "signals",
      title: ["Signal words", "Belgi soʻzlar"],
      blocks: [
        {
          t: "words",
          items: [
            ["signal word", "belgi soʻz"],
            ["ago", "…oldin"],
            ["last", "oʻtgan"],
            ["the day before yesterday", "oʻtgan kuni (kechadan oldingi kun)"],
          ],
        },
        {
          t: "p",
          en: "When you see these words, think **past simple**.",
          uz: "Bu soʻzlarni koʻrsangiz, **Past Simple** haqida oʻylang.",
        },
        {
          t: "table",
          head: ["Signal word", "Example", "🇺🇿"],
          rows: [
            ["**yesterday** (morning / afternoon / evening)", "I saw him **yesterday**.", "kecha (ertalab / tushdan keyin / kechqurun)"],
            ["**the day before yesterday**", "We arrived **the day before yesterday**.", "oʻtgan kuni"],
            ["**last** night / week / month / year / Monday / summer", "She called me **last night**.", "kecha kechqurun / oʻtgan hafta / oʻtgan oy / oʻtgan yili / oʻtgan dushanba / oʻtgan yozda"],
            ["… **ago**", "They moved **two years ago**.", "ikki yil oldin"],
            ["**in** 2020 / **in** May", "I started school **in 2020**.", "2020-yilda / may oyida"],
            ["**when I was** a child / ten", "**When I was ten**, I broke my arm.", "bolaligimda / oʻn yoshligimda"],
            ["**this morning** (when the morning is over)", "I didn't have breakfast **this morning**.", "bugun ertalab"],
            ["**first, then, after that** (in stories)", "**First** we ate, **then** we went out.", "avval, keyin, shundan soʻng"],
          ],
        },
        {
          t: "steps",
          title: ["Watch out for these three:", "Mana bu uchtasiga ehtiyot boʻling:"],
          en: [
            "**last** has no *the* and no *in*: **last year**, not ~~in last year~~ or ~~the last year~~.",
            "**ago** comes **after** the time: **two days ago**, not ~~before two days~~ or ~~ago two days~~.",
            "**last night**, not ~~yesterday night~~. (But *yesterday morning / afternoon / evening* is fine.)",
          ],
          uz: [
            "**last** dan oldin *the* ham, *in* ham qoʻyilmaydi: **last year**, ~~in last year~~ emas. (Oʻzbekchada \"oʻtgan yil**i**\" deymiz, shuning uchun koʻpchilik *in* qoʻshib yuboradi.)",
            "**ago** vaqtdan **keyin** keladi: **two days ago** (ikki kun oldin). ~~before two days~~ yoki ~~ago two days~~ deyilmaydi.",
            "\"Kecha kechasi\" = **last night**, ~~yesterday night~~ emas. (*yesterday morning / afternoon / evening* esa toʻgʻri.)",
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
          t: "words",
          items: [
            ["ending", "qoʻshimcha"],
            ["person", "shaxs"],
            ["word order", "soʻz tartibi"],
            ["drop", "tushirib qoldirmoq"],
          ],
        },

        // 8a
        {
          t: "table",
          caption: ["8a. Uzbek changes the ending. English has one form.", "8a. Oʻzbekchada qoʻshimcha oʻzgaradi. Inglizchada bitta shakl."],
          head: ["Person", "Uzbek", "English"],
          rows: [
            ["men", "bor**dim**", "I **went**"],
            ["sen", "bor**ding**", "you **went**"],
            ["u", "bor**di**", "he / she **went**"],
            ["biz", "bor**dik**", "we **went**"],
            ["siz", "bor**dingiz**", "you **went**"],
            ["ular", "bor**ishdi**", "they **went**"],
          ],
        },
        {
          t: "p",
          en: "In Uzbek, the past is the ending **-di**, and a person ending comes after it: **-m, -ng, -k, -ngiz**. Six different words. In English, **one** word for everybody: **went**. The **subject** shows who did it.",
          uz: "Oʻzbek tilida oʻtgan zamon **-di** qoʻshimchasi bilan yasaladi, undan keyin shaxs qoʻshimchasi keladi: **-m, -ng, -k, -ngiz**. Olti xil soʻz. Ingliz tilida esa hamma uchun **bitta** soʻz: **went**. Ishni kim qilganini **ega** koʻrsatadi.",
        },
        {
          t: "note",
          tone: "warn",
          en: "**So the subject can't be dropped in English.** In Uzbek, *Bordim* is a full sentence: the ending **-m** means \"I\". In English, ~~Went to school.~~ is wrong. You need **I went to school.**",
          uz: "**Shuning uchun inglizchada egani tushirib qoldirib boʻlmaydi.** Oʻzbekchada *Bordim* – toʻliq gap, **-m** qoʻshimchasi \"men\" degani. Inglizchada ~~Went to school.~~ xato, **I went to school.** deyish kerak.",
        },

        // 8b
        {
          t: "table",
          caption: ["8b. The negative", "8b. Inkor gap"],
          head: ["Uzbek", "English"],
          rows: [["bor**ma**dim", "I **didn't go**"]],
        },
        {
          t: "p",
          en: "In Uzbek, **-ma** goes **inside** the verb. In English, the negative is a **separate word**, **didn't**, and the verb goes back to **V1**.",
          uz: "Oʻzbekchada **-ma** feʼlning **ichiga** qoʻshiladi. Inglizchada inkor – **alohida soʻz** (**didn't**), feʼl esa **1-shaklga** qaytadi.",
        },

        // 8c
        {
          t: "table",
          caption: ["8c. The question", "8c. Soʻroq gap"],
          head: ["Uzbek", "English"],
          rows: [
            ["Bording**mi**?", "**Did** you **go**?"],
            ["Qayerga bording?", "**Where did** you **go**?"],
          ],
        },
        {
          t: "p",
          en: "In Uzbek, we just add **-mi** at the end. The word order doesn't change. In English, we add **Did** at the **front**, and the verb goes back to **V1**. With a question word, the question word comes first: *Where did you go?*",
          uz: "Oʻzbekchada oxiriga **-mi** qoʻshamiz, soʻz tartibi oʻzgarmaydi. Inglizchada gap **boshiga** **Did** qoʻshiladi, feʼl esa **1-shaklga** qaytadi. Soʻroq soʻzi boʻlsa, u eng boshida turadi: *Where did you go?*",
        },

        // 8d
        {
          t: "p",
          en: "**8d. Uzbek has no irregular verbs in the past.** In Uzbek, **every** verb takes **-di**: bor**di**, kel**di**, ye**di**, koʻr**di**. In English, many verbs have their own form: went, came, ate, saw.",
          uz: "**8d. Oʻzbekchada oʻtgan zamonda notoʻgʻri feʼllar yoʻq.** Oʻzbekchada **har bir** feʼl **-di** oladi: bordi, keldi, yedi, koʻrdi. Inglizchada esa koʻp feʼllarning oʻz shakli bor: went, came, ate, saw.",
        },

        // 8e
        {
          t: "p",
          en: "**8e. \"edi\" is not always *was*.** Uzbek has several past forms: *bordim, borgan edim, borardim*. In this lesson, they all usually become **one** English form, the past simple: *I went*.",
          uz: "**8e. \"edi\" har doim *was* emas.** Oʻzbek tilida bir nechta oʻtgan zamon shakli bor: *bordim, borgan edim, borardim*. Bu darsda ularning hammasi odatda **bitta** inglizcha shaklga aylanadi, yaʼni Past Simple: *I went*.",
        },
        {
          t: "p",
          en: "**edi** after a noun, an adjective or a place = **was / were**: *Uyda edim.* = *I **was** at home.*",
          uz: "Ot, sifat yoki joydan keyin kelgan **edi** = **was / were**: *Uyda edim.* = *I was at home.*",
        },
        {
          t: "p",
          en: "**edi** with an action verb is **not** *was*: *Bolaligimda futbol oʻynardim.* = *When I was a child, I **played** football.* (not ~~I was played~~)",
          uz: "Ish-harakat feʼli bilan kelgan **edi** – **was emas**: *Bolaligimda futbol oʻynardim.* = *When I was a child, I played football.* (~~I was played~~ emas)",
        },

        // 8f
        {
          t: "table",
          caption: ["8f. Mistakes this causes", "8f. Bundan kelib chiqadigan xatolar"],
          head: ["Uzbek habit", "Mistake", "✅ Right"],
          rows: [
            ["The past is always in the verb (bor**di**)", "~~Did he went?~~ · ~~I didn't saw.~~", "Did he **go**? · I didn't **see**."],
            ["Every verb takes -di", "~~He goed.~~ ~~She buyed.~~", "He **went**. She **bought**."],
            ["Questions are only -mi, no extra word", "~~Where you went?~~ · ~~You saw it?~~", "**Where did** you **go**? · **Did** you **see** it?"],
            ["The subject can be dropped", "~~Went to school.~~", "**I** went to school."],
            ["edi = was", "~~I was went to the bazaar.~~", "I **went** to the bazaar."],
            ["\"oʻtgan yil**i**\", \"ikki kun **oldin**\"", "~~in last year~~ · ~~before two days~~", "**last year** · **two days ago**"],
          ],
        },
        {
          t: "p",
          en: "In Uzbek, the past is always inside the verb, so students put the verb in the past together with *did*. Every Uzbek verb takes -di, so they write *goed, buyed*. We make questions only with -mi, so they forget *did*. The habit of dropping the subject gives mistakes in English. Translating \"edi\" as *was* is also a very common mistake.",
          uz: "Oʻzbekchada oʻtgan zamon doim feʼlning ichida, shuning uchun oʻquvchilar *did* bilan birga feʼlni ham oʻtgan zamonga qoʻyib yuboradi. Har bir feʼl -di olgani uchun *goed, buyed* deb yozadi. Savolni faqat -mi bilan yasaganimiz uchun *did* ni unutadi. Egani tushirib qoldirish odati inglizchada xato beradi. \"edi\" ni *was* deb tarjima qilish ham koʻp uchraydigan xato.",
        },
      ],
    },

    /* ───────────── 9. Common mistakes ───────────── */
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Koʻp uchraydigan xatolar va ular nega xato"],
      blocks: [
        {
          t: "mistake",
          wrong: "He **goed** to school.",
          right: "He **went** to school.",
          why: ["*go* is irregular. Its past is **went**.", "*go* – notoʻgʻri feʼl, oʻtgan zamoni **went**."],
        },
        {
          t: "mistake",
          wrong: "Did he **went** home?",
          right: "Did he **go** home?",
          why: [
            "*Did* already shows the past. Only one word shows the past, so the verb is V1.",
            "*Did* oʻtgan zamonni koʻrsatib boʻldi. Oʻtgan zamonni faqat bitta soʻz koʻrsatadi, shuning uchun feʼl 1-shaklda.",
          ],
        },
        {
          t: "mistake",
          wrong: "I didn't **saw** him.",
          right: "I didn't **see** him.",
          why: ["After *didn't*, always V1.", "*didn't* dan keyin doim feʼlning 1-shakli keladi."],
        },
        {
          t: "mistake",
          wrong: "Where **you went** yesterday?",
          right: "Where **did you go** yesterday?",
          why: [
            "A question needs **did** before the subject, and the verb goes back to V1.",
            "Savolda egadan oldin **did** kerak, feʼl esa 1-shaklga qaytadi.",
          ],
        },
        {
          t: "mistake",
          wrong: "They **was** in the same class.",
          right: "They **were** in the same class.",
          why: [
            "they / you / we → **were**. I / he / she / it → **was**.",
            "they / you / we → **were**. I / he / she / it → **was**.",
          ],
        },
        {
          t: "mistake",
          wrong: "**Did** you **were** tired?",
          right: "**Were** you tired?",
          why: [
            "*be* never uses did. *Were* moves to the front.",
            "*be* hech qachon did bilan ishlatilmaydi. *Were* gap boshiga chiqadi.",
          ],
        },
        {
          t: "mistake",
          wrong: "I **was went** to the bazaar.",
          right: "I **went** to the bazaar.",
          why: [
            "Don't put was / were before an action verb. One past verb is enough.",
            "Ish-harakat feʼli oldidan was / were qoʻymang. Bitta oʻtgan zamon feʼli yetarli.",
          ],
        },
        {
          t: "mistake",
          wrong: "Yesterday I **go** to the park.",
          right: "Yesterday I **went** to the park.",
          why: [
            "*yesterday* = finished time, so the verb must be in the past.",
            "*yesterday* – tugagan vaqt, shuning uchun feʼl oʻtgan zamonda boʻlishi kerak.",
          ],
        },
        {
          t: "mistake",
          wrong: "She **studyed** all night.",
          right: "She **studied** all night.",
          why: ["consonant + y → **ied**.", "Undosh + y → **ied**."],
        },
        {
          t: "mistake",
          wrong: "I saw him **before two days**.",
          right: "I saw him **two days ago**.",
          why: ["In English: time + **ago**.", "Inglizchada: vaqt + **ago** (ikki kun oldin = two days ago)."],
        },
        {
          t: "mistake",
          wrong: "We went to Samarkand **in last year**.",
          right: "We went to Samarkand **last year**.",
          why: ["No *in* before *last*.", "*last* dan oldin *in* qoʻyilmaydi."],
        },
        {
          t: "mistake",
          wrong: "She **doesn't** come yesterday.",
          right: "She **didn't** come yesterday.",
          why: [
            "*doesn't* is present. For the past, use **didn't** for everybody.",
            "*doesn't* – hozirgi zamon. Oʻtgan zamonda hamma uchun **didn't**.",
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
          head: ["", "Other verbs", "be"],
          rows: [
            ["➕", "Subject + **V2** · *She **went**.*", "I/he/she/it **was** · you/we/they **were**"],
            ["➖", "Subject + **didn't** + V1 · *She **didn't go**.*", "**wasn't** / **weren't**"],
            ["❓", "**Did** + subject + V1? · ***Did** she **go**?*", "**Was** he…? / **Were** you…?"],
            ["Short answer", "Yes, she **did**. / No, she **didn't**.", "Yes, I **was**. / No, they **weren't**."],
            ["Wh-", "**Where did** she **go**?", "**Where were** you?"],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "One form for everybody: *I / he / they went.* No -s.",
            "Only ONE word shows the past: *went*, or *did / didn't* + V1.",
            "*didn't* after the subject. *Did* before the subject.",
            "Was / were → no did.",
            "Regular: +ed (liked, studied, stopped). Irregular: learn them (went, saw, bought).",
          ],
          uz: [
            "Hamma uchun bitta shakl, -s yoʻq.",
            "Oʻtgan zamonni faqat BITTA soʻz koʻrsatadi.",
            "*didn't* egadan keyin, *Did* egadan oldin.",
            "Was / were bilan did ishlatilmaydi.",
            "Toʻgʻri feʼllar +ed, notoʻgʻrilarini yodlang.",
          ],
        },
        {
          t: "p",
          en: "**Signal words:** yesterday · last … · … ago · in 2020 · when I was …",
          uz: "**Belgi soʻzlar:** kecha · oʻtgan … · … oldin · 2020-yilda · …ligimda",
        },
      ],
    },
  ],

  exercises: [
    /* ───────────── Exercise 1 ───────────── */
    {
      id: "ps-e1",
      title: ["Regular verbs and spelling", "Toʻgʻri feʼllar va imlo"],
      instr: ["Type the past form of the verb in brackets.", "Qavs ichidagi feʼlning oʻtgan zamon shaklini yozing."],
      questions: [
        {
          id: "ps-e1-q1",
          kind: "type",
          prompt: "Yesterday I ___ (visit) my grandmother.",
          accepted: ["visited"],
          hint: [
            "Is *visit* regular? And where is the stress: **VIS**-it or vis-**IT**?",
            "*visit* toʻgʻri feʼlmi? Urgʻu qayerda: **VIS**-it yoki vis-**IT**?",
          ],
          why: [
            "*visit* is regular, so add **-ed**. The stress is at the start (**VIS**-it), so we don't double the *t*.",
            "*visit* – toʻgʻri feʼl, **-ed** qoʻshamiz. Urgʻu boshida (**VIS**-it), shuning uchun *t* ikkilanmaydi.",
          ],
          tr: "Kecha buvimnikiga borib keldim.",
        },
        {
          id: "ps-e1-q2",
          kind: "type",
          prompt: "The bus ___ (stop) near our school.",
          accepted: ["stopped"],
          hint: [
            "*stop* is short and ends in one vowel + one consonant. What happens to the last letter?",
            "*stop* qisqa va bitta unli + bitta undosh bilan tugaydi. Oxirgi harf bilan nima boʻladi?",
          ],
          why: [
            "short verb, one vowel (*o*) + one consonant (*p*) at the end → double the *p*: stop**p**ed.",
            "qisqa feʼl, oxirida bitta unli (*o*) + bitta undosh (*p*) → *p* ikkilanadi: stop**p**ed.",
          ],
          tr: "Avtobus maktabimiz yonida toʻxtadi.",
        },
        {
          id: "ps-e1-q3",
          kind: "type",
          prompt: "Dilnoza ___ (study) for the test all evening.",
          accepted: ["studied"],
          hint: [
            "Look at the letter before the *y*: is it a vowel or a consonant?",
            "*y* dan oldingi harfga qarang: unlimi yoki undoshmi?",
          ],
          why: [
            "consonant (*d*) + *y* → change *y* to **ied**.",
            "undosh (*d*) + *y* → *y* oʻrniga **ied** yoziladi.",
          ],
          tr: "Dilnoza butun kech testga tayyorlandi.",
        },
        {
          id: "ps-e1-q4",
          kind: "type",
          prompt: "We ___ (play) chess after dinner.",
          accepted: ["played"],
          hint: [
            "Look at the letter before the *y*: is it a vowel or a consonant? Does the *y* change?",
            "*y* dan oldingi harfga qarang: unlimi yoki undoshmi? *y* oʻzgaradimi?",
          ],
          why: [
            "vowel (*a*) + *y* → the *y* stays, just add **-ed**. (Not ~~plaied~~.)",
            "unli (*a*) + *y* → *y* oʻzgarmaydi, faqat **-ed** qoʻshiladi. (~~plaied~~ emas.)",
          ],
          tr: "Kechki ovqatdan keyin shaxmat oʻynadik.",
        },
        {
          id: "ps-e1-q5",
          kind: "type",
          prompt: "My mum ___ (like) the present.",
          accepted: ["liked"],
          hint: [
            "*like* already ends in **-e**. Do you need the whole **-ed**?",
            "*like* allaqachon **-e** bilan tugaydi. Butun **-ed** kerakmi?",
          ],
          why: [
            "the verb ends in **-e**, so add only **-d**. (Not ~~likeed~~.)",
            "feʼl **-e** bilan tugaydi, shuning uchun faqat **-d** qoʻshiladi. (~~likeed~~ emas.)",
          ],
          tr: "Sovgʻa oyimga yoqdi.",
        },
      ],
    },

    /* ───────────── Exercise 2 ───────────── */
    {
      id: "ps-e2",
      title: ["Irregular verbs", "Notoʻgʻri feʼllar"],
      instr: ["Type the past form of the verb in brackets.", "Qavs ichidagi feʼlning oʻtgan zamon shaklini yozing."],
      questions: [
        {
          id: "ps-e2-q1",
          kind: "type",
          prompt: "We ___ (go) to Samarkand last summer.",
          accepted: ["went"],
          hint: [
            "Is *go* a regular verb? Look at group F in part 5.",
            "*go* toʻgʻri feʼlmi? 5-qismdagi F guruhiga qarang.",
          ],
          why: [
            "*go* is irregular: go → **went**. ~~goed~~ is not a word.",
            "*go* – notoʻgʻri feʼl: go → **went**. ~~goed~~ degan soʻz yoʻq.",
          ],
          tr: "Oʻtgan yozda Samarqandga bordik.",
        },
        {
          id: "ps-e2-q2",
          kind: "type",
          prompt: "Malika ___ (buy) a new dress at the bazaar.",
          accepted: ["bought"],
          hint: [
            "*buy* is irregular. It is in the same group as *bring* and *think*.",
            "*buy* notoʻgʻri feʼl. U *bring* va *think* bilan bir guruhda.",
          ],
          why: [
            "*buy* is in the **-ought** group: buy → **bought** (like bring → brought, think → thought).",
            "*buy* **-ought** guruhidan: buy → **bought** (bring → brought, think → thought kabi).",
          ],
          tr: "Malika bozordan yangi koʻylak sotib oldi.",
        },
        {
          id: "ps-e2-q3",
          kind: "type",
          prompt: "I ___ (see) Javohir at the park yesterday.",
          accepted: ["saw"],
          hint: [
            "*see* is irregular: we learn its past by heart. Check group F in part 5.",
            "*see* notoʻgʻri feʼl, uning oʻtgan zamonini yod olamiz. 5-qismdagi F guruhiga qarang.",
          ],
          why: [
            "see → **saw**. Learn it by heart. *Yesterday* tells us it's the past.",
            "see → **saw**, buni yodlash kerak. *Yesterday* oʻtgan zamonligini koʻrsatadi.",
          ],
          tr: "Kecha Javohirni parkda koʻrdim.",
        },
        {
          id: "ps-e2-q4",
          kind: "type",
          prompt: "The lesson ___ (begin) at nine.",
          accepted: ["began"],
          hint: [
            "*begin* is in the same group as swim → swam. Which vowel changes?",
            "*begin* swim → swam bilan bir guruhda. Qaysi unli oʻzgaradi?",
          ],
          why: [
            "*begin* is in the **i → a** group: begin → **began** (like swim → swam, drink → drank).",
            "*begin* **i → a** guruhidan: begin → **began** (swim → swam, drink → drank kabi).",
          ],
          tr: "Dars soat toʻqqizda boshlandi.",
        },
        {
          id: "ps-e2-q5",
          kind: "type",
          prompt: "The children ___ (be) very tired after the trip.",
          accepted: ["were"],
          hint: [
            "*The children* = *he* or *they*? Which past form of *be* goes with it?",
            "*The children* – *he* mi yoki *they* mi? *be* ning qaysi oʻtgan zamon shakli mos keladi?",
          ],
          why: [
            "*the children* = *they*, and they → **were**. (*was* is only for I / he / she / it.)",
            "*the children* (bolalar) = *they*, they → **were**. (*was* faqat I / he / she / it uchun.)",
          ],
          tr: "Sayohatdan keyin bolalar juda charchagan edi.",
        },
      ],
    },

    /* ───────────── Exercise 3 ───────────── */
    {
      id: "ps-e3",
      title: ["Choose the right form", "Toʻgʻri shaklni tanlang"],
      instr: ["Choose the right form.", "Toʻgʻri shaklni tanlang."],
      questions: [
        {
          id: "ps-e3-q1",
          kind: "choose",
          prompt: "I ___ to the cinema last night.",
          options: ["went", "go", "goes"],
          accepted: ["went"],
          hint: [
            "Look at the time words: *last night*. Is that time finished?",
            "Vaqt soʻziga qarang: *last night*. Bu vaqt tugaganmi?",
          ],
          why: [
            "*last night* is finished time → past simple. *go / goes* are present.",
            "*last night* (kecha kechqurun) – tugagan vaqt → Past Simple. *go / goes* – hozirgi zamon.",
          ],
          tr: "Kecha kechqurun kinoga bordim.",
        },
        {
          id: "ps-e3-q2",
          kind: "choose",
          prompt: "Aziz ___ at school yesterday. He was ill.",
          options: ["wasn't", "didn't", "weren't"],
          accepted: ["wasn't"],
          hint: [
            "Is there an action verb after the gap, or only a place? And Aziz = *he*.",
            "Boʻsh joydan keyin ish-harakat feʼli bormi yoki faqat joymi? Aziz esa = *he*.",
          ],
          why: [
            "there is no action verb, only a place (*at school*), so we need *be*. Aziz = he → **was** → **wasn't**. *didn't* needs a verb after it.",
            "gapda ish-harakat feʼli yoʻq, faqat joy bor (*at school*), shuning uchun *be* kerak. Aziz = he → **was** → **wasn't**. *didn't* dan keyin feʼl boʻlishi kerak.",
          ],
          tr: "Aziz kecha maktabda yoʻq edi. U kasal edi.",
        },
        {
          id: "ps-e3-q3",
          kind: "choose",
          prompt: "Did she ___ her homework?",
          options: ["do", "did", "does"],
          accepted: ["do"],
          hint: [
            "After *Did*, which form does the verb take?",
            "*Did* dan keyin feʼl qaysi shaklda boʻladi?",
          ],
          why: [
            "after **Did**, the verb is always V1. *Did* already shows the past.",
            "**Did** dan keyin feʼl doim 1-shaklda. Oʻtgan zamonni *Did* koʻrsatib boʻldi.",
          ],
          tr: "U uy vazifasini qildimi?",
        },
        {
          id: "ps-e3-q4",
          kind: "choose",
          prompt: "My grandparents ___ in a small village when they were young.",
          options: ["lived", "live", "are living"],
          accepted: ["lived"],
          hint: [
            "*when they were young*: is that time now, or in the past?",
            "*when they were young* – bu vaqt hozirmi yoki oʻtmishdami?",
          ],
          why: [
            "*when they were young* puts the whole sentence in the past. That time is over.",
            "*when they were young* (ular yosh paytida) butun gapni oʻtmishga olib ketadi. U vaqt oʻtib ketgan.",
          ],
          tr: "Bobom va buvim yoshligida kichkina qishloqda yashashgan.",
        },
        {
          id: "ps-e3-q5",
          kind: "choose",
          prompt: "I ___ Malika two days ago.",
          options: ["met", "meet", "meeted"],
          accepted: ["met"],
          hint: [
            "Is *meet* a regular verb? Check group D in part 5.",
            "*meet* toʻgʻri feʼlmi? 5-qismdagi D guruhiga qarang.",
          ],
          why: [
            "*meet* is irregular: meet → **met**. ~~meeted~~ is not a word. *two days ago* = past.",
            "*meet* – notoʻgʻri feʼl: meet → **met**. ~~meeted~~ degan soʻz yoʻq. *two days ago* – oʻtgan zamon.",
          ],
          tr: "Ikki kun oldin Malikani uchratdim.",
        },
      ],
    },

    /* ───────────── Exercise 4 ───────────── */
    {
      id: "ps-e4",
      title: ["Make it negative", "Inkor gapga aylantiring"],
      instr: ["Make it negative (write the whole sentence).", "Inkor gapga aylantiring (butun gapni yozing)."],
      questions: [
        {
          id: "ps-e4-q1",
          kind: "full",
          prompt: "I watched TV last night.",
          accepted: ["I didn't watch TV last night.", "I did not watch TV last night."],
          hint: [
            "Put *didn't* after the subject. Which form does *watched* go back to?",
            "Egadan keyin *didn't* qoʻying. *watched* qaysi shaklga qaytadi?",
          ],
          why: [
            "add **didn't** after the subject, and *watched* goes back to V1: **watch**.",
            "egadan keyin **didn't** qoʻshamiz, *watched* esa 1-shaklga qaytadi: **watch**.",
          ],
          tr: "Kecha kechqurun televizor koʻrmadim.",
        },
        {
          id: "ps-e4-q2",
          kind: "full",
          prompt: "Javohir went to school yesterday.",
          accepted: ["Javohir didn't go to school yesterday.", "Javohir did not go to school yesterday."],
          hint: [
            "Only ONE word shows the past. If you use *didn't*, what happens to *went*?",
            "Oʻtgan zamonni faqat BITTA soʻz koʻrsatadi. *didn't* ishlatsangiz, *went* nima boʻladi?",
          ],
          why: [
            "*went* → **didn't go**. Not ~~didn't went~~: only one word shows the past.",
            "*went* → **didn't go**. ~~didn't went~~ emas: oʻtgan zamonni faqat bitta soʻz koʻrsatadi.",
          ],
          tr: "Javohir kecha maktabga bormadi.",
        },
        {
          id: "ps-e4-q3",
          kind: "full",
          prompt: "They were at home.",
          accepted: ["They weren't at home.", "They were not at home."],
          hint: [
            "This sentence has *were*, a form of *be*. Does *be* need *did*?",
            "Bu gapda *were* bor, u *be* ning shakli. *be* ga *did* kerakmi?",
          ],
          why: [
            "this sentence has *were* (*be*), so **no did**. Just add **not** after *were*.",
            "bu gapda *were* (*be*) bor, shuning uchun **did kerak emas**. *were* dan keyin **not** qoʻshiladi, xolos.",
          ],
          tr: "Ular uyda yoʻq edi.",
        },
        {
          id: "ps-e4-q4",
          kind: "full",
          prompt: "She bought a new phone.",
          accepted: ["She didn't buy a new phone.", "She did not buy a new phone."],
          hint: [
            "Is it the past or the present? And what is the V1 of *bought*?",
            "Bu oʻtgan zamonmi yoki hozirgi zamonmi? *bought* ning 1-shakli nima?",
          ],
          why: [
            "*bought* goes back to V1: **buy**. And it's **didn't**, not ~~doesn't~~, because it's the past.",
            "*bought* 1-shaklga qaytadi: **buy**. Oʻtgan zamon boʻlgani uchun ~~doesn't~~ emas, **didn't**.",
          ],
          tr: "U yangi telefon sotib olmadi.",
        },
        {
          id: "ps-e4-q5",
          kind: "full",
          prompt: "We had lunch at school.",
          accepted: ["We didn't have lunch at school.", "We did not have lunch at school."],
          hint: [
            "*had* is the past of which verb? Which form comes after *didn't*?",
            "*had* qaysi feʼlning oʻtgan zamoni? *didn't* dan keyin qaysi shakl keladi?",
          ],
          why: [
            "*had* is the past of *have*. After *didn't* → **have**.",
            "*had* – *have* ning oʻtgan zamoni. *didn't* dan keyin → **have**.",
          ],
          tr: "Maktabda tushlik qilmadik.",
        },
      ],
    },

    /* ───────────── Exercise 5 ───────────── */
    {
      id: "ps-e5",
      title: ["Questions and short answers", "Soʻroq gaplar va qisqa javoblar"],
      instr: [
        "Questions 1–3: make a question (write the whole question). Questions 4–6: write the short answer.",
        "1–3-savollar: savol tuzing (butun savolni yozing). 4–6-savollar: qisqa javob yozing.",
      ],
      questions: [
        {
          id: "ps-e5-q1",
          kind: "full",
          prompt: "You saw the match.",
          accepted: ["Did you see the match?"],
          hint: [
            "Which word goes to the front? And what is the V1 of *saw*?",
            "Gap boshiga qaysi soʻz chiqadi? *saw* ning 1-shakli nima?",
          ],
          why: [
            "**Did** goes to the front, before *you*. *saw* goes back to V1: **see**.",
            "**Did** gap boshiga, *you* dan oldinga chiqadi. *saw* 1-shaklga qaytadi: **see**.",
          ],
          tr: "Oʻyinni koʻrdingmi?",
        },
        {
          id: "ps-e5-q2",
          kind: "full",
          prompt: "Malika cooked plov.",
          accepted: ["Did Malika cook plov?"],
          hint: [
            "Put *Did* before the subject. Can *cooked* stay in the past after it?",
            "Egadan oldin *Did* qoʻying. Undan keyin *cooked* oʻtgan zamonda qola oladimi?",
          ],
          why: [
            "*cooked* → **cook** after *Did*. Not ~~Did Malika cooked~~.",
            "*Did* dan keyin *cooked* → **cook**. ~~Did Malika cooked~~ emas.",
          ],
          tr: "Malika palov pishirdimi?",
        },
        {
          id: "ps-e5-q3",
          kind: "full",
          prompt: "Your brother was at the party.",
          accepted: ["Was your brother at the party?"],
          hint: [
            "The sentence has *was*. Do you need *did*, or can *was* move by itself?",
            "Gapda *was* bor. *did* kerakmi yoki *was* oʻzi koʻcha oladimi?",
          ],
          why: [
            "the sentence has *was*, so no *did*. **Was** just moves to the front.",
            "gapda *was* bor, shuning uchun *did* kerak emas. **Was** shunchaki gap boshiga chiqadi.",
          ],
          tr: "Akang bazmda edimi?",
        },
        {
          id: "ps-e5-q4",
          kind: "type",
          prompt: "\"Did you finish your homework?\" \"Yes, I ___.\"",
          accepted: ["did"],
          hint: [
            "Which helper verb is in the question? Use it in the answer, without the main verb.",
            "Savolda qaysi yordamchi feʼl bor? Javobda ham shuni ishlating, asosiy feʼlsiz.",
          ],
          why: [
            "the question uses *Did*, so the short answer uses **did**. We don't repeat *finish*.",
            "savol *Did* bilan berilgan, shuning uchun qisqa javob ham **did** bilan. *finish* takrorlanmaydi.",
          ],
          tr: "– Uy vazifangni tugatdingmi? – Ha, tugatdim.",
        },
        {
          id: "ps-e5-q5",
          kind: "type",
          prompt: "\"Did Aziz call you?\" \"No, he ___.\"",
          accepted: ["didn't", "did not"],
          hint: [
            "The answer is \"No\". What is the negative of the helper verb in the question?",
            "Javob \"Yoʻq\". Savoldagi yordamchi feʼlning inkor shakli qanday?",
          ],
          why: [
            "a \"No\" answer to a *Did* question → **didn't**.",
            "*Did* bilan berilgan savolga \"Yoʻq\" javobi → **didn't**.",
          ],
          tr: "– Aziz senga qoʻngʻiroq qildimi? – Yoʻq, qilmadi.",
        },
        {
          id: "ps-e5-q6",
          kind: "type",
          prompt: "\"Were you tired after the game?\" \"Yes, I ___.\"",
          accepted: ["was"],
          hint: [
            "The question uses *Were* (*be*), not *Did*. And the subject of the answer is *I*.",
            "Savol *Did* bilan emas, *Were* (*be*) bilan berilgan. Javobdagi ega esa *I*.",
          ],
          why: [
            "the question uses *Were* (*be*), so the answer uses *be*: **I was**. Not ~~I did~~, and not ~~I were~~ (I → was).",
            "savol *Were* (*be*) bilan, shuning uchun javob ham *be* bilan: **I was**. ~~I did~~ ham, ~~I were~~ ham emas (I → was).",
          ],
          tr: "– Oʻyindan keyin charchadingmi? – Ha, charchadim.",
        },
      ],
    },

    /* ───────────── Exercise 6 ───────────── */
    {
      id: "ps-e6",
      title: ["Wh- questions", "Soʻroq soʻzli savollar"],
      instr: [
        "Fill in the gap, or write a question about the **bold** part.",
        "Boʻsh joyni toʻldiring yoki **qalin** yozilgan qism haqida savol tuzing.",
      ],
      questions: [
        {
          id: "ps-e6-q1",
          kind: "type",
          prompt: "\"___ did you go last weekend?\" \"I went to Bukhara.\"",
          accepted: ["Where"],
          hint: [
            "Look at the answer: *to Bukhara*. Is it a time, a place or a thing?",
            "Javobga qarang: *to Bukhara*. Bu vaqtmi, joymi yoki narsami?",
          ],
          why: [
            "the answer is a place (*to Bukhara*), so we ask **Where**.",
            "javob – joy (*to Bukhara*), shuning uchun **Where** (qayerga) bilan soʻraymiz.",
          ],
          tr: "– Oʻtgan dam olish kunlari qayerga bording? – Buxoroga bordim.",
        },
        {
          id: "ps-e6-q2",
          kind: "type",
          prompt: "What ___ you eat for breakfast?",
          accepted: ["did"],
          hint: [
            "*eat* is V1, but the question is about the past. What is missing between the question word and the subject?",
            "*eat* – 1-shakl, lekin savol oʻtgan zamon haqida. Soʻroq soʻzi bilan ega orasida nima yetishmayapti?",
          ],
          why: [
            "question word + **did** + subject + V1. *eat* is V1, so the missing word is **did**.",
            "soʻroq soʻzi + **did** + ega + V1. *eat* – 1-shakl, demak tushib qolgan soʻz **did**.",
          ],
          tr: "Nonushtaga nima yeding?",
        },
        {
          id: "ps-e6-q3",
          kind: "type",
          prompt: "When did the film ___? *(start)*",
          accepted: ["start"],
          hint: [
            "There is already *did* in the question. Which form does the verb take after it?",
            "Savolda *did* allaqachon bor. Undan keyin feʼl qaysi shaklda boʻladi?",
          ],
          why: ["after *did* → V1. Not ~~started~~.", "*did* dan keyin → 1-shakl. ~~started~~ emas."],
          tr: "Film qachon boshlandi?",
        },
        {
          id: "ps-e6-q4",
          kind: "full",
          prompt: "Write a question about the **bold** part: *Dilnoza bought **a book**.*",
          accepted: ["What did Dilnoza buy?"],
          hint: [
            "*a book* is a thing. Which question word asks about things? Then: did + subject + V1.",
            "*a book* – narsa. Narsa haqida qaysi soʻroq soʻzi bilan soʻraymiz? Keyin: did + ega + V1.",
          ],
          why: [
            "*a book* is a thing → **What**. Then *did* + *Dilnoza* + V1 (**buy**, not *bought*).",
            "*a book* – narsa → **What** (nima). Keyin *did* + *Dilnoza* + 1-shakl (**buy**, *bought* emas).",
          ],
          tr: "Dilnoza nima sotib oldi?",
        },
        {
          id: "ps-e6-q5",
          kind: "full",
          prompt: "Write a question about the **bold** part: *Aziz left early **because he was ill**.*",
          accepted: ["Why did Aziz leave early?"],
          hint: [
            "*because…* gives a reason. Which question word asks for a reason? And what is the V1 of *left*?",
            "*because…* sababni bildiradi. Sababni qaysi soʻroq soʻzi bilan soʻraymiz? *left* ning 1-shakli nima?",
          ],
          why: [
            "*because…* gives a reason → **Why**. *left* goes back to V1: **leave**.",
            "*because…* (chunki…) sababni bildiradi → **Why** (nega). *left* 1-shaklga qaytadi: **leave**.",
          ],
          tr: "Aziz nega erta ketdi?",
        },
      ],
    },

    /* ───────────── Exercise 7 ───────────── */
    {
      id: "ps-e7",
      title: ["Find the mistake · Right or wrong?", "Xatoni toping · Toʻgʻrimi yoki notoʻgʻri?"],
      instr: [
        "Questions 1–5: find the mistake. Tap the wrong word, then write the right one. Questions 6–7: is the sentence right or wrong?",
        "1–5-savollar: xatoni toping. Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. 6–7-savollar: gap toʻgʻrimi yoki notoʻgʻri?",
      ],
      questions: [
        {
          id: "ps-e7-q1",
          kind: "mistake",
          prompt: "They was in the same class in 2020.",
          badIndex: 1,
          accepted: ["were"],
          hint: [
            "Check the verb *be*: which past form goes with *they*?",
            "*be* feʼlini tekshiring: *they* bilan uning qaysi oʻtgan zamon shakli ishlatiladi?",
          ],
          why: [
            "*they* → **were**. *was* is only for I / he / she / it.",
            "*they* → **were**. *was* faqat I / he / she / it uchun.",
          ],
          tr: "2020-yilda ular bir sinfda edi.",
        },
        {
          id: "ps-e7-q2",
          kind: "mistake",
          prompt: "Did he went to the party?",
          badIndex: 2,
          accepted: ["go"],
          hint: [
            "Count the words that show the past. How many should there be?",
            "Oʻtgan zamonni koʻrsatayotgan soʻzlarni sanang. Nechta boʻlishi kerak?",
          ],
          why: [
            "*Did* already shows the past. Only one word shows the past, so the verb is V1: **go**.",
            "*Did* oʻtgan zamonni koʻrsatib boʻldi. Oʻtgan zamonni faqat bitta soʻz koʻrsatadi, shuning uchun feʼl 1-shaklda: **go**.",
          ],
          tr: "U bazmga bordimi?",
        },
        {
          id: "ps-e7-q3",
          kind: "mistake",
          prompt: "I didn't saw your message.",
          badIndex: 2,
          accepted: ["see"],
          hint: [
            "What comes after *didn't*: V1 or V2?",
            "*didn't* dan keyin nima keladi: 1-shaklmi yoki 2-shaklmi?",
          ],
          why: ["after *didn't* → V1. *saw* → **see**.", "*didn't* dan keyin → 1-shakl. *saw* → **see**."],
          tr: "Xabaringni koʻrmadim.",
        },
        {
          id: "ps-e7-q4",
          kind: "mistake",
          prompt: "She goed to the bazaar with her mum.",
          badIndex: 1,
          accepted: ["went"],
          hint: [
            "Is *go* a regular verb? Can it take -ed?",
            "*go* toʻgʻri feʼlmi? Unga -ed qoʻshsa boʻladimi?",
          ],
          why: [
            "*go* is irregular. Its past is **went**. We can't add -ed to it.",
            "*go* – notoʻgʻri feʼl, oʻtgan zamoni **went**. Unga -ed qoʻshib boʻlmaydi.",
          ],
          tr: "U oyisi bilan bozorga bordi.",
        },
        {
          id: "ps-e7-q5",
          kind: "mistake",
          prompt: "I saw him before two days.",
          badIndex: 3,
          accepted: ["two days ago"],
          hint: [
            "Look at the time words. Is this how English says \"ikki kun oldin\"? Which little word goes after the time?",
            "Vaqt soʻzlariga qarang. Inglizchada \"ikki kun oldin\" shunday deyiladimi? Vaqtdan keyin qaysi kichik soʻz keladi?",
          ],
          why: [
            "in English we say time + **ago**: *two days ago*. ~~before two days~~ comes from Uzbek \"ikki kun oldin\".",
            "inglizchada vaqt + **ago** deymiz: *two days ago*. ~~before two days~~ – oʻzbekcha \"ikki kun oldin\" ning soʻzma-soʻz tarjimasi.",
          ],
          tr: "Uni ikki kun oldin koʻrdim.",
        },
        {
          id: "ps-e7-q6",
          kind: "rightwrong",
          prompt: "Did you were at home yesterday?",
          accepted: ["wrong"],
          hint: [
            "Is there a form of *be* in this sentence? How does *be* make a question?",
            "Bu gapda *be* ning shakli bormi? *be* savolni qanday yasaydi?",
          ],
          why: [
            "*be* (was / were) never uses *did*. **Were** goes to the front by itself. Right sentence: *Were you at home yesterday?*",
            "*be* (was / were) hech qachon *did* bilan ishlatilmaydi. **Were** oʻzi gap boshiga chiqadi. Toʻgʻri gap: *Were you at home yesterday?*",
          ],
          tr: "Kecha uyda edingmi?",
        },
        {
          id: "ps-e7-q7",
          kind: "rightwrong",
          prompt: "We didn't go to school last Monday.",
          accepted: ["right"],
          hint: [
            "Check the verb after *didn't*, and the words before *Monday*.",
            "*didn't* dan keyingi feʼlni va *Monday* dan oldingi soʻzlarni tekshiring.",
          ],
          why: [
            "*didn't* + V1 (**go**) is correct, and *last Monday* has no *the* and no *on*.",
            "*didn't* + 1-shakl (**go**) – toʻgʻri, *last Monday* dan oldin *the* ham, *on* ham yoʻq.",
          ],
          tr: "Oʻtgan dushanba maktabga bormadik.",
        },
      ],
    },

    /* ───────────── Exercise 8 ───────────── */
    {
      id: "ps-e8",
      title: ["Put the words in order", "Soʻzlarni tartib bilan joylashtiring"],
      instr: ["Put the words in order.", "Soʻzlarni tartib bilan joylashtiring."],
      questions: [
        {
          id: "ps-e8-q1",
          kind: "order",
          prompt: "yesterday / home / at / was / I",
          words: ["yesterday", "home", "at", "was", "I"],
          accepted: ["I was at home yesterday.", "Yesterday I was at home."],
          hint: [
            "Start with the subject, then the verb. Where do the place and the time go?",
            "Egadan boshlang, keyin feʼl. Joy va vaqt qayerga qoʻyiladi?",
          ],
          why: [
            "subject (**I**) + verb (**was**) + place (**at home**) + time (**yesterday**). Time words can go at the end or at the start.",
            "ega (**I**) + feʼl (**was**) + joy (**at home**) + vaqt (**yesterday**). Vaqt soʻzlari gap oxirida yoki boshida kelishi mumkin.",
          ],
          tr: "Kecha uyda edim.",
        },
        {
          id: "ps-e8-q2",
          kind: "order",
          prompt: "didn't / we / TV / watch / last night",
          words: ["didn't", "we", "TV", "watch", "last night"],
          accepted: [
            "We didn't watch TV last night.",
            "We did not watch TV last night.",
            "Last night we didn't watch TV.",
            "Last night we did not watch TV.",
          ],
          hint: [
            "Subject first. Where does *didn't* stand: before or after the subject?",
            "Avval ega. *didn't* qayerda turadi: egadan oldinmi yoki keyinmi?",
          ],
          why: [
            "subject + **didn't** + V1 + the rest. *didn't* comes right after the subject.",
            "ega + **didn't** + 1-shakl + qolgan qism. *didn't* egadan darhol keyin keladi.",
          ],
          tr: "Kecha kechqurun televizor koʻrmadik.",
        },
        {
          id: "ps-e8-q3",
          kind: "order",
          prompt: "you / did / where / go / ?",
          words: ["you", "did", "where", "go", "?"],
          accepted: ["Where did you go?"],
          hint: [
            "It's a wh- question. Which word comes first?",
            "Bu soʻroq soʻzli savol. Qaysi soʻz birinchi keladi?",
          ],
          why: [
            "question word first (**Where**), then **did** + subject + V1.",
            "avval soʻroq soʻzi (**Where**), keyin **did** + ega + 1-shakl.",
          ],
          tr: "Qayerga bording?",
        },
        {
          id: "ps-e8-q4",
          kind: "order",
          prompt: "Aziz / football / did / play / after school / ?",
          words: ["Aziz", "football", "did", "play", "after school", "?"],
          accepted: ["Did Aziz play football after school?"],
          hint: [
            "It's a yes/no question. Where does *Did* stand: before or after the subject?",
            "Bu ha/yoʻq savoli. *Did* qayerda turadi: egadan oldinmi yoki keyinmi?",
          ],
          why: [
            "**Did** + subject (*Aziz*) + V1 (*play*) + the rest. *Did* stands before the subject in a question.",
            "**Did** + ega (*Aziz*) + 1-shakl (*play*) + qolgan qism. Soʻroq gapda *Did* egadan oldin turadi.",
          ],
          tr: "Aziz darsdan keyin futbol oʻynadimi?",
        },
        {
          id: "ps-e8-q5",
          kind: "order",
          prompt: "ago / I / three years / Tashkent / moved to",
          words: ["ago", "I", "three years", "Tashkent", "moved to"],
          accepted: ["I moved to Tashkent three years ago.", "Three years ago I moved to Tashkent."],
          hint: [
            "Subject + verb + place + time. Does *ago* come before or after the time?",
            "Ega + feʼl + joy + vaqt. *ago* vaqtdan oldin keladimi yoki keyinmi?",
          ],
          why: [
            "subject + V2 (**moved**) + place + time. *ago* comes **after** *three years*.",
            "ega + 2-shakl (**moved**) + joy + vaqt. *ago* *three years* dan **keyin** keladi.",
          ],
          tr: "Uch yil oldin Toshkentga koʻchib keldim.",
        },
      ],
    },

    /* ───────────── Exercise 9 ───────────── */
    {
      id: "ps-e9",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Translate into English.", "Ingliz tiliga tarjima qiling."],
      questions: [
        {
          id: "ps-e9-q1",
          kind: "translate",
          prompt: "Kecha maktabga bordim.",
          accepted: ["I went to school yesterday.", "Yesterday I went to school."],
          hint: [
            "*bordim*: who went? English needs a subject. And is *go* regular?",
            "*bordim* – kim bordi? Inglizchada ega shart. *go* esa toʻgʻri feʼlmi?",
          ],
          why: [
            "*bordim* = **I went**. In English we need the subject **I**: the ending *-m* doesn't exist in English.",
            "*bordim* = **I went**. Inglizchada **I** (ega) shart, chunki *-m* qoʻshimchasi inglizchada yoʻq.",
          ],
          tr: "I went to school yesterday.",
        },
        {
          id: "ps-e9-q2",
          kind: "translate",
          prompt: "Malika kecha kelmadi.",
          accepted: [
            "Malika didn't come yesterday.",
            "Malika did not come yesterday.",
            "Yesterday Malika didn't come.",
            "Yesterday Malika did not come.",
          ],
          hint: [
            "*kelmadi* is a negative past. Which helper word do you need, and which form of *come* goes after it?",
            "*kelmadi* – oʻtgan zamon inkori. Qaysi yordamchi soʻz kerak va undan keyin *come* ning qaysi shakli keladi?",
          ],
          why: [
            "*kelmadi* = negative past → **didn't come**. Not ~~didn't came~~ and not ~~doesn't come~~.",
            "*kelmadi* – oʻtgan zamon inkori → **didn't come**. ~~didn't came~~ ham, ~~doesn't come~~ ham emas.",
          ],
          tr: "Malika didn't come yesterday.",
        },
        {
          id: "ps-e9-q3",
          kind: "translate",
          prompt: "Kitobni oʻqidingmi?",
          accepted: ["Did you read the book?"],
          hint: [
            "*-mi* makes a question. What goes at the front of a past question, and which verb form comes after it?",
            "*-mi* savol yasaydi. Oʻtgan zamon savolining boshiga nima qoʻyiladi va undan keyin feʼl qaysi shaklda boʻladi?",
          ],
          why: [
            "*-mi* = a question → **Did** at the front + **read** (V1). (Here *read* is V1. In the past it is spelled the same but said \"red\".)",
            "*-mi* – savol → boshida **Did** + **read** (1-shakl). (Bu yerda *read* – 1-shakl. Oʻtgan zamonda ham xuddi shunday yoziladi, lekin \"red\" deb oʻqiladi.)",
          ],
          tr: "Did you read the book?",
        },
        {
          id: "ps-e9-q4",
          kind: "translate",
          prompt: "Ular uyda emas edi.",
          accepted: ["They weren't at home.", "They were not at home."],
          hint: [
            "*edi* after a place (*uyda*): is it an action, or *be*? And *ular* = *they*.",
            "Joydan (*uyda*) keyin kelgan *edi*: ish-harakatmi yoki *be* mi? *ular* esa = *they*.",
          ],
          why: [
            "*edi* after a place (*uyda*) = **were** (they → were). No action, so no *did*.",
            "joydan (*uyda*) keyin kelgan *edi* = **were** (they → were). Ish-harakat yoʻq, shuning uchun *did* kerak emas.",
          ],
          tr: "They weren't at home.",
        },
        {
          id: "ps-e9-q5",
          kind: "translate",
          prompt: "Oʻtgan yili Xivaga bordik.",
          accepted: ["We went to Khiva last year.", "Last year we went to Khiva."],
          hint: [
            "*bordik*: who went? How do you say *oʻtgan yili* in English, and does it need *in*?",
            "*bordik* – kim bordi? *Oʻtgan yili* inglizchada qanday aytiladi, unga *in* kerakmi?",
          ],
          why: [
            "*bordik* = **we went**. *Oʻtgan yili* = **last year**, with no *in* (not ~~in last year~~).",
            "*bordik* = **we went**. *Oʻtgan yili* = **last year**, *in* qoʻyilmaydi (~~in last year~~ emas).",
          ],
          tr: "We went to Khiva last year.",
        },
      ],
    },
  ],
};
