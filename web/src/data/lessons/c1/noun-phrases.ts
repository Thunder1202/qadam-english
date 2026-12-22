import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* C1 · Unit 12 · Complex noun phrases: noun + noun (city transport system), compound adjectives (a three-million-person city), post-modifiers (prepositional phrases, reduced relatives, to-infinitives). */

const NN: Pair = ["Noun + noun: the first noun works like an adjective and stays singular: *a **bus** lane*, *a **ten-year** plan*.", "Ot + ot: birinchi ot sifat kabi ishlaydi va birlikda qoladi: *a bus lane*."];
const COMP: Pair = ["Compound adjective with a number: hyphens and no -s: *a **five-minute** walk*, *a **three-million**-person city*.", "Raqamli qoʻshma sifat: chiziqcha bilan, -s siz: *a five-minute walk*."];
const POST: Pair = ["After the noun: a preposition phrase (*a city **with** good transport*), a participle (*buses **carrying** 300 people*), or *to* + verb (*the decision **to** build*).", "Otdan keyin: predlogli birikma, sifatdosh yoki *to* + feʼl."];
const ORDER: Pair = ["Order: opinion – size – age – noun modifier – noun: *a **beautiful new** public **transport** system*.", "Tartib: fikr – oʻlcham – yosh – aniqlovchi ot – ot."];
const PREP: Pair = ["Common noun + preposition: *a rise **in**, the cause **of**, access **to**, demand **for**, a solution **to***.", "Ot + predlog: *a rise in, the cause of, access to, demand for, a solution to*."];

