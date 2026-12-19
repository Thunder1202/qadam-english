import type { Lesson } from "../../../lib/types";

/* B2 · Lesson 4 · Third conditional and wish / if only. */

export const lesson: Lesson = {
  id: "b2-third-conditional",
  n: 4,
  title: ["Third conditional and wish", "Uchinchi shart gap va wish"],
  summary: [
    "Talk about the past that didn't happen, and regrets: *If I **had studied**, I **would have passed**. I **wish** I **had listened**.*",
    "Amalga oshmagan oʻtmish va afsuslar haqida gapirasiz: *If I had studied, I would have passed. I wish I had listened.*",
  ],

  glossary: {
    "imaginary past": "xayoliy oʻtmish (boʻlmagan voqea)",
    regret: "afsus, pushaymonlik",
    condition: "shart",
    result: "natija",
    "if only": "qani endi, koshki",
    "unreal": "haqiqiy boʻlmagan",
  },

  sections: [
    {
      id: "what",
      title: ["What is it? (the big idea)", "Bu nima? (asosiy gʻoya)"],
      blocks: [
        { t: "words", items: [["imaginary past", "xayoliy oʻtmish"], ["regret", "afsus"], ["result", "natija"]] },
        {
          t: "p",
          en: "The **third conditional** is about the **past that didn't happen**. We imagine a different past and its different result. It is often a regret or a criticism. In Uzbek: *…ganimda edi, …gan boʻlardim*.",
          uz: "**Uchinchi shart gap** **amalga oshmagan oʻtmish** haqida. Biz boshqacha oʻtmishni va uning boshqacha natijasini tasavvur qilamiz. Koʻpincha bu afsus yoki tanqid boʻladi. Oʻzbekchada: *…ganimda edi, …gan boʻlardim*.",
        },
        {
          t: "example",
          en: "If I **had left** earlier, I **wouldn't have missed** the bus.",
          uz: "Agar ertaroq chiqqanimda edi, avtobusdan qolmagan boʻlardim.",
          why: ["Real past: I left late and missed the bus. The sentence imagines the opposite.", "Haqiqiy oʻtmish: kech chiqdim va avtobusdan qoldim. Gap teskarisini tasavvur qiladi."],
        },
        {
          t: "table",
          caption: ["Real past vs imagined past", "Haqiqiy va xayoliy oʻtmish"],
          head: ["What really happened", "Third conditional"],
          rows: [
            ["I didn't study, so I failed.", "If I **had studied**, I **would have passed**."],
            ["It rained, so we didn't go.", "If it **hadn't rained**, we **would have gone**."],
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
            { form: "+", formula: "If + **had + V3**, … **would have + V3**", example: "If you **had asked**, I **would have helped**.", uz: "If + had + V3, would have + V3" },
            { form: "-", formula: "If + **hadn't + V3**, … **wouldn't have + V3**", example: "If he **hadn't fallen**, he **wouldn't have lost**.", uz: "If + hadn't + V3, wouldn't have + V3" },
            { form: "?", formula: "What **would** you **have done** if…?", example: "What **would** you **have done** if you **had seen** him?", uz: "What would … have + V3 if …?" },
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**No would in the if-part.** *If I ~~would have known~~ had known…* The **would have** goes only in the result part.",
          uz: "**If qismida would yoʻq.** *If I had known…* **would have** faqat natija qismida boʻladi.",
        },
        {
          t: "p",
          en: "**Short forms:** *If I'd known, I'd have come.* The first *'d* = **had**, the second *'d* = **would**. **could have / might have** are also fine in the result: *If we'd hurried, we **might have caught** it.*",
          uz: "**Qisqa shakllar:** *If I'd known, I'd have come.* Birinchi *'d* = **had**, ikkinchisi = **would**. Natija qismida **could have / might have** ham boʻladi: *If we'd hurried, we might have caught it.*",
        },
      ],
    },
    {
      id: "forms",
      title: ["wish and if only", "wish va if only"],
      blocks: [
        { t: "words", items: [["if only", "qani endi, koshki"], ["wish", "istak, xohlamoq (afsus bilan)"]] },
        {
          t: "table",
          head: ["About…", "Form", "Example"],
          rows: [
            ["**now** (a present situation)", "wish + **past simple**", "I **wish** I **had** more time. (I don't have time)"],
            ["**the past** (a regret)", "wish + **had + V3**", "I **wish** I **hadn't eaten** so much. (I ate too much)"],
            ["**someone's annoying habit**", "wish + **would** + verb", "I **wish** you **would stop** talking! (you don't stop)"],
          ],
        },
        {
          t: "p",
          en: "**If only** = a stronger wish: *If only I **had listened** to my mother!*",
          uz: "**If only** = kuchliroq istak: *If only I had listened to my mother!* (Qani endi onamning gapiga quloq solganimda!)",
        },
      ],
    },
    {
      id: "more",
      title: ["The order and the comma", "Tartib va vergul"],
      blocks: [
        {
          t: "p",
          en: "The two parts can change places. If the **if-part comes first**, use a comma. If it comes second, no comma: *I would have come **if** you had invited me.*",
          uz: "Ikki qism oʻrin almashishi mumkin. **If qismi birinchi** kelsa, vergul qoʻyiladi. Ikkinchi kelsa, vergul shart emas: *I would have come if you had invited me.*",
        },
        {
          t: "example",
          en: "We **would have won** if Aziz **hadn't been** ill.",
          uz: "Aziz kasal boʻlmaganida edi, biz yutgan boʻlardik.",
          why: ["Result first, then *if*: no comma.", "Avval natija, keyin *if*: vergul yoʻq."],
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
          en: "**wish + past simple is about NOW, not the past.** *I wish I **knew** the answer* = I don't know it now. *I wish I **had known** the answer* = I didn't know it then.",
          uz: "**wish + past simple HOZIR haqida, oʻtmish emas.** *I wish I knew the answer* = hozir bilmayman. *I wish I had known the answer* = oʻshanda bilmagan edim.",
        },
        {
          t: "p",
          en: "**I wish I were…** is common and correct, especially in writing: *I wish I **were** taller.* *was* is also OK in speech.",
          uz: "**I wish I were…** keng tarqalgan va toʻgʻri, ayniqsa yozuvda: *I wish I were taller.* Ogʻzaki nutqda *was* ham boʻladi.",
        },
        {
          t: "p",
          en: "**Don't use wish + would about yourself:** *I wish I ~~would~~ could swim.* Use **could** for abilities.",
          uz: "**Oʻzingiz haqida wish + would ishlatmang:** *I wish I could swim.* Qobiliyat uchun **could** ishlating.",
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
            "**Regrets:** *If I'd saved my work, I wouldn't have lost it.*",
            "**Criticism:** *If you'd listened, you would have understood.*",
            "**Relief:** *If he hadn't stopped the car, there would have been an accident.*",
          ],
          uz: [
            "**Afsuslar:** *If I'd saved my work, I wouldn't have lost it.*",
            "**Tanqid:** *If you'd listened, you would have understood.*",
            "**Yengillik:** *If he hadn't stopped the car, there would have been an accident.*",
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
          head: ["Signal", "Think…"],
          rows: [
            ["If + something that **didn't** happen in the past", "third conditional"],
            ["**I wish / If only** + a past regret", "had + V3"],
            ["**I wish** + a situation now", "past simple / were / could"],
            ["**I wish you / he / they** + an annoying habit", "would + verb"],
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
            ["bilganimda **edi**", "if I **had known**", "*…ganimda edi* = If + had + V3."],
            ["kelgan **boʻlardim**", "I **would have come**", "*…gan boʻlardim* = would have + V3."],
            ["**koshki** vaqtim **boʻlsa**", "I **wish** I **had** time", "Now → past simple."],
            ["**qani endi** aytmagan **boʻlsam**", "I **wish** I **hadn't said** it", "Past regret → had + V3."],
          ],
        },
        {
          t: "p",
          en: "In Uzbek, one form *…sa edi* can mean now or the past. In English you must choose: now → *I wish I had*, past → *I wish I had had*.",
          uz: "Oʻzbek tilida bitta *…sa edi* shakli hozirni ham, oʻtmishni ham bildirishi mumkin. Ingliz tilida tanlash kerak: hozir → *I wish I had*, oʻtmish → *I wish I had had*.",
        },
      ],
    },
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Keng tarqalgan xatolar va ular nega xato"],
      blocks: [
        { t: "mistake", wrong: "If I would have known, I would have come.", right: "If I **had known**, I would have come.", why: ["No *would* in the if-part.", "If qismida *would* yoʻq."] },
        { t: "mistake", wrong: "If she had asked me, I would help her.", right: "If she had asked me, I **would have helped** her.", why: ["Past result → would have + V3.", "Oʻtmish natija → would have + V3."] },
        { t: "mistake", wrong: "I wish I didn't eat so much yesterday.", right: "I wish I **hadn't eaten** so much yesterday.", why: ["Past regret → had + V3.", "Oʻtmishdagi afsus → had + V3."] },
        { t: "mistake", wrong: "I wish I would speak French.", right: "I wish I **could** speak French.", why: ["Ability → could.", "Qobiliyat → could."] },
      ],
    },
    {
      id: "summary",
      title: ["Summary: cheat sheet", "Xulosa: qisqa eslatma"],
      blocks: [
        {
          t: "table",
          head: ["Pattern", "Form"],
          rows: [
            ["Third conditional", "If + had + V3, would have + V3"],
            ["wish (now)", "wish + past simple / were / could"],
            ["wish (past)", "wish + had + V3"],
            ["wish (annoying habit)", "wish + someone + would + verb"],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "Third conditional = an imaginary past and its result.",
            "If + had + V3; result: would have + V3.",
            "Never *would* in the if-part.",
            "wish + past simple = now; wish + had + V3 = past.",
            "Abilities: wish + could, not would.",
          ],
          uz: [
            "Uchinchi shart gap = xayoliy oʻtmish va uning natijasi.",
            "If + had + V3; natija: would have + V3.",
            "If qismida hech qachon *would* yoʻq.",
            "wish + past simple = hozir; wish + had + V3 = oʻtmish.",
            "Qobiliyat: wish + could, would emas.",
          ],
        },
      ],
    },
  ],

  exercises: [
    {
      id: "tc-e1",
      title: ["Build the third conditional", "Uchinchi shart gapni tuzing"],
      instr: ["Type the right form of the verb.", "Feʼlning toʻgʻri shaklini yozing."],
      questions: [
        { id: "tc-e1-q1", kind: "type", prompt: "If I ___ (know) about the party, I would have come.", accepted: ["had known", "'d known"], hint: ["If-part: had + V3.", "If qismi: had + V3."], why: ["**had known**.", "**had known**."], tr: "Bazm haqida bilganimda edi, kelgan boʻlardim." },
        { id: "tc-e1-q2", kind: "type", prompt: "If you had asked me, I ___ (help) you.", accepted: ["would have helped", "'d have helped", "would've helped"], hint: ["Result: would have + V3.", "Natija: would have + V3."], why: ["**would have helped**.", "**would have helped**."], tr: "Agar mendan soʻraganingizda edi, sizga yordam bergan boʻlardim." },
        { id: "tc-e1-q3", kind: "type", prompt: "We ___ (not get) lost if we had taken a map.", accepted: ["wouldn't have got", "would not have got", "wouldn't have gotten", "would not have gotten"], hint: ["Negative result.", "Inkor natija."], why: ["**wouldn't have got**.", "**wouldn't have got**."], tr: "Xarita olganimizda edi, adashmagan boʻlardik." },
        { id: "tc-e1-q4", kind: "type", prompt: "If it ___ (not rain), we would have played football.", accepted: ["hadn't rained", "had not rained"], hint: ["If-part, negative.", "If qismi, inkor."], why: ["**hadn't rained**.", "**hadn't rained**."], tr: "Yomgʻir yogʻmaganida edi, futbol oʻynagan boʻlardik." },
        { id: "tc-e1-q5", kind: "type", prompt: "She ___ (pass) the exam if she had studied harder.", accepted: ["would have passed", "'d have passed", "would've passed"], hint: ["Result part.", "Natija qismi."], why: ["**would have passed**.", "**would have passed**."], tr: "Koʻproq oʻqiganida edi, imtihondan oʻtgan boʻlardi." },
        { id: "tc-e1-q6", kind: "type", prompt: "If Ali ___ (not fall), he would have won the race.", accepted: ["hadn't fallen", "had not fallen"], hint: ["fall → fell → fallen.", "fall → fell → fallen."], why: ["**hadn't fallen**.", "**hadn't fallen**."], tr: "Ali yiqilmaganida edi, poygada gʻolib boʻlgan boʻlardi." },
      ],
    },
    {
      id: "tc-e2",
      title: ["Which is right?", "Qaysi biri toʻgʻri?"],
      instr: ["Choose the right answer.", "Toʻgʻri javobni tanlang."],
      questions: [
        { id: "tc-e2-q1", kind: "choose", prompt: "If I ___ the alarm, I wouldn't have been late.", options: ["had heard", "would have heard", "heard"], accepted: ["had heard"], hint: ["The if-part.", "If qismi."], why: ["**had heard**.", "**had heard**."], tr: "Budilnikni eshitganimda edi, kechikmagan boʻlardim." },
        { id: "tc-e2-q2", kind: "choose", prompt: "If they had played better, they ___.", options: ["would have won", "would win", "had won"], accepted: ["would have won"], hint: ["A past result.", "Oʻtmishdagi natija."], why: ["**would have won**.", "**would have won**."], tr: "Yaxshiroq oʻynaganlarida edi, yutgan boʻlardilar." },
        { id: "tc-e2-q3", kind: "choose", prompt: "What would you have done if you ___ the money?", options: ["had found", "would find", "found"], accepted: ["had found"], hint: ["if + had + V3.", "if + had + V3."], why: ["**had found**.", "**had found**."], tr: "Pulni topganingizda nima qilgan boʻlardingiz?" },
        { id: "tc-e2-q4", kind: "choose", prompt: "If we had left at six, we ___ caught the train.", options: ["might have", "might", "had"], accepted: ["might have"], hint: ["might + have + V3.", "might + have + V3."], why: ["**might have** caught.", "**might have** caught."], tr: "Soat oltida chiqqanimizda edi, poyezdga ulgurgan boʻlishimiz mumkin edi." },
        { id: "tc-e2-q5", kind: "rightwrong", prompt: "If I would have seen you, I would have said hello.", accepted: ["wrong"], hint: ["Look at the if-part.", "If qismiga qarang."], why: ["→ *If I **had seen** you…*", "→ *If I had seen you…*"], tr: "Sizni koʻrganimda edi, salom bergan boʻlardim." },
        { id: "tc-e2-q6", kind: "rightwrong", prompt: "I'd have called you if I'd had your number.", accepted: ["right"], hint: ["First 'd = would, second 'd = had.", "Birinchi 'd = would, ikkinchisi = had."], why: ["Correct: *I would have called… if I had had…*", "Toʻgʻri: *I would have called… if I had had…*"], tr: "Raqamingiz boʻlganida edi, sizga qoʻngʻiroq qilgan boʻlardim." },
      ],
    },
    {
      id: "tc-e3",
      title: ["wish and if only", "wish va if only"],
      instr: ["Choose the right form.", "Toʻgʻri shaklni tanlang."],
      questions: [
        { id: "tc-e3-q1", kind: "choose", prompt: "I'm so tired. I wish I ___ to bed earlier last night.", options: ["had gone", "went", "would go"], accepted: ["had gone"], hint: ["last night = the past.", "last night = oʻtmish."], why: ["Past regret → **had gone**.", "Oʻtmishdagi afsus → **had gone**."], tr: "Juda charchadim. Kecha kechqurun ertaroq yotganimda edi." },
        { id: "tc-e3-q2", kind: "choose", prompt: "I wish I ___ a bigger room. Mine is tiny.", options: ["had", "had had", "would have"], accepted: ["had"], hint: ["A situation now.", "Hozirgi vaziyat."], why: ["Now → past simple **had**.", "Hozir → past simple **had**."], tr: "Kattaroq xonam boʻlsa edi. Meniki juda kichkina." },
        { id: "tc-e3-q3", kind: "choose", prompt: "I wish you ___ leaving your socks on the floor!", options: ["would stop", "stopped", "had stopped"], accepted: ["would stop"], hint: ["An annoying habit.", "Bezovta qiluvchi odat."], why: ["**would stop**.", "**would stop**."], tr: "Paypogʻingizni polda qoldirishni bas qilsangiz edi!" },
        { id: "tc-e3-q4", kind: "choose", prompt: "I wish I ___ play the guitar.", options: ["could", "would", "can"], accepted: ["could"], hint: ["An ability.", "Qobiliyat."], why: ["**could** play.", "**could** play."], tr: "Gitara chala olsam edi." },
        { id: "tc-e3-q5", kind: "choose", prompt: "If only I ___ that! Now she's angry with me.", options: ["hadn't said", "didn't say", "wouldn't say"], accepted: ["hadn't said"], hint: ["The words were said in the past.", "Soʻzlar oʻtmishda aytilgan."], why: ["**hadn't said**.", "**hadn't said**."], tr: "Qani endi buni aytmaganimda! Endi u mendan xafa." },
        { id: "tc-e3-q6", kind: "choose", prompt: "I wish it ___ summer. I hate the cold.", options: ["were", "is", "had been"], accepted: ["were", "was"], hint: ["Now; wish + were.", "Hozir; wish + were."], why: ["**were** (or *was*).", "**were** (yoki *was*)."], tr: "Hozir yoz boʻlsa edi. Sovuqni yomon koʻraman." },
      ],
    },
    {
      id: "tc-e4",
      title: ["Write the regret", "Afsusni yozing"],
      instr: ["Type the missing words.", "Tushib qolgan soʻzlarni yozing."],
      questions: [
        { id: "tc-e4-q1", kind: "type", prompt: "I didn't bring a coat. → I wish I ___ a coat.", accepted: ["had brought", "'d brought"], hint: ["Past → had + V3.", "Oʻtmish → had + V3."], why: ["**had brought**.", "**had brought**."], tr: "Palto olib kelganimda edi." },
        { id: "tc-e4-q2", kind: "type", prompt: "I don't speak Chinese. → I wish I ___ Chinese.", accepted: ["spoke", "could speak"], hint: ["Now → past simple.", "Hozir → past simple."], why: ["**spoke** / **could speak**.", "**spoke** / **could speak**."], tr: "Xitoy tilida gapira olsam edi." },
        { id: "tc-e4-q3", kind: "type", prompt: "I ate the whole pizza. → I wish I ___ the whole pizza.", accepted: ["hadn't eaten", "had not eaten"], hint: ["Past, negative.", "Oʻtmish, inkor."], why: ["**hadn't eaten**.", "**hadn't eaten**."], tr: "Butun pitsani yemaganimda edi." },
        { id: "tc-e4-q4", kind: "type", prompt: "She missed the bus, so she was late. → If she ___ the bus, she wouldn't have been late.", accepted: ["hadn't missed", "had not missed"], hint: ["Opposite of the real past.", "Haqiqiy oʻtmishning teskarisi."], why: ["**hadn't missed**.", "**hadn't missed**."], tr: "Avtobusdan qolmaganida edi, kechikmagan boʻlardi." },
        { id: "tc-e4-q5", kind: "type", prompt: "I didn't know, so I didn't tell you. → If I had known, I ___ you.", accepted: ["would have told", "'d have told", "would've told"], hint: ["would have + V3.", "would have + V3."], why: ["**would have told**.", "**would have told**."], tr: "Bilganimda edi, sizga aytgan boʻlardim." },
        { id: "tc-e4-q6", kind: "order", prompt: "listened / I / wish / had / I / to / you", words: ["I", "wish", "I", "had", "listened", "to", "you"], accepted: ["I wish I had listened to you."], hint: ["wish + I + had + V3.", "wish + I + had + V3."], why: ["**I wish I had listened to you.**", "**I wish I had listened to you.**"], tr: "Sizning gapingizga quloq solganimda edi." },
      ],
    },
    {
      id: "tc-e5",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one. For 'right or wrong', choose.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing. 'Toʻgʻri yoki xato' savollarida tanlang."],
      questions: [
        { id: "tc-e5-q1", kind: "mistake", prompt: "If he had trained more, he would have win the match.", badIndex: 8, accepted: ["won"], hint: ["would have + V3.", "would have + V3."], why: ["*would have **won***.", "*would have won*."], tr: "Koʻproq mashq qilganida edi, oʻyinda yutgan boʻlardi." },
        { id: "tc-e5-q2", kind: "mistake", prompt: "If we have known, we would have helped.", badIndex: 2, accepted: ["had"], hint: ["If + had + V3.", "If + had + V3."], why: ["*If we **had** known*.", "*If we had known*."], tr: "Bilganimizda edi, yordam bergan boʻlardik." },
        { id: "tc-e5-q3", kind: "mistake", prompt: "I wish I have more free time these days.", badIndex: 3, accepted: ["had"], hint: ["wish + past simple for now.", "Hozir uchun wish + past simple."], why: ["*I wish I **had***.", "*I wish I had*."], tr: "Shu kunlarda koʻproq boʻsh vaqtim boʻlsa edi." },
        { id: "tc-e5-q4", kind: "mistake", prompt: "I wish I would swim like my brother.", badIndex: 3, accepted: ["could"], hint: ["An ability.", "Qobiliyat."], why: ["*I wish I **could** swim*.", "*I wish I could swim*."], tr: "Akamdek suza olsam edi." },
        { id: "tc-e5-q5", kind: "mistake", prompt: "She would had come if you had called her.", badIndex: 2, accepted: ["have"], hint: ["would + have + V3.", "would + have + V3."], why: ["*would **have** come*.", "*would have come*."], tr: "Unga qoʻngʻiroq qilganingizda edi, u kelgan boʻlardi." },
        { id: "tc-e5-q6", kind: "rightwrong", prompt: "If only I had saved my work before the computer crashed!", accepted: ["right"], hint: ["If only + had + V3?", "If only + had + V3?"], why: ["Correct.", "Toʻgʻri."], tr: "Qani endi kompyuter buzilishidan oldin ishimni saqlaganimda!" },
      ],
    },
    {
      id: "tc-e6",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English.", "Gapni ingliz tilida yozing."],
      questions: [
        { id: "tc-e6-q1", kind: "translate", prompt: "Agar bilganimda edi, aytgan boʻlardim.", accepted: ["If I had known, I would have told you.", "If I had known, I would have said.", "If I'd known, I'd have told you.", "If I had known, I would have told.", "If I had known, I would have told you", "If I'd known, I would have told you."], hint: ["If + had + V3, would have + V3.", "If + had + V3, would have + V3."], why: ["If I **had known**, I **would have told** you.", "If I **had known**, I **would have told** you."], tr: "If I had known, I would have told you." },
        { id: "tc-e6-q2", kind: "translate", prompt: "Qani endi koʻproq oʻqiganimda!", accepted: ["If only I had studied more!", "I wish I had studied more!", "If only I had studied harder!", "I wish I had studied harder!", "If only I'd studied more!", "I wish I'd studied more!"], hint: ["If only / I wish + had + V3.", "If only / I wish + had + V3."], why: ["If only I **had studied** more!", "If only I **had studied** more!"], tr: "If only I had studied more!" },
        { id: "tc-e6-q3", kind: "translate", prompt: "Mashinam boʻlsa edi.", accepted: ["I wish I had a car.", "If only I had a car."], hint: ["Now → wish + past simple.", "Hozir → wish + past simple."], why: ["I wish I **had** a car.", "I wish I **had** a car."], tr: "I wish I had a car." },
        { id: "tc-e6-q4", kind: "translate", prompt: "Yomgʻir yogʻmaganida edi, biz bogʻga borgan boʻlardik.", accepted: ["If it hadn't rained, we would have gone to the park.", "If it had not rained, we would have gone to the park.", "If it hadn't rained, we would have gone to the garden.", "If it had not rained, we would have gone to the garden.", "If it hadn't rained, we'd have gone to the park."], hint: ["If + hadn't + V3, would have + V3.", "If + hadn't + V3, would have + V3."], why: ["If it **hadn't rained**, we **would have gone** to the park.", "If it **hadn't rained**, we **would have gone** to the park."], tr: "If it hadn't rained, we would have gone to the park." },
      ],
    },
    {
      id: "tc-e7",
      title: ["Mixed practice", "Aralash mashq"],
      instr: ["Type the right form of the verb.", "Feʼlning toʻgʻri shaklini yozing."],
      questions: [
        { id: "tc-e7-q1", kind: "type", prompt: "If you ___ (tell) me earlier, I could have helped.", accepted: ["had told", "'d told"], hint: ["If-part: had + V3.", "If qismi: had + V3."], why: ["**had told**.", "**had told**."], tr: "Menga ertaroq aytganingizda edi, yordam bera olardim." },
        { id: "tc-e7-q2", kind: "type", prompt: "I wish my neighbours ___ (stop) playing loud music at night.", accepted: ["would stop"], hint: ["An annoying habit.", "Bezovta qiluvchi odat."], why: ["**would stop**.", "**would stop**."], tr: "Qoʻshnilarim kechasi baland musiqa qoʻyishni bas qilsalar edi." },
        { id: "tc-e7-q3", kind: "type", prompt: "He ___ (not have) the accident if he had been more careful.", accepted: ["wouldn't have had", "would not have had"], hint: ["Negative result: wouldn't have + V3.", "Inkor natija: wouldn't have + V3."], why: ["**wouldn't have had**.", "**wouldn't have had**."], tr: "Ehtiyotkorroq boʻlganida edi, u avariyaga uchramagan boʻlardi." },
        { id: "tc-e7-q4", kind: "type", prompt: "I wish I ___ (be) better at maths.", accepted: ["were", "was"], hint: ["Now; wish + were.", "Hozir; wish + were."], why: ["**were** (or *was*).", "**were** (yoki *was*)."], tr: "Matematikada kuchliroq boʻlsam edi." },
        { id: "tc-e7-q5", kind: "type", prompt: "If they ___ (not lose) the map, they would have arrived on time.", accepted: ["hadn't lost", "had not lost"], hint: ["lose → lost → lost.", "lose → lost → lost."], why: ["**hadn't lost**.", "**hadn't lost**."], tr: "Xaritani yoʻqotmaganlarida edi, oʻz vaqtida yetib kelgan boʻlardilar." },
        { id: "tc-e7-q6", kind: "type", prompt: "What ___ (you / do) if you had missed the plane?", accepted: ["would you have done", "would you've done"], hint: ["would + you + have + V3.", "would + you + have + V3."], why: ["What **would** you **have done**…?", "What **would** you **have done**…?"], tr: "Samolyotdan qolib ketganingizda nima qilgan boʻlardingiz?" },
      ],
    },
  ],
};
