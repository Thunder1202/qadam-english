import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* C1 · Unit 1 · Advanced narrative tenses: past simple, past continuous, past perfect, past perfect continuous, would / used to for past habits. */

const PPC: Pair = ["Past perfect continuous = had been + -ing: an action that went on up to a moment in the past (often with *for / since*).", "Past perfect continuous = had been + -ing: oʻtmishdagi bir paytgacha davom etgan ish (koʻpincha *for / since* bilan)."];
const PP: Pair = ["Past perfect = had + past participle: something that happened before another past event.", "Past perfect = had + 3-shakl: oʻtmishdagi boshqa voqeadan oldin boʻlgan ish."];
const PC: Pair = ["Past continuous = was / were + -ing: the background; something in progress when another thing happened.", "Past continuous = was / were + -ing: fon; boshqa voqea boʻlganda davom etayotgan ish."];
const WOULD: Pair = ["*would / used to* + verb: repeated actions in the past. *used to* also works for states; *would* does not.", "*would / used to* + feʼl: oʻtmishda takrorlangan ishlar. *used to* holatlar uchun ham, *would* esa yoʻq."];
const STATE: Pair = ["State verbs (know, believe, own, love) don't take continuous forms: *had known*, not *had been knowing*.", "Holat feʼllari (know, believe, own, love) davomiy shaklda kelmaydi: *had known*, *had been knowing* emas."];
const RESULT: Pair = ["Visible result of an earlier activity → past perfect continuous: *Her eyes were red. She had been crying.*", "Avvalgi ishning koʻrinib turgan natijasi → past perfect continuous: *Her eyes were red. She had been crying.*"];

