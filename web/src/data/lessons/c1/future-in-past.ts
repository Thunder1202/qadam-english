import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* C1 · Unit 13 · Future in the past: would, was / were going to, was / were about to, was / were to (have), was / were due to. */

const WOULD: Pair = ["*would* = *will* seen from the past: *Nobody knew the stars **would** create new elements.*", "*would* = oʻtmishdan qaralgan *will*."];
const GOING: Pair = ["*was / were going to* = a past plan, often one that didn't happen: *I **was going to** call you, but I forgot.*", "*was / were going to* = oʻtmishdagi reja, koʻpincha amalga oshmagan."];
const ABOUT: Pair = ["*was / were about to* + verb = just before something happened: *We **were about to** leave when it started to rain.*", "*was / were about to* = biror narsa boʻlishidan sal oldin."];
const WASTO: Pair = ["*was / were to* + verb = fate, what happened later (formal): *The small village **was to** become a great city.*", "*was / were to* + feʼl = taqdir, keyin nima boʻlgani (rasmiy)."];
const WASTOHAVE: Pair = ["*was / were to have* + past participle = a plan that failed: *The bridge **was to have been** finished in 2020.*", "*was / were to have* + III shakl = amalga oshmagan reja."];

export const lesson: Lesson = {
  id: "c1-future-in-past",
  n: 13,
  title: ["Future in the past", "Oʻtmishdagi kelasi zamon"],
  summary: [
    "Tell history from inside the story: *Early humans had no idea that farming **would** change everything. Samarkand **was to become** the heart of the Silk Road. The caravan **was about to** leave when the storm hit.*",
    "Tarixni hikoya ichidan aytib bering: *would · was to become · was about to*.",
  ],
  glossary: { threshold: "ostona, chegara", civilisation: "sivilizatsiya", agriculture: "dehqonchilik", empire: "imperiya", "collective learning": "jamoaviy oʻrganish" },
  sections: [
    sec("what",
      p("When you tell a story in the past, you often need to talk about what was **still in the future** at that time. English uses past forms of future structures: *will → would*, *am going to → was going to*, *am about to → was about to*.",
        "Oʻtmishdagi voqeani aytganda, oʻsha paytda hali **kelajak** boʻlgan narsa haqida gapirish kerak boʻladi. Ingliz tili kelasi zamon tuzilmalarining oʻtgan shakllarini ishlatadi: *will → would*, *am going to → was going to*."),
      ex("When the first stars formed, nobody could know that they **would** one day produce the elements of life.", "Birinchi yulduzlar paydo boʻlganda, ular bir kun hayot elementlarini yaratishini hech kim bilmas edi.", ["*would* = future from that moment.", "*would* = oʻsha paytdan qaraganda kelajak."])),
    sec("built",
      formula(["Forms", "Shakllar"], [
        { form: "+", formula: "subject + would + verb", example: "She knew she **would** never forget that day.", uz: "U bu kunni hech qachon unutmasligini bilardi." },
        { form: "+", formula: "subject + was / were going to + verb", example: "We **were going to** visit Bukhara, but the trip was cancelled.", uz: "Buxoroga bormoqchi edik, lekin safar bekor qilindi." },
        { form: "+", formula: "subject + was / were about to + verb", example: "I **was about to** leave when you called.", uz: "Siz qoʻngʻiroq qilganingizda, endi chiqmoqchi edim." },
        { form: "+", formula: "subject + was / were to + verb", example: "Amir Temur **was to** build one of the greatest empires in Asia.", uz: "Amir Temur keyinchalik Osiyodagi eng buyuk imperiyalardan birini barpo etdi." },
        { form: "+", formula: "subject + was / were to have + past participle", example: "The museum **was to have opened** last year.", uz: "Muzey oʻtgan yili ochilishi kerak edi (lekin ochilmadi)." }])),
    sec("forms",
      table(["Present → past", "Hozir → oʻtmish"], ["Present view", "Past view"], [
        ["I think it will rain.", "I thought it would rain."],
        ["I'm going to study medicine.", "I was going to study medicine."],
        ["The train is about to leave.", "The train was about to leave."],
        ["The meeting is due to start at 9.", "The meeting was due to start at 9."]])),
    sec("more",
      p("*was / were to* is common in history and biographies to show what happened **later**, as if it were fate: *He left school at 15. Ten years later he **was to** become president.*",
        "*was / were to* tarix va tarjimai hollarda keyin nima boʻlganini, xuddi taqdirdek koʻrsatish uchun koʻp ishlatiladi."),
      tip("*was about to* is often followed by *when*: *I was about to give up **when** I found the answer.*", "*was about to* dan keyin koʻpincha *when* keladi.")),
    sec("exceptions",
      warn("After *was going to* and *was about to*, use the base verb: *was going to **call***, not *was going to called*.", "*was going to / was about to* dan keyin oddiy feʼl: *was going to call*."),
      warn("Reported speech also changes *will* to *would*: *She said she **would** help.*", "Koʻchirma gapda ham *will* → *would*: *She said she would help.*")),
    sec("use",
      table(["Big history", "Katta tarix"], ["Moment", "Sentence"], [
        ["the Big Bang", "13.7 billion years ago, the universe began; stars would soon light it up."],
        ["the first stars", "These stars were to create the chemical elements we are made of."],
        ["farming", "Early farmers couldn't know that agriculture would change the planet."],
        ["today", "Fossil fuels were about to give humans a huge new source of energy."]])),
    sec("signals",
      words(["would", "-ar edi (kelajak)"], ["was going to", "… moqchi edi"], ["was about to", "endi … moqchi edi"], ["was to become", "keyinchalik … boʻldi"], ["was due to", "… kerak edi (reja)"], ["little did they know", "ular bilmas edi"])),
    sec("uzbek",
      diff(["Uzbek: *bormoqchi edik*, *chiqmoqchi edim*.", "English: *we were going to go*, *I was about to leave*.", "Uzbek *keyinchalik … boʻldi* often = English *was to become*."],
        ["Oʻzbekcha: *bormoqchi edik*, *chiqmoqchi edim*.", "Inglizcha: *we were going to go*, *I was about to leave*.", "*keyinchalik … boʻldi* koʻpincha = *was to become*."])),
    sec("mistakes",
      mistake("I knew she will win the competition.", "I knew she **would** win the competition.", WOULD),
      mistake("We were going to visited Khiva.", "We were going to **visit** Khiva.", GOING),
      mistake("I was about leave when you called.", "I was about **to** leave when you called.", ABOUT)),
    sec("summary",
      rule("would = future seen from the past. was going to = past plan. was about to = just before. was to + verb = what happened later. was to have + pp = plan that failed.",
        "would = oʻtmishdan qaralgan kelajak. was going to = oʻtgan reja. was about to = sal oldin. was to + feʼl = keyin nima boʻlgani. was to have + III = amalga oshmagan reja.")),
  ],
  exercises: [
    exercise("c1fp-e1", 1, ["Complete the sentence", "Gapni toʻldiring"], ["Write the missing word.", "Tushib qolgan soʻzni yozing."], [
      t("c1fp-e1-q1", "I knew she ___ win. She always does. (will → past)", ["would"], WOULD, ["*will* → **would**.", "*will* → **would**."], "Uning yutishini bilardim. U doim yutadi."),
      t("c1fp-e1-q2", "We were ___ to visit Bukhara, but the trip was cancelled.", ["going"], GOING, ["*were **going** to*.", "*were going to*."], "Buxoroga bormoqchi edik, lekin safar bekor qilindi."),
      t("c1fp-e1-q3", "I was about ___ leave when you called.", ["to"], ABOUT, ["*about **to***.", "*about to*."], "Siz qoʻngʻiroq qilganingizda endi chiqmoqchi edim."),
      t("c1fp-e1-q4", "The small trading town ___ to become a great city. (fate, formal)", ["was"], WASTO, ["**was** to become.", "**was** to become."], "Kichik savdo shaharchasi keyinchalik buyuk shaharga aylandi."),
      t("c1fp-e1-q5", "The bridge was to have ___ finished in 2020, but it wasn't. (be)", ["been"], WASTOHAVE, ["*was to have **been** finished*.", "*was to have been finished*."], "Koʻprik 2020-yilda bitishi kerak edi, lekin bitmadi."),
      t("c1fp-e1-q6", "She promised she ___ write every week.", ["would"], WOULD, ["Reported *will* → **would**.", "Koʻchirma *will* → **would**."], "U har hafta yozishga vaʼda berdi."),
      t("c1fp-e1-q7", "They were about to give ___ when they found water. (stop trying)", ["up"], ABOUT, ["*give **up***.", "*give up*."], "Ular suv topganlarida endi taslim boʻlmoqchi edilar."),
      t("c1fp-e1-q8", "The train was due ___ leave at 6, but it was late.", ["to"], GOING, ["*due **to** leave*.", "*due to leave*."], "Poyezd soat 6 da joʻnashi kerak edi, lekin kechikdi."),
    ]),
    exercise("c1fp-e2", 2, ["Choose the best answer", "Eng yaxshi javobni tanlang"], ["Pick the best answer.", "Eng toʻgʻri javobni tanlang."], [
      c("c1fp-e2-q1", "Early farmers had no idea that agriculture ___ change the planet.", ["would", "will", "is going to"], WOULD, ["Past story → **would**.", "Oʻtgan hikoya → **would**."], "Ilk dehqonlar dehqonchilik sayyorani oʻzgartirishini bilmas edi."),
      c("c1fp-e2-q2", "I ___ call you, but my phone died.", ["was going to", "will", "am about to"], GOING, ["Failed plan → **was going to**.", "Amalga oshmagan reja → **was going to**."], "Senga qoʻngʻiroq qilmoqchi edim, lekin telefonim oʻchib qoldi."),
      c("c1fp-e2-q3", "We were ___ to start the exam when the lights went out.", ["about", "going about", "due about"], ABOUT, ["*were **about** to*.", "*were about to*."], "Chiroqlar oʻchganida, endi imtihonni boshlamoqchi edik."),
      c("c1fp-e2-q4", "He left school at 15, but he ___ become a famous scientist.", ["was to", "is to", "will"], WASTO, ["Fate → **was to**.", "Taqdir → **was to**."], "U 15 yoshida maktabni tashladi, lekin keyinchalik mashhur olim boʻldi."),
      c("c1fp-e2-q5", "The concert was to have ___ place in May, but it was cancelled.", ["taken", "take", "took"], WASTOHAVE, ["*was to have **taken***.", "*was to have taken*."], "Konsert may oyida boʻlishi kerak edi, lekin bekor qilindi."),
      c("c1fp-e2-q6", "She said the results ___ ready on Monday.", ["would be", "will be", "are being"], WOULD, ["Reported → **would be**.", "Koʻchirma → **would be**."], "U natijalar dushanba kuni tayyor boʻlishini aytdi."),
      c("c1fp-e2-q7", "Little did the merchants know that the route ___ soon disappear.", ["would", "will", "was"], WOULD, ["Past story → **would**.", "Oʻtgan hikoya → **would**."], "Savdogarlar bu yoʻl tez orada yoʻqolishini bilmas edi."),
      c("c1fp-e2-q8", "I was going to buy that book, but somebody ___ it first.", ["bought", "buys", "will buy"], GOING, ["Past → **bought**.", "Oʻtgan zamon → **bought**."], "Bu kitobni sotib olmoqchi edim, lekin kimdir oldinroq olib qoʻydi."),
    ]),
    exercise("c1fp-e3", 3, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("c1fp-e3-q1", "I knew she will win the competition.", 3, ["would"], WOULD, ["*I knew she **would** win*.", "*I knew she would win*."], "Uning musobaqada yutishini bilardim."),
      m("c1fp-e3-q2", "We were going to visited Khiva last summer.", 4, ["visit"], GOING, ["*going to **visit***.", "*going to visit*."], "Oʻtgan yozda Xivaga bormoqchi edik."),
      m("c1fp-e3-q3", "I was about to leaving when you called.", 4, ["leave"], ABOUT, ["*about to **leave***.", "*about to leave*."], "Siz qoʻngʻiroq qilganingizda endi chiqmoqchi edim."),
      m("c1fp-e3-q4", "The village is to become a great city centuries later.", 2, ["was"], WASTO, ["Past story → *was to become*.", "Oʻtgan hikoya → *was to become*."], "Qishloq asrlar oʻtib buyuk shaharga aylandi."),
      m("c1fp-e3-q5", "The museum was to have open last year.", 5, ["opened"], WASTOHAVE, ["*was to have **opened***.", "*was to have opened*."], "Muzey oʻtgan yili ochilishi kerak edi."),
      m("c1fp-e3-q6", "He promised he will help me with my project.", 3, ["would"], WOULD, ["*promised he **would***.", "*promised he would*."], "U loyihamda yordam berishga vaʼda berdi."),
      rw("c1fp-e3-q7", "The caravan was about to leave when the storm hit.", true, ABOUT, ["Right!", "Toʻgʻri!"], "Boʻron boshlanganda karvon endi yoʻlga chiqmoqchi edi."),
      rw("c1fp-e3-q8", "I was going to called you, but I forgot.", false, GOING, ["*I was going to call you, but I forgot.*", "*I was going to call you, but I forgot.*"], "Senga qoʻngʻiroq qilmoqchi edim, lekin unutdim."),
    ]),
    exercise("c1fp-e4", 4, ["Rewrite in the past", "Oʻtmishda qayta yozing"], ["Use the words given.", "Berilgan soʻzlardan foydalaning."], [
      f("c1fp-e4-q1", "\"I'll help you.\" → She said …", ["She said she would help me.", "She said that she would help me.", "She said she would help you.", "She said that she would help you."], WOULD, ["*She said she would help me.*", "*She said she would help me.*"], "U menga yordam berishini aytdi."),
      f("c1fp-e4-q2", "I planned to phone you, but I didn't. (was going to)", ["I was going to phone you, but I didn't.", "I was going to phone you but I didn't.", "I was going to call you, but I didn't."], GOING, ["*I was going to phone you, but I didn't.*", "*I was going to phone you, but I didn't.*"], "Senga qoʻngʻiroq qilmoqchi edim, lekin qilmadim."),
      f("c1fp-e4-q3", "We were just going to leave. Then it rained. (about to … when)", ["We were about to leave when it rained.", "We were about to leave when it started to rain.", "We were about to leave when it started raining."], ABOUT, ["*We were about to leave when it rained.*", "*We were about to leave when it rained.*"], "Yomgʻir yoqqanda endi chiqmoqchi edik."),
      f("c1fp-e4-q4", "Later, Samarkand became a great city. (was to)", ["Samarkand was to become a great city.", "Later, Samarkand was to become a great city.", "Samarkand was later to become a great city."], WASTO, ["*Samarkand was to become a great city.*", "*Samarkand was to become a great city.*"], "Keyinchalik Samarqand buyuk shaharga aylandi."),
      o("c1fp-e4-q5", ["Nobody", "knew", "that", "the stars", "would create", "new elements"], ["Nobody knew that the stars would create new elements."], WOULD, ["*Nobody knew that the stars would create new elements.*", "*Nobody knew that the stars would create new elements.*"], "Yulduzlar yangi elementlar yaratishini hech kim bilmas edi."),
      o("c1fp-e4-q6", ["The bridge", "was to have", "been", "finished", "in 2020"], ["The bridge was to have been finished in 2020."], WASTOHAVE, ["*The bridge was to have been finished in 2020.*", "*The bridge was to have been finished in 2020.*"], "Koʻprik 2020-yilda bitishi kerak edi."),
    ]),
    exercise("c1fp-e5", 5, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("c1fp-e5-q1", "Uning yutishini bilardim.", ["I knew she would win.", "I knew he would win.", "I knew that she would win.", "I knew that he would win."], WOULD, ["*I knew she would win.*", "*I knew she would win.*"], "I knew she would win."),
      tl("c1fp-e5-q2", "Senga qoʻngʻiroq qilmoqchi edim, lekin unutdim.", ["I was going to call you, but I forgot.", "I was going to phone you, but I forgot.", "I was going to call you but I forgot."], GOING, ["*I was going to call you, but I forgot.*", "*I was going to call you, but I forgot.*"], "I was going to call you, but I forgot."),
      tl("c1fp-e5-q3", "Siz qoʻngʻiroq qilganingizda endi chiqmoqchi edim.", ["I was about to leave when you called.", "I was about to go out when you called.", "I was about to leave when you phoned."], ABOUT, ["*I was about to leave when you called.*", "*I was about to leave when you called.*"], "I was about to leave when you called."),
      tl("c1fp-e5-q4", "U menga yordam berishga vaʼda berdi.", ["She promised she would help me.", "He promised he would help me.", "She promised to help me.", "He promised to help me."], WOULD, ["*She promised she would help me.*", "*She promised she would help me.*"], "She promised she would help me."),
      tl("c1fp-e5-q5", "Buxoroga bormoqchi edik, lekin safar bekor qilindi.", ["We were going to go to Bukhara, but the trip was cancelled.", "We were going to visit Bukhara, but the trip was cancelled.", "We were going to visit Bukhara but the trip was cancelled.", "We were going to visit Bukhara, but the trip was canceled."], GOING, ["*We were going to visit Bukhara, but the trip was cancelled.*", "*We were going to visit Bukhara, but the trip was cancelled.*"], "We were going to visit Bukhara, but the trip was cancelled."),
      tl("c1fp-e5-q6", "Koʻprik 2020-yilda bitishi kerak edi, lekin bitmadi.", ["The bridge was to have been finished in 2020, but it wasn't.", "The bridge was to have been completed in 2020, but it wasn't.", "The bridge was due to be finished in 2020, but it wasn't."], WASTOHAVE, ["*The bridge was to have been finished in 2020, but it wasn't.*", "*The bridge was to have been finished in 2020, but it wasn't.*"], "The bridge was to have been finished in 2020, but it wasn't."),
      tl("c1fp-e5-q7", "Keyinchalik u mashhur olim boʻldi. (was to)", ["He was to become a famous scientist.", "She was to become a famous scientist.", "Later he was to become a famous scientist.", "Later she was to become a famous scientist."], WASTO, ["*He was to become a famous scientist.*", "*He was to become a famous scientist.*"], "He was to become a famous scientist."),
      tl("c1fp-e5-q8", "Poyezd soat 6 da joʻnashi kerak edi.", ["The train was due to leave at 6.", "The train was supposed to leave at 6.", "The train was due to leave at six.", "The train was to leave at 6."], GOING, ["*The train was due to leave at 6.*", "*The train was due to leave at 6.*"], "The train was due to leave at 6."),
      tl("c1fp-e5-q9", "U natijalar dushanba kuni tayyor boʻlishini aytdi.", ["She said the results would be ready on Monday.", "He said the results would be ready on Monday.", "She said that the results would be ready on Monday.", "He said that the results would be ready on Monday."], WOULD, ["*She said the results would be ready on Monday.*", "*She said the results would be ready on Monday.*"], "She said the results would be ready on Monday."),
      tl("c1fp-e5-q10", "Ilk dehqonlar dehqonchilik dunyoni oʻzgartirishini bilmas edi.", ["Early farmers didn't know that agriculture would change the world.", "The first farmers didn't know that agriculture would change the world.", "Early farmers had no idea that agriculture would change the world.", "Early farmers didn't know that farming would change the world."], WOULD, ["*Early farmers didn't know that agriculture would change the world.*", "*Early farmers didn't know that agriculture would change the world.*"], "Early farmers didn't know that agriculture would change the world."),
    ]),
  ],
};
