import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* A2 · Unit 14 · First conditional: If + present simple, will / won't + verb; unless (recognition); comma rule. Builds on unit 7 (will). */

const IF: Pair = ["If + present simple, … will + verb.", "If + present simple, … will + feʼl."];
const NOWILL: Pair = ["No *will* after *if*: *If it rains*, not *If it will rain*.", "*if* dan keyin *will* yoʻq: *If it rains*, *If it will rain* emas."];
const COMMA: Pair = ["*If* first → comma. *If* in the middle → no comma.", "*If* boshida → vergul. *If* oʻrtada → vergulsiz."];
const S: Pair = ["Present simple: he / she / it + *-s*: *If he comes…*", "Present simple: he / she / it + *-s*: *If he comes…*"];

export const lesson: Lesson = {
  id: "a2-first-conditional",
  n: 14,
  title: ["The first conditional", "Birinchi shart gap"],
  summary: [
    "How to talk about real possibilities and results: *If we recycle, we'll save energy. If it rains, we won't go to the mountains.*",
    "Haqiqiy imkoniyatlar va natijalar haqida gapirishni oʻrganasiz: *If we recycle, we'll save energy. If it rains, we won't go to the mountains.*",
  ],
  glossary: { condition: "shart", result: "natija", possible: "mumkin, ehtimoliy" },
  sections: [
    sec("what",
      p("The **first conditional** talks about something that is **possible** in the future and its **result**. The *if* part uses the **present simple**; the result uses **will / won't**.",
        "**Birinchi shart gap** kelajakda **mumkin** boʻlgan narsa va uning **natijasi** haqida gapiradi. *if* qismida **present simple**, natijada **will / won't** ishlatiladi."),
      ex("**If** it **rains** tomorrow, we**'ll stay** at home.", "Agar ertaga yomgʻir yogʻsa, uyda qolamiz.", ["*If* + present, *will* + verb.", "*If* + hozirgi, *will* + feʼl."]),
      ex("**If** we **don't** save water, there **won't be** enough for everyone.", "Agar suvni tejamasak, hammaga yetmaydi.", ["Negative in both parts.", "Ikkala qismda inkor."])),
    sec("built",
      formula(["Two parts", "Ikki qism"], [
        { form: "+", formula: "If + present simple, subject + will + verb", example: "**If** you **study**, you**'ll pass**.", uz: "Oʻqisang, imtihondan oʻtasan." },
        { form: "+", formula: "subject + will + verb + if + present simple", example: "You**'ll pass if** you **study**.", uz: "Oʻqisang, oʻtasan." },
        { form: "-", formula: "If + don't / doesn't …, … won't …", example: "**If** he **doesn't hurry**, he **won't catch** the bus.", uz: "Shoshilmasa, avtobusga ulgurmaydi." },
        { form: "?", formula: "What will you do if …?", example: "**What will** you **do if** it **snows**?", uz: "Qor yogʻsa, nima qilasan?" }])),
    sec("forms",
      table(["Nature: if … then …", "Tabiat: agar … unda …"], ["If…", "…result"], [["If we plant trees,", "the air will be cleaner."], ["If people throw litter,", "animals will get ill."], ["If we recycle paper,", "we'll save trees."], ["If the climate gets hotter,", "there will be less water."]])),
    sec("more",
      p("You can start with either part. If *if* comes first, put a **comma**: *If it's sunny**,** we'll go out.* If *if* is in the middle, no comma: *We'll go out if it's sunny.*", "Istalgan qismdan boshlash mumkin. *if* boshida boʻlsa, **vergul** qoʻying: *If it's sunny**,** we'll go out.* *if* oʻrtada boʻlsa, vergulsiz."),
      tip("You can also use *can* or an imperative in the result: *If you're hungry, **have** a sandwich. If you finish early, you **can** go.*", "Natijada *can* yoki buyruq ham boʻlishi mumkin: *If you're hungry, **have** a sandwich.*")),
    sec("exceptions",
      warn("Never use *will* in the *if* part: *If it **rains***, not *If it will rain*.", "*if* qismida hech qachon *will* ishlatmang: *If it **rains***, *If it will rain* emas."),
      p("**unless** = *if … not*: *We'll go **unless** it rains* = *We'll go if it doesn't rain.*", "**unless** = *if … not*: *We'll go **unless** it rains* = *We'll go if it doesn't rain.*")),
    sec("use",
      table(["Weekend plans", "Dam olish rejalari"], ["If the weather is good…", "If the weather is bad…"], [["we'll go to the mountains", "we'll watch a film"], ["I'll ride my bike", "I'll read a book"], ["we'll have a picnic", "we'll play board games"], ["my dad will cook outside", "we'll visit my cousins"]])),
    sec("signals",
      words(["if", "agar"], ["unless", "agar … boʻlmasa"], ["will / won't", "…adi / …maydi"], ["what if…?", "agar … boʻlsa-chi?"], ["as soon as", "…shi bilanoq"], ["possible", "mumkin"])),
    sec("uzbek",
      diff(["Uzbek: *-sa*, then the future: *yomgʻir yogʻsa, uyda qolamiz*.", "English: *If* + present simple, *will* + verb: *If it rains, we'll stay at home.*", "Uzbek *-sa* never has the future in it, and English *if* doesn't either."],
        ["Oʻzbekcha: *-sa*, keyin kelasi zamon: *yomgʻir yogʻsa, uyda qolamiz*.", "Inglizcha: *If* + present simple, *will* + feʼl: *If it rains, we'll stay at home.*", "Oʻzbekcha *-sa* da kelasi zamon yoʻq, inglizcha *if* da ham yoʻq."])),
    sec("mistakes",
      mistake("If it will rain, we'll stay at home.", "If it **rains**, we'll stay at home.", NOWILL),
      mistake("If you study, you pass the test.", "If you study, you**'ll pass** the test.", IF),
      mistake("If she come, we'll be happy.", "If she **comes**, we'll be happy.", S)),
    sec("summary",
      rule("If + present simple, will / won't + verb. No will after if. Comma when if comes first. unless = if … not.",
        "If + present simple, will / won't + feʼl. if dan keyin will yoʻq. if boshida boʻlsa vergul. unless = if … not.")),
  ],
  exercises: [
    exercise("a2fc-e1", 1, ["Complete the sentence", "Gapni toʻldiring"], ["Write the verb in the right form.", "Feʼlni toʻgʻri shaklda yozing."], [
      t("a2fc-e1-q1", "If it ___ tomorrow, we'll stay at home. (rain)", ["rains"], NOWILL, ["*if* + **rains**.", "*if* + **rains**."], "Agar ertaga yomgʻir yogʻsa, uyda qolamiz."),
      t("a2fc-e1-q2", "If you study hard, you ___ the exam. (pass)", ["will pass", "'ll pass"], IF, ["Result → **will pass**.", "Natija → **will pass**."], "Astoydil oʻqisang, imtihondan oʻtasan."),
      t("a2fc-e1-q3", "If we ___ trees, the air will be cleaner. (plant)", ["plant"], NOWILL, ["*if* + **plant**.", "*if* + **plant**."], "Daraxt eksak, havo tozaroq boʻladi."),
      t("a2fc-e1-q4", "If he doesn't hurry, he ___ the bus. (not / catch)", ["won't catch", "will not catch"], IF, ["**won't catch**.", "**won't catch**."], "Shoshilmasa, avtobusga ulgurmaydi."),
      t("a2fc-e1-q5", "If my sister ___ the competition, she'll get a prize. (win)", ["wins"], S, ["*she* → **wins**.", "*she* → **wins**."], "Opam musobaqada yutsa, mukofot oladi."),
      t("a2fc-e1-q6", "We ___ the animals if we don't protect the forests. (lose)", ["will lose", "'ll lose"], IF, ["**will lose**.", "**will lose**."], "Oʻrmonlarni himoya qilmasak, hayvonlarni yoʻqotamiz."),
      t("a2fc-e1-q7", "If you ___ hungry, there's bread in the kitchen. (be)", ["are", "'re"], NOWILL, ["*if* + **are**.", "*if* + **are**."], "Qorning ochsa, oshxonada non bor."),
      t("a2fc-e1-q8", "If people ___ rubbish in the river, the fish will die. (throw)", ["throw"], NOWILL, ["*if* + **throw**.", "*if* + **throw**."], "Odamlar daryoga axlat tashlasa, baliqlar nobud boʻladi."),
    ]),
    exercise("a2fc-e2", 2, ["Pick the right form", "Toʻgʻri shaklni tanlang"], ["Pick the right answer.", "Toʻgʻri javobni tanlang."], [
      c("a2fc-e2-q1", "If it ___ sunny, we'll go to the lake.", ["is", "will be", "be"], NOWILL, ["*if* + **is**.", "*if* + **is**."], "Havo quyoshli boʻlsa, koʻlga boramiz."),
      c("a2fc-e2-q2", "If you don't wear a coat, you ___ cold.", ["'ll be", "being", "be"], IF, ["Result → **'ll be**.", "Natija → **'ll be**."], "Palto kiymasang, sovqotasan."),
      c("a2fc-e2-q3", "What will you do if you ___ the bus?", ["miss", "will miss", "missed"], NOWILL, ["*if* + **miss**.", "*if* + **miss**."], "Avtobusga kechiksang, nima qilasan?"),
      c("a2fc-e2-q4", "I'll call you ___ I arrive.", ["when", "will", "unless"], ["*when* + present simple, like *if*.", "*when* + present simple, *if* kabi."], ["**when** I arrive.", "**when** I arrive."], "Yetib kelganimda senga qoʻngʻiroq qilaman."),
      c("a2fc-e2-q5", "We'll go for a walk ___ it rains.", ["unless", "if", "when"], ["*unless* = if … not.", "*unless* = if … not."], ["**unless** it rains = if it doesn't rain.", "**unless** it rains = yomgʻir yogʻmasa."], "Yomgʻir yogʻmasa, sayrga chiqamiz."),
      c("a2fc-e2-q6", "If Dad ___ home early, we'll have dinner together.", ["comes", "come", "will come"], S, ["*Dad* (he) → **comes**.", "*Dad* (he) → **comes**."], "Dadam uyga erta kelsa, birga kechki ovqat qilamiz."),
      c("a2fc-e2-q7", "If you ___ any questions, ask the teacher.", ["have", "will have", "had"], NOWILL, ["*if* + **have**.", "*if* + **have**."], "Savolingiz boʻlsa, oʻqituvchidan soʻrang."),
      c("a2fc-e2-q8", "If the climate gets hotter, there ___ less water.", ["will be", "is", "be"], IF, ["Result → **will be**.", "Natija → **will be**."], "Iqlim isib borsa, suv kamroq boʻladi."),
    ]),
    exercise("a2fc-e3", 3, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a2fc-e3-q1", "If she study, she'll pass.", 2, ["studies"], S, ["*she* → *studies*.", "*she* → *studies*."], "U oʻqisa, oʻtadi."),
      m("a2fc-e3-q2", "If we recycle, we saves energy.", 4, ["will save", "'ll save", "save"], IF, ["Result → *will save*.", "Natija → *will save*."], "Qayta ishlasak, energiyani tejaymiz."),
      m("a2fc-e3-q3", "If you don't hurry, you are late.", 5, ["will be", "'ll be"], IF, ["Result → *will be*.", "Natija → *will be*."], "Shoshilmasang, kechikasan."),
      rw("a2fc-e3-q4", "If it will snow, we'll make a snowman.", false, NOWILL, ["*If it snows, we'll make a snowman.*", "*If it snows, we'll make a snowman.*"], "Qor yogʻsa, qorbobo yasaymiz."),
      rw("a2fc-e3-q5", "We'll plant more trees if we have time.", true, COMMA, ["*if* in the middle, no comma. Right!", "*if* oʻrtada, vergulsiz. Toʻgʻri!"], "Vaqtimiz boʻlsa, koʻproq daraxt ekamiz."),
      rw("a2fc-e3-q6", "If you're tired, go to bed.", true, ["An imperative is OK in the result.", "Natijada buyruq gap ham boʻladi."], ["Right!", "Toʻgʻri!"], "Charchagan boʻlsang, yotib qol."),
    ]),
    exercise("a2fc-e4", 4, ["Join the sentences", "Gaplarni birlashtiring"], ["Write one sentence with if.", "if bilan bitta gap yozing."], [
      f("a2fc-e4-q1", "You eat too much. You'll feel ill. (If …)", ["If you eat too much, you'll feel ill.", "If you eat too much, you will feel ill."], IF, ["*If you eat too much, you'll feel ill.*", "*If you eat too much, you'll feel ill.*"], "Juda koʻp yesang, oʻzingni yomon his qilasan."),
      f("a2fc-e4-q2", "It's cold. We'll stay inside. (If …)", ["If it's cold, we'll stay inside.", "If it is cold, we will stay inside.", "If it's cold, we will stay inside.", "If it is cold, we'll stay inside."], IF, ["*If it's cold, we'll stay inside.*", "*If it's cold, we'll stay inside.*"], "Sovuq boʻlsa, ichkarida qolamiz."),
      f("a2fc-e4-q3", "We don't save water. There won't be enough. (If …)", ["If we don't save water, there won't be enough.", "If we do not save water, there will not be enough.", "If we don't save water, there will not be enough."], IF, ["*If we don't save water, there won't be enough.*", "*If we don't save water, there won't be enough.*"], "Suvni tejamasak, yetarli boʻlmaydi."),
    ]),
    exercise("a2fc-e5", 5, ["Make a sentence", "Gap tuzing"], ["Put the words in order.", "Soʻzlarni tartib bilan qoʻying."], [
      o("a2fc-e5-q1", ["If", "it rains,", "we'll", "at home", "stay"], ["If it rains, we'll stay at home."], IF, ["*If it rains, we'll stay at home.*", "*If it rains, we'll stay at home.*"], "Yomgʻir yogʻsa, uyda qolamiz."),
      o("a2fc-e5-q2", ["will", "What", "do", "you", "if", "you", "lose", "?"], ["What will you do if you lose?"], IF, ["*What will you do if you lose?*", "*What will you do if you lose?*"], "Yutqazsang, nima qilasan?"),
      o("a2fc-e5-q3", ["won't", "We", "go out", "if", "it's", "too cold"], ["We won't go out if it's too cold."], COMMA, ["*if* in the middle → no comma.", "*if* oʻrtada → vergulsiz."], "Juda sovuq boʻlsa, tashqariga chiqmaymiz."),
    ]),
    exercise("a2fc-e6", 6, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a2fc-e6-q1", "Agar ertaga yomgʻir yogʻsa, uyda qolamiz.", ["If it rains tomorrow, we'll stay at home.", "If it rains tomorrow, we will stay at home.", "If it rains tomorrow, we'll stay home.", "We'll stay at home if it rains tomorrow."], IF, ["*If it rains tomorrow, we'll stay at home.*", "*If it rains tomorrow, we'll stay at home.*"], "If it rains tomorrow, we'll stay at home."),
      tl("a2fc-e6-q2", "Daraxt eksak, havo toza boʻladi.", ["If we plant trees, the air will be clean.", "If we plant trees, the air will be cleaner.", "If we plant trees, the air will be clean."], IF, ["*If we plant trees, the air will be cleaner.*", "*If we plant trees, the air will be cleaner.*"], "If we plant trees, the air will be cleaner."),
      tl("a2fc-e6-q3", "Shoshilmasang, kechikasan.", ["If you don't hurry, you'll be late.", "If you do not hurry, you will be late.", "If you don't hurry, you will be late.", "You'll be late if you don't hurry."], IF, ["*If you don't hurry, you'll be late.*", "*If you don't hurry, you'll be late.*"], "If you don't hurry, you'll be late."),
      tl("a2fc-e6-q4", "Yutsak, xursand boʻlamiz.", ["If we win, we'll be happy.", "If we win, we will be happy.", "We'll be happy if we win."], IF, ["*If we win, we'll be happy.*", "*If we win, we'll be happy.*"], "If we win, we'll be happy."),
      tl("a2fc-e6-q5", "Qor yogʻsa, nima qilasan?", ["What will you do if it snows?", "If it snows, what will you do?"], NOWILL, ["*What will you do if it snows?*", "*What will you do if it snows?*"], "What will you do if it snows?"),
      tl("a2fc-e6-q6", "U kelsa, senga aytaman.", ["If she comes, I'll tell you.", "If he comes, I'll tell you.", "If she comes, I will tell you.", "If he comes, I will tell you.", "I'll tell you if she comes.", "I'll tell you if he comes."], S, ["*If she comes, I'll tell you.*", "*If she comes, I'll tell you.*"], "If she comes, I'll tell you."),
      tl("a2fc-e6-q7", "Axlat tashlasak, hayvonlar kasal boʻladi.", ["If we throw rubbish, animals will get ill.", "If we drop litter, animals will get ill.", "If we throw litter, animals will get sick.", "If we throw rubbish, the animals will get ill.", "If we throw litter, animals will get ill."], IF, ["*If we throw rubbish, animals will get ill.*", "*If we throw rubbish, animals will get ill.*"], "If we throw rubbish, animals will get ill."),
    ]),
  ],
};
