import type { Lesson } from "../../../lib/types";

/* B2 · Lesson 2 · Past perfect and narrative tenses (past simple, past continuous, past perfect).
   Written to the standard of the owner-approved Past Simple sample (plan/samples/b1-05-past-simple.md). */

export const lesson: Lesson = {
  id: "b2-past-perfect",
  n: 2,
  title: ["Past perfect and narrative tenses", "Past perfect va hikoya zamonlari"],
  summary: [
    "Tell a story in the right order: *When I **arrived**, the film **had** already **started**. It **was raining** and everyone **was looking** at me.*",
    "Hikoyani toʻgʻri tartibda aytib berishni oʻrganasiz: *When I arrived, the film had already started. It was raining and everyone was looking at me.*",
  ],

  glossary: {
    "earlier past": "undan ham oldingi oʻtmish",
    "narrative": "hikoya, rivoyat",
    "background": "fon, sahna (vaziyat)",
    "main event": "asosiy voqea",
    already: "allaqachon",
    "by the time": "… paytga kelib",
    "just": "hozirgina",
    "past participle (V3)": "feʼlning 3-shakli (V3)",
    "signal word": "belgi soʻz",
  },

  sections: [
    /* ───────────── 1. What is it? ───────────── */
    {
      id: "what",
      title: ["What is it? (the big idea)", "Bu nima? (asosiy gʻoya)"],
      blocks: [
        {
          t: "words",
          items: [
            ["earlier past", "undan ham oldingi oʻtmish"],
            ["narrative", "hikoya, rivoyat"],
            ["already", "allaqachon"],
          ],
        },
        {
          t: "p",
          en: "When we tell a story in the past, sometimes we need to go **further back**: to something that happened **before** the main past moment. For this we use the **Past perfect: had + V3**. In Uzbek this is often *…gan edi*: *Men kelganimda, film boshlan**gan edi***.",
          uz: "Oʻtmishdagi hikoyani aytganda, baʼzan **yana orqaga** qaytishimiz kerak boʻladi: asosiy oʻtmish lahzasidan **oldin** boʻlgan narsaga. Buning uchun **Past perfect: had + V3** ishlatiladi. Oʻzbek tilida bu koʻpincha *…gan edi*: *Men kelganimda, film boshlangan edi*.",
        },
        {
          t: "example",
          en: "When I **got** to the station, the train **had left**.",
          uz: "Men vokzalga yetib borganimda, poyezd joʻnab ketgan edi.",
          why: [
            "Two past actions. First: the train left. Second: I got there. The earlier one → **had left**.",
            "Ikkita oʻtgan harakat. Birinchi: poyezd ketdi. Ikkinchi: men yetib bordim. Oldingisi → **had left**.",
          ],
        },
        {
          t: "table",
          caption: ["Compare", "Solishtiring"],
          head: ["Sentence", "What happened first?"],
          rows: [
            ["When I arrived, the film **started**.", "I arrived → then the film started (I saw the beginning)."],
            ["When I arrived, the film **had started**.", "The film started → then I arrived (I missed the beginning)."],
          ],
        },
      ],
    },

    /* ───────────── 2. How it's built ───────────── */
    {
      id: "built",
      title: ["How it's built", "Qanday tuziladi"],
      blocks: [
        {
          t: "formula",
          title: ["The formula", "Formula"],
          rows: [
            { form: "+", formula: "subject + **had** + V3", example: "They **had finished** dinner.", uz: "ega + had + V3" },
            { form: "-", formula: "subject + **hadn't** + V3", example: "They **hadn't finished** dinner.", uz: "ega + hadn't + V3" },
            { form: "?", formula: "**Had** + subject + V3?", example: "**Had** they **finished** dinner?", uz: "Had + ega + V3?" },
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**had is the same for every person:** *I / you / he / she / we / they **had** gone.* Short form: *I'd gone, she'd seen, they hadn't left*.",
          uz: "**had hamma shaxs uchun bir xil:** *I / you / he / she / we / they had gone.* Qisqa shakli: *I'd gone, she'd seen, they hadn't left*.",
        },
        {
          t: "p",
          en: "**V3 of irregular verbs:** *go → **gone**, see → **seen**, eat → **eaten**, forget → **forgotten**, break → **broken**, leave → **left**.* Check the Irregular verbs page.",
          uz: "**Notoʻgʻri feʼllarning V3 shakli:** *go → gone, see → seen, eat → eaten, forget → forgotten, break → broken, leave → left.* Notoʻgʻri feʼllar sahifasini tekshiring.",
        },
      ],
    },

    /* ───────────── 3. Narrative tenses ───────────── */
    {
      id: "forms",
      title: ["The three narrative tenses", "Uchta hikoya zamoni"],
      blocks: [
        {
          t: "words",
          items: [
            ["background", "fon, sahna (vaziyat)"],
            ["main event", "asosiy voqea"],
          ],
        },
        {
          t: "table",
          head: ["Tense", "Job in the story", "Example"],
          rows: [
            ["**Past continuous** (was / were + -ing)", "the **background**: what was going on", "The sun **was shining** and birds **were singing**."],
            ["**Past simple** (V2)", "the **main events**, in order", "Suddenly a dog **ran** across the road. I **stopped** the car."],
            ["**Past perfect** (had + V3)", "**earlier** events, before the story moment", "I **had** never **seen** that dog before."],
          ],
        },
        {
          t: "example",
          en: "It **was getting** dark. I **was walking** home when I **realised** I **had lost** my keys.",
          uz: "Qorongʻi tushayotgan edi. Uyga ketayotgan edim, shunda kalitlarimni yoʻqotib qoʻyganimni angladim.",
          why: [
            "*was getting / was walking* = background; *realised* = main event; *had lost* = earlier.",
            "*was getting / was walking* = fon; *realised* = asosiy voqea; *had lost* = oldinroq.",
          ],
        },
      ],
    },

    /* ───────────── 4. Time words ───────────── */
    {
      id: "more",
      title: ["Time words: already, just, by the time, before, after", "Vaqt soʻzlari: already, just, by the time, before, after"],
      blocks: [
        {
          t: "words",
          items: [
            ["by the time", "… paytga kelib"],
            ["just", "hozirgina"],
            ["never … before", "ilgari hech qachon"],
          ],
        },
        {
          t: "table",
          head: ["Word", "Example"],
          rows: [
            ["**already**", "When we arrived, the shop **had already closed**."],
            ["**just**", "She **had just left** when you called."],
            ["**by the time**", "**By the time** the police came, the thief **had escaped**."],
            ["**never … before**", "I **had never been** on a plane **before** that trip."],
            ["**because**", "He was hungry **because** he **hadn't eaten** all day."],
          ],
        },
        {
          t: "p",
          en: "**before / after make the order clear**, so the past perfect is optional: *After I **finished** / **had finished** my homework, I watched TV.* Both are correct.",
          uz: "**before / after tartibni aniq qiladi**, shuning uchun past perfect ixtiyoriy: *After I finished / had finished my homework, I watched TV.* Ikkalasi ham toʻgʻri.",
        },
        {
          t: "p",
          en: "**Past perfect continuous (had been + -ing)** shows a long earlier activity: *She was tired because she **had been working** all night.*",
          uz: "**Past perfect continuous (had been + -ing)** oldinroq boʻlgan uzoq faoliyatni koʻrsatadi: *She was tired because she had been working all night.*",
        },
      ],
    },

    /* ───────────── 5. Exceptions ───────────── */
    {
      id: "exceptions",
      title: ["Tricky cases", "Qiyin holatlar"],
      blocks: [
        {
          t: "p",
          en: "**Don't overuse it.** If you tell events **in the order they happened**, use the past simple for all of them: *I woke up, had breakfast and left.* The past perfect is only for going **back** in time.",
          uz: "**Ortiqcha ishlatmang.** Voqealarni **boʻlgan tartibida** aytsangiz, hammasi uchun past simple ishlating: *I woke up, had breakfast and left.* Past perfect faqat vaqtda **orqaga** qaytish uchun.",
        },
        {
          t: "p",
          en: "**Present perfect vs past perfect:** *I **have lost** my keys* (now, today: I still can't find them). *I **had lost** my keys* (in a past story, before another past moment).",
          uz: "**Present perfect va past perfect:** *I have lost my keys* (hozir, bugun: hali topa olmayapman). *I had lost my keys* (oʻtmishdagi hikoyada, boshqa oʻtmish lahzasidan oldin).",
        },
        {
          t: "note",
          tone: "warn",
          en: "**'d can be had or would.** *I'd **seen** it* = I had seen (V3 after it). *I'd **see** it* = I would see (base verb after it).",
          uz: "**'d – had yoki would boʻlishi mumkin.** *I'd seen it* = I had seen (undan keyin V3). *I'd see it* = I would see (undan keyin asosiy feʼl).",
        },
      ],
    },

    /* ───────────── 6. When we use it ───────────── */
    {
      id: "use",
      title: ["When we use it", "Qachon ishlatamiz"],
      blocks: [
        {
          t: "steps",
          title: ["Common uses", "Keng tarqalgan qoʻllanishlar"],
          en: [
            "**Stories and news:** *The match had already started when the storm came.*",
            "**Explaining reasons in the past:** *She didn't come because she had missed the bus.*",
            "**Experiences up to a past moment:** *Before 2020, I had never left Uzbekistan.*",
          ],
          uz: [
            "**Hikoya va yangiliklar:** *The match had already started when the storm came.*",
            "**Oʻtmishdagi sabablarni tushuntirish:** *She didn't come because she had missed the bus.*",
            "**Oʻtmishdagi bir lahzagacha boʻlgan tajriba:** *Before 2020, I had never left Uzbekistan.*",
          ],
        },
        {
          t: "example",
          en: "I **didn't recognise** him at first. He **had grown** a beard.",
          uz: "Avvaliga uni tanimadim. U soqol qoʻyib olgan edi.",
          why: [
            "The beard grew **before** the moment I saw him.",
            "Soqol men uni koʻrgan lahzadan **oldin** oʻsgan.",
          ],
        },
      ],
    },

    /* ───────────── 7. Signal words ───────────── */
    {
      id: "signals",
      title: ["Signal words", "Belgi soʻzlar"],
      blocks: [
        {
          t: "table",
          head: ["Signal", "Think…"],
          rows: [
            ["**already, just, never … before, by the time**", "past perfect"],
            ["**when** + past simple, **because**", "maybe past perfect for the earlier action"],
            ["**while, as**, *it was raining*", "past continuous (background)"],
            ["**then, suddenly, after that, next**", "past simple (main events)"],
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
          t: "table",
          head: ["Uzbek", "English", "Careful"],
          rows: [
            ["film boshlan**gan edi**", "the film **had started**", "*…gan edi* = had + V3."],
            ["yomgʻir yogʻ**ayotgan edi**", "it **was raining**", "*…ayotgan edi* = was / were + -ing."],
            ["u **keldi**", "he **came**", "*…di* = past simple."],
            ["ilgari hech qachon **koʻrmagan edim**", "I **had never seen** it before", "*…magan edim* = had never / hadn't + V3."],
          ],
        },
        {
          t: "p",
          en: "**Good news:** Uzbek *…gan edi* matches the English past perfect quite well. The trap is the opposite: in Uzbek we sometimes say *…gan* for a simple past (*Men Samarqandga borganman*). That is **not** past perfect: it's *I **have been** to Samarkand* or *I **went** to Samarkand*.",
          uz: "**Yaxshi xabar:** oʻzbekchadagi *…gan edi* inglizchadagi past perfect bilan ancha mos keladi. Tuzoq teskarisida: oʻzbek tilida baʼzan oddiy oʻtmish uchun *…gan* deymiz (*Men Samarqandga borganman*). Bu past perfect **emas**: bu *I have been to Samarkand* yoki *I went to Samarkand*.",
        },
      ],
    },

    /* ───────────── 9. Common mistakes ───────────── */
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Keng tarqalgan xatolar va ular nega xato"],
      blocks: [
        { t: "mistake", wrong: "When I arrived, the lesson already started.", right: "When I arrived, the lesson **had** already started.", why: ["The lesson started earlier → had + V3.", "Dars oldinroq boshlangan → had + V3."] },
        { t: "mistake", wrong: "She had went home before I called.", right: "She had **gone** home before I called.", why: ["had + V3 (gone), not V2.", "had + V3 (gone), V2 emas."] },
        { t: "mistake", wrong: "I had woke up, had breakfast and had left.", right: "I **woke** up, **had** breakfast and **left**.", why: ["Events in order → past simple.", "Tartibdagi voqealar → past simple."] },
        { t: "mistake", wrong: "I was tired because I didn't sleep the night before.", right: "I was tired because I **hadn't slept** the night before.", why: ["The earlier reason → past perfect.", "Oldingi sabab → past perfect."] },
      ],
    },

    /* ───────────── 10. Summary ───────────── */
    {
      id: "summary",
      title: ["Summary: cheat sheet", "Xulosa: qisqa eslatma"],
      blocks: [
        {
          t: "table",
          head: ["Tense", "Form", "In a story"],
          rows: [
            ["Past continuous", "was / were + -ing", "background"],
            ["Past simple", "V2", "main events in order"],
            ["Past perfect", "had + V3", "earlier events"],
            ["Past perfect continuous", "had been + -ing", "a long earlier activity"],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "Past perfect = had + V3: the earlier of two past moments.",
            "had for every person; V3, not V2.",
            "Events in order → past simple for all of them.",
            "already, just, by the time, never … before → past perfect.",
            "Background → past continuous; main events → past simple.",
          ],
          uz: [
            "Past perfect = had + V3: ikki oʻtmish lahzasining oldingisi.",
            "Hamma shaxs uchun had; V2 emas, V3.",
            "Tartibdagi voqealar → hammasi past simple.",
            "already, just, by the time, never … before → past perfect.",
            "Fon → past continuous; asosiy voqealar → past simple.",
          ],
        },
      ],
    },
  ],

  exercises: [
    {
      id: "pft-e1",
      title: ["Make the past perfect", "Past perfect tuzing"],
      instr: ["Type had + V3.", "had + V3 yozing."],
      questions: [
        { id: "pft-e1-q1", kind: "type", prompt: "When we got to the cinema, the film ___ (start).", accepted: ["had started", "had already started", "'d started"], hint: ["The film started first.", "Avval film boshlangan."], why: ["**had started**.", "**had started**."], tr: "Kinoteatrga yetib borganimizda, film boshlangan edi." },
        { id: "pft-e1-q2", kind: "type", prompt: "I couldn't pay because I ___ (leave) my wallet at home.", accepted: ["had left", "'d left"], hint: ["leave → left → left.", "leave → left → left."], why: ["**had left**.", "**had left**."], tr: "Hamyonimni uyda qoldirgan edim, shuning uchun toʻlay olmadim." },
        { id: "pft-e1-q3", kind: "type", prompt: "She was nervous. She ___ (never fly) before.", accepted: ["had never flown", "'d never flown"], hint: ["fly → flew → flown.", "fly → flew → flown."], why: ["**had never flown**.", "**had never flown**."], tr: "U hayajonda edi. Ilgari hech qachon samolyotda uchmagan edi." },
        { id: "pft-e1-q4", kind: "type", prompt: "By the time the doctor arrived, the pain ___ (go) away.", accepted: ["had gone", "had already gone", "'d gone"], hint: ["go → went → gone.", "go → went → gone."], why: ["**had gone**: the pain went before the doctor came.", "**had gone**: ogʻriq shifokor kelguncha ketgan."], tr: "Shifokor kelguncha ogʻriq qolib ketgan edi." },
        { id: "pft-e1-q5", kind: "type", prompt: "We ___ (not eat) all day, so we were very hungry.", accepted: ["hadn't eaten", "had not eaten"], hint: ["Negative: hadn't + V3.", "Inkor: hadn't + V3."], why: ["**hadn't eaten**.", "**hadn't eaten**."], tr: "Butun kun ovqat yemagan edik, shuning uchun juda och edik." },
        { id: "pft-e1-q6", kind: "type", prompt: "___ you ever seen snow before you moved to Moscow?", accepted: ["Had"], hint: ["Question: Had + subject + V3.", "Savol: Had + ega + V3."], why: ["**Had** you ever seen…?", "**Had** you ever seen…?"], tr: "Moskvaga koʻchishdan oldin hech qor koʻrganmiding?" },
        { id: "pft-e1-q7", kind: "type", prompt: "He couldn't get in. Someone ___ (change) the password.", accepted: ["had changed", "'d changed"], hint: ["Regular verb + -ed.", "Toʻgʻri feʼl + -ed."], why: ["**had changed**.", "**had changed**."], tr: "U kira olmadi. Kimdir parolni oʻzgartirgan edi." },
      ],
    },
    {
      id: "pft-e2",
      title: ["Which happened first?", "Qaysi biri avval boʻlgan?"],
      instr: ["Choose the right answer.", "Toʻgʻri javobni tanlang."],
      questions: [
        { id: "pft-e2-q1", kind: "choose", prompt: "When I arrived at the party, Ali ___. I didn't see him.", options: ["had left", "left"], accepted: ["had left", "had already left"], hint: ["You didn't see him: he went first.", "Uni koʻrmadingiz: u avval ketgan."], why: ["He left first → **had left**.", "U avval ketgan → **had left**."], tr: "Bazmga yetib kelganimda, Ali ketib qolgan edi." },
        { id: "pft-e2-q2", kind: "choose", prompt: "When I arrived at the party, Ali ___ and said hello.", options: ["came over", "had come over"], accepted: ["came over"], hint: ["He came after you arrived.", "U siz kelgandan keyin keldi."], why: ["In order → **came over**.", "Tartib boʻyicha → **came over**."], tr: "Bazmga kelganimda, Ali yonimga kelib salom berdi." },
        { id: "pft-e2-q3", kind: "choose", prompt: "I got up, ___ a shower and went to school.", options: ["had", "had had"], accepted: ["had"], hint: ["Events in order.", "Tartibdagi voqealar."], why: ["In order → past simple **had** (a shower).", "Tartib boʻyicha → past simple **had**."], tr: "Turdim, dush qabul qildim va maktabga ketdim." },
        { id: "pft-e2-q4", kind: "choose", prompt: "The streets were wet because it ___ in the night.", options: ["had rained", "rains", "has rained"], accepted: ["had rained", "had been raining"], hint: ["Earlier than *were wet*.", "*were wet* dan oldinroq."], why: ["**had rained**.", "**had rained**."], tr: "Kechasi yomgʻir yogʻgani uchun koʻchalar hoʻl edi." },
        { id: "pft-e2-q5", kind: "choose", prompt: "She ___ English for six years before she went to London.", options: ["had been studying", "has been studying", "is studying"], accepted: ["had been studying", "had studied"], hint: ["A long activity before a past moment.", "Oʻtmishdagi lahzadan oldingi uzoq faoliyat."], why: ["**had been studying**.", "**had been studying**."], tr: "U Londonga borishidan oldin olti yil ingliz tilini oʻrgangan edi." },
        { id: "pft-e2-q6", kind: "rightwrong", prompt: "When we reached the stadium, the match had already finished.", accepted: ["right"], hint: ["Which happened first?", "Qaysi biri avval boʻlgan?"], why: ["Correct: the match finished first.", "Toʻgʻri: oʻyin avval tugagan."], tr: "Stadionga yetib borganimizda, oʻyin allaqachon tugagan edi." },
      ],
    },
    {
      id: "pft-e3",
      title: ["Narrative tenses", "Hikoya zamonlari"],
      instr: ["Choose the best tense for the story.", "Hikoya uchun eng toʻgʻri zamonni tanlang."],
      questions: [
        { id: "pft-e3-q1", kind: "choose", prompt: "It ___ heavily, so we stayed inside.", options: ["was raining", "is raining", "has rained"], accepted: ["was raining"], hint: ["Background: what was going on.", "Fon: nima boʻlayotgan edi."], why: ["Background → **was raining**.", "Fon → **was raining**."], tr: "Kuchli yomgʻir yogʻayotgan edi, shuning uchun ichkarida qoldik." },
        { id: "pft-e3-q2", kind: "choose", prompt: "While I was cooking, the phone ___.", options: ["rang", "was ringing", "had rung"], accepted: ["rang"], hint: ["A short main event.", "Qisqa asosiy voqea."], why: ["Main event → **rang**.", "Asosiy voqea → **rang**."], tr: "Men ovqat pishirayotganimda telefon jiringladi." },
        { id: "pft-e3-q3", kind: "choose", prompt: "I opened the door and saw that someone ___ the window.", options: ["had broken", "was breaking", "breaks"], accepted: ["had broken"], hint: ["It happened before you saw it.", "Siz koʻrishingizdan oldin boʻlgan."], why: ["Earlier → **had broken**.", "Oldinroq → **had broken**."], tr: "Eshikni ochdim va kimdir derazani sindirganini koʻrdim." },
        { id: "pft-e3-q4", kind: "choose", prompt: "The children ___ in the garden when the storm started.", options: ["were playing", "had played", "played"], accepted: ["were playing"], hint: ["In the middle of an activity.", "Faoliyat oʻrtasida."], why: ["Background → **were playing**.", "Fon → **were playing**."], tr: "Boʻron boshlanganda bolalar bogʻda oʻynayotgan edi." },
        { id: "pft-e3-q5", kind: "choose", prompt: "Suddenly, a strange man ___ into the room.", options: ["walked", "was walking", "had walked"], accepted: ["walked"], hint: ["*Suddenly* + main event.", "*Suddenly* + asosiy voqea."], why: ["**walked**.", "**walked**."], tr: "Toʻsatdan xonaga notanish odam kirib keldi." },
        { id: "pft-e3-q6", kind: "choose", prompt: "Her eyes were red. She ___ for hours.", options: ["had been crying", "was crying since", "has cried"], accepted: ["had been crying"], hint: ["A long earlier activity with a result.", "Natijasi bor uzoq oldingi faoliyat."], why: ["**had been crying**.", "**had been crying**."], tr: "Uning koʻzlari qizargan edi. U soatlab yigʻlagan edi." },
      ],
    },
    {
      id: "pft-e4",
      title: ["already, just, by the time", "already, just, by the time"],
      instr: ["Type the missing word.", "Tushib qolgan soʻzni yozing."],
      questions: [
        { id: "pft-e4-q1", kind: "type", prompt: "___ the time we found a taxi, the concert had begun.", accepted: ["By"], hint: ["… the time = … paytga kelib.", "… the time = … paytga kelib."], why: ["**By** the time…", "**By** the time…"], tr: "Taksi topgunimizcha konsert boshlanib boʻlgan edi." },
        { id: "pft-e4-q2", kind: "type", prompt: "I had ___ fallen asleep when the phone rang. (= a moment before)", accepted: ["just"], hint: ["A moment before.", "Bir lahza oldin."], why: ["had **just** fallen asleep.", "had **just** fallen asleep."], tr: "Endigina uxlab qolgan edim, telefon jiringladi." },
        { id: "pft-e4-q3", kind: "type", prompt: "We had ___ eaten, so we didn't want any cake. (= before that time)", accepted: ["already"], hint: ["= before that time.", "= oʻsha paytgacha."], why: ["had **already** eaten.", "had **already** eaten."], tr: "Biz allaqachon ovqatlangan edik, shuning uchun tort xohlamadik." },
        { id: "pft-e4-q4", kind: "type", prompt: "I had ___ seen the sea before that holiday. (= not ever)", accepted: ["never"], hint: ["= not ever.", "= hech qachon."], why: ["had **never** seen.", "had **never** seen."], tr: "Oʻsha taʼtildan oldin dengizni hech koʻrmagan edim." },
        { id: "pft-e4-q5", kind: "order", prompt: "left / had / bus / the / already", words: ["The", "bus", "had", "already", "left"], accepted: ["The bus had already left."], hint: ["had + already + V3.", "had + already + V3."], why: ["**The bus had already left.**", "**The bus had already left.**"], tr: "Avtobus allaqachon ketib boʻlgan edi." },
      ],
    },
    {
      id: "pft-e5",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one. For 'right or wrong', choose.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing. 'Toʻgʻri yoki xato' savollarida tanlang."],
      questions: [
        { id: "pft-e5-q1", kind: "mistake", prompt: "She had went to bed when I got home.", badIndex: 2, accepted: ["gone"], hint: ["had + V3.", "had + V3."], why: ["*had **gone***.", "*had gone*."], tr: "Men uyga kelganimda u uxlashga yotgan edi." },
        { id: "pft-e5-q2", kind: "mistake", prompt: "When I arrived, everybody have left.", badIndex: 4, accepted: ["had"], hint: ["Earlier past.", "Oldingi oʻtmish."], why: ["*everybody **had** left*.", "*everybody had left*."], tr: "Men kelganimda hamma ketib qolgan edi." },
        { id: "pft-e5-q3", kind: "mistake", prompt: "I didn't know him because we had never meet before.", badIndex: 8, accepted: ["met"], hint: ["meet → met → met.", "meet → met → met."], why: ["*had never **met***.", "*had never met*."], tr: "Uni tanimasdim, chunki ilgari hech uchrashmagan edik." },
        { id: "pft-e5-q4", kind: "mistake", prompt: "While we were walking, it start to rain.", badIndex: 5, accepted: ["started"], hint: ["A main event → past simple.", "Asosiy voqea → past simple."], why: ["*it **started** to rain*.", "*it started to rain*."], tr: "Biz sayr qilayotganimizda yomgʻir yogʻa boshladi." },
        { id: "pft-e5-q5", kind: "mistake", prompt: "He was tired because he had been run.", badIndex: 7, accepted: ["running"], hint: ["had been + -ing.", "had been + -ing."], why: ["*had been **running***.", "*had been running*."], tr: "U charchagan edi, chunki yugurgan edi." },
        { id: "pft-e5-q6", kind: "rightwrong", prompt: "I had woken up, had washed and had gone to school.", accepted: ["wrong"], hint: ["Events in order?", "Tartibdagi voqealarmi?"], why: ["In order → *I **woke** up, **washed** and **went** to school.*", "Tartib boʻyicha → *I woke up, washed and went to school.*"], tr: "Uygʻondim, yuvindim va maktabga bordim." },
      ],
    },
    {
      id: "pft-e6",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English.", "Gapni ingliz tilida yozing."],
      questions: [
        { id: "pft-e6-q1", kind: "translate", prompt: "Men kelganimda dars boshlangan edi.", accepted: ["When I arrived, the lesson had started.", "When I came, the lesson had started.", "When I arrived, the lesson had already started.", "When I came, the lesson had already started.", "The lesson had started when I arrived.", "The lesson had already started when I arrived.", "When I arrived the lesson had started."], hint: ["When + past simple, had + V3.", "When + past simple, had + V3."], why: ["When I **arrived**, the lesson **had started**.", "When I **arrived**, the lesson **had started**."], tr: "When I arrived, the lesson had started." },
        { id: "pft-e6-q2", kind: "translate", prompt: "U ilgari hech qachon Buxoroda boʻlmagan edi.", accepted: ["She had never been to Bukhara before.", "He had never been to Bukhara before.", "She had never been to Bukhara.", "He had never been to Bukhara.", "She'd never been to Bukhara before.", "He'd never been to Bukhara before."], hint: ["had never been to… before.", "had never been to… before."], why: ["She **had never been** to Bukhara before.", "She **had never been** to Bukhara before."], tr: "She had never been to Bukhara before." },
        { id: "pft-e6-q3", kind: "translate", prompt: "Yomgʻir yogʻayotgan edi va hamma uyda edi.", accepted: ["It was raining and everyone was at home.", "It was raining and everybody was at home.", "It was raining and everyone was home.", "It was raining, and everyone was at home."], hint: ["Background → was + -ing.", "Fon → was + -ing."], why: ["It **was raining** and everyone **was** at home.", "It **was raining** and everyone **was** at home."], tr: "It was raining and everyone was at home." },
        { id: "pft-e6-q4", kind: "translate", prompt: "Men och edim, chunki nonushta qilmagan edim.", accepted: ["I was hungry because I hadn't had breakfast.", "I was hungry because I had not had breakfast.", "I was hungry because I hadn't eaten breakfast.", "I was hungry because I had not eaten breakfast."], hint: ["because + hadn't + V3.", "because + hadn't + V3."], why: ["I was hungry because I **hadn't had** breakfast.", "I was hungry because I **hadn't had** breakfast."], tr: "I was hungry because I hadn't had breakfast." },
      ],
    },
    {
      id: "pft-e7",
      title: ["Mixed practice", "Aralash mashq"],
      instr: ["Type the right form of the verb.", "Feʼlning toʻgʻri shaklini yozing."],
      questions: [
        { id: "pft-e7-q1", kind: "type", prompt: "The house was quiet. Everyone ___ (go) to bed.", accepted: ["had gone", "'d gone"], hint: ["Earlier than *was quiet*.", "*was quiet* dan oldinroq."], why: ["**had gone**.", "**had gone**."], tr: "Uy jim-jit edi. Hamma uxlagani ketgan edi." },
        { id: "pft-e7-q2", kind: "type", prompt: "I ___ (walk) to school when I saw an old friend.", accepted: ["was walking"], hint: ["Background: in the middle of an activity.", "Fon: faoliyat oʻrtasida."], why: ["**was walking**.", "**was walking**."], tr: "Maktabga ketayotganimda eski doʻstimni koʻrdim." },
        { id: "pft-e7-q3", kind: "type", prompt: "She didn't come to the party because nobody ___ (invite) her.", accepted: ["had invited", "'d invited"], hint: ["The reason happened earlier.", "Sabab oldinroq boʻlgan."], why: ["**had invited**.", "**had invited**."], tr: "U bazmga kelmadi, chunki uni hech kim taklif qilmagan edi." },
        { id: "pft-e7-q4", kind: "type", prompt: "When I opened the fridge, I saw that my brother ___ (eat) all the cake.", accepted: ["had eaten", "'d eaten"], hint: ["eat → ate → eaten.", "eat → ate → eaten."], why: ["**had eaten**.", "**had eaten**."], tr: "Muzlatkichni ochsam, akam butun tortni yeb qoʻygan ekan." },
        { id: "pft-e7-q5", kind: "type", prompt: "We ___ (wait) for two hours when the bus finally came.", accepted: ["had been waiting", "'d been waiting"], hint: ["A long earlier activity: had been + -ing.", "Uzoq oldingi faoliyat: had been + -ing."], why: ["**had been waiting**.", "**had been waiting**."], tr: "Avtobus nihoyat kelganda biz ikki soatdan beri kutayotgan edik." },
        { id: "pft-e7-q6", kind: "type", prompt: "He suddenly ___ (remember) that he had left the oven on.", accepted: ["remembered"], hint: ["A main event → past simple.", "Asosiy voqea → past simple."], why: ["**remembered**.", "**remembered**."], tr: "U toʻsatdan pechni yoqib qoldirganini esladi." },
        { id: "pft-e7-q7", kind: "type", prompt: "___ she finished her homework before she went out?", accepted: ["Had"], hint: ["Question in the past perfect.", "Past perfect da savol."], why: ["**Had** she finished…?", "**Had** she finished…?"], tr: "U tashqariga chiqishdan oldin uy vazifasini tugatganmidi?" },
      ],
    },
  ],
};
