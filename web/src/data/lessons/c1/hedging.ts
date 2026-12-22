import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* C1 · Unit 4 · Hedging and cautious language: tend to, be likely / unlikely to, may / might / could, it seems / appears that, arguably, to some extent, it could be argued that, there is a chance that, suggest, apparently. */

const LIKELY: Pair = ["*be likely / unlikely **to** + verb* or *It is likely **that** + clause*: *AI **is likely to** change most jobs.*", "*be likely / unlikely to + feʼl* yoki *It is likely that + gap*: *AI is likely to change most jobs.*"];
const TEND: Pair = ["*tend to + verb* = usually happens: *Routine jobs **tend to** disappear first.*", "*tend to + feʼl* = odatda shunday boʻladi: *Routine jobs tend to disappear first.*"];
const SEEM: Pair = ["*seem / appear **to** + verb* or *It seems / appears **that** …*: *It **appears that** wages are falling.*", "*seem / appear to + feʼl* yoki *It seems / appears that …*: *It appears that wages are falling.*"];
const ARG: Pair = ["*Arguably* = it can be said (but people may disagree). *It could be argued that …* is the longer, formal form.", "*Arguably* = aytish mumkinki (lekin bahsli). *It could be argued that …* – uzunroq, rasmiy shakli."];
const MODAL: Pair = ["*may / might / could* + verb = possible, not certain. No *to* after them.", "*may / might / could* + feʼl = ehtimol, aniq emas. Ulardan keyin *to* kelmaydi."];
const DEGREE: Pair = ["Limit a claim: *to some extent, in some cases, largely, partly*.", "Fikrni cheklash: *to some extent, in some cases, largely, partly*."];

