import type { Lesson } from "../../../lib/types";

/* B2 · Lesson 17 · Emphasis and cleft sentences: It is/was … that/who, What … is/was, emphatic do/does/did, the thing/reason … is. */

export const lesson: Lesson = {
  id: "b2-emphasis-cleft",
  n: 17,
  title: ["Emphasis and cleft sentences", "Taʼkid va ajratilgan gaplar"],
  summary: [
    "Put the focus where you want it: ***It was** Aziz **who** broke it. **What** I need **is** a holiday. I **do** like your dress!*",
    "Diqqatni kerakli joyga qaratasiz: *It was Aziz who broke it. What I need is a holiday. I do like your dress!*",
  ],

  glossary: {
    emphasis: "taʼkid, urgʻu",
    "cleft sentence": "ajratilgan gap (taʼkid uchun ikkiga boʻlingan gap)",
    focus: "diqqat markazi",
    "contrast": "qarama-qarshilik",
    "emphatic": "taʼkidli",
  },

  sections: [
    {
      id: "what",
      title: ["What is it? (the big idea)", "Bu nima? (asosiy gʻoya)"],
      blocks: [
        { t: "words", items: [["emphasis", "taʼkid"], ["cleft sentence", "ajratilgan gap"], ["focus", "diqqat markazi"]] },
        {
          t: "p",
          en: "In speaking, we stress words with our voice. In writing, English uses **structures** to show what is important. A **cleft sentence** splits one sentence into two parts to put the **focus** on one piece of information.",
          uz: "Ogʻzaki nutqda soʻzlarni ovoz bilan taʼkidlaymiz. Yozuvda esa ingliz tili nima muhimligini koʻrsatish uchun **tuzilmalardan** foydalanadi. **Ajratilgan gap** bitta gapni ikki qismga boʻlib, diqqatni bitta maʼlumotga **qaratadi**.",
        },
        {
          t: "table",
          caption: ["One fact, different focus", "Bitta fakt, har xil urgʻu"],
          head: ["Sentence", "Focus on…"],
          rows: [
            ["Malika found the keys in the car.", "(neutral)"],
            ["**It was Malika who** found the keys.", "the person (not Ali)"],
            ["**It was in the car that** Malika found the keys.", "the place (not the house)"],
            ["**What** Malika found in the car **was** the keys.", "the thing (not the phone)"],
          ],
        },
      ],
    },
    {
      id: "built",
      title: ["How it's built", "Qanday tuziladi"],
      blocks: [
        {
          t: "formula",
          title: ["It-cleft", "It bilan ajratish"],
          rows: [
            { form: "+", formula: "**It is / It was** + focus + **that / who** + rest", example: "**It was** my brother **who** called.", uz: "It is / was + urgʻu + that / who + qolgani" },
          ],
        },
        {
          t: "formula",
          title: ["What-cleft", "What bilan ajratish"],
          rows: [
            { form: "+", formula: "**What** + subject + verb + **is / was** + focus", example: "**What** I want **is** some peace.", uz: "What + ega + feʼl + is / was + urgʻu" },
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**Use who for people, that for everything else** (that is also OK for people). Use **was** for the past: *It **was** yesterday that…*",
          uz: "**Odamlar uchun who, qolgan hamma narsa uchun that** (that odamlar uchun ham boʻladi). Oʻtmish uchun **was**: *It was yesterday that…*",
        },
      ],
    },
    {
      id: "forms",
      title: ["Other ways to emphasise", "Taʼkidlashning boshqa usullari"],
      blocks: [
        {
          t: "table",
          head: ["Structure", "Example"],
          rows: [
            ["**do / does / did** + base verb", "I **do** love plov! She **does** work hard. I **did** call you!"],
            ["**All** + subject + verb + **is / was**", "**All** I want **is** to sleep."],
            ["**The thing / The reason / The place** … **is**", "**The reason** I'm late **is that** the bus broke down."],
            ["**What happened was** …", "**What happened was** (that) we got lost."],
            ["**What** + subject + **did was** + (to) verb", "**What** she **did was** (to) call the police."],
          ],
        },
      ],
    },
    {
      id: "more",
      title: ["Emphatic do", "Taʼkidli do"],
      blocks: [
        { t: "words", items: [["emphatic", "taʼkidli"], ["contrast", "qarama-qarshilik"]] },
        {
          t: "p",
          en: "Put **do / does / did** before the **base verb** in a positive sentence to show strong feeling or to **disagree**: *\"You didn't lock the door.\" \"I **did** lock it!\"*",
          uz: "Kuchli his yoki **qarshi fikrni** bildirish uchun tasdiq gapda **asosiy feʼl** oldidan **do / does / did** qoʻying: *\"You didn't lock the door.\" \"I did lock it!\"* (Qulfladim-ku!)",
        },
        {
          t: "note",
          tone: "warn",
          en: "**After do / does / did: base verb.** *She does ~~works~~ work. I did ~~called~~ call.*",
          uz: "**do / does / did dan keyin: asosiy feʼl.** *She does work. I did call.*",
        },
      ],
    },
    {
      id: "exceptions",
      title: ["Tricky cases", "Qiyin holatlar"],
      blocks: [
        {
          t: "p",
          en: "**In What-clefts, the verb after What decides little:** the main verb is **is / was**. Use **was** if the story is in the past: *What surprised me **was** his age.*",
          uz: "**What gaplarida asosiy feʼl – is / was.** Hikoya oʻtmishda boʻlsa, **was** ishlating: *What surprised me was his age.*",
        },
        {
          t: "p",
          en: "**It-cleft with not … but:** *It wasn't Ali **but** Aziz who won.* / *It's not the money **that** matters, it's the experience.*",
          uz: "**not … but bilan It-cleft:** *It wasn't Ali but Aziz who won.* / *It's not the money that matters, it's the experience.*",
        },
        {
          t: "p",
          en: "**Don't add an extra pronoun:** *It was Ali who ~~he~~ called.*",
          uz: "**Ortiqcha olmosh qoʻshmang:** *It was Ali who called* (*he* yoʻq).",
        },
      ],
    },
    {
      id: "use",
      title: ["When we use it", "Qachon ishlatamiz"],
      blocks: [
        {
          t: "steps",
          title: ["Common uses", "Keng tarqalgan qoʻllanishlar"],
          en: [
            "**Correcting someone:** *It was Tuesday, not Monday, that we met.*",
            "**Essays and opinions:** *What worries me most is the cost.*",
            "**Strong feelings:** *I do hope you'll come!*",
          ],
          uz: [
            "**Kimnidir tuzatish:** *It was Tuesday, not Monday, that we met.*",
            "**Insholar va fikrlar:** *What worries me most is the cost.*",
            "**Kuchli his-tuygʻular:** *I do hope you'll come!*",
          ],
        },
      ],
    },
    {
      id: "signals",
      title: ["Signal words", "Belgi soʻzlar"],
      blocks: [
        {
          t: "table",
          head: ["You want to stress…", "Use"],
          rows: [
            ["a person / a time / a place", "It is / was … who / that …"],
            ["a thing or an action", "What … is / was …"],
            ["the only thing", "All … is / was …"],
            ["that something is true (against doubt)", "do / does / did + verb"],
          ],
        },
      ],
    },
    {
      id: "uzbek",
      title: ["English vs Uzbek", "Ingliz tili va oʻzbek tili"],
      blocks: [
        {
          t: "table",
          head: ["Uzbek", "English", "Careful"],
          rows: [
            ["**aynan Aziz** sindirdi", "**It was Aziz who** broke it", "*aynan* (exactly) ≈ It was … who."],
            ["menga kerak **narsa** – dam olish", "**What** I need **is** a rest", "*…gan narsa* ≈ What … is."],
            ["qoʻngʻiroq **qildim-ku**!", "I **did** call!", "*-ku* (insisting) ≈ emphatic did."],
            ["kechikkanimning **sababi** – …", "**The reason** I'm late **is that** …", "*sababi* = the reason … is that."],
          ],
        },
        {
          t: "p",
          en: "Uzbek shows emphasis with word order and particles (*aynan, -ku, -da*). English uses whole structures. Learn them as patterns.",
          uz: "Oʻzbek tilida taʼkid soʻz tartibi va yuklamalar (*aynan, -ku, -da*) orqali beriladi. Ingliz tili esa butun tuzilmalardan foydalanadi. Ularni qolip sifatida oʻrganing.",
        },
      ],
    },
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Keng tarqalgan xatolar va ular nega xato"],
      blocks: [
        { t: "mistake", wrong: "It was my sister which helped me.", right: "It was my sister **who** helped me.", why: ["Person → who / that.", "Odam → who / that."] },
        { t: "mistake", wrong: "What I need it is a long sleep.", right: "What I need **is** a long sleep.", why: ["No extra *it*.", "Ortiqcha *it* yoʻq."] },
        { t: "mistake", wrong: "She does likes chocolate.", right: "She does **like** chocolate.", why: ["does + base verb.", "does + asosiy feʼl."] },
        { t: "mistake", wrong: "The reason I left is because I was tired.", right: "The reason I left is **that** I was tired.", why: ["*The reason … is that* is better (no double *because*).", "*The reason … is that* yaxshiroq."] },
      ],
    },
    {
      id: "summary",
      title: ["Summary: cheat sheet", "Xulosa: qisqa eslatma"],
      blocks: [
        {
          t: "table",
          head: ["Pattern", "Example"],
          rows: [
            ["It is / was … who / that …", "It was Ali who called."],
            ["What … is / was …", "What I love is the food."],
            ["All … is / was …", "All I need is time."],
            ["do / does / did + verb", "I did tell you!"],
            ["The reason … is that …", "The reason I'm here is that I care."],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "Choose what to focus on, then choose the structure.",
            "It + be + focus + who (people) / that (everything).",
            "What + clause + is / was + focus.",
            "do / does / did + base verb for strong emphasis.",
            "No extra pronouns (*who he*, *What I need it*).",
          ],
          uz: [
            "Avval nimaga urgʻu berishni tanlang, keyin tuzilmani.",
            "It + be + urgʻu + who (odamlar) / that (hammasi).",
            "What + gap qismi + is / was + urgʻu.",
            "Kuchli taʼkid uchun do / does / did + asosiy feʼl.",
            "Ortiqcha olmosh yoʻq (*who he*, *What I need it*).",
          ],
        },
      ],
    },
  ],

  exercises: [
    {
      id: "ec-e1",
      title: ["It-cleft", "It bilan ajratish"],
      instr: ["Type the missing word.", "Tushib qolgan soʻzni yozing."],
      questions: [
        { id: "ec-e1-q1", kind: "type", prompt: "Aziz broke the window. → It was Aziz ___ broke the window.", accepted: ["who", "that"], hint: ["A person.", "Odam."], why: ["It was Aziz **who**…", "It was Aziz **who**…"], tr: "Derazani aynan Aziz sindirdi." },
        { id: "ec-e1-q2", kind: "type", prompt: "We met in Bukhara. → It was in Bukhara ___ we met.", accepted: ["that"], hint: ["A place.", "Joy."], why: ["…in Bukhara **that** we met.", "…in Bukhara **that** we met."], tr: "Biz aynan Buxoroda uchrashganmiz." },
        { id: "ec-e1-q3", kind: "type", prompt: "The concert starts on Friday. → It ___ on Friday that the concert starts.", accepted: ["is", "'s"], hint: ["Present → It is.", "Hozir → It is."], why: ["It **is** on Friday…", "It **is** on Friday…"], tr: "Konsert aynan juma kuni boshlanadi." },
        { id: "ec-e1-q4", kind: "type", prompt: "My grandmother taught me to cook. → It ___ my grandmother who taught me to cook.", accepted: ["was"], hint: ["Past → It was.", "Oʻtmish → It was."], why: ["It **was**…", "It **was**…"], tr: "Menga ovqat pishirishni aynan buvim oʻrgatgan." },
        { id: "ec-e1-q5", kind: "type", prompt: "I lost my phone yesterday, not today. → It was yesterday ___ I lost my phone.", accepted: ["that"], hint: ["A time.", "Vaqt."], why: ["…yesterday **that**…", "…yesterday **that**…"], tr: "Telefonimni bugun emas, aynan kecha yoʻqotdim." },
        { id: "ec-e1-q6", kind: "type", prompt: "It wasn't Ali ___ Aziz who won the prize.", accepted: ["but"], hint: ["not … …", "not … …"], why: ["It wasn't Ali **but** Aziz…", "It wasn't Ali **but** Aziz…"], tr: "Sovrinni Ali emas, Aziz yutdi." },
      ],
    },
    {
      id: "ec-e2",
      title: ["What-cleft and All", "What va All bilan ajratish"],
      instr: ["Type the missing word.", "Tushib qolgan soʻzni yozing."],
      questions: [
        { id: "ec-e2-q1", kind: "type", prompt: "I need a holiday. → ___ I need is a holiday.", accepted: ["What"], hint: ["… + clause + is.", "… + gap qismi + is."], why: ["**What** I need is a holiday.", "**What** I need is a holiday."], tr: "Menga kerak boʻlgan narsa – taʼtil." },
        { id: "ec-e2-q2", kind: "type", prompt: "His rudeness annoyed me. → What annoyed me ___ his rudeness.", accepted: ["was"], hint: ["Past story.", "Oʻtmishdagi hikoya."], why: ["…**was** his rudeness.", "…**was** his rudeness."], tr: "Meni uning qoʻpolligi gʻashimga tegdi." },
        { id: "ec-e2-q3", kind: "type", prompt: "I only want to sleep. → ___ I want is to sleep.", accepted: ["All"], hint: ["= the only thing.", "= yagona narsa."], why: ["**All** I want is to sleep.", "**All** I want is to sleep."], tr: "Xohlaganim faqat uxlash." },
        { id: "ec-e2-q4", kind: "type", prompt: "I love the food in Uzbekistan most. → What I love most about Uzbekistan ___ the food.", accepted: ["is"], hint: ["Present.", "Hozir."], why: ["…**is** the food.", "…**is** the food."], tr: "Oʻzbekistonda menga eng yoqadigan narsa – taomlar." },
        { id: "ec-e2-q5", kind: "type", prompt: "She called the police. → What she ___ was call the police.", accepted: ["did"], hint: ["What + subject + … was + verb.", "What + ega + … was + feʼl."], why: ["What she **did** was…", "What she **did** was…"], tr: "U qilgan ish – politsiya chaqirish boʻldi." },
        { id: "ec-e2-q6", kind: "type", prompt: "I'm late because the bus broke down. → The ___ I'm late is that the bus broke down.", accepted: ["reason"], hint: ["The … is that …", "The … is that …"], why: ["The **reason**…", "The **reason**…"], tr: "Kechikkanimning sababi – avtobus buzilib qoldi." },
      ],
    },
    {
      id: "ec-e3",
      title: ["Emphatic do", "Taʼkidli do"],
      instr: ["Choose the right form.", "Toʻgʻri shaklni tanlang."],
      questions: [
        { id: "ec-e3-q1", kind: "choose", prompt: "\"You never help me!\" \"That's not true. I ___ help you!\"", options: ["do", "does", "did"], accepted: ["do"], hint: ["Present, I.", "Hozir, I."], why: ["I **do** help.", "I **do** help."], tr: "\"Sen menga hech qachon yordam bermaysan!\" \"Bu rost emas. Yordam beraman-ku!\"" },
        { id: "ec-e3-q2", kind: "choose", prompt: "\"Did you send the email?\" \"Yes, I ___ send it. Check again.\"", options: ["did", "do", "was"], accepted: ["did"], hint: ["Past.", "Oʻtmish."], why: ["I **did** send.", "I **did** send."], tr: "\"Emailni yubordingmi?\" \"Ha, yubordim-ku. Yana tekshir.\"" },
        { id: "ec-e3-q3", kind: "choose", prompt: "He ___ like football. He watches every match!", options: ["does", "do", "is"], accepted: ["does"], hint: ["Present, he.", "Hozir, he."], why: ["He **does** like.", "He **does** like."], tr: "U futbolni rostdan ham yaxshi koʻradi. Har bir oʻyinni tomosha qiladi!" },
        { id: "ec-e3-q4", kind: "choose", prompt: "She does ___ hard, but she never complains.", options: ["work", "works", "working"], accepted: ["work"], hint: ["does + base verb.", "does + asosiy feʼl."], why: ["does **work**.", "does **work**."], tr: "U rostdan ham qattiq ishlaydi, lekin hech qachon shikoyat qilmaydi." },
        { id: "ec-e3-q5", kind: "choose", prompt: "I ___ hope you feel better soon.", options: ["do", "am", "does"], accepted: ["do"], hint: ["A strong wish, I.", "Kuchli istak, I."], why: ["I **do** hope.", "I **do** hope."], tr: "Tezroq tuzalib ketishingizga chin dildan umid qilaman." },
        { id: "ec-e3-q6", kind: "rightwrong", prompt: "We did tried to call you, but your phone was off.", accepted: ["wrong"], hint: ["did + ?", "did + ?"], why: ["→ *We did **try** to call you.*", "→ *We did try to call you.*"], tr: "Sizga qoʻngʻiroq qilishga harakat qildik-ku, lekin telefoningiz oʻchiq edi." },
      ],
    },
    {
      id: "ec-e4",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing."],
      questions: [
        { id: "ec-e4-q1", kind: "mistake", prompt: "It was my mother which made this cake.", badIndex: 4, accepted: ["who", "that"], hint: ["A person.", "Odam."], why: ["*my mother **who***.", "*my mother who*."], tr: "Bu tortni aynan onam pishirgan." },
        { id: "ec-e4-q2", kind: "mistake", prompt: "What I really want are a new laptop.", badIndex: 4, accepted: ["is"], hint: ["What … + is (singular).", "What … + is (birlik)."], why: ["*What I really want **is***.", "*What I really want is*."], tr: "Menga haqiqatan kerak boʻlgan narsa – yangi noutbuk." },
        { id: "ec-e4-q3", kind: "mistake", prompt: "He does speaks three languages.", badIndex: 2, accepted: ["speak"], hint: ["does + base verb.", "does + asosiy feʼl."], why: ["*does **speak***.", "*does speak*."], tr: "U rostdan ham uch tilda gapiradi." },
        { id: "ec-e4-q4", kind: "mistake", prompt: "It is in summer when we go to the mountains.", badIndex: 4, accepted: ["that"], hint: ["It is … that.", "It is … that."], why: ["*It is in summer **that***.", "*It is in summer that*."], tr: "Togʻlarga aynan yozda boramiz." },
        { id: "ec-e4-q5", kind: "mistake", prompt: "All I need are five more minutes.", badIndex: 3, accepted: ["is"], hint: ["All … + is.", "All … + is."], why: ["*All I need **is***.", "*All I need is*."], tr: "Menga faqat yana besh daqiqa kerak." },
        { id: "ec-e4-q6", kind: "mistake", prompt: "I did saw him at the market yesterday.", badIndex: 2, accepted: ["see"], hint: ["did + base verb.", "did + asosiy feʼl."], why: ["*I did **see***.", "*I did see*."], tr: "Kecha bozorda uni koʻrdim-ku." },
      ],
    },
    {
      id: "ec-e5",
      title: ["Focus on the right part", "Toʻgʻri qismga urgʻu bering"],
      instr: ["Choose the sentence that answers the question.", "Savolga javob beradigan gapni tanlang."],
      questions: [
        { id: "ec-e5-q1", kind: "choose", prompt: "Who broke the vase? → ___", options: ["It was the cat that broke the vase.", "It was the vase that the cat broke.", "What the cat broke was the vase."], accepted: ["It was the cat that broke the vase."], hint: ["Focus on the person / animal.", "Shaxs / hayvonga urgʻu."], why: ["Focus on **the cat**.", "**the cat** ga urgʻu."], tr: "Vazani aynan mushuk sindirdi." },
        { id: "ec-e5-q2", kind: "choose", prompt: "What did the cat break? → ___", options: ["What the cat broke was the vase.", "It was the cat that broke the vase.", "The cat did break the vase."], accepted: ["What the cat broke was the vase."], hint: ["Focus on the thing.", "Narsaga urgʻu."], why: ["Focus on **the vase**.", "**the vase** ga urgʻu."], tr: "Mushuk sindirgan narsa – vaza." },
        { id: "ec-e5-q3", kind: "choose", prompt: "\"The cat didn't break anything!\" → ___", options: ["It did break the vase!", "It was the vase.", "What broke was the cat."], accepted: ["It did break the vase!"], hint: ["Disagree strongly.", "Qatʼiy rozi boʻlmang."], why: ["Emphatic **did**.", "Taʼkidli **did**."], tr: "U vazani sindirdi-ku!" },
        { id: "ec-e5-q4", kind: "choose", prompt: "When did you start learning English? → ___", options: ["It was in 2020 that I started.", "It was me who started in 2020.", "What I started was English."], accepted: ["It was in 2020 that I started."], hint: ["Focus on the time.", "Vaqtga urgʻu."], why: ["Focus on **2020**.", "**2020** ga urgʻu."], tr: "Men aynan 2020-yilda boshlaganman." },
        { id: "ec-e5-q5", kind: "rightwrong", prompt: "It was Navoi who wrote 'Khamsa'.", accepted: ["right"], hint: ["It was + person + who?", "It was + shaxs + who?"], why: ["Correct.", "Toʻgʻri."], tr: "«Xamsa»ni aynan Navoiy yozgan." },
        { id: "ec-e5-q6", kind: "rightwrong", prompt: "What I like about her it is her honesty.", accepted: ["wrong"], hint: ["Extra pronoun?", "Ortiqcha olmosh?"], why: ["→ *What I like about her **is** her honesty.*", "→ *What I like about her is her honesty.*"], tr: "Unda menga yoqadigan narsa – halolligi." },
      ],
    },
    {
      id: "ec-e6",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English.", "Gapni ingliz tilida yozing."],
      questions: [
        { id: "ec-e6-q1", kind: "translate", prompt: "Menga aynan sening yordaming kerak.", accepted: ["It is your help that I need.", "It's your help that I need.", "What I need is your help.", "It is your help I need.", "It's your help I need."], hint: ["It is … that … / What … is …", "It is … that … / What … is …"], why: ["**It's** your help **that** I need. / **What** I need **is** your help.", "**It's** your help **that** I need. / **What** I need **is** your help."], tr: "It's your help that I need." },
        { id: "ec-e6-q2", kind: "translate", prompt: "Derazani aynan Ali ochdi.", accepted: ["It was Ali who opened the window.", "It was Ali that opened the window."], hint: ["It was … who …", "It was … who …"], why: ["**It was** Ali **who** opened the window.", "**It was** Ali **who** opened the window."], tr: "It was Ali who opened the window." },
        { id: "ec-e6-q3", kind: "translate", prompt: "Menga kerak boʻlgan narsa – dam olish.", accepted: ["What I need is a rest.", "What I need is rest.", "What I need is to rest.", "What I need is a break.", "All I need is a rest.", "All I need is rest."], hint: ["What … is …", "What … is …"], why: ["**What** I need **is** a rest.", "**What** I need **is** a rest."], tr: "What I need is a rest." },
        { id: "ec-e6-q4", kind: "translate", prompt: "Men senga aytdim-ku!", accepted: ["I did tell you!", "I did tell you", "I did tell you."], hint: ["did + base verb.", "did + asosiy feʼl."], why: ["I **did** tell you!", "I **did** tell you!"], tr: "I did tell you!" },
      ],
    },
    {
      id: "ec-e7",
      title: ["Mixed practice", "Aralash mashq"],
      instr: ["Put the words in order.", "Soʻzlarni tartibga qoʻying."],
      questions: [
        { id: "ec-e7-q1", kind: "order", prompt: "was / it / my dad / who / me / taught", words: ["It", "was", "my dad", "who", "taught", "me"], accepted: ["It was my dad who taught me.", "It was my dad who taught me"], hint: ["It was + person + who + verb.", "It was + shaxs + who + feʼl."], why: ["**It was my dad who taught me.**", "**It was my dad who taught me.**"], tr: "Menga aynan dadam oʻrgatgan." },
        { id: "ec-e7-q2", kind: "order", prompt: "is / I want / what / a quiet evening", words: ["What", "I want", "is", "a quiet evening"], accepted: ["What I want is a quiet evening.", "What I want is a quiet evening"], hint: ["What + clause + is + focus.", "What + gap qismi + is + urgʻu."], why: ["**What I want is a quiet evening.**", "**What I want is a quiet evening.**"], tr: "Xohlaganim – tinch oqshom." },
        { id: "ec-e7-q3", kind: "order", prompt: "do / I / like / your new haircut", words: ["I", "do", "like", "your new haircut"], accepted: ["I do like your new haircut.", "I do like your new haircut"], hint: ["subject + do + base verb.", "ega + do + asosiy feʼl."], why: ["**I do like your new haircut.**", "**I do like your new haircut.**"], tr: "Yangi soch turmagingiz menga rostdan ham yoqadi." },
        { id: "ec-e7-q4", kind: "order", prompt: "need / all / is / you / practice", words: ["All", "you", "need", "is", "practice"], accepted: ["All you need is practice.", "All you need is practice"], hint: ["All + clause + is.", "All + gap qismi + is."], why: ["**All you need is practice.**", "**All you need is practice.**"], tr: "Sizga faqat mashq kerak." },
        { id: "ec-e7-q5", kind: "order", prompt: "the reason / is that / I'm tired / I didn't sleep", words: ["The reason", "I'm tired", "is that", "I didn't sleep"], accepted: ["The reason I'm tired is that I didn't sleep.", "The reason I'm tired is that I didn't sleep"], hint: ["The reason + clause + is that + clause.", "The reason + gap qismi + is that + gap qismi."], why: ["**The reason I'm tired is that I didn't sleep.**", "**The reason I'm tired is that I didn't sleep.**"], tr: "Charchaganimning sababi – uxlamadim." },
        { id: "ec-e7-q6", kind: "order", prompt: "in Khiva / it was / that / we / the old walls / saw", words: ["It was", "in Khiva", "that", "we", "saw", "the old walls"], accepted: ["It was in Khiva that we saw the old walls.", "It was in Khiva that we saw the old walls"], hint: ["It was + place + that + clause.", "It was + joy + that + gap qismi."], why: ["**It was in Khiva that we saw the old walls.**", "**It was in Khiva that we saw the old walls.**"], tr: "Qadimiy devorlarni aynan Xivada koʻrdik." },
      ],
    },
  ],
};
