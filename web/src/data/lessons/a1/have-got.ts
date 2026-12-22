import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "./build";

/* A1 · Unit 2 · have got / has got, possessive 's. Builds on unit 1 (am / is / are). */

const hint = (s: string): Pair => [`Look at the subject: *${s}*. Is it he, she or it – or not?`, `Egaga qarang: *${s}*. Bu he, she yoki it mi – yoki yoʻqmi?`];
const why = (s: string, form: "have" | "has"): Pair => form === "has"
  ? [`*${s}* is one person or thing (he / she / it) → **has got**.`, `*${s}* – bitta odam yoki narsa (he / she / it) → **has got**.`]
  : [`*${s}* is I, you, we or they → **have got**.`, `*${s}* – I, you, we yoki they → **have got**.`];
const POSS: Pair = ["Whose is it? Put *'s* after the owner.", "Bu kimniki? Egasidan keyin *'s* qoʻying."];
const NEG: Pair = ["Put *not* between have / has and got.", "*not* ni have / has va got orasiga qoʻying."];

export const lesson: Lesson = {
  id: "a1-have-got",
  n: 2,
  title: ["have got / has got, possessive 's", "have got / has got (bor), egalik 's"],
  summary: [
    "How to say what you have – a brother, a cat, a phone – and whose something is: *Aziz's bag*.",
    "Sizda nima borligini – aka, mushuk, telefon – va biror narsa kimniki ekanini aytishni oʻrganasiz: *Aziz's bag*.",
  ],
  glossary: { owner: "egasi", possessive: "egalik", family: "oila", subject: "ega" },
  sections: [
    sec("what",
      p("Uzbek says *Mening akam bor*. English turns it round: *I **have got** a brother.* The person comes first, then *have got*.",
        "Oʻzbekcha *Mening akam bor* deymiz. Inglizchada aksincha: *I **have got** a brother.* Avval odam, keyin *have got*."),
      ex("I **have got** two sisters.", "Mening ikkita opam bor.", ["*I* → *have got*.", "*I* → *have got*."]),
      ex("Aziz **has got** a cat.", "Azizning mushugi bor.", ["One person → *has got*.", "Bitta odam → *has got*."])),
    sec("built",
      table(["have got or has got?", "have got yoki has got?"], ["Subject · ega", "Long · toʻliq", "Short · qisqa"], [
        ["I / you / we / they", "**have got**", "I've got"], ["he / she / it", "**has got**", "she's got"]]),
      formula(["The formula", "Formula"], [{ form: "+", formula: "Subject + have / has + got + thing", example: "My dad **has got** a car.", uz: "Dadamning mashinasi bor." }]),
      tip("Just like *is*: one person (he, she, it, a name) takes **has**.", "Xuddi *is* kabi: bitta odam (he, she, it, ism) **has** oladi.")),
    sec("forms",
      formula(["Negative and question", "Inkor va soʻroq"], [
        { form: "-", formula: "Subject + haven't / hasn't + got", example: "I **haven't got** a pet.", uz: "Mening uy hayvonim yoʻq." },
        { form: "?", formula: "Have / Has + subject + got …?", example: "**Has** she **got** a brother?", uz: "Uning akasi bormi?" }]),
      table(["Short answers", "Qisqa javoblar"], ["Question", "Yes", "No"], [["Have you got a pen?", "Yes, I have.", "No, I haven't."], ["Has he got a phone?", "Yes, he has.", "No, he hasn't."]])),
    sec("more",
      p("Whose is it? English adds **'s** to the owner: *Malika's book* = *Malikaning kitobi*.", "Bu kimniki? Inglizchada egasiga **'s** qoʻshiladi: *Malika's book* = *Malikaning kitobi*."),
      ex("This is **my mum's** phone.", "Bu onamning telefoni.", ["*mum* + *'s*.", "*mum* + *'s*."]),
      table(["my, your, his, her…", "mening, sening, uning…"], ["I", "you", "he", "she", "we", "they"], [["my", "your", "his", "her", "our", "their"]])),
    sec("exceptions",
      p("More than one owner ending in *-s*: add only the apostrophe – *my parents' house*.", "Bir nechta egasi *-s* bilan tugasa, faqat apostrof qoʻshiladi – *my parents' house*."),
      warn("*his* is for a man or boy, *her* for a woman or girl. Uzbek *uning* is both!", "*his* – erkak yoki oʻgʻil bola uchun, *her* – ayol yoki qiz uchun. Oʻzbekcha *uning* ikkalasi ham!")),
    sec("use",
      table(["We use have got for…", "have got ni quyidagilar uchun ishlatamiz…"], ["Use · ishlatilishi", "Example · misol"], [
        ["family · oila", "I've got a little brother."], ["things · narsalar", "She's got a new bag."], ["pets · uy hayvonlari", "We've got a dog."], ["looks · tashqi koʻrinish", "He's got brown eyes."]])),
    sec("signals",
      words(["mother · mum", "ona"], ["father · dad", "ota"], ["brother", "aka / uka"], ["sister", "opa / singil"], ["parents", "ota-ona"], ["cousin", "amakivachcha / xolavachcha"])),
    sec("uzbek",
      diff(["Uzbek: *Mening mushugim bor* – the thing is the subject.", "English: *I have got a cat* – the person is the subject.", "Uzbek *uning* = English *his* or *her*."],
        ["Oʻzbekcha: *Mening mushugim bor* – narsa ega boʻladi.", "Inglizcha: *I have got a cat* – odam ega boʻladi.", "Oʻzbekcha *uning* = inglizcha *his* yoki *her*."])),
    sec("mistakes",
      mistake("She have got a cat.", "She **has** got a cat.", ["*she* → *has*.", "*she* → *has*."]),
      mistake("My brother name is Bobur.", "My **brother's** name is Bobur.", ["The owner needs *'s*.", "Egaga *'s* kerak."]),
      mistake("Malika is my sister. His name is nice.", "**Her** name is nice.", ["A girl → *her*.", "Qiz → *her*."])),
    sec("summary",
      rule("I / you / we / they have got · he / she / it has got. Negative: haven't / hasn't got. Owner + 's: Aziz's bag.",
        "I / you / we / they have got · he / she / it has got. Inkor: haven't / hasn't got. Ega + 's: Aziz's bag.")),
  ],
  exercises: [
    exercise("a1hg-e1", 1, ["have or has", "have yoki has"], ["Write have or has.", "have yoki has ni yozing."], [
      t("a1hg-e1-q1", "I ___ got a sister.", ["have"], hint("I"), why("I", "have"), "Mening opam bor."),
      t("a1hg-e1-q2", "My dad ___ got a car.", ["has"], hint("my dad"), why("My dad", "has"), "Dadamning mashinasi bor."),
      t("a1hg-e1-q3", "We ___ got a big family.", ["have"], hint("we"), why("We", "have"), "Bizning oilamiz katta."),
      t("a1hg-e1-q4", "Malika ___ got a new phone.", ["has"], hint("Malika"), why("Malika", "has"), "Malikaning yangi telefoni bor."),
      t("a1hg-e1-q5", "They ___ got two cats.", ["have"], hint("they"), why("They", "have"), "Ularning ikkita mushugi bor."),
      t("a1hg-e1-q6", "It ___ got four legs.", ["has"], hint("it"), why("It", "has"), "Uning toʻrtta oyogʻi bor."),
      t("a1hg-e1-q7", "You ___ got a nice bag.", ["have"], hint("you"), why("You", "have"), "Sumkang chiroyli ekan."),
      t("a1hg-e1-q8", "My grandma ___ got a garden.", ["has"], hint("my grandma"), why("My grandma", "has"), "Buvimning bogʻi bor."),
    ]),
    exercise("a1hg-e2", 2, ["Negative", "Inkor"], ["Write the sentence with not.", "Gapni not bilan yozing."], [
      f("a1hg-e2-q1", "I have got a dog.", ["I haven't got a dog.", "I have not got a dog."], NEG, ["*have* + **not** + *got*.", "*have* + **not** + *got*."], "Mening itim yoʻq."),
      f("a1hg-e2-q2", "She has got a brother.", ["She hasn't got a brother.", "She has not got a brother."], NEG, ["*has* + **not** + *got*.", "*has* + **not** + *got*."], "Uning akasi yoʻq."),
      f("a1hg-e2-q3", "We have got a computer.", ["We haven't got a computer.", "We have not got a computer."], NEG, ["*have* + **not** + *got*.", "*have* + **not** + *got*."], "Bizda kompyuter yoʻq."),
      f("a1hg-e2-q4", "Bobur has got a bike.", ["Bobur hasn't got a bike.", "Bobur has not got a bike."], NEG, ["*has* + **not** + *got*.", "*has* + **not** + *got*."], "Boburning velosipedi yoʻq."),
    ]),
    exercise("a1hg-e3", 3, ["Questions and answers", "Savol va javoblar"], ["Pick the right words.", "Toʻgʻri soʻzlarni tanlang."], [
      c("a1hg-e3-q1", "___ you got a pen?", ["Have", "Has", "Are"], hint("you"), why("you", "have"), "Ruchkang bormi?"),
      c("a1hg-e3-q2", "___ your sister got a phone?", ["Has", "Have", "Is"], hint("your sister"), why("Your sister", "has"), "Opangning telefoni bormi?"),
      c("a1hg-e3-q3", "Have you got a brother? – Yes, ___.", ["I have", "I has", "I am"], ["Answer with the same word as the question.", "Savoldagi soʻz bilan javob bering."], ["*Yes, I have.*", "*Yes, I have.*"], "Akang bormi? – Ha."),
      c("a1hg-e3-q4", "Has he got a cat? – No, ___.", ["he hasn't", "he haven't", "he isn't"], hint("he"), ["*No, he hasn't.*", "*No, he hasn't.*"], "Uning mushugi bormi? – Yoʻq."),
      o("a1hg-e3-q5", ["got", "Have", "any cousins", "they", "?"], ["Have they got any cousins?"], ["*Have* first, *got* after the subject.", "*Have* birinchi, *got* egadan keyin."], ["*Have* + *they* + *got* + …?", "*Have* + *they* + *got* + …?"], "Ularning amakivachchalari bormi?"),
    ]),
    exercise("a1hg-e4", 4, ["Whose is it? ('s)", "Bu kimniki? ('s)"], ["Write the owner with 's.", "Egasini 's bilan yozing."], [
      t("a1hg-e4-q1", "This is ___ bag. (Aziz)", ["Aziz's"], POSS, ["*Aziz* + **'s**.", "*Aziz* + **'s**."], "Bu Azizning sumkasi."),
      t("a1hg-e4-q2", "That is my ___ car. (dad)", ["dad's"], POSS, ["*dad* + **'s**.", "*dad* + **'s**."], "Bu dadamning mashinasi."),
      t("a1hg-e4-q3", "My ___ name is Dilnoza. (mum)", ["mum's"], POSS, ["*mum* + **'s**.", "*mum* + **'s**."], "Onamning ismi Dilnoza."),
      t("a1hg-e4-q4", "Where is ___ book? (Malika)", ["Malika's"], POSS, ["*Malika* + **'s**.", "*Malika* + **'s**."], "Malikaning kitobi qayerda?"),
    ]),
    exercise("a1hg-e5", 5, ["his, her, my…", "his, her, my…"], ["Pick the right word.", "Toʻgʻri soʻzni tanlang."], [
      c("a1hg-e5-q1", "This is Bobur. ___ sister is ten.", ["His", "Her", "Your"], ["Bobur is a boy.", "Bobur – oʻgʻil bola."], ["A boy → **his**.", "Oʻgʻil bola → **his**."], "Bu Bobur. Uning singlisi oʻn yoshda."),
      c("a1hg-e5-q2", "This is Nodira. ___ brother is a doctor.", ["Her", "His", "Their"], ["Nodira is a girl.", "Nodira – qiz."], ["A girl → **her**.", "Qiz → **her**."], "Bu Nodira. Uning akasi shifokor."),
      c("a1hg-e5-q3", "We live in Andijan. ___ house is big.", ["Our", "We", "Their"], ["*we* → ?", "*we* → ?"], ["*we* → **our**.", "*we* → **our**."], "Biz Andijonda yashaymiz. Uyimiz katta."),
      c("a1hg-e5-q4", "My parents are teachers. ___ school is near.", ["Their", "They", "Our"], ["*my parents* = they.", "*my parents* = they."], ["*they* → **their**.", "*they* → **their**."], "Ota-onam oʻqituvchi. Ularning maktabi yaqin."),
    ]),
    exercise("a1hg-e6", 6, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a1hg-e6-q1", "My brother have got a bike.", 2, ["has"], hint("my brother"), why("My brother", "has"), "Akamning velosipedi bor."),
      m("a1hg-e6-q2", "They has got a garden.", 1, ["have"], hint("they"), why("They", "have"), "Ularning bogʻi bor."),
      m("a1hg-e6-q3", "This is Aziz. Her bag is red.", 3, ["His"], ["Aziz is a boy.", "Aziz – oʻgʻil bola."], ["A boy → *his*.", "Oʻgʻil bola → *his*."], "Bu Aziz. Uning sumkasi qizil."),
      rw("a1hg-e6-q4", "My sister's name is Zarina.", true, POSS, ["*sister* + *'s* + *name*. Right!", "*sister* + *'s* + *name*. Toʻgʻri!"], "Singlimning ismi Zarina."),
      rw("a1hg-e6-q5", "She hasn't got not a pet.", false, ["How many *not*s?", "Nechta *not* bor?"], ["One *not* is enough: *She hasn't got a pet.*", "Bitta *not* yetadi: *She hasn't got a pet.*"], "Uning uy hayvoni yoʻq."),
    ]),
    exercise("a1hg-e7", 7, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a1hg-e7-q1", "Mening ikkita akam bor.", ["I have got two brothers.", "I've got two brothers.", "I have two brothers."], ["The person comes first: *I …*", "Avval odam: *I …*"], ["*I have got two brothers.*", "*I have got two brothers.*"], "I have got two brothers."),
      tl("a1hg-e7-q2", "Uning (qizning) mushugi bor.", ["She has got a cat.", "She's got a cat.", "She has a cat."], ["A girl → *she*.", "Qiz → *she*."], ["*She has got a cat.*", "*She has got a cat.*"], "She has got a cat."),
      tl("a1hg-e7-q3", "Bu dadamning telefoni.", ["This is my dad's phone.", "It is my dad's phone.", "It's my dad's phone."], POSS, ["*my dad's phone*.", "*my dad's phone*."], "This is my dad's phone."),
      tl("a1hg-e7-q4", "Bizda kompyuter yoʻq.", ["We haven't got a computer.", "We have not got a computer.", "We don't have a computer."], NEG, ["*We haven't got a computer.*", "*We haven't got a computer.*"], "We haven't got a computer."),
    ]),
  ],
};
