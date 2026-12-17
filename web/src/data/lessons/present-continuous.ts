import type { Lesson } from "../../lib/types";

/* B1 · Lesson 3 · Present continuous.
   Students know only lesson 1 (to be) and lesson 2 (present simple) before this one.
   No past tenses, no future, no "plans" use of the present continuous here. */

export const lesson: Lesson = {
  id: "present-continuous",
  n: 3,
  title: ["Present Continuous", "Hozirgi davomli zamon"],
  summary: [
    "How to talk about things that are happening now or around now: am / is / are + verb-ing.",
    "Hozir yoki shu kunlarda boʻlayotgan ishlar haqida qanday gapirishni oʻrganasiz: am / is / are + feʼl-ing.",
  ],

  glossary: {
    "continuous": "davomli, uzluksiz",
    "happen": "sodir boʻlmoq, boʻlmoq",
    "action": "ish-harakat",
    "in progress": "davom etayotgan, jarayonda",
    "finish": "tugamoq, tugatmoq",
    "at the moment": "ayni paytda, hozirda",
    "right now": "aynan hozir, xuddi hozir",
    "these days": "shu kunlarda, keyingi paytlarda",
    "subject": "ega",
    "helper verb": "yordamchi feʼl",
    "base form": "feʼlning 1-shakli (lugʻatdagi shakli)",
    "ending": "qoʻshimcha",
    "short form": "qisqa shakl",
    "positive": "darak gap",
    "negative": "inkor gap",
    "question": "soʻroq gap",
    "short answer": "qisqa javob",
    "question word": "soʻroq soʻzi",
    "spelling": "imlo, yozilish",
    "vowel": "unli tovush/harf (a, e, i, o, u)",
    "consonant": "undosh tovush/harf",
    "double": "ikkilantirmoq",
    "silent": "oʻqilmaydigan",
    "stress": "urgʻu",
    "state": "holat",
    "state verb": "holat feʼli",
    "temporary": "vaqtinchalik",
    "situation": "vaziyat, holat",
    "change": "oʻzgarmoq; oʻzgarish",
    "signal word": "belgi soʻz",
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
          en: "**You already know both parts!** In lesson 1 you learned **am / is / are**: *I **am** a student. She **is** at home.* In lesson 2 you learned many verbs: *play, read, go, eat, watch.* The present continuous simply puts them **together**: *I **am** read**ing**. She **is** play**ing**.*",
          uz: "**Ikkala qismni ham allaqachon bilasiz!** 1-darsda **am / is / are** ni oʻrgangansiz: *I am a student. She is at home.* 2-darsda koʻp feʼllarni oʻrgangansiz: *play, read, go, eat, watch.* Present Continuous ularni shunchaki **birlashtiradi**: *I am reading. She is playing.*",
        },
        {
          t: "words",
          items: [
            ["present continuous", "hozirgi davomli zamon"],
            ["happen", "sodir boʻlmoq, boʻlmoq"],
            ["action", "ish-harakat"],
            ["start", "boshlamoq, boshlanmoq"],
            ["finish", "tugamoq, tugatmoq"],
            ["in progress", "davom etayotgan, jarayonda"],
            ["still", "hali ham"],
            ["not yet", "hali emas"],
          ],
        },
        {
          t: "p",
          en: "The **present continuous** tells us about actions that are happening **now**. The action has **started**, but it has **not finished yet**. It is still going on. We say it is *in progress*.",
          uz: "**Present Continuous** (hozirgi davomli zamon) **hozir** boʻlayotgan ishlar haqida gapiradi. Ish **boshlangan**, lekin hali **tugamagan**. U hali ham davom etyapti. Buni *in progress* (jarayonda) deymiz.",
        },
        {
          t: "table",
          caption: ["The action is in the middle: it started, and it is not finished", "Ish oʻrtasida turibdi: boshlangan, lekin tugamagan"],
          head: ["Start ✔", "NOW ▶", "End ✘"],
          rows: [
            ["4:00 – Aziz opens his books.", "5:00 – Aziz **is doing** his homework.", "Not yet – the homework isn't ready."],
            ["4:00 – Aziz kitoblarini ochadi.", "5:00 – Aziz uy vazifasini **qilyapti**.", "Hali emas – vazifa tayyor emas."],
          ],
        },
        {
          t: "example",
          en: "I **am reading** a book now.",
          uz: "Hozir kitob oʻqiyapman.",
          why: [
            "The reading started a few minutes ago, and it is still going on. It is happening **now**, so we say **am reading**.",
            "Oʻqish bir necha daqiqa oldin boshlangan va hali davom etyapti. Bu **hozir** boʻlyapti, shuning uchun **am reading** deymiz.",
          ],
        },
        {
          t: "example",
          en: "Look! Malika **is dancing**.",
          uz: "Qara! Malika raqs tushyapti.",
          why: [
            "*Look!* means “see it now”. The dancing is happening in front of our eyes, so it's the present continuous.",
            "*Look!* (Qara!) – “hozir qara” degani. Raqs koʻz oldimizda boʻlyapti, shuning uchun Present Continuous.",
          ],
        },
        {
          t: "p",
          en: "**Lesson 2 or lesson 3?** The present simple (lesson 2) is for **habits**, things we do again and again: *I **play** football every Saturday.* The present continuous is for **now**: *I **am playing** football now.* In lesson 4 you will learn more about choosing between them.",
          uz: "**2-dars yoki 3-dars?** Present Simple (2-dars) **odatlar** uchun, yaʼni qayta-qayta qiladigan ishlarimiz uchun: *I play football every Saturday.* = Har shanba futbol oʻynayman. Present Continuous esa **hozir** uchun: *I am playing football now.* = Hozir futbol oʻynayapman. Ikkalasidan qaysi birini tanlashni 4-darsda batafsil oʻrganasiz.",
        },
        {
          t: "note",
          tone: "rule",
          en: "**Two parts, always together:** **am / is / are** + verb**-ing**. One part alone is never enough.",
          uz: "**Ikki qism, doim birga:** **am / is / are** + feʼl**-ing**. Bitta qismning oʻzi hech qachon yetarli emas.",
        },
      ],
    },

    /* ───────────── 2. How it's built ───────────── */
    {
      id: "built",
      title: ["How it's built: the formula, part by part", "Qanday tuziladi: formula, qismma-qism"],
      blocks: [
        {
          t: "words",
          items: [
            ["subject", "ega"],
            ["verb", "feʼl"],
            ["helper verb", "yordamchi feʼl"],
            ["base form (V1)", "feʼlning 1-shakli (lugʻatdagi koʻrinishi)"],
            ["ending", "qoʻshimcha"],
            ["the rest", "gapning qolgan qismi"],
            ["short form", "qisqa shakl"],
            ["meaning", "maʼno"],
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**The formula:** Subject + **am / is / are** + verb**-ing** + the rest",
          uz: "**Formula:** Ega + **am / is / are** + feʼl**-ing** + gapning qolgan qismi",
        },
        {
          t: "table",
          head: ["Subject", "am / is / are", "verb + -ing", "The rest"],
          rows: [
            ["I", "**am**", "**reading**", "a book."],
            ["Malika", "**is**", "**cooking**", "plov."],
            ["My friends", "**are**", "**playing**", "football."],
            ["It", "**is**", "**raining**", "outside."],
          ],
        },
        {
          t: "p",
          en: "*I am reading a book. Malika is cooking plov. My friends are playing football. It is raining outside.*",
          uz: "Men kitob oʻqiyapman. · Malika palov pishiryapti. · Doʻstlarim futbol oʻynashyapti. · Tashqarida yomgʻir yogʻyapti.",
        },
        {
          t: "p",
          en: "**1. Subject** = *who* does the action. It can be **I, you, he, she, it, we, they**, or a name or a person: **Malika, my friends, the teacher**. In English the subject **must** be there. For weather we use **it**: *It is raining.*",
          uz: "**1. Ega (subject)** – ishni *kim* qilayotgani. Bu **I, you, he, she, it, we, they** kabi olmosh yoki ism boʻlishi mumkin: **Malika, my friends, the teacher**. Ingliz tilida ega **boʻlishi shart**. Ob-havo haqida gapirganda ega sifatida **it** ishlatiladi: *It is raining.* (Yomgʻir yogʻyapti.)",
        },
        {
          t: "p",
          en: "**2. am / is / are** = the same words from lesson 1, with the same rule: **I → am**, **he / she / it → is**, **you / we / they → are**. Here they are **helper verbs**. They show *who* and that it is happening *now*.",
          uz: "**2. am / is / are** – 1-darsdagi oʻsha soʻzlar, qoidasi ham bir xil: **I → am**, **he / she / it → is**, **you / we / they → are**. Bu yerda ular **yordamchi feʼl** (helper verb) vazifasini bajaradi. Ular ishni *kim* qilayotganini va bu *hozir* boʻlayotganini koʻrsatadi.",
        },
        {
          t: "p",
          en: "**3. Verb + -ing** = the action word. Take the verb as it is in the dictionary (the **base form**, V1) and add **-ing**: *read → read**ing**, play → play**ing**, cook → cook**ing***. The **-ing** says: “the action is going on”. Good news: the -ing form is **the same for everybody**: *I am reading, she is reading, they are reading.*",
          uz: "**3. Feʼl + -ing** – ish-harakatni bildiruvchi soʻz. Feʼlni lugʻatdagi shaklida olamiz (**1-shakl**, V1) va unga **-ing** qoʻshamiz: *read → reading, play → playing, cook → cooking*. **-ing** “ish davom etyapti” degan maʼnoni beradi. Yaxshi xabar: -ing shakli **hamma uchun bir xil**: *I am reading, she is reading, they are reading.*",
        },
        {
          t: "p",
          en: "**4. The rest** = more information: **what?** (*a book, plov*), **where?** (*outside, in the park*), **when?** (*now, at the moment*).",
          uz: "**4. Gapning qolgan qismi** – qoʻshimcha maʼlumot: **nima?** (*a book, plov*), **qayerda?** (*outside, in the park*), **qachon?** (*now, at the moment*).",
        },
        {
          t: "table",
          caption: ["am / is / are and their short forms (from lesson 1)", "am / is / are va ularning qisqa shakllari (1-darsdan)"],
          head: ["Subject", "Full form", "Short form", "Example"],
          rows: [
            ["I", "I **am**", "I**'m**", "I'm reading."],
            ["he / she / it", "he **is** · she **is** · it **is**", "he**'s** · she**'s** · it**'s**", "She's reading."],
            ["you / we / they", "you **are** · we **are** · they **are**", "you**'re** · we**'re** · they**'re**", "They're reading."],
          ],
        },
        {
          t: "p",
          en: "Both forms are right. In speaking we usually use the short forms: *I'm reading* sounds more natural than *I am reading*.",
          uz: "Ikkala shakl ham toʻgʻri. Ogʻzaki nutqda odatda qisqa shakl ishlatiladi: *I'm reading* deyish *I am reading* dan koʻra tabiiyroq eshitiladi.",
        },
        {
          t: "note",
          tone: "warn",
          en: "**Two parts, always both!** Not ~~I reading~~ (am is missing). Not ~~I am read~~ (-ing is missing). Right: *I **am** read**ing**.*",
          uz: "**Ikki qism, doim ikkalasi ham!** ~~I reading~~ emas (am tushib qolgan). ~~I am read~~ emas (-ing tushib qolgan). Toʻgʻrisi: *I am reading.*",
        },
        {
          t: "note",
          tone: "tip",
          en: "**One word, two jobs.** In *I **am** a student* (lesson 1), *am* is the main verb. In *I **am** reading*, *am* is only a helper: the main action is *reading*.",
          uz: "**Bitta soʻz, ikki vazifa.** *I am a student* (1-dars) gapida *am* – asosiy feʼl. *I am reading* gapida esa *am* faqat yordamchi: asosiy ish-harakat – *reading*.",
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
            ["positive (sentence)", "darak gap"],
            ["negative (sentence)", "inkor gap"],
            ["question", "soʻroq gap"],
            ["move / jump", "koʻchmoq, sakrab oʻtmoq"],
            ["front", "boshi, old tomoni"],
            ["after", "…dan keyin"],
            ["before", "…dan oldin"],
            ["stay", "oʻzgarmay qolmoq"],
          ],
        },
        {
          t: "formula",
          title: ["The three forms", "Uchta shakl"],
          rows: [
            { form: "+", formula: "Subject + am / is / are + verb-ing", example: "She **is reading**.", uz: "U kitob oʻqiyapti." },
            { form: "-", formula: "Subject + am / is / are + **not** + verb-ing", example: "She **isn't reading**.", uz: "U kitob oʻqimayapti." },
            { form: "?", formula: "**Am / Is / Are** + subject + verb-ing?", example: "**Is** she **reading**?", uz: "U kitob oʻqiyaptimi?" },
          ],
        },
        {
          t: "table",
          caption: ["All persons", "Barcha shaxslar"],
          head: ["", "I", "he / she / it", "you / we / they"],
          rows: [
            ["➕", "I **am** (I'm) working.", "She **is** (she's) working.", "They **are** (they're) working."],
            ["➖", "I **am not** (I'm not) working.", "She **is not** (isn't) working.", "They **are not** (aren't) working."],
            ["❓", "**Am** I working?", "**Is** she working?", "**Are** they working?"],
          ],
        },

        /* ➕ Positive */
        {
          t: "p",
          en: "**➕ Positive.** Subject + **am / is / are** + verb**-ing** + the rest.",
          uz: "**➕ Darak gap.** Ega + **am / is / are** + feʼl**-ing** + qolgan qism.",
        },
        {
          t: "example",
          en: "I **am doing** my homework now.",
          uz: "Hozir uy vazifamni qilyapman.",
          why: [
            "**I → am**. *do* + -ing = **doing**. *now* tells us the action is happening at this moment.",
            "**I → am**. *do* + -ing = **doing**. *now* (hozir) ish ayni shu paytda boʻlayotganini bildiradi.",
          ],
        },
        {
          t: "example",
          en: "Dilnoza **is talking** to her friend.",
          uz: "Dilnoza dugonasi bilan gaplashyapti.",
          why: [
            "Dilnoza = *she*, and **she → is**. *talk* + -ing = **talking**.",
            "Dilnoza = *she*, **she → is**. *talk* + -ing = **talking**.",
          ],
        },
        {
          t: "example",
          en: "The children **are playing** in the garden.",
          uz: "Bolalar bogʻda oʻynashyapti.",
          why: [
            "*The children* = more than one person = *they*, so **are**. The -ing is the same for everybody: **playing**.",
            "*The children* (bolalar) – bir nechta odam, yaʼni *they*, shuning uchun **are**. -ing hamma uchun bir xil: **playing**.",
          ],
        },
        {
          t: "example",
          en: "**It's raining** outside.",
          uz: "Tashqarida yomgʻir yogʻyapti.",
          why: [
            "*It's* = *it is*. For weather, English needs the subject **it**. In Uzbek we don't say “u”, but in English **it** must be there.",
            "*It's* = *it is*. Ob-havo haqida gapirganda inglizchada **it** egasi kerak. Oʻzbekchada “u” demaymiz, lekin inglizchada **it** boʻlishi shart.",
          ],
        },

        /* ➖ Negative */
        {
          t: "p",
          en: "**➖ Negative.** Subject + **am / is / are** + **not** + verb**-ing** + the rest.",
          uz: "**➖ Inkor gap.** Ega + **am / is / are** + **not** + feʼl**-ing** + qolgan qism.",
        },
        {
          t: "steps",
          title: ["Making the negative, step by step", "Inkor gap tuzish, qadamma-qadam"],
          en: [
            "Take the positive sentence: *Aziz is sleeping.*",
            "Put **not** right after am / is / are: *Aziz is **not** sleeping.*",
            "Don't touch the verb: it keeps its **-ing**. Short form: *Aziz **isn't** sleeping.*",
          ],
          uz: [
            "Darak gapni oling: *Aziz is sleeping.*",
            "am / is / are dan darhol keyin **not** qoʻying: *Aziz is not sleeping.*",
            "Feʼlga tegmang: u **-ing** ni saqlab qoladi. Qisqa shakli: *Aziz isn't sleeping.*",
          ],
        },
        {
          t: "example",
          en: "I**'m not watching** TV. I'm reading.",
          uz: "Televizor koʻrmayapman. Kitob oʻqiyapman.",
          why: [
            "*I am not* → **I'm not**. There is no ~~I amn't~~ in English.",
            "*I am not* → **I'm not**. Ingliz tilida ~~I amn't~~ degan shakl yoʻq.",
          ],
        },
        {
          t: "example",
          en: "Malika **isn't listening** to the teacher.",
          uz: "Malika oʻqituvchini tinglamayapti.",
          why: [
            "*is + not* = **isn't**. The verb doesn't change: it is still **listening**.",
            "*is + not* = **isn't**. Feʼl oʻzgarmaydi: baribir **listening**.",
          ],
        },
        {
          t: "example",
          en: "We **aren't going** to school today. It's a holiday.",
          uz: "Bugun maktabga bormayapmiz. Bugun bayram.",
          why: [
            "*are + not* = **aren't**. Not ~~We don't going~~: in this tense we never use don't / doesn't.",
            "*are + not* = **aren't**. ~~We don't going~~ emas: bu zamonda don't / doesn't hech qachon ishlatilmaydi.",
          ],
        },

        /* ❓ Question */
        {
          t: "p",
          en: "**❓ Question.** **Am / Is / Are** + subject + verb**-ing** + the rest?",
          uz: "**❓ Soʻroq gap.** **Am / Is / Are** + ega + feʼl**-ing** + qolgan qism?",
        },
        {
          t: "steps",
          title: ["Making a question, step by step", "Soʻroq gap tuzish, qadamma-qadam"],
          en: [
            "Take the positive sentence: *You are listening.*",
            "Move **are** to the front, before the subject: ***Are** you … ?*",
            "The verb stays the same, with **-ing**. Add a question mark: ***Are** you listening?*",
          ],
          uz: [
            "Darak gapni oling: *You are listening.*",
            "**are** ni gap boshiga, egadan oldinga koʻchiring: *Are you … ?*",
            "Feʼl oʻzgarmaydi, **-ing** bilan qoladi. Oxiriga soʻroq belgisini qoʻying: *Are you listening?*",
          ],
        },
        {
          t: "example",
          en: "**Are** you **listening** to me?",
          uz: "Meni tinglayapsanmi?",
          why: [
            "*you → are*, and **are** jumps before *you*. That's all: no new word comes in.",
            "*you → are*, va **are** *you* dan oldinga sakrab oʻtadi. Boshqa hech qanday yangi soʻz qoʻshilmaydi.",
          ],
        },
        {
          t: "example",
          en: "**Is** Javohir **sleeping**?",
          uz: "Javohir uxlayaptimi?",
          why: [
            "Javohir = *he* → **is**. Not ~~Does Javohir sleeping?~~: *does* is for the present simple, not for -ing.",
            "Javohir = *he* → **is**. ~~Does Javohir sleeping?~~ emas: *does* Present Simple uchun, -ing bilan ishlatilmaydi.",
          ],
        },
        {
          t: "example",
          en: "**Am** I **talking** too fast?",
          uz: "Juda tez gapiryapmanmi?",
          why: [
            "*I → am*, so the question starts with **Am**. The verb keeps its -ing: **talking**.",
            "*I → am*, shuning uchun savol **Am** bilan boshlanadi. Feʼl -ing ni saqlaydi: **talking**.",
          ],
        },

        /* 🔍 What's the difference? */
        {
          t: "diff",
          en: [
            "All three forms have **two parts**: **am / is / are** and the verb with **-ing**.",
            "In the **positive**, the order is: subject → am / is / are → verb-ing. *She **is** reading.*",
            "In the **negative**, **not** comes **after** am / is / are. *She is **not** reading.* (*isn't*)",
            "In the **question**, **am / is / are** jumps to the front, **before** the subject. ***Is** she reading?*",
            "So the difference is: in the negative, the subject stays first and **not** is added. In the question, nothing is added: **am / is / are** just changes place with the subject.",
            "**The -ing stays in all three.** It never moves and never disappears: *reading, not reading, reading?*",
            "**No do / does / don't / doesn't in this tense.** am / is / are already do that job.",
          ],
          uz: [
            "Uchala shaklda ham **ikki qism** bor: **am / is / are** va **-ing** li feʼl.",
            "**Darak gapda** tartib shunday: ega → am / is / are → feʼl-ing. *She is reading.*",
            "**Inkor gapda** **not** am / is / are dan **keyin** keladi. *She is not reading.* (*isn't*)",
            "**Soʻroq gapda** **am / is / are** gap boshiga, egadan **oldinga** sakrab oʻtadi. *Is she reading?*",
            "Demak farq shunda: inkor gapda ega birinchi turadi va **not** qoʻshiladi. Soʻroq gapda hech narsa qoʻshilmaydi: **am / is / are** shunchaki ega bilan oʻrnini almashtiradi.",
            "**-ing uchala shaklda ham qoladi.** U hech qachon joyidan siljimaydi va yoʻqolmaydi: *reading, not reading, reading?*",
            "**Bu zamonda do / does / don't / doesn't yoʻq.** Ularning vazifasini am / is / are bajaradi.",
          ],
        },
        {
          t: "table",
          caption: ["Present simple (lesson 2) → present continuous: what changes?", "Present Simple (2-dars) → Present Continuous: nima oʻzgaradi?"],
          head: ["", "Present simple (lesson 2)", "Present continuous (now)"],
          rows: [
            ["➕", "She **plays** chess.", "She **is playing** chess."],
            ["➖", "She **doesn't play** chess.", "She **isn't playing** chess."],
            ["❓", "**Does** she **play** chess?", "**Is** she **playing** chess?"],
          ],
        },
        {
          t: "p",
          en: "Look at the table: in the present simple the helpers are **do / does**. In the present continuous the helpers are **am / is / are**. Never mix them: ~~Does she playing?~~ ~~She doesn't playing.~~",
          uz: "Jadvalga qarang: Present Simple da yordamchi soʻzlar – **do / does**. Present Continuous da esa yordamchilar – **am / is / are**. Ularni hech qachon aralashtirmang: ~~Does she playing?~~ ~~She doesn't playing.~~",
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
            ["laugh", "kulmoq"],
            ["cry", "yigʻlamoq"],
            ["wait for", "kutmoq"],
            ["because", "chunki"],
          ],
        },
        {
          t: "p",
          en: "**Short answers.** When someone asks with **Am / Is / Are**, we answer with **am / is / are**. We don't repeat the verb with -ing.",
          uz: "**Qisqa javoblar.** Kimdir **Am / Is / Are** bilan savol bersa, **am / is / are** bilan javob beramiz. -ing li feʼlni takrorlamaymiz.",
        },
        {
          t: "table",
          head: ["Question", "✅ Yes", "❌ No"],
          rows: [
            ["**Are** you working?", "Yes, I **am**.", "No, I**'m not**."],
            ["**Is** Aziz sleeping?", "Yes, he **is**.", "No, he **isn't**."],
            ["**Is** it raining?", "Yes, it **is**.", "No, it **isn't**."],
            ["**Are** they playing?", "Yes, they **are**.", "No, they **aren't**."],
          ],
        },
        {
          t: "p",
          en: "*Are you working? Is Aziz sleeping? Is it raining? Are they playing?*",
          uz: "Ishlayapsanmi? – Ha, ishlayapman. / Yoʻq, ishlamayapman. · Aziz uxlayaptimi? – Ha, uxlayapti. / Yoʻq, uxlamayapti. · Yomgʻir yogʻyaptimi? – Ha, yogʻyapti. / Yoʻq, yogʻmayapti. · Ular oʻynashyaptimi? – Ha, oʻynashyapti. / Yoʻq, oʻynashmayapti.",
        },
        {
          t: "note",
          tone: "warn",
          en: "**No short form at the end of a “Yes” answer.** *Yes, I **am**.* (not ~~Yes, I'm.~~) · *Yes, she **is**.* (not ~~Yes, she's.~~) In a “No” answer, short forms are fine: *No, I'm not. No, she isn't.*",
          uz: "**“Yes” javobining oxirida qisqa shakl ishlatilmaydi.** *Yes, I am.* (~~Yes, I'm.~~ emas) · *Yes, she is.* (~~Yes, she's.~~ emas) “No” javobida esa qisqa shaklni bemalol ishlatish mumkin: *No, I'm not. No, she isn't.*",
        },
        {
          t: "example",
          en: "“Are you having breakfast?” “Yes, I **am**.”",
          uz: "– Nonushta qilyapsanmi? – Ha.",
          why: [
            "The question uses **Are**, so the answer uses *be* too: **I am**. Not ~~Yes, I do~~: *do* is for present simple questions.",
            "Savol **Are** bilan berilgan, shuning uchun javob ham *be* bilan: **I am**. ~~Yes, I do~~ emas: *do* Present Simple savollari uchun.",
          ],
        },
        {
          t: "p",
          en: "**Wh- questions** (What are you doing? Where is she going?). The question word comes **first**. After it, everything is the same as in a yes / no question: **am / is / are + subject + verb-ing**.",
          uz: "**Soʻroq soʻzli savollar** (What are you doing? Where is she going?). Soʻroq soʻzi **birinchi** keladi. Undan keyin hammasi oddiy “ha / yoʻq” savolidagidek: **am / is / are + ega + feʼl-ing**.",
        },
        {
          t: "note",
          tone: "rule",
          en: "**Question word + am / is / are + subject + verb-ing + the rest?**",
          uz: "**Soʻroq soʻzi + am / is / are + ega + feʼl-ing + qolgan qism?**",
        },
        {
          t: "table",
          head: ["Question word", "am / is / are", "Subject", "verb-ing", "The rest", "🇺🇿"],
          rows: [
            ["**What**", "are", "you", "**doing**?", "", "Nima qilyapsan?"],
            ["**Where**", "is", "Malika", "**going**?", "", "Malika qayerga ketyapti?"],
            ["**Why**", "are", "you", "**laughing**?", "", "Nega kulyapsan?"],
            ["**What**", "is", "Aziz", "**eating**?", "", "Aziz nima yeyapti?"],
            ["**Who**", "are", "you", "**waiting**", "for?", "Kimni kutyapsan?"],
            ["**Why**", "is", "the baby", "**crying**?", "", "Chaqaloq nega yigʻlayapti?"],
          ],
        },
        {
          t: "example",
          en: "**What are** you **doing**?",
          uz: "Nima qilyapsan?",
          why: [
            "The most common question in this tense! *What* first, then **are** + *you* + **doing**. Not ~~What you are doing?~~: *are* must come before *you*.",
            "Bu zamondagi eng koʻp ishlatiladigan savol! Avval *What*, keyin **are** + *you* + **doing**. ~~What you are doing?~~ emas: *are* *you* dan oldin turishi shart.",
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "**Good to know: “Who is singing?”** When **who** asks about the subject (the person doing the action), it takes the place of the subject. There is no other subject: ***Who is** singing?* – *Malika is.* After *who* we use **is**.",
          uz: "**Bilib qoʻying: “Who is singing?”** Agar **who** ishni *kim qilayotganini* (yaʼni egani) soʻrasa, u eganing oʻrnini egallaydi, boshqa ega boʻlmaydi: *Who is singing?* = Kim qoʻshiq aytyapti? – *Malika is.* = Malika. *who* dan keyin **is** ishlatiladi.",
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
            ["vowel", "unli (a, e, i, o, u)"],
            ["consonant", "undosh (b, c, d, f, g …)"],
            ["silent", "oʻqilmaydigan"],
            ["drop", "tushirib qoldirmoq"],
            ["double", "ikkilantirmoq"],
            ["stress", "urgʻu"],
            ["state", "holat"],
            ["feeling", "his-tuygʻu"],
          ],
        },
        {
          t: "p",
          en: "**5a. Spelling of -ing.** Most verbs just add -ing. But some verbs change a little. There are **five rules**.",
          uz: "**5a. -ing ning yozilishi.** Koʻp feʼllarga shunchaki -ing qoʻshiladi. Lekin baʼzi feʼllar biroz oʻzgaradi. **Beshta qoida** bor.",
        },
        {
          t: "table",
          head: ["Rule", "Examples", "🇺🇿 Qoida"],
          rows: [
            ["**1. Most verbs:** add **-ing**", "work → work**ing** · read → read**ing** · go → go**ing** · eat → eat**ing**", "Koʻp feʼllarga shunchaki **-ing** qoʻshiladi."],
            ["**2. Verb ends in a silent -e:** drop the **e**, add **-ing**", "make → mak**ing** · write → writ**ing** · come → com**ing** · dance → danc**ing**", "Feʼl oʻqilmaydigan **-e** bilan tugasa, **e** tushib qoladi va **-ing** qoʻshiladi."],
            ["**3. Verb ends in -ie:** ie → **y**, add **-ing**", "lie → l**ying** · die → d**ying** · tie → t**ying**", "Feʼl **-ie** bilan tugasa, ie → **y** ga aylanadi va **-ing** qoʻshiladi."],
            ["**4. Short verb, 1 vowel + 1 consonant at the end:** double the last letter", "run → ru**nn**ing · swim → swi**mm**ing · sit → si**tt**ing · get → ge**tt**ing · stop → sto**pp**ing · shop → sho**pp**ing", "Qisqa feʼl bitta unli + bitta undosh bilan tugasa, oxirgi harf **ikkilanadi**."],
            ["**5. Verb ends in -y:** the **y never changes**", "play → play**ing** · study → study**ing** · cry → cry**ing**", "Feʼl **-y** bilan tugasa, **y hech qachon oʻzgarmaydi**."],
          ],
        },
        {
          t: "p",
          en: "**Why double the letter?** It keeps the vowel short. Compare: *hop* (jump) → **hopping**, but *hope* → **hoping**. One letter changes the word!",
          uz: "**Nega harf ikkilanadi?** Unli tovush qisqa qolishi uchun. Solishtiring: *hop* (sakramoq) → **hopping**, lekin *hope* (umid qilmoq) → **hoping**. Bitta harf soʻzni oʻzgartirib yuboradi!",
        },
        {
          t: "p",
          en: "**When we DON'T double:** the verb ends in **w, x or y** (snow → snowing, fix → fixing, play → playing) · there are **two vowels** before the last letter (rain → raining, read → reading, eat → eating) · the verb ends in **two consonants** (help → helping, work → working) · the verb is longer and the **stress is at the start** (**VIS**it → visiting, **O**pen → opening, **LIS**ten → listening). *travel*: British English **travelling**, American English **traveling**. Both are right.",
          uz: "**Qachon ikkilanmaydi:** feʼl **w, x yoki y** bilan tugasa (snowing, fixing, playing) · oxirgi harfdan oldin **ikkita unli** boʻlsa (raining, reading, eating) · feʼl **ikkita undosh** bilan tugasa (helping, working) · feʼl uzunroq boʻlib, **urgʻu boshida** boʻlsa (**VIS**it → visiting, **O**pen → opening, **LIS**ten → listening). *travel*: Britaniya inglizchasida **travelling**, Amerika inglizchasida **traveling**. Ikkalasi ham toʻgʻri.",
        },
        {
          t: "note",
          tone: "warn",
          en: "**-y and -ing:** in lesson 2 you learned *study → stud**ies***. With -ing it's different: the **y stays**. *study → study**ing*** (not ~~studing~~, not ~~studiing~~). And *see → seeing*: two e's, so nothing is dropped.",
          uz: "**-y va -ing:** 2-darsda *study → studies* ni oʻrgangansiz. -ing bilan esa boshqacha: **y oʻzgarmaydi**. *study → studying* (~~studing~~ ham, ~~studiing~~ ham emas). *see → seeing*: bu yerda ikkita e bor, shuning uchun hech narsa tushib qolmaydi.",
        },
        {
          t: "p",
          en: "**5b. No “amn't”.** *is not* → *isn't* or *'s not*, *are not* → *aren't* or *'re not*. But *am not* has only **one** short form: **I'm not**.",
          uz: "**5b. “amn't” yoʻq.** *is not* → *isn't* yoki *'s not*, *are not* → *aren't* yoki *'re not*. Lekin *am not* ning faqat **bitta** qisqa shakli bor: **I'm not**.",
        },
        {
          t: "table",
          head: ["Full form", "Short form 1", "Short form 2"],
          rows: [
            ["I am not working.", "I**'m not** working.", "– (no ~~I amn't~~)"],
            ["She is not working.", "She **isn't** working.", "She**'s not** working."],
            ["They are not working.", "They **aren't** working.", "They**'re not** working."],
          ],
        },
        {
          t: "p",
          en: "**5c. State verbs: verbs that don't like -ing.** Some verbs are not actions. They tell us what we **feel**, **want**, **think** or **know**. These are *states*: they don't “go on and on” like running or reading. These verbs **usually don't take -ing**, even when we talk about now. We use them in the **present simple** (lesson 2).",
          uz: "**5c. Holat feʼllari: -ing ni “yoqtirmaydigan” feʼllar.** Baʼzi feʼllar ish-harakat emas. Ular nimani **his qilishimiz**, nimani **xohlashimiz**, nima deb **oʻylashimiz** yoki nimani **bilishimizni** bildiradi. Bular *holatlar* (states): ular yugurish yoki oʻqish kabi “davom etib” turmaydi. Bu feʼllar hatto hozir haqida gapirganda ham **odatda -ing olmaydi**. Ular **Present Simple** da (2-dars) ishlatiladi.",
        },
        {
          t: "table",
          head: ["Group", "Verbs", "🇺🇿 Maʼnosi"],
          rows: [
            ["Feelings", "**like, love, hate**", "yoqtirmoq, sevmoq, yomon koʻrmoq"],
            ["Wanting", "**want, need**", "xohlamoq, …ga kerak boʻlmoq (muhtoj boʻlmoq)"],
            ["Thinking and knowing", "**know, understand, believe, remember**", "bilmoq, tushunmoq, ishonmoq, eslamoq (esda tutmoq)"],
            ["Meaning", "**mean**", "anglatmoq, …ni nazarda tutmoq"],
          ],
        },
        {
          t: "example",
          en: "I **know** the answer.",
          uz: "Javobni bilaman.",
          why: [
            "*know* is a state, not an action, so: **I know**. Not ~~I am knowing~~.",
            "*know* (bilmoq) – ish-harakat emas, holat. Shuning uchun **I know**. ~~I am knowing~~ emas.",
          ],
        },
        {
          t: "example",
          en: "Do you **understand** me now?",
          uz: "Hozir meni tushunyapsanmi?",
          why: [
            "Even with *now*, *understand* stays in the present simple (*Do you understand…?*). In Uzbek we say *tushunyapsan* with -yap, but in English there is no -ing here.",
            "Hatto *now* boʻlsa ham, *understand* Present Simple da qoladi (*Do you understand…?*). Oʻzbekchada -yap bilan *tushunyapsan* deymiz, lekin inglizchada bu yerda -ing boʻlmaydi.",
          ],
        },
        {
          t: "example",
          en: "I **like** this song!",
          uz: "Bu qoʻshiq menga yoqyapti!",
          why: [
            "*like* is a feeling, so it's a state verb: **I like**, not ~~I am liking~~. Uzbek uses -yap (*yoqyapti*), English doesn't.",
            "*like* – his-tuygʻu, demak holat feʼli: **I like**, ~~I am liking~~ emas. Oʻzbekchada -yap bor (*yoqyapti*), inglizchada esa yoʻq.",
          ],
        },
        {
          t: "example",
          en: "Malika **wants** a new phone.",
          uz: "Malika yangi telefon xohlaydi.",
          why: [
            "*want* is a state verb. Malika = she, so present simple with **-s**: **wants**. Not ~~is wanting~~.",
            "*want* – holat feʼli. Malika = she, shuning uchun Present Simple va **-s**: **wants**. ~~is wanting~~ emas.",
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "**What about *have*?** *have* = own something → a state, **no -ing**: *I **have** a brother.* *She **has** a cat.* But *have* = eat, drink or do something → an action, **-ing is fine**: *I**'m having** lunch. We**'re having** fun.* (have breakfast / lunch / dinner / a shower / fun)",
          uz: "***have* chi?** *have* = biror narsaga ega boʻlmoq → holat, **-ing olmaydi**: *I have a brother.* (Akam bor.) *She has a cat.* (Uning mushugi bor.) Lekin *have* = yemoq, ichmoq yoki biror ish qilmoq → ish-harakat, **-ing olsa boʻladi**: *I'm having lunch.* (Tushlik qilyapman.) *We're having fun.* (Vaqtimiz chogʻ oʻtyapti.) (have breakfast / lunch / dinner / a shower / fun)",
        },
        {
          t: "table",
          caption: ["Exceptions: short list", "Istisnolar: qisqa roʻyxat"],
          head: ["#", "Exception", "🇺🇿"],
          rows: [
            ["1", "**Spelling** changes: making, lying, running (but playing, studying).", "Yozilishdagi oʻzgarishlar: making, lying, running (lekin playing, studying)."],
            ["2", "**No “amn't”**: only *I'm not*.", "**“amn't” yoʻq**: faqat *I'm not*."],
            ["3", "**State verbs** (like, love, want, need, know, understand, believe…) usually have no -ing.", "**Holat feʼllari** (like, love, want, need, know, understand, believe…) odatda -ing olmaydi."],
            ["4", "**have**: *I have a cat* (no -ing), but *I'm having lunch* (-ing is fine).", "**have**: *I have a cat* (-ing yoʻq), lekin *I'm having lunch* (-ing boʻladi)."],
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
            ["moment", "lahza, payt"],
            ["around now", "hozirgi paytda, shu kunlarda"],
            ["temporary", "vaqtinchalik"],
            ["situation", "vaziyat, holat"],
            ["change", "oʻzgarmoq"],
            ["get (colder / better)", "(sovib / yaxshilanib) bormoq"],
            ["stay with", "…nikida turmoq, yashab turmoq"],
            ["grow", "oʻsmoq"],
          ],
        },
        {
          t: "p",
          en: "**1. Right now, at this moment.** The action is happening while we speak.",
          uz: "**1. Aynan hozir, shu lahzada.** Ish biz gapirayotgan paytda boʻlyapti.",
        },
        {
          t: "example",
          en: "Shh! The baby **is sleeping**.",
          uz: "Jim! Chaqaloq uxlayapti.",
          why: [
            "We say *Shh!* because the baby is sleeping **at this moment**. The sleeping started and is still going on.",
            "*Shh!* (Jim!) deymiz, chunki chaqaloq **aynan shu paytda** uxlayapti. Uyqu boshlangan va hali davom etyapti.",
          ],
        },
        {
          t: "p",
          en: "**2. Around now, these days.** The action is not happening at this exact second, but it started and isn't finished. It is going on **in our life now**.",
          uz: "**2. Hozirgi paytda, shu kunlarda.** Ish aynan shu soniyada boʻlayotgani yoʻq, lekin u boshlangan va hali tugamagan. U **hozirgi hayotimizda** davom etyapti.",
        },
        {
          t: "example",
          en: "I**'m reading** a great book this week.",
          uz: "Shu hafta ajoyib kitob oʻqiyapman.",
          why: [
            "Maybe I'm at school now and the book is at home. But this week I'm in the middle of the book: I started it, and I haven't finished it. That's why it's **am reading**.",
            "Balki men hozir maktabdaman, kitob esa uyda. Lekin shu hafta kitobning oʻrtasidaman: uni boshlaganman, hali tugatmaganman. Shuning uchun **am reading**.",
          ],
        },
        {
          t: "example",
          en: "Dilnoza **is learning** to swim this month.",
          uz: "Dilnoza shu oy suzishni oʻrganyapti.",
          why: [
            "She isn't in the pool right now, but the learning is going on this month. *this month* = around now.",
            "U hozir basseynda emas, lekin oʻrganish shu oy davomida davom etyapti. *this month* (shu oy) = hozirgi payt.",
          ],
        },
        {
          t: "p",
          en: "**3. Temporary situations.** Something is true **only for a short time**. Soon it will be different.",
          uz: "**3. Vaqtinchalik holatlar.** Biror narsa **faqat qisqa vaqt** uchun shunday. Tez orada u oʻzgaradi.",
        },
        {
          t: "example",
          en: "My cousin **is staying** with us this week. He usually lives in Samarkand.",
          uz: "Shu hafta amakivachcham biznikida yashab turibdi. U odatda Samarqandda yashaydi.",
          why: [
            "He is with us **only for this week**, so it's temporary: **is staying**. His real home is Samarkand: that's always true, so it's the present simple: **lives**.",
            "U biznikida **faqat shu hafta**, demak bu vaqtinchalik: **is staying**. Uning doimiy uyi – Samarqand: bu doim rost, shuning uchun Present Simple: **lives**.",
          ],
        },
        {
          t: "example",
          en: "I**'m walking** to school this week, because our car is broken.",
          uz: "Shu hafta maktabga piyoda boryapman, chunki mashinamiz buzuq.",
          why: [
            "Usually I go by car. Walking is only for this week, until the car is OK again. Temporary → present continuous.",
            "Odatda mashinada boraman. Piyoda yurish faqat shu hafta, mashina tuzalguncha. Vaqtinchalik → Present Continuous.",
          ],
        },
        {
          t: "p",
          en: "**4. Changing situations.** Something is changing **little by little**. We often use **get** + an adjective: *getting colder, getting better, getting bigger*.",
          uz: "**4. Oʻzgarib borayotgan holatlar.** Biror narsa **asta-sekin** oʻzgaryapti. Koʻpincha **get** + sifat ishlatiladi: *getting colder* (sovib bormoq), *getting better* (yaxshilanib bormoq), *getting bigger* (kattalashib bormoq).",
        },
        {
          t: "example",
          en: "The weather **is getting** colder.",
          uz: "Havo sovib boryapti.",
          why: [
            "Every day it's a little colder than before. The change is going on now. In Uzbek we say *-ib bormoq*: sovib boryapti.",
            "Har kuni havo oldingidan biroz sovuqroq. Oʻzgarish hozir davom etyapti. Oʻzbekchada buni *-ib bormoq* bilan aytamiz: sovib boryapti.",
          ],
        },
        {
          t: "example",
          en: "Your English **is getting** better!",
          uz: "Ingliz tiling yaxshilanib boryapti!",
          why: [
            "Your English is changing step by step, and the change hasn't stopped. That's why: **is getting**.",
            "Ingliz tiling qadamma-qadam oʻzgaryapti va bu oʻzgarish toʻxtamagan. Shuning uchun: **is getting**.",
          ],
        },
        {
          t: "example",
          en: "Javohir **is growing** fast.",
          uz: "Javohir tez oʻsyapti.",
          why: [
            "He is taller every month. The growing is a change that is going on now.",
            "Uning boʻyi har oy choʻzilyapti. Oʻsish – hozir davom etayotgan oʻzgarish.",
          ],
        },
        {
          t: "table",
          caption: ["Present simple or present continuous? A first look (more in lesson 4)", "Present Simple yoki Present Continuous? Birinchi tanishuv (batafsil 4-darsda)"],
          head: ["Present simple: habits, always true", "Present continuous: now, temporary"],
          rows: [
            ["I **walk** to school every day.", "I**'m walking** to school now."],
            ["Har kuni maktabga piyoda boraman.", "Hozir maktabga piyoda ketyapman."],
            ["She **lives** in Tashkent.", "She**'s staying** with her aunt this week."],
            ["U Toshkentda yashaydi.", "U shu hafta xolasinikida turibdi."],
          ],
        },
        {
          t: "p",
          en: "The time words help you choose: *every day, usually, always* → present simple. *now, at the moment, this week* → present continuous.",
          uz: "Vaqt soʻzlari tanlashga yordam beradi: *every day, usually, always* → Present Simple. *now, at the moment, this week* → Present Continuous.",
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
            ["at the moment", "ayni paytda, hozirda"],
            ["right now", "aynan hozir, xuddi hozir"],
            ["these days", "shu kunlarda, keyingi paytlarda"],
            ["Look!", "Qara!"],
            ["Listen!", "Quloq sol! / Eshit!"],
            ["Be quiet!", "Jim boʻl!"],
          ],
        },
        {
          t: "p",
          en: "When you see these words, think **present continuous**.",
          uz: "Bu soʻzlarni koʻrsangiz, **Present Continuous** haqida oʻylang.",
        },
        {
          t: "table",
          head: ["Signal word", "Example", "🇺🇿"],
          rows: [
            ["**now**", "We're having dinner **now**.", "hozir"],
            ["**right now**", "She's taking a shower **right now**.", "aynan hozir, xuddi hozir"],
            ["**at the moment**", "Dad is driving **at the moment**.", "ayni paytda, hozirda"],
            ["**today**", "I'm wearing my new shoes **today**.", "bugun"],
            ["**this** week / month / year", "We're learning the present continuous **this week**.", "shu hafta / shu oy / shu yil"],
            ["**these days**", "My brother is working in Tashkent **these days**.", "shu kunlarda, keyingi paytlarda"],
            ["**Look!**", "**Look!** The bus is coming.", "Qara! Avtobus kelyapti."],
            ["**Listen!**", "**Listen!** Someone is singing.", "Quloq sol! Kimdir qoʻshiq aytyapti."],
            ["**Be quiet!** / **Shh!**", "**Be quiet!** The baby is sleeping.", "Jim boʻl! Chaqaloq uxlayapti."],
          ],
        },
        {
          t: "note",
          tone: "warn",
          en: "**Watch out for these four:** 1) **at** the moment, not ~~in the moment~~. 2) **these** days, not ~~this days~~ (*days* is plural, so *these*). 3) *Look!* and *Listen!* are short sentences of their own, at the start: *Look! It's snowing.* 4) *every day, usually, always, often* are **not** signal words for this tense: *I usually walk*, not ~~I'm usually walking~~.",
          uz: "**Mana bu toʻrttasiga ehtiyot boʻling:** 1) **at** the moment, ~~in the moment~~ emas (oʻzbekcha “ayni paytda” dagi “-da” ni koʻpchilik *in* deb tarjima qiladi). 2) **these** days, ~~this days~~ emas (*days* koʻplikda, shuning uchun *these*). 3) *Look!* va *Listen!* – alohida qisqa gaplar, ular boshida keladi: *Look! It's snowing.* (Qara! Qor yogʻyapti.) 4) *every day, usually, always, often* bu zamonning belgi soʻzlari **emas**: *I usually walk*, ~~I'm usually walking~~ emas.",
        },
        {
          t: "p",
          en: "**Where does *now* go?** Usually at the end: *I'm reading **now**.* It can also go at the start: ***Now** I'm reading.* *at the moment* works the same way.",
          uz: "***now* qayerda turadi?** Odatda gap oxirida: *I'm reading now.* Gap boshida ham kelishi mumkin: *Now I'm reading.* *at the moment* ham xuddi shunday.",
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
            ["root", "oʻzak"],
            ["separate word", "alohida soʻz"],
            ["word order", "soʻz tartibi"],
            ["forget", "unutmoq"],
            ["match", "mos kelmoq"],
          ],
        },
        {
          t: "p",
          en: "**8a. Uzbek: one word. English: two words.**",
          uz: "**8a. Oʻzbekchada – bitta soʻz. Inglizchada – ikkita soʻz.**",
        },
        {
          t: "table",
          head: ["Person", "Uzbek", "English"],
          rows: [
            ["men", "oʻqi**yap**man", "I **am** read**ing**"],
            ["sen", "oʻqi**yap**san", "you **are** read**ing**"],
            ["u", "oʻqi**yap**ti", "he / she **is** read**ing**"],
            ["biz", "oʻqi**yap**miz", "we **are** read**ing**"],
            ["siz", "oʻqi**yap**siz", "you **are** read**ing**"],
            ["ular", "oʻqish**yap**ti", "they **are** read**ing**"],
          ],
        },
        {
          t: "p",
          en: "In Uzbek, the present continuous is **one word**: root + **-yap-** + person ending (*oʻqi + yap + man*). In English it is **two words**: **am / is / are** + verb**-ing**. The parts match like this: *oʻqi-* = **read**, *-yap-* = **-ing**, *-man* = **am**. But in English, the “person part” (*am*) is a **separate word**, and it stands **before** the verb.",
          uz: "Oʻzbek tilida hozirgi davomli zamon **bitta soʻz**: oʻzak + **-yap-** + shaxs qoʻshimchasi (*oʻqi + yap + man*). Ingliz tilida esa **ikkita soʻz**: **am / is / are** + feʼl**-ing**. Qismlar shunday mos keladi: *oʻqi-* = **read**, *-yap-* = **-ing**, *-man* = **am**. Lekin inglizchada “shaxs qismi” (*am*) **alohida soʻz** boʻlib, feʼldan **oldin** turadi.",
        },
        {
          t: "note",
          tone: "warn",
          en: "**This is why Uzbek students make two big mistakes.** 1) They see *-ing* = *-yap* and think the job is done: ~~I reading~~. The person part (*am*) is missing. 2) They see *am* = *-man* and think the job is done: ~~I am read~~. The *-ing* is missing. Remember: **both parts, always**.",
          uz: "**Shuning uchun oʻzbek oʻquvchilari ikkita katta xato qiladi.** 1) *-ing* = *-yap* deb oʻylab, ish tugadi deb hisoblaydi: ~~I reading~~. Shaxs qismi (*am*) tushib qolgan. 2) *am* = *-man* deb oʻylab, ish tugadi deb hisoblaydi: ~~I am read~~. *-ing* tushib qolgan. Esda tuting: **doim ikkala qism ham**.",
        },
        {
          t: "p",
          en: "**8b. The negative.** In Uzbek, **-ma-** goes **inside** the verb: *oʻqi**ma**yapman*. In English, **not** is a **separate word** after am / is / are: *I am **not** reading.* There is no *don't* here.",
          uz: "**8b. Inkor gap.** Oʻzbekchada **-ma-** feʼlning **ichiga** qoʻshiladi: *oʻqimayapman*. Inglizchada **not** – am / is / are dan keyin keladigan **alohida soʻz**: *I am not reading.* Bu yerda *don't* ishlatilmaydi.",
        },
        {
          t: "table",
          head: ["Uzbek", "English"],
          rows: [
            ["oʻqi**ma**yapman", "I**'m not** reading"],
            ["Aziz uxla**ma**yapti", "Aziz **isn't** sleeping"],
          ],
        },
        {
          t: "p",
          en: "**8c. The question.** In Uzbek, we just add **-mi** at the end, and the word order doesn't change: *oʻqiyapsan**mi**?* In English, **am / is / are** moves to the **front**: ***Are** you reading?* With a question word, the question word comes first: ***What are** you reading?*",
          uz: "**8c. Soʻroq gap.** Oʻzbekchada oxiriga **-mi** qoʻshamiz, soʻz tartibi oʻzgarmaydi: *oʻqiyapsanmi?* Inglizchada **am / is / are** gap **boshiga** koʻchadi: *Are you reading?* Soʻroq soʻzi boʻlsa, u eng boshida turadi: *What are you reading?*",
        },
        {
          t: "table",
          head: ["Uzbek", "English"],
          rows: [
            ["Oʻqiyapsan**mi**?", "**Are** you reading?"],
            ["Nima oʻqiyapsan?", "**What are** you reading?"],
          ],
        },
        {
          t: "p",
          en: "**8d. Uzbek uses -yap with some state verbs. English doesn't.** In Uzbek we often say *tushunyapman, yoqyapti, …gim kelyapti*. In English these are **state verbs**, so they stay in the present simple.",
          uz: "**8d. Oʻzbekchada baʼzi holat feʼllari ham -yap oladi. Inglizchada – yoʻq.** Oʻzbekchada koʻpincha *tushunyapman, yoqyapti, …gim kelyapti* deymiz. Inglizchada bular **holat feʼllari**, shuning uchun ular Present Simple da qoladi.",
        },
        {
          t: "table",
          head: ["Uzbek", "❌ Not", "✅ Right"],
          rows: [
            ["Tushunyapsanmi?", "~~Are you understanding?~~", "**Do** you **understand**?"],
            ["Bu qoʻshiq menga yoqyapti.", "~~I am liking this song.~~", "I **like** this song."],
            ["Uyga ketgim kelyapti.", "~~I am wanting to go home.~~", "I **want** to go home."],
          ],
        },
        {
          t: "p",
          en: "**8e. Other Uzbek forms that are also the present continuous.** Uzbek has more ways to say “happening now”: **-moqda** (in books and the news: *U kitob oʻqi**moqda***), and **-ib oʻtiribdi / yotibdi / turibdi** (*U televizor koʻrib **oʻtiribdi***). In English they **all** become am / is / are + -ing.",
          uz: "**8e. Hozirgi davomli zamonni bildiradigan boshqa oʻzbekcha shakllar.** Oʻzbek tilida “hozir boʻlyapti” deyishning boshqa yoʻllari ham bor: **-moqda** (kitob va yangiliklarda: *U kitob oʻqimoqda*) va **-ib oʻtiribdi / yotibdi / turibdi** (*U televizor koʻrib oʻtiribdi*). Inglizchada ularning **hammasi** am / is / are + -ing boʻladi.",
        },
        {
          t: "table",
          head: ["Uzbek", "English"],
          rows: [
            ["U kitob oʻqi**moqda**.", "He **is reading** a book."],
            ["U televizor koʻrib **oʻtiribdi**.", "He **is watching** TV."],
            ["Mushuk divanda **yotibdi**.", "The cat **is lying** on the sofa."],
          ],
        },
        {
          t: "p",
          en: "**8f. Mistakes this causes.**",
          uz: "**8f. Bu farqlar qanday xatolarga olib keladi.**",
        },
        {
          t: "table",
          head: ["Uzbek habit", "❌ Mistake", "✅ Right"],
          rows: [
            ["-yap is one ending, no separate word", "~~I reading.~~ · ~~She playing.~~", "I **am** reading. · She **is** playing."],
            ["-man feels like am: “done!”", "~~I am read.~~", "I am read**ing**."],
            ["Questions are only -mi, the order stays", "~~You are reading?~~ · ~~Where you are going?~~", "**Are you** reading? · Where **are you** going?"],
            ["-ma- is inside the verb", "~~I don't reading.~~ · ~~I not reading.~~", "I**'m not** reading."],
            ["tushunyapman, yoqyapti", "~~I am understanding.~~ · ~~I am liking it.~~", "I **understand**. · I **like** it."],
            ["No subject for weather (Yomgʻir yogʻyapti)", "~~Is raining.~~", "**It's** raining."],
            ["“ayni paytda”", "~~in the moment~~", "**at** the moment"],
          ],
        },
        {
          t: "p",
          en: "In short: Uzbek puts everything **inside one word**. English builds the tense from **separate pieces**: am / is / are, not, and -ing. Each piece has its own place.",
          uz: "Qisqasi: oʻzbek tili hammasini **bitta soʻzning ichiga** joylaydi. Ingliz tili esa zamonni **alohida boʻlaklardan** quradi: am / is / are, not va -ing. Har bir boʻlakning oʻz joyi bor.",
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
          wrong: "I going to school.",
          right: "I **am** going to school.",
          why: ["The present continuous always needs **am / is / are**. *-ing* alone is not enough.", "Present Continuous doim **am / is / are** ni talab qiladi. Yolgʻiz *-ing* yetarli emas."],
        },
        {
          t: "mistake",
          wrong: "She is play tennis.",
          right: "She is **playing** tennis.",
          why: ["After am / is / are, the verb needs **-ing**.", "am / is / are dan keyin feʼlga **-ing** qoʻshilishi kerak."],
        },
        {
          t: "mistake",
          wrong: "He are watching a film.",
          right: "He **is** watching a film.",
          why: ["*he / she / it* → **is**. *are* is for you / we / they.", "*he / she / it* → **is**. *are* – you / we / they uchun."],
        },
        {
          t: "mistake",
          wrong: "Does she watching TV?",
          right: "**Is** she watching TV?",
          why: ["With -ing, the question starts with **Am / Is / Are**, never *Do / Does*.", "-ing bilan savol **Am / Is / Are** bilan boshlanadi, hech qachon *Do / Does* bilan emas."],
        },
        {
          t: "mistake",
          wrong: "I don't playing now.",
          right: "I**'m not** playing now.",
          why: ["The negative is **am / is / are + not**. *don't* is for the present simple.", "Inkor shakl – **am / is / are + not**. *don't* Present Simple uchun."],
        },
        {
          t: "mistake",
          wrong: "Where you are going?",
          right: "Where **are you** going?",
          why: ["In a question, *are* comes **before** the subject: question word + **are** + **you**.", "Soʻroq gapda *are* egadan **oldin** keladi: soʻroq soʻzi + **are** + **you**."],
        },
        {
          t: "mistake",
          wrong: "I am knowing the answer.",
          right: "I **know** the answer.",
          why: ["*know* is a state verb. State verbs usually don't take -ing.", "*know* – holat feʼli. Holat feʼllari odatda -ing olmaydi."],
        },
        {
          t: "mistake",
          wrong: "I amn't listening.",
          right: "I**'m not** listening.",
          why: ["There is no *amn't*. The short form of *I am not* is **I'm not**.", "*amn't* degan shakl yoʻq. *I am not* ning qisqa shakli – **I'm not**."],
        },
        {
          t: "mistake",
          wrong: "They are swiming in the river.",
          right: "They are **swimming** in the river.",
          why: ["*swim*: short verb, one vowel + one consonant → double the *m*.", "*swim*: qisqa feʼl, bitta unli + bitta undosh → *m* ikkilanadi."],
        },
        {
          t: "mistake",
          wrong: "She is makeing a cake.",
          right: "She is **making** a cake.",
          why: ["*make* ends in a silent -e: drop the *e*, then add -ing.", "*make* oʻqilmaydigan -e bilan tugaydi: *e* tushib qoladi, keyin -ing qoʻshiladi."],
        },
        {
          t: "mistake",
          wrong: "“Are you listening?” “Yes, I'm.”",
          right: "“Are you listening?” “Yes, I **am**.”",
          why: ["A “Yes” short answer ends with the full form: *Yes, I am*.", "“Yes” qisqa javobi toʻliq shakl bilan tugaydi: *Yes, I am*."],
        },
        {
          t: "mistake",
          wrong: "Look! It snows.",
          right: "Look! It**'s snowing**.",
          why: ["*Look!* means it's happening now, so we need the present continuous.", "*Look!* ish hozir boʻlayotganini bildiradi, shuning uchun Present Continuous kerak."],
        },
        {
          t: "mistake",
          wrong: "I'm working in the moment.",
          right: "I'm working **at** the moment.",
          why: ["In English it's always **at** the moment.", "Inglizchada doim **at** the moment deyiladi."],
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
          head: ["", "Formula", "Example"],
          rows: [
            ["➕", "Subject + **am / is / are** + verb-ing", "She **is reading**."],
            ["➖", "Subject + **am / is / are + not** + verb-ing", "She **isn't reading**. · I**'m not** reading."],
            ["❓", "**Am / Is / Are** + subject + verb-ing?", "**Is** she **reading**?"],
            ["Short answer", "Yes, + subject + **am / is / are**. / No, + subject + **'m not / isn't / aren't**.", "Yes, she **is**. · No, she **isn't**."],
            ["Wh-", "Question word + **am / is / are** + subject + verb-ing?", "**What is** she **reading**?"],
          ],
        },
        {
          t: "table",
          caption: ["5 golden rules", "5 ta oltin qoida"],
          head: ["#", "Rule", "🇺🇿"],
          rows: [
            ["1", "Two parts, always: **am / is / are** + verb**-ing**.", "Doim ikki qism: **am / is / are** + feʼl**-ing**."],
            ["2", "I → **am**, he / she / it → **is**, you / we / they → **are**.", "I → **am**, he / she / it → **is**, you / we / they → **are**."],
            ["3", "**not** after am / is / are. In questions, **am / is / are** goes before the subject.", "**not** am / is / are dan keyin. Soʻroqda **am / is / are** egadan oldin."],
            ["4", "No do / does / don't / doesn't in this tense.", "Bu zamonda do / does / don't / doesn't yoʻq."],
            ["5", "State verbs (like, love, want, need, know, understand…) usually have no -ing.", "Holat feʼllari (like, love, want, need, know, understand…) odatda -ing olmaydi."],
          ],
        },
        {
          t: "p",
          en: "**Spelling:** making (drop -e) · lying (ie → y) · running (double) · playing, studying (y stays).",
          uz: "**Imlo:** making (-e tushadi) · lying (ie → y) · running (harf ikkilanadi) · playing, studying (y oʻzgarmaydi).",
        },
        {
          t: "p",
          en: "**Signal words:** now · right now · at the moment · today · this week · these days · Look! · Listen!",
          uz: "**Belgi soʻzlar:** hozir · aynan hozir · ayni paytda · bugun · shu hafta · shu kunlarda · Qara! · Quloq sol!",
        },
        {
          t: "p",
          en: "**Uses:** now · around now · temporary · changing.",
          uz: "**Qachon ishlatiladi:** hozir · shu kunlarda · vaqtincha · oʻzgarib borayotgan holat.",
        },
      ],
    },
  ],

  /* ═════════════ Practice: 48 questions in 9 exercises ═════════════ */
  exercises: [
    /* Exercise 1 · Spelling of -ing */
    {
      id: "pc-e1",
      title: ["Spelling of -ing", "-ing ning yozilishi"],
      instr: ["Write the -ing form of the verb in brackets.", "Qavs ichidagi feʼlning -ing shaklini yozing."],
      questions: [
        {
          id: "pc-e1-q1",
          kind: "type",
          prompt: "She is ___ (make) a cake for her mum.",
          accepted: ["making"],
          hint: ["Look at the last letter of *make*. Is it a silent -e? Check spelling rule 2.", "*make* ning oxirgi harfiga qarang. U oʻqilmaydigan -e mi? Imloning 2-qoidasini eslang."],
          why: ["*make* ends in a silent **-e**: drop the *e*, then add -ing → **making**. (Not ~~makeing~~.)", "*make* oʻqilmaydigan **-e** bilan tugaydi: *e* tushib qoladi, keyin -ing qoʻshiladi → **making**. (~~makeing~~ emas.)"],
          tr: "U oyisi uchun tort tayyorlayapti.",
        },
        {
          id: "pc-e1-q2",
          kind: "type",
          prompt: "The children are ___ (run) in the park.",
          accepted: ["running"],
          hint: ["*run* is a short verb: one vowel + one consonant at the end. What happens to the last letter?", "*run* – qisqa feʼl: oxirida bitta unli + bitta undosh. Oxirgi harf bilan nima boʻladi?"],
          why: ["Short verb, one vowel (*u*) + one consonant (*n*) → double the *n*: **running**.", "Qisqa feʼl, bitta unli (*u*) + bitta undosh (*n*) → *n* ikkilanadi: **running**."],
          tr: "Bolalar parkda yugurishyapti.",
        },
        {
          id: "pc-e1-q3",
          kind: "type",
          prompt: "Look! The cat is ___ (lie) on my bed.",
          accepted: ["lying"],
          hint: ["*lie* ends in **-ie**. These two letters change before -ing.", "*lie* **-ie** bilan tugaydi. Bu ikki harf -ing dan oldin oʻzgaradi."],
          why: ["Verbs ending in **-ie**: ie → **y**, then add -ing → **lying**. (Not ~~lieing~~.)", "**-ie** bilan tugagan feʼllarda ie → **y**, keyin -ing → **lying**. (~~lieing~~ emas.)"],
          tr: "Qara! Mushuk karavotimda yotibdi.",
        },
        {
          id: "pc-e1-q4",
          kind: "type",
          prompt: "Aziz is ___ (play) football with his friends.",
          accepted: ["playing"],
          hint: ["*play* ends in a vowel + **y**. Check spelling rule 5 about -y.", "*play* unli + **y** bilan tugaydi. -y haqidagi 5-qoidani eslang."],
          why: ["With -ing, the **y never changes**: just add -ing → **playing**.", "-ing qoʻshilganda **y hech qachon oʻzgarmaydi**: shunchaki -ing qoʻshiladi → **playing**."],
          tr: "Aziz doʻstlari bilan futbol oʻynayapti.",
        },
        {
          id: "pc-e1-q5",
          kind: "type",
          prompt: "We are ___ (visit) our grandparents this week.",
          accepted: ["visiting"],
          hint: ["Say the verb: **VIS**-it. Where is the stress? Check “When we DON'T double”.", "Feʼlni ayting: **VIS**-it. Urgʻu qayerda? “Qachon ikkilanmaydi” qismini eslang."],
          why: ["*visit* is a longer verb with the stress at the start (**VIS**-it), so we **don't** double the *t*: **visiting**.", "*visit* – uzunroq feʼl, urgʻu boshida (**VIS**-it), shuning uchun *t* **ikkilanmaydi**: **visiting**."],
          tr: "Shu hafta bobom va buvimnikida mehmondamiz.",
        },
      ],
    },

    /* Exercise 2 · am / is / are + -ing */
    {
      id: "pc-e2",
      title: ["am / is / are + -ing", "am / is / are + -ing"],
      instr: ["Write the present continuous of the verb in brackets (two words).", "Qavs ichidagi feʼlni Present Continuous da yozing (ikki soʻz)."],
      questions: [
        {
          id: "pc-e2-q1",
          kind: "type",
          prompt: "Look! It ___ (rain).",
          accepted: ["is raining", "'s raining"],
          hint: ["*it* is like *he / she*. Which of am / is / are goes with it? And don't forget the second part.", "*it* – *he / she* ga oʻxshaydi. am / is / are dan qaysi biri u bilan keladi? Ikkinchi qismni ham unutmang."],
          why: ["*it* → **is**, plus *rain* + -ing → **is raining**. *Look!* shows it's happening now.", "*it* → **is**, va *rain* + -ing → **is raining**. *Look!* (Qara!) ish hozir boʻlayotganini koʻrsatadi."],
          tr: "Qara! Yomgʻir yogʻyapti.",
        },
        {
          id: "pc-e2-q2",
          kind: "type",
          prompt: "I ___ (read) a really interesting book this week.",
          accepted: ["am reading", "'m reading"],
          hint: ["Which helper goes with **I**? Remember lesson 1.", "**I** bilan qaysi yordamchi soʻz keladi? 1-darsni eslang."],
          why: ["*I* → **am**, *read* + -ing → **am reading**. *this week* = around now: I'm in the middle of the book.", "*I* → **am**, *read* + -ing → **am reading**. *this week* (shu hafta) = hozirgi payt: men kitobning oʻrtasidaman."],
          tr: "Shu hafta juda qiziqarli kitob oʻqiyapman.",
        },
        {
          id: "pc-e2-q3",
          kind: "type",
          prompt: "Dilnoza ___ (study) in her room right now.",
          accepted: ["is studying", "'s studying"],
          hint: ["Dilnoza = she. And check what happens to **-y** before -ing.", "Dilnoza = she. **-y** dan keyin -ing qoʻshilganda nima boʻlishini ham tekshiring."],
          why: ["*she* → **is**. With -ing, the *y* stays: **studying** (not ~~studing~~). → **is studying**.", "*she* → **is**. -ing bilan *y* oʻzgarmaydi: **studying** (~~studing~~ emas). → **is studying**."],
          tr: "Dilnoza hozir xonasida dars qilyapti.",
        },
        {
          id: "pc-e2-q4",
          kind: "type",
          prompt: "My friends ___ (wait) for me outside.",
          accepted: ["are waiting", "'re waiting"],
          hint: ["*My friends* = more than one person. Which pronoun is that, and which helper goes with it?", "*My friends* – bir nechta odam. Bu qaysi olmosh va u bilan qaysi yordamchi keladi?"],
          why: ["*my friends* = *they* → **are**. *wait* + -ing → **are waiting**.", "*my friends* (doʻstlarim) = *they* → **are**. *wait* + -ing → **are waiting**."],
          tr: "Doʻstlarim meni tashqarida kutishyapti.",
        },
        {
          id: "pc-e2-q5",
          kind: "type",
          prompt: "We ___ (have) lunch at the moment.",
          accepted: ["are having", "'re having"],
          hint: ["Here *have* means “eat”. Is that an action or a state? Look at the tip about *have*.", "Bu yerda *have* “yemoq” degani. Bu ish-harakatmi yoki holatmi? *have* haqidagi eslatmaga qarang."],
          why: ["*have lunch* = eat, an **action**, so -ing is fine. *we* → **are** → **are having**.", "*have lunch* = tushlik qilmoq, bu **ish-harakat**, shuning uchun -ing boʻladi. *we* → **are** → **are having**."],
          tr: "Ayni paytda tushlik qilyapmiz.",
        },
      ],
    },

    /* Exercise 3 · Choose the right form */
    {
      id: "pc-e3",
      title: ["Choose the right form", "Toʻgʻri shaklni tanlang"],
      instr: ["Choose the right answer.", "Toʻgʻri javobni tanlang."],
      questions: [
        {
          id: "pc-e3-q1",
          kind: "choose",
          prompt: "Listen! Malika ___ a song.",
          options: ["is singing", "sings", "singing"],
          accepted: ["is singing"],
          hint: ["*Listen!* means it's happening now. How many parts does this tense need?", "*Listen!* ish hozir boʻlayotganini bildiradi. Bu zamon nechta qismdan iborat?"],
          why: ["*Listen!* → now → present continuous: **is singing**. *sings* is a habit. *singing* alone has no *is*.", "*Listen!* → hozir → Present Continuous: **is singing**. *sings* – odat. Yolgʻiz *singing* da *is* yoʻq."],
          tr: "Quloq sol! Malika qoʻshiq aytyapti.",
        },
        {
          id: "pc-e3-q2",
          kind: "choose",
          prompt: "I ___ my homework at the moment.",
          options: ["am doing", "is doing", "are doing"],
          accepted: ["am doing"],
          hint: ["Which one goes with **I**: am, is or are?", "**I** bilan qaysi biri keladi: am, is yoki are?"],
          why: ["*I* → **am**. So: **am doing**.", "*I* → **am**. Demak: **am doing**."],
          tr: "Ayni paytda uy vazifamni qilyapman.",
        },
        {
          id: "pc-e3-q3",
          kind: "choose",
          prompt: "___ your brother sleeping?",
          options: ["Is", "Does", "Are"],
          accepted: ["Is"],
          hint: ["The verb has -ing. Which helpers work with -ing? And *your brother* = he.", "Feʼlda -ing bor. -ing bilan qaysi yordamchilar ishlaydi? *your brother* = he."],
          why: ["-ing → the question starts with am / is / are, not *Does*. *your brother* = *he* → **Is**.", "-ing → savol am / is / are bilan boshlanadi, *Does* bilan emas. *your brother* (akang) = *he* → **Is**."],
          tr: "Akang uxlayaptimi?",
        },
        {
          id: "pc-e3-q4",
          kind: "choose",
          prompt: "We ___ TV now. We're reading.",
          options: ["aren't watching", "don't watching", "isn't watching"],
          accepted: ["aren't watching"],
          hint: ["In this tense, the negative uses am / is / are + not. Which one goes with **we**?", "Bu zamonda inkor shakl am / is / are + not bilan yasaladi. **we** bilan qaysi biri keladi?"],
          why: ["*we* → **are** → **aren't** (are not). *don't* is for the present simple, and *isn't* is for he / she / it.", "*we* → **are** → **aren't** (are not). *don't* Present Simple uchun, *isn't* esa he / she / it uchun."],
          tr: "Hozir televizor koʻrmayapmiz. Kitob oʻqiyapmiz.",
        },
        {
          id: "pc-e3-q5",
          kind: "choose",
          prompt: "Sorry, I ___ you. Please say it again.",
          options: ["don't understand", "am not understanding", "not understanding"],
          accepted: ["don't understand"],
          hint: ["Is *understand* an action or a state? Look at part 5c.", "*understand* – ish-harakatmi yoki holatmi? 5c-qismga qarang."],
          why: ["*understand* is a **state verb**, so it stays in the present simple, even now: *I* **don't understand**. No -ing.", "*understand* – **holat feʼli**, shuning uchun hatto hozir haqida gapirganda ham Present Simple da qoladi: *I* **don't understand**. -ing yoʻq."],
          tr: "Kechirasiz, sizni tushunmayapman. Iltimos, yana bir marta ayting.",
        },
        {
          id: "pc-e3-q6",
          kind: "choose",
          prompt: "The weather ___ colder these days.",
          options: ["is getting", "are getting", "getting"],
          accepted: ["is getting"],
          hint: ["*the weather* = it. And remember: two parts, always.", "*the weather* = it. Esda tuting: doim ikki qism."],
          why: ["A **changing situation** → present continuous. *the weather* = *it* → **is getting**.", "**Oʻzgarib borayotgan holat** → Present Continuous. *the weather* (havo) = *it* → **is getting**."],
          tr: "Shu kunlarda havo sovib boryapti.",
        },
      ],
    },

    /* Exercise 4 · Make it negative */
    {
      id: "pc-e4",
      title: ["Make it negative", "Inkor gapga aylantiring"],
      instr: ["Make the sentence negative. Write the whole sentence.", "Gapni inkor shaklga aylantiring. Butun gapni yozing."],
      questions: [
        {
          id: "pc-e4-q1",
          kind: "full",
          prompt: "I am watching TV.",
          accepted: ["I'm not watching TV.", "I am not watching TV."],
          hint: ["Where does **not** go: before or after *am*? And remember the short form of *I am not*.", "**not** qayerga qoʻyiladi: *am* dan oldinmi yoki keyinmi? *I am not* ning qisqa shaklini ham eslang."],
          why: ["Put **not** after *am*: **I am not** (I'm not) watching TV. There is no ~~amn't~~.", "*am* dan keyin **not** qoʻyiladi: **I am not** (I'm not) watching TV. ~~amn't~~ degan shakl yoʻq."],
          tr: "Televizor koʻrmayapman.",
        },
        {
          id: "pc-e4-q2",
          kind: "full",
          prompt: "Malika is talking on the phone.",
          accepted: ["Malika isn't talking on the phone.", "Malika is not talking on the phone.", "Malika's not talking on the phone."],
          hint: ["Add one small word after *is*. Does the -ing verb change?", "*is* dan keyin bitta kichik soʻz qoʻshing. -ing li feʼl oʻzgaradimi?"],
          why: ["*is* + **not** = **isn't**. The verb keeps its -ing: *talking*.", "*is* + **not** = **isn't**. Feʼl -ing ni saqlab qoladi: *talking*."],
          tr: "Malika telefonda gaplashmayapti.",
        },
        {
          id: "pc-e4-q3",
          kind: "full",
          prompt: "They are playing football now.",
          accepted: ["They aren't playing football now.", "They are not playing football now.", "They're not playing football now."],
          hint: ["No *don't* in this tense! What is the helper here, and where does *not* go?", "Bu zamonda *don't* yoʻq! Bu yerda yordamchi qaysi va *not* qayerga qoʻyiladi?"],
          why: ["*are* + **not** = **aren't**. Not ~~They don't playing~~: don't is for the present simple.", "*are* + **not** = **aren't**. ~~They don't playing~~ emas: don't Present Simple uchun."],
          tr: "Ular hozir futbol oʻynashmayapti.",
        },
        {
          id: "pc-e4-q4",
          kind: "full",
          prompt: "It is snowing today.",
          accepted: ["It isn't snowing today.", "It is not snowing today.", "It's not snowing today."],
          hint: ["Keep *it* and *snowing*. What do you add, and where?", "*it* va *snowing* ni saqlang. Nima qoʻshasiz va qayerga?"],
          why: ["*is* + **not** = **isn't**: **It isn't snowing today.** The subject *it* must stay.", "*is* + **not** = **isn't**: **It isn't snowing today.** *it* egasi qolishi shart."],
          tr: "Bugun qor yogʻmayapti.",
        },
        {
          id: "pc-e4-q5",
          kind: "full",
          prompt: "We are sitting in the classroom.",
          accepted: ["We aren't sitting in the classroom.", "We are not sitting in the classroom.", "We're not sitting in the classroom."],
          hint: ["The negative word goes right after the helper. Don't touch the -ing verb.", "Inkor soʻzi yordamchidan darhol keyin keladi. -ing li feʼlga tegmang."],
          why: ["*are* + **not** = **aren't**. *sitting* stays the same.", "*are* + **not** = **aren't**. *sitting* oʻzgarmaydi."],
          tr: "Biz sinfxonada oʻtirmayapmiz.",
        },
      ],
    },

    /* Exercise 5 · Questions and short answers */
    {
      id: "pc-e5",
      title: ["Questions and short answers", "Soʻroq gaplar va qisqa javoblar"],
      instr: ["Questions 1–3: make a question (write the whole question). Questions 4–6: write the short answer.", "1–3-savollar: savol tuzing (butun savolni yozing). 4–6-savollar: qisqa javob yozing."],
      questions: [
        {
          id: "pc-e5-q1",
          kind: "full",
          prompt: "You are listening to music.",
          accepted: ["Are you listening to music?"],
          hint: ["Nothing new comes in. One word just moves. Which one, and where?", "Hech qanday yangi soʻz qoʻshilmaydi. Faqat bitta soʻz joyini oʻzgartiradi. Qaysi biri va qayerga?"],
          why: ["**Are** jumps to the front, before *you*. The verb keeps its -ing: **Are you listening to music?**", "**Are** gap boshiga, *you* dan oldinga sakrab oʻtadi. Feʼl -ing ni saqlaydi: **Are you listening to music?**"],
          tr: "Musiqa tinglayapsanmi?",
        },
        {
          id: "pc-e5-q2",
          kind: "full",
          prompt: "Aziz is doing his homework.",
          accepted: ["Is Aziz doing his homework?"],
          hint: ["Don't add *Does*. Which word from the sentence goes to the front?", "*Does* qoʻshmang. Gapdagi qaysi soʻz boshiga chiqadi?"],
          why: ["**Is** moves before *Aziz*: **Is Aziz doing his homework?** Not ~~Does Aziz doing~~.", "**Is** *Aziz* dan oldinga oʻtadi: **Is Aziz doing his homework?** ~~Does Aziz doing~~ emas."],
          tr: "Aziz uy vazifasini qilyaptimi?",
        },
        {
          id: "pc-e5-q3",
          kind: "full",
          prompt: "The children are sleeping.",
          accepted: ["Are the children sleeping?"],
          hint: ["The subject here is two words: *the children*. The helper goes before the whole subject.", "Bu yerda ega ikki soʻzdan iborat: *the children*. Yordamchi butun egadan oldin keladi."],
          why: ["**Are** goes before the whole subject *the children*: **Are the children sleeping?**", "**Are** butun ega – *the children* dan oldin keladi: **Are the children sleeping?**"],
          tr: "Bolalar uxlashyaptimi?",
        },
        {
          id: "pc-e5-q4",
          kind: "type",
          prompt: "“Are you having breakfast?” “Yes, I ___.”",
          accepted: ["am"],
          hint: ["Answer with the same kind of word as the question. Remember: no short form at the end of a “Yes” answer.", "Savoldagi soʻz turi bilan javob bering. Esda tuting: “Yes” javobining oxirida qisqa shakl boʻlmaydi."],
          why: ["The question uses *Are*, so the answer uses *be*: *I* → **am**. Not ~~Yes, I'm~~ and not ~~Yes, I do~~.", "Savol *Are* bilan, shuning uchun javob ham *be* bilan: *I* → **am**. ~~Yes, I'm~~ ham, ~~Yes, I do~~ ham emas."],
          tr: "– Nonushta qilyapsanmi? – Ha.",
        },
        {
          id: "pc-e5-q5",
          kind: "type",
          prompt: "“Is your mum cooking plov?” “No, she ___.”",
          accepted: ["isn't", "is not"],
          hint: ["A “No” answer to an *Is* question. Which helper, and what makes it negative?", "*Is* bilan berilgan savolga “Yoʻq” javobi. Qaysi yordamchi va uni nima inkor qiladi?"],
          why: ["*Is…?* → *No, she* **isn't** (is not). We don't repeat *cooking*.", "*Is…?* → *No, she* **isn't** (is not). *cooking* takrorlanmaydi."],
          tr: "– Oying palov pishiryaptimi? – Yoʻq, pishirmayapti.",
        },
        {
          id: "pc-e5-q6",
          kind: "type",
          prompt: "“Are Javohir and Aziz playing chess?” “Yes, they ___.”",
          accepted: ["are"],
          hint: ["*they* = two or more people. Which helper goes with *they*?", "*they* – ikki yoki undan koʻp odam. *they* bilan qaysi yordamchi keladi?"],
          why: ["*they* → **are**: *Yes, they* **are**.", "*they* → **are**: *Yes, they* **are**."],
          tr: "– Javohir va Aziz shaxmat oʻynashyaptimi? – Ha, oʻynashyapti.",
        },
      ],
    },

    /* Exercise 6 · Wh- questions */
    {
      id: "pc-e6",
      title: ["Wh- questions", "Soʻroq soʻzli savollar"],
      instr: ["Questions 1–3: fill in the missing word. Questions 4–5: write a question about the **bold** part.", "1–3-savollar: tushib qolgan soʻzni yozing. 4–5-savollar: **qalin** yozilgan qism haqida savol tuzing."],
      questions: [
        {
          id: "pc-e6-q1",
          kind: "type",
          prompt: "“What ___ you doing?” “I'm drawing a picture.”",
          accepted: ["are"],
          hint: ["Question word + helper + subject + verb-ing. The subject is *you*.", "Soʻroq soʻzi + yordamchi + ega + feʼl-ing. Ega – *you*."],
          why: ["*you* → **are**: *What* **are** *you doing?*", "*you* → **are**: *What are you doing?* = Nima qilyapsan?"],
          tr: "– Nima qilyapsan? – Rasm chizyapman.",
        },
        {
          id: "pc-e6-q2",
          kind: "type",
          prompt: "“___ is Malika going?” “She's going to the bazaar.”",
          accepted: ["Where"],
          hint: ["Look at the answer: *to the bazaar*. Is it a thing, a person, a place or a reason?", "Javobga qarang: *to the bazaar*. Bu narsami, odammi, joymi yoki sababmi?"],
          why: ["The answer is a **place** (*to the bazaar*), so we ask **Where**.", "Javob – **joy** (*to the bazaar*), shuning uchun **Where** (qayerga) bilan soʻraymiz."],
          tr: "– Malika qayerga ketyapti? – U bozorga ketyapti.",
        },
        {
          id: "pc-e6-q3",
          kind: "type",
          prompt: "Why ___ the baby crying?",
          accepted: ["is"],
          hint: ["*the baby* is one person. Which helper?", "*the baby* – bitta odam. Qaysi yordamchi?"],
          why: ["*the baby* = *he / she* → **is**: *Why* **is** *the baby crying?*", "*the baby* (chaqaloq) = *he / she* → **is**: *Why is the baby crying?*"],
          tr: "Chaqaloq nega yigʻlayapti?",
        },
        {
          id: "pc-e6-q4",
          kind: "full",
          prompt: "Write a question about the **bold** part: Dilnoza is reading **a magazine**.",
          accepted: ["What is Dilnoza reading?", "What's Dilnoza reading?"],
          hint: ["*a magazine* is a thing. Which question word asks about things? Then: helper + subject + verb-ing.", "*a magazine* – narsa. Narsa haqida qaysi soʻroq soʻzi bilan soʻraladi? Keyin: yordamchi + ega + feʼl-ing."],
          why: ["A thing → **What**. Then **is** + *Dilnoza* + *reading*: **What is Dilnoza reading?**", "Narsa → **What** (nima). Keyin **is** + *Dilnoza* + *reading*: **What is Dilnoza reading?**"],
          tr: "Dilnoza nima oʻqiyapti?",
        },
        {
          id: "pc-e6-q5",
          kind: "full",
          prompt: "Write a question about the **bold** part: Aziz is laughing **because the film is funny**.",
          accepted: ["Why is Aziz laughing?"],
          hint: ["*because…* gives a reason. Which question word asks for a reason?", "*because…* (chunki…) sababni bildiradi. Sababni qaysi soʻroq soʻzi bilan soʻraymiz?"],
          why: ["A reason → **Why**. Then **is** + *Aziz* + *laughing*: **Why is Aziz laughing?**", "Sabab → **Why** (nega). Keyin **is** + *Aziz* + *laughing*: **Why is Aziz laughing?**"],
          tr: "Aziz nega kulyapti?",
        },
      ],
    },

    /* Exercise 7 · Find the mistake · Right or wrong? */
    {
      id: "pc-e7",
      title: ["Find the mistake · Right or wrong?", "Xatoni toping · Toʻgʻrimi yoki notoʻgʻri?"],
      instr: [
        "Questions 1–3: tap the wrong word, then write the right one. Questions 4–6: is the sentence right or wrong?",
        "1–3-savollar: notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. 4–6-savollar: gap toʻgʻrimi yoki notoʻgʻri?",
      ],
      questions: [
        {
          id: "pc-e7-q1",
          kind: "mistake",
          prompt: "Dilnoza and Aziz is playing chess in the garden.",
          badIndex: 3,
          accepted: ["are"],
          hint: ["How many people are playing? Check the helper.", "Nechta odam oʻynayapti? Yordamchi soʻzni tekshiring."],
          why: ["*Dilnoza and Aziz* = two people = *they* → **are**, not *is*.", "*Dilnoza and Aziz* – ikki kishi, yaʼni *they* → *is* emas, **are**."],
          tr: "Dilnoza va Aziz bogʻda shaxmat oʻynashyapti.",
        },
        {
          id: "pc-e7-q2",
          kind: "mistake",
          prompt: "Does Malika doing her homework now?",
          badIndex: 0,
          accepted: ["Is"],
          hint: ["The verb has -ing. Which helpers work with -ing?", "Feʼlda -ing bor. -ing bilan qaysi yordamchilar ishlaydi?"],
          why: ["With -ing, the question starts with am / is / are, never *Does*. Malika = she → **Is**.", "-ing bilan savol am / is / are bilan boshlanadi, hech qachon *Does* bilan emas. Malika = she → **Is**."],
          tr: "Malika hozir uy vazifasini qilyaptimi?",
        },
        {
          id: "pc-e7-q3",
          kind: "mistake",
          prompt: "Shh! The baby is sleep in the next room.",
          badIndex: 4,
          accepted: ["sleeping"],
          hint: ["Two parts, always. One part is here. Where is the other one?", "Doim ikki qism. Bittasi bor. Ikkinchisi qani?"],
          why: ["After *is*, the verb needs **-ing**: *is* **sleeping**.", "*is* dan keyin feʼlga **-ing** kerak: *is* **sleeping**."],
          tr: "Jim! Chaqaloq qoʻshni xonada uxlayapti.",
        },
        {
          id: "pc-e7-q4",
          kind: "rightwrong",
          prompt: "I am knowing the answer to this question.",
          accepted: ["wrong"],
          hint: ["Is *know* an action or a state?", "*know* – ish-harakatmi yoki holatmi?"],
          why: ["**Wrong.** *know* is a state verb, so no -ing. Right: *I **know** the answer to this question.*", "**Notoʻgʻri.** *know* – holat feʼli, -ing olmaydi. Toʻgʻrisi: *I know the answer to this question.*"],
          tr: "Bu savolning javobini bilaman.",
        },
        {
          id: "pc-e7-q5",
          kind: "rightwrong",
          prompt: "Where you are going?",
          accepted: ["wrong"],
          hint: ["In a question, where does *are* stand: before or after the subject?", "Soʻroq gapda *are* qayerda turadi: egadan oldinmi yoki keyinmi?"],
          why: ["**Wrong.** In a question, *are* comes before the subject. Right: *Where **are you** going?*", "**Notoʻgʻri.** Soʻroq gapda *are* egadan oldin keladi. Toʻgʻrisi: *Where are you going?*"],
          tr: "Qayerga ketyapsan?",
        },
        {
          id: "pc-e7-q6",
          kind: "rightwrong",
          prompt: "Look! The bus is coming.",
          accepted: ["right"],
          hint: ["Check the three things: the helper for *the bus*, the -ing, and the spelling of *come* + -ing.", "Uch narsani tekshiring: *the bus* uchun yordamchi, -ing va *come* + -ing ning yozilishi."],
          why: ["**Right.** *the bus* = it → **is**, and *come* drops its -e: **coming**. *Look!* → now.", "**Toʻgʻri.** *the bus* = it → **is**, *come* ning -e harfi tushib qoladi: **coming**. *Look!* → hozir."],
          tr: "Qara! Avtobus kelyapti.",
        },
      ],
    },

    /* Exercise 8 · Put the words in order */
    {
      id: "pc-e8",
      title: ["Put the words in order", "Soʻzlarni tartib bilan joylashtiring"],
      instr: ["Put the words in the right order to make a sentence.", "Gap hosil qilish uchun soʻzlarni toʻgʻri tartibda joylashtiring."],
      questions: [
        {
          id: "pc-e8-q1",
          kind: "order",
          prompt: "Put the words in order.",
          words: ["a letter", "is", "writing", "Malika"],
          accepted: ["Malika is writing a letter."],
          hint: ["Start with the subject (who?). Then the helper, then the -ing verb.", "Egadan (kim?) boshlang. Keyin yordamchi, keyin -ing li feʼl."],
          why: ["Subject (**Malika**) + **is** + **writing** + the rest (**a letter**).", "Ega (**Malika**) + **is** + **writing** + qolgan qism (**a letter**)."],
          tr: "Malika xat yozyapti.",
        },
        {
          id: "pc-e8-q2",
          kind: "order",
          prompt: "Put the words in order.",
          words: ["watching", "not", "TV", "I", "am"],
          accepted: ["I am not watching TV.", "I'm not watching TV."],
          hint: ["Negative: subject + helper + ? + verb-ing. Where does *not* go?", "Inkor: ega + yordamchi + ? + feʼl-ing. *not* qayerga qoʻyiladi?"],
          why: ["Subject + **am** + **not** + verb-ing: **I am not watching TV.**", "Ega + **am** + **not** + feʼl-ing: **I am not watching TV.**"],
          tr: "Televizor koʻrmayapman.",
        },
        {
          id: "pc-e8-q3",
          kind: "order",
          prompt: "Put the words in order.",
          words: ["doing", "you", "what", "are", "?"],
          accepted: ["What are you doing?"],
          hint: ["The question word comes first. Then: helper + subject + verb-ing.", "Soʻroq soʻzi birinchi keladi. Keyin: yordamchi + ega + feʼl-ing."],
          why: ["Question word (**What**) + **are** + **you** + **doing**?", "Soʻroq soʻzi (**What**) + **are** + **you** + **doing**?"],
          tr: "Nima qilyapsan?",
        },
        {
          id: "pc-e8-q4",
          kind: "order",
          prompt: "Put the words in order.",
          words: ["playing", "your brother", "now", "is", "football", "?"],
          accepted: ["Is your brother playing football now?"],
          hint: ["It's a yes / no question. Which word goes first?", "Bu “ha / yoʻq” savoli. Qaysi soʻz birinchi keladi?"],
          why: ["**Is** + subject (*your brother*) + **playing** + the rest (*football now*)?", "**Is** + ega (*your brother*) + **playing** + qolgan qism (*football now*)?"],
          tr: "Akang hozir futbol oʻynayaptimi?",
        },
        {
          id: "pc-e8-q5",
          kind: "order",
          prompt: "Put the words in order.",
          words: ["better", "these days", "is", "my English", "getting"],
          accepted: ["My English is getting better these days.", "These days my English is getting better."],
          hint: ["Subject first, then helper + verb-ing. Time words can go at the end or at the start.", "Avval ega, keyin yordamchi + feʼl-ing. Vaqt soʻzlari gap oxirida yoki boshida kelishi mumkin."],
          why: ["Subject (*my English*) + **is getting** + *better* + time (*these days*). A changing situation → present continuous.", "Ega (*my English*) + **is getting** + *better* + vaqt (*these days*). Oʻzgarib borayotgan holat → Present Continuous."],
          tr: "Shu kunlarda ingliz tilim yaxshilanib boryapti.",
        },
      ],
    },

    /* Exercise 9 · Translate into English */
    {
      id: "pc-e9",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Translate the sentence into English.", "Gapni ingliz tiliga tarjima qiling."],
      questions: [
        {
          id: "pc-e9-q1",
          kind: "translate",
          prompt: "Hozir uy vazifamni qilyapman.",
          accepted: [
            "I'm doing my homework now.",
            "I am doing my homework now.",
            "Now I'm doing my homework.",
            "Now I am doing my homework.",
            "I'm doing my homework right now.",
            "I am doing my homework right now.",
          ],
          hint: ["*-yap-man* has two parts in English. Which helper goes with *I*?", "*-yap-man* inglizchada ikki qismdan iborat. *I* bilan qaysi yordamchi keladi?"],
          why: ["*qilyapman* = **I am doing** (*-man* = am, *-yap* = -ing). *Hozir* = **now**.", "*qilyapman* = **I am doing** (*-man* = am, *-yap* = -ing). *Hozir* = **now**."],
          tr: "I'm doing my homework now.",
        },
        {
          id: "pc-e9-q2",
          kind: "translate",
          prompt: "Malika televizor koʻrmayapti.",
          accepted: [
            "Malika isn't watching TV.",
            "Malika is not watching TV.",
            "Malika's not watching TV.",
            "Malika isn't watching television.",
            "Malika is not watching television.",
          ],
          hint: ["*-ma-* is inside the Uzbek verb. In English, the negative is a separate word. Where does it go?", "Oʻzbekchada *-ma-* feʼlning ichida. Inglizchada inkor – alohida soʻz. U qayerga qoʻyiladi?"],
          why: ["*koʻrmayapti* = **isn't watching** (is + not + watching). Not ~~doesn't watching~~.", "*koʻrmayapti* = **isn't watching** (is + not + watching). ~~doesn't watching~~ emas."],
          tr: "Malika isn't watching TV.",
        },
        {
          id: "pc-e9-q3",
          kind: "translate",
          prompt: "Nima qilyapsan?",
          accepted: ["What are you doing?"],
          hint: ["Question word first. Then the helper comes before the subject.", "Avval soʻroq soʻzi. Keyin yordamchi egadan oldin keladi."],
          why: ["*Nima* = **What**, *qilyapsan* = **are you doing**. In the question, *are* comes before *you*.", "*Nima* = **What**, *qilyapsan* = **are you doing**. Soʻroq gapda *are* *you* dan oldin keladi."],
          tr: "What are you doing?",
        },
        {
          id: "pc-e9-q4",
          kind: "translate",
          prompt: "Qara! Yomgʻir yogʻyapti.",
          accepted: ["Look! It's raining.", "Look! It is raining.", "Look, it's raining.", "Look, it is raining."],
          hint: ["Uzbek has no subject here, but English needs one for weather.", "Oʻzbekchada bu yerda ega yoʻq, lekin inglizchada ob-havo uchun ega kerak."],
          why: ["*Qara!* = **Look!** For weather, English uses **it**: **It's raining.** (Not ~~Is raining~~.)", "*Qara!* = **Look!** Ob-havo uchun inglizchada **it** ishlatiladi: **It's raining.** (~~Is raining~~ emas.)"],
          tr: "Look! It's raining.",
        },
        {
          id: "pc-e9-q5",
          kind: "translate",
          prompt: "Seni tushunyapman.",
          accepted: ["I understand you."],
          hint: ["Uzbek uses -yap here. But is *understand* an action or a state in English?", "Oʻzbekchada bu yerda -yap bor. Lekin inglizchada *understand* – ish-harakatmi yoki holatmi?"],
          why: ["*understand* is a state verb, so no -ing: **I understand you.** Not ~~I am understanding you~~.", "*understand* – holat feʼli, -ing olmaydi: **I understand you.** ~~I am understanding you~~ emas."],
          tr: "I understand you.",
        },
      ],
    },
  ],
};
