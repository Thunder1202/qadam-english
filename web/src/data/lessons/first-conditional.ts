import type { Lesson } from "../../lib/types";

/* B1 · Lesson 15 · Zero and first conditional (if + present).
   Written to the standard of the owner-approved Past Simple sample (plan/samples/b1-05-past-simple.md). */

export const lesson: Lesson = {
  id: "first-conditional",
  n: 15,
  title: ["Zero and first conditional", "Zero va first conditional (agar … boʻlsa)"],
  summary: [
    "Talk about things that are always true and real possibilities: *If you heat ice, it **melts**. If it **rains** tomorrow, we**'ll stay** at home.*",
    "Doim rost boʻlgan narsalar va real imkoniyatlar haqida gapirishni oʻrganasiz: *If you heat ice, it melts. If it rains tomorrow, we'll stay at home.*",
  ],

  glossary: {
    condition: "shart",
    result: "natija",
    "if clause": "agar qismi (shart qismi)",
    possible: "mumkin boʻlgan",
    "always true": "doim rost",
    unless: "agar … boʻlmasa",
    "as soon as": "… bilanoq",
    promise: "vaʼda",
    warning: "ogohlantirish",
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
            ["condition", "shart"],
            ["result", "natija"],
            ["possible", "mumkin boʻlgan"],
            ["always true", "doim rost"],
          ],
        },
        {
          t: "p",
          en: "A **conditional** sentence has two parts: the **condition** (*if…*) and the **result**. In Uzbek the condition is *…sa*: *Yomgʻir yogʻ**sa**, uyda qolamiz*. In English it's ***if** + a sentence*.",
          uz: "**Shart gap** ikki qismdan iborat: **shart** (*if…*) va **natija**. Oʻzbek tilida shart *…sa*: *Yomgʻir yogʻsa, uyda qolamiz*. Ingliz tilida bu *if + gap*.",
        },
        {
          t: "table",
          caption: ["Two conditionals in this lesson", "Bu darsdagi ikkita shart gap"],
          head: ["", "Meaning", "Example"],
          rows: [
            ["**Zero** conditional", "always true: facts, rules, science", "If you **heat** ice, it **melts**."],
            ["**First** conditional", "a real possibility in the future", "If it **rains** tomorrow, we**'ll stay** at home."],
          ],
        },
        {
          t: "example",
          en: "If you **mix** red and yellow, you **get** orange.",
          uz: "Qizil va sariqni aralashtirsangiz, toʻq sariq rang hosil boʻladi.",
          why: [
            "Always true (a fact) → zero conditional: present + present.",
            "Doim rost (fakt) → zero conditional: hozirgi + hozirgi.",
          ],
        },
        {
          t: "example",
          en: "If you **study** hard, you**'ll pass** the exam.",
          uz: "Qattiq oʻqisang, imtihondan oʻtasan.",
          why: [
            "A real possibility in the future → first conditional: present + will.",
            "Kelajakdagi real imkoniyat → first conditional: hozirgi + will.",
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
          title: ["The formulas", "Formulalar"],
          rows: [
            { form: "+", formula: "Zero: **If** + Present Simple, Present Simple", example: "If you **press** this button, the light **goes** on.", uz: "If + Present Simple, Present Simple" },
            { form: "+", formula: "First: **If** + Present Simple, **will** + verb", example: "If you **press** this button, the light **will go** on.", uz: "If + Present Simple, will + feʼl" },
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**The golden rule: no will after if.** Even when you talk about the future, the *if* part uses the **Present Simple**: *If it **rains** tomorrow…*, never ~~If it will rain tomorrow~~.",
          uz: "**Oltin qoida: if dan keyin will yoʻq.** Kelajak haqida gapirsangiz ham, *if* qismida **Present Simple** ishlatiladi: *If it rains tomorrow…*, hech qachon ~~If it will rain tomorrow~~ emas.",
        },
        {
          t: "p",
          en: "**The order can change.** *If it rains, we'll stay home.* = *We'll stay home if it rains.* When *if* comes **first**, put a **comma** after the first part. When *if* is in the middle, no comma.",
          uz: "**Tartib oʻzgarishi mumkin.** *If it rains, we'll stay home.* = *We'll stay home if it rains.* *if* **boshida** kelsa, birinchi qismdan keyin **vergul** qoʻying. *if* oʻrtada boʻlsa, vergul yoʻq.",
        },
        {
          t: "p",
          en: "**Other words in the result part:** instead of *will*, you can use *can, may, might, should* or an order: *If you're tired, **go** to bed. If you finish early, you **can** leave.*",
          uz: "**Natija qismidagi boshqa soʻzlar:** *will* oʻrniga *can, may, might, should* yoki buyruq ishlatish mumkin: *If you're tired, go to bed. If you finish early, you can leave.*",
        },
      ],
    },

    /* ───────────── 3. Forms ───────────── */
    {
      id: "forms",
      title: ["Positive, negative, question", "Darak, inkor, soʻroq"],
      blocks: [
        {
          t: "table",
          head: ["", "Example"],
          rows: [
            ["➕ ➕", "If you **come**, I**'ll be** happy."],
            ["➖ in the if part", "If you **don't come**, I**'ll be** sad."],
            ["➖ in the result", "If it rains, we **won't go** to the park."],
            ["❓", "What **will** you **do** if you **fail** the test?"],
          ],
        },
        {
          t: "example",
          en: "If you **don't hurry**, you**'ll miss** the bus.",
          uz: "Shoshilmasang, avtobusga ulgurmay qolasan.",
          why: [
            "Negative condition: *don't* + verb. Result: *will* + verb.",
            "Inkor shart: *don't* + feʼl. Natija: *will* + feʼl.",
          ],
        },
        {
          t: "example",
          en: "What **will** you **do** if it **snows**?",
          uz: "Qor yogʻsa, nima qilasan?",
          why: [
            "The question is in the result part (*will you do*); the *if* part stays Present Simple.",
            "Savol natija qismida (*will you do*); *if* qismi Present Simple boʻlib qoladi.",
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "**he / she / it in the if part needs -s:** *If she **calls**, tell her I'm out.* (not ~~If she call~~).",
          uz: "**if qismida he / she / it ga -s kerak:** *If she calls, tell her I'm out.* (~~If she call~~ emas).",
        },
      ],
    },

    /* ───────────── 4. unless, when, as soon as ───────────── */
    {
      id: "more",
      title: ["unless, when, as soon as", "unless, when, as soon as"],
      blocks: [
        {
          t: "words",
          items: [
            ["unless", "agar … boʻlmasa"],
            ["as soon as", "… bilanoq"],
            ["before / after / until", "… dan oldin / keyin / … gacha"],
          ],
        },
        {
          t: "p",
          en: "**unless = if not.** *You'll be late **unless** you hurry* = *You'll be late **if** you **don't** hurry.* After *unless*, the verb is **positive**: ~~unless you don't hurry~~.",
          uz: "**unless = if not.** *You'll be late unless you hurry* = *You'll be late if you don't hurry.* *unless* dan keyin feʼl **darak** shaklda: ~~unless you don't hurry~~.",
        },
        {
          t: "table",
          head: ["Word", "Meaning", "Example"],
          rows: [
            ["**if**", "maybe it happens", "**If** I see Ali, I'll tell him."],
            ["**when**", "I'm sure it will happen", "**When** I see Ali (tomorrow), I'll tell him."],
            ["**as soon as**", "immediately after", "I'll call you **as soon as** I **arrive**."],
            ["**until / before / after**", "time words", "Wait here **until** I **come** back."],
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**The same rule for when, as soon as, before, after, until:** no *will* after them. *I'll call you when I **get** home*, not ~~when I will get home~~.",
          uz: "**when, as soon as, before, after, until uchun ham shu qoida:** ulardan keyin *will* yoʻq. *I'll call you when I get home*, ~~when I will get home~~ emas.",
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
          en: "**Zero or first?** Ask: *is it always true, or is it about one situation in the future?* *If you **don't water** plants, they **die**.* (always) / *If you **don't water** this plant, it**'ll die**.* (this plant, in the future)",
          uz: "**Zero mi yoki first mi?** Soʻrang: *bu doim rostmi, yoki kelajakdagi bitta vaziyat haqidami?* *If you don't water plants, they die.* (doim) / *If you don't water this plant, it'll die.* (shu oʻsimlik, kelajakda)",
        },
        {
          t: "p",
          en: "**Instructions:** zero conditional + an order: *If the alarm **rings**, **leave** the building.*",
          uz: "**Koʻrsatmalar:** zero conditional + buyruq: *If the alarm rings, leave the building.*",
        },
        {
          t: "p",
          en: "**will in the if part is possible only for polite requests:** *If you**'ll wait** a moment, I'll get the manager.* (= *please wait*). This is rare; at B1, keep the golden rule.",
          uz: "**if qismida will faqat xushmuomala iltimoslarda mumkin:** *If you'll wait a moment, I'll get the manager.* (= *iltimos, kuting*). Bu kam uchraydi; B1 da oltin qoidaga amal qiling.",
        },
        {
          t: "note",
          tone: "warn",
          en: "**if vs when:** *If I go to London…* (maybe). *When I go to London…* (I know I will go). In Uzbek both can be *…sa / …ganda*, so think about how sure you are.",
          uz: "**if va when:** *If I go to London…* (balki). *When I go to London…* (borishimni bilaman). Oʻzbekchada ikkalasi ham *…sa / …ganda* boʻlishi mumkin, shuning uchun qanchalik ishonchingiz komil ekanini oʻylang.",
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
            "**Facts and science (zero):** *If you boil water, it turns into steam.*",
            "**Plans that depend on something (first):** *If I have time, I'll visit you.*",
            "**Warnings:** *If you touch that, you'll burn yourself.*",
            "**Promises and threats:** *If you help me, I'll buy you an ice cream.*",
          ],
          uz: [
            "**Faktlar va fan (zero):** *If you boil water, it turns into steam.*",
            "**Biror narsaga bogʻliq rejalar (first):** *If I have time, I'll visit you.*",
            "**Ogohlantirishlar:** *If you touch that, you'll burn yourself.*",
            "**Vaʼdalar va tahdidlar:** *If you help me, I'll buy you an ice cream.*",
          ],
        },
        {
          t: "example",
          en: "If you **tell** anyone, I**'ll never speak** to you again!",
          uz: "Agar birortaga aytsang, sen bilan boshqa hech qachon gaplashmayman!",
          why: [
            "A threat → first conditional.",
            "Tahdid → first conditional.",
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
            ["**always, usually, in general**, science, rules", "zero: present + present"],
            ["**tomorrow, tonight, next week, this time**", "first: present + will"],
            ["**if, unless, when, as soon as, until**", "Present Simple after these words"],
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
            ["Ertaga yomgʻir **yogʻsa**…", "If it **rains** tomorrow…", "*ertaga* but Present Simple: no ~~will rain~~."],
            ["…uyda **qolamiz**.", "…we**'ll stay** at home.", "*qolamiz* (future) = will stay."],
            ["Shoshil**masang**…", "If you **don't hurry**…", "*…masang* = if you don't / unless you."],
            ["Kelishim **bilan** qoʻngʻiroq qilaman.", "I'll call you **as soon as** I **arrive**.", "*…ish bilan* = as soon as."],
          ],
        },
        {
          t: "p",
          en: "**Why the mistake happens:** in Uzbek, *ertaga yomgʻir yogʻadi* and *ertaga yomgʻir yogʻsa* both feel like future. Students then write ~~If it will rain~~. Remember: the word **if** already shows the future idea; the verb after it stays present.",
          uz: "**Xato nega boʻladi:** oʻzbekchada *ertaga yomgʻir yogʻadi* ham, *ertaga yomgʻir yogʻsa* ham kelajakdek tuyuladi. Oʻquvchilar shunda ~~If it will rain~~ deb yozishadi. Eslang: **if** soʻzining oʻzi kelajak gʻoyasini koʻrsatadi; undan keyingi feʼl hozirgi zamonda qoladi.",
        },
      ],
    },

    /* ───────────── 9. Common mistakes ───────────── */
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Keng tarqalgan xatolar va ular nega xato"],
      blocks: [
        { t: "mistake", wrong: "If it will rain, we will stay at home.", right: "If it **rains**, we will stay at home.", why: ["No *will* after *if*.", "*if* dan keyin *will* yoʻq."] },
        { t: "mistake", wrong: "I'll call you when I will arrive.", right: "I'll call you when I **arrive**.", why: ["No *will* after *when*.", "*when* dan keyin *will* yoʻq."] },
        { t: "mistake", wrong: "If she study, she will pass.", right: "If she **studies**, she will pass.", why: ["*she* → -s.", "*she* → -s."] },
        { t: "mistake", wrong: "Unless you don't hurry, you'll be late.", right: "Unless you **hurry**, you'll be late.", why: ["*unless* = *if not*; no second negative.", "*unless* = *if not*; ikkinchi inkor yoʻq."] },
        { t: "mistake", wrong: "If you heat ice, it will melts.", right: "If you heat ice, it **melts** / it **will melt**.", why: ["*will* + base verb (no -s).", "*will* + asosiy feʼl (-s yoʻq)."] },
      ],
    },

    /* ───────────── 10. Summary ───────────── */
    {
      id: "summary",
      title: ["Summary: cheat sheet", "Xulosa: qisqa eslatma"],
      blocks: [
        {
          t: "table",
          head: ["", "If part", "Result part", "Example"],
          rows: [
            ["Zero (always)", "Present Simple", "Present Simple", "If you heat ice, it melts."],
            ["First (future, possible)", "Present Simple", "will + verb", "If it rains, we'll stay home."],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "Zero = always true. First = a real future possibility.",
            "No will after if, when, unless, as soon as, until.",
            "If first → comma. If in the middle → no comma.",
            "unless = if not. After unless, a positive verb.",
            "he / she / it in the if part: -s.",
          ],
          uz: [
            "Zero = doim rost. First = kelajakdagi real imkoniyat.",
            "if, when, unless, as soon as, until dan keyin will yoʻq.",
            "if boshida → vergul. if oʻrtada → vergul yoʻq.",
            "unless = if not. unless dan keyin darak feʼl.",
            "if qismida he / she / it: -s.",
          ],
        },
      ],
    },
  ],

  exercises: [
    {
      id: "fc-e1",
      title: ["Zero conditional: facts", "Zero conditional: faktlar"],
      instr: ["Type the verb in the Present Simple.", "Feʼlni Present Simple da yozing."],
      questions: [
        { id: "fc-e1-q1", kind: "type", prompt: "If you heat water to 100 degrees, it ___ (boil).", accepted: ["boils"], hint: ["A fact. *it* → -s.", "Fakt. *it* → -s."], why: ["Zero: **boils**.", "Zero: **boils**."], tr: "Suvni 100 darajagacha qizdirsangiz, u qaynaydi." },
        { id: "fc-e1-q2", kind: "type", prompt: "If you ___ (not eat), you get hungry.", accepted: ["don't eat", "do not eat"], hint: ["Negative Present Simple.", "Inkor Present Simple."], why: ["**don't eat**.", "**don't eat**."], tr: "Ovqat yemasangiz, qorningiz ochadi." },
        { id: "fc-e1-q3", kind: "type", prompt: "Plants die if they ___ (not get) water.", accepted: ["don't get", "do not get"], hint: ["*they* + don't.", "*they* + don't."], why: ["**don't get**.", "**don't get**."], tr: "Oʻsimliklar suv olmasa, quriydi." },
        { id: "fc-e1-q4", kind: "type", prompt: "If my dad drinks coffee at night, he ___ (not sleep) well.", accepted: ["doesn't sleep", "does not sleep"], hint: ["*he* + doesn't.", "*he* + doesn't."], why: ["**doesn't sleep**: a general truth about Dad.", "**doesn't sleep**: dadam haqida umumiy haqiqat."], tr: "Dadam kechasi qahva ichsa, yaxshi uxlay olmaydi." },
        { id: "fc-e1-q5", kind: "type", prompt: "If you press this button, the machine ___ (stop).", accepted: ["stops"], hint: ["A rule about a machine.", "Mashina haqida qoida."], why: ["Zero: **stops**.", "Zero: **stops**."], tr: "Bu tugmani bossangiz, mashina toʻxtaydi." },
        { id: "fc-e1-q6", kind: "type", prompt: "If people ___ (not drink) water for a few days, they get very ill.", accepted: ["don't drink", "do not drink"], hint: ["*people* = they.", "*people* = they."], why: ["**don't drink**: a general truth.", "**don't drink**: umumiy haqiqat."], tr: "Odamlar bir necha kun suv ichmasa, qattiq kasal boʻladi." },
      ],
    },
    {
      id: "fc-e2",
      title: ["First conditional", "First conditional"],
      instr: ["Type the right form of the verb.", "Feʼlning toʻgʻri shaklini yozing."],
      questions: [
        { id: "fc-e2-q1", kind: "type", prompt: "If it ___ (rain) tomorrow, we'll stay at home.", accepted: ["rains"], hint: ["No *will* after *if*.", "*if* dan keyin *will* yoʻq."], why: ["**rains** (Present Simple), even about tomorrow.", "Ertaga haqida boʻlsa ham **rains** (Present Simple)."], tr: "Ertaga yomgʻir yogʻsa, uyda qolamiz." },
        { id: "fc-e2-q2", kind: "type", prompt: "If you study hard, you ___ (pass) the exam.", accepted: ["will pass", "'ll pass"], hint: ["Result part: will + verb.", "Natija qismi: will + feʼl."], why: ["**will pass**.", "**will pass**."], tr: "Qattiq oʻqisang, imtihondan oʻtasan." },
        { id: "fc-e2-q3", kind: "type", prompt: "If she ___ (call), tell her I'm busy.", accepted: ["calls"], hint: ["*she* → -s.", "*she* → -s."], why: ["**calls**.", "**calls**."], tr: "U qoʻngʻiroq qilsa, band ekanimni ayt." },
        { id: "fc-e2-q4", kind: "type", prompt: "We ___ (not go) to the park if the weather is bad.", accepted: ["won't go", "will not go"], hint: ["Negative of *will*.", "*will* ning inkori."], why: ["**won't go**.", "**won't go**."], tr: "Havo yomon boʻlsa, bogʻga bormaymiz." },
        { id: "fc-e2-q5", kind: "type", prompt: "If you ___ (not hurry), you'll miss the bus.", accepted: ["don't hurry", "do not hurry"], hint: ["Negative in the *if* part.", "*if* qismida inkor."], why: ["**don't hurry**.", "**don't hurry**."], tr: "Shoshilmasang, avtobusga ulgurmaysan." },
        { id: "fc-e2-q6", kind: "type", prompt: "What ___ you do if you lose your phone?", accepted: ["will"], hint: ["A question about the future result.", "Kelajakdagi natija haqida savol."], why: ["What **will** you do…?", "What **will** you do…?"], tr: "Telefoningni yoʻqotsang, nima qilasan?" },
        { id: "fc-e2-q7", kind: "type", prompt: "If Ali ___ (come) to the party, I'll be very happy.", accepted: ["comes"], hint: ["*Ali* = he → -s.", "*Ali* = he → -s."], why: ["**comes**.", "**comes**."], tr: "Ali bazmga kelsa, juda xursand boʻlaman." },
      ],
    },
    {
      id: "fc-e3",
      title: ["Zero or first?", "Zero mi yoki first mi?"],
      instr: ["Choose the best answer.", "Eng toʻgʻri javobni tanlang."],
      questions: [
        { id: "fc-e3-q1", kind: "choose", prompt: "If you mix blue and yellow, you ___ green.", options: ["get", "will got", "got"], accepted: ["get", "will get"], hint: ["A fact about colours.", "Ranglar haqida fakt."], why: ["Always true → **get**.", "Doim rost → **get**."], tr: "Koʻk va sariqni aralashtirsangiz, yashil hosil boʻladi." },
        { id: "fc-e3-q2", kind: "choose", prompt: "If I see Malika tomorrow, I ___ her the news.", options: ["'ll tell", "tell", "told"], accepted: ["'ll tell", "will tell"], hint: ["One situation, tomorrow.", "Bitta vaziyat, ertaga."], why: ["Future possibility → **'ll tell**.", "Kelajakdagi imkoniyat → **'ll tell**."], tr: "Ertaga Malikani koʻrsam, unga yangilikni aytaman." },
        { id: "fc-e3-q3", kind: "choose", prompt: "If it ___ this weekend, we'll go to the mountains.", options: ["doesn't rain", "won't rain", "didn't rain"], accepted: ["doesn't rain"], hint: ["The *if* part.", "*if* qismi."], why: ["No *will* after *if* → **doesn't rain**.", "*if* dan keyin *will* yoʻq → **doesn't rain**."], tr: "Bu dam olish kunlari yomgʻir yogʻmasa, togʻga boramiz." },
        { id: "fc-e3-q4", kind: "choose", prompt: "Ice ___ if you leave it in the sun.", options: ["melts", "melted", "is melting"], accepted: ["melts", "will melt"], hint: ["Science fact.", "Ilmiy fakt."], why: ["Zero → **melts**.", "Zero → **melts**."], tr: "Muzni quyoshda qoldirsangiz, u eriydi." },
        { id: "fc-e3-q5", kind: "rightwrong", prompt: "If it will be sunny, we will have a picnic.", accepted: ["wrong"], hint: ["Look at the *if* part.", "*if* qismiga qarang."], why: ["*If it **is** sunny, we will have a picnic.*", "*If it is sunny, we will have a picnic.*"], tr: "Havo quyoshli boʻlsa, piknik qilamiz." },
        { id: "fc-e3-q6", kind: "rightwrong", prompt: "We'll miss the train if we don't leave now.", accepted: ["right"], hint: ["*if* in the middle: no comma.", "*if* oʻrtada: vergul yoʻq."], why: ["Correct: will + if + Present Simple.", "Toʻgʻri: will + if + Present Simple."], tr: "Hozir chiqmasak, poyezdga ulgurmaymiz." },
      ],
    },
    {
      id: "fc-e4",
      title: ["unless, when, as soon as", "unless, when, as soon as"],
      instr: ["Choose the right answer.", "Toʻgʻri javobni tanlang."],
      questions: [
        { id: "fc-e4-q1", kind: "choose", prompt: "You'll be late ___ you hurry.", options: ["unless", "if", "when"], accepted: ["unless"], hint: ["= if you don't hurry.", "= if you don't hurry."], why: ["**unless** = if not.", "**unless** = if not."], tr: "Shoshilmasang, kechikasan." },
        { id: "fc-e4-q2", kind: "choose", prompt: "I'll call you as soon as I ___ home.", options: ["get", "will get", "got"], accepted: ["get"], hint: ["No *will* after *as soon as*.", "*as soon as* dan keyin *will* yoʻq."], why: ["**get**.", "**get**."], tr: "Uyga yetib borishim bilan senga qoʻngʻiroq qilaman." },
        { id: "fc-e4-q3", kind: "choose", prompt: "___ I finish school, I'll go to university. (I'm sure I'll finish.)", options: ["When", "If", "Unless"], accepted: ["When"], hint: ["You are sure.", "Ishonchingiz komil."], why: ["Sure → **When**.", "Ishonch → **When**."], tr: "Maktabni bitirgach, universitetga boraman." },
        { id: "fc-e4-q4", kind: "choose", prompt: "Wait here until I ___ back.", options: ["come", "will come", "came"], accepted: ["come"], hint: ["*until* = time word.", "*until* = vaqt soʻzi."], why: ["After *until* → Present Simple: **come**.", "*until* dan keyin → Present Simple: **come**."], tr: "Men qaytib kelgunimcha shu yerda kut." },
        { id: "fc-e4-q5", kind: "choose", prompt: "I won't go ___ you come with me.", options: ["unless", "if", "as soon as"], accepted: ["unless"], hint: ["= if you don't come with me.", "= if you don't come with me."], why: ["**unless** you come.", "**unless** you come."], tr: "Sen men bilan bormasang, men ham bormayman." },
        { id: "fc-e4-q6", kind: "type", prompt: "I'll text you when the film ___ (start).", accepted: ["starts"], hint: ["After *when*: Present Simple.", "*when* dan keyin: Present Simple."], why: ["**starts**.", "**starts**."], tr: "Film boshlanganda senga yozaman." },
      ],
    },
    {
      id: "fc-e5",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing."],
      questions: [
        { id: "fc-e5-q1", kind: "mistake", prompt: "I'll call you when I arrived.", badIndex: 5, accepted: ["arrive", "get"], hint: ["After *when* about the future: Present Simple.", "Kelajak haqida *when* dan keyin: Present Simple."], why: ["*when I **arrive***.", "*when I arrive*."], tr: "Yetib kelganimda senga qoʻngʻiroq qilaman." },
        { id: "fc-e5-q2", kind: "mistake", prompt: "If he miss the bus, he'll walk.", badIndex: 2, accepted: ["misses"], hint: ["*he* → -s.", "*he* → -s."], why: ["*If he **misses**…*", "*If he misses…*"], tr: "Avtobusga ulgurmasa, piyoda boradi." },
        { id: "fc-e5-q3", kind: "mistake", prompt: "I'll tell you as soon as I knew.", badIndex: 7, accepted: ["know"], hint: ["After *as soon as*: Present Simple.", "*as soon as* dan keyin: Present Simple."], why: ["*as soon as I **know***.", "*as soon as I know*."], tr: "Bilishim bilan senga aytaman." },
        { id: "fc-e5-q4", kind: "mistake", prompt: "If you heat ice, it melt.", badIndex: 5, accepted: ["melts"], hint: ["*it* → -s.", "*it* → -s."], why: ["*it **melts***.", "*it melts*."], tr: "Muzni qizdirsangiz, eriydi." },
        { id: "fc-e5-q5", kind: "mistake", prompt: "If it rains, we will stays at home.", badIndex: 5, accepted: ["stay"], hint: ["*will* + base verb.", "*will* + asosiy feʼl."], why: ["*will **stay***.", "*will stay*."], tr: "Yomgʻir yogʻsa, uyda qolamiz." },
        { id: "fc-e5-q6", kind: "rightwrong", prompt: "Unless you don't study, you won't pass.", accepted: ["wrong"], hint: ["*unless* already means *if not*.", "*unless* ning oʻzi *if not* degani."], why: ["*Unless you **study**, you won't pass.*", "*Unless you study, you won't pass.*"], tr: "Oʻqimasang, imtihondan oʻtmaysan." },
      ],
    },
    {
      id: "fc-e6",
      title: ["Make sentences", "Gap tuzing"],
      instr: ["Put the words in order.", "Soʻzlarni tartibga qoʻying."],
      questions: [
        { id: "fc-e6-q1", kind: "order", prompt: "if / I'll / you / help / me / you / help", words: ["If", "you", "help", "me", "I'll", "help", "you"], accepted: ["If you help me, I'll help you."], hint: ["If + present, will + verb.", "If + hozirgi, will + feʼl."], why: ["**If you help me, I'll help you.**", "**If you help me, I'll help you.**"], tr: "Sen menga yordam bersang, men senga yordam beraman." },
        { id: "fc-e6-q2", kind: "order", prompt: "be / you / unless / you'll / tired / sleep", words: ["You'll", "be", "tired", "unless", "you", "sleep"], accepted: ["You'll be tired unless you sleep."], hint: ["Result first, then *unless*.", "Avval natija, keyin *unless*."], why: ["**You'll be tired unless you sleep.**", "**You'll be tired unless you sleep.**"], tr: "Uxlamasang, charchaysan." },
        { id: "fc-e6-q3", kind: "order", prompt: "do / what / you / will / fail / if / you", words: ["What", "will", "you", "do", "if", "you", "fail"], accepted: ["What will you do if you fail?"], hint: ["Question + if + present.", "Savol + if + hozirgi."], why: ["**What will you do if you fail?**", "**What will you do if you fail?**"], tr: "Agar yiqilsang (muvaffaqiyatsiz boʻlsang), nima qilasan?" },
        { id: "fc-e6-q4", kind: "order", prompt: "the / rings / if / leave / alarm / building / the", words: ["If", "the", "alarm", "rings", "leave", "the", "building"], accepted: ["If the alarm rings, leave the building."], hint: ["If + present, then an order.", "If + hozirgi, keyin buyruq."], why: ["**If the alarm rings, leave the building.**", "**If the alarm rings, leave the building.**"], tr: "Signal chalinsa, binodan chiqing." },
        { id: "fc-e6-q5", kind: "order", prompt: "I / when / I'll / you / see / tell / you", words: ["I'll", "tell", "you", "when", "I", "see", "you"], accepted: ["I'll tell you when I see you."], hint: ["will + when + present.", "will + when + hozirgi."], why: ["**I'll tell you when I see you.**", "**I'll tell you when I see you.**"], tr: "Seni koʻrganimda aytaman." },
      ],
    },
    {
      id: "fc-e7",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English.", "Gapni ingliz tilida yozing."],
      questions: [
        { id: "fc-e7-q1", kind: "translate", prompt: "Ertaga havo yaxshi boʻlsa, futbol oʻynaymiz.", accepted: ["If the weather is good tomorrow, we will play football.", "If the weather is good tomorrow, we'll play football.", "If the weather is nice tomorrow, we'll play football.", "If the weather is nice tomorrow, we will play football.", "We'll play football if the weather is good tomorrow.", "We will play football if the weather is good tomorrow."], hint: ["If + Present Simple, will + verb.", "If + Present Simple, will + feʼl."], why: ["**If the weather is good** tomorrow, **we'll play** football.", "**If the weather is good** tomorrow, **we'll play** football."], tr: "If the weather is good tomorrow, we'll play football." },
        { id: "fc-e7-q2", kind: "translate", prompt: "Uyga kelishim bilan senga qoʻngʻiroq qilaman.", accepted: ["I'll call you as soon as I get home.", "I will call you as soon as I get home.", "I'll call you as soon as I come home.", "I will call you as soon as I come home.", "As soon as I get home, I'll call you."], hint: ["*…ish bilan* = as soon as + Present Simple.", "*…ish bilan* = as soon as + Present Simple."], why: ["I'll call you **as soon as I get** home.", "I'll call you **as soon as I get** home."], tr: "I'll call you as soon as I get home." },
        { id: "fc-e7-q3", kind: "translate", prompt: "Shoshilmasang, kechikasan.", accepted: ["If you don't hurry, you'll be late.", "If you do not hurry, you will be late.", "If you don't hurry, you will be late.", "You'll be late unless you hurry.", "You will be late unless you hurry.", "Unless you hurry, you'll be late.", "You'll be late if you don't hurry."], hint: ["*…masang* = if you don't / unless.", "*…masang* = if you don't / unless."], why: ["**If you don't hurry**, you'll be late. / You'll be late **unless you hurry**.", "**If you don't hurry**, you'll be late."], tr: "If you don't hurry, you'll be late." },
        { id: "fc-e7-q4", kind: "translate", prompt: "Suvni qizdirsangiz, u qaynaydi.", accepted: ["If you heat water, it boils.", "If you heat water, it will boil.", "Water boils if you heat it.", "If you heat the water, it boils."], hint: ["A fact → zero conditional.", "Fakt → zero conditional."], why: ["If you **heat** water, it **boils**.", "If you **heat** water, it **boils**."], tr: "If you heat water, it boils." },
        { id: "fc-e7-q5", kind: "translate", prompt: "Agar u kelmasa, nima qilamiz?", accepted: ["What will we do if he doesn't come?", "What will we do if she doesn't come?", "What will we do if he does not come?", "What will we do if she does not come?", "If he doesn't come, what will we do?", "If she doesn't come, what will we do?"], hint: ["What will we do + if + doesn't.", "What will we do + if + doesn't."], why: ["**What will we do if he doesn't come?**", "**What will we do if he doesn't come?**"], tr: "What will we do if he doesn't come?" },
      ],
    },
  ],
};