export const lesson: Lesson = {
  id: "c1-narrative-tenses",
  n: 1,
  title: ["Advanced narrative tenses", "Hikoya zamonlari (yuqori daraja)"],
  summary: [
    "Tell a life story the way good writers do: mix four past tenses to show background, order and duration. *I **had been reading** British books for years before I **realised** that people like me **could** live in stories too.*",
    "Hayot hikoyasini yaxshi yozuvchilardek aytib bering: fon, tartib va davomiylikni koʻrsatish uchun toʻrtta oʻtgan zamonni aralashtiring.",
  ],
  glossary: { narrative: "hikoya, bayon", background: "fon, orqa reja", duration: "davomiylik", sequence: "ketma-ketlik", "state verb": "holat feʼli" },
  sections: [
    sec("what",
      p("A good story moves in time. English uses **four past tenses** to show what happened, what was going on around it, what had happened earlier, and how long something had been going on.",
        "Yaxshi hikoya vaqt boʻylab harakatlanadi. Ingliz tili **toʻrtta oʻtgan zamon** orqali nima boʻlganini, atrofda nima davom etayotganini, undan oldin nima boʻlganini va biror narsa qancha davom etganini koʻrsatadi."),
      ex("When I **arrived** in America, I **had been reading** about it for years, but I **had never met** an American. My roommate **was waiting** for me.",
        "Amerikaga kelganimda, u haqida yillar davomida oʻqib kelgan edim, lekin hech qachon amerikalik bilan uchrashmagan edim. Xonadoshim meni kutib turgan edi.",
        ["arrived = the main event; had been reading = duration before it; had never met = before it; was waiting = background.", "arrived – asosiy voqea; had been reading – undan oldingi davomiylik; had never met – undan oldin; was waiting – fon."])),
    sec("built",
      formula(["The four narrative tenses", "Toʻrtta hikoya zamoni"], [
        { form: "+", formula: "past simple", example: "She **moved** to Lagos in 2001.", uz: "U 2001-yilda Lagosga koʻchdi." },
        { form: "+", formula: "past continuous: was / were + -ing", example: "It **was raining** when she left.", uz: "U ketayotganda yomgʻir yogʻayotgan edi." },
        { form: "+", formula: "past perfect: had + past participle", example: "She **had never seen** snow before.", uz: "U ilgari hech qachon qor koʻrmagan edi." },
        { form: "+", formula: "past perfect continuous: had been + -ing", example: "She **had been living** there for ten years.", uz: "U yerda oʻn yildan beri yashab kelayotgan edi." }])),
    sec("forms",
      table(["Which tense does what?", "Qaysi zamon nima qiladi?"], ["Tense", "Job in a story", "Example"], [
        ["past simple", "the main events, in order", "I opened the letter and read it twice."],
        ["past continuous", "background, interrupted actions", "I was cooking when the phone rang."],
        ["past perfect", "an earlier event or a finished result", "By then, she had already left."],
        ["past perfect continuous", "how long something had been going on", "We had been driving for hours."],
        ["would / used to", "habits in the past", "Every summer we would go to the village."]])),
    sec("more",
      p("Use the **past perfect continuous** for duration or for a visible result: *His hands were dirty – he **had been fixing** the car.* Use the **past perfect simple** for completed actions and numbers: *She **had written** three books by then.*",
        "Davomiylik yoki koʻrinib turgan natija uchun **past perfect continuous**: *His hands were dirty – he had been fixing the car.* Tugagan ishlar va sonlar uchun **past perfect simple**: *She had written three books by then.*"),
      tip("You don't need the past perfect when *before / after* already shows the order: *After I (had) finished, I went out.* Both are correct.", "*before / after* tartibni koʻrsatsa, past perfect shart emas: *After I (had) finished, I went out.* Ikkalasi ham toʻgʻri.")),
    sec("exceptions",
      warn("State verbs are not used in continuous forms: *I **had known** him for years*, not *had been knowing*.", "Holat feʼllari davomiy shaklda ishlatilmaydi: *I had known him for years*, *had been knowing* emas."),
      p("*would* for past habits needs an action verb: *We **would** play outside* ✓, but *We would live in Samarkand* ✗ → *We **used to** live in Samarkand*.",
        "Oʻtmishdagi odat uchun *would* harakat feʼli bilan keladi: *We would play outside* ✓, lekin *We would live in Samarkand* ✗ → *We used to live in Samarkand*.")),
    sec("use",
      table(["Stories about identity", "Oʻzlik haqidagi hikoyalar"], ["Moment", "Sentence"], [
        ["childhood", "As a child, I would spend hours reading stories that had nothing to do with my life."],
        ["a surprise", "My roommate was surprised that I spoke English. She had assumed I couldn't."],
        ["a change", "I had been living abroad for five years when I finally understood my own culture."],
        ["a realisation", "Only later did I see that I had been judging people by a single story."]])),
    sec("signals",
      words(["by the time", "…gan paytga kelib"], ["for / since", "…dan beri"], ["already / never … before", "allaqachon / ilgari hech qachon"], ["while / as", "…ayotganda"], ["just as", "aynan …ayotganda"], ["it turned out (that)", "maʼlum boʻldiki"])),
    sec("uzbek",
      diff(["Uzbek often uses one past form, *-gan edi*, for both *had done* and *had been doing*.", "English separates a finished earlier action (*had read*) from one that went on up to a point (*had been reading*).", "Uzbek *-ardi* (*aytib berardi*) is close to English *would / used to*."],
        ["Oʻzbek tilida *-gan edi* koʻpincha ham *had done*, ham *had been doing* uchun ishlatiladi.", "Ingliz tili tugagan oldingi ishni (*had read*) bir paytgacha davom etgan ishdan (*had been reading*) ajratadi.", "Oʻzbekcha *-ardi* (*aytib berardi*) inglizcha *would / used to* ga yaqin."])),
    sec("mistakes",
      mistake("When I arrived, everyone has gone home.", "When I arrived, everyone **had gone** home.", PP),
      mistake("I had been knowing her for years.", "I **had known** her for years.", STATE),
      mistake("We would live in a small village.", "We **used to** live in a small village.", WOULD)),
    sec("summary",
      rule("Past simple = main events. Past continuous = background. Past perfect = earlier events. Past perfect continuous = duration up to a past moment, or a visible result. would / used to = past habits (would only with actions).",
        "Past simple – asosiy voqealar. Past continuous – fon. Past perfect – oldingi voqealar. Past perfect continuous – oʻtmishdagi paytgacha davomiylik yoki koʻrinib turgan natija. would / used to – oʻtmishdagi odatlar (would faqat harakatlar bilan).")),
  ],
  exercises: [
    exercise("c1nt-e1", 1, ["The right past form", "Toʻgʻri oʻtgan zamon shakli"], ["Write the verb in the right form.", "Feʼlni toʻgʻri shaklda yozing."], [
      t("c1nt-e1-q1", "I ___ (wait) for an hour when the bus finally came.", ["had been waiting"], PPC, ["Duration up to a past moment → **had been waiting**.", "Oʻtmishdagi paytgacha davomiylik → **had been waiting**."], "Avtobus nihoyat kelganda, men bir soatdan beri kutayotgan edim."),
      t("c1nt-e1-q2", "When I got home, I realised I ___ (leave) my keys at school.", ["had left"], PP, ["Earlier than *realised* → **had left**.", "*realised* dan oldin → **had left**."], "Uyga kelganimda, kalitlarimni maktabda qoldirganimni tushundim."),
      t("c1nt-e1-q3", "She was exhausted because she ___ (work) in the garden all morning.", ["had been working"], RESULT, ["Result of a long activity → **had been working**.", "Uzoq ishning natijasi → **had been working**."], "U juda charchagan edi, chunki ertalabdan beri bogʻda ishlagan edi."),
      t("c1nt-e1-q4", "We ___ (walk) along the river when it started to rain.", ["were walking"], PC, ["Background, interrupted → **were walking**.", "Fon, toʻxtatilgan → **were walking**."], "Yomgʻir yogʻa boshlaganda, biz daryo boʻyida sayr qilayotgan edik."),
      t("c1nt-e1-q5", "He had never ___ (see) snow before he went to Moscow.", ["seen"], PP, ["had + past participle → **seen**.", "had + 3-shakl → **seen**."], "U Moskvaga borishdan oldin hech qachon qor koʻrmagan edi."),
      t("c1nt-e1-q6", "Her eyes were red. She ___ (cry).", ["had been crying"], RESULT, ["A visible result → **had been crying**.", "Koʻrinib turgan natija → **had been crying**."], "Uning koʻzlari qizil edi. U yigʻlagan edi."),
      t("c1nt-e1-q7", "By the age of twenty, she ___ (write) three novels.", ["had written"], PP, ["A number of completed things → **had written**, not continuous.", "Tugagan ishlar soni → **had written**, davomiy emas."], "Yigirma yoshga kelib, u uchta roman yozib boʻlgan edi."),
      t("c1nt-e1-q8", "They ___ (know) each other for years before they became business partners.", ["had known"], STATE, ["*know* is a state verb → **had known**.", "*know* – holat feʼli → **had known**."], "Ular biznes sherik boʻlishdan oldin bir-birlarini yillar davomida tanishardi."),
    ]),
    exercise("c1nt-e2", 2, ["Choose the tense", "Zamonni tanlang"], ["Pick the best answer.", "Eng toʻgʻri javobni tanlang."], [
      c("c1nt-e2-q1", "When we arrived, the film ___ , so we missed the beginning.", ["had already started", "already started", "has already started"], PP, ["Earlier than *arrived* → **had already started**.", "*arrived* dan oldin → **had already started**."], "Biz kelganimizda, film allaqachon boshlangan edi, shuning uchun boshini koʻrmadik."),
      c("c1nt-e2-q2", "She ___ in Tashkent for ten years before she moved abroad.", ["had been living", "has been living", "is living"], PPC, ["Duration before a past event → **had been living**.", "Oʻtmishdagi voqeadan oldingi davomiylik → **had been living**."], "U chet elga koʻchishdan oldin oʻn yil Toshkentda yashagan edi."),
      c("c1nt-e2-q3", "How long ___ English before you took the IELTS exam?", ["had you been studying", "have you been studying", "were you studying"], PPC, ["**had you been studying**.", "**had you been studying**."], "IELTS imtihonini topshirishdan oldin qancha vaqt ingliz tilini oʻrgangan edingiz?"),
      c("c1nt-e2-q4", "Every summer, my grandfather ___ take us fishing.", ["would", "had", "was"], WOULD, ["A repeated action in the past → **would**.", "Oʻtmishda takrorlangan ish → **would**."], "Har yozda bobom bizni baliq oviga olib borardi."),
      c("c1nt-e2-q5", "While I ___ dinner, the lights went out.", ["was cooking", "had cooked", "cooked"], PC, ["Background interrupted by an event → **was cooking**.", "Voqea toʻxtatgan fon → **was cooking**."], "Men kechki ovqat pishirayotganimda, chiroq oʻchib qoldi."),
      c("c1nt-e2-q6", "When we got to the station, the train ___ . We had to wait an hour for the next one.", ["had left", "has left", "was leaving"], PP, ["It left before we got there → **had left**.", "Biz yetib kelishimizdan oldin ketgan → **had left**."], "Biz vokzalga yetib kelganimizda, poyezd ketib boʻlgan edi. Keyingisini bir soat kutishga toʻgʻri keldi."),
      c("c1nt-e2-q7", "He didn't recognise me because I ___ my hair.", ["had cut", "have cut", "was cutting"], PP, ["Earlier, finished → **had cut**.", "Oldinroq, tugagan → **had cut**."], "U meni tanimadi, chunki men sochimni kaltalatgan edim."),
      c("c1nt-e2-q8", "We ___ in a small flat before we bought this house.", ["used to live", "would live", "were living"], WOULD, ["*live* is a state → **used to**, not *would*.", "*live* – holat → **used to**, *would* emas."], "Bu uyni sotib olishdan oldin kichik kvartirada yashardik."),
    ]),
    exercise("c1nt-e3", 3, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("c1nt-e3-q1", "When I arrived, everyone has gone home.", 4, ["had"], PP, ["Before *arrived* → *had gone*.", "*arrived* dan oldin → *had gone*."], "Men kelganimda, hamma uyga ketib boʻlgan edi."),
      m("c1nt-e3-q2", "She had been worked there for ten years.", 3, ["working"], PPC, ["*had been* + *working*.", "*had been* + *working*."], "U u yerda oʻn yil ishlagan edi."),
      m("c1nt-e3-q3", "He was out of breath because he had been run.", 9, ["running"], PPC, ["*had been* + *running*.", "*had been* + *running*."], "U nafasi tiqilib qolgan edi, chunki yugurgan edi."),
      m("c1nt-e3-q4", "We had never saw such a beautiful city.", 3, ["seen"], PP, ["*had* + *seen*.", "*had* + *seen*."], "Biz bunday chiroyli shaharni hech qachon koʻrmagan edik."),
      m("c1nt-e3-q5", "As children, we would played football after school.", 4, ["play"], WOULD, ["*would* + *play*.", "*would* + *play*."], "Bolaligimizda maktabdan keyin futbol oʻynardik."),
      m("c1nt-e3-q6", "By the time the police came, the thief has escaped.", 8, ["had"], PP, ["Before *came* → *had escaped*.", "*came* dan oldin → *had escaped*."], "Politsiya kelguncha, oʻgʻri qochib ketgan edi."),
      rw("c1nt-e3-q7", "I had been knowing him for years.", false, STATE, ["*I had known him for years.*", "*I had known him for years.*"], "Men uni yillar davomida tanirdim."),
      rw("c1nt-e3-q8", "She had been studying for hours, so she was exhausted.", true, RESULT, ["Right!", "Toʻgʻri!"], "U soatlab oʻqigan edi, shuning uchun juda charchagan edi."),
    ]),
    exercise("c1nt-e4", 4, ["Join the ideas", "Fikrlarni birlashtiring"], ["Write one sentence.", "Bitta gap yozing."], [
      f("c1nt-e4-q1", "I started waiting at five. The bus came at six. (had been … when)", ["I had been waiting for an hour when the bus came.", "I had been waiting for an hour when the bus finally came.", "I had been waiting for one hour when the bus came."], PPC, ["*I had been waiting for an hour when the bus came.*", "*I had been waiting for an hour when the bus came.*"], "Avtobus kelganda men bir soatdan beri kutayotgan edim."),
      f("c1nt-e4-q2", "She finished her homework. Then she went out. (after … had)", ["After she had finished her homework, she went out.", "She went out after she had finished her homework."], PP, ["*After she had finished her homework, she went out.*", "*After she had finished her homework, she went out.*"], "Uy vazifasini tugatgach, u tashqariga chiqdi."),
      f("c1nt-e4-q3", "He lost his passport. He realised it at the airport. (At the airport … had)", ["At the airport, he realised that he had lost his passport.", "At the airport, he realised he had lost his passport.", "At the airport he realized that he had lost his passport.", "At the airport he realized he had lost his passport."], PP, ["*At the airport, he realised he had lost his passport.*", "*At the airport, he realised he had lost his passport.*"], "Aeroportda u pasportini yoʻqotganini tushundi."),
      f("c1nt-e4-q4", "It rained all night. The streets were wet in the morning. (because … had been)", ["The streets were wet in the morning because it had been raining all night.", "In the morning the streets were wet because it had been raining all night."], RESULT, ["*The streets were wet in the morning because it had been raining all night.*", "*The streets were wet in the morning because it had been raining all night.*"], "Ertalab koʻchalar hoʻl edi, chunki tun boʻyi yomgʻir yoqqan edi."),
      o("c1nt-e4-q5", ["had been living", "She", "for years", "abroad", "when she came home"], ["She had been living abroad for years when she came home."], PPC, ["*She had been living abroad for years when she came home.*", "*She had been living abroad for years when she came home.*"], "U uyga qaytganida, yillar davomida chet elda yashab kelayotgan edi."),
      o("c1nt-e4-q6", ["realised", "I", "that I", "had left", "my phone at home"], ["I realised that I had left my phone at home."], PP, ["*I realised that I had left my phone at home.*", "*I realised that I had left my phone at home.*"], "Telefonimni uyda qoldirganimni tushundim."),
    ]),
    exercise("c1nt-e5", 5, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("c1nt-e5-q1", "Avtobus kelganda men bir soatdan beri kutayotgan edim.", ["I had been waiting for an hour when the bus came.", "When the bus came, I had been waiting for an hour.", "I had been waiting for an hour when the bus arrived.", "When the bus arrived, I had been waiting for an hour."], PPC, ["*I had been waiting for an hour when the bus came.*", "*I had been waiting for an hour when the bus came.*"], "I had been waiting for an hour when the bus came."),
      tl("c1nt-e5-q2", "U ilgari hech qachon qor koʻrmagan edi.", ["She had never seen snow before.", "He had never seen snow before."], PP, ["*She had never seen snow before.*", "*She had never seen snow before.*"], "She had never seen snow before."),
      tl("c1nt-e5-q3", "Biz kelganimizda film allaqachon boshlangan edi.", ["When we arrived, the film had already started.", "The film had already started when we arrived.", "When we came, the film had already started.", "The film had already started when we came.", "When we got there, the film had already started.", "The film had already begun when we arrived."], PP, ["*When we arrived, the film had already started.*", "*When we arrived, the film had already started.*"], "When we arrived, the film had already started."),
      tl("c1nt-e5-q4", "Uning koʻzlari qizil edi, chunki u yigʻlagan edi.", ["Her eyes were red because she had been crying.", "His eyes were red because he had been crying."], RESULT, ["*Her eyes were red because she had been crying.*", "*Her eyes were red because she had been crying.*"], "Her eyes were red because she had been crying."),
      tl("c1nt-e5-q5", "Bolaligimizda biz har yozda qishloqqa borardik.", ["As children, we would go to the village every summer.", "As children, we used to go to the village every summer.", "When we were children, we would go to the village every summer.", "When we were children, we used to go to the village every summer.", "As kids, we used to go to the village every summer.", "When we were kids, we used to go to the village every summer.", "When we were kids, we would go to the village every summer."], WOULD, ["*As children, we would go to the village every summer.*", "*As children, we would go to the village every summer.*"], "As children, we would go to the village every summer."),
      tl("c1nt-e5-q6", "Men kalitlarimni uyda qoldirganimni tushundim.", ["I realised that I had left my keys at home.", "I realised I had left my keys at home.", "I realized that I had left my keys at home.", "I realized I had left my keys at home."], PP, ["*I realised that I had left my keys at home.*", "*I realised that I had left my keys at home.*"], "I realised that I had left my keys at home."),
      tl("c1nt-e5-q7", "U charchagan edi, chunki kun boʻyi ishlagan edi.", ["He was tired because he had been working all day.", "She was tired because she had been working all day."], RESULT, ["*He was tired because he had been working all day.*", "*He was tired because he had been working all day.*"], "He was tired because he had been working all day."),
      tl("c1nt-e5-q8", "Yomgʻir yogʻa boshlaganda biz daryo boʻyida sayr qilayotgan edik.", ["We were walking along the river when it started to rain.", "We were walking along the river when it started raining.", "We were walking by the river when it started to rain.", "We were walking along the river when it began to rain.", "When it started to rain, we were walking along the river."], PC, ["*We were walking along the river when it started to rain.*", "*We were walking along the river when it started to rain.*"], "We were walking along the river when it started to rain."),
      tl("c1nt-e5-q9", "Biz bu uyni sotib olishdan oldin kichik kvartirada yashardik.", ["We used to live in a small flat before we bought this house.", "Before we bought this house, we used to live in a small flat.", "We used to live in a small apartment before we bought this house.", "We had lived in a small flat before we bought this house.", "Before we bought this house, we lived in a small flat."], WOULD, ["*We used to live in a small flat before we bought this house.*", "*We used to live in a small flat before we bought this house.*"], "We used to live in a small flat before we bought this house."),
      tl("c1nt-e5-q10", "Yigirma yoshga kelib u uchta kitob yozib boʻlgan edi.", ["By the age of twenty, she had written three books.", "By the age of twenty, he had written three books.", "By twenty, she had written three books.", "By the time she was twenty, she had written three books.", "By the time he was twenty, he had written three books."], PP, ["*By the age of twenty, she had written three books.*", "*By the age of twenty, she had written three books.*"], "By the age of twenty, she had written three books."),
    ]),
  ],
};
