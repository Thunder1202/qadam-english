import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* A2 · Unit 16 · Basic phrasal verbs (try on, look for, pick up, put on, take off, turn on / off, give back, find out) and polite requests: Can I / Could I / Could you …? */

const PV: Pair = ["A phrasal verb = verb + small word (on, off, up, for…). Together they have one meaning.", "Frazali feʼl = feʼl + kichik soʻz (on, off, up, for…). Birgalikda bitta maʼno beradi."];
const IT: Pair = ["With *it / them*: verb + it + small word: *try it on*, not *try on it*.", "*it / them* bilan: feʼl + it + kichik soʻz: *try it on*, *try on it* emas."];
const LOOK: Pair = ["*look for* (= qidirmoq) never splits: *look for it*.", "*look for* (= qidirmoq) ajralmaydi: *look for it*."];
const COULD: Pair = ["*Could I …?* / *Could you …?* + verb – more polite than *Can*.", "*Could I …?* / *Could you …?* + feʼl – *Can* dan xushmuomalaroq."];
const ANS: Pair = ["Answers: *Sure. / Of course. / Yes, here you are. / Sorry, …*", "Javoblar: *Sure. / Of course. / Yes, here you are. / Sorry, …*"];

export const lesson: Lesson = {
  id: "a2-phrasal-requests",
  n: 16,
  title: ["Phrasal verbs; Could I…?", "Frazali feʼllar; Could I…?"],
  summary: [
    "Useful two-word verbs for shopping and everyday life, and how to ask politely: *Could I try it on? I'm looking for a jacket. Could you send it back?*",
    "Xarid va kundalik hayot uchun foydali ikki soʻzli feʼllar va xushmuomala iltimos: *Could I try it on? I'm looking for a jacket. Could you send it back?*",
  ],
  glossary: { "phrasal verb": "frazali feʼl", request: "iltimos", polite: "xushmuomala" },
  sections: [
    sec("what",
      p("A **phrasal verb** is a verb + a small word like *on, off, up, back, for*. The two words make **one meaning**, often different from the verb alone: *look* = qaramoq, but *look **for*** = qidirmoq.",
        "**Frazali feʼl** – feʼl + *on, off, up, back, for* kabi kichik soʻz. Ikki soʻz **bitta maʼno** beradi, koʻpincha feʼlning oʻzidan farqli: *look* = qaramoq, lekin *look **for*** = qidirmoq."),
      ex("I'm **looking for** a blue jacket. Can I **try** it **on**?", "Koʻk kurtka qidiryapman. Kiyib koʻrsam boʻladimi?", ["*look for* = qidirmoq; *try on* = kiyib koʻrmoq.", "*look for* = qidirmoq; *try on* = kiyib koʻrmoq."])),
    sec("built",
      table(["Phrasal verbs for every day", "Har kungi frazali feʼllar"], ["Phrasal verb", "Meaning", "Example"], [["try on", "kiyib koʻrmoq", "Try on these shoes."], ["put on / take off", "kiymoq / yechmoq", "Put on your coat. Take off your shoes."], ["turn on / turn off", "yoqmoq / oʻchirmoq", "Turn off the light."], ["look for", "qidirmoq", "I'm looking for my keys."], ["pick up", "olmoq, koʻtarmoq; olib ketmoq", "Pick up your bag. Dad picks me up at 5."], ["give back / send back", "qaytarib bermoq / joʻnatmoq", "Give back my pen! I sent the shoes back."], ["find out", "bilib olmoq", "Find out the price online."]])),
    sec("forms",
      formula(["Polite requests", "Xushmuomala iltimoslar"], [
        { form: "?", formula: "Can I + verb …?", example: "**Can I** pay by card?", uz: "Karta bilan toʻlasam boʻladimi?" },
        { form: "?", formula: "Could I + verb …? (more polite)", example: "**Could I** try this on, please?", uz: "Buni kiyib koʻrsam boʻladimi?" },
        { form: "?", formula: "Could you + verb …?", example: "**Could you** help me, please?", uz: "Menga yordam bera olasizmi?" },
        { form: "+", formula: "Answers", example: "**Sure.** / **Of course.** / **Sorry, I can't.**", uz: "Albatta. / Albatta. / Kechirasiz, qila olmayman." }])),
    sec("more",
      p("With a noun, the small word can go before or after it: *Turn **off** the TV* = *Turn the TV **off***. With *it / them*, it must go in the middle: *Turn **it** off*.", "Ot bilan kichik soʻz undan oldin ham, keyin ham kelishi mumkin: *Turn **off** the TV* = *Turn the TV **off***. *it / them* bilan oʻrtada boʻlishi shart: *Turn **it** off*."),
      tip("*look for*, *look after* don't split: *I'm looking **for** it.*", "*look for*, *look after* ajralmaydi: *I'm looking **for** it.*")),
    sec("exceptions",
      warn("After *Could I / Could you* use the plain verb: *Could you **help** me?*, not *Could you to help* or *Could you helping*.", "*Could I / Could you* dan keyin oddiy feʼl: *Could you **help** me?*, *Could you to help* emas."),
      p("*Could* here is not the past! *Could you open the window?* is a polite request now.", "*Could* bu yerda oʻtgan zamon emas! *Could you open the window?* – hozirgi xushmuomala iltimos.")),
    sec("use",
      table(["Shopping online and in a shop", "Onlayn va doʻkonda xarid"], ["You", "The shop / website"], [["Could I try this on?", "Sure, the changing room is there."], ["Do you have it in a bigger size?", "Sorry, we only have small and medium."], ["Could I send it back?", "Yes, you have 14 days to return it."], ["Can I pay by card?", "Of course."]])),
    sec("signals",
      words(["size", "oʻlcham"], ["order", "buyurtma qilmoq"], ["deliver / delivery", "yetkazib bermoq / yetkazish"], ["parcel", "posilka"], ["return", "qaytarmoq"], ["Of course. / Sure.", "Albatta."])),
    sec("uzbek",
      diff(["Uzbek uses one verb: *qidirmoq, kiyib koʻrmoq, oʻchirmoq*.", "English often uses two words: *look for, try on, turn off*.", "Uzbek *…sam boʻladimi?* → English *Can I / Could I …?*"],
        ["Oʻzbekcha bitta feʼl ishlatadi: *qidirmoq, kiyib koʻrmoq, oʻchirmoq*.", "Inglizcha koʻpincha ikki soʻz: *look for, try on, turn off*.", "Oʻzbekcha *…sam boʻladimi?* → inglizcha *Can I / Could I …?*"])),
    sec("mistakes",
      mistake("Can I try on it?", "Can I **try it on**?", IT),
      mistake("I'm looking my phone.", "I'm looking **for** my phone.", LOOK),
      mistake("Could you to open the door?", "Could you **open** the door?", COULD)),
    sec("summary",
      rule("Phrasal verbs: try on, put on, take off, turn on / off, look for, pick up, give back, find out. it / them in the middle: try it on. Polite: Could I / Could you + verb?",
        "Frazali feʼllar: try on, put on, take off, turn on / off, look for, pick up, give back, find out. it / them oʻrtada: try it on. Xushmuomala: Could I / Could you + feʼl?")),
  ],
  exercises: [
    exercise("a2pr-e1", 1, ["The small word", "Kichik soʻz"], ["Write the missing word.", "Tushib qolgan soʻzni yozing."], [
      t("a2pr-e1-q1", "Can I try ___ these jeans?", ["on"], PV, ["*try **on***.", "*try **on***."], "Bu jinsini kiyib koʻrsam boʻladimi?"),
      t("a2pr-e1-q2", "I'm looking ___ my keys. Have you seen them?", ["for"], LOOK, ["*look **for***.", "*look **for***."], "Kalitlarimni qidiryapman. Koʻrdingmi?"),
      t("a2pr-e1-q3", "Please turn ___ your phones in the cinema.", ["off"], PV, ["*turn **off***.", "*turn **off***."], "Iltimos, kinoteatrda telefonlaringizni oʻchiring."),
      t("a2pr-e1-q4", "Take ___ your shoes before you come in.", ["off"], PV, ["*take **off***.", "*take **off***."], "Kirishdan oldin oyoq kiyimingizni yeching."),
      t("a2pr-e1-q5", "It's cold. Put ___ your hat.", ["on"], PV, ["*put **on***.", "*put **on***."], "Sovuq. Shapkangni kiy."),
      t("a2pr-e1-q6", "Can you give me ___ my book tomorrow?", ["back"], PV, ["*give **back***.", "*give **back***."], "Ertaga kitobimni qaytarib bera olasanmi?"),
      t("a2pr-e1-q7", "My dad picks me ___ from school at four.", ["up"], PV, ["*pick **up***.", "*pick **up***."], "Dadam meni soat toʻrtda maktabdan olib ketadi."),
      t("a2pr-e1-q8", "Let's find ___ the price on the website.", ["out"], PV, ["*find **out***.", "*find **out***."], "Narxini saytdan bilib olaylik."),
    ]),
    exercise("a2pr-e2", 2, ["Word order with it", "it bilan soʻz tartibi"], ["Pick the right sentence.", "Toʻgʻri gapni tanlang."], [
      c("a2pr-e2-q1", "I like this dress. Can I ___ ?", ["try it on", "try on it", "it try on"], IT, ["**try it on**.", "**try it on**."], "Bu koʻylak yoqdi. Kiyib koʻrsam boʻladimi?"),
      c("a2pr-e2-q2", "The TV is very loud. Please ___ .", ["turn it off", "turn off it", "off turn it"], IT, ["**turn it off**.", "**turn it off**."], "Televizor juda baland. Iltimos, oʻchir."),
      c("a2pr-e2-q3", "Where is my pen? I'm ___ .", ["looking for it", "looking it for", "looking it"], LOOK, ["*look for* doesn't split → **looking for it**.", "*look for* ajralmaydi → **looking for it**."], "Ruchkam qayerda? Uni qidiryapman."),
      c("a2pr-e2-q4", "These shoes are too small. I'm going to ___ .", ["send them back", "send back them", "back send them"], IT, ["**send them back**.", "**send them back**."], "Bu oyoq kiyim juda kichik. Uni qaytarib joʻnataman."),
      c("a2pr-e2-q5", "Your coat is on the floor. ___ !", ["Pick it up", "Pick up it", "Up pick it"], IT, ["**Pick it up**.", "**Pick it up**."], "Paltong yerda yotibdi. Ol uni!"),
    ]),
    exercise("a2pr-e3", 3, ["Polite requests", "Xushmuomala iltimoslar"], ["Pick the right answer.", "Toʻgʻri javobni tanlang."], [
      c("a2pr-e3-q1", "___ I pay by card, please?", ["Could", "Do", "Am"], COULD, ["**Could** I…?", "**Could** I…?"], "Karta bilan toʻlasam boʻladimi?"),
      c("a2pr-e3-q2", "Could you ___ me, please?", ["help", "to help", "helping"], COULD, ["*Could you* + **help**.", "*Could you* + **help**."], "Menga yordam bera olasizmi?"),
      c("a2pr-e3-q3", "Could I have a bigger size? – ___ . Here you are.", ["Sure", "No, I could", "Yes, you could not"], ANS, ["**Sure.**", "**Sure.**"], "Kattaroq oʻlchami bormi? – Albatta. Mana."),
      c("a2pr-e3-q4", "Could you open the window? – ___ , it's broken.", ["Sorry", "Of course", "Here you are"], ANS, ["Saying no politely → **Sorry**.", "Xushmuomala rad → **Sorry**."], "Derazani ochib yubora olasizmi? – Kechirasiz, u buzilgan."),
      c("a2pr-e3-q5", "Can I borrow your pen? – Yes, ___ .", ["here you are", "I can borrow", "you could"], ANS, ["Giving something → **here you are**.", "Biror narsa berish → **here you are**."], "Ruchkangni olib tursam boʻladimi? – Ha, mana."),
      c("a2pr-e3-q6", "___ you send me the order number?", ["Could", "Do", "Are"], COULD, ["**Could** you…?", "**Could** you…?"], "Buyurtma raqamini yubora olasizmi?"),
    ]),
    exercise("a2pr-e4", 4, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a2pr-e4-q1", "Could you turning on the light?", 2, ["turn"], COULD, ["*Could you* + *turn*.", "*Could you* + *turn*."], "Chiroqni yoqib yubora olasizmi?"),
      m("a2pr-e4-q2", "I'm looking at my glasses. I can't find them.", 2, ["for"], LOOK, ["*look for* = qidirmoq.", "*look for* = qidirmoq."], "Koʻzoynagimni qidiryapman. Topa olmayapman."),
      m("a2pr-e4-q3", "Put off your coat, it's cold!", 1, ["on"], PV, ["*put on* = kiymoq.", "*put on* = kiymoq."], "Paltongni kiy, sovuq!"),
      rw("a2pr-e4-q4", "Could I try it on, please?", true, IT, ["Right!", "Toʻgʻri!"], "Kiyib koʻrsam boʻladimi?"),
      rw("a2pr-e4-q5", "Turn off it, please.", false, IT, ["*Turn it off, please.*", "*Turn it off, please.*"], "Iltimos, uni oʻchir."),
    ]),
    exercise("a2pr-e5", 5, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a2pr-e5-q1", "Buni kiyib koʻrsam boʻladimi?", ["Could I try this on?", "Can I try this on?", "Could I try it on?", "Can I try it on?", "Could I try this on, please?", "Can I try this on, please?"], IT, ["*Could I try this on?*", "*Could I try this on?*"], "Could I try this on?"),
      tl("a2pr-e5-q2", "Men kalitlarimni qidiryapman.", ["I'm looking for my keys.", "I am looking for my keys."], LOOK, ["*I'm looking for my keys.*", "*I'm looking for my keys.*"], "I'm looking for my keys."),
      tl("a2pr-e5-q3", "Iltimos, chiroqni oʻchiring.", ["Please turn off the light.", "Turn off the light, please.", "Please turn the light off.", "Turn the light off, please.", "Please switch off the light."], PV, ["*Please turn off the light.*", "*Please turn off the light.*"], "Please turn off the light."),
      tl("a2pr-e5-q4", "Menga yordam bera olasizmi?", ["Could you help me?", "Could you help me, please?", "Can you help me?", "Can you help me, please?"], COULD, ["*Could you help me?*", "*Could you help me?*"], "Could you help me?"),
      tl("a2pr-e5-q5", "Karta bilan toʻlasam boʻladimi?", ["Can I pay by card?", "Could I pay by card?", "Can I pay by card, please?", "Could I pay by card, please?", "Can I pay with a card?", "Could I pay with a card?"], COULD, ["*Can I pay by card?*", "*Can I pay by card?*"], "Can I pay by card?"),
      tl("a2pr-e5-q6", "Oyoq kiyimingizni yeching.", ["Take off your shoes.", "Take your shoes off.", "Please take off your shoes.", "Please take your shoes off."], PV, ["*Take off your shoes.*", "*Take off your shoes.*"], "Take off your shoes."),
      tl("a2pr-e5-q7", "Kitobimni qaytarib ber!", ["Give back my book!", "Give me back my book!", "Give my book back!", "Give me my book back!", "Give back my book.", "Give my book back."], PV, ["*Give me back my book!*", "*Give me back my book!*"], "Give me back my book!"),
      tl("a2pr-e5-q8", "Uni qaytarib joʻnataman.", ["I'll send it back.", "I will send it back.", "I'm going to send it back.", "I am going to send it back."], IT, ["*I'll send it back.*", "*I'll send it back.*"], "I'll send it back."),
      tl("a2pr-e5-q9", "Narxini bilib olaylik.", ["Let's find out the price.", "Let's find the price out."], PV, ["*Let's find out the price.*", "*Let's find out the price.*"], "Let's find out the price."),
      tl("a2pr-e5-q10", "Dadam meni soat beshda olib ketadi.", ["My dad picks me up at five.", "My dad is picking me up at five.", "My dad will pick me up at five.", "My dad picks me up at 5.", "Dad picks me up at five."], PV, ["*My dad picks me up at five.*", "*My dad picks me up at five.*"], "My dad picks me up at five."),
      tl("a2pr-e5-q11", "Kattaroq oʻlchami bormi?", ["Do you have a bigger size?", "Have you got a bigger size?", "Do you have it in a bigger size?", "Have you got it in a bigger size?", "Is there a bigger size?"], ["*Do you have a bigger size?*", "*Do you have a bigger size?*"], ["*Do you have a bigger size?*", "*Do you have a bigger size?*"], "Do you have a bigger size?"),
    ]),
  ],
};
