import type { Lesson } from "../../lib/types";

/* B1 · Lesson 9 · Future forms: will, be going to, present continuous.
   Written to the standard of the owner-approved Past Simple sample (plan/samples/b1-05-past-simple.md). */

export const lesson: Lesson = {
  id: "future-forms",
  n: 9,
  title: ["Future forms: will, going to, present continuous", "Kelasi zamon shakllari: will, going to, present continuous"],
  summary: [
    "Talk about the future in three ways and choose the right one: *I'll help you* (a quick decision), *I'm going to study medicine* (a plan), *I'm meeting Aziz at 5* (an arrangement).",
    "Kelajak haqida uch xil usulda gapirishni va toʻgʻrisini tanlashni oʻrganasiz: *I'll help you* (tezkor qaror), *I'm going to study medicine* (reja), *I'm meeting Aziz at 5* (kelishuv).",
  ],

  glossary: {
    future: "kelajak",
    decision: "qaror",
    plan: "reja",
    arrangement: "kelishuv, oldindan belgilangan uchrashuv",
    prediction: "bashorat",
    promise: "vaʼda",
    offer: "taklif (yordam taklifi)",
    evidence: "dalil, belgi",
    intention: "niyat",
    "on the spot": "shu zahoti, joyida",
    schedule: "jadval",
    timetable: "jadval (transport, dars)",
    certain: "aniq, ishonchli",
    probably: "ehtimol",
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
          en: "**Before you start:** you already know two of the three forms! The **present continuous** (lesson 3: *I'm reading*) and **be** (lesson 1: *am / is / are*). Here we use them to talk about the future.",
          uz: "**Boshlashdan oldin:** uch shaklning ikkitasini allaqachon bilasiz! **Present Continuous** (3-dars: *I'm reading*) va **be** (1-dars: *am / is / are*). Bu yerda ulardan kelajak haqida gapirish uchun foydalanamiz.",
        },
        {
          t: "words",
          items: [
            ["future", "kelajak"],
            ["decision", "qaror"],
            ["plan", "reja"],
            ["arrangement", "kelishuv, oldindan belgilangan uchrashuv"],
            ["prediction", "bashorat"],
          ],
        },
        {
          t: "p",
          en: "Uzbek has one main future form (*boraman*, *borarman*). English has **three** common ones, and the choice depends on **when you decided** and **how sure you are**.",
          uz: "Oʻzbek tilida bitta asosiy kelasi zamon shakli bor (*boraman*, *borarman*). Ingliz tilida esa **uchta** keng tarqalgan shakl bor va tanlov **qachon qaror qilganingizga** va **qanchalik ishonchingiz komilligiga** bogʻliq.",
        },
        {
          t: "table",
          caption: ["NOW ──► FUTURE: three ways", "HOZIR ──► KELAJAK: uch yoʻl"],
          head: ["Form", "Job", "Example"],
          rows: [
            ["**will** + V1", "a decision **now**, a promise, an opinion about the future", "It's cold. I**'ll close** the window."],
            ["**be going to** + V1", "a **plan** made before; a prediction we can see", "I**'m going to study** medicine."],
            ["**present continuous**", "an **arrangement** with a time and other people", "I**'m meeting** Aziz at 5."],
          ],
        },
        {
          t: "example",
          en: "– The phone is ringing! – I**'ll answer** it.",
          uz: "– Telefon jiringlayapti! – Men olaman.",
          why: [
            "I decided **right now**, when I heard the phone → **will**.",
            "Men telefonni eshitgan **zahoti** qaror qildim → **will**.",
          ],
        },
        {
          t: "example",
          en: "I**'m going to learn** to drive this summer.",
          uz: "Shu yozda mashina haydashni oʻrganmoqchiman.",
          why: [
            "I decided this **before**. It's my plan → **going to**.",
            "Men buni **oldindan** hal qilganman. Bu mening rejam → **going to**.",
          ],
        },
        {
          t: "example",
          en: "We**'re flying** to Istanbul on Friday.",
          uz: "Juma kuni Istanbulga uchamiz.",
          why: [
            "The tickets are bought, the day is fixed: an **arrangement** → present continuous.",
            "Chiptalar olingan, kun belgilangan: **kelishuv** → Present Continuous.",
          ],
        },
      ],
    },

    /* ───────────── 2. How it's built ───────────── */
    {
      id: "built",
      title: ["How it's built: three formulas", "Qanday tuziladi: uchta formula"],
      blocks: [
        {
          t: "words",
          items: [
            ["base form (V1)", "feʼlning 1-shakli"],
            ["contraction", "qisqartma"],
            ["helper verb", "yordamchi feʼl"],
          ],
        },
        {
          t: "formula",
          title: ["The three formulas (positive)", "Uchta formula (darak gap)"],
          rows: [
            { form: "+", formula: "Subject + **will** + V1", example: "She **will help** you.", uz: "Ega + will + V1" },
            { form: "+", formula: "Subject + **am / is / are going to** + V1", example: "She **is going to help** you.", uz: "Ega + am / is / are going to + V1" },
            { form: "+", formula: "Subject + **am / is / are** + V-**ing**", example: "She **is helping** you tomorrow.", uz: "Ega + am / is / are + V-ing" },
          ],
        },
        {
          t: "p",
          en: "**will** is the same for everybody: *I will, you will, he will, they will*. Short form: **'ll** (*I'll, she'll, we'll*). After *will* the verb is always **V1**, with no *-s*, no *to*: *He will **go*** (not ~~will goes~~, not ~~will to go~~).",
          uz: "**will** hamma uchun bir xil: *I will, you will, he will, they will*. Qisqa shakli: **'ll** (*I'll, she'll, we'll*). *will* dan keyin feʼl doim **V1** boʻladi, *-s* ham, *to* ham yoʻq: *He will go* (~~will goes~~ ham, ~~will to go~~ ham emas).",
        },
        {
          t: "p",
          en: "**be going to** has three parts: **am / is / are** (changes with the subject, like in lesson 1) + **going to** (never changes) + **V1**. *I **am** going to, she **is** going to, they **are** going to.*",
          uz: "**be going to** uch qismdan iborat: **am / is / are** (1-darsdagidek egaga qarab oʻzgaradi) + **going to** (hech qachon oʻzgarmaydi) + **V1**. *I am going to, she is going to, they are going to.*",
        },
        {
          t: "table",
          head: ["Subject", "will", "be going to", "present continuous"],
          rows: [
            ["I", "I **will** (I'll) go", "I **am** (I'm) **going to** go", "I **am** (I'm) **going**"],
            ["he / she / it", "she **will** go", "she **is going to** go", "she **is going**"],
            ["you / we / they", "we **will** go", "we **are going to** go", "we **are going**"],
          ],
        },
        {
          t: "note",
          tone: "warn",
          en: "**Don't forget am / is / are!** ~~I going to study~~ and ~~She going to visit~~ are wrong. You need *be*: *I**'m** going to study. She**'s** going to visit.*",
          uz: "**am / is / are ni unutmang!** ~~I going to study~~ va ~~She going to visit~~ – xato. *be* kerak: *I'm going to study. She's going to visit.*",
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
          ],
        },
        {
          t: "table",
          caption: ["will", "will"],
          head: ["", "Formula", "Example"],
          rows: [
            ["➕", "Subject + **will** + V1", "It **will rain** tomorrow."],
            ["➖", "Subject + **won't** (will not) + V1", "It **won't rain** tomorrow."],
            ["❓", "**Will** + subject + V1?", "**Will** it **rain** tomorrow?"],
            ["Short answer", "Yes, it **will**. / No, it **won't**.", ""],
          ],
        },
        {
          t: "note",
          tone: "warn",
          en: "**won't** = will not. It looks strange (not ~~willn't~~), so learn it by heart. Say it like *wohnt*, not like *want*.",
          uz: "**won't** = will not. Gʻalati koʻrinadi (~~willn't~~ emas), shuning uchun yod oling. Uni *want* kabi emas, *vount* deb talaffuz qiling.",
        },
        {
          t: "table",
          caption: ["be going to", "be going to"],
          head: ["", "Formula", "Example"],
          rows: [
            ["➕", "Subject + **am / is / are going to** + V1", "We**'re going to watch** a film."],
            ["➖", "Subject + **am not / isn't / aren't going to** + V1", "We **aren't going to watch** a film."],
            ["❓", "**Am / Is / Are** + subject + **going to** + V1?", "**Are** you **going to watch** a film?"],
            ["Short answer", "Yes, we **are**. / No, we **aren't**.", ""],
          ],
        },
        {
          t: "steps",
          title: ["Step by step: a question with going to", "Qadamma-qadam: going to bilan savol"],
          en: [
            "Take the positive: *She **is** going to buy a laptop.*",
            "Move **is** to the front: ***Is** she going to buy a laptop?*",
            "Nothing else changes. *going to* + V1 stays.",
          ],
          uz: [
            "Darak gapni oling: *She is going to buy a laptop.*",
            "**is** ni boshiga chiqaring: *Is she going to buy a laptop?*",
            "Boshqa hech narsa oʻzgarmaydi. *going to* + V1 joyida qoladi.",
          ],
        },
        {
          t: "table",
          caption: ["Present continuous for the future", "Kelajak uchun Present Continuous"],
          head: ["", "Example"],
          rows: [
            ["➕", "I**'m seeing** the dentist on Monday."],
            ["➖", "I**'m not seeing** the dentist on Monday."],
            ["❓", "**Are** you **seeing** the dentist on Monday?"],
          ],
        },
        {
          t: "diff",
          en: [
            "**will** makes its own negative and question: *won't*, *Will you…?* No *do / does*.",
            "**going to** and the **present continuous** use **am / is / are**: *isn't going to*, *Is she going to…?*, *Are you meeting…?*",
            "None of them uses *do / does / did*. ~~Do you will come?~~ ~~Does she going to come?~~ are wrong.",
          ],
          uz: [
            "**will** inkor va soʻroqni oʻzi yasaydi: *won't*, *Will you…?* *do / does* yoʻq.",
            "**going to** va **Present Continuous** **am / is / are** dan foydalanadi: *isn't going to*, *Is she going to…?*, *Are you meeting…?*",
            "Ularning hech biri *do / does / did* ishlatmaydi. ~~Do you will come?~~ ~~Does she going to come?~~ – xato.",
          ],
        },
      ],
    },

    /* ───────────── 4. will: offers, promises, requests ───────────── */
    {
      id: "more",
      title: ["More about will: offers, promises, requests, Shall I…?", "will haqida koʻproq: taklif, vaʼda, iltimos, Shall I…?"],
      blocks: [
        {
          t: "words",
          items: [
            ["offer", "taklif (yordam taklifi)"],
            ["promise", "vaʼda"],
            ["request", "iltimos"],
            ["suggestion", "taklif (birga qilish)"],
          ],
        },
        {
          t: "table",
          head: ["Job", "Example", "🇺🇿"],
          rows: [
            ["**Offer**", "That bag looks heavy. I**'ll carry** it.", "Sumka ogʻirga oʻxshaydi. Men koʻtaraman."],
            ["**Promise**", "I **won't tell** anyone. I promise.", "Hech kimga aytmayman. Vaʼda beraman."],
            ["**Request**", "**Will** you **help** me with this?", "Bunga yordam berasanmi?"],
            ["**Refusal**", "My little brother **won't eat** vegetables.", "Ukam sabzavot yemaydi (yeyishni xohlamaydi)."],
          ],
        },
        {
          t: "p",
          en: "**Shall I / Shall we…?** is a polite way to **offer** or **suggest**, only with *I* and *we*: ***Shall I** open the window? **Shall we** go to the park?*",
          uz: "**Shall I / Shall we…?** – **taklif qilish**ning odobli usuli, faqat *I* va *we* bilan: *Shall I open the window? Shall we go to the park?*",
        },
        {
          t: "example",
          en: "**Shall I** make some tea for you?",
          uz: "Sizga choy damlab beraymi?",
          why: [
            "An offer with *I* → **Shall I…?** The answer: *Yes, please! / No, thanks.*",
            "*I* bilan taklif → **Shall I…?** Javob: *Yes, please! / No, thanks.*",
          ],
        },
        {
          t: "p",
          en: "**Predictions with will: think, hope, probably.** When the future is only your opinion, use *will*: *I **think** Uzbekistan **will win**. It **will probably** rain. I **don't think** she**'ll come**.*",
          uz: "**will bilan bashorat: think, hope, probably.** Kelajak faqat sizning fikringiz boʻlsa, *will* ishlating: *I think Uzbekistan will win. It will probably rain. I don't think she'll come.*",
        },
        {
          t: "note",
          tone: "tip",
          en: "Say ***I don't think** she'll come*, not ~~I think she won't come~~. Both are understood, but the first is much more natural in English.",
          uz: "~~I think she won't come~~ emas, ***I don't think** she'll come* deng. Ikkalasi ham tushuniladi, lekin birinchisi ingliz tilida ancha tabiiy.",
        },
        {
          t: "p",
          en: "**Where does probably go?** After *will*, but before *won't*: *She **will probably** call. She **probably won't** call.*",
          uz: "**probably qayerga qoʻyiladi?** *will* dan keyin, lekin *won't* dan oldin: *She will probably call. She probably won't call.*",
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
            ["evidence", "dalil, belgi"],
            ["timetable", "jadval (transport, dars)"],
            ["schedule", "jadval"],
          ],
        },
        {
          t: "p",
          en: "**1. Predictions: will or going to?** If it's just your opinion → **will**: *I think it **will** be sunny tomorrow.* If you can **see** it coming now (evidence) → **going to**: *Look at those black clouds! It**'s going to** rain.*",
          uz: "**1. Bashorat: will mi yoki going to mi?** Agar bu shunchaki fikringiz boʻlsa → **will**: *I think it will be sunny tomorrow.* Agar uning kelayotganini hozir **koʻrsangiz** (dalil) → **going to**: *Look at those black clouds! It's going to rain.*",
        },
        {
          t: "example",
          en: "Be careful! You**'re going to fall**!",
          uz: "Ehtiyot boʻl! Yiqilib tushasan!",
          why: [
            "I can see it: you're standing on a wobbly chair → **going to**.",
            "Men buni koʻryapman: sen qimirlayotgan stulda turibsan → **going to**.",
          ],
        },
        {
          t: "p",
          en: "**2. Timetables use the present simple.** For buses, trains, lessons, films and shops, with a fixed timetable: *The train **leaves** at 7:15. The film **starts** at 8.*",
          uz: "**2. Jadvallar uchun Present Simple.** Belgilangan jadvali bor avtobus, poyezd, dars, film va doʻkonlar uchun: *The train leaves at 7:15. The film starts at 8.*",
        },
        {
          t: "p",
          en: "**3. After when, if, before, after, until, as soon as** we use the **present**, not *will*, even about the future: *I'll call you **when** I **get** home.* (not ~~when I will get~~) *If it **rains**, we'll stay inside.*",
          uz: "**3. when, if, before, after, until, as soon as dan keyin** kelajak haqida boʻlsa ham *will* emas, **hozirgi zamon** ishlatiladi: *I'll call you when I get home.* (~~when I will get~~ emas) *If it rains, we'll stay inside.*",
        },
        {
          t: "p",
          en: "**4. going to go → going.** *I'm going to go to the cinema* is correct, but people usually say just *I'm going to the cinema*.",
          uz: "**4. going to go → going.** *I'm going to go to the cinema* toʻgʻri, lekin odatda shunchaki *I'm going to the cinema* deyishadi.",
        },
        {
          t: "note",
          tone: "tip",
          en: "**gonna** = *going to* in fast, informal speech (songs, films, chats). Understand it, but write *going to* in your homework and tests.",
          uz: "**gonna** = tez, norasmiy nutqda *going to* (qoʻshiqlar, filmlar, chatlar). Uni tushuning, lekin uy vazifasi va testlarda *going to* deb yozing.",
        },
      ],
    },

    /* ───────────── 6. When we use each one ───────────── */
    {
      id: "use",
      title: ["How to choose", "Qanday tanlash kerak"],
      blocks: [
        {
          t: "words",
          items: [
            ["intention", "niyat"],
            ["on the spot", "shu zahoti, joyida"],
            ["certain", "aniq, ishonchli"],
          ],
        },
        {
          t: "steps",
          title: ["Ask yourself three questions", "Oʻzingizga uchta savol bering"],
          en: [
            "Is it fixed with a time, a place and other people (tickets bought, meeting agreed)? → **present continuous**.",
            "Did I decide **before** now? Is it my plan or intention? Or can I see it coming? → **going to**.",
            "Am I deciding **now**? Is it an offer, a promise, or just my opinion? → **will**.",
          ],
          uz: [
            "U vaqt, joy va boshqa odamlar bilan belgilanganmi (chiptalar olingan, uchrashuv kelishilgan)? → **Present Continuous**.",
            "Men **oldindan** qaror qilganmanmi? Bu mening rejam yoki niyatimmi? Yoki uning kelayotganini koʻryapmanmi? → **going to**.",
            "Men **hozir** qaror qilyapmanmi? Bu taklif, vaʼda yoki shunchaki fikrimmi? → **will**.",
          ],
        },
        {
          t: "example",
          en: "– We haven't got any bread. – Really? I**'ll buy** some on the way home.",
          uz: "– Uyda non yoʻq. – Rostdanmi? Uyga ketayotib olaman.",
          why: [
            "I learned about it now and decided now → **will**.",
            "Men buni hozir bildim va hozir qaror qildim → **will**.",
          ],
        },
        {
          t: "example",
          en: "– Why are you taking your bag? – I**'m going to buy** some bread.",
          uz: "– Nega sumkangni olyapsan? – Non olgani ketyapman.",
          why: [
            "I decided before; I'm taking the bag for my plan → **going to**.",
            "Men oldin qaror qilganman; rejam uchun sumkani olyapman → **going to**.",
          ],
        },
        {
          t: "example",
          en: "My cousin**'s getting married** on 12 June. We**'re all going**.",
          uz: "Amakivachcham 12-iyunda turmush quryapti. Hammamiz boramiz.",
          why: [
            "A wedding with a date, guests invited → an **arrangement** → present continuous.",
            "Sanasi belgilangan, mehmonlar chaqirilgan toʻy → **kelishuv** → Present Continuous.",
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "Often **going to** and the **present continuous** are both fine for plans: *I'm going to visit / I'm visiting my grandma on Sunday.* But **will** is wrong for a plan you made before: ~~I will visit my grandma on Sunday, I decided last week~~.",
          uz: "Koʻpincha rejalar uchun **going to** ham, **Present Continuous** ham toʻgʻri: *I'm going to visit / I'm visiting my grandma on Sunday.* Lekin oldindan tuzilgan reja uchun **will** notoʻgʻri: ~~I will visit my grandma on Sunday, I decided last week~~.",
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
            ["probably", "ehtimol"],
            ["definitely", "albatta, aniq"],
          ],
        },
        {
          t: "table",
          head: ["Signal", "Usually goes with", "Example"],
          rows: [
            ["I think / I hope / I'm sure", "will", "I'm sure you**'ll pass**."],
            ["probably / definitely / maybe", "will", "She**'ll probably** be late."],
            ["Look! / Be careful!", "going to", "Look! He**'s going to** score!"],
            ["plan / decide / want to", "going to", "I've decided. I**'m going to** join the club."],
            ["tonight / tomorrow at… / on Friday + people", "present continuous", "We**'re having** a party on Friday."],
            ["at 7:15 (a timetable)", "present simple", "The bus **leaves** at 7:15."],
          ],
        },
        {
          t: "p",
          en: "**Time words for all forms:** *tomorrow, tonight, next week / month / year, in two days, soon, later, in 2030*. They show it's the future, but they don't choose the form for you. The **meaning** chooses.",
          uz: "**Barcha shakllar uchun vaqt soʻzlari:** *tomorrow, tonight, next week / month / year, in two days, soon, later, in 2030*. Ular kelajak ekanini koʻrsatadi, lekin shaklni siz uchun tanlamaydi. **Maʼno** tanlaydi.",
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
            ["intention", "niyat"],
          ],
        },
        {
          t: "table",
          caption: ["Uzbek future forms and their English friends", "Oʻzbekcha kelasi zamon shakllari va ularning inglizcha doʻstlari"],
          head: ["Uzbek", "Meaning", "English"],
          rows: [
            ["**-moqchiman** (*oʻqimoqchiman*)", "I intend, I plan", "**going to**: I'm going to study."],
            ["**-aman** (*olaman*) said right now", "a decision or offer now", "**will**: I'll take it."],
            ["**-ar(man)** (*kelar*)", "maybe, probably", "**will probably**: He'll probably come."],
            ["**-yapman** (*ertaga ketyapman*)", "it's arranged", "**present continuous**: I'm leaving tomorrow."],
          ],
        },
        {
          t: "p",
          en: "**-moqchi is your best friend.** If you can say it in Uzbek with **-moqchiman**, the English is almost always **going to**: *Shifokor boʻlmoqchiman* = *I'm going to be a doctor.*",
          uz: "**-moqchi – eng yaxshi doʻstingiz.** Agar oʻzbekchada **-moqchiman** bilan ayta olsangiz, inglizchasi deyarli doim **going to** boʻladi: *Shifokor boʻlmoqchiman* = *I'm going to be a doctor.*",
        },
        {
          t: "p",
          en: "**The 'when' trap.** In Uzbek: *Uyga **kelganimda** qoʻngʻiroq qilaman*. Some students write ~~When I will come home~~. In English, after *when / if / after / before* use the **present simple**: *I'll call you when I **get** home.*",
          uz: "**'when' tuzogʻi.** Oʻzbekchada: *Uyga kelganimda qoʻngʻiroq qilaman*. Baʼzi oʻquvchilar ~~When I will come home~~ deb yozadi. Ingliz tilida *when / if / after / before* dan keyin **Present Simple** ishlatiladi: *I'll call you when I get home.*",
        },
        {
          t: "note",
          tone: "tip",
          en: "Uzbek **-yapman** also has a future meaning (*Ertaga Samarqandga ketyapman*), just like the English present continuous. That one is easy for you!",
          uz: "Oʻzbekcha **-yapman** ham kelajak maʼnosiga ega (*Ertaga Samarqandga ketyapman*), xuddi inglizcha Present Continuous kabi. Bu siz uchun oson!",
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
          wrong: "She will goes to the party.",
          right: "She will **go** to the party.",
          why: ["After *will*: V1, no *-s*.", "*will* dan keyin: V1, *-s* yoʻq."],
        },
        {
          t: "mistake",
          wrong: "I going to visit my aunt.",
          right: "I**'m** going to visit my aunt.",
          why: ["*going to* needs **am / is / are**.", "*going to* ga **am / is / are** kerak."],
        },
        {
          t: "mistake",
          wrong: "I will call you when I will arrive.",
          right: "I will call you when I **arrive**.",
          why: ["After *when* → present simple, even for the future.", "*when* dan keyin → kelajak boʻlsa ham Present Simple."],
        },
        {
          t: "mistake",
          wrong: "Do you will help me?",
          right: "**Will** you help me?",
          why: ["*will* makes its own question. No *do*.", "*will* soʻroqni oʻzi yasaydi. *do* yoʻq."],
        },
        {
          t: "mistake",
          wrong: "Look at the sky! It will rain.",
          right: "Look at the sky! It**'s going to** rain.",
          why: ["We can see the evidence now → **going to**.", "Dalilni hozir koʻryapmiz → **going to**."],
        },
        {
          t: "mistake",
          wrong: "I think she won't come.",
          right: "I **don't think** she'll come.",
          why: ["English puts the *not* in *think*: more natural.", "Ingliz tili *not* ni *think* ga qoʻyadi: bu tabiiyroq."],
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
          head: ["", "will", "be going to", "present continuous"],
          rows: [
            ["➕", "I**'ll** help.", "I**'m going to** help.", "I**'m helping** on Sunday."],
            ["➖", "I **won't** help.", "I**'m not going to** help.", "I**'m not helping** on Sunday."],
            ["❓", "**Will** you help?", "**Are** you **going to** help?", "**Are** you **helping** on Sunday?"],
            ["Job", "decision now, offer, promise, opinion", "plan, intention, evidence", "fixed arrangement"],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "will + V1 for everybody. won't = will not.",
            "going to needs am / is / are.",
            "Decided now → will. Decided before → going to. Fixed with people and a time → present continuous.",
            "Opinion → will. Evidence you can see → going to.",
            "After when / if / before / after → present simple, not will.",
          ],
          uz: [
            "will + V1 hamma uchun. won't = will not.",
            "going to ga am / is / are kerak.",
            "Hozir qaror → will. Oldin qaror → going to. Odamlar va vaqt bilan belgilangan → Present Continuous.",
            "Fikr → will. Koʻrinib turgan dalil → going to.",
            "when / if / before / after dan keyin → Present Simple, will emas.",
          ],
        },
      ],
    },
  ],

  exercises: [
    /* ───────────── Exercise 1 ───────────── */
    {
      id: "ff-e1",
      title: ["will and won't", "will va won't"],
      instr: ["Type will or won't + the verb in brackets.", "will yoki won't + qavs ichidagi feʼlni yozing."],
      questions: [
        {
          id: "ff-e1-q1", kind: "type",
          prompt: "Don't worry. I ___ (help) you with your homework.",
          accepted: ["will help", "'ll help"],
          hint: ["An offer, decided now. will + which form?", "Taklif, hozir qaror qilingan. will + qaysi shakl?"],
          why: ["An offer → **will help** (V1 after *will*).", "Taklif → **will help** (*will* dan keyin V1)."],
          tr: "Xavotir olma. Uy vazifangda yordam beraman.",
        },
        {
          id: "ff-e1-q2", kind: "type",
          prompt: "I promise I ___ (not / be) late again.",
          accepted: ["won't be", "will not be"],
          hint: ["A promise, negative. What is the short form of *will not*?", "Vaʼda, inkor. *will not* ning qisqa shakli qanday?"],
          why: ["A promise → **won't be** (= will not be).", "Vaʼda → **won't be** (= will not be)."],
          tr: "Vaʼda beraman, boshqa kechikmayman.",
        },
        {
          id: "ff-e1-q3", kind: "type",
          prompt: "I think Malika ___ (win) the competition.",
          accepted: ["will win", "'ll win"],
          hint: ["*I think* = my opinion about the future.", "*I think* = kelajak haqidagi fikrim."],
          why: ["An opinion → **will win**.", "Fikr → **will win**."],
          tr: "Menimcha, Malika musobaqada gʻolib boʻladi.",
        },
        {
          id: "ff-e1-q4", kind: "type",
          prompt: "– It's hot in here. – I ___ (open) the window.",
          accepted: ["will open", "'ll open"],
          hint: ["The decision is made right now.", "Qaror aynan hozir qabul qilinyapti."],
          why: ["A decision on the spot → **will open**.", "Shu zahoti qabul qilingan qaror → **will open**."],
          tr: "– Bu yer issiq ekan. – Derazani ochaman.",
        },
        {
          id: "ff-e1-q5", kind: "type",
          prompt: "My little sister ___ (not / eat) her soup. She doesn't like carrots.",
          accepted: ["won't eat", "will not eat"],
          hint: ["She refuses. Which form shows 'doesn't want to'?", "U rad etyapti. Qaysi shakl 'xohlamaydi' degan maʼnoni beradi?"],
          why: ["A refusal → **won't eat**.", "Rad etish → **won't eat**."],
          tr: "Singlim shoʻrvasini yemayapti. U sabzini yoqtirmaydi.",
        },
      ],
    },

    /* ───────────── Exercise 2 ───────────── */
    {
      id: "ff-e2",
      title: ["be going to", "be going to"],
      instr: ["Type the right form of be going to + the verb.", "be going to + feʼlning toʻgʻri shaklini yozing."],
      questions: [
        {
          id: "ff-e2-q1", kind: "type",
          prompt: "We ___ (visit) our grandparents next weekend.",
          accepted: ["are going to visit", "'re going to visit"],
          hint: ["A plan. *we* + which form of *be*?", "Reja. *we* + *be* ning qaysi shakli?"],
          why: ["**We are going to visit**: we → *are*.", "**We are going to visit**: we → *are*."],
          tr: "Kelasi dam olish kunlari bobom va buvimnikiga bormoqchimiz.",
        },
        {
          id: "ff-e2-q2", kind: "type",
          prompt: "Javohir ___ (study) medicine at university.",
          accepted: ["is going to study", "'s going to study"],
          hint: ["Javohir = he. Which form of *be*?", "Javohir = he. *be* ning qaysi shakli?"],
          why: ["he → **is going to study**.", "he → **is going to study**."],
          tr: "Javohir universitetda tibbiyot oʻqimoqchi.",
        },
        {
          id: "ff-e2-q3", kind: "type",
          prompt: "I ___ (not / watch) TV tonight. I have a test tomorrow.",
          accepted: ["am not going to watch", "'m not going to watch"],
          hint: ["*I* + *am* + *not* + going to + V1.", "*I* + *am* + *not* + going to + V1."],
          why: ["**I'm not going to watch**: not goes after *am*.", "**I'm not going to watch**: not *am* dan keyin keladi."],
          tr: "Bugun kechqurun televizor koʻrmayman. Ertaga testim bor.",
        },
        {
          id: "ff-e2-q4", kind: "type",
          prompt: "Look at that car! It ___ (crash)!",
          accepted: ["is going to crash", "'s going to crash"],
          hint: ["You can see it happening. Evidence → which form?", "Buning boʻlayotganini koʻryapsiz. Dalil → qaysi shakl?"],
          why: ["Evidence now → **is going to crash**.", "Hozirgi dalil → **is going to crash**."],
          tr: "Anavi mashinaga qara! U urilib ketadi!",
        },
        {
          id: "ff-e2-q5", kind: "full",
          prompt: "Make a question: they / be going to / paint / the house",
          accepted: ["Are they going to paint the house?"],
          hint: ["Move *are* to the front.", "*are* ni gap boshiga chiqaring."],
          why: ["**Are they going to paint** the house?", "**Are they going to paint** the house?"],
          tr: "Ular uyni boʻyashmoqchimi?",
        },
      ],
    },

    /* ───────────── Exercise 3 ───────────── */
    {
      id: "ff-e3",
      title: ["will or going to?", "will mi yoki going to mi?"],
      instr: ["Choose the best answer.", "Eng toʻgʻri javobni tanlang."],
      questions: [
        {
          id: "ff-e3-q1", kind: "choose",
          prompt: "– I've lost my pen. – I ___ you mine.",
          options: ["'ll lend", "'m going to lend"], accepted: ["'ll lend", "will lend"],
          hint: ["Did you plan this, or decide just now?", "Buni rejalashtirganmisiz yoki hozir qaror qildingizmi?"],
          why: ["An offer decided now → **'ll lend**.", "Hozir qaror qilingan taklif → **'ll lend**."],
          tr: "– Ruchkamni yoʻqotib qoʻydim. – Senga oʻzimnikini berib turaman.",
        },
        {
          id: "ff-e3-q2", kind: "choose",
          prompt: "I've bought some paint. I ___ my room blue.",
          options: ["'m going to paint", "'ll paint"], accepted: ["'m going to paint", "am going to paint"],
          hint: ["The paint is already bought. Was the decision made before?", "Boʻyoq allaqachon olingan. Qaror oldin qilinganmi?"],
          why: ["A plan made before → **'m going to paint**.", "Oldindan tuzilgan reja → **'m going to paint**."],
          tr: "Boʻyoq sotib oldim. Xonamni koʻk rangga boʻyamoqchiman.",
        },
        {
          id: "ff-e3-q3", kind: "choose",
          prompt: "Watch out! That glass ___!",
          options: ["is going to fall", "will fall"], accepted: ["is going to fall"],
          hint: ["You can see it right now.", "Buni hozir koʻryapsiz."],
          why: ["Evidence → **is going to fall**.", "Dalil → **is going to fall**."],
          tr: "Ehtiyot boʻl! Anavi stakan tushib ketadi!",
        },
        {
          id: "ff-e3-q4", kind: "choose",
          prompt: "Maybe people ___ on Mars one day.",
          options: ["will live", "are going to live"], accepted: ["will live"],
          hint: ["*maybe* = an opinion, no evidence.", "*maybe* = fikr, dalil yoʻq."],
          why: ["An opinion about the far future → **will live**.", "Uzoq kelajak haqidagi fikr → **will live**."],
          tr: "Balki bir kun odamlar Marsda yashar.",
        },
        {
          id: "ff-e3-q5", kind: "choose",
          prompt: "– Why are you wearing a suit? – I ___ for a job interview.",
          options: ["'m going", "'ll go"], accepted: ["'m going", "am going"],
          hint: ["It was planned and arranged before.", "Bu oldindan rejalashtirilgan va kelishilgan."],
          why: ["An arrangement → **'m going** (present continuous).", "Kelishuv → **'m going** (Present Continuous)."],
          tr: "– Nega kostyum kiyding? – Ish suhbatiga ketyapman.",
        },
        {
          id: "ff-e3-q6", kind: "choose",
          prompt: "___ I carry your bags, grandma?",
          options: ["Shall", "Do", "Am"], accepted: ["Shall"],
          hint: ["A polite offer with *I*.", "*I* bilan odobli taklif."],
          why: ["**Shall I…?** = an offer.", "**Shall I…?** = taklif."],
          tr: "Sumkalaringizni koʻtarib beraymi, buvijon?",
        },
      ],
    },

    /* ───────────── Exercise 4 ───────────── */
    {
      id: "ff-e4",
      title: ["Arrangements and timetables", "Kelishuvlar va jadvallar"],
      instr: ["Type the verb in the present continuous or the present simple.", "Feʼlni Present Continuous yoki Present Simple shaklida yozing."],
      questions: [
        {
          id: "ff-e4-q1", kind: "type",
          prompt: "I ___ (meet) Aziz at the café at 6 tonight.",
          accepted: ["am meeting", "'m meeting"],
          hint: ["An arrangement with a person, a place and a time.", "Odam, joy va vaqt bilan kelishuv."],
          why: ["Arrangement → **am meeting** (present continuous).", "Kelishuv → **am meeting** (Present Continuous)."],
          tr: "Bugun kechqurun soat 6 da Aziz bilan kafeda uchrashaman.",
        },
        {
          id: "ff-e4-q2", kind: "type",
          prompt: "The train to Samarkand ___ (leave) at 8:30 tomorrow.",
          accepted: ["leaves"],
          hint: ["A train timetable.", "Poyezd jadvali."],
          why: ["Timetable → present simple **leaves**.", "Jadval → Present Simple **leaves**."],
          tr: "Samarqandga poyezd ertaga 8:30 da joʻnaydi.",
        },
        {
          id: "ff-e4-q3", kind: "type",
          prompt: "We ___ (have) a party on Saturday. Do you want to come?",
          accepted: ["are having", "'re having"],
          hint: ["The party is organised; friends are invited.", "Ziyofat tashkil qilingan; doʻstlar taklif qilingan."],
          why: ["Arrangement → **are having**.", "Kelishuv → **are having**."],
          tr: "Shanba kuni ziyofat qilyapmiz. Kelishni xohlaysanmi?",
        },
        {
          id: "ff-e4-q4", kind: "type",
          prompt: "The English lesson ___ (start) at 9 every Monday.",
          accepted: ["starts"],
          hint: ["A school timetable.", "Maktab jadvali."],
          why: ["Timetable → **starts**.", "Jadval → **starts**."],
          tr: "Ingliz tili darsi har dushanba soat 9 da boshlanadi.",
        },
        {
          id: "ff-e4-q5", kind: "type",
          prompt: "I'll text you when I ___ (arrive).",
          accepted: ["arrive"],
          hint: ["After *when*, even about the future…", "*when* dan keyin, kelajak haqida boʻlsa ham…"],
          why: ["After *when* → present simple **arrive**, not *will arrive*.", "*when* dan keyin → Present Simple **arrive**, *will arrive* emas."],
          tr: "Yetib kelganimda senga xabar yozaman.",
        },
        {
          id: "ff-e4-q6", kind: "type",
          prompt: "If it ___ (rain) tomorrow, we'll stay at home.",
          accepted: ["rains"],
          hint: ["After *if* → which tense? *it* → -s?", "*if* dan keyin → qaysi zamon? *it* → -s?"],
          why: ["After *if* → present simple: it **rains**.", "*if* dan keyin → Present Simple: it **rains**."],
          tr: "Agar ertaga yomgʻir yogʻsa, uyda qolamiz.",
        },
      ],
    },

    /* ───────────── Exercise 5 ───────────── */
    {
      id: "ff-e5",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one. For 'right or wrong', choose.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing. 'Toʻgʻri yoki xato' savollarida tanlang."],
      questions: [
        {
          id: "ff-e5-q1", kind: "mistake",
          prompt: "He will buys a new phone next month.",
          badIndex: 2, accepted: ["buy"],
          hint: ["What form comes after *will*?", "*will* dan keyin qaysi shakl keladi?"],
          why: ["will + **V1**: *buy*, no -s.", "will + **V1**: *buy*, -s yoʻq."],
          tr: "U kelasi oy yangi telefon sotib oladi.",
        },
        {
          id: "ff-e5-q2", kind: "mistake",
          prompt: "They is going to build a new school.",
          badIndex: 1, accepted: ["are"],
          hint: ["*They* + which form of *be*?", "*They* + *be* ning qaysi shakli?"],
          why: ["they → **are** going to.", "they → **are** going to."],
          tr: "Ular yangi maktab qurmoqchi.",
        },
        {
          id: "ff-e5-q3", kind: "mistake",
          prompt: "She is going to visiting her uncle tomorrow.",
          badIndex: 4, accepted: ["visit"],
          hint: ["What comes after *going to*?", "*going to* dan keyin nima keladi?"],
          why: ["going to + **V1**: *visit*, not *visiting*.", "going to + **V1**: *visiting* emas, *visit*."],
          tr: "U ertaga amakisinikiga bormoqchi.",
        },
        {
          id: "ff-e5-q4", kind: "rightwrong",
          prompt: "Are you going to play football after school?",
          accepted: ["right"],
          hint: ["Check: *are* at the front, *going to* + V1.", "Tekshiring: boshida *are*, *going to* + V1."],
          why: ["**Are** + you + **going to play**? Correct.", "**Are** + you + **going to play**? Toʻgʻri."],
          tr: "Darsdan keyin futbol oʻynamoqchimisan?",
        },
        {
          id: "ff-e5-q5", kind: "rightwrong",
          prompt: "Do you will come to my birthday?",
          accepted: ["wrong"],
          hint: ["Does *will* need *do*?", "*will* ga *do* kerakmi?"],
          why: ["*will* makes its own question: ***Will** you come to my birthday?*", "*will* soʻroqni oʻzi yasaydi: *Will you come to my birthday?*"],
          tr: "Tugʻilgan kunimga kelasanmi?",
        },
        {
          id: "ff-e5-q6", kind: "rightwrong",
          prompt: "I'm not going to eat fast food anymore.",
          accepted: ["right"],
          hint: ["Check the negative of *going to*.", "*going to* ning inkor shaklini tekshiring."],
          why: ["**I'm not going to** + V1. Correct.", "**I'm not going to** + V1. Toʻgʻri."],
          tr: "Endi fast-fud yemayman.",
        },
      ],
    },

    /* ───────────── Exercise 6 ───────────── */
    {
      id: "ff-e6",
      title: ["Word order", "Soʻz tartibi"],
      instr: ["Put the words in the right order.", "Soʻzlarni toʻgʻri tartibda joylashtiring."],
      questions: [
        {
          id: "ff-e6-q1", kind: "order",
          prompt: "probably / she / late / will / be",
          words: ["probably", "she", "late", "will", "be"],
          accepted: ["She will probably be late."],
          hint: ["*probably* goes after *will*.", "*probably* *will* dan keyin turadi."],
          why: ["**She will probably be late.**", "**She will probably be late.**"],
          tr: "U ehtimol kechikadi.",
        },
        {
          id: "ff-e6-q2", kind: "order",
          prompt: "going / what / you / are / do / to",
          words: ["going", "what", "you", "are", "do", "to"],
          accepted: ["What are you going to do?"],
          hint: ["Question word + *are* + subject + *going to* + V1.", "Soʻroq soʻzi + *are* + ega + *going to* + V1."],
          why: ["**What are you going to do?**", "**What are you going to do?**"],
          tr: "Nima qilmoqchisan?",
        },
        {
          id: "ff-e6-q3", kind: "order",
          prompt: "don't / I / rain / it / think / will",
          words: ["don't", "I", "rain", "it", "think", "will"],
          accepted: ["I don't think it will rain."],
          hint: ["Put *not* with *think*.", "*not* ni *think* ga qoʻying."],
          why: ["**I don't think it will rain.**", "**I don't think it will rain.**"],
          tr: "Menimcha, yomgʻir yogʻmaydi.",
        },
        {
          id: "ff-e6-q4", kind: "order",
          prompt: "Friday / leaving / on / are / we",
          words: ["Friday", "leaving", "on", "are", "we"],
          accepted: ["We are leaving on Friday.", "On Friday we are leaving."],
          hint: ["Subject + *are* + V-ing + time.", "Ega + *are* + V-ing + vaqt."],
          why: ["**We are leaving on Friday.** An arrangement.", "**We are leaving on Friday.** Kelishuv."],
          tr: "Juma kuni ketyapmiz.",
        },
      ],
    },

    /* ───────────── Exercise 7 ───────────── */
    {
      id: "ff-e7",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English. Choose the best future form.", "Gapni ingliz tilida yozing. Eng mos kelasi zamon shaklini tanlang."],
      questions: [
        {
          id: "ff-e7-q1", kind: "translate",
          prompt: "Men shifokor boʻlmoqchiman.",
          accepted: ["I am going to be a doctor.", "I'm going to be a doctor.", "I want to be a doctor.", "I'm going to become a doctor.", "I am going to become a doctor."],
          hint: ["*-moqchiman* = my plan.", "*-moqchiman* = mening rejam."],
          why: ["*-moqchiman* → **going to**: *I'm going to be a doctor.*", "*-moqchiman* → **going to**: *I'm going to be a doctor.*"],
          tr: "I'm going to be a doctor.",
        },
        {
          id: "ff-e7-q2", kind: "translate",
          prompt: "Eshikni men ochaman! (eshik qoʻngʻirogʻi hozir jiringladi)",
          accepted: ["I'll open the door!", "I will open the door!", "I'll open the door.", "I will open the door.", "I'll get the door!", "I'll get it!"],
          hint: ["Decided right now.", "Aynan hozir qaror qilingan."],
          why: ["A decision on the spot → **I'll open** the door!", "Shu zahoti qaror → **I'll open** the door!"],
          tr: "I'll open the door!",
        },
        {
          id: "ff-e7-q3", kind: "translate",
          prompt: "Ertaga Toshkentga ketyapman.",
          accepted: ["I'm going to Tashkent tomorrow.", "I am going to Tashkent tomorrow.", "I'm leaving for Tashkent tomorrow.", "I am leaving for Tashkent tomorrow.", "Tomorrow I'm going to Tashkent.", "I'm travelling to Tashkent tomorrow."],
          hint: ["*-yapman* about tomorrow = it's arranged.", "Ertangi kun haqida *-yapman* = kelishilgan."],
          why: ["An arrangement → present continuous: **I'm going** to Tashkent tomorrow.", "Kelishuv → Present Continuous: **I'm going** to Tashkent tomorrow."],
          tr: "I'm going to Tashkent tomorrow.",
        },
        {
          id: "ff-e7-q4", kind: "translate",
          prompt: "Uyga kelganimda qoʻngʻiroq qilaman.",
          accepted: ["I'll call you when I get home.", "I will call you when I get home.", "I'll call when I get home.", "I will call when I get home.", "I'll call you when I come home.", "I will call you when I come home."],
          hint: ["Main part: *will*. After *when*: which tense?", "Asosiy qism: *will*. *when* dan keyin: qaysi zamon?"],
          why: ["**I'll call you when I get home.** No *will* after *when*.", "**I'll call you when I get home.** *when* dan keyin *will* yoʻq."],
          tr: "I'll call you when I get home.",
        },
      ],
    },
    /* ───────────── Exercise 8 ───────────── */
    {
      id: "ff-e8",
      title: ["Mixed: choose the best form", "Aralash: eng mos shaklni tanlang"],
      instr: ["Read the situation and choose the best future form.", "Vaziyatni oʻqing va eng mos kelasi zamon shaklini tanlang."],
      questions: [
        {
          id: "ff-e8-q1", kind: "choose",
          prompt: "My parents have booked the tickets. We ___ to Turkey in July.",
          options: ["are flying", "will fly", "fly"], accepted: ["are flying"],
          hint: ["The tickets are booked. Is this an arrangement?", "Chiptalar band qilingan. Bu kelishuvmi?"],
          why: ["Booked, with a date → arrangement → **are flying**.", "Band qilingan, sanasi bor → kelishuv → **are flying**."],
          tr: "Ota-onam chiptalarni band qilishdi. Iyulda Turkiyaga uchamiz.",
        },
        {
          id: "ff-e8-q2", kind: "choose",
          prompt: "– This box is too heavy for me! – Wait, I ___ you.",
          options: ["'ll help", "'m helping", "help"], accepted: ["'ll help", "will help"],
          hint: ["An offer made at this moment.", "Aynan shu paytda qilingan taklif."],
          why: ["Offer, decided now → **'ll help**.", "Hozir qaror qilingan taklif → **'ll help**."],
          tr: "– Bu quti men uchun juda ogʻir! – Toʻxta, yordam beraman.",
        },
        {
          id: "ff-e8-q3", kind: "choose",
          prompt: "I'm sure you ___ the exam. You've studied so hard!",
          options: ["will pass", "are passing", "pass"], accepted: ["will pass"],
          hint: ["*I'm sure* = my opinion about the future.", "*I'm sure* = kelajak haqidagi fikrim."],
          why: ["*I'm sure* + opinion → **will pass**.", "*I'm sure* + fikr → **will pass**."],
          tr: "Ishonaman, imtihondan oʻtasan. Juda qattiq oʻqiding!",
        },
        {
          id: "ff-e8-q4", kind: "choose",
          prompt: "She has saved a lot of money. She ___ a new laptop.",
          options: ["is going to buy", "will buy", "buys"], accepted: ["is going to buy"],
          hint: ["She saved money for it. Was it her plan before?", "U buning uchun pul yigʻgan. Bu uning oldingi rejasimi?"],
          why: ["A plan / intention → **is going to buy**.", "Reja / niyat → **is going to buy**."],
          tr: "U koʻp pul yigʻdi. U yangi noutbuk sotib olmoqchi.",
        },
        {
          id: "ff-e8-q5", kind: "choose",
          prompt: "Hurry up! The bus ___ in five minutes.",
          options: ["leaves", "is going to leave", "will leaving"], accepted: ["leaves"],
          hint: ["Buses have a timetable.", "Avtobuslarning jadvali bor."],
          why: ["Timetable → present simple **leaves**.", "Jadval → Present Simple **leaves**."],
          tr: "Tezroq! Avtobus besh daqiqadan keyin joʻnaydi.",
        },
      ],
    },
  ],
};
