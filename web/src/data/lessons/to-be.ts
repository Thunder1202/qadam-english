import type { Lesson } from "../../lib/types";

/* B1 · Lesson 1 · To be: am / is / are / was / were (+ there is / there are)
   Students know NOTHING before this lesson. The questions use only *be*
   (present and past) and there is / there are. */

export const lesson: Lesson = {
  id: "to-be",
  n: 1,
  title: ["To be: am / is / are / was / were", "To be: am / is / are / was / were (boʻlmoq feʼli)"],
  summary: [
    "How to say who someone is, what they are like, where they are and how old they are, now and in the past, and how to say that something exists with there is / there are.",
    "Kim kim ekanini, qanday ekanini, qayerda ekanini va necha yoshda ekanini hozir va oʻtmishda qanday aytish, hamda there is / there are bilan biror narsa “bor” ekanini qanday aytishni oʻrganasiz.",
  ],

  glossary: {
    verb: "feʼl",
    be: "boʻlmoq",
    subject: "ega",
    pronoun: "olmosh",
    noun: "ot",
    adjective: "sifat",
    positive: "darak gap",
    negative: "inkor gap",
    question: "soʻroq gap",
    present: "hozirgi zamon",
    past: "oʻtgan zamon",
    form: "shakl",
    sentence: "gap",
    describe: "tasvirlamoq",
    singular: "birlik (bitta)",
    plural: "koʻplik (bir nechta)",
    contraction: "qisqa shakl (qisqartma)",
    apostrophe: "apostrof (') belgisi",
    "short answer": "qisqa javob",
    "question word": "soʻroq soʻzi",
    exist: "mavjud boʻlmoq, bor boʻlmoq",
    feeling: "his-tuygʻu",
    age: "yosh",
    weather: "ob-havo",
    job: "kasb",
    "signal word": "belgi soʻz",
    ending: "qoʻshimcha",
    "word order": "soʻz tartibi",
    "the rest": "gapning qolgan qismi",
  },

  sections: [
    /* ------------------------------------------------------------ 1 */
    {
      id: "what",
      title: ["1. What is it? (the big idea)", "1. Bu nima? (asosiy gʻoya)"],
      blocks: [
        {
          t: "words",
          items: [
            ["verb", "feʼl"],
            ["be", "boʻlmoq"],
            ["action", "ish-harakat"],
            ["describe", "tasvirlamoq"],
            ["present", "hozirgi zamon"],
            ["past", "oʻtgan zamon"],
            ["form", "shakl"],
            ["sentence", "gap"],
          ],
        },
        {
          t: "p",
          en: "**be** is the most important verb in English. It is not an action like *run* or *eat*. It is a **joining word**: it joins a person or a thing to information about them. With *be* we say **who** someone is, **what** they are like, **where** they are and **how old** they are.",
          uz: "**be** – ingliz tilidagi eng muhim feʼl. U *run* (yugurmoq) yoki *eat* (yemoq) kabi ish-harakatni bildirmaydi. U **bogʻlab turuvchi soʻz**: odam yoki narsani u haqidagi maʼlumot bilan bogʻlaydi. *be* yordamida kim **kim** ekanini, **qanday** ekanini, **qayerda** ekanini va **necha yoshda** ekanini aytamiz.",
        },
        {
          t: "p",
          en: "*be* has **five** forms that you will use every day. Three are for the **present** (now), and two are for the **past** (before now):",
          uz: "*be* ning har kuni ishlatiladigan **beshta** shakli bor. Uchtasi **hozirgi zamon** (present) uchun, ikkitasi **oʻtgan zamon** (past) uchun:",
        },
        {
          t: "table",
          caption: ["The five forms of be", "be feʼlining beshta shakli"],
          head: ["Subject · ega", "Present (now) · hozirgi zamon", "Past · oʻtgan zamon"],
          rows: [
            ["I", "**am**", "**was**"],
            ["he / she / it", "**is**", "**was**"],
            ["you / we / they", "**are**", "**were**"],
          ],
        },
        {
          t: "example",
          en: "I **am** a student.",
          uz: "Men oʻquvchiman.",
          why: [
            "This says **who** I am. The subject is *I*, and *I* always goes with **am**.",
            "Bu gap mening **kim** ekanimni aytadi. Ega – *I*, *I* esa doim **am** bilan keladi.",
          ],
        },
        {
          t: "example",
          en: "Malika **is** at school.",
          uz: "Malika maktabda.",
          why: [
            "This says **where** Malika is now. Malika = *she*, and *she* goes with **is**.",
            "Bu gap Malika hozir **qayerda** ekanini aytadi. Malika = *she*, *she* esa **is** bilan keladi.",
          ],
        },
        {
          t: "example",
          en: "The bag **is** heavy.",
          uz: "Sumka ogʻir.",
          why: [
            "This says **what** the bag is like. *The bag* = *it*, so we use **is**.",
            "Bu gap sumka **qanday** ekanini aytadi. *The bag* (sumka) = *it*, shuning uchun **is** ishlatamiz.",
          ],
        },
        {
          t: "example",
          en: "We **were** in Samarkand last summer.",
          uz: "Oʻtgan yozda Samarqandda edik.",
          why: [
            "*last summer* is in the past, so we need a past form. *We* goes with **were**. If it were *are*, the sentence would be about now.",
            "*last summer* (oʻtgan yoz) – oʻtmish, shuning uchun oʻtgan zamon shakli kerak. *We* **were** bilan keladi. Agar *are* boʻlganida, gap hozirgi vaqt haqida boʻlardi.",
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**The golden rule:** every English sentence needs a verb. If there is no action word, you need *be*. ~~She very kind.~~ is wrong, because there is no verb. ✅ *She **is** very kind.*",
          uz: "**Oltin qoida:** har bir inglizcha gapda feʼl boʻlishi shart. Agar ish-harakatni bildiruvchi soʻz boʻlmasa, *be* kerak. ~~She very kind.~~ xato, chunki gapda feʼl yoʻq. ✅ *She is very kind.* (U juda mehribon.)",
        },
      ],
    },

    /* ------------------------------------------------------------ 2 */
    {
      id: "built",
      title: ["2. How it's built: the formula, part by part", "2. Qanday tuziladi: formula, qismma-qism"],
      blocks: [
        {
          t: "words",
          items: [
            ["subject", "ega"],
            ["pronoun", "olmosh (I, you, he…)"],
            ["noun", "ot (book, mum, city…)"],
            ["adjective", "sifat (big, tired, kind…)"],
            ["place", "joy"],
            ["the rest", "gapning qolgan qismi"],
            ["singular", "birlik (bitta)"],
            ["plural", "koʻplik (bir nechta)"],
            ["depend on", "…ga bogʻliq boʻlmoq"],
          ],
        },
        {
          t: "formula",
          title: ["The formula (positive sentence)", "Formula (darak gap)"],
          rows: [
            {
              form: "+",
              formula: "Subject + am / is / are + the rest",
              example: "Aziz **is** my friend.",
              uz: "Ega + am / is / are + qolgan qism · Aziz mening doʻstim.",
            },
            {
              form: "+",
              formula: "Subject + was / were + the rest",
              example: "Aziz **was** at home yesterday.",
              uz: "Ega + was / were + qolgan qism · Aziz kecha uyda edi.",
            },
          ],
        },
        {
          t: "table",
          caption: ["The formula in real sentences", "Formula haqiqiy gaplarda"],
          head: ["Subject", "be", "The rest", "🇺🇿"],
          rows: [
            ["I", "**am**", "a student.", "Men oʻquvchiman."],
            ["My mum", "**is**", "a doctor.", "Oyim shifokor."],
            ["The children", "**are**", "in the garden.", "Bolalar bogʻda."],
            ["We", "**were**", "tired yesterday.", "Kecha charchagan edik."],
          ],
        },
        {
          t: "p",
          en: "**1. Subject** = *who* or *what* we are talking about. It can be a pronoun (**I, you, he, she, it, we, they**), a name (**Aziz, Tashkent**) or a noun (**my mum, the book, the children**). In English the subject **must** be there.",
          uz: "**1. Ega (subject)** – kim yoki nima haqida gapirayotganimiz. U olmosh (**I, you, he, she, it, we, they**), ism (**Aziz, Tashkent**) yoki ot (**my mum, the book, the children**) boʻlishi mumkin. Ingliz tilida ega **boʻlishi shart**.",
        },
        {
          t: "p",
          en: "**2. be** (am / is / are / was / were) = the joining word. **Which** form you use depends on two things: the **subject** (I? she? they?) and the **time** (now, or in the past?).",
          uz: "**2. be** (am / is / are / was / were) – bogʻlab turuvchi soʻz. Qaysi shakl ishlatilishi ikki narsaga bogʻliq: **egaga** (I mi? she mi? they mi?) va **vaqtga** (hozirmi yoki oʻtmishdami?).",
        },
        {
          t: "p",
          en: "**3. The rest** = the information about the subject. After *be* we usually have one of these:",
          uz: "**3. Gapning qolgan qismi** – ega haqidagi maʼlumot. *be* dan keyin odatda quyidagilardan biri keladi:",
        },
        {
          t: "table",
          caption: ["What comes after be?", "be dan keyin nima keladi?"],
          head: ["After be", "Example", "🇺🇿"],
          rows: [
            ["a noun: **who / what** · ot", "She is **a teacher**.", "U oʻqituvchi."],
            ["an adjective: **what like** · sifat", "The room is **small**.", "Xona kichkina."],
            ["a place: **where** · joy", "They are **at school**.", "Ular maktabda."],
            ["an age: **how old** · yosh", "I am **twelve**.", "Men oʻn ikki yoshdaman."],
            ["a feeling · his-tuygʻu", "We were **hungry**.", "Qornimiz och edi."],
          ],
        },
        {
          t: "table",
          caption: ["Which form? Look at the subject", "Qaysi shakl? Egaga qarang"],
          head: ["Subject", "Present", "Past", "When"],
          rows: [
            ["I", "**am**", "**was**", "only *I* · faqat *I*"],
            ["he / she / it · Aziz, my mum, the book", "**is**", "**was**", "one person or thing · bitta odam yoki narsa"],
            ["you / we / they · my friends, the books", "**are**", "**were**", "more than one, and always *you* · bir nechta, va doim *you*"],
          ],
        },
        {
          t: "p",
          en: "**The easy trick:** if the subject is a name or a noun, change it in your head to a pronoun. *My brother* → **he** → **is**. *Aziz and Malika* → **they** → **are**. *The book* → **it** → **is**. *My parents* → **they** → **are**.",
          uz: "**Oson usul:** agar ega ism yoki ot boʻlsa, uni xayolan olmoshga almashtiring. *My brother* (akam) → **he** → **is**. *Aziz and Malika* → **they** → **are**. *The book* (kitob) → **it** → **is**. *My parents* (ota-onam) → **they** → **are**.",
        },
        {
          t: "note",
          tone: "warn",
          en: "**you** is always **are / were**, even when you talk to **one** person: *You **are** my best friend.* (not ~~You is~~) · *You **were** late.* (not ~~You was~~)",
          uz: "**you** doim **are / were** bilan keladi, hatto **bitta** odamga gapirsangiz ham: *You are my best friend.* (Sen mening eng yaqin doʻstimsan.) ~~You is~~ yoki ~~You was~~ deyilmaydi.",
        },
        {
          t: "example",
          en: "My brother **is** fifteen.",
          uz: "Akam oʻn besh yoshda.",
          why: [
            "*My brother* = *he* → **is**. In English, age is said with *be*.",
            "*My brother* = *he* → **is**. Inglizchada yosh *be* bilan aytiladi.",
          ],
        },
        {
          t: "example",
          en: "Aziz and Malika **are** in the library.",
          uz: "Aziz va Malika kutubxonada.",
          why: [
            "Two people = *they* → **are**.",
            "Ikki kishi = *they* → **are**.",
          ],
        },
        {
          t: "example",
          en: "Javohir and I **are** classmates.",
          uz: "Javohir bilan men sinfdoshmiz.",
          why: [
            "*Javohir and I* = *we* → **are**. Don't look only at the word *I*: the subject is two people.",
            "*Javohir and I* = *we* → **are**. Faqat *I* soʻziga qaramang: ega – ikki kishi.",
          ],
        },
        {
          t: "example",
          en: "The book **was** very interesting.",
          uz: "Kitob juda qiziqarli edi.",
          why: [
            "*The book* = *it*. I finished it, so we talk about the past → **was**.",
            "*The book* = *it*. Kitobni oʻqib boʻldim, shuning uchun oʻtmish haqida gapiryapmiz → **was**.",
          ],
        },
      ],
    },

    /* ------------------------------------------------------------ 3 */
    {
      id: "forms",
      title: ["3. Positive → Negative → Question", "3. Darak → Inkor → Soʻroq"],
      blocks: [
        {
          t: "words",
          items: [
            ["positive", "darak gap"],
            ["negative", "inkor gap"],
            ["question", "soʻroq gap"],
            ["not", "emas (inkor soʻzi)"],
            ["front", "(gapning) boshi"],
            ["move", "koʻchirmoq, surmoq"],
            ["swap places", "oʻrin almashmoq"],
            ["question mark", "soʻroq belgisi (?)"],
            ["helper word", "yordamchi soʻz"],
          ],
        },
        {
          t: "p",
          en: "With *be*, negatives and questions are **easy**. You don't need any new helper words. For the negative, you **add not**. For a question, you **move be** to the front.",
          uz: "*be* bilan inkor va soʻroq gaplar **oson** tuziladi. Hech qanday yangi yordamchi soʻz kerak emas. Inkor gap uchun **not qoʻshasiz**. Soʻroq gap uchun esa *be* ni gap **boshiga koʻchirasiz**.",
        },
        {
          t: "formula",
          title: ["Present: am / is / are", "Hozirgi zamon: am / is / are"],
          rows: [
            {
              form: "+",
              formula: "Subject + am / is / are + the rest",
              example: "She **is** tired.",
              uz: "Ega + am / is / are + qolgan qism · U charchagan.",
            },
            {
              form: "-",
              formula: "Subject + am / is / are + **not** + the rest",
              example: "She **isn't** tired.",
              uz: "Ega + am / is / are + not + qolgan qism · U charchamagan.",
            },
            {
              form: "?",
              formula: "**Am / Is / Are** + subject + the rest?",
              example: "**Is** she tired?",
              uz: "Am / Is / Are + ega + qolgan qism? · U charchaganmi?",
            },
          ],
        },
        {
          t: "formula",
          title: ["Past: was / were", "Oʻtgan zamon: was / were"],
          rows: [
            {
              form: "+",
              formula: "Subject + was / were + the rest",
              example: "They **were** at home.",
              uz: "Ega + was / were + qolgan qism · Ular uyda edi.",
            },
            {
              form: "-",
              formula: "Subject + was / were + **not** + the rest",
              example: "They **weren't** at home.",
              uz: "Ega + was / were + not + qolgan qism · Ular uyda emas edi.",
            },
            {
              form: "?",
              formula: "**Was / Were** + subject + the rest?",
              example: "**Were** they at home?",
              uz: "Was / Were + ega + qolgan qism? · Ular uyda edimi?",
            },
          ],
        },
        {
          t: "table",
          caption: ["Present: all the forms", "Hozirgi zamon: barcha shakllar"],
          head: ["", "➕ Positive", "➖ Negative", "❓ Question"],
          rows: [
            ["I", "I **am** (I'm)", "I **am not** (I'm not)", "**Am** I…?"],
            ["he / she / it", "she **is** (she's)", "she **is not** (she isn't)", "**Is** she…?"],
            ["you / we / they", "they **are** (they're)", "they **are not** (they aren't)", "**Are** they…?"],
          ],
        },
        {
          t: "table",
          caption: ["Past: all the forms", "Oʻtgan zamon: barcha shakllar"],
          head: ["", "➕ Positive", "➖ Negative", "❓ Question"],
          rows: [
            ["I / he / she / it", "I **was**", "I **was not** (I wasn't)", "**Was** I…?"],
            ["you / we / they", "we **were**", "we **were not** (we weren't)", "**Were** we…?"],
          ],
        },

        /* Negative */
        {
          t: "steps",
          title: ["➖ Negative, step by step", "➖ Inkor gap: qadamma-qadam"],
          en: [
            "Take the positive sentence: *Aziz **is** at home.*",
            "Find the *be* word: **is**.",
            "Put **not** right **after** it: *Aziz is **not** at home.*",
            "You can make it short: is not → **isn't**. *Aziz **isn't** at home.*",
          ],
          uz: [
            "Darak gapni oling: *Aziz is at home.* (Aziz uyda.)",
            "*be* soʻzini toping: **is**.",
            "Uning darhol **orqasidan** **not** qoʻying: *Aziz is not at home.*",
            "Qisqartirish mumkin: is not → **isn't**. *Aziz isn't at home.* (Aziz uyda emas.)",
          ],
        },
        {
          t: "example",
          en: "I**'m not** hungry.",
          uz: "Qornim och emas.",
          why: [
            "*not* goes after *am*: I am not → **I'm not**. There is no word ~~amn't~~.",
            "*not* *am* dan keyin keladi: I am not → **I'm not**. ~~amn't~~ degan soʻz yoʻq.",
          ],
        },
        {
          t: "example",
          en: "My friends **aren't** at school today.",
          uz: "Doʻstlarim bugun maktabda yoʻq.",
          why: [
            "*My friends* = *they* → *are* → **aren't** (are not).",
            "*My friends* (doʻstlarim) = *they* → *are* → **aren't** (are not).",
          ],
        },
        {
          t: "example",
          en: "The test **wasn't** difficult.",
          uz: "Test qiyin emas edi.",
          why: [
            "The test is over, so it's the past: *was* → **wasn't** (was not).",
            "Test tugagan, demak oʻtgan zamon: *was* → **wasn't** (was not).",
          ],
        },

        /* Question */
        {
          t: "steps",
          title: ["❓ Question, step by step", "❓ Soʻroq gap: qadamma-qadam"],
          en: [
            "Take the positive sentence: *You **are** tired.*",
            "Find the *be* word: **are**.",
            "Move it to the **front**, before the subject: ***Are** you tired*",
            "Put a question mark at the end: ***Are** you tired?*",
          ],
          uz: [
            "Darak gapni oling: *You are tired.* (Sen charchagansan.)",
            "*be* soʻzini toping: **are**.",
            "Uni gap **boshiga**, egadan oldinga koʻchiring: *Are you tired*",
            "Oxiriga soʻroq belgisini qoʻying: *Are you tired?* (Charchadingmi?)",
          ],
        },
        {
          t: "example",
          en: "**Is** Malika your sister?",
          uz: "Malika singlingmi?",
          why: [
            "*Malika is…* → **Is Malika…?** *Is* and *Malika* just swap places.",
            "*Malika is…* → **Is Malika…?** *Is* va *Malika* shunchaki oʻrin almashadi.",
          ],
        },
        {
          t: "example",
          en: "**Are** they from Bukhara?",
          uz: "Ular Buxorodanmi?",
          why: [
            "*They are…* → **Are they…?** Nothing else changes.",
            "*They are…* → **Are they…?** Boshqa hech narsa oʻzgarmaydi.",
          ],
        },
        {
          t: "example",
          en: "**Were** you at the bazaar yesterday?",
          uz: "Kecha bozorda edingmi?",
          why: [
            "*yesterday* → past, and *you* → **were**. *Were* goes to the front.",
            "*yesterday* (kecha) → oʻtgan zamon, *you* → **were**. *Were* gap boshiga chiqadi.",
          ],
        },

        /* Difference */
        {
          t: "diff",
          en: [
            "In the **positive**, *be* stands **after** the subject: *She **is** tired.*",
            "In the **negative**, *be* stays in its place, and we add **not** after it: *She is **not** (isn't) tired.*",
            "In the **question**, *be* **moves to the front**, before the subject: ***Is** she tired?*",
            "So the difference is: in the negative, nothing moves, we only add *not*. In the question, nothing is added, *be* only moves.",
            "**Present or past?** Only *be* changes: am / is → **was**, are → **were**. The rest of the sentence stays the same.",
            "*be* never needs a helper word. It does everything by itself.",
          ],
          uz: [
            "**Darak gapda** *be* egadan **keyin** turadi: *She is tired.*",
            "**Inkor gapda** *be* oʻz joyida qoladi, undan keyin **not** qoʻshamiz: *She is not (isn't) tired.*",
            "**Soʻroq gapda** *be* gap **boshiga**, egadan oldinga chiqadi: *Is she tired?*",
            "Demak farq shunda: inkorda hech narsa joyidan qoʻzgʻalmaydi, faqat *not* qoʻshiladi. Soʻroqda hech narsa qoʻshilmaydi, faqat *be* joyini oʻzgartiradi.",
            "**Hozirgi zamonmi yoki oʻtgan zamon?** Faqat *be* oʻzgaradi: am / is → **was**, are → **were**. Gapning qolgan qismi oʻzgarmaydi.",
            "*be* ga hech qachon yordamchi soʻz kerak emas. U hamma ishni oʻzi bajaradi.",
          ],
        },
        {
          t: "table",
          caption: ["Present → past: what changes?", "Hozirgi → oʻtgan zamon: nima oʻzgaradi?"],
          head: ["", "Present (now)", "Past", "🇺🇿"],
          rows: [
            ["➕", "She **is** at school.", "She **was** at school.", "U maktabda. / U maktabda edi."],
            ["➖", "She **isn't** at school.", "She **wasn't** at school.", "U maktabda emas. / U maktabda emas edi."],
            ["❓", "**Is** she at school?", "**Was** she at school?", "U maktabdami? / U maktabda edimi?"],
          ],
        },
        {
          t: "p",
          en: "Look at the table: only **is** changes to **was**. Everything else stays where it was.",
          uz: "Jadvalga qarang: faqat **is** soʻzi **was** ga aylanadi. Qolgan hamma narsa oʻz joyida qoladi.",
        },
      ],
    },

    /* ------------------------------------------------------------ 4 */
    {
      id: "more",
      title: ["4. Short answers, wh- questions, there is / there are", "4. Qisqa javoblar, soʻroq soʻzli savollar, there is / there are"],
      blocks: [
        {
          t: "words",
          items: [
            ["short answer", "qisqa javob"],
            ["question word", "soʻroq soʻzi (where, what, who…)"],
            ["repeat", "takrorlamoq"],
            ["exist", "mavjud boʻlmoq, bor boʻlmoq"],
            ["how many", "nechta"],
            ["some", "bir nechta, biroz"],
            ["any", "hech qanday (inkor va soʻroqda)"],
            ["near", "yaqinida, yonida"],
          ],
        },

        /* Short answers */
        {
          t: "p",
          en: "**Short answers.** When someone asks a yes / no question with *be*, we often answer with **Yes** or **No** + a pronoun + *be*. We don't repeat the rest of the sentence.",
          uz: "**Qisqa javoblar.** Kimdir *be* bilan “ha / yoʻq” savolini bersa, koʻpincha **Yes** yoki **No** + olmosh + *be* bilan javob beramiz. Gapning qolgan qismini takrorlamaymiz.",
        },
        {
          t: "table",
          caption: ["Short answers", "Qisqa javoblar"],
          head: ["Question", "✅ Yes", "❌ No", "🇺🇿"],
          rows: [
            ["**Are** you tired?", "Yes, I **am**.", "No, I**'m not**.", "Charchadingmi? – Ha, charchadim. / Yoʻq, charchamadim."],
            ["**Is** Aziz at home?", "Yes, he **is**.", "No, he **isn't**.", "Aziz uydami? – Ha, uyda. / Yoʻq, uyda emas."],
            ["**Are** they your friends?", "Yes, they **are**.", "No, they **aren't**.", "Ular doʻstlaringmi? – Ha, doʻstlarim. / Yoʻq, doʻstlarim emas."],
            ["**Was** the test easy?", "Yes, it **was**.", "No, it **wasn't**.", "Test oson edimi? – Ha, oson edi. / Yoʻq, oson emas edi."],
            ["**Were** you at school?", "Yes, I **was**.", "No, I **wasn't**.", "Maktabda edingmi? – Ha, maktabda edim. / Yoʻq, maktabda emas edim."],
          ],
        },
        {
          t: "note",
          tone: "warn",
          en: "**A yes answer is never short.** ✅ *Yes, I **am**.* ✅ *Yes, she **is**.* But ~~Yes, I'm.~~ and ~~Yes, she's.~~ are wrong: a short form can't stand at the end of a sentence. A *No* answer can be short: *No, I'm not. No, she isn't.*",
          uz: "**“Ha” javobi hech qachon qisqartirilmaydi.** ✅ *Yes, I am.* ✅ *Yes, she is.* ~~Yes, I'm.~~ va ~~Yes, she's.~~ esa xato: qisqa shakl gap oxirida tura olmaydi. “Yoʻq” javobini qisqartirish mumkin: *No, I'm not. No, she isn't.*",
        },
        {
          t: "p",
          en: "**Watch the pronoun.** If the question is about *you*, the answer is about **I** (or **we**): *Are you ready?* → *Yes, **I am**.* If the question has a name, the answer uses a pronoun: *Is Malika here?* → *Yes, **she is**.*",
          uz: "**Olmoshga eʼtibor bering.** Savol *you* (sen / siz) haqida boʻlsa, javob **I** (yoki **we**) bilan boʻladi: *Are you ready?* → *Yes, I am.* Savolda ism boʻlsa, javobda olmosh ishlatiladi: *Is Malika here?* → *Yes, she is.*",
        },

        /* Wh- questions */
        {
          t: "formula",
          title: ["Wh- questions (Where…? What…? How old…?)", "Soʻroq soʻzli savollar (Qayerda…? Nima…? Necha yoshda…?)"],
          rows: [
            {
              form: "?",
              formula: "Question word + am / is / are / was / were + subject + the rest?",
              example: "**Where is** your bag?",
              uz: "Soʻroq soʻzi + be + ega + qolgan qism? · Sumkang qayerda?",
            },
          ],
        },
        {
          t: "table",
          caption: ["Question words with be", "be bilan soʻroq soʻzlari"],
          head: ["Question word", "be", "Subject", "The rest", "🇺🇿"],
          rows: [
            ["**Where**", "are", "you", "from?", "Qayerdansan?"],
            ["**What**", "is", "your name?", "", "Isming nima?"],
            ["**How old**", "is", "your sister?", "", "Singling necha yoshda?"],
            ["**Who**", "is", "your teacher?", "", "Oʻqituvching kim?"],
            ["**How**", "are", "you?", "", "Qalaysan? / Ahvoling qanday?"],
            ["**Why**", "were", "you", "late?", "Nega kechikding?"],
            ["**When**", "was", "the party?", "", "Bazm qachon edi?"],
            ["**What colour**", "is", "your bike?", "", "Velosipeding qanaqa rangda?"],
          ],
        },
        {
          t: "p",
          en: "**The question word comes first.** Then it's the same as a yes / no question: *be* + subject.",
          uz: "**Soʻroq soʻzi eng boshida keladi.** Keyin hammasi oddiy “ha / yoʻq” savolidagidek: *be* + ega.",
        },
        {
          t: "note",
          tone: "tip",
          en: "*Where are you **from**?* The little word **from** goes to the **end**. The answer: *I'm **from** Andijan.*",
          uz: "*Where are you from?* = Qayerdansan? Kichkina **from** soʻzi gap **oxiriga** tushadi. Javob: *I'm from Andijan.* (Andijondanman.)",
        },
        {
          t: "note",
          tone: "warn",
          en: "Don't keep the positive word order in a question: ~~Where you are from?~~ ~~What your name is?~~ *be* must come **before** the subject: *Where **are you** from? What **is your name**?*",
          uz: "Savolda darak gapdagi soʻz tartibini saqlab qolmang: ~~Where you are from?~~ ~~What your name is?~~ *be* egadan **oldin** kelishi shart: *Where are you from? What is your name?*",
        },

        /* There is / there are */
        {
          t: "p",
          en: "**there is / there are** tells us that something **exists**, or that something is **in a place**. In Uzbek we say **bor**: *Uyimiz yonida park **bor**.* In English: ***There is** a park near our house.*",
          uz: "**there is / there are** biror narsa **mavjudligini** yoki biror joyda **borligini** bildiradi. Oʻzbekchada bunga **bor** deymiz: *Uyimiz yonida park bor.* Inglizchada: *There is a park near our house.*",
        },
        {
          t: "formula",
          title: ["there is / there are (present)", "there is / there are (hozirgi zamon)"],
          rows: [
            {
              form: "+",
              formula: "There is + one thing + place",
              example: "**There is** a park near our house.",
              uz: "There is + bitta narsa + joy · Uyimiz yonida park bor.",
            },
            {
              form: "+",
              formula: "There are + many things + place",
              example: "**There are** two parks near our house.",
              uz: "There are + bir nechta narsa + joy · Uyimiz yonida ikkita park bor.",
            },
            {
              form: "-",
              formula: "There isn't a… / There aren't any…",
              example: "**There isn't** a park. **There aren't any** shops.",
              uz: "Park yoʻq. Hech qanday doʻkon yoʻq.",
            },
            {
              form: "?",
              formula: "Is there a…? / Are there any…?",
              example: "**Is there** a park? **Are there any** shops?",
              uz: "Park bormi? Doʻkonlar bormi?",
            },
          ],
        },
        {
          t: "table",
          caption: ["there was / there were (past)", "there was / there were (oʻtgan zamon)"],
          head: ["", "One thing", "Many things", "🇺🇿"],
          rows: [
            ["➕", "**There was** a cat here.", "**There were** a lot of people.", "Bu yerda mushuk bor edi. · Odam koʻp edi."],
            ["➖", "**There wasn't** a bus.", "**There weren't** any chairs.", "Avtobus yoʻq edi. · Stullar yoʻq edi."],
            ["❓", "**Was there** a test?", "**Were there** any problems?", "Test boʻldimi? · Muammolar boʻldimi?"],
          ],
        },
        {
          t: "steps",
          title: ["Building there is / there are, step by step", "there is / there are: qadamma-qadam"],
          en: [
            "Think: what exists? *a park* (one) or *two parks* (more than one)?",
            "One thing → **There is**. More than one → **There are**.",
            "Put the thing after it: *There is **a park***.",
            "Put the place at the **end**: *There is a park **near our house**.*",
          ],
          uz: [
            "Oʻylang: nima bor? *a park* (bitta) yoki *two parks* (bir nechta)?",
            "Bitta narsa → **There is**. Bir nechta → **There are**.",
            "Undan keyin oʻsha narsani qoʻying: *There is a park*.",
            "Joyni gap **oxiriga** qoʻying: *There is a park near our house.*",
          ],
        },
        {
          t: "example",
          en: "**There are** thirty students in my class.",
          uz: "Sinfimda oʻttizta oʻquvchi bor.",
          why: [
            "*thirty students* = more than one → **There are**. The place (*in my class*) goes at the end.",
            "*thirty students* (oʻttizta oʻquvchi) – bir nechta → **There are**. Joy (*in my class*) oxirida keladi.",
          ],
        },
        {
          t: "example",
          en: "**There isn't** a cinema in our village.",
          uz: "Qishlogʻimizda kinoteatr yoʻq.",
          why: [
            "Uzbek **yoʻq** here = **there isn't**. *a cinema* = one thing → *is* → *isn't*.",
            "Bu yerdagi **yoʻq** = **there isn't**. *a cinema* – bitta narsa → *is* → *isn't*.",
          ],
        },
        {
          t: "example",
          en: "**Is there** a bank near here?",
          uz: "Shu atrofda bank bormi?",
          why: [
            "A question: *is* and *there* swap places → **Is there…?**",
            "Soʻroq gap: *is* va *there* oʻrin almashadi → **Is there…?**",
          ],
        },
        {
          t: "example",
          en: "**There were** a lot of people at the wedding.",
          uz: "Toʻyda odam juda koʻp edi.",
          why: [
            "Past (the wedding is over) + many people → **There were**.",
            "Oʻtgan zamon (toʻy tugagan) + koʻp odam → **There were**.",
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "**some** and **any.** In the positive with *there are*, we often say **some**: *There are **some** apples.* In negatives and questions, **some** becomes **any**: *There aren't **any** apples. Are there **any** apples?*",
          uz: "**some** va **any.** *there are* bilan darak gapda koʻpincha **some** (bir nechta, biroz) deymiz: *There are some apples.* (Bir nechta olma bor.) Inkor va soʻroq gaplarda **some** oʻrniga **any** keladi: *There aren't any apples.* (Olma yoʻq.) *Are there any apples?* (Olma bormi?)",
        },
        {
          t: "p",
          en: "**How many?** To ask about the number, use **How many** + plural noun + **are there**: *How many students **are there** in your class?* – *There are twenty-five.*",
          uz: "**Nechta?** Sonini soʻrash uchun: **How many** + koʻplikdagi ot + **are there**: *How many students are there in your class?* (Sinfingizda nechta oʻquvchi bor?) – *There are twenty-five.* (Yigirma beshta.)",
        },
        {
          t: "note",
          tone: "warn",
          en: "**There is** or **It is**? Use **There is** to say that something exists (the first time you talk about it). Use **It is** for a thing we already know about. *There is a park near my house. **It is** very big.* Don't say ~~It is a park near my house~~ when you mean *bor*.",
          uz: "**There is** mi yoki **It is** mi? Biror narsa **borligini** (u haqida birinchi marta gapirganda) aytish uchun **There is** ishlatamiz. Allaqachon maʼlum boʻlgan narsa haqida gapirganda **It is** ishlatamiz. *There is a park near my house. It is very big.* (Uyim yonida park bor. U juda katta.) “bor” demoqchi boʻlsangiz, ~~It is a park near my house~~ demang.",
        },
      ],
    },

    /* ------------------------------------------------------------ 5 */
    {
      id: "exceptions",
      title: ["5. Exceptions and things to watch", "5. Istisnolar va eʼtibor berish kerak boʻlgan narsalar"],
      blocks: [
        {
          t: "words",
          items: [
            ["contraction", "qisqa shakl (qisqartma)"],
            ["full form", "toʻliq shakl"],
            ["apostrophe", "apostrof (') belgisi"],
            ["letter", "harf"],
            ["missing", "tushib qolgan"],
            ["age", "yosh"],
            ["weather", "ob-havo"],
            ["belong to", "…ga tegishli boʻlmoq"],
            ["group", "guruh"],
          ],
        },

        /* 5a contractions */
        {
          t: "p",
          en: "**5a. Short forms (contractions).** When we speak, and in friendly writing, we often join *be* to the word before it. An **apostrophe** (') shows where letters are missing: *I am* → *I**'**m* (the letter *a* is missing).",
          uz: "**5a. Qisqa shakllar.** Gapirganda va oddiy yozishmalarda *be* ni koʻpincha oldingi soʻzga qoʻshib aytamiz. **Apostrof** (') tushib qolgan harf oʻrnini koʻrsatadi: *I am* → *I'm* (*a* harfi tushib qolgan).",
        },
        {
          t: "table",
          caption: ["Short forms", "Qisqa shakllar"],
          head: ["Full form", "Short form", "Full form", "Short form"],
          rows: [
            ["I am", "**I'm**", "I am not", "**I'm not**"],
            ["you are", "**you're**", "you are not", "**you aren't** / **you're not**"],
            ["he is", "**he's**", "he is not", "**he isn't** / **he's not**"],
            ["she is", "**she's**", "she is not", "**she isn't** / **she's not**"],
            ["it is", "**it's**", "it is not", "**it isn't** / **it's not**"],
            ["we are", "**we're**", "we are not", "**we aren't** / **we're not**"],
            ["they are", "**they're**", "they are not", "**they aren't** / **they're not**"],
            ["there is", "**there's**", "there is not", "**there isn't**"],
            ["I was · they were", "(no short form)", "was not · were not", "**wasn't** · **weren't**"],
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "Full and short forms mean **the same**, and both are right. In tests and formal letters, the full form is safer. In this course, both are accepted.",
          uz: "Toʻliq va qisqa shakllarning maʼnosi **bir xil**, ikkalasi ham toʻgʻri. Testlar va rasmiy xatlarda toʻliq shakl ishonchliroq. Bu kursda ikkalasi ham qabul qilinadi.",
        },

        /* 5b amn't */
        {
          t: "note",
          tone: "rule",
          en: "**5b. I'm not, never \"amn't\".** There is **no** word ~~amn't~~ in English. For *I*, there is only one negative: **I'm not** (I am not). ~~I amn't tired.~~ ❌ → *I'm not tired.* ✅",
          uz: "**5b. I'm not, hech qachon “amn't” emas.** Ingliz tilida ~~amn't~~ degan soʻz **yoʻq**. *I* uchun inkorning faqat bitta yoʻli bor: **I'm not** (I am not). ~~I amn't tired.~~ ❌ → *I'm not tired.* ✅ (Men charchamadim.)",
        },

        /* 5c was/were */
        {
          t: "p",
          en: "**5c. was / were have no short positive form.** We always write them in full: *I **was** tired.* (not ~~I's tired~~). Only the negative can be short: **wasn't, weren't**.",
          uz: "**5c. was / were ning darak gapda qisqa shakli yoʻq.** Ularni doim toʻliq yozamiz: *I was tired.* (~~I's tired~~ emas). Faqat inkor shakli qisqaradi: **wasn't, weren't**.",
        },

        /* 5d there's */
        {
          t: "p",
          en: "**5d. there's.** *there is* → **there's** is very common: ***There's** a cat in the garden.* But *there are* has no short form in writing, so write **there are** in full.",
          uz: "**5d. there's.** *there is* → **there's** juda koʻp ishlatiladi: *There's a cat in the garden.* (Bogʻda mushuk bor.) Lekin *there are* yozuvda qisqartirilmaydi, shuning uchun **there are** deb toʻliq yozing.",
        },

        /* 5e it's / its */
        {
          t: "note",
          tone: "warn",
          en: "**5e. it's or its?** **it's** = *it is*: ***It's** cold.* **its** (no apostrophe) means *belonging to it*: *The cat is hungry. **Its** bowl is empty.* If you can say *it is*, write **it's**.",
          uz: "**5e. it's mi yoki its mi?** **it's** = *it is*: *It's cold.* (Sovuq.) **its** (apostrofsiz) – “uning” degani (narsa yoki hayvonga tegishli): *The cat is hungry. Its bowl is empty.* (Mushukning qorni och. Uning idishi boʻsh.) Agar oʻrniga *it is* deyish mumkin boʻlsa, **it's** yozing.",
        },

        /* 5f age */
        {
          t: "p",
          en: "**5f. Age is said with be.** In English, your age is something you **are**, not something you **have**: *I **am** thirteen.* or *I **am** thirteen **years old**.* If you say *years*, you must also say *old*.",
          uz: "**5f. Yosh be bilan aytiladi.** Ingliz tilida yoshni *have* (ega boʻlmoq) bilan emas, **be** bilan aytamiz: *I am thirteen.* yoki *I am thirteen years old.* (Men oʻn uch yoshdaman.) Agar *years* desangiz, *old* ham qoʻshilishi shart.",
        },
        {
          t: "table",
          caption: ["Age", "Yosh"],
          head: ["❌ Wrong", "✅ Right", "🇺🇿"],
          rows: [
            ["~~I have 13 years.~~", "I **am** 13.", "Men 13 yoshdaman."],
            ["~~I am 13 years.~~", "I **am** 13 **years old**.", "Men 13 yoshdaman."],
            ["~~How many years you have?~~", "**How old are** you?", "Necha yoshdasan?"],
          ],
        },

        /* 5g feelings */
        {
          t: "p",
          en: "**5g. Feelings and states with be.** Some things that Uzbek says in a different way are said with **be + adjective** in English:",
          uz: "**5g. be bilan aytiladigan his-tuygʻu va holatlar.** Oʻzbekchada boshqacha aytiladigan baʼzi narsalar inglizchada **be + sifat** bilan aytiladi:",
        },
        {
          t: "table",
          caption: ["Uzbek says it differently", "Oʻzbekchada boshqacha aytiladi"],
          head: ["🇺🇿 Uzbek", "✅ English", "❌ Not"],
          rows: [
            ["Qornim och.", "I **am** hungry.", "~~My stomach is hungry.~~"],
            ["Chanqadim.", "I **am** thirsty.", "~~I thirsty.~~"],
            ["Charchadim.", "I **am** tired.", "~~I tired.~~"],
            ["Kechikdim.", "I **am** late.", "~~I late.~~"],
            ["Sovqotyapman.", "I **am** cold.", "~~I have cold.~~"],
            ["Siz haqsiz.", "You **are** right.", "~~You have right.~~"],
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "*Charchadim* and *kechikdim* look like the past in Uzbek, but they tell us how you are **now**. So English uses the **present**: *I **am** tired. I **am** late.*",
          uz: "*Charchadim* va *kechikdim* oʻzbekchada oʻtgan zamonga oʻxshaydi, lekin ular sizning **hozirgi** holatingiz haqida. Shuning uchun inglizchada **hozirgi zamon** ishlatiladi: *I am tired. I am late.*",
        },

        /* 5h it is */
        {
          t: "p",
          en: "**5h. Weather, time and days need \"it\".** English needs the subject **it** here. Uzbek doesn't need any subject: *Sovuq.* = ***It is** cold.* · *Soat besh.* = ***It is** five o'clock.* · *Bugun dushanba.* = ***It is** Monday today.*",
          uz: "**5h. Ob-havo, vaqt va kunlar uchun “it” kerak.** Bunday gaplarda inglizchada **it** egasi kerak. Oʻzbekchada esa ega umuman kerak emas: *Sovuq.* = *It is cold.* · *Soat besh.* = *It is five o'clock.* · *Bugun dushanba.* = *It is Monday today.*",
        },

        /* 5i special nouns */
        {
          t: "table",
          caption: ["5i. Words to watch", "5i. Eʼtibor beradigan soʻzlar"],
          head: ["Subject", "be", "Example", "🇺🇿 Why"],
          rows: [
            ["people", "**are**", "People **are** kind here.", "*people* (odamlar) – -s yoʻq, lekin koʻplik."],
            ["children", "**are**", "The children **are** in the garden.", "*children* (bolalar) – -s yoʻq, lekin koʻplik."],
            ["my family", "**is**", "My family **is** big.", "*family* (oila) – bitta guruh, shuning uchun *is*."],
            ["Aziz and I", "**are**", "Aziz and I **are** friends.", "*Aziz and I* = *we*."],
            ["you (one person)", "**are**", "You **are** my best friend.", "*you* doim *are / were*."],
          ],
        },

        /* short list */
        {
          t: "table",
          caption: ["Exceptions: short list", "Istisnolar: qisqacha"],
          head: ["Rule", "Example", "🇺🇿"],
          rows: [
            ["No ~~amn't~~", "I**'m not** late.", "~~amn't~~ yoʻq, faqat *I'm not*."],
            ["A yes answer is never short", "Yes, I **am**.", "“Ha” javobi qisqartirilmaydi."],
            ["was / were have no short positive form", "I **was** there.", "*was / were* darak gapda qisqarmaydi."],
            ["Age with be, not have", "I **am** 13 (years old).", "Yosh *have* bilan emas, *be* bilan."],
            ["Weather and time need *it*", "**It is** cold.", "Ob-havo va vaqtda *it* kerak."],
            ["*you, people, children* → are", "People **are** kind.", "*you, people, children* → *are*."],
          ],
        },
      ],
    },

    /* ------------------------------------------------------------ 6 */
    {
      id: "use",
      title: ["6. When we use it", "6. Qachon ishlatiladi"],
      blocks: [
        {
          t: "words",
          items: [
            ["job", "kasb"],
            ["a / an", "bitta (kasb va narsadan oldin keladi)"],
            ["describe", "tasvirlamoq"],
            ["feeling", "his-tuygʻu"],
            ["nationality", "millat"],
            ["capital letter", "bosh harf"],
            ["weather", "ob-havo"],
            ["exist", "mavjud boʻlmoq, bor boʻlmoq"],
          ],
        },
        {
          t: "p",
          en: "**1. Who someone is: names and jobs.**",
          uz: "**1. Kim ekanini aytish: ism va kasb.**",
        },
        {
          t: "example",
          en: "My mum **is** a doctor.",
          uz: "Oyim shifokor.",
          why: [
            "We say what her job is. Notice **a**: in English, a job needs **a / an** before it: *a doctor, an engineer*.",
            "Uning kasbini aytyapmiz. **a** ga eʼtibor bering: inglizchada kasbdan oldin **a / an** kerak: *a doctor, an engineer*.",
          ],
        },
        {
          t: "p",
          en: "**2. What someone or something is like (describing).**",
          uz: "**2. Kimdir yoki nimadir qanday ekanini aytish (tasvirlash).**",
        },
        {
          t: "example",
          en: "Our classroom **is** big and bright.",
          uz: "Sinfxonamiz katta va yorugʻ.",
          why: [
            "*big* and *bright* describe the room. The adjective comes after *be*. *Our classroom* = *it* → **is**.",
            "*big* (katta) va *bright* (yorugʻ) xonani tasvirlaydi. Sifat *be* dan keyin keladi. *Our classroom* = *it* → **is**.",
          ],
        },
        {
          t: "p",
          en: "**3. Feelings and states.**",
          uz: "**3. His-tuygʻu va holatlar.**",
        },
        {
          t: "example",
          en: "Dilnoza **was** very happy at her birthday party.",
          uz: "Dilnoza tugʻilgan kun bazmida juda xursand edi.",
          why: [
            "We say how she felt. The party is over, so it's the past. Dilnoza = *she* → **was**.",
            "U oʻzini qanday his qilganini aytyapmiz. Bazm tugagan, demak oʻtgan zamon. Dilnoza = *she* → **was**.",
          ],
        },
        {
          t: "p",
          en: "**4. Where someone or something is.**",
          uz: "**4. Kimdir yoki nimadir qayerda ekanini aytish.**",
        },
        {
          t: "example",
          en: "The keys **are** on the table.",
          uz: "Kalitlar stol ustida.",
          why: [
            "We say **where** the keys are. *The keys* = *they* → **are**.",
            "Kalitlar **qayerda** ekanini aytyapmiz. *The keys* (kalitlar) = *they* → **are**.",
          ],
        },
        {
          t: "p",
          en: "**5. Age.**",
          uz: "**5. Yosh.**",
        },
        {
          t: "example",
          en: "My grandfather **is** seventy.",
          uz: "Bobom yetmish yoshda.",
          why: [
            "Age uses *be*, not *have*. *My grandfather* = *he* → **is**.",
            "Yosh *have* bilan emas, *be* bilan aytiladi. *My grandfather* (bobom) = *he* → **is**.",
          ],
        },
        {
          t: "p",
          en: "**6. Where someone is from, and nationality.**",
          uz: "**6. Kim qayerdan ekani va millati.**",
        },
        {
          t: "example",
          en: "We **are** from Fergana. We **are** Uzbek.",
          uz: "Biz Fargʻonadanmiz. Biz oʻzbekmiz.",
          why: [
            "*from* + a place = where you come from. *Uzbek* is a nationality, and in English it always starts with a **capital letter**.",
            "*from* + joy = qayerdan ekaningiz. *Uzbek* – millat, inglizchada u doim **bosh harf** bilan yoziladi.",
          ],
        },
        {
          t: "p",
          en: "**7. Weather, time and days.**",
          uz: "**7. Ob-havo, vaqt va kunlar.**",
        },
        {
          t: "example",
          en: "It **was** very hot yesterday.",
          uz: "Kecha juda issiq edi.",
          why: [
            "Weather needs the subject *it*. *yesterday* → past → **was**.",
            "Ob-havo haqida gapirganda *it* egasi kerak. *yesterday* → oʻtgan zamon → **was**.",
          ],
        },
        {
          t: "p",
          en: "**8. Something exists (bor): there is / there are.**",
          uz: "**8. Biror narsa bor (mavjud): there is / there are.**",
        },
        {
          t: "example",
          en: "**There is** a new shop on our street.",
          uz: "Koʻchamizda yangi doʻkon bor.",
          why: [
            "We say that the shop exists. One shop → **There is**. The place (*on our street*) is at the end.",
            "Doʻkon borligini aytyapmiz. Bitta doʻkon → **There is**. Joy (*on our street*) oxirida.",
          ],
        },
        {
          t: "table",
          caption: ["Now or before? Compare", "Hozirmi yoki avvalmi? Solishtiring"],
          head: ["Present (now)", "Past", "🇺🇿"],
          rows: [
            ["I **am** at school now.", "I **was** at school yesterday.", "Hozir maktabdaman. / Kecha maktabda edim."],
            ["They **are** tired today.", "They **were** tired last night.", "Ular bugun charchagan. / Ular kecha kechqurun charchagan edi."],
            ["**There is** a cat in the garden.", "**There was** a cat in the garden this morning.", "Bogʻda mushuk bor. / Bugun ertalab bogʻda mushuk bor edi."],
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "The time word decides: *now, today* → **am / is / are**. *yesterday, last night* → **was / were**.",
          uz: "Vaqt soʻzi hal qiladi: *now, today* (hozir, bugun) → **am / is / are**. *yesterday, last night* (kecha, kecha kechqurun) → **was / were**.",
        },
      ],
    },

    /* ------------------------------------------------------------ 7 */
    {
      id: "signals",
      title: ["7. Signal words", "7. Belgi soʻzlar"],
      blocks: [
        {
          t: "words",
          items: [
            ["signal word", "belgi soʻz"],
            ["at the moment", "ayni paytda, hozir"],
            ["these days", "shu kunlarda"],
            ["ago", "… oldin"],
            ["last", "oʻtgan"],
            ["over", "tugagan, oʻtib ketgan"],
          ],
        },
        {
          t: "p",
          en: "*be* has no special signal words of its own, but **time words** tell you if it's **present** or **past**: am / is / are, or was / were.",
          uz: "*be* ning oʻziga xos belgi soʻzlari yoʻq, lekin **vaqt soʻzlari** gap **hozirgi** yoki **oʻtgan** zamonda ekanini koʻrsatadi: am / is / are yoki was / were.",
        },
        {
          t: "table",
          caption: ["Time words", "Vaqt soʻzlari"],
          head: ["Signal word", "Form", "Example", "🇺🇿"],
          rows: [
            ["**now**, **right now**", "am / is / are", "I **am** at home **now**.", "hozir, aynan hozir"],
            ["**today**", "am / is / are", "It **is** sunny **today**.", "bugun"],
            ["**at the moment**", "am / is / are", "Dad **is** at work **at the moment**.", "ayni paytda"],
            ["**this week**, **these days**", "am / is / are", "We **are** on holiday **this week**.", "shu hafta, shu kunlarda"],
            ["**yesterday**", "was / were", "I **was** ill **yesterday**.", "kecha"],
            ["**last** night / week / year", "was / were", "They **were** in Tashkent **last week**.", "kecha kechqurun / oʻtgan hafta / oʻtgan yil"],
            ["… **ago**", "was / were", "It **was** my birthday **two days ago**.", "… oldin: ikki kun oldin"],
            ["**in** 2020", "was / were", "We **were** in Khiva **in 2020**.", "2020-yilda"],
            ["**when I was** …", "was / were", "**When I was** six, my hair **was** very long.", "…ligimda: olti yoshligimda"],
            ["**this morning** (when it is over)", "was / were", "I **was** late **this morning**.", "bugun ertalab (ertalab oʻtib ketgan boʻlsa)"],
          ],
        },
        {
          t: "note",
          tone: "warn",
          en: "**last** has no *the* and no *in*: **last week**, not ~~in last week~~. **ago** comes **after** the time: **two days ago**, not ~~before two days~~. And **last night**, not ~~yesterday night~~.",
          uz: "**last** dan oldin *the* ham, *in* ham qoʻyilmaydi: **last week**, ~~in last week~~ emas. **ago** vaqtdan **keyin** keladi: **two days ago** (ikki kun oldin), ~~before two days~~ emas. “Kecha kechasi” = **last night**, ~~yesterday night~~ emas.",
        },
      ],
    },

    /* ------------------------------------------------------------ 8 */
    {
      id: "uzbek",
      title: ["8. English vs Uzbek", "8. Ingliz tili va oʻzbek tili"],
      blocks: [
        {
          t: "words",
          items: [
            ["ending", "qoʻshimcha"],
            ["separate word", "alohida soʻz"],
            ["person", "shaxs"],
            ["word order", "soʻz tartibi"],
            ["drop", "tushirib qoldirmoq"],
            ["own", "egalik qilmoq, …i bor boʻlmoq"],
          ],
        },

        /* 8a */
        {
          t: "p",
          en: "**8a. Uzbek uses an ending. English uses a separate word.**",
          uz: "**8a. Oʻzbekcha qoʻshimcha ishlatadi. Inglizcha alohida soʻz ishlatadi.**",
        },
        {
          t: "table",
          caption: ["One idea, two languages", "Bitta fikr, ikki til"],
          head: ["Person", "Uzbek", "English"],
          rows: [
            ["men", "oʻquvchi**man**", "I **am** a student"],
            ["sen", "oʻquvchi**san**", "you **are** a student"],
            ["u", "oʻquvchi (oʻquvchi**dir**)", "he / she **is** a student"],
            ["biz", "oʻquvchi**miz**", "we **are** students"],
            ["siz", "oʻquvchi**siz**", "you **are** a student / students"],
            ["ular", "oʻquvchi(**lar**)", "they **are** students"],
          ],
        },
        {
          t: "p",
          en: "In Uzbek, *be* is hidden in an **ending**: **-man, -san, -miz, -siz**. In English, it is a **separate word**: **am, is, are**. And for *u* (he / she), Uzbek often has **no ending at all**: *U oʻquvchi.* That's why many students forget *is*: ~~He a student.~~ English **always** needs the word.",
          uz: "Oʻzbekchada *be* **qoʻshimcha** ichiga yashiringan: **-man, -san, -miz, -siz**. Inglizchada esa u **alohida soʻz**: **am, is, are**. *u* (he / she) uchun oʻzbekchada koʻpincha **hech qanday qoʻshimcha yoʻq**: *U oʻquvchi.* Shuning uchun koʻp oʻquvchilar *is* ni unutib qoʻyadi: ~~He a student.~~ Inglizchada bu soʻz **doim** kerak.",
        },
        {
          t: "note",
          tone: "warn",
          en: "**The subject can't be dropped in English.** In Uzbek, *Oʻquvchiman.* is a full sentence: the ending **-man** means “I”. In English, ~~Am a student.~~ is wrong. You need ***I am** a student.*",
          uz: "**Inglizchada egani tushirib qoldirib boʻlmaydi.** Oʻzbekchada *Oʻquvchiman.* – toʻliq gap, chunki **-man** qoʻshimchasi “men” degani. Inglizchada ~~Am a student.~~ xato. *I am a student.* deyish kerak.",
        },

        /* 8b */
        {
          t: "p",
          en: "**8b. emas = not.** Uzbek **emas** works like **not**. In English, *not* always goes right **after** *be*.",
          uz: "**8b. emas = not.** Oʻzbekchadagi **emas** inglizchadagi **not** ga oʻxshaydi. Inglizchada *not* doim *be* dan darhol **keyin** keladi.",
        },
        {
          t: "table",
          head: ["Uzbek", "English"],
          rows: [
            ["Men oʻquvchi **emas**man.", "I **am not** a student."],
            ["U uyda **emas**.", "He **isn't** at home."],
            ["Ular uyda **emas edi**.", "They **weren't** at home."],
          ],
        },

        /* 8c */
        {
          t: "p",
          en: "**8c. -mi = move be to the front.** In Uzbek, we add **-mi** and the word order stays the same. English has no *-mi*. Instead, we **move *be* to the front**, before the subject.",
          uz: "**8c. -mi = be ni boshga koʻchirish.** Oʻzbekchada **-mi** qoʻshamiz, soʻz tartibi oʻzgarmaydi. Inglizchada *-mi* yoʻq. Uning oʻrniga *be* ni gap **boshiga**, egadan oldinga koʻchiramiz.",
        },
        {
          t: "table",
          head: ["Uzbek", "English"],
          rows: [
            ["Charchading**mi**?", "**Are** you tired?"],
            ["U uyda**mi**?", "**Is** he at home?"],
            ["Qayerda**san**?", "**Where are** you?"],
            ["Maktabda **edingmi**?", "**Were** you at school?"],
          ],
        },

        /* 8d */
        {
          t: "p",
          en: "**8d. edi = was / were.** Uzbek **edi** after a noun, an adjective or a place = **was / were**.",
          uz: "**8d. edi = was / were.** Ot, sifat yoki joydan keyin kelgan **edi** = **was / were**.",
        },
        {
          t: "table",
          head: ["Uzbek", "English"],
          rows: [
            ["Uyda **edim**.", "I **was** at home."],
            ["Ular charchagan **edi**.", "They **were** tired."],
            ["Kecha sovuq **edi**.", "It **was** cold yesterday."],
          ],
        },

        /* 8e */
        {
          t: "p",
          en: "**8e. bor / yoʻq.** **bor** (exists) = **there is / there are**. In English the place usually goes at the **end** (in Uzbek it's at the start). But be careful: when a **person** is not somewhere, **yoʻq** = **isn't / aren't**: *Aziz maktabda yoʻq* = *Aziz **isn't** at school* (not ~~There isn't Aziz at school~~).",
          uz: "**8e. bor / yoʻq.** **bor** (mavjud) = **there is / there are**. Inglizchada joy odatda gapning **oxirida** turadi (oʻzbekchada esa boshida). Lekin ehtiyot boʻling: biror **odam** biror joyda **yoʻq** boʻlsa, **yoʻq** = **isn't / aren't**: *Aziz maktabda yoʻq* = *Aziz isn't at school* (~~There isn't Aziz at school~~ emas).",
        },
        {
          t: "table",
          head: ["Uzbek", "English"],
          rows: [
            ["Uyimiz yonida park **bor**.", "**There is** a park near our house."],
            ["Sinfda oʻttizta oʻquvchi **bor**.", "**There are** thirty students in the class."],
            ["Shahrimizda metro **yoʻq**.", "**There isn't** a metro in our city."],
            ["Aziz maktabda **yoʻq**.", "Aziz **isn't** at school."],
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "One more *bor*: when *bor* means **owning** (*Mening akam bor. Velosipedim bor.*), English uses **have**, not *there is*: *I **have** a brother.* You will learn *have* in lesson 2.",
          uz: "Yana bitta *bor*: agar *bor* **egalikni** bildirsa (*Mening akam bor. Velosipedim bor.*), inglizchada *there is* emas, **have** ishlatiladi: *I have a brother.* *have* ni 2-darsda oʻrganasiz.",
        },

        /* 8f */
        {
          t: "table",
          caption: ["8f. Mistakes this causes", "8f. Bu qanday xatolarga olib keladi"],
          head: ["Uzbek habit", "❌ Mistake", "✅ Right"],
          rows: [
            ["*U oʻquvchi* has no ending", "~~He a student.~~ ~~She very kind.~~", "He **is** a student. She **is** very kind."],
            ["The ending shows the person", "~~Am tired.~~", "**I am** tired."],
            ["Questions use -mi, the order stays", "~~You are tired?~~ ~~Where you are from?~~", "**Are you** tired? **Where are you** from?"],
            ["“12 yoshim bor”, “12 yoshdaman”", "~~I have 12 years.~~", "I **am** 12 (years old)."],
            ["*bor* comes at the end", "~~Is a park near here.~~", "**There is** a park near here."],
            ["*Charchadim, kechikdim* look like the past", "~~I was late.~~ (when you mean now)", "I **am** tired. I **am** late."],
            ["*Sovuq.* has no subject", "~~Is cold.~~", "**It is** cold."],
            ["*Men roziman* has the ending -man", "~~I am agree.~~", "I agree."],
          ],
        },
        {
          t: "p",
          en: "All these mistakes come from one thing: Uzbek puts *be* inside the word, but English needs it as a **separate word**, in the **right place**.",
          uz: "Bu xatolarning hammasi bitta sababdan: oʻzbekcha *be* ni soʻzning ichiga joylaydi, inglizcha esa uni **alohida soʻz** sifatida, **toʻgʻri joyda** talab qiladi. *U oʻquvchi* gapida qoʻshimcha yoʻqligi uchun *is* unutiladi. Shaxsni qoʻshimcha koʻrsatgani uchun ega tushib qoladi. Savolni -mi bilan yasaganimiz uchun soʻz tartibi oʻzgartirilmaydi. “Men roziman” dagi -man tufayli ~~I am agree~~ deb yoziladi, holbuki *agree* (rozi boʻlmoq) – oʻzi feʼl.",
        },
      ],
    },

    /* ------------------------------------------------------------ 9 */
    {
      id: "mistakes",
      title: ["9. Common mistakes, and why they're wrong", "9. Koʻp uchraydigan xatolar va ular nega xato"],
      blocks: [
        {
          t: "mistake",
          wrong: "She very kind.",
          right: "She **is** very kind.",
          why: [
            "Every sentence needs a verb. There is no action here, so we need *be*: **is**.",
            "Har bir gapda feʼl boʻlishi shart. Bu yerda ish-harakat yoʻq, shuning uchun *be* kerak: **is**.",
          ],
        },
        {
          t: "mistake",
          wrong: "I have 12 years.",
          right: "I **am** 12. / I **am** 12 **years old**.",
          why: [
            "Age is said with *be*, not *have*. If you say *years*, add *old*.",
            "Yosh *have* bilan emas, *be* bilan aytiladi. *years* desangiz, *old* ni ham qoʻshing.",
          ],
        },
        {
          t: "mistake",
          wrong: "They was at school.",
          right: "They **were** at school.",
          why: [
            "*they / you / we* → **were**. *was* is only for I / he / she / it.",
            "*they / you / we* → **were**. *was* faqat I / he / she / it uchun.",
          ],
        },
        {
          t: "mistake",
          wrong: "You is my best friend.",
          right: "You **are** my best friend.",
          why: [
            "*you* is always **are**, even for one person.",
            "*you* doim **are** bilan keladi, hatto bitta odam boʻlsa ham.",
          ],
        },
        {
          t: "mistake",
          wrong: "I amn't hungry.",
          right: "I**'m not** hungry.",
          why: [
            "There is no ~~amn't~~. Say **I'm not** (I am not).",
            "~~amn't~~ degan soʻz yoʻq. **I'm not** (I am not) deng.",
          ],
        },
        {
          t: "mistake",
          wrong: "Is a park near my house.",
          right: "**There is** a park near my house.",
          why: [
            "To say that something exists (*bor*), start with **There is / There are**.",
            "Biror narsa borligini (*bor*) aytish uchun gapni **There is / There are** bilan boshlang.",
          ],
        },
        {
          t: "mistake",
          wrong: "There is two books on the desk.",
          right: "There **are** two books on the desk.",
          why: [
            "*two books* = more than one → **There are**.",
            "*two books* (ikkita kitob) – bir nechta → **There are**.",
          ],
        },
        {
          t: "mistake",
          wrong: "Where you are from?",
          right: "Where **are you** from?",
          why: [
            "In a question, *be* comes **before** the subject.",
            "Soʻroq gapda *be* egadan **oldin** keladi.",
          ],
        },
        {
          t: "mistake",
          wrong: "“Are you ready?” “Yes, I'm.”",
          right: "“Are you ready?” “Yes, I **am**.”",
          why: [
            "A yes short answer is never short: **Yes, I am.**",
            "“Ha” qisqa javobi qisqartirilmaydi: **Yes, I am.**",
          ],
        },
        {
          t: "mistake",
          wrong: "I am tired yesterday.",
          right: "I **was** tired yesterday.",
          why: [
            "*yesterday* is in the past, so *am* → **was**.",
            "*yesterday* (kecha) – oʻtmish, shuning uchun *am* → **was**.",
          ],
        },
        {
          t: "mistake",
          wrong: "He is teacher.",
          right: "He is **a** teacher.",
          why: [
            "A job needs **a / an** before it: *a teacher, an engineer*. Uzbek has no word like *a*, so it's easy to forget.",
            "Kasbdan oldin **a / an** kerak: *a teacher, an engineer*. Oʻzbekchada *a* ga oʻxshash soʻz yoʻq, shuning uchun uni unutish oson.",
          ],
        },
        {
          t: "mistake",
          wrong: "Is cold today.",
          right: "**It is** cold today.",
          why: [
            "Weather needs the subject **it**. In English the subject must be there.",
            "Ob-havo haqidagi gapda **it** egasi kerak. Inglizchada ega boʻlishi shart.",
          ],
        },
        {
          t: "mistake",
          wrong: "I am agree.",
          right: "I agree.",
          why: [
            "*agree* is already a verb (an action word), so don't put *am / is / are* before it. It comes from Uzbek *roziman*. (You'll learn verbs like this in lesson 2.)",
            "*agree* (rozi boʻlmoq) – oʻzi feʼl, shuning uchun undan oldin *am / is / are* qoʻyilmaydi. Bu xato oʻzbekcha *roziman* dan keladi. (Bunday feʼllarni 2-darsda oʻrganasiz.)",
          ],
        },
      ],
    },

    /* ------------------------------------------------------------ 10 */
    {
      id: "summary",
      title: ["10. Summary: cheat sheet", "10. Xulosa: qisqacha eslatma"],
      blocks: [
        {
          t: "table",
          caption: ["Cheat sheet", "Qisqacha eslatma"],
          head: ["", "Present", "Past", "there is / are"],
          rows: [
            ["➕", "I **am** · he/she/it **is** · you/we/they **are**", "I/he/she/it **was** · you/we/they **were**", "**There is** a… · **There are** some…"],
            ["➖", "I**'m not** · he **isn't** · they **aren't**", "I **wasn't** · they **weren't**", "**There isn't** a… · **There aren't** any…"],
            ["❓", "**Am** I…? · **Is** he…? · **Are** they…?", "**Was** she…? · **Were** you…?", "**Is there** a…? · **Are there** any…?"],
            ["Short answer", "Yes, I **am**. / No, he **isn't**.", "Yes, it **was**. / No, they **weren't**.", "Yes, there **is**. / No, there **aren't**."],
            ["Wh-", "**Where are** you from?", "**Where were** you yesterday?", "**How many** … **are there**?"],
          ],
        },
        {
          t: "steps",
          title: ["6 golden rules", "6 ta oltin qoida"],
          en: [
            "Every sentence needs a verb. No action → *be*: *She **is** kind.*",
            "I → am / was · he, she, it → is / was · you, we, they → are / were.",
            "Negative: **not** after *be*. Question: *be* **before** the subject.",
            "No ~~amn't~~ → *I'm not*. A yes answer is never short → *Yes, I am.*",
            "Age: *I **am** 13*, not ~~I have 13 years~~.",
            "Something exists (*bor*) → **There is** (one) / **There are** (many), and the place goes at the end.",
          ],
          uz: [
            "Har bir gapda feʼl boʻlishi shart. Ish-harakat yoʻq → *be*: *She is kind.*",
            "I → am / was · he, she, it → is / was · you, we, they → are / were.",
            "Inkor: *be* dan keyin **not**. Soʻroq: *be* egadan **oldin**.",
            "~~amn't~~ yoʻq → *I'm not*. “Ha” javobi qisqartirilmaydi → *Yes, I am.*",
            "Yosh: *I am 13*, ~~I have 13 years~~ emas.",
            "Biror narsa bor → **There is** (bitta) / **There are** (bir nechta), joy esa oxirida.",
          ],
        },
        {
          t: "p",
          en: "**Signal words:** now · today · at the moment → am / is / are · yesterday · last … · … ago · in 2020 · when I was … → was / were",
          uz: "**Belgi soʻzlar:** hozir · bugun · ayni paytda → am / is / are · kecha · oʻtgan … · … oldin · 2020-yilda · …ligimda → was / were",
        },
      ],
    },
  ],

  /* ================================================================ PRACTICE */
  exercises: [
    /* ---------------------------------------------------------- E1 */
    {
      id: "tb-e1",
      title: ["Exercise 1 · am, is or are", "1-mashq · am, is yoki are"],
      instr: ["Write am, is or are.", "am, is yoki are ni yozing."],
      questions: [
        {
          id: "tb-e1-q1",
          kind: "type",
          prompt: "I ___ from Uzbekistan.",
          accepted: ["am"],
          hint: [
            "Look at the subject: *I*. Which form of *be* goes only with *I*?",
            "Egaga qarang: *I*. *be* ning qaysi shakli faqat *I* bilan keladi?",
          ],
          why: [
            "*I* → **am**. *am* is only for *I*.",
            "*I* → **am**. *am* faqat *I* uchun.",
          ],
          tr: "Men Oʻzbekistondanman.",
        },
        {
          id: "tb-e1-q2",
          kind: "type",
          prompt: "My sister ___ eleven years old.",
          accepted: ["is"],
          hint: [
            "Change *my sister* to a pronoun in your head: he, she or they?",
            "*my sister* (singlim) ni xayolan olmoshga almashtiring: he, she yoki they?",
          ],
          why: [
            "*My sister* = *she*, and *she* → **is**. Age is said with *be*.",
            "*My sister* = *she*, *she* esa → **is**. Yosh *be* bilan aytiladi.",
          ],
          tr: "Singlim oʻn bir yoshda.",
        },
        {
          id: "tb-e1-q3",
          kind: "type",
          prompt: "Aziz and Javohir ___ in the same class.",
          accepted: ["are"],
          hint: [
            "Count the people in the subject. Which pronoun is that?",
            "Egadagi odamlarni sanang. Bu qaysi olmosh boʻladi?",
          ],
          why: [
            "*Aziz and Javohir* = two people = *they* → **are**.",
            "*Aziz and Javohir* – ikki kishi = *they* → **are**.",
          ],
          tr: "Aziz va Javohir bir sinfda.",
        },
        {
          id: "tb-e1-q4",
          kind: "type",
          prompt: "You ___ a very good friend.",
          accepted: ["are"],
          hint: [
            "Here *you* is one person. Does *you* change its form for one person?",
            "Bu yerda *you* – bitta odam. *you* bitta odam uchun oʻz shaklini oʻzgartiradimi?",
          ],
          why: [
            "*you* → always **are**, even for one person (not ~~you is~~).",
            "*you* → doim **are**, hatto bitta odam boʻlsa ham (~~you is~~ emas).",
          ],
          tr: "Sen juda yaxshi doʻstsan.",
        },
        {
          id: "tb-e1-q5",
          kind: "type",
          prompt: "The keys ___ on the table.",
          accepted: ["are"],
          hint: [
            "*keys* ends in *-s*. Is it one key or more than one?",
            "*keys* soʻzi *-s* bilan tugaydi. Bu bitta kalitmi yoki bir nechtami?",
          ],
          why: [
            "*The keys* = more than one = *they* → **are**.",
            "*The keys* (kalitlar) – bir nechta = *they* → **are**.",
          ],
          tr: "Kalitlar stol ustida.",
        },
      ],
    },

    /* ---------------------------------------------------------- E2 */
    {
      id: "tb-e2",
      title: ["Exercise 2 · was or were", "2-mashq · was yoki were"],
      instr: ["Write was or were.", "was yoki were ni yozing."],
      questions: [
        {
          id: "tb-e2-q1",
          kind: "type",
          prompt: "I ___ at home yesterday.",
          accepted: ["was"],
          hint: [
            "*yesterday* = past. Which past form goes with *I*?",
            "*yesterday* – oʻtgan zamon. *I* bilan qaysi oʻtgan zamon shakli keladi?",
          ],
          why: [
            "*yesterday* → past. *I* → **was**.",
            "*yesterday* (kecha) → oʻtgan zamon. *I* → **was**.",
          ],
          tr: "Kecha uyda edim.",
        },
        {
          id: "tb-e2-q2",
          kind: "type",
          prompt: "We ___ in Samarkand last summer.",
          accepted: ["were"],
          hint: [
            "*last summer* = past. Is *we* one person or more?",
            "*last summer* – oʻtgan zamon. *we* bitta odammi yoki bir nechta?",
          ],
          why: [
            "*last summer* → past. *we* → **were**.",
            "*last summer* (oʻtgan yoz) → oʻtgan zamon. *we* → **were**.",
          ],
          tr: "Oʻtgan yozda Samarqandda edik.",
        },
        {
          id: "tb-e2-q3",
          kind: "type",
          prompt: "Yesterday's test ___ very easy.",
          accepted: ["was"],
          hint: [
            "*the test* = one thing. Which pronoun is that: it or they?",
            "*the test* – bitta narsa. Bu qaysi olmosh: it mi yoki they mi?",
          ],
          why: [
            "*the test* = *it* → **was**. *Yesterday's* tells us it's the past.",
            "*the test* = *it* → **was**. *Yesterday's* (kechagi) oʻtgan zamon ekanini bildiradi.",
          ],
          tr: "Kechagi test juda oson edi.",
        },
        {
          id: "tb-e2-q4",
          kind: "type",
          prompt: "My parents ___ tired after work last night.",
          accepted: ["were"],
          hint: [
            "*parents* = how many people? Which pronoun is that?",
            "*parents* (ota-ona) – necha kishi? Bu qaysi olmosh?",
          ],
          why: [
            "*My parents* = *they* → **were**. *last night* → past.",
            "*My parents* (ota-onam) = *they* → **were**. *last night* → oʻtgan zamon.",
          ],
          tr: "Kecha kechqurun ota-onam ishdan keyin charchagan edi.",
        },
        {
          id: "tb-e2-q5",
          kind: "type",
          prompt: "It ___ very cold two days ago.",
          accepted: ["was"],
          hint: [
            "The subject is *it*, and *two days ago* is the past.",
            "Ega – *it*, *two days ago* esa oʻtgan zamon.",
          ],
          why: [
            "*it* → **was**. *two days ago* → past.",
            "*it* → **was**. *two days ago* (ikki kun oldin) → oʻtgan zamon.",
          ],
          tr: "Ikki kun oldin havo juda sovuq edi.",
        },
      ],
    },

    /* ---------------------------------------------------------- E3 */
    {
      id: "tb-e3",
      title: ["Exercise 3 · Choose the right form", "3-mashq · Toʻgʻri shaklni tanlang"],
      instr: ["Choose the right word.", "Toʻgʻri soʻzni tanlang."],
      questions: [
        {
          id: "tb-e3-q1",
          kind: "choose",
          prompt: "I ___ hungry now.",
          options: ["am", "was", "is"],
          accepted: ["am"],
          hint: [
            "Two things to check: *now* = present or past? And the subject is *I*.",
            "Ikki narsani tekshiring: *now* – hozirgi zamonmi yoki oʻtgan? Ega esa – *I*.",
          ],
          why: [
            "*now* → present. *I* → **am**. *was* is the past, and *is* is for he / she / it.",
            "*now* (hozir) → hozirgi zamon. *I* → **am**. *was* – oʻtgan zamon, *is* esa he / she / it uchun.",
          ],
          tr: "Hozir qornim och.",
        },
        {
          id: "tb-e3-q2",
          kind: "choose",
          prompt: "Aziz ___ ill yesterday, so he wasn't at school.",
          options: ["was", "is", "were"],
          accepted: ["was"],
          hint: [
            "Find the time word. Then think: Aziz = he, she or they?",
            "Vaqt soʻzini toping. Keyin oʻylang: Aziz = he, she yoki they?",
          ],
          why: [
            "*yesterday* → past. Aziz = *he* → **was**. *were* is for you / we / they.",
            "*yesterday* → oʻtgan zamon. Aziz = *he* → **was**. *were* – you / we / they uchun.",
          ],
          tr: "Aziz kecha kasal edi, shuning uchun maktabda yoʻq edi.",
        },
        {
          id: "tb-e3-q3",
          kind: "choose",
          prompt: "Javohir and I ___ good friends.",
          options: ["are", "am", "is"],
          accepted: ["are"],
          hint: [
            "Don't look only at *I*. How many people are in the subject?",
            "Faqat *I* ga qaramang. Egada necha kishi bor?",
          ],
          why: [
            "*Javohir and I* = *we* → **are**. The subject is two people, so not *am*.",
            "*Javohir and I* = *we* → **are**. Ega – ikki kishi, shuning uchun *am* emas.",
          ],
          tr: "Javohir bilan men yaxshi doʻstmiz.",
        },
        {
          id: "tb-e3-q4",
          kind: "choose",
          prompt: "___ you at school last Monday?",
          options: ["Were", "Was", "Are"],
          accepted: ["Were"],
          hint: [
            "*last Monday* = present or past? And which form always goes with *you*?",
            "*last Monday* – hozirgi zamonmi yoki oʻtgan? *you* bilan doim qaysi shakl keladi?",
          ],
          why: [
            "*last Monday* → past. *you* → **were**, never *was*.",
            "*last Monday* (oʻtgan dushanba) → oʻtgan zamon. *you* → **were**, hech qachon *was* emas.",
          ],
          tr: "Oʻtgan dushanba maktabda edingmi?",
        },
        {
          id: "tb-e3-q5",
          kind: "choose",
          prompt: "There ___ thirty students in my class.",
          options: ["are", "is", "am"],
          accepted: ["are"],
          hint: [
            "Look at the word after the gap: one thing or many things?",
            "Boʻsh joydan keyingi soʻzga qarang: bitta narsami yoki koʻp narsa?",
          ],
          why: [
            "*thirty students* = more than one → **There are**.",
            "*thirty students* (oʻttizta oʻquvchi) – bir nechta → **There are**.",
          ],
          tr: "Sinfimda oʻttizta oʻquvchi bor.",
        },
        {
          id: "tb-e3-q6",
          kind: "choose",
          prompt: "There ___ a big park near our school.",
          options: ["is", "are", "am"],
          accepted: ["is"],
          hint: [
            "How many parks? One or more than one?",
            "Nechta park? Bittami yoki bir nechta?",
          ],
          why: [
            "*a big park* = one thing → **There is**.",
            "*a big park* (katta park) – bitta narsa → **There is**.",
          ],
          tr: "Maktabimiz yonida katta park bor.",
        },
      ],
    },

    /* ---------------------------------------------------------- E4 */
    {
      id: "tb-e4",
      title: ["Exercise 4 · Make it negative", "4-mashq · Inkor gapga aylantiring"],
      instr: ["Make the sentence negative. Write the whole sentence.", "Gapni inkor gapga aylantiring. Butun gapni yozing."],
      questions: [
        {
          id: "tb-e4-q1",
          kind: "full",
          prompt: "I am late.",
          accepted: ["I'm not late.", "I am not late."],
          hint: [
            "Where does *not* go: before or after *am*? And remember, English has no *amn't*.",
            "*not* qayerga qoʻyiladi: *am* dan oldinmi yoki keyinmi? Esda tuting: inglizchada *amn't* yoʻq.",
          ],
          why: [
            "Put **not** after *am*: **I am not late** → **I'm not late**. ~~I amn't~~ doesn't exist.",
            "*am* dan keyin **not** qoʻyamiz: **I am not late** → **I'm not late**. ~~I amn't~~ degan shakl yoʻq.",
          ],
          tr: "Men kechikmadim.",
        },
        {
          id: "tb-e4-q2",
          kind: "full",
          prompt: "Dilnoza is at home.",
          accepted: ["Dilnoza isn't at home.", "Dilnoza is not at home.", "Dilnoza's not at home."],
          hint: [
            "Find the *be* word. What do you add right after it?",
            "*be* soʻzini toping. Uning darhol orqasidan nima qoʻshasiz?",
          ],
          why: [
            "Add **not** after *is*: *is not* → **isn't**. Nothing else changes.",
            "*is* dan keyin **not** qoʻshamiz: *is not* → **isn't**. Boshqa hech narsa oʻzgarmaydi.",
          ],
          tr: "Dilnoza uyda yoʻq.",
        },
        {
          id: "tb-e4-q3",
          kind: "full",
          prompt: "They were in the classroom.",
          accepted: ["They weren't in the classroom.", "They were not in the classroom."],
          hint: [
            "It's the past. Keep the same *be* word and add the negative word after it.",
            "Bu oʻtgan zamon. Oʻsha *be* soʻzini qoldiring va undan keyin inkor soʻzini qoʻshing.",
          ],
          why: [
            "*were* + **not** → **weren't**. *were* stays, because it's the past.",
            "*were* + **not** → **weren't**. Oʻtgan zamon boʻlgani uchun *were* oʻz joyida qoladi.",
          ],
          tr: "Ular sinfda yoʻq edi.",
        },
        {
          id: "tb-e4-q4",
          kind: "full",
          prompt: "The film was interesting.",
          accepted: ["The film wasn't interesting.", "The film was not interesting."],
          hint: [
            "Which word is *be* here? Put the negative word right after it.",
            "Bu gapda qaysi soʻz *be*? Inkor soʻzini darhol uning orqasidan qoʻying.",
          ],
          why: [
            "*was* + **not** → **wasn't**.",
            "*was* + **not** → **wasn't**.",
          ],
          tr: "Film qiziqarli emas edi.",
        },
        {
          id: "tb-e4-q5",
          kind: "full",
          prompt: "There are some apples in the bag.",
          accepted: [
            "There aren't any apples in the bag.",
            "There are not any apples in the bag.",
            "There are no apples in the bag.",
          ],
          hint: [
            "Add *not* after the *be* word. And what happens to *some* in a negative sentence?",
            "*be* soʻzidan keyin *not* qoʻshing. Inkor gapda *some* soʻzi nima boʻladi?",
          ],
          why: [
            "*are* + **not** → **aren't**. In negatives, *some* becomes **any**: *There aren't any apples.*",
            "*are* + **not** → **aren't**. Inkor gapda *some* oʻrniga **any** keladi: *There aren't any apples.*",
          ],
          tr: "Sumkada olma yoʻq.",
        },
      ],
    },

    /* ---------------------------------------------------------- E5 */
    {
      id: "tb-e5",
      title: ["Exercise 5 · Questions and short answers", "5-mashq · Soʻroq gaplar va qisqa javoblar"],
      instr: [
        "Questions 1–3: make a question and write the whole sentence. Questions 4–6: write the missing word in the short answer.",
        "1–3-savollar: soʻroq gap tuzing va butun gapni yozing. 4–6-savollar: qisqa javobdagi tushib qolgan soʻzni yozing.",
      ],
      questions: [
        {
          id: "tb-e5-q1",
          kind: "full",
          prompt: "You are tired.",
          accepted: ["Are you tired?"],
          hint: [
            "Which word is *be* here? Where does it go in a question?",
            "Bu gapda qaysi soʻz *be*? Soʻroq gapda u qayerga oʻtadi?",
          ],
          why: [
            "Move **Are** to the front, before *you*, and put a question mark at the end.",
            "**Are** ni gap boshiga, *you* dan oldinga koʻchiring va oxiriga soʻroq belgisini qoʻying.",
          ],
          tr: "Charchadingmi?",
        },
        {
          id: "tb-e5-q2",
          kind: "full",
          prompt: "Aziz was at the party.",
          accepted: ["Was Aziz at the party?"],
          hint: [
            "No new words are needed. Just move one word.",
            "Hech qanday yangi soʻz kerak emas. Faqat bitta soʻzni koʻchiring.",
          ],
          why: [
            "*Aziz was…* → **Was Aziz…?** *Was* and *Aziz* swap places.",
            "*Aziz was…* → **Was Aziz…?** *Was* va *Aziz* oʻrin almashadi.",
          ],
          tr: "Aziz bazmda edimi?",
        },
        {
          id: "tb-e5-q3",
          kind: "full",
          prompt: "There is a bank near here.",
          accepted: ["Is there a bank near here?"],
          hint: [
            "In *there is*, which word is *be*? It moves in front of *there*.",
            "*there is* da qaysi soʻz *be*? U *there* dan oldinga oʻtadi.",
          ],
          why: [
            "*There is…* → **Is there…?** *is* and *there* swap places.",
            "*There is…* → **Is there…?** *is* va *there* oʻrin almashadi.",
          ],
          tr: "Shu atrofda bank bormi?",
        },
        {
          id: "tb-e5-q4",
          kind: "type",
          prompt: "“Is your brother a student?” “Yes, he ___.”",
          accepted: ["is"],
          hint: [
            "Look at the first word of the question. The short answer uses the same *be* word.",
            "Savolning birinchi soʻziga qarang. Qisqa javobda ham oʻsha *be* soʻzi ishlatiladi.",
          ],
          why: [
            "The question starts with *Is*, so the answer is **Yes, he is.** *your brother* → *he*.",
            "Savol *Is* bilan boshlangan, shuning uchun javob **Yes, he is.** *your brother* (akang) → *he*.",
          ],
          tr: "– Akang oʻquvchimi? – Ha, oʻquvchi.",
        },
        {
          id: "tb-e5-q5",
          kind: "type",
          prompt: "“Were they late?” “No, they ___.”",
          accepted: ["weren't", "were not"],
          hint: [
            "It's a *No* answer, and the question uses *Were*.",
            "Bu “Yoʻq” javobi, savol esa *Were* bilan berilgan.",
          ],
          why: [
            "*Were* question + *No* → **weren't** (were not).",
            "*Were* bilan berilgan savol + “Yoʻq” → **weren't** (were not).",
          ],
          tr: "– Ular kech qolishdimi? – Yoʻq, kech qolishmadi.",
        },
        {
          id: "tb-e5-q6",
          kind: "type",
          prompt: "“Are you from Tashkent?” “Yes, I ___.”",
          accepted: ["am"],
          hint: [
            "The answer is about *I*. And can a yes answer end with a short form?",
            "Javob *I* haqida. “Ha” javobi qisqa shakl bilan tugashi mumkinmi?",
          ],
          why: [
            "A question about *you* → an answer with **I am**. ~~Yes, I'm.~~ is wrong: a yes answer is never short.",
            "*you* haqidagi savolga → **I am** bilan javob. ~~Yes, I'm.~~ xato: “Ha” javobi qisqartirilmaydi.",
          ],
          tr: "– Toshkentdanmisan? – Ha, Toshkentdanman.",
        },
      ],
    },

    /* ---------------------------------------------------------- E6 */
    {
      id: "tb-e6",
      title: ["Exercise 6 · Wh- questions", "6-mashq · Soʻroq soʻzli savollar"],
      instr: [
        "Questions 1–3: write the missing word. Questions 4–5: write a question about the bold part.",
        "1–3-savollar: tushib qolgan soʻzni yozing. 4–5-savollar: qalin yozilgan qism haqida savol tuzing.",
      ],
      questions: [
        {
          id: "tb-e6-q1",
          kind: "type",
          prompt: "“___ are you from?” “I'm from Namangan.”",
          accepted: ["Where"],
          hint: [
            "Look at the answer: is it a person, a thing, a time or a place?",
            "Javobga qarang: bu odammi, narsami, vaqtmi yoki joymi?",
          ],
          why: [
            "The answer is a place (*Namangan*), so we ask **Where**.",
            "Javob – joy (*Namangan*), shuning uchun **Where** (qayer) bilan soʻraymiz.",
          ],
          tr: "– Qayerdansan? – Namangandanman.",
        },
        {
          id: "tb-e6-q2",
          kind: "type",
          prompt: "“How ___ are you?” “I'm thirteen.”",
          accepted: ["old"],
          hint: [
            "The answer is an age. Which word goes after *How* to ask about age?",
            "Javob – yosh. Yoshni soʻrash uchun *How* dan keyin qaysi soʻz keladi?",
          ],
          why: [
            "We ask about age with **How old**: *How old are you?*",
            "Yoshni **How old** bilan soʻraymiz: *How old are you?* (Necha yoshdasan?)",
          ],
          tr: "– Necha yoshdasan? – Oʻn uch yoshdaman.",
        },
        {
          id: "tb-e6-q3",
          kind: "type",
          prompt: "“Where ___ you yesterday?” “I was at my grandmother's house.”",
          accepted: ["were"],
          hint: [
            "*yesterday* = past. Which past form goes with *you*?",
            "*yesterday* – oʻtgan zamon. *you* bilan qaysi oʻtgan zamon shakli keladi?",
          ],
          why: [
            "Question word + **were** + *you*. *you* → **were**, never *was*.",
            "Soʻroq soʻzi + **were** + *you*. *you* → **were**, hech qachon *was* emas.",
          ],
          tr: "– Kecha qayerda eding? – Buvimnikida edim.",
        },
        {
          id: "tb-e6-q4",
          kind: "full",
          prompt: "Write a question about the **bold** part: *The bazaar is **near the station**.*",
          accepted: ["Where is the bazaar?", "Where's the bazaar?"],
          hint: [
            "The bold part is a place. Which question word asks about a place? Then *be* + subject.",
            "Qalin yozilgan qism – joy. Joy haqida qaysi soʻroq soʻzi bilan soʻraladi? Keyin *be* + ega.",
          ],
          why: [
            "A place → **Where**. Then *be* + subject: **Where is the bazaar?**",
            "Joy → **Where** (qayerda). Keyin *be* + ega: **Where is the bazaar?**",
          ],
          tr: "Bozor qayerda?",
        },
        {
          id: "tb-e6-q5",
          kind: "full",
          prompt: "Write a question about the **bold** part: *There are **twenty-five** students in Malika's class.*",
          accepted: [
            "How many students are there in Malika's class?",
            "How many students are in Malika's class?",
          ],
          hint: [
            "The bold part is a number. Which question words ask about a number? Then turn *there are* into a question.",
            "Qalin yozilgan qism – son. Sonni qaysi soʻroq soʻzlari bilan soʻraymiz? Keyin *there are* ni soʻroq shakliga keltiring.",
          ],
          why: [
            "A number → **How many** + *students* + **are there** + the place.",
            "Son → **How many** (nechta) + *students* + **are there** + joy.",
          ],
          tr: "Malikaning sinfida nechta oʻquvchi bor?",
        },
      ],
    },

    /* ---------------------------------------------------------- E7 */
    {
      id: "tb-e7",
      title: ["Exercise 7 · Find the mistake · Right or wrong?", "7-mashq · Xatoni toping · Toʻgʻrimi yoki notoʻgʻri?"],
      instr: [
        "Questions 1–3: tap the wrong word, then write the right one. Questions 4–6: is the sentence right or wrong?",
        "1–3-savollar: notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. 4–6-savollar: gap toʻgʻrimi yoki notoʻgʻri?",
      ],
      questions: [
        {
          id: "tb-e7-q1",
          kind: "mistake",
          prompt: "They was at school yesterday.",
          badIndex: 1,
          accepted: ["were"],
          hint: [
            "Look at the subject *they*. Which past form goes with it?",
            "*they* egasiga qarang. U bilan qaysi oʻtgan zamon shakli keladi?",
          ],
          why: [
            "*they* → **were**. *was* is only for I / he / she / it. Right: *They were at school yesterday.*",
            "*they* → **were**. *was* faqat I / he / she / it uchun. Toʻgʻrisi: *They were at school yesterday.*",
          ],
          tr: "Kecha ular maktabda edi.",
        },
        {
          id: "tb-e7-q2",
          kind: "mistake",
          prompt: "There is two cats in the garden.",
          badIndex: 1,
          accepted: ["are"],
          hint: [
            "How many cats are there? Does that match the *be* word?",
            "Nechta mushuk bor? Bu *be* soʻziga mos keladimi?",
          ],
          why: [
            "*two cats* = more than one → **There are**. Right: *There are two cats in the garden.*",
            "*two cats* (ikkita mushuk) – bir nechta → **There are**. Toʻgʻrisi: *There are two cats in the garden.*",
          ],
          tr: "Bogʻda ikkita mushuk bor.",
        },
        {
          id: "tb-e7-q3",
          kind: "mistake",
          prompt: "Is Aziz and Malika at home?",
          badIndex: 0,
          accepted: ["Are"],
          hint: [
            "How many people is the question about?",
            "Savol necha kishi haqida?",
          ],
          why: [
            "*Aziz and Malika* = *they* → **Are**. Right: *Are Aziz and Malika at home?*",
            "*Aziz and Malika* = *they* → **Are**. Toʻgʻrisi: *Are Aziz and Malika at home?*",
          ],
          tr: "Aziz bilan Malika uydami?",
        },
        {
          id: "tb-e7-q4",
          kind: "rightwrong",
          prompt: "She very happy today.",
          accepted: ["wrong"],
          hint: [
            "Does every English sentence need a verb? Find the verb here.",
            "Har bir inglizcha gapda feʼl boʻlishi shartmi? Bu gapdagi feʼlni toping.",
          ],
          why: [
            "**Wrong.** There is no verb. English needs *be*: *She **is** very happy today.*",
            "**Notoʻgʻri.** Gapda feʼl yoʻq. Inglizchada *be* kerak: *She is very happy today.*",
          ],
          tr: "U bugun juda xursand.",
        },
        {
          id: "tb-e7-q5",
          kind: "rightwrong",
          prompt: "I have twelve years.",
          accepted: ["wrong"],
          hint: [
            "In English, is age something you *have* or something you *are*?",
            "Inglizchada yosh *have* bilan aytiladimi yoki *be* bilanmi?",
          ],
          why: [
            "**Wrong.** Age is said with *be*: *I **am** twelve.* or *I **am** twelve years old.*",
            "**Notoʻgʻri.** Yosh *be* bilan aytiladi: *I am twelve.* yoki *I am twelve years old.*",
          ],
          tr: "Men oʻn ikki yoshdaman.",
        },
        {
          id: "tb-e7-q6",
          kind: "rightwrong",
          prompt: "I'm not hungry.",
          accepted: ["right"],
          hint: [
            "Check the short form for *I* + *not*. Is it written correctly?",
            "*I* + *not* ning qisqa shaklini tekshiring. U toʻgʻri yozilganmi?",
          ],
          why: [
            "**Right.** *I'm not* = *I am not*. This is the only negative short form for *I* (there is no *amn't*).",
            "**Toʻgʻri.** *I'm not* = *I am not*. *I* uchun inkorning yagona qisqa shakli shu (*amn't* yoʻq).",
          ],
          tr: "Qornim och emas.",
        },
      ],
    },

    /* ---------------------------------------------------------- E8 */
    {
      id: "tb-e8",
      title: ["Exercise 8 · Put the words in order", "8-mashq · Soʻzlarni tartib bilan joylashtiring"],
      instr: ["Put the words in the right order.", "Soʻzlarni toʻgʻri tartibda joylashtiring."],
      questions: [
        {
          id: "tb-e8-q1",
          kind: "order",
          prompt: "Make a sentence.",
          words: ["yesterday", "at home", "was", "I"],
          accepted: ["I was at home yesterday.", "Yesterday I was at home."],
          hint: [
            "Start with the subject. What comes right after it?",
            "Egadan boshlang. Undan keyin darhol nima keladi?",
          ],
          why: [
            "Subject (**I**) + *be* (**was**) + place (**at home**) + time (**yesterday**). The time can also go at the start.",
            "Ega (**I**) + *be* (**was**) + joy (**at home**) + vaqt (**yesterday**). Vaqt gap boshida ham kelishi mumkin.",
          ],
          tr: "Kecha uyda edim.",
        },
        {
          id: "tb-e8-q2",
          kind: "order",
          prompt: "Make a question.",
          words: ["from", "you", "where", "are", "?"],
          accepted: ["Where are you from?"],
          hint: [
            "A question word comes first. Then *be*, then the subject. Where does the little word go?",
            "Avval soʻroq soʻzi keladi. Keyin *be*, keyin ega. Kichkina soʻz qayerga tushadi?",
          ],
          why: [
            "**Where** + **are** + **you** + **from**? *from* goes at the end.",
            "**Where** + **are** + **you** + **from**? *from* oxiriga tushadi.",
          ],
          tr: "Qayerdansan?",
        },
        {
          id: "tb-e8-q3",
          kind: "order",
          prompt: "Make a question.",
          words: ["a café", "is", "near here", "there", "?"],
          accepted: ["Is there a café near here?", "Is there a cafe near here?"],
          hint: [
            "This is a question with *there is*. Which word moves to the front?",
            "Bu *there is* bilan tuzilgan savol. Qaysi soʻz gap boshiga oʻtadi?",
          ],
          why: [
            "**Is there** + the thing (**a café**) + the place (**near here**)?",
            "**Is there** + narsa (**a café**) + joy (**near here**)?",
          ],
          tr: "Shu atrofda kafe bormi?",
        },
        {
          id: "tb-e8-q4",
          kind: "order",
          prompt: "Make a sentence.",
          words: ["isn't", "at school", "my brother", "today"],
          accepted: ["My brother isn't at school today.", "Today my brother isn't at school."],
          hint: [
            "Who is the sentence about? Start with that. The negative word comes right after it.",
            "Gap kim haqida? Shundan boshlang. Inkor soʻzi darhol undan keyin keladi.",
          ],
          why: [
            "Subject (**my brother**) + **isn't** + place (**at school**) + time (**today**).",
            "Ega (**my brother**) + **isn't** + joy (**at school**) + vaqt (**today**).",
          ],
          tr: "Akam bugun maktabda yoʻq.",
        },
        {
          id: "tb-e8-q5",
          kind: "order",
          prompt: "Make a question.",
          words: ["old", "is", "how", "your sister", "?"],
          accepted: ["How old is your sister?"],
          hint: [
            "Which two words ask about age? They go first.",
            "Qaysi ikki soʻz yoshni soʻraydi? Ular birinchi keladi.",
          ],
          why: [
            "**How old** + **is** + subject (**your sister**)? *be* comes before the subject.",
            "**How old** + **is** + ega (**your sister**)? *be* egadan oldin keladi.",
          ],
          tr: "Singling necha yoshda?",
        },
      ],
    },

    /* ---------------------------------------------------------- E9 */
    {
      id: "tb-e9",
      title: ["Exercise 9 · Translate into English", "9-mashq · Ingliz tiliga tarjima qiling"],
      instr: ["Translate the sentence into English.", "Gapni ingliz tiliga tarjima qiling."],
      questions: [
        {
          id: "tb-e9-q1",
          kind: "translate",
          prompt: "Men oʻn uch yoshdaman.",
          accepted: [
            "I am thirteen.",
            "I'm thirteen.",
            "I am thirteen years old.",
            "I'm thirteen years old.",
            "I am 13.",
            "I'm 13.",
            "I am 13 years old.",
            "I'm 13 years old.",
          ],
          hint: [
            "Age in English: *have* or *be*? And the ending *-man* needs a separate word.",
            "Inglizchada yosh: *have* bilanmi yoki *be* bilanmi? *-man* qoʻshimchasi uchun alohida soʻz kerak.",
          ],
          why: [
            "Age uses *be*: **I am thirteen** (years old). *-man* = **I am**.",
            "Yosh *be* bilan aytiladi: **I am thirteen** (years old). *-man* = **I am**.",
          ],
          tr: "I am thirteen (years old).",
        },
        {
          id: "tb-e9-q2",
          kind: "translate",
          prompt: "Kecha uyda edim.",
          accepted: ["I was at home yesterday.", "Yesterday I was at home."],
          hint: [
            "*edim* = past + “I”. Which past form goes with *I*? Don't forget the subject.",
            "*edim* = oʻtgan zamon + “men”. *I* bilan qaysi oʻtgan zamon shakli keladi? Egani unutmang.",
          ],
          why: [
            "*edim* after a place = **I was**. The subject **I** must be there.",
            "Joydan keyin kelgan *edim* = **I was**. **I** egasi boʻlishi shart.",
          ],
          tr: "I was at home yesterday.",
        },
        {
          id: "tb-e9-q3",
          kind: "translate",
          prompt: "Ular maktabda emas.",
          accepted: ["They aren't at school.", "They are not at school.", "They're not at school."],
          hint: [
            "*emas* = the negative word. Where does it go in English: before or after *be*?",
            "*emas* – inkor soʻzi. Inglizchada u qayerga qoʻyiladi: *be* dan oldinmi yoki keyinmi?",
          ],
          why: [
            "*they* → *are*, and *emas* = **not** after it: **They aren't at school.**",
            "*they* → *are*, *emas* esa = undan keyingi **not**: **They aren't at school.**",
          ],
          tr: "They aren't at school.",
        },
        {
          id: "tb-e9-q4",
          kind: "translate",
          prompt: "Uyimiz yonida park bor.",
          accepted: [
            "There is a park near our house.",
            "There's a park near our house.",
            "There is a park next to our house.",
            "There's a park next to our house.",
            "Near our house there is a park.",
            "Near our house there's a park.",
          ],
          hint: [
            "*bor* = something exists. How do we start such a sentence in English? And where does the place go?",
            "*bor* – biror narsa mavjud. Bunday gapni inglizchada qanday boshlaymiz? Joy qayerga qoʻyiladi?",
          ],
          why: [
            "*bor* + one thing → **There is a park**, and the place goes at the end: **near our house**.",
            "*bor* + bitta narsa → **There is a park**, joy esa oxirida: **near our house**.",
          ],
          tr: "There is a park near our house.",
        },
        {
          id: "tb-e9-q5",
          kind: "translate",
          prompt: "Qornim och emas.",
          accepted: ["I'm not hungry.", "I am not hungry."],
          hint: [
            "In English we don't talk about the stomach. Who is hungry? And remember, there is no *amn't*.",
            "Inglizchada qorin haqida gapirilmaydi. Kim och? Esda tuting: *amn't* yoʻq.",
          ],
          why: [
            "*Qornim och* = **I am hungry** (be + adjective). Negative: **I'm not hungry**.",
            "*Qornim och* = **I am hungry** (be + sifat). Inkor shakli: **I'm not hungry**.",
          ],
          tr: "I'm not hungry.",
        },
      ],
    },
  ],
};