export const lesson: Lesson = {
  id: "c1-hedging",
  n: 4,
  title: ["Hedging and cautious language", "Ehtiyotkor til (hedging)"],
  summary: [
    "Sound careful and academic instead of too sure: *Automation **is likely to** affect routine jobs first. **Arguably**, this time **may** be different. New jobs **tend to** appear, but **it seems that** they need new skills.*",
    "Haddan tashqari ishonch oʻrniga ehtiyotkor va ilmiy gapiring: *Automation is likely to affect routine jobs first. Arguably, this time may be different.*",
  ],
  glossary: { hedging: "ehtiyotkor ifoda", claim: "daʼvo, fikr", evidence: "dalil", automation: "avtomatlashtirish", obsolete: "eskirgan" },
  sections: [
    sec("what",
      p("**Hedging** means making a claim **less certain** on purpose. Good writers do it because the future is uncertain and readers trust careful arguments more than strong, absolute ones. It is essential in essays, reports and debates.",
        "**Hedging** – fikrni ataylab **kamroq qatʼiy** qilish. Yaxshi yozuvchilar shunday qiladi, chunki kelajak noaniq va oʻquvchilar mutlaq fikrlardan koʻra ehtiyotkor dalillarga koʻproq ishonadi. Bu insho, hisobot va munozarada juda muhim."),
      ex("Robots will take all our jobs. → Robots **are likely to** take **some** of our jobs.", "Robotlar barcha ishlarimizni olib qoʻyadi. → Robotlar ishlarimizning bir qismini olib qoʻyishi ehtimoli bor.", ["The hedged claim is easier to defend.", "Ehtiyotkor fikrni himoya qilish osonroq."])),
    sec("built",
      formula(["Hedging tools", "Hedging vositalari"], [
        { form: "+", formula: "subject + be likely / unlikely + to + verb", example: "Prices **are likely to** rise.", uz: "Narxlar oshishi ehtimoli bor." },
        { form: "+", formula: "subject + tend + to + verb", example: "Young people **tend to** change jobs often.", uz: "Yoshlar ishini tez-tez almashtirishga moyil." },
        { form: "+", formula: "It seems / appears + that + clause", example: "**It seems that** the plan is working.", uz: "Reja ishlayotganga oʻxshaydi." },
        { form: "+", formula: "may / might / could + verb", example: "This **could** lead to more inequality.", uz: "Bu koʻproq tengsizlikka olib kelishi mumkin." }])),
    sec("forms",
      table(["From too strong to careful", "Haddan qatʼiydan ehtiyotkorgacha"], ["Too strong", "Hedged"], [
        ["Automation destroys jobs.", "Automation tends to destroy some kinds of jobs."],
        ["This is the best solution.", "This is arguably the best solution."],
        ["Everyone will need to reskill.", "Most workers are likely to need some reskilling."],
        ["The study proves that…", "The study suggests that…"],
        ["Wages are falling.", "It appears that wages are falling in some sectors."]])),
    sec("more",
      p("Combine hedges to sound natural: *It **could be argued that** automation **may**, **to some extent**, create new jobs.* But don't overdo it – one or two hedges per claim is enough.",
        "Tabiiy eshitilishi uchun hedgelarni birlashtiring: *It could be argued that automation may, to some extent, create new jobs.* Lekin oshirib yubormang – bitta fikrga bir-ikki hedge yetarli."),
      tip("Reporting verbs hedge too: *suggest, indicate, imply* are softer than *prove, show*.", "Xabar feʼllari ham yumshatadi: *suggest, indicate, imply* – *prove, show* dan yumshoqroq.")),
    sec("exceptions",
      warn("No *to* after modals: *AI **may change** work*, not *may to change*. But *likely, tend, seem, appear* need *to*: *seems **to** be*.", "Modallardan keyin *to* yoʻq: *AI may change work*, *may to change* emas. Lekin *likely, tend, seem, appear* dan keyin *to* kerak: *seems to be*."),
      p("*Likely* is an adjective here: *is likely to* (✓), not *likely to will* or *likely will* in formal writing.", "*Likely* bu yerda sifat: *is likely to* (✓), rasmiy yozuvda *likely will* emas.")),
    sec("use",
      table(["Writing about the future of work", "Ishning kelajagi haqida yozish"], ["Purpose", "Hedged sentence"], [
        ["a prediction", "Many routine office jobs are likely to disappear within twenty years."],
        ["a trend", "Workers who reskill tend to find new jobs faster."],
        ["an opinion", "Arguably, schools should teach skills that machines cannot copy."],
        ["evidence", "Research suggests that creative jobs may be safer."]])),
    sec("signals",
      words(["is likely to", "…ehtimoli bor"], ["tend to", "…ga moyil"], ["arguably", "aytish mumkinki"], ["to some extent", "maʼlum darajada"], ["it seems that", "shekilli, …ga oʻxshaydi"], ["suggest", "koʻrsatmoq, taxmin qilishga asos bermoq"])),
    sec("uzbek",
      diff(["Uzbek hedges with *-sa kerak, shekilli, ehtimol, …ga oʻxshaydi*.", "English uses verbs and adverbs: *seem to, be likely to, arguably, may*.", "Uzbek essays often sound more certain than English academic writing – in English, soften your claims."],
        ["Oʻzbek tilida *-sa kerak, shekilli, ehtimol, …ga oʻxshaydi* bilan yumshatiladi.", "Ingliz tili feʼl va ravishlardan foydalanadi: *seem to, be likely to, arguably, may*.", "Oʻzbekcha inshoda fikrlar koʻpincha ingliz ilmiy yozuvidan qatʼiyroq eshitiladi – inglizchada fikrlaringizni yumshating."])),
    sec("mistakes",
      mistake("AI may to change most jobs.", "AI **may change** most jobs.", MODAL),
      mistake("Young people tend changing jobs often.", "Young people **tend to change** jobs often.", TEND),
      mistake("Prices are likely rise next year.", "Prices are likely **to** rise next year.", LIKELY)),
    sec("summary",
      rule("Hedge strong claims: be likely to, tend to, seem / appear to, may / might / could, arguably, to some extent, it could be argued that, suggest. No to after modals; to after likely / tend / seem.",
        "Qatʼiy fikrlarni yumshating: be likely to, tend to, seem / appear to, may / might / could, arguably, to some extent, it could be argued that, suggest. Modallardan keyin to yoʻq; likely / tend / seem dan keyin to bor.")),
  ],
  exercises: [
    exercise("c1hd-e1", 1, ["Complete the hedge", "Hedgeni toʻldiring"], ["Write the missing word.", "Tushib qolgan soʻzni yozing."], [
      t("c1hd-e1-q1", "Automation is likely ___ affect routine jobs first.", ["to"], LIKELY, ["*likely **to***.", "*likely to*."], "Avtomatlashtirish birinchi navbatda oddiy takroriy ishlarga taʼsir qilishi ehtimoli bor."),
      t("c1hd-e1-q2", "Young people ___ to change jobs more often than their parents.", ["tend"], TEND, ["**tend** to.", "**tend** to."], "Yoshlar ota-onalariga qaraganda ishini tez-tez almashtirishga moyil."),
      t("c1hd-e1-q3", "It ___ that the new policy is working. (seem)", ["seems"], SEEM, ["*It **seems** that…*", "*It seems that…*"], "Yangi siyosat ishlayotganga oʻxshaydi."),
      t("c1hd-e1-q4", "___, this is the most important invention of the century.", ["Arguably"], ARG, ["**Arguably**, …", "**Arguably**, …"], "Aytish mumkinki, bu asrning eng muhim ixtirosi."),
      t("c1hd-e1-q5", "To some ___, technology has made our lives easier.", ["extent"], DEGREE, ["*To some **extent***.", "*To some extent*."], "Maʼlum darajada texnologiya hayotimizni osonlashtirdi."),
      t("c1hd-e1-q6", "The research ___ that creative jobs are safer. (suggest)", ["suggests"], ARG, ["Softer than *proves* → **suggests**.", "*proves* dan yumshoqroq → **suggests**."], "Tadqiqot ijodiy ishlar xavfsizroq ekanini koʻrsatadi."),
      t("c1hd-e1-q7", "Some jobs ___ become obsolete in the next ten years. (may / to)", ["may"], MODAL, ["**may** + verb, no *to*.", "**may** + feʼl, *to* yoʻq."], "Baʼzi ishlar keyingi oʻn yil ichida eskirishi mumkin."),
      t("c1hd-e1-q8", "It could be ___ that machines will create more jobs than they destroy. (argue)", ["argued"], ARG, ["*It could be **argued** that…*", "*It could be argued that…*"], "Mashinalar yoʻq qiladigan ishlardan koʻra koʻproq ish yaratadi, deb aytish mumkin."),
    ]),
    exercise("c1hd-e2", 2, ["Choose the careful version", "Ehtiyotkor variantni tanlang"], ["Pick the best answer for an academic essay.", "Ilmiy insho uchun eng yaxshi javobni tanlang."], [
      c("c1hd-e2-q1", "Which sentence is best for an essay?", ["Robots are likely to replace some factory workers.", "Robots will definitely replace all workers.", "Robots replace everybody, everyone knows that."], LIKELY, ["Hedged and precise.", "Ehtiyotkor va aniq."], "Qaysi gap insho uchun eng yaxshi?"),
      c("c1hd-e2-q2", "Studies ___ that sleep improves memory.", ["suggest", "prove forever", "are sure"], ARG, ["**suggest** – careful.", "**suggest** – ehtiyotkor."], "Tadqiqotlar uyqu xotirani yaxshilashini koʻrsatadi."),
      c("c1hd-e2-q3", "The economy ___ to be recovering.", ["appears", "appears that", "is appearing that"], SEEM, ["*appears **to** be*.", "*appears to be*."], "Iqtisodiyot tiklanayotganga oʻxshaydi."),
      c("c1hd-e2-q4", "People who work from home ___ to be more productive.", ["tend", "tend that", "are tending"], TEND, ["**tend to** be.", "**tend to** be."], "Uydan ishlaydiganlar samaraliroq boʻlishga moyil."),
      c("c1hd-e2-q5", "It is ___ that prices will fall this year.", ["unlikely", "unlikely to", "not likely to"], LIKELY, ["*It is unlikely **that** + clause*.", "*It is unlikely that + gap*."], "Bu yil narxlar tushishi dargumon."),
      c("c1hd-e2-q6", "This ___ lead to more unemployment.", ["could", "could to", "is could"], MODAL, ["**could** + verb.", "**could** + feʼl."], "Bu ishsizlik koʻpayishiga olib kelishi mumkin."),
      c("c1hd-e2-q7", "Social media is, ___, responsible for the problem.", ["to some extent", "to some extend", "for some extent"], DEGREE, ["**to some extent**.", "**to some extent**."], "Ijtimoiy tarmoqlar maʼlum darajada bu muammoga masʼul."),
      c("c1hd-e2-q8", "___, the new law has helped small businesses.", ["Apparently", "Apparent", "It apparently that"], SEEM, ["**Apparently** = from what people say.", "**Apparently** = aytishlaricha."], "Aytishlaricha, yangi qonun kichik bizneslarga yordam bergan."),
    ]),
    exercise("c1hd-e3", 3, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("c1hd-e3-q1", "Robots may replacing some workers.", 2, ["replace"], MODAL, ["*may* + *replace*.", "*may* + *replace*."], "Robotlar baʼzi ishchilarning oʻrnini egallashi mumkin."),
      m("c1hd-e3-q2", "Young people tend spending more online.", 3, ["to spend"], TEND, ["*tend to spend*.", "*tend to spend*."], "Yoshlar onlayn koʻproq pul sarflashga moyil."),
      m("c1hd-e3-q3", "It seems what the plan is working.", 2, ["that"], SEEM, ["*It seems that*.", "*It seems that*."], "Reja ishlayotganga oʻxshaydi."),
      m("c1hd-e3-q4", "Arguable, this is the best option.", 0, ["Arguably"], ARG, ["Adverb → *Arguably*.", "Ravish → *Arguably*."], "Aytish mumkinki, bu eng yaxshi variant."),
      m("c1hd-e3-q5", "The study suggest that exercise helps.", 2, ["suggests"], ARG, ["*The study suggests*.", "*The study suggests*."], "Tadqiqot jismoniy mashq yordam berishini koʻrsatadi."),
      m("c1hd-e3-q6", "Wages are unlikely rising this year.", 3, ["to rise"], LIKELY, ["*unlikely to rise*.", "*unlikely to rise*."], "Bu yil maoshlar oshishi dargumon."),
      rw("c1hd-e3-q7", "Workers who reskill tend to find jobs faster.", true, TEND, ["Right!", "Toʻgʻri!"], "Qayta oʻqigan ishchilar tezroq ish topishga moyil."),
      rw("c1hd-e3-q8", "The economy appears that it is growing.", false, SEEM, ["*It appears that the economy is growing.* / *The economy appears to be growing.*", "*It appears that the economy is growing.*"], "Iqtisodiyot oʻsayotganga oʻxshaydi."),
    ]),
    exercise("c1hd-e4", 4, ["Make it careful", "Ehtiyotkor qiling"], ["Rewrite using the word in brackets.", "Qavsdagi soʻz bilan qayta yozing."], [
      f("c1hd-e4-q1", "AI will change most jobs. (likely)", ["AI is likely to change most jobs.", "It is likely that AI will change most jobs."], LIKELY, ["*AI is likely to change most jobs.*", "*AI is likely to change most jobs.*"], "AI koʻp ishlarni oʻzgartirishi ehtimoli bor."),
      f("c1hd-e4-q2", "Older workers usually find it harder to reskill. (tend)", ["Older workers tend to find it harder to reskill."], TEND, ["*Older workers tend to find it harder to reskill.*", "*Older workers tend to find it harder to reskill.*"], "Keksaroq ishchilar qayta oʻqishni qiyinroq deb bilishga moyil."),
      f("c1hd-e4-q3", "The plan is working. (seems)", ["It seems that the plan is working.", "The plan seems to be working.", "It seems the plan is working."], SEEM, ["*The plan seems to be working.*", "*The plan seems to be working.*"], "Reja ishlayotganga oʻxshaydi."),
      f("c1hd-e4-q4", "This time is different. (Arguably)", ["Arguably, this time is different.", "Arguably this time is different.", "This time is arguably different."], ARG, ["*Arguably, this time is different.*", "*Arguably, this time is different.*"], "Aytish mumkinki, bu safar boshqacha."),
      o("c1hd-e4-q5", ["Some jobs", "obsolete", "may", "become", "in the future"], ["Some jobs may become obsolete in the future."], MODAL, ["*Some jobs may become obsolete in the future.*", "*Some jobs may become obsolete in the future.*"], "Kelajakda baʼzi ishlar eskirishi mumkin."),
      o("c1hd-e4-q6", ["It could be argued", "creates", "that technology", "more jobs than it destroys"], ["It could be argued that technology creates more jobs than it destroys."], ARG, ["*It could be argued that technology creates more jobs than it destroys.*", "*It could be argued that technology creates more jobs than it destroys.*"], "Texnologiya yoʻq qilganidan koʻra koʻproq ish yaratadi, deb aytish mumkin."),
    ]),
    exercise("c1hd-e5", 5, ["Say it in English", "Inglizcha ayting"], ["Write a careful sentence in English.", "Inglizcha ehtiyotkor gap yozing."], [
      tl("c1hd-e5-q1", "Sunʼiy intellekt koʻp ishlarni oʻzgartirishi ehtimoli bor.", ["AI is likely to change many jobs.", "Artificial intelligence is likely to change many jobs.", "AI is likely to change a lot of jobs.", "It is likely that AI will change many jobs."], LIKELY, ["*AI is likely to change many jobs.*", "*AI is likely to change many jobs.*"], "AI is likely to change many jobs."),
      tl("c1hd-e5-q2", "Yoshlar ishini tez-tez almashtirishga moyil.", ["Young people tend to change jobs often.", "Young people tend to change their jobs often.", "Young people tend to change jobs frequently."], TEND, ["*Young people tend to change jobs often.*", "*Young people tend to change jobs often.*"], "Young people tend to change jobs often."),
      tl("c1hd-e5-q3", "Aytish mumkinki, bu safar boshqacha.", ["Arguably, this time is different.", "Arguably this time is different.", "It could be argued that this time is different."], ARG, ["*Arguably, this time is different.*", "*Arguably, this time is different.*"], "Arguably, this time is different."),
      tl("c1hd-e5-q4", "Baʼzi ishlar eskirishi mumkin.", ["Some jobs may become obsolete.", "Some jobs might become obsolete.", "Some jobs could become obsolete.", "Some jobs may become outdated."], MODAL, ["*Some jobs may become obsolete.*", "*Some jobs may become obsolete.*"], "Some jobs may become obsolete."),
      tl("c1hd-e5-q5", "Reja ishlayotganga oʻxshaydi.", ["The plan seems to be working.", "It seems that the plan is working.", "It seems the plan is working.", "The plan appears to be working.", "It appears that the plan is working."], SEEM, ["*The plan seems to be working.*", "*The plan seems to be working.*"], "The plan seems to be working."),
      tl("c1hd-e5-q6", "Maʼlum darajada texnologiya hayotimizni osonlashtirdi.", ["To some extent, technology has made our lives easier.", "To some extent technology has made our lives easier.", "Technology has made our lives easier to some extent.", "To some extent, technology has made life easier."], DEGREE, ["*To some extent, technology has made our lives easier.*", "*To some extent, technology has made our lives easier.*"], "To some extent, technology has made our lives easier."),
      tl("c1hd-e5-q7", "Ishchilar qayta oʻqishi kerak boʻlishi ehtimoli bor.", ["Workers are likely to need to reskill.", "Workers are likely to need reskilling.", "It is likely that workers will need to reskill.", "Workers will probably need to reskill."], LIKELY, ["*Workers are likely to need to reskill.*", "*Workers are likely to need to reskill.*"], "Workers are likely to need to reskill."),
      tl("c1hd-e5-q8", "Tadqiqot ijodiy ishlar xavfsizroq ekanini koʻrsatadi.", ["Research suggests that creative jobs are safer.", "The research suggests that creative jobs are safer.", "Research suggests creative jobs are safer.", "The study suggests that creative jobs are safer."], ARG, ["*Research suggests that creative jobs are safer.*", "*Research suggests that creative jobs are safer.*"], "Research suggests that creative jobs are safer."),
      tl("c1hd-e5-q9", "Bu yil narxlar tushishi dargumon.", ["Prices are unlikely to fall this year.", "It is unlikely that prices will fall this year.", "Prices are unlikely to go down this year."], LIKELY, ["*Prices are unlikely to fall this year.*", "*Prices are unlikely to fall this year.*"], "Prices are unlikely to fall this year."),
      tl("c1hd-e5-q10", "Bu tengsizlikning oshishiga olib kelishi mumkin.", ["This could lead to more inequality.", "This may lead to more inequality.", "This might lead to more inequality.", "This could lead to greater inequality.", "This could increase inequality."], MODAL, ["*This could lead to more inequality.*", "*This could lead to more inequality.*"], "This could lead to more inequality."),
    ]),
  ],
};
