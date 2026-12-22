import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* C1 · Unit 14 · Fronting and emphasis: fronted objects/adjectives, place inversion (Here comes…, On the table lay…), so/such … that, do/does/did for emphasis, adjective + as/though + subject. */

const FRONT: Pair = ["Move a word to the front to stress it: ***Spiders** I can handle; **heights** I can't.*", "Taʼkidlash uchun soʻzni oldinga chiqaring: *Spiders I can handle.*"];
const PLACE: Pair = ["Place / movement word first + verb + subject: ***Into the room walked** a stranger. **Here comes** the bus.*", "Joy / harakat soʻzi oldinda + feʼl + ega: *Into the room walked a stranger.*"];
const SOSUCH: Pair = ["*So* + adjective (+ *be* + subject) + *that*: ***So** dangerous **was** the flight **that** …* · *such* + (a) + adjective + noun.", "*So* + sifat + *that*; *such* + (a) + sifat + ot."];
const DO: Pair = ["*do / does / did* + base verb for emphasis: *I **did** practise – every day!*", "Taʼkid uchun *do / does / did* + oddiy feʼl: *I did practise!*"];
const THOUGH: Pair = ["Adjective / adverb + *as / though* + subject + verb = although: ***Scary as** it was, he kept working.*", "Sifat + *as / though* + ega + feʼl = garchi: *Scary as it was, …*"];