export const lesson: Lesson = {
  id: "c1-noun-phrases",
  n: 12,
  title: ["Complex noun phrases", "Murakkab ot birikmalari"],
  summary: [
    "Pack more information into fewer words: *Curitiba, **a three-million-person city in southern Brazil**, built **a cheap bus system carrying 300 people per bus**.*",
    "Kamroq soʻzda koʻproq maʼlumot bering: *a three-million-person city in southern Brazil · a cheap bus system carrying 300 people per bus*.",
  ],
  glossary: { "public transport": "jamoat transporti", sustainability: "barqarorlik", "urban planning": "shaharsozlik", congestion: "tirbandlik", infrastructure: "infratuzilma" },
  sections: [
    sec("what",
      p("Academic and journalistic English uses **long noun phrases** instead of many short sentences. Information comes **before** the noun (adjectives, other nouns) and **after** it (prepositions, participles, *to* + verb).",
        "Akademik va jurnalistik ingliz tili koʻp qisqa gaplar oʻrniga **uzun ot birikmalaridan** foydalanadi. Maʼlumot otdan **oldin** (sifatlar, boshqa otlar) va **keyin** (predloglar, sifatdoshlar, *to* + feʼl) keladi."),
      ex("Curitiba has buses. The buses are cheap. They carry 300 people. → Curitiba has **cheap buses carrying 300 people**.", "Kuritibada arzon, 300 kishi tashiydigan avtobuslar bor.", ["Three sentences → one noun phrase.", "Uchta gap → bitta ot birikmasi."])),
    sec("built",
      formula(["Building a noun phrase", "Ot birikmasini tuzish"], [
        { form: "+", formula: "determiner + adjective(s) + noun modifier + noun", example: "**a fast public transport** system", uz: "tezkor jamoat transporti tizimi" },
        { form: "+", formula: "number-noun (singular, hyphen) + noun", example: "**a twenty-minute** journey", uz: "yigirma daqiqalik yoʻl" },
        { form: "+", formula: "noun + preposition phrase", example: "a city **with clean air**", uz: "havosi toza shahar" },
        { form: "+", formula: "noun + -ing / -ed participle", example: "people **living** in cities · houses **built** in 1950", uz: "shaharlarda yashovchi odamlar · 1950-yilda qurilgan uylar" },
        { form: "+", formula: "noun + to + verb", example: "the decision **to close** the road", uz: "yoʻlni yopish qarori" }])),
    sec("forms",
      table(["Short sentences → noun phrase", "Qisqa gaplar → ot birikmasi"], ["Long version", "Noun phrase"], [
        ["a plan which lasts ten years", "a ten-year plan"],
        ["a lane for buses", "a bus lane"],
        ["people who live in megacities", "people living in megacities"],
        ["parks which were built by volunteers", "parks built by volunteers"],
        ["the fact that traffic is increasing", "the increase in traffic"]])),
    sec("more",
      p("Many nouns take a fixed preposition: *a rise **in** prices, the cause **of** pollution, access **to** clean water, demand **for** housing, a solution **to** the problem*.",
        "Koʻp otlar maʼlum predlog bilan keladi: *a rise in, the cause of, access to, demand for, a solution to*."),
      tip("Don't stack more than three or four nouns: *the city bus ticket price rise* is hard to read. Use *of*: *the rise in the price of bus tickets*.", "Uch-toʻrtdan ortiq otni ketma-ket qoʻymang; *of* dan foydalaning.")),
    sec("exceptions",
      warn("In compound adjectives the noun stays singular: *a ten-**year**-old boy*, not *a ten-years-old boy*.", "Qoʻshma sifatda ot birlikda: *a ten-year-old boy*."),
      p("But after *be*, use the normal plural: *The boy is ten **years** old. The walk takes five **minutes**.*", "*be* dan keyin oddiy koʻplik: *The boy is ten years old.*")),
    sec("use",
      table(["Cities", "Shaharlar"], ["Idea", "Noun phrase"], [
        ["the city", "Curitiba, a city of almost two million people in southern Brazil"],
        ["the transport", "a bus rapid transit system copied by 83 cities"],
        ["the problem", "the rapid growth in car use"],
        ["the solution", "a three-year programme to improve public spaces"]])),
    sec("signals",
      words(["public transport", "jamoat transporti"], ["a rise in", "… ning oʻsishi"], ["access to", "… ga kirish imkoni"], ["urban planning", "shaharsozlik"], ["congestion", "tirbandlik"], ["a solution to", "… ning yechimi"])),
    sec("uzbek",
      diff(["Uzbek puts everything before the noun: *300 kishi tashiydigan arzon avtobuslar*.", "English often puts it after: *cheap buses **carrying 300 people***.", "Uzbek *besh daqiqalik yoʻl* = *a five-minute walk* (no -s)."],
        ["Oʻzbekcha hammasini otdan oldin qoʻyadi: *300 kishi tashiydigan arzon avtobuslar*.", "Inglizcha koʻpincha keyin: *cheap buses carrying 300 people*.", "*besh daqiqalik yoʻl* = *a five-minute walk* (-s siz)."])),
    sec("mistakes",
      mistake("It's a five-minutes walk from here.", "It's a five-**minute** walk from here.", COMP),
      mistake("We need more buses lanes.", "We need more **bus** lanes.", NN),
      mistake("There has been a rise of prices.", "There has been a rise **in** prices.", PREP)),
    sec("summary",
      rule("Before the noun: adjectives + noun modifier (singular). Number compounds: a ten-year plan. After the noun: with…, -ing / -ed, to + verb. Fixed prepositions: rise in, cause of, access to.",
        "Otdan oldin: sifatlar + aniqlovchi ot (birlik). Raqamli: a ten-year plan. Otdan keyin: with…, -ing / -ed, to + feʼl. Doimiy predloglar: rise in, cause of, access to.")),
  ],
  exercises: [
    exercise("c1np-e1", 1, ["Complete the noun phrase", "Ot birikmasini toʻldiring"], ["Write the missing word.", "Tushib qolgan soʻzni yozing."], [
      t("c1np-e1-q1", "It's a ten-___ walk to the station. (minute)", ["minute"], COMP, ["No *-s*: *ten-**minute***.", "-s siz: *ten-minute*."], "Bekatgacha oʻn daqiqalik yoʻl."),
      t("c1np-e1-q2", "The city built new ___ lanes for buses. (bus)", ["bus"], NN, ["Noun modifier → singular **bus**.", "Aniqlovchi ot → birlik **bus**."], "Shahar avtobuslar uchun yangi yoʻlaklar qurdi."),
      t("c1np-e1-q3", "There has been a sharp rise ___ house prices.", ["in"], PREP, ["*a rise **in***.", "*a rise in*."], "Uy narxlari keskin oshdi."),
      t("c1np-e1-q4", "Millions of people still have no access ___ clean water.", ["to"], PREP, ["*access **to***.", "*access to*."], "Millionlab odamlar hali ham toza suvdan foydalana olmaydi."),
      t("c1np-e1-q5", "Buses ___ 300 people are cheaper than metros. (carry)", ["carrying"], POST, ["*Buses **carrying** 300 people*.", "*Buses carrying 300 people*."], "300 kishi tashiydigan avtobuslar metrodan arzonroq."),
      t("c1np-e1-q6", "The decision ___ close the road angered drivers.", ["to"], POST, ["*the decision **to** close*.", "*the decision to close*."], "Yoʻlni yopish qarori haydovchilarning gʻashini keltirdi."),
      t("c1np-e1-q7", "Houses ___ in the 1950s need repairs. (build)", ["built"], POST, ["Passive → **built**.", "Majhul → **built**."], "1950-yillarda qurilgan uylar taʼmirtalab."),
      t("c1np-e1-q8", "Curitiba is a city ___ excellent public transport.", ["with"], POST, ["*a city **with***.", "*a city with*."], "Kuritiba – jamoat transporti aʼlo darajadagi shahar."),
    ]),
    exercise("c1np-e2", 2, ["Choose the best answer", "Eng yaxshi javobni tanlang"], ["Pick the best answer.", "Eng toʻgʻri javobni tanlang."], [
      c("c1np-e2-q1", "The council announced a ___ plan to reduce traffic.", ["five-year", "five-years", "five years"], COMP, ["**five-year**.", "**five-year**."], "Kengash tirbandlikni kamaytirish boʻyicha besh yillik reja eʼlon qildi."),
      c("c1np-e2-q2", "What is the main cause ___ air pollution in cities?", ["of", "for", "in"], PREP, ["*the cause **of***.", "*the cause of*."], "Shaharlarda havo ifloslanishining asosiy sababi nima?"),
      c("c1np-e2-q3", "There is huge demand ___ cheap housing.", ["for", "of", "to"], PREP, ["*demand **for***.", "*demand for*."], "Arzon uy-joyga talab juda katta."),
      c("c1np-e2-q4", "People ___ in megacities often spend hours in traffic.", ["living", "lived", "live"], POST, ["Active → **living**.", "Faol → **living**."], "Megapolislarda yashovchi odamlar koʻpincha soatlab tirbandlikda qoladi."),
      c("c1np-e2-q5", "Is there a solution ___ the problem of congestion?", ["to", "of", "for it"], PREP, ["*a solution **to***.", "*a solution to*."], "Tirbandlik muammosining yechimi bormi?"),
      c("c1np-e2-q6", "They live in a ___ house near the river.", ["lovely old wooden", "wooden old lovely", "old lovely wooden"], ORDER, ["Opinion – age – material.", "Fikr – yosh – material."], "Ular daryo yaqinidagi chiroyli eski yogʻoch uyda yashaydi."),
      c("c1np-e2-q7", "Her son is ten ___ old.", ["years", "year", "-year"], COMP, ["After *be* → plural **years**.", "*be* dan keyin → koʻplik **years**."], "Uning oʻgʻli oʻn yoshda."),
      c("c1np-e2-q8", "Curitiba's bus system was copied by 83 cities ___ the world.", ["around", "of", "at"], POST, ["*cities **around** the world*.", "*cities around the world*."], "Kuritibaning avtobus tizimi dunyo boʻylab 83 shaharda takrorlandi."),
    ]),
    exercise("c1np-e3", 3, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("c1np-e3-q1", "It's a five-minutes walk from here.", 2, ["five-minute"], COMP, ["*a **five-minute** walk*.", "*a five-minute walk*."], "Bu yerdan besh daqiqalik yoʻl."),
      m("c1np-e3-q2", "We need more buses lanes in the centre.", 3, ["bus"], NN, ["*bus lanes*.", "*bus lanes*."], "Markazda koʻproq avtobus yoʻlaklari kerak."),
      m("c1np-e3-q3", "There has been a rise of prices this year.", 5, ["in"], PREP, ["*a rise **in***.", "*a rise in*."], "Bu yil narxlar oshdi."),
      m("c1np-e3-q4", "People live in the suburbs often drive to work.", 1, ["living"], POST, ["*People **living** in the suburbs*.", "*People living in the suburbs*."], "Shahar chetida yashovchi odamlar ishga koʻpincha mashinada boradi."),
      m("c1np-e3-q5", "The decision for build a new metro was popular.", 2, ["to"], POST, ["*the decision **to** build*.", "*the decision to build*."], "Yangi metro qurish qarori xalqqa yoqdi."),
      m("c1np-e3-q6", "Everyone should have access for clean water.", 4, ["to"], PREP, ["*access **to***.", "*access to*."], "Har kim toza suvdan foydalanish imkoniga ega boʻlishi kerak."),
      rw("c1np-e3-q7", "He is a twelve-years-old boy.", false, COMP, ["*a twelve-year-old boy*.", "*a twelve-year-old boy*."], "U oʻn ikki yoshli bola."),
      rw("c1np-e3-q8", "Curitiba, a city of almost two million people, is famous for its buses.", true, POST, ["Right!", "Toʻgʻri!"], "Kuritiba, qariyb ikki million aholili shahar, avtobuslari bilan mashhur."),
    ]),
    exercise("c1np-e4", 4, ["Make one noun phrase", "Bitta ot birikmasi tuzing"], ["Combine the ideas.", "Fikrlarni birlashtiring."], [
      f("c1np-e4-q1", "a plan which lasts ten years → a ___ plan", ["a ten-year plan", "ten-year"], COMP, ["*a ten-year plan*.", "*a ten-year plan*."], "oʻn yillik reja"),
      f("c1np-e4-q2", "people who work in hospitals → people ___", ["people working in hospitals", "working in hospitals"], POST, ["*people working in hospitals*.", "*people working in hospitals*."], "kasalxonalarda ishlovchi odamlar"),
      f("c1np-e4-q3", "parks which were designed by children → parks ___", ["parks designed by children", "designed by children"], POST, ["*parks designed by children*.", "*parks designed by children*."], "bolalar loyihalashtirgan bogʻlar"),
      f("c1np-e4-q4", "Prices are going up. (the rise …)", ["the rise in prices"], PREP, ["*the rise in prices*.", "*the rise in prices*."], "narxlarning oshishi"),
      o("c1np-e4-q5", ["a", "cheap", "bus system", "carrying", "300 people"], ["a cheap bus system carrying 300 people"], POST, ["*a cheap bus system carrying 300 people*.", "*a cheap bus system carrying 300 people*."], "300 kishi tashiydigan arzon avtobus tizimi"),
      o("c1np-e4-q6", ["a", "beautiful", "new", "public", "library"], ["a beautiful new public library"], ORDER, ["Opinion – age – type – noun.", "Fikr – yosh – tur – ot."], "chiroyli yangi jamoat kutubxonasi"),
    ]),
    exercise("c1np-e5", 5, ["Say it in English", "Inglizcha ayting"], ["Write the phrase or sentence in English.", "Birikma yoki gapni inglizcha yozing."], [
      tl("c1np-e5-q1", "besh daqiqalik yoʻl", ["a five-minute walk", "five-minute walk", "a five-minute journey", "a five-minute drive"], COMP, ["*a five-minute walk*.", "*a five-minute walk*."], "a five-minute walk"),
      tl("c1np-e5-q2", "uy narxlarining oshishi", ["the rise in house prices", "a rise in house prices", "the increase in house prices", "an increase in house prices"], PREP, ["*the rise in house prices*.", "*the rise in house prices*."], "the rise in house prices"),
      tl("c1np-e5-q3", "shaharlarda yashovchi odamlar", ["people living in cities"], POST, ["*people living in cities*.", "*people living in cities*."], "people living in cities"),
      tl("c1np-e5-q4", "havosi toza shahar", ["a city with clean air"], POST, ["*a city with clean air*.", "*a city with clean air*."], "a city with clean air"),
      tl("c1np-e5-q5", "yangi metro qurish qarori", ["the decision to build a new metro", "a decision to build a new metro", "the decision to build a new subway"], POST, ["*the decision to build a new metro*.", "*the decision to build a new metro*."], "the decision to build a new metro"),
      tl("c1np-e5-q6", "U oʻn ikki yoshli bola.", ["He is a twelve-year-old boy.", "He's a twelve-year-old boy."], COMP, ["*He is a twelve-year-old boy.*", "*He is a twelve-year-old boy.*"], "He is a twelve-year-old boy."),
      tl("c1np-e5-q7", "Tirbandlik muammosining yechimi bormi?", ["Is there a solution to the problem of congestion?", "Is there a solution to the problem of traffic?", "Is there a solution to the congestion problem?", "Is there a solution to the traffic problem?"], PREP, ["*Is there a solution to the problem of congestion?*", "*Is there a solution to the problem of congestion?*"], "Is there a solution to the problem of congestion?"),
      tl("c1np-e5-q8", "avtobus yoʻlaklari", ["bus lanes"], NN, ["*bus lanes*.", "*bus lanes*."], "bus lanes"),
      tl("c1np-e5-q9", "1950-yillarda qurilgan uylar", ["houses built in the 1950s", "homes built in the 1950s", "buildings built in the 1950s"], POST, ["*houses built in the 1950s*.", "*houses built in the 1950s*."], "houses built in the 1950s"),
      tl("c1np-e5-q10", "Arzon uy-joyga talab juda katta.", ["There is huge demand for cheap housing.", "There is a huge demand for cheap housing.", "There's huge demand for cheap housing.", "Demand for cheap housing is huge."], PREP, ["*There is huge demand for cheap housing.*", "*There is huge demand for cheap housing.*"], "There is huge demand for cheap housing."),
    ]),
  ],
};
