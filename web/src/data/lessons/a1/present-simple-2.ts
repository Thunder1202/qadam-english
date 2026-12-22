import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "./build";

/* A1 · Unit 6 · Present simple with he / she / it: the -s ending, doesn't, Does …? Builds on unit 5. */

const S: Pair = ["He, she or it? Then the verb needs an ending. Look at its last letters.", "He, she yoki it mi? Unda feʼlga qoʻshimcha kerak. Oxirgi harflariga qarang."];
const s = (v: string, out: string, how: [string, string]): Pair => [`*${v}* → **${out}** (${how[0]}).`, `*${v}* → **${out}** (${how[1]}).`];
const PLUS: [string, string] = ["+ s", "+ s"];
const ES: [string, string] = ["-ch, -sh, -s, -x, -o: + es", "-ch, -sh, -s, -x, -o: + es"];
const NEG: Pair = ["He / she / it: *doesn't* + the verb with no ending.", "He / she / it: *doesn't* + qoʻshimchasiz feʼl."];
const Q: Pair = ["He / she / it: the question starts with *Does*.", "He / she / it: soʻroq *Does* bilan boshlanadi."];

export const lesson: Lesson = {
  id: "a1-present-simple-2",
  n: 6,
  title: ["Present simple: he / she / it", "Hozirgi oddiy zamon: he / she / it"],
  summary: [
    "How to talk about another person's day and job: *My mum works at a hospital. She gets up at six.*",
    "Boshqa odamning kuni va ishi haqida gapirishni oʻrganasiz: *My mum works at a hospital. She gets up at six.*",
  ],
  glossary: { ending: "qoʻshimcha", job: "kasb, ish", "third person": "uchinchi shaxs (he, she, it)" },
  sections: [
    sec("what",
      p("In unit 5: *I work, you work, we work*. With **he, she, it** – one other person or thing – the verb gets **-s**: *she work**s***.",
        "5-darsda: *I work, you work, we work*. **he, she, it** bilan – bitta boshqa odam yoki narsa – feʼlga **-s** qoʻshiladi: *she work**s***."),
      ex("My dad **works** in an office.", "Dadam ofisda ishlaydi.", ["*My dad* = he → *works*.", "*My dad* = he → *works*."]),
      ex("Malika **gets** up at six.", "Malika soat oltida turadi.", ["*Malika* = she → *gets*.", "*Malika* = she → *gets*."])),
    sec("built",
      table(["Spelling the ending", "Qoʻshimchani yozish"], ["Rule · qoida", "Verb · feʼl", "He / she / it"], [
        ["most verbs: + s", "work, play, get", "works, plays, gets"], ["-ch, -sh, -s, -x, -o: + es", "watch, wash, go, do", "watches, washes, goes, does"], ["consonant + y: y → ies", "study, fly", "studies, flies"], ["special", "have", "**has**"]]),
      warn("*have* → **has**, not *haves*.", "*have* → **has**, *haves* emas.")),
    sec("forms",
      formula(["Negative and question", "Inkor va soʻroq"], [
        { form: "-", formula: "He / she / it + doesn't + verb", example: "She **doesn't eat** meat.", uz: "U goʻsht yemaydi." },
        { form: "?", formula: "Does + he / she / it + verb?", example: "**Does** he **play** chess?", uz: "U shaxmat oʻynaydimi?" }]),
      tip("The *-s* moves to *does*: *she works* → *she doesn't work*, *does she work?* – only one *-s*!", "*-s* *does* ga oʻtadi: *she works* → *she doesn't work*, *does she work?* – faqat bitta *-s*!")),
    sec("more",
      table(["Short answers", "Qisqa javoblar"], ["Question", "Yes", "No"], [["Does she like music?", "Yes, she does.", "No, she doesn't."], ["Does it work?", "Yes, it does.", "No, it doesn't."]]),
      p("Ask about jobs: *What does your mum do? – She's a nurse.*", "Kasb haqida soʻrang: *What does your mum do? – She's a nurse.*")),
    sec("exceptions",
      p("A name or *my sister, the dog, our teacher* = he / she / it → **-s**. *My parents, Aziz and Bobur* = they → no *-s*.", "Ism yoki *my sister, the dog, our teacher* = he / she / it → **-s**. *My parents, Aziz and Bobur* = they → *-s* yoʻq.")),
    sec("use",
      table(["Jobs", "Kasblar"], ["English", "Uzbek"], [["doctor", "shifokor"], ["nurse", "hamshira"], ["teacher", "oʻqituvchi"], ["driver", "haydovchi"], ["farmer", "dehqon, fermer"], ["police officer", "politsiyachi"]])),
    sec("signals",
      words(["every day", "har kuni"], ["work", "ishlamoq; ish"], ["job", "kasb, ish"], ["office", "ofis"], ["hospital", "kasalxona"], ["start", "boshlamoq"])),
    sec("uzbek",
      diff(["Uzbek: *u ishlaydi* – the ending *-di* for he / she / it.", "English: *she work**s*** – the ending *-s* for he / she / it.", "Uzbek *u* = he or she – choose the right one!"],
        ["Oʻzbekcha: *u ishlaydi* – he / she / it uchun *-di* qoʻshimchasi.", "Inglizcha: *she work**s*** – he / she / it uchun *-s* qoʻshimchasi.", "Oʻzbekcha *u* = he yoki she – toʻgʻrisini tanlang!"])),
    sec("mistakes",
      mistake("My brother play football.", "My brother **plays** football.", ["He → *-s*.", "He → *-s*."]),
      mistake("She doesn't likes tea.", "She doesn't **like** tea.", ["Only one *-s*: it is on *doesn't*.", "Faqat bitta *-s*: u *doesn't* da."]),
      mistake("Do he work here?", "**Does** he work here?", ["He → *Does*.", "He → *Does*."])),
    sec("summary",
      rule("He / she / it + verb-s (watches, goes, studies, has). Negative: doesn't + verb. Question: Does … + verb?",
        "He / she / it + feʼl-s (watches, goes, studies, has). Inkor: doesn't + feʼl. Soʻroq: Does … + feʼl?")),
  ],
  exercises: [
    exercise("a1p2-e1", 1, ["Add the ending", "Qoʻshimchani qoʻshing"], ["Write the verb with he / she / it.", "Feʼlni he / she / it bilan yozing."], [
      t("a1p2-e1-q1", "My mum ___ at a hospital. (work)", ["works"], S, s("work", "works", PLUS), "Onam kasalxonada ishlaydi."),
      t("a1p2-e1-q2", "Aziz ___ TV after school. (watch)", ["watches"], S, s("watch", "watches", ES), "Aziz maktabdan keyin televizor koʻradi."),
      t("a1p2-e1-q3", "She ___ to school by bus. (go)", ["goes"], S, s("go", "goes", ES), "U maktabga avtobusda boradi."),
      t("a1p2-e1-q4", "My brother ___ English at university. (study)", ["studies"], S, s("study", "studies", ["y → ies", "y → ies"]), "Akam universitetda ingliz tilini oʻrganadi."),
      t("a1p2-e1-q5", "Our teacher ___ a red car. (have)", ["has"], S, s("have", "has", ["special", "maxsus"]), "Oʻqituvchimizning qizil mashinasi bor."),
      t("a1p2-e1-q6", "Dad ___ his homework with me. (do)", ["does"], S, s("do", "does", ES), "Dadam men bilan uy vazifasini qiladi."),
      t("a1p2-e1-q7", "Malika ___ up at six o'clock. (get)", ["gets"], S, s("get", "gets", PLUS), "Malika soat oltida turadi."),
      t("a1p2-e1-q8", "The film ___ at seven. (start)", ["starts"], S, s("start", "starts", PLUS), "Film soat yettida boshlanadi."),
      t("a1p2-e1-q9", "My sister ___ the dishes after dinner. (wash)", ["washes"], S, s("wash", "washes", ES), "Singlim kechki ovqatdan keyin idish yuvadi."),
    ]),
    exercise("a1p2-e2", 2, ["-s or not?", "-s kerakmi?"], ["Pick the right verb.", "Toʻgʻri feʼlni tanlang."], [
      c("a1p2-e2-q1", "My parents ___ in Bukhara.", ["live", "lives", "living"], ["*My parents* = he / she, or they?", "*My parents* = he / she mi yoki they?"], ["They → no *-s*: **live**.", "They → *-s* yoʻq: **live**."], "Ota-onam Buxoroda yashaydi."),
      c("a1p2-e2-q2", "My grandfather ___ in the garden every day.", ["works", "work", "working"], ["*My grandfather* = he, she or they?", "*My grandfather* = he, she yoki they?"], ["He → **works**.", "He → **works**."], "Bobom har kuni bogʻda ishlaydi."),
      c("a1p2-e2-q3", "I ___ my teeth in the morning.", ["brush", "brushes", "brushs"], ["Is it he / she / it?", "Bu he / she / it mi?"], ["*I* → no ending: **brush**.", "*I* → qoʻshimcha yoʻq: **brush**."], "Men ertalab tishlarimni yuvaman."),
      c("a1p2-e2-q4", "The cat ___ under my bed.", ["sleeps", "sleep", "sleepes"], ["*The cat* = it.", "*The cat* = it."], ["It → **sleeps**.", "It → **sleeps**."], "Mushuk karavotim tagida uxlaydi."),
      c("a1p2-e2-q5", "Aziz and Bobur ___ chess on Fridays.", ["play", "plays", "playes"], ["Two people…", "Ikki kishi…"], ["They → **play**.", "They → **play**."], "Aziz va Bobur juma kunlari shaxmat oʻynashadi."),
    ]),
    exercise("a1p2-e3", 3, ["Negative", "Inkor"], ["Write the sentence with doesn't.", "Gapni doesn't bilan yozing."], [
      f("a1p2-e3-q1", "She eats meat.", ["She doesn't eat meat.", "She does not eat meat."], NEG, ["*doesn't* + *eat* (no *-s*).", "*doesn't* + *eat* (*-s* siz)."], "U goʻsht yemaydi."),
      f("a1p2-e3-q2", "My dad drives a taxi.", ["My dad doesn't drive a taxi.", "My dad does not drive a taxi."], NEG, ["*doesn't* + *drive*.", "*doesn't* + *drive*."], "Dadam taksi haydamaydi."),
      f("a1p2-e3-q3", "He watches TV at night.", ["He doesn't watch TV at night.", "He does not watch TV at night."], NEG, ["*doesn't* + *watch*.", "*doesn't* + *watch*."], "U kechasi televizor koʻrmaydi."),
      f("a1p2-e3-q4", "It has a garden.", ["It doesn't have a garden.", "It does not have a garden."], NEG, ["*has* → *doesn't have*.", "*has* → *doesn't have*."], "Unda bogʻ yoʻq."),
    ]),
    exercise("a1p2-e4", 4, ["Questions and short answers", "Savol va qisqa javoblar"], ["Put the words in order or pick the answer.", "Soʻzlarni tartib bilan qoʻying yoki javobni tanlang."], [
      o("a1p2-e4-q1", ["she", "Does", "music", "like", "?"], ["Does she like music?"], Q, ["*Does* + *she* + *like* …?", "*Does* + *she* + *like* …?"], "U musiqani yoqtiradimi?"),
      o("a1p2-e4-q2", ["your mum", "What", "do", "does", "?"], ["What does your mum do?"], ["*What* first, then *does*.", "Avval *What*, keyin *does*."], ["*What does your mum do?* = What is her job?", "*What does your mum do?* = Uning kasbi nima?"], "Onangiz nima ish qiladi?"),
      o("a1p2-e4-q3", ["start", "When", "school", "does", "?"], ["When does school start?"], ["*When* first, then *does*.", "Avval *When*, keyin *does*."], ["*When does school start?*", "*When does school start?*"], "Maktab qachon boshlanadi?"),
      c("a1p2-e4-q4", "Does he work in an office? – Yes, ___.", ["he does", "he works", "he is"], ["Answer with the word from the question.", "Savoldagi soʻz bilan javob bering."], ["*Yes, he does.*", "*Yes, he does.*"], "U ofisda ishlaydimi? – Ha."),
      c("a1p2-e4-q5", "Does your sister speak English? – No, ___.", ["she doesn't", "she don't", "she isn't"], ["She → does…", "She → does…"], ["*No, she doesn't.*", "*No, she doesn't.*"], "Opangiz inglizcha gapiradimi? – Yoʻq."),
    ]),
    exercise("a1p2-e5", 5, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a1p2-e5-q1", "My brother play the piano.", 2, ["plays"], S, s("play", "plays", PLUS), "Akam pianino chaladi."),
      m("a1p2-e5-q2", "She doesn't likes coffee.", 2, ["like"], NEG, ["Only one *-s*: *doesn't like*.", "Faqat bitta *-s*: *doesn't like*."], "U qahvani yoqtirmaydi."),
      m("a1p2-e5-q3", "Do your dad work on Saturdays?", 0, ["Does"], Q, ["*your dad* = he → *Does*.", "*your dad* = he → *Does*."], "Dadangiz shanba kunlari ishlaydimi?"),
      m("a1p2-e5-q4", "He gos to bed at ten.", 1, ["goes"], S, s("go", "goes", ES), "U soat oʻnda uxlashga yotadi."),
      rw("a1p2-e5-q5", "My aunt teaches maths.", true, S, ["*teach* → *teaches*. Right!", "*teach* → *teaches*. Toʻgʻri!"], "Xolam matematikadan dars beradi."),
    ]),
    exercise("a1p2-e6", 6, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a1p2-e6-q1", "Onam kasalxonada ishlaydi.", ["My mum works at a hospital.", "My mother works at a hospital.", "My mum works in a hospital.", "My mother works in a hospital."], S, ["*My mum works at a hospital.*", "*My mum works at a hospital.*"], "My mum works at a hospital."),
      tl("a1p2-e6-q2", "U (oʻgʻil bola) choy ichmaydi.", ["He doesn't drink tea.", "He does not drink tea."], NEG, ["*He doesn't drink tea.*", "*He doesn't drink tea.*"], "He doesn't drink tea."),
      tl("a1p2-e6-q3", "Singlingiz futbol oʻynaydimi?", ["Does your sister play football?"], Q, ["*Does your sister play football?*", "*Does your sister play football?*"], "Does your sister play football?"),
    ]),
  ],
};
