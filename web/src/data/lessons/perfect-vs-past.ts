import type { Lesson } from "../../lib/types";

/* B1 · Lesson 8 · Present Perfect vs Past Simple.
   Written to the standard of the owner-approved Past Simple sample (plan/samples/b1-05-past-simple.md). */

export const lesson: Lesson = {
  id: "perfect-vs-past",
  n: 8,
  title: ["Present Perfect vs Past Simple", "Present Perfect va Past Simple farqi"],
  summary: [
    "Choose the right tense every time: *I have lost my keys* (and I still don't have them) or *I lost my keys yesterday* (a finished story).",
    "Har safar toʻgʻri zamonni tanlashni oʻrganasiz: *I have lost my keys* (kalitlarim hali ham yoʻq) yoki *I lost my keys yesterday* (tugagan voqea).",
  ],

  glossary: {
    compare: "solishtirmoq",
    "finished time": "tugagan vaqt",
    "unfinished time": "tugamagan vaqt",
    connection: "bogʻliqlik",
    detail: "tafsilot",
    "time expression": "vaqt ifodasi",
    period: "davr, oraliq",
    "no longer": "endi … emas",
    alive: "tirik",
    conversation: "suhbat",
    switch: "almashtirmoq, oʻtmoq",
    headline: "sarlavha",
    trap: "tuzoq",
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
          en: "**Before you start:** you know both tenses already. Lesson 5: past simple (*I **went***). Lesson 7: present perfect (*I **have been***). This lesson is only about **choosing**. That is the hardest part for Uzbek speakers, so we go slowly.",
          uz: "**Boshlashdan oldin:** ikkala zamonni allaqachon bilasiz. 5-dars: Past Simple (*I went*). 7-dars: Present Perfect (*I have been*). Bu dars faqat **tanlash** haqida. Oʻzbek tilida soʻzlashuvchilar uchun bu eng qiyin qism, shuning uchun sekin boramiz.",
        },
        {
          t: "words",
          items: [
            ["compare", "solishtirmoq"],
            ["finished time", "tugagan vaqt"],
            ["unfinished time", "tugamagan vaqt"],
            ["connection", "bogʻliqlik"],
            ["detail", "tafsilot"],
          ],
        },
        {
          t: "p",
          en: "Both tenses talk about the past. The difference is **where you are looking**. The **past simple** looks only at **then**: a finished time, a finished story. The **present perfect** looks at the past **from now**: what it means for now, or what has happened in my life up to now.",
          uz: "Ikkala zamon ham oʻtmish haqida gapiradi. Farq – **qayerga qarayotganingizda**. **Past Simple** faqat **oʻsha vaqtga** qaraydi: tugagan vaqt, tugagan voqea. **Present Perfect** oʻtmishga **hozirdan turib** qaraydi: bu hozir uchun nimani anglatadi yoki shu paytgacha hayotimda nima boʻlgan.",
        },
        {
          t: "table",
          caption: ["Two ways of looking at the past", "Oʻtmishga qarashning ikki yoʻli"],
          head: ["", "Past simple", "Present perfect"],
          rows: [
            ["Looks at", "**then** (a finished time)", "**now** (the past is connected to now)"],
            ["When?", "said or clear: *yesterday, in 2020*", "not said, or not finished: *ever, this week*"],
            ["Example", "I **lost** my keys yesterday.", "I **have lost** my keys."],
            ["Meaning", "a story about yesterday", "I don't have them now!"],
          ],
        },
        {
          t: "example",
          en: "I **have lost** my keys. Can you help me look for them?",
          uz: "Kalitlarimni yoʻqotib qoʻydim. Qidirishga yordam berasanmi?",
          why: [
            "Present perfect: the problem is **now**. I still don't have the keys.",
            "Present Perfect: muammo **hozir**. Kalitlarim hali ham yoʻq.",
          ],
        },
        {
          t: "example",
          en: "I **lost** my keys yesterday, but my brother **found** them under the sofa.",
          uz: "Kecha kalitlarimni yoʻqotib qoʻydim, lekin akam ularni divan tagidan topdi.",
          why: [
            "Past simple: a finished story with a time (*yesterday*). The problem is over.",
            "Past Simple: vaqti bor (*yesterday*) tugagan voqea. Muammo hal boʻlgan.",
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**One question decides it: can you say WHEN, and is that time finished?** Yes → past simple. No (or the time is not finished) → present perfect.",
          uz: "**Bitta savol hal qiladi: QACHON ekanini ayta olasizmi va u vaqt tugaganmi?** Ha → Past Simple. Yoʻq (yoki vaqt tugamagan) → Present Perfect.",
        },
      ],
    },

    /* ───────────── 2. How they're built ───────────── */
    {
      id: "built",
      title: ["How they're built: side by side", "Qanday tuziladi: yonma-yon"],
      blocks: [
        {
          t: "words",
          items: [
            ["V2", "feʼlning 2-shakli (went, saw)"],
            ["V3", "feʼlning 3-shakli (gone, seen)"],
            ["helper verb", "yordamchi feʼl"],
          ],
        },
        {
          t: "formula",
          title: ["The two formulas", "Ikki formula"],
          rows: [
            { form: "+", formula: "Past simple: Subject + **V2**", example: "She **saw** the film on Friday.", uz: "Past Simple: Ega + V2" },
            { form: "+", formula: "Present perfect: Subject + **have / has** + **V3**", example: "She **has seen** the film.", uz: "Present Perfect: Ega + have / has + V3" },
          ],
        },
        {
          t: "table",
          caption: ["The same verb, two tenses", "Bitta feʼl, ikki zamon"],
          head: ["Verb", "Past simple (V2)", "Present perfect (have / has + V3)"],
          rows: [
            ["go", "I **went**", "I **have gone** / **been**"],
            ["see", "you **saw**", "you **have seen**"],
            ["eat", "he **ate**", "he **has eaten**"],
            ["do", "she **did**", "she **has done**"],
            ["write", "we **wrote**", "we **have written**"],
            ["visit", "they **visited**", "they **have visited**"],
          ],
        },
        {
          t: "p",
          en: "Look at the helper verbs. The **past simple** uses **did** for negatives and questions (*didn't see, Did you see?*). The **present perfect** uses **have / has** (*haven't seen, Have you seen?*). They never mix: ~~Did you have seen~~, ~~I haven't saw~~.",
          uz: "Yordamchi feʼllarga qarang. **Past Simple** inkor va soʻroq uchun **did** ishlatadi (*didn't see, Did you see?*). **Present Perfect** **have / has** ishlatadi (*haven't seen, Have you seen?*). Ular hech qachon aralashmaydi: ~~Did you have seen~~, ~~I haven't saw~~.",
        },
        {
          t: "note",
          tone: "warn",
          en: "**Same spelling, different form.** For regular verbs V2 and V3 look the same: *played, visited, finished*. So look for **have / has**. *I **played*** = past simple. *I **have played*** = present perfect.",
          uz: "**Yozilishi bir xil, shakli boshqa.** Toʻgʻri feʼllarda V2 va V3 bir xil koʻrinadi: *played, visited, finished*. Shuning uchun **have / has** ni qidiring. *I played* = Past Simple. *I have played* = Present Perfect.",
        },
      ],
    },

    /* ───────────── 3. Positive → Negative → Question ───────────── */
    {
      id: "forms",
      title: ["Positive → Negative → Question, both tenses", "Darak → Inkor → Soʻroq, ikkala zamon"],
      blocks: [
        {
          t: "words",
          items: [
            ["positive", "darak gap"],
            ["negative", "inkor gap"],
            ["question", "soʻroq gap"],
          ],
        },
        {
          t: "table",
          caption: ["🔍 What's the difference?", "🔍 Farqi nimada?"],
          head: ["", "Past simple", "Present perfect"],
          rows: [
            ["➕", "I **visited** Khiva in May.", "I **have visited** Khiva."],
            ["➖", "I **didn't visit** Khiva in May.", "I **haven't visited** Khiva."],
            ["❓", "**Did** you **visit** Khiva in May?", "**Have** you **visited** Khiva?"],
            ["Short answer", "Yes, I **did**. / No, I **didn't**.", "Yes, I **have**. / No, I **haven't**."],
          ],
        },
        {
          t: "example",
          en: "– **Have** you **done** your homework? – Yes, I **have**. I **did** it after school.",
          uz: "– Uy vazifangni qildingmi? – Ha, qildim. Darsdan keyin qildim.",
          why: [
            "The question is about **now** (is it done?) → present perfect. The answer gives a detail, *after school* → past simple.",
            "Savol **hozir** haqida (bajarilganmi?) → Present Perfect. Javobda tafsilot bor, *after school* → Past Simple.",
          ],
        },
        {
          t: "example",
          en: "I **haven't seen** Aziz today. I **didn't see** him yesterday either.",
          uz: "Bugun Azizni koʻrmadim. Kecha ham koʻrmagan edim.",
          why: [
            "*today* is not finished → **haven't seen**. *yesterday* is finished → **didn't see**.",
            "*today* hali tugamagan → **haven't seen**. *yesterday* tugagan → **didn't see**.",
          ],
        },
        {
          t: "diff",
          en: [
            "Past simple: **did / didn't + V1** in negatives and questions.",
            "Present perfect: **have / has / haven't / hasn't + V3** in negatives and questions.",
            "A short answer repeats the helper of the question: *Did you…? → Yes, I did.* *Have you…? → Yes, I have.*",
          ],
          uz: [
            "Past Simple: inkor va soʻroqda **did / didn't + V1**.",
            "Present Perfect: inkor va soʻroqda **have / has / haven't / hasn't + V3**.",
            "Qisqa javob savoldagi yordamchini takrorlaydi: *Did you…? → Yes, I did.* *Have you…? → Yes, I have.*",
          ],
        },
      ],
    },

    /* ───────────── 4. Conversations: news, then details ───────────── */
    {
      id: "more",
      title: ["Real conversations: news first, then details", "Haqiqiy suhbatlar: avval yangilik, keyin tafsilotlar"],
      blocks: [
        {
          t: "words",
          items: [
            ["conversation", "suhbat"],
            ["switch", "almashtirmoq, oʻtmoq"],
            ["headline", "sarlavha"],
          ],
        },
        {
          t: "p",
          en: "English speakers often **start** with the present perfect (the news, the headline) and then **switch** to the past simple for the details: when, where, how, what happened next.",
          uz: "Ingliz tilida gapiruvchilar koʻpincha **avval** Present Perfect bilan boshlaydi (yangilik, sarlavha), keyin tafsilotlar uchun Past Simple ga **oʻtadi**: qachon, qayerda, qanday, keyin nima boʻldi.",
        },
        {
          t: "steps",
          title: ["One conversation, two tenses", "Bitta suhbat, ikki zamon"],
          en: [
            "– **Have** you ever **been** to Tashkent City Park? *(experience, no time → present perfect)*",
            "– Yes, I **have**. I **went** there last weekend. *(now a time → past simple)*",
            "– **Did** you **go** on the big wheel? *(details of that visit → past simple)*",
            "– Yes! It **was** amazing. *(still the same visit)*",
          ],
          uz: [
            "– Hech Tashkent City Parkda boʻlganmisan? *(tajriba, vaqt yoʻq → Present Perfect)*",
            "– Ha, boʻlganman. Oʻtgan dam olish kunlari bordim. *(endi vaqt bor → Past Simple)*",
            "– Katta charxpalakka chiqdingmi? *(oʻsha tashrif tafsilotlari → Past Simple)*",
            "– Ha! Ajoyib edi. *(hali ham oʻsha tashrif)*",
          ],
        },
        {
          t: "example",
          en: "Guess what? Malika **has won** the chess competition! She **beat** three boys in the final.",
          uz: "Bilasanmi? Malika shaxmat musobaqasida gʻolib boʻldi! U finalda uchta bolani yutdi.",
          why: [
            "**has won** = the news (headline). **beat** = a detail of the finished competition.",
            "**has won** = yangilik (sarlavha). **beat** = tugagan musobaqaning tafsiloti.",
          ],
        },
        {
          t: "formula",
          title: ["Questions with When…? and How long…?", "When…? va How long…? savollari"],
          rows: [
            { form: "?", formula: "**When did** + subject + V1? → past simple", example: "**When did** you **arrive**?", uz: "When did + ega + V1? → Past Simple" },
            { form: "?", formula: "**How long have / has** + subject + V3? → present perfect", example: "**How long have** you **lived** here?", uz: "How long have / has + ega + V3? → Present Perfect" },
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**When…?** always asks for a finished time, so it always takes the **past simple**. ~~When have you arrived?~~ is wrong. **How long…?** about something still going on takes the **present perfect**.",
          uz: "**When…?** doim tugagan vaqtni soʻraydi, shuning uchun doim **Past Simple** bilan keladi. ~~When have you arrived?~~ – xato. Hali davom etayotgan narsa haqidagi **How long…?** **Present Perfect** bilan keladi.",
        },
      ],
    },

    /* ───────────── 5. Exceptions and tricky cases ───────────── */
    {
      id: "exceptions",
      title: ["Tricky cases", "Qiyin holatlar"],
      blocks: [
        {
          t: "words",
          items: [
            ["no longer", "endi … emas"],
            ["alive", "tirik"],
            ["period", "davr, oraliq"],
          ],
        },
        {
          t: "p",
          en: "**1. today, this week, this year.** If the period is **not finished**, use the present perfect: *I **have drunk** three cups of tea **today**.* (The day is not over.) If you mean a **finished part** of it, use the past simple: *I **drank** tea **this morning**.* (said in the afternoon: the morning is over).",
          uz: "**1. today, this week, this year.** Agar davr **tugamagan** boʻlsa, Present Perfect: *I have drunk three cups of tea today.* (Kun hali tugamagan.) Agar uning **tugagan qismini** nazarda tutsangiz, Past Simple: *I drank tea this morning.* (tushdan keyin aytilgan: ertalab oʻtib ketgan).",
        },
        {
          t: "example",
          en: "It's 3 pm. I **have drunk** three cups of tea **today**. I **drank** the first one at 7 o'clock.",
          uz: "Soat 15:00. Bugun uch piyola choy ichdim. Birinchisini soat 7 da ichdim.",
          why: [
            "*today* is not over → **have drunk** (the number can still grow). *at 7 o'clock* is a finished moment → **drank**.",
            "*today* hali tugamagan → **have drunk** (soni hali oshishi mumkin). *at 7 o'clock* – tugagan lahza → **drank**.",
          ],
        },
        {
          t: "p",
          en: "**2. People who are no longer alive.** Their life is finished, so we use the past simple for their experiences: *Alisher Navoi **wrote** many poems.* (not ~~has written~~). But for a living writer: *My aunt **has written** two books.*",
          uz: "**2. Endi hayot boʻlmagan odamlar.** Ularning hayoti tugagan, shuning uchun ularning tajribasi uchun Past Simple ishlatamiz: *Alisher Navoi wrote many poems.* (~~has written~~ emas). Lekin tirik yozuvchi uchun: *My aunt has written two books.*",
        },
        {
          t: "p",
          en: "**3. It's the first time…** After *It's the first time / the second time*, English uses the **present perfect**: *This is the first time I **have eaten** sushi.* (not ~~I eat~~ or ~~I ate~~).",
          uz: "**3. It's the first time…** *It's the first time / the second time* dan keyin ingliz tilida **Present Perfect** ishlatiladi: *This is the first time I have eaten sushi.* (~~I eat~~ yoki ~~I ate~~ emas).",
        },
        {
          t: "p",
          en: "**4. Things that stopped.** *I **lived** in Andijan for five years.* (I don't live there now: finished → past simple.) *I **have lived** in Tashkent for five years.* (I still live here → present perfect.) The word **for** fits both: look at whether it is still true.",
          uz: "**4. Toʻxtagan narsalar.** *I lived in Andijan for five years.* (Hozir u yerda yashamayman: tugagan → Past Simple.) *I have lived in Tashkent for five years.* (Hali ham shu yerda yashayman → Present Perfect.) **for** soʻzi ikkalasiga ham mos: hali ham toʻgʻrimi, shunga qarang.",
        },
        {
          t: "note",
          tone: "tip",
          en: "**American English** sometimes uses the past simple with *just, already, yet*: *Did you eat yet?* In this course we use the British way: *Have you eaten yet?* Both are understood.",
          uz: "**Amerika inglizchasida** baʼzan *just, already, yet* bilan Past Simple ishlatiladi: *Did you eat yet?* Bu kursda biz Britaniya usulini ishlatamiz: *Have you eaten yet?* Ikkalasi ham tushuniladi.",
        },
      ],
    },

    /* ───────────── 6. When we use each one ───────────── */
    {
      id: "use",
      title: ["When we use each one", "Qaysi birini qachon ishlatamiz"],
      blocks: [
        {
          t: "table",
          caption: ["Choose by the job", "Vazifasiga qarab tanlang"],
          head: ["Job", "Tense", "Example"],
          rows: [
            ["A finished time is said", "Past simple", "We **moved** here **in 2019**."],
            ["A story: one thing after another", "Past simple", "I **woke up**, **washed** and **ran** to school."],
            ["Asking *When…?*", "Past simple", "**When did** you **buy** it?"],
            ["Life experience, no time", "Present perfect", "I've **never ridden** a horse."],
            ["A result we can see now", "Present perfect", "Someone **has eaten** my cake!"],
            ["Started in the past, still true", "Present perfect", "She **has had** this phone **since** May."],
            ["Unfinished time (*today, this week*)", "Present perfect", "I **have read** two chapters **this week**."],
          ],
        },
        {
          t: "example",
          en: "We **moved** to Namangan in 2019. We **have lived** here since then.",
          uz: "Biz 2019-yilda Namanganga koʻchib keldik. Oʻshandan beri shu yerda yashaymiz.",
          why: [
            "The move happened once, in 2019 → **moved**. The living goes on until now → **have lived**.",
            "Koʻchish bir marta, 2019-yilda boʻlgan → **moved**. Yashash hozirgacha davom etmoqda → **have lived**.",
          ],
        },
        {
          t: "example",
          en: "Someone **has taken** my pen! It **was** on my desk a minute ago.",
          uz: "Kimdir ruchkamni olib ketibdi! Bir daqiqa oldin stolimda edi.",
          why: [
            "**has taken** = the result now (no pen). **was … a minute ago** = a finished time.",
            "**has taken** = hozirgi natija (ruchka yoʻq). **was … a minute ago** = tugagan vaqt.",
          ],
        },
      ],
    },

    /* ───────────── 7. Signal words ───────────── */
    {
      id: "signals",
      title: ["Signal words: which tense do they call?", "Belgi soʻzlar: qaysi zamonni chaqiradi?"],
      blocks: [
        {
          t: "words",
          items: [
            ["signal word", "belgi soʻz"],
            ["time expression", "vaqt ifodasi"],
          ],
        },
        {
          t: "table",
          head: ["Past simple", "Present perfect", "Both (it depends)"],
          rows: [
            ["yesterday", "ever / never", "today"],
            ["last week / month / year", "just", "this week / month / year"],
            ["… ago", "already", "for"],
            ["in 2020 / in May", "yet", "recently"],
            ["when I was a child", "since", "always"],
            ["When…?", "so far / up to now", ""],
            ["the day before yesterday", "How long…? (still true)", ""],
          ],
        },
        {
          t: "diff",
          en: [
            "**ago** looks back from now to a **finished point** → past simple: *two days ago*.",
            "**since** joins a point in the past **to now** → present perfect: *since Monday*.",
            "**for** can be either: still true → *have lived … for*; finished → *lived … for*.",
            "**today / this week**: not finished → present perfect; a finished part → past simple.",
          ],
          uz: [
            "**ago** hozirdan **tugagan nuqtaga** qaraydi → Past Simple: *two days ago*.",
            "**since** oʻtmishdagi nuqtani **hozir bilan** bogʻlaydi → Present Perfect: *since Monday*.",
            "**for** ikkalasi bilan ham kelishi mumkin: hali toʻgʻri → *have lived … for*; tugagan → *lived … for*.",
            "**today / this week**: tugamagan → Present Perfect; tugagan qismi → Past Simple.",
          ],
        },
        {
          t: "example",
          en: "I **met** Javohir three years **ago**. I **have known** him **since** then.",
          uz: "Javohir bilan uch yil oldin tanishganman. Oʻshandan beri uni taniyman.",
          why: [
            "**ago** → finished point → **met**. **since** then → until now → **have known**.",
            "**ago** → tugagan nuqta → **met**. **since** then → hozirgacha → **have known**.",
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
            ["trap", "tuzoq"],
            ["ending", "qoʻshimcha"],
          ],
        },
        {
          t: "p",
          en: "In Uzbek, **-di** (*bordim*) and **-gan** (*borganman*) help a lot, but they don't match English 100%. Uzbek **-di** is used for news too (*Akam keldi!*), and English needs the present perfect there (*My brother **has arrived**!*).",
          uz: "Oʻzbek tilida **-di** (*bordim*) va **-gan** (*borganman*) juda yordam beradi, lekin ular inglizcha bilan 100% mos kelmaydi. Oʻzbekcha **-di** yangiliklar uchun ham ishlatiladi (*Akam keldi!*), inglizchada esa u yerda Present Perfect kerak (*My brother has arrived!*).",
        },
        {
          t: "table",
          caption: ["Uzbek -di: news or a story?", "Oʻzbekcha -di: yangilikmi yoki hikoyami?"],
          head: ["Uzbek", "Is there a finished time?", "English"],
          rows: [
            ["Akam **keldi**!", "no, it's news", "My brother **has arrived**!"],
            ["Akam kecha **keldi**.", "yes: *kecha*", "My brother **arrived** yesterday."],
            ["Telefonim **buzildi**.", "no, the result is now", "My phone **has broken**."],
            ["Telefonim oʻtgan hafta **buzildi**.", "yes: *oʻtgan hafta*", "My phone **broke** last week."],
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**The trick for Uzbek speakers:** before you translate *-di*, ask: **is there a finished time in the sentence or in the story?** Yes → past simple. No, it's news or a result now → present perfect.",
          uz: "**Oʻzbek tilida soʻzlashuvchilar uchun usul:** *-di* ni tarjima qilishdan oldin soʻrang: **gapda yoki hikoyada tugagan vaqt bormi?** Ha → Past Simple. Yoʻq, bu yangilik yoki hozirgi natija → Present Perfect.",
        },
        {
          t: "p",
          en: "**-gan + a time.** In Uzbek you can say *2020-yilda Samarqandga borganman*. In English, a finished time **always** wins: *I **went** to Samarkand in 2020.* (not ~~I have been to Samarkand in 2020~~).",
          uz: "**-gan + vaqt.** Oʻzbek tilida *2020-yilda Samarqandga borganman* deyish mumkin. Inglizchada tugagan vaqt **doim** gʻolib: *I went to Samarkand in 2020.* (~~I have been to Samarkand in 2020~~ emas).",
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
          wrong: "I have visited my grandmother last Sunday.",
          right: "I **visited** my grandmother last Sunday.",
          why: ["*last Sunday* is a finished time → past simple.", "*last Sunday* – tugagan vaqt → Past Simple."],
        },
        {
          t: "mistake",
          wrong: "When have you started learning English?",
          right: "When **did** you **start** learning English?",
          why: ["*When…?* asks for a finished time → always past simple.", "*When…?* tugagan vaqtni soʻraydi → doim Past Simple."],
        },
        {
          t: "mistake",
          wrong: "Did you ever eat horse meat?",
          right: "**Have** you ever **eaten** horse meat?",
          why: ["Life experience with *ever* → present perfect (British English).", "*ever* bilan hayotiy tajriba → Present Perfect (Britaniya inglizchasi)."],
        },
        {
          t: "mistake",
          wrong: "My uncle works in this bank since 2015.",
          right: "My uncle **has worked** in this bank since 2015.",
          why: ["*since* + still true → present perfect, not the present simple.", "*since* + hali toʻgʻri → Present Perfect, Present Simple emas."],
        },
        {
          t: "mistake",
          wrong: "I've seen him two days ago.",
          right: "I **saw** him two days ago.",
          why: ["*ago* = a finished point in time → past simple.", "*ago* = tugagan vaqt nuqtasi → Past Simple."],
        },
        {
          t: "mistake",
          wrong: "This is the first time I see snow!",
          right: "This is the first time I **have seen** snow!",
          why: ["*the first time…* takes the present perfect.", "*the first time…* Present Perfect bilan keladi."],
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
          head: ["", "Past simple", "Present perfect"],
          rows: [
            ["Form", "V2 · *did / didn't* + V1", "*have / has* + V3"],
            ["Time", "finished, said: *yesterday, ago, in 2020*", "not said or not finished: *ever, yet, since, today*"],
            ["Looks at", "then", "now"],
            ["Questions", "**When did** you go?", "**Have** you ever been? **How long have** you…?"],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "A finished time (*yesterday, ago, last…, in 2020*) → past simple. Always.",
            "*When…?* → past simple.",
            "Experience, news, a result now → present perfect.",
            "News first (present perfect), then details (past simple).",
            "Uzbek *-di* without a time is often present perfect in English.",
          ],
          uz: [
            "Tugagan vaqt (*yesterday, ago, last…, in 2020*) → Past Simple. Doim.",
            "*When…?* → Past Simple.",
            "Tajriba, yangilik, hozirgi natija → Present Perfect.",
            "Avval yangilik (Present Perfect), keyin tafsilotlar (Past Simple).",
            "Vaqtsiz oʻzbekcha *-di* inglizchada koʻpincha Present Perfect boʻladi.",
          ],
        },
      ],
    },
  ],

  exercises: [
    /* ───────────── Exercise 1 ───────────── */
    {
      id: "pvp-e1",
      title: ["Which tense? Look at the time", "Qaysi zamon? Vaqtga qarang"],
      instr: ["Choose the right form.", "Toʻgʻri shaklni tanlang."],
      questions: [
        {
          id: "pvp-e1-q1", kind: "choose",
          prompt: "I ___ this book last month.",
          options: ["read", "have read"], accepted: ["read"],
          hint: ["Is *last month* finished?", "*last month* tugaganmi?"],
          why: ["*last month* is a finished time → past simple: **read** (V2, said *red*).", "*last month* – tugagan vaqt → Past Simple: **read** (V2, *red* deb oʻqiladi)."],
          tr: "Bu kitobni oʻtgan oy oʻqidim.",
        },
        {
          id: "pvp-e1-q2", kind: "choose",
          prompt: "I ___ this book three times.",
          options: ["have read", "read"], accepted: ["have read"],
          hint: ["Is a time said? What is this sentence about: then, or my life so far?", "Vaqt aytilganmi? Bu gap nima haqida: oʻsha vaqt haqidami yoki shu paytgacha boʻlgan hayotim haqidami?"],
          why: ["No finished time, it's my experience → **have read**.", "Tugagan vaqt yoʻq, bu mening tajribam → **have read**."],
          tr: "Bu kitobni uch marta oʻqiganman.",
        },
        {
          id: "pvp-e1-q3", kind: "choose",
          prompt: "Aziz ___ his leg two weeks ago.",
          options: ["broke", "has broken"], accepted: ["broke"],
          hint: ["Look for a signal word: *ago*.", "Belgi soʻzni toping: *ago*."],
          why: ["*ago* = a finished point → **broke**.", "*ago* = tugagan nuqta → **broke**."],
          tr: "Aziz ikki hafta oldin oyogʻini sindirdi.",
        },
        {
          id: "pvp-e1-q4", kind: "choose",
          prompt: "Oh no! Aziz ___ his leg. He can't play in the match.",
          options: ["has broken", "broke"], accepted: ["has broken"],
          hint: ["No time is said. The result matters now: what can't he do?", "Vaqt aytilmagan. Natija hozir muhim: u nima qila olmaydi?"],
          why: ["News + a result now (he can't play) → **has broken**.", "Yangilik + hozirgi natija (oʻynay olmaydi) → **has broken**."],
          tr: "Voy! Aziz oyogʻini sindirib oldi. U oʻyinda oʻynay olmaydi.",
        },
        {
          id: "pvp-e1-q5", kind: "choose",
          prompt: "___ you ___ the new Uzbek film? Everyone is talking about it.",
          options: ["Have … seen", "Did … see"], accepted: ["Have … seen", "Have seen"],
          hint: ["Is there a time? Is it about a finished moment or about now?", "Vaqt bormi? Bu tugagan lahza haqidami yoki hozir haqidami?"],
          why: ["No time, experience up to now → **Have** you **seen**…?", "Vaqt yoʻq, hozirgacha boʻlgan tajriba → **Have** you **seen**…?"],
          tr: "Yangi oʻzbek filmini koʻrdingmi? Hamma u haqida gapiryapti.",
        },
        {
          id: "pvp-e1-q6", kind: "choose",
          prompt: "When ___ to Bukhara?",
          options: ["did you go", "have you gone", "have you been"], accepted: ["did you go"],
          hint: ["Which question word starts the sentence?", "Gap qaysi soʻroq soʻzi bilan boshlanyapti?"],
          why: ["*When…?* always takes the past simple → **did you go**.", "*When…?* doim Past Simple bilan → **did you go**."],
          tr: "Buxoroga qachon bording?",
        },
      ],
    },

    /* ───────────── Exercise 2 ───────────── */
    {
      id: "pvp-e2",
      title: ["Put the verb in the right tense", "Feʼlni toʻgʻri zamonga qoʻying"],
      instr: ["Type the past simple or the present perfect of the verb in brackets.", "Qavs ichidagi feʼlni Past Simple yoki Present Perfect shaklida yozing."],
      questions: [
        {
          id: "pvp-e2-q1", kind: "type",
          prompt: "We ___ (go) to the zoo yesterday.",
          accepted: ["went"],
          hint: ["*yesterday*: finished or not?", "*yesterday*: tugaganmi yoki yoʻqmi?"],
          why: ["*yesterday* → past simple: go → **went**.", "*yesterday* → Past Simple: go → **went**."],
          tr: "Kecha hayvonot bogʻiga bordik.",
        },
        {
          id: "pvp-e2-q2", kind: "type",
          prompt: "My sister ___ (never / fly) on a plane.",
          accepted: ["has never flown", "'s never flown"],
          hint: ["*never* = in her whole life up to now. *fly* is irregular: fly – flew – …?", "*never* = shu paytgacha butun hayotida. *fly* – notoʻgʻri feʼl: fly – flew – …?"],
          why: ["Experience with *never* → **has never flown** (fly – flew – **flown**).", "*never* bilan tajriba → **has never flown** (fly – flew – **flown**)."],
          tr: "Opam hech qachon samolyotda uchmagan.",
        },
        {
          id: "pvp-e2-q3", kind: "type",
          prompt: "I ___ (live) in Andijan when I was a child.",
          accepted: ["lived"],
          hint: ["*when I was a child*: is that time finished?", "*when I was a child*: u vaqt tugaganmi?"],
          why: ["Childhood is over → past simple **lived**.", "Bolalik tugagan → Past Simple **lived**."],
          tr: "Bolaligimda Andijonda yashaganman.",
        },
        {
          id: "pvp-e2-q4", kind: "type",
          prompt: "They ___ (be) married since 2010.",
          accepted: ["have been", "'ve been"],
          hint: ["*since* + still true now. What is the V3 of *be*?", "*since* + hozir ham toʻgʻri. *be* ning V3 shakli qanday?"],
          why: ["*since* → present perfect: **have been**.", "*since* → Present Perfect: **have been**."],
          tr: "Ular 2010-yildan beri turmush qurgan.",
        },
        {
          id: "pvp-e2-q5", kind: "type",
          prompt: "Look! Somebody ___ (open) the window.",
          accepted: ["has opened", "'s opened"],
          hint: ["We can see the result now. No time is said.", "Natijani hozir koʻryapmiz. Vaqt aytilmagan."],
          why: ["A result now → **has opened**.", "Hozirgi natija → **has opened**."],
          tr: "Qara! Kimdir derazani ochib qoʻyibdi.",
        },
        {
          id: "pvp-e2-q6", kind: "type",
          prompt: "Alisher Navoi ___ (write) \"Khamsa\".",
          accepted: ["wrote"],
          hint: ["Is the writer still alive?", "Yozuvchi hali tirikmi?"],
          why: ["His life is finished → past simple **wrote**.", "Uning hayoti tugagan → Past Simple **wrote**."],
          tr: "Alisher Navoiy \"Xamsa\"ni yozgan.",
        },
        {
          id: "pvp-e2-q7", kind: "type",
          prompt: "I ___ (not / finish) my project yet.",
          accepted: ["haven't finished", "have not finished"],
          hint: ["*yet* belongs to which tense?", "*yet* qaysi zamonga tegishli?"],
          why: ["*yet* → present perfect negative: **haven't finished**.", "*yet* → Present Perfect inkor: **haven't finished**."],
          tr: "Loyihamni hali tugatmadim.",
        },
      ],
    },

    /* ───────────── Exercise 3 ───────────── */
    {
      id: "pvp-e3",
      title: ["Signal words", "Belgi soʻzlar"],
      instr: ["Choose the signal word that fits the tense.", "Zamonga mos belgi soʻzni tanlang."],
      questions: [
        {
          id: "pvp-e3-q1", kind: "choose",
          prompt: "I have studied English ___ September.",
          options: ["since", "ago", "last"], accepted: ["since"],
          hint: ["The verb is present perfect. Which word joins the past to now?", "Feʼl Present Perfect da. Qaysi soʻz oʻtmishni hozir bilan bogʻlaydi?"],
          why: ["**since** + a starting point → present perfect.", "**since** + boshlanish nuqtasi → Present Perfect."],
          tr: "Sentyabrdan beri ingliz tilini oʻrganyapman.",
        },
        {
          id: "pvp-e3-q2", kind: "choose",
          prompt: "We moved to this house ten years ___.",
          options: ["ago", "since", "for"], accepted: ["ago"],
          hint: ["The verb is past simple. Which word comes after a time?", "Feʼl Past Simple da. Qaysi soʻz vaqtdan keyin keladi?"],
          why: ["*ten years* **ago** = a finished point → past simple.", "*ten years* **ago** = tugagan nuqta → Past Simple."],
          tr: "Bu uyga oʻn yil oldin koʻchib kelganmiz.",
        },
        {
          id: "pvp-e3-q3", kind: "choose",
          prompt: "Have you finished your homework ___?",
          options: ["yet", "ago", "yesterday"], accepted: ["yet"],
          hint: ["A present perfect question; the word goes at the end.", "Present Perfect savol; soʻz oxirida turadi."],
          why: ["**yet** at the end of a present perfect question.", "Present Perfect savolining oxirida **yet**."],
          tr: "Uy vazifangni tugatdingmi?",
        },
        {
          id: "pvp-e3-q4", kind: "choose",
          prompt: "She called me ___ night.",
          options: ["last", "since", "ever"], accepted: ["last"],
          hint: ["The verb is past simple: *called*.", "Feʼl Past Simple da: *called*."],
          why: ["**last night** = finished time → past simple.", "**last night** = tugagan vaqt → Past Simple."],
          tr: "U kecha kechqurun menga qoʻngʻiroq qildi.",
        },
        {
          id: "pvp-e3-q5", kind: "choose",
          prompt: "Has your brother ___ been to Kazakhstan?",
          options: ["ever", "ago", "last"], accepted: ["ever"],
          hint: ["A question about life experience.", "Hayotiy tajriba haqida savol."],
          why: ["**ever** in experience questions, before the V3.", "Tajriba savollarida V3 dan oldin **ever**."],
          tr: "Akang hech Qozogʻistonda boʻlganmi?",
        },
      ],
    },

    /* ───────────── Exercise 4 ───────────── */
    {
      id: "pvp-e4",
      title: ["Questions and answers", "Savollar va javoblar"],
      instr: ["Write the question or the short answer.", "Savolni yoki qisqa javobni yozing."],
      questions: [
        {
          id: "pvp-e4-q1", kind: "full",
          prompt: "Ask when: you / buy / that jacket",
          accepted: ["When did you buy that jacket?"],
          hint: ["*When* + which helper verb?", "*When* + qaysi yordamchi feʼl?"],
          why: ["*When…?* → past simple: **When did you buy** that jacket?", "*When…?* → Past Simple: **When did you buy** that jacket?"],
          tr: "U kurtkani qachon sotib olding?",
        },
        {
          id: "pvp-e4-q2", kind: "full",
          prompt: "Ask how long: you / know / Malika",
          accepted: ["How long have you known Malika?"],
          hint: ["You still know her. *How long* + have + you + V3.", "Uni hali ham taniysiz. *How long* + have + you + V3."],
          why: ["Still true → **How long have you known** Malika?", "Hali toʻgʻri → **How long have you known** Malika?"],
          tr: "Malikani qancha vaqtdan beri taniysan?",
        },
        {
          id: "pvp-e4-q3", kind: "full",
          prompt: "Ask about experience: you / ever / try / Khorezm plov",
          accepted: ["Have you ever tried Khorezm plov?"],
          hint: ["*ever* → which tense? Where does *ever* go?", "*ever* → qaysi zamon? *ever* qayerga qoʻyiladi?"],
          why: ["**Have you ever tried** Khorezm plov? *ever* goes before the V3.", "**Have you ever tried** Khorezm plov? *ever* V3 dan oldin turadi."],
          tr: "Hech Xorazm palovini tatib koʻrganmisan?",
        },
        {
          id: "pvp-e4-q4", kind: "full",
          prompt: "Short answer (yes): Did you enjoy the concert?",
          accepted: ["Yes, I did."],
          hint: ["Repeat the helper from the question.", "Savoldagi yordamchi feʼlni takrorlang."],
          why: ["*Did you…?* → **Yes, I did.**", "*Did you…?* → **Yes, I did.**"],
          tr: "Ha, yoqdi.",
        },
        {
          id: "pvp-e4-q5", kind: "full",
          prompt: "Short answer (no): Have they arrived?",
          accepted: ["No, they haven't.", "No, they have not."],
          hint: ["Repeat the helper from the question, with *not*.", "Savoldagi yordamchi feʼlni *not* bilan takrorlang."],
          why: ["*Have they…?* → **No, they haven't.**", "*Have they…?* → **No, they haven't.**"],
          tr: "Yoʻq, kelishmadi.",
        },
      ],
    },

    /* ───────────── Exercise 5 ───────────── */
    {
      id: "pvp-e5",
      title: ["News first, then details", "Avval yangilik, keyin tafsilotlar"],
      instr: ["Type the right form of the verb in brackets.", "Qavs ichidagi feʼlning toʻgʻri shaklini yozing."],
      questions: [
        {
          id: "pvp-e5-q1", kind: "type",
          prompt: "Great news! Dad ___ (buy) a new car.",
          accepted: ["has bought", "'s bought"],
          hint: ["It's the headline, with no time.", "Bu sarlavha, vaqtsiz."],
          why: ["News → **has bought**.", "Yangilik → **has bought**."],
          tr: "Ajoyib yangilik! Dadam yangi mashina sotib oldi.",
        },
        {
          id: "pvp-e5-q2", kind: "type",
          prompt: "He ___ (get) it on Saturday.",
          accepted: ["got"],
          hint: ["Now there's a finished time: *on Saturday*.", "Endi tugagan vaqt bor: *on Saturday*."],
          why: ["A detail with a time → **got**.", "Vaqtli tafsilot → **got**."],
          tr: "U uni shanba kuni oldi.",
        },
        {
          id: "pvp-e5-q3", kind: "type",
          prompt: "– Have you heard? Javohir ___ (pass) his driving test!",
          accepted: ["has passed", "'s passed"],
          hint: ["*Have you heard?* = I'm telling you news.", "*Have you heard?* = sizga yangilik aytyapman."],
          why: ["News without a time → **has passed**.", "Vaqtsiz yangilik → **has passed**."],
          tr: "– Eshitdingmi? Javohir haydovchilik imtihonidan oʻtdi!",
        },
        {
          id: "pvp-e5-q4", kind: "type",
          prompt: "– Really? When ___ (he / take) it?",
          accepted: ["did he take"],
          hint: ["Question word *When* → which tense?", "*When* soʻroq soʻzi → qaysi zamon?"],
          why: ["*When…?* → **did he take**.", "*When…?* → **did he take**."],
          tr: "– Rostdanmi? U uni qachon topshirdi?",
        },
        {
          id: "pvp-e5-q5", kind: "type",
          prompt: "– This morning. He ___ (be) very nervous, but he did well.",
          accepted: ["was"],
          hint: ["*This morning* is over and it's a detail of the story.", "*This morning* oʻtib ketgan va bu hikoya tafsiloti."],
          why: ["A finished time, part of the story → **was**.", "Tugagan vaqt, hikoyaning qismi → **was**."],
          tr: "– Bugun ertalab. U juda hayajonlangan edi, lekin yaxshi topshirdi.",
        },
      ],
    },

    /* ───────────── Exercise 6 ───────────── */
    {
      id: "pvp-e6",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one. For 'right or wrong', choose.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing. 'Toʻgʻri yoki xato' savollarida tanlang."],
      questions: [
        {
          id: "pvp-e6-q1", kind: "mistake",
          prompt: "I saw Aziz two days since at the bazaar.",
          badIndex: 5, accepted: ["ago"],
          hint: ["*saw* is past simple. Which word looks back from now to a finished point?", "*saw* – Past Simple. Qaysi soʻz hozirdan tugagan nuqtaga qaraydi?"],
          why: ["Past simple + a finished point → *two days* **ago**. *since* is for the present perfect.", "Past Simple + tugagan nuqta → *two days* **ago**. *since* Present Perfect uchun."],
          tr: "Azizni ikki kun oldin bozorda koʻrdim.",
        },
        {
          id: "pvp-e6-q2", kind: "mistake",
          prompt: "She has lived in Termez for 2015.",
          badIndex: 5, accepted: ["since"],
          hint: ["*2015* is a point in time. Which word goes with a point?", "*2015* – vaqt nuqtasi. Nuqta bilan qaysi soʻz keladi?"],
          why: ["A starting point → **since** 2015.", "Boshlanish nuqtasi → **since** 2015."],
          tr: "U 2015-yildan beri Termizda yashaydi.",
        },
        {
          id: "pvp-e6-q3", kind: "mistake",
          prompt: "Did you ever been to Fergana?",
          badIndex: 0, accepted: ["Have"],
          hint: ["*been* is a V3. Which helper goes with a V3?", "*been* – V3. V3 bilan qaysi yordamchi keladi?"],
          why: ["V3 needs **have**: *Have you ever been to Fergana?*", "V3 ga **have** kerak: *Have you ever been to Fergana?*"],
          tr: "Hech Fargʻonada boʻlganmisan?",
        },
        {
          id: "pvp-e6-q4", kind: "rightwrong",
          prompt: "I have lost my phone last week.",
          accepted: ["wrong"],
          hint: ["Check the time at the end.", "Oxiridagi vaqtni tekshiring."],
          why: ["*last week* → past simple: *I **lost** my phone last week.*", "*last week* → Past Simple: *I lost my phone last week.*"],
          tr: "Oʻtgan hafta telefonimni yoʻqotib qoʻydim.",
        },
        {
          id: "pvp-e6-q5", kind: "rightwrong",
          prompt: "We have known each other since we were five.",
          accepted: ["right"],
          hint: ["Still true now? *since* + a point?", "Hozir ham toʻgʻrimi? *since* + nuqta?"],
          why: ["Still true + *since* → present perfect. Correct.", "Hali toʻgʻri + *since* → Present Perfect. Toʻgʻri."],
          tr: "Biz besh yoshimizdan beri bir-birimizni taniymiz.",
        },
        {
          id: "pvp-e6-q6", kind: "rightwrong",
          prompt: "When have you finished school?",
          accepted: ["wrong"],
          hint: ["Which tense goes with *When…?*", "*When…?* bilan qaysi zamon keladi?"],
          why: ["*When…?* → past simple: *When **did** you **finish** school?*", "*When…?* → Past Simple: *When did you finish school?*"],
          tr: "Maktabni qachon tugatgansan?",
        },
        {
          id: "pvp-e6-q7", kind: "rightwrong",
          prompt: "This is the first time I have been to a football match.",
          accepted: ["right"],
          hint: ["What tense comes after *the first time*?", "*the first time* dan keyin qaysi zamon keladi?"],
          why: ["*the first time…* → present perfect. Correct.", "*the first time…* → Present Perfect. Toʻgʻri."],
          tr: "Futbol oʻyiniga birinchi marta kelishim.",
        },
      ],
    },

    /* ───────────── Exercise 7 ───────────── */
    {
      id: "pvp-e7",
      title: ["Word order", "Soʻz tartibi"],
      instr: ["Put the words in the right order.", "Soʻzlarni toʻgʻri tartibda joylashtiring."],
      questions: [
        {
          id: "pvp-e7-q1", kind: "order",
          prompt: "ago / arrived / an / hour / they",
          words: ["ago", "arrived", "an", "hour", "they"],
          accepted: ["They arrived an hour ago."],
          hint: ["Subject + verb + time. *ago* comes after the time.", "Ega + feʼl + vaqt. *ago* vaqtdan keyin keladi."],
          why: ["**They arrived an hour ago.** *an hour ago* = finished time.", "**They arrived an hour ago.** *an hour ago* = tugagan vaqt."],
          tr: "Ular bir soat oldin kelishdi.",
        },
        {
          id: "pvp-e7-q2", kind: "order",
          prompt: "just / the / has / film / started",
          words: ["just", "the", "has", "film", "started"],
          accepted: ["The film has just started."],
          hint: ["*just* goes between *has* and the V3.", "*just* *has* va V3 orasida turadi."],
          why: ["**The film has just started.**", "**The film has just started.**"],
          tr: "Film hozirgina boshlandi.",
        },
        {
          id: "pvp-e7-q3", kind: "order",
          prompt: "did / when / phone / you / your / lose",
          words: ["did", "when", "phone", "you", "your", "lose"],
          accepted: ["When did you lose your phone?"],
          hint: ["Start with the question word.", "Soʻroq soʻzidan boshlang."],
          why: ["**When did you lose your phone?** When + did + subject + V1.", "**When did you lose your phone?** When + did + ega + V1."],
          tr: "Telefoningni qachon yoʻqotding?",
        },
        {
          id: "pvp-e7-q4", kind: "order",
          prompt: "this / three / have / I / tests / week / had",
          words: ["this", "three", "have", "I", "tests", "week", "had"],
          accepted: ["I have had three tests this week.", "This week I have had three tests."],
          hint: ["*this week* is not finished. *have* + *had*?", "*this week* tugamagan. *have* + *had*?"],
          why: ["**I have had three tests this week.** Unfinished week → present perfect; *had* is the V3 of *have*.", "**I have had three tests this week.** Tugamagan hafta → Present Perfect; *had* – *have* ning V3 shakli."],
          tr: "Bu hafta uchta test topshirdim.",
        },
      ],
    },

    /* ───────────── Exercise 8 ───────────── */
    {
      id: "pvp-e8",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English. Think: is there a finished time?", "Gapni ingliz tilida yozing. Oʻylang: tugagan vaqt bormi?"],
      questions: [
        {
          id: "pvp-e8-q1", kind: "translate",
          prompt: "Akam keldi!",
          accepted: ["My brother has arrived!", "My brother has come!", "My brother has arrived.", "My brother has come.", "My brother's arrived!", "My brother's come!"],
          hint: ["*-di*, but is there a time? Or is it news?", "*-di*, lekin vaqt bormi? Yoki bu yangilikmi?"],
          why: ["News without a time → **My brother has arrived!**", "Vaqtsiz yangilik → **My brother has arrived!**"],
          tr: "My brother has arrived!",
        },
        {
          id: "pvp-e8-q2", kind: "translate",
          prompt: "Akam kecha keldi.",
          accepted: ["My brother arrived yesterday.", "My brother came yesterday.", "Yesterday my brother arrived.", "Yesterday my brother came."],
          hint: ["Now there's a time: *kecha*.", "Endi vaqt bor: *kecha*."],
          why: ["*yesterday* → past simple: **My brother arrived yesterday.**", "*yesterday* → Past Simple: **My brother arrived yesterday.**"],
          tr: "My brother arrived yesterday.",
        },
        {
          id: "pvp-e8-q3", kind: "translate",
          prompt: "Qachon tugʻilgansan?",
          accepted: ["When were you born?"],
          hint: ["*When…?* and *be born* (born = V3, but we use *was / were*).", "*When…?* va *be born* (born = V3, lekin *was / were* ishlatamiz)."],
          why: ["*When…?* → past: **When were you born?** (not ~~When have you been born~~).", "*When…?* → oʻtgan zamon: **When were you born?** (~~When have you been born~~ emas)."],
          tr: "When were you born?",
        },
        {
          id: "pvp-e8-q4", kind: "translate",
          prompt: "Men bu filmni ikki marta koʻrganman.",
          accepted: ["I have seen this film twice.", "I've seen this film twice.", "I have seen this film two times.", "I've seen this film two times.", "I have seen this movie twice.", "I've seen this movie twice."],
          hint: ["Experience, no time.", "Tajriba, vaqt yoʻq."],
          why: ["**I have seen this film twice.** (see – saw – **seen**)", "**I have seen this film twice.** (see – saw – **seen**)"],
          tr: "I have seen this film twice.",
        },
      ],
    },
  ],
};
