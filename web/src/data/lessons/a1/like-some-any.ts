import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "./build";

/* A1 · Unit 7 · like / don't like, some / any, How much…? Builds on units 5–6 (present simple). */

const LIKE: Pair = ["Who is it: I / you / we / they, or he / she / it?", "Kim: I / you / we / they mi yoki he / she / it mi?"];
const SA: Pair = ["Is the sentence positive, negative or a question?", "Gap darak, inkor yoki soʻroqmi?"];
const some: Pair = ["Positive sentence → **some**.", "Darak gap → **some**."];
const any: Pair = ["Negative or question → **any**.", "Inkor yoki soʻroq → **any**."];

export const lesson: Lesson = {
  id: "a1-like-some-any",
  n: 7,
  title: ["like, some / any", "like (yoqtirmoq), some / any"],
  summary: [
    "How to say what food you like and don't like, ask for food, and ask the price: *I'd like some bread. How much is it?*",
    "Qaysi ovqatni yoqtirishingiz va yoqtirmasligingizni aytish, ovqat soʻrash va narxini soʻrashni oʻrganasiz: *I'd like some bread. How much is it?*",
  ],
  glossary: { positive: "darak gap", negative: "inkor gap", price: "narx", food: "ovqat" },
  sections: [
    sec("what",
      p("**like** is a normal verb, so it works like unit 5 and 6: *I like*, *she likes*, *I don't like*, *Does he like…?*",
        "**like** – oddiy feʼl, shuning uchun 5- va 6-darslardagidek ishlaydi: *I like*, *she likes*, *I don't like*, *Does he like…?*"),
      ex("I **like** plov, but I **don't like** fish.", "Men palovni yoqtiraman, lekin baliqni yoqtirmayman.", ["*like* / *don't like*.", "*like* / *don't like*."]),
      ex("My sister **likes** ice cream.", "Singlim muzqaymoqni yoqtiradi.", ["She → *likes*.", "She → *likes*."])),
    sec("built",
      formula(["like", "like"], [
        { form: "+", formula: "I / you / we / they like · he / she / it likes", example: "He **likes** apples.", uz: "U olmani yoqtiradi." },
        { form: "-", formula: "don't like · doesn't like", example: "We **don't like** cold tea.", uz: "Biz sovuq choyni yoqtirmaymiz." },
        { form: "?", formula: "Do … like? · Does … like?", example: "**Do** you **like** somsa?", uz: "Somsani yoqtirasizmi?" }]),
      tip("Talk about food in general with no *the*: *I like apples* (all apples).", "Umuman ovqat haqida *the* siz gapiring: *I like apples* (hamma olmalar).")),
    sec("forms",
      table(["some or any?", "some yoki any?"], ["Sentence · gap", "Word · soʻz", "Example · misol"], [
        ["positive · darak", "**some**", "There is some bread. I've got some apples."], ["negative · inkor", "**any**", "There isn't any milk. I haven't got any eggs."], ["question · soʻroq", "**any**", "Is there any juice? Have you got any rice?"]]),
      p("*some* and *any* mean *bir oz / bir nechta* – a number we don't say.", "*some* va *any* – *bir oz / bir nechta* degani: aniq son aytilmaydi.")),
    sec("more",
      p("To ask politely, say **I'd like…** (= I would like): *I'd like some tea, please.*", "Xushmuomala soʻrash uchun **I'd like…** (= I would like) deng: *I'd like some tea, please.*"),
      p("When you offer, use **some** even in a question: *Would you like some cake?*", "Taklif qilganda soʻroqda ham **some** ishlating: *Would you like some cake?*"),
      table(["Asking the price", "Narxni soʻrash"], ["Question · savol", "Answer · javob"], [["How much is this bread?", "It's 4,000 sum."], ["How much are these apples?", "They're 10,000 sum."]])),
    sec("exceptions",
      warn("*I like* + a food; *I'd like* = I want now. *I like tea* (always) ≠ *I'd like tea* (now, please).", "*I like* + ovqat – yoqtiraman; *I'd like* – hozir xohlayman. *I like tea* (doim) ≠ *I'd like tea* (hozir, iltimos).")),
    sec("use",
      table(["Food words", "Ovqat soʻzlari"], ["English", "Uzbek"], [["bread", "non"], ["rice", "guruch"], ["meat", "goʻsht"], ["chicken", "tovuq goʻshti"], ["egg", "tuxum"], ["milk", "sut"], ["juice", "sharbat"], ["vegetables", "sabzavotlar"]])),
    sec("signals",
      words(["How much…?", "…qancha turadi?"], ["cheap", "arzon"], ["expensive", "qimmat"], ["buy", "sotib olmoq"], ["delicious", "mazali"], ["please", "iltimos"])),
    sec("uzbek",
      diff(["Uzbek: *Menga palov yoqadi* – the food is the subject.", "English: *I like plov* – the person is the subject.", "Uzbek *bir oz non* → English *some bread*."],
        ["Oʻzbekcha: *Menga palov yoqadi* – ovqat ega boʻladi.", "Inglizcha: *I like plov* – odam ega boʻladi.", "Oʻzbekcha *bir oz non* → inglizcha *some bread*."])),
    sec("mistakes",
      mistake("Me like chicken.", "**I** like chicken.", ["The subject is *I*, not *me*.", "Ega – *I*, *me* emas."]),
      mistake("She like fish.", "She **likes** fish.", ["She → *-s*.", "She → *-s*."]),
      mistake("There isn't some milk.", "There isn't **any** milk.", ["Negative → *any*.", "Inkor → *any*."])),
    sec("summary",
      rule("like / likes / don't like / doesn't like. some = positive, any = negative and questions. I'd like… = please give me. How much is / are…?",
        "like / likes / don't like / doesn't like. some – darak, any – inkor va soʻroq. I'd like… = iltimos, bering. How much is / are…?")),
  ],
  exercises: [
    exercise("a1ls-e1", 1, ["like or likes", "like yoki likes"], ["Write the right form of like.", "like ning toʻgʻri shaklini yozing."], [
      t("a1ls-e1-q1", "I ___ plov very much.", ["like"], LIKE, ["*I* → **like**.", "*I* → **like**."], "Men palovni juda yoqtiraman."),
      t("a1ls-e1-q2", "My brother ___ chicken.", ["likes"], LIKE, ["He → **likes**.", "He → **likes**."], "Akam tovuq goʻshtini yoqtiradi."),
      t("a1ls-e1-q3", "We ___ apples and bananas.", ["like"], LIKE, ["*We* → **like**.", "*We* → **like**."], "Biz olma va bananni yoqtiramiz."),
      t("a1ls-e1-q4", "She ___ like fish. (not)", ["doesn't", "does not"], ["She + negative…", "She + inkor…"], ["She → **doesn't** like.", "She → **doesn't** like."], "U baliqni yoqtirmaydi."),
      t("a1ls-e1-q5", "They ___ like coffee. (not)", ["don't", "do not"], ["They + negative…", "They + inkor…"], ["They → **don't** like.", "They → **don't** like."], "Ular qahvani yoqtirmaydi."),
      t("a1ls-e1-q6", "___ you like somsa?", ["Do"], ["A question with *you*…", "*you* bilan soʻroq…"], ["*you* → **Do**.", "*you* → **Do**."], "Somsani yoqtirasizmi?"),
      t("a1ls-e1-q7", "___ your dad like tea?", ["Does"], ["*your dad* = he…", "*your dad* = he…"], ["He → **Does**.", "He → **Does**."], "Dadangiz choyni yoqtiradimi?"),
    ]),
    exercise("a1ls-e2", 2, ["some or any", "some yoki any"], ["Pick some or any.", "some yoki any ni tanlang."], [
      c("a1ls-e2-q1", "There is ___ bread on the table.", ["some", "any"], SA, some, "Stol ustida bir oz non bor."),
      c("a1ls-e2-q2", "There isn't ___ milk in the fridge.", ["any", "some"], SA, any, "Muzlatkichda sut yoʻq."),
      c("a1ls-e2-q3", "Have you got ___ eggs?", ["any", "some"], SA, any, "Tuxumingiz bormi?"),
      c("a1ls-e2-q4", "I've got ___ apples in my bag.", ["some", "any"], SA, some, "Sumkamda bir nechta olma bor."),
      c("a1ls-e2-q5", "We haven't got ___ rice.", ["any", "some"], SA, any, "Bizda guruch yoʻq."),
      c("a1ls-e2-q6", "Are there ___ tomatoes?", ["any", "some"], SA, any, "Pomidorlar bormi?"),
      c("a1ls-e2-q7", "Would you like ___ tea?", ["some", "any"], ["Is it an offer?", "Bu taklifmi?"], ["Offers use **some**, even as a question.", "Taklifda soʻroq boʻlsa ham **some**."], "Choy ichasizmi?"),
    ]),
    exercise("a1ls-e3", 3, ["At the market", "Bozorda"], ["Put the words in order.", "Soʻzlarni tartib bilan qoʻying."], [
      o("a1ls-e3-q1", ["is", "How much", "this bread", "?"], ["How much is this bread?"], ["*How much* first.", "*How much* birinchi."], ["*How much* + *is* + thing?", "*How much* + *is* + narsa?"], "Bu non qancha turadi?"),
      o("a1ls-e3-q2", ["some apples", "I'd like", "please"], ["I'd like some apples, please."], ["Start with *I'd like*.", "*I'd like* bilan boshlang."], ["*I'd like some apples, please.*", "*I'd like some apples, please.*"], "Menga olma bering, iltimos."),
      o("a1ls-e3-q3", ["are", "these tomatoes", "How much", "?"], ["How much are these tomatoes?"], ["More than one → *are*.", "Koʻp → *are*."], ["*How much are these tomatoes?*", "*How much are these tomatoes?*"], "Bu pomidorlar qancha turadi?"),
      c("a1ls-e3-q4", "How much ___ these bananas?", ["are", "is", "do"], ["*these bananas* – one or more?", "*these bananas* – bittami yoki koʻp?"], ["More than one → **are**.", "Koʻp → **are**."], "Bu bananlar qancha turadi?"),
    ]),
    exercise("a1ls-e4", 4, ["Negative and questions", "Inkor va soʻroq"], ["Write the sentence.", "Gapni yozing."], [
      f("a1ls-e4-q1", "I like carrots. (−)", ["I don't like carrots.", "I do not like carrots."], ["*I* → *don't*.", "*I* → *don't*."], ["*I don't like carrots.*", "*I don't like carrots.*"], "Men sabzini yoqtirmayman."),
      f("a1ls-e4-q2", "Malika likes chocolate. (−)", ["Malika doesn't like chocolate.", "Malika does not like chocolate."], ["She → *doesn't* + *like*.", "She → *doesn't* + *like*."], ["*Malika doesn't like chocolate.*", "*Malika doesn't like chocolate.*"], "Malika shokoladni yoqtirmaydi."),
      f("a1ls-e4-q3", "There is some juice. (?)", ["Is there any juice?"], ["Question → *Is there* + *any*.", "Soʻroq → *Is there* + *any*."], ["*Is there any juice?*", "*Is there any juice?*"], "Sharbat bormi?"),
      f("a1ls-e4-q4", "Your friends like football. (?)", ["Do your friends like football?"], ["*your friends* = they → *Do*.", "*your friends* = they → *Do*."], ["*Do your friends like football?*", "*Do your friends like football?*"], "Doʻstlaringiz futbolni yoqtiradimi?"),
    ]),
    exercise("a1ls-e5", 5, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a1ls-e5-q1", "My mum like green tea.", 2, ["likes"], LIKE, ["She → *likes*.", "She → *likes*."], "Onam koʻk choyni yoqtiradi."),
      m("a1ls-e5-q2", "We haven't got some bread.", 3, ["any"], SA, any, "Bizda non yoʻq."),
      m("a1ls-e5-q3", "Do she like rice?", 0, ["Does"], ["She → ?", "She → ?"], ["She → *Does*.", "She → *Does*."], "U guruchni yoqtiradimi?"),
      rw("a1ls-e5-q4", "I'd like some water, please.", true, ["Is this a polite request?", "Bu xushmuomala iltimosmi?"], ["*I'd like some…, please.* Right!", "*I'd like some…, please.* Toʻgʻri!"], "Menga suv bering, iltimos."),
      rw("a1ls-e5-q5", "Me like ice cream.", false, ["Which word is the subject?", "Qaysi soʻz ega?"], ["The subject is *I*: *I like ice cream.*", "Ega – *I*: *I like ice cream.*"], "Men muzqaymoqni yoqtiraman."),
    ]),
    exercise("a1ls-e6", 6, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a1ls-e6-q1", "Men palovni yoqtiraman.", ["I like plov."], ["The person is the subject: *I …*", "Odam – ega: *I …*"], ["*I like plov.*", "*I like plov.*"], "I like plov."),
      tl("a1ls-e6-q2", "U (qiz) baliqni yoqtirmaydi.", ["She doesn't like fish.", "She does not like fish."], ["She + negative…", "She + inkor…"], ["*She doesn't like fish.*", "*She doesn't like fish.*"], "She doesn't like fish."),
      tl("a1ls-e6-q3", "Bu olmalar qancha turadi?", ["How much are these apples?"], ["*How much* + *are* + …", "*How much* + *are* + …"], ["*How much are these apples?*", "*How much are these apples?*"], "How much are these apples?"),
    ]),
  ],
};
