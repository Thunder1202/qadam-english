import type { Lesson } from "../../lib/types";

/* B1 · Lesson 18 · Reported speech (statements, questions, requests).
   Written to the standard of the owner-approved Past Simple sample (plan/samples/b1-05-past-simple.md). */

export const lesson: Lesson = {
  id: "reported-speech",
  n: 18,
  title: ["Reported speech", "Reported speech (oʻzlashtirma gap)"],
  summary: [
    "Tell someone what another person said: *“I'm tired.” → She **said** (that) she **was** tired. “Where do you live?” → He **asked** me where I **lived**.*",
    "Boshqa odam nima deganini aytib berishni oʻrganasiz: *“I'm tired.” → She said (that) she was tired. “Where do you live?” → He asked me where I lived.*",
  ],

  glossary: {
    "direct speech": "koʻchirma gap",
    "reported speech": "oʻzlashtirma gap",
    report: "yetkazmoq, aytib bermoq",
    "backshift": "zamonni bir pogʻona orqaga surish",
    say: "demoq",
    tell: "aytmoq (kimgadir)",
    ask: "soʻramoq",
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
            ["direct speech", "koʻchirma gap"],
            ["reported speech", "oʻzlashtirma gap"],
            ["report", "yetkazmoq, aytib bermoq"],
          ],
        },
        {
          t: "p",
          en: "**Direct speech** gives the exact words in quotes: *Ali said, “I'm hungry.”* **Reported speech** tells the idea without quotes: *Ali said **he was** hungry.* In Uzbek: *Ali “Qornim och” dedi* → *Ali qorni ochligini aytdi*.",
          uz: "**Koʻchirma gap** aniq soʻzlarni qoʻshtirnoq ichida beradi: *Ali said, “I'm hungry.”* **Oʻzlashtirma gap** gʻoyani qoʻshtirnoqsiz aytadi: *Ali said he was hungry.* Oʻzbekchada: *Ali “Qornim och” dedi* → *Ali qorni ochligini aytdi*.",
        },
        {
          t: "p",
          en: "Three things usually change: the **person** (*I → he*), the **tense** (*am → was*), and sometimes **time and place words** (*today → that day*).",
          uz: "Odatda uchta narsa oʻzgaradi: **shaxs** (*I → he*), **zamon** (*am → was*) va baʼzan **vaqt va joy soʻzlari** (*today → that day*).",
        },
        {
          t: "example",
          en: "“I **live** in Bukhara.” → Malika said she **lived** in Bukhara.",
          uz: "“Men Buxoroda yashayman.” → Malika Buxoroda yashashini aytdi.",
          why: [
            "*I → she*, *live → lived* (one step back in time).",
            "*I → she*, *live → lived* (zamon bir pogʻona orqaga).",
          ],
        },
      ],
    },

    /* ───────────── 2. How it's built: backshift ───────────── */
    {
      id: "built",
      title: ["How it's built: one step back", "Qanday tuziladi: bir pogʻona orqaga"],
      blocks: [
        {
          t: "words",
          items: [["backshift", "zamonni bir pogʻona orqaga surish"]],
        },
        {
          t: "p",
          en: "When the reporting verb is in the past (*said, told, asked*), the verb in the reported part usually moves **one step back** into the past.",
          uz: "Yetkazuvchi feʼl oʻtgan zamonda boʻlsa (*said, told, asked*), yetkazilayotgan qismdagi feʼl odatda **bir pogʻona orqaga**, oʻtmishga suriladi.",
        },
        {
          t: "table",
          caption: ["The backshift table", "Orqaga surish jadvali"],
          head: ["Direct speech", "Reported speech", "Example"],
          rows: [
            ["Present Simple (*am, like*)", "Past Simple (*was, liked*)", "“I **like** tea.” → She said she **liked** tea."],
            ["Present Continuous (*am doing*)", "Past Continuous (*was doing*)", "“I'**m reading**.” → He said he **was reading**."],
            ["Past Simple (*went*)", "Past Perfect (*had gone*)", "“I **went** home.” → She said she **had gone** home."],
            ["Present Perfect (*have seen*)", "Past Perfect (*had seen*)", "“I'**ve seen** it.” → He said he **had seen** it."],
            ["**will**", "**would**", "“I'**ll call** you.” → She said she **would call** me."],
            ["**can**", "**could**", "“I **can** swim.” → He said he **could** swim."],
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "**Past Perfect = had + V3.** You'll study it more at B2. For now, just remember: *went → had gone, saw → had seen*.",
          uz: "**Past Perfect = had + V3.** Uni B2 da batafsilroq oʻrganasiz. Hozircha shuni eslang: *went → had gone, saw → had seen*.",
        },
      ],
    },

    /* ───────────── 3. say vs tell; pronouns ───────────── */
    {
      id: "forms",
      title: ["say or tell? Changing the person", "say mi yoki tell mi? Shaxsni oʻzgartirish"],
      blocks: [
        {
          t: "table",
          head: ["", "Rule", "Example"],
          rows: [
            ["**say**", "say (that) + sentence. **No person after say.**", "She **said** (that) she was busy."],
            ["**tell**", "tell **+ person** + (that) + sentence.", "She **told me** (that) she was busy."],
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**tell needs a person; say doesn't.** ~~She said me~~ ✗ → *She **told** me* ✓ or *She **said to** me* ✓. ~~She told that~~ ✗ → *She **said** that* ✓.",
          uz: "**tell ga odam kerak; say ga kerak emas.** ~~She said me~~ ✗ → *She told me* ✓ yoki *She said to me* ✓. ~~She told that~~ ✗ → *She said that* ✓.",
        },
        {
          t: "p",
          en: "**that** is optional: *He said (that) he was tired.* Both are correct.",
          uz: "**that** ixtiyoriy: *He said (that) he was tired.* Ikkalasi ham toʻgʻri.",
        },
        {
          t: "table",
          caption: ["Change the person to match who is speaking", "Shaxsni kim gapirayotganiga moslang"],
          head: ["Direct", "Reported (about Ali)"],
          rows: [
            ["“**I** love **my** cat.”", "Ali said **he** loved **his** cat."],
            ["“**We** are late.”", "They said **they** were late."],
            ["“**You** are right.” (to me)", "She said **I** was right."],
          ],
        },
      ],
    },

    /* ───────────── 4. Questions and requests ───────────── */
    {
      id: "more",
      title: ["Reported questions and requests", "Oʻzlashtirma savollar va iltimoslar"],
      blocks: [
        {
          t: "p",
          en: "**Reported questions are not questions any more.** Use the order of a normal sentence (subject + verb), no *do / does / did*, no question mark.",
          uz: "**Oʻzlashtirma savollar endi savol emas.** Oddiy gap tartibini ishlating (ega + feʼl), *do / does / did* yoʻq, soʻroq belgisi yoʻq.",
        },
        {
          t: "table",
          head: ["Type", "Direct", "Reported"],
          rows: [
            ["Wh-question", "“Where **do you live**?”", "He asked me where **I lived**."],
            ["Wh-question", "“What **is** your name?”", "She asked me what **my name was**."],
            ["Yes / No question", "“**Are you** hungry?”", "Mum asked me **if / whether I was** hungry."],
            ["Request / order", "“Please **close** the door.”", "She asked me **to close** the door."],
            ["Negative order", "“**Don't** be late.”", "He told us **not to be** late."],
          ],
        },
        {
          t: "example",
          en: "“**Do you like** football?” → He asked me **if I liked** football.",
          uz: "“Futbolni yoqtirasanmi?” → U mendan futbolni yoqtirish-yoqtirmasligimni soʻradi.",
          why: [
            "Yes / No question → **if / whether** + subject + verb. *do* disappears.",
            "Ha / Yoʻq savoli → **if / whether** + ega + feʼl. *do* yoʻqoladi.",
          ],
        },
        {
          t: "example",
          en: "“**Don't touch** it!” → The teacher told us **not to touch** it.",
          uz: "“Unga tegmanglar!” → Oʻqituvchi bizga unga tegmaslikni aytdi.",
          why: [
            "Orders: **tell + person + (not) to + verb**.",
            "Buyruqlar: **tell + odam + (not) to + feʼl**.",
          ],
        },
      ],
    },

    /* ───────────── 5. Exceptions ───────────── */
    {
      id: "exceptions",
      title: ["Tricky cases", "Qiyin holatlar"],
      blocks: [
        {
          t: "table",
          caption: ["Time and place words often change", "Vaqt va joy soʻzlari koʻpincha oʻzgaradi"],
          head: ["Direct", "Reported"],
          rows: [
            ["today / tonight", "that day / that night"],
            ["tomorrow", "the next day / the following day"],
            ["yesterday", "the day before / the previous day"],
            ["now", "then"],
            ["here / this", "there / that"],
          ],
        },
        {
          t: "p",
          en: "**No backshift is needed when:** the reporting verb is in the present (*She **says** she **is** tired*), or the fact is still true (*He said the Earth **goes** round the Sun* is fine).",
          uz: "**Orqaga surish shart emas, qachonki:** yetkazuvchi feʼl hozirgi zamonda boʻlsa (*She says she is tired*), yoki fakt hali ham rost boʻlsa (*He said the Earth goes round the Sun* toʻgʻri).",
        },
        {
          t: "p",
          en: "**could, would, should, might** don't change: “I **might** come.” → She said she **might** come.",
          uz: "**could, would, should, might** oʻzgarmaydi: “I might come.” → She said she might come.",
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
            "**Passing on messages:** *Mum said she would be home late.*",
            "**Telling stories:** *He asked me where I was going, and I told him I didn't know.*",
            "**News:** *The president said the economy was growing.*",
            "**Writing (B1 exams):** stories and reports often use reported speech.",
          ],
          uz: [
            "**Xabar yetkazish:** *Mum said she would be home late.*",
            "**Hikoya aytish:** *He asked me where I was going, and I told him I didn't know.*",
            "**Yangiliklar:** *The president said the economy was growing.*",
            "**Yozma ish (B1 imtihonlari):** hikoya va hisobotlarda koʻpincha oʻzlashtirma gap ishlatiladi.",
          ],
        },
        {
          t: "example",
          en: "Dad **told** me he **would** pick me up at five.",
          uz: "Dadam meni soat beshda olib ketishini aytdi.",
          why: [
            "“I'll pick you up at five.” → *will → would*, *you → me*.",
            "“I'll pick you up at five.” → *will → would*, *you → me*.",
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
            ["**said / told / asked / explained / promised**", "one step back in time"],
            ["**asked** + *where / what / when / why / how*", "question word + subject + verb"],
            ["**asked if / whether**", "a yes / no question"],
            ["**told / asked** + person + **to**", "an order or a request"],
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
            ["U charchaganini **aytdi**.", "She **said** she **was** tired.", "Uzbek keeps one form; English moves back: *is → was*."],
            ["U menga **aytdi**…", "She **told me**…", "*menga aytdi* = told me (not ~~said me~~)."],
            ["U qayerda yashashimni **soʻradi**.", "He asked me where **I lived**.", "Not ~~where did I live~~."],
            ["Ustoz bizga kechikmaslikni **aytdi**.", "The teacher told us **not to be** late.", "*…maslikni* = not to + verb."],
          ],
        },
        {
          t: "p",
          en: "**Why the tense trap happens:** in Uzbek, the verb inside the reported part doesn't change (*charchagan*, *yashashimni*), so students keep the present: ~~She said she is tired~~. In English, after *said*, move the verb back: *she **was** tired*.",
          uz: "**Zamon tuzogʻi nega boʻladi:** oʻzbek tilida yetkazilayotgan qismdagi feʼl oʻzgarmaydi (*charchagan*, *yashashimni*), shuning uchun oʻquvchilar hozirgi zamonni qoldirishadi: ~~She said she is tired~~. Ingliz tilida *said* dan keyin feʼlni orqaga suring: *she was tired*.",
        },
      ],
    },

    /* ───────────── 9. Common mistakes ───────────── */
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Keng tarqalgan xatolar va ular nega xato"],
      blocks: [
        { t: "mistake", wrong: "She said me that she was ill.", right: "She **told** me that she was ill.", why: ["*say* has no person after it; *tell* does.", "*say* dan keyin odam kelmaydi; *tell* dan keyin keladi."] },
        { t: "mistake", wrong: "He asked me where did I live.", right: "He asked me where **I lived**.", why: ["Reported questions: no *did*, normal word order.", "Oʻzlashtirma savol: *did* yoʻq, oddiy soʻz tartibi."] },
        { t: "mistake", wrong: "Ali said he will come tomorrow.", right: "Ali said he **would** come the next day.", why: ["*will → would* after *said*.", "*said* dan keyin *will → would*."] },
        { t: "mistake", wrong: "Mum asked me am I hungry.", right: "Mum asked me **if I was** hungry.", why: ["Yes / no question → *if / whether* + subject + verb.", "Ha / yoʻq savoli → *if / whether* + ega + feʼl."] },
        { t: "mistake", wrong: "The teacher told us don't run.", right: "The teacher told us **not to run**.", why: ["Negative orders → *not to* + verb.", "Inkor buyruqlar → *not to* + feʼl."] },
      ],
    },

    /* ───────────── 10. Summary ───────────── */
    {
      id: "summary",
      title: ["Summary: cheat sheet", "Xulosa: qisqa eslatma"],
      blocks: [
        {
          t: "table",
          head: ["Direct", "Reported"],
          rows: [
            ["“I **am** busy.”", "He said he **was** busy."],
            ["“I'**ll** help.”", "She said she **would** help."],
            ["“I **can** come.”", "He said he **could** come."],
            ["“Where **do you** live?”", "She asked me where **I lived**."],
            ["“**Are** you OK?”", "He asked me **if I was** OK."],
            ["“**Sit** down.” / “**Don't** shout.”", "She told me **to sit** down. / He told us **not to** shout."],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "After said / told / asked, move the verb one step back: am → was, will → would, can → could.",
            "Change the person: I → he / she, my → his / her.",
            "say (that)…; tell + person (that)…",
            "Reported questions: question word or if + subject + verb. No do / did.",
            "Orders: tell / ask + person + (not) to + verb.",
          ],
          uz: [
            "said / told / asked dan keyin feʼlni bir pogʻona orqaga suring: am → was, will → would, can → could.",
            "Shaxsni oʻzgartiring: I → he / she, my → his / her.",
            "say (that)…; tell + odam (that)…",
            "Oʻzlashtirma savollar: soʻroq soʻzi yoki if + ega + feʼl. do / did yoʻq.",
            "Buyruqlar: tell / ask + odam + (not) to + feʼl.",
          ],
        },
      ],
    },
  ],

  exercises: [
    {
      id: "rs-e1",
      title: ["One step back", "Bir pogʻona orqaga"],
      instr: ["Type the verb in reported speech.", "Feʼlni oʻzlashtirma gapda yozing."],
      questions: [
        { id: "rs-e1-q1", kind: "type", prompt: "“I am tired.” → She said she ___ tired.", accepted: ["was"], hint: ["am → ?", "am → ?"], why: ["**am → was**.", "**am → was**."], tr: "U charchaganini aytdi." },
        { id: "rs-e1-q2", kind: "type", prompt: "“I like pizza.” → He said he ___ pizza.", accepted: ["liked"], hint: ["Present Simple → Past Simple.", "Present Simple → Past Simple."], why: ["**like → liked**.", "**like → liked**."], tr: "U pitssani yoqtirishini aytdi." },
        { id: "rs-e1-q3", kind: "type", prompt: "“I will call you.” → She said she ___ call me.", accepted: ["would"], hint: ["will → ?", "will → ?"], why: ["**will → would**.", "**will → would**."], tr: "U menga qoʻngʻiroq qilishini aytdi." },
        { id: "rs-e1-q4", kind: "type", prompt: "“I can swim.” → Ali said he ___ swim.", accepted: ["could"], hint: ["can → ?", "can → ?"], why: ["**can → could**.", "**can → could**."], tr: "Ali suza olishini aytdi." },
        { id: "rs-e1-q5", kind: "type", prompt: "“We are watching TV.” → They said they ___ watching TV.", accepted: ["were"], hint: ["are → ?", "are → ?"], why: ["**are → were**.", "**are → were**."], tr: "Ular televizor koʻrayotganlarini aytishdi." },
        { id: "rs-e1-q6", kind: "type", prompt: "“I don't know.” → He said he ___ know.", accepted: ["didn't", "did not"], hint: ["don't → ?", "don't → ?"], why: ["**don't → didn't**.", "**don't → didn't**."], tr: "U bilmasligini aytdi." },
        { id: "rs-e1-q7", kind: "type", prompt: "“I saw the film.” → She said she ___ seen the film.", accepted: ["had"], hint: ["Past Simple → had + V3.", "Past Simple → had + V3."], why: ["**saw → had seen**.", "**saw → had seen**."], tr: "U filmni koʻrganini aytdi." },
      ],
    },
    {
      id: "rs-e2",
      title: ["say or tell?", "say mi yoki tell mi?"],
      instr: ["Choose said or told.", "said yoki told ni tanlang."],
      questions: [
        { id: "rs-e2-q1", kind: "choose", prompt: "She ___ me that she was busy.", options: ["told", "said"], accepted: ["told"], hint: ["A person (*me*) comes next.", "Keyin odam (*me*) keladi."], why: ["**told** + person.", "**told** + odam."], tr: "U menga band ekanini aytdi." },
        { id: "rs-e2-q2", kind: "choose", prompt: "He ___ that he was hungry.", options: ["said", "told"], accepted: ["said"], hint: ["No person after the verb.", "Feʼldan keyin odam yoʻq."], why: ["**said** (that).", "**said** (that)."], tr: "U qorni ochligini aytdi." },
        { id: "rs-e2-q3", kind: "choose", prompt: "The teacher ___ us to open our books.", options: ["told", "said"], accepted: ["told"], hint: ["An order + a person.", "Buyruq + odam."], why: ["**told** us to…", "**told** us to…"], tr: "Oʻqituvchi bizga kitoblarimizni ochishni aytdi." },
        { id: "rs-e2-q4", kind: "choose", prompt: "Malika ___ she would be late.", options: ["said", "told"], accepted: ["said"], hint: ["No person.", "Odam yoʻq."], why: ["**said**.", "**said**."], tr: "Malika kechikishini aytdi." },
        { id: "rs-e2-q5", kind: "choose", prompt: "Did you ___ Ali about the party?", options: ["tell", "say"], accepted: ["tell"], hint: ["+ a person (*Ali*).", "+ odam (*Ali*)."], why: ["**tell** Ali.", "**tell** Ali."], tr: "Aliga bazm haqida aytdingmi?" },
        { id: "rs-e2-q6", kind: "choose", prompt: "Grandpa ___ us a funny story about his school days.", options: ["told", "said"], accepted: ["told"], hint: ["tell a story / tell the truth / tell a joke.", "tell a story / tell the truth / tell a joke."], why: ["**tell** a story (fixed phrase).", "**tell** a story (qotib qolgan ibora)."], tr: "Bobom bizga maktab yillari haqida kulgili hikoya aytib berdi." },
      ],
    },
    {
      id: "rs-e3",
      title: ["Change the person", "Shaxsni oʻzgartiring"],
      instr: ["Type the missing words.", "Tushib qolgan soʻzlarni yozing."],
      questions: [
        { id: "rs-e3-q1", kind: "type", prompt: "Aziz: “I love my dog.” → Aziz said he loved ___ dog.", accepted: ["his"], hint: ["my → ? (about Aziz)", "my → ? (Aziz haqida)"], why: ["*my → **his***.", "*my → his*."], tr: "Aziz itini yaxshi koʻrishini aytdi." },
        { id: "rs-e3-q2", kind: "type", prompt: "Malika: “I am from Andijan.” → Malika said ___ was from Andijan.", accepted: ["she"], hint: ["I → ? (about Malika)", "I → ? (Malika haqida)"], why: ["*I → **she***.", "*I → she*."], tr: "Malika Andijondan ekanini aytdi." },
        { id: "rs-e3-q3", kind: "type", prompt: "The boys: “We are ready.” → The boys said ___ were ready.", accepted: ["they"], hint: ["we → ?", "we → ?"], why: ["*we → **they***.", "*we → they*."], tr: "Bolalar tayyor ekanliklarini aytishdi." },
        { id: "rs-e3-q4", kind: "type", prompt: "“I'll see you tomorrow.” → He said he would see me the ___ day.", accepted: ["next", "following"], hint: ["tomorrow → the … day.", "tomorrow → the … day."], why: ["*tomorrow → the **next** day*.", "*tomorrow → the next day*."], tr: "U meni ertasi kuni koʻrishini aytdi." },
        { id: "rs-e3-q5", kind: "type", prompt: "“I'm busy now.” → She said she was busy ___.", accepted: ["then", "at that time", "at that moment"], hint: ["now → ?", "now → ?"], why: ["*now → **then***.", "*now → then*."], tr: "U oʻsha paytda band ekanini aytdi." },
      ],
    },
    {
      id: "rs-e4",
      title: ["Reported questions", "Oʻzlashtirma savollar"],
      instr: ["Choose the right answer.", "Toʻgʻri javobni tanlang."],
      questions: [
        { id: "rs-e4-q1", kind: "choose", prompt: "“Where do you live?” → She asked me where ___.", options: ["I lived", "did I live", "do I live"], accepted: ["I lived"], hint: ["Subject + verb, no *did*.", "Ega + feʼl, *did* yoʻq."], why: ["where **I lived**.", "where **I lived**."], tr: "U mendan qayerda yashashimni soʻradi." },
        { id: "rs-e4-q2", kind: "choose", prompt: "“Are you hungry?” → Mum asked me ___ hungry.", options: ["if I was", "was I", "if was I"], accepted: ["if I was", "whether I was"], hint: ["Yes / no → if + subject + verb.", "Ha / yoʻq → if + ega + feʼl."], why: ["**if I was** hungry.", "**if I was** hungry."], tr: "Onam mendan qornim ochmi deb soʻradi." },
        { id: "rs-e4-q3", kind: "choose", prompt: "“What is your name?” → He asked me what my name ___.", options: ["was", "is", "did"], accepted: ["was"], hint: ["Backshift + verb at the end.", "Orqaga surish + feʼl oxirida."], why: ["what my name **was**.", "what my name **was**."], tr: "U mendan ismimni soʻradi." },
        { id: "rs-e4-q4", kind: "choose", prompt: "“Can you help me?” → She asked me if I ___ help her.", options: ["could", "can", "will"], accepted: ["could"], hint: ["can → ?", "can → ?"], why: ["**could**.", "**could**."], tr: "U mendan unga yordam bera olishimni soʻradi." },
        { id: "rs-e4-q5", kind: "order", prompt: "asked / he / me / I / how old / was", words: ["He", "asked", "me", "how old", "I", "was"], accepted: ["He asked me how old I was."], hint: ["how old + subject + verb.", "how old + ega + feʼl."], why: ["**He asked me how old I was.**", "**He asked me how old I was.**"], tr: "U mendan necha yoshdaligimni soʻradi." },
        { id: "rs-e4-q6", kind: "order", prompt: "asked / she / if / liked / I / football", words: ["She", "asked", "if", "I", "liked", "football"], accepted: ["She asked if I liked football."], hint: ["asked + if + subject + verb.", "asked + if + ega + feʼl."], why: ["**She asked if I liked football.**", "**She asked if I liked football.**"], tr: "U futbolni yoqtirishimni soʻradi." },
      ],
    },
    {
      id: "rs-e5",
      title: ["Orders and requests", "Buyruqlar va iltimoslar"],
      instr: ["Type the missing words.", "Tushib qolgan soʻzlarni yozing."],
      questions: [
        { id: "rs-e5-q1", kind: "type", prompt: "“Close the window, please.” → She asked me ___ close the window.", accepted: ["to"], hint: ["ask + person + to + verb.", "ask + odam + to + feʼl."], why: ["asked me **to** close.", "asked me **to** close."], tr: "U mendan derazani yopishimni soʻradi." },
        { id: "rs-e5-q2", kind: "type", prompt: "“Don't be late.” → The teacher told us ___ be late.", accepted: ["not to"], hint: ["Negative order → not to.", "Inkor buyruq → not to."], why: ["told us **not to** be late.", "told us **not to** be late."], tr: "Oʻqituvchi bizga kechikmaslikni aytdi." },
        { id: "rs-e5-q3", kind: "type", prompt: "“Sit down!” → He told me ___ down.", accepted: ["to sit"], hint: ["to + verb.", "to + feʼl."], why: ["told me **to sit** down.", "told me **to sit** down."], tr: "U menga oʻtirishni aytdi." },
        { id: "rs-e5-q4", kind: "type", prompt: "“Don't touch my phone!” → My sister told me not to ___ her phone.", accepted: ["touch"], hint: ["not to + base verb.", "not to + asosiy feʼl."], why: ["not to **touch**.", "not to **touch**."], tr: "Opam menga telefoniga tegmaslikni aytdi." },
        { id: "rs-e5-q5", kind: "choose", prompt: "“Please help me with my bag.” → The old woman asked me ___ her with her bag.", options: ["to help", "help", "helping"], accepted: ["to help"], hint: ["ask + person + to + verb.", "ask + odam + to + feʼl."], why: ["asked me **to help** her.", "asked me **to help** her."], tr: "Keksa ayol mendan sumkasini koʻtarishga yordam berishimni soʻradi." },
      ],
    },
    {
      id: "rs-e6",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one. For 'right or wrong', choose.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing. 'Toʻgʻri yoki xato' savollarida tanlang."],
      questions: [
        { id: "rs-e6-q1", kind: "mistake", prompt: "He said me that he was busy.", badIndex: 1, accepted: ["told"], hint: ["say or tell + person?", "Odam bilan say mi yoki tell mi?"], why: ["*He **told** me…*", "*He told me…*"], tr: "U menga band ekanini aytdi." },
        { id: "rs-e6-q2", kind: "mistake", prompt: "She said she will help me.", badIndex: 3, accepted: ["would"], hint: ["will → ?", "will → ?"], why: ["*she **would** help me*.", "*she would help me*."], tr: "U menga yordam berishini aytdi." },
        { id: "rs-e6-q3", kind: "mistake", prompt: "Ali said he can play the piano.", badIndex: 3, accepted: ["could"], hint: ["can → ?", "can → ?"], why: ["*he **could** play*.", "*he could play*."], tr: "Ali pianino chala olishini aytdi." },
        { id: "rs-e6-q4", kind: "mistake", prompt: "The teacher told us to opened our books.", badIndex: 5, accepted: ["open"], hint: ["to + base verb.", "to + asosiy feʼl."], why: ["*to **open***.", "*to open*."], tr: "Oʻqituvchi bizga kitoblarimizni ochishni aytdi." },
        { id: "rs-e6-q5", kind: "mistake", prompt: "My friend told that the film was boring.", badIndex: 2, accepted: ["said"], hint: ["No person after the verb.", "Feʼldan keyin odam yoʻq."], why: ["*My friend **said** that…*", "*My friend said that…*"], tr: "Doʻstim film zerikarli ekanini aytdi." },
        { id: "rs-e6-q6", kind: "rightwrong", prompt: "He asked me where did I go.", accepted: ["wrong"], hint: ["Reported question word order.", "Oʻzlashtirma savol soʻz tartibi."], why: ["*He asked me where **I went**.*", "*He asked me where I went.*"], tr: "U mendan qayerga borganimni soʻradi." },
        { id: "rs-e6-q7", kind: "rightwrong", prompt: "She asked me if I was ready.", accepted: ["right"], hint: ["if + subject + verb.", "if + ega + feʼl."], why: ["Correct.", "Toʻgʻri."], tr: "U mendan tayyormisan deb soʻradi." },
      ],
    },
    {
      id: "rs-e7",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English. Use reported speech.", "Gapni ingliz tilida yozing. Oʻzlashtirma gap ishlating."],
      questions: [
        { id: "rs-e7-q1", kind: "translate", prompt: "U charchaganini aytdi. (u = she)", accepted: ["She said she was tired.", "She said that she was tired."], hint: ["said + was.", "said + was."], why: ["She said (that) she **was** tired.", "She said (that) she **was** tired."], tr: "She said she was tired." },
        { id: "rs-e7-q2", kind: "translate", prompt: "U menga ertaga kelishini aytdi. (u = he)", accepted: ["He told me he would come the next day.", "He told me that he would come the next day.", "He told me he would come tomorrow.", "He told me that he would come tomorrow.", "He told me he would come the following day.", "He said he would come the next day."], hint: ["told me + would.", "told me + would."], why: ["He **told me** he **would** come the next day.", "He **told me** he **would** come the next day."], tr: "He told me he would come the next day." },
        { id: "rs-e7-q3", kind: "translate", prompt: "Onam mendan qayerda ekanimni soʻradi.", accepted: ["My mum asked me where I was.", "My mom asked me where I was.", "Mum asked me where I was.", "Mom asked me where I was.", "My mother asked me where I was."], hint: ["asked me where + I + was.", "asked me where + I + was."], why: ["My mum asked me where **I was**.", "My mum asked me where **I was**."], tr: "My mum asked me where I was." },
        { id: "rs-e7-q4", kind: "translate", prompt: "Oʻqituvchi bizga gapirmaslikni aytdi.", accepted: ["The teacher told us not to talk.", "The teacher told us not to speak.", "Our teacher told us not to talk.", "Our teacher told us not to speak."], hint: ["told us not to + verb.", "told us not to + feʼl."], why: ["The teacher told us **not to talk**.", "The teacher told us **not to talk**."], tr: "The teacher told us not to talk." },
        { id: "rs-e7-q5", kind: "translate", prompt: "U mendan ingliz tilida gapira olishimni soʻradi. (u = he)", accepted: ["He asked me if I could speak English.", "He asked me whether I could speak English.", "He asked if I could speak English.", "He asked whether I could speak English."], hint: ["asked me if + I + could.", "asked me if + I + could."], why: ["He asked me **if I could** speak English.", "He asked me **if I could** speak English."], tr: "He asked me if I could speak English." },
      ],
    },
  ],
};
