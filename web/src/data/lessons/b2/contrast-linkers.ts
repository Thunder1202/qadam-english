import type { Lesson } from "../../../lib/types";

/* B2 · Lesson 11 · Contrast: although / even though / though, despite / in spite of, however / nevertheless, while / whereas, but. */

export const lesson: Lesson = {
  id: "b2-contrast-linkers",
  n: 11,
  title: ["Contrast: although, despite, however", "Zidlik: although, despite, however"],
  summary: [
    "Show contrast like a B2 writer: ***Although** it was raining, we went out. **Despite** the rain, we went out. It was raining. **However**, we went out.*",
    "B2 darajasida zidlikni koʻrsatasiz: *Although it was raining, we went out. Despite the rain, we went out. It was raining. However, we went out.*",
  ],

  glossary: {
    contrast: "zidlik, qarama-qarshilik",
    linker: "bogʻlovchi soʻz",
    clause: "gap qismi (ega + kesim)",
    "noun phrase": "ot birikmasi",
    nevertheless: "shunga qaramay",
    whereas: "holbuki, … esa",
  },

  sections: [
    {
      id: "what",
      title: ["What is it? (the big idea)", "Bu nima? (asosiy gʻoya)"],
      blocks: [
        { t: "words", items: [["contrast", "zidlik"], ["linker", "bogʻlovchi soʻz"], ["clause", "gap qismi (ega + kesim)"]] },
        {
          t: "p",
          en: "You know **but**. At B2 you need more ways to show **contrast** (two ideas that surprise each other). The key is **what comes after** the linker: a **clause** (subject + verb), a **noun / -ing**, or a **new sentence**.",
          uz: "Siz **but** ni bilasiz. B2 da **zidlik**ni (bir-biriga zid ikki fikrni) koʻrsatishning boshqa usullari kerak. Asosiysi – bogʻlovchidan **keyin nima kelishi**: **gap qismi** (ega + kesim), **ot / -ing** yoki **yangi gap**.",
        },
        {
          t: "table",
          caption: ["One idea, three ways", "Bitta fikr, uch usul"],
          head: ["Linker", "Example"],
          rows: [
            ["**although** + clause", "**Although** he was tired, he finished the race."],
            ["**despite** + noun / -ing", "**Despite** being tired, he finished the race."],
            ["**However,** + new sentence", "He was tired. **However**, he finished the race."],
          ],
        },
      ],
    },
    {
      id: "built",
      title: ["How it's built", "Qanday tuziladi"],
      blocks: [
        {
          t: "table",
          head: ["Linker", "Followed by", "Example"],
          rows: [
            ["although / even though / though", "subject + verb", "**Even though** I studied, I failed."],
            ["despite / in spite of", "noun, -ing, *the fact that* + clause", "**In spite of** the cold, they swam."],
            ["however / nevertheless", "a new sentence (with a comma)", "It's expensive. **Nevertheless**, I'll buy it."],
            ["while / whereas", "clause (comparing two things)", "I like tea, **whereas** my sister prefers coffee."],
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**despite has no of; in spite has of.** *despite ~~of~~ the rain* / *in spite **of** the rain*.",
          uz: "**despite dan keyin of yoʻq; in spite dan keyin of bor.** *despite the rain / in spite of the rain*.",
        },
      ],
    },
    {
      id: "forms",
      title: ["Position and commas", "Oʻrni va vergullar"],
      blocks: [
        {
          t: "p",
          en: "**although / despite** can start the sentence or come in the middle. If they start it, put a comma after the first part: ***Although** it was late, we kept working.* / *We kept working **although** it was late.*",
          uz: "**although / despite** gap boshida yoki oʻrtasida kelishi mumkin. Boshida kelsa, birinchi qismdan keyin vergul qoʻying: *Although it was late, we kept working. / We kept working although it was late.*",
        },
        {
          t: "p",
          en: "**however** usually starts a new sentence and has a comma: *The test was hard. **However**, everyone passed.* It can also go in the middle: *The test, **however**, was easy.*",
          uz: "**however** odatda yangi gapni boshlaydi va undan keyin vergul qoʻyiladi: *The test was hard. However, everyone passed.* Oʻrtada ham kelishi mumkin: *The test, however, was easy.*",
        },
        {
          t: "note",
          tone: "tip",
          en: "**though** at the end of a sentence (informal) = however: *The food was cold. It was cheap, **though**.*",
          uz: "Gap oxiridagi **though** (norasmiy) = however: *The food was cold. It was cheap, though.*",
        },
      ],
    },
    {
      id: "more",
      title: ["despite the fact that", "despite the fact that"],
      blocks: [
        {
          t: "p",
          en: "To use **despite / in spite of** with a clause, add **the fact that**: ***Despite the fact that** she was ill, she came to work.* (= Although she was ill…)",
          uz: "**despite / in spite of** ni gap qismi bilan ishlatish uchun **the fact that** qoʻshing: *Despite the fact that she was ill, she came to work.* (= Although she was ill…)",
        },
        {
          t: "table",
          head: ["Wrong", "Right"],
          rows: [
            ["~~Despite it was cold~~, we went out.", "**Despite the cold** / **Despite it being cold** / **Despite the fact that it was cold**, we went out."],
            ["~~Although the rain~~, we went out.", "**Although it was raining**, we went out."],
          ],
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
          en: "**Don't use although and but together.** *~~Although~~ he is rich, ~~but~~ he is unhappy.* Choose one: *Although he is rich, he is unhappy.* / *He is rich, but he is unhappy.*",
          uz: "**although va but ni birga ishlatmang.** Bittasini tanlang: *Although he is rich, he is unhappy.* / *He is rich, but he is unhappy.* (Oʻzbekchada *…sa ham, lekin…* deyiladi, inglizchada esa bunday emas!)",
        },
        {
          t: "p",
          en: "**even though** is stronger than *although*: *She went out **even though** she had a fever.*",
          uz: "**even though** *although* dan kuchliroq: *She went out even though she had a fever.*",
        },
        {
          t: "p",
          en: "**however** is not a conjunction: you can't join two clauses with only a comma. *It was late, ~~however~~ we stayed.* → *It was late; **however**, we stayed.* or *It was late. **However**, …*",
          uz: "**however** bogʻlovchi emas: ikki qismni faqat vergul bilan bogʻlab boʻlmaydi. → *It was late; however, we stayed.* yoki *It was late. However, …*",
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
            "**Essays (both sides):** *Some people love social media. However, others think it is harmful.*",
            "**Comparing:** *Tashkent is big, whereas Khiva is small.*",
            "**Surprising results:** *Despite training hard, they lost the final.*",
          ],
          uz: [
            "**Insholar (ikki tomon):** *Some people love social media. However, others think it is harmful.*",
            "**Solishtirish:** *Tashkent is big, whereas Khiva is small.*",
            "**Kutilmagan natijalar:** *Despite training hard, they lost the final.*",
          ],
        },
      ],
    },
    {
      id: "signals",
      title: ["Choosing the linker", "Bogʻlovchini tanlash"],
      blocks: [
        {
          t: "table",
          head: ["After the gap you see…", "Use"],
          rows: [
            ["subject + verb (*it was raining*)", "although / even though / though"],
            ["a noun or -ing (*the rain*, *being tired*)", "despite / in spite of"],
            ["a full stop before, comma after", "However, / Nevertheless,"],
            ["two different things compared", "while / whereas"],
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
            ["charchagan **boʻlsa ham**", "**although** he was tired", "No *but* after it."],
            ["yomgʻir**ga qaramay**", "**despite** the rain", "Noun after despite."],
            ["**Biroq / Ammo**, …", "**However**, …", "New sentence + comma."],
            ["men choy ichaman, akam **esa** qahva", "I drink tea, **whereas** my brother drinks coffee", "*…esa* (comparing) = whereas / while."],
          ],
        },
      ],
    },
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Keng tarqalgan xatolar va ular nega xato"],
      blocks: [
        { t: "mistake", wrong: "Although it was cold, but we swam.", right: "Although it was cold, we swam.", why: ["Not *although* + *but* together.", "*although* va *but* birga emas."] },
        { t: "mistake", wrong: "Despite of the traffic, we arrived on time.", right: "**Despite** the traffic, we arrived on time.", why: ["despite (no of).", "despite (of yoʻq)."] },
        { t: "mistake", wrong: "Despite it was late, they continued.", right: "**Although** it was late, they continued.", why: ["Clause → although.", "Gap qismi → although."] },
        { t: "mistake", wrong: "In spite of be ill, she went to school.", right: "In spite of **being** ill, she went to school.", why: ["in spite of + -ing.", "in spite of + -ing."] },
      ],
    },
    {
      id: "summary",
      title: ["Summary: cheat sheet", "Xulosa: qisqa eslatma"],
      blocks: [
        {
          t: "table",
          head: ["Linker", "+"],
          rows: [
            ["although / even though / though", "clause"],
            ["despite / in spite of", "noun / -ing / the fact that + clause"],
            ["However, / Nevertheless,", "new sentence"],
            ["while / whereas", "clause (comparison)"],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "Look at what comes after: clause, noun, or a new sentence.",
            "although + clause; despite + noun / -ing.",
            "despite (no of) = in spite of.",
            "Never *although … but*.",
            "However starts a new sentence and takes a comma.",
          ],
          uz: [
            "Keyin nima kelishiga qarang: gap qismi, ot yoki yangi gap.",
            "although + gap qismi; despite + ot / -ing.",
            "despite (of siz) = in spite of.",
            "Hech qachon *although … but* emas.",
            "However yangi gapni boshlaydi va vergul oladi.",
          ],
        },
      ],
    },
  ],

  exercises: [
    {
      id: "cl-e1",
      title: ["although or despite?", "although mi yoki despite mi?"],
      instr: ["Choose the right linker.", "Toʻgʻri bogʻlovchini tanlang."],
      questions: [
        { id: "cl-e1-q1", kind: "choose", prompt: "___ it was snowing, the match went ahead.", options: ["Although", "Despite", "However"], accepted: ["Although", "Even though", "Though"], hint: ["After the gap: subject + verb.", "Boʻshliqdan keyin: ega + kesim."], why: ["Clause → **Although**.", "Gap qismi → **Although**."], tr: "Qor yogʻayotgan boʻlsa ham, oʻyin oʻtkazildi." },
        { id: "cl-e1-q2", kind: "choose", prompt: "___ the snow, the match went ahead.", options: ["Despite", "Although", "However"], accepted: ["Despite", "In spite of"], hint: ["After the gap: a noun.", "Boʻshliqdan keyin: ot."], why: ["Noun → **Despite**.", "Ot → **Despite**."], tr: "Qorga qaramay, oʻyin oʻtkazildi." },
        { id: "cl-e1-q3", kind: "choose", prompt: "She passed ___ not studying much.", options: ["despite", "although", "however"], accepted: ["despite", "in spite of"], hint: ["After the gap: -ing.", "Boʻshliqdan keyin: -ing."], why: ["-ing → **despite**.", "-ing → **despite**."], tr: "Koʻp oʻqimaganiga qaramay, u imtihondan oʻtdi." },
        { id: "cl-e1-q4", kind: "choose", prompt: "The hotel was lovely. ___, it was too far from the beach.", options: ["However", "Although", "Despite"], accepted: ["However", "Nevertheless"], hint: ["New sentence + comma.", "Yangi gap + vergul."], why: ["**However**,", "**However**,"], tr: "Mehmonxona juda yoqimli edi. Biroq u plyajdan juda uzoq edi." },
        { id: "cl-e1-q5", kind: "choose", prompt: "I love winter, ___ my sister hates it.", options: ["whereas", "despite", "however"], accepted: ["whereas", "while"], hint: ["Comparing two people.", "Ikki kishini solishtirish."], why: ["**whereas**.", "**whereas**."], tr: "Men qishni yaxshi koʻraman, singlim esa uni yomon koʻradi." },
        { id: "cl-e1-q6", kind: "choose", prompt: "In spite ___ the noise, the baby slept.", options: ["of", "the", "that"], accepted: ["of"], hint: ["in spite …", "in spite …"], why: ["in spite **of**.", "in spite **of**."], tr: "Shovqinga qaramay, chaqaloq uxladi." },
        { id: "cl-e1-q7", kind: "choose", prompt: "___ he's very rich, he lives in a small flat.", options: ["Even though", "Despite", "In spite of"], accepted: ["Even though", "Although", "Though"], hint: ["A clause follows.", "Gap qismi keladi."], why: ["**Even though**.", "**Even though**."], tr: "U juda boy boʻlsa ham, kichkina kvartirada yashaydi." },
      ],
    },
    {
      id: "cl-e2",
      title: ["Complete the sentence", "Gapni toʻldiring"],
      instr: ["Type one linker.", "Bitta bogʻlovchi yozing."],
      questions: [
        { id: "cl-e2-q1", kind: "type", prompt: "___ the bad weather, we enjoyed the trip.", accepted: ["Despite", "In spite of"], hint: ["A noun follows.", "Ot keladi."], why: ["**Despite** / **In spite of**.", "**Despite** / **In spite of**."], tr: "Yomon ob-havoga qaramay, sayohatdan zavqlandik." },
        { id: "cl-e2-q2", kind: "type", prompt: "___ I'd never met him, I knew who he was.", accepted: ["Although", "Even though", "Though"], hint: ["A clause follows.", "Gap qismi keladi."], why: ["**Although**.", "**Although**."], tr: "U bilan hech uchrashmagan boʻlsam ham, kimligini bilardim." },
        { id: "cl-e2-q3", kind: "type", prompt: "The plan sounds good. ___, it will be expensive.", accepted: ["However", "Nevertheless"], hint: ["Start of a new sentence + comma.", "Yangi gap boshi + vergul."], why: ["**However**,", "**However**,"], tr: "Reja yaxshi eshitiladi. Biroq u qimmatga tushadi." },
        { id: "cl-e2-q4", kind: "type", prompt: "Despite the ___ that he was injured, he played the whole game.", accepted: ["fact"], hint: ["despite the … that + clause.", "despite the … that + gap qismi."], why: ["the **fact** that.", "the **fact** that."], tr: "Jarohatlanganiga qaramay, u butun oʻyinni oʻynadi." },
        { id: "cl-e2-q5", kind: "type", prompt: "Some students prefer mornings, ___ others work better at night.", accepted: ["whereas", "while"], hint: ["Comparing two groups.", "Ikki guruhni solishtirish."], why: ["**whereas** / **while**.", "**whereas** / **while**."], tr: "Baʼzi oʻquvchilar ertalabni afzal koʻradi, boshqalari esa kechasi yaxshiroq ishlaydi." },
        { id: "cl-e2-q6", kind: "type", prompt: "The film was long. I enjoyed it, ___. (informal, at the end)", accepted: ["though"], hint: ["One word at the end = however.", "Oxiridagi bitta soʻz = however."], why: ["…, **though**.", "…, **though**."], tr: "Film uzun edi. Baribir menga yoqdi." },
      ],
    },
    {
      id: "cl-e3",
      title: ["Rewrite the sentence", "Gapni qayta yozing"],
      instr: ["Type the missing words.", "Tushib qolgan soʻzlarni yozing."],
      questions: [
        { id: "cl-e3-q1", kind: "type", prompt: "Although it was raining, we played. → Despite ___, we played.", accepted: ["the rain", "it raining", "the rainy weather"], hint: ["Noun or -ing.", "Ot yoki -ing."], why: ["Despite **the rain**.", "Despite **the rain**."], tr: "Yomgʻirga qaramay, biz oʻynadik." },
        { id: "cl-e3-q2", kind: "type", prompt: "Despite being tired, she continued. → Although she ___, she continued.", accepted: ["was tired"], hint: ["subject + verb.", "ega + kesim."], why: ["Although she **was tired**.", "Although she **was tired**."], tr: "Charchagan boʻlsa ham, u davom etdi." },
        { id: "cl-e3-q3", kind: "type", prompt: "He is clever, but he is lazy. → Although he ___, he is lazy.", accepted: ["is clever", "'s clever"], hint: ["subject + verb.", "ega + kesim."], why: ["Although he **is clever**.", "Although he **is clever**."], tr: "U aqlli boʻlsa ham, dangasa." },
        { id: "cl-e3-q4", kind: "type", prompt: "Although she has a lot of money, she's unhappy. → In spite of ___ a lot of money, she's unhappy.", accepted: ["having"], hint: ["-ing.", "-ing."], why: ["In spite of **having**.", "In spite of **having**."], tr: "Pullari koʻp boʻlishiga qaramay, u baxtsiz." },
        { id: "cl-e3-q5", kind: "type", prompt: "Although the price was high, we bought it. → Despite ___ price, we bought it.", accepted: ["the high"], hint: ["the + adjective + noun.", "the + sifat + ot."], why: ["Despite **the high** price.", "Despite **the high** price."], tr: "Narx baland boʻlishiga qaramay, biz uni sotib oldik." },
        { id: "cl-e3-q6", kind: "order", prompt: "the / despite / traffic, / on time / we / arrived", words: ["Despite", "the", "traffic,", "we", "arrived", "on time"], accepted: ["Despite the traffic, we arrived on time.", "Despite the traffic, we arrived on time"], hint: ["Despite + noun, clause.", "Despite + ot, gap qismi."], why: ["**Despite the traffic, we arrived on time.**", "**Despite the traffic, we arrived on time.**"], tr: "Tirbandlikka qaramay, oʻz vaqtida yetib keldik." },
      ],
    },
    {
      id: "cl-e4",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing."],
      questions: [
        { id: "cl-e4-q1", kind: "mistake", prompt: "Despite it was expensive, I bought the jacket.", badIndex: 0, accepted: ["Although", "Even though", "Though"], hint: ["A clause follows.", "Gap qismi keladi."], why: ["***Although** it was expensive*.", "*Although it was expensive*."], tr: "Qimmat boʻlsa ham, kurtkani sotib oldim." },
        { id: "cl-e4-q2", kind: "mistake", prompt: "Although the heat, we walked to the museum.", badIndex: 0, accepted: ["Despite", "In spite of"], hint: ["A noun follows.", "Ot keladi."], why: ["***Despite** the heat*.", "*Despite the heat*."], tr: "Issiqqa qaramay, muzeyga piyoda bordik." },
        { id: "cl-e4-q3", kind: "mistake", prompt: "In spite of feel sick, he went to work.", badIndex: 3, accepted: ["feeling"], hint: ["in spite of + -ing.", "in spite of + -ing."], why: ["*In spite of **feeling***.", "*In spite of feeling*."], tr: "Oʻzini yomon his qilganiga qaramay, u ishga ketdi." },
        { id: "cl-e4-q4", kind: "mistake", prompt: "She is very kind. Although, she can be strict.", badIndex: 4, accepted: ["However", "However,", "Nevertheless", "Nevertheless,"], hint: ["A new sentence + comma.", "Yangi gap + vergul."], why: ["***However**, she can be strict*.", "*However, she can be strict*."], tr: "U juda mehribon. Biroq u qattiqqoʻl ham boʻlishi mumkin." },
        { id: "cl-e4-q5", kind: "mistake", prompt: "I like football, despite my brother prefers tennis.", badIndex: 3, accepted: ["whereas", "while"], hint: ["Comparing two people.", "Ikki kishini solishtirish."], why: ["*…, **whereas** my brother prefers tennis*.", "*…, whereas my brother prefers tennis*."], tr: "Men futbolni yoqtiraman, akam esa tennisni afzal koʻradi." },
        { id: "cl-e4-q6", kind: "rightwrong", prompt: "Although he trained every day, but he didn't win.", accepted: ["wrong"], hint: ["although + but?", "although + but?"], why: ["→ *Although he trained every day, he didn't win.*", "→ *Although he trained every day, he didn't win.*"], tr: "Har kuni mashq qilgan boʻlsa ham, u gʻolib chiqmadi." },
      ],
    },
    {
      id: "cl-e5",
      title: ["Right or wrong?", "Toʻgʻrimi yoki xato?"],
      instr: ["Is the sentence correct?", "Gap toʻgʻrimi?"],
      questions: [
        { id: "cl-e5-q1", kind: "rightwrong", prompt: "Despite of the rain, they went for a walk.", accepted: ["wrong"], hint: ["despite + of?", "despite + of?"], why: ["→ *Despite the rain* / *In spite of the rain*.", "→ *Despite the rain* / *In spite of the rain*."], tr: "Yomgʻirga qaramay, ular sayrga chiqishdi." },
        { id: "cl-e5-q2", kind: "rightwrong", prompt: "Even though she was nervous, she gave a great speech.", accepted: ["right"], hint: ["even though + clause?", "even though + gap qismi?"], why: ["Correct.", "Toʻgʻri."], tr: "Hayajonlangan boʻlsa ham, u ajoyib nutq soʻzladi." },
        { id: "cl-e5-q3", kind: "rightwrong", prompt: "The test was difficult. However, most students passed.", accepted: ["right"], hint: ["New sentence + comma?", "Yangi gap + vergul?"], why: ["Correct.", "Toʻgʻri."], tr: "Test qiyin edi. Biroq koʻpchilik oʻquvchilar oʻtdi." },
        { id: "cl-e5-q4", kind: "rightwrong", prompt: "Despite the fact that it was late, the shop was open.", accepted: ["right"], hint: ["despite the fact that + clause?", "despite the fact that + gap qismi?"], why: ["Correct.", "Toʻgʻri."], tr: "Kech boʻlishiga qaramay, doʻkon ochiq edi." },
        { id: "cl-e5-q5", kind: "rightwrong", prompt: "Although his injury, he finished the marathon.", accepted: ["wrong"], hint: ["although + noun?", "although + ot?"], why: ["→ *Despite his injury…*", "→ *Despite his injury…*"], tr: "Jarohatiga qaramay, u marafonni yakunladi." },
        { id: "cl-e5-q6", kind: "rightwrong", prompt: "My dad is tall, whereas my mum is quite short.", accepted: ["right"], hint: ["whereas for comparing?", "Solishtirish uchun whereas?"], why: ["Correct.", "Toʻgʻri."], tr: "Dadam baland boʻyli, onam esa ancha past." },
      ],
    },
    {
      id: "cl-e6",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English.", "Gapni ingliz tilida yozing."],
      questions: [
        { id: "cl-e6-q1", kind: "translate", prompt: "Charchagan boʻlsam ham, ishni tugatdim.", accepted: ["Although I was tired, I finished the work.", "Even though I was tired, I finished the work.", "Although I was tired, I finished the job.", "Even though I was tired, I finished the job.", "Though I was tired, I finished the work.", "I finished the work although I was tired.", "Although I was tired, I finished my work."], hint: ["Although + clause, clause.", "Although + gap qismi, gap qismi."], why: ["**Although** I was tired, I finished the work.", "**Although** I was tired, I finished the work."], tr: "Although I was tired, I finished the work." },
        { id: "cl-e6-q2", kind: "translate", prompt: "Yomgʻirga qaramay, biz futbol oʻynadik.", accepted: ["Despite the rain, we played football.", "In spite of the rain, we played football.", "We played football despite the rain.", "We played football in spite of the rain."], hint: ["Despite + noun.", "Despite + ot."], why: ["**Despite** the rain, we played football.", "**Despite** the rain, we played football."], tr: "Despite the rain, we played football." },
        { id: "cl-e6-q3", kind: "translate", prompt: "Telefon qimmat. Biroq u juda yaxshi.", accepted: ["The phone is expensive. However, it is very good.", "The phone is expensive. However, it's very good.", "The phone is expensive. However, it is really good.", "The phone is expensive. Nevertheless, it is very good."], hint: ["… . However, …", "… . However, …"], why: ["The phone is expensive. **However**, it is very good.", "The phone is expensive. **However**, it is very good."], tr: "The phone is expensive. However, it is very good." },
        { id: "cl-e6-q4", kind: "translate", prompt: "Men choyni yaxshi koʻraman, akam esa qahvani.", accepted: ["I like tea, whereas my brother likes coffee.", "I love tea, whereas my brother loves coffee.", "I like tea, while my brother likes coffee.", "I love tea, while my brother loves coffee.", "I like tea, whereas my brother prefers coffee.", "I like tea, whereas my brother likes coffee"], hint: ["…, whereas …", "…, whereas …"], why: ["I like tea, **whereas** my brother likes coffee.", "I like tea, **whereas** my brother likes coffee."], tr: "I like tea, whereas my brother likes coffee." },
      ],
    },
    {
      id: "cl-e7",
      title: ["Mixed practice", "Aralash mashq"],
      instr: ["Choose the best linker.", "Eng mos bogʻlovchini tanlang."],
      questions: [
        { id: "cl-e7-q1", kind: "choose", prompt: "___ his age, my grandfather still runs every morning.", options: ["Despite", "Although", "However"], accepted: ["Despite", "In spite of"], hint: ["A noun follows.", "Ot keladi."], why: ["**Despite**.", "**Despite**."], tr: "Yoshiga qaramay, bobom hali ham har kuni ertalab yuguradi." },
        { id: "cl-e7-q2", kind: "choose", prompt: "Social media helps us stay in touch. ___, it can be addictive.", options: ["Nevertheless", "Although", "Despite"], accepted: ["Nevertheless", "However"], hint: ["New sentence + comma.", "Yangi gap + vergul."], why: ["**Nevertheless**,", "**Nevertheless**,"], tr: "Ijtimoiy tarmoqlar aloqada boʻlishga yordam beradi. Shunga qaramay, ular qaramlikka olib kelishi mumkin." },
        { id: "cl-e7-q3", kind: "choose", prompt: "We enjoyed the concert ___ the terrible seats.", options: ["in spite of", "although", "however"], accepted: ["in spite of", "despite"], hint: ["A noun follows.", "Ot keladi."], why: ["**in spite of**.", "**in spite of**."], tr: "Yomon oʻrindiqlarga qaramay, konsertdan zavqlandik." },
        { id: "cl-e7-q4", kind: "choose", prompt: "___ we left early, we missed the train.", options: ["Even though", "Despite", "However"], accepted: ["Even though", "Although", "Though"], hint: ["A clause follows.", "Gap qismi keladi."], why: ["**Even though**.", "**Even though**."], tr: "Erta chiqqan boʻlsak ham, poyezddan qolib ketdik." },
        { id: "cl-e7-q5", kind: "choose", prompt: "The north is cold and rainy, ___ the south is hot and dry.", options: ["while", "despite", "however"], accepted: ["while", "whereas"], hint: ["Comparing two places.", "Ikki joyni solishtirish."], why: ["**while**.", "**while**."], tr: "Shimol sovuq va yomgʻirli, janub esa issiq va quruq." },
        { id: "cl-e7-q6", kind: "choose", prompt: "She got the job ___ having no experience.", options: ["despite", "although", "whereas"], accepted: ["despite", "in spite of"], hint: ["-ing follows.", "-ing keladi."], why: ["**despite**.", "**despite**."], tr: "Tajribasi boʻlmasa ham, u ishga qabul qilindi." },
      ],
    },
  ],
};
