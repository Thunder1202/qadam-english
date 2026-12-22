import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* A2 · Unit 11 · Adverbs of manner (quickly, well, fast, hard) and too / enough. Builds on A1 unit 13 (adjectives). */

const ADV: Pair = ["Adjective + *-ly* = adverb. It says *how* someone does something.", "Sifat + *-ly* = ravish. U ishni *qanday* qilishini bildiradi."];
const IRR: Pair = ["*good → well; fast → fast; hard → hard; late → late; early → early*.", "*good → well; fast → fast; hard → hard; late → late; early → early*."];
const ADJ: Pair = ["After *be, look, feel* → adjective: *She is quick.* After an action verb → adverb: *She runs quickly.*", "*be, look, feel* dan keyin → sifat: *She is quick.* Harakat feʼlidan keyin → ravish: *She runs quickly.*"];
const TOO: Pair = ["too + adjective = more than OK (a problem): *too hot*.", "too + sifat = meʼyordan ortiq (muammo): *too hot*."];
const ENOUGH: Pair = ["adjective + enough / not + adjective + enough: *tall enough, not old enough*.", "sifat + enough / not + sifat + enough: *tall enough, not old enough*."];
const ENN: Pair = ["enough + noun: *enough time, enough players*.", "enough + ot: *enough time, enough players*."];

