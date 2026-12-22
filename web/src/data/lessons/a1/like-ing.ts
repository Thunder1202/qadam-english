import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "./build";

/* A1 · Unit 10 · love / like / don't mind / don't like / hate + -ing. Builds on units 5–7. */

const ING: Pair = ["After *love / like / hate* the next verb takes *-ing*. Look at its last letters.", "*love / like / hate* dan keyin keladigan feʼl *-ing* oladi. Oxirgi harflariga qarang."];
const ing = (v: string, out: string, how: [string, string]): Pair => [`*${v}* → **${out}** (${how[0]}).`, `*${v}* → **${out}** (${how[1]}).`];
const PLUS: [string, string] = ["+ ing", "+ ing"];
const E: [string, string] = ["drop the *e*, + ing", "*e* tushadi, + ing"];
const DBL: [string, string] = ["short word, one vowel + one consonant: double it", "qisqa soʻz, bitta unli + bitta undosh: ikkilanadi"];
const LIKE: Pair = ["He / she / it → *likes*; I / you / we / they → *like*.", "He / she / it → *likes*; I / you / we / they → *like*."];

export const lesson: Lesson = {
  id: "a1-like-ing",
  n: 10,
  title: ["love / like / hate + -ing", "love / like / hate + -ing (…ishni yoqtirmoq)"],
  summary: [
    "How to talk about hobbies and free time: *I love playing football, but I hate getting up early.*",
    "Qiziqishlar va boʻsh vaqt haqida gapirishni oʻrganasiz: *I love playing football, but I hate getting up early.*",
  ],
  glossary: { hobby: "qiziqish, sevimli mashgʻulot", "free time": "boʻsh vaqt", activity: "mashgʻulot" },
  sections: [
    sec("what",
      p("In unit 7 you liked things: *I like plov.* Now you like **doing** things: *I like **reading**.* The second verb takes **-ing**.",
        "7-darsda narsalarni yoqtirdingiz: *I like plov.* Endi biror ish **qilishni** yoqtirasiz: *I like **reading**.* Ikkinchi feʼl **-ing** oladi."),
      ex("I **love playing** football.", "Men futbol oʻynashni juda yaxshi koʻraman.", ["*love* + *playing*.", "*love* + *playing*."]),
      ex("My sister **hates getting** up early.", "Singlim erta turishni yomon koʻradi.", ["*hates* + *getting*.", "*hates* + *getting*."])),
    sec("built",
      table(["How much?", "Qanchalik?"], ["", "English", "Uzbek"], [["😍", "love", "juda yaxshi koʻraman"], ["🙂", "like / enjoy", "yoqtiraman"], ["😐", "don't mind", "qarshi emasman"], ["🙁", "don't like", "yoqtirmayman"], ["😡", "hate", "yomon koʻraman"]]),
      formula(["The formula", "Formula"], [{ form: "+", formula: "Subject + love / like / hate + verb-ing", example: "We **like swimming** in summer.", uz: "Biz yozda suzishni yoqtiramiz." }])),
    sec("forms",
      table(["Spelling -ing", "-ing ni yozish"], ["Rule · qoida", "Verb · feʼl", "-ing"], [["most verbs: + ing", "read, play, watch", "reading, playing, watching"], ["-e at the end: drop it", "dance, ride, make", "dancing, riding, making"], ["one vowel + one consonant: double", "swim, run, sit, shop", "swimming, running, sitting, shopping"]]),
      warn("Don't double *w, x, y*: *playing*, *fixing*, *drawing*.", "*w, x, y* ikkilanmaydi: *playing*, *fixing*, *drawing*.")),
    sec("more",
      formula(["Negative and question", "Inkor va soʻroq"], [
        { form: "-", formula: "don't / doesn't like + verb-ing", example: "He **doesn't like doing** homework.", uz: "U uy vazifasini qilishni yoqtirmaydi." },
        { form: "?", formula: "Do / Does … like + verb-ing?", example: "**Do** you **like cooking**?", uz: "Ovqat pishirishni yoqtirasizmi?" }]),
      p("Keep a talk going: *I love drawing. **What about you?***", "Suhbatni davom ettiring: *I love drawing. **What about you?***")),
    sec("exceptions",
      p("*I'd like to…* (= I want to) is different: *I'd like **to** go to the park now.* Unit 7 had *I'd like some tea*.", "*I'd like to…* (= xohlardim) boshqa: *I'd like **to** go to the park now.* 7-darsda *I'd like some tea* bor edi.")),
    sec("use",
      table(["Free time", "Boʻsh vaqt"], ["English", "Uzbek"], [["listening to music", "musiqa tinglash"], ["watching films", "film koʻrish"], ["playing computer games", "kompyuter oʻyinlari oʻynash"], ["reading books", "kitob oʻqish"], ["going shopping", "xarid qilish"], ["meeting friends", "doʻstlar bilan uchrashish"]])),
    sec("signals",
      words(["hobby", "qiziqish"], ["free time", "boʻsh vaqt"], ["weekend", "dam olish kunlari"], ["bored", "zerikkan"], ["What about you?", "Siz-chi?"], ["really", "juda, rostdan"])),
    sec("uzbek",
      diff(["Uzbek: *oʻynashni yoqtiraman* – *-ish* + *-ni*.", "English: *I like play**ing*** – *-ing*, no extra word.", "Uzbek *yoqtiraman* comes last; English *like* comes before the activity."],
        ["Oʻzbekcha: *oʻynashni yoqtiraman* – *-ish* + *-ni*.", "Inglizcha: *I like play**ing*** – *-ing*, qoʻshimcha soʻz yoʻq.", "Oʻzbekcha *yoqtiraman* oxirida; inglizcha *like* mashgʻulotdan oldin."])),
    sec("mistakes",
      mistake("I like play chess.", "I like **playing** chess.", ["After *like*: *-ing*.", "*like* dan keyin: *-ing*."]),
      mistake("She love dancing.", "She **loves** dancing.", ["She → *-s*.", "She → *-s*."]),
      mistake("I hate geting up early.", "I hate **getting** up early.", ["*get* → *getting* (double *t*).", "*get* → *getting* (*t* ikkilanadi)."])),
    sec("summary",
      rule("love / like / don't mind / don't like / hate + verb-ing. Spelling: reading, dancing, swimming.",
        "love / like / don't mind / don't like / hate + feʼl-ing. Yozilishi: reading, dancing, swimming.")),
  ],
  exercises: [
    exercise("a1li-e1", 1, ["Write the -ing form", "-ing shaklini yozing"], ["Write the verb with -ing.", "Feʼlni -ing bilan yozing."], [
      t("a1li-e1-q1", "I love ___ books. (read)", ["reading"], ING, ing("read", "reading", PLUS), "Men kitob oʻqishni juda yaxshi koʻraman."),
      t("a1li-e1-q2", "She likes ___ . (dance)", ["dancing"], ING, ing("dance", "dancing", E), "U raqsga tushishni yoqtiradi."),
      t("a1li-e1-q3", "We love ___ in the sea. (swim)", ["swimming"], ING, ing("swim", "swimming", DBL), "Biz dengizda suzishni juda yaxshi koʻramiz."),
      t("a1li-e1-q4", "My dad hates ___ . (shop)", ["shopping"], ING, ing("shop", "shopping", DBL), "Dadam xarid qilishni yomon koʻradi."),
      t("a1li-e1-q5", "I don't like ___ my room. (clean)", ["cleaning"], ING, ing("clean", "cleaning", PLUS), "Men xonamni tozalashni yoqtirmayman."),
      t("a1li-e1-q6", "They like ___ their bikes. (ride)", ["riding"], ING, ing("ride", "riding", E), "Ular velosiped haydashni yoqtiradi."),
      t("a1li-e1-q7", "My brother loves ___ . (run)", ["running"], ING, ing("run", "running", DBL), "Akam yugurishni juda yaxshi koʻradi."),
      t("a1li-e1-q8", "Do you like ___ games? (play)", ["playing"], ING, ing("play", "playing", ["*y* is not doubled, + ing", "*y* ikkilanmaydi, + ing"]), "Oʻyin oʻynashni yoqtirasizmi?"),
      t("a1li-e1-q9", "I hate ___ up early. (get)", ["getting"], ING, ing("get", "getting", DBL), "Men erta turishni yomon koʻraman."),
    ]),
    exercise("a1li-e2", 2, ["like or likes", "like yoki likes"], ["Pick the right words.", "Toʻgʻri soʻzlarni tanlang."], [
      c("a1li-e2-q1", "My sister ___ drawing.", ["loves", "love", "loving"], LIKE, ["She → **loves**.", "She → **loves**."], "Singlim rasm chizishni juda yaxshi koʻradi."),
      c("a1li-e2-q2", "We ___ watching films.", ["like", "likes", "liking"], LIKE, ["We → **like**.", "We → **like**."], "Biz film koʻrishni yoqtiramiz."),
      c("a1li-e2-q3", "Aziz ___ like doing homework.", ["doesn't", "don't", "isn't"], LIKE, ["He → **doesn't**.", "He → **doesn't**."], "Aziz uy vazifasini qilishni yoqtirmaydi."),
      c("a1li-e2-q4", "___ your friends like playing chess?", ["Do", "Does", "Are"], LIKE, ["They → **Do**.", "They → **Do**."], "Doʻstlaringiz shaxmat oʻynashni yoqtiradimi?"),
      c("a1li-e2-q5", "I like ___ to music.", ["listening", "listen", "to listen to"], ING, ["*like* + **listening**.", "*like* + **listening**."], "Men musiqa tinglashni yoqtiraman."),
      c("a1li-e2-q6", "😐 I ___ washing the dishes.", ["don't mind", "love", "hate"], ["😐 = not good, not bad.", "😐 = yaxshi ham emas, yomon ham emas."], ["😐 → **don't mind**.", "😐 → **don't mind**."], "Men idish yuvishga qarshi emasman."),
      c("a1li-e2-q7", "My grandpa ___ reading the newspaper.", ["loves", "love", "loving"], LIKE, ["He → **loves**.", "He → **loves**."], "Bobom gazeta oʻqishni juda yaxshi koʻradi."),
    ]),
    exercise("a1li-e3", 3, ["Make a sentence", "Gap tuzing"], ["Put the words in order.", "Soʻzlarni tartib bilan qoʻying."], [
      o("a1li-e3-q1", ["love", "I", "football", "playing"], ["I love playing football."], ING, ["*I* + *love* + *playing* + *football*.", "*I* + *love* + *playing* + *football*."], "Men futbol oʻynashni juda yaxshi koʻraman."),
      o("a1li-e3-q2", ["like", "Do", "cooking", "you", "?"], ["Do you like cooking?"], ["*Do* first.", "*Do* birinchi."], ["*Do you like cooking?*", "*Do you like cooking?*"], "Ovqat pishirishni yoqtirasizmi?"),
      o("a1li-e3-q3", ["doesn't", "She", "getting up", "like", "early"], ["She doesn't like getting up early."], LIKE, ["*She doesn't like getting up early.*", "*She doesn't like getting up early.*"], "U erta turishni yoqtirmaydi."),
      o("a1li-e3-q4", ["you", "What", "about", "?"], ["What about you?"], ["A question to keep talking.", "Suhbatni davom ettiradigan savol."], ["*What about you?* = Siz-chi?", "*What about you?* = Siz-chi?"], "Siz-chi?"),
    ]),
    exercise("a1li-e4", 4, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a1li-e4-q1", "I like read comics.", 2, ["reading"], ING, ing("read", "reading", PLUS), "Men komiks oʻqishni yoqtiraman."),
      m("a1li-e4-q2", "My mum love cooking.", 2, ["loves"], LIKE, ["She → *loves*.", "She → *loves*."], "Onam ovqat pishirishni juda yaxshi koʻradi."),
      m("a1li-e4-q3", "We love swiming in the river.", 2, ["swimming"], ING, ing("swim", "swimming", DBL), "Biz daryoda suzishni juda yaxshi koʻramiz."),
      m("a1li-e4-q4", "He hates danceing.", 2, ["dancing"], ING, ing("dance", "dancing", E), "U raqsga tushishni yomon koʻradi."),
      rw("a1li-e4-q5", "Does your brother like playing chess?", true, LIKE, ["*Does* + he + *like* + *-ing*. Right!", "*Does* + he + *like* + *-ing*. Toʻgʻri!"], "Akangiz shaxmat oʻynashni yoqtiradimi?"),
      rw("a1li-e4-q6", "I enjoy to watch films.", false, ING, ["After *enjoy*: *-ing*: *I enjoy watching films.*", "*enjoy* dan keyin *-ing*: *I enjoy watching films.*"], "Men film koʻrishni yoqtiraman."),
    ]),
    exercise("a1li-e5", 5, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a1li-e5-q1", "Men musiqa tinglashni yoqtiraman.", ["I like listening to music.", "I enjoy listening to music."], ING, ["*I like listening to music.*", "*I like listening to music.*"], "I like listening to music."),
      tl("a1li-e5-q2", "U (oʻgʻil bola) uy vazifasini qilishni yomon koʻradi.", ["He hates doing homework.", "He hates doing his homework."], ING, ["*He hates doing homework.*", "*He hates doing homework.*"], "He hates doing homework."),
      tl("a1li-e5-q3", "Suzishni yoqtirasizmi?", ["Do you like swimming?"], ING, ["*Do you like swimming?*", "*Do you like swimming?*"], "Do you like swimming?"),
      tl("a1li-e5-q4", "Biz film koʻrishni juda yaxshi koʻramiz.", ["We love watching films.", "We love watching movies."], ING, ["*We love watching films.*", "*We love watching films.*"], "We love watching films."),
    ]),
  ],
};
