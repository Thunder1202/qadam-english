import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "./build";

/* A1 · Unit 8 · Question words with do / does, and always / usually / often / sometimes / never. Builds on units 5–7. */

const QW: Pair = ["Question word + do / does + subject + verb?", "Soʻroq soʻzi + do / does + ega + feʼl?"];
const DD: Pair = ["Is the subject he / she / it, or I / you / we / they?", "Ega he / she / it mi yoki I / you / we / they mi?"];
const POS: Pair = ["The frequency word goes before the main verb – but after *am / is / are*.", "Takrorlik soʻzi asosiy feʼldan oldin keladi – lekin *am / is / are* dan keyin."];

export const lesson: Lesson = {
  id: "a1-questions-frequency",
  n: 8,
  title: ["Questions with do / does, always / never", "do / does bilan savollar, always / never"],
  summary: [
    "How to ask *What*, *Where*, *When* questions about every day, and say how often you do things: *I always walk to school.*",
    "Har kungi ishlar haqida *What*, *Where*, *When* savollarini berish va ishni qanchalik tez-tez qilishingizni aytishni oʻrganasiz: *I always walk to school.*",
  ],
  glossary: { "question word": "soʻroq soʻzi", "how often": "qanchalik tez-tez", timetable: "dars jadvali", subject: "fan; ega" },
  sections: [
    sec("what",
      p("In units 5–6 you asked yes / no questions: *Do you like maths?* Now put a **question word** in front: ***What** do you like?*",
        "5–6-darslarda ha / yoʻq savollarini berdingiz: *Do you like maths?* Endi oldiga **soʻroq soʻzi** qoʻying: ***What** do you like?*"),
      ex("**Where** do you live?", "Qayerda yashaysiz?", ["*Where* + *do* + *you* + *live*?", "*Where* + *do* + *you* + *live*?"]),
      ex("**When** does school start?", "Maktab qachon boshlanadi?", ["*school* = it → *does*.", "*school* = it → *does*."])),
    sec("built",
      formula(["The formula", "Formula"], [{ form: "?", formula: "Question word + do / does + subject + verb?", example: "**What time does** your dad **get** up?", uz: "Dadangiz soat nechada turadi?" }]),
      table(["Question words", "Soʻroq soʻzlari"], ["English", "Uzbek"], [["What", "nima"], ["What time", "soat nechada"], ["Where", "qayerda"], ["When", "qachon"], ["Who", "kim"], ["Why", "nega"], ["How", "qanday"], ["How often", "qanchalik tez-tez"]])),
    sec("forms",
      table(["How often?", "Qanchalik tez-tez?"], ["Word · soʻz", "Uzbek", "%"], [["always", "doim", "100%"], ["usually", "odatda", "80%"], ["often", "tez-tez", "60%"], ["sometimes", "baʼzan", "40%"], ["never", "hech qachon", "0%"]]),
      formula(["Where does it go?", "U qayerda turadi?"], [
        { form: "+", formula: "Subject + always / never … + verb", example: "I **always** walk to school.", uz: "Men doim maktabga piyoda boraman." },
        { form: "+", formula: "Subject + am / is / are + always / never …", example: "She **is never** late.", uz: "U hech qachon kechikmaydi." }])),
    sec("more",
      p("*never* is already negative. Don't add *don't*: *I never eat fish.*", "*never* oʻzi inkor. *don't* qoʻshmang: *I never eat fish.*"),
      p("Answer *How often…?* with a frequency word or *every day / once a week*.", "*How often…?* ga takrorlik soʻzi yoki *every day / once a week* bilan javob bering.")),
    sec("exceptions",
      warn("*Who* asking about the subject has no *do*: *Who lives here?* (not *Who does live here?*)", "Egani soʻraydigan *Who* da *do* boʻlmaydi: *Who lives here?* (*Who does live here?* emas)")),
    sec("use",
      table(["School words", "Maktab soʻzlari"], ["English", "Uzbek"], [["subject", "fan"], ["timetable", "dars jadvali"], ["lesson", "dars"], ["break", "tanaffus"], ["class", "sinf"], ["test", "test, nazorat ishi"]])),
    sec("signals",
      words(["always", "doim"], ["usually", "odatda"], ["often", "tez-tez"], ["sometimes", "baʼzan"], ["never", "hech qachon"], ["every day", "har kuni"])),
    sec("uzbek",
      diff(["Uzbek: *Qayerda yashaysiz?* – the question word can sit anywhere.", "English: ***Where** do you live?* – the question word is always first, then *do / does*.", "Uzbek *hech qachon … -ma-* has two negatives; English *never* has one."],
        ["Oʻzbekcha: *Qayerda yashaysiz?* – soʻroq soʻzi har joyda turishi mumkin.", "Inglizcha: ***Where** do you live?* – soʻroq soʻzi doim birinchi, keyin *do / does*.", "Oʻzbekcha *hech qachon … -ma-* da ikki inkor bor; inglizcha *never* da bitta."])),
    sec("mistakes",
      mistake("Where you live?", "Where **do** you live?", ["Don't forget *do*.", "*do* ni unutmang."]),
      mistake("I don't never eat fish.", "I **never** eat fish.", ["*never* is enough.", "*never* yetarli."]),
      mistake("I go always to school by bus.", "I **always go** to school by bus.", ["Frequency word before the verb.", "Takrorlik soʻzi feʼldan oldin."])),
    sec("summary",
      rule("Question word + do / does + subject + verb? always / usually / often / sometimes / never go before the verb, after am / is / are.",
        "Soʻroq soʻzi + do / does + ega + feʼl? always / usually / often / sometimes / never feʼldan oldin, am / is / are dan keyin keladi.")),
  ],
  exercises: [
    exercise("a1qf-e1", 1, ["do or does", "do yoki does"], ["Write do or does.", "do yoki does ni yozing."], [
      t("a1qf-e1-q1", "Where ___ you live?", ["do"], DD, ["*you* → **do**.", "*you* → **do**."], "Qayerda yashaysiz?"),
      t("a1qf-e1-q2", "What time ___ school start?", ["does"], DD, ["*school* = it → **does**.", "*school* = it → **does**."], "Maktab soat nechada boshlanadi?"),
      t("a1qf-e1-q3", "What ___ your sister do after school?", ["does"], DD, ["*your sister* = she → **does**.", "*your sister* = she → **does**."], "Singlingiz maktabdan keyin nima qiladi?"),
      t("a1qf-e1-q4", "When ___ they have lunch?", ["do"], DD, ["*they* → **do**.", "*they* → **do**."], "Ular qachon tushlik qilishadi?"),
      t("a1qf-e1-q5", "How ___ your dad go to work?", ["does"], DD, ["*your dad* = he → **does**.", "*your dad* = he → **does**."], "Dadangiz ishga qanday boradi?"),
      t("a1qf-e1-q6", "Why ___ you like maths?", ["do"], DD, ["*you* → **do**.", "*you* → **do**."], "Nega matematikani yoqtirasiz?"),
      t("a1qf-e1-q7", "How often ___ she visit her grandma?", ["does"], DD, ["*she* → **does**.", "*she* → **does**."], "U buvisinikiga qanchalik tez-tez boradi?"),
    ]),
    exercise("a1qf-e2", 2, ["Question words", "Soʻroq soʻzlari"], ["Pick the right question word.", "Toʻgʻri soʻroq soʻzini tanlang."], [
      c("a1qf-e2-q1", "___ do you live? – In Namangan.", ["Where", "When", "What"], ["The answer is a place.", "Javob – joy."], ["A place → **Where**.", "Joy → **Where**."], "Qayerda yashaysiz? – Namanganda."),
      c("a1qf-e2-q2", "___ does the film start? – At seven.", ["What time", "Where", "Who"], ["The answer is a clock time.", "Javob – soat."], ["Clock time → **What time**.", "Soat → **What time**."], "Film soat nechada boshlanadi? – Yettida."),
      c("a1qf-e2-q3", "___ do you play chess? – Once a week.", ["How often", "How", "When time"], ["The answer says how many times.", "Javob necha marta ekanini aytadi."], ["**How often** = qanchalik tez-tez.", "**How often** = qanchalik tez-tez."], "Qanchalik tez-tez shaxmat oʻynaysiz? – Haftada bir marta."),
      c("a1qf-e2-q4", "___ do you go to school? – By bus.", ["How", "Where", "Why"], ["The answer says the way.", "Javob usulni aytadi."], ["The way → **How**.", "Usul → **How**."], "Maktabga qanday borasiz? – Avtobusda."),
      c("a1qf-e2-q5", "___ is your English teacher? – Mrs Rahimova.", ["Who", "What", "Where"], ["The answer is a person.", "Javob – odam."], ["A person → **Who**.", "Odam → **Who**."], "Ingliz tili oʻqituvchingiz kim? – Rahimova opa."),
    ]),
    exercise("a1qf-e3", 3, ["Make a question", "Savol tuzing"], ["Put the words in order.", "Soʻzlarni tartib bilan qoʻying."], [
      o("a1qf-e3-q1", ["do", "What", "you", "after school", "do", "?"], ["What do you do after school?"], QW, ["*What* + *do* + *you* + *do* …?", "*What* + *do* + *you* + *do* …?"], "Maktabdan keyin nima qilasiz?"),
      o("a1qf-e3-q2", ["your brother", "Where", "work", "does", "?"], ["Where does your brother work?"], QW, ["*Where* + *does* + *your brother* + *work*?", "*Where* + *does* + *your brother* + *work*?"], "Akangiz qayerda ishlaydi?"),
      o("a1qf-e3-q3", ["you", "How often", "swim", "do", "?"], ["How often do you swim?"], QW, ["*How often* + *do* + *you* + *swim*?", "*How often* + *do* + *you* + *swim*?"], "Qanchalik tez-tez suzasiz?"),
    ]),
    exercise("a1qf-e4", 4, ["always, sometimes, never", "always, sometimes, never"], ["Put the words in order.", "Soʻzlarni tartib bilan qoʻying."], [
      o("a1qf-e4-q1", ["always", "I", "walk", "to school"], ["I always walk to school."], POS, ["*always* before *walk*.", "*always* *walk* dan oldin."], "Men doim maktabga piyoda boraman."),
      o("a1qf-e4-q2", ["late", "is", "She", "never"], ["She is never late."], POS, ["After *is*: *She is never late.*", "*is* dan keyin: *She is never late.*"], "U hech qachon kechikmaydi."),
      o("a1qf-e4-q3", ["play", "We", "sometimes", "chess"], ["We sometimes play chess.", "Sometimes we play chess."], POS, ["*sometimes* before *play*.", "*sometimes* *play* dan oldin."], "Biz baʼzan shaxmat oʻynaymiz."),
      o("a1qf-e4-q4", ["usually", "My dad", "gets up", "at six"], ["My dad usually gets up at six."], POS, ["*usually* before *gets up*.", "*usually* *gets up* dan oldin."], "Dadam odatda soat oltida turadi."),
      c("a1qf-e4-q5", "I eat fish. (0%)", ["I never eat fish.", "I don't never eat fish.", "I eat never fish."], ["0% = ?", "0% = ?"], ["**never**, with no *don't*.", "**never**, *don't* siz."], "Men hech qachon baliq yemayman."),
      c("a1qf-e4-q6", "He is tired. (40%)", ["He is sometimes tired.", "He sometimes is tired.", "Sometimes is he tired."], POS, ["After *is*: *He is sometimes tired.*", "*is* dan keyin: *He is sometimes tired.*"], "U baʼzan charchaydi."),
    ]),
    exercise("a1qf-e5", 5, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a1qf-e5-q1", "Where do your sister study?", 1, ["does"], DD, ["*your sister* = she → *does*.", "*your sister* = she → *does*."], "Singlingiz qayerda oʻqiydi?"),
      m("a1qf-e5-q2", "What time does the lesson starts?", 5, ["start"], ["After *does* the verb has no *-s*.", "*does* dan keyin feʼl *-s* siz."], ["*does* + *start*.", "*does* + *start*."], "Dars soat nechada boshlanadi?"),
      rw("a1qf-e5-q3", "I usually have breakfast at seven.", true, POS, ["*usually* before *have*. Right!", "*usually* *have* dan oldin. Toʻgʻri!"], "Men odatda soat yettida nonushta qilaman."),
      rw("a1qf-e5-q4", "Where you go on Saturdays?", false, QW, ["*do* is missing: *Where do you go…?*", "*do* yoʻq: *Where do you go…?*"], "Shanba kunlari qayerga borasiz?"),
      rw("a1qf-e5-q5", "She never is late.", false, POS, ["With *is*, the frequency word comes after: *She is never late.*", "*is* bilan takrorlik soʻzi keyin keladi: *She is never late.*"], "U hech qachon kechikmaydi."),
      m("a1qf-e5-q6", "When does your mum gets up?", 4, ["get"], ["After *does* the verb has no *-s*.", "*does* dan keyin feʼl *-s* siz."], ["*does* + *get up*.", "*does* + *get up*."], "Onangiz qachon turadi?"),
    ]),
    exercise("a1qf-e6", 6, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a1qf-e6-q1", "Qayerda yashaysiz?", ["Where do you live?"], QW, ["*Where do you live?*", "*Where do you live?*"], "Where do you live?"),
      tl("a1qf-e6-q2", "Men hech qachon kechikmayman.", ["I am never late.", "I'm never late."], POS, ["*I am never late.*", "*I am never late.*"], "I'm never late."),
      tl("a1qf-e6-q3", "U (oʻgʻil bola) baʼzan futbol oʻynaydi.", ["He sometimes plays football.", "Sometimes he plays football."], POS, ["*He sometimes plays football.*", "*He sometimes plays football.*"], "He sometimes plays football."),
    ]),
  ],
};
