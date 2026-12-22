import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "./build";

/* A1 · Unit 4 · there is / there are, in / on / under / next to / behind. Builds on units 1–3 (be, a / an, plurals). */

const ONE: Pair = ["Is the thing after the gap one thing or more than one?", "Boʻshliqdan keyingi narsa bittami yoki koʻpmi?"];
const is1 = (w: string): Pair => [`*${w}* is one thing → **there is**.`, `*${w}* – bitta narsa → **there is**.`];
const are = (w: string): Pair => [`*${w}* is more than one → **there are**.`, `*${w}* – koʻp narsa → **there are**.`];
const WHERE: Pair = ["Look at the picture in your head: where is it?", "Xayolingizda tasavvur qiling: u qayerda?"];

export const lesson: Lesson = {
  id: "a1-there-is",
  n: 4,
  title: ["there is / there are, in / on / under", "there is / there are (bor), in / on / under"],
  summary: [
    "How to say what is in a room or a house, and where things are: *There is a sofa in the living room.*",
    "Xonada yoki uyda nima borligini va narsalar qayerdaligini aytishni oʻrganasiz: *There is a sofa in the living room.*",
  ],
  glossary: { room: "xona", place: "joy", "place word": "joy soʻzi (predlog)" },
  sections: [
    sec("what",
      p("Uzbek says *Xonada divan bor*. English says ***There is** a sofa in the room.* **There is / there are** = *bor*.",
        "Oʻzbekcha *Xonada divan bor* deymiz. Inglizcha ***There is** a sofa in the room.* deyiladi. **There is / there are** = *bor*."),
      ex("**There is** a bed in my room.", "Xonamda karavot bor.", ["One bed → *there is*.", "Bitta karavot → *there is*."]),
      ex("**There are** two windows.", "Ikkita deraza bor.", ["Two windows → *there are*.", "Ikkita deraza → *there are*."])),
    sec("built",
      formula(["The formula", "Formula"], [
        { form: "+", formula: "There is + a / an + one thing + place", example: "There's a lamp on the desk.", uz: "Partada chiroq bor." },
        { form: "+", formula: "There are + things + place", example: "There are three chairs in the kitchen.", uz: "Oshxonada uchta stul bor." }]),
      tip("Short form: *there's*. There is no short form of *there are* in writing.", "Qisqa shakl: *there's*. *there are* ning yozuvda qisqa shakli yoʻq.")),
    sec("forms",
      formula(["Negative and question", "Inkor va soʻroq"], [
        { form: "-", formula: "There isn't a … · There aren't any …", example: "There isn't a TV in my room. There aren't any pictures.", uz: "Xonamda televizor yoʻq. Rasmlar yoʻq." },
        { form: "?", formula: "Is there a …? · Are there any …?", example: "Is there a garden? – Yes, there is.", uz: "Bogʻ bormi? – Ha, bor." }]),
      p("With more than one thing in negatives and questions, use **any**: *Are there any chairs?*", "Koʻp narsa haqida inkor va soʻroqda **any** ishlating: *Are there any chairs?*")),
    sec("more",
      table(["Place words", "Joy soʻzlari"], ["English", "Uzbek", "Example · misol"], [
        ["in", "ichida", "in the box"], ["on", "ustida", "on the table"], ["under", "tagida", "under the bed"], ["next to", "yonida", "next to the window"], ["behind", "orqasida", "behind the door"], ["between", "orasida", "between the bed and the desk"]]),
      warn("The place word comes **before** the thing: *on the table*. Uzbek puts it after: *stol ustida*.", "Joy soʻzi narsadan **oldin** keladi: *on the table*. Oʻzbekchada keyin: *stol ustida*.")),
    sec("exceptions",
      p("Use **there is** for a list that starts with one thing: *There is a bed and two chairs.*", "Roʻyxat bitta narsa bilan boshlansa, **there is** ishlating: *There is a bed and two chairs.*"),
      p("We say *at home*, *at school*, *in the kitchen*, *on the wall*, *upstairs*.", "*at home*, *at school*, *in the kitchen*, *on the wall*, *upstairs* deymiz.")),
    sec("use",
      p("Use *there is / are* to say something is in a place for the first time. To say where a known thing is, use *is / are*: *My bag is under the desk.*",
        "Biror joyda nima borligini birinchi marta aytganda *there is / are* ishlating. Maʼlum narsa qayerdaligini aytish uchun *is / are*: *My bag is under the desk.*")),
    sec("signals",
      words(["kitchen", "oshxona"], ["bedroom", "yotoqxona"], ["bathroom", "hammom"], ["living room", "mehmonxona"], ["upstairs", "yuqori qavatda"], ["downstairs", "pastki qavatda"])),
    sec("uzbek",
      diff(["Uzbek: *Xonada divan bor* – the place comes first, *bor* at the end.", "English: *There is a sofa in the room* – *there is* first, the place at the end.", "Uzbek *stol ustida* → English *on the table* (place word first)."],
        ["Oʻzbekcha: *Xonada divan bor* – avval joy, oxirida *bor*.", "Inglizcha: *There is a sofa in the room* – avval *there is*, oxirida joy.", "Oʻzbekcha *stol ustida* → inglizcha *on the table* (joy soʻzi oldinda)."])),
    sec("mistakes",
      mistake("In my room is a bed.", "**There is** a bed in my room.", ["Start with *there is*.", "*there is* bilan boshlang."]),
      mistake("There is two chairs.", "There **are** two chairs.", ["More than one → *are*.", "Koʻp → *are*."]),
      mistake("The book is the table on.", "The book is **on the table**.", ["Place word first.", "Joy soʻzi oldinda."])),
    sec("summary",
      rule("There is + one thing · There are + more. Isn't / aren't any. Is there…? Are there any…? Place words: in, on, under, next to, behind.",
        "There is + bitta narsa · There are + koʻp. Isn't / aren't any. Is there…? Are there any…? Joy soʻzlari: in, on, under, next to, behind.")),
  ],
  exercises: [
    exercise("a1ti-e1", 1, ["is or are", "is yoki are"], ["Write is or are.", "is yoki are ni yozing."], [
      t("a1ti-e1-q1", "There ___ a sofa in the living room.", ["is"], ONE, is1("a sofa"), "Mehmonxonada divan bor."),
      t("a1ti-e1-q2", "There ___ two beds in my bedroom.", ["are"], ONE, are("two beds"), "Yotoqxonamda ikkita karavot bor."),
      t("a1ti-e1-q3", "There ___ a big window in the kitchen.", ["is"], ONE, is1("a big window"), "Oshxonada katta deraza bor."),
      t("a1ti-e1-q4", "There ___ many books on the shelf.", ["are"], ONE, are("many books"), "Javonda koʻp kitob bor."),
      t("a1ti-e1-q5", "There ___ an apple on the table.", ["is"], ONE, is1("an apple"), "Stol ustida olma bor."),
      t("a1ti-e1-q6", "There ___ three rooms upstairs.", ["are"], ONE, are("three rooms"), "Yuqori qavatda uchta xona bor."),
      t("a1ti-e1-q7", "There ___ a cat under the chair.", ["is"], ONE, is1("a cat"), "Stul tagida mushuk bor."),
      t("a1ti-e1-q8", "There ___ some pictures on the wall.", ["are"], ONE, are("some pictures"), "Devorda bir nechta rasm bor."),
    ]),
    exercise("a1ti-e2", 2, ["Place words", "Joy soʻzlari"], ["Pick the right place word.", "Toʻgʻri joy soʻzini tanlang."], [
      c("a1ti-e2-q1", "The cat is ___ the bed. (tagida)", ["under", "on", "in"], WHERE, ["*tagida* = **under**.", "*tagida* = **under**."], "Mushuk karavot tagida."),
      c("a1ti-e2-q2", "My keys are ___ my bag. (ichida)", ["in", "on", "behind"], WHERE, ["*ichida* = **in**.", "*ichida* = **in**."], "Kalitlarim sumkamda."),
      c("a1ti-e2-q3", "The clock is ___ the wall. (ustida, devorda)", ["on", "in", "under"], WHERE, ["On a wall → **on**.", "Devorda → **on**."], "Soat devorda."),
      c("a1ti-e2-q4", "The lamp is ___ the bed. (yonida)", ["next to", "under", "in"], WHERE, ["*yonida* = **next to**.", "*yonida* = **next to**."], "Chiroq karavot yonida."),
      c("a1ti-e2-q5", "The garden is ___ the house. (orqasida)", ["behind", "on", "next"], WHERE, ["*orqasida* = **behind**.", "*orqasida* = **behind**."], "Bogʻ uyning orqasida."),
      c("a1ti-e2-q6", "My desk is ___ the bed and the window. (orasida)", ["between", "behind", "on"], WHERE, ["*orasida* = **between**.", "*orasida* = **between**."], "Partam karavot va deraza orasida."),
    ]),
    exercise("a1ti-e3", 3, ["Negative and questions", "Inkor va soʻroq"], ["Write the sentence.", "Gapni yozing."], [
      f("a1ti-e3-q1", "There is a TV in my room. (−)", ["There isn't a TV in my room.", "There is not a TV in my room."], ["*is* + *not*.", "*is* + *not*."], ["*There isn't a TV in my room.*", "*There isn't a TV in my room.*"], "Xonamda televizor yoʻq."),
      f("a1ti-e3-q2", "There are some chairs in the kitchen. (−)", ["There aren't any chairs in the kitchen.", "There are not any chairs in the kitchen."], ["*are* + *not*, and *some* becomes …?", "*are* + *not*, *some* esa nimaga aylanadi?"], ["*There aren't **any** chairs in the kitchen.*", "*There aren't **any** chairs in the kitchen.*"], "Oshxonada stullar yoʻq."),
      f("a1ti-e3-q3", "There is a garden. (?)", ["Is there a garden?"], ["In a question *is* comes first.", "Soʻroqda *is* oldinga chiqadi."], ["*Is there a garden?*", "*Is there a garden?*"], "Bogʻ bormi?"),
      f("a1ti-e3-q4", "There are some shops near here. (?)", ["Are there any shops near here?"], ["*Are* first, and *some* becomes …?", "*Are* oldinga, *some* esa nimaga aylanadi?"], ["*Are there **any** shops near here?*", "*Are there **any** shops near here?*"], "Bu yerga yaqin doʻkonlar bormi?"),
      c("a1ti-e3-q5", "Is there a bathroom upstairs? – Yes, ___.", ["there is", "it is", "there are"], ["Answer with the same words.", "Oʻsha soʻzlar bilan javob bering."], ["*Yes, there is.*", "*Yes, there is.*"], "Yuqori qavatda hammom bormi? – Ha, bor."),
      c("a1ti-e3-q6", "Are there any pens in your bag? – No, ___.", ["there aren't", "there isn't", "they not"], ["More than one…", "Koʻp…"], ["*No, there aren't.*", "*No, there aren't.*"], "Sumkangda ruchkalar bormi? – Yoʻq."),
    ]),
    exercise("a1ti-e4", 4, ["Make a sentence", "Gap tuzing"], ["Put the words in order.", "Soʻzlarni tartib bilan qoʻying."], [
      o("a1ti-e4-q1", ["a sofa", "There is", "in the living room"], ["There is a sofa in the living room."], ["Start with *There is*.", "*There is* bilan boshlang."], ["*There is* + thing + place.", "*There is* + narsa + joy."], "Mehmonxonada divan bor."),
      o("a1ti-e4-q2", ["on the table", "two cups", "There are"], ["There are two cups on the table."], ["Start with *There are*.", "*There are* bilan boshlang."], ["*There are* + things + place.", "*There are* + narsalar + joy."], "Stol ustida ikkita piyola bor."),
      o("a1ti-e4-q3", ["under", "is", "My bag", "the desk"], ["My bag is under the desk."], ["A known thing: start with it.", "Maʼlum narsa: undan boshlang."], ["*My bag is under the desk.*", "*My bag is under the desk.*"], "Sumkam parta tagida."),
      o("a1ti-e4-q4", ["a park", "there", "Is", "near your house", "?"], ["Is there a park near your house?"], ["*Is* first.", "*Is* birinchi."], ["*Is there* + thing + place?", "*Is there* + narsa + joy?"], "Uyingiz yaqinida park bormi?"),
    ]),
    exercise("a1ti-e5", 5, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a1ti-e5-q1", "There is three bedrooms upstairs.", 1, ["are"], ONE, are("three bedrooms"), "Yuqori qavatda uchta yotoqxona bor."),
      m("a1ti-e5-q2", "There are a lamp on the desk.", 1, ["is"], ONE, is1("a lamp"), "Partada chiroq bor."),
      m("a1ti-e5-q3", "There aren't some pictures in my room.", 2, ["any"], ["Negative with more than one…", "Koʻp narsa bilan inkor…"], ["Negative → *any*.", "Inkor → *any*."], "Xonamda rasmlar yoʻq."),
      rw("a1ti-e5-q4", "There is a bed and two chairs in my room.", true, ["What is the first thing in the list?", "Roʻyxatdagi birinchi narsa nima?"], ["The list starts with *a bed* → *there is*. Right!", "Roʻyxat *a bed* bilan boshlanadi → *there is*. Toʻgʻri!"], "Xonamda karavot va ikkita stul bor."),
      rw("a1ti-e5-q5", "The phone is the table on.", false, ["Where does the place word go?", "Joy soʻzi qayerda turadi?"], ["Place word first: *on the table*.", "Joy soʻzi oldinda: *on the table*."], "Telefon stol ustida."),
    ]),
    exercise("a1ti-e6", 6, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a1ti-e6-q1", "Oshxonada stol bor.", ["There is a table in the kitchen.", "There's a table in the kitchen."], ["*bor* → *There is*.", "*bor* → *There is*."], ["*There is a table in the kitchen.*", "*There is a table in the kitchen.*"], "There is a table in the kitchen."),
      tl("a1ti-e6-q2", "Mushuk karavot tagida.", ["The cat is under the bed."], WHERE, ["*The cat is under the bed.*", "*The cat is under the bed.*"], "The cat is under the bed."),
      tl("a1ti-e6-q3", "Uyingizda bogʻ bormi?", ["Is there a garden at your house?", "Is there a garden in your house?", "Have you got a garden?"], ["*bormi?* → *Is there …?*", "*bormi?* → *Is there …?*"], ["*Is there a garden at your house?*", "*Is there a garden at your house?*"], "Is there a garden at your house?"),
    ]),
  ],
};
