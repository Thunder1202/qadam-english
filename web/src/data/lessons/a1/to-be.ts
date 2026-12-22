import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "./build";

/* A1 · Unit 1 · to be: am / is / are. The student knows almost no English: short sentences, one idea per section. */

const hint = (s: string): Pair => [`Look at the subject: *${s}*. Is it *I*, one person or thing, or more than one?`, `Egaga qarang: *${s}*. Bu *I* mi, bitta odam yoki narsami, yoki bir nechtami?`];
const why = (s: string, form: string): Pair => [
  form === "am" ? `*${s}* → **am**. *am* goes only with *I*.` : form === "is" ? `*${s}* is one person or thing (he, she or it) → **is**.` : `*${s}* is *you*, or more than one → **are**.`,
  form === "am" ? `*${s}* → **am**. *am* faqat *I* bilan keladi.` : form === "is" ? `*${s}* – bitta odam yoki narsa (he, she yoki it) → **is**.` : `*${s}* – *you* yoki bir nechta → **are**.`,
];
const NEG: Pair = ["Put *not* after am / is / are.", "*not* ni am / is / are dan keyin qoʻying."];
const Q: Pair = ["In a question, am / is / are comes first.", "Soʻroq gapda am / is / are birinchi keladi."];

export const lesson: Lesson = {
  id: "a1-to-be",
  n: 1,
  title: ["to be: am / is / are", "to be: am / is / are (boʻlmoq)"],
  summary: [
    "How to say who you are, where you are from, how old you are and how you feel.",
    "Kim ekaningizni, qayerdan ekaningizni, necha yoshda ekaningizni va oʻzingizni qanday his qilayotganingizni aytishni oʻrganasiz.",
  ],
  glossary: { subject: "ega", verb: "feʼl", negative: "inkor gap", question: "soʻroq gap", "short form": "qisqa shakl", "short answer": "qisqa javob" },
  sections: [
    sec("what",
      p("In Uzbek we say *Men talabaman* – the ending *-man* does the work. English has no endings like this. It uses a small word: **am**, **is** or **are**.",
        "Oʻzbek tilida *Men talabaman* deymiz – ishni *-man* qoʻshimchasi bajaradi. Ingliz tilida bunday qoʻshimcha yoʻq. Uning oʻrniga kichik soʻz ishlatiladi: **am**, **is** yoki **are**."),
      ex("I **am** a student.", "Men talabaman.", ["*am* = the *-man* in *talabaman*.", "*am* = *talabaman* dagi *-man*."]),
      ex("She **is** my friend.", "U mening doʻstim.", ["One person → *is*.", "Bitta odam → *is*."]),
      words(["subject", "ega"], ["verb", "feʼl"])),
    sec("built",
      table(["Which word?", "Qaysi soʻz?"], ["Subject · ega", "be", "Short form · qisqa shakl"], [
        ["I", "**am**", "I'm"], ["you", "**are**", "you're"], ["he / she / it", "**is**", "he's / she's / it's"], ["we / they", "**are**", "we're / they're"]]),
      formula(["The formula", "Formula"], [{ form: "+", formula: "Subject + am / is / are + the rest", example: "Aziz **is** twelve.", uz: "Aziz oʻn ikki yoshda." }]),
      tip("A name or *my sister* is one person, so it takes **is**. *My friends* is more than one, so it takes **are**.",
        "Ism yoki *my sister* – bitta odam, shuning uchun **is**. *My friends* – bir nechta, shuning uchun **are**.")),
    sec("forms",
      formula(["Negative and question", "Inkor va soʻroq"], [
        { form: "-", formula: "Subject + am / is / are + not", example: "I**'m not** tired. He **isn't** at home.", uz: "Men charchamaganman. U uyda emas." },
        { form: "?", formula: "Am / Is / Are + subject + the rest?", example: "**Are** you from Bukhara?", uz: "Siz Buxorodanmisiz?" }]),
      table(["Short forms of not", "not ning qisqa shakli"], ["Long · toʻliq", "Short · qisqa"], [["is not", "isn't"], ["are not", "aren't"], ["am not", "'m not (no *amn't*!)"]])),
    sec("more",
      p("Answer a yes/no question with a short answer. Use the same small word.", "Ha/yoʻq savoliga qisqa javob bering. Oʻsha kichik soʻzni ishlating."),
      table(["Short answers", "Qisqa javoblar"], ["Question", "Yes", "No"], [
        ["Are you twelve?", "Yes, I am.", "No, I'm not."], ["Is she your sister?", "Yes, she is.", "No, she isn't."], ["Are they at school?", "Yes, they are.", "No, they aren't."]]),
      warn("Say *Yes, I am.* – not *Yes, I'm.* The short form never comes at the end.", "*Yes, I am.* deng – *Yes, I'm.* emas. Qisqa shakl hech qachon oxirida kelmaydi.")),
    sec("exceptions",
      p("Age uses *be* in English, not *have*: *I am 13.* Uzbek says *13 yoshdaman* – the same idea.", "Ingliz tilida yosh *be* bilan aytiladi, *have* bilan emas: *I am 13.* Oʻzbekcha *13 yoshdaman* – xuddi shu fikr."),
      mistake("I have 13 years.", "I am 13. / I'm 13 years old.", ["Age: *be*, not *have*.", "Yosh: *have* emas, *be*."])),
    sec("use",
      table(["We use be for…", "be ni quyidagilar uchun ishlatamiz…"], ["Use · ishlatilishi", "Example · misol"], [
        ["name · ism", "I'm Aziz."], ["age · yosh", "She's ten."], ["country, city · mamlakat, shahar", "We're from Uzbekistan."], ["feelings · his-tuygʻu", "I'm hungry."], ["jobs · kasb", "My mum is a teacher."], ["place · joy", "They're at school."]])),
    sec("signals",
      p("Question words come before *am / is / are*: *What is your name? Where are you from? How old are you?*",
        "Soʻroq soʻzlari *am / is / are* dan oldin keladi: *What is your name? Where are you from? How old are you?*"),
      words(["What", "nima"], ["Where", "qayerda / qayerdan"], ["How old", "necha yoshda"], ["Who", "kim"])),
    sec("uzbek",
      diff(["Uzbek: *Men talaba* + *-man* (an ending).", "English: *I* + **am** + *a student* (a separate word).", "Uzbek often drops the word: *U uyda*. English never does: *She **is** at home.*"],
        ["Oʻzbekcha: *Men talaba* + *-man* (qoʻshimcha).", "Inglizcha: *I* + **am** + *a student* (alohida soʻz).", "Oʻzbekchada soʻz koʻpincha tushib qoladi: *U uyda*. Inglizchada hech qachon: *She **is** at home.*"])),
    sec("mistakes",
      mistake("She my sister.", "She **is** my sister.", ["Never drop *am / is / are*.", "*am / is / are* ni hech qachon tashlab ketmang."]),
      mistake("I is from Fergana.", "I **am** from Fergana.", ["*I* → *am*.", "*I* → *am*."]),
      mistake("You is my friend.", "You **are** my friend.", ["*you* → *are*, even for one person.", "*you* → *are*, bitta odam boʻlsa ham."])),
    sec("summary",
      rule("I → am · he / she / it → is · you / we / they → are. Negative: + not. Question: am / is / are first.",
        "I → am · he / she / it → is · you / we / they → are. Inkor: + not. Soʻroq: am / is / are oldinga.")),
  ],
  exercises: [
    exercise("a1tb-e1", 1, ["am, is or are", "am, is yoki are"], ["Write am, is or are.", "am, is yoki are ni yozing."], [
      t("a1tb-e1-q1", "I ___ from Uzbekistan.", ["am"], hint("I"), why("I", "am"), "Men Oʻzbekistondanman."),
      t("a1tb-e1-q2", "My sister ___ ten.", ["is"], hint("my sister"), why("My sister", "is"), "Singlim oʻn yoshda."),
      t("a1tb-e1-q3", "We ___ at school.", ["are"], hint("we"), why("We", "are"), "Biz maktabdamiz."),
      t("a1tb-e1-q4", "You ___ my best friend.", ["are"], hint("you"), why("You", "are"), "Sen mening eng yaxshi doʻstimsan."),
      t("a1tb-e1-q5", "Tashkent ___ a big city.", ["is"], hint("Tashkent"), why("Tashkent", "is"), "Toshkent – katta shahar."),
      t("a1tb-e1-q6", "My parents ___ teachers.", ["are"], hint("my parents"), why("My parents", "are"), "Ota-onam oʻqituvchi."),
      t("a1tb-e1-q7", "It ___ cold today.", ["is"], hint("it"), why("It", "is"), "Bugun sovuq."),
      t("a1tb-e1-q8", "Aziz and Bobur ___ brothers.", ["are"], hint("Aziz and Bobur"), why("Aziz and Bobur", "are"), "Aziz va Bobur aka-uka."),
    ]),
    exercise("a1tb-e2", 2, ["Negative: isn't, aren't, 'm not", "Inkor: isn't, aren't, 'm not"], ["Pick the right negative.", "Toʻgʻri inkor shaklni tanlang."], [
      c("a1tb-e2-q1", "I ___ hungry.", ["'m not", "isn't", "aren't"], hint("I"), ["*I* → *am* → **I'm not**.", "*I* → *am* → **I'm not**."], "Men och emasman."),
      c("a1tb-e2-q2", "She ___ twelve.", ["isn't", "aren't", "'m not"], hint("she"), ["*she* → *is* → **isn't**.", "*she* → *is* → **isn't**."], "U oʻn ikki yoshda emas."),
      c("a1tb-e2-q3", "They ___ at home.", ["aren't", "isn't", "'m not"], hint("they"), ["*they* → *are* → **aren't**.", "*they* → *are* → **aren't**."], "Ular uyda emas."),
      c("a1tb-e2-q4", "It ___ big.", ["isn't", "aren't", "not"], hint("it"), ["*it* → *is* → **isn't**.", "*it* → *is* → **isn't**."], "U katta emas."),
      c("a1tb-e2-q5", "You ___ late.", ["aren't", "isn't", "not"], hint("you"), ["*you* → *are* → **aren't**.", "*you* → *are* → **aren't**."], "Siz kechikmadingiz."),
    ]),
    exercise("a1tb-e3", 3, ["Make it negative", "Inkor gap qiling"], ["Write the sentence with not.", "Gapni not bilan yozing."], [
      f("a1tb-e3-q1", "I am tired.", ["I'm not tired.", "I am not tired."], NEG, ["*am* + **not** → *I'm not tired.*", "*am* + **not** → *I'm not tired.*"], "Men charchamaganman."),
      f("a1tb-e3-q2", "He is at school.", ["He isn't at school.", "He is not at school.", "He's not at school."], NEG, ["*is* + **not** → *He isn't at school.*", "*is* + **not** → *He isn't at school.*"], "U maktabda emas."),
      f("a1tb-e3-q3", "We are from Samarkand.", ["We aren't from Samarkand.", "We are not from Samarkand.", "We're not from Samarkand."], NEG, ["*are* + **not**.", "*are* + **not**."], "Biz Samarqanddan emasmiz."),
      f("a1tb-e3-q4", "My phone is new.", ["My phone isn't new.", "My phone is not new."], NEG, ["*is* + **not**.", "*is* + **not**."], "Telefonim yangi emas."),
      f("a1tb-e3-q5", "They are happy.", ["They aren't happy.", "They are not happy.", "They're not happy."], NEG, ["*are* + **not**.", "*are* + **not**."], "Ular xursand emas."),
    ]),
    exercise("a1tb-e4", 4, ["Questions", "Soʻroq gaplar"], ["Put the words in order.", "Soʻzlarni tartib bilan qoʻying."], [
      o("a1tb-e4-q1", ["you", "Are", "a student", "?"], ["Are you a student?"], Q, ["*Are* first, then *you*.", "Avval *Are*, keyin *you*."], "Siz talabamisiz?"),
      o("a1tb-e4-q2", ["your name", "What", "is", "?"], ["What is your name?"], ["The question word comes first.", "Soʻroq soʻzi birinchi keladi."], ["*What* + *is* + *your name*?", "*What* + *is* + *your name*?"], "Ismingiz nima?"),
      o("a1tb-e4-q3", ["are", "Where", "from", "you", "?"], ["Where are you from?"], ["The question word comes first.", "Soʻroq soʻzi birinchi keladi."], ["*Where* + *are* + *you* + *from*?", "*Where* + *are* + *you* + *from*?"], "Siz qayerdansiz?"),
      o("a1tb-e4-q4", ["old", "How", "she", "is", "?"], ["How old is she?"], ["*How old* stays together, at the start.", "*How old* birga, boshida turadi."], ["*How old* + *is* + *she*?", "*How old* + *is* + *she*?"], "U necha yoshda?"),
      o("a1tb-e4-q5", ["at home", "Is", "your dad", "?"], ["Is your dad at home?"], Q, ["*Is* first, then *your dad*.", "Avval *Is*, keyin *your dad*."], "Dadangiz uydami?"),
    ]),
    exercise("a1tb-e5", 5, ["Short answers", "Qisqa javoblar"], ["Pick the right answer.", "Toʻgʻri javobni tanlang."], [
      c("a1tb-e5-q1", "Are you hungry? – Yes, ___.", ["I am", "you are", "I is"], ["You answer about yourself.", "Oʻzingiz haqingizda javob berasiz."], ["*Yes, I am.* The short form never comes at the end.", "*Yes, I am.* Qisqa shakl oxirida kelmaydi."], "Ochmisiz? – Ha."),
      c("a1tb-e5-q2", "Is Malika your sister? – No, ___.", ["she isn't", "she not", "I'm not"], ["Malika = she.", "Malika = she."], ["*No, she isn't.*", "*No, she isn't.*"], "Malika singlingizmi? – Yoʻq."),
      c("a1tb-e5-q3", "Are they from Khiva? – Yes, ___.", ["they are", "they is", "it is"], ["*they* + the same word.", "*they* + oʻsha soʻz."], ["*Yes, they are.*", "*Yes, they are.*"], "Ular Xivadanmi? – Ha."),
      c("a1tb-e5-q4", "Is it cold? – No, ___.", ["it isn't", "it not", "is not it"], ["*it* + *is* + *not*.", "*it* + *is* + *not*."], ["*No, it isn't.*", "*No, it isn't.*"], "Sovuqmi? – Yoʻq."),
    ]),
    exercise("a1tb-e6", 6, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a1tb-e6-q1", "I is twelve years old.", 1, ["am"], hint("I"), why("I", "am"), "Men oʻn ikki yoshdaman."),
      m("a1tb-e6-q2", "My friends is at the park.", 2, ["are"], hint("my friends"), why("My friends", "are"), "Doʻstlarim parkda."),
      m("a1tb-e6-q3", "You is very nice.", 1, ["are"], hint("you"), why("You", "are"), "Sen juda yoqimlisan."),
      m("a1tb-e6-q4", "She are from Namangan.", 1, ["is"], hint("she"), why("She", "is"), "U Namangandan."),
      rw("a1tb-e6-q5", "I have eleven years.", false, ["How do we say age in English?", "Ingliz tilida yosh qanday aytiladi?"], ["Age uses *be*: *I am eleven.*", "Yosh *be* bilan: *I am eleven.*"], "Men oʻn bir yoshdaman."),
      rw("a1tb-e6-q6", "My brother is a doctor.", true, ["*my brother* = he.", "*my brother* = he."], ["*he* → *is*. Right!", "*he* → *is*. Toʻgʻri!"], "Akam shifokor."),
    ]),
    exercise("a1tb-e7", 7, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a1tb-e7-q1", "Men Toshkentdanman.", ["I'm from Tashkent.", "I am from Tashkent."], ["*-man* → *am*.", "*-man* → *am*."], ["*I am from Tashkent.*", "*I am from Tashkent.*"], "I'm from Tashkent."),
      tl("a1tb-e7-q2", "U mening doʻstim.", ["He's my friend.", "He is my friend.", "She's my friend.", "She is my friend."], ["*U* is a man (he) or a woman (she).", "*U* – erkak (he) yoki ayol (she)."], ["*He / She is my friend.*", "*He / She is my friend.*"], "He / She is my friend."),
      tl("a1tb-e7-q3", "Biz charchaganmiz.", ["We're tired.", "We are tired."], ["*Biz* = *we*.", "*Biz* = *we*."], ["*We are tired.*", "*We are tired.*"], "We are tired."),
      tl("a1tb-e7-q4", "Siz talabamisiz?", ["Are you a student?"], Q, ["*Are you a student?*", "*Are you a student?*"], "Are you a student?"),
    ]),
  ],
};
