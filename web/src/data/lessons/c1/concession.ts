import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* C1 · Unit 17 · Concession: although / even though, despite / in spite of, albeit, nonetheless / nevertheless, whereas / while, much as, even if. */

const ALTH: Pair = ["*although / even though* + clause: ***Even though** she was only 15, she started a movement.*", "*although / even though* + gap: *Even though she was only 15, …*"];
const DESP: Pair = ["*despite / in spite of* + noun or *-ing*: ***Despite** her age* · ***In spite of** being shy*.", "*despite / in spite of* + ot yoki *-ing*."];
const ALBEIT: Pair = ["*albeit* + adjective / adverb / noun phrase = although (formal): *a small, **albeit** important, step*.", "*albeit* + sifat / ravish / ot = garchi (rasmiy)."];
const NONE: Pair = ["*Nonetheless / Nevertheless* start a new sentence or follow a semicolon: *It was hard. **Nonetheless**, she continued.*", "*Nonetheless / Nevertheless* yangi gap yoki nuqtali verguldan keyin keladi."];
const MUCH: Pair = ["*Much as* + clause = although I really … (feelings): ***Much as** I love flying, I know it harms the climate.*", "*Much as* + gap = garchi juda … boʻlsa ham (his-tuygʻu)."];

export const lesson: Lesson = {
  id: "c1-concession",
  n: 17,
  title: ["Concession: albeit, nonetheless, whereas", "Toʻsiqsizlik: albeit, nonetheless, whereas"],
  summary: [
    "Admit one point and still make yours: ***Despite** her age, Greta started a global movement. Her strike was small at first, **albeit** very determined. Some say it changed little; **nonetheless**, millions joined.*",
    "Bir fikrni tan olib, oʻz fikringizni ayting: *Despite · albeit · nonetheless*.",
  ],
  glossary: { "climate change": "iqlim oʻzgarishi", emissions: "chiqindilar (gaz)", strike: "ish tashlash; namoyish", "fossil fuels": "qazilma yoqilgʻi", urgent: "shoshilinch" },
  sections: [
    sec("what",
      p("**Concession** means accepting that something is true while showing that the main point is still different or surprising. C1 writers choose between linkers + clause, prepositions + noun, and formal adverbs.",
        "**Toʻsiqsizlik** – biror narsa toʻgʻriligini tan olib, asosiy fikr baribir boshqacha yoki kutilmagan ekanini koʻrsatish."),
      ex("**Although** climate change is a global problem, small actions still matter.", "Iqlim oʻzgarishi global muammo boʻlsa-da, kichik harakatlar baribir muhim.", ["*Although* + clause.", "*Although* + gap."])),
    sec("built",
      formula(["Patterns", "Qoliplar"], [
        { form: "+", formula: "Although / Even though + clause, main clause", example: "**Even though** she was only 15, she spoke to world leaders.", uz: "Atigi 15 yoshda boʻlsa ham, u dunyo yetakchilari oldida nutq soʻzladi." },
        { form: "+", formula: "Despite / In spite of + noun / -ing, main clause", example: "**Despite** the cold, she sat outside parliament every day.", uz: "Sovuqqa qaramay, u har kuni parlament oldida oʻtirdi." },
        { form: "+", formula: "… adjective, albeit + adjective …", example: "It was a slow, **albeit** steady, change.", uz: "Bu sekin, garchi barqaror boʻlsa-da, oʻzgarish edi." },
        { form: "+", formula: "Sentence. Nonetheless / Nevertheless, + sentence.", example: "Progress is slow. **Nonetheless**, it is real.", uz: "Taraqqiyot sekin. Shunga qaramay, u haqiqiy." },
        { form: "+", formula: "Much as + subject + verb, main clause", example: "**Much as** I love meat, I'm trying to eat less.", uz: "Goʻshtni juda yaxshi koʻrsam ham, kamroq yeyishga harakat qilyapman." }])),
    sec("forms",
      table(["Same idea, four ways", "Bir fikr, toʻrt usul"], ["Linker", "Sentence"], [
        ["although", "Although it was cold, she kept striking."],
        ["despite", "Despite the cold, she kept striking."],
        ["despite + -ing", "Despite feeling cold, she kept striking."],
        ["nevertheless", "It was cold. Nevertheless, she kept striking."]])),
    sec("more",
      p("*whereas / while* show contrast between two facts (not surprise): *Rich countries produce most emissions, **whereas** poor countries suffer most.* *Even if* = it doesn't matter whether: ***Even if** we stop today, temperatures will rise.*",
        "*whereas / while* ikki faktni solishtiradi. *Even if* = … boʻlsa ham (farqi yoʻq)."),
      tip("*Albeit* is formal and short: use it inside a sentence, not to start one.", "*Albeit* rasmiy va qisqa: gap ichida ishlating.")),
    sec("exceptions",
      warn("*Despite* never takes *of*: *despite the rain* / *in spite of the rain*, not *despite of*.", "*Despite of* deyilmaydi."),
      warn("Don't use *but* with *although* in the same sentence: *Although it was hard, **but** she continued* ✗.", "*although* va *but* bir gapda ishlatilmaydi.")),
    sec("use",
      table(["Climate action", "Iqlim harakati"], ["Idea", "Sentence"], [
        ["surprise", "Despite her young age, she inspired millions of students."],
        ["formal", "The change has been real, albeit slow."],
        ["contrast", "Some leaders talk about hope, whereas she called for action."],
        ["admission", "Much as people want hope, what we need more is action."]])),
    sec("signals",
      words(["although", "garchi"], ["despite", "… ga qaramay"], ["albeit", "garchi (rasmiy)"], ["nonetheless", "shunga qaramay"], ["whereas", "… esa"], ["even if", "… boʻlsa ham"])),
    sec("uzbek",
      diff(["Uzbek *-sa ham / -sa-da*: *sovuq boʻlsa ham*.", "English: *although it was cold* or *despite the cold*.", "Uzbek *… ga qaramay* = *despite / in spite of*."],
        ["Oʻzbekcha *-sa ham / -sa-da*: *sovuq boʻlsa ham*.", "Inglizcha: *although it was cold* yoki *despite the cold*.", "*… ga qaramay* = *despite / in spite of*."])),
    sec("mistakes",
      mistake("Despite of the cold, she kept striking.", "Despite the cold, she kept striking.", DESP),
      mistake("Although it was hard, but she continued.", "Although it was hard, she continued.", ALTH),
      mistake("Despite she was young, she spoke to world leaders.", "Despite **being** young, she spoke to world leaders.", DESP)),
    sec("summary",
      rule("although / even though + clause. despite / in spite of + noun / -ing. albeit + adjective (formal). Nonetheless / Nevertheless + new sentence. Much as + clause. whereas for contrast.",
        "although / even though + gap. despite / in spite of + ot / -ing. albeit + sifat (rasmiy). Nonetheless / Nevertheless + yangi gap. Much as + gap. whereas – solishtirish.")),
  ],
  exercises: [
    exercise("c1cn-e1", 1, ["Complete the sentence", "Gapni toʻldiring"], ["Write the missing word.", "Tushib qolgan soʻzni yozing."], [
      t("c1cn-e1-q1", "___ the cold, she sat outside parliament every day.", ["Despite"], DESP, ["**Despite** + noun.", "**Despite** + ot."], "Sovuqqa qaramay, u har kuni parlament oldida oʻtirdi."),
      t("c1cn-e1-q2", "Even ___ she was only 15, she spoke to world leaders.", ["though"], ALTH, ["*Even **though***.", "*Even though*."], "Atigi 15 yoshda boʻlsa ham, u dunyo yetakchilari oldida nutq soʻzladi."),
      t("c1cn-e1-q3", "In ___ of being shy, she gave a powerful speech.", ["spite"], DESP, ["*In **spite** of*.", "*In spite of*."], "Uyatchan boʻlishiga qaramay, u kuchli nutq soʻzladi."),
      t("c1cn-e1-q4", "It was a slow, ___ steady, change. (formal: although)", ["albeit"], ALBEIT, ["**albeit**.", "**albeit**."], "Bu sekin, garchi barqaror boʻlsa-da, oʻzgarish edi."),
      t("c1cn-e1-q5", "Progress is slow. ___, it is real. (formal)", ["Nonetheless", "Nevertheless"], NONE, ["**Nonetheless**.", "**Nonetheless**."], "Taraqqiyot sekin. Shunga qaramay, u haqiqiy."),
      t("c1cn-e1-q6", "___ as I love flying, I know it harms the climate.", ["Much"], MUCH, ["**Much** as.", "**Much** as."], "Uchishni juda yaxshi koʻrsam ham, u iqlimga zarar yetkazishini bilaman."),
      t("c1cn-e1-q7", "Rich countries produce most emissions, ___ poor countries suffer most.", ["whereas", "while"], ALTH, ["Contrast → **whereas**.", "Solishtirish → **whereas**."], "Boy mamlakatlar chiqindilarning koʻp qismini chiqaradi, kambagʻal mamlakatlar esa koʻproq zarar koʻradi."),
      t("c1cn-e1-q8", "Even ___ we stop today, temperatures will still rise.", ["if"], ALTH, ["*Even **if***.", "*Even if*."], "Bugun toʻxtasak ham, harorat baribir oshadi."),
    ]),
    exercise("c1cn-e2", 2, ["Choose the best answer", "Eng yaxshi javobni tanlang"], ["Pick the best answer.", "Eng toʻgʻri javobni tanlang."], [
      c("c1cn-e2-q1", "___ her age, Greta started a global movement.", ["Despite", "Although", "Even though"], DESP, ["Noun → **Despite**.", "Ot → **Despite**."], "Yoshiga qaramay, Greta global harakatni boshladi."),
      c("c1cn-e2-q2", "___ it was raining, thousands of students marched.", ["Although", "Despite", "In spite of"], ALTH, ["Clause → **Although**.", "Gap → **Although**."], "Yomgʻir yogʻayotgan boʻlsa ham, minglab oʻquvchilar yurish qildi."),
      c("c1cn-e2-q3", "The results were positive, ___ limited.", ["albeit", "despite", "whereas"], ALBEIT, ["*albeit* + adjective.", "*albeit* + sifat."], "Natijalar ijobiy, garchi cheklangan boʻlsa-da."),
      c("c1cn-e2-q4", "Many leaders talk about hope. ___, they keep flying around the world.", ["Nevertheless", "Despite", "Although"], NONE, ["New sentence → **Nevertheless**.", "Yangi gap → **Nevertheless**."], "Koʻp yetakchilar umid haqida gapiradi. Shunga qaramay, ular dunyo boʻylab uchishda davom etadi."),
      c("c1cn-e2-q5", "In spite of ___ ill, she kept going to school.", ["being", "she was", "be"], DESP, ["*In spite of* + **being**.", "*In spite of* + **being**."], "Kasal boʻlishiga qaramay, u maktabga borishda davom etdi."),
      c("c1cn-e2-q6", "___ I admire her, I don't agree with everything she says.", ["Much as", "Despite", "Albeit"], MUCH, ["Feelings + clause → **Much as**.", "His + gap → **Much as**."], "Uni qanchalik hurmat qilmayin, aytgan hamma gapiga qoʻshilmayman."),
      c("c1cn-e2-q7", "Some people eat meat every day, ___ others are vegan.", ["whereas", "despite", "albeit"], ALTH, ["Contrast → **whereas**.", "Solishtirish → **whereas**."], "Baʼzilar har kuni goʻsht yeydi, boshqalar esa vegan."),
      c("c1cn-e2-q8", "Although the strike started small, ___ grew into a global movement.", ["it", "but it", "however it"], ALTH, ["No *but* after *although*.", "*although* dan keyin *but* yoʻq."], "Ish tashlash kichikdan boshlangan boʻlsa ham, u global harakatga aylandi."),
    ]),
    exercise("c1cn-e3", 3, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("c1cn-e3-q1", "Although the cold, she sat outside every day.", 0, ["Despite", "In spite of"], DESP, ["Noun → *Despite the cold*.", "Ot → *Despite the cold*."], "Sovuqqa qaramay, u har kuni tashqarida oʻtirdi."),
      m("c1cn-e3-q2", "Despite she was young, she inspired millions.", 0, ["Although", "Though", "Even though"], ALTH, ["Clause → *Although she was young*.", "Gap → *Although she was young*."], "Yosh boʻlsa ham, u millionlab odamlarni ilhomlantirdi."),
      m("c1cn-e3-q3", "Progress is slow. Albeit, it is real.", 3, ["Nonetheless", "Nevertheless"], NONE, ["New sentence → *Nonetheless*.", "Yangi gap → *Nonetheless*."], "Taraqqiyot sekin. Shunga qaramay, u haqiqiy."),
      m("c1cn-e3-q4", "In spite of feel tired, she finished the march.", 3, ["feeling"], DESP, ["*of **feeling***.", "*of feeling*."], "Charchaganiga qaramay, u yurishni yakunladi."),
      m("c1cn-e3-q5", "It was a small, despite important, step.", 4, ["albeit"], ALBEIT, ["*a small, **albeit** important, step*.", "*albeit important*."], "Bu kichik, garchi muhim boʻlsa-da, qadam edi."),
      m("c1cn-e3-q6", "Much so I love flying, I try to fly less.", 1, ["as", "though"], MUCH, ["*Much **as** I love flying…*", "*Much as I love flying…*"], "Uchishni juda yaxshi koʻrsam ham, kamroq uchishga harakat qilaman."),
      rw("c1cn-e3-q7", "Although it was hard, but she continued.", false, ALTH, ["*Although it was hard, she continued.*", "*Although it was hard, she continued.*"], "Qiyin boʻlsa ham, u davom etdi."),
      rw("c1cn-e3-q8", "The change has been real, albeit slow.", true, ALBEIT, ["Right!", "Toʻgʻri!"], "Oʻzgarish haqiqiy boʻldi, garchi sekin boʻlsa-da."),
    ]),
    exercise("c1cn-e4", 4, ["Rewrite the sentence", "Gapni qayta yozing"], ["Use the word given.", "Berilgan soʻzdan foydalaning."], [
      f("c1cn-e4-q1", "Although it was cold, she kept striking. (Despite …)", ["Despite the cold, she kept striking.", "Despite the cold weather, she kept striking.", "Despite it being cold, she kept striking."], DESP, ["*Despite the cold, she kept striking.*", "*Despite the cold, she kept striking.*"], "Sovuqqa qaramay, u namoyishni davom ettirdi."),
      f("c1cn-e4-q2", "She was young, but she spoke to world leaders. (Even though …)", ["Even though she was young, she spoke to world leaders."], ALTH, ["*Even though she was young, she spoke to world leaders.*", "*Even though she was young, she spoke to world leaders.*"], "Yosh boʻlsa ham, u dunyo yetakchilari oldida nutq soʻzladi."),
      f("c1cn-e4-q3", "The change was slow but steady. (albeit)", ["The change was slow, albeit steady.", "The change was slow albeit steady.", "It was a slow, albeit steady, change."], ALBEIT, ["*The change was slow, albeit steady.*", "*The change was slow, albeit steady.*"], "Oʻzgarish sekin, garchi barqaror boʻlsa-da."),
      f("c1cn-e4-q4", "I love flying, but I know it harms the climate. (Much as …)", ["Much as I love flying, I know it harms the climate."], MUCH, ["*Much as I love flying, I know it harms the climate.*", "*Much as I love flying, I know it harms the climate.*"], "Uchishni yaxshi koʻrsam ham, u iqlimga zarar yetkazishini bilaman."),
      o("c1cn-e4-q5", ["Despite", "being", "shy,", "she", "gave a powerful speech"], ["Despite being shy, she gave a powerful speech."], DESP, ["*Despite being shy, she gave a powerful speech.*", "*Despite being shy, she gave a powerful speech.*"], "Uyatchan boʻlishiga qaramay, u kuchli nutq soʻzladi."),
      o("c1cn-e4-q6", ["It was hard.", "Nonetheless,", "she", "continued"], ["It was hard. Nonetheless, she continued."], NONE, ["*It was hard. Nonetheless, she continued.*", "*It was hard. Nonetheless, she continued.*"], "Qiyin edi. Shunga qaramay, u davom etdi."),
    ]),
    exercise("c1cn-e5", 5, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("c1cn-e5-q1", "Yoshiga qaramay, u global harakatni boshladi. (Despite)", ["Despite her age, she started a global movement.", "Despite his age, he started a global movement."], DESP, ["*Despite her age, she started a global movement.*", "*Despite her age, she started a global movement.*"], "Despite her age, she started a global movement."),
      tl("c1cn-e5-q2", "Yomgʻir yogʻayotgan boʻlsa ham, biz yurish qildik. (Although)", ["Although it was raining, we marched.", "Although it was raining, we went on a march.", "Even though it was raining, we marched."], ALTH, ["*Although it was raining, we marched.*", "*Although it was raining, we marched.*"], "Although it was raining, we marched."),
      tl("c1cn-e5-q3", "Taraqqiyot sekin. Shunga qaramay, u haqiqiy. (Nonetheless)", ["Progress is slow. Nonetheless, it is real.", "Progress is slow. Nonetheless, it's real.", "Progress is slow. Nevertheless, it is real."], NONE, ["*Progress is slow. Nonetheless, it is real.*", "*Progress is slow. Nonetheless, it is real.*"], "Progress is slow. Nonetheless, it is real."),
      tl("c1cn-e5-q4", "Oʻzgarish haqiqiy, garchi sekin boʻlsa-da. (albeit)", ["The change is real, albeit slow.", "The change has been real, albeit slow.", "Change is real, albeit slow."], ALBEIT, ["*The change is real, albeit slow.*", "*The change is real, albeit slow.*"], "The change is real, albeit slow."),
      tl("c1cn-e5-q5", "Uyatchan boʻlishiga qaramay, u nutq soʻzladi. (In spite of)", ["In spite of being shy, she gave a speech.", "In spite of being shy, he gave a speech.", "In spite of being shy, she made a speech.", "In spite of being shy, he made a speech."], DESP, ["*In spite of being shy, she gave a speech.*", "*In spite of being shy, she gave a speech.*"], "In spite of being shy, she gave a speech."),
      tl("c1cn-e5-q6", "Bugun toʻxtasak ham, harorat oshadi. (Even if)", ["Even if we stop today, temperatures will rise.", "Even if we stop today, the temperature will rise.", "Even if we stop today, temperatures will still rise.", "Even if we stop today, the temperature will still rise."], ALTH, ["*Even if we stop today, temperatures will rise.*", "*Even if we stop today, temperatures will rise.*"], "Even if we stop today, temperatures will rise."),
      tl("c1cn-e5-q7", "Baʼzilar goʻsht yeydi, boshqalar esa vegan. (whereas)", ["Some people eat meat, whereas others are vegan.", "Some people eat meat whereas others are vegan.", "Some eat meat, whereas others are vegan."], ALTH, ["*Some people eat meat, whereas others are vegan.*", "*Some people eat meat, whereas others are vegan.*"], "Some people eat meat, whereas others are vegan."),
      tl("c1cn-e5-q8", "Uchishni juda yaxshi koʻrsam ham, kamroq uchishga harakat qilaman. (Much as)", ["Much as I love flying, I try to fly less.", "Much as I love flying, I'm trying to fly less.", "Much as I love flying, I am trying to fly less."], MUCH, ["*Much as I love flying, I try to fly less.*", "*Much as I love flying, I try to fly less.*"], "Much as I love flying, I try to fly less."),
      tl("c1cn-e5-q9", "Qiyin boʻlsa ham, u davom etdi. (Although)", ["Although it was hard, she continued.", "Although it was hard, he continued.", "Although it was difficult, she continued.", "Although it was difficult, he continued."], ALTH, ["*Although it was hard, she continued.*", "*Although it was hard, she continued.*"], "Although it was hard, she continued."),
      tl("c1cn-e5-q10", "Natijalar ijobiy, garchi cheklangan boʻlsa-da. (albeit)", ["The results were positive, albeit limited.", "The results are positive, albeit limited."], ALBEIT, ["*The results were positive, albeit limited.*", "*The results were positive, albeit limited.*"], "The results were positive, albeit limited."),
    ]),
  ],
};
