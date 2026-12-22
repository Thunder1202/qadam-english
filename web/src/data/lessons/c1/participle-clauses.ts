import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* C1 · Unit 5 · Participle clauses beyond B2: perfect (Having done), passive (Given / Built / Having been told), with conjunctions (When asked, While waiting, Once finished), negative (Not knowing), fixed phrases (Given that, Generally speaking), and the dangling-participle trap. */

const HAVING: Pair = ["*Having + past participle* = one action finished before the next: *Having finished the test, she left.*", "*Having + 3-shakl* = keyingi ishdan oldin tugagan ish: *Having finished the test, she left.*"];
const PASS: Pair = ["Passive meaning → past participle: *Given the choice, … / Built in 1420, …* (= when it is given / it was built).", "Majhul maʼno → 3-shakl: *Given the choice, … / Built in 1420, …*"];
const SAME: Pair = ["The participle clause must have the **same subject** as the main clause: *Walking home, **I** saw…*, not *Walking home, the rain started*.", "Sifatdosh oboroti bosh gap bilan **bir xil egaga** ega boʻlishi kerak."];
const CONJ: Pair = ["A conjunction can stay before the participle: *When asked, …; While waiting, …; Once finished, …; If treated well, …*", "Bogʻlovchi sifatdoshdan oldin qolishi mumkin: *When asked, …; While waiting, …; Once finished, …*"];
const NOT: Pair = ["Negative: *Not* goes first: *Not knowing what to do, I called my sister.*", "Inkor: *Not* boshida: *Not knowing what to do, I called my sister.*"];
const ING: Pair = ["Active meaning, same time → *-ing*: *Feeling tired, he went to bed.*", "Faol maʼno, bir vaqt → *-ing*: *Feeling tired, he went to bed.*"];