export const lesson: Lesson = {
  id: "a2-adverbs-too-enough",
  n: 11,
  title: ["Adverbs; too and enough", "Ravishlar; too va enough"],
  summary: [
    "How to say how people do things and if something is OK: *He runs fast. She plays well. I'm not tall enough. It's too cold to play.*",
    "Ish qanday bajarilishini va biror narsa yetarlimi, aytishni oʻrganasiz: *He runs fast. She plays well. I'm not tall enough. It's too cold to play.*",
  ],
  glossary: { adverb: "ravish", adjective: "sifat", enough: "yetarli", too: "haddan tashqari" },
  sections: [
    sec("what",
      p("An **adjective** describes a person or thing: *a **quick** player*. An **adverb** describes how someone does something: *he plays **quickly***. Most adverbs are adjective + **-ly**.",
        "**Sifat** odam yoki narsani tasvirlaydi: *a **quick** player*. **Ravish** ish qanday bajarilishini tasvirlaydi: *he plays **quickly***. Koʻpchilik ravishlar sifat + **-ly**."),
      ex("Bobur is a **good** player. He plays **well**.", "Bobur – yaxshi oʻyinchi. U yaxshi oʻynaydi.", ["*good* → *well*.", "*good* → *well*."]),
      ex("This bag is **too heavy**. I'm not **strong enough** to carry it.", "Bu sumka juda ogʻir. Uni koʻtarishga kuchim yetmaydi.", ["*too* + adjective; adjective + *enough*.", "*too* + sifat; sifat + *enough*."])),
    sec("built",
      table(["Making adverbs", "Ravish yasash"], ["Adjective", "Rule", "Adverb"], [["quick, slow, careful, quiet", "+ ly", "quickly, slowly, carefully, quietly"], ["easy, happy, angry", "y → ily", "easily, happily, angrily"], ["good", "irregular", "well"], ["fast, hard, late, early", "the same", "fast, hard, late, early"]])),
    sec("forms",
      formula(["too and enough", "too va enough"], [
        { form: "+", formula: "too + adjective (+ to + verb)", example: "It's **too cold to** swim.", uz: "Suzish uchun juda sovuq." },
        { form: "+", formula: "adjective + enough (+ to + verb)", example: "He's **fast enough to** win.", uz: "U yutish uchun yetarlicha tez." },
        { form: "-", formula: "not + adjective + enough", example: "I'm **not tall enough** for basketball.", uz: "Basketbol uchun boʻyim yetarlicha baland emas." },
        { form: "+", formula: "enough + noun", example: "We haven't got **enough players**.", uz: "Bizda yetarlicha oʻyinchi yoʻq." }])),
    sec("more",
      p("The adverb usually goes **after the verb** or after the object: *She speaks English **well***, not *She speaks well English*.", "Ravish odatda **feʼldan keyin** yoki toʻldiruvchidan keyin keladi: *She speaks English **well***, *She speaks well English* emas."),
      tip("*hardly* is NOT the adverb of *hard*. *He works **hard*** = he works a lot.", "*hardly* – *hard* ning ravishi EMAS. *He works **hard*** = u koʻp ishlaydi.")),
    sec("exceptions",
      warn("After *be, look, feel, seem* use an **adjective**: *You look **happy***, not *You look happily*.", "*be, look, feel, seem* dan keyin **sifat**: *You look **happy***, *You look happily* emas."),
      p("*too* is negative (a problem); *very* is just strong: *The tea is **very hot*** (OK). *The tea is **too hot** to drink* (I can't drink it).", "*too* – salbiy (muammo); *very* – shunchaki kuchli: *very hot* (mayli). *too hot to drink* (icholmayman).")),
    sec("use",
      table(["Talking about sport", "Sport haqida gapirish"], ["Adverb", "too / enough"], [["She runs very fast.", "I'm not fast enough for the team."], ["They played badly today.", "It was too hot to play well."], ["He trains hard every day.", "We had enough time to practise."], ["The coach speaks calmly.", "The goal was too far away."]])),
    sec("signals",
      words(["quickly / slowly", "tez / sekin"], ["well / badly", "yaxshi / yomon"], ["carefully", "ehtiyotkorlik bilan"], ["hard", "qattiq, astoydil"], ["too", "haddan tashqari"], ["enough", "yetarli"])),
    sec("uzbek",
      diff(["Uzbek often uses the same word: *tez yuguradi, tez mashina*.", "English: adjective *fast car / quick answer*, adverb *answer quickly*.", "Uzbek *yetarlicha baland* → English *tall enough* (*enough* after the adjective!)."],
        ["Oʻzbekcha koʻpincha bir xil soʻz ishlatadi: *tez yuguradi, tez mashina*.", "Inglizcha: sifat *quick answer*, ravish *answer quickly*.", "Oʻzbekcha *yetarlicha baland* → inglizcha *tall enough* (*enough* sifatdan keyin!)."])),
    sec("mistakes",
      mistake("He speaks English very good.", "He speaks English very **well**.", IRR),
      mistake("I'm not enough tall.", "I'm not **tall enough**.", ENOUGH),
      mistake("Drive careful!", "Drive **carefully**!", ADV)),
    sec("summary",
      rule("Adverb = adjective + ly (quickly). good → well; fast, hard stay the same. too + adjective = a problem. adjective + enough; enough + noun.",
        "Ravish = sifat + ly (quickly). good → well; fast, hard oʻzgarmaydi. too + sifat = muammo. sifat + enough; enough + ot.")),
  ],
  exercises: [
    exercise("a2ad-e1", 1, ["Make the adverb", "Ravish yasang"], ["Write the adverb.", "Ravishni yozing."], [
      t("a2ad-e1-q1", "slow → ___", ["slowly"], ADV, ["**slowly**.", "**slowly**."], "sekin"),
      t("a2ad-e1-q2", "careful → ___", ["carefully"], ADV, ["**carefully**.", "**carefully**."], "ehtiyotkorlik bilan"),
      t("a2ad-e1-q3", "easy → ___", ["easily"], ["*y → ily*.", "*y → ily*."], ["**easily**.", "**easily**."], "osonlik bilan"),
      t("a2ad-e1-q4", "good → ___", ["well"], IRR, ["**well**.", "**well**."], "yaxshi"),
      t("a2ad-e1-q5", "fast → ___", ["fast"], IRR, ["**fast** (the same).", "**fast** (oʻzgarmaydi)."], "tez"),
      t("a2ad-e1-q6", "quiet → ___", ["quietly"], ADV, ["**quietly**.", "**quietly**."], "jimgina"),
    ]),
    exercise("a2ad-e2", 2, ["Adjective or adverb?", "Sifat yoki ravish?"], ["Pick the right word.", "Toʻgʻri soʻzni tanlang."], [
      c("a2ad-e2-q1", "She's a ___ swimmer.", ["good", "well", "goodly"], ADJ, ["A noun (*swimmer*) → adjective **good**.", "Ot (*swimmer*) → sifat **good**."], "U yaxshi suzuvchi."),
      c("a2ad-e2-q2", "She swims ___ .", ["well", "good", "goodly"], IRR, ["How she swims → **well**.", "Qanday suzadi → **well**."], "U yaxshi suzadi."),
      c("a2ad-e2-q3", "Please speak ___ . The baby is sleeping.", ["quietly", "quiet", "quieter"], ADV, ["How to speak → **quietly**.", "Qanday gapirish → **quietly**."], "Iltimos, sekin gapiring. Chaqaloq uxlayapti."),
      c("a2ad-e2-q4", "You look ___ today. What happened?", ["happy", "happily", "happyly"], ADJ, ["After *look* → adjective **happy**.", "*look* dan keyin → sifat **happy**."], "Bugun xursand koʻrinasan. Nima boʻldi?"),
      c("a2ad-e2-q5", "Our team played ___ and lost 0–3.", ["badly", "bad", "worse"], ADV, ["How they played → **badly**.", "Qanday oʻynashdi → **badly**."], "Jamoamiz yomon oʻynadi va 0:3 hisobida yutqazdi."),
      c("a2ad-e2-q6", "He works very ___ . He's always busy.", ["hard", "hardly", "hardy"], IRR, ["*hard* stays *hard*.", "*hard* oʻzgarmaydi."], "U juda astoydil ishlaydi. U doim band."),
    ]),
    exercise("a2ad-e3", 3, ["too or enough?", "too yoki enough?"], ["Write too or enough.", "too yoki enough ni yozing."], [
      t("a2ad-e3-q1", "I can't drink this tea. It's ___ hot.", ["too"], TOO, ["A problem → **too** hot.", "Muammo → **too** hot."], "Bu choyni icholmayman. Juda issiq."),
      t("a2ad-e3-q2", "He's tall ___ to play basketball.", ["enough"], ENOUGH, ["*tall* **enough**.", "*tall* **enough**."], "U basketbol oʻynash uchun yetarlicha baland."),
      t("a2ad-e3-q3", "We haven't got ___ players for a match.", ["enough"], ENN, ["**enough** + noun.", "**enough** + ot."], "Oʻyin uchun oʻyinchilarimiz yetarli emas."),
      t("a2ad-e3-q4", "My little brother is ___ young to go to school.", ["too"], TOO, ["**too** young.", "**too** young."], "Ukam maktabga borish uchun juda kichik."),
      t("a2ad-e3-q5", "This bag is ___ expensive. I can't buy it.", ["too"], TOO, ["**too** expensive.", "**too** expensive."], "Bu sumka juda qimmat. Uni ololmayman."),
      t("a2ad-e3-q6", "Is the water warm ___ for swimming?", ["enough"], ENOUGH, ["*warm* **enough**.", "*warm* **enough**."], "Suv suzish uchun yetarlicha ilimi?"),
    ]),
    exercise("a2ad-e4", 4, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a2ad-e4-q1", "She sings very beautiful.", 3, ["beautifully"], ADV, ["How she sings → *beautifully*.", "Qanday kuylaydi → *beautifully*."], "U juda chiroyli kuylaydi."),
      m("a2ad-e4-q2", "My dad drives very slow.", 4, ["slowly"], ADV, ["*slowly*.", "*slowly*."], "Dadam mashinani juda sekin haydaydi."),
      m("a2ad-e4-q3", "You did that very good!", 4, ["well"], IRR, ["*well*.", "*well*."], "Buni juda yaxshi bajarding!"),
      rw("a2ad-e4-q4", "I'm not enough old to drive.", false, ENOUGH, ["*I'm not old enough to drive.*", "*I'm not old enough to drive.*"], "Mashina haydash uchun yoshim yetmaydi."),
      rw("a2ad-e4-q5", "It was too cold to play outside.", true, TOO, ["Right!", "Toʻgʻri!"], "Tashqarida oʻynash uchun juda sovuq edi."),
      rw("a2ad-e4-q6", "She speaks well English.", false, ["The adverb goes after the object.", "Ravish toʻldiruvchidan keyin keladi."], ["*She speaks English well.*", "*She speaks English well.*"], "U ingliz tilida yaxshi gapiradi."),
    ]),
    exercise("a2ad-e5", 5, ["Make a sentence", "Gap tuzing"], ["Put the words in order.", "Soʻzlarni tartib bilan qoʻying."], [
      o("a2ad-e5-q1", ["very", "He", "fast", "runs"], ["He runs very fast."], IRR, ["*He runs very fast.*", "*He runs very fast.*"], "U juda tez yuguradi."),
      o("a2ad-e5-q2", ["strong", "I'm", "enough", "not"], ["I'm not strong enough."], ENOUGH, ["*I'm not strong enough.*", "*I'm not strong enough.*"], "Kuchim yetmaydi."),
      o("a2ad-e5-q3", ["to", "It's", "go out", "too late"], ["It's too late to go out."], TOO, ["*It's too late to go out.*", "*It's too late to go out.*"], "Tashqariga chiqish uchun juda kech."),
    ]),
    exercise("a2ad-e6", 6, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a2ad-e6-q1", "U futbolni yaxshi oʻynaydi.", ["He plays football well.", "She plays football well.", "He plays football very well.", "She plays football very well."], IRR, ["*He plays football well.*", "*He plays football well.*"], "He plays football well."),
      tl("a2ad-e6-q2", "Iltimos, sekin gapiring.", ["Please speak slowly.", "Speak slowly, please.", "Please speak more slowly.", "Can you speak slowly, please?"], ADV, ["*Please speak slowly.*", "*Please speak slowly.*"], "Please speak slowly."),
      tl("a2ad-e6-q3", "Bu choy juda issiq.", ["This tea is too hot.", "The tea is too hot.", "This tea is very hot.", "The tea is very hot."], TOO, ["*This tea is too hot.*", "*This tea is too hot.*"], "This tea is too hot."),
      tl("a2ad-e6-q4", "Bizda vaqt yetarli emas.", ["We haven't got enough time.", "We don't have enough time.", "We have not got enough time.", "We do not have enough time."], ENN, ["*We haven't got enough time.*", "*We haven't got enough time.*"], "We haven't got enough time."),
      tl("a2ad-e6-q5", "Men yetarlicha baland emasman.", ["I'm not tall enough.", "I am not tall enough."], ENOUGH, ["*I'm not tall enough.*", "*I'm not tall enough.*"], "I'm not tall enough."),
      tl("a2ad-e6-q6", "Ehtiyotkorlik bilan haydang!", ["Drive carefully!", "Drive carefully.", "Please drive carefully!", "Please drive carefully."], ADV, ["*Drive carefully!*", "*Drive carefully!*"], "Drive carefully!"),
      tl("a2ad-e6-q7", "U har kuni astoydil mashq qiladi.", ["He trains hard every day.", "She trains hard every day.", "He practises hard every day.", "She practises hard every day.", "He practices hard every day.", "She practices hard every day."], IRR, ["*He trains hard every day.*", "*He trains hard every day.*"], "He trains hard every day."),
      tl("a2ad-e6-q8", "Suzish uchun juda sovuq.", ["It's too cold to swim.", "It is too cold to swim.", "It's too cold for swimming.", "It is too cold for swimming."], TOO, ["*It's too cold to swim.*", "*It's too cold to swim.*"], "It's too cold to swim."),
    ]),
  ],
};
