import type { Lesson } from "../../../lib/types";

/* B2 · Lesson 12 · Past modals of regret and necessity: should have / shouldn't have, needn't have / didn't need to, could have. */

export const lesson: Lesson = {
  id: "b2-should-have",
  n: 12,
  title: ["should have / needn't have", "should have / needn't have"],
  summary: [
    "Talk about past mistakes and unnecessary actions: *You **should have told** me. I **shouldn't have eaten** so much. We **needn't have hurried**: the train was late.*",
    "Oʻtmishdagi xatolar va keraksiz harakatlar haqida gapirasiz: *You should have told me. I shouldn't have eaten so much. We needn't have hurried: the train was late.*",
  ],

  glossary: {
    criticism: "tanqid",
    regret: "afsus",
    necessary: "zarur, kerakli",
    unnecessary: "keraksiz",
    "in the end": "oxir-oqibat",
    "advice": "maslahat",
  },

  sections: [
    {
      id: "what",
      title: ["What is it? (the big idea)", "Bu nima? (asosiy gʻoya)"],
      blocks: [
        { t: "words", items: [["criticism", "tanqid"], ["regret", "afsus"], ["unnecessary", "keraksiz"]] },
        {
          t: "p",
          en: "**should have + V3** = it was the right thing to do, but it **didn't happen** (a regret or criticism). **shouldn't have + V3** = it happened, but it was a **mistake**. **needn't have + V3** = you did it, but it **wasn't necessary**.",
          uz: "**should have + V3** = bu toʻgʻri ish edi, lekin **qilinmadi** (afsus yoki tanqid). **shouldn't have + V3** = bu qilindi, lekin **xato** edi. **needn't have + V3** = buni qildingiz, lekin **kerak emas edi**.",
        },
        {
          t: "table",
          caption: ["What really happened?", "Aslida nima boʻldi?"],
          head: ["Sentence", "Reality"],
          rows: [
            ["I **should have studied**.", "I didn't study. (bad)"],
            ["I **shouldn't have shouted**.", "I shouted. (bad)"],
            ["You **needn't have brought** food.", "You brought food, but we had plenty."],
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
          title: ["The formula", "Formula"],
          rows: [
            { form: "+", formula: "subject + **should have** + V3", example: "You **should have asked**.", uz: "ega + should have + V3" },
            { form: "-", formula: "subject + **shouldn't have** + V3", example: "I **shouldn't have said** that.", uz: "ega + shouldn't have + V3" },
            { form: "?", formula: "**Should** + subject + **have** + V3?", example: "**Should** I **have called** first?", uz: "Should + ega + have + V3?" },
          ],
        },
        {
          t: "formula",
          title: ["needn't have", "needn't have"],
          rows: [
            { form: "-", formula: "subject + **needn't have** + V3", example: "We **needn't have taken** a taxi.", uz: "ega + needn't have + V3" },
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**Always have, never has or had:** *She should ~~has~~ have gone.* In speech: *should've* /ˈʃʊdəv/, so people wrongly write *should of*. It's always **have**.",
          uz: "**Har doim have, has yoki had emas:** *She should have gone.* Ogʻzaki nutqda *should've* deyiladi, shuning uchun baʼzilar xato qilib *should of* deb yozadi. Har doim **have**.",
        },
      ],
    },
    {
      id: "forms",
      title: ["needn't have vs didn't need to", "needn't have va didn't need to"],
      blocks: [
        { t: "words", items: [["necessary", "zarur"], ["in the end", "oxir-oqibat"]] },
        {
          t: "table",
          head: ["Sentence", "Did you do it?", "Was it necessary?"],
          rows: [
            ["I **needn't have bought** milk.", "✅ yes, I bought it", "❌ no (we had some)"],
            ["I **didn't need to buy** milk.", "usually ❌ no", "❌ no"],
          ],
        },
        {
          t: "example",
          en: "I **didn't need to wear** a coat, so I left it at home.",
          uz: "Palto kiyishim shart emas edi, shuning uchun uni uyda qoldirdim.",
          why: ["Not necessary, and I didn't do it → **didn't need to**.", "Kerak emas edi va qilmadim → **didn't need to**."],
        },
      ],
    },
    {
      id: "more",
      title: ["could have and would have", "could have va would have"],
      blocks: [
        {
          t: "p",
          en: "**could have + V3** = it was possible, but it didn't happen: *You **could have hurt** yourself!* (= you were lucky). Also criticism: *You **could have told** me!*",
          uz: "**could have + V3** = bu mumkin edi, lekin boʻlmadi: *You could have hurt yourself!* (= omadingiz keldi). Tanqid ham: *You could have told me!*",
        },
        {
          t: "p",
          en: "**ought to have + V3** = should have (more formal): *We **ought to have left** earlier.*",
          uz: "**ought to have + V3** = should have (rasmiyroq): *We ought to have left earlier.*",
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
          en: "**must have ≠ should have.** *He **must have** forgotten* = I'm sure he forgot (a guess). *He **should have** remembered* = it was his duty, but he didn't (criticism).",
          uz: "**must have ≠ should have.** *He must have forgotten* = unutgan boʻlsa kerak (taxmin). *He should have remembered* = eslashi kerak edi, lekin eslamadi (tanqid).",
        },
        {
          t: "p",
          en: "**should have for expectations:** *The parcel **should have arrived** by now.* (= I expected it, but it hasn't come.)",
          uz: "**Kutish maʼnosidagi should have:** *The parcel should have arrived by now.* (= kutgan edim, lekin hali kelmadi.)",
        },
        {
          t: "p",
          en: "**needn't have is mostly British.** Americans usually say *didn't have to / didn't need to* for both meanings.",
          uz: "**needn't have asosan Britaniya ingliz tilida.** Amerikaliklar ikkala maʼno uchun ham *didn't have to / didn't need to* deyishadi.",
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
            "**Your own regrets:** *I should have saved more money.*",
            "**Criticising others:** *You shouldn't have left the door open.*",
            "**Wasted effort:** *We needn't have cooked so much. Half the guests didn't come.*",
          ],
          uz: [
            "**Oʻz afsuslaringiz:** *I should have saved more money.*",
            "**Boshqalarni tanqid qilish:** *You shouldn't have left the door open.*",
            "**Behuda mehnat:** *We needn't have cooked so much. Half the guests didn't come.*",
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
          head: ["Situation", "Use"],
          rows: [
            ["a good action that didn't happen", "should have + V3"],
            ["a bad action that happened", "shouldn't have + V3"],
            ["a done action that was unnecessary", "needn't have + V3"],
            ["an unnecessary action you didn't do", "didn't need to + verb"],
            ["a danger that didn't happen", "could have + V3"],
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
            ["aytishing **kerak edi**", "you **should have told** me", "*…ish kerak edi* = should have + V3."],
            ["buni aytmasligim **kerak edi**", "I **shouldn't have said** it", "*…maslik kerak edi* = shouldn't have."],
            ["shoshilishimiz **shart emas ekan**", "we **needn't have hurried**", "We hurried, but it wasn't needed."],
            ["yiqilib tushishing **mumkin edi**", "you **could have fallen**", "*…ishi mumkin edi* = could have."],
          ],
        },
      ],
    },
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Keng tarqalgan xatolar va ular nega xato"],
      blocks: [
        { t: "mistake", wrong: "You should told me earlier.", right: "You should **have told** me earlier.", why: ["should + have + V3.", "should + have + V3."] },
        { t: "mistake", wrong: "I should of studied harder.", right: "I should **have** studied harder.", why: ["*should've* = should **have**, never *of*.", "*should've* = should **have**, hech qachon *of* emas."] },
        { t: "mistake", wrong: "She shouldn't have eat so much cake.", right: "She shouldn't have **eaten** so much cake.", why: ["have + V3.", "have + V3."] },
        { t: "mistake", wrong: "We needn't have went by taxi.", right: "We needn't have **gone** by taxi.", why: ["have + V3: go → gone.", "have + V3: go → gone."] },
      ],
    },
    {
      id: "summary",
      title: ["Summary: cheat sheet", "Xulosa: qisqa eslatma"],
      blocks: [
        {
          t: "table",
          head: ["Form", "Meaning"],
          rows: [
            ["should have + V3", "a good thing that didn't happen"],
            ["shouldn't have + V3", "a bad thing that happened"],
            ["needn't have + V3", "done, but not necessary"],
            ["didn't need to + verb", "not necessary (usually not done)"],
            ["could have + V3", "possible, but it didn't happen"],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "Past regret or criticism → should(n't) have + V3.",
            "Always *have*, never *of*, *has* or *had*.",
            "needn't have = you did it for nothing.",
            "didn't need to = not necessary, usually not done.",
            "must have = a guess; should have = a duty you missed.",
          ],
          uz: [
            "Oʻtmishdagi afsus yoki tanqid → should(n't) have + V3.",
            "Har doim *have*, hech qachon *of*, *has* yoki *had* emas.",
            "needn't have = behuda qildingiz.",
            "didn't need to = kerak emas edi, odatda qilinmagan.",
            "must have = taxmin; should have = bajarilmagan burch.",
          ],
        },
      ],
    },
  ],

  exercises: [
    {
      id: "sh-e1",
      title: ["should have or shouldn't have?", "should have mi yoki shouldn't have mi?"],
      instr: ["Type should have or shouldn't have + V3.", "should have yoki shouldn't have + V3 yozing."],
      questions: [
        { id: "sh-e1-q1", kind: "type", prompt: "I failed the test. I ___ (study) more.", accepted: ["should have studied", "should've studied", "ought to have studied"], hint: ["You didn't study (bad).", "Oʻqimagansiz (yomon)."], why: ["**should have studied**.", "**should have studied**."], tr: "Testdan yiqildim. Koʻproq oʻqishim kerak edi." },
        { id: "sh-e1-q2", kind: "type", prompt: "I feel sick. I ___ (eat) all those sweets.", accepted: ["shouldn't have eaten", "should not have eaten"], hint: ["You ate them (bad).", "Siz ularni yedingiz (yomon)."], why: ["**shouldn't have eaten**.", "**shouldn't have eaten**."], tr: "Koʻnglim aynayapti. Hamma shirinliklarni yemasligim kerak edi." },
        { id: "sh-e1-q3", kind: "type", prompt: "You ___ (tell) me it was your birthday! I'd have bought a present.", accepted: ["should have told", "should've told"], hint: ["You didn't tell me.", "Menga aytmadingiz."], why: ["**should have told**.", "**should have told**."], tr: "Tugʻilgan kuningiz ekanini menga aytishingiz kerak edi! Sovgʻa olgan boʻlardim." },
        { id: "sh-e1-q4", kind: "type", prompt: "He ___ (drive) so fast. He got a fine.", accepted: ["shouldn't have driven", "should not have driven"], hint: ["drive → drove → driven.", "drive → drove → driven."], why: ["**shouldn't have driven**.", "**shouldn't have driven**."], tr: "U bunchalik tez haydamasligi kerak edi. Jarima oldi." },
        { id: "sh-e1-q5", kind: "type", prompt: "We missed the bus. We ___ (leave) earlier.", accepted: ["should have left", "should've left", "ought to have left"], hint: ["We didn't leave early.", "Erta chiqmadik."], why: ["**should have left**.", "**should have left**."], tr: "Avtobusdan qolib ketdik. Ertaroq chiqishimiz kerak edi." },
        { id: "sh-e1-q6", kind: "type", prompt: "She's angry. I ___ (laugh) at her mistake.", accepted: ["shouldn't have laughed", "should not have laughed"], hint: ["You laughed (bad).", "Kuldingiz (yomon)."], why: ["**shouldn't have laughed**.", "**shouldn't have laughed**."], tr: "U jahli chiqdi. Uning xatosiga kulmasligim kerak edi." },
      ],
    },
    {
      id: "sh-e2",
      title: ["needn't have or didn't need to?", "needn't have mi yoki didn't need to mi?"],
      instr: ["Choose the right form.", "Toʻgʻri shaklni tanlang."],
      questions: [
        { id: "sh-e2-q1", kind: "choose", prompt: "I ___ an umbrella. It didn't rain, and I carried it all day for nothing.", options: ["needn't have taken", "didn't need to take"], accepted: ["needn't have taken", "need not have taken"], hint: ["You took it, for nothing.", "Olgansiz, lekin behuda."], why: ["Done but unnecessary → **needn't have taken**.", "Qilingan, lekin keraksiz → **needn't have taken**."], tr: "Soyabon olishim shart emas ekan. Yomgʻir yogʻmadi va uni kun boʻyi behuda koʻtarib yurdim." },
        { id: "sh-e2-q2", kind: "choose", prompt: "It was sunny, so I ___ an umbrella. I left it at home.", options: ["didn't need to take", "needn't have taken"], accepted: ["didn't need to take"], hint: ["You didn't take it.", "Siz uni olmadingiz."], why: ["Not done → **didn't need to take**.", "Qilinmagan → **didn't need to take**."], tr: "Havo quyoshli edi, shuning uchun soyabon olishim shart emas edi. Uni uyda qoldirdim." },
        { id: "sh-e2-q3", kind: "choose", prompt: "We ___ so much food. Only five people came!", options: ["needn't have cooked", "didn't need to cook"], accepted: ["needn't have cooked", "need not have cooked"], hint: ["You cooked, too much.", "Pishirdingiz, juda koʻp."], why: ["**needn't have cooked**.", "**needn't have cooked**."], tr: "Bunchalik koʻp ovqat pishirishimiz shart emas ekan. Faqat besh kishi keldi!" },
        { id: "sh-e2-q4", kind: "choose", prompt: "The teacher gave us extra time, so we ___ hurry.", options: ["didn't need to", "needn't have"], accepted: ["didn't need to"], hint: ["*hurry* is a base verb here.", "Bu yerda *hurry* – asosiy shakl."], why: ["**didn't need to** hurry.", "**didn't need to** hurry."], tr: "Oʻqituvchi bizga qoʻshimcha vaqt berdi, shuning uchun shoshilishimiz shart emas edi." },
        { id: "sh-e2-q5", kind: "choose", prompt: "You ___ washed the dishes. We have a dishwasher!", options: ["needn't have", "didn't need"], accepted: ["needn't have", "need not have"], hint: ["+ V3 (washed).", "+ V3 (washed)."], why: ["**needn't have** washed.", "**needn't have** washed."], tr: "Idishlarni yuvishingiz shart emas edi. Bizda idish yuvish mashinasi bor!" },
        { id: "sh-e2-q6", kind: "rightwrong", prompt: "I needn't have worried about the exam. It was really easy.", accepted: ["right"], hint: ["You worried, for nothing?", "Behuda xavotirlandingizmi?"], why: ["Correct.", "Toʻgʻri."], tr: "Imtihon haqida xavotirlanishim shart emas ekan. U juda oson edi." },
      ],
    },
    {
      id: "sh-e3",
      title: ["Which modal?", "Qaysi modal?"],
      instr: ["Choose the best answer.", "Eng toʻgʻri javobni tanlang."],
      questions: [
        { id: "sh-e3-q1", kind: "choose", prompt: "Be careful on that ladder! You ___ fallen!", options: ["could have", "should have", "needn't have"], accepted: ["could have", "might have"], hint: ["A danger that didn't happen.", "Sodir boʻlmagan xavf."], why: ["**could have** fallen.", "**could have** fallen."], tr: "Narvonda ehtiyot boʻl! Yiqilib tushishing mumkin edi!" },
        { id: "sh-e3-q2", kind: "choose", prompt: "Ali isn't here. He ___ forgotten about the meeting.", options: ["must have", "should have", "needn't have"], accepted: ["must have"], hint: ["A guess.", "Taxmin."], why: ["A guess → **must have**.", "Taxmin → **must have**."], tr: "Ali bu yerda yoʻq. Uchrashuvni unutgan boʻlsa kerak." },
        { id: "sh-e3-q3", kind: "choose", prompt: "Ali isn't here. He ___ remembered: I reminded him twice!", options: ["should have", "must have", "can't have"], accepted: ["should have", "ought to have"], hint: ["A duty he missed.", "Bajarilmagan burch."], why: ["Criticism → **should have**.", "Tanqid → **should have**."], tr: "Ali bu yerda yoʻq. U eslashi kerak edi: men unga ikki marta eslatdim!" },
        { id: "sh-e3-q4", kind: "choose", prompt: "The pizza ___ arrived by now. We ordered it an hour ago.", options: ["should have", "needn't have", "could have"], accepted: ["should have"], hint: ["An expectation.", "Kutish."], why: ["Expected → **should have** arrived.", "Kutilgan → **should have** arrived."], tr: "Pitsa allaqachon kelishi kerak edi. Biz uni bir soat oldin buyurtma qildik." },
        { id: "sh-e3-q5", kind: "choose", prompt: "You ___ bought me flowers. That's so kind, but really, it wasn't necessary!", options: ["needn't have", "shouldn't", "mustn't have"], accepted: ["needn't have", "shouldn't have"], hint: ["Done, not necessary.", "Qilingan, kerak emas."], why: ["**needn't have** bought.", "**needn't have** bought."], tr: "Menga gul olib kelishingiz shart emas edi. Juda mehribonsiz, lekin rostdan ham kerak emas edi!" },
        { id: "sh-e3-q6", kind: "choose", prompt: "I ___ listened to my mum. She was right.", options: ["should have", "needn't have", "could"], accepted: ["should have", "ought to have"], hint: ["A regret.", "Afsus."], why: ["**should have** listened.", "**should have** listened."], tr: "Onamning gapiga quloq solishim kerak edi. U haq edi." },
      ],
    },
    {
      id: "sh-e4",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing."],
      questions: [
        { id: "sh-e4-q1", kind: "mistake", prompt: "You should of called me last night.", badIndex: 2, accepted: ["have"], hint: ["should + ?", "should + ?"], why: ["*should **have***.", "*should have*."], tr: "Kecha kechqurun menga qoʻngʻiroq qilishing kerak edi." },
        { id: "sh-e4-q2", kind: "mistake", prompt: "I shouldn't have spend all my money.", badIndex: 3, accepted: ["spent"], hint: ["have + V3.", "have + V3."], why: ["*have **spent***.", "*have spent*."], tr: "Butun pulimni sarflamasligim kerak edi." },
        { id: "sh-e4-q3", kind: "mistake", prompt: "She should has asked for help.", badIndex: 2, accepted: ["have"], hint: ["Always *have* after a modal.", "Modaldan keyin har doim *have*."], why: ["*should **have***.", "*should have*."], tr: "U yordam soʻrashi kerak edi." },
        { id: "sh-e4-q4", kind: "mistake", prompt: "We needn't have took the train; Dad drove us.", badIndex: 3, accepted: ["taken"], hint: ["take → took → taken.", "take → took → taken."], why: ["*needn't have **taken***.", "*needn't have taken*."], tr: "Poyezdga chiqishimiz shart emas ekan; dadam bizni olib bordi." },
        { id: "sh-e4-q5", kind: "mistake", prompt: "They should told the police about it.", badIndex: 2, accepted: ["have told"], hint: ["should + have + V3.", "should + have + V3."], why: ["*should **have told***.", "*should have told*."], tr: "Ular bu haqda politsiyaga aytishlari kerak edi." },
        { id: "sh-e4-q6", kind: "rightwrong", prompt: "You shouldn't have left your bike outside. Now it's gone.", accepted: ["right"], hint: ["shouldn't have + V3?", "shouldn't have + V3?"], why: ["Correct.", "Toʻgʻri."], tr: "Velosipedingni tashqarida qoldirmasliging kerak edi. Endi u yoʻq." },
      ],
    },
    {
      id: "sh-e5",
      title: ["React to the situation", "Vaziyatga munosabat bildiring"],
      instr: ["Type the missing words.", "Tushib qolgan soʻzlarni yozing."],
      questions: [
        { id: "sh-e5-q1", kind: "type", prompt: "Malika didn't wear a coat and caught a cold. → She ___ a coat.", accepted: ["should have worn", "should've worn", "ought to have worn"], hint: ["wear → wore → worn.", "wear → wore → worn."], why: ["**should have worn**.", "**should have worn**."], tr: "U palto kiyishi kerak edi." },
        { id: "sh-e5-q2", kind: "type", prompt: "Aziz told everyone my secret. → He ___ everyone.", accepted: ["shouldn't have told", "should not have told"], hint: ["He did it (bad).", "U buni qildi (yomon)."], why: ["**shouldn't have told**.", "**shouldn't have told**."], tr: "U hammaga aytmasligi kerak edi." },
        { id: "sh-e5-q3", kind: "type", prompt: "I took a lot of cash, but the shop accepted cards. → I ___ so much cash.", accepted: ["needn't have taken", "need not have taken", "didn't need to take"], hint: ["Done, for nothing.", "Qilingan, behuda."], why: ["**needn't have taken**.", "**needn't have taken**."], tr: "Shuncha koʻp naqd pul olishim shart emas ekan." },
        { id: "sh-e5-q4", kind: "type", prompt: "The glass fell next to the baby. → It ___ the baby!", accepted: ["could have hit", "might have hit", "could've hit"], hint: ["A danger that didn't happen.", "Sodir boʻlmagan xavf."], why: ["**could have hit**.", "**could have hit**."], tr: "U chaqaloqqa tegishi mumkin edi!" },
        { id: "sh-e5-q5", kind: "type", prompt: "I didn't check the address and went to the wrong house. → I ___ the address.", accepted: ["should have checked", "should've checked", "ought to have checked"], hint: ["You didn't check.", "Tekshirmadingiz."], why: ["**should have checked**.", "**should have checked**."], tr: "Manzilni tekshirishim kerak edi." },
        { id: "sh-e5-q6", kind: "type", prompt: "He stayed up until 3 am and slept through his exam. → He ___ up so late.", accepted: ["shouldn't have stayed", "should not have stayed"], hint: ["He did it (bad).", "U buni qildi (yomon)."], why: ["**shouldn't have stayed**.", "**shouldn't have stayed**."], tr: "U bunchalik kech yotmasligi kerak edi." },
      ],
    },
    {
      id: "sh-e6",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English.", "Gapni ingliz tilida yozing."],
      questions: [
        { id: "sh-e6-q1", kind: "translate", prompt: "Menga aytishing kerak edi.", accepted: ["You should have told me.", "You should've told me.", "You ought to have told me."], hint: ["should have + V3.", "should have + V3."], why: ["You **should have told** me.", "You **should have told** me."], tr: "You should have told me." },
        { id: "sh-e6-q2", kind: "translate", prompt: "Men buni aytmasligim kerak edi.", accepted: ["I shouldn't have said that.", "I should not have said that.", "I shouldn't have said it.", "I should not have said it.", "I shouldn't have said this."], hint: ["shouldn't have + V3.", "shouldn't have + V3."], why: ["I **shouldn't have said** that.", "I **shouldn't have said** that."], tr: "I shouldn't have said that." },
        { id: "sh-e6-q3", kind: "translate", prompt: "Biz shoshilishimiz shart emas ekan.", accepted: ["We needn't have hurried.", "We need not have hurried.", "We didn't need to hurry.", "We didn't have to hurry.", "We needn't have rushed.", "We didn't need to rush."], hint: ["needn't have + V3.", "needn't have + V3."], why: ["We **needn't have hurried**.", "We **needn't have hurried**."], tr: "We needn't have hurried." },
        { id: "sh-e6-q4", kind: "translate", prompt: "Ertaroq kelishimiz kerak edi.", accepted: ["We should have come earlier.", "We should've come earlier.", "We should have arrived earlier.", "We should've arrived earlier.", "We ought to have come earlier."], hint: ["should have + V3.", "should have + V3."], why: ["We **should have come** earlier.", "We **should have come** earlier."], tr: "We should have come earlier." },
      ],
    },
    {
      id: "sh-e7",
      title: ["Mixed practice", "Aralash mashq"],
      instr: ["Is the sentence correct?", "Gap toʻgʻrimi?"],
      questions: [
        { id: "sh-e7-q1", kind: "rightwrong", prompt: "I should of brought my charger.", accepted: ["wrong"], hint: ["should of?", "should of?"], why: ["→ *I should **have** brought my charger.*", "→ *I should have brought my charger.*"], tr: "Zaryadlovchimni olib kelishim kerak edi." },
        { id: "sh-e7-q2", kind: "rightwrong", prompt: "You needn't have bought a new phone. Mine was fine to borrow.", accepted: ["right"], hint: ["You bought it, for nothing?", "Behuda sotib oldingizmi?"], why: ["Correct.", "Toʻgʻri."], tr: "Yangi telefon sotib olishing shart emas edi. Menikini olsang boʻlardi." },
        { id: "sh-e7-q3", kind: "rightwrong", prompt: "He should have went to the doctor.", accepted: ["wrong"], hint: ["have + V3?", "have + V3?"], why: ["→ *should have **gone***.", "→ *should have gone*."], tr: "U shifokorga borishi kerak edi." },
        { id: "sh-e7-q4", kind: "rightwrong", prompt: "They could have won if they'd played better.", accepted: ["right"], hint: ["could have + V3?", "could have + V3?"], why: ["Correct.", "Toʻgʻri."], tr: "Yaxshiroq oʻynaganlarida edi, yutishlari mumkin edi." },
        { id: "sh-e7-q5", kind: "rightwrong", prompt: "We didn't need to buy tickets because entry was free, so we didn't.", accepted: ["right"], hint: ["Not necessary and not done?", "Kerak emas va qilinmaganmi?"], why: ["Correct: *didn't need to*.", "Toʻgʻri: *didn't need to*."], tr: "Kirish bepul edi, shuning uchun chipta olishimiz shart emas edi va olmadik." },
        { id: "sh-e7-q6", kind: "rightwrong", prompt: "You shouldn't has shouted at your sister.", accepted: ["wrong"], hint: ["has or have?", "has yoki have?"], why: ["→ *You shouldn't **have** shouted…*", "→ *You shouldn't have shouted…*"], tr: "Singlingga baqirmasliging kerak edi." },
      ],
    },
  ],
};
