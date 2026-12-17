import type { Lesson } from "../../lib/types";

/* B1 · Lesson 12 · Articles: a, an, the, no article.
   Written to the standard of the owner-approved Past Simple sample (plan/samples/b1-05-past-simple.md). */

export const lesson: Lesson = {
  id: "articles",
  n: 12,
  title: ["Articles: a, an, the, or nothing", "Artikllar: a, an, the yoki hech narsa"],
  summary: [
    "Learn the small words Uzbek doesn't have: *a book* (any one), *the book* (the one we know), *books* and *music* (no article).",
    "Oʻzbek tilida boʻlmagan kichik soʻzlarni oʻrganasiz: *a book* (istalgan bittasi), *the book* (biz biladigan oʻsha), *books* va *music* (artiklsiz).",
  ],

  glossary: {
    article: "artikl",
    noun: "ot",
    countable: "sanaladigan",
    uncountable: "sanalmaydigan",
    singular: "birlik",
    plural: "koʻplik",
    "first time": "birinchi marta",
    "already known": "allaqachon maʼlum",
    unique: "yagona",
    general: "umumiy",
    specific: "aniq, maxsus",
    job: "kasb",
    sound: "tovush",
    vowel: "unli",
    consonant: "undosh",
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
          en: "**Good news first:** if you make a small mistake with articles, people will still understand you. But articles make your English sound **natural**, and they are important in IELTS. So let's learn them step by step.",
          uz: "**Avval yaxshi xabar:** artikllarda kichik xato qilsangiz ham, odamlar sizni baribir tushunadi. Lekin artikllar ingliz tilingizni **tabiiy** qiladi va IELTS da muhim. Shuning uchun ularni qadamma-qadam oʻrganamiz.",
        },
        {
          t: "words",
          items: [
            ["article", "artikl"],
            ["noun", "ot"],
            ["first time", "birinchi marta"],
            ["already known", "allaqachon maʼlum"],
          ],
        },
        {
          t: "p",
          en: "**Articles** are little words that go before a noun: **a / an** and **the**. Uzbek doesn't have them, so Uzbek speakers often forget them. They answer one question: **does the listener know which one I mean?**",
          uz: "**Artikllar** – ot oldidan keladigan kichik soʻzlar: **a / an** va **the**. Oʻzbek tilida ular yoʻq, shuning uchun oʻzbek tilida soʻzlashuvchilar ularni koʻpincha unutadi. Ular bitta savolga javob beradi: **tinglovchi qaysi birini nazarda tutayotganimni biladimi?**",
        },
        {
          t: "table",
          caption: ["The three choices", "Uchta tanlov"],
          head: ["Article", "Meaning", "Example", "🇺🇿"],
          rows: [
            ["**a / an**", "one, any one, new information", "I saw **a** dog.", "Bir it koʻrdim."],
            ["**the**", "the one we both know", "**The** dog was very big.", "(Oʻsha) it juda katta edi."],
            ["**— (nothing)**", "things in general", "I like dogs.", "Itlarni yaxshi koʻraman."],
          ],
        },
        {
          t: "example",
          en: "I bought **a** book and **a** pen. **The** book was expensive, but **the** pen was cheap.",
          uz: "Bir kitob va bir ruchka sotib oldim. Kitob qimmat edi, lekin ruchka arzon edi.",
          why: [
            "First time → **a** (you don't know them yet). Second time → **the** (now you know which book and which pen).",
            "Birinchi marta → **a** (siz ularni hali bilmaysiz). Ikkinchi marta → **the** (endi qaysi kitob va qaysi ruchka ekanini bilasiz).",
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "Uzbek sometimes shows the same idea: *bir* ≈ **a**, and *oʻsha / -ni* often ≈ **the**: *Bir kitob oldim. Kitob**ni** oʻqidim.* → *I bought **a** book. I read **the** book.*",
          uz: "Oʻzbek tilida ham baʼzan shu gʻoya bor: *bir* ≈ **a**, *oʻsha / -ni* esa koʻpincha ≈ **the**: *Bir kitob oldim. Kitobni oʻqidim.* → *I bought a book. I read the book.*",
        },
      ],
    },

    /* ───────────── 2. How it's built ───────────── */
    {
      id: "built",
      title: ["How it's built: a or an? countable or uncountable?", "Qanday tuziladi: a mi yoki an mi? sanaladimi yoki yoʻqmi?"],
      blocks: [
        {
          t: "words",
          items: [
            ["countable", "sanaladigan"],
            ["uncountable", "sanalmaydigan"],
            ["singular", "birlik"],
            ["plural", "koʻplik"],
            ["sound", "tovush"],
          ],
        },
        {
          t: "formula",
          title: ["The formulas", "Formulalar"],
          rows: [
            { form: "+", formula: "**a** + a word that starts with a **consonant sound**", example: "**a** book, **a** car, **a** university (*yu-*)", uz: "a + undosh tovush bilan boshlanadigan soʻz" },
            { form: "+", formula: "**an** + a word that starts with a **vowel sound**", example: "**an** apple, **an** egg, **an** hour (*h* is silent)", uz: "an + unli tovush bilan boshlanadigan soʻz" },
            { form: "+", formula: "**the** + any noun (singular, plural, uncountable)", example: "**the** book, **the** books, **the** water", uz: "the + istalgan ot (birlik, koʻplik, sanalmaydigan)" },
          ],
        },
        {
          t: "note",
          tone: "warn",
          en: "**Listen to the sound, not the letter!** *a **u**niversity* (sounds like *yu*), *a **o**ne-way street* (sounds like *wan*), but *an **h**our*, *an **h**onest man* (the *h* is silent).",
          uz: "**Harfga emas, tovushga quloq soling!** *a university* (*yu* deb eshitiladi), *a one-way street* (*uan* deb eshitiladi), lekin *an hour*, *an honest man* (*h* oʻqilmaydi).",
        },
        {
          t: "p",
          en: "**Countable** nouns can be counted: *one apple, two apples*. They have a singular and a plural. **Uncountable** nouns can't: *water, money, music, information, advice, homework, bread, furniture*. They have no plural, and **never** take *a / an*.",
          uz: "**Sanaladigan** otlarni sanash mumkin: *one apple, two apples*. Ularning birlik va koʻplik shakli bor. **Sanalmaydigan** otlarni sanab boʻlmaydi: *water, money, music, information, advice, homework, bread, furniture*. Ularning koʻplik shakli yoʻq va ular **hech qachon** *a / an* olmaydi.",
        },
        {
          t: "table",
          caption: ["Which article can go with which noun?", "Qaysi ot bilan qaysi artikl keladi?"],
          head: ["Noun", "a / an", "the", "nothing"],
          rows: [
            ["singular countable (*book*)", "✅ **a** book", "✅ **the** book", "❌ never alone"],
            ["plural (*books*)", "❌", "✅ **the** books", "✅ books"],
            ["uncountable (*water*)", "❌", "✅ **the** water", "✅ water"],
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**The most important rule:** a singular countable noun can **never** stand alone. It needs *a / an / the / my / this…*. ~~I have phone~~ → *I have **a** phone.* ~~She is teacher~~ → *She is **a** teacher.*",
          uz: "**Eng muhim qoida:** birlikdagi sanaladigan ot **hech qachon** yolgʻiz turmaydi. Unga *a / an / the / my / this…* kerak. ~~I have phone~~ → *I have a phone.* ~~She is teacher~~ → *She is a teacher.*",
        },
      ],
    },

    /* ───────────── 3. a / an ───────────── */
    {
      id: "forms",
      title: ["When we use a / an", "a / an ni qachon ishlatamiz"],
      blocks: [
        {
          t: "words",
          items: [
            ["job", "kasb"],
            ["new information", "yangi maʼlumot"],
            ["any one", "istalgan bittasi"],
          ],
        },
        {
          t: "steps",
          title: ["4 jobs of a / an", "a / an ning 4 vazifasi"],
          en: [
            "**First time we mention something:** *There's **a** new boy in our class.*",
            "**Any one, not a special one:** *Can I borrow **a** pen?* (any pen)",
            "**Jobs:** *My mum is **a** doctor. I want to be **an** engineer.*",
            "**What something is:** *Tashkent is **a** big city. This is **an** easy question.*",
          ],
          uz: [
            "**Biror narsani birinchi marta tilga olganda:** *There's a new boy in our class.*",
            "**Istalgan bittasi, maxsus emas:** *Can I borrow a pen?* (istalgan ruchka)",
            "**Kasblar:** *My mum is a doctor. I want to be an engineer.*",
            "**Biror narsa nima ekanini aytganda:** *Tashkent is a big city. This is an easy question.*",
          ],
        },
        {
          t: "example",
          en: "My brother is **an** engineer.",
          uz: "Akam muhandis.",
          why: [
            "Jobs always take **a / an** in English. *engineer* starts with a vowel sound → **an**.",
            "Ingliz tilida kasblar doim **a / an** oladi. *engineer* unli tovush bilan boshlanadi → **an**.",
          ],
        },
        {
          t: "example",
          en: "Samarkand is **a** very old city.",
          uz: "Samarqand juda qadimiy shahar.",
          why: [
            "We say what Samarkand is: one of many old cities → **a**. The article goes before the adjective too: **a very old** city.",
            "Samarqand nima ekanini aytyapmiz: koʻp qadimiy shaharlardan biri → **a**. Artikl sifatdan ham oldin keladi: **a very old** city.",
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "**a / an + adjective:** the article looks at the **next word**: ***an** ugly dog* (vowel sound), but ***a** useful book* (*yu* sound). ***An** old man*, ***a** new phone*.",
          uz: "**a / an + sifat:** artikl **keyingi soʻzga** qaraydi: *an ugly dog* (unli tovush), lekin *a useful book* (*yu*). *an old man*, *a new phone*.",
        },
      ],
    },

    /* ───────────── 4. the ───────────── */
    {
      id: "more",
      title: ["When we use the", "the ni qachon ishlatamiz"],
      blocks: [
        {
          t: "words",
          items: [
            ["unique", "yagona"],
            ["specific", "aniq, maxsus"],
            ["mention", "tilga olmoq"],
          ],
        },
        {
          t: "steps",
          title: ["5 jobs of the", "the ning 5 vazifasi"],
          en: [
            "**We said it before:** *I saw a film. **The** film was great.*",
            "**There is only one (unique):** ***the** sun, **the** moon, **the** sky, **the** world, **the** internet*.",
            "**We both know which one (it's clear here):** *Close **the** door, please.* (the door of this room)",
            "**A special one, with more information:** ***The** girl in the red dress is my sister.*",
            "**Superlatives and order:** ***the** best, **the** biggest, **the** first, **the** last* (lesson 10!).",
          ],
          uz: [
            "**Oldin aytgan edik:** *I saw a film. The film was great.*",
            "**Faqat bitta bor (yagona):** *the sun, the moon, the sky, the world, the internet*.",
            "**Ikkalamiz ham qaysi biri ekanini bilamiz (bu yerda aniq):** *Close the door, please.* (shu xonaning eshigi)",
            "**Qoʻshimcha maʼlumot bilan maxsus biri:** *The girl in the red dress is my sister.*",
            "**Orttirma daraja va tartib:** *the best, the biggest, the first, the last* (10-dars!).",
          ],
        },
        {
          t: "example",
          en: "Can you turn off **the** light?",
          uz: "Chiroqni oʻchirib qoʻya olasanmi?",
          why: [
            "There's one light in this room, so we both know which one → **the**.",
            "Bu xonada bitta chiroq bor, shuning uchun ikkalamiz ham qaysi biri ekanini bilamiz → **the**.",
          ],
        },
        {
          t: "example",
          en: "**The** boy **who sits next to me** is from Nukus.",
          uz: "Yonimda oʻtiradigan bola Nukusdan.",
          why: [
            "*who sits next to me* shows exactly which boy → **the**.",
            "*who sits next to me* aynan qaysi bola ekanini koʻrsatadi → **the**.",
          ],
        },
        {
          t: "p",
          en: "**Instruments and the media:** *play **the** piano / **the** guitar*, *listen to **the** radio*, *go to **the** cinema / **the** theatre*. But: *watch **TV*** (no article).",
          uz: "**Cholgʻu asboblari va OAV:** *play the piano / the guitar*, *listen to the radio*, *go to the cinema / the theatre*. Lekin: *watch TV* (artiklsiz).",
        },
        {
          t: "note",
          tone: "tip",
          en: "**How to say the:** before a consonant sound it's *thuh* (*the book*); before a vowel sound it's *thee* (*the apple*, *the end*).",
          uz: "**the qanday talaffuz qilinadi:** undosh tovushdan oldin *zə* (*the book*); unli tovushdan oldin *zi* (*the apple*, *the end*).",
        },
      ],
    },

    /* ───────────── 5. No article (exceptions) ───────────── */
    {
      id: "exceptions",
      title: ["No article: when we use nothing", "Artiklsiz: hech narsa ishlatmaganda"],
      blocks: [
        {
          t: "words",
          items: [
            ["general", "umumiy"],
            ["meal", "ovqat (nonushta, tushlik)"],
            ["sport", "sport turi"],
          ],
        },
        {
          t: "steps",
          title: ["No article (—) with…", "Artiklsiz (—)…"],
          en: [
            "**Plural and uncountable nouns in general:** *I love **cats**. **Music** makes me happy. **Sugar** is bad for you.*",
            "**Names of people, most countries, cities, streets:** *Aziz, Uzbekistan, Tashkent, Amir Temur Street*.",
            "**Languages, school subjects, sports:** *I speak **English**. I like **maths**. We play **football**.*",
            "**Meals:** *have **breakfast / lunch / dinner***.",
            "**Days, months, years:** *on **Monday**, in **May**, in **2025***.",
          ],
          uz: [
            "**Umumiy maʼnodagi koʻplik va sanalmaydigan otlar:** *I love cats. Music makes me happy. Sugar is bad for you.*",
            "**Odamlar, koʻpchilik davlatlar, shaharlar, koʻchalar nomlari:** *Aziz, Uzbekistan, Tashkent, Amir Temur Street*.",
            "**Tillar, fanlar, sport turlari:** *I speak English. I like maths. We play football.*",
            "**Ovqatlar:** *have breakfast / lunch / dinner*.",
            "**Kunlar, oylar, yillar:** *on Monday, in May, in 2025*.",
          ],
        },
        {
          t: "example",
          en: "**Dogs** are friendly, but **the dogs** next door are very loud.",
          uz: "Itlar doʻstona boʻladi, lekin qoʻshnining itlari juda shovqinli.",
          why: [
            "*Dogs* = all dogs in general → no article. *the dogs next door* = specific dogs → **the**.",
            "*Dogs* = umuman barcha itlar → artiklsiz. *the dogs next door* = aniq itlar → **the**.",
          ],
        },
        {
          t: "table",
          caption: ["⚠️ Exceptions with the", "⚠️ the bilan istisnolar"],
          head: ["Group", "Examples"],
          rows: [
            ["countries with *States, Kingdom, Republic*", "**the** USA, **the** UK, **the** Czech Republic"],
            ["rivers, seas, oceans, deserts", "**the** Amu Darya, **the** Aral Sea, **the** Kyzylkum"],
            ["mountain ranges (more than one)", "**the** Alps, **the** Pamirs (but *Everest*: one mountain → no article)"],
            ["groups of people (*the* + adjective)", "**the** rich, **the** poor, **the** young"],
          ],
        },
        {
          t: "p",
          en: "**school, home, bed, work, hospital.** When we go there for its **normal purpose**, no article: *go to **school*** (to study), *go **home***, *go to **bed***, *be at **work***. When it's just a building: *Mum went to **the** school to talk to my teacher.*",
          uz: "**school, home, bed, work, hospital.** U yerga **odatiy maqsadda** borganda, artiklsiz: *go to school* (oʻqish uchun), *go home*, *go to bed*, *be at work*. Shunchaki bino boʻlsa: *Mum went to the school to talk to my teacher.*",
        },
        {
          t: "note",
          tone: "warn",
          en: "**home never takes to:** *go **home*** (not ~~go to home~~), *come **home***, *at **home***.",
          uz: "**home dan oldin to qoʻyilmaydi:** *go home* (~~go to home~~ emas), *come home*, *at home*.",
        },
      ],
    },

    /* ───────────── 6. When we use each one ───────────── */
    {
      id: "use",
      title: ["How to choose: a decision tree", "Qanday tanlash kerak: qaror daraxti"],
      blocks: [
        {
          t: "steps",
          title: ["Ask these questions in order", "Bu savollarni tartib bilan bering"],
          en: [
            "Is it a **name** (person, city, most countries), a language, a sport, a meal? → usually **nothing**.",
            "Does the listener know **which one** (said before, only one, clear from the situation, more information)? → **the**.",
            "Is it **singular and countable**? → **a / an**.",
            "Is it **plural or uncountable**, in general? → **nothing**.",
          ],
          uz: [
            "Bu **nom**mi (odam, shahar, koʻpchilik davlatlar), til, sport turi, ovqatmi? → odatda **hech narsa**.",
            "Tinglovchi **qaysi biri** ekanini biladimi (oldin aytilgan, yagona, vaziyatdan aniq, qoʻshimcha maʼlumot bor)? → **the**.",
            "U **birlikda va sanaladimi**? → **a / an**.",
            "U umumiy maʼnodagi **koʻplik yoki sanalmaydigan** otmi? → **hech narsa**.",
          ],
        },
        {
          t: "example",
          en: "I'd like **a** cup of tea, please. – **The** tea is very hot, be careful!",
          uz: "Bir piyola choy bersangiz. – Choy juda issiq, ehtiyot boʻling!",
          why: [
            "*a cup* = one cup (new). *the tea* = the tea I just gave you (we both know it).",
            "*a cup* = bitta piyola (yangi). *the tea* = hozir bergan choyim (ikkalamiz ham bilamiz).",
          ],
        },
        {
          t: "example",
          en: "**Life** is hard sometimes. **The life** of a doctor is very busy.",
          uz: "Hayot baʼzan qiyin. Shifokorning hayoti juda band.",
          why: [
            "*Life* in general → nothing. *the life of a doctor* = a specific life → **the**.",
            "Umuman *hayot* → artiklsiz. *the life of a doctor* = aniq hayot → **the**.",
          ],
        },
      ],
    },

    /* ───────────── 7. Signal words ───────────── */
    {
      id: "signals",
      title: ["Signal words and set phrases", "Belgi soʻzlar va turgʻun iboralar"],
      blocks: [
        {
          t: "table",
          head: ["If you see…", "Usually…", "Example"],
          rows: [
            ["there is / there's + singular", "**a / an**", "There's **a** bank near here."],
            ["of + something (*the … of*)", "**the**", "**the** capital **of** Uzbekistan"],
            ["superlatives, first, last, same, only", "**the**", "**the** same school, **the** only one"],
            ["*What a…!* (exclamations)", "**a / an**", "What **a** beautiful day!"],
            ["once a week, 50 km an hour", "**a / an** = per", "twice **a** day, 100 som **a** kilo"],
          ],
        },
        {
          t: "table",
          caption: ["Set phrases to learn by heart", "Yod olinadigan turgʻun iboralar"],
          head: ["With the", "With a / an", "With nothing"],
          rows: [
            ["in **the** morning / afternoon / evening", "have **a** good time", "at night"],
            ["go to **the** cinema / **the** doctor", "have **a** shower", "go to bed / school / work"],
            ["play **the** guitar", "**a** lot of", "by bus / by car / on foot"],
            ["on **the** left / right", "in **a** hurry", "watch TV"],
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
          t: "p",
          en: "Uzbek has no articles, but it has **clues** that can help you. Learn to see them.",
          uz: "Oʻzbek tilida artikllar yoʻq, lekin sizga yordam beradigan **belgilar** bor. Ularni koʻrishni oʻrganing.",
        },
        {
          t: "table",
          head: ["Uzbek clue", "English", "Example"],
          rows: [
            ["**bir** (bir kitob)", "**a / an**", "Bir kitob oldim. → I bought **a** book."],
            ["**-ni** on a known thing (kitob**ni**)", "often **the**", "Kitobni stolga qoʻy. → Put **the** book on the table."],
            ["**oʻsha**", "**the** / that", "Oʻsha film zoʻr edi. → **The** film was great."],
            ["**kasb** (U oʻqituvchi.)", "**a / an** + job", "U oʻqituvchi. → She's **a** teacher."],
            ["general idea (Musiqa yoqadi.)", "nothing", "Musiqani yaxshi koʻraman. → I love **music**."],
          ],
        },
        {
          t: "p",
          en: "**The job trap.** In Uzbek we say *Dadam haydovchi*, with no extra word. In English a job needs **a / an**: *My dad is **a** driver.* This is the most common article mistake of Uzbek students.",
          uz: "**Kasb tuzogʻi.** Oʻzbekchada *Dadam haydovchi* deymiz, qoʻshimcha soʻzsiz. Ingliz tilida kasbga **a / an** kerak: *My dad is a driver.* Bu oʻzbek oʻquvchilarining eng keng tarqalgan artikl xatosi.",
        },
        {
          t: "p",
          en: "**The -ni trap.** Uzbek *-ni* can also be general: *Musiqa**ni** yaxshi koʻraman*. But in English, general = **no article**: *I love **music*** (not ~~I love the music~~). So *-ni* is only a clue, not a rule.",
          uz: "**-ni tuzogʻi.** Oʻzbekcha *-ni* umumiy maʼnoda ham boʻlishi mumkin: *Musiqani yaxshi koʻraman*. Lekin inglizchada umumiy = **artiklsiz**: *I love music* (~~I love the music~~ emas). Shuning uchun *-ni* faqat belgi, qoida emas.",
        },
      ],
    },

    /* ───────────── 9. Common mistakes ───────────── */
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Keng tarqalgan xatolar va ular nega xato"],
      blocks: [
        { t: "mistake", wrong: "My mother is teacher.", right: "My mother is **a** teacher.", why: ["Jobs need **a / an**.", "Kasblarga **a / an** kerak."] },
        { t: "mistake", wrong: "I have a new phone. A phone is very fast.", right: "I have a new phone. **The** phone is very fast.", why: ["Second time → **the**.", "Ikkinchi marta → **the**."] },
        { t: "mistake", wrong: "I love the football.", right: "I love **football**.", why: ["Sports, in general → no article.", "Sport turlari, umumiy maʼnoda → artiklsiz."] },
        { t: "mistake", wrong: "She gave me an advice.", right: "She gave me **some** advice. / She gave me **a piece of** advice.", why: ["*advice* is uncountable → no *a / an*.", "*advice* sanalmaydi → *a / an* yoʻq."] },
        { t: "mistake", wrong: "Moon is beautiful tonight.", right: "**The** moon is beautiful tonight.", why: ["Only one moon → **the**.", "Oy bitta → **the**."] },
        { t: "mistake", wrong: "I went to the home after the school.", right: "I went **home** after **school**.", why: ["*go home* (no *to*, no article); *after school* (normal purpose).", "*go home* (*to* ham, artikl ham yoʻq); *after school* (odatiy maqsad)."] },
        { t: "mistake", wrong: "He is a honest man.", right: "He is **an** honest man.", why: ["*h* is silent → vowel sound → **an**.", "*h* oʻqilmaydi → unli tovush → **an**."] },
        { t: "mistake", wrong: "I want to visit USA.", right: "I want to visit **the** USA.", why: ["*States* → **the** USA.", "*States* → **the** USA."] },
      ],
    },

    /* ───────────── 10. Summary ───────────── */
    {
      id: "summary",
      title: ["Summary: cheat sheet", "Xulosa: qisqa eslatma"],
      blocks: [
        {
          t: "table",
          head: ["a / an", "the", "nothing"],
          rows: [
            ["first time: *I saw **a** cat.*", "second time: ***The** cat was black.*", "general plural: *I like **cats**.*"],
            ["jobs: *She's **a** nurse.*", "only one: ***the** sun, **the** internet*", "uncountable: ***Water** is important.*"],
            ["any one: *Give me **a** pen.*", "clear which: *Close **the** window.*", "names: *Aziz, Tashkent, Uzbekistan*"],
            ["per: *twice **a** week*", "superlatives: ***the** best*", "sports, languages, meals"],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "A singular countable noun never stands alone: *a / the / my* + noun.",
            "a / an: listen to the first **sound**. *an hour, a university*.",
            "First time → a / an. We know which → the.",
            "In general (plural, uncountable) → nothing.",
            "Jobs → a / an. Names, sports, languages, meals → nothing.",
          ],
          uz: [
            "Birlikdagi sanaladigan ot hech qachon yolgʻiz turmaydi: *a / the / my* + ot.",
            "a / an: birinchi **tovushga** quloq soling. *an hour, a university*.",
            "Birinchi marta → a / an. Qaysi biri maʼlum → the.",
            "Umumiy maʼnoda (koʻplik, sanalmaydigan) → hech narsa.",
            "Kasblar → a / an. Nomlar, sport, tillar, ovqatlar → hech narsa.",
          ],
        },
      ],
    },
  ],

  exercises: [
    /* ───────────── Exercise 1 ───────────── */
    {
      id: "art-e1",
      title: ["a or an?", "a mi yoki an mi?"],
      instr: ["Choose a or an. Listen to the first sound.", "a yoki an ni tanlang. Birinchi tovushga quloq soling."],
      questions: [
        { id: "art-e1-q1", kind: "choose", prompt: "I ate ___ orange for breakfast.", options: ["an", "a"], accepted: ["an"], hint: ["What sound does *orange* start with?", "*orange* qaysi tovush bilan boshlanadi?"], why: ["Vowel sound → **an** orange.", "Unli tovush → **an** orange."], tr: "Nonushtaga apelsin yedim." },
        { id: "art-e1-q2", kind: "choose", prompt: "My cousin studies at ___ university in Tashkent.", options: ["a", "an"], accepted: ["a"], hint: ["Say *university* aloud. Is the first sound *u* or *yu*?", "*university* ni ovoz chiqarib ayting. Birinchi tovush *u* mi yoki *yu* mi?"], why: ["*university* starts with *yu* (a consonant sound) → **a**.", "*university* *yu* bilan boshlanadi (undosh tovush) → **a**."], tr: "Amakivachcham Toshkentdagi universitetda oʻqiydi." },
        { id: "art-e1-q3", kind: "choose", prompt: "We waited for ___ hour.", options: ["an", "a"], accepted: ["an"], hint: ["Is the *h* in *hour* pronounced?", "*hour* dagi *h* talaffuz qilinadimi?"], why: ["Silent *h* → vowel sound → **an** hour.", "*h* oʻqilmaydi → unli tovush → **an** hour."], tr: "Bir soat kutdik." },
        { id: "art-e1-q4", kind: "choose", prompt: "He is ___ honest boy.", options: ["an", "a"], accepted: ["an"], hint: ["*honest*: is the *h* pronounced?", "*honest*: *h* talaffuz qilinadimi?"], why: ["Silent *h* → **an** honest boy.", "*h* oʻqilmaydi → **an** honest boy."], tr: "U halol bola." },
        { id: "art-e1-q5", kind: "choose", prompt: "She has ___ useful app for learning words.", options: ["a", "an"], accepted: ["a"], hint: ["*useful* starts with which sound: *u* or *yu*?", "*useful* qaysi tovush bilan boshlanadi: *u* mi yoki *yu* mi?"], why: ["*yu* sound → **a** useful app.", "*yu* tovushi → **a** useful app."], tr: "Unda soʻz oʻrganish uchun foydali ilova bor." },
        { id: "art-e1-q6", kind: "choose", prompt: "It was ___ easy test.", options: ["an", "a"], accepted: ["an"], hint: ["The article looks at the next word: *easy*.", "Artikl keyingi soʻzga qaraydi: *easy*."], why: ["*easy* → vowel sound → **an**.", "*easy* → unli tovush → **an**."], tr: "Bu oson test edi." },
      ],
    },

    /* ───────────── Exercise 2 ───────────── */
    {
      id: "art-e2",
      title: ["a / an or the?", "a / an mi yoki the mi?"],
      instr: ["Type a, an or the.", "a, an yoki the ni yozing."],
      questions: [
        { id: "art-e2-q1", kind: "type", prompt: "I saw ___ interesting film yesterday.", accepted: ["an"], hint: ["First time we hear about it. And the next word starts with a vowel sound.", "U haqida birinchi marta eshityapmiz. Keyingi soʻz esa unli tovush bilan boshlanadi."], why: ["First time + vowel sound → **an**.", "Birinchi marta + unli tovush → **an**."], tr: "Kecha qiziqarli film koʻrdim." },
        { id: "art-e2-q2", kind: "type", prompt: "I saw an interesting film yesterday. ___ film was about space.", accepted: ["The"], hint: ["Second time: now you know which film.", "Ikkinchi marta: endi qaysi film ekanini bilasiz."], why: ["Second time → **The** film.", "Ikkinchi marta → **The** film."], tr: "Kecha qiziqarli film koʻrdim. Film kosmos haqida edi." },
        { id: "art-e2-q3", kind: "type", prompt: "___ sun is a star.", accepted: ["The"], hint: ["How many suns do we have?", "Bizda nechta quyosh bor?"], why: ["Only one → **The** sun.", "Faqat bitta → **The** sun."], tr: "Quyosh – yulduz." },
        { id: "art-e2-q4", kind: "type", prompt: "My aunt is ___ nurse.", accepted: ["a"], hint: ["It's a job.", "Bu kasb."], why: ["Job → **a** nurse.", "Kasb → **a** nurse."], tr: "Xolam hamshira." },
        { id: "art-e2-q5", kind: "type", prompt: "Can you open ___ window? It's hot in here.", accepted: ["the"], hint: ["We are in one room: which window? Do we both know?", "Biz bir xonadamiz: qaysi deraza? Ikkalamiz ham bilamizmi?"], why: ["Clear from the situation → **the** window.", "Vaziyatdan aniq → **the** window."], tr: "Derazani ocha olasanmi? Bu yer issiq." },
        { id: "art-e2-q6", kind: "type", prompt: "Is there ___ bank near here?", accepted: ["a"], hint: ["*there is* + any one.", "*there is* + istalgan bittasi."], why: ["Any bank → **a** bank.", "Istalgan bank → **a** bank."], tr: "Bu yerga yaqin bank bormi?" },
        { id: "art-e2-q7", kind: "type", prompt: "Tashkent is ___ capital of Uzbekistan.", accepted: ["the"], hint: ["How many capitals does a country have? *the … of*.", "Davlatning nechta poytaxti bor? *the … of*."], why: ["Only one + *of* → **the** capital.", "Faqat bitta + *of* → **the** capital."], tr: "Toshkent – Oʻzbekistonning poytaxti." },
      ],
    },

    /* ───────────── Exercise 3 ───────────── */
    {
      id: "art-e3",
      title: ["the or nothing?", "the mi yoki hech narsa?"],
      instr: ["Choose the or — (no article).", "the yoki — (artiklsiz) ni tanlang."],
      questions: [
        { id: "art-e3-q1", kind: "choose", prompt: "___ cats are my favourite animals.", options: ["(no article)", "The"], accepted: ["(no article)"], hint: ["All cats in general, or specific cats?", "Umuman barcha mushuklarmi yoki aniq mushuklarmi?"], why: ["General → no article: *Cats are…*", "Umumiy → artiklsiz: *Cats are…*"], tr: "Mushuklar mening eng sevimli hayvonlarim." },
        { id: "art-e3-q2", kind: "choose", prompt: "___ cats in our garden are very noisy at night.", options: ["The", "(no article)"], accepted: ["The"], hint: ["*in our garden* tells us which cats.", "*in our garden* qaysi mushuklar ekanini aytadi."], why: ["Specific cats → **The** cats in our garden.", "Aniq mushuklar → **The** cats in our garden."], tr: "Bogʻimizdagi mushuklar kechasi juda shovqin qiladi." },
        { id: "art-e3-q3", kind: "choose", prompt: "I play ___ volleyball every Saturday.", options: ["(no article)", "the"], accepted: ["(no article)"], hint: ["It's a sport.", "Bu sport turi."], why: ["Sports → no article.", "Sport turlari → artiklsiz."], tr: "Har shanba voleybol oʻynayman." },
        { id: "art-e3-q4", kind: "choose", prompt: "My sister plays ___ piano beautifully.", options: ["the", "(no article)"], accepted: ["the"], hint: ["It's a musical instrument.", "Bu musiqa asbobi."], why: ["Instruments → **the** piano.", "Cholgʻu asboblari → **the** piano."], tr: "Opam fortepianoni ajoyib chaladi." },
        { id: "art-e3-q5", kind: "choose", prompt: "We had ___ lunch at a café.", options: ["(no article)", "the"], accepted: ["(no article)"], hint: ["Meals: breakfast, lunch, dinner.", "Ovqatlar: nonushta, tushlik, kechki ovqat."], why: ["Meals → no article: *have lunch*.", "Ovqatlar → artiklsiz: *have lunch*."], tr: "Kafeda tushlik qildik." },
        { id: "art-e3-q6", kind: "choose", prompt: "The Amu Darya flows into ___ Aral Sea.", options: ["the", "(no article)"], accepted: ["the"], hint: ["Seas and rivers are exceptions.", "Dengizlar va daryolar – istisno."], why: ["Seas → **the** Aral Sea.", "Dengizlar → **the** Aral Sea."], tr: "Amudaryo Orol dengiziga quyiladi." },
        { id: "art-e3-q7", kind: "choose", prompt: "___ English is an international language.", options: ["(no article)", "The"], accepted: ["(no article)"], hint: ["It's a language.", "Bu til."], why: ["Languages → no article.", "Tillar → artiklsiz."], tr: "Ingliz tili – xalqaro til." },
      ],
    },

    /* ───────────── Exercise 4 ───────────── */
    {
      id: "art-e4",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one. For 'right or wrong', choose.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing. 'Toʻgʻri yoki xato' savollarida tanlang."],
      questions: [
        { id: "art-e4-q1", kind: "mistake", prompt: "My father is an driver.", badIndex: 3, accepted: ["a"], hint: ["*driver* starts with which sound?", "*driver* qaysi tovush bilan boshlanadi?"], why: ["Consonant sound → **a** driver.", "Undosh tovush → **a** driver."], tr: "Dadam haydovchi." },
        { id: "art-e4-q2", kind: "mistake", prompt: "She gave me an useful idea.", badIndex: 3, accepted: ["a"], hint: ["*useful* starts with *yu*.", "*useful* *yu* bilan boshlanadi."], why: ["*yu* = consonant sound → **a** useful idea.", "*yu* = undosh tovush → **a** useful idea."], tr: "U menga foydali fikr berdi." },
        { id: "art-e4-q3", kind: "mistake", prompt: "We went to the cinema and watched a film. A film was boring.", badIndex: 9, accepted: ["The"], hint: ["The film was mentioned before.", "Film oldin tilga olingan."], why: ["Second time → **The** film.", "Ikkinchi marta → **The** film."], tr: "Kinoga borib, film koʻrdik. Film zerikarli edi." },
        { id: "art-e4-q4", kind: "mistake", prompt: "I want to travel around a world.", badIndex: 5, accepted: ["the"], hint: ["How many worlds are there?", "Nechta dunyo bor?"], why: ["Only one → **the** world.", "Faqat bitta → **the** world."], tr: "Men dunyo boʻylab sayohat qilmoqchiman." },
        { id: "art-e4-q5", kind: "rightwrong", prompt: "I need an information about the course.", accepted: ["wrong"], hint: ["Is *information* countable?", "*information* sanaladimi?"], why: ["*information* is uncountable → no *an*: *I need **some** information…*", "*information* sanalmaydi → *an* yoʻq: *I need some information…*"], tr: "Menga kurs haqida maʼlumot kerak." },
        { id: "art-e4-q6", kind: "rightwrong", prompt: "My brother wants to be an architect.", accepted: ["right"], hint: ["Job + vowel sound?", "Kasb + unli tovush?"], why: ["Job → **an** architect (vowel sound). Correct.", "Kasb → **an** architect (unli tovush). Toʻgʻri."], tr: "Akam meʼmor boʻlmoqchi." },
        { id: "art-e4-q7", kind: "rightwrong", prompt: "After the school, I go to the home.", accepted: ["wrong"], hint: ["*school* and *home* with their normal meaning…", "Odatiy maʼnodagi *school* va *home*…"], why: ["*After **school**, I go **home**.* No articles, no *to* before *home*.", "*After school, I go home.* Artikllar yoʻq, *home* dan oldin *to* yoʻq."], tr: "Darsdan keyin uyga boraman." },
      ],
    },

    /* ───────────── Exercise 5 ───────────── */
    {
      id: "art-e5",
      title: ["Complete the story", "Hikoyani toʻldiring"],
      instr: ["Type a, an or the. If no article is needed, type 0 (zero).", "a, an yoki the ni yozing. Artikl kerak boʻlmasa, 0 (nol) yozing."],
      questions: [
        { id: "art-e5-q1", kind: "type", prompt: "Last summer we stayed in ___ small hotel in Samarkand.", accepted: ["a"], hint: ["First time, one of many hotels.", "Birinchi marta, koʻp mehmonxonalardan biri."], why: ["**a** small hotel (first time).", "**a** small hotel (birinchi marta)."], tr: "Oʻtgan yozda Samarqanddagi kichik mehmonxonada turdik." },
        { id: "art-e5-q2", kind: "type", prompt: "___ hotel was near the Registan.", accepted: ["The"], hint: ["Now we know which hotel.", "Endi qaysi mehmonxona ekanini bilamiz."], why: ["Second time → **The** hotel.", "Ikkinchi marta → **The** hotel."], tr: "Mehmonxona Registon yaqinida edi." },
        { id: "art-e5-q3", kind: "type", prompt: "Every morning we had ___ breakfast on the roof.", accepted: ["0", "nothing", "no article", "(no article)"], hint: ["A meal.", "Ovqat."], why: ["Meals → no article: *had breakfast*.", "Ovqatlar → artiklsiz: *had breakfast*."], tr: "Har kuni ertalab tomda nonushta qilardik." },
        { id: "art-e5-q4", kind: "type", prompt: "The owner was ___ old man with a long white beard.", accepted: ["an"], hint: ["One man, first time. Look at the next word.", "Bitta odam, birinchi marta. Keyingi soʻzga qarang."], why: ["*old* → vowel sound → **an** old man.", "*old* → unli tovush → **an** old man."], tr: "Egasi uzun oq soqolli keksa odam edi." },
        { id: "art-e5-q5", kind: "type", prompt: "He told us that ___ tourists love Samarkand bread.", accepted: ["0", "nothing", "no article", "(no article)"], hint: ["All tourists in general.", "Umuman barcha sayyohlar."], why: ["General plural → no article.", "Umumiy koʻplik → artiklsiz."], tr: "U bizga sayyohlar Samarqand nonini yaxshi koʻrishini aytdi." },
        { id: "art-e5-q6", kind: "type", prompt: "It was ___ best holiday of my life!", accepted: ["the"], hint: ["*best* = a superlative.", "*best* – orttirma daraja."], why: ["Superlative → **the** best.", "Orttirma daraja → **the** best."], tr: "Bu hayotimdagi eng yaxshi taʼtil edi!" },
      ],
    },

    /* ───────────── Exercise 6 ───────────── */
    {
      id: "art-e6",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English. Don't forget the articles!", "Gapni ingliz tilida yozing. Artikllarni unutmang!"],
      questions: [
        { id: "art-e6-q1", kind: "translate", prompt: "Onam shifokor.", accepted: ["My mother is a doctor.", "My mum is a doctor.", "My mom is a doctor."], hint: ["A job.", "Kasb."], why: ["Job → **a** doctor.", "Kasb → **a** doctor."], tr: "My mother is a doctor." },
        { id: "art-e6-q2", kind: "translate", prompt: "Men musiqani yaxshi koʻraman.", accepted: ["I love music.", "I like music.", "I really like music."], hint: ["Music in general. Does *-ni* mean *the* here?", "Umuman musiqa. Bu yerda *-ni* *the* degani mi?"], why: ["General → no article: **I love music.**", "Umumiy → artiklsiz: **I love music.**"], tr: "I love music." },
        { id: "art-e6-q3", kind: "translate", prompt: "Eshikni yop, iltimos.", accepted: ["Close the door, please.", "Please close the door.", "Shut the door, please.", "Please shut the door.", "Close the door please."], hint: ["Which door? The one here.", "Qaysi eshik? Shu yerdagisi."], why: ["Clear from the situation → **the** door.", "Vaziyatdan aniq → **the** door."], tr: "Close the door, please." },
        { id: "art-e6-q4", kind: "translate", prompt: "Kecha bir qiziq kitob sotib oldim.", accepted: ["I bought an interesting book yesterday.", "Yesterday I bought an interesting book."], hint: ["*bir* = a / an. Look at the next word.", "*bir* = a / an. Keyingi soʻzga qarang."], why: ["**an** interesting book (vowel sound).", "**an** interesting book (unli tovush)."], tr: "I bought an interesting book yesterday." },
        { id: "art-e6-q5", kind: "translate", prompt: "Oy bugun juda chiroyli.", accepted: ["The moon is very beautiful today.", "The moon is very beautiful tonight.", "The moon is really beautiful tonight.", "The moon is beautiful tonight."], hint: ["There is only one moon.", "Oy faqat bitta."], why: ["Only one → **The** moon.", "Faqat bitta → **The** moon."], tr: "The moon is very beautiful tonight." },
      ],
    },

    /* ───────────── Exercise 7 ───────────── */
    {
      id: "art-e7",
      title: ["Set phrases", "Turgʻun iboralar"],
      instr: ["Choose the right answer.", "Toʻgʻri javobni tanlang."],
      questions: [
        { id: "art-e7-q1", kind: "choose", prompt: "I usually go to ___ at 11 pm.", options: ["bed", "the bed", "a bed"], accepted: ["bed"], hint: ["We go there to sleep (normal purpose).", "U yerga uxlash uchun boramiz (odatiy maqsad)."], why: ["*go to **bed*** → no article.", "*go to bed* → artiklsiz."], tr: "Odatda soat 23:00 da yotaman." },
        { id: "art-e7-q2", kind: "choose", prompt: "I take my medicine three times ___ day.", options: ["a", "the", "(no article)"], accepted: ["a"], hint: ["Here the article means 'every / per'.", "Bu yerda artikl 'har / har bir' degani."], why: ["*three times **a** day* = per day.", "*three times a day* = kuniga."], tr: "Dorimni kuniga uch marta ichaman." },
        { id: "art-e7-q3", kind: "choose", prompt: "We go to school ___ bus.", options: ["by", "by the", "by a"], accepted: ["by"], hint: ["Transport with *by*.", "*by* bilan transport."], why: ["*by bus* → no article.", "*by bus* → artiklsiz."], tr: "Maktabga avtobusda boramiz." },
        { id: "art-e7-q4", kind: "choose", prompt: "What ___ beautiful garden!", options: ["a", "the", "(no article)"], accepted: ["a"], hint: ["An exclamation with a singular noun.", "Birlikdagi ot bilan undov."], why: ["*What **a** …!* with a singular countable noun.", "Birlikdagi sanaladigan ot bilan *What a …!*"], tr: "Qanday goʻzal bogʻ!" },
      ],
    },
  ],
};
