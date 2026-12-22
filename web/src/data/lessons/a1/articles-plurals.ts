import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, tl, exercise } from "./build";

/* A1 · Unit 3 · a / an, plurals, this / that / these / those. Builds on units 1–2. */

const AN: Pair = ["Say the next word aloud. Does it start with a vowel sound (a, e, i, o, u)?", "Keyingi soʻzni ovoz chiqarib ayting. U unli tovush (a, e, i, o, u) bilan boshlanadimi?"];
const an = (w: string): Pair => [`*${w}* starts with a vowel sound → **an**.`, `*${w}* unli tovush bilan boshlanadi → **an**.`];
const a = (w: string): Pair => [`*${w}* starts with a consonant sound → **a**.`, `*${w}* undosh tovush bilan boshlanadi → **a**.`];
const PL: Pair = ["More than one → add an ending. Look at the last letters.", "Bittadan koʻp → qoʻshimcha qoʻshing. Oxirgi harflarga qarang."];
const NEAR: Pair = ["Near or far? One or more than one?", "Yaqinmi yoki uzoqmi? Bittami yoki koʻpmi?"];

export const lesson: Lesson = {
  id: "a1-articles-plurals",
  n: 3,
  title: ["a / an, plurals, this / that / these / those", "a / an, koʻplik, this / that / these / those"],
  summary: [
    "How to name one thing (*a pen*, *an apple*), many things (*two pens*), and point at things near and far.",
    "Bitta narsani (*a pen*, *an apple*), koʻp narsani (*two pens*) atash va yaqin hamda uzoqdagi narsalarni koʻrsatishni oʻrganasiz.",
  ],
  glossary: { vowel: "unli tovush", consonant: "undosh tovush", plural: "koʻplik", singular: "birlik", near: "yaqin", far: "uzoq" },
  sections: [
    sec("what",
      p("Uzbek says *kitob* for one book. English says **a book**: before one thing we put **a** or **an**. It means *bitta*.",
        "Oʻzbekcha bitta kitob uchun *kitob* deymiz. Inglizcha **a book** deyiladi: bitta narsadan oldin **a** yoki **an** qoʻyiladi. Maʼnosi *bitta*."),
      ex("I've got **a** pen and **an** apple.", "Menda bitta ruchka va bitta olma bor.", ["*a* before *pen*, *an* before *apple*.", "*pen* dan oldin *a*, *apple* dan oldin *an*."])),
    sec("built",
      table(["a or an?", "a yoki an?"], ["Next sound · keyingi tovush", "Word · soʻz", "Example · misol"], [
        ["consonant · undosh", "**a**", "a bag, a cat, a phone"], ["vowel · unli (a, e, i, o, u)", "**an**", "an egg, an orange, an ice cream"]]),
      tip("Listen, don't look: *an hour* (the *h* is silent), *a university* (it sounds like *yu*).", "Qarang emas, eshiting: *an hour* (*h* oʻqilmaydi), *a university* (*yu* deb oʻqiladi).")),
    sec("forms",
      table(["Plurals: more than one", "Koʻplik: bittadan koʻp"], ["Rule · qoida", "One · bitta", "More · koʻp"], [
        ["most words: + s", "a book", "two books"], ["-s, -sh, -ch, -x: + es", "a box, a watch", "boxes, watches"], ["consonant + y: y → ies", "a city", "cities"], ["vowel + y: + s", "a boy", "boys"]]),
      warn("No *a* before a plural: *books*, not *a books*.", "Koʻplikdan oldin *a* qoʻyilmaydi: *books*, *a books* emas.")),
    sec("more",
      table(["this / that / these / those", "this / that / these / those"], ["", "near · yaqin", "far · uzoq"], [["one · bitta", "**this** pen", "**that** car"], ["more · koʻp", "**these** pens", "**those** cars"]]),
      formula(["Pointing", "Koʻrsatish"], [{ form: "+", formula: "This is + a / an + thing · These are + things", example: "**These are** my books.", uz: "Bular mening kitoblarim." }])),
    sec("exceptions",
      table(["Special plurals", "Maxsus koʻplik"], ["One · bitta", "More · koʻp"], [["man", "men"], ["woman", "women"], ["child", "children"], ["person", "people"], ["foot", "feet"], ["tooth", "teeth"]]),
      p("Learn these six by heart – they don't take *-s*.", "Bu oltitasini yod oling – ular *-s* olmaydi.")),
    sec("use",
      p("Use *a / an* when you name a thing for the first time or say what something is: *It's a map.*", "*a / an* ni narsani birinchi marta aytganda yoki biror narsa nima ekanini aytganda ishlating: *It's a map.*"),
      ex("What's this? – It's **an** umbrella.", "Bu nima? – Bu soyabon.", ["Saying what it is → *an*.", "Nima ekanini aytish → *an*."])),
    sec("signals",
      words(["two, three, many", "ikki, uch, koʻp"], ["this", "bu (yaqin, bitta)"], ["that", "u (uzoq, bitta)"], ["these", "bular (yaqin)"], ["those", "ular (uzoq)"])),
    sec("uzbek",
      diff(["Uzbek: *ikkita kitob* – no plural ending after a number.", "English: *two book**s*** – always the plural after two, three, many.", "Uzbek has no *a / an*. English needs it before one thing."],
        ["Oʻzbekcha: *ikkita kitob* – sondan keyin koʻplik qoʻshimchasi yoʻq.", "Inglizcha: *two book**s*** – ikki, uch, many dan keyin har doim koʻplik.", "Oʻzbek tilida *a / an* yoʻq. Ingliz tilida bitta narsadan oldin kerak."])),
    sec("mistakes",
      mistake("I've got two brother.", "I've got two **brothers**.", ["After a number: plural.", "Sondan keyin: koʻplik."]),
      mistake("It's a apple.", "It's **an** apple.", ["Vowel sound → *an*.", "Unli tovush → *an*."]),
      mistake("This are my pens.", "**These** are my pens.", ["More than one → *these*.", "Koʻp → *these*."])),
    sec("summary",
      rule("a + consonant sound, an + vowel sound. Plural: + s / es / ies. this · that (one) · these · those (more).",
        "a + undosh tovush, an + unli tovush. Koʻplik: + s / es / ies. this · that (bitta) · these · those (koʻp).")),
  ],
  exercises: [
    exercise("a1ap-e1", 1, ["a or an", "a yoki an"], ["Write a or an.", "a yoki an ni yozing."], [
      t("a1ap-e1-q1", "It's ___ bag.", ["a"], AN, a("bag"), "Bu sumka."),
      t("a1ap-e1-q2", "I've got ___ apple.", ["an"], AN, an("apple"), "Menda olma bor."),
      t("a1ap-e1-q3", "She's ___ teacher.", ["a"], AN, a("teacher"), "U oʻqituvchi."),
      t("a1ap-e1-q4", "This is ___ egg.", ["an"], AN, an("egg"), "Bu tuxum."),
      t("a1ap-e1-q5", "He's got ___ orange.", ["an"], AN, an("orange"), "Uning apelsini bor."),
      t("a1ap-e1-q6", "We've got ___ dog.", ["a"], AN, a("dog"), "Bizning itimiz bor."),
      t("a1ap-e1-q7", "I want ___ ice cream.", ["an"], AN, an("ice cream"), "Men muzqaymoq xohlayman."),
      t("a1ap-e1-q8", "My dad is ___ doctor.", ["a"], AN, a("doctor"), "Dadam shifokor."),
    ]),
    exercise("a1ap-e2", 2, ["Plurals", "Koʻplik"], ["Write the plural.", "Koʻplik shaklini yozing."], [
      t("a1ap-e2-q1", "two ___ (pen)", ["pens"], PL, ["Most words: + **s** → *pens*.", "Koʻp soʻzlar: + **s** → *pens*."], "ikkita ruchka"),
      t("a1ap-e2-q2", "three ___ (box)", ["boxes"], PL, ["*-x* → + **es** → *boxes*.", "*-x* → + **es** → *boxes*."], "uchta quti"),
      t("a1ap-e2-q3", "two ___ (city)", ["cities"], PL, ["Consonant + *y* → **ies** → *cities*.", "Undosh + *y* → **ies** → *cities*."], "ikkita shahar"),
      t("a1ap-e2-q4", "five ___ (boy)", ["boys"], PL, ["Vowel + *y* → just **s** → *boys*.", "Unli + *y* → faqat **s** → *boys*."], "beshta oʻgʻil bola"),
      t("a1ap-e2-q5", "two ___ (watch)", ["watches"], PL, ["*-ch* → + **es** → *watches*.", "*-ch* → + **es** → *watches*."], "ikkita soat"),
      t("a1ap-e2-q6", "three ___ (child)", ["children"], ["This is a special word.", "Bu maxsus soʻz."], ["*child* → **children**.", "*child* → **children**."], "uchta bola"),
      t("a1ap-e2-q7", "four ___ (person)", ["people"], ["This is a special word.", "Bu maxsus soʻz."], ["*person* → **people**.", "*person* → **people**."], "toʻrtta odam"),
      t("a1ap-e2-q8", "two ___ (woman)", ["women"], ["This is a special word.", "Bu maxsus soʻz."], ["*woman* → **women**.", "*woman* → **women**."], "ikkita ayol"),
    ]),
    exercise("a1ap-e3", 3, ["this, that, these, those", "this, that, these, those"], ["Pick the right word.", "Toʻgʻri soʻzni tanlang."], [
      c("a1ap-e3-q1", "(near, one) ___ is my pen.", ["This", "These", "Those"], NEAR, ["Near + one → **this**.", "Yaqin + bitta → **this**."], "Bu mening ruchkam."),
      c("a1ap-e3-q2", "(far, one) ___ is my school.", ["That", "This", "Those"], NEAR, ["Far + one → **that**.", "Uzoq + bitta → **that**."], "Ana u mening maktabim."),
      c("a1ap-e3-q3", "(near, more) ___ are my books.", ["These", "This", "That"], NEAR, ["Near + more → **these**.", "Yaqin + koʻp → **these**."], "Bular mening kitoblarim."),
      c("a1ap-e3-q4", "(far, more) ___ are my friends.", ["Those", "That", "These"], NEAR, ["Far + more → **those**.", "Uzoq + koʻp → **those**."], "Ana ular mening doʻstlarim."),
      c("a1ap-e3-q5", "___ shoes are new.", ["These", "This", "That"], ["*shoes* is one or more?", "*shoes* bittami yoki koʻpmi?"], ["*shoes* = more → **these**.", "*shoes* = koʻp → **these**."], "Bu poyabzallar yangi."),
    ]),
    exercise("a1ap-e4", 4, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a1ap-e4-q1", "I've got three sister.", 3, ["sisters"], ["After *three*…", "*three* dan keyin…"], ["After a number: plural → *sisters*.", "Sondan keyin koʻplik → *sisters*."], "Mening uchta opam bor."),
      m("a1ap-e4-q2", "It's a orange.", 1, ["an"], AN, an("orange"), "Bu apelsin."),
      m("a1ap-e4-q3", "This are my keys.", 0, ["These"], NEAR, ["*keys* = more → *These*.", "*keys* = koʻp → *These*."], "Bular mening kalitlarim."),
      m("a1ap-e4-q4", "There are two mans.", 3, ["men"], ["This is a special word.", "Bu maxsus soʻz."], ["*man* → *men*.", "*man* → *men*."], "Ikkita erkak bor."),
      rw("a1ap-e4-q5", "She's got an umbrella.", true, AN, ["*umbrella* starts with a vowel sound → *an*. Right!", "*umbrella* unli tovush bilan boshlanadi → *an*. Toʻgʻri!"], "Uning soyaboni bor."),
      rw("a1ap-e4-q6", "Those is my bag.", false, NEAR, ["One bag → *That is my bag.*", "Bitta sumka → *That is my bag.*"], "Ana u mening sumkam."),
    ]),
    exercise("a1ap-e5", 5, ["Make a sentence", "Gap tuzing"], ["Put the words in order.", "Soʻzlarni tartib bilan qoʻying."], [
      o("a1ap-e5-q1", ["is", "This", "a map"], ["This is a map."], ["Start with the pointing word.", "Koʻrsatuvchi soʻzdan boshlang."], ["*This is a map.*", "*This is a map.*"], "Bu xarita."),
      o("a1ap-e5-q2", ["my keys", "are", "These"], ["These are my keys."], ["Start with the pointing word.", "Koʻrsatuvchi soʻzdan boshlang."], ["*These are my keys.*", "*These are my keys.*"], "Bular mening kalitlarim."),
      o("a1ap-e5-q3", ["that", "What", "is", "?"], ["What is that?"], ["The question word comes first.", "Soʻroq soʻzi birinchi keladi."], ["*What is that?*", "*What is that?*"], "Ana u nima?"),
    ]),
    exercise("a1ap-e6", 6, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a1ap-e6-q1", "Bu olma.", ["This is an apple.", "It is an apple.", "It's an apple."], AN, ["*This is an apple.*", "*This is an apple.*"], "This is an apple."),
      tl("a1ap-e6-q2", "Mening ikkita mushugim bor.", ["I have got two cats.", "I've got two cats.", "I have two cats."], PL, ["*I've got two cats.*", "*I've got two cats.*"], "I've got two cats."),
      tl("a1ap-e6-q3", "Ana ular mening kitoblarim.", ["Those are my books."], NEAR, ["Far + more → *Those are my books.*", "Uzoq + koʻp → *Those are my books.*"], "Those are my books."),
    ]),
  ],
};
