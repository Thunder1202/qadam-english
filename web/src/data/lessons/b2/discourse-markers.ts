import type { Lesson } from "../../../lib/types";

/* B2 · Lesson 18 · Discourse markers: adding, contrast, cause/result, sequencing, giving examples, opinion, summarising (written and spoken). */

export const lesson: Lesson = {
  id: "b2-discourse-markers",
  n: 18,
  title: ["Discourse markers", "Nutq bogʻlovchilari"],
  summary: [
    "Connect ideas in essays and speech: ***Firstly**, … **Moreover**, … **As a result**, … **For instance**, … **In conclusion**, …*",
    "Insho va nutqda fikrlarni bogʻlaysiz: *Firstly, … Moreover, … As a result, … For instance, … In conclusion, …*",
  ],

  glossary: {
    "discourse marker": "nutq bogʻlovchisi",
    moreover: "bundan tashqari",
    therefore: "shuning uchun",
    "as a result": "natijada",
    "for instance": "masalan",
    "in conclusion": "xulosa qilib aytganda",
    "on the other hand": "boshqa tomondan",
  },

  sections: [
    {
      id: "what",
      title: ["What is it? (the big idea)", "Bu nima? (asosiy gʻoya)"],
      blocks: [
        { t: "words", items: [["discourse marker", "nutq bogʻlovchisi"], ["paragraph", "xatboshi"]] },
        {
          t: "p",
          en: "**Discourse markers** are words and phrases that **guide the reader** through your ideas: they show you are adding, contrasting, giving a reason or a result, an example, or a conclusion. At B2, good linking is a big part of your writing score.",
          uz: "**Nutq bogʻlovchilari** – oʻquvchini fikrlaringiz boʻylab **yoʻnaltiruvchi** soʻz va iboralar: ular qoʻshayotganingizni, zidlik, sabab yoki natija, misol yoki xulosa berayotganingizni koʻrsatadi. B2 da yaxshi bogʻlash yozma ish bahosining katta qismi.",
        },
        {
          t: "example",
          en: "Phones help us stay in touch. **However**, they can be addictive. **For example**, many teens check them 100 times a day. **Therefore**, we should use them carefully.",
          uz: "Telefonlar aloqada boʻlishga yordam beradi. Biroq ular qaramlikka olib kelishi mumkin. Masalan, koʻp oʻsmirlar ularni kuniga 100 marta tekshiradi. Shuning uchun ulardan ehtiyotkorlik bilan foydalanishimiz kerak.",
          why: ["contrast → example → result. The reader always knows where you are going.", "zidlik → misol → natija. Oʻquvchi doim qayerga ketayotganingizni biladi."],
        },
      ],
    },
    {
      id: "built",
      title: ["How it's built: the groups", "Qanday tuziladi: guruhlar"],
      blocks: [
        {
          t: "table",
          head: ["Job", "Markers"],
          rows: [
            ["**adding**", "moreover, furthermore, in addition, what's more, besides"],
            ["**contrast**", "however, nevertheless, on the other hand, in contrast"],
            ["**result**", "therefore, as a result, consequently, so"],
            ["**example**", "for example, for instance, such as"],
            ["**order**", "firstly, secondly, finally, to begin with"],
            ["**opinion**", "in my opinion, personally, as far as I'm concerned"],
            ["**conclusion**", "in conclusion, to sum up, overall, all in all"],
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**Most markers start a sentence and take a comma:** *Moreover, … Therefore, … As a result, …* (**such as** is different: it comes before a noun with no comma: *fruit **such as** apples*).",
          uz: "**Koʻpchilik bogʻlovchilar gapni boshlaydi va vergul oladi:** *Moreover, … Therefore, … As a result, …* (**such as** boshqacha: otdan oldin vergulsiz keladi: *fruit such as apples*).",
        },
      ],
    },
    {
      id: "forms",
      title: ["Formal and informal", "Rasmiy va norasmiy"],
      blocks: [
        {
          t: "table",
          head: ["Formal (essays, reports)", "Informal (speaking, messages)"],
          rows: [
            ["Moreover / Furthermore", "Also / Plus / What's more"],
            ["However / Nevertheless", "But / Still / Anyway"],
            ["Therefore / Consequently", "So"],
            ["In conclusion / To sum up", "So basically / Anyway"],
            ["Regarding / As for", "About / By the way"],
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "**Don't start a formal essay sentence with *And*, *But* or *So*.** Use *In addition*, *However*, *Therefore*.",
          uz: "**Rasmiy insho gapini *And*, *But* yoki *So* bilan boshlamang.** *In addition*, *However*, *Therefore* ishlating.",
        },
      ],
    },
    {
      id: "more",
      title: ["Spoken markers", "Ogʻzaki bogʻlovchilar"],
      blocks: [
        { t: "words", items: [["actually", "aslida"], ["anyway", "nima boʻlganda ham, xullas"], ["by the way", "aytgancha"]] },
        {
          t: "table",
          head: ["Marker", "Job", "Example"],
          rows: [
            ["**actually**", "correcting / surprising", "\"Is she 20?\" \"**Actually**, she's 25.\""],
            ["**anyway**", "changing topic / back to the point", "**Anyway**, what time is the match?"],
            ["**by the way**", "a new, extra topic", "**By the way**, Ali called."],
            ["**I mean**", "explaining again", "It was bad. **I mean**, really bad."],
            ["**to be honest**", "an honest opinion", "**To be honest**, I didn't like it."],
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
          en: "**actually ≠ now.** *Actually* means 'in fact', not 'currently'. *~~Actually~~ **Currently** I live in Tashkent.* (Uzbek / Russian *aktual* is a false friend.)",
          uz: "**actually ≠ hozir.** *Actually* 'aslida' degani, 'hozirda' emas. *Currently I live in Tashkent.* (*aktual* – yolgʻon doʻst soʻz.)",
        },
        {
          t: "p",
          en: "**on the other hand** usually needs a first side: *(On the one hand,) cities are exciting. **On the other hand**, they are noisy.* Don't use it for simple contrast with no 'two sides'.",
          uz: "**on the other hand** odatda birinchi tomonni talab qiladi: *(On the one hand,) cities are exciting. On the other hand, they are noisy.* 'Ikki tomon' boʻlmagan oddiy zidlik uchun ishlatmang.",
        },
        {
          t: "p",
          en: "**Don't overuse them.** One marker every 2–3 sentences is enough. Too many sounds unnatural.",
          uz: "**Ortiqcha ishlatmang.** Har 2–3 gapda bitta bogʻlovchi yetarli. Juda koʻpi tabiiy eshitilmaydi.",
        },
      ],
    },
    {
      id: "use",
      title: ["When we use it: an essay plan", "Qachon ishlatamiz: insho rejasi"],
      blocks: [
        {
          t: "steps",
          title: ["A B2 opinion essay", "B2 fikr inshosi"],
          en: [
            "**Introduction:** *Nowadays, … In my opinion, …*",
            "**Body 1:** *Firstly, … For instance, … Moreover, …*",
            "**Body 2:** *On the other hand, … However, … As a result, …*",
            "**Conclusion:** *In conclusion, … Overall, I believe that …*",
          ],
          uz: [
            "**Kirish:** *Nowadays, … In my opinion, …*",
            "**Asosiy qism 1:** *Firstly, … For instance, … Moreover, …*",
            "**Asosiy qism 2:** *On the other hand, … However, … As a result, …*",
            "**Xulosa:** *In conclusion, … Overall, I believe that …*",
          ],
        },
      ],
    },
    {
      id: "signals",
      title: ["Which marker?", "Qaysi bogʻlovchi?"],
      blocks: [
        {
          t: "table",
          head: ["The next sentence…", "Use"],
          rows: [
            ["adds another point in the same direction", "Moreover / In addition"],
            ["goes against the last one", "However / Nevertheless"],
            ["is the result of the last one", "Therefore / As a result"],
            ["is an example", "For example / For instance"],
            ["ends the text", "In conclusion / To sum up"],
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
          head: ["Uzbek", "English"],
          rows: [
            ["bundan tashqari", "moreover, in addition"],
            ["biroq, ammo", "however"],
            ["shuning uchun", "therefore"],
            ["natijada", "as a result"],
            ["masalan", "for example, for instance"],
            ["birinchidan / ikkinchidan", "firstly / secondly"],
            ["xulosa qilib aytganda", "in conclusion"],
            ["mening fikrimcha", "in my opinion"],
          ],
        },
        {
          t: "p",
          en: "Most markers translate directly. The difference is **punctuation**: in English they are usually followed by a **comma**.",
          uz: "Koʻpchilik bogʻlovchilar toʻgʻridan-toʻgʻri tarjima qilinadi. Farq – **tinish belgilarida**: ingliz tilida ulardan keyin odatda **vergul** qoʻyiladi.",
        },
      ],
    },
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Keng tarqalgan xatolar va ular nega xato"],
      blocks: [
        { t: "mistake", wrong: "In my opinion, I think that school is important.", right: "**In my opinion**, school is important. / **I think** school is important.", why: ["Don't use both: they mean the same.", "Ikkalasini ishlatmang: maʼnosi bir xil."] },
        { t: "mistake", wrong: "The bus was late. Moreover, I missed the start.", right: "The bus was late. **As a result**, I missed the start.", why: ["A result, not an extra point.", "Natija, qoʻshimcha fikr emas."] },
        { t: "mistake", wrong: "I like sports for example football and tennis.", right: "I like sports **such as** football and tennis.", why: ["Before a list of nouns → such as.", "Otlar roʻyxatidan oldin → such as."] },
        { t: "mistake", wrong: "Actually, I am a student at Tashkent University.", right: "**Currently**, I am a student at Tashkent University.", why: ["actually = in fact, not now.", "actually = aslida, hozir emas."] },
      ],
    },
    {
      id: "summary",
      title: ["Summary: cheat sheet", "Xulosa: qisqa eslatma"],
      blocks: [
        {
          t: "table",
          head: ["Job", "Best B2 choice"],
          rows: [
            ["add", "Moreover, / In addition,"],
            ["contrast", "However, / On the other hand,"],
            ["result", "Therefore, / As a result,"],
            ["example", "For instance, / such as"],
            ["conclude", "In conclusion, / To sum up,"],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "Choose the marker by its job: add, contrast, result, example, conclusion.",
            "Start the sentence with it and add a comma.",
            "such as + nouns (no comma before the list).",
            "Formal essays: no And / But / So at the start.",
            "actually = in fact (not *now*).",
          ],
          uz: [
            "Bogʻlovchini vazifasiga qarab tanlang: qoʻshish, zidlik, natija, misol, xulosa.",
            "Gapni u bilan boshlang va vergul qoʻying.",
            "such as + otlar (roʻyxatdan oldin vergul yoʻq).",
            "Rasmiy insho: boshida And / But / So yoʻq.",
            "actually = aslida (*hozir* emas).",
          ],
        },
      ],
    },
  ],

  exercises: [
    {
      id: "dm-e1",
      title: ["What's the job?", "Vazifasi nima?"],
      instr: ["Choose the best marker.", "Eng mos bogʻlovchini tanlang."],
      questions: [
        { id: "dm-e1-q1", kind: "choose", prompt: "Cycling is good for your health. ___, it's good for the environment.", options: ["Moreover", "However", "Therefore"], accepted: ["Moreover", "Furthermore", "In addition"], hint: ["Another good point.", "Yana bir yaxshi fikr."], why: ["Adding → **Moreover**.", "Qoʻshish → **Moreover**."], tr: "Velosiped haydash sogʻliq uchun foydali. Bundan tashqari, u atrof-muhit uchun ham foydali." },
        { id: "dm-e1-q2", kind: "choose", prompt: "The tickets were very expensive. ___, the concert was sold out.", options: ["Nevertheless", "Therefore", "For example"], accepted: ["Nevertheless", "However"], hint: ["Surprising: against the first idea.", "Kutilmagan: birinchi fikrga zid."], why: ["Contrast → **Nevertheless**.", "Zidlik → **Nevertheless**."], tr: "Chiptalar juda qimmat edi. Shunga qaramay, konsert chiptalari tugab qoldi." },
        { id: "dm-e1-q3", kind: "choose", prompt: "It rained all week. ___, the match was cancelled.", options: ["As a result", "Moreover", "For instance"], accepted: ["As a result", "Therefore", "Consequently"], hint: ["What happened because of the rain?", "Yomgʻir tufayli nima boʻldi?"], why: ["Result → **As a result**.", "Natija → **As a result**."], tr: "Butun hafta yomgʻir yogʻdi. Natijada oʻyin bekor qilindi." },
        { id: "dm-e1-q4", kind: "choose", prompt: "Many sports are popular here. ___, football and wrestling.", options: ["For example", "However", "In conclusion"], accepted: ["For example", "For instance"], hint: ["Giving examples.", "Misol keltirish."], why: ["**For example**.", "**For example**."], tr: "Bu yerda koʻp sport turlari mashhur. Masalan, futbol va kurash." },
        { id: "dm-e1-q5", kind: "choose", prompt: "___, I believe that schools should teach more practical skills.", options: ["In conclusion", "For instance", "Moreover"], accepted: ["In conclusion", "To sum up", "Overall"], hint: ["The end of an essay.", "Insho oxiri."], why: ["**In conclusion**.", "**In conclusion**."], tr: "Xulosa qilib aytganda, maktablar koʻproq amaliy koʻnikmalarni oʻrgatishi kerak deb hisoblayman." },
        { id: "dm-e1-q6", kind: "choose", prompt: "City life is exciting. ___, it can be very stressful.", options: ["On the other hand", "Therefore", "For instance"], accepted: ["On the other hand", "However"], hint: ["The other side.", "Boshqa tomon."], why: ["**On the other hand**.", "**On the other hand**."], tr: "Shahar hayoti qiziqarli. Boshqa tomondan, u juda stressli boʻlishi mumkin." },
        { id: "dm-e1-q7", kind: "choose", prompt: "He didn't study. ___, he failed the exam.", options: ["Therefore", "Moreover", "Actually"], accepted: ["Therefore", "As a result", "Consequently"], hint: ["A result.", "Natija."], why: ["**Therefore**.", "**Therefore**."], tr: "U oʻqimadi. Shuning uchun imtihondan yiqildi." },
      ],
    },
    {
      id: "dm-e2",
      title: ["Complete the essay", "Inshoni toʻldiring"],
      instr: ["Type one marker (one or two words).", "Bitta bogʻlovchi yozing (bir yoki ikki soʻz)."],
      questions: [
        { id: "dm-e2-q1", kind: "type", prompt: "___, I will explain the advantages. (= first)", accepted: ["Firstly", "First", "First of all", "To begin with"], hint: ["The first point.", "Birinchi fikr."], why: ["**Firstly**,", "**Firstly**,"], tr: "Birinchidan, afzalliklarini tushuntiraman." },
        { id: "dm-e2-q2", kind: "type", prompt: "Online lessons save time. In ___, they are often cheaper.", accepted: ["addition"], hint: ["In … = also.", "In … = shuningdek."], why: ["In **addition**,", "In **addition**,"], tr: "Onlayn darslar vaqtni tejaydi. Bundan tashqari, ular koʻpincha arzonroq." },
        { id: "dm-e2-q3", kind: "type", prompt: "Some students find them boring. For ___, they miss talking to friends.", accepted: ["instance", "example"], hint: ["For … = for example.", "For … = masalan."], why: ["For **instance**.", "For **instance**."], tr: "Baʼzi oʻquvchilar ularni zerikarli deb biladi. Masalan, ular doʻstlari bilan suhbatlashishni sogʻinishadi." },
        { id: "dm-e2-q4", kind: "type", prompt: "___ the other hand, teachers can't always see if students understand.", accepted: ["On"], hint: ["… the other hand.", "… the other hand."], why: ["**On** the other hand.", "**On** the other hand."], tr: "Boshqa tomondan, oʻqituvchilar oʻquvchilar tushunganini har doim koʻra olmaydi." },
        { id: "dm-e2-q5", kind: "type", prompt: "To ___ up, online lessons have both good and bad sides.", accepted: ["sum"], hint: ["To … up = in conclusion.", "To … up = xulosa qilib."], why: ["To **sum** up.", "To **sum** up."], tr: "Xulosa qilib aytganda, onlayn darslarning yaxshi va yomon tomonlari bor." },
        { id: "dm-e2-q6", kind: "type", prompt: "In my ___, a mix of both is the best solution.", accepted: ["opinion", "view"], hint: ["In my … = I think.", "In my … = menimcha."], why: ["In my **opinion**.", "In my **opinion**."], tr: "Mening fikrimcha, ikkalasining aralashmasi eng yaxshi yechim." },
      ],
    },
    {
      id: "dm-e3",
      title: ["Spoken markers", "Ogʻzaki bogʻlovchilar"],
      instr: ["Choose the best answer.", "Eng toʻgʻri javobni tanlang."],
      questions: [
        { id: "dm-e3-q1", kind: "choose", prompt: "\"Is Malika your sister?\" \"___, she's my cousin.\"", options: ["Actually", "Moreover", "Therefore"], accepted: ["Actually"], hint: ["Correcting someone.", "Kimnidir tuzatish."], why: ["**Actually** = in fact.", "**Actually** = aslida."], tr: "\"Malika singlingmi?\" \"Aslida, u amakimning qizi.\"" },
        { id: "dm-e3-q2", kind: "choose", prompt: "That's all about my trip. ___, how was your weekend?", options: ["Anyway", "For instance", "In addition"], accepted: ["Anyway"], hint: ["Changing the topic.", "Mavzuni oʻzgartirish."], why: ["**Anyway**.", "**Anyway**."], tr: "Sayohatim haqida shu. Xullas, dam olish kunlaringiz qanday oʻtdi?" },
        { id: "dm-e3-q3", kind: "choose", prompt: "I'll see you at six. ___, Aziz is coming too.", options: ["By the way", "As a result", "In conclusion"], accepted: ["By the way"], hint: ["A new, extra piece of news.", "Yangi, qoʻshimcha xabar."], why: ["**By the way**.", "**By the way**."], tr: "Soat oltida koʻrishamiz. Aytgancha, Aziz ham keladi." },
        { id: "dm-e3-q4", kind: "choose", prompt: "___, I didn't enjoy the film. It was too long.", options: ["To be honest", "For example", "Firstly"], accepted: ["To be honest", "Honestly"], hint: ["An honest opinion.", "Samimiy fikr."], why: ["**To be honest**.", "**To be honest**."], tr: "Rostini aytsam, film menga yoqmadi. U juda uzun edi." },
        { id: "dm-e3-q5", kind: "choose", prompt: "___, I live in Tashkent, but I'm moving next year.", options: ["Currently", "Actually", "Anyway"], accepted: ["Currently", "At the moment", "At present"], hint: ["= now (careful: not *actually*).", "= hozir (ehtiyot boʻling: *actually* emas)."], why: ["**Currently** = now.", "**Currently** = hozir."], tr: "Hozirda Toshkentda yashayman, lekin kelasi yil koʻchaman." },
        { id: "dm-e3-q6", kind: "choose", prompt: "The food was bad. ___, really bad. I couldn't eat it.", options: ["I mean", "Moreover", "As a result"], accepted: ["I mean"], hint: ["Explaining again.", "Qayta tushuntirish."], why: ["**I mean**.", "**I mean**."], tr: "Ovqat yomon edi. Yaʼni, juda yomon. Yeya olmadim." },
      ],
    },
    {
      id: "dm-e4",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing."],
      questions: [
        { id: "dm-e4-q1", kind: "mistake", prompt: "It was snowing. Moreover, the schools were closed.", badIndex: 3, accepted: ["Therefore", "Therefore,", "Consequently", "Consequently,"], hint: ["Is it a result or an extra point?", "Bu natijami yoki qoʻshimcha fikrmi?"], why: ["Result → ***Therefore**, the schools were closed*.", "Natija → *Therefore, the schools were closed*."], tr: "Qor yogʻayotgan edi. Shuning uchun maktablar yopildi." },
        { id: "dm-e4-q2", kind: "mistake", prompt: "I love fruit like as apples and grapes.", badIndex: 3, accepted: ["such"], hint: ["Before a list of nouns: … as.", "Otlar roʻyxatidan oldin: … as."], why: ["*fruit **such** as apples*.", "*fruit such as apples*."], tr: "Men olma va uzum kabi mevalarni yaxshi koʻraman." },
        { id: "dm-e4-q3", kind: "mistake", prompt: "The hotel was cheap. Therefore, it was very dirty.", badIndex: 4, accepted: ["However", "However,", "But"], hint: ["Is it a result?", "Bu natijami?"], why: ["Contrast → ***However**, it was very dirty*.", "Zidlik → *However, it was very dirty*."], tr: "Mehmonxona arzon edi. Biroq u juda iflos edi." },
        { id: "dm-e4-q4", kind: "mistake", prompt: "In conclude, smartphones have changed our lives.", badIndex: 1, accepted: ["conclusion", "conclusion,"], hint: ["In + noun.", "In + ot."], why: ["*In **conclusion**, …*", "*In conclusion, …*"], tr: "Xulosa qilib aytganda, smartfonlar hayotimizni oʻzgartirdi." },
        { id: "dm-e4-q5", kind: "mistake", prompt: "Actually I am studying at school number 5, in Year 10.", badIndex: 0, accepted: ["Currently", "Currently,", "At the moment", "Now"], hint: ["= now.", "= hozir."], why: ["***Currently**, I am studying…*", "*Currently, I am studying…*"], tr: "Hozirda 5-maktabda, 10-sinfda oʻqiyman." },
        { id: "dm-e4-q6", kind: "rightwrong", prompt: "In my opinion, I think that homework is useful.", accepted: ["wrong"], hint: ["Two markers with the same meaning?", "Bir xil maʼnodagi ikki bogʻlovchi?"], why: ["→ *In my opinion, homework is useful.*", "→ *In my opinion, homework is useful.*"], tr: "Mening fikrimcha, uy vazifasi foydali." },
      ],
    },
    {
      id: "dm-e5",
      title: ["Formal or informal?", "Rasmiymi yoki norasmiymi?"],
      instr: ["Choose the formal word for an essay.", "Insho uchun rasmiy soʻzni tanlang."],
      questions: [
        { id: "dm-e5-q1", kind: "choose", prompt: "(essay) ___, many young people cannot afford a house.", options: ["Furthermore", "Plus", "Also,"], accepted: ["Furthermore", "Moreover"], hint: ["Formal adding.", "Rasmiy qoʻshish."], why: ["**Furthermore**.", "**Furthermore**."], tr: "Bundan tashqari, koʻplab yoshlar uy sotib olishga qurbi yetmaydi." },
        { id: "dm-e5-q2", kind: "choose", prompt: "(essay) ___, the government should build more homes.", options: ["Therefore", "So", "Anyway"], accepted: ["Therefore", "Consequently"], hint: ["Formal result.", "Rasmiy natija."], why: ["**Therefore**.", "**Therefore**."], tr: "Shuning uchun hukumat koʻproq uy qurishi kerak." },
        { id: "dm-e5-q3", kind: "choose", prompt: "(essay) ___, some people prefer renting.", options: ["Nevertheless", "But", "Still"], accepted: ["Nevertheless", "However"], hint: ["Formal contrast.", "Rasmiy zidlik."], why: ["**Nevertheless**.", "**Nevertheless**."], tr: "Shunga qaramay, baʼzi odamlar ijaraga olishni afzal koʻradi." },
        { id: "dm-e5-q4", kind: "choose", prompt: "(essay) ___, there is no easy answer to this problem.", options: ["To sum up", "So basically", "Anyway"], accepted: ["To sum up", "In conclusion", "Overall"], hint: ["Formal conclusion.", "Rasmiy xulosa."], why: ["**To sum up**.", "**To sum up**."], tr: "Xulosa qilib aytganda, bu muammoning oson yechimi yoʻq." },
        { id: "dm-e5-q5", kind: "rightwrong", prompt: "(essay) So, I think social media is dangerous.", accepted: ["wrong"], hint: ["Start a formal sentence with *So*?", "Rasmiy gapni *So* bilan boshlash?"], why: ["Formal → *Therefore, I believe…*", "Rasmiy → *Therefore, I believe…*"], tr: "Shuning uchun ijtimoiy tarmoqlar xavfli deb oʻylayman." },
        { id: "dm-e5-q6", kind: "rightwrong", prompt: "(essay) Firstly, public transport reduces pollution.", accepted: ["right"], hint: ["Formal order word + comma?", "Rasmiy tartib soʻzi + vergul?"], why: ["Correct.", "Toʻgʻri."], tr: "Birinchidan, jamoat transporti ifloslanishni kamaytiradi." },
      ],
    },
    {
      id: "dm-e6",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English.", "Gapni ingliz tilida yozing."],
      questions: [
        { id: "dm-e6-q1", kind: "translate", prompt: "Bundan tashqari, sport stressni kamaytiradi.", accepted: ["Moreover, sport reduces stress.", "Furthermore, sport reduces stress.", "In addition, sport reduces stress.", "Moreover, sports reduce stress.", "Furthermore, sports reduce stress.", "In addition, sports reduce stress.", "Moreover, exercise reduces stress."], hint: ["Moreover / In addition, …", "Moreover / In addition, …"], why: ["**Moreover**, sport reduces stress.", "**Moreover**, sport reduces stress."], tr: "Moreover, sport reduces stress." },
        { id: "dm-e6-q2", kind: "translate", prompt: "Natijada, u ishini yoʻqotdi.", accepted: ["As a result, he lost his job.", "As a result, she lost her job.", "Consequently, he lost his job.", "Consequently, she lost her job.", "Therefore, he lost his job.", "Therefore, she lost her job."], hint: ["As a result, …", "As a result, …"], why: ["**As a result**, he lost his job.", "**As a result**, he lost his job."], tr: "As a result, he lost his job." },
        { id: "dm-e6-q3", kind: "translate", prompt: "Masalan, koʻp oʻquvchilar kech uxlaydi.", accepted: ["For example, many students go to bed late.", "For instance, many students go to bed late.", "For example, many students sleep late.", "For instance, many students sleep late.", "For example, many pupils go to bed late."], hint: ["For example, …", "For example, …"], why: ["**For example**, many students go to bed late.", "**For example**, many students go to bed late."], tr: "For example, many students go to bed late." },
        { id: "dm-e6-q4", kind: "translate", prompt: "Xulosa qilib aytganda, oʻqish muhim.", accepted: ["In conclusion, studying is important.", "In conclusion, education is important.", "To sum up, studying is important.", "To sum up, education is important.", "In conclusion, reading is important.", "In conclusion, learning is important."], hint: ["In conclusion, …", "In conclusion, …"], why: ["**In conclusion**, studying is important.", "**In conclusion**, studying is important."], tr: "In conclusion, studying is important." },
      ],
    },
    {
      id: "dm-e7",
      title: ["Mixed practice", "Aralash mashq"],
      instr: ["Type the missing marker.", "Tushib qolgan bogʻlovchini yozing."],
      questions: [
        { id: "dm-e7-q1", kind: "type", prompt: "Tashkent has a metro. ___, it has many buses. (adding, formal)", accepted: ["Moreover", "Furthermore", "In addition"], hint: ["Adding.", "Qoʻshish."], why: ["**Moreover**,", "**Moreover**,"], tr: "Toshkentda metro bor. Bundan tashqari, koʻplab avtobuslar bor." },
        { id: "dm-e7-q2", kind: "type", prompt: "The road was icy. ___, there were many accidents. (result)", accepted: ["Therefore", "As a result", "Consequently"], hint: ["Result.", "Natija."], why: ["**As a result**,", "**As a result**,"], tr: "Yoʻl muzlagan edi. Natijada koʻplab avariyalar boʻldi." },
        { id: "dm-e7-q3", kind: "type", prompt: "I wanted to go out. ___, I had too much homework. (contrast)", accepted: ["However", "Nevertheless"], hint: ["Contrast.", "Zidlik."], why: ["**However**,", "**However**,"], tr: "Tashqariga chiqmoqchi edim. Biroq uy vazifam juda koʻp edi." },
        { id: "dm-e7-q4", kind: "type", prompt: "Uzbekistan has many beautiful cities ___ as Samarkand, Bukhara and Khiva.", accepted: ["such"], hint: ["… as + nouns.", "… as + otlar."], why: ["**such** as.", "**such** as."], tr: "Oʻzbekistonda Samarqand, Buxoro va Xiva kabi koʻplab goʻzal shaharlar bor." },
        { id: "dm-e7-q5", kind: "type", prompt: "___, I don't agree with you. I think you're wrong. (honest opinion, 3 words)", accepted: ["To be honest", "Honestly"], hint: ["To … …", "To … …"], why: ["**To be honest**,", "**To be honest**,"], tr: "Rostini aytsam, siz bilan rozi emasman. Menimcha, siz xato qilyapsiz." },
        { id: "dm-e7-q6", kind: "type", prompt: "___, smartphones bring both benefits and problems. (overall summary, 1 word)", accepted: ["Overall"], hint: ["= all in all.", "= umuman olganda."], why: ["**Overall**,", "**Overall**,"], tr: "Umuman olganda, smartfonlar ham foyda, ham muammolar keltiradi." },
      ],
    },
  ],
};
