import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "./build";

/* A1 · Unit 11 · Imperatives (Go… Turn… Don't…), directions, and object pronouns (me, him, her, us, them). */

const IMP: Pair = ["A command starts with the verb. No *you*.", "Buyruq feʼl bilan boshlanadi. *you* yoʻq."];
const DONT: Pair = ["A negative command: *Don't* + verb.", "Inkor buyruq: *Don't* + feʼl."];
const OBJ: Pair = ["After a verb or *to / with / for*, use the object word: me, him, her, us, them.", "Feʼldan yoki *to / with / for* dan keyin toʻldiruvchi shakl: me, him, her, us, them."];

export const lesson: Lesson = {
  id: "a1-imperatives",
  n: 11,
  title: ["Imperatives and object pronouns", "Buyruq gaplar va me / him / her"],
  summary: [
    "How to give directions and instructions – *Turn left. Don't run!* – and how to say *me, him, her, us, them*.",
    "Yoʻl koʻrsatish va koʻrsatma berishni – *Turn left. Don't run!* – hamda *me, him, her, us, them* ni aytishni oʻrganasiz.",
  ],
  glossary: { command: "buyruq", direction: "yoʻnalish", object: "toʻldiruvchi", corner: "burchak" },
  sections: [
    sec("what",
      p("To tell someone what to do, start with the verb: ***Open** your books.* This is an **imperative** (a command).",
        "Kimgadir nima qilishni aytish uchun feʼl bilan boshlang: ***Open** your books.* Bu **imperative** (buyruq gap)."),
      ex("**Turn** left at the bank.", "Bank oldidan chapga buriling.", ["Starts with the verb *turn*.", "*turn* feʼli bilan boshlanadi."]),
      ex("**Don't** run in the classroom!", "Sinfda yugurmang!", ["*Don't* + verb.", "*Don't* + feʼl."])),
    sec("built",
      formula(["The formula", "Formula"], [
        { form: "+", formula: "Verb + the rest", example: "**Go** straight on.", uz: "Toʻgʻriga yuring." },
        { form: "-", formula: "Don't + verb + the rest", example: "**Don't** cross here.", uz: "Bu yerdan oʻtmang." }]),
      tip("Add *please* to be polite: *Please sit down.* / *Sit down, please.*", "Xushmuomala boʻlish uchun *please* qoʻshing: *Please sit down.* / *Sit down, please.*")),
    sec("forms",
      table(["Directions", "Yoʻl koʻrsatish"], ["English", "Uzbek"], [["Go straight on.", "Toʻgʻriga yuring."], ["Turn left / right.", "Chapga / oʻngga buriling."], ["Take the first street on the left.", "Chapdagi birinchi koʻchaga kiring."], ["It's on the corner.", "U burchakda."], ["It's across from the park.", "U park roʻparasida."], ["It's near the bank.", "U bank yaqinida."]])),
    sec("more",
      table(["Object pronouns", "Toʻldiruvchi olmoshlar"], ["Subject · ega", "Object · toʻldiruvchi", "Example · misol"], [["I", "me", "Help **me**!"], ["you", "you", "I can see **you**."], ["he", "him", "Call **him**."], ["she", "her", "Ask **her**."], ["it", "it", "Take **it**."], ["we", "us", "Wait for **us**!"], ["they", "them", "Look at **them**."]]),
      p("*I* does the action; *me* gets it: ***I** like her. She likes **me**.*", "*I* ishni bajaradi; *me* ga ish qaratiladi: ***I** like her. She likes **me**.*")),
    sec("exceptions",
      warn("*Let's* + verb = an idea for us both: *Let's go!* (= Keling, boraylik!)", "*Let's* + feʼl = ikkalamiz uchun taklif: *Let's go!* (= Keling, boraylik!)")),
    sec("use",
      table(["Places in town", "Shahardagi joylar"], ["English", "Uzbek"], [["library", "kutubxona"], ["bank", "bank"], ["post office", "pochta"], ["bus stop", "avtobus bekati"], ["chemist's", "dorixona"], ["mosque", "masjid"]])),
    sec("signals",
      words(["left", "chap"], ["right", "oʻng"], ["straight on", "toʻgʻriga"], ["corner", "burchak"], ["across from", "roʻparasida"], ["near", "yaqinida"])),
    sec("uzbek",
      diff(["Uzbek: *Oʻtiring!* – the ending *-ing* makes it polite.", "English: *Sit down, please.* – the word *please* makes it polite.", "Uzbek *uni* = English *him*, *her* or *it*."],
        ["Oʻzbekcha: *Oʻtiring!* – *-ing* qoʻshimchasi hurmat bildiradi.", "Inglizcha: *Sit down, please.* – *please* soʻzi hurmat bildiradi.", "Oʻzbekcha *uni* = inglizcha *him*, *her* yoki *it*."])),
    sec("mistakes",
      mistake("You turn left.", "**Turn** left.", ["A direction starts with the verb.", "Yoʻl koʻrsatish feʼl bilan boshlanadi."]),
      mistake("No run!", "**Don't** run!", ["Negative command: *Don't*.", "Inkor buyruq: *Don't*."]),
      mistake("Help I, please!", "Help **me**, please!", ["After a verb: *me*.", "Feʼldan keyin: *me*."])),
    sec("summary",
      rule("Verb first: Go, Turn, Open. Don't + verb. Let's + verb. me, you, him, her, it, us, them after a verb or to / with / for.",
        "Avval feʼl: Go, Turn, Open. Don't + feʼl. Let's + feʼl. Feʼldan yoki to / with / for dan keyin me, you, him, her, it, us, them.")),
  ],
  exercises: [
    exercise("a1im-e1", 1, ["Commands", "Buyruqlar"], ["Write the missing word.", "Tushib qolgan soʻzni yozing."], [
      t("a1im-e1-q1", "___ your books, please. (open ✓)", ["Open"], IMP, ["Start with the verb: **Open**.", "Feʼl bilan boshlang: **Open**."], "Kitoblaringizni oching, iltimos."),
      t("a1im-e1-q2", "___ run in the classroom! (✗)", ["Don't", "Do not"], DONT, ["✗ → **Don't**.", "✗ → **Don't**."], "Sinfda yugurmang!"),
      t("a1im-e1-q3", "___ left at the bank. (turn ✓)", ["Turn"], IMP, ["Start with the verb: **Turn**.", "Feʼl bilan boshlang: **Turn**."], "Bank oldidan chapga buriling."),
      t("a1im-e1-q4", "___ eat in the library. (✗)", ["Don't", "Do not"], DONT, ["✗ → **Don't**.", "✗ → **Don't**."], "Kutubxonada ovqatlanmang."),
      t("a1im-e1-q5", "___ go to the park! (an idea for us)", ["Let's"], ["An idea for you and me…", "Siz va men uchun taklif…"], ["**Let's** + verb.", "**Let's** + feʼl."], "Keling, parkka boraylik!"),
      t("a1im-e1-q6", "Please ___ down. (sit ✓)", ["sit"], IMP, ["*Please* + verb.", "*Please* + feʼl."], "Iltimos, oʻtiring."),
    ]),
    exercise("a1im-e2", 2, ["Directions", "Yoʻl koʻrsatish"], ["Pick the right words.", "Toʻgʻri soʻzlarni tanlang."], [
      c("a1im-e2-q1", "Go ___ on, then turn right.", ["straight", "left", "corner"], ["Not left, not right…", "Chap ham emas, oʻng ham emas…"], ["**Go straight on** = toʻgʻriga yuring.", "**Go straight on** = toʻgʻriga yuring."], "Toʻgʻriga yuring, keyin oʻngga buriling."),
      c("a1im-e2-q2", "The library is on the ___ . (burchakda)", ["corner", "near", "left"], ["*burchak* = ?", "*burchak* = ?"], ["**on the corner**.", "**on the corner**."], "Kutubxona burchakda."),
      c("a1im-e2-q3", "The bank is ___ the park. (roʻparasida)", ["across from", "next", "on"], ["*roʻparasida* = ?", "*roʻparasida* = ?"], ["**across from**.", "**across from**."], "Bank park roʻparasida."),
      c("a1im-e2-q4", "Take the first street ___ the left.", ["on", "in", "at"], ["We say *on the left*.", "*on the left* deymiz."], ["**on** the left.", "**on** the left."], "Chapdagi birinchi koʻchaga kiring."),
      c("a1im-e2-q5", "Is there a bus stop ___ here? (yaqinida)", ["near", "next", "across"], ["*yaqinida* = ?", "*yaqinida* = ?"], ["**near** here.", "**near** here."], "Bu yerga yaqin avtobus bekati bormi?"),
      c("a1im-e2-q6", "Turn ___ at the bank. (chapga)", ["left", "right", "straight"], ["*chap* = ?", "*chap* = ?"], ["*chap* = **left**, *oʻng* = *right*.", "*chap* = **left**, *oʻng* = *right*."], "Bank oldidan chapga buriling."),
    ]),
    exercise("a1im-e3", 3, ["me, him, her, us, them", "me, him, her, us, them"], ["Pick the right word.", "Toʻgʻri soʻzni tanlang."], [
      c("a1im-e3-q1", "Can you help ___, please? (I)", ["me", "I", "my"], OBJ, ["After *help*: **me**.", "*help* dan keyin: **me**."], "Menga yordam bera olasizmi?"),
      c("a1im-e3-q2", "This is Bobur. I play football with ___ .", ["him", "he", "his"], OBJ, ["After *with*: **him**.", "*with* dan keyin: **him**."], "Bu Bobur. Men u bilan futbol oʻynayman."),
      c("a1im-e3-q3", "Where is Malika? Call ___ .", ["her", "she", "hers"], OBJ, ["After *call*: **her**.", "*call* dan keyin: **her**."], "Malika qayerda? Unga qoʻngʻiroq qil."),
      c("a1im-e3-q4", "Wait for ___! (we)", ["us", "we", "our"], OBJ, ["After *for*: **us**.", "*for* dan keyin: **us**."], "Bizni kuting!"),
      c("a1im-e3-q5", "I've got two cats. I love ___ .", ["them", "they", "their"], OBJ, ["After *love*: **them**.", "*love* dan keyin: **them**."], "Mening ikkita mushugim bor. Ularni yaxshi koʻraman."),
      c("a1im-e3-q6", "Where is my phone? I can't find ___ .", ["it", "him", "them"], OBJ, ["A thing → **it**.", "Narsa → **it**."], "Telefonim qayerda? Uni topa olmayapman."),
    ]),
    exercise("a1im-e4", 4, ["Make a sentence", "Gap tuzing"], ["Put the words in order.", "Soʻzlarni tartib bilan qoʻying."], [
      o("a1im-e4-q1", ["left", "Turn", "at the corner"], ["Turn left at the corner."], IMP, ["*Turn left at the corner.*", "*Turn left at the corner.*"], "Burchakda chapga buriling."),
      o("a1im-e4-q2", ["late", "be", "Don't"], ["Don't be late."], DONT, ["*Don't be late.*", "*Don't be late.*"], "Kechikmang."),
      o("a1im-e4-q3", ["go", "Let's", "to the library"], ["Let's go to the library."], ["*Let's* first.", "*Let's* birinchi."], ["*Let's go to the library.*", "*Let's go to the library.*"], "Keling, kutubxonaga boraylik."),
      o("a1im-e4-q4", ["me", "Tell", "please", "your name"], ["Tell me your name please.", "Please tell me your name."], OBJ, ["*Tell me your name, please.*", "*Tell me your name, please.*"], "Ismingizni ayting, iltimos."),
    ]),
    exercise("a1im-e5", 5, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a1im-e5-q1", "Please help I with my homework.", 2, ["me"], OBJ, ["After *help*: *me*.", "*help* dan keyin: *me*."], "Iltimos, uy vazifamga yordam bering."),
      m("a1im-e5-q2", "Not touch the cake!", 0, ["Don't"], DONT, ["*Don't touch the cake!*", "*Don't touch the cake!*"], "Tortga tegmang!"),
      m("a1im-e5-q3", "I like my teacher. I often talk to she.", 8, ["her"], OBJ, ["After *to*: *her*.", "*to* dan keyin: *her*."], "Men oʻqituvchimni yaxshi koʻraman. U bilan tez-tez gaplashaman."),
      rw("a1im-e5-q4", "Go straight on and turn right.", true, IMP, ["Two commands with *and*. Right!", "*and* bilan ikki buyruq. Toʻgʻri!"], "Toʻgʻriga yuring va oʻngga buriling."),
      rw("a1im-e5-q5", "You don't open the window!", false, DONT, ["No *you*: *Don't open the window!*", "*you* yoʻq: *Don't open the window!*"], "Derazani ochmang!"),
    ]),
    exercise("a1im-e6", 6, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a1im-e6-q1", "Oʻngga buriling.", ["Turn right.", "Turn right, please.", "Please turn right."], IMP, ["*Turn right.*", "*Turn right.*"], "Turn right."),
      tl("a1im-e6-q2", "Bu yerda yugurmang!", ["Don't run here!", "Do not run here!"], DONT, ["*Don't run here!*", "*Don't run here!*"], "Don't run here!"),
      tl("a1im-e6-q3", "Bizni kuting!", ["Wait for us!", "Wait for us, please!", "Please wait for us!"], OBJ, ["*Wait for us!*", "*Wait for us!*"], "Wait for us!"),
    ]),
  ],
};
