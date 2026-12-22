import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* A2 · Unit 17 · Defining relative clauses: who (people), which (things), that (both), where (places). */

const WHO: Pair = ["People → *who* (or *that*).", "Odamlar → *who* (yoki *that*)."];
const WHICH: Pair = ["Things and animals → *which* (or *that*).", "Narsalar va hayvonlar → *which* (yoki *that*)."];
const WHERE: Pair = ["Places → *where* (+ subject + verb).", "Joylar → *where* (+ ega + feʼl)."];
const NOPRO: Pair = ["Don't repeat *he / she / it* after *who / which*: *the man who lives…*, not *who he lives*.", "*who / which* dan keyin *he / she / it* takrorlanmaydi: *the man who lives…*, *who he lives* emas."];

export const lesson: Lesson = {
  id: "a2-relative-clauses",
  n: 17,
  title: ["who, which and that", "who, which va that"],
  summary: [
    "How to say exactly which person or thing you mean: *She's the teacher who helped me most. Navoi is a poet who wrote in Uzbek. This is the book that changed my life.*",
    "Aynan qaysi odam yoki narsani nazarda tutayotganingizni aytishni oʻrganasiz: *She's the teacher who helped me most. Navoi is a poet who wrote in Uzbek. This is the book that changed my life.*",
  ],
  glossary: { "relative clause": "aniqlovchi ergash gap", describe: "tasvirlamoq", admire: "qoyil qolmoq, hurmat qilmoq" },
  sections: [
    sec("what",
      p("**who, which, that** join two ideas and tell us **which person or thing** we mean. Use **who** for people, **which** for things and animals, and **that** for both.",
        "**who, which, that** ikki fikrni bogʻlaydi va **qaysi odam yoki narsa** haqida gap ketayotganini bildiradi. Odamlar uchun **who**, narsa va hayvonlar uchun **which**, ikkalasi uchun **that**."),
      ex("Alisher Navoi is the poet **who** wrote *Khamsa*.", "Alisher Navoiy – «Xamsa»ni yozgan shoir.", ["A person → *who*.", "Odam → *who*."]),
      ex("This is the phone **which** I bought online.", "Bu men onlayn sotib olgan telefon.", ["A thing → *which*.", "Narsa → *which*."])),
    sec("built",
      formula(["Joining two sentences", "Ikki gapni bogʻlash"], [
        { form: "+", formula: "person + who + verb", example: "I have a friend. **She** speaks four languages. → I have a friend **who** speaks four languages.", uz: "Toʻrt tilda gapiradigan doʻstim bor." },
        { form: "+", formula: "thing + which / that + verb", example: "It's a film. **It** made me cry. → It's a film **that** made me cry.", uz: "Bu meni yigʻlatgan film." },
        { form: "+", formula: "place + where + subject + verb", example: "This is the school. I studied **there**. → This is the school **where** I studied.", uz: "Bu men oʻqigan maktab." }])),
    sec("forms",
      table(["Which word?", "Qaysi soʻz?"], ["For…", "Word", "Example"], [["people", "who / that", "a doctor who helps children"], ["things", "which / that", "a car which drives itself"], ["animals", "which / that", "a dog that can swim"], ["places", "where", "the city where I was born"]])),
    sec("more",
      p("These clauses help you define things – very useful when you don't know a word: *It's a thing **which** you use to open a door* (= a key). *It's a person **who** looks after sick animals* (= a vet).", "Bu gaplar narsani taʼriflashga yordam beradi – soʻzni bilmaganda juda foydali: *It's a thing **which** you use to open a door* (= key). *It's a person **who** looks after sick animals* (= vet)."),
      tip("*that* is very common in speaking, for people and things.", "*that* ogʻzaki nutqda odamlar va narsalar uchun juda koʻp ishlatiladi.")),
    sec("exceptions",
      warn("Don't add *he, she, it, they* after *who / which*: *the woman **who** won*, not *the woman who she won*.", "*who / which* dan keyin *he, she, it, they* qoʻshmang: *the woman **who** won*, *the woman who she won* emas."),
      p("Don't use *which* for people: *the teacher **who**…*, not *the teacher which…*", "Odamlar uchun *which* ishlatilmaydi: *the teacher **who**…*, *the teacher which…* emas.")),
    sec("use",
      table(["People I admire", "Men hurmat qiladigan odamlar"], ["Person", "Why"], [["my grandma", "She's a woman who never gives up."], ["Ulugh Beg", "He was a scientist who studied the stars."], ["my English teacher", "She's the teacher who made me love English."], ["a firefighter", "It's a job which needs brave people."]])),
    sec("signals",
      words(["who", "…gan (odam)"], ["which", "…gan (narsa)"], ["that", "…gan (odam / narsa)"], ["where", "…gan joy"], ["admire", "qoyil qolmoq"], ["hero", "qahramon"])),
    sec("uzbek",
      diff(["Uzbek puts the description **before** the noun: *toʻrt tilda gapiradigan doʻst*.", "English puts it **after** the noun with *who / which*: *a friend **who** speaks four languages*.", "So the word order is the opposite!"],
        ["Oʻzbekcha tasvirni otdan **oldin** qoʻyadi: *toʻrt tilda gapiradigan doʻst*.", "Inglizcha uni otdan **keyin** *who / which* bilan qoʻyadi: *a friend **who** speaks four languages*.", "Demak, soʻz tartibi teskari!"])),
    sec("mistakes",
      mistake("She's the teacher which helped me.", "She's the teacher **who** helped me.", WHO),
      mistake("I have a cat who sleeps all day.", "I have a cat **which / that** sleeps all day.", WHICH),
      mistake("He's the man who he lives next door.", "He's the man who lives next door.", NOPRO)),
    sec("summary",
      rule("People → who / that. Things, animals → which / that. Places → where. The clause comes after the noun. Don't repeat he / she / it.",
        "Odamlar → who / that. Narsalar, hayvonlar → which / that. Joylar → where. Ergash gap otdan keyin keladi. he / she / it takrorlanmaydi.")),
  ],
  exercises: [
    exercise("a2rc-e1", 1, ["who, which or where?", "who, which yoki where?"], ["Write who, which or where.", "who, which yoki where ni yozing."], [
      t("a2rc-e1-q1", "A vet is a person ___ helps sick animals.", ["who", "that"], WHO, ["A person → **who**.", "Odam → **who**."], "Veterinar – kasal hayvonlarga yordam beradigan odam."),
      t("a2rc-e1-q2", "This is the bike ___ I got for my birthday.", ["which", "that"], WHICH, ["A thing → **which**.", "Narsa → **which**."], "Bu menga tugʻilgan kunimda berilgan velosiped."),
      t("a2rc-e1-q3", "That's the hospital ___ I was born.", ["where"], WHERE, ["A place + *I was born* → **where**.", "Joy + *I was born* → **where**."], "Bu men tugʻilgan kasalxona."),
      t("a2rc-e1-q4", "Ulugh Beg was a scientist ___ studied the stars.", ["who", "that"], WHO, ["A person → **who**.", "Odam → **who**."], "Ulugʻbek yulduzlarni oʻrgangan olim edi."),
      t("a2rc-e1-q5", "I love films ___ make me laugh.", ["which", "that"], WHICH, ["Things → **which**.", "Narsalar → **which**."], "Meni kuldiradigan filmlarni yaxshi koʻraman."),
      t("a2rc-e1-q6", "Samarkand is the city ___ my parents met.", ["where"], WHERE, ["A place → **where**.", "Joy → **where**."], "Samarqand – ota-onam tanishgan shahar."),
      t("a2rc-e1-q7", "My grandma is a woman ___ never gives up.", ["who", "that"], WHO, ["A person → **who**.", "Odam → **who**."], "Buvim hech qachon taslim boʻlmaydigan ayol."),
      t("a2rc-e1-q8", "A key is a thing ___ you use to open a door.", ["which", "that"], WHICH, ["A thing → **which**.", "Narsa → **which**."], "Kalit – eshikni ochish uchun ishlatiladigan narsa."),
    ]),
    exercise("a2rc-e2", 2, ["What is it?", "Bu nima?"], ["Pick the right word.", "Toʻgʻri soʻzni tanlang."], [
      c("a2rc-e2-q1", "It's a person who cooks in a restaurant.", ["a chef", "a waiter", "a farmer"], WHO, ["**a chef**.", "**a chef**."], "Bu restoranda ovqat pishiradigan odam."),
      c("a2rc-e2-q2", "It's a place where you can borrow books.", ["a library", "a bank", "a museum"], WHERE, ["**a library**.", "**a library**."], "Bu kitob olib turish mumkin boʻlgan joy."),
      c("a2rc-e2-q3", "It's a machine which keeps food cold.", ["a fridge", "an oven", "a phone"], WHICH, ["**a fridge**.", "**a fridge**."], "Bu ovqatni sovuq saqlaydigan mashina."),
      c("a2rc-e2-q4", "It's a person who writes poems.", ["a poet", "a singer", "a driver"], WHO, ["**a poet**.", "**a poet**."], "Bu sheʼr yozadigan odam."),
      c("a2rc-e2-q5", "It's an animal which can live in the desert without water for days.", ["a camel", "a fish", "a duck"], WHICH, ["**a camel**.", "**a camel**."], "Bu choʻlda kunlab suvsiz yashay oladigan hayvon."),
      c("a2rc-e2-q6", "It's a person who flies planes.", ["a pilot", "a nurse", "a guide"], WHO, ["**a pilot**.", "**a pilot**."], "Bu samolyot uchiradigan odam."),
    ]),
    exercise("a2rc-e3", 3, ["Join the sentences", "Gaplarni birlashtiring"], ["Write one sentence with who, which or where.", "who, which yoki where bilan bitta gap yozing."], [
      f("a2rc-e3-q1", "I have a friend. She can play the piano. (who)", ["I have a friend who can play the piano.", "I have a friend that can play the piano."], WHO, ["*I have a friend who can play the piano.*", "*I have a friend who can play the piano.*"], "Pianino chala oladigan doʻstim bor."),
      f("a2rc-e3-q2", "This is the phone. I bought it online. (which)", ["This is the phone which I bought online.", "This is the phone that I bought online.", "This is the phone I bought online."], WHICH, ["*This is the phone which I bought online.*", "*This is the phone which I bought online.*"], "Bu men onlayn sotib olgan telefon."),
      f("a2rc-e3-q3", "That's the park. We play football there. (where)", ["That's the park where we play football.", "That is the park where we play football."], WHERE, ["*That's the park where we play football.*", "*That's the park where we play football.*"], "Bu biz futbol oʻynaydigan park."),
      f("a2rc-e3-q4", "He's the man. He fixed our car. (who)", ["He's the man who fixed our car.", "He is the man who fixed our car.", "He's the man that fixed our car.", "He is the man that fixed our car."], NOPRO, ["*He's the man who fixed our car.*", "*He's the man who fixed our car.*"], "U bizning mashinamizni tuzatgan odam."),
    ]),
    exercise("a2rc-e4", 4, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a2rc-e4-q1", "She's the teacher which taught me English.", 3, ["who", "that"], WHO, ["A person → *who*.", "Odam → *who*."], "U menga ingliz tilini oʻrgatgan oʻqituvchi."),
      m("a2rc-e4-q2", "I like books who have happy endings.", 3, ["which", "that"], WHICH, ["Things → *which / that*.", "Narsalar → *which / that*."], "Baxtli yakunli kitoblarni yoqtiraman."),
      m("a2rc-e4-q3", "This is the café which we always meet.", 4, ["where"], WHERE, ["A place + *we meet* → *where*.", "Joy + *we meet* → *where*."], "Bu biz doim uchrashadigan kafe."),
      rw("a2rc-e4-q4", "He's a singer who everybody knows.", true, WHO, ["Right!", "Toʻgʻri!"], "U hamma taniydigan xonanda."),
      rw("a2rc-e4-q5", "I have a brother who he works in Russia.", false, NOPRO, ["*I have a brother who works in Russia.*", "*I have a brother who works in Russia.*"], "Rossiyada ishlaydigan akam bor."),
      rw("a2rc-e4-q6", "It's a game that everyone can play.", true, WHICH, ["*that* for things. Right!", "Narsalar uchun *that*. Toʻgʻri!"], "Bu hamma oʻynay oladigan oʻyin."),
    ]),
    exercise("a2rc-e5", 5, ["Make a sentence", "Gap tuzing"], ["Put the words in order.", "Soʻzlarni tartib bilan qoʻying."], [
      o("a2rc-e5-q1", ["who", "She's", "the girl", "won the race"], ["She's the girl who won the race."], WHO, ["*She's the girl who won the race.*", "*She's the girl who won the race.*"], "U poygada yutgan qiz."),
      o("a2rc-e5-q2", ["the town", "This is", "I grew up", "where"], ["This is the town where I grew up."], WHERE, ["*This is the town where I grew up.*", "*This is the town where I grew up.*"], "Bu men oʻsgan shaharcha."),
      o("a2rc-e5-q3", ["which", "It's", "a machine", "washes clothes"], ["It's a machine which washes clothes."], WHICH, ["*It's a machine which washes clothes.*", "*It's a machine which washes clothes.*"], "Bu kiyim yuvadigan mashina."),
    ]),
    exercise("a2rc-e6", 6, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a2rc-e6-q1", "Navoiy oʻzbek tilida yozgan shoir.", ["Navoi is a poet who wrote in Uzbek.", "Navoi was a poet who wrote in Uzbek.", "Navoi is the poet who wrote in Uzbek.", "Navoi was the poet who wrote in Uzbek."], WHO, ["*Navoi is a poet who wrote in Uzbek.*", "*Navoi is a poet who wrote in Uzbek.*"], "Navoi is a poet who wrote in Uzbek."),
      tl("a2rc-e6-q2", "Bu men tugʻilgan shahar.", ["This is the city where I was born.", "This is the town where I was born.", "It's the city where I was born."], WHERE, ["*This is the city where I was born.*", "*This is the city where I was born.*"], "This is the city where I was born."),
      tl("a2rc-e6-q3", "Toʻrt tilda gapiradigan doʻstim bor.", ["I have a friend who speaks four languages.", "I've got a friend who speaks four languages.", "I have a friend that speaks four languages.", "I've got a friend that speaks four languages."], WHO, ["*I have a friend who speaks four languages.*", "*I have a friend who speaks four languages.*"], "I have a friend who speaks four languages."),
      tl("a2rc-e6-q4", "Bu meni yigʻlatgan film.", ["This is the film that made me cry.", "This is the film which made me cry.", "It's the film that made me cry.", "It's the film which made me cry.", "This is the movie that made me cry."], WHICH, ["*This is the film that made me cry.*", "*This is the film that made me cry.*"], "This is the film that made me cry."),
      tl("a2rc-e6-q5", "Men hurmat qiladigan odam – buvim.", ["The person who I admire is my grandma.", "The person I admire is my grandma.", "The person that I admire is my grandma.", "The person who I admire is my grandmother."], WHO, ["*The person who I admire is my grandma.*", "*The person who I admire is my grandma.*"], "The person who I admire is my grandma."),
      tl("a2rc-e6-q6", "Oʻt oʻchiruvchi – yonginni oʻchiradigan odam.", ["A firefighter is a person who puts out fires.", "A firefighter is someone who puts out fires.", "A firefighter is a person who stops fires."], WHO, ["*A firefighter is a person who puts out fires.*", "*A firefighter is a person who puts out fires.*"], "A firefighter is a person who puts out fires."),
      tl("a2rc-e6-q7", "Menga yordam bergan oʻqituvchi – Malika opa.", ["The teacher who helped me is Malika opa.", "The teacher that helped me is Malika opa.", "The teacher who helped me was Malika opa."], WHO, ["*The teacher who helped me is Malika opa.*", "*The teacher who helped me is Malika opa.*"], "The teacher who helped me is Malika opa."),
      tl("a2rc-e6-q8", "Suzishni biladigan itim bor.", ["I have a dog that can swim.", "I have a dog which can swim.", "I've got a dog that can swim.", "I've got a dog which can swim."], WHICH, ["*I have a dog that can swim.*", "*I have a dog that can swim.*"], "I have a dog that can swim."),
    ]),
  ],
};
