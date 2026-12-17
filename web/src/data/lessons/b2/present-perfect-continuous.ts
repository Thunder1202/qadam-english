import type { Lesson } from "../../../lib/types";

/* B2 · Lesson 1 · Present perfect continuous (have been doing).
   Written to the standard of the owner-approved Past Simple sample (plan/samples/b1-05-past-simple.md). */

export const lesson: Lesson = {
  id: "b2-present-perfect-continuous",
  n: 1,
  title: ["Present perfect continuous", "Present perfect continuous (… dan beri …yapman)"],
  summary: [
    "Talk about an action that started in the past and is still going on, or has just stopped and you can see the result: *I**'ve been waiting** for an hour. You're tired: **have** you **been running**?*",
    "Oʻtmishda boshlanib hali davom etayotgan yoki hozirgina tugab, natijasi koʻrinib turgan harakat haqida gapirishni oʻrganasiz: *I've been waiting for an hour. You're tired: have you been running?*",
  ],

  glossary: {
    duration: "davomiylik",
    "still going on": "hali davom etmoqda",
    result: "natija",
    evidence: "dalil, belgisi",
    "state verb": "holat feʼli",
    "action verb": "harakat feʼli",
    "how long": "qancha vaqtdan beri",
    "how many / how much": "nechta / qancha",
    lately: "soʻnggi paytda",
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
          en: "**Before you start:** remember B1 lesson 7. *I **have lived** here since 2015* is the Present Perfect (have + V3). This lesson adds **been + -ing** to show that the action is **long** and **continuous**.",
          uz: "**Boshlashdan oldin:** B1 ning 7-darsini eslang. *I have lived here since 2015* – Present Perfect (have + V3). Bu dars harakat **uzoq** va **uzluksiz** ekanini koʻrsatish uchun **been + -ing** qoʻshadi.",
        },
        {
          t: "words",
          items: [
            ["duration", "davomiylik"],
            ["still going on", "hali davom etmoqda"],
            ["evidence", "dalil, belgisi"],
          ],
        },
        {
          t: "p",
          en: "The **Present perfect continuous** joins the past and now. An action **started** in the past and **is still happening**, or it **has just stopped** and we can see the result. In Uzbek we often say *…dan beri …yapman*: *Bir soatdan beri kutyapman* = *I**'ve been waiting** for an hour*.",
          uz: "**Present perfect continuous** oʻtmish va hozirni bogʻlaydi. Harakat oʻtmishda **boshlangan** va **hali davom etmoqda**, yoki **hozirgina toʻxtagan** va natijasi koʻrinib turibdi. Oʻzbek tilida koʻpincha *…dan beri …yapman* deymiz: *Bir soatdan beri kutyapman* = *I've been waiting for an hour*.",
        },
        {
          t: "example",
          en: "I**'ve been learning** English **for** three years.",
          uz: "Men uch yildan beri ingliz tilini oʻrganyapman.",
          why: [
            "Started three years ago, still going on → present perfect continuous.",
            "Uch yil oldin boshlangan, hali davom etmoqda → present perfect continuous.",
          ],
        },
        {
          t: "example",
          en: "Your eyes are red. **Have** you **been crying**?",
          uz: "Koʻzlaring qizarib ketibdi. Yigʻlading(mi)?",
          why: [
            "The crying has stopped, but we see the result (red eyes) now.",
            "Yigʻi toʻxtagan, lekin natijasini (qizil koʻzlar) hozir koʻryapmiz.",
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
            { form: "+", formula: "subject + **have / has been** + verb-**ing**", example: "She **has been working** all day.", uz: "ega + have / has been + feʼl-ing" },
            { form: "-", formula: "subject + **haven't / hasn't been** + verb-**ing**", example: "She **hasn't been working** today.", uz: "ega + haven't / hasn't been + feʼl-ing" },
            { form: "?", formula: "**Have / Has** + subject + **been** + verb-**ing**?", example: "**Has** she **been working** all day?", uz: "Have / Has + ega + been + feʼl-ing?" },
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**Three parts, always:** *have / has* + ***been*** + *-ing*. Students often forget **been**: ~~I have waiting~~ → *I have **been** waiting*.",
          uz: "**Doim uch qism:** *have / has* + ***been*** + *-ing*. Oʻquvchilar koʻpincha **been** ni unutishadi: ~~I have waiting~~ → *I have been waiting*.",
        },
        {
          t: "p",
          en: "**has** for *he / she / it*, **have** for *I / you / we / they*. Short forms: *I've been, she's been, they haven't been*.",
          uz: "*he / she / it* uchun **has**, *I / you / we / they* uchun **have**. Qisqa shakllar: *I've been, she's been, they haven't been*.",
        },
      ],
    },

    /* ───────────── 3. Forms ───────────── */
    {
      id: "forms",
      title: ["Questions with How long", "How long bilan savollar"],
      blocks: [
        {
          t: "p",
          en: "The most common question is **How long have you been + -ing?** The answer uses **for** (a period) or **since** (a starting point).",
          uz: "Eng koʻp uchraydigan savol: **How long have you been + -ing?** Javobda **for** (davr) yoki **since** (boshlanish nuqtasi) ishlatiladi.",
        },
        {
          t: "table",
          head: ["Question", "Answer"],
          rows: [
            ["**How long have** you **been living** here?", "**For** six years. / **Since** 2019."],
            ["**How long has** it **been raining**?", "**Since** this morning."],
            ["**What have** you **been doing**?", "I**'ve been cleaning** my room."],
          ],
        },
        {
          t: "table",
          caption: ["for or since?", "for mi yoki since mi?"],
          head: ["for + a period", "since + a starting point"],
          rows: [
            ["for two hours, for a week, for ages", "since 9 o'clock, since Monday, since I was ten"],
          ],
        },
        {
          t: "example",
          en: "– **What have** you **been doing**? You're covered in paint! – I**'ve been painting** the fence.",
          uz: "– Nima qilayotgan eding? Hammayoqing boʻyoq! – Devorni boʻyayotgan edim.",
          why: [
            "Recent activity with a visible result → present perfect continuous.",
            "Natijasi koʻrinib turgan yaqindagi faoliyat → present perfect continuous.",
          ],
        },
      ],
    },

    /* ───────────── 4. Continuous or simple? ───────────── */
    {
      id: "more",
      title: ["have been doing or have done?", "have been doing mi yoki have done mi?"],
      blocks: [
        {
          t: "p",
          en: "Both connect past and now, but they focus on different things. **Continuous** = the **activity** and how long it lasts. **Simple** = the **result**, what is finished, or **how many / how much**.",
          uz: "Ikkalasi ham oʻtmish va hozirni bogʻlaydi, lekin turli narsaga eʼtibor qaratadi. **Continuous** = **faoliyat** va u qancha davom etgani. **Simple** = **natija**, nima tugagani yoki **nechta / qancha**.",
        },
        {
          t: "table",
          head: ["Present perfect continuous", "Present perfect simple"],
          rows: [
            ["I**'ve been reading** this book all week. (activity)", "I**'ve read** three books this month. (how many)"],
            ["She**'s been writing** emails since 9. (how long)", "She**'s written** ten emails. (how many)"],
            ["I**'ve been painting** the room. (maybe not finished)", "I**'ve painted** the room. (finished)"],
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**A number (how many / how much) → simple.** ~~I've been drinking three cups of tea~~ → *I've **drunk** three cups of tea.* **How long → continuous** (with action verbs).",
          uz: "**Son (nechta / qancha) → simple.** ~~I've been drinking three cups of tea~~ → *I've drunk three cups of tea.* **Qancha vaqtdan beri → continuous** (harakat feʼllari bilan).",
        },
      ],
    },

    /* ───────────── 5. Exceptions: state verbs ───────────── */
    {
      id: "exceptions",
      title: ["The trap: state verbs", "Tuzoq: holat feʼllari"],
      blocks: [
        {
          t: "words",
          items: [
            ["state verb", "holat feʼli"],
            ["action verb", "harakat feʼli"],
          ],
        },
        {
          t: "p",
          en: "**State verbs** don't usually take *-ing* (remember B1 lesson 4): *know, like, love, hate, want, need, believe, understand, own, belong*. With them, use the **present perfect simple**, even for *how long*.",
          uz: "**Holat feʼllari** odatda *-ing* olmaydi (B1 ning 4-darsini eslang): *know, like, love, hate, want, need, believe, understand, own, belong*. Ular bilan *qancha vaqtdan beri* uchun ham **present perfect simple** ishlating.",
        },
        {
          t: "table",
          head: ["✗ Wrong", "✓ Right"],
          rows: [
            ["~~I've been knowing her for years.~~", "I**'ve known** her for years."],
            ["~~He's been having this car since 2020.~~", "He**'s had** this car since 2020."],
            ["~~We've been being friends since school.~~", "We**'ve been** friends since school."],
          ],
        },
        {
          t: "p",
          en: "**live, work, study, teach** can take both with almost the same meaning: *I've **lived** / I've **been living** here for ten years.* The continuous sounds more temporary or recent.",
          uz: "**live, work, study, teach** ikkalasini ham oladi, maʼnosi deyarli bir xil: *I've lived / I've been living here for ten years.* Continuous vaqtinchalik yoki yaqindagi narsadek eshitiladi.",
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
          title: ["Three uses", "Uchta qoʻllanish"],
          en: [
            "**Still going on:** *It's been raining since this morning.* (it's raining now)",
            "**Just stopped, with a result we can see:** *I'm out of breath because I've been running.*",
            "**Repeated actions recently:** *I've been going to the gym a lot lately.*",
          ],
          uz: [
            "**Hali davom etmoqda:** *It's been raining since this morning.* (hozir yomgʻir yogʻyapti)",
            "**Hozirgina toʻxtagan, natijasi koʻrinadi:** *I'm out of breath because I've been running.*",
            "**Yaqinda takrorlangan harakatlar:** *I've been going to the gym a lot lately.*",
          ],
        },
        {
          t: "example",
          en: "I**'ve been feeling** tired **lately**. Maybe I need more sleep.",
          uz: "Soʻnggi paytda oʻzimni charchagan his qilyapman. Balki koʻproq uxlashim kerakdir.",
          why: [
            "*lately* + a situation that has continued recently.",
            "*lately* + yaqinda davom etgan holat.",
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
          head: ["Signal", "Example"],
          rows: [
            ["**How long…?**", "*How long have you been waiting?*"],
            ["**for / since**", "*for an hour, since Monday*"],
            ["**all day / all morning / all week**", "*I've been studying all day.*"],
            ["**lately / recently**", "*She's been working hard lately.*"],
            ["visible result now: *tired, wet, dirty, red eyes*", "*You're wet. Have you been swimming?*"],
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
            ["Bir soatdan beri **kutyapman**.", "I**'ve been waiting** for an hour.", "*…yapman* + *…dan beri* = have been + -ing, not ~~I'm waiting for an hour~~."],
            ["2020-yildan **beri**", "**since** 2020", "a starting point → since"],
            ["uch yil**dan beri**", "**for** three years", "a period → for"],
            ["Uni koʻpdan beri **taniyman**.", "I**'ve known** him for ages.", "*know* is a state verb → no -ing."],
          ],
        },
        {
          t: "p",
          en: "**The big trap:** Uzbek uses the present tense with *…dan beri*: *Toshkentda besh yildan beri yashayman*. Students translate it word by word: ~~I live in Tashkent for five years~~. English needs the perfect: *I**'ve been living** / I**'ve lived** in Tashkent for five years.*",
          uz: "**Katta tuzoq:** oʻzbek tilida *…dan beri* bilan hozirgi zamon ishlatiladi: *Toshkentda besh yildan beri yashayman*. Oʻquvchilar uni soʻzma-soʻz tarjima qilishadi: ~~I live in Tashkent for five years~~. Ingliz tilida perfect kerak: *I've been living / I've lived in Tashkent for five years.*",
        },
      ],
    },

    /* ───────────── 9. Common mistakes ───────────── */
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Keng tarqalgan xatolar va ular nega xato"],
      blocks: [
        { t: "mistake", wrong: "I am waiting here for two hours.", right: "I **have been** waiting here for two hours.", why: ["*for two hours* up to now → present perfect continuous.", "Hozirgacha *for two hours* → present perfect continuous."] },
        { t: "mistake", wrong: "She has been work all day.", right: "She has been **working** all day.", why: ["*been* + -ing.", "*been* + -ing."] },
        { t: "mistake", wrong: "I've been knowing him since school.", right: "I've **known** him since school.", why: ["*know* is a state verb.", "*know* – holat feʼli."] },
        { t: "mistake", wrong: "It has been raining since three hours.", right: "It has been raining **for** three hours.", why: ["A period → *for*.", "Davr → *for*."] },
        { t: "mistake", wrong: "I've been eating four apples today.", right: "I've **eaten** four apples today.", why: ["How many → present perfect simple.", "Nechta → present perfect simple."] },
      ],
    },

    /* ───────────── 10. Summary ───────────── */
    {
      id: "summary",
      title: ["Summary: cheat sheet", "Xulosa: qisqa eslatma"],
      blocks: [
        {
          t: "table",
          head: ["", "Form", "Example"],
          rows: [
            ["➕", "have / has been + -ing", "I've been studying."],
            ["➖", "haven't / hasn't been + -ing", "I haven't been studying."],
            ["❓", "Have / Has … been + -ing?", "Have you been studying?"],
            ["How long?", "How long have you been + -ing?", "How long have you been studying?"],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "have / has + been + -ing: don't forget been.",
            "Use it for activities that are still going on or just stopped.",
            "for + a period; since + a starting point.",
            "How many / how much → present perfect simple.",
            "State verbs (know, have, like) → present perfect simple.",
          ],
          uz: [
            "have / has + been + -ing: been ni unutmang.",
            "Hali davom etayotgan yoki hozirgina toʻxtagan faoliyat uchun ishlating.",
            "for + davr; since + boshlanish nuqtasi.",
            "Nechta / qancha → present perfect simple.",
            "Holat feʼllari (know, have, like) → present perfect simple.",
          ],
        },
      ],
    },
  ],

  exercises: [
    {
      id: "ppc-e1",
      title: ["Make the form", "Shaklni tuzing"],
      instr: ["Type have / has been + -ing.", "have / has been + -ing yozing."],
      questions: [
        { id: "ppc-e1-q1", kind: "type", prompt: "I ___ (wait) for the bus for twenty minutes.", accepted: ["have been waiting", "'ve been waiting"], hint: ["I + have been + -ing.", "I + have been + -ing."], why: ["**have been waiting**: started 20 minutes ago, still waiting.", "**have been waiting**: 20 daqiqa oldin boshlangan, hali kutyapman."], tr: "Yigirma daqiqadan beri avtobus kutyapman." },
        { id: "ppc-e1-q2", kind: "type", prompt: "She ___ (study) for her exams all week.", accepted: ["has been studying", "'s been studying"], hint: ["she → has.", "she → has."], why: ["**has been studying**.", "**has been studying**."], tr: "U butun hafta imtihonlariga tayyorlanyapti." },
        { id: "ppc-e1-q3", kind: "type", prompt: "It ___ (snow) since last night.", accepted: ["has been snowing", "'s been snowing"], hint: ["it → has.", "it → has."], why: ["**has been snowing**.", "**has been snowing**."], tr: "Kecha kechadan beri qor yogʻyapti." },
        { id: "ppc-e1-q4", kind: "type", prompt: "We ___ (not sleep) well lately.", accepted: ["haven't been sleeping", "have not been sleeping"], hint: ["Negative: haven't been + -ing.", "Inkor: haven't been + -ing."], why: ["**haven't been sleeping**.", "**haven't been sleeping**."], tr: "Soʻnggi paytda yaxshi uxlay olmayapmiz." },
        { id: "ppc-e1-q5", kind: "type", prompt: "How long ___ you been learning the guitar?", accepted: ["have"], hint: ["*you* → have.", "*you* → have."], why: ["How long **have** you been…?", "How long **have** you been…?"], tr: "Qancha vaqtdan beri gitara chalishni oʻrganyapsan?" },
        { id: "ppc-e1-q6", kind: "type", prompt: "My brother ___ (play) computer games since lunch.", accepted: ["has been playing", "'s been playing"], hint: ["*my brother* = he.", "*my brother* = he."], why: ["**has been playing**.", "**has been playing**."], tr: "Akam tushlikdan beri kompyuter oʻyinlari oʻynayapti." },
        { id: "ppc-e1-q7", kind: "type", prompt: "They ___ (build) that bridge for two years.", accepted: ["have been building", "'ve been building"], hint: ["they → have.", "they → have."], why: ["**have been building**.", "**have been building**."], tr: "Ular u koʻprikni ikki yildan beri qurishyapti." },
      ],
    },
    {
      id: "ppc-e2",
      title: ["for or since?", "for mi yoki since mi?"],
      instr: ["Type for or since.", "for yoki since yozing."],
      questions: [
        { id: "ppc-e2-q1", kind: "type", prompt: "I've been living here ___ 2018.", accepted: ["since"], hint: ["A year = a starting point.", "Yil = boshlanish nuqtasi."], why: ["**since** 2018.", "**since** 2018."], tr: "2018-yildan beri shu yerda yashayapman." },
        { id: "ppc-e2-q2", kind: "type", prompt: "She's been talking on the phone ___ an hour.", accepted: ["for"], hint: ["A period of time.", "Vaqt davri."], why: ["**for** an hour.", "**for** an hour."], tr: "U bir soatdan beri telefonda gaplashyapti." },
        { id: "ppc-e2-q3", kind: "type", prompt: "We've been waiting ___ ten o'clock.", accepted: ["since"], hint: ["A clock time = a starting point.", "Soat = boshlanish nuqtasi."], why: ["**since** ten o'clock.", "**since** ten o'clock."], tr: "Soat oʻndan beri kutyapmiz." },
        { id: "ppc-e2-q4", kind: "type", prompt: "He's been working at the bank ___ six months.", accepted: ["for"], hint: ["A period.", "Davr."], why: ["**for** six months.", "**for** six months."], tr: "U olti oydan beri bankda ishlayapti." },
        { id: "ppc-e2-q5", kind: "type", prompt: "I've been feeling ill ___ I ate that fish.", accepted: ["since"], hint: ["A starting moment (an event).", "Boshlanish lahzasi (voqea)."], why: ["**since** I ate that fish.", "**since** I ate that fish."], tr: "Oʻsha baliqni yeganimdan beri oʻzimni yomon his qilyapman." },
        { id: "ppc-e2-q6", kind: "type", prompt: "My parents have been married ___ twenty years.", accepted: ["for"], hint: ["A period.", "Davr."], why: ["**for** twenty years.", "**for** twenty years."], tr: "Ota-onam yigirma yildan beri turmush qurgan." },
      ],
    },
    {
      id: "ppc-e3",
      title: ["Continuous or simple?", "Continuous mi yoki simple mi?"],
      instr: ["Choose the best answer.", "Eng toʻgʻri javobni tanlang."],
      questions: [
        { id: "ppc-e3-q1", kind: "choose", prompt: "I ___ three cups of coffee this morning.", options: ["'ve drunk", "'ve been drinking"], accepted: ["'ve drunk", "have drunk"], hint: ["How many?", "Nechta?"], why: ["A number → simple: **'ve drunk**.", "Son → simple: **'ve drunk**."], tr: "Bugun ertalab uch chashka qahva ichdim." },
        { id: "ppc-e3-q2", kind: "choose", prompt: "I ___ coffee all morning, so I can't sleep now.", options: ["'ve been drinking", "'ve drunk"], accepted: ["'ve been drinking", "have been drinking"], hint: ["An activity over a period.", "Bir davr davomidagi faoliyat."], why: ["*all morning* → **'ve been drinking**.", "*all morning* → **'ve been drinking**."], tr: "Butun ertalab qahva ichdim, shuning uchun hozir uxlay olmayapman." },
        { id: "ppc-e3-q3", kind: "choose", prompt: "I ___ Malika since we were five.", options: ["'ve known", "'ve been knowing"], accepted: ["'ve known", "have known"], hint: ["*know* is a state verb.", "*know* – holat feʼli."], why: ["State verb → **'ve known**.", "Holat feʼli → **'ve known**."], tr: "Malikani besh yoshimizdan beri taniyman." },
        { id: "ppc-e3-q4", kind: "choose", prompt: "Look! I ___ the whole room. It's finished!", options: ["'ve painted", "'ve been painting"], accepted: ["'ve painted", "have painted"], hint: ["It's finished: the result.", "Tugagan: natija."], why: ["Finished result → **'ve painted**.", "Tugagan natija → **'ve painted**."], tr: "Qara! Butun xonani boʻyadim. Tugadi!" },
        { id: "ppc-e3-q5", kind: "choose", prompt: "Your hands are dirty. What ___?", options: ["have you been doing", "do you do", "are you do"], accepted: ["have you been doing"], hint: ["A visible result of a recent activity.", "Yaqindagi faoliyatning koʻrinib turgan natijasi."], why: ["**have you been doing**.", "**have you been doing**."], tr: "Qoʻllaring iflos. Nima qilayotgan eding?" },
        { id: "ppc-e3-q6", kind: "choose", prompt: "She ___ this phone since 2021.", options: ["'s had", "'s been having"], accepted: ["'s had", "has had"], hint: ["*have* = own: a state.", "*have* = egalik: holat."], why: ["State → **'s had**.", "Holat → **'s had**."], tr: "Bu telefon 2021-yildan beri unda." },
        { id: "ppc-e3-q7", kind: "choose", prompt: "How many pages ___ so far?", options: ["have you written", "have you been writing"], accepted: ["have you written"], hint: ["How many → ?", "Nechta → ?"], why: ["How many → simple: **have you written**.", "Nechta → simple: **have you written**."], tr: "Hozircha necha sahifa yozding?" },
      ],
    },
    {
      id: "ppc-e4",
      title: ["What has been happening?", "Nima boʻlayotgan edi?"],
      instr: ["Look at the result and choose the activity.", "Natijaga qarang va faoliyatni tanlang."],
      questions: [
        { id: "ppc-e4-q1", kind: "choose", prompt: "Aziz is out of breath. → He ___.", options: ["has been running", "has run", "runs"], accepted: ["has been running"], hint: ["A visible result now.", "Hozir koʻrinib turgan natija."], why: ["**has been running**.", "**has been running**."], tr: "Aziz nafasi tiqilib qolgan. U yugurayotgan edi." },
        { id: "ppc-e4-q2", kind: "choose", prompt: "The ground is wet. → It ___.", options: ["has been raining", "is raining since", "rains"], accepted: ["has been raining", "has rained"], hint: ["Rain → wet ground.", "Yomgʻir → hoʻl yer."], why: ["**has been raining**.", "**has been raining**."], tr: "Yer hoʻl. Yomgʻir yogʻgan." },
        { id: "ppc-e4-q3", kind: "type", prompt: "Malika's eyes are red. She ___ (cry).", accepted: ["has been crying", "'s been crying"], hint: ["has been + -ing.", "has been + -ing."], why: ["**has been crying**.", "**has been crying**."], tr: "Malikaning koʻzlari qizargan. U yigʻlagan." },
        { id: "ppc-e4-q4", kind: "type", prompt: "The kitchen smells wonderful. Grandma ___ (cook).", accepted: ["has been cooking", "'s been cooking"], hint: ["A smell = evidence of an activity.", "Hid = faoliyat belgisi."], why: ["**has been cooking**.", "**has been cooking**."], tr: "Oshxonadan ajoyib hid kelyapti. Buvim ovqat pishiryapti." },
        { id: "ppc-e4-q5", kind: "type", prompt: "I'm so tired. I ___ (work) in the garden all day.", accepted: ["have been working", "'ve been working"], hint: ["*all day* + still tired.", "*all day* + hali charchagan."], why: ["**have been working**.", "**have been working**."], tr: "Juda charchadim. Butun kun bogʻda ishladim." },
        { id: "ppc-e4-q6", kind: "type", prompt: "Javohir's clothes are covered in mud. He ___ (play) football.", accepted: ["has been playing", "'s been playing"], hint: ["Mud = evidence.", "Loy = belgisi."], why: ["**has been playing**.", "**has been playing**."], tr: "Javohirning kiyimlari loy boʻlib ketgan. U futbol oʻynagan." },
      ],
    },
    {
      id: "ppc-e5",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one. For 'right or wrong', choose.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing. 'Toʻgʻri yoki xato' savollarida tanlang."],
      questions: [
        { id: "ppc-e5-q1", kind: "mistake", prompt: "She has been work here since May.", badIndex: 3, accepted: ["working"], hint: ["been + -ing.", "been + -ing."], why: ["*has been **working***.", "*has been working*."], tr: "U maydan beri shu yerda ishlayapti." },
        { id: "ppc-e5-q2", kind: "mistake", prompt: "I have been waiting since two hours.", badIndex: 4, accepted: ["for"], hint: ["A period.", "Davr."], why: ["***for** two hours*.", "*for two hours*."], tr: "Ikki soatdan beri kutyapman." },
        { id: "ppc-e5-q3", kind: "mistake", prompt: "They has been playing tennis all afternoon.", badIndex: 1, accepted: ["have"], hint: ["*they* → have or has?", "*they* → have mi yoki has mi?"], why: ["*They **have** been playing*.", "*They have been playing*."], tr: "Ular butun tushdan keyin tennis oʻynashdi." },
        { id: "ppc-e5-q4", kind: "mistake", prompt: "Have you been wait long?", badIndex: 3, accepted: ["waiting"], hint: ["been + -ing.", "been + -ing."], why: ["*Have you been **waiting** long?*", "*Have you been waiting long?*"], tr: "Koʻpdan beri kutyapsanmi?" },
        { id: "ppc-e5-q5", kind: "rightwrong", prompt: "How long have you been learning English?", accepted: ["right"], hint: ["How long + have + been + -ing.", "How long + have + been + -ing."], why: ["Correct.", "Toʻgʻri."], tr: "Qancha vaqtdan beri ingliz tilini oʻrganyapsan?" },
        { id: "ppc-e5-q6", kind: "rightwrong", prompt: "I live in this city for five years.", accepted: ["wrong"], hint: ["*for five years* up to now.", "Hozirgacha *for five years*."], why: ["*I**'ve lived** / **'ve been living** in this city for five years.*", "*I've lived / I've been living in this city for five years.*"], tr: "Besh yildan beri shu shaharda yashayman." },
      ],
    },
    {
      id: "ppc-e6",
      title: ["Make questions", "Savol tuzing"],
      instr: ["Put the words in order.", "Soʻzlarni tartibga qoʻying."],
      questions: [
        { id: "ppc-e6-q1", kind: "order", prompt: "long / been / how / you / have / waiting", words: ["How", "long", "have", "you", "been", "waiting"], accepted: ["How long have you been waiting?"], hint: ["How long + have + you + been + -ing?", "How long + have + you + been + -ing?"], why: ["**How long have you been waiting?**", "**How long have you been waiting?**"], tr: "Qancha vaqtdan beri kutyapsan?" },
        { id: "ppc-e6-q2", kind: "order", prompt: "she / been / what / has / doing", words: ["What", "has", "she", "been", "doing"], accepted: ["What has she been doing?"], hint: ["What + has + she + been + -ing?", "What + has + she + been + -ing?"], why: ["**What has she been doing?**", "**What has she been doing?**"], tr: "U nima qilayotgan edi?" },
        { id: "ppc-e6-q3", kind: "order", prompt: "been / we / lately / haven't / exercising", words: ["We", "haven't", "been", "exercising", "lately"], accepted: ["We haven't been exercising lately."], hint: ["Negative + *lately* at the end.", "Inkor + oxirida *lately*."], why: ["**We haven't been exercising lately.**", "**We haven't been exercising lately.**"], tr: "Soʻnggi paytda mashq qilmayapmiz." },
        { id: "ppc-e6-q4", kind: "order", prompt: "it / raining / has / since / been / morning", words: ["It", "has", "been", "raining", "since", "morning"], accepted: ["It has been raining since morning."], hint: ["It + has been + -ing + since.", "It + has been + -ing + since."], why: ["**It has been raining since morning.**", "**It has been raining since morning.**"], tr: "Ertalabdan beri yomgʻir yogʻyapti." },
      ],
    },
    {
      id: "ppc-e7",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English.", "Gapni ingliz tilida yozing."],
      questions: [
        { id: "ppc-e7-q1", kind: "translate", prompt: "Men ikki soatdan beri uy vazifasini qilyapman.", accepted: ["I have been doing my homework for two hours.", "I've been doing my homework for two hours.", "I've been doing homework for two hours.", "I have been doing homework for two hours."], hint: ["have been + -ing + for.", "have been + -ing + for."], why: ["I**'ve been doing** my homework **for** two hours.", "I**'ve been doing** my homework **for** two hours."], tr: "I've been doing my homework for two hours." },
        { id: "ppc-e7-q2", kind: "translate", prompt: "Ertalabdan beri yomgʻir yogʻyapti.", accepted: ["It has been raining since the morning.", "It's been raining since the morning.", "It has been raining since morning.", "It's been raining since morning.", "It has been raining since this morning.", "It's been raining since this morning."], hint: ["since + the morning.", "since + the morning."], why: ["It**'s been raining since** the morning.", "It**'s been raining since** the morning."], tr: "It's been raining since this morning." },
        { id: "ppc-e7-q3", kind: "translate", prompt: "Qancha vaqtdan beri shu yerda ishlayapsiz?", accepted: ["How long have you been working here?", "How long have you worked here?"], hint: ["How long have you been + -ing?", "How long have you been + -ing?"], why: ["**How long have you been working** here?", "**How long have you been working** here?"], tr: "How long have you been working here?" },
        { id: "ppc-e7-q4", kind: "translate", prompt: "Men uni bolaligimdan beri taniyman.", accepted: ["I have known him since I was a child.", "I've known him since I was a child.", "I have known her since I was a child.", "I've known her since I was a child.", "I've known him since childhood.", "I've known her since childhood.", "I've known him since I was little.", "I've known her since I was little."], hint: ["*know* = state verb → have known.", "*know* = holat feʼli → have known."], why: ["I**'ve known** him since I was a child.", "I**'ve known** him since I was a child."], tr: "I've known him since I was a child." },
        { id: "ppc-e7-q5", kind: "translate", prompt: "Soʻnggi paytda u koʻp kitob oʻqiyapti.", accepted: ["She has been reading a lot of books lately.", "She's been reading a lot of books lately.", "He has been reading a lot of books lately.", "He's been reading a lot of books lately.", "She's been reading a lot lately.", "He's been reading a lot lately.", "Lately she has been reading a lot of books.", "Recently she's been reading a lot of books."], hint: ["*lately* + has been + -ing.", "*lately* + has been + -ing."], why: ["She**'s been reading** a lot of books **lately**.", "She**'s been reading** a lot of books **lately**."], tr: "She's been reading a lot of books lately." },
      ],
    },
  ],
};
