import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* A2 · Unit 15 · -ed / -ing adjectives (bored / boring, worried / worrying…); possessive pronouns mine, yours, his, hers, ours, theirs; Whose…? */

const ED: Pair = ["*-ed* = how a person feels: *I'm bored.*", "*-ed* = odam oʻzini qanday his qiladi: *I'm bored.*"];
const ING: Pair = ["*-ing* = what makes you feel it: *The film is boring.*", "*-ing* = shu hissni nima uygʻotadi: *The film is boring.*"];
const PRON: Pair = ["my → mine, your → yours, his → his, her → hers, our → ours, their → theirs.", "my → mine, your → yours, his → his, her → hers, our → ours, their → theirs."];
const NONOUN: Pair = ["*mine, yours…* stand alone – no noun after them.", "*mine, yours…* yolgʻiz turadi – ulardan keyin ot kelmaydi."];
const WHOSE: Pair = ["*Whose* asks who something belongs to.", "*Whose* narsa kimga tegishli ekanini soʻraydi."];

export const lesson: Lesson = {
  id: "a2-ed-ing-mine",
  n: 15,
  title: ["-ed and -ing adjectives; mine and yours", "-ed va -ing sifatlar; mine va yours"],
  summary: [
    "How to talk about feelings and what causes them, and about whose things are whose: *I'm worried. The news is worrying. Is this bag yours? – No, it's hers.*",
    "His-tuygʻular va ularning sababi hamda narsa kimniki ekani haqida gapirishni oʻrganasiz: *I'm worried. The news is worrying. Is this bag yours? – No, it's hers.*",
  ],
  glossary: { feeling: "his-tuygʻu", cause: "sabab", "possessive pronoun": "egalik olmoshi" },
  sections: [
    sec("what",
      p("Many feeling words have two forms. **-ed** describes how a **person feels**. **-ing** describes the **thing or situation** that makes them feel that way.",
        "Koʻp his-tuygʻu soʻzlari ikki shaklga ega. **-ed** **odam** oʻzini qanday his qilishini bildiradi. **-ing** shu hissni uygʻotgan **narsa yoki vaziyatni** bildiradi."),
      ex("The lesson was **boring**, so I was **bored**.", "Dars zerikarli edi, shuning uchun zerikdim.", ["The lesson → *boring*; me → *bored*.", "Dars → *boring*; men → *bored*."])),
    sec("built",
      table(["Pairs", "Juftliklar"], ["How I feel (-ed)", "What makes me feel it (-ing)"], [["bored", "boring"], ["interested", "interesting"], ["excited", "exciting"], ["tired", "tiring"], ["worried", "worrying"], ["surprised", "surprising"], ["frightened", "frightening"], ["embarrassed", "embarrassing"]])),
    sec("forms",
      formula(["Possessive pronouns", "Egalik olmoshlari"], [
        { form: "+", formula: "my bag → mine · your bag → yours", example: "This isn't my pen. **Mine** is blue.", uz: "Bu mening ruchkam emas. Meniki koʻk." },
        { form: "+", formula: "his → his · her → hers", example: "The red bike is **hers**.", uz: "Qizil velosiped uniki (qizniki)." },
        { form: "+", formula: "our → ours · their → theirs", example: "Their house is bigger than **ours**.", uz: "Ularning uyi biznikidan kattaroq." },
        { form: "?", formula: "Whose + noun + is this?", example: "**Whose** phone is this? – It's **Aziz's**.", uz: "Bu kimning telefoni? – Azizniki." }])),
    sec("more",
      p("A person can be both: *I'm **bored*** (I feel it) and *I'm **boring*** (other people feel bored with me!). Be careful!", "Odam ikkalasi ham boʻlishi mumkin: *I'm **bored*** (zerikdim) va *I'm **boring*** (men zerikarli odamman!). Ehtiyot boʻling!"),
      tip("Use *'s* for names: *It's **Malika's**.* *Whose…? – It's my **brother's**.*", "Ismlar uchun *'s*: *It's **Malika's**.* *Whose…? – It's my **brother's**.*")),
    sec("exceptions",
      warn("No apostrophe in *yours, hers, ours, theirs*: not *your's* or *her's*.", "*yours, hers, ours, theirs* da apostrof yoʻq: *your's* yoki *her's* emas."),
      p("*its* has no pronoun form you need at A2. And *it's* = *it is*.", "*its* ning olmosh shakli A2 da kerak emas. *it's* = *it is*.")),
    sec("use",
      table(["Feelings and worries", "His-tuygʻular va xavotirlar"], ["Situation", "Feeling"], [["The exam is tomorrow.", "I'm worried. Exams are worrying."], ["We're going to the sea!", "I'm so excited! It's exciting!"], ["I fell in front of everyone.", "I was embarrassed. It was embarrassing."], ["The horror film was frightening.", "My little brother was frightened."]])),
    sec("signals",
      words(["feel", "his qilmoq"], ["worried about", "…dan xavotirda"], ["interested in", "…ga qiziqqan"], ["afraid of", "…dan qoʻrqqan"], ["Whose…?", "Kimning…?"], ["mine / yours", "meniki / seniki"])),
    sec("uzbek",
      diff(["Uzbek: *zerikdim* (me) and *zerikarli* (the thing) – different words too.", "English: *bored* (me) and *boring* (the thing).", "Uzbek *meniki, seniki* = English *mine, yours* – no noun after them, like in Uzbek."],
        ["Oʻzbekcha: *zerikdim* (men) va *zerikarli* (narsa) – bu yerda ham har xil soʻz.", "Inglizcha: *bored* (men) va *boring* (narsa).", "Oʻzbekcha *meniki, seniki* = inglizcha *mine, yours* – ulardan keyin ot kelmaydi, oʻzbekchadagi kabi."])),
    sec("mistakes",
      mistake("I'm very interesting in football.", "I'm very **interested** in football.", ED),
      mistake("The match was very excited.", "The match was very **exciting**.", ING),
      mistake("This book is my.", "This book is **mine**.", PRON)),
    sec("summary",
      rule("-ed = how you feel (bored, worried). -ing = what causes it (boring, worrying). mine, yours, his, hers, ours, theirs – no noun after them. Whose…? It's Aziz's.",
        "-ed = qanday his qilasiz (bored, worried). -ing = sababi (boring, worrying). mine, yours, his, hers, ours, theirs – ulardan keyin ot yoʻq. Whose…? It's Aziz's.")),
  ],
  exercises: [
    exercise("a2ei-e1", 1, ["-ed or -ing?", "-ed yoki -ing?"], ["Pick the right word.", "Toʻgʻri soʻzni tanlang."], [
      c("a2ei-e1-q1", "I'm ___ . There's nothing to do.", ["bored", "boring", "bore"], ED, ["How I feel → **bored**.", "Qanday his qilaman → **bored**."], "Zerikdim. Qiladigan hech narsa yoʻq."),
      c("a2ei-e1-q2", "This book is really ___ . I can't stop reading it.", ["interesting", "interested", "interest"], ING, ["The book → **interesting**.", "Kitob → **interesting**."], "Bu kitob juda qiziqarli. Oʻqishni toʻxtata olmayapman."),
      c("a2ei-e1-q3", "Mum is ___ because my brother is late.", ["worried", "worrying", "worry"], ED, ["How she feels → **worried**.", "Qanday his qiladi → **worried**."], "Onam xavotirda, chunki akam kechikyapti."),
      c("a2ei-e1-q4", "The football match was very ___ !", ["exciting", "excited", "excite"], ING, ["The match → **exciting**.", "Oʻyin → **exciting**."], "Futbol oʻyini juda hayajonli boʻldi!"),
      c("a2ei-e1-q5", "I was so ___ when I forgot my teacher's name.", ["embarrassed", "embarrassing", "embarrass"], ED, ["How I felt → **embarrassed**.", "Qanday his qildim → **embarrassed**."], "Oʻqituvchimning ismini unutib, juda uyalib qoldim."),
      c("a2ei-e1-q6", "Walking up the mountain was very ___ .", ["tiring", "tired", "tire"], ING, ["The walk → **tiring**.", "Yurish → **tiring**."], "Togʻga chiqish juda charchatuvchi edi."),
      c("a2ei-e1-q7", "My little sister is ___ of dogs.", ["frightened", "frightening", "fright"], ED, ["How she feels → **frightened**.", "Qanday his qiladi → **frightened**."], "Singlim itlardan qoʻrqadi."),
      c("a2ei-e1-q8", "The news was very ___ . Nobody expected it.", ["surprising", "surprised", "surprise"], ING, ["The news → **surprising**.", "Yangilik → **surprising**."], "Yangilik juda kutilmagan edi. Hech kim buni kutmagandi."),
    ]),
    exercise("a2ei-e2", 2, ["Write the adjective", "Sifatni yozing"], ["Write the -ed or -ing form.", "-ed yoki -ing shaklini yozing."], [
      t("a2ei-e2-q1", "Are you ___ in history? (interest)", ["interested"], ED, ["**interested** in.", "**interested** in."], "Tarixga qiziqasanmi?"),
      t("a2ei-e2-q2", "That horror film was really ___ . (frighten)", ["frightening"], ING, ["**frightening**.", "**frightening**."], "U qoʻrqinchli film rostdan ham qoʻrqinchli edi."),
      t("a2ei-e2-q3", "We're very ___ about our holiday. (excite)", ["excited"], ED, ["**excited**.", "**excited**."], "Taʼtilimizni hayajon bilan kutyapmiz."),
      t("a2ei-e2-q4", "The long lesson was ___ . (bore)", ["boring"], ING, ["**boring**.", "**boring**."], "Uzun dars zerikarli edi."),
      t("a2ei-e2-q5", "I'm ___ . I didn't sleep well. (tire)", ["tired"], ED, ["**tired**.", "**tired**."], "Charchadim. Yaxshi uxlamadim."),
      t("a2ei-e2-q6", "My exam results were ___ – I got 100%! (surprise)", ["surprising"], ING, ["**surprising**.", "**surprising**."], "Imtihon natijalarim kutilmagan boʻldi – 100% oldim!"),
    ]),
    exercise("a2ei-e3", 3, ["mine, yours, hers…", "mine, yours, hers…"], ["Write the possessive pronoun.", "Egalik olmoshini yozing."], [
      t("a2ei-e3-q1", "This is my bag. It's ___ .", ["mine"], PRON, ["*my* → **mine**.", "*my* → **mine**."], "Bu mening sumkam. U meniki."),
      t("a2ei-e3-q2", "Is this your phone? Is it ___ ?", ["yours"], PRON, ["*your* → **yours**.", "*your* → **yours**."], "Bu sening telefoningmi? Senikimi?"),
      t("a2ei-e3-q3", "That's Malika's coat. It's ___ .", ["hers"], PRON, ["*her* → **hers**.", "*her* → **hers**."], "Bu Malikaning paltosi. U uniki."),
      t("a2ei-e3-q4", "These are our books. They're ___ .", ["ours"], PRON, ["*our* → **ours**.", "*our* → **ours**."], "Bular bizning kitoblarimiz. Ular bizniki."),
      t("a2ei-e3-q5", "That car belongs to my neighbours. It's ___ .", ["theirs"], PRON, ["*their* → **theirs**.", "*their* → **theirs**."], "U mashina qoʻshnilarimga tegishli. U ularniki."),
      t("a2ei-e3-q6", "That's Bobur's ball. It's ___ .", ["his"], PRON, ["*his* → **his**.", "*his* → **his**."], "Bu Boburning toʻpi. U uniki."),
    ]),
    exercise("a2ei-e4", 4, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a2ei-e4-q1", "I'm not interesting in cars.", 2, ["interested"], ED, ["How I feel → *interested*.", "Qanday his qilaman → *interested*."], "Men mashinalarga qiziqmayman."),
      m("a2ei-e4-q2", "The trip was very tired.", 4, ["tiring"], ING, ["The trip → *tiring*.", "Safar → *tiring*."], "Safar juda charchatuvchi boʻldi."),
      m("a2ei-e4-q3", "Is this pen your's?", 3, ["yours"], PRON, ["No apostrophe: *yours*.", "Apostrofsiz: *yours*."], "Bu ruchka senikimi?"),
      m("a2ei-e4-q4", "Who's bag is this?", 0, ["Whose"], WHOSE, ["*Whose* = kimning.", "*Whose* = kimning."], "Bu kimning sumkasi?"),
      rw("a2ei-e4-q5", "My room is bigger than hers.", true, PRON, ["Right!", "Toʻgʻri!"], "Mening xonam unikidan kattaroq."),
      rw("a2ei-e4-q6", "This is mine book.", false, NONOUN, ["*This is my book.* / *This book is mine.*", "*This is my book.* / *This book is mine.*"], "Bu mening kitobim."),
    ]),
    exercise("a2ei-e5", 5, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a2ei-e5-q1", "Men zerikdim.", ["I'm bored.", "I am bored."], ED, ["*I'm bored.*", "*I'm bored.*"], "I'm bored."),
      tl("a2ei-e5-q2", "Bu film zerikarli.", ["This film is boring.", "The film is boring.", "This movie is boring.", "The movie is boring."], ING, ["*This film is boring.*", "*This film is boring.*"], "This film is boring."),
      tl("a2ei-e5-q3", "Bu sumka kimniki?", ["Whose bag is this?", "Whose is this bag?"], WHOSE, ["*Whose bag is this?*", "*Whose bag is this?*"], "Whose bag is this?"),
      tl("a2ei-e5-q4", "U meniki emas.", ["It isn't mine.", "It's not mine.", "It is not mine."], PRON, ["*It isn't mine.*", "*It isn't mine.*"], "It isn't mine."),
      tl("a2ei-e5-q5", "Men imtihon haqida xavotirdaman.", ["I'm worried about the exam.", "I am worried about the exam.", "I'm worried about the test.", "I am worried about my exam.", "I'm worried about my exam."], ED, ["*I'm worried about the exam.*", "*I'm worried about the exam.*"], "I'm worried about the exam."),
      tl("a2ei-e5-q6", "Bu juda hayajonli edi!", ["It was very exciting!", "It was really exciting!", "That was very exciting!", "That was really exciting!", "It was so exciting!"], ING, ["*It was very exciting!*", "*It was very exciting!*"], "It was very exciting!"),
      tl("a2ei-e5-q7", "Ularning uyi biznikidan kattaroq.", ["Their house is bigger than ours."], PRON, ["*Their house is bigger than ours.*", "*Their house is bigger than ours.*"], "Their house is bigger than ours."),
      tl("a2ei-e5-q8", "Bu sumka meniki emas, Azizniki.", ["This bag isn't mine, it's Aziz's.", "This bag is not mine, it's Aziz's.", "This bag isn't mine. It's Aziz's.", "This bag is not mine. It is Aziz's."], PRON, ["*This bag isn't mine, it's Aziz's.*", "*This bag isn't mine, it's Aziz's.*"], "This bag isn't mine, it's Aziz's."),
      tl("a2ei-e5-q9", "Sen nimaga qiziqasan?", ["What are you interested in?"], ED, ["*What are you interested in?*", "*What are you interested in?*"], "What are you interested in?"),
    ]),
  ],
};
