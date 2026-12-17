import type { Lesson } from "../../lib/types";

/* B1 · Lesson 6 · Past Continuous.
   Students know lessons 1–5 (to be, present simple, present continuous,
   present simple vs continuous, past simple). Questions use only that grammar
   plus the past continuous: no present perfect, no future, no modal verbs. */

export const lesson: Lesson = {
  id: "past-continuous",
  n: 6,
  title: ["Past Continuous", "Oʻtgan davomli zamon"],
  summary: [
    "How to say what was going on at a moment in the past (*I was reading*), and how to use it with the past simple (*I was reading when the phone rang*).",
    "Oʻtmishdagi maʼlum paytda nima davom etayotganini aytish (*I was reading* – kitob oʻqiyotgan edim) va uni Past Simple bilan birga ishlatish (*I was reading when the phone rang* – telefon jiringlaganda kitob oʻqiyotgan edim).",
  ],

  glossary: {
    "in progress": "davom etayotgan, jarayonda",
    "going on": "davom etayotgan",
    moment: "payt, lahza",
    middle: "oʻrtasi",
    timeline: "vaqt chizigʻi",
    subject: "ega",
    "helper verb": "yordamchi feʼl",
    "main verb": "asosiy feʼl",
    agree: "mos kelmoq",
    positive: "darak gap",
    negative: "inkor gap",
    question: "soʻroq gap",
    "short answer": "qisqa javob",
    "question word": "soʻroq soʻzi",
    interrupt: "boʻlib qoʻymoq, toʻxtatib qoʻymoq",
    "at the same time": "bir vaqtda",
    background: "fon, orqa manzara",
    scene: "manzara",
    describe: "tasvirlamoq",
    event: "voqea",
    suddenly: "toʻsatdan, birdan",
    spelling: "imlo, yozilish",
    vowel: "unli (a, e, i, o, u)",
    consonant: "undosh",
    double: "ikkilantirmoq",
    stress: "urgʻu",
    "state verb": "holat feʼli",
    "action verb": "harakat feʼli",
    "signal word": "belgi soʻz",
    ending: "qoʻshimcha",
    "word order": "soʻz tartibi",
    comma: "vergul",
  },

  sections: [
    /* ───────────────────────── 1. WHAT ───────────────────────── */
    {
      id: "what",
      title: ["What is it? (the big idea)", "Bu nima? (asosiy gʻoya)"],
      blocks: [
        {
          t: "note",
          tone: "tip",
          en: "**Before you start: you already know both parts!** In lesson 3 you learned **am / is / are + verb-ing**: *I **am reading** now.* In lesson 5 you learned **was / were**, the past of *be*. Put them together and you get the past continuous: *I **was reading** at 8 o'clock yesterday.* Only **am / is / are** changes to **was / were**. The **-ing** stays.",
          uz: "**Boshlashdan oldin: ikkala qismni ham bilasiz!** 3-darsda **am / is / are + feʼl-ing** ni oʻrgangansiz: *I am reading now.* (Hozir kitob oʻqiyapman.) 5-darsda **was / were** ni, yaʼni *be* feʼlining oʻtgan zamonini oʻrgangansiz. Ikkalasini birlashtirsangiz, Past Continuous hosil boʻladi: *I was reading at 8 o'clock yesterday.* (Kecha soat 8 da kitob oʻqiyotgan edim.) Faqat **am / is / are** oʻrniga **was / were** keladi. **-ing** joyida qoladi.",
        },
        {
          t: "words",
          items: [
            ["past continuous", "oʻtgan davomli zamon"],
            ["in progress / going on", "davom etayotgan, jarayonda"],
            ["moment", "payt, lahza"],
            ["middle", "oʻrtasi"],
            ["start", "boshlamoq"],
            ["finish", "tugatmoq"],
            ["timeline", "vaqt chizigʻi"],
            ["photo", "surat"],
          ],
        },
        {
          t: "p",
          en: "The **past continuous** tells us about an action that was **in progress** at a moment in the past. *In progress* means **going on**: the action started before that moment, and at that moment it was not finished yet.",
          uz: "**Past Continuous** (oʻtgan davomli zamon) oʻtmishdagi maʼlum bir paytda **davom etayotgan** ish haqida gapiradi. Bu ish oʻsha paytdan oldin boshlangan va oʻsha paytda hali tugamagan edi.",
        },
        {
          t: "table",
          caption: ["A timeline: Aziz, yesterday evening", "Vaqt chizigʻi: Aziz, kecha kechqurun"],
          head: ["Time", "What was Aziz doing?", "🇺🇿"],
          rows: [
            ["7:00", "He **started** his homework. *(one moment → past simple)*", "Uy vazifasini boshladi."],
            ["7:30", "He **was doing** his homework. ← in the middle", "Uy vazifasini qilayotgan edi."],
            ["8:00", "He **was doing** his homework. ← still in the middle", "Hali ham uy vazifasini qilayotgan edi."],
            ["8:30", "He **finished** his homework. *(one moment → past simple)*", "Uy vazifasini tugatdi."],
          ],
        },
        {
          t: "example",
          en: "At 8 o'clock yesterday, Aziz **was doing** his homework.",
          uz: "Kecha soat 8 da Aziz uy vazifasini qilayotgan edi.",
          why: [
            "At 8 o'clock Aziz was **in the middle** of his homework. He started before 8 and finished after 8. We don't talk about the start or the end, only about the middle, so we use the past continuous: **was doing**.",
            "Soat 8 da Aziz uy vazifasining **oʻrtasida** edi. U 8 dan oldin boshlagan va 8 dan keyin tugatgan. Biz boshlanishi yoki tugashi haqida emas, faqat oʻrtasi haqida gapiryapmiz, shuning uchun Past Continuous: **was doing**.",
          ],
        },
        {
          t: "example",
          en: "At 9 pm last night, we **were watching** a film.",
          uz: "Kecha kechqurun soat 9 da film koʻrayotgan edik.",
          why: [
            "At 9 pm the film was on, and we were in front of the TV. The watching was going on at that moment. **We → were.**",
            "Soat 9 da film davom etayotgan edi, biz esa televizor oldida edik. Film koʻrish aynan oʻsha paytda davom etayotgan edi. **We → were.**",
          ],
        },
        {
          t: "p",
          en: "**A full story or a photo?** The past simple tells the **whole** action, from start to end: *Aziz **did** his homework.* (He started and finished it.) The past continuous is like a **photo** taken in the middle of the action: *Aziz **was doing** his homework.* (In the photo he is still working. We don't see the end.)",
          uz: "**Toʻliq hikoyami yoki surat?** Past Simple ishni **butunligicha**, boshidan oxirigacha aytadi: *Aziz did his homework.* (Aziz uy vazifasini qildi: boshladi va tugatdi.) Past Continuous esa ishning oʻrtasida olingan **suratga** oʻxshaydi: *Aziz was doing his homework.* (Suratda u hali ishlayapti. Oxirini koʻrmaymiz.)",
        },
        {
          t: "table",
          caption: ["Now or then?", "Hozirmi yoki oʻshandami?"],
          head: ["", "Present continuous (lesson 3)", "Past continuous (this lesson)"],
          rows: [
            ["When?", "**now**, at this moment", "at a moment **in the past**"],
            ["Example", "I **am reading** now.", "I **was reading** at 8 pm yesterday."],
            ["🇺🇿", "Hozir kitob oʻqiyapman.", "Kecha kechqurun soat 8 da kitob oʻqiyotgan edim."],
          ],
        },
      ],
    },

    /* ───────────────────────── 2. BUILT ───────────────────────── */
    {
      id: "built",
      title: ["How it's built: the formula, part by part", "Qanday tuziladi: formula, qismma-qism"],
      blocks: [
        {
          t: "words",
          items: [
            ["subject", "ega"],
            ["helper verb", "yordamchi feʼl"],
            ["main verb", "asosiy feʼl"],
            ["verb-ing", "feʼlning -ing shakli"],
            ["the rest", "gapning qolgan qismi"],
            ["agree (with)", "mos kelmoq"],
            ["part", "qism"],
          ],
        },
        {
          t: "formula",
          title: ["The formula (positive sentence)", "Formula (darak gap)"],
          rows: [
            {
              form: "+",
              formula: "Subject + **was / were** + **verb-ing** + the rest",
              example: "Malika **was cooking** plov.",
              uz: "Ega + was / were + feʼl-ing + qolgan qism · Malika palov pishirayotgan edi.",
            },
          ],
        },
        {
          t: "table",
          head: ["Subject", "was / were", "verb-ing", "The rest", "🇺🇿"],
          rows: [
            ["Malika", "**was**", "**cooking**", "plov at 6 pm.", "Malika soat 6 da palov pishirayotgan edi."],
            ["My brothers", "**were**", "**playing**", "football in the yard.", "Akalarim hovlida futbol oʻynayotgan edi."],
            ["I", "**was**", "**sleeping**", "at midnight.", "Yarim tunda uxlayotgan edim."],
            ["We", "**were**", "**waiting**", "for the bus.", "Biz avtobus kutayotgan edik."],
          ],
        },
        {
          t: "p",
          en: "**1. Subject** = *who* does the action. It can be **I, you, he, she, it, we, they**, or a name or a person: **Aziz, my mum, the children**. In English the subject **always** has to be there.",
          uz: "**1. Ega (subject)** – ishni *kim* qilayotgani. Bu **I, you, he, she, it, we, they** yoki ism, shaxs boʻlishi mumkin: **Aziz, my mum, the children**. Ingliz tilida ega **doim** boʻlishi shart.",
        },
        {
          t: "p",
          en: "**2. was / were** = the **helper verb**. It is the past of *am / is / are*. It does two jobs: it shows that the action was in the **past**, and it **agrees** with the subject: **I / he / she / it → was**, **you / we / they → were**. Here it doesn't have its own meaning. It works together with the -ing verb.",
          uz: "**2. was / were** – **yordamchi feʼl** (helper verb). Bu *am / is / are* ning oʻtgan zamon shakli. U ikki ish qiladi: ish **oʻtmishda** boʻlganini koʻrsatadi va egaga **mos keladi**: **I / he / she / it → was**, **you / we / they → were**. Bu yerda uning oʻz maʼnosi yoʻq, u -ing li feʼl bilan birga ishlaydi.",
        },
        {
          t: "p",
          en: "**3. verb-ing** = the **main verb**, the action word, with **-ing** at the end: *cook → cooking, play → playing, sleep → sleeping*. The -ing shows that the action was **going on**, not finished. It is the same -ing as in lesson 3. Some verbs change their spelling before -ing (*write → writing, sit → sitting*). See part 5.",
          uz: "**3. Feʼl-ing** – **asosiy feʼl** (main verb), yaʼni ish-harakatni bildiruvchi soʻz, oxiriga **-ing** qoʻshilgan: *cook → cooking, play → playing, sleep → sleeping*. -ing ish **davom etayotganini**, hali tugamaganini koʻrsatadi. Bu 3-darsdagi -ing ning xuddi oʻzi. Baʼzi feʼllar -ing oldidan yozilishini oʻzgartiradi (*write → writing, sit → sitting*). 5-qismga qarang.",
        },
        {
          t: "p",
          en: "**4. The rest** = more information: **what?** (*plov*), **where?** (*in the yard*), **when?** (*at 6 pm, at midnight*).",
          uz: "**4. Gapning qolgan qismi** – qoʻshimcha maʼlumot: **nima?** (*plov*), **qayerda?** (*in the yard*), **qachon?** (*at 6 pm, at midnight*).",
        },
        {
          t: "table",
          caption: ["am / is / are → was / were", "am / is / are → was / were"],
          head: ["Subject", "Present continuous (lesson 3)", "Past continuous (this lesson)"],
          rows: [
            ["I", "I **am** reading", "I **was** reading"],
            ["he / she / it", "she **is** reading", "she **was** reading"],
            ["you / we / they", "they **are** reading", "they **were** reading"],
          ],
        },
        {
          t: "p",
          en: "Look at the table: **am** and **is** both become **was**. **are** becomes **were**. The **-ing** verb doesn't change at all.",
          uz: "Jadvalga qarang: **am** ham, **is** ham **was** ga aylanadi. **are** esa **were** ga aylanadi. **-ing** li feʼl umuman oʻzgarmaydi.",
        },
        {
          t: "example",
          en: "I **am reading** now. → I **was reading** at 8 pm yesterday.",
          uz: "Hozir kitob oʻqiyapman. → Kecha kechqurun soat 8 da kitob oʻqiyotgan edim.",
          why: [
            "The same action at a different time. *now* → **am**. *at 8 pm yesterday* → **was**. Only the helper verb changes.",
            "Ish bir xil, vaqt boshqa. *now* (hozir) → **am**. *at 8 pm yesterday* (kecha kechqurun soat 8 da) → **was**. Faqat yordamchi feʼl oʻzgaradi.",
          ],
        },
        {
          t: "note",
          tone: "warn",
          en: "**Always two parts!** The past continuous needs **both** parts: **was / were** AND **verb-ing**. ~~I was read.~~ ❌ (no -ing) · ~~I reading.~~ ❌ (no was) · *I **was reading**.* ✅",
          uz: "**Doim ikki qism!** Past Continuous ga **ikkala** qism ham kerak: **was / were** VA **feʼl-ing**. ~~I was read.~~ ❌ (-ing yoʻq) · ~~I reading.~~ ❌ (was yoʻq) · *I was reading.* ✅",
        },
      ],
    },

    /* ───────────────────────── 3. FORMS ───────────────────────── */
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
            ["move", "koʻchmoq, siljimoq"],
            ["short form", "qisqa shakl"],
            ["change", "oʻzgarmoq"],
          ],
        },
        {
          t: "formula",
          title: ["All three forms", "Uchala shakl"],
          rows: [
            {
              form: "+",
              formula: "Subject + **was / were** + verb-ing + the rest",
              example: "She **was sleeping**.",
              uz: "Ega + was / were + feʼl-ing + qolgan qism · U uxlayotgan edi.",
            },
            {
              form: "-",
              formula: "Subject + **wasn't / weren't** + verb-ing + the rest",
              example: "She **wasn't sleeping**.",
              uz: "Ega + wasn't / weren't + feʼl-ing + qolgan qism · U uxlamayotgan edi.",
            },
            {
              form: "?",
              formula: "**Was / Were** + subject + verb-ing + the rest?",
              example: "**Was** she **sleeping**?",
              uz: "Was / Were + ega + feʼl-ing + qolgan qism? · U uxlayotgan edimi?",
            },
          ],
        },

        // ➕ Positive
        {
          t: "p",
          en: "**➕ Positive.** Subject + **was / were** + verb-ing.",
          uz: "**➕ Darak gap.** Ega + **was / were** + feʼl-ing.",
        },
        {
          t: "table",
          head: ["I / he / she / it", "you / we / they"],
          rows: [
            ["I **was working**.", "You **were working**."],
            ["She **was working**.", "We **were working**."],
            ["It **was raining**.", "They **were working**."],
          ],
        },
        {
          t: "example",
          en: "Malika **was reading** a book at 10 pm.",
          uz: "Malika kechqurun soat 10 da kitob oʻqiyotgan edi.",
          why: [
            "Malika = *she*, so **was**. *read* + -ing = **reading**. At 10 pm she was in the middle of the book.",
            "Malika = *she*, shuning uchun **was**. *read* + -ing = **reading**. Soat 10 da u kitobning oʻrtasida edi.",
          ],
        },
        {
          t: "example",
          en: "The boys **were playing** football in the yard.",
          uz: "Bolalar hovlida futbol oʻynayotgan edi.",
          why: [
            "*The boys* = *they*, so **were**. One boy → *was*. Two or more boys → *were*.",
            "*The boys* (bolalar) = *they*, shuning uchun **were**. Bitta bola → *was*. Ikki va undan koʻp bola → *were*.",
          ],
        },
        {
          t: "example",
          en: "It **was raining** when I woke up.",
          uz: "Uygʻonganimda yomgʻir yogʻayotgan edi.",
          why: [
            "*It* → **was**. We use *it* for the weather: *It was raining. It was snowing.* The rain was going on when I woke up (*woke up* = past simple, one moment).",
            "*It* → **was**. Ob-havo haqida *it* ishlatamiz: *It was raining* (yomgʻir yogʻayotgan edi), *It was snowing* (qor yogʻayotgan edi). Men uygʻonganimda yomgʻir davom etayotgan edi (*woke up* – Past Simple, bir lahza).",
          ],
        },

        // ➖ Negative
        {
          t: "p",
          en: "**➖ Negative.** Add **not** after **was / were**. Short forms: **was not = wasn't**, **were not = weren't**.",
          uz: "**➖ Inkor gap.** **was / were** dan keyin **not** qoʻshiladi. Qisqa shakllari: **was not = wasn't**, **were not = weren't**.",
        },
        {
          t: "table",
          head: ["I / he / she / it", "you / we / they"],
          rows: [
            ["I **wasn't** (was not) **working**.", "You **weren't** (were not) **working**."],
            ["He **wasn't working**.", "They **weren't working**."],
          ],
        },
        {
          t: "steps",
          title: ["Step by step", "Qadamma-qadam"],
          en: [
            "Take the positive sentence: *She **was sleeping**.*",
            "Put **not** after **was**: *She **was not** sleeping.*",
            "If you like, make it short: *She **wasn't** sleeping.*",
            "The -ing verb **doesn't change**. And there is **no did**: ~~She didn't sleeping.~~",
          ],
          uz: [
            "Darak gapni oling: *She was sleeping.*",
            "**was** dan keyin **not** qoʻying: *She was not sleeping.*",
            "Xohlasangiz, qisqartiring: *She wasn't sleeping.*",
            "-ing li feʼl **oʻzgarmaydi**. **did** ham kerak emas: ~~She didn't sleeping.~~",
          ],
        },
        {
          t: "example",
          en: "I **wasn't listening** to the teacher.",
          uz: "Oʻqituvchini tinglamayotgan edim.",
          why: [
            "*I* → **was** → **wasn't**. The -ing verb stays the same: *listening*.",
            "*I* → **was** → **wasn't**. -ing li feʼl oʻzgarmaydi: *listening*.",
          ],
        },
        {
          t: "example",
          en: "We **weren't sleeping** at midnight.",
          uz: "Yarim tunda uxlamayotgan edik.",
          why: [
            "*We* → **were** → **weren't**. Not ~~wasn't~~: *was* is only for I / he / she / it.",
            "*We* → **were** → **weren't**. ~~wasn't~~ emas: *was* faqat I / he / she / it uchun.",
          ],
        },
        {
          t: "example",
          en: "Aziz **wasn't playing**. He **was reading**.",
          uz: "Aziz oʻynamayotgan edi. U kitob oʻqiyotgan edi.",
          why: [
            "The past continuous already has a helper verb (**was**), so we don't need *did*. ~~Aziz didn't playing~~ is wrong.",
            "Past Continuous da yordamchi feʼl (**was**) allaqachon bor, shuning uchun *did* kerak emas. ~~Aziz didn't playing~~ – xato.",
          ],
        },

        // ❓ Question
        {
          t: "p",
          en: "**❓ Question.** **Was / Were** moves to the front, before the subject.",
          uz: "**❓ Soʻroq gap.** **Was / Were** gap boshiga, egadan oldinga chiqadi.",
        },
        {
          t: "table",
          head: ["I / he / she / it", "you / we / they"],
          rows: [
            ["**Was** I working?", "**Were** you working?"],
            ["**Was** she working?", "**Were** they working?"],
          ],
        },
        {
          t: "steps",
          title: ["Step by step", "Qadamma-qadam"],
          en: [
            "Take the positive sentence: *They **were playing** chess.*",
            "Move **were** to the front, before the subject: ***Were** they … chess?*",
            "Keep the -ing verb after the subject: ***Were** they **playing** chess?*",
            "No *did*: ~~Did they playing chess?~~ ~~Did they were playing?~~",
          ],
          uz: [
            "Darak gapni oling: *They were playing chess.*",
            "**were** ni gap boshiga, egadan oldinga chiqaring: *Were they … chess?*",
            "-ing li feʼl egadan keyin qoladi: *Were they playing chess?*",
            "*did* kerak emas: ~~Did they playing chess?~~ ~~Did they were playing?~~",
          ],
        },
        {
          t: "example",
          en: "**Were** you **sleeping** when I called?",
          uz: "Qoʻngʻiroq qilganimda uxlayotgan edingmi?",
          why: [
            "*you* → **were**, and *Were* goes before *you*. *I called* is the past simple: a short action.",
            "*you* → **were**, va *Were* *you* dan oldin turadi. *I called* – Past Simple, qisqa ish.",
          ],
        },
        {
          t: "example",
          en: "**Was** Malika **cooking** when you came home?",
          uz: "Uyga kelganingda Malika ovqat pishirayotgan edimi?",
          why: [
            "Malika = *she* → **Was**. The -ing verb stays after the subject: *Was Malika cooking*, not ~~Was cooking Malika~~.",
            "Malika = *she* → **Was**. -ing li feʼl egadan keyin qoladi: *Was Malika cooking*, ~~Was cooking Malika~~ emas.",
          ],
        },
        {
          t: "example",
          en: "**Was** it **snowing** in the morning?",
          uz: "Ertalab qor yogʻayotgan edimi?",
          why: [
            "*it* → **Was**. The order is the same every time: **Was / Were** + subject + verb-ing.",
            "*it* → **Was**. Tartib har doim bir xil: **Was / Were** + ega + feʼl-ing.",
          ],
        },

        // What's the difference?
        {
          t: "diff",
          en: [
            "In the **positive**, **was / were** stands **after** the subject: *She **was** reading.*",
            "In the **negative**, we add **not** (n't) to **was / were**: *She **wasn't** reading.*",
            "In the **question**, **was / were** moves **before** the subject: ***Was** she reading?*",
            "In all three, the main verb is **the same**: **verb-ing** (*reading*). It never changes.",
            "**No did, ever.** The past continuous already has its helper verb, **was / were**. ~~Did she reading?~~ and ~~She didn't reading.~~ are wrong. (It's the same rule as *be* in lesson 5: ~~Did you were…?~~)",
            "**was** for I / he / she / it, **were** for you / we / they, in all three forms.",
          ],
          uz: [
            "**Darak gapda** **was / were** egadan **keyin** turadi: *She was reading.*",
            "**Inkor gapda** **was / were** ga **not** (n't) qoʻshamiz: *She wasn't reading.*",
            "**Soʻroq gapda** **was / were** egadan **oldinga** chiqadi: *Was she reading?*",
            "Uchalasida ham asosiy feʼl **bir xil**: **feʼl-ing** (*reading*). U hech qachon oʻzgarmaydi.",
            "**Hech qachon did yoʻq.** Past Continuous ning oʻz yordamchi feʼli bor: **was / were**. ~~Did she reading?~~ va ~~She didn't reading.~~ – xato. (Bu 5-darsdagi *be* qoidasi bilan bir xil: ~~Did you were…?~~ deyilmaydi.)",
            "Uchala shaklda ham **was** – I / he / she / it uchun, **were** – you / we / they uchun.",
          ],
        },
        {
          t: "table",
          caption: ["Present continuous → past continuous: what changes?", "Present Continuous → Past Continuous: nima oʻzgaradi?"],
          head: ["", "Present continuous (lesson 3)", "Past continuous (this lesson)"],
          rows: [
            ["➕", "She **is** reading.", "She **was** reading."],
            ["➖", "She **isn't** reading.", "She **wasn't** reading."],
            ["❓", "**Is** she reading?", "**Was** she reading?"],
          ],
        },
        {
          t: "p",
          en: "Look: the sentences are built **in exactly the same way**. Only **is** changes to **was** (and **are** changes to **were**).",
          uz: "Qarang: gaplar **aynan bir xil** tuzilgan. Faqat **is** oʻrniga **was** (**are** oʻrniga esa **were**) keladi.",
        },
      ],
    },

    /* ───────────────────────── 4. MORE ───────────────────────── */
    {
      id: "more",
      title: ["Short answers, wh- questions, when and while", "Qisqa javoblar, soʻroq soʻzli savollar, when va while"],
      blocks: [
        {
          t: "words",
          items: [
            ["short answer", "qisqa javob"],
            ["question word", "soʻroq soʻzi"],
            ["repeat", "takrorlamoq"],
            ["join", "bogʻlamoq, qoʻshmoq"],
            ["interrupt", "boʻlib qoʻymoq, toʻxtatib qoʻymoq"],
            ["at the same time", "bir vaqtda"],
            ["comma", "vergul"],
            ["while", "…ayotganda, …gan paytda"],
          ],
        },

        // Short answers
        {
          t: "p",
          en: "**Short answers.** When someone asks a *Was / Were* question, we answer with **was / were**. We don't repeat the -ing verb.",
          uz: "**Qisqa javoblar.** Kimdir *Was / Were* bilan savol bersa, **was / were** bilan javob beramiz. -ing li feʼlni takrorlamaymiz.",
        },
        {
          t: "table",
          head: ["Question", "✅ Yes", "❌ No", "🇺🇿"],
          rows: [
            ["**Were** you sleeping?", "Yes, I **was**.", "No, I **wasn't**.", "Uxlayotgan edingmi? – Ha, uxlayotgan edim. / Yoʻq, uxlamayotgan edim."],
            ["**Was** Aziz playing?", "Yes, he **was**.", "No, he **wasn't**.", "Aziz oʻynayotgan edimi? – Ha, oʻynayotgan edi. / Yoʻq, oʻynamayotgan edi."],
            ["**Were** they waiting?", "Yes, they **were**.", "No, they **weren't**.", "Ular kutayotgan edimi? – Ha, kutayotgan edi. / Yoʻq, kutmayotgan edi."],
            ["**Was** it raining?", "Yes, it **was**.", "No, it **wasn't**.", "Yomgʻir yogʻayotgan edimi? – Ha, yogʻayotgan edi. / Yoʻq, yogʻmayotgan edi."],
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**Careful with *you*.** The question says **Were you…?**, but the answer is about **I**, so it's **I was**: *Were you sleeping? Yes, I **was**.* (not ~~Yes, I were~~). And don't answer with *did*: ~~Yes, I did.~~",
          uz: "***you* bilan ehtiyot boʻling.** Savolda **Were you…?** turibdi, lekin javob **I** haqida, shuning uchun **I was**: *Were you sleeping? – Yes, I was.* (~~Yes, I were~~ emas). *did* bilan ham javob berilmaydi: ~~Yes, I did.~~",
        },

        // Wh- questions
        {
          t: "p",
          en: "**Wh- questions.** Question word + **was / were** + subject + **verb-ing** + the rest?",
          uz: "**Soʻroq soʻzli savollar.** Soʻroq soʻzi + **was / were** + ega + **feʼl-ing** + qolgan qism?",
        },
        {
          t: "table",
          head: ["Question word", "was / were", "Subject", "verb-ing", "The rest", "🇺🇿"],
          rows: [
            ["**What**", "were", "you", "**doing**", "at 8 o'clock?", "Soat 8 da nima qilayotgan eding?"],
            ["**Where**", "was", "Javohir", "**going**?", "", "Javohir qayerga ketayotgan edi?"],
            ["**Why**", "were", "the children", "**laughing**?", "", "Bolalar nega kulayotgan edi?"],
            ["**Who**", "was", "Malika", "**talking**", "to?", "Malika kim bilan gaplashayotgan edi?"],
            ["**What**", "was", "your dad", "**reading**?", "", "Dadang nima oʻqiyotgan edi?"],
          ],
        },
        {
          t: "p",
          en: "**The question word comes first.** Then it's the same as a yes/no question: **was / were + subject + verb-ing**.",
          uz: "**Soʻroq soʻzi birinchi keladi.** Keyin hammasi oddiy savoldagidek: **was / were + ega + feʼl-ing**.",
        },
        {
          t: "note",
          tone: "tip",
          en: "**Good to know: *Who was singing?*** When **who** or **what** is the subject (the person or thing doing the action), we don't add another subject: ***Who was singing**?* · ***What was happening**?*",
          uz: "**Bilib qoʻying:** agar **who** yoki **what** ishni qilayotgan kishi yoki narsani soʻrasa (yaʼni ega boʻlsa), boshqa ega qoʻyilmaydi: *Who was singing?* = Kim qoʻshiq aytayotgan edi? · *What was happening?* = Nima boʻlayotgan edi?",
        },

        // when / while
        {
          t: "p",
          en: "**when and while: joining two actions.** We often use the past continuous **together with** the past simple, in one sentence. The words **when** and **while** join the two parts.",
          uz: "**when va while: ikki ishni bogʻlash.** Past Continuous koʻpincha bitta gapda Past Simple **bilan birga** ishlatiladi. Ikki qismni **when** va **while** soʻzlari bogʻlaydi.",
        },
        {
          t: "formula",
          title: ["A long action + a short action", "Uzoq ish + qisqa ish"],
          rows: [
            {
              form: "+",
              formula: "**long** action (past continuous) + **when** + **short** action (past simple)",
              example: "I **was reading** **when** the phone **rang**.",
              uz: "uzoq ish (Past Continuous) + when + qisqa ish (Past Simple) · Telefon jiringlaganda kitob oʻqiyotgan edim.",
            },
            {
              form: "+",
              formula: "**While** + **long** action (past continuous), **short** action (past simple)",
              example: "**While** I **was reading**, the phone **rang**.",
              uz: "While + uzoq ish (Past Continuous), qisqa ish (Past Simple) · Men kitob oʻqiyotganimda telefon jiringladi.",
            },
          ],
        },
        {
          t: "example",
          en: "I **was reading** **when** the phone **rang**.",
          uz: "Telefon jiringlaganda kitob oʻqiyotgan edim.",
          why: [
            "Reading is the **long** action: it was going on. The phone rang is the **short** action: it happened in one moment, in the middle of the reading. **when** comes before the short action.",
            "Kitob oʻqish – **uzoq** ish: u davom etayotgan edi. Telefon jiringlashi – **qisqa** ish: u bir lahzada, oʻqishning oʻrtasida sodir boʻldi. **when** qisqa ishdan oldin keladi.",
          ],
        },
        {
          t: "example",
          en: "**While** we **were walking** home, it **started** to rain.",
          uz: "Biz uyga ketayotganimizda yomgʻir yogʻa boshladi.",
          why: [
            "**while** comes before the long action (*were walking*). The start of the rain is the short action (*started*).",
            "**while** uzoq ishdan (*were walking*) oldin keladi. Yomgʻirning boshlanishi – qisqa ish (*started*).",
          ],
        },
        {
          t: "example",
          en: "**When** Aziz **came** in, we **were having** dinner.",
          uz: "Aziz kirib kelganda biz kechki ovqat qilayotgan edik.",
          why: [
            "The **when** part can also come **first**. Then we put a **comma** after it. The meaning doesn't change.",
            "**when** qismi gap **boshida** ham kelishi mumkin. Unda undan keyin **vergul** qoʻyiladi. Maʼnosi oʻzgarmaydi.",
          ],
        },
        {
          t: "diff",
          en: [
            "**when** + a **short** action, usually in the past simple: *when the phone **rang***, *when I **saw** him*. (Sometimes *when* goes with a long action too: *When I was walking home, I saw Malika.* That's also right.)",
            "**while** + a **long** action, in the past continuous: *while I **was reading***, *while we **were walking***. **while** means \"during the time that something was going on\". In Uzbek it's often *…ayotganda / …ayotganimda*.",
            "The two parts can change places. If **when / while** is at the **start**, put a **comma** in the middle: ***While** I was reading, the phone rang.* = *The phone rang **while** I was reading.*",
            "Two **long** actions at the same time → **past continuous in both parts**, usually with **while**: ***While** I **was cooking**, my sister **was washing** the dishes.*",
            "Two **short** actions, one after the other → **past simple in both parts**: ***When** the phone **rang**, I **answered** it.* (First it rang, then I answered.)",
          ],
          uz: [
            "**when** + **qisqa** ish, odatda Past Simple da: *when the phone rang* (telefon jiringlaganda), *when I saw him* (uni koʻrganimda). (Baʼzan *when* uzoq ish bilan ham keladi: *When I was walking home, I saw Malika.* Bu ham toʻgʻri.)",
            "**while** + **uzoq** ish, Past Continuous da: *while I was reading* (men kitob oʻqiyotganimda), *while we were walking* (biz yurib ketayotganimizda). **while** – \"biror ish davom etayotgan paytda\" degani. Oʻzbekchada koʻpincha *…ayotganda / …ayotganimda*.",
            "Ikki qism oʻrin almashishi mumkin. Agar **when / while** gap **boshida** boʻlsa, oʻrtada **vergul** qoʻyiladi: *While I was reading, the phone rang.* = *The phone rang while I was reading.*",
            "Bir vaqtda davom etgan ikki **uzoq** ish → **ikkala qismda ham Past Continuous**, odatda **while** bilan: *While I was cooking, my sister was washing the dishes.* (Men ovqat pishirayotganimda singlim idish yuvayotgan edi.)",
            "Ketma-ket boʻlgan ikki **qisqa** ish → **ikkala qismda ham Past Simple**: *When the phone rang, I answered it.* (Avval telefon jiringladi, keyin men javob berdim.)",
          ],
        },
      ],
    },

    /* ───────────────────────── 5. EXCEPTIONS ───────────────────────── */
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
            ["drop", "tushirib qoldirmoq"],
            ["stress", "urgʻu"],
            ["state verb", "holat feʼli"],
            ["action verb", "harakat feʼli"],
            ["own", "ega boʻlmoq"],
          ],
        },

        // 5a spelling
        {
          t: "p",
          en: "**5a. -ing spelling (a reminder from lesson 3).** The rules are the same as in the present continuous.",
          uz: "**5a. -ing ning yozilishi (3-darsdan eslatma).** Qoidalar Present Continuous dagi bilan bir xil.",
        },
        {
          t: "table",
          head: ["Rule", "Examples", "🇺🇿 Qoida"],
          rows: [
            ["**1. Most verbs:** add **-ing**", "read → read**ing** · play → play**ing** · cook → cook**ing**", "Koʻp feʼllarga shunchaki **-ing** qoʻshiladi."],
            ["**2. Verb ends in -e:** drop the **e**, add -ing", "write → writ**ing** · make → mak**ing** · come → com**ing** · dance → danc**ing**", "Feʼl **-e** bilan tugasa, **e** tushib qoladi va -ing qoʻshiladi."],
            ["**but -ee:** keep both e's", "see → see**ing**", "Feʼl **-ee** bilan tugasa, ikkala e ham qoladi."],
            ["**3. Verb ends in -ie:** ie → **y**, add -ing", "lie → l**ying** · die → d**ying** · tie → t**ying**", "Feʼl **-ie** bilan tugasa, ie → **y** boʻladi va -ing qoʻshiladi."],
            ["**4. Short verb, 1 vowel + 1 consonant at the end:** double the last letter", "sit → si**tt**ing · run → ru**nn**ing · swim → swi**mm**ing · get → ge**tt**ing · stop → sto**pp**ing", "Qisqa feʼl bitta unli + bitta undosh bilan tugasa, oxirgi undosh **ikkilanadi**."],
          ],
        },
        {
          t: "p",
          en: "**When we DON'T double:** the verb ends in **w, x or y** (snow → snowing, fix → fixing, play → playing), or the verb is longer and the stress is at the **start** (**LIS**ten → listening, **VIS**it → visiting, **O**pen → opening). *travel*: British English **travelling**, American English **traveling**. Both are right.",
          uz: "**Qachon ikkilanmaydi:** feʼl **w, x yoki y** bilan tugasa (snow → snowing, fix → fixing, play → playing) yoki feʼl uzunroq boʻlib, urgʻu **boshida** boʻlsa (**LIS**ten → listening, **VIS**it → visiting, **O**pen → opening). *travel*: Britaniya inglizchasida **travelling**, Amerika inglizchasida **traveling**. Ikkalasi ham toʻgʻri.",
        },
        {
          t: "note",
          tone: "warn",
          en: "~~writeing~~, ~~siting~~, ~~runing~~, ~~lieing~~ are the most common spelling mistakes. Check the end of the verb before you add -ing.",
          uz: "~~writeing~~, ~~siting~~, ~~runing~~, ~~lieing~~ – eng koʻp uchraydigan imlo xatolari. -ing qoʻshishdan oldin feʼlning oxiriga qarang.",
        },

        // 5b state verbs
        {
          t: "p",
          en: "**5b. State verbs: no -ing!** Some verbs are not actions. They show a **state**: what we know, think, feel, want or have. These **state verbs** usually don't take -ing, so we use the **past simple** for them, even when we talk about a moment in the past. (You met them in lesson 4.)",
          uz: "**5b. Holat feʼllari: -ing yoʻq!** Baʼzi feʼllar ish-harakatni emas, **holatni** bildiradi: nimani bilishimiz, oʻylashimiz, his qilishimiz, xohlashimiz yoki nimaga ega ekanimiz. Bu **holat feʼllari** (state verbs) odatda -ing olmaydi, shuning uchun oʻtmishdagi maʼlum payt haqida gapirganda ham ular bilan **Past Simple** ishlatamiz. (Ular bilan 4-darsda tanishgansiz.)",
        },
        {
          t: "table",
          head: ["Group", "State verbs", "🇺🇿"],
          rows: [
            ["Knowing and thinking", "know, understand, remember, believe", "bilmoq, tushunmoq, eslamoq, ishonmoq"],
            ["Feelings", "like, love, hate, want, need", "yoqtirmoq, sevmoq, yomon koʻrmoq, xohlamoq, kerak boʻlmoq"],
            ["Having", "have (= own), belong", "ega boʻlmoq, tegishli boʻlmoq"],
            ["Senses", "see, hear", "koʻrmoq, eshitmoq"],
          ],
        },
        {
          t: "example",
          en: "I **knew** the answer. (not ~~I was knowing the answer~~)",
          uz: "Javobni bilardim.",
          why: [
            "*know* is a state, not an action. You can't be \"in the middle\" of knowing. So we use the past simple: **knew**.",
            "*know* (bilmoq) – holat, ish-harakat emas. Bilishning \"oʻrtasida\" boʻlib boʻlmaydi. Shuning uchun Past Simple: **knew**.",
          ],
        },
        {
          t: "example",
          en: "Javohir **wanted** a new bike. (not ~~was wanting~~)",
          uz: "Javohir yangi velosiped xohlardi.",
          why: [
            "*want* is a feeling, a state. So: **wanted**, not ~~was wanting~~.",
            "*want* (xohlamoq) – his-tuygʻu, yaʼni holat. Shuning uchun **wanted**, ~~was wanting~~ emas.",
          ],
        },
        {
          t: "example",
          en: "We **were having** lunch when Aziz called. · I **had** a red bike.",
          uz: "Aziz qoʻngʻiroq qilganda tushlik qilayotgan edik. · Qizil velosipedim bor edi.",
          why: [
            "Careful with **have**! *have* = own something → a state: *I **had** a red bike* (not ~~I was having a red bike~~). But *have lunch, have a shower, have fun* are **actions**, so -ing is OK: *We **were having** lunch.*",
            "**have** bilan ehtiyot boʻling! *have* = biror narsaga ega boʻlmoq → holat: *I had a red bike* (~~I was having a red bike~~ emas). Lekin *have lunch* (tushlik qilmoq), *have a shower* (dush qabul qilmoq), *have fun* (maza qilmoq) – **ish-harakat**, shuning uchun -ing boʻladi: *We were having lunch.*",
          ],
        },
        {
          t: "example",
          en: "I **was thinking** about the test. · I **thought** the test was easy.",
          uz: "Test haqida oʻylayotgan edim. · Testni oson deb oʻyladim.",
          why: [
            "*think* = your brain is working → an action → **was thinking**. *think* = your opinion → a state → **thought** (no -ing).",
            "*think* = miyangiz ishlayapti, oʻylab oʻtiribsiz → ish-harakat → **was thinking**. *think* = fikringiz, qarashingiz → holat → **thought** (-ing yoʻq).",
          ],
        },

        // 5c was / were
        {
          t: "p",
          en: "**5c. was or were?** The helper verb must agree with the subject. One person or thing → **was**. Two or more → **were**. And **you** → always **were**.",
          uz: "**5c. was mi yoki were mi?** Yordamchi feʼl egaga mos kelishi kerak. Bitta shaxs yoki narsa → **was**. Ikki va undan koʻp → **were**. **you** esa → har doim **were**.",
        },
        {
          t: "table",
          head: ["was", "were"],
          rows: [
            ["I **was**", "you **were** (one person or many!)"],
            ["he / she / it **was**", "we **were**"],
            ["Aziz **was** · my mum **was** · the dog **was**", "they **were** · Aziz and Malika **were** · the children **were**"],
          ],
        },
        {
          t: "note",
          tone: "warn",
          en: "**you is always were**, even when you talk to one person: *Aziz, **were** you sleeping?* (not ~~was you~~)",
          uz: "**you har doim were bilan keladi**, bitta odamga gapirayotgan boʻlsangiz ham: *Aziz, were you sleeping?* (Aziz, uxlayotgan edingmi?) ~~was you~~ emas.",
        },
        {
          t: "note",
          tone: "rule",
          en: "**Exceptions: short list.** 1) Spelling changes before -ing: writing, sitting, lying. 2) State verbs (know, like, want…) don't take -ing: use the past simple. 3) *have* = own → no -ing, but *have lunch / have a shower* → -ing is OK. 4) *you* always takes **were**.",
          uz: "**Istisnolar: qisqa roʻyxat.** 1) -ing oldidan yozilish oʻzgaradi: writing, sitting, lying. 2) Holat feʼllari (know, like, want…) -ing olmaydi: Past Simple ishlatiladi. 3) *have* = ega boʻlmoq → -ing yoʻq, lekin *have lunch / have a shower* → -ing boʻladi. 4) *you* har doim **were** bilan.",
        },
      ],
    },

    /* ───────────────────────── 6. USE ───────────────────────── */
    {
      id: "use",
      title: ["When we use it", "Qachon ishlatamiz"],
      blocks: [
        {
          t: "words",
          items: [
            ["interrupt", "boʻlib qoʻymoq, toʻxtatib qoʻymoq"],
            ["background", "fon, orqa manzara"],
            ["story", "hikoya"],
            ["event", "voqea"],
            ["describe", "tasvirlamoq"],
            ["suddenly", "toʻsatdan, birdan"],
            ["at the same time", "bir vaqtda"],
            ["one after another", "ketma-ket"],
          ],
        },

        // 1
        {
          t: "p",
          en: "**1. An action that was going on at a moment in the past.** We say the time, and at that time the action was in the middle.",
          uz: "**1. Oʻtmishdagi maʼlum paytda davom etayotgan ish.** Vaqtni aytamiz, oʻsha paytda esa ish oʻrtasida edi.",
        },
        {
          t: "example",
          en: "At 7 o'clock this morning, Dilnoza **was having** breakfast.",
          uz: "Bugun ertalab soat 7 da Dilnoza nonushta qilayotgan edi.",
          why: [
            "At 7 o'clock her breakfast was not finished yet. She was eating at that moment.",
            "Soat 7 da uning nonushtasi hali tugamagan edi. U aynan oʻsha paytda ovqatlanayotgan edi.",
          ],
        },

        // 2
        {
          t: "p",
          en: "**2. A long action and a short action that interrupts it.** The long action was going on (past continuous). Then, in the middle of it, a short action happened (past simple).",
          uz: "**2. Uzoq ish va uni boʻlib qoʻygan qisqa ish.** Uzoq ish davom etayotgan edi (Past Continuous). Keyin uning oʻrtasida qisqa ish sodir boʻldi (Past Simple).",
        },
        {
          t: "table",
          head: ["Long action (was / were + -ing)", "Short action (V2)", "🇺🇿"],
          rows: [
            ["I **was reading**", "when the phone **rang**.", "Telefon jiringlaganda kitob oʻqiyotgan edim."],
            ["We **were playing** football", "when it **started** to rain.", "Yomgʻir yogʻa boshlaganda futbol oʻynayotgan edik."],
            ["Malika **was cooking**", "when she **cut** her finger.", "Malika ovqat pishirayotganda barmogʻini kesib oldi."],
          ],
        },
        {
          t: "example",
          en: "I **was reading** when the phone **rang**.",
          uz: "Telefon jiringlaganda kitob oʻqiyotgan edim.",
          why: [
            "First the reading started and went on: that's the long action, **was reading**. Then, in the middle, the phone rang: one short moment, **rang**. The ringing **interrupted** the reading. Maybe I stopped reading and answered the phone.",
            "Avval kitob oʻqish boshlandi va davom etdi: bu uzoq ish, **was reading**. Keyin uning oʻrtasida telefon jiringladi: bir qisqa lahza, **rang**. Jiringlash oʻqishni **boʻlib qoʻydi**. Ehtimol, men oʻqishni toʻxtatib, telefonga javob bergandirman.",
          ],
        },

        // 3
        {
          t: "p",
          en: "**3. Two long actions at the same time.** Both actions were going on at the same time, so both are in the past continuous. We usually join them with **while** or **and**.",
          uz: "**3. Bir vaqtda davom etgan ikki uzoq ish.** Ikkala ish ham bir vaqtda davom etayotgan edi, shuning uchun ikkalasi ham Past Continuous da. Ularni odatda **while** yoki **and** bilan bogʻlaymiz.",
        },
        {
          t: "example",
          en: "**While** I **was cooking**, my brother **was washing** the dishes.",
          uz: "Men ovqat pishirayotganimda akam idish yuvayotgan edi.",
          why: [
            "Cooking and washing were both long actions, and they were going on at the same time. Nobody interrupted anybody, so both parts are **was / were + -ing**.",
            "Ovqat pishirish ham, idish yuvish ham uzoq ishlar va ular bir vaqtda davom etayotgan edi. Hech kim hech kimni boʻlmadi, shuning uchun ikkala qism ham **was / were + -ing**.",
          ],
        },

        // 4
        {
          t: "p",
          en: "**4. The background of a story.** At the start of a story, the past continuous paints the picture: the weather, the place, what people were doing. Then the **events**, the things that happened, are in the past simple.",
          uz: "**4. Hikoyaning foni (orqa manzarasi).** Hikoya boshida Past Continuous manzarani chizib beradi: ob-havo, joy, odamlar nima qilayotgani. Keyin **voqealar**, yaʼni sodir boʻlgan ishlar Past Simple da aytiladi.",
        },
        {
          t: "example",
          en: "It **was** a cold evening. The wind **was blowing** and people **were hurrying** home. Suddenly, Javohir **saw** a small cat in the snow.",
          uz: "Sovuq oqshom edi. Shamol esayotgan, odamlar uylariga shoshilayotgan edi. Toʻsatdan Javohir qor ichida kichkina mushukchani koʻrdi.",
          why: [
            "*was blowing* and *were hurrying* are the **background**: they paint the picture. *saw* is the **event**: the story begins here. *Suddenly* is a sign of a short event.",
            "*was blowing* va *were hurrying* – **fon**: ular manzarani chizib beradi. *saw* – **voqea**: hikoya shu yerdan boshlanadi. *Suddenly* (toʻsatdan) – qisqa voqea belgisi.",
          ],
        },

        // compare
        {
          t: "table",
          caption: ["Past simple or past continuous? Compare.", "Past Simple mi yoki Past Continuous mi? Solishtiring."],
          head: ["", "Past simple", "Past continuous"],
          rows: [
            ["Sentence", "When Aziz came, we **had** dinner.", "When Aziz came, we **were having** dinner."],
            ["What happened?", "First Aziz came, **then** we started dinner. Two actions, one after another.", "We started dinner **before** Aziz came. He came **in the middle** of it."],
            ["🇺🇿", "Aziz kelganda kechki ovqat qildik. (Avval Aziz keldi, keyin ovqatlandik.)", "Aziz kelganda kechki ovqat qilayotgan edik. (U kelganda biz allaqachon ovqatlanayotgan edik.)"],
          ],
        },
        {
          t: "diff",
          en: [
            "**Past simple** = a finished action, the **whole** thing, or actions **one after another**: *I **got up**, **washed** my face and **had** breakfast.*",
            "**Past continuous** = the **middle** of an action, the long part that was going on: *I **was having** breakfast.*",
            "To choose, ask yourself: **was it going on at that moment** (→ past continuous), **or did it happen and finish** (→ past simple)?",
          ],
          uz: [
            "**Past Simple** – tugagan ish, uning **butuni** yoki **ketma-ket** boʻlgan ishlar: *I got up, washed my face and had breakfast.* (Turdim, yuzimni yuvdim va nonushta qildim.)",
            "**Past Continuous** – ishning **oʻrtasi**, davom etayotgan uzoq qismi: *I was having breakfast.* (Nonushta qilayotgan edim.)",
            "Tanlash uchun oʻzingizdan soʻrang: **oʻsha paytda bu ish davom etayotgan edimi** (→ Past Continuous), **yoki sodir boʻlib, tugadimi** (→ Past Simple)?",
          ],
        },
      ],
    },

    /* ───────────────────────── 7. SIGNALS ───────────────────────── */
    {
      id: "signals",
      title: ["Signal words", "Belgi soʻzlar"],
      blocks: [
        {
          t: "words",
          items: [
            ["signal word", "belgi soʻz"],
            ["at that moment", "oʻsha paytda"],
            ["at this time yesterday", "kecha shu paytda"],
            ["midnight", "yarim tun"],
            ["all day", "kun boʻyi"],
            ["decide", "hal qilmoq"],
          ],
        },
        {
          t: "p",
          en: "These words often go with the past continuous.",
          uz: "Bu soʻzlar koʻpincha Past Continuous bilan keladi.",
        },
        {
          t: "table",
          head: ["Signal word", "Example", "🇺🇿"],
          rows: [
            ["**at** 8 o'clock yesterday / **at** midnight", "**At midnight** I was sleeping.", "kecha soat 8 da / yarim tunda · Yarim tunda uxlayotgan edim."],
            ["**at that moment** / **at that time**", "**At that moment** we were having lunch.", "oʻsha paytda · Oʻsha paytda tushlik qilayotgan edik."],
            ["**at this time yesterday**", "**At this time yesterday** I was travelling to Samarkand.", "kecha shu paytda · Kecha shu paytda Samarqandga ketayotgan edim."],
            ["**while**", "**While** I was cooking, …", "…ayotganda · Men ovqat pishirayotganimda, …"],
            ["**when** (+ short action)", "… **when** the phone rang.", "…ganda · … telefon jiringlaganda."],
            ["**from** 6 **to** 8", "**From 6 to 8** we were studying.", "soat 6 dan 8 gacha · Soat 6 dan 8 gacha dars qilayotgan edik."],
            ["**all day / all evening**", "It was raining **all day**.", "kun boʻyi / kechqurun bilan · Kun boʻyi yomgʻir yogʻayotgan edi."],
          ],
        },
        {
          t: "p",
          en: "And for the **short** action (past simple), look for **suddenly** and **when** + a short action: *Suddenly the lights **went** out.*",
          uz: "**Qisqa** ish (Past Simple) uchun esa **suddenly** (toʻsatdan) va **when** + qisqa ish belgilariga qarang: *Suddenly the lights went out.* (Toʻsatdan chiroqlar oʻchib qoldi.)",
        },
        {
          t: "note",
          tone: "warn",
          en: "**Signal words help, but they don't decide everything.** *yesterday* and *last night* go with both tenses: *I **watched** a film last night* (the whole film, finished) · *At 9 pm last night I **was watching** a film* (the middle). Ask yourself: **the middle of the action, or the whole action?**",
          uz: "**Belgi soʻzlar yordam beradi, lekin hammasini hal qilmaydi.** *yesterday* va *last night* ikkala zamon bilan ham keladi: *I watched a film last night* (Kecha kechqurun film koʻrdim – butun film, tugagan) · *At 9 pm last night I was watching a film* (Kecha kechqurun soat 9 da film koʻrayotgan edim – oʻrtasi). Oʻzingizdan soʻrang: **ishning oʻrtasimi yoki butun ishmi?**",
        },
        {
          t: "note",
          tone: "tip",
          en: "With **all day / all evening**, both tenses are right: *It **rained** all day.* · *It **was raining** all day.* The past continuous makes it sound longer, as if it didn't stop.",
          uz: "**all day / all evening** bilan ikkala zamon ham toʻgʻri: *It rained all day.* · *It was raining all day.* Past Continuous uni uzoqroq, goʻyo toʻxtamagandek qilib koʻrsatadi.",
        },
      ],
    },

    /* ───────────────────────── 8. UZBEK ───────────────────────── */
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
            ["separate", "alohida"],
            ["drop", "tushirib qoldirmoq"],
            ["habit", "odat"],
          ],
        },

        // 8a
        {
          t: "p",
          en: "**8a. Good news: Uzbek also has two parts!** In Uzbek, this tense is **-(a)yotgan + edi**: *oʻqi**yotgan edi**m*, *kel**ayotgan edi***. Two parts, just like English!",
          uz: "**8a. Yaxshi xabar: oʻzbek tilida ham ikki qism bor!** Oʻzbekchada bu zamon **-(a)yotgan + edi** bilan yasaladi: *oʻqiyotgan edim*, *kelayotgan edi*. Xuddi inglizchadagidek, ikki qism!",
        },
        {
          t: "table",
          head: ["", "Uzbek", "English"],
          rows: [
            ["the action is going on", "-**(a)yotgan**", "verb-**ing**"],
            ["it was in the past", "**edi**", "**was / were**"],
          ],
        },
        {
          t: "p",
          en: "So **-yotgan ≈ -ing**, and **edi ≈ was / were**. The difference is the **order**: in Uzbek the verb comes first and *edi* comes after it (*oʻqiyotgan edim*). In English **was / were** comes first, and the verb comes after it (*I **was reading***).",
          uz: "Demak, **-yotgan ≈ -ing**, **edi ≈ was / were**. Farq – **tartibda**: oʻzbekchada avval feʼl, keyin *edi* keladi (*oʻqiyotgan edim*). Inglizchada esa avval **was / were**, keyin feʼl keladi (*I was reading*).",
        },
        {
          t: "table",
          head: ["Person", "Uzbek", "English"],
          rows: [
            ["men", "oʻqiyotgan edi**m**", "I **was** reading"],
            ["sen", "oʻqiyotgan edi**ng**", "you **were** reading"],
            ["u", "oʻqiyotgan edi", "he / she **was** reading"],
            ["biz", "oʻqiyotgan edi**k**", "we **were** reading"],
            ["siz", "oʻqiyotgan edi**ngiz**", "you **were** reading"],
            ["ular", "oʻqiyotgan edi(**lar**)", "they **were** reading"],
          ],
        },
        {
          t: "p",
          en: "In Uzbek, the person is in the **ending** (-m, -ng, -k, -ngiz). In English, the **subject** shows the person, and the helper verb has only **two** forms: **was** and **were**. In spoken Uzbek you also hear *oʻqiyotuvdim* or *oʻqiyotgandim*. It's the same tense.",
          uz: "Oʻzbekchada shaxs **qoʻshimchada** koʻrinadi (-m, -ng, -k, -ngiz). Inglizchada shaxsni **ega** koʻrsatadi, yordamchi feʼlning esa faqat **ikki** shakli bor: **was** va **were**. Ogʻzaki nutqda *oʻqiyotuvdim* yoki *oʻqiyotgandim* ham deyiladi. Bu oʻsha zamonning oʻzi.",
        },
        {
          t: "note",
          tone: "warn",
          en: "**Watch out for *u* and *ular*.** In Uzbek, *u oʻqiyotgan edi* and *ular oʻqiyotgan edi* sound almost the same. In English they are different: *he **was** reading*, but *they **were** reading*.",
          uz: "***u* va *ular* ga eʼtibor bering.** Oʻzbekchada *u oʻqiyotgan edi* va *ular oʻqiyotgan edi* deyarli bir xil eshitiladi. Inglizchada esa ular har xil: *he was reading*, lekin *they were reading*.",
        },

        // 8b
        {
          t: "p",
          en: "**8b. The negative.** Uzbek: oʻqi**ma**yotgan edim. English: I **wasn't** reading. In Uzbek, **-ma** goes **inside** the verb. In English, **not** (n't) goes on the helper verb **was / were**, and the -ing verb doesn't change.",
          uz: "**8b. Inkor gap.** Oʻzbekcha: oʻqimayotgan edim. Inglizcha: I wasn't reading. Oʻzbekchada **-ma** feʼlning **ichiga** qoʻshiladi. Inglizchada **not** (n't) yordamchi feʼlga (**was / were**) qoʻshiladi, -ing li feʼl esa oʻzgarmaydi.",
        },

        // 8c
        {
          t: "p",
          en: "**8c. The question.** Uzbek: oʻqiyotgan eding**mi**? English: **Were** you reading? In Uzbek, we add **-mi** at the end, and the word order doesn't change. In English, **was / were** moves to the **front**, before the subject. With a question word: *Nima qilayotgan eding?* = ***What were** you **doing**?*",
          uz: "**8c. Soʻroq gap.** Oʻzbekcha: oʻqiyotgan edingmi? Inglizcha: Were you reading? Oʻzbekchada oxiriga **-mi** qoʻshamiz, soʻz tartibi oʻzgarmaydi. Inglizchada **was / were** gap **boshiga**, egadan oldinga chiqadi. Soʻroq soʻzi bilan: *Nima qilayotgan eding?* = *What were you doing?*",
        },

        // 8d
        {
          t: "p",
          en: "**8d. -ayotganimda = while I was …** Uzbek joins two actions with an **ending**: *oʻqi**yotganimda*** (while I was reading), *kel**ganda*** (when he came). In English we need a **separate word**, **while** or **when**, and then a **full** sentence with a subject and a verb.",
          uz: "**8d. -ayotganimda = while I was …** Oʻzbekcha ikki ishni **qoʻshimcha** bilan bogʻlaydi: *oʻqiyotganimda* (while I was reading), *kelganda* (when he came). Inglizchada esa **alohida soʻz** – **while** yoki **when** kerak, undan keyin esa ega va feʼli bor **toʻliq** gap keladi.",
        },
        {
          t: "table",
          head: ["Uzbek", "English"],
          rows: [
            ["Men kitob oʻqi**yotganimda** telefon jiringladi.", "**While I was reading** a book, the phone rang."],
            ["Aziz kel**ganda** biz ovqatlanayotgan edik.", "**When Aziz came**, we were having dinner."],
          ],
        },
        {
          t: "note",
          tone: "warn",
          en: "*oʻqiyotganimda* has no *edi* in it, so students often forget **was**: ~~While I reading…~~ ❌ → **While I was reading…** ✅",
          uz: "*oʻqiyotganimda* soʻzida *edi* yoʻq, shuning uchun oʻquvchilar koʻpincha **was** ni unutib qoʻyadi: ~~While I reading…~~ ❌ → **While I was reading…** ✅",
        },

        // 8e
        {
          t: "p",
          en: "**8e. -ardi is not this tense.** *Bolaligimda koʻp kitob oʻqirdim* is a **habit** in the past: *When I was a child, I **read** a lot of books.* That's the past simple (lesson 5). Use the past continuous for **-yotgan edi**: an action **in the middle**, at one moment.",
          uz: "**8e. -ardi bu zamon emas.** *Bolaligimda koʻp kitob oʻqirdim* – oʻtmishdagi **odat**: *When I was a child, I read a lot of books.* Bu Past Simple (5-dars). Past Continuous ni **-yotgan edi** uchun ishlating: maʼlum bir paytda **oʻrtasida** boʻlgan ish uchun.",
        },

        // 8f
        {
          t: "table",
          caption: ["8f. Mistakes this causes", "8f. Bundan kelib chiqadigan xatolar"],
          head: ["Uzbek habit", "Mistake", "✅ Right"],
          rows: [
            ["*oʻqiyotgan edim*: students translate *edi* as *was* and forget -ing", "~~I was read.~~", "I was **reading**."],
            ["*oʻqiyotganimda* has no *edi*", "~~While I reading…~~", "While I **was** reading…"],
            ["*u* and *ular* both use *edi*", "~~They was playing.~~", "They **were** playing."],
            ["questions only add -mi, the order stays", "~~You were sleeping?~~ · ~~What you were doing?~~", "**Were you** sleeping? · What **were you** doing?"],
            ["the subject can be dropped (*Uxlayotgan edim.*)", "~~Was sleeping.~~", "**I** was sleeping."],
            ["after lesson 5, *did* goes everywhere", "~~Did you sleeping?~~", "**Were** you sleeping?"],
            ["*Javobni bilardim* sounds long, so students add -ing", "~~I was knowing the answer.~~", "I **knew** the answer."],
          ],
        },
        {
          t: "p",
          en: "Most of these mistakes come from one thing: in Uzbek the past and the person are endings on the verb, but in English they are **separate words** (*I*, *was*) that must be there.",
          uz: "Bu xatolarning koʻpi bitta sababdan: oʻzbekchada oʻtgan zamon va shaxs feʼlga qoʻshimcha boʻlib qoʻshiladi, inglizchada esa ular **alohida soʻzlar** (*I*, *was*) va ular albatta boʻlishi kerak.",
        },
      ],
    },

    /* ───────────────────────── 9. MISTAKES ───────────────────────── */
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Koʻp uchraydigan xatolar va ular nega xato"],
      blocks: [
        {
          t: "mistake",
          wrong: "I was read a book.",
          right: "I was **reading** a book.",
          why: ["After *was / were*, the verb needs **-ing**. Two parts, always.", "*was / were* dan keyin feʼlga **-ing** kerak. Doim ikki qism."],
        },
        {
          t: "mistake",
          wrong: "They was playing football.",
          right: "They **were** playing football.",
          why: ["*they / you / we* → **were**. *was* is only for I / he / she / it.", "*they / you / we* → **were**. *was* faqat I / he / she / it uchun."],
        },
        {
          t: "mistake",
          wrong: "I watching TV when he called.",
          right: "I **was** watching TV when he called.",
          why: ["-ing alone is not a verb. It needs **was / were** before it.", "-ing ning oʻzi feʼl boʻla olmaydi. Undan oldin **was / were** kerak."],
        },
        {
          t: "mistake",
          wrong: "Aziz, was you sleeping in the lesson?",
          right: "Aziz, **were** you sleeping in the lesson?",
          why: ["*you* always takes **were**, even for one person.", "*you* har doim **were** bilan keladi, bitta odam boʻlsa ham."],
        },
        {
          t: "mistake",
          wrong: "Did you sleeping at 10 o'clock?",
          right: "**Were** you sleeping at 10 o'clock?",
          why: ["The past continuous never uses *did*. Its helper is **was / were**, and it goes to the front.", "Past Continuous hech qachon *did* bilan ishlatilmaydi. Uning yordamchi feʼli – **was / were**, u gap boshiga chiqadi."],
        },
        {
          t: "mistake",
          wrong: "He didn't playing.",
          right: "He **wasn't** playing.",
          why: ["The negative is **wasn't / weren't** + verb-ing, not *didn't*.", "Inkor shakli – **wasn't / weren't** + feʼl-ing, *didn't* emas."],
        },
        {
          t: "mistake",
          wrong: "What you were doing?",
          right: "What **were you** doing?",
          why: ["In a question, **were** goes **before** the subject.", "Soʻroq gapda **were** egadan **oldin** keladi."],
        },
        {
          t: "mistake",
          wrong: "While I reading, the lights went out.",
          right: "While I **was** reading, the lights went out.",
          why: ["After *while* you need a full sentence: subject + **was / were** + -ing.", "*while* dan keyin toʻliq gap kerak: ega + **was / were** + -ing."],
        },
        {
          t: "mistake",
          wrong: "I was knowing the answer.",
          right: "I **knew** the answer.",
          why: ["*know* is a state verb. No -ing: use the past simple.", "*know* – holat feʼli. -ing olmaydi: Past Simple ishlatiladi."],
        },
        {
          t: "mistake",
          wrong: "I was sleeping when the phone was ringing.",
          right: "I was sleeping when the phone **rang**.",
          why: ["The ringing is the **short** action that interrupts the long one, so it's past simple: **rang**.", "Jiringlash – uzoq ishni boʻlib qoʻygan **qisqa** ish, shuning uchun Past Simple: **rang**."],
        },
        {
          t: "mistake",
          wrong: "She was siting next to me.",
          right: "She was **sitting** next to me.",
          why: ["*sit*: one vowel + one consonant at the end → double the *t*: si**tt**ing.", "*sit*: oxirida bitta unli + bitta undosh → *t* ikkilanadi: si**tt**ing."],
        },
        {
          t: "mistake",
          wrong: "Malika was writeing a letter.",
          right: "Malika was **writing** a letter.",
          why: ["*write* ends in -e → drop the *e*: **writing**.", "*write* -e bilan tugaydi → *e* tushib qoladi: **writing**."],
        },
      ],
    },

    /* ───────────────────────── 10. SUMMARY ───────────────────────── */
    {
      id: "summary",
      title: ["Summary: cheat sheet", "Xulosa: qisqa eslatma"],
      blocks: [
        {
          t: "table",
          head: ["", "Formula", "Example"],
          rows: [
            ["➕", "Subject + **was / were** + verb-ing", "She **was reading**. They **were playing**."],
            ["➖", "Subject + **wasn't / weren't** + verb-ing", "She **wasn't reading**. They **weren't playing**."],
            ["❓", "**Was / Were** + subject + verb-ing?", "**Was** she **reading**? **Were** they **playing**?"],
            ["Short answer", "Yes, … **was / were**. · No, … **wasn't / weren't**.", "Yes, she **was**. · No, they **weren't**."],
            ["Wh-", "Question word + **was / were** + subject + verb-ing?", "**What were** you **doing**?"],
            ["With the past simple", "long (was / were + -ing) **when** short (V2) · **While** long, short", "I **was reading when** the phone **rang**."],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "Always **two parts**: was / were + verb-ing.",
            "**was** for I / he / she / it. **were** for you / we / they.",
            "**No did**: *wasn't* in the negative, *Was…?* in the question.",
            "Long action → past continuous. Short action → past simple. **when** + short, **while** + long.",
            "State verbs (know, like, want…) → no -ing. Use the past simple.",
          ],
          uz: [
            "Doim **ikki qism**: was / were + feʼl-ing.",
            "**was** – I / he / she / it uchun. **were** – you / we / they uchun.",
            "**did yoʻq**: inkorda *wasn't*, soʻroqda *Was…?*",
            "Uzoq ish → Past Continuous. Qisqa ish → Past Simple. **when** + qisqa, **while** + uzoq.",
            "Holat feʼllari (know, like, want…) → -ing yoʻq. Past Simple ishlatiladi.",
          ],
        },
        {
          t: "p",
          en: "**Signal words:** at 8 o'clock yesterday · at that moment · at this time yesterday · while · when · from 6 to 8",
          uz: "**Belgi soʻzlar:** kecha soat 8 da · oʻsha paytda · kecha shu paytda · …ayotganda · …ganda · soat 6 dan 8 gacha",
        },
      ],
    },
  ],

  /* ───────────────────────── PRACTICE: 48 questions ───────────────────────── */
  exercises: [
    /* Exercise 1 · type */
    {
      id: "pcn-e1",
      title: ["Make the past continuous", "Past Continuous yasang"],
      instr: ["Write **was / were** + the verb with **-ing**.", "**was / were** + **-ing** li feʼlni yozing."],
      questions: [
        {
          id: "pcn-e1-q1",
          kind: "type",
          prompt: "At 8 o'clock yesterday, I ___ (do) my homework.",
          accepted: ["was doing"],
          hint: ["The subject is *I*. Which past form of *be* goes with I? And the verb needs an ending.", "Ega – *I*. *be* ning qaysi oʻtgan zamon shakli I bilan keladi? Feʼlga ham qoʻshimcha kerak."],
          why: ["*I* → **was**, and *do* + -ing = **doing**. At 8 o'clock the homework was going on.", "*I* → **was**, *do* + -ing = **doing**. Soat 8 da uy vazifasi davom etayotgan edi."],
          tr: "Kecha soat 8 da uy vazifamni qilayotgan edim.",
        },
        {
          id: "pcn-e1-q2",
          kind: "type",
          prompt: "My little brothers ___ (play) in the yard when it started to rain.",
          accepted: ["were playing"],
          hint: ["*My little brothers*: is that *he* or *they*?", "*My little brothers* (ukalarim): bu *he* mi yoki *they* mi?"],
          why: ["*My little brothers* = *they* → **were**. *play* + -ing = **playing**. The playing was the long action; the rain started in the middle.", "*My little brothers* = *they* → **were**. *play* + -ing = **playing**. Oʻyin – uzoq ish, yomgʻir uning oʻrtasida boshlandi."],
          tr: "Yomgʻir yogʻa boshlaganda ukalarim hovlida oʻynayotgan edi.",
        },
        {
          id: "pcn-e1-q3",
          kind: "type",
          prompt: "At 5 pm Dilnoza ___ (write) a letter to her grandmother.",
          accepted: ["was writing"],
          hint: ["*write* ends in **-e**. What happens to the -e before -ing?", "*write* **-e** bilan tugaydi. -ing oldidan -e ga nima boʻladi?"],
          why: ["Dilnoza = *she* → **was**. *write* drops the *e*: **writing** (not ~~writeing~~).", "Dilnoza = *she* → **was**. *write* ning *e* si tushib qoladi: **writing** (~~writeing~~ emas)."],
          tr: "Soat 5 da Dilnoza buvisiga xat yozayotgan edi.",
        },
        {
          id: "pcn-e1-q4",
          kind: "type",
          prompt: "We ___ (swim) in the river at noon.",
          accepted: ["were swimming"],
          hint: ["*swim* is short and ends in one vowel + one consonant. What happens to the last letter?", "*swim* – qisqa feʼl, oxirida bitta unli + bitta undosh. Oxirgi harfga nima boʻladi?"],
          why: ["*We* → **were**. *swim* → **swimming**: double the *m*.", "*We* → **were**. *swim* → **swimming**: *m* ikkilanadi."],
          tr: "Tush payti daryoda suzayotgan edik.",
        },
        {
          id: "pcn-e1-q5",
          kind: "type",
          prompt: "When I came in, you ___ (sit) in my chair, Aziz!",
          accepted: ["were sitting"],
          hint: ["Aziz is one person, but look at the subject: *you*. And check the spelling of *sit* + -ing.", "Aziz bitta odam, lekin egaga qarang: *you*. *sit* + -ing ning yozilishini ham tekshiring."],
          why: ["*you* always takes **were**, even for one person. *sit* → **sitting**: double the *t*.", "*you* har doim **were** bilan, bitta odam boʻlsa ham. *sit* → **sitting**: *t* ikkilanadi."],
          tr: "Men kirganimda, sen mening stulimda oʻtirgan eding, Aziz!",
        },
      ],
    },

    /* Exercise 2 · choose */
    {
      id: "pcn-e2",
      title: ["was or were? Which spelling?", "was mi yoki were mi? Qaysi yozilish toʻgʻri?"],
      instr: ["Choose the right word.", "Toʻgʻri soʻzni tanlang."],
      questions: [
        {
          id: "pcn-e2-q1",
          kind: "choose",
          prompt: "The children ___ dancing at the wedding.",
          options: ["was", "were", "did"],
          accepted: ["were"],
          hint: ["*The children*: one person or many? Which pronoun is it?", "*The children* (bolalar): bitta odammi yoki koʻpmi? Qaysi olmoshga teng?"],
          why: ["*The children* = *they* → **were**. *did* is never used with -ing.", "*The children* = *they* → **were**. *did* hech qachon -ing bilan ishlatilmaydi."],
          tr: "Bolalar toʻyda raqsga tushayotgan edi.",
        },
        {
          id: "pcn-e2-q2",
          kind: "choose",
          prompt: "My mum ___ cooking plov when I came home.",
          options: ["were", "was", "did"],
          accepted: ["was"],
          hint: ["*My mum* is one person. Which pronoun is that?", "*My mum* (oyim) – bitta odam. Bu qaysi olmosh?"],
          why: ["*My mum* = *she* → **was**.", "*My mum* = *she* → **was**."],
          tr: "Uyga kelganimda oyim palov pishirayotgan edi.",
        },
        {
          id: "pcn-e2-q3",
          kind: "choose",
          prompt: "At 10 pm Javohir was ___ a film.",
          options: ["watched", "watch", "watching"],
          accepted: ["watching"],
          hint: ["This tense has two parts. What does the main verb need after *was*?", "Bu zamon ikki qismdan iborat. *was* dan keyin asosiy feʼlga nima kerak?"],
          why: ["*was* + verb-**ing**: **was watching**. ~~was watch~~ and ~~was watched~~ are wrong.", "*was* + feʼl-**ing**: **was watching**. ~~was watch~~ ham, ~~was watched~~ ham xato."],
          tr: "Kechqurun soat 10 da Javohir film koʻrayotgan edi.",
        },
        {
          id: "pcn-e2-q4",
          kind: "choose",
          prompt: "Malika was ___ to music in her room.",
          options: ["listenning", "listening", "listning"],
          accepted: ["listening"],
          hint: ["Say the verb: where is the stress? Do we double the last letter when the stress is at the start?", "Feʼlni ayting: urgʻu qayerda? Urgʻu boshida boʻlsa, oxirgi harf ikkilanadimi?"],
          why: ["**LIS**ten has the stress at the start, so we don't double the *n*: **listening**.", "**LIS**ten da urgʻu boshida, shuning uchun *n* ikkilanmaydi: **listening**."],
          tr: "Malika xonasida musiqa tinglayotgan edi.",
        },
        {
          id: "pcn-e2-q5",
          kind: "choose",
          prompt: "When I got home, the cat was ___ on the sofa.",
          options: ["lieing", "liing", "lying"],
          accepted: ["lying"],
          hint: ["The verb is *lie*. What happens to **-ie** before -ing?", "Feʼl – *lie*. -ing oldidan **-ie** ga nima boʻladi?"],
          why: ["**-ie → y** before -ing: lie → **lying** (like die → dying).", "-ing oldidan **-ie → y**: lie → **lying** (die → dying kabi)."],
          tr: "Uyga kelganimda mushuk divanda yotgan edi.",
        },
      ],
    },

    /* Exercise 3 · full (negative) */
    {
      id: "pcn-e3",
      title: ["Make it negative", "Inkor gapga aylantiring"],
      instr: ["Write the whole sentence in the negative.", "Butun gapni inkor shaklda yozing."],
      questions: [
        {
          id: "pcn-e3-q1",
          kind: "full",
          prompt: "I was sleeping at 11 o'clock.",
          accepted: ["I wasn't sleeping at 11 o'clock.", "I was not sleeping at 11 o'clock.", "I wasn't sleeping at eleven o'clock.", "I was not sleeping at eleven o'clock."],
          hint: ["Which word gets *not*: the helper verb or the -ing verb?", "*not* qaysi soʻzga qoʻshiladi: yordamchi feʼlgami yoki -ing li feʼlgami?"],
          why: ["Add **not** after *was*: **wasn't sleeping**. The -ing verb doesn't change.", "*was* dan keyin **not** qoʻshamiz: **wasn't sleeping**. -ing li feʼl oʻzgarmaydi."],
          tr: "Soat 11 da uxlamayotgan edim.",
        },
        {
          id: "pcn-e3-q2",
          kind: "full",
          prompt: "They were playing chess.",
          accepted: ["They weren't playing chess.", "They were not playing chess."],
          hint: ["Does this sentence need *did*? Look: it already has a helper verb.", "Bu gapga *did* kerakmi? Qarang: unda yordamchi feʼl allaqachon bor."],
          why: ["No *did*. Just add **not** to *were*: **weren't playing**.", "*did* kerak emas. *were* ga **not** qoʻshiladi, xolos: **weren't playing**."],
          tr: "Ular shaxmat oʻynamayotgan edi.",
        },
        {
          id: "pcn-e3-q3",
          kind: "full",
          prompt: "Malika was listening to the teacher.",
          accepted: ["Malika wasn't listening to the teacher.", "Malika was not listening to the teacher."],
          hint: ["Does the -ing verb change in the negative?", "Inkor gapda -ing li feʼl oʻzgaradimi?"],
          why: ["*was* → **wasn't**, and *listening* stays the same.", "*was* → **wasn't**, *listening* esa oʻzgarmaydi."],
          tr: "Malika oʻqituvchini tinglamayotgan edi.",
        },
        {
          id: "pcn-e3-q4",
          kind: "full",
          prompt: "We were waiting for the bus.",
          accepted: ["We weren't waiting for the bus.", "We were not waiting for the bus."],
          hint: ["Keep the same helper verb and make it negative. Don't change *waiting*.", "Oʻsha yordamchi feʼlni qoldirib, uni inkor qiling. *waiting* ni oʻzgartirmang."],
          why: ["*We* → *were* → **weren't**. Not ~~wasn't~~: *we* is more than one person.", "*We* → *were* → **weren't**. ~~wasn't~~ emas: *we* – bir nechta odam."],
          tr: "Biz avtobus kutmayotgan edik.",
        },
        {
          id: "pcn-e3-q5",
          kind: "full",
          prompt: "It was raining in the morning.",
          accepted: ["It wasn't raining in the morning.", "It was not raining in the morning."],
          hint: ["*it* is like *he / she*. Add the negative to the helper verb, not *did*.", "*it* – *he / she* kabi. Inkorni *did* ga emas, yordamchi feʼlga qoʻshing."],
          why: ["*it* → *was* → **wasn't raining**.", "*it* → *was* → **wasn't raining**."],
          tr: "Ertalab yomgʻir yogʻmayotgan edi.",
        },
      ],
    },

    /* Exercise 4 · full + type */
    {
      id: "pcn-e4",
      title: ["Questions and short answers", "Soʻroq gaplar va qisqa javoblar"],
      instr: ["Make a question (write the whole question), or write the short answer.", "Savol tuzing (butun savolni yozing) yoki qisqa javob yozing."],
      questions: [
        {
          id: "pcn-e4-q1",
          kind: "full",
          prompt: "Make a question: You were doing your homework.",
          accepted: ["Were you doing your homework?"],
          hint: ["Don't add *did*. Which word moves before the subject?", "*did* qoʻshmang. Qaysi soʻz egadan oldinga chiqadi?"],
          why: ["**Were** goes to the front, before *you*. *doing* stays after the subject.", "**Were** gap boshiga, *you* dan oldinga chiqadi. *doing* egadan keyin qoladi."],
          tr: "Uy vazifangni qilayotgan edingmi?",
        },
        {
          id: "pcn-e4-q2",
          kind: "full",
          prompt: "Make a question: Aziz was talking on the phone.",
          accepted: ["Was Aziz talking on the phone?"],
          hint: ["Move the helper verb, not the -ing verb.", "-ing li feʼlni emas, yordamchi feʼlni koʻchiring."],
          why: ["**Was** + Aziz + **talking**. Not ~~Was talking Aziz~~ and not ~~Did Aziz talking~~.", "**Was** + Aziz + **talking**. ~~Was talking Aziz~~ ham, ~~Did Aziz talking~~ ham emas."],
          tr: "Aziz telefonda gaplashayotgan edimi?",
        },
        {
          id: "pcn-e4-q3",
          kind: "full",
          prompt: "Make a question: Your parents were sleeping.",
          accepted: ["Were your parents sleeping?"],
          hint: ["The helper verb goes before the **whole** subject, not between *your* and *parents*.", "Yordamchi feʼl *your* va *parents* orasiga emas, **butun** egadan oldin turadi."],
          why: ["The subject is *your parents* (two words). **Were** goes before both: **Were your parents sleeping?**", "Ega – *your parents* (ikki soʻz). **Were** ikkalasidan oldin keladi: **Were your parents sleeping?**"],
          tr: "Ota-onang uxlayotgan edimi?",
        },
        {
          id: "pcn-e4-q4",
          kind: "type",
          prompt: "“Were you sleeping when I called?” “No, I ___.”",
          accepted: ["wasn't", "was not"],
          hint: ["The question has *you*, but the answer is about *I*. Which form goes with I? And it's a *No* answer.", "Savolda *you*, lekin javob *I* haqida. I bilan qaysi shakl keladi? Javob esa *No*."],
          why: ["*I* → *was*, and *No* → **wasn't**. Not ~~weren't~~ (that's for you / we / they) and not ~~didn't~~.", "*I* → *was*, *No* → **wasn't**. ~~weren't~~ emas (u you / we / they uchun), ~~didn't~~ ham emas."],
          tr: "– Qoʻngʻiroq qilganimda uxlayotgan edingmi? – Yoʻq, uxlamayotgan edim.",
        },
        {
          id: "pcn-e4-q5",
          kind: "type",
          prompt: "“Was Malika crying?” “Yes, she ___.”",
          accepted: ["was"],
          hint: ["A short answer repeats the helper verb, not the -ing verb.", "Qisqa javobda -ing li feʼl emas, yordamchi feʼl takrorlanadi."],
          why: ["The question uses *Was*, so the answer is **Yes, she was.** We don't repeat *crying*.", "Savol *Was* bilan, shuning uchun javob: **Yes, she was.** *crying* takrorlanmaydi."],
          tr: "– Malika yigʻlayotgan edimi? – Ha, yigʻlayotgan edi.",
        },
        {
          id: "pcn-e4-q6",
          kind: "type",
          prompt: "“Were the boys playing football?” “Yes, they ___.”",
          accepted: ["were"],
          hint: ["Short answer: use the helper verb that goes with *they*.", "Qisqa javob: *they* bilan keladigan yordamchi feʼlni ishlating."],
          why: ["*they* → **were**: **Yes, they were.** Not ~~Yes, they did~~.", "*they* → **were**: **Yes, they were.** ~~Yes, they did~~ emas."],
          tr: "– Bolalar futbol oʻynayotgan edimi? – Ha, oʻynayotgan edi.",
        },
      ],
    },

    /* Exercise 5 · wh- questions */
    {
      id: "pcn-e5",
      title: ["Wh- questions", "Soʻroq soʻzli savollar"],
      instr: ["Fill in the gap, or write the whole question.", "Boʻsh joyni toʻldiring yoki butun savolni yozing."],
      questions: [
        {
          id: "pcn-e5-q1",
          kind: "type",
          prompt: "“What ___ you doing at 9 o'clock last night?” “I was reading.”",
          accepted: ["were"],
          hint: ["Look at the subject after the gap. Which helper verb goes with it?", "Boʻsh joydan keyingi egaga qarang. U bilan qaysi yordamchi feʼl keladi?"],
          why: ["Question word + **were** + *you* + *doing*. *you* → **were**.", "Soʻroq soʻzi + **were** + *you* + *doing*. *you* → **were**."],
          tr: "– Kecha kechqurun soat 9 da nima qilayotgan eding? – Kitob oʻqiyotgan edim.",
        },
        {
          id: "pcn-e5-q2",
          kind: "type",
          prompt: "“___ was Javohir going?” “He was going to the stadium.”",
          accepted: ["Where"],
          hint: ["Look at the answer: *to the stadium*. Is that a time, a place or a person?", "Javobga qarang: *to the stadium*. Bu vaqtmi, joymi yoki odammi?"],
          why: ["The answer is a place, so we ask **Where**.", "Javob – joy, shuning uchun **Where** (qayerga) bilan soʻraymiz."],
          tr: "– Javohir qayerga ketayotgan edi? – U stadionga ketayotgan edi.",
        },
        {
          id: "pcn-e5-q3",
          kind: "type",
          prompt: "Why were the children ___ (laugh)?",
          accepted: ["laughing"],
          hint: ["After *were* in this tense, what does the verb need?", "Bu zamonda *were* dan keyin feʼlga nima kerak?"],
          why: ["*were* + verb-**ing**: **laughing**.", "*were* + feʼl-**ing**: **laughing**."],
          tr: "Bolalar nega kulayotgan edi?",
        },
        {
          id: "pcn-e5-q4",
          kind: "full",
          prompt: "Write a question about the **bold** part: Dilnoza was reading **a magazine**.",
          accepted: ["What was Dilnoza reading?"],
          hint: ["*a magazine* is a thing. Start with the question word, then the helper verb, then the subject.", "*a magazine* (jurnal) – narsa. Avval soʻroq soʻzi, keyin yordamchi feʼl, keyin ega."],
          why: ["A thing → **What**. Then **was** + *Dilnoza* + **reading**.", "Narsa → **What** (nima). Keyin **was** + *Dilnoza* + **reading**."],
          tr: "Dilnoza nima oʻqiyotgan edi?",
        },
        {
          id: "pcn-e5-q5",
          kind: "full",
          prompt: "Write a question about the **bold** part: They were waiting **at the bus stop**.",
          accepted: ["Where were they waiting?"],
          hint: ["*at the bus stop* is a place. Question word first, then the helper verb, then *they*.", "*at the bus stop* – joy. Avval soʻroq soʻzi, keyin yordamchi feʼl, keyin *they*."],
          why: ["A place → **Where**. Then **were** + *they* + **waiting**.", "Joy → **Where** (qayerda). Keyin **were** + *they* + **waiting**."],
          tr: "Ular qayerda kutayotgan edi?",
        },
      ],
    },

    /* Exercise 6 · choose (past simple or continuous?) */
    {
      id: "pcn-e6",
      title: ["Past simple or past continuous?", "Past Simple mi yoki Past Continuous mi?"],
      instr: ["Choose the right form. Think: long action or short action?", "Toʻgʻri shaklni tanlang. Oʻylang: uzoq ishmi yoki qisqa ishmi?"],
      questions: [
        {
          id: "pcn-e6-q1",
          kind: "choose",
          prompt: "I ___ a shower when the phone rang.",
          options: ["had", "was having", "have"],
          accepted: ["was having"],
          hint: ["Which action was long and already going on? Which one happened in one moment?", "Qaysi ish uzoq va allaqachon davom etayotgan edi? Qaysi biri bir lahzada sodir boʻldi?"],
          why: ["The shower was the **long** action, going on. The phone rang in the middle of it (short). So: **was having**.", "Dush – **uzoq** ish, davom etayotgan edi. Telefon uning oʻrtasida jiringladi (qisqa). Shuning uchun: **was having**."],
          tr: "Telefon jiringlaganda dush qabul qilayotgan edim.",
        },
        {
          id: "pcn-e6-q2",
          kind: "choose",
          prompt: "While Malika was cooking, she ___ her finger.",
          options: ["cut", "was cutting", "cuts"],
          accepted: ["cut"],
          hint: ["Does cutting your finger take a long time, or does it happen in one moment?", "Barmoqni kesib olish uzoq davom etadimi yoki bir lahzada sodir boʻladimi?"],
          why: ["Cutting a finger is a **short** action → past simple. *cut* is irregular: cut → **cut** (no change).", "Barmoqni kesib olish – **qisqa** ish → Past Simple. *cut* – notoʻgʻri feʼl: cut → **cut** (oʻzgarmaydi)."],
          tr: "Malika ovqat pishirayotganda barmogʻini kesib oldi.",
        },
        {
          id: "pcn-e6-q3",
          kind: "choose",
          prompt: "I ___ the answer to the last question.",
          options: ["was knowing", "knew", "was know"],
          accepted: ["knew"],
          hint: ["*know* is a special kind of verb. Is it an action or a state?", "*know* – alohida turdagi feʼl. U ish-harakatmi yoki holatmi?"],
          why: ["*know* is a **state verb**, so no -ing: **knew** (past simple).", "*know* – **holat feʼli**, shuning uchun -ing olmaydi: **knew** (Past Simple)."],
          tr: "Oxirgi savolning javobini bilardim.",
        },
        {
          id: "pcn-e6-q4",
          kind: "choose",
          prompt: "I was sleeping ___ the phone rang.",
          options: ["while", "when", "did"],
          accepted: ["when"],
          hint: ["After the gap comes a short action in the past simple. Which word goes before a short action?", "Boʻsh joydan keyin Past Simple dagi qisqa ish keladi. Qisqa ishdan oldin qaysi soʻz keladi?"],
          why: ["*the phone rang* is short → **when**. *while* goes before a long action (*while I was sleeping*).", "*the phone rang* – qisqa ish → **when**. *while* esa uzoq ishdan oldin keladi (*while I was sleeping*)."],
          tr: "Telefon jiringlaganda uxlayotgan edim.",
        },
        {
          id: "pcn-e6-q5",
          kind: "choose",
          prompt: "When Aziz arrived, we ___ dinner, so he sat down and ate with us.",
          options: ["had", "are having", "were having"],
          accepted: ["were having"],
          hint: ["He *sat down and ate with us*. So did dinner start before Aziz came, or after?", "U *oʻtirib, biz bilan birga ovqatlandi*. Demak, ovqat Aziz kelishidan oldin boshlanganmi yoki keyinmi?"],
          why: ["Dinner started **before** Aziz came, and he came in the middle of it → **were having**. With *had*, dinner starts **after** he came.", "Kechki ovqat Aziz kelishidan **oldin** boshlangan, u ovqatning oʻrtasida keldi → **were having**. *had* boʻlsa, ovqat u kelgandan **keyin** boshlangan boʻlardi."],
          tr: "Aziz kelganda biz kechki ovqat qilayotgan edik, shuning uchun u oʻtirib, biz bilan birga ovqatlandi.",
        },
        {
          id: "pcn-e6-q6",
          kind: "choose",
          prompt: "I was washing the dishes, and at the same time my sister ___ the floor.",
          options: ["were cleaning", "was cleaning", "cleaning"],
          accepted: ["was cleaning"],
          hint: ["Two long actions at the same time. *my sister* = he, she or they? And -ing alone isn't enough.", "Bir vaqtda ikki uzoq ish. *my sister* = he, she yoki they? Faqat -ing ning oʻzi yetmaydi."],
          why: ["Both actions were going on at the same time → past continuous. *my sister* = *she* → **was cleaning**.", "Ikkala ish bir vaqtda davom etayotgan edi → Past Continuous. *my sister* = *she* → **was cleaning**."],
          tr: "Men idish yuvayotgan edim, singlim esa shu paytda pol yuvayotgan edi.",
        },
      ],
    },

    /* Exercise 7 · mistake + rightwrong */
    {
      id: "pcn-e7",
      title: ["Find the mistake · Right or wrong?", "Xatoni toping · Toʻgʻrimi yoki notoʻgʻri?"],
      instr: ["Tap the wrong word and write the right one. Or say if the sentence is right or wrong.", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Yoki gap toʻgʻrimi yoki notoʻgʻri ekanini ayting."],
      questions: [
        {
          id: "pcn-e7-q1",
          kind: "mistake",
          prompt: "They was watching a cartoon.",
          badIndex: 1,
          accepted: ["were"],
          hint: ["Look at the subject. Does the helper verb match it?", "Egaga qarang. Yordamchi feʼl unga mos keladimi?"],
          why: ["*They* → **were**. *was* is only for I / he / she / it.", "*They* → **were**. *was* faqat I / he / she / it uchun."],
          tr: "Ular multfilm koʻrayotgan edi.",
        },
        {
          id: "pcn-e7-q2",
          kind: "mistake",
          prompt: "I was read a book when you called.",
          badIndex: 2,
          accepted: ["reading"],
          hint: ["This tense has two parts. Is the main verb complete?", "Bu zamon ikki qismdan iborat. Asosiy feʼl toʻliqmi?"],
          why: ["After *was*, the verb needs **-ing**: *was* **reading**.", "*was* dan keyin feʼlga **-ing** kerak: *was* **reading**."],
          tr: "Sen qoʻngʻiroq qilganingda kitob oʻqiyotgan edim.",
        },
        {
          id: "pcn-e7-q3",
          kind: "mistake",
          prompt: "We were playing football when it starting to rain.",
          badIndex: 6,
          accepted: ["started"],
          hint: ["After *when* comes the short action. Which tense do we use for a short, finished action?", "*when* dan keyin qisqa ish keladi. Qisqa, tugagan ish uchun qaysi zamon ishlatiladi?"],
          why: ["The rain starting is short and finished → past simple: **started**.", "Yomgʻirning boshlanishi – qisqa, tugagan ish → Past Simple: **started**."],
          tr: "Yomgʻir yogʻa boshlaganda futbol oʻynayotgan edik.",
        },
        {
          id: "pcn-e7-q4",
          kind: "mistake",
          prompt: "Javohir was runing to the bus stop.",
          badIndex: 2,
          accepted: ["running"],
          hint: ["*run*: one vowel + one consonant at the end. Check the spelling.", "*run*: oxirida bitta unli + bitta undosh. Yozilishini tekshiring."],
          why: ["Short verb, 1 vowel + 1 consonant → double the *n*: **running**.", "Qisqa feʼl, 1 unli + 1 undosh → *n* ikkilanadi: **running**."],
          tr: "Javohir bekatga yugurib ketayotgan edi.",
        },
        {
          id: "pcn-e7-q5",
          kind: "rightwrong",
          prompt: "Did you were playing computer games at midnight?",
          accepted: ["wrong"],
          hint: ["Count the helper verbs. How many does this tense need?", "Yordamchi feʼllarni sanang. Bu zamonga nechta kerak?"],
          why: ["Wrong. The past continuous never uses *did*. Right: **Were you playing computer games at midnight?**", "Notoʻgʻri. Past Continuous hech qachon *did* bilan ishlatilmaydi. Toʻgʻrisi: **Were you playing computer games at midnight?**"],
          tr: "Yarim tunda kompyuter oʻyinlarini oʻynayotgan edingmi?",
        },
        {
          id: "pcn-e7-q6",
          kind: "rightwrong",
          prompt: "When the teacher came in, the students were talking.",
          accepted: ["right"],
          hint: ["Which action was already going on, and which one happened in one moment? Do the verb forms fit?", "Qaysi ish allaqachon davom etayotgan edi, qaysi biri bir lahzada boʻldi? Feʼl shakllari mos keladimi?"],
          why: ["Right. The talking was the long action (**were talking**). The teacher came in at one moment (**came**).", "Toʻgʻri. Gaplashish – uzoq ish (**were talking**). Oʻqituvchi bir lahzada kirib keldi (**came**)."],
          tr: "Oʻqituvchi kirib kelganda oʻquvchilar gaplashayotgan edi.",
        },
      ],
    },

    /* Exercise 8 · order */
    {
      id: "pcn-e8",
      title: ["Put the words in order", "Soʻzlarni tartib bilan joylashtiring"],
      instr: ["Make a sentence from the words.", "Soʻzlardan gap tuzing."],
      questions: [
        {
          id: "pcn-e8-q1",
          kind: "order",
          prompt: "Put the words in order.",
          words: ["breakfast", "at 7 o'clock", "was", "I", "having"],
          accepted: ["I was having breakfast at 7 o'clock.", "At 7 o'clock I was having breakfast.", "At 7 o'clock, I was having breakfast."],
          hint: ["Start with the subject. Then the two parts of the verb.", "Egadan boshlang. Keyin feʼlning ikki qismi keladi."],
          why: ["Subject (**I**) + **was having** + *breakfast* + time. The time can also go at the start.", "Ega (**I**) + **was having** + *breakfast* + vaqt. Vaqt gap boshida ham kelishi mumkin."],
          tr: "Soat 7 da nonushta qilayotgan edim.",
        },
        {
          id: "pcn-e8-q2",
          kind: "order",
          prompt: "Put the words in order.",
          words: ["listening", "they", "to the teacher", "weren't"],
          accepted: ["They weren't listening to the teacher.", "They were not listening to the teacher."],
          hint: ["In a negative sentence, what comes right after the subject?", "Inkor gapda egadan darhol keyin nima keladi?"],
          why: ["Subject + **weren't** + verb-ing + the rest.", "Ega + **weren't** + feʼl-ing + qolgan qism."],
          tr: "Ular oʻqituvchini tinglamayotgan edi.",
        },
        {
          id: "pcn-e8-q3",
          kind: "order",
          prompt: "Put the words in order.",
          words: ["you", "doing", "what", "were", "?"],
          accepted: ["What were you doing?"],
          hint: ["The question word comes first. Then the helper verb goes before the subject.", "Soʻroq soʻzi birinchi keladi. Keyin yordamchi feʼl egadan oldin turadi."],
          why: ["**What** + **were** + *you* + **doing**?", "**What** + **were** + *you* + **doing**?"],
          tr: "Nima qilayotgan eding?",
        },
        {
          id: "pcn-e8-q4",
          kind: "order",
          prompt: "Put the words in order.",
          words: ["the phone rang", "was sleeping", "when", "I"],
          accepted: ["I was sleeping when the phone rang.", "When the phone rang, I was sleeping.", "When the phone rang I was sleeping."],
          hint: ["Which part is the long action, and which part is short? *when* goes before one of them.", "Qaysi qism uzoq ish, qaysi biri qisqa? *when* ulardan birining oldidan keladi."],
          why: ["Long action (**I was sleeping**) + **when** + short action (*the phone rang*). If *when* comes first, put a comma.", "Uzoq ish (**I was sleeping**) + **when** + qisqa ish (*the phone rang*). Agar *when* boshida kelsa, vergul qoʻyiladi."],
          tr: "Telefon jiringlaganda uxlayotgan edim.",
        },
        {
          id: "pcn-e8-q5",
          kind: "order",
          prompt: "Put the words in order.",
          words: ["his sister", "was doing", "while", "was watching TV", "Aziz", "his homework,"],
          accepted: [
            "While Aziz was doing his homework, his sister was watching TV.",
            "While Aziz was doing his homework his sister was watching TV.",
            "His sister was watching TV while Aziz was doing his homework.",
          ],
          hint: ["Two long actions at the same time. *while* goes before one of them, with its subject.", "Bir vaqtda ikki uzoq ish. *while* ulardan biri oldidan, uning egasi bilan keladi."],
          why: ["**While** + Aziz + *was doing* his homework, + his sister + *was watching* TV. Both actions were going on at the same time.", "**While** + Aziz + *was doing* his homework, + his sister + *was watching* TV. Ikkala ish ham bir vaqtda davom etayotgan edi."],
          tr: "Aziz uy vazifasini qilayotganda, singlisi televizor koʻrayotgan edi.",
        },
      ],
    },

    /* Exercise 9 · translate */
    {
      id: "pcn-e9",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English.", "Gapni ingliz tilida yozing."],
      questions: [
        {
          id: "pcn-e9-q1",
          kind: "translate",
          prompt: "Kecha soat 8 da televizor koʻrayotgan edim.",
          accepted: [
            "I was watching TV at 8 o'clock yesterday.",
            "I was watching TV at eight o'clock yesterday.",
            "At 8 o'clock yesterday I was watching TV.",
            "At 8 o'clock yesterday, I was watching TV.",
            "Yesterday at 8 o'clock I was watching TV.",
            "Yesterday at 8 o'clock, I was watching TV.",
            "I was watching TV yesterday at 8 o'clock.",
            "I was watching TV at 8 yesterday.",
            "At 8 yesterday I was watching TV.",
            "I was watching television at 8 o'clock yesterday.",
            "At 8 o'clock yesterday I was watching television.",
            "I was watching TV at 8 pm yesterday.",
            "At 8 pm yesterday I was watching TV.",
          ],
          hint: ["*-yotgan edim*: which two English parts do you need? And don't forget the subject.", "*-yotgan edim*: inglizchada qaysi ikki qism kerak? Egani ham unutmang."],
          why: ["*koʻrayotgan edim* = **I was watching**. *edi* → **was**, *-yotgan* → **-ing**, *-m* → **I**.", "*koʻrayotgan edim* = **I was watching**. *edi* → **was**, *-yotgan* → **-ing**, *-m* → **I**."],
          tr: "I was watching TV at 8 o'clock yesterday.",
        },
        {
          id: "pcn-e9-q2",
          kind: "translate",
          prompt: "Ular futbol oʻynayotgan edi.",
          accepted: ["They were playing football."],
          hint: ["*ular* = they. Which helper verb goes with *they*?", "*ular* = they. *they* bilan qaysi yordamchi feʼl keladi?"],
          why: ["*ular* → *they* → **were**. *oʻynayotgan* → **playing**.", "*ular* → *they* → **were**. *oʻynayotgan* → **playing**."],
          tr: "They were playing football.",
        },
        {
          id: "pcn-e9-q3",
          kind: "translate",
          prompt: "Uxlayotgan edingmi?",
          accepted: ["Were you sleeping?", "Were you asleep?"],
          hint: ["*-mi* means a question. In English, which word goes to the front?", "*-mi* – savol belgisi. Inglizchada qaysi soʻz gap boshiga chiqadi?"],
          why: ["*-ng* → **you**, *-mi* → question → **Were** at the front: **Were you sleeping?**", "*-ng* → **you**, *-mi* → savol → boshida **Were**: **Were you sleeping?**"],
          tr: "Were you sleeping?",
        },
        {
          id: "pcn-e9-q4",
          kind: "translate",
          prompt: "Men kitob oʻqiyotganimda telefon jiringladi.",
          accepted: [
            "While I was reading a book, the phone rang.",
            "While I was reading a book the phone rang.",
            "The phone rang while I was reading a book.",
            "When I was reading a book, the phone rang.",
            "When I was reading a book the phone rang.",
            "The phone rang when I was reading a book.",
            "I was reading a book when the phone rang.",
            "While I was reading, the phone rang.",
            "The phone rang while I was reading.",
            "I was reading when the phone rang.",
          ],
          hint: ["*oʻqiyotganimda* is the long action. *jiringladi* is the short one. Which tense does each one need?", "*oʻqiyotganimda* – uzoq ish. *jiringladi* – qisqa ish. Har biriga qaysi zamon kerak?"],
          why: ["*oʻqiyotganimda* = **while I was reading** (don't forget *was*!). *jiringladi* = **rang** (past simple, short action).", "*oʻqiyotganimda* = **while I was reading** (*was* ni unutmang!). *jiringladi* = **rang** (Past Simple, qisqa ish)."],
          tr: "While I was reading a book, the phone rang.",
        },
        {
          id: "pcn-e9-q5",
          kind: "translate",
          prompt: "Aziz meni tinglamayotgan edi.",
          accepted: ["Aziz wasn't listening to me.", "Aziz was not listening to me."],
          hint: ["*-ma-* makes it negative. Where does the negative go in English?", "*-ma-* inkor qiladi. Inglizchada inkor qayerga qoʻshiladi?"],
          why: ["*tinglamayotgan edi* = **wasn't listening**. Aziz = *he* → *was*. And *listen* needs **to**: *listening **to** me*.", "*tinglamayotgan edi* = **wasn't listening**. Aziz = *he* → *was*. *listen* dan keyin **to** kerak: *listening to me*."],
          tr: "Aziz wasn't listening to me.",
        },
      ],
    },
  ],
};