export const lesson: Lesson = {
  id: "c1-participle-clauses",
  n: 5,
  title: ["Participle clauses", "Sifatdosh oborotlari (yuqori daraja)"],
  summary: [
    "Pack more meaning into fewer words, as good reports do: ***Given** the choice, most people prefer meaningful work. **Having been** paid more, the group actually did worse. **When asked**, they said they wanted autonomy.*",
    "Yaxshi hisobotlardagidek, kamroq soʻz bilan koʻproq maʼno bering: *Given the choice, most people prefer meaningful work. Having been paid more, the group actually did worse.*",
  ],
  glossary: { "participle clause": "sifatdosh oboroti", incentive: "ragʻbat", intrinsic: "ichki", autonomy: "mustaqillik", "dangling participle": "osilib qolgan sifatdosh (ega mos kelmagan)" },
  sections: [
    sec("what",
      p("A **participle clause** replaces a longer clause (*because…, after…, when…, if…*) with an *-ing* form, a past participle or *having* + past participle. At C1 you use perfect and passive forms and keep the subject the same.",
        "**Sifatdosh oboroti** uzunroq gapni (*because…, after…, when…, if…*) *-ing* shakli, 3-shakl yoki *having* + 3-shakl bilan almashtiradi. C1 da perfekt va majhul shakllardan foydalanasiz va egani bir xil saqlaysiz."),
      ex("After they had been offered money, the people solved the problem more slowly. → **Having been offered** money, the people solved the problem more slowly.", "Ularga pul taklif qilingandan keyin, odamlar muammoni sekinroq hal qilishdi.", ["Perfect + passive: *having been* + past participle.", "Perfekt + majhul: *having been* + 3-shakl."])),
    sec("built",
      formula(["Forms", "Shakllar"], [
        { form: "+", formula: "-ing (active, same time / reason)", example: "**Feeling** stressed, she took a break.", uz: "Stress his qilib, u tanaffus qildi." },
        { form: "+", formula: "past participle (passive)", example: "**Given** more freedom, workers become more creative.", uz: "Koʻproq erkinlik berilsa, ishchilar ijodkorroq boʻladi." },
        { form: "+", formula: "Having + past participle (active, earlier)", example: "**Having studied** the data, we changed the plan.", uz: "Maʼlumotlarni oʻrganib chiqib, rejani oʻzgartirdik." },
        { form: "+", formula: "Having been + past participle (passive, earlier)", example: "**Having been told** the rules, they started.", uz: "Qoidalar aytilgandan keyin ular boshladi." }])),
    sec("forms",
      table(["With conjunctions and fixed phrases", "Bogʻlovchilar va turgʻun iboralar bilan"], ["Pattern", "Example"], [
        ["When / If / Unless + past participle", "When asked about money, most said it was not the main thing."],
        ["While / Before / After + -ing", "While working on the task, they were not allowed to talk."],
        ["Once + past participle", "Once finished, the report will go to the director."],
        ["Not + -ing", "Not knowing the answer, he guessed."],
        ["Fixed: Given that / Generally speaking / Considering", "Given that the task was creative, rewards did not help."]])),
    sec("more",
      p("Use *having* + past participle when the first action is clearly **finished before** the second. With simple *-ing*, the two actions happen together or very close: *Opening the door, I saw…* vs *Having opened all the letters, I made coffee.*",
        "Birinchi ish ikkinchisidan **oldin tugagan** boʻlsa, *having* + 3-shakl. Oddiy *-ing* da ikki ish birga yoki juda yaqin boʻladi."),
      tip("Participle clauses are typical of reports and formal writing. In speech, a full clause is usually more natural.", "Sifatdosh oborotlari hisobot va rasmiy yozuvga xos. Ogʻzaki nutqda toʻliq gap odatda tabiiyroq.")),
    sec("exceptions",
      warn("Avoid **dangling** participles: *Walking to school, **the rain** started* ✗ (the rain wasn't walking!). → *Walking to school, **I** got caught in the rain.*", "**Osilib qolgan** sifatdoshdan saqlaning: *Walking to school, the rain started* ✗ (yomgʻir yurmagan!)."),
      p("Don't use *-ing* for a passive idea: *Paying more, they worked harder* ≠ *Paid more, they worked harder* (= when they were paid more).", "Majhul fikr uchun *-ing* ishlatmang: *Paid more, they worked harder* (= koʻproq toʻlanganda).")),
    sec("use",
      table(["Writing a report on motivation", "Motivatsiya haqida hisobot"], ["Section", "Sentence"], [
        ["Findings", "Offered a cash prize, the first group performed worse on the creative task."],
        ["Findings", "Having been given more control over their time, employees produced more ideas."],
        ["Discussion", "Given that most of our work is now creative, if-then rewards may do harm."],
        ["Recommendation", "Once trained, team leaders should give staff more autonomy."]])),
    sec("signals",
      words(["incentive", "ragʻbat"], ["intrinsic", "ichki"], ["autonomy", "mustaqillik"], ["reward", "mukofot"], ["Given the choice, …", "Tanlash imkoni berilsa, …"], ["Having + V3", "…ib boʻlgach"])),
    sec("uzbek",
      diff(["Uzbek uses many verb forms like this: *-ib, -gach, -ganda, -sa*: *Ishni tugatib, uyga ketdi.*", "English participle clauses do the same job: *Having finished work, he went home.*", "In both languages the subject must be the same person – otherwise the sentence sounds strange."],
        ["Oʻzbek tilida *-ib, -gach, -ganda, -sa* shakllari koʻp ishlatiladi: *Ishni tugatib, uyga ketdi.*", "Inglizcha sifatdosh oborotlari xuddi shu vazifani bajaradi: *Having finished work, he went home.*", "Ikkala tilda ham ega bir xil odam boʻlishi kerak – aks holda gap gʻalati eshitiladi."])),
    sec("mistakes",
      mistake("Having finish the report, she sent it.", "Having **finished** the report, she sent it.", HAVING),
      mistake("Giving the choice, most people prefer freedom.", "**Given** the choice, most people prefer freedom.", PASS),
      mistake("Knowing not what to do, I waited.", "**Not knowing** what to do, I waited.", NOT)),
    sec("summary",
      rule("-ing = active, same time. Past participle = passive. Having + V3 = earlier. Having been + V3 = earlier and passive. Conjunctions can stay (When asked, While waiting). Keep the same subject.",
        "-ing – faol, bir vaqt. 3-shakl – majhul. Having + V3 – oldinroq. Having been + V3 – oldinroq va majhul. Bogʻlovchi qolishi mumkin. Ega bir xil boʻlsin.")),
  ],
  exercises: [
    exercise("c1pc-e1", 1, ["The right participle", "Toʻgʻri sifatdosh"], ["Write the right form of the verb.", "Feʼlning toʻgʻri shaklini yozing."], [
      t("c1pc-e1-q1", "___ (give) the choice, most people prefer meaningful work.", ["Given"], PASS, ["Passive → **Given**.", "Majhul → **Given**."], "Tanlash imkoni berilsa, koʻpchilik mazmunli ishni afzal koʻradi."),
      t("c1pc-e1-q2", "Having ___ (finish) the experiment, the scientists wrote their report.", ["finished"], HAVING, ["*Having* + **finished**.", "*Having* + **finished**."], "Tajribani tugatib, olimlar hisobot yozishdi."),
      t("c1pc-e1-q3", "___ (feel) tired, she decided to stop for the day.", ["Feeling"], ING, ["Active, same time → **Feeling**.", "Faol, bir vaqt → **Feeling**."], "Charchaganini his qilib, u bugunga yetarli deb qaror qildi."),
      t("c1pc-e1-q4", "Having been ___ (tell) the rules, the students began the test.", ["told"], PASS, ["*Having been* + **told**.", "*Having been* + **told**."], "Qoidalar aytilgandan keyin talabalar testni boshladi."),
      t("c1pc-e1-q5", "When ___ (ask) about their salary, most workers said it was fair.", ["asked"], CONJ, ["*When* + **asked** (passive).", "*When* + **asked** (majhul)."], "Maosh haqida soʻralganda, koʻp ishchilar u adolatli dedi."),
      t("c1pc-e1-q6", "Not ___ (know) the answer, he made a guess.", ["knowing"], NOT, ["*Not* + **knowing**.", "*Not* + **knowing**."], "Javobni bilmay, u taxmin qildi."),
      t("c1pc-e1-q7", "___ (build) in the 15th century, the madrasa is still in use today.", ["Built"], PASS, ["Passive → **Built**.", "Majhul → **Built**."], "XV asrda qurilgan madrasa bugun ham foydalanilmoqda."),
      t("c1pc-e1-q8", "While ___ (work) on the puzzle, they were not allowed to talk.", ["working"], CONJ, ["*While* + **working**.", "*While* + **working**."], "Jumboq ustida ishlayotganda ularga gapirish mumkin emas edi."),
    ]),
    exercise("c1pc-e2", 2, ["Choose the best form", "Eng yaxshi shaklni tanlang"], ["Pick the best answer.", "Eng toʻgʻri javobni tanlang."], [
      c("c1pc-e2-q1", "___ a large reward, the first group performed worse.", ["Offered", "Offering", "Having offered"], PASS, ["They were offered → **Offered**.", "Ularga taklif qilingan → **Offered**."], "Katta mukofot taklif qilingan birinchi guruh yomonroq natija koʻrsatdi."),
      c("c1pc-e2-q2", "___ all the data, we were able to draw conclusions.", ["Having collected", "Collected", "Having been collected"], HAVING, ["We collected it first → **Having collected**.", "Avval yigʻdik → **Having collected**."], "Barcha maʼlumotlarni yigʻib, xulosa chiqara oldik."),
      c("c1pc-e2-q3", "___ that the task was creative, money did not help.", ["Given", "Giving", "Gave"], PASS, ["Fixed phrase → **Given that**.", "Turgʻun ibora → **Given that**."], "Vazifa ijodiy ekanini hisobga olsak, pul yordam bermadi."),
      c("c1pc-e2-q4", "___ the answer, she stayed silent.", ["Not knowing", "Knowing not", "Don't knowing"], NOT, ["**Not knowing**.", "**Not knowing**."], "Javobni bilmay, u jim turdi."),
      c("c1pc-e2-q5", "Once ___ , the new rules will apply to everyone.", ["approved", "approving", "having approved"], CONJ, ["*Once* + passive → **approved**.", "*Once* + majhul → **approved**."], "Tasdiqlangach, yangi qoidalar hammaga tatbiq etiladi."),
      c("c1pc-e2-q6", "Walking home last night, ___ .", ["I saw an accident", "an accident happened", "the rain started"], SAME, ["Same subject: **I** was walking.", "Bir xil ega: **I** yurgan."], "Kecha kechqurun uyga ketayotib, baxtsiz hodisani koʻrdim."),
      c("c1pc-e2-q7", "___ by her teacher, she entered the competition.", ["Encouraged", "Encouraging", "Having encouraged"], PASS, ["Her teacher encouraged her → **Encouraged**.", "Oʻqituvchisi ragʻbatlantirgan → **Encouraged**."], "Oʻqituvchisi ragʻbatlantirgani uchun u tanlovda qatnashdi."),
      c("c1pc-e2-q8", "___ , employees are more creative.", ["Given more autonomy", "Giving more autonomy", "Having given more autonomy"], PASS, ["They are given autonomy → **Given**.", "Ularga erkinlik beriladi → **Given**."], "Koʻproq mustaqillik berilsa, xodimlar ijodkorroq boʻladi."),
    ]),
    exercise("c1pc-e3", 3, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("c1pc-e3-q1", "Having finish the report, she sent it to her boss.", 1, ["finished"], HAVING, ["*Having finished*.", "*Having finished*."], "Hisobotni tugatib, u uni boshligʻiga yubordi."),
      m("c1pc-e3-q2", "Giving the choice, most people choose freedom.", 0, ["Given"], PASS, ["Passive → *Given*.", "Majhul → *Given*."], "Tanlash imkoni berilsa, koʻpchilik erkinlikni tanlaydi."),
      m("c1pc-e3-q3", "Having being told the news, he called his mother.", 1, ["been"], PASS, ["*Having been told*.", "*Having been told*."], "Yangilik aytilgach, u onasiga qoʻngʻiroq qildi."),
      m("c1pc-e3-q4", "When asking about the plan, the manager refused to comment.", 1, ["asked"], CONJ, ["He was asked → *When asked*.", "Undan soʻralgan → *When asked*."], "Reja haqida soʻralganda, menejer izoh berishdan bosh tortdi."),
      m("c1pc-e3-q5", "Wrote in 1925, the novel is still popular.", 0, ["Written"], PASS, ["*write → written*.", "*write → written*."], "1925-yilda yozilgan roman hali ham mashhur."),
      m("c1pc-e3-q6", "While wait for the bus, I read the news.", 1, ["waiting"], CONJ, ["*While waiting*.", "*While waiting*."], "Avtobusni kutayotib, yangiliklarni oʻqidim."),
      rw("c1pc-e3-q7", "Walking to school, the rain started.", false, SAME, ["Dangling! *Walking to school, I got caught in the rain.*", "Osilib qolgan! *Walking to school, I got caught in the rain.*"], "Maktabga ketayotganimda yomgʻir boshlandi."),
      rw("c1pc-e3-q8", "Having lived abroad for years, she speaks three languages.", true, HAVING, ["Right!", "Toʻgʻri!"], "Yillar davomida chet elda yashab, u uch tilda gapiradi."),
    ]),
    exercise("c1pc-e4", 4, ["Shorten the sentence", "Gapni qisqartiring"], ["Rewrite with a participle clause.", "Sifatdosh oboroti bilan qayta yozing."], [
      f("c1pc-e4-q1", "After she had finished the test, she left the room. (Having …)", ["Having finished the test, she left the room."], HAVING, ["*Having finished the test, she left the room.*", "*Having finished the test, she left the room.*"], "Testni tugatib, u xonadan chiqdi."),
      f("c1pc-e4-q2", "If people are given the choice, they prefer to work from home. (Given …)", ["Given the choice, people prefer to work from home."], PASS, ["*Given the choice, people prefer to work from home.*", "*Given the choice, people prefer to work from home.*"], "Tanlash imkoni berilsa, odamlar uydan ishlashni afzal koʻradi."),
      f("c1pc-e4-q3", "Because I didn't know the way, I asked a police officer. (Not …)", ["Not knowing the way, I asked a police officer."], NOT, ["*Not knowing the way, I asked a police officer.*", "*Not knowing the way, I asked a police officer.*"], "Yoʻlni bilmay, politsiyachidan soʻradim."),
      f("c1pc-e4-q4", "The bridge was built in 1890 and is still used today. (Built …)", ["Built in 1890, the bridge is still used today.", "Built in 1890, the bridge is still in use today."], PASS, ["*Built in 1890, the bridge is still used today.*", "*Built in 1890, the bridge is still used today.*"], "1890-yilda qurilgan koʻprik bugun ham ishlatiladi."),
      o("c1pc-e4-q5", ["Having been", "the team", "given more freedom,", "produced better ideas"], ["Having been given more freedom, the team produced better ideas."], PASS, ["*Having been given more freedom, the team produced better ideas.*", "*Having been given more freedom, the team produced better ideas.*"], "Koʻproq erkinlik berilgach, jamoa yaxshiroq gʻoyalar ishlab chiqdi."),
      o("c1pc-e4-q6", ["When asked", "most students", "about homework,", "said it was too much"], ["When asked about homework, most students said it was too much."], CONJ, ["*When asked about homework, most students said it was too much.*", "*When asked about homework, most students said it was too much.*"], "Uy vazifasi haqida soʻralganda, koʻp talabalar u juda koʻp dedi."),
    ]),
    exercise("c1pc-e5", 5, ["Say it in English", "Inglizcha ayting"], ["Write the sentence using a participle clause.", "Gapni sifatdosh oboroti bilan yozing."], [
      tl("c1pc-e5-q1", "Tanlash imkoni berilsa, koʻpchilik mazmunli ishni afzal koʻradi.", ["Given the choice, most people prefer meaningful work.", "Given the choice, most people would prefer meaningful work.", "Given the choice, most people choose meaningful work."], PASS, ["*Given the choice, most people prefer meaningful work.*", "*Given the choice, most people prefer meaningful work.*"], "Given the choice, most people prefer meaningful work."),
      tl("c1pc-e5-q2", "Uy vazifasini tugatib, u doʻstlari bilan chiqdi.", ["Having finished her homework, she went out with her friends.", "Having finished his homework, he went out with his friends.", "Having finished her homework, she went out with friends.", "Having finished his homework, he went out with friends."], HAVING, ["*Having finished her homework, she went out with her friends.*", "*Having finished her homework, she went out with her friends.*"], "Having finished her homework, she went out with her friends."),
      tl("c1pc-e5-q3", "Nima qilishni bilmay, opamga qoʻngʻiroq qildim.", ["Not knowing what to do, I called my sister.", "Not knowing what to do, I phoned my sister.", "Not knowing what to do, I rang my sister."], NOT, ["*Not knowing what to do, I called my sister.*", "*Not knowing what to do, I called my sister.*"], "Not knowing what to do, I called my sister."),
      tl("c1pc-e5-q4", "XV asrda qurilgan madrasa bugun ham chiroyli.", ["Built in the 15th century, the madrasa is still beautiful.", "Built in the fifteenth century, the madrasa is still beautiful.", "Built in the 15th century, the madrasa is still beautiful today."], PASS, ["*Built in the 15th century, the madrasa is still beautiful.*", "*Built in the 15th century, the madrasa is still beautiful.*"], "Built in the 15th century, the madrasa is still beautiful."),
      tl("c1pc-e5-q5", "Soʻralganda, u hech narsa demadi.", ["When asked, he said nothing.", "When asked, she said nothing.", "When asked, he didn't say anything.", "When asked, she didn't say anything."], CONJ, ["*When asked, he said nothing.*", "*When asked, he said nothing.*"], "When asked, he said nothing."),
      tl("c1pc-e5-q6", "Charchaganini his qilib, u erta yotdi.", ["Feeling tired, she went to bed early.", "Feeling tired, he went to bed early."], ING, ["*Feeling tired, she went to bed early.*", "*Feeling tired, she went to bed early.*"], "Feeling tired, she went to bed early."),
      tl("c1pc-e5-q7", "Koʻproq erkinlik berilsa, xodimlar ijodkorroq boʻladi.", ["Given more freedom, employees become more creative.", "Given more freedom, employees are more creative.", "Given more autonomy, employees become more creative.", "Given more autonomy, employees are more creative.", "Given more freedom, workers become more creative.", "Given more freedom, workers are more creative."], PASS, ["*Given more freedom, employees become more creative.*", "*Given more freedom, employees become more creative.*"], "Given more freedom, employees become more creative."),
      tl("c1pc-e5-q8", "Avtobusni kutayotib, kitob oʻqidim.", ["While waiting for the bus, I read a book.", "Waiting for the bus, I read a book."], CONJ, ["*While waiting for the bus, I read a book.*", "*While waiting for the bus, I read a book.*"], "While waiting for the bus, I read a book."),
      tl("c1pc-e5-q9", "Yangilik aytilgach, u onasiga qoʻngʻiroq qildi.", ["Having been told the news, he called his mother.", "Having been told the news, she called her mother.", "Having been told the news, he phoned his mother.", "Having been told the news, she phoned her mother."], PASS, ["*Having been told the news, he called his mother.*", "*Having been told the news, he called his mother.*"], "Having been told the news, he called his mother."),
      tl("c1pc-e5-q10", "Yillar davomida chet elda yashab, u uch tilda gapiradi.", ["Having lived abroad for years, she speaks three languages.", "Having lived abroad for years, he speaks three languages.", "Having lived abroad for many years, she speaks three languages.", "Having lived abroad for many years, he speaks three languages."], HAVING, ["*Having lived abroad for years, she speaks three languages.*", "*Having lived abroad for years, she speaks three languages.*"], "Having lived abroad for years, she speaks three languages."),
    ]),
  ],
};
