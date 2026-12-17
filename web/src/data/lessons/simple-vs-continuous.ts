import type { Lesson } from "../../lib/types";

/* B1 · Lesson 4 · Present Simple vs Present Continuous
   Students already know: lesson 1 (to be), lesson 2 (present simple), lesson 3 (present continuous).
   No past tenses, no future in this lesson or its questions. */

export const lesson: Lesson = {
  id: "simple-vs-continuous",
  n: 4,
  title: ["Present Simple vs Present Continuous", "Present Simple va Present Continuous"],
  summary: [
    "Learn how to choose between the two present tenses: habits and facts, or now and only for a while.",
    "Ikki hozirgi zamondan birini tanlashni oʻrganasiz: odat va faktlarmi yoki hozir va faqat bir muddatgami.",
  ],
  glossary: {
    habit: "odat",
    routine: "kundalik tartib, odatiy ish",
    fact: "fakt, haqiqat",
    temporary: "vaqtincha",
    permanent: "doimiy",
    action: "ish-harakat",
    state: "holat",
    "state verb": "holat feʼli",
    "action verb": "harakat feʼli",
    "helper verb": "yordamchi feʼl",
    subject: "ega",
    "signal word": "belgi soʻz",
    clue: "ishora, belgi",
    decide: "hal qilmoq",
    choose: "tanlamoq",
    compare: "solishtirmoq",
    opinion: "fikr",
    feeling: "his-tuygʻu",
    belong: "tegishli boʻlmoq",
    believe: "ishonmoq",
    mean: "anglatmoq, maʼnosi boʻlmoq",
    own: "egalik qilmoq, …ga ega boʻlmoq",
    "short answer": "qisqa javob",
    "at the moment": "ayni paytda",
    "these days": "shu kunlarda",
    "right now": "ayni hozir",
    usually: "odatda",
    "how often": "qanchalik tez-tez",
    "in general": "umuman olganda",
  },
  sections: [
    /* ───────────── 1. What is it? ───────────── */
    {
      id: "what",
      title: ["What is it? Two present tenses, two jobs", "Bu nima? Ikki hozirgi zamon, ikki vazifa"],
      blocks: [
        {
          t: "words",
          items: [
            ["present", "hozirgi"],
            ["habit", "odat"],
            ["fact", "fakt, haqiqat"],
            ["always true", "doim rost"],
            ["right now", "ayni hozir"],
            ["temporary", "vaqtincha"],
            ["in general", "umuman olganda"],
            ["choose", "tanlamoq"],
          ],
        },
        {
          t: "p",
          en: "Good news: you already know **both** tenses. In lesson 2 you learned the **present simple**: *I **play**, she **plays***. In lesson 3 you learned the **present continuous**: *I **am playing**, she **is playing***. Both of them talk about the present. So how do we **choose**? That is what this lesson is about.",
          uz: "Yaxshi xabar: siz **ikkala** zamonni ham bilasiz. 2-darsda **Present Simple** ni (hozirgi oddiy zamon) oʻrgandingiz: *I play, she plays*. 3-darsda **Present Continuous** ni (hozirgi davomiy zamon) oʻrgandingiz: *I am playing, she is playing*. Ikkalasi ham hozirgi zamon haqida gapiradi. Xoʻsh, qaysi birini qachon **tanlaymiz**? Bu dars aynan shu haqida.",
        },
        {
          t: "p",
          en: "Here is the big idea. The **present simple** is for things that happen **again and again** (habits) or are **always true** (facts). The **present continuous** is for things that are happening **right now**, or **only for a while** (temporary).",
          uz: "Asosiy gʻoya mana bu. **Present Simple** – **qayta-qayta** boʻladigan ishlar (odatlar) yoki **doim rost** boʻlgan narsalar (faktlar) uchun. **Present Continuous** – **ayni hozir** boʻlayotgan yoki **faqat bir muddat** davom etadigan (vaqtincha) ishlar uchun.",
        },
        {
          t: "table",
          caption: ["The big idea in one table", "Asosiy gʻoya bitta jadvalda"],
          head: ["", "Present Simple", "Present Continuous"],
          rows: [
            ["Its job", "again and again · always true", "right now · only for a while"],
            ["🇺🇿 Vazifasi", "qayta-qayta · doim rost", "ayni hozir · vaqtincha"],
            ["Picture", "● ● ● ● ● (many times)", "── ▶ NOW ◀ ── (in the middle of it)"],
            ["Example", "I **play** football every day.", "I **am playing** football now."],
            ["🇺🇿", "Har kuni futbol oʻynayman.", "Hozir futbol oʻynayapman."],
          ],
        },
        {
          t: "example",
          en: "Aziz **plays** the dutar.",
          uz: "Aziz dutor chaladi.",
          why: [
            "This is about Aziz **in general**: he can play, and he plays often. It is not about this minute. So we use the present simple: **plays**.",
            "Bu Aziz haqida **umumiy** maʼlumot: u dutor chala oladi va tez-tez chaladi. Gap aynan shu daqiqa haqida emas. Shuning uchun Present Simple: **plays**.",
          ],
        },
        {
          t: "example",
          en: "Listen! Aziz **is playing** the dutar.",
          uz: "Eshit! Aziz dutor chalyapti.",
          why: [
            "*Listen!* tells us it is happening **now**, at this moment. We can hear it. So we use the present continuous: **is playing**.",
            "*Listen!* (Eshit!) bu ish **hozir**, aynan shu daqiqada boʻlayotganini bildiradi. Biz uni eshityapmiz. Shuning uchun Present Continuous: **is playing**.",
          ],
        },
        {
          t: "example",
          en: "Water **boils** at 100 degrees.",
          uz: "Suv 100 darajada qaynaydi.",
          why: [
            "This is a **fact**. It was true yesterday, it is true today, it is always true. Facts take the present simple: **boils**.",
            "Bu – **fakt**. U kecha ham rost edi, bugun ham rost, doim rost. Faktlar Present Simple da boʻladi: **boils**.",
          ],
        },
        {
          t: "example",
          en: "The water **is boiling**. Let's make tea!",
          uz: "Suv qaynayapti. Choy damlaylik!",
          why: [
            "Now we are not talking about water in general. We are talking about the water in our kettle, **at this moment**. So: **is boiling**.",
            "Endi umuman suv haqida gapirmayapmiz. Choynakdagi suv haqida, **aynan shu payt** haqida gapiryapmiz. Shuning uchun: **is boiling**.",
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**The question to ask yourself:** is it about life **in general** (again and again, always)? → present simple. Is it about **now** (this moment, or only these days)? → present continuous.",
          uz: "**Oʻzingizga shu savolni bering:** bu **umuman** hayot haqidami (qayta-qayta, doim)? → Present Simple. Yoki **hozir** haqidami (aynan shu payt yoki faqat shu kunlar)? → Present Continuous.",
        },
        {
          t: "note",
          tone: "tip",
          en: "More good news: Uzbek has the same two forms! *oʻqiyman* is like the present simple, and *oʻqiyapman* is like the present continuous. Part 8 shows where English and Uzbek work the same way, and where they don't.",
          uz: "Yana bir yaxshi xabar: oʻzbek tilida ham xuddi shunday ikki shakl bor! *oʻqiyman* – Present Simple ga, *oʻqiyapman* – Present Continuous ga oʻxshaydi. 8-qismda ingliz va oʻzbek tillari qayerda bir xil, qayerda har xil ishlashini koʻrasiz.",
        },
      ],
    },

    /* ───────────── 2. How they're built ───────────── */
    {
      id: "built",
      title: ["How they're built: two formulas side by side", "Qanday tuziladi: ikki formula yonma-yon"],
      blocks: [
        {
          t: "words",
          items: [
            ["subject", "ega"],
            ["verb", "feʼl"],
            ["helper verb", "yordamchi feʼl"],
            ["base form (V1)", "feʼlning 1-shakli (lugʻatdagi shakli)"],
            ["-ing form", "feʼlning -ing shakli"],
            ["the rest", "gapning qolgan qismi"],
            ["the same", "bir xil"],
            ["different", "har xil, boshqacha"],
            ["spelling", "imlo, yozilish"],
          ],
        },
        {
          t: "p",
          en: "Here are the two formulas from lessons 2 and 3. Look at what is **the same** and what is **different**.",
          uz: "Mana 2- va 3-darslardagi ikki formula. Nima **bir xil**, nima **har xil** ekaniga qarang.",
        },
        {
          t: "formula",
          title: ["Present Simple (lesson 2)", "Present Simple (2-dars)"],
          rows: [
            { form: "+", formula: "Subject + V1 (**+ -s** for he / she / it)", example: "She **plays** chess.", uz: "U shaxmat oʻynaydi." },
            { form: "-", formula: "Subject + **don't / doesn't** + V1", example: "She **doesn't play** chess.", uz: "U shaxmat oʻynamaydi." },
            { form: "?", formula: "**Do / Does** + subject + V1?", example: "**Does** she **play** chess?", uz: "U shaxmat oʻynaydimi?" },
          ],
        },
        {
          t: "formula",
          title: ["Present Continuous (lesson 3)", "Present Continuous (3-dars)"],
          rows: [
            { form: "+", formula: "Subject + **am / is / are** + verb**-ing**", example: "She **is playing** chess.", uz: "U shaxmat oʻynayapti." },
            { form: "-", formula: "Subject + **am not / isn't / aren't** + verb**-ing**", example: "She **isn't playing** chess.", uz: "U shaxmat oʻynamayapti." },
            { form: "?", formula: "**Am / Is / Are** + subject + verb**-ing**?", example: "**Is** she **playing** chess?", uz: "U shaxmat oʻynayaptimi?" },
          ],
        },
        {
          t: "table",
          caption: ["The two formulas side by side", "Ikki formula yonma-yon"],
          head: ["", "Present Simple", "Present Continuous"],
          rows: [
            ["➕", "Subject + V1(**-s**)", "Subject + **am / is / are** + V**-ing**"],
            ["➖", "Subject + **don't / doesn't** + V1", "Subject + **am not / isn't / aren't** + V**-ing**"],
            ["❓", "**Do / Does** + subject + V1?", "**Am / Is / Are** + subject + V**-ing**?"],
          ],
        },
        {
          t: "p",
          en: "**1. Subject** = *who* does the action: **I, you, he, she, it, we, they**, or a name or a person: **Malika, my brother, the children**. This part is **the same** in both tenses.",
          uz: "**1. Ega (subject)** – ishni *kim* qilishi: **I, you, he, she, it, we, they** yoki ism, odam: **Malika, my brother, the children**. Bu qism ikkala zamonda ham **bir xil**.",
        },
        {
          t: "p",
          en: "**2. The helper verb.** This is the **biggest difference**. The present simple uses **do / does**, but **only** in negatives and questions. A positive sentence has **no helper**: *She plays.* The present continuous **always** needs **am / is / are**, in all three forms: *She **is** playing. She **isn't** playing. **Is** she playing?*",
          uz: "**2. Yordamchi feʼl (helper verb).** Bu – **eng katta farq**. Present Simple **do / does** ni ishlatadi, lekin **faqat** inkor va soʻroq gaplarda. Darak gapda **yordamchi feʼl yoʻq**: *She plays.* Present Continuous esa uchala shaklda ham **doim** **am / is / are** ni talab qiladi: *She is playing. She isn't playing. Is she playing?*",
        },
        {
          t: "p",
          en: "**3. The main verb.** In the present simple, it is **V1**, the verb as it is in the dictionary (in a positive sentence, he / she / it add **-s**). In the present continuous, the main verb **always** ends in **-ing**.",
          uz: "**3. Asosiy feʼl.** Present Simple da u **1-shaklda (V1)**, yaʼni lugʻatdagi koʻrinishida boʻladi (darak gapda he / she / it uchun **-s** qoʻshiladi). Present Continuous da asosiy feʼl **doim** **-ing** bilan tugaydi.",
        },
        {
          t: "note",
          tone: "rule",
          en: "**One word or two?** A positive present simple verb is **one word**: *She **plays**.* A present continuous verb is **always two parts**: **am / is / are** + **-ing**. If one part is missing, the sentence is broken: ~~She playing.~~ ~~She is play.~~",
          uz: "**Bitta soʻzmi yoki ikkita?** Present Simple darak gapida feʼl **bitta soʻz**: *She plays.* Present Continuous da feʼl **doim ikki qismli**: **am / is / are** + **-ing**. Bir qismi tushib qolsa, gap buziladi: ~~She playing.~~ ~~She is play.~~",
        },
        {
          t: "table",
          caption: ["Quick reminder: spelling", "Qisqa eslatma: imlo"],
          head: ["Verb ends in…", "Present Simple (he / she / it)", "Present Continuous (-ing)"],
          rows: [
            ["most verbs", "work → work**s**", "work → work**ing**"],
            ["-e", "make → make**s**", "make → mak**ing** (the -e goes)"],
            ["-ch, -sh, -s, -x, -o", "watch → watch**es** · go → go**es**", "watch → watch**ing** · go → go**ing**"],
            ["consonant + y", "study → stud**ies**", "study → study**ing** (the y stays)"],
            ["vowel + y", "play → play**s**", "play → play**ing**"],
            ["1 vowel + 1 consonant (short verb)", "swim → swim**s**", "swim → swi**mming** (double the m)"],
            ["have", "have → **has**", "have → hav**ing**"],
          ],
        },
        {
          t: "p",
          en: "You learned these spelling rules in lessons 2 and 3. Look how they are different: *study* → stud**ies** but study**ing**; *make* → make**s** but mak**ing**.",
          uz: "Bu imlo qoidalarini 2- va 3-darslarda oʻrgangansiz. Farqiga qarang: *study* → stud**ies**, lekin study**ing**; *make* → make**s**, lekin mak**ing**.",
        },
      ],
    },

    /* ───────────── 3. Positive → Negative → Question ───────────── */
    {
      id: "forms",
      title: ["Positive → Negative → Question, side by side", "Darak → Inkor → Soʻroq, yonma-yon"],
      blocks: [
        {
          t: "words",
          items: [
            ["positive", "darak gap"],
            ["negative", "inkor gap"],
            ["question", "soʻroq gap"],
            ["contraction", "qisqartma (isn't, don't)"],
            ["front", "gapning boshi"],
            ["move", "koʻchmoq, oʻtmoq"],
            ["goes back", "qaytadi"],
            ["mix", "aralashtirmoq"],
          ],
        },
        {
          t: "table",
          caption: ["➕ Positive: who gets what?", "➕ Darak gap: kimga nima?"],
          head: ["", "I", "you / we / they", "he / she / it"],
          rows: [
            ["Simple", "I **work**.", "They **work**.", "She **works**."],
            ["Continuous", "I **am** working.", "They **are** working.", "She **is** working."],
            ["🇺🇿", "ishlayman / ishlayapman", "ishlashadi / ishlashyapti", "ishlaydi / ishlayapti"],
          ],
        },
        {
          t: "example",
          en: "Javohir **gets up** at seven every day.",
          uz: "Javohir har kuni soat yettida turadi.",
          why: [
            "*every day* = a habit → present simple. Javohir = he, so the verb gets **-s**: get**s** up.",
            "*every day* (har kuni) – odat → Present Simple. Javohir = he, shuning uchun feʼlga **-s** qoʻshiladi: get**s** up.",
          ],
        },
        {
          t: "example",
          en: "Javohir **is getting up** now. He's late!",
          uz: "Javohir hozir oʻrnidan turyapti. U kech qoldi!",
          why: [
            "*now* → present continuous: **is** (for he) + get**ting** (short verb, so we double the t).",
            "*now* (hozir) → Present Continuous: **is** (he uchun) + get**ting** (qisqa feʼl, shuning uchun t ikkilanadi).",
          ],
        },
        {
          t: "steps",
          title: ["➖ How to make a negative", "➖ Inkor gapni qanday tuzamiz"],
          en: [
            "Look at the sentence. Is there **am / is / are** + -ing? Then it's the present continuous.",
            "**Continuous:** just add **not** after am / is / are: *is playing* → *isn't playing*. Nothing else changes.",
            "**Simple** (no am / is / are): add **don't / doesn't** after the subject, and the verb goes back to **V1**: *plays* → *doesn't play*.",
          ],
          uz: [
            "Gapga qarang. Unda **am / is / are** + -ing bormi? Unda bu Present Continuous.",
            "**Continuous:** am / is / are dan keyin **not** qoʻshing, xolos: *is playing* → *isn't playing*. Boshqa hech narsa oʻzgarmaydi.",
            "**Simple** (am / is / are yoʻq): egadan keyin **don't / doesn't** qoʻshing, feʼl esa **1-shaklga** qaytadi: *plays* → *doesn't play*.",
          ],
        },
        {
          t: "example",
          en: "I **don't eat** meat.",
          uz: "Men goʻsht yemayman.",
          why: [
            "This is a fact about me, always true → simple. **don't** + V1 **eat**.",
            "Bu men haqimdagi fakt, doim rost → Simple. **don't** + 1-shakl **eat**.",
          ],
        },
        {
          t: "example",
          en: "I'**m not eating** now. I'm not hungry.",
          uz: "Hozir ovqat yemayapman. Qornim och emas.",
          why: [
            "*now* → continuous. **I'm not** + eat**ing**. Remember: there is no ~~I amn't~~.",
            "*now* → Continuous. **I'm not** + eat**ing**. Esda tuting: ~~I amn't~~ degan shakl yoʻq.",
          ],
        },
        {
          t: "example",
          en: "Malika **doesn't watch** TV in the morning. Right now she **isn't watching** TV, she's reading.",
          uz: "Malika ertalab televizor koʻrmaydi. Hozir u televizor koʻrmayapti, kitob oʻqiyapti.",
          why: [
            "*in the morning* = every morning, a habit → **doesn't watch**. *Right now* → **isn't watching**.",
            "*in the morning* – har kuni ertalab, odat → **doesn't watch**. *Right now* (ayni hozir) → **isn't watching**.",
          ],
        },
        {
          t: "steps",
          title: ["❓ How to make a question", "❓ Soʻroq gapni qanday tuzamiz"],
          en: [
            "**Continuous:** **Am / Is / Are** moves to the front, before the subject: *She is playing.* → ***Is** she playing?*",
            "**Simple:** put **Do / Does** at the front, before the subject, and the verb goes back to **V1**: *She plays.* → ***Does** she **play**?*",
          ],
          uz: [
            "**Continuous:** **Am / Is / Are** gap boshiga, egadan oldinga chiqadi: *She is playing.* → *Is she playing?*",
            "**Simple:** gap boshiga, egadan oldin **Do / Does** qoʻying, feʼl esa **1-shaklga** qaytadi: *She plays.* → *Does she play?*",
          ],
        },
        {
          t: "example",
          en: "**Do** you **play** tennis?",
          uz: "Tennis oʻynaysanmi?",
          why: [
            "We ask about your life in general (a hobby, a habit), not about this minute → **Do** + you + V1.",
            "Bu savol umuman hayoting haqida (sevimli mashgʻulot, odat), aynan shu daqiqa haqida emas → **Do** + you + 1-shakl.",
          ],
        },
        {
          t: "example",
          en: "**Are** you **playing** tennis now?",
          uz: "Hozir tennis oʻynayapsanmi?",
          why: [
            "*now* → we ask about this moment → **Are** + you + play**ing**.",
            "*now* → aynan shu payt haqida soʻrayapmiz → **Are** + you + play**ing**.",
          ],
        },
        {
          t: "example",
          en: "**Does** your dad **work** on Saturdays? **Is** he **working** today?",
          uz: "Dadang shanba kunlari ishlaydimi? U bugun ishlayaptimi?",
          why: [
            "*on Saturdays* = every Saturday, a routine → **Does … work**. *today* = only today → **Is … working**.",
            "*on Saturdays* – har shanba, odatiy tartib → **Does … work**. *today* – faqat bugun → **Is … working**.",
          ],
        },
        {
          t: "table",
          caption: ["Which helper goes with which verb?", "Qaysi yordamchi feʼl qaysi feʼl bilan keladi?"],
          head: ["Helper", "Main verb", "✅ Right", "❌ Wrong"],
          rows: [
            ["**do / does / don't / doesn't**", "V1 (play, eat, go)", "**Does** she **play**? · She **doesn't play**.", "~~Does she playing?~~ · ~~She doesn't playing.~~"],
            ["**am / is / are** (+ not)", "V-ing (playing, eating)", "**Is** she **playing**? · She **isn't playing**.", "~~Is she play?~~ · ~~She isn't play.~~"],
          ],
        },
        {
          t: "diff",
          en: [
            "**Present simple:** the helper **do / does** appears **only** in the negative and the question. The positive has no helper: *She plays.*",
            "**Present continuous:** the helper **am / is / are** is **always** there, in all three forms.",
            "**Negative:** simple → **don't / doesn't + V1**. Continuous → **am not / isn't / aren't + -ing**.",
            "**Question:** simple → **Do / Does** comes to the front. Continuous → **Am / Is / Are** moves to the front.",
            "**Never mix them.** *do / does* goes with **V1**. *am / is / are* goes with **-ing**. ~~Does she playing?~~ and ~~Is she play?~~ are both wrong.",
            "**The -s:** in the simple, *does* and *doesn't* take the -s, so the verb has none: *She plays* → *Does she **play**?* In the continuous there is no -s at all.",
          ],
          uz: [
            "**Present Simple:** yordamchi feʼl **do / does** **faqat** inkor va soʻroq gapda chiqadi. Darak gapda yordamchi feʼl yoʻq: *She plays.*",
            "**Present Continuous:** yordamchi feʼl **am / is / are** uchala shaklda ham **doim** bor.",
            "**Inkor:** Simple → **don't / doesn't + V1**. Continuous → **am not / isn't / aren't + -ing**.",
            "**Soʻroq:** Simple → gap boshiga **Do / Does** keladi. Continuous → **Am / Is / Are** gap boshiga chiqadi.",
            "**Ularni hech qachon aralashtirmang.** *do / does* **1-shakl** bilan keladi. *am / is / are* **-ing** bilan keladi. ~~Does she playing?~~ ham, ~~Is she play?~~ ham xato.",
            "**-s haqida:** Simple da -s ni *does* va *doesn't* oʻziga oladi, shuning uchun feʼlda -s qolmaydi: *She plays* → *Does she play?* Continuous da esa -s umuman yoʻq.",
          ],
        },
      ],
    },

    /* ───────────── 4. Questions with both tenses ───────────── */
    {
      id: "more",
      title: ["Questions with both tenses: short answers and wh- questions", "Ikkala zamonda savollar: qisqa javoblar va soʻroq soʻzli savollar"],
      blocks: [
        {
          t: "words",
          items: [
            ["short answer", "qisqa javob"],
            ["question word", "soʻroq soʻzi"],
            ["job", "kasb, ish"],
            ["how often", "qanchalik tez-tez"],
            ["repeat", "takrorlamoq"],
            ["helper", "yordamchi (feʼl)"],
          ],
        },
        {
          t: "p",
          en: "**Short answers use the same helper as the question.** If the question starts with *Do / Does*, answer with *do / does*. If it starts with *Am / Is / Are*, answer with *am / is / are*. We don't repeat the main verb.",
          uz: "**Qisqa javobda savoldagi yordamchi feʼl ishlatiladi.** Savol *Do / Does* bilan boshlansa, javob *do / does* bilan. *Am / Is / Are* bilan boshlansa, javob *am / is / are* bilan. Asosiy feʼl takrorlanmaydi.",
        },
        {
          t: "table",
          caption: ["Short answers", "Qisqa javoblar"],
          head: ["Question", "✅ Yes", "❌ No", "🇺🇿"],
          rows: [
            ["**Do** you like tea?", "Yes, I **do**.", "No, I **don't**.", "Choy yoqadimi? – Ha. / Yoʻq."],
            ["**Does** Aziz play chess?", "Yes, he **does**.", "No, he **doesn't**.", "Aziz shaxmat oʻynaydimi? – Ha, oʻynaydi. / Yoʻq, oʻynamaydi."],
            ["**Are** you listening?", "Yes, I **am**.", "No, I'**m not**.", "Eshityapsanmi? – Ha, eshityapman. / Yoʻq."],
            ["**Is** it raining?", "Yes, it **is**.", "No, it **isn't**.", "Yomgʻir yogʻyaptimi? – Ha, yogʻyapti. / Yoʻq, yogʻmayapti."],
            ["**Are** they sleeping?", "Yes, they **are**.", "No, they **aren't**.", "Ular uxlayaptimi? – Ha, uxlayapti. / Yoʻq, uxlamayapti."],
          ],
        },
        {
          t: "note",
          tone: "warn",
          en: "In a **Yes** short answer, don't shorten *am / is / are*: *Yes, I **am**.* (not ~~Yes, I'm.~~) · *Yes, she **is**.* (not ~~Yes, she's.~~) In a **No** answer, short forms are fine: *No, I'm not. No, she isn't.*",
          uz: "**Ha** deb qisqa javob berganda *am / is / are* ni qisqartirmang: *Yes, I am.* (~~Yes, I'm.~~ emas) · *Yes, she is.* (~~Yes, she's.~~ emas). **Yoʻq** javobida esa qisqa shakl toʻgʻri: *No, I'm not. No, she isn't.*",
        },
        {
          t: "p",
          en: "**Wh- questions** (Where…? What…? How often…?) work the same way. The **question word comes first**, then the normal question: *do / does + subject + V1* or *am / is / are + subject + -ing*.",
          uz: "**Soʻroq soʻzli savollar** (Where…? What…? How often…?) ham xuddi shunday tuziladi. **Soʻroq soʻzi birinchi keladi**, keyin oddiy savol: *do / does + ega + V1* yoki *am / is / are + ega + -ing*.",
        },
        {
          t: "table",
          caption: ["Wh- questions: present simple", "Soʻroq soʻzli savollar: Present Simple"],
          head: ["Question word", "do / does", "Subject", "V1", "The rest", "🇺🇿"],
          rows: [
            ["**Where**", "do", "you", "**live**?", "", "Qayerda yashaysan?"],
            ["**What**", "does", "Malika", "**eat**", "for breakfast?", "Malika nonushtaga nima yeydi?"],
            ["**How often**", "do", "you", "**play**", "football?", "Qanchalik tez-tez futbol oʻynaysan?"],
            ["**When**", "does", "the lesson", "**start**?", "", "Dars qachon boshlanadi?"],
          ],
        },
        {
          t: "table",
          caption: ["Wh- questions: present continuous", "Soʻroq soʻzli savollar: Present Continuous"],
          head: ["Question word", "am / is / are", "Subject", "V-ing", "The rest", "🇺🇿"],
          rows: [
            ["**What**", "are", "you", "**doing**?", "", "Nima qilyapsan?"],
            ["**Where**", "is", "Aziz", "**going**?", "", "Aziz qayerga ketyapti?"],
            ["**Why**", "are", "they", "**laughing**?", "", "Ular nega kulyapti?"],
            ["**Who**", "are", "you", "**waiting**", "for?", "Kimni kutyapsan?"],
          ],
        },
        {
          t: "example",
          en: "“What **do** you **do**?” “I'm a doctor.”",
          uz: "– Kasbingiz nima? – Men shifokorman.",
          why: [
            "This question asks about your **job**, your life in general. It has two *do*s: the first is the **helper**, the second is the main verb *do* (qilmoq).",
            "Bu savol **kasbingiz**, yaʼni umuman hayotingiz haqida. Unda ikkita *do* bor: birinchisi – **yordamchi feʼl**, ikkinchisi – asosiy feʼl *do* (qilmoq).",
          ],
        },
        {
          t: "example",
          en: "“What **are** you **doing**?” “I'm writing a message.”",
          uz: "– Nima qilyapsan? – Xabar yozyapman.",
          why: [
            "This question asks about **this moment**. It's like the Uzbek *Nima qilyapsan?* → present continuous.",
            "Bu savol **aynan shu payt** haqida. U oʻzbekcha *Nima qilyapsan?* ga toʻgʻri keladi → Present Continuous.",
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "*What do you do?* ≠ *What are you doing?* The first one is about your **job**. The second one is about **now**. If your friend calls you and asks *What do you do?*, he wants to know your job, not what you're doing!",
          uz: "*What do you do?* ≠ *What are you doing?* Birinchisi **kasbingiz** haqida. Ikkinchisi **hozir** haqida. Doʻstingiz qoʻngʻiroq qilib *What do you do?* desa, u hozir nima qilayotganingizni emas, kasbingizni soʻrayapti!",
        },
        {
          t: "note",
          tone: "rule",
          en: "*How often…?* asks about habits, so it **always** takes the present simple: *How often **do** you **visit** your grandma?* – *Every Sunday.*",
          uz: "*How often…?* (qanchalik tez-tez…?) odatlar haqida soʻraydi, shuning uchun **doim** Present Simple bilan keladi: *How often do you visit your grandma?* – *Every Sunday.* (Buvingnikiga qanchalik tez-tez borasan? – Har yakshanba.)",
        },
      ],
    },

    /* ───────────── 5. Exceptions: state verbs ───────────── */
    {
      id: "exceptions",
      title: ["Exceptions: verbs that don't like -ing", "Istisnolar: -ing ni yoqtirmaydigan feʼllar"],
      blocks: [
        {
          t: "words",
          items: [
            ["action verb", "harakat feʼli"],
            ["state verb", "holat feʼli"],
            ["state", "holat"],
            ["feeling", "his-tuygʻu"],
            ["opinion", "fikr"],
            ["own", "egalik qilmoq, …ga ega boʻlmoq"],
            ["belong", "tegishli boʻlmoq"],
            ["believe", "ishonmoq"],
            ["mean", "anglatmoq"],
            ["meaning", "maʼno"],
          ],
        },
        {
          t: "p",
          en: "Most verbs are **action verbs**: *run, eat, write, play, cook*. You can **see** these actions happen. They start, go on for some time, and stop. Action verbs are happy in **both** tenses.",
          uz: "Feʼllarning koʻpchiligi – **harakat feʼllari (action verbs)**: *run, eat, write, play, cook*. Bu harakatlar sodir boʻlayotganini **koʻrish** mumkin. Ular boshlanadi, bir muddat davom etadi va tugaydi. Harakat feʼllari **ikkala** zamonda ham bemalol ishlatiladi.",
        },
        {
          t: "p",
          en: "But some verbs are **state verbs**. They are not actions. They tell us what you **feel, want, think, know or have**. A state is not 'in progress', it just *is*. So state verbs usually **don't take -ing**, even when we mean **now**.",
          uz: "Lekin baʼzi feʼllar – **holat feʼllari (state verbs)**. Ular harakat emas. Ular nimani **his qilishingiz, xohlashingiz, oʻylashingiz, bilishingiz yoki nimaga ega ekaningizni** bildiradi. Holat 'davom etayotgan' boʻlmaydi, u shunchaki *bor*. Shuning uchun holat feʼllari odatda **-ing olmaydi**, hatto **hozir** haqida gapirsak ham.",
        },
        {
          t: "example",
          en: "I **know** the answer now.",
          uz: "Endi javobni bilaman.",
          why: [
            "*now* is in the sentence, but **know** is a state verb, so it stays in the present simple. Not ~~I am knowing~~.",
            "Gapda *now* bor, lekin **know** (bilmoq) – holat feʼli, shuning uchun Present Simple da qoladi. ~~I am knowing~~ emas.",
          ],
        },
        {
          t: "example",
          en: "Aziz **wants** a new bike.",
          uz: "Aziz yangi velosiped xohlaydi.",
          why: [
            "Wanting is a feeling inside you, not an action. **want** is a state verb → **wants**, not ~~is wanting~~.",
            "Xohlash – ichingizdagi tuygʻu, harakat emas. **want** – holat feʼli → **wants**, ~~is wanting~~ emas.",
          ],
        },
        {
          t: "table",
          caption: ["The most common state verbs", "Eng koʻp uchraydigan holat feʼllari"],
          head: ["Group", "Verbs", "Example", "🇺🇿"],
          rows: [
            ["Likes and feelings", "like, love, hate, prefer", "I **love** this song.", "Bu qoʻshiqni juda yaxshi koʻraman."],
            ["Wanting and needing", "want, need", "We **need** help.", "Bizga yordam kerak."],
            ["Thinking and knowing", "know, understand, believe, remember, forget, mean", "What **does** this word **mean**?", "Bu soʻz nimani anglatadi?"],
            ["Having", "have (= own), own, belong", "This pen **belongs** to Malika.", "Bu ruchka Malikaniki."],
            ["Senses", "see, hear", "I **hear** music.", "Musiqa eshityapman."],
            ["Other", "cost, seem", "This bag **costs** 50,000 soʻm.", "Bu sumka 50 000 soʻm turadi."],
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "**A quick test:** can you watch it happen? You can watch someone **eat**, **run** or **write**. You can't watch someone **know**, **want** or **believe**. If you can't watch it, it is probably a state verb.",
          uz: "**Tezkor sinov:** buni koʻz bilan kuzatish mumkinmi? Birovning **ovqat yeyotganini**, **yugurayotganini**, **yozayotganini** koʻrish mumkin. Lekin birovning **bilayotganini**, **xohlayotganini**, **ishonayotganini** koʻra olmaysiz. Koʻrib boʻlmasa, demak bu, ehtimol, holat feʼli.",
        },
        {
          t: "p",
          en: "**Verbs with two meanings.** A few verbs can be a **state** or an **action**. The **meaning** decides. With the state meaning → present simple. With the action meaning → it can be continuous.",
          uz: "**Ikki maʼnoli feʼllar.** Baʼzi feʼllar ham **holat**, ham **harakat** boʻlishi mumkin. Qaysi biri ekanini **maʼno** hal qiladi. Holat maʼnosida → Present Simple. Harakat maʼnosida → Continuous boʻlishi mumkin.",
        },
        {
          t: "table",
          caption: ["Same verb, two meanings", "Bitta feʼl, ikki maʼno"],
          head: ["Verb", "State → simple", "Action → continuous"],
          rows: [
            ["**think**", "I **think** it's a good idea. (= my opinion)", "I'**m thinking** about the test. (= my brain is working on it)"],
            ["**have**", "I **have** a dog. (= I own it)", "I'**m having** lunch / a shower / fun. (= eating, doing)"],
            ["**see**", "I **see** a bird. · I **see** what you mean. (= eyes / understand)", "Dilnoza **is seeing** the doctor right now. (= she is with the doctor)"],
            ["**taste**", "This soup **tastes** great. (= its taste)", "Mum **is tasting** the soup. (= trying it)"],
          ],
        },
        {
          t: "example",
          en: "I **think** Malika is right.",
          uz: "Menimcha, Malika haq.",
          why: [
            "Here *think* = my **opinion**. An opinion is a state → present simple: **think**.",
            "Bu yerda *think* – mening **fikrim**. Fikr – holat → Present Simple: **think**.",
          ],
        },
        {
          t: "example",
          en: "Be quiet, please. I'**m thinking**.",
          uz: "Iltimos, jim boʻl. Oʻylayapman.",
          why: [
            "Here *think* = my brain is **working** on something, right now. That's an action → continuous: **'m thinking**.",
            "Bu yerda *think* – miyam hozir biror narsa ustida **ishlayapti**. Bu harakat → Continuous: **'m thinking**.",
          ],
        },
        {
          t: "example",
          en: "Aziz **has** two sisters.",
          uz: "Azizning ikkita singlisi bor.",
          why: [
            "*have* = he has them in his family (like *own*). That's a state → **has**. Never ~~is having two sisters~~.",
            "*have* – uning oilasida bor (ega boʻlish maʼnosida). Bu holat → **has**. Hech qachon ~~is having two sisters~~ emas.",
          ],
        },
        {
          t: "example",
          en: "Aziz **is having** breakfast.",
          uz: "Aziz nonushta qilyapti.",
          why: [
            "*have breakfast* = eat breakfast. Eating is an action, happening now → continuous: **is having**.",
            "*have breakfast* – nonushta qilmoq. Ovqatlanish – harakat, hozir boʻlyapti → Continuous: **is having**.",
          ],
        },
        {
          t: "example",
          en: "Dilnoza can't talk now. She **is seeing** the doctor.",
          uz: "Dilnoza hozir gaplasha olmaydi. U shifokor qabulida.",
          why: [
            "Here *see the doctor* = visit, be with the doctor. That's an action, happening now → **is seeing**. But *I **see** a bird* (with my eyes) stays simple.",
            "Bu yerda *see the doctor* – shifokor qabuliga kirmoq. Bu harakat, hozir boʻlyapti → **is seeing**. Lekin *I see a bird* (koʻzim bilan koʻryapman) – Simple da qoladi.",
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**have** = own, family, illness (*I have a cat. She has a cold.*) → **never -ing**. **have** + food, drink, a shower, fun, a lesson (*having lunch, having fun*) → **can be -ing**.",
          uz: "**have** – ega boʻlish, oila, kasallik (*I have a cat. She has a cold.*) maʼnosida → **hech qachon -ing olmaydi**. **have** + ovqat, ichimlik, dush, kayf, dars (*having lunch, having fun*) → **-ing olishi mumkin**.",
        },
      ],
    },

    /* ───────────── 6. When we use which ───────────── */
    {
      id: "use",
      title: ["When to use which: the big difference", "Qaysi birini qachon ishlatamiz: asosiy farq"],
      blocks: [
        {
          t: "words",
          items: [
            ["routine", "kundalik tartib"],
            ["permanent", "doimiy"],
            ["temporary", "vaqtincha"],
            ["in progress", "davom etayotgan"],
            ["period", "davr, muddat"],
            ["change", "oʻzgarish"],
            ["timetable", "jadval (dars, poyezd jadvali)"],
          ],
        },
        {
          t: "p",
          en: "Here are the uses, in pairs. In each pair, look at **the clue**: the word or the idea that decides the tense.",
          uz: "Mana ishlatilish holatlari, juft-juft qilib. Har bir juftlikda **ishoraga (clue)** qarang: zamonni hal qiladigan soʻz yoki maʼnoga.",
        },
        {
          t: "p",
          en: "**1. Habits and routines ↔ right now.**",
          uz: "**1. Odat va kundalik tartib ↔ ayni hozir.**",
        },
        {
          t: "example",
          en: "I **walk** to school every day.",
          uz: "Har kuni maktabga piyoda boraman.",
          why: [
            "Clue: *every day*. It happens again and again → simple.",
            "Ishora: *every day* (har kuni). Bu qayta-qayta boʻladi → Simple.",
          ],
        },
        {
          t: "example",
          en: "I can't talk now. I'**m walking** to school.",
          uz: "Hozir gaplasha olmayman. Maktabga ketyapman.",
          why: [
            "Clue: *now*. I am in the middle of it, on the street → continuous.",
            "Ishora: *now* (hozir). Men buning oʻrtasidaman, koʻchada ketyapman → Continuous.",
          ],
        },
        {
          t: "p",
          en: "**2. Facts (always true) ↔ what we can see now.**",
          uz: "**2. Faktlar (doim rost) ↔ hozir koʻrib turgan narsamiz.**",
        },
        {
          t: "example",
          en: "The sun **rises** in the east.",
          uz: "Quyosh sharqdan chiqadi.",
          why: [
            "Clue: it's a fact about the world. It is true every day → simple.",
            "Ishora: bu dunyo haqidagi fakt. U har kuni rost → Simple.",
          ],
        },
        {
          t: "example",
          en: "Look! The sun **is rising**. It's so beautiful!",
          uz: "Qara! Quyosh chiqyapti. Juda chiroyli!",
          why: [
            "Clue: *Look!* We are watching it at this moment → continuous.",
            "Ishora: *Look!* (Qara!). Biz buni aynan shu payt koʻryapmiz → Continuous.",
          ],
        },
        {
          t: "p",
          en: "**3. Permanent ↔ temporary (only for a while).**",
          uz: "**3. Doimiy ↔ vaqtincha (faqat bir muddat).**",
        },
        {
          t: "example",
          en: "My dad **works** in a bank in Tashkent.",
          uz: "Dadam Toshkentdagi bankda ishlaydi.",
          why: [
            "This is his normal job, for a long time → permanent → simple.",
            "Bu uning odatiy, uzoq muddatli ishi → doimiy → Simple.",
          ],
        },
        {
          t: "example",
          en: "This month my dad **is working** in Samarkand.",
          uz: "Shu oy dadam Samarqandda ishlayapti.",
          why: [
            "Clue: *this month*. It's only for a short time, then he comes back → temporary → continuous.",
            "Ishora: *this month* (shu oy). Bu faqat qisqa muddatga, keyin u qaytib keladi → vaqtincha → Continuous.",
          ],
        },
        {
          t: "p",
          en: "**4. The usual ↔ a change today.** One sentence can have **both** tenses.",
          uz: "**4. Odatdagi holat ↔ bugungi oʻzgarish.** Bitta gapda **ikkala** zamon ham boʻlishi mumkin.",
        },
        {
          t: "example",
          en: "Dilnoza usually **wears** a school uniform, but today she **is wearing** a dress. It's her birthday.",
          uz: "Dilnoza odatda maktab formasini kiyadi, lekin bugun koʻylak kiygan. Bugun uning tugʻilgan kuni.",
          why: [
            "Clues: *usually* → the habit → **wears**. *today* → the change, only for today → **is wearing**.",
            "Ishoralar: *usually* (odatda) → odat → **wears**. *today* (bugun) → faqat bugungi oʻzgarish → **is wearing**.",
          ],
        },
        {
          t: "p",
          en: "**5. In progress these days (not this second).** The continuous is also for things around now, in this period of our life, even if we aren't doing them at this exact second.",
          uz: "**5. Shu kunlarda davom etayotgan ishlar (aynan shu soniyada emas).** Continuous hozirgi davrda, hayotimizning shu bosqichida boʻlayotgan ishlar uchun ham ishlatiladi, hatto biz ularni aynan shu soniyada qilmayotgan boʻlsak ham.",
        },
        {
          t: "example",
          en: "Javohir **is learning** to swim these days.",
          uz: "Javohir shu kunlarda suzishni oʻrganyapti.",
          why: [
            "Clue: *these days*. Javohir isn't in the pool right now. But learning to swim is happening in this period, and it will end → continuous.",
            "Ishora: *these days* (shu kunlarda). Javohir hozir basseynda emas. Lekin suzishni oʻrganish shu davrda boʻlyapti va bir kun tugaydi → Continuous.",
          ],
        },
        {
          t: "p",
          en: "**6. Timetables → present simple.** Lessons, buses, trains and films that start at a fixed time.",
          uz: "**6. Jadvallar → Present Simple.** Belgilangan vaqtda boshlanadigan darslar, avtobuslar, poyezdlar va filmlar.",
        },
        {
          t: "example",
          en: "Our English lesson **starts** at nine.",
          uz: "Ingliz tili darsimiz soat toʻqqizda boshlanadi.",
          why: [
            "It's on the timetable. It's the same every week → simple.",
            "Bu jadvalda yozilgan. Har hafta bir xil → Simple.",
          ],
        },
        {
          t: "diff",
          en: [
            "**Present simple = the general picture.** Habits (*every day*), routines, facts (*water boils*), permanent things (*I live in Bukhara*), timetables.",
            "**Present continuous = the picture now.** Actions happening at this moment (*Look!*), or around now, only for a while (*this week, these days, today*).",
            "Ask yourself two questions: **1) Is it happening now, or only for a while?** → continuous. **2) Is it a habit, a fact, or always true?** → simple.",
            "One sentence can have both: *I usually **drink** tea, but today I'**m drinking** coffee.* The habit = simple. The change today = continuous.",
            "**State verbs** (know, like, want, need…) stay simple, even with *now*: *I **understand** now.*",
          ],
          uz: [
            "**Present Simple = umumiy manzara.** Odatlar (*every day*), kundalik tartib, faktlar (*water boils*), doimiy narsalar (*I live in Bukhara*), jadvallar.",
            "**Present Continuous = hozirgi manzara.** Aynan shu payt boʻlayotgan ishlar (*Look!*) yoki hozirgi davrda, faqat bir muddat boʻlayotgan ishlar (*this week, these days, today*).",
            "Oʻzingizga ikki savol bering: **1) Bu hozir yoki faqat bir muddat boʻlyaptimi?** → Continuous. **2) Bu odatmi, faktmi yoki doim rostmi?** → Simple.",
            "Bitta gapda ikkalasi ham boʻlishi mumkin: *I usually drink tea, but today I'm drinking coffee.* (Odatda choy ichaman, lekin bugun qahva ichyapman.) Odat – Simple. Bugungi oʻzgarish – Continuous.",
            "**Holat feʼllari** (know, like, want, need…) *now* bilan ham Simple da qoladi: *I understand now.* (Endi tushundim / tushunaman.)",
          ],
        },
      ],
    },

    /* ───────────── 7. Signal words ───────────── */
    {
      id: "signals",
      title: ["Signal words: clues that help you choose", "Belgi soʻzlar: tanlashga yordam beradigan ishoralar"],
      blocks: [
        {
          t: "words",
          items: [
            ["signal word", "belgi soʻz"],
            ["clue", "ishora"],
            ["at the moment", "ayni paytda"],
            ["these days", "shu kunlarda"],
            ["currently", "hozirda"],
            ["once / twice", "bir marta / ikki marta"],
            ["rarely", "kamdan-kam"],
            ["hurry up", "shoshil, tezroq"],
          ],
        },
        {
          t: "p",
          en: "These words are **clues**. When you see them, they tell you which tense to use. Learn them **in pairs**.",
          uz: "Bu soʻzlar – **ishoralar**. Ularni koʻrsangiz, qaysi zamonni ishlatish kerakligini bilib olasiz. Ularni **juft-juft** qilib yodlang.",
        },
        {
          t: "table",
          caption: ["Signal word pairs", "Belgi soʻzlar juftligi"],
          head: ["Present Simple", "🇺🇿", "Present Continuous", "🇺🇿"],
          rows: [
            ["**every** day / week / Sunday", "har kuni / har hafta / har yakshanba", "**now**, **right now**", "hozir, ayni hozir"],
            ["**usually**", "odatda", "**at the moment**", "ayni paytda"],
            ["**always**", "doim", "**today**", "bugun"],
            ["**often**, **sometimes**", "tez-tez, baʼzan", "**this week / this month**", "shu hafta / shu oy"],
            ["**never**, **rarely**", "hech qachon, kamdan-kam", "**these days**", "shu kunlarda"],
            ["**on** Mondays, **at** weekends", "dushanba kunlari, dam olish kunlari", "**Look!** **Listen!**", "Qara! Eshit!"],
            ["**once** a week, **twice** a year", "haftada bir marta, yilda ikki marta", "**Be quiet!** **Hurry up!**", "Jim boʻl! Shoshil!"],
            ["**How often…?**", "Qanchalik tez-tez…?", "**currently**", "hozirda"],
          ],
        },
        {
          t: "example",
          en: "Aziz **usually walks** to school, but **today** he **is taking** the bus.",
          uz: "Aziz odatda maktabga piyoda boradi, lekin bugun avtobusda ketyapti.",
          why: [
            "Two clues, two tenses: *usually* → **walks** (habit). *today* → **is taking** (a change, only today).",
            "Ikki ishora, ikki zamon: *usually* → **walks** (odat). *today* → **is taking** (oʻzgarish, faqat bugun).",
          ],
        },
        {
          t: "example",
          en: "It **often snows** in January. **Look!** It **is snowing**!",
          uz: "Yanvarda tez-tez qor yogʻadi. Qara! Qor yogʻyapti!",
          why: [
            "*often* → a fact about January, again and again → **snows**. *Look!* → at this moment → **is snowing**.",
            "*often* (tez-tez) → yanvar haqidagi fakt, qayta-qayta → **snows**. *Look!* (Qara!) → aynan shu payt → **is snowing**.",
          ],
        },
        {
          t: "example",
          en: "**Hurry up!** Everybody **is waiting** for you.",
          uz: "Shoshil! Hamma seni kutyapti.",
          why: [
            "*Hurry up!* means: they are waiting now, at this moment → **is waiting**. *Everybody* = he / she, so **is**.",
            "*Hurry up!* (Shoshil!) – ular hozir, aynan shu payt kutyapti → **is waiting**. *Everybody* (hamma) birlikda, shuning uchun **is**.",
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "**Where do they go?** *usually, always, often, sometimes, never* stand **before** the main verb: *She **usually walks**.* But they stand **after** *am / is / are*: *She **is always** happy.*",
          uz: "**Ular qayerda turadi?** *usually, always, often, sometimes, never* asosiy feʼldan **oldin** turadi: *She usually walks.* Lekin *am / is / are* dan **keyin** turadi: *She is always happy.*",
        },
        {
          t: "note",
          tone: "warn",
          en: "**Clues help, but the meaning decides.** If a continuous clue (*now*) meets a **state verb**, the state verb wins: *I **don't understand** this word **now**.* (not ~~I'm not understanding~~)",
          uz: "**Ishoralar yordam beradi, lekin hal qiluvchi – maʼno.** Agar Continuous ishorasi (*now*) **holat feʼli** bilan uchrashsa, holat feʼli yutadi: *I don't understand this word now.* (~~I'm not understanding~~ emas)",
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
            ["separate word", "alohida soʻz"],
            ["mix up", "adashtirmoq, chalkashtirmoq"],
            ["word for word", "soʻzma-soʻz"],
            ["trap", "tuzoq"],
            ["feeling", "sezgi, his"],
          ],
        },
        {
          t: "p",
          en: "**8a. The good news: Uzbek has the same two forms.** The Uzbek ending *-a / -y* (oʻqi**y**man) is like the present simple. The ending *-yap* (oʻqi**yap**man) is like the present continuous. So most of the time your Uzbek feeling is **right**: if in Uzbek you say *-yap*, English usually needs **-ing**.",
          uz: "**8a. Yaxshi xabar: oʻzbek tilida ham xuddi shu ikki shakl bor.** Oʻzbekcha *-a / -y* qoʻshimchasi (oʻqiyman) Present Simple ga oʻxshaydi. *-yap* qoʻshimchasi (oʻqiyapman) esa Present Continuous ga oʻxshaydi. Demak, koʻp hollarda oʻzbekcha sezgingiz **toʻgʻri** ishlaydi: oʻzbekchada *-yap* desangiz, inglizchada odatda **-ing** kerak boʻladi.",
        },
        {
          t: "table",
          caption: ["oʻqiyman or oʻqiyapman?", "oʻqiyman yoki oʻqiyapman?"],
          head: ["", "Uzbek", "English"],
          rows: [
            ["habit (I)", "Har kuni kitob **oʻqiyman**.", "I **read** books every day."],
            ["now (I)", "Hozir kitob **oʻqiyapman**.", "I **am reading** a book now."],
            ["habit (she)", "Malika har kuni kitob **oʻqiydi**.", "Malika **reads** books every day."],
            ["now (she)", "Malika hozir kitob **oʻqiyapti**.", "Malika **is reading** a book now."],
          ],
        },
        {
          t: "p",
          en: "Uzbek also has *oʻqiyotibman* and *oʻqimoqdaman*. They mean the same as *oʻqiyapman*, so in English they are also the present continuous: *I am reading*.",
          uz: "Oʻzbek tilida *oʻqiyotibman* va *oʻqimoqdaman* shakllari ham bor. Ular *oʻqiyapman* bilan bir xil maʼnoda, shuning uchun inglizchada ular ham Present Continuous boʻladi: *I am reading*.",
        },
        {
          t: "p",
          en: "**8b. English needs a separate helper word.** In Uzbek, *-yap* is **inside** the word, and the ending shows the person: oʻqiyap**man**, oʻqiyap**san**. In English, the continuous is **two words**: **am / is / are** + **-ing**. The helper shows the person. That's why Uzbek students often forget *am / is / are*: ~~I reading~~.",
          uz: "**8b. Inglizchada alohida yordamchi soʻz kerak.** Oʻzbekchada *-yap* soʻzning **ichida** boʻladi, shaxsni esa qoʻshimcha koʻrsatadi: oʻqiyap**man**, oʻqiyap**san**. Inglizchada Continuous **ikki soʻzdan** iborat: **am / is / are** + **-ing**. Shaxsni yordamchi feʼl koʻrsatadi. Shuning uchun oʻzbek oʻquvchilari koʻpincha *am / is / are* ni unutib qoʻyadi: ~~I reading~~.",
        },
        {
          t: "table",
          caption: ["One Uzbek word = two English words", "Bitta oʻzbekcha soʻz = ikkita inglizcha soʻz"],
          head: ["Uzbek", "English"],
          rows: [
            ["oʻqiyap**man**", "I **am** reading"],
            ["oʻqiyap**san**", "you **are** reading"],
            ["oʻqiyap**ti**", "he / she **is** reading"],
            ["oʻqiyap**miz**", "we **are** reading"],
            ["oʻqish**yapti**", "they **are** reading"],
          ],
        },
        {
          t: "p",
          en: "**8c. The big trap: -yap with feelings and thinking.** In Uzbek we often use *-yap* with verbs like *yoqmoq, tushunmoq, eshitmoq, ishonmoq*: *Menga yoqyapti. Tushunyapman.* But in English these are **state verbs**, so they stay **simple**. Don't translate word for word!",
          uz: "**8c. Katta tuzoq: his-tuygʻu va fikr feʼllari bilan -yap.** Oʻzbekchada *yoqmoq, tushunmoq, eshitmoq, ishonmoq* kabi feʼllar bilan koʻpincha *-yap* ishlatamiz: *Menga yoqyapti. Tushunyapman.* Lekin inglizchada bular **holat feʼllari**, shuning uchun ular **Simple** da qoladi. Soʻzma-soʻz tarjima qilmang!",
        },
        {
          t: "table",
          caption: ["Uzbek -yap, but English simple", "Oʻzbekchada -yap, inglizchada esa Simple"],
          head: ["Uzbek (with -yap)", "❌ Word for word", "✅ English"],
          rows: [
            ["Bu qoʻshiq menga **yoqyapti**.", "~~I am liking this song.~~", "I **like** this song."],
            ["Seni **tushunyapman**.", "~~I am understanding you.~~", "I **understand** you."],
            ["Musiqa **eshityapman**.", "~~I am hearing music.~~", "I **hear** music."],
            ["Senga **ishonyapman**.", "~~I am believing you.~~", "I **believe** you."],
            ["Bu kitob menga **yoqmayapti**.", "~~I am not liking this book.~~", "I **don't like** this book."],
          ],
        },
        {
          t: "p",
          en: "**8d. *bor* has no verb.** In Uzbek we say *Mening itim **bor***: there is no verb at all. In English you need the verb **have**, and *have* = own is a state verb, so it stays simple: *I **have** a dog.* (not ~~I am having a dog~~). But *Tushlik qilyapman* is an action: *I'**m having** lunch.*",
          uz: "**8d. *bor* da feʼl yoʻq.** Oʻzbekchada *Mening itim bor* deymiz – bu yerda umuman feʼl yoʻq. Inglizchada esa **have** feʼli kerak, *have* ega boʻlish maʼnosida holat feʼli, shuning uchun Simple da qoladi: *I have a dog.* (~~I am having a dog~~ emas). Lekin *Tushlik qilyapman* – harakat: *I'm having lunch.*",
        },
        {
          t: "p",
          en: "**8e. -ing is not 'more English'.** Some students think *-ing* sounds smarter, so they use it everywhere: ~~I am going to school every day.~~ Check your Uzbek: *Har kuni maktabga **boraman*** has no *-yap*. It's a habit → *I **go** to school every day.*",
          uz: "**8e. -ing 'koʻproq inglizcha' degani emas.** Baʼzi oʻquvchilar *-ing* aqlliroq eshitiladi deb oʻylab, uni hamma joyda ishlatadi: ~~I am going to school every day.~~ Oʻzbekchasini tekshiring: *Har kuni maktabga boraman* – unda *-yap* yoʻq. Bu odat → *I go to school every day.*",
        },
        {
          t: "p",
          en: "**8f. Questions need a helper at the front.** In Uzbek we just add *-mi*: *Kelyapsan**mi**? Choy ichasan**mi**?* The word order doesn't change. In English, a helper goes to the front: ***Are** you coming? **Do** you drink tea?*",
          uz: "**8f. Savolda gap boshida yordamchi feʼl kerak.** Oʻzbekchada faqat *-mi* qoʻshamiz: *Kelyapsanmi? Choy ichasanmi?* Soʻz tartibi oʻzgarmaydi. Inglizchada gap boshiga yordamchi feʼl chiqadi: *Are you coming? Do you drink tea?*",
        },
        {
          t: "table",
          caption: ["Mistakes this causes", "Bu qanday xatolarga olib keladi"],
          head: ["Uzbek habit", "Mistake", "✅ Right"],
          rows: [
            ["*-yap* is one word, no helper", "~~I reading a book.~~", "I **am** reading a book."],
            ["*-yap* with feelings (yoqyapti, tushunyapman)", "~~I am liking it.~~ ~~I am understanding.~~", "I **like** it. I **understand**."],
            ["*bor* has no verb", "~~I am having a cat.~~", "I **have** a cat."],
            ["*-ing* sounds 'more English'", "~~I am going to school every day.~~", "I **go** to school every day."],
            ["questions are only *-mi*", "~~You are coming?~~ ~~She likes tea?~~", "**Are** you coming? **Does** she like tea?"],
          ],
        },
        {
          t: "p",
          en: "**In short:** trust the Uzbek *-a / -y* vs *-yap* for actions. But for **feelings, wanting, knowing and having**, forget the Uzbek *-yap*: English uses the simple.",
          uz: "**Qisqasi:** harakat feʼllarida oʻzbekcha *-a / -y* va *-yap* farqiga ishonsangiz boʻladi. Lekin **his-tuygʻu, xohlash, bilish va ega boʻlish** feʼllarida oʻzbekcha *-yap* ni unuting: inglizchada Simple ishlatiladi.",
        },
      ],
    },

    /* ───────────── 9. Common mistakes ───────────── */
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Koʻp uchraydigan xatolar va ular nega xato"],
      blocks: [
        {
          t: "words",
          items: [
            ["mistake", "xato"],
            ["wrong", "notoʻgʻri"],
            ["right", "toʻgʻri"],
            ["missing", "tushib qolgan"],
          ],
        },
        {
          t: "mistake",
          wrong: "I am usually walking to school.",
          right: "I usually **walk** to school.",
          why: ["*usually* = a habit → present simple.", "*usually* (odatda) – odat → Present Simple."],
        },
        {
          t: "mistake",
          wrong: "Look! The bus comes.",
          right: "Look! The bus **is coming**.",
          why: ["*Look!* = it's happening now → present continuous.", "*Look!* (Qara!) – bu hozir boʻlyapti → Present Continuous."],
        },
        {
          t: "mistake",
          wrong: "She is knowing the answer.",
          right: "She **knows** the answer.",
          why: ["*know* is a state verb. State verbs don't take -ing.", "*know* – holat feʼli. Holat feʼllari -ing olmaydi."],
        },
        {
          t: "mistake",
          wrong: "I am liking this film.",
          right: "I **like** this film.",
          why: [
            "*like* is a feeling, a state verb → simple, even if Uzbek says *yoqyapti*.",
            "*like* – his-tuygʻu, holat feʼli → oʻzbekchada *yoqyapti* desak ham, Simple.",
          ],
        },
        {
          t: "mistake",
          wrong: "Aziz is having two brothers.",
          right: "Aziz **has** two brothers.",
          why: ["*have* = has in his family (a state) → never -ing.", "*have* – oilasida bor (holat) → hech qachon -ing olmaydi."],
        },
        {
          t: "mistake",
          wrong: "I reading a book now.",
          right: "I **am reading** a book now.",
          why: [
            "The continuous always has two parts: **am / is / are** + -ing. The helper is missing.",
            "Continuous doim ikki qismli: **am / is / are** + -ing. Bu yerda yordamchi feʼl tushib qolgan.",
          ],
        },
        {
          t: "mistake",
          wrong: "Do you watching TV?",
          right: "**Are** you watching TV?",
          why: ["-ing goes with **am / is / are**, not with *do*.", "-ing **am / is / are** bilan keladi, *do* bilan emas."],
        },
        {
          t: "mistake",
          wrong: "Is she like pizza?",
          right: "**Does** she like pizza?",
          why: [
            "*like* is V1 (a state verb, no -ing) → the question needs **Does**.",
            "*like* – 1-shakl (holat feʼli, -ing olmaydi) → savolga **Does** kerak.",
          ],
        },
        {
          t: "mistake",
          wrong: "She doesn't playing now.",
          right: "She **isn't playing** now.",
          why: [
            "*now* → continuous → **isn't** + -ing. *doesn't* goes only with V1.",
            "*now* → Continuous → **isn't** + -ing. *doesn't* faqat 1-shakl bilan keladi.",
          ],
        },
        {
          t: "mistake",
          wrong: "Water is boiling at 100 degrees.",
          right: "Water **boils** at 100 degrees.",
          why: ["This is a fact, always true → present simple.", "Bu fakt, doim rost → Present Simple."],
        },
        {
          t: "mistake",
          wrong: "What do you do now?",
          right: "What **are you doing** now?",
          why: [
            "About this moment → *What are you doing?* (*What do you do?* asks about your job.)",
            "Aynan shu payt haqida → *What are you doing?* (*What do you do?* kasb haqida soʻraydi.)",
          ],
        },
        {
          t: "mistake",
          wrong: "“Are you hungry?” “Yes, I'm.”",
          right: "“Are you hungry?” “Yes, I **am**.”",
          why: [
            "In a *Yes* short answer, don't shorten *am / is / are*.",
            "*Yes* deb qisqa javob berganda *am / is / are* qisqartirilmaydi.",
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
          caption: ["Everything on one page", "Hammasi bir sahifada"],
          head: ["", "Present Simple", "Present Continuous"],
          rows: [
            ["Job", "habits, routines, facts, permanent things, timetables", "now, around now, temporary"],
            ["🇺🇿", "odat, kundalik tartib, fakt, doimiy narsa, jadval", "hozir, shu kunlarda, vaqtincha"],
            ["➕", "She **plays**.", "She **is playing**."],
            ["➖", "She **doesn't play**.", "She **isn't playing**."],
            ["❓", "**Does** she **play**?", "**Is** she **playing**?"],
            ["Short answer", "Yes, she **does**. / No, she **doesn't**.", "Yes, she **is**. / No, she **isn't**."],
            ["Wh-", "What **do** you **do**? (job)", "What **are** you **doing**? (now)"],
            ["Clue words", "every day, usually, always, often, never, How often…?", "now, right now, at the moment, today, this week, these days, Look! Listen!"],
            ["🇺🇿", "oʻqi**y**man (-a / -y)", "oʻqi**yap**man (-yap)"],
          ],
        },
        {
          t: "steps",
          title: ["Which tense? Decide in 4 steps", "Qaysi zamon? 4 qadamda hal qiling"],
          en: [
            "Is the verb a **state verb** (know, like, want, need, understand, believe, belong, mean, *have* = own)? → **Present simple.** Stop here.",
            "Is it happening **right now**, at this moment (*now, Look!, Listen!*)? → **Present continuous.**",
            "Is it happening **only for a while**, around now (*today, this week, these days*)? → **Present continuous.**",
            "Is it a **habit**, a **routine**, a **fact** or a **timetable** (*every day, usually, always*)? → **Present simple.**",
          ],
          uz: [
            "Feʼl **holat feʼlimi** (know, like, want, need, understand, believe, belong, mean, ega boʻlish maʼnosidagi *have*)? → **Present Simple.** Shu yerda toʻxtang.",
            "Bu **ayni hozir**, aynan shu payt boʻlyaptimi (*now, Look!, Listen!*)? → **Present Continuous.**",
            "Bu **faqat bir muddat**, hozirgi davrda boʻlyaptimi (*today, this week, these days*)? → **Present Continuous.**",
            "Bu **odatmi**, **kundalik tartibmi**, **faktmi** yoki **jadvalmi** (*every day, usually, always*)? → **Present Simple.**",
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "Then check the form: simple → V1 / V1**-s**, or **do / does** + V1. Continuous → **am / is / are** + **-ing**.",
          uz: "Keyin shaklni tekshiring: Simple → V1 / V1**-s** yoki **do / does** + V1. Continuous → **am / is / are** + **-ing**.",
        },
        {
          t: "diff",
          en: [
            "**5 golden rules**",
            "1. Habit or fact → simple. Now or only for a while → continuous.",
            "2. *do / does* + V1. *am / is / are* + -ing. Never mix them.",
            "3. The continuous always has two parts: *am / is / are* + -ing.",
            "4. State verbs (know, like, want…) don't take -ing, even with *now*.",
            "5. *think, have, see*: check the meaning first. Opinion / own / eyes → simple. Brain working / eating / meeting → can be continuous.",
          ],
          uz: [
            "**5 ta oltin qoida**",
            "1. Odat yoki fakt → Simple. Hozir yoki faqat bir muddat → Continuous.",
            "2. *do / does* + 1-shakl. *am / is / are* + -ing. Ularni hech qachon aralashtirmang.",
            "3. Continuous doim ikki qismli: *am / is / are* + -ing.",
            "4. Holat feʼllari (know, like, want…) *now* bilan ham -ing olmaydi.",
            "5. *think, have, see*: avval maʼnosini tekshiring. Fikr / ega boʻlish / koʻz bilan koʻrish → Simple. Miya ishlashi / ovqatlanish / uchrashish → Continuous boʻlishi mumkin.",
          ],
        },
      ],
    },
  ],

  /* ════════════════════════ PRACTICE: 48 questions in 9 exercises ════════════════════════ */
  exercises: [
    /* ── Exercise 1 · Habit or now? ── */
    {
      id: "svc-e1",
      title: ["Habit or now? Choose", "Odatmi yoki hozirmi? Tanlang"],
      instr: [
        "Read the whole sentence and find the clue. Then choose the right form.",
        "Butun gapni oʻqing va ishorani (clue) toping. Keyin toʻgʻri shaklni tanlang.",
      ],
      questions: [
        {
          id: "svc-e1-q1",
          kind: "choose",
          prompt: "Aziz usually ___ to school.",
          options: ["walks", "is walking", "walk"],
          accepted: ["walks"],
          hint: [
            "Look at *usually*. Is it about this moment, or about what he does again and again? And Aziz = he.",
            "*usually* soʻziga qarang. Bu aynan shu payt haqidami yoki u qayta-qayta qiladigan ish haqidami? Yana: Aziz = he.",
          ],
          why: [
            "*usually* = a habit → present simple. Aziz = he, so the verb gets **-s**: **walks**.",
            "*usually* (odatda) – odat → Present Simple. Aziz = he, shuning uchun feʼlga **-s** qoʻshiladi: **walks**.",
          ],
          tr: "Aziz odatda maktabga piyoda boradi.",
        },
        {
          id: "svc-e1-q2",
          kind: "choose",
          prompt: "Look! Dilnoza ___ with the cat.",
          options: ["is playing", "plays", "play"],
          accepted: ["is playing"],
          hint: [
            "What does *Look!* tell you? When is it happening?",
            "*Look!* (Qara!) nimani bildiradi? Bu qachon boʻlyapti?",
          ],
          why: [
            "*Look!* = it is happening now, in front of our eyes → present continuous: **is playing**.",
            "*Look!* (Qara!) – ish hozir, koʻz oldimizda boʻlyapti → Present Continuous: **is playing**.",
          ],
          tr: "Qara! Dilnoza mushuk bilan oʻynayapti.",
        },
        {
          id: "svc-e1-q3",
          kind: "choose",
          prompt: "Water ___ at 100 degrees.",
          options: ["boils", "is boiling", "boil"],
          accepted: ["boils"],
          hint: ["Is this true only now, or always true?", "Bu faqat hozir rostmi yoki doim rostmi?"],
          why: [
            "This is a fact. It is always true → present simple. Water = it → **boils**.",
            "Bu – fakt, u doim rost → Present Simple. Water = it → **boils**.",
          ],
          tr: "Suv 100 darajada qaynaydi.",
        },
        {
          id: "svc-e1-q4",
          kind: "choose",
          prompt: "Be quiet, please. The baby ___.",
          options: ["is sleeping", "sleeps", "sleep"],
          accepted: ["is sleeping"],
          hint: [
            "Why must we be quiet? When is the baby doing it?",
            "Nega jim boʻlishimiz kerak? Chaqaloq buni qachon qilyapti?",
          ],
          why: [
            "*Be quiet* tells us the baby is sleeping now, at this moment → present continuous: **is sleeping**.",
            "*Be quiet* (jim boʻling) chaqaloq hozir, aynan shu payt uxlayotganini bildiradi → Present Continuous: **is sleeping**.",
          ],
          tr: "Iltimos, jim boʻling. Chaqaloq uxlayapti.",
        },
        {
          id: "svc-e1-q5",
          kind: "choose",
          prompt: "We ___ English three times a week.",
          options: ["have", "are having", "has"],
          accepted: ["have"],
          hint: [
            "*three times a week*: is that one moment, or a routine? Look at the subject too.",
            "*three times a week* (haftada uch marta) – bu bir lahzami yoki odatiy tartibmi? Egaga ham qarang.",
          ],
          why: [
            "*three times a week* = a routine → present simple. We → **have** (*has* is only for he / she / it).",
            "*three times a week* – odatiy tartib → Present Simple. We → **have** (*has* faqat he / she / it uchun).",
          ],
          tr: "Haftada uch marta ingliz tili darsimiz bor.",
        },
      ],
    },

    /* ── Exercise 2 · Write the right form ── */
    {
      id: "svc-e2",
      title: ["Write the right form", "Toʻgʻri shaklni yozing"],
      instr: [
        "Put the verb in brackets into the present simple or the present continuous. Write only the missing words.",
        "Qavsdagi feʼlni Present Simple yoki Present Continuous shaklida yozing. Faqat tushib qolgan soʻzlarni yozing.",
      ],
      questions: [
        {
          id: "svc-e2-q1",
          kind: "type",
          prompt: "She ___ (watch) TV now.",
          accepted: ["is watching", "'s watching"],
          hint: [
            "Find the time word at the end. Is it a habit, or this moment?",
            "Gap oxiridagi vaqt soʻzini toping. Bu odatmi yoki aynan shu paytmi?",
          ],
          why: [
            "*now* → present continuous: she → **is** + watch**ing**.",
            "*now* (hozir) → Present Continuous: she → **is** + watch**ing**.",
          ],
          tr: "U hozir televizor koʻryapti.",
        },
        {
          id: "svc-e2-q2",
          kind: "type",
          prompt: "My mum ___ (cook) plov every Friday.",
          accepted: ["cooks"],
          hint: [
            "*every Friday*: once, or again and again? My mum = she.",
            "*every Friday* (har juma) – bir martami yoki qayta-qayta? My mum = she.",
          ],
          why: [
            "*every Friday* = a habit → present simple. My mum = she → cook**s**.",
            "*every Friday* – odat → Present Simple. My mum = she → cook**s**.",
          ],
          tr: "Oyim har juma palov pishiradi.",
        },
        {
          id: "svc-e2-q3",
          kind: "type",
          prompt: "Listen! Somebody ___ (knock) at the door.",
          accepted: ["is knocking", "'s knocking"],
          hint: ["What does *Listen!* tell you about the time?", "*Listen!* (Eshit!) vaqt haqida nima deydi?"],
          why: [
            "*Listen!* = we can hear it now → present continuous. *Somebody* is like he / she → **is knocking**.",
            "*Listen!* – biz buni hozir eshityapmiz → Present Continuous. *Somebody* (kimdir) birlikda, he / she kabi → **is knocking**.",
          ],
          tr: "Eshit! Kimdir eshikni taqillatyapti.",
        },
        {
          id: "svc-e2-q4",
          kind: "type",
          prompt: "I ___ (not / drink) coffee in the evening.",
          accepted: ["don't drink", "do not drink"],
          hint: [
            "Is this about tonight only, or about what I do every evening?",
            "Bu faqat bugun kechqurun haqidami yoki har kechqurun qiladigan ishim haqidami?",
          ],
          why: [
            "*in the evening* here means every evening: a habit → present simple negative: **don't** + V1 **drink**.",
            "*in the evening* bu yerda har kechqurun degani: odat → Present Simple inkori: **don't** + 1-shakl **drink**.",
          ],
          tr: "Men kechqurunlari qahva ichmayman.",
        },
        {
          id: "svc-e2-q5",
          kind: "type",
          prompt: "This week Javohir ___ (stay) at his grandma's house.",
          accepted: ["is staying", "'s staying"],
          hint: [
            "*This week*: is it for a long time, or only for a short time?",
            "*This week* (shu hafta) – bu uzoq vaqtgami yoki faqat qisqa muddatgami?",
          ],
          why: [
            "*This week* = only for a while (temporary) → present continuous: **is staying**. He lives at home, but this week is different.",
            "*This week* – faqat bir muddat (vaqtincha) → Present Continuous: **is staying**. U oʻz uyida yashaydi, lekin shu hafta boshqacha.",
          ],
          tr: "Javohir shu hafta buvisinikida yashab turibdi.",
        },
        {
          id: "svc-e2-q6",
          kind: "type",
          prompt: "We ___ (not / wear) our school uniform today. It's sports day.",
          accepted: ["aren't wearing", "are not wearing", "'re not wearing"],
          hint: [
            "*today* … *sports day*: is this the normal routine, or something different just today?",
            "*today* … *sports day*: bu odatiy tartibmi yoki faqat bugungi oʻzgarishmi?",
          ],
          why: [
            "*today* is different from the usual (it's sports day) → present continuous negative: **aren't** + wear**ing**.",
            "*today* (bugun) odatdagidan farq qiladi (sport kuni) → Present Continuous inkori: **aren't** + wear**ing**.",
          ],
          tr: "Bugun biz maktab formasida emasmiz. Bugun sport kuni.",
        },
      ],
    },

    /* ── Exercise 3 · Which clue decides? ── */
    {
      id: "svc-e3",
      title: ["Which clue decides?", "Qaysi ishora hal qiladi?"],
      instr: [
        "Look at the verb in **bold**. Which word or idea tells us to use this tense?",
        "**Qalin** yozilgan feʼlga qarang. Qaysi soʻz yoki maʼno bizga aynan shu zamonni ishlatishni aytadi?",
      ],
      questions: [
        {
          id: "svc-e3-q1",
          kind: "choose",
          prompt: "Malika usually walks to school, but today she **is taking** the bus. Which word decides *is taking*?",
          options: ["today", "usually", "school"],
          accepted: ["today"],
          hint: [
            "There are two time words here. One is for the habit, one is for the change. Which one is for *is taking*?",
            "Bu yerda ikkita vaqt soʻzi bor. Biri odat uchun, biri oʻzgarish uchun. *is taking* qaysi biriga tegishli?",
          ],
          why: [
            "**today** = a change from the habit, only for today → present continuous. *usually* goes with the habit *walks*.",
            "**today** (bugun) – odatdan farqli, faqat bugungi holat → Present Continuous. *usually* esa odatni bildiradi va *walks* bilan keladi.",
          ],
          tr: "Malika odatda maktabga piyoda boradi, lekin bugun avtobusda ketyapti.",
        },
        {
          id: "svc-e3-q2",
          kind: "choose",
          prompt: "Listen! Somebody **is singing** next door. Which word decides *is singing*?",
          options: ["Listen!", "Somebody", "next door"],
          accepted: ["Listen!"],
          hint: [
            "Look for the word that asks you to do something at this very moment.",
            "Sizdan aynan shu lahzada biror narsa qilishni soʻrayotgan soʻzni qidiring.",
          ],
          why: [
            "**Listen!** means: it is happening now, you can hear it → continuous. *Somebody* and *next door* don't tell us the time.",
            "**Listen!** (Eshit!) – bu hozir boʻlyapti, uni eshitish mumkin → Continuous. *Somebody* (kimdir) va *next door* (qoʻshni uyda) vaqtni bildirmaydi.",
          ],
          tr: "Eshit! Qoʻshni uyda kimdir qoʻshiq aytyapti.",
        },
        {
          id: "svc-e3-q3",
          kind: "choose",
          prompt: "Aziz **plays** football every Saturday. Which words decide *plays*?",
          options: ["every Saturday", "football", "Aziz"],
          accepted: ["every Saturday"],
          hint: [
            "Which words tell you how often he does it?",
            "Qaysi soʻzlar u buni qanchalik tez-tez qilishini bildiradi?",
          ],
          why: [
            "**every Saturday** = again and again, a habit → present simple **plays**. *Aziz* only tells us to add the -s.",
            "**every Saturday** (har shanba) – qayta-qayta, odat → Present Simple **plays**. *Aziz* faqat -s qoʻshish kerakligini bildiradi.",
          ],
          tr: "Aziz har shanba futbol oʻynaydi.",
        },
        {
          id: "svc-e3-q4",
          kind: "choose",
          prompt: "I **know** the answer now. Why is it *know*, not *am knowing*, when the sentence has *now*?",
          options: ["know is a state verb", "now means a habit", "the answer is short"],
          accepted: ["know is a state verb"],
          hint: [
            "Can you watch someone *know* something, like you can watch someone run?",
            "Birovning yugurayotganini koʻrgandek, birovning nimanidir *bilayotganini* koʻra olasizmi?",
          ],
          why: [
            "**know** is a state verb. State verbs stay in the simple, even with *now*. ~~I am knowing~~ is wrong.",
            "**know** (bilmoq) – holat feʼli. Holat feʼllari *now* bilan ham Present Simple da qoladi. ~~I am knowing~~ – xato.",
          ],
          tr: "Endi javobni bilaman.",
        },
        {
          id: "svc-e3-q5",
          kind: "choose",
          prompt: "Dilnoza **is learning** to swim these days. Which words decide *is learning*?",
          options: ["these days", "to swim", "Dilnoza"],
          accepted: ["these days"],
          hint: [
            "She isn't in the pool at this second. So which words tell us about the time?",
            "U aynan shu soniyada basseynda emas. Unda qaysi soʻzlar vaqtni bildiryapti?",
          ],
          why: [
            "**these days** = around now, only for a while (temporary) → continuous. It doesn't have to be this second.",
            "**these days** (shu kunlarda) – hozirgi davrda, bir muddat (vaqtincha) → Continuous. Aynan shu soniyada boʻlishi shart emas.",
          ],
          tr: "Dilnoza shu kunlarda suzishni oʻrganyapti.",
        },
      ],
    },

    /* ── Exercise 4 · State verbs and verbs with two meanings ── */
    {
      id: "svc-e4",
      title: ["State verbs and verbs with two meanings", "Holat feʼllari va ikki maʼnoli feʼllar"],
      instr: [
        "Choose or write the right form. First think: is it a state or an action?",
        "Toʻgʻri shaklni tanlang yoki yozing. Avval oʻylang: bu holatmi yoki harakatmi?",
      ],
      questions: [
        {
          id: "svc-e4-q1",
          kind: "choose",
          prompt: "I ___ what you mean.",
          options: ["understand", "am understanding", "understands"],
          accepted: ["understand"],
          hint: [
            "Is *understand* an action you can watch, or a state in your head?",
            "*understand* – koʻz bilan koʻrish mumkin boʻlgan harakatmi yoki boshingizdagi holatmi?",
          ],
          why: [
            "**understand** is a state verb → present simple, even if you mean now. I → **understand** (no -s).",
            "**understand** (tushunmoq) – holat feʼli → hozir haqida boʻlsa ham Present Simple. I → **understand** (-s siz).",
          ],
          tr: "Nima demoqchi ekaningni tushunaman.",
        },
        {
          id: "svc-e4-q2",
          kind: "choose",
          prompt: "Javohir ___ a new phone. He talks about it all day.",
          options: ["wants", "is wanting", "want"],
          accepted: ["wants"],
          hint: [
            "*want* is a wish, not an action. Which tense do wishes and feelings take? And Javohir = he.",
            "*want* – istak, harakat emas. Istak va his-tuygʻular qaysi zamonda boʻladi? Javohir = he.",
          ],
          why: [
            "**want** is a state verb → present simple. Javohir = he → want**s**. Not ~~is wanting~~.",
            "**want** (xohlamoq) – holat feʼli → Present Simple. Javohir = he → want**s**. ~~is wanting~~ emas.",
          ],
          tr: "Javohir yangi telefon xohlaydi. U kun boʻyi shu haqda gapiradi.",
        },
        {
          id: "svc-e4-q3",
          kind: "choose",
          prompt: "Malika is busy. She ___ lunch with her family.",
          options: ["is having", "has", "have"],
          accepted: ["is having"],
          hint: [
            "Here it's *have* + *lunch*. Is that owning something, or doing something?",
            "Bu yerda *have* + *lunch*. Bu biror narsaga ega boʻlishmi yoki biror ish qilishmi?",
          ],
          why: [
            "*have lunch* = eat, an action. Malika is busy now → present continuous: **is having**.",
            "*have lunch* – tushlik qilmoq, bu harakat. Malika hozir band → Present Continuous: **is having**.",
          ],
          tr: "Malika band. U oilasi bilan tushlik qilyapti.",
        },
        {
          id: "svc-e4-q4",
          kind: "type",
          prompt: "I ___ (think) this film is great.",
          accepted: ["think"],
          hint: [
            "Is *think* here an opinion, or your brain working on a problem?",
            "Bu yerda *think* – fikrmi yoki miyangiz biror masala ustida ishlayaptimi?",
          ],
          why: [
            "Here *think* = my opinion (in my view, it's great). An opinion is a state → present simple: **think**.",
            "Bu yerda *think* – mening fikrim (menimcha, film zoʻr). Fikr – holat → Present Simple: **think**.",
          ],
          tr: "Menimcha, bu film zoʻr.",
        },
        {
          id: "svc-e4-q5",
          kind: "type",
          prompt: "Be quiet, please. I ___ (think) about the answer.",
          accepted: ["am thinking", "'m thinking"],
          hint: [
            "*think about* + *Be quiet*: is this an opinion, or is your brain busy at this moment?",
            "*think about* + *Be quiet*: bu fikrmi yoki miyangiz aynan hozir band boʻlganimi?",
          ],
          why: [
            "Here *think about* = the brain is working now. That's an action → present continuous: **am thinking**.",
            "Bu yerda *think about* – miya hozir ishlayapti. Bu harakat → Present Continuous: **am thinking**.",
          ],
          tr: "Iltimos, jim boʻl. Javob haqida oʻylayapman.",
        },
        {
          id: "svc-e4-q6",
          kind: "type",
          prompt: "This bag ___ (belong) to Dilnoza.",
          accepted: ["belongs"],
          hint: [
            "Is *belong* an action, or a state (whose thing it is)? This bag = it.",
            "*belong* – harakatmi yoki holatmi (narsa kimniki ekani)? This bag = it.",
          ],
          why: [
            "**belong** is a state verb → present simple. This bag = it → belong**s**.",
            "**belong** (tegishli boʻlmoq) – holat feʼli → Present Simple. This bag = it → belong**s**.",
          ],
          tr: "Bu sumka Dilnozaniki.",
        },
      ],
    },

    /* ── Exercise 5 · Negatives and questions ── */
    {
      id: "svc-e5",
      title: ["Negatives and questions", "Inkor va soʻroq gaplar"],
      instr: [
        "Change the sentence as it says. Keep the same tense. Write the whole sentence.",
        "Gapni topshiriqda aytilganidek oʻzgartiring. Zamonni oʻzgartirmang. Butun gapni yozing.",
      ],
      questions: [
        {
          id: "svc-e5-q1",
          kind: "full",
          prompt: "Make it negative: Aziz plays chess on Sundays.",
          accepted: ["Aziz doesn't play chess on Sundays.", "Aziz does not play chess on Sundays."],
          hint: [
            "Is there *am / is / are* in the sentence? If not, which helper do you need for he?",
            "Gapda *am / is / are* bormi? Boʻlmasa, he uchun qaysi yordamchi feʼl kerak?",
          ],
          why: [
            "*plays* = present simple → **doesn't** + V1: **doesn't play** (the -s goes away).",
            "*plays* – Present Simple → **doesn't** + 1-shakl: **doesn't play** (-s tushib qoladi).",
          ],
          tr: "Aziz yakshanba kunlari shaxmat oʻynamaydi.",
        },
        {
          id: "svc-e5-q2",
          kind: "full",
          prompt: "Make it negative: The children are sleeping now.",
          accepted: ["The children aren't sleeping now.", "The children are not sleeping now."],
          hint: ["The helper is already in the sentence. Where does *not* go?", "Yordamchi feʼl gapda allaqachon bor. *not* qayerga qoʻyiladi?"],
          why: [
            "*are sleeping* = present continuous → just add **not** after *are*: **aren't sleeping**. No *don't*.",
            "*are sleeping* – Present Continuous → *are* dan keyin **not** qoʻshiladi, xolos: **aren't sleeping**. *don't* kerak emas.",
          ],
          tr: "Bolalar hozir uxlamayapti.",
        },
        {
          id: "svc-e5-q3",
          kind: "full",
          prompt: "Make a question: Malika is reading a book.",
          accepted: ["Is Malika reading a book?"],
          hint: ["Which word in the sentence can move to the front?", "Gapdagi qaysi soʻz gap boshiga chiqa oladi?"],
          why: [
            "Present continuous → **Is** moves to the front, before *Malika*. The verb stays *reading*.",
            "Present Continuous → **Is** gap boshiga, *Malika* dan oldinga chiqadi. Feʼl *reading* boʻlib qoladi.",
          ],
          tr: "Malika kitob oʻqiyaptimi?",
        },
        {
          id: "svc-e5-q4",
          kind: "full",
          prompt: "Make a question: Your brother works in a hospital.",
          accepted: ["Does your brother work in a hospital?"],
          hint: [
            "There is no *am / is / are* here. Which helper starts the question? Watch the -s.",
            "Bu yerda *am / is / are* yoʻq. Savol qaysi yordamchi feʼl bilan boshlanadi? -s ga eʼtibor bering.",
          ],
          why: [
            "*works* = present simple → **Does** + subject + V1: **Does** your brother **work**…? The -s moves to *Does*.",
            "*works* – Present Simple → **Does** + ega + 1-shakl: **Does** your brother **work**…? -s *Does* ga oʻtadi.",
          ],
          tr: "Akang kasalxonada ishlaydimi?",
        },
        {
          id: "svc-e5-q5",
          kind: "full",
          prompt: "Make it negative: I'm doing my homework now.",
          accepted: ["I'm not doing my homework now.", "I am not doing my homework now."],
          hint: ["*I'm* = I am. Where does *not* go?", "*I'm* = I am. *not* qayerga qoʻyiladi?"],
          why: [
            "Present continuous → **I'm not** + doing. There is no ~~I amn't~~ and no ~~I don't doing~~.",
            "Present Continuous → **I'm not** + doing. ~~I amn't~~ ham, ~~I don't doing~~ ham yoʻq.",
          ],
          tr: "Hozir uy vazifamni qilmayapman.",
        },
      ],
    },

    /* ── Exercise 6 · Short answers and wh- questions ── */
    {
      id: "svc-e6",
      title: ["Short answers and wh- questions", "Qisqa javoblar va soʻroq soʻzli savollar"],
      instr: [
        "Write the missing word or words. Look at the helper in the question, or at the answer.",
        "Tushib qolgan soʻz yoki soʻzlarni yozing. Savoldagi yordamchi feʼlga yoki javobga qarang.",
      ],
      questions: [
        {
          id: "svc-e6-q1",
          kind: "type",
          prompt: "“Does Javohir like football?” “Yes, he ___.”",
          accepted: ["does"],
          hint: [
            "A short answer uses the same helper as the question. Which helper is in the question?",
            "Qisqa javobda savoldagi yordamchi feʼl ishlatiladi. Savolda qaysi yordamchi feʼl bor?",
          ],
          why: [
            "The question starts with **Does**, so the short answer is *Yes, he **does***. We don't repeat *like*.",
            "Savol **Does** bilan boshlangan, shuning uchun qisqa javob *Yes, he **does***. *like* takrorlanmaydi.",
          ],
          tr: "– Javohir futbolni yaxshi koʻradimi? – Ha, yaxshi koʻradi.",
        },
        {
          id: "svc-e6-q2",
          kind: "type",
          prompt: "“Are you doing your homework?” “No, I ___.”",
          accepted: ["am not", "'m not"],
          hint: [
            "The question starts with *Are you…?* Which helper goes with I? And the answer is No.",
            "Savol *Are you…?* bilan boshlangan. I bilan qaysi yordamchi feʼl keladi? Javob esa – Yoʻq.",
          ],
          why: [
            "*Are you…?* → answer with *be*: I → **am** → *No, I'm not* (= I am not). Not ~~No, I don't~~.",
            "*Are you…?* → javob *be* bilan: I → **am** → *No, I'm not* (= I am not). ~~No, I don't~~ emas.",
          ],
          tr: "– Uy vazifangni qilyapsanmi? – Yoʻq, qilmayapman.",
        },
        {
          id: "svc-e6-q3",
          kind: "type",
          prompt: "“___ do you do?” “I'm a teacher.”",
          accepted: ["What"],
          hint: [
            "The answer is a job. Which question word asks about a thing or a job?",
            "Javob – kasb. Qaysi soʻroq soʻzi narsa yoki kasb haqida soʻraydi?",
          ],
          why: [
            "*What do you do?* = What is your job? It's a present simple question about your life in general.",
            "*What do you do?* = Kasbingiz nima? Bu umuman hayotingiz haqidagi Present Simple savoli.",
          ],
          tr: "– Kasbingiz nima? – Men oʻqituvchiman.",
        },
        {
          id: "svc-e6-q4",
          kind: "type",
          prompt: "“What ___ you doing?” “I'm making tea.”",
          accepted: ["are"],
          hint: [
            "Look at *doing*: it has -ing. Which helper goes with -ing and *you*?",
            "*doing* ga qarang: unda -ing bor. -ing va *you* bilan qaysi yordamchi feʼl keladi?",
          ],
          why: [
            "-ing → present continuous → **am / is / are**. You → **are**: *What are you doing?*",
            "-ing → Present Continuous → **am / is / are**. You → **are**: *What are you doing?*",
          ],
          tr: "– Nima qilyapsan? – Choy damlayapman.",
        },
        {
          id: "svc-e6-q5",
          kind: "type",
          prompt: "“How often ___ you visit your grandparents?” “Every weekend.”",
          accepted: ["do"],
          hint: [
            "*How often* asks about habits. Which tense is that, and which helper goes with *you*?",
            "*How often* odatlar haqida soʻraydi. Bu qaysi zamon va *you* bilan qaysi yordamchi feʼl keladi?",
          ],
          why: [
            "*How often* = a question about a habit → present simple → **do** + you + V1 *visit*.",
            "*How often* (qanchalik tez-tez) – odat haqidagi savol → Present Simple → **do** + you + 1-shakl *visit*.",
          ],
          tr: "– Bobong va buvingnikiga qanchalik tez-tez borasan? – Har dam olish kuni.",
        },
      ],
    },

    /* ── Exercise 7 · Find the mistake · Right or wrong? ── */
    {
      id: "svc-e7",
      title: ["Find the mistake · Right or wrong?", "Xatoni toping · Toʻgʻrimi yoki notoʻgʻri?"],
      instr: [
        "Find the mistake: tap the wrong word, then write the right word or words. For the last two: is the sentence right or wrong?",
        "Xatoni toping: notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Oxirgi ikkitasida: gap toʻgʻrimi yoki notoʻgʻri?",
      ],
      questions: [
        {
          id: "svc-e7-q1",
          kind: "mistake",
          prompt: "Listen! Malika sings in her room.",
          badIndex: 2,
          accepted: ["is singing", "'s singing"],
          hint: [
            "Look at the first word. When is it happening? Is the verb in the right tense?",
            "Birinchi soʻzga qarang. Bu qachon boʻlyapti? Feʼl toʻgʻri zamondami?",
          ],
          why: [
            "*Listen!* = now → present continuous: *Malika **is singing** in her room.*",
            "*Listen!* – hozir → Present Continuous: *Malika **is singing** in her room.*",
          ],
          tr: "Eshit! Malika xonasida qoʻshiq aytyapti.",
        },
        {
          id: "svc-e7-q2",
          kind: "mistake",
          prompt: "Do you watching TV now?",
          badIndex: 0,
          accepted: ["Are"],
          hint: ["*watching* has -ing. Which helpers go with -ing?", "*watching* da -ing bor. -ing bilan qaysi yordamchi feʼllar keladi?"],
          why: [
            "-ing needs **am / is / are**, not *do*. You → **Are**: *Are you watching TV now?*",
            "-ing bilan **am / is / are** keladi, *do* emas. You → **Are**: *Are you watching TV now?*",
          ],
          tr: "Hozir televizor koʻryapsanmi?",
        },
        {
          id: "svc-e7-q3",
          kind: "mistake",
          prompt: "Is your sister like pizza?",
          badIndex: 0,
          accepted: ["Does"],
          hint: [
            "*like* has no -ing, and it's a state verb. Which helper goes with V1?",
            "*like* da -ing yoʻq va u holat feʼli. 1-shakl bilan qaysi yordamchi feʼl keladi?",
          ],
          why: [
            "*like* is V1 (a state verb, no -ing) → present simple → **Does**: *Does your sister like pizza?*",
            "*like* – 1-shakl (holat feʼli, -ing olmaydi) → Present Simple → **Does**: *Does your sister like pizza?*",
          ],
          tr: "Singling pitsani yaxshi koʻradimi?",
        },
        {
          id: "svc-e7-q4",
          kind: "mistake",
          prompt: "Javohir is study in his room now.",
          badIndex: 2,
          accepted: ["studying"],
          hint: [
            "*is* is already there. What must the main verb look like after *is*?",
            "*is* allaqachon bor. *is* dan keyin asosiy feʼl qanday boʻlishi kerak?",
          ],
          why: [
            "The continuous has two parts: **is** + verb**-ing**. *study* → **studying** (the y stays).",
            "Continuous ikki qismdan iborat: **is** + feʼl**-ing**. *study* → **studying** (y oʻzgarmaydi).",
          ],
          tr: "Javohir hozir xonasida dars qilyapti.",
        },
        {
          id: "svc-e7-q5",
          kind: "rightwrong",
          prompt: "I am knowing your brother.",
          accepted: ["wrong"],
          hint: ["Is *know* an action or a state?", "*know* – harakatmi yoki holat?"],
          why: [
            "Wrong. *know* is a state verb, so no -ing. Right: *I **know** your brother.*",
            "Notoʻgʻri. *know* – holat feʼli, -ing olmaydi. Toʻgʻrisi: *I **know** your brother.*",
          ],
          tr: "Men akangni taniyman.",
        },
        {
          id: "svc-e7-q6",
          kind: "rightwrong",
          prompt: "Dilnoza is having lunch with her friends.",
          accepted: ["right"],
          hint: [
            "Here it's *have* + *lunch*. Does it mean owning, or eating?",
            "Bu yerda *have* + *lunch*. Bu ega boʻlishmi yoki ovqatlanishmi?",
          ],
          why: [
            "Right. *have lunch* = eat, an action, so *is having* is correct. Only *have* = own can't take -ing.",
            "Toʻgʻri. *have lunch* – tushlik qilmoq, bu harakat, shuning uchun *is having* toʻgʻri. Faqat ega boʻlish maʼnosidagi *have* -ing olmaydi.",
          ],
          tr: "Dilnoza dugonalari bilan tushlik qilyapti.",
        },
      ],
    },

    /* ── Exercise 8 · Put the words in order ── */
    {
      id: "svc-e8",
      title: ["Put the words in order", "Soʻzlarni tartib bilan joylashtiring"],
      instr: [
        "Put the words in the right order to make a sentence.",
        "Gap tuzish uchun soʻzlarni toʻgʻri tartibda joylashtiring.",
      ],
      questions: [
        {
          id: "svc-e8-q1",
          kind: "order",
          prompt: "Make a sentence.",
          words: ["usually", "walk", "I", "to school"],
          accepted: ["I usually walk to school.", "Usually I walk to school."],
          hint: [
            "Start with the subject. Where do words like *usually* go: before or after the main verb?",
            "Egadan boshlang. *usually* kabi soʻzlar asosiy feʼldan oldin keladimi yoki keyinmi?",
          ],
          why: [
            "Subject + **usually** + V1 + the rest. *usually* goes **before** the main verb.",
            "Ega + **usually** + 1-shakl + qolgan qism. *usually* asosiy feʼldan **oldin** keladi.",
          ],
          tr: "Odatda maktabga piyoda boraman.",
        },
        {
          id: "svc-e8-q2",
          kind: "order",
          prompt: "Make a sentence.",
          words: ["know", "I", "now", "the answer"],
          accepted: ["I know the answer now.", "Now I know the answer."],
          hint: [
            "Subject + verb + the rest. Is there any *am / is / are* in the words?",
            "Ega + feʼl + qolgan qism. Soʻzlar orasida *am / is / are* bormi?",
          ],
          why: [
            "*know* is a state verb, so even with *now* it stays simple: *I know the answer now.*",
            "*know* – holat feʼli, shuning uchun *now* bilan ham Present Simple: *I know the answer now.*",
          ],
          tr: "Endi javobni bilaman.",
        },
        {
          id: "svc-e8-q3",
          kind: "order",
          prompt: "Make a question.",
          words: ["do", "what", "you", "do", "?"],
          accepted: ["What do you do?"],
          hint: [
            "Question word first, then the helper, then the subject, then the main verb.",
            "Avval soʻroq soʻzi, keyin yordamchi feʼl, keyin ega, keyin asosiy feʼl.",
          ],
          why: [
            "Question word + **do** + subject + V1. The first *do* is the helper. The second *do* is the main verb (qilmoq). It asks about your job.",
            "Soʻroq soʻzi + **do** + ega + 1-shakl. Birinchi *do* – yordamchi feʼl, ikkinchi *do* – asosiy feʼl (qilmoq). Bu savol kasbingiz haqida.",
          ],
          tr: "Kasbingiz nima?",
        },
        {
          id: "svc-e8-q4",
          kind: "order",
          prompt: "Make a question.",
          words: ["are", "you", "what", "doing", "now", "?"],
          accepted: ["What are you doing now?"],
          hint: [
            "Question word first. Then what comes before the subject in a continuous question?",
            "Avval soʻroq soʻzi. Continuous savolida egadan oldin nima keladi?",
          ],
          why: [
            "Question word + **are** + subject + verb-ing + time: *What are you doing now?*",
            "Soʻroq soʻzi + **are** + ega + feʼl-ing + vaqt: *What are you doing now?*",
          ],
          tr: "Hozir nima qilyapsan?",
        },
        {
          id: "svc-e8-q5",
          kind: "order",
          prompt: "Make a sentence.",
          words: ["this week", "my dad", "in Samarkand", "is working"],
          accepted: ["My dad is working in Samarkand this week.", "This week my dad is working in Samarkand."],
          hint: [
            "Subject + verb + place + time. Time words can also go at the start.",
            "Ega + feʼl + joy + vaqt. Vaqt soʻzlari gap boshida ham kelishi mumkin.",
          ],
          why: [
            "Subject (**my dad**) + **is working** + place + time. *this week* = temporary, so the continuous.",
            "Ega (**my dad**) + **is working** + joy + vaqt. *this week* – vaqtincha, shuning uchun Continuous.",
          ],
          tr: "Dadam shu hafta Samarqandda ishlayapti.",
        },
      ],
    },

    /* ── Exercise 9 · Translate into English ── */
    {
      id: "svc-e9",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: [
        "Translate the sentence into English. Think: habit or now? Action or state?",
        "Gapni ingliz tiliga tarjima qiling. Oʻylang: odatmi yoki hozirmi? Harakatmi yoki holatmi?",
      ],
      questions: [
        {
          id: "svc-e9-q1",
          kind: "translate",
          prompt: "Odatda choy ichaman, lekin bugun qahva ichyapman.",
          accepted: [
            "I usually drink tea, but today I'm drinking coffee.",
            "I usually drink tea, but today I am drinking coffee.",
            "Usually I drink tea, but today I'm drinking coffee.",
            "Usually I drink tea, but today I am drinking coffee.",
            "I usually drink tea, but I'm drinking coffee today.",
            "I usually drink tea, but I am drinking coffee today.",
          ],
          hint: [
            "There are two parts: *ichaman* (with *odatda*) and *ichyapman* (with *bugun*). Do they need the same tense?",
            "Ikki qism bor: *ichaman* (*odatda* bilan) va *ichyapman* (*bugun* bilan). Ularga bir xil zamon kerakmi?",
          ],
          why: [
            "*odatda* + *ichaman* = a habit → **I usually drink**. *bugun* + *ichyapman* = only today → **I'm drinking**.",
            "*odatda* + *ichaman* – odat → **I usually drink**. *bugun* + *ichyapman* – faqat bugun → **I'm drinking**.",
          ],
          tr: "I usually drink tea, but today I'm drinking coffee.",
        },
        {
          id: "svc-e9-q2",
          kind: "translate",
          prompt: "Bu soʻzni tushunmayapman.",
          accepted: ["I don't understand this word.", "I do not understand this word."],
          hint: [
            "Careful: the Uzbek has *-yap*. But is *understand* an action or a state in English?",
            "Ehtiyot boʻling: oʻzbekchada *-yap* bor. Lekin inglizchada *understand* harakatmi yoki holatmi?",
          ],
          why: [
            "*understand* is a state verb, so no -ing, even if the Uzbek says *tushunmayapman*. → **I don't understand**.",
            "*understand* – holat feʼli, oʻzbekchada *tushunmayapman* deyilsa ham -ing olmaydi. → **I don't understand**.",
          ],
          tr: "I don't understand this word.",
        },
        {
          id: "svc-e9-q3",
          kind: "translate",
          prompt: "Dadam har kuni ishga avtobusda boradi.",
          accepted: [
            "My dad goes to work by bus every day.",
            "Every day my dad goes to work by bus.",
            "My father goes to work by bus every day.",
            "Every day my father goes to work by bus.",
          ],
          hint: [
            "*har kuni*: is it a habit or now? *Dadam* = he: what happens to the verb?",
            "*har kuni* – odatmi yoki hozirmi? *Dadam* = he: feʼl bilan nima boʻladi?",
          ],
          why: [
            "*har kuni* = **every day** → a habit → present simple. My dad = he → go**es**. *avtobusda* = **by bus**.",
            "*har kuni* = **every day** → odat → Present Simple. My dad = he → go**es**. *avtobusda* = **by bus**.",
          ],
          tr: "My dad goes to work by bus every day.",
        },
        {
          id: "svc-e9-q4",
          kind: "translate",
          prompt: "Hozir nima qilyapsan?",
          accepted: ["What are you doing now?", "What are you doing right now?", "What are you doing at the moment?"],
          hint: [
            "*hozir* + *-yap*: habit or this moment? Start with the question word.",
            "*hozir* + *-yap*: odatmi yoki aynan shu paytmi? Soʻroq soʻzidan boshlang.",
          ],
          why: [
            "*hozir* + *-yap* = now → present continuous: **What are you doing now?** Not *What do you do?* (that asks about a job).",
            "*hozir* + *-yap* = hozir → Present Continuous: **What are you doing now?** *What do you do?* emas (u kasb haqida soʻraydi).",
          ],
          tr: "What are you doing now?",
        },
        {
          id: "svc-e9-q5",
          kind: "translate",
          prompt: "Bu kitob menga yoqyapti.",
          accepted: ["I like this book."],
          hint: [
            "*yoqyapti* has *-yap*, but liking is a feeling. Is a feeling an action or a state? And who is the subject in English?",
            "*yoqyapti* da *-yap* bor, lekin yoqtirish – his-tuygʻu. His-tuygʻu harakatmi yoki holatmi? Inglizchada ega kim boʻladi?",
          ],
          why: [
            "*like* is a state verb → **I like**, not ~~I am liking~~. In English, the person who likes is the subject: *I like this book* (not ~~This book likes me~~).",
            "*like* – holat feʼli → **I like**, ~~I am liking~~ emas. Inglizchada yoqtirgan odam ega boʻladi: *I like this book* (~~This book likes me~~ emas).",
          ],
          tr: "I like this book.",
        },
      ],
    },
  ],
};
