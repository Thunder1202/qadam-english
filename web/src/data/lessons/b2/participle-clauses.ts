import type { Lesson } from "../../../lib/types";

/* B2 · Lesson 16 · Participle clauses: -ing / V3 / having + V3, reduced relative clauses, same-subject rule. */

export const lesson: Lesson = {
  id: "b2-participle-clauses",
  n: 16,
  title: ["Participle clauses", "Sifatdosh oborotlari"],
  summary: [
    "Make sentences shorter and smoother: ***Feeling** tired, I went to bed. **Built** in 1420, the madrasa is still beautiful. **Having finished** work, she went home.*",
    "Gaplarni qisqaroq va silliqroq qilasiz: *Feeling tired, I went to bed. Built in 1420, the madrasa is still beautiful. Having finished work, she went home.*",
  ],

  glossary: {
    "participle clause": "sifatdosh oboroti",
    "present participle (-ing)": "hozirgi sifatdosh (-ing)",
    "past participle (V3)": "oʻtgan sifatdosh (V3)",
    "same subject": "bir xil ega",
    "reduced": "qisqartirilgan",
    "formal": "rasmiy",
  },

  sections: [
    {
      id: "what",
      title: ["What is it? (the big idea)", "Bu nima? (asosiy gʻoya)"],
      blocks: [
        { t: "words", items: [["participle clause", "sifatdosh oboroti"], ["same subject", "bir xil ega"]] },
        {
          t: "p",
          en: "A **participle clause** is a short way to say *because, when, after* or *who / which* without a full clause. It begins with **-ing**, **V3**, or **having + V3**. It's common in writing and stories. Uzbek does this a lot too: *Charchab, uxlagani yotdim.*",
          uz: "**Sifatdosh oboroti** – *because, when, after* yoki *who / which* ni toʻliq gapsiz qisqa ifodalash usuli. U **-ing**, **V3** yoki **having + V3** bilan boshlanadi. Yozuv va hikoyalarda koʻp uchraydi. Oʻzbek tilida ham bu koʻp ishlatiladi: *Charchab, uxlagani yotdim.*",
        },
        {
          t: "table",
          caption: ["Long and short", "Uzun va qisqa"],
          head: ["Full clause", "Participle clause"],
          rows: [
            ["**Because I felt** tired, I went to bed.", "**Feeling** tired, I went to bed."],
            ["**After she had finished**, she left.", "**Having finished**, she left."],
            ["The girl **who is sitting** there is my cousin.", "The girl **sitting** there is my cousin."],
          ],
        },
      ],
    },
    {
      id: "built",
      title: ["How it's built: three types", "Qanday tuziladi: uch tur"],
      blocks: [
        {
          t: "table",
          head: ["Form", "Meaning", "Example"],
          rows: [
            ["**-ing** (present participle)", "active; at the same time or reason", "**Walking** home, I saw an accident."],
            ["**V3** (past participle)", "passive", "**Made** in Uzbekistan, the carpet is famous."],
            ["**having + V3**", "active; one action **before** another", "**Having lost** his keys, he couldn't get in."],
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**Same subject rule:** the participle clause and the main clause must have the **same subject**. *Walking home, **I** saw an accident* (I was walking).",
          uz: "**Bir xil ega qoidasi:** sifatdosh oboroti va bosh gap **bir xil egaga** ega boʻlishi kerak. *Walking home, I saw an accident* (men yurayotgan edim).",
        },
      ],
    },
    {
      id: "forms",
      title: ["Short relative clauses", "Qisqa nisbiy gaplar"],
      blocks: [
        { t: "words", items: [["reduced", "qisqartirilgan"]] },
        {
          t: "p",
          en: "We can shorten **who / which + verb** clauses: active → **-ing**, passive → **V3**.",
          uz: "**who / which + feʼl** gaplarini qisqartirish mumkin: aniq nisbat → **-ing**, majhul → **V3**.",
        },
        {
          t: "table",
          head: ["Full", "Short"],
          rows: [
            ["the man **who lives** next door", "the man **living** next door"],
            ["a book **which was written** by Navoi", "a book **written** by Navoi"],
            ["people **who want** to join", "people **wanting** to join"],
            ["the cars **that were made** in Asaka", "the cars **made** in Asaka"],
          ],
        },
      ],
    },
    {
      id: "more",
      title: ["With conjunctions", "Bogʻlovchilar bilan"],
      blocks: [
        {
          t: "p",
          en: "We can keep a word like **after, before, when, while, since** to make the meaning clear: ***After finishing** school, she went to university. Be careful **when crossing** the road.*",
          uz: "Maʼnoni aniqlashtirish uchun **after, before, when, while, since** kabi soʻzni qoldirish mumkin: *After finishing school, she went to university. Be careful when crossing the road.*",
        },
        {
          t: "example",
          en: "**Not knowing** what to do, I called my brother.",
          uz: "Nima qilishni bilmay, akamga qoʻngʻiroq qildim.",
          why: ["Negative: **not** before the participle.", "Inkor: sifatdoshdan oldin **not**."],
        },
      ],
    },
    {
      id: "exceptions",
      title: ["Tricky cases", "Qiyin holatlar"],
      blocks: [
        {
          t: "note",
          tone: "warn",
          en: "**The dangling participle:** *~~Walking into the room, the lights went off.~~* This means the **lights** were walking! → *Walking into the room, **I** saw the lights go off* / *When I walked into the room, the lights went off.*",
          uz: "**«Osilib qolgan» sifatdosh:** *Walking into the room, the lights went off.* Bu **chiroqlar** yurib kirdi degani! → *Walking into the room, I saw the lights go off* / *When I walked into the room, the lights went off.*",
        },
        {
          t: "p",
          en: "**-ing vs V3:** active or passive? *The man **driving** the bus* (he drives). *The car **driven** by my dad* (someone drives it).",
          uz: "**-ing va V3:** aniqmi yoki majhulmi? *The man driving the bus* (u haydaydi). *The car driven by my dad* (uni kimdir haydaydi).",
        },
        {
          t: "p",
          en: "**having + V3** makes the order clear: ***Having read** the book, I watched the film* (read first, then watched).",
          uz: "**having + V3** tartibni aniq qiladi: *Having read the book, I watched the film* (avval oʻqidim, keyin koʻrdim).",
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
            "**Stories:** *Opening the door slowly, she looked inside.*",
            "**Descriptions:** *Founded in the 7th century BC, Samarkand is one of the oldest cities in Asia.*",
            "**Essays (more formal):** *Having considered both sides, I believe that…*",
          ],
          uz: [
            "**Hikoyalar:** *Opening the door slowly, she looked inside.*",
            "**Tasvirlar:** *Founded in the 7th century BC, Samarkand is one of the oldest cities in Asia.*",
            "**Insholar (rasmiyroq):** *Having considered both sides, I believe that…*",
          ],
        },
      ],
    },
    {
      id: "signals",
      title: ["Which form?", "Qaysi shakl?"],
      blocks: [
        {
          t: "table",
          head: ["Meaning", "Form"],
          rows: [
            ["the subject does it, at the same time / because", "-ing"],
            ["something is done to the subject", "V3"],
            ["the subject did it first, then the main action", "having + V3"],
            ["negative", "not + -ing / not having + V3"],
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
            ["charcha**b**, uxladim", "**Feeling** tired, I slept", "*…b / …ib* ≈ -ing."],
            ["ishni tugat**ib boʻlgach**, uyga ketdi", "**Having finished** work, she went home", "*…gach* (after) ≈ having + V3."],
            ["Navoiy yoz**gan** kitob", "a book **written** by Navoi", "Passive → V3."],
            ["u yerda oʻtir**gan** qiz", "the girl **sitting** there", "Active → -ing."],
          ],
        },
        {
          t: "p",
          en: "Uzbek *…ib, …gach, …gan* work like English participles. But in English, remember the **same subject rule**.",
          uz: "Oʻzbekchadagi *…ib, …gach, …gan* ingliz tilidagi sifatdoshlarga oʻxshab ishlaydi. Lekin ingliz tilida **bir xil ega qoidasini** unutmang.",
        },
      ],
    },
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Keng tarqalgan xatolar va ular nega xato"],
      blocks: [
        { t: "mistake", wrong: "Writing in 1500, the book is very old.", right: "**Written** in 1500, the book is very old.", why: ["The book was written (passive) → V3.", "Kitob yozilgan (majhul) → V3."] },
        { t: "mistake", wrong: "Having finish my homework, I went out.", right: "Having **finished** my homework, I went out.", why: ["having + V3.", "having + V3."] },
        { t: "mistake", wrong: "Running for the bus, my phone fell out of my pocket.", right: "Running for the bus, **I dropped my phone**.", why: ["Same subject: the phone wasn't running!", "Bir xil ega: telefon yugurmagan!"] },
        { t: "mistake", wrong: "The man lived next door is a doctor.", right: "The man **living** next door is a doctor.", why: ["Active → -ing.", "Aniq nisbat → -ing."] },
      ],
    },
    {
      id: "summary",
      title: ["Summary: cheat sheet", "Xulosa: qisqa eslatma"],
      blocks: [
        {
          t: "table",
          head: ["Form", "Example"],
          rows: [
            ["-ing (active)", "Smiling, she opened the door."],
            ["V3 (passive)", "Painted in red, the house looked new."],
            ["having + V3 (before)", "Having eaten, we left."],
            ["short relative", "the boy talking to Ali / the photos taken in Khiva"],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "-ing = active; V3 = passive; having + V3 = earlier.",
            "Same subject in both parts.",
            "Negative: not + participle.",
            "who / which + verb can become -ing or V3.",
            "Keep after / when / while if it helps the meaning.",
          ],
          uz: [
            "-ing = aniq; V3 = majhul; having + V3 = oldinroq.",
            "Ikkala qismda bir xil ega.",
            "Inkor: not + sifatdosh.",
            "who / which + feʼl → -ing yoki V3 ga aylanishi mumkin.",
            "Maʼnoga yordam bersa, after / when / while ni qoldiring.",
          ],
        },
      ],
    },
  ],

  exercises: [
    {
      id: "pc-e1",
      title: ["-ing, V3 or having + V3?", "-ing, V3 yoki having + V3?"],
      instr: ["Choose the right form.", "Toʻgʻri shaklni tanlang."],
      questions: [
        { id: "pc-e1-q1", kind: "choose", prompt: "___ the news, she started to cry.", options: ["Hearing", "Heard", "Being heard"], accepted: ["Hearing", "Having heard"], hint: ["She heard it (active).", "U eshitdi (aniq)."], why: ["Active → **Hearing**.", "Aniq → **Hearing**."], tr: "Xabarni eshitib, u yigʻlay boshladi." },
        { id: "pc-e1-q2", kind: "choose", prompt: "___ in 1420, the madrasa attracts many tourists.", options: ["Built", "Building", "Having built"], accepted: ["Built"], hint: ["The madrasa was built (passive).", "Madrasa qurilgan (majhul)."], why: ["Passive → **Built**.", "Majhul → **Built**."], tr: "1420-yilda qurilgan madrasa koʻplab sayyohlarni jalb qiladi." },
        { id: "pc-e1-q3", kind: "choose", prompt: "___ all his money, he had to walk home.", options: ["Having spent", "Spent", "Spending"], accepted: ["Having spent"], hint: ["First he spent it, then he walked.", "Avval sarfladi, keyin piyoda ketdi."], why: ["Earlier action → **Having spent**.", "Oldingi harakat → **Having spent**."], tr: "Butun pulini sarflab boʻlib, u uyga piyoda borishga majbur boʻldi." },
        { id: "pc-e1-q4", kind: "choose", prompt: "The boy ___ next to Malika is her brother.", options: ["standing", "stood", "having stood"], accepted: ["standing"], hint: ["The boy stands (active).", "Bola turibdi (aniq)."], why: ["**standing** (= who is standing).", "**standing** (= who is standing)."], tr: "Malikaning yonida turgan bola uning ukasi." },
        { id: "pc-e1-q5", kind: "choose", prompt: "Most of the phones ___ in this factory are sold abroad.", options: ["made", "making", "having made"], accepted: ["made", "produced"], hint: ["Phones are made (passive).", "Telefonlar ishlab chiqariladi (majhul)."], why: ["**made** (= which are made).", "**made** (= which are made)."], tr: "Bu zavodda ishlab chiqariladigan telefonlarning aksariyati chet elga sotiladi." },
        { id: "pc-e1-q6", kind: "choose", prompt: "___ what to say, I stayed quiet.", options: ["Not knowing", "Knowing not", "Not known"], accepted: ["Not knowing"], hint: ["Negative: not + -ing.", "Inkor: not + -ing."], why: ["**Not knowing**.", "**Not knowing**."], tr: "Nima deyishni bilmay, jim turdim." },
        { id: "pc-e1-q7", kind: "choose", prompt: "___ by the noise, the baby started screaming.", options: ["Frightened", "Frightening", "Having frightened"], accepted: ["Frightened"], hint: ["The baby was frightened (passive).", "Chaqaloq qoʻrqitildi (majhul)."], why: ["Passive → **Frightened**.", "Majhul → **Frightened**."], tr: "Shovqindan qoʻrqib, chaqaloq qichqira boshladi." },
      ],
    },
    {
      id: "pc-e2",
      title: ["Make it shorter", "Qisqartiring"],
      instr: ["Type the participle that replaces the words in bold.", "Qalin harfli soʻzlar oʻrniga keladigan sifatdoshni yozing."],
      questions: [
        { id: "pc-e2-q1", kind: "type", prompt: "Because I felt hungry, I made a sandwich. → ___ hungry, I made a sandwich.", accepted: ["Feeling"], hint: ["Active, same time → -ing.", "Aniq, bir vaqtda → -ing."], why: ["**Feeling** hungry…", "**Feeling** hungry…"], tr: "Qornim och boʻlib, sendvich tayyorladim." },
        { id: "pc-e2-q2", kind: "type", prompt: "After she had read the letter, she threw it away. → ___ the letter, she threw it away.", accepted: ["Having read"], hint: ["Earlier action → having + V3.", "Oldingi harakat → having + V3."], why: ["**Having read**.", "**Having read**."], tr: "Xatni oʻqib boʻlib, u uni tashlab yubordi." },
        { id: "pc-e2-q3", kind: "type", prompt: "The man who is talking to the teacher is my dad. → The man ___ to the teacher is my dad.", accepted: ["talking"], hint: ["who is + -ing → -ing.", "who is + -ing → -ing."], why: ["**talking**.", "**talking**."], tr: "Oʻqituvchi bilan gaplashayotgan odam – mening dadam." },
        { id: "pc-e2-q4", kind: "type", prompt: "The photos which were taken in Khiva are amazing. → The photos ___ in Khiva are amazing.", accepted: ["taken"], hint: ["which were + V3 → V3.", "which were + V3 → V3."], why: ["**taken**.", "**taken**."], tr: "Xivada olingan suratlar ajoyib." },
        { id: "pc-e2-q5", kind: "type", prompt: "As he didn't have any money, he couldn't buy a ticket. → ___ any money, he couldn't buy a ticket.", accepted: ["Not having"], hint: ["Negative -ing.", "Inkor -ing."], why: ["**Not having**.", "**Not having**."], tr: "Puli boʻlmagani uchun u chipta sotib ola olmadi." },
        { id: "pc-e2-q6", kind: "type", prompt: "Anyone who wants to join the club should talk to Aziz. → Anyone ___ to join the club should talk to Aziz.", accepted: ["wanting"], hint: ["who wants → -ing.", "who wants → -ing."], why: ["**wanting**.", "**wanting**."], tr: "Klubga qoʻshilmoqchi boʻlgan har kim Aziz bilan gaplashishi kerak." },
      ],
    },
    {
      id: "pc-e3",
      title: ["Same subject?", "Ega bir xilmi?"],
      instr: ["Is the sentence correct?", "Gap toʻgʻrimi?"],
      questions: [
        { id: "pc-e3-q1", kind: "rightwrong", prompt: "Walking along the beach, I found a beautiful shell.", accepted: ["right"], hint: ["Who was walking?", "Kim yurayotgan edi?"], why: ["Correct: I was walking, I found.", "Toʻgʻri: men yurayotgan edim, men topdim."], tr: "Plyaj boʻylab yurib, chiroyli chigʻanoq topdim." },
        { id: "pc-e3-q2", kind: "rightwrong", prompt: "Walking along the beach, the sun was very hot.", accepted: ["wrong"], hint: ["Was the sun walking?", "Quyosh yurayotgan edimi?"], why: ["Different subjects → *While I was walking along the beach, the sun was very hot.*", "Har xil ega → *While I was walking along the beach, the sun was very hot.*"], tr: "Plyaj boʻylab yurayotganimda quyosh juda issiq edi." },
        { id: "pc-e3-q3", kind: "rightwrong", prompt: "Having finished the exam, the students left the room.", accepted: ["right"], hint: ["Who finished? Who left?", "Kim tugatdi? Kim chiqdi?"], why: ["Correct: the students did both.", "Toʻgʻri: ikkalasini ham oʻquvchilar qildi."], tr: "Imtihonni tugatib, oʻquvchilar xonadan chiqib ketishdi." },
        { id: "pc-e3-q4", kind: "rightwrong", prompt: "Cooked for three hours, the meat was very soft.", accepted: ["right"], hint: ["The meat was cooked (passive)?", "Goʻsht pishirildi (majhul)?"], why: ["Correct.", "Toʻgʻri."], tr: "Uch soat pishirilgan goʻsht juda yumshoq edi." },
        { id: "pc-e3-q5", kind: "rightwrong", prompt: "Opening the fridge, the milk was gone.", accepted: ["wrong"], hint: ["Did the milk open the fridge?", "Sut muzlatkichni ochdimi?"], why: ["→ *Opening the fridge, I saw that the milk was gone.*", "→ *Opening the fridge, I saw that the milk was gone.*"], tr: "Muzlatkichni ochsam, sut yoʻq edi." },
        { id: "pc-e3-q6", kind: "rightwrong", prompt: "Be careful when using a sharp knife.", accepted: ["right"], hint: ["when + -ing?", "when + -ing?"], why: ["Correct: *you* is the subject of both.", "Toʻgʻri: ikkalasining egasi *you*."], tr: "Oʻtkir pichoq ishlatganda ehtiyot boʻling." },
      ],
    },
    {
      id: "pc-e4",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing."],
      questions: [
        { id: "pc-e4-q1", kind: "mistake", prompt: "Writing by a famous poet, the song became very popular.", badIndex: 0, accepted: ["Written"], hint: ["The song was written (passive).", "Qoʻshiq yozilgan (majhul)."], why: ["***Written** by a famous poet*.", "*Written by a famous poet*."], tr: "Mashhur shoir tomonidan yozilgan qoʻshiq juda ommalashdi." },
        { id: "pc-e4-q2", kind: "mistake", prompt: "Having eat dinner, we went for a walk.", badIndex: 1, accepted: ["eaten"], hint: ["having + V3.", "having + V3."], why: ["*Having **eaten***.", "*Having eaten*."], tr: "Kechki ovqatni yeb boʻlib, sayrga chiqdik." },
        { id: "pc-e4-q3", kind: "mistake", prompt: "The woman sat at the desk is our new manager.", badIndex: 2, accepted: ["sitting"], hint: ["Active → -ing.", "Aniq → -ing."], why: ["*The woman **sitting** at the desk*.", "*The woman sitting at the desk*."], tr: "Stol yonida oʻtirgan ayol – bizning yangi menejerimiz." },
        { id: "pc-e4-q4", kind: "mistake", prompt: "Not know the answer, he guessed.", badIndex: 1, accepted: ["knowing"], hint: ["not + -ing.", "not + -ing."], why: ["*Not **knowing** the answer*.", "*Not knowing the answer*."], tr: "Javobni bilmay, u taxmin qildi." },
        { id: "pc-e4-q5", kind: "mistake", prompt: "Most of the clothes selling in this shop come from Turkey.", badIndex: 4, accepted: ["sold"], hint: ["The clothes are sold (passive).", "Kiyimlar sotiladi (majhul)."], why: ["*the clothes **sold** in this shop*.", "*the clothes sold in this shop*."], tr: "Bu doʻkonda sotiladigan kiyimlarning aksariyati Turkiyadan keladi." },
        { id: "pc-e4-q6", kind: "mistake", prompt: "After finish university, she moved to Tashkent.", badIndex: 1, accepted: ["finishing"], hint: ["after + -ing.", "after + -ing."], why: ["*After **finishing***.", "*After finishing*."], tr: "Universitetni tugatgach, u Toshkentga koʻchdi." },
      ],
    },
    {
      id: "pc-e5",
      title: ["Put the words in order", "Soʻzlarni tartibga qoʻying"],
      instr: ["Make the sentence.", "Gap tuzing."],
      questions: [
        { id: "pc-e5-q1", kind: "order", prompt: "tired, / feeling / went / I / to bed early", words: ["Feeling", "tired,", "I", "went", "to bed early"], accepted: ["Feeling tired, I went to bed early.", "Feeling tired, I went to bed early"], hint: ["Participle clause first.", "Avval sifatdosh oboroti."], why: ["**Feeling tired, I went to bed early.**", "**Feeling tired, I went to bed early.**"], tr: "Charchab, erta uxlagani yotdim." },
        { id: "pc-e5-q2", kind: "order", prompt: "the / having / work, / finished / home / she / went", words: ["Having", "finished", "the", "work,", "she", "went", "home"], accepted: ["Having finished the work, she went home.", "Having finished the work, she went home"], hint: ["having + V3 first.", "Avval having + V3."], why: ["**Having finished the work, she went home.**", "**Having finished the work, she went home.**"], tr: "Ishni tugatib boʻlib, u uyga ketdi." },
        { id: "pc-e5-q3", kind: "order", prompt: "by Navoi / a poem / this is / written", words: ["This is", "a poem", "written", "by Navoi"], accepted: ["This is a poem written by Navoi.", "This is a poem written by Navoi"], hint: ["noun + V3 + by.", "ot + V3 + by."], why: ["**This is a poem written by Navoi.**", "**This is a poem written by Navoi.**"], tr: "Bu Navoiy yozgan sheʼr." },
        { id: "pc-e5-q4", kind: "order", prompt: "the girl / the piano / is / playing / my sister", words: ["The girl", "playing", "the piano", "is", "my sister"], accepted: ["The girl playing the piano is my sister.", "The girl playing the piano is my sister"], hint: ["noun + -ing + object.", "ot + -ing + toʻldiruvchi."], why: ["**The girl playing the piano is my sister.**", "**The girl playing the piano is my sister.**"], tr: "Pianino chalayotgan qiz – mening singlim." },
        { id: "pc-e5-q5", kind: "type", prompt: "While ___ (wait) for the bus, I read a book.", accepted: ["waiting"], hint: ["while + -ing.", "while + -ing."], why: ["While **waiting**.", "While **waiting**."], tr: "Avtobus kutayotib, kitob oʻqidim." },
        { id: "pc-e5-q6", kind: "type", prompt: "___ (not have) a map, we got lost.", accepted: ["Not having"], hint: ["Negative: not + -ing.", "Inkor: not + -ing."], why: ["**Not having**.", "**Not having**."], tr: "Xaritamiz boʻlmagani uchun adashib qoldik." },
      ],
    },
    {
      id: "pc-e6",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English. Use a participle.", "Gapni ingliz tilida yozing. Sifatdosh ishlating."],
      questions: [
        { id: "pc-e6-q1", kind: "translate", prompt: "Charchab, uxlagani yotdim.", accepted: ["Feeling tired, I went to bed.", "Being tired, I went to bed.", "Feeling tired, I went to sleep.", "Being tired, I went to sleep."], hint: ["Feeling / Being + adjective, …", "Feeling / Being + sifat, …"], why: ["**Feeling** tired, I went to bed.", "**Feeling** tired, I went to bed."], tr: "Feeling tired, I went to bed." },
        { id: "pc-e6-q2", kind: "translate", prompt: "Uy vazifasini tugatib boʻlib, u futbol oʻynadi.", accepted: ["Having finished his homework, he played football.", "Having finished her homework, she played football.", "Having done his homework, he played football.", "Having done her homework, she played football."], hint: ["Having + V3, …", "Having + V3, …"], why: ["**Having finished** his homework, he played football.", "**Having finished** his homework, he played football."], tr: "Having finished his homework, he played football." },
        { id: "pc-e6-q3", kind: "translate", prompt: "Derazada turgan odam – mening amakim.", accepted: ["The man standing at the window is my uncle.", "The man standing by the window is my uncle.", "The man standing near the window is my uncle.", "The man standing at the window is my uncle"], hint: ["noun + -ing.", "ot + -ing."], why: ["The man **standing** at the window is my uncle.", "The man **standing** at the window is my uncle."], tr: "The man standing at the window is my uncle." },
        { id: "pc-e6-q4", kind: "translate", prompt: "Xitoyda ishlab chiqarilgan telefonlar arzon.", accepted: ["Phones made in China are cheap.", "The phones made in China are cheap.", "Phones produced in China are cheap.", "The phones produced in China are cheap."], hint: ["noun + V3.", "ot + V3."], why: ["Phones **made** in China are cheap.", "Phones **made** in China are cheap."], tr: "Phones made in China are cheap." },
      ],
    },
    {
      id: "pc-e7",
      title: ["Mixed practice", "Aralash mashq"],
      instr: ["Type the right form of the verb.", "Feʼlning toʻgʻri shaklini yozing."],
      questions: [
        { id: "pc-e7-q1", kind: "type", prompt: "___ (look) out of the window, I saw it was snowing.", accepted: ["Looking"], hint: ["Active, same time.", "Aniq, bir vaqtda."], why: ["**Looking**.", "**Looking**."], tr: "Derazadan qarab, qor yogʻayotganini koʻrdim." },
        { id: "pc-e7-q2", kind: "type", prompt: "___ (invite) to the wedding, we bought a present.", accepted: ["Having been invited", "Invited"], hint: ["We were invited (passive), before buying.", "Bizni taklif qilishdi (majhul), sotib olishdan oldin."], why: ["**Having been invited** / **Invited**.", "**Having been invited** / **Invited**."], tr: "Toʻyga taklif qilinganimiz uchun sovgʻa sotib oldik." },
        { id: "pc-e7-q3", kind: "type", prompt: "The bridge ___ (build) last year has already got cracks.", accepted: ["built"], hint: ["Passive → V3.", "Majhul → V3."], why: ["**built**.", "**built**."], tr: "Oʻtgan yili qurilgan koʻprikda allaqachon yoriqlar paydo boʻldi." },
        { id: "pc-e7-q4", kind: "type", prompt: "___ (lose) my phone, I couldn't call anyone.", accepted: ["Having lost"], hint: ["Earlier action.", "Oldingi harakat."], why: ["**Having lost**.", "**Having lost**."], tr: "Telefonimni yoʻqotib qoʻyib, hech kimga qoʻngʻiroq qila olmadim." },
        { id: "pc-e7-q5", kind: "type", prompt: "Students ___ (hope) to study abroad need good English.", accepted: ["hoping"], hint: ["who hope → -ing.", "who hope → -ing."], why: ["**hoping**.", "**hoping**."], tr: "Chet elda oʻqishni umid qilgan talabalarga yaxshi ingliz tili kerak." },
        { id: "pc-e7-q6", kind: "type", prompt: "Before ___ (leave) the house, check that the gas is off.", accepted: ["leaving"], hint: ["before + -ing.", "before + -ing."], why: ["Before **leaving**.", "Before **leaving**."], tr: "Uydan chiqishdan oldin gaz oʻchirilganini tekshiring." },
      ],
    },
  ],
};
