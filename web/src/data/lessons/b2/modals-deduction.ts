import type { Lesson } from "../../../lib/types";

/* B2 · Lesson 3 · Modals of deduction (present and past): must, might, may, could, can't + have + V3. */

export const lesson: Lesson = {
  id: "b2-modals-deduction",
  n: 3,
  title: ["Modals of deduction", "Taxmin modallari"],
  summary: [
    "Guess what is true from the facts: *He **must** be tired. She **can't** be at home. They **might have** missed the bus.*",
    "Faktlarga qarab nima rost ekanini taxmin qilasiz: *He must be tired. She can't be at home. They might have missed the bus.*",
  ],

  glossary: {
    deduction: "xulosa chiqarish, taxmin",
    certain: "aniq, ishonchli",
    possible: "mumkin, ehtimol",
    impossible: "imkonsiz",
    evidence: "dalil",
    "probably": "ehtimol, katta ehtimol bilan",
    "base verb": "feʼlning asosiy shakli",
  },

  sections: [
    {
      id: "what",
      title: ["What is it? (the big idea)", "Bu nima? (asosiy gʻoya)"],
      blocks: [
        { t: "words", items: [["deduction", "xulosa chiqarish, taxmin"], ["evidence", "dalil"], ["certain", "aniq, ishonchli"]] },
        {
          t: "p",
          en: "Sometimes we don't **know** something, but we can **guess** it from the evidence. English uses modal verbs for this: **must** (I'm almost sure it's true), **might / may / could** (it's possible), **can't** (I'm almost sure it's NOT true).",
          uz: "Baʼzan biz biror narsani **bilmaymiz**, lekin dalillarga qarab **taxmin** qila olamiz. Ingliz tilida buning uchun modal feʼllar ishlatiladi: **must** (rost ekaniga deyarli ishonaman), **might / may / could** (ehtimol), **can't** (rost EMASligiga deyarli ishonaman).",
        },
        {
          t: "example",
          en: "The lights are off and nobody is answering. They **must be** out.",
          uz: "Chiroqlar oʻchiq, hech kim javob bermayapti. Ular uyda boʻlmasa kerak (tashqarida boʻlsa kerak).",
          why: ["The evidence makes us almost sure → **must**.", "Dalil bizni deyarli ishontiradi → **must**."],
        },
        {
          t: "table",
          caption: ["How sure are you?", "Qanchalik ishonchingiz komil?"],
          head: ["Modal", "Meaning", "Example"],
          rows: [
            ["**must**", "~95% sure: yes", "She **must** be at work."],
            ["**might / may / could**", "~50%: maybe", "She **might** be at work."],
            ["**can't / couldn't**", "~95% sure: no", "She **can't** be at work. It's Sunday."],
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
          title: ["About now", "Hozir haqida"],
          rows: [
            { form: "+", formula: "subject + **must / might / may / could** + base verb", example: "He **must be** hungry.", uz: "ega + modal + asosiy feʼl" },
            { form: "-", formula: "subject + **can't / might not / may not** + base verb", example: "He **can't be** hungry. He just ate.", uz: "ega + can't + asosiy feʼl" },
            { form: "+", formula: "subject + modal + **be + -ing** (happening now)", example: "They **might be sleeping**.", uz: "ega + modal + be + -ing" },
          ],
        },
        {
          t: "formula",
          title: ["About the past", "Oʻtmish haqida"],
          rows: [
            { form: "+", formula: "subject + **must / might / may / could** + **have + V3**", example: "She **must have forgotten**.", uz: "ega + modal + have + V3" },
            { form: "-", formula: "subject + **can't / couldn't / might not** + **have + V3**", example: "He **can't have seen** us.", uz: "ega + can't + have + V3" },
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**After a modal: no *to*, no -s.** *He must ~~to be~~ be. She might ~~knows~~ know.* For the past: always **have** (never *has* or *had*).",
          uz: "**Modaldan keyin: *to* yoʻq, -s yoʻq.** *He must be. She might know.* Oʻtmish uchun: har doim **have** (*has* yoki *had* emas).",
        },
      ],
    },
    {
      id: "forms",
      title: ["Present and past side by side", "Hozirgi va oʻtgan yonma-yon"],
      blocks: [
        {
          t: "table",
          head: ["Sure / maybe / no", "Now", "Past"],
          rows: [
            ["sure: yes", "It **must be** expensive.", "It **must have been** expensive."],
            ["maybe", "She **might know**.", "She **might have known**."],
            ["sure: no", "He **can't be** serious.", "He **can't have meant** it."],
            ["maybe not", "They **may not be** ready.", "They **may not have heard**."],
          ],
        },
        {
          t: "example",
          en: "Ali didn't come to class. He **might have been** ill, or he **may have overslept**.",
          uz: "Ali darsga kelmadi. U kasal boʻlib qolgan boʻlishi mumkin, yoki uxlab qolgandir.",
          why: ["Two possible reasons in the past → **might / may have + V3**.", "Oʻtmishdagi ikki ehtimoliy sabab → **might / may have + V3**."],
        },
      ],
    },
    {
      id: "more",
      title: ["must, might, can't: more detail", "must, might, can't: batafsil"],
      blocks: [
        { t: "words", items: [["probably", "ehtimol, katta ehtimol bilan"], ["possible", "mumkin"], ["impossible", "imkonsiz"]] },
        {
          t: "p",
          en: "**might, may and could** mean almost the same when we guess. *It **could** rain later = it **might** rain later.* **may** is a bit more formal.",
          uz: "Taxmin qilganda **might, may va could** deyarli bir xil maʼno beradi. *It could rain later = it might rain later.* **may** biroz rasmiyroq.",
        },
        {
          t: "p",
          en: "**couldn't have** = can't have (past, sure: no): *She **couldn't have taken** the money. She was with me all day.*",
          uz: "**couldn't have** = can't have (oʻtmish, aniq: yoʻq): *She couldn't have taken the money. She was with me all day.*",
        },
        {
          t: "note",
          tone: "tip",
          en: "Add **well** to make it more likely: *He **might well** be right* (= quite probably).",
          uz: "Ehtimolni oshirish uchun **well** qoʻshing: *He might well be right* (= ancha ehtimol).",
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
          en: "**The opposite of must (deduction) is can't, not mustn't.** *He must be rich* ↔ *He **can't** be rich.* *mustn't* means 'it is not allowed'.",
          uz: "**must (taxmin) ning teskarisi – can't, mustn't emas.** *He must be rich* ↔ *He can't be rich.* *mustn't* – 'mumkin emas, taqiqlangan' degani.",
        },
        {
          t: "p",
          en: "**could have + V3 has two meanings:** a guess (*She could have left already*) or a chance that didn't happen (*You could have told me!* = you didn't tell me).",
          uz: "**could have + V3 ikki maʼnoga ega:** taxmin (*She could have left already*) yoki amalga oshmagan imkoniyat (*You could have told me!* = siz menga aytmadingiz).",
        },
        {
          t: "p",
          en: "**must have + V3 is only a guess.** For past obligation use *had to*: *I **had to** work yesterday* (not *I must have worked*).",
          uz: "**must have + V3 faqat taxmin.** Oʻtmishdagi majburiyat uchun *had to* ishlating: *I had to work yesterday* (*I must have worked* emas).",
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
            "**Reacting to news:** *You've been travelling all day? You must be exhausted!*",
            "**Explaining a mystery:** *The window is open. Someone must have come in.*",
            "**Talking about possibilities:** *Don't wait. The meeting might go on for hours.*",
          ],
          uz: [
            "**Yangilikka munosabat:** *You've been travelling all day? You must be exhausted!*",
            "**Sirni tushuntirish:** *The window is open. Someone must have come in.*",
            "**Ehtimollar haqida gapirish:** *Don't wait. The meeting might go on for hours.*",
          ],
        },
        {
          t: "example",
          en: "That **can't be** Aziz. He's in Tashkent this week.",
          uz: "Bu Aziz boʻlishi mumkin emas. U bu hafta Toshkentda.",
          why: ["The fact (he's in Tashkent) makes it impossible → **can't**.", "Fakt (u Toshkentda) buni imkonsiz qiladi → **can't**."],
        },
      ],
    },
    {
      id: "signals",
      title: ["Signal words", "Belgi soʻzlar"],
      blocks: [
        {
          t: "table",
          head: ["You hear / think…", "Use"],
          rows: [
            ["I'm sure that… / Obviously… / I bet…", "**must**"],
            ["Perhaps… / Maybe… / It's possible that…", "**might / may / could**"],
            ["It's impossible that… / No way…", "**can't / couldn't**"],
            ["yesterday, last night, already (a past guess)", "modal + **have + V3**"],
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
            ["charchagan **boʻlsa kerak**", "he **must be** tired", "*…sa kerak* (ishonch bilan) ≈ must."],
            ["uyda **boʻlishi mumkin**", "she **might be** at home", "*…ishi mumkin* = might / may / could."],
            ["u **boʻlishi mumkin emas**", "it **can't be** him", "Not *mustn't*!"],
            ["unutib qoʻygan **boʻlsa kerak**", "she **must have forgotten**", "Past guess → have + V3."],
          ],
        },
        {
          t: "p",
          en: "In Uzbek, *…sa kerak* covers both 'must' and 'probably'. In English choose by how sure you are: very sure → *must*, not so sure → *probably* or *might*.",
          uz: "Oʻzbek tilida *…sa kerak* ham 'must', ham 'probably' maʼnosini beradi. Ingliz tilida qanchalik ishonchingizga qarab tanlang: juda ishonchli → *must*, unchalik emas → *probably* yoki *might*.",
        },
      ],
    },
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Keng tarqalgan xatolar va ular nega xato"],
      blocks: [
        { t: "mistake", wrong: "He must to be at home.", right: "He must **be** at home.", why: ["No *to* after a modal.", "Modaldan keyin *to* yoʻq."] },
        { t: "mistake", wrong: "She mustn't be his sister. They look so different.", right: "She **can't** be his sister.", why: ["Sure *no* → can't.", "Aniq 'yoʻq' → can't."] },
        { t: "mistake", wrong: "They must had left early.", right: "They must **have** left early.", why: ["Past guess → modal + have + V3.", "Oʻtmish taxmin → modal + have + V3."] },
        { t: "mistake", wrong: "He might has forgotten.", right: "He might **have** forgotten.", why: ["Always *have* after a modal.", "Modaldan keyin har doim *have*."] },
      ],
    },
    {
      id: "summary",
      title: ["Summary: cheat sheet", "Xulosa: qisqa eslatma"],
      blocks: [
        {
          t: "table",
          head: ["How sure", "Now", "Past"],
          rows: [
            ["yes (~95%)", "must + verb", "must have + V3"],
            ["maybe (~50%)", "might / may / could + verb", "might / may / could have + V3"],
            ["no (~95%)", "can't / couldn't + verb", "can't / couldn't have + V3"],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "must = sure yes; can't = sure no; might / may / could = maybe.",
            "Base verb after a modal: no *to*, no *-s*.",
            "Past guess: modal + have + V3.",
            "The opposite of *must* (a guess) is *can't*, not *mustn't*.",
            "Happening now: modal + be + -ing.",
          ],
          uz: [
            "must = aniq ha; can't = aniq yoʻq; might / may / could = balki.",
            "Modaldan keyin asosiy feʼl: *to* yoʻq, *-s* yoʻq.",
            "Oʻtmish taxmin: modal + have + V3.",
            "*must* (taxmin) ning teskarisi – *can't*, *mustn't* emas.",
            "Hozir boʻlayotgan: modal + be + -ing.",
          ],
        },
      ],
    },
  ],

  exercises: [
    {
      id: "md-e1",
      title: ["must, might or can't?", "must, might yoki can't?"],
      instr: ["Choose the best modal.", "Eng mos modalni tanlang."],
      questions: [
        { id: "md-e1-q1", kind: "choose", prompt: "You've been working for 12 hours. You ___ be tired.", options: ["must", "can't", "might not"], accepted: ["must"], hint: ["Are you almost sure?", "Deyarli ishonchingiz komilmi?"], why: ["Sure yes → **must**.", "Aniq ha → **must**."], tr: "12 soatdan beri ishlayapsiz. Charchagan boʻlsangiz kerak." },
        { id: "md-e1-q2", kind: "choose", prompt: "That ___ be Malika's bag. Hers is red, and this one is blue.", options: ["can't", "must", "might"], accepted: ["can't"], hint: ["The facts say no.", "Faktlar 'yoʻq' deydi."], why: ["Sure no → **can't**.", "Aniq yoʻq → **can't**."], tr: "Bu Malikaning sumkasi boʻlishi mumkin emas. Uniki qizil, bu esa koʻk." },
        { id: "md-e1-q3", kind: "choose", prompt: "Take an umbrella. It ___ rain later.", options: ["might", "must", "can't"], accepted: ["might"], hint: ["Maybe, not sure.", "Balki, aniq emas."], why: ["Maybe → **might**.", "Balki → **might**."], tr: "Soyabon oling. Keyinroq yomgʻir yogʻishi mumkin." },
        { id: "md-e1-q4", kind: "choose", prompt: "He's got three cars and a big house. He ___ be rich.", options: ["must", "can't", "may not"], accepted: ["must"], hint: ["The evidence is strong.", "Dalil kuchli."], why: ["**must** be rich.", "**must** be rich."], tr: "Uning uchta mashinasi va katta uyi bor. U boy boʻlsa kerak." },
        { id: "md-e1-q5", kind: "choose", prompt: "I'm not sure where Javohir is. He ___ be in the library.", options: ["could", "must", "can't"], accepted: ["could"], hint: ["You don't know.", "Siz bilmaysiz."], why: ["Maybe → **could**.", "Balki → **could**."], tr: "Javohir qayerdaligini aniq bilmayman. Kutubxonada boʻlishi mumkin." },
        { id: "md-e1-q6", kind: "choose", prompt: "You ___ be hungry! You've just eaten a huge plov.", options: ["can't", "must", "might"], accepted: ["can't"], hint: ["Is it possible?", "Bu mumkinmi?"], why: ["Sure no → **can't**.", "Aniq yoʻq → **can't**."], tr: "Och boʻlishingiz mumkin emas! Hozirgina katta plov yedingiz." },
      ],
    },
    {
      id: "md-e2",
      title: ["Guesses about the past", "Oʻtmish haqida taxminlar"],
      instr: ["Type the modal + have + V3.", "Modal + have + V3 yozing."],
      questions: [
        { id: "md-e2-q1", kind: "type", prompt: "The ground is wet. It ___ (must / rain) in the night.", accepted: ["must have rained", "must've rained", "must have been raining"], hint: ["must + have + V3.", "must + have + V3."], why: ["**must have rained**.", "**must have rained**."], tr: "Yer hoʻl. Kechasi yomgʻir yogʻgan boʻlsa kerak." },
        { id: "md-e2-q2", kind: "type", prompt: "She didn't answer. She ___ (might / not hear) the phone.", accepted: ["might not have heard"], hint: ["might not + have + V3.", "might not + have + V3."], why: ["**might not have heard**.", "**might not have heard**."], tr: "U javob bermadi. Telefonni eshitmagan boʻlishi mumkin." },
        { id: "md-e2-q3", kind: "type", prompt: "He ___ (can't / take) the money. He wasn't here.", accepted: ["can't have taken", "cannot have taken", "couldn't have taken"], hint: ["can't + have + V3.", "can't + have + V3."], why: ["**can't have taken**.", "**can't have taken**."], tr: "U pulni olgan boʻlishi mumkin emas. U bu yerda yoʻq edi." },
        { id: "md-e2-q4", kind: "type", prompt: "I can't find my keys. I ___ (may / leave) them in the car.", accepted: ["may have left", "might have left", "could have left"], hint: ["may + have + V3.", "may + have + V3."], why: ["**may have left**.", "**may have left**."], tr: "Kalitlarimni topa olmayapman. Ularni mashinada qoldirgan boʻlishim mumkin." },
        { id: "md-e2-q5", kind: "type", prompt: "They got 100% in the test. They ___ (must / study) a lot.", accepted: ["must have studied", "must've studied", "must have been studying"], hint: ["Sure yes, past.", "Aniq ha, oʻtmish."], why: ["**must have studied**.", "**must have studied**."], tr: "Ular testdan 100% olishdi. Koʻp oʻqigan boʻlsalar kerak." },
        { id: "md-e2-q6", kind: "type", prompt: "Aziz is late. He ___ (could / miss) the bus.", accepted: ["could have missed", "might have missed", "may have missed"], hint: ["Maybe, past.", "Balki, oʻtmish."], why: ["**could have missed**.", "**could have missed**."], tr: "Aziz kechikyapti. Avtobusdan qolib ketgan boʻlishi mumkin." },
      ],
    },
    {
      id: "md-e3",
      title: ["Now or past?", "Hozirmi yoki oʻtmishmi?"],
      instr: ["Choose the right form.", "Toʻgʻri shaklni tanlang."],
      questions: [
        { id: "md-e3-q1", kind: "choose", prompt: "Listen! Someone ___ in the next room.", options: ["must be singing", "must have sung", "must sing"], accepted: ["must be singing"], hint: ["It's happening now.", "Hozir boʻlyapti."], why: ["Now + activity → **must be + -ing**.", "Hozir + faoliyat → **must be + -ing**."], tr: "Eshiting! Qoʻshni xonada kimdir qoʻshiq aytayotgan boʻlsa kerak." },
        { id: "md-e3-q2", kind: "choose", prompt: "The film ___ really good. Everyone was talking about it yesterday.", options: ["must have been", "must be being", "must had been"], accepted: ["must have been"], hint: ["The film was yesterday.", "Film kecha boʻlgan."], why: ["Past → **must have been**.", "Oʻtmish → **must have been**."], tr: "Film juda yaxshi boʻlgan boʻlsa kerak. Kecha hamma u haqida gapirayotgan edi." },
        { id: "md-e3-q3", kind: "choose", prompt: "Don't call him now. He ___ still.", options: ["might be sleeping", "might have slept", "might sleeps"], accepted: ["might be sleeping"], hint: ["now + still.", "hozir + still."], why: ["**might be sleeping**.", "**might be sleeping**."], tr: "Unga hozir qoʻngʻiroq qilmang. U hali uxlayotgan boʻlishi mumkin." },
        { id: "md-e3-q4", kind: "choose", prompt: "She ___ my message. She hasn't replied.", options: ["can't have read", "can't read", "mustn't have read"], accepted: ["can't have read"], hint: ["A guess about the past, sure no.", "Oʻtmish haqida taxmin, aniq yoʻq."], why: ["**can't have read**.", "**can't have read**."], tr: "U xabarimni oʻqigan boʻlishi mumkin emas. Javob bermadi." },
        { id: "md-e3-q5", kind: "choose", prompt: "This answer ___ right. It doesn't make sense.", options: ["can't be", "mustn't be", "can't have"], accepted: ["can't be"], hint: ["A guess about now.", "Hozir haqida taxmin."], why: ["**can't be** right.", "**can't be** right."], tr: "Bu javob toʻgʻri boʻlishi mumkin emas. Maʼnosi yoʻq." },
        { id: "md-e3-q6", kind: "rightwrong", prompt: "He must have left early, because his coat isn't here.", accepted: ["right"], hint: ["Check: must + have + V3.", "Tekshiring: must + have + V3."], why: ["Correct.", "Toʻgʻri."], tr: "U erta ketgan boʻlsa kerak, chunki paltosi bu yerda yoʻq." },
      ],
    },
    {
      id: "md-e4",
      title: ["Rewrite with a modal", "Modal bilan qayta yozing"],
      instr: ["Type the missing modal phrase.", "Tushib qolgan modal iborani yozing."],
      questions: [
        { id: "md-e4-q1", kind: "type", prompt: "I'm sure he is at work. → He ___ at work.", accepted: ["must be"], hint: ["I'm sure = …", "I'm sure = …"], why: ["**must be**.", "**must be**."], tr: "U ishda boʻlsa kerak." },
        { id: "md-e4-q2", kind: "type", prompt: "Perhaps she is ill. → She ___ ill.", accepted: ["might be", "may be", "could be"], hint: ["Perhaps = maybe.", "Perhaps = balki."], why: ["**might / may / could be**.", "**might / may / could be**."], tr: "U kasal boʻlishi mumkin." },
        { id: "md-e4-q3", kind: "type", prompt: "It's impossible that they are brothers. → They ___ brothers.", accepted: ["can't be", "cannot be", "couldn't be"], hint: ["Impossible = sure no.", "Imkonsiz = aniq yoʻq."], why: ["**can't be**.", "**can't be**."], tr: "Ular aka-uka boʻlishi mumkin emas." },
        { id: "md-e4-q4", kind: "type", prompt: "I'm sure you made a mistake. → You ___ a mistake.", accepted: ["must have made", "must've made"], hint: ["Sure + past.", "Aniq + oʻtmish."], why: ["**must have made**.", "**must have made**."], tr: "Siz xato qilgan boʻlsangiz kerak." },
        { id: "md-e4-q5", kind: "type", prompt: "Perhaps they went to the park. → They ___ to the park.", accepted: ["might have gone", "may have gone", "could have gone"], hint: ["Maybe + past.", "Balki + oʻtmish."], why: ["**might have gone**.", "**might have gone**."], tr: "Ular bogʻga borgan boʻlishi mumkin." },
        { id: "md-e4-q6", kind: "type", prompt: "It's impossible that she said that. → She ___ that.", accepted: ["can't have said", "cannot have said", "couldn't have said"], hint: ["Impossible + past.", "Imkonsiz + oʻtmish."], why: ["**can't have said**.", "**can't have said**."], tr: "U buni aytgan boʻlishi mumkin emas." },
      ],
    },
    {
      id: "md-e5",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one. For 'right or wrong', choose.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing. 'Toʻgʻri yoki xato' savollarida tanlang."],
      questions: [
        { id: "md-e5-q1", kind: "mistake", prompt: "She must is very happy today.", badIndex: 2, accepted: ["be"], hint: ["What form comes after a modal?", "Modaldan keyin qaysi shakl keladi?"], why: ["*She must **be** happy*: base verb after a modal.", "*She must be happy*: modaldan keyin asosiy feʼl."], tr: "U bugun juda xursand boʻlsa kerak." },
        { id: "md-e5-q2", kind: "mistake", prompt: "They might has missed the train this morning.", badIndex: 2, accepted: ["have"], hint: ["modal + have + V3.", "modal + have + V3."], why: ["*might **have** missed*.", "*might have missed*."], tr: "Ular bugun ertalab poyezddan qolib ketgan boʻlishi mumkin." },
        { id: "md-e5-q3", kind: "mistake", prompt: "He mustn't be the teacher, he looks about fifteen.", badIndex: 1, accepted: ["can't", "cannot"], hint: ["Sure no in a guess.", "Taxmindagi aniq yoʻq."], why: ["*He **can't** be the teacher*.", "*He can't be the teacher*."], tr: "U oʻqituvchi boʻlishi mumkin emas, oʻn besh yoshlarda koʻrinadi." },
        { id: "md-e5-q4", kind: "mistake", prompt: "You must have saw him at the party last night.", badIndex: 3, accepted: ["seen"], hint: ["have + V3.", "have + V3."], why: ["*must have **seen***.", "*must have seen*."], tr: "Siz uni kecha bazmda koʻrgan boʻlsangiz kerak." },
        { id: "md-e5-q5", kind: "mistake", prompt: "It might rains this afternoon, so take a coat.", badIndex: 2, accepted: ["rain"], hint: ["No -s after a modal.", "Modaldan keyin -s yoʻq."], why: ["*It might **rain***.", "*It might rain*."], tr: "Bugun tushdan keyin yomgʻir yogʻishi mumkin, palto oling." },
        { id: "md-e5-q6", kind: "rightwrong", prompt: "He can't have finished already: he only started ten minutes ago.", accepted: ["right"], hint: ["can't + have + V3?", "can't + have + V3?"], why: ["Correct.", "Toʻgʻri."], tr: "U allaqachon tugatgan boʻlishi mumkin emas: endigina oʻn daqiqa oldin boshladi." },
        { id: "md-e5-q7", kind: "rightwrong", prompt: "She must had forgotten about the meeting.", accepted: ["wrong"], hint: ["have or had?", "have yoki had?"], why: ["→ *She must **have** forgotten.*", "→ *She must have forgotten.*"], tr: "U uchrashuvni unutgan boʻlsa kerak." },
      ],
    },
    {
      id: "md-e6",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English.", "Gapni ingliz tilida yozing."],
      questions: [
        { id: "md-e6-q1", kind: "translate", prompt: "U charchagan boʻlsa kerak.", accepted: ["He must be tired.", "She must be tired."], hint: ["Sure yes, now.", "Aniq ha, hozir."], why: ["He **must be** tired.", "He **must be** tired."], tr: "He must be tired." },
        { id: "md-e6-q2", kind: "translate", prompt: "Bu rost boʻlishi mumkin emas.", accepted: ["It can't be true.", "This can't be true.", "That can't be true.", "It cannot be true.", "This cannot be true.", "That cannot be true."], hint: ["Sure no.", "Aniq yoʻq."], why: ["It **can't be** true.", "It **can't be** true."], tr: "It can't be true." },
        { id: "md-e6-q3", kind: "translate", prompt: "Ular adashib qolgan boʻlishi mumkin.", accepted: ["They might have got lost.", "They may have got lost.", "They could have got lost.", "They might have gotten lost.", "They may have gotten lost.", "They could have gotten lost."], hint: ["Maybe + past: get lost.", "Balki + oʻtmish: get lost."], why: ["They **might have got** lost.", "They **might have got** lost."], tr: "They might have got lost." },
        { id: "md-e6-q4", kind: "translate", prompt: "U eshikni yopishni unutgan boʻlsa kerak.", accepted: ["He must have forgotten to close the door.", "She must have forgotten to close the door.", "He must have forgotten to shut the door.", "She must have forgotten to shut the door.", "He must have forgotten to lock the door.", "She must have forgotten to lock the door."], hint: ["must have + V3.", "must have + V3."], why: ["She **must have forgotten** to close the door.", "She **must have forgotten** to close the door."], tr: "She must have forgotten to close the door." },
      ],
    },
    {
      id: "md-e7",
      title: ["Mixed practice", "Aralash mashq"],
      instr: ["Type the missing words.", "Tushib qolgan soʻzlarni yozing."],
      questions: [
        { id: "md-e7-q1", kind: "type", prompt: "Whose phone is this? It ___ (might / be) Ali's. He was sitting here.", accepted: ["might be", "may be", "could be"], hint: ["maybe, now.", "balki, hozir."], why: ["**might be**.", "**might be**."], tr: "Bu kimning telefoni? Alinikidir. U shu yerda oʻtirgan edi." },
        { id: "md-e7-q2", kind: "type", prompt: "The shop is dark. It ___ (must / close) early today.", accepted: ["must have closed", "must've closed"], hint: ["A past guess.", "Oʻtmish taxmin."], why: ["**must have closed**.", "**must have closed**."], tr: "Doʻkon qorongʻi. Bugun erta yopilgan boʻlsa kerak." },
        { id: "md-e7-q3", kind: "type", prompt: "You ___ (can't / be) serious! That's a crazy idea.", accepted: ["can't be", "cannot be"], hint: ["Sure no, now.", "Aniq yoʻq, hozir."], why: ["**can't be**.", "**can't be**."], tr: "Jiddiy boʻlishingiz mumkin emas! Bu aqldan ozgan fikr." },
        { id: "md-e7-q4", kind: "type", prompt: "Where's my phone? I ___ (might / drop) it in the taxi.", accepted: ["might have dropped", "may have dropped", "could have dropped"], hint: ["Maybe, past.", "Balki, oʻtmish."], why: ["**might have dropped**.", "**might have dropped**."], tr: "Telefonim qayerda? Uni taksida tushirib qoldirgan boʻlishim mumkin." },
        { id: "md-e7-q5", kind: "order", prompt: "must / they / been / have / waiting / hours / for", words: ["They", "must", "have", "been", "waiting", "for", "hours"], accepted: ["They must have been waiting for hours."], hint: ["must + have + been + -ing.", "must + have + been + -ing."], why: ["**They must have been waiting for hours.**", "**They must have been waiting for hours.**"], tr: "Ular soatlab kutgan boʻlsalar kerak." },
        { id: "md-e7-q6", kind: "type", prompt: "She ___ (can't / see) me. She walked past without a word.", accepted: ["can't have seen", "cannot have seen", "couldn't have seen"], hint: ["Sure no, past.", "Aniq yoʻq, oʻtmish."], why: ["**can't have seen**.", "**can't have seen**."], tr: "U meni koʻrmagan boʻlsa kerak. Indamay yonimdan oʻtib ketdi." },
      ],
    },
  ],
};
