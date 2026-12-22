import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "./build";

/* A1 · Unit 9 · can / can't for ability and asking. Builds on units 5–8. */

const CAN: Pair = ["*can* + the verb as it is: no *to*, no *-s*.", "*can* + feʼl oʻzgarmasdan: *to* yoʻq, *-s* yoʻq."];
const NEG: Pair = ["Negative: *can't* (= cannot).", "Inkor: *can't* (= cannot)."];
const Q: Pair = ["A question starts with *Can*.", "Soʻroq gap *Can* bilan boshlanadi."];

export const lesson: Lesson = {
  id: "a1-can",
  n: 9,
  title: ["can / can't", "can / can't (qila olmoq)"],
  summary: [
    "How to say what you can and can't do – swim, cook, speak English – and how to ask: *Can you ride a bike?*",
    "Nimani qila olishingiz va qila olmasligingizni – suzish, ovqat pishirish, inglizcha gapirish – aytish va soʻrashni oʻrganasiz: *Can you ride a bike?*",
  ],
  glossary: { ability: "qobiliyat", skill: "mahorat", "ask for": "soʻramoq" },
  sections: [
    sec("what",
      p("Uzbek adds *-a ol-*: *suza olaman*. English puts **can** before the verb: *I **can** swim.*",
        "Oʻzbekcha *-a ol-* qoʻshiladi: *suza olaman*. Inglizcha feʼldan oldin **can** qoʻyiladi: *I **can** swim.*"),
      ex("I **can** speak English.", "Men inglizcha gapira olaman.", ["*can* + *speak*.", "*can* + *speak*."]),
      ex("My grandma **can't** use a computer.", "Buvim kompyuterdan foydalana olmaydi.", ["*can't* = *-a olmaydi*.", "*can't* = *-a olmaydi*."])),
    sec("built",
      formula(["The formula", "Formula"], [
        { form: "+", formula: "Subject + can + verb", example: "She **can** cook plov.", uz: "U palov pishira oladi." },
        { form: "-", formula: "Subject + can't + verb", example: "We **can't** drive.", uz: "Biz mashina hayday olmaymiz." },
        { form: "?", formula: "Can + subject + verb?", example: "**Can** you swim?", uz: "Suza olasizmi?" }]),
      tip("*can* is the same for everyone: *I can, he can, they can*. No *-s*, no *do / does*!", "*can* hamma uchun bir xil: *I can, he can, they can*. *-s* yoʻq, *do / does* yoʻq!")),
    sec("forms",
      table(["Short answers", "Qisqa javoblar"], ["Question", "Yes", "No"], [["Can you swim?", "Yes, I can.", "No, I can't."], ["Can he play chess?", "Yes, he can.", "No, he can't."]]),
      p("Say *can* softly (/kən/) and *can't* strongly (/kɑːnt/). That is how people hear the difference.", "*can* ni yumshoq (/kən/), *can't* ni kuchli (/kɑːnt/) ayting. Farq shunday eshitiladi.")),
    sec("more",
      p("Use **Can I…?** to ask for something, and **Can you…?** to ask someone to help.", "Biror narsa soʻrash uchun **Can I…?**, kimdandir yordam soʻrash uchun **Can you…?** ishlating."),
      ex("**Can I** open the window?", "Derazani ochsam boʻladimi?", ["Asking to do something.", "Biror ishga ruxsat soʻrash."]),
      ex("**Can you** help me, please?", "Menga yordam bera olasizmi?", ["Asking for help.", "Yordam soʻrash."])),
    sec("exceptions",
      warn("No *to* after *can*: *I can swim*, not *I can to swim*.", "*can* dan keyin *to* yoʻq: *I can swim*, *I can to swim* emas."),
      p("*cannot* is one word. *can't* is the short form.", "*cannot* – bitta soʻz. *can't* – qisqa shakli.")),
    sec("use",
      table(["Things you can do", "Qila oladigan ishlar"], ["English", "Uzbek"], [["swim", "suzmoq"], ["ride a bike", "velosiped haydamoq"], ["cook", "ovqat pishirmoq"], ["draw", "rasm chizmoq"], ["sing", "qoʻshiq aytmoq"], ["play the piano", "pianino chalmoq"]])),
    sec("signals",
      words(["well", "yaxshi"], ["a little", "biroz"], ["easy", "oson"], ["hard", "qiyin"], ["fast", "tez"], ["very well", "juda yaxshi"])),
    sec("uzbek",
      diff(["Uzbek: *suza olaman, suza olasan, suza oladi* – the ending changes.", "English: *I can swim, you can swim, he can swim* – one form.", "Uzbek *Suza olasanmi?* → English *Can you swim?* (*Can* first)."],
        ["Oʻzbekcha: *suza olaman, suza olasan, suza oladi* – qoʻshimcha oʻzgaradi.", "Inglizcha: *I can swim, you can swim, he can swim* – bitta shakl.", "Oʻzbekcha *Suza olasanmi?* → inglizcha *Can you swim?* (*Can* birinchi)."])),
    sec("mistakes",
      mistake("I can to swim.", "I can **swim**.", ["No *to*.", "*to* yoʻq."]),
      mistake("She cans dance.", "She **can** dance.", ["No *-s* on *can*.", "*can* ga *-s* qoʻshilmaydi."]),
      mistake("Do you can cook?", "**Can you** cook?", ["No *do*: *Can* starts the question.", "*do* yoʻq: soʻroq *Can* bilan boshlanadi."])),
    sec("summary",
      rule("Subject + can / can't + verb (no to, no -s). Can + subject + verb? Yes, I can. / No, I can't.",
        "Ega + can / can't + feʼl (to yoʻq, -s yoʻq). Can + ega + feʼl? Yes, I can. / No, I can't.")),
  ],
  exercises: [
    exercise("a1cn-e1", 1, ["can or can't", "can yoki can't"], ["Write can or can't.", "can yoki can't ni yozing."], [
      t("a1cn-e1-q1", "Fish ___ swim. ✓", ["can"], ["✓ = yes.", "✓ = ha."], ["✓ → **can**.", "✓ → **can**."], "Baliqlar suza oladi."),
      t("a1cn-e1-q2", "Cats ___ fly. ✗", ["can't", "cannot"], ["✗ = no.", "✗ = yoʻq."], ["✗ → **can't**.", "✗ → **can't**."], "Mushuklar ucha olmaydi."),
      t("a1cn-e1-q3", "My baby brother ___ walk. ✗", ["can't", "cannot"], ["✗ = no.", "✗ = yoʻq."], ["✗ → **can't**.", "✗ → **can't**."], "Ukam yura olmaydi."),
      t("a1cn-e1-q4", "My mum ___ cook very well. ✓", ["can"], ["✓ = yes.", "✓ = ha."], ["✓ → **can**.", "✓ → **can**."], "Onam juda yaxshi ovqat pishira oladi."),
      t("a1cn-e1-q5", "I ___ play the piano. ✗", ["can't", "cannot"], ["✗ = no.", "✗ = yoʻq."], ["✗ → **can't**.", "✗ → **can't**."], "Men pianino chala olmayman."),
      t("a1cn-e1-q6", "Birds ___ fly. ✓", ["can"], ["✓ = yes.", "✓ = ha."], ["✓ → **can**.", "✓ → **can**."], "Qushlar ucha oladi."),
    ]),
    exercise("a1cn-e2", 2, ["The right form", "Toʻgʻri shakl"], ["Pick the right words.", "Toʻgʻri soʻzlarni tanlang."], [
      c("a1cn-e2-q1", "She ___ dance very well.", ["can", "cans", "can to"], CAN, ["*can* + verb, no *-s*.", "*can* + feʼl, *-s* yoʻq."], "U juda yaxshi raqsga tusha oladi."),
      c("a1cn-e2-q2", "I can ___ a bike.", ["ride", "to ride", "rides"], CAN, ["*can* + **ride**.", "*can* + **ride**."], "Men velosiped hayday olaman."),
      c("a1cn-e2-q3", "___ swim?", ["Can you", "Do you can", "You can"], Q, ["**Can you** swim?", "**Can you** swim?"], "Suza olasizmi?"),
      c("a1cn-e2-q4", "He ___ speak Russian.", ["can't", "doesn't can", "not can"], NEG, ["**can't** + verb.", "**can't** + feʼl."], "U ruscha gapira olmaydi."),
      c("a1cn-e2-q5", "Can your sister draw? – Yes, ___.", ["she can", "she does", "she cans"], ["Answer with the word from the question.", "Savoldagi soʻz bilan javob bering."], ["*Yes, she can.*", "*Yes, she can.*"], "Singlingiz rasm chiza oladimi? – Ha."),
      c("a1cn-e2-q6", "Can they play chess? – No, ___.", ["they can't", "they don't", "they not"], ["Answer with the word from the question.", "Savoldagi soʻz bilan javob bering."], ["*No, they can't.*", "*No, they can't.*"], "Ular shaxmat oʻynay oladimi? – Yoʻq."),
    ]),
    exercise("a1cn-e3", 3, ["Negative and questions", "Inkor va soʻroq"], ["Write the sentence.", "Gapni yozing."], [
      f("a1cn-e3-q1", "I can sing. (−)", ["I can't sing.", "I cannot sing."], NEG, ["*I can't sing.*", "*I can't sing.*"], "Men qoʻshiq ayta olmayman."),
      f("a1cn-e3-q2", "My dad can drive. (−)", ["My dad can't drive.", "My dad cannot drive."], NEG, ["*My dad can't drive.*", "*My dad can't drive.*"], "Dadam mashina hayday olmaydi."),
      f("a1cn-e3-q3", "You can swim. (?)", ["Can you swim?"], Q, ["*Can you swim?*", "*Can you swim?*"], "Suza olasizmi?"),
      f("a1cn-e3-q4", "Aziz can play the guitar. (?)", ["Can Aziz play the guitar?"], Q, ["*Can Aziz play the guitar?*", "*Can Aziz play the guitar?*"], "Aziz gitara chala oladimi?"),
      f("a1cn-e3-q5", "They can dance. (?)", ["Can they dance?"], Q, ["*Can they dance?*", "*Can they dance?*"], "Ular raqsga tusha oladimi?"),
      f("a1cn-e3-q6", "We can see the mountains. (−)", ["We can't see the mountains.", "We cannot see the mountains."], NEG, ["*We can't see the mountains.*", "*We can't see the mountains.*"], "Biz togʻlarni koʻra olmaymiz."),
    ]),
    exercise("a1cn-e4", 4, ["Asking: Can I…? Can you…?", "Soʻrash: Can I…? Can you…?"], ["Put the words in order.", "Soʻzlarni tartib bilan qoʻying."], [
      o("a1cn-e4-q1", ["open", "Can I", "the window", "?"], ["Can I open the window?"], Q, ["*Can I* + verb …?", "*Can I* + feʼl …?"], "Derazani ochsam boʻladimi?"),
      o("a1cn-e4-q2", ["help", "Can you", "me", "please", "?"], ["Can you help me please?", "Can you help me, please?"], Q, ["*Can you help me, please?*", "*Can you help me, please?*"], "Menga yordam bera olasizmi, iltimos?"),
      o("a1cn-e4-q3", ["your pen", "Can I", "use", "?"], ["Can I use your pen?"], Q, ["*Can I use your pen?*", "*Can I use your pen?*"], "Ruchkangizdan foydalansam boʻladimi?"),
      o("a1cn-e4-q4", ["the door", "Can you", "close", "please", "?"], ["Can you close the door please?", "Can you close the door, please?"], Q, ["*Can you close the door, please?*", "*Can you close the door, please?*"], "Eshikni yopib qoʻya olasizmi, iltimos?"),
    ]),
    exercise("a1cn-e5", 5, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a1cn-e5-q1", "My brother cans swim.", 2, ["can"], CAN, ["No *-s* on *can*.", "*can* ga *-s* qoʻshilmaydi."], "Akam suza oladi."),
      m("a1cn-e5-q2", "She can speaks English.", 2, ["speak"], CAN, ["*can* + *speak* (no *-s*).", "*can* + *speak* (*-s* siz)."], "U inglizcha gapira oladi."),
      rw("a1cn-e5-q3", "We can to cook plov.", false, CAN, ["No *to*: *We can cook plov.*", "*to* yoʻq: *We can cook plov.*"], "Biz palov pishira olamiz."),
      rw("a1cn-e5-q4", "Do you can ride a horse?", false, Q, ["No *do*: *Can you ride a horse?*", "*do* yoʻq: *Can you ride a horse?*"], "Ot mina olasizmi?"),
      rw("a1cn-e5-q5", "My grandpa can't use a phone.", true, NEG, ["*can't* + verb. Right!", "*can't* + feʼl. Toʻgʻri!"], "Bobom telefondan foydalana olmaydi."),
    ]),
    exercise("a1cn-e6", 6, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a1cn-e6-q1", "Men suza olaman.", ["I can swim."], CAN, ["*I can swim.*", "*I can swim.*"], "I can swim."),
      tl("a1cn-e6-q2", "U (qiz) ovqat pishira olmaydi.", ["She can't cook.", "She cannot cook."], NEG, ["*She can't cook.*", "*She can't cook.*"], "She can't cook."),
      tl("a1cn-e6-q3", "Velosiped hayday olasizmi?", ["Can you ride a bike?", "Can you ride a bicycle?"], Q, ["*Can you ride a bike?*", "*Can you ride a bike?*"], "Can you ride a bike?"),
    ]),
  ],
};