export const lesson: Lesson = {
  id: "c1-fronting",
  n: 14,
  title: ["Fronting and emphasis", "Oldinga chiqarish va taʼkid"],
  summary: [
    "Change the word order to stress what matters: ***Dangerous as** it was, he stayed calm. **So** great **was** the risk **that** NASA did the maths. I **did** feel afraid – but I kept going.*",
    "Muhim narsani taʼkidlash uchun soʻz tartibini oʻzgartiring: *Dangerous as it was, … · So great was the risk that … · I did feel afraid.*",
  ],
  glossary: { risk: "xavf, tavakkal", fear: "qoʻrquv", danger: "xavf", spacewalk: "ochiq koinotga chiqish", odds: "ehtimollik" },
  sections: [
    sec("what",
      p("English normally starts with the subject. To create **emphasis or contrast**, writers and speakers move other parts to the front, add *do / did*, or use *so … that*. These structures are common in stories, speeches and persuasive writing.",
        "Inglizcha gap odatda egadan boshlanadi. **Taʼkid yoki qarama-qarshilik** uchun boshqa qismlar oldinga chiqariladi, *do / did* qoʻshiladi yoki *so … that* ishlatiladi."),
      ex("**Blind in one eye** he may have been, but he finished the spacewalk.", "Bir koʻzi koʻrmay qolgan boʻlsa ham, u ochiq koinotdagi ishni tugatdi.", ["The adjective phrase comes first for drama.", "Taʼsirchanlik uchun sifat birikmasi oldinda."])),
    sec("built",
      formula(["Patterns", "Qoliplar"], [
        { form: "+", formula: "object / adjective + subject + verb", example: "**Spiders** I can live with. **Heights** I hate.", uz: "Oʻrgimchaklarga chidayman. Balandlikni yomon koʻraman." },
        { form: "+", formula: "place / movement + verb + subject", example: "**On the hill stood** an old castle.", uz: "Tepalikda qadimiy qalʼa turardi." },
        { form: "+", formula: "So + adjective + be + subject + that …", example: "**So** strong **was** the wind **that** the flight was cancelled.", uz: "Shamol shunchalik kuchli ediki, reys bekor qilindi." },
        { form: "+", formula: "subject + do / does / did + base verb", example: "I **do** understand the risks.", uz: "Men xavflarni haqiqatan tushunaman." },
        { form: "+", formula: "adjective + as / though + subject + verb, …", example: "**Tired as** we were, we kept climbing.", uz: "Charchagan boʻlsak ham, chiqishda davom etdik." }])),
    sec("forms",
      table(["Normal → emphatic", "Oddiy → taʼkidli"], ["Normal", "Emphatic"], [
        ["A stranger walked into the room.", "Into the room walked a stranger."],
        ["The risk was so great that they stopped.", "So great was the risk that they stopped."],
        ["I practised.", "I did practise."],
        ["Although it was scary, he kept working.", "Scary as it was, he kept working."],
        ["The bus is coming!", "Here comes the bus!"]])),
    sec("more",
      p("*such … that* works with nouns: *It was **such a** risky mission **that** few people volunteered.* With pronouns, place inversion doesn't happen: *Here **it comes**!*, not *Here comes it*.",
        "*such … that* otlar bilan: *It was such a risky mission that …* Olmosh bilan inversiya boʻlmaydi: *Here it comes!*"),
      tip("Stress *do / did* in speech: *I DID tell you!* It often corrects what someone else thinks.", "Nutqda *do / did* urgʻu bilan aytiladi: *I DID tell you!*")),
    sec("exceptions",
      warn("After *did* for emphasis, use the base verb: *I did **feel***, not *I did felt*.", "Taʼkidli *did* dan keyin oddiy feʼl: *I did feel*."),
      warn("*Though* fronting needs no article: *Hard **though** it was*, not *Hard though was it*.", "*Hard though it was* – tartib: sifat + though + ega + feʼl.")),
    sec("use",
      table(["Fear and danger", "Qoʻrquv va xavf"], ["Idea", "Sentence"], [
        ["contrast", "Spiders most of us fear; the real danger lies elsewhere."],
        ["drama", "Out of the airlock floated the astronaut."],
        ["result", "So high were the odds of disaster that NASA calculated them carefully."],
        ["concession", "Frightening as the blindness was, he stayed calm."]])),
    sec("signals",
      words(["So … that", "shunchalik … ki"], ["such a … that", "shunday … ki"], ["… as it was", "… boʻlsa ham"], ["Here comes …", "mana … kelyapti"], ["I did …", "haqiqatan …"], ["odds", "ehtimollik"])),
    sec("uzbek",
      diff(["Uzbek word order is freer: *Oʻrgimchakdan qoʻrqmayman.* puts the object first naturally.", "English fronting is a special, stronger choice.", "Uzbek *shunchalik … ki* = English *so … that*."],
        ["Oʻzbek tilida soʻz tartibi erkinroq.", "Ingliz tilida oldinga chiqarish – maxsus, kuchli tanlov.", "*shunchalik … ki* = *so … that*."])),
    sec("mistakes",
      mistake("I did felt afraid, but I kept going.", "I did **feel** afraid, but I kept going.", DO),
      mistake("So dangerous the flight was that few people volunteered.", "So dangerous **was the flight** that few people volunteered.", SOSUCH),
      mistake("Here comes it!", "Here **it comes**!", PLACE)),
    sec("summary",
      rule("Front objects or adjectives for contrast. Place word + verb + noun subject. So + adj + be + subject + that. do / did + base verb. Adj + as / though + subject + verb.",
        "Qarama-qarshilik uchun toʻldiruvchi yoki sifatni oldinga chiqaring. Joy + feʼl + ega. So + sifat + be + ega + that. do / did + oddiy feʼl. Sifat + as / though + ega + feʼl.")),
  ],
  exercises: [
    exercise("c1fr-e1", 1, ["Complete the sentence", "Gapni toʻldiring"], ["Write the missing word.", "Tushib qolgan soʻzni yozing."], [
      t("c1fr-e1-q1", "___ strong was the wind that the flight was cancelled.", ["So"], SOSUCH, ["**So** + adjective.", "**So** + sifat."], "Shamol shunchalik kuchli ediki, reys bekor qilindi."),
      t("c1fr-e1-q2", "It was ___ a risky mission that few people volunteered.", ["such"], SOSUCH, ["*such a* + noun.", "*such a* + ot."], "Bu shunday xavfli vazifa ediki, oz odam koʻngilli boʻldi."),
      t("c1fr-e1-q3", "I ___ practise – every single day! (past, emphasis)", ["did"], DO, ["**did** practise.", "**did** practise."], "Men haqiqatan mashq qildim – har kuni!"),
      t("c1fr-e1-q4", "Tired ___ we were, we kept climbing.", ["as", "though"], THOUGH, ["*Tired **as** we were*.", "*Tired as we were*."], "Charchagan boʻlsak ham, chiqishda davom etdik."),
      t("c1fr-e1-q5", "Here ___ the bus! Run!", ["comes"], PLACE, ["*Here **comes** the bus*.", "*Here comes the bus*."], "Mana avtobus kelyapti! Yugur!"),
      t("c1fr-e1-q6", "She ___ look worried, didn't she? (past, emphasis)", ["did"], DO, ["*She **did** look*.", "*She did look*."], "U haqiqatan xavotirda koʻrinardi, toʻgʻrimi?"),
      t("c1fr-e1-q7", "Into the room ___ a stranger. (walk, past)", ["walked"], PLACE, ["*Into the room **walked** a stranger*.", "*Into the room walked a stranger*."], "Xonaga notanish odam kirib keldi."),
      t("c1fr-e1-q8", "So high ___ the odds of disaster that NASA did the maths. (be, past)", ["were"], SOSUCH, ["*So high **were** the odds*.", "*So high were the odds*."], "Halokat ehtimoli shunchalik yuqori ediki, NASA hisob-kitob qildi."),
    ]),
    exercise("c1fr-e2", 2, ["Choose the best answer", "Eng yaxshi javobni tanlang"], ["Pick the best answer.", "Eng toʻgʻri javobni tanlang."], [
      c("c1fr-e2-q1", "So dangerous ___ that few people volunteered.", ["was the flight", "the flight was", "the flight"], SOSUCH, ["Invert: **was the flight**.", "Inversiya: **was the flight**."], "Parvoz shunchalik xavfli ediki, oz odam koʻngilli boʻldi."),
      c("c1fr-e2-q2", "Here ___ ! Get ready.", ["it comes", "comes it", "come it"], PLACE, ["Pronoun → **it comes**.", "Olmosh → **it comes**."], "Mana keldi! Tayyorlan."),
      c("c1fr-e2-q3", "I ___ tell you about the meeting – you just forgot!", ["did", "do did", "was"], DO, ["**did** tell.", "**did** tell."], "Senga majlis haqida haqiqatan aytgan edim – sen unutding!"),
      c("c1fr-e2-q4", "___ as it was, the spacewalk continued.", ["Frightening", "Although frightening", "So frightening"], THOUGH, ["*Adj + as + subject + verb*.", "*Sifat + as + ega + feʼl*."], "Qoʻrqinchli boʻlsa ham, ochiq koinotdagi ish davom etdi."),
      c("c1fr-e2-q5", "On the hill ___ an old castle.", ["stood", "it stood", "was standing it"], PLACE, ["*On the hill **stood** …*", "*On the hill stood …*"], "Tepalikda qadimiy qalʼa turardi."),
      c("c1fr-e2-q6", "It was ___ that we stayed inside all day.", ["such a cold day", "so cold day", "such cold a day"], SOSUCH, ["*such a* + adjective + noun.", "*such a* + sifat + ot."], "Kun shunchalik sovuq ediki, kun boʻyi uyda qoldik."),
      c("c1fr-e2-q7", "He ___ want to win, but he was too tired.", ["did", "does", "was"], DO, ["Past emphasis → **did**.", "Oʻtgan taʼkid → **did**."], "U haqiqatan yutishni xohlardi, lekin juda charchagan edi."),
      c("c1fr-e2-q8", "Spiders ___ ; heights I can't.", ["I can handle", "can I handle", "handle I can"], FRONT, ["Fronted object + subject + verb.", "Oldingi toʻldiruvchi + ega + feʼl."], "Oʻrgimchaklarga chidayman; balandlikka chiday olmayman."),
    ]),
    exercise("c1fr-e3", 3, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("c1fr-e3-q1", "I did felt afraid, but I kept going.", 2, ["feel"], DO, ["*did **feel***.", "*did feel*."], "Men haqiqatan qoʻrqdim, lekin davom etdim."),
      m("c1fr-e3-q2", "So strong were the wind that the flight was cancelled.", 2, ["was"], SOSUCH, ["Singular → *was*.", "Birlik → *was*."], "Shamol shunchalik kuchli ediki, reys bekor qilindi."),
      m("c1fr-e3-q3", "It was so a risky mission that few volunteered.", 2, ["such"], SOSUCH, ["*such a* + noun.", "*such a* + ot."], "Bu shunday xavfli vazifa ediki, oz odam koʻngilli boʻldi."),
      m("c1fr-e3-q4", "She did looked happy yesterday.", 2, ["look"], DO, ["*did **look***.", "*did look*."], "Kecha u haqiqatan baxtli koʻrinardi."),
      m("c1fr-e3-q5", "Into the room walk a stranger last night.", 3, ["walked"], PLACE, ["Past → *walked*.", "Oʻtgan → *walked*."], "Kecha kechqurun xonaga notanish odam kirib keldi."),
      m("c1fr-e3-q6", "Tired as we was, we kept climbing.", 3, ["were"], THOUGH, ["*we **were***.", "*we were*."], "Charchagan boʻlsak ham, chiqishda davom etdik."),
      rw("c1fr-e3-q7", "Here comes it!", false, PLACE, ["*Here it comes!*", "*Here it comes!*"], "Mana keldi!"),
      rw("c1fr-e3-q8", "Frightening as the blindness was, he stayed calm.", true, THOUGH, ["Right!", "Toʻgʻri!"], "Koʻrlik qoʻrqinchli boʻlsa ham, u xotirjam qoldi."),
    ]),
    exercise("c1fr-e4", 4, ["Make it emphatic", "Taʼkidli qiling"], ["Rewrite starting with the word given.", "Berilgan soʻz bilan boshlab qayta yozing."], [
      f("c1fr-e4-q1", "The wind was so strong that the flight was cancelled. (So …)", ["So strong was the wind that the flight was cancelled."], SOSUCH, ["*So strong was the wind that the flight was cancelled.*", "*So strong was the wind that the flight was cancelled.*"], "Shamol shunchalik kuchli ediki, reys bekor qilindi."),
      f("c1fr-e4-q2", "Although it was scary, he kept working. (Scary …)", ["Scary as it was, he kept working.", "Scary though it was, he kept working."], THOUGH, ["*Scary as it was, he kept working.*", "*Scary as it was, he kept working.*"], "Qoʻrqinchli boʻlsa ham, u ishlashda davom etdi."),
      f("c1fr-e4-q3", "A stranger walked into the room. (Into …)", ["Into the room walked a stranger."], PLACE, ["*Into the room walked a stranger.*", "*Into the room walked a stranger.*"], "Xonaga notanish odam kirib keldi."),
      f("c1fr-e4-q4", "I practised – really! (did)", ["I did practise.", "I did practise – really!", "I did practice."], DO, ["*I did practise.*", "*I did practise.*"], "Men haqiqatan mashq qildim."),
      o("c1fr-e4-q5", ["Such", "was", "the danger", "that", "nobody", "slept"], ["Such was the danger that nobody slept."], SOSUCH, ["*Such was the danger that nobody slept.*", "*Such was the danger that nobody slept.*"], "Xavf shunchalik katta ediki, hech kim uxlamadi."),
      o("c1fr-e4-q6", ["Out of", "the airlock", "floated", "the astronaut"], ["Out of the airlock floated the astronaut."], PLACE, ["*Out of the airlock floated the astronaut.*", "*Out of the airlock floated the astronaut.*"], "Shlyuzdan kosmonavt suzib chiqdi."),
    ]),
    exercise("c1fr-e5", 5, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English with emphasis.", "Gapni taʼkid bilan inglizcha yozing."], [
      tl("c1fr-e5-q1", "Shamol shunchalik kuchli ediki, reys bekor qilindi. (So …)", ["So strong was the wind that the flight was cancelled.", "So strong was the wind that the flight was canceled."], SOSUCH, ["*So strong was the wind that the flight was cancelled.*", "*So strong was the wind that the flight was cancelled.*"], "So strong was the wind that the flight was cancelled."),
      tl("c1fr-e5-q2", "Charchagan boʻlsak ham, davom etdik. (… as …)", ["Tired as we were, we kept going.", "Tired as we were, we continued.", "Tired though we were, we kept going.", "Tired as we were, we carried on."], THOUGH, ["*Tired as we were, we kept going.*", "*Tired as we were, we kept going.*"], "Tired as we were, we kept going."),
      tl("c1fr-e5-q3", "Mana avtobus kelyapti!", ["Here comes the bus!"], PLACE, ["*Here comes the bus!*", "*Here comes the bus!*"], "Here comes the bus!"),
      tl("c1fr-e5-q4", "Men senga haqiqatan aytgan edim! (did)", ["I did tell you!"], DO, ["*I did tell you!*", "*I did tell you!*"], "I did tell you!"),
      tl("c1fr-e5-q5", "Bu shunday qiyin imtihon ediki, koʻpchilik yiqildi. (such)", ["It was such a difficult exam that most people failed.", "It was such a hard exam that most people failed.", "It was such a difficult exam that many people failed.", "It was such a hard exam that many people failed."], SOSUCH, ["*It was such a difficult exam that most people failed.*", "*It was such a difficult exam that most people failed.*"], "It was such a difficult exam that most people failed."),
      tl("c1fr-e5-q6", "Tepalikda qadimiy qalʼa turardi. (On the hill …)", ["On the hill stood an old castle.", "On the hill stood an ancient castle.", "On the hill stood an old fortress."], PLACE, ["*On the hill stood an old castle.*", "*On the hill stood an old castle.*"], "On the hill stood an old castle."),
      tl("c1fr-e5-q7", "Men xavflarni haqiqatan tushunaman. (do)", ["I do understand the risks."], DO, ["*I do understand the risks.*", "*I do understand the risks.*"], "I do understand the risks."),
      tl("c1fr-e5-q8", "Qoʻrqinchli boʻlsa ham, u xotirjam qoldi. (… as …)", ["Frightening as it was, he stayed calm.", "Scary as it was, he stayed calm.", "Frightening as it was, she stayed calm.", "Scary as it was, she stayed calm."], THOUGH, ["*Frightening as it was, he stayed calm.*", "*Frightening as it was, he stayed calm.*"], "Frightening as it was, he stayed calm."),
      tl("c1fr-e5-q9", "Xonaga notanish odam kirib keldi. (Into the room …)", ["Into the room walked a stranger.", "Into the room came a stranger."], PLACE, ["*Into the room walked a stranger.*", "*Into the room walked a stranger.*"], "Into the room walked a stranger."),
      tl("c1fr-e5-q10", "U haqiqatan yutishni xohlardi. (did)", ["He did want to win.", "She did want to win."], DO, ["*He did want to win.*", "*He did want to win.*"], "He did want to win."),
    ]),
  ],
};
