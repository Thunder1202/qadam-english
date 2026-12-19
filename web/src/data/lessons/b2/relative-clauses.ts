import type { Lesson } from "../../../lib/types";

/* B2 · Lesson 10 · Relative clauses: defining and non-defining, who / which / that / whose / where / when, prepositions. */

export const lesson: Lesson = {
  id: "b2-relative-clauses",
  n: 10,
  title: ["Relative clauses", "Nisbiy ergash gaplar"],
  summary: [
    "Join ideas and add information: *The girl **who** won is my cousin. My brother, **who** lives in Seoul, is a doctor. That's the café **where** we met.*",
    "Fikrlarni birlashtirib, maʼlumot qoʻshasiz: *The girl who won is my cousin. My brother, who lives in Seoul, is a doctor. That's the café where we met.*",
  ],

  glossary: {
    "relative clause": "nisbiy ergash gap",
    "relative pronoun": "nisbiy olmosh (who, which, that…)",
    defining: "aniqlovchi (zarur)",
    "non-defining": "qoʻshimcha (zarur boʻlmagan)",
    "extra information": "qoʻshimcha maʼlumot",
    comma: "vergul",
  },

  sections: [
    {
      id: "what",
      title: ["What is it? (the big idea)", "Bu nima? (asosiy gʻoya)"],
      blocks: [
        { t: "words", items: [["relative clause", "nisbiy ergash gap"], ["relative pronoun", "nisbiy olmosh"]] },
        {
          t: "p",
          en: "A **relative clause** gives information about a noun. It starts with a **relative pronoun**: *who, which, that, whose, where, when*. In Uzbek we put this information **before** the noun (*gʻolib boʻlgan qiz*); English puts it **after** (*the girl who won*).",
          uz: "**Nisbiy ergash gap** otga oid maʼlumot beradi. U **nisbiy olmosh** bilan boshlanadi: *who, which, that, whose, where, when*. Oʻzbek tilida bu maʼlumotni otdan **oldin** qoʻyamiz (*gʻolib boʻlgan qiz*); ingliz tilida esa **keyin** (*the girl who won*).",
        },
        {
          t: "example",
          en: "The man **who lives next door** is a pilot.",
          uz: "Qoʻshnimizda yashaydigan odam uchuvchi.",
          why: ["*who lives next door* tells us **which** man.", "*who lives next door* **qaysi** odam ekanini aytadi."],
        },
      ],
    },
    {
      id: "built",
      title: ["How it's built: the pronouns", "Qanday tuziladi: olmoshlar"],
      blocks: [
        {
          t: "table",
          head: ["Pronoun", "For", "Example"],
          rows: [
            ["**who**", "people", "the teacher **who** helped me"],
            ["**which**", "things, animals", "the phone **which** I bought"],
            ["**that**", "people or things (defining only)", "the film **that** we saw"],
            ["**whose**", "possession (= his / her / their)", "the boy **whose** bike was stolen"],
            ["**where**", "places", "the town **where** I grew up"],
            ["**when**", "times", "the day **when** we met"],
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**The pronoun replaces a word. Don't repeat it.** *The phone which I bought ~~it~~ is broken.*",
          uz: "**Olmosh soʻzning oʻrnini egallaydi. Uni takrorlamang.** *The phone which I bought is broken* (*it* yoʻq).",
        },
      ],
    },
    {
      id: "forms",
      title: ["Defining vs non-defining", "Aniqlovchi va qoʻshimcha"],
      blocks: [
        { t: "words", items: [["defining", "aniqlovchi (zarur)"], ["non-defining", "qoʻshimcha"], ["comma", "vergul"]] },
        {
          t: "table",
          head: ["", "Defining", "Non-defining"],
          rows: [
            ["Job", "tells us **which one** (needed)", "adds **extra** information (not needed)"],
            ["Commas", "no commas", "**commas** around it"],
            ["that?", "yes: who / which → that", "**no that**"],
            ["Example", "The students **who passed** got a prize.", "My sister, **who is 20**, studies law."],
          ],
        },
        {
          t: "example",
          en: "Tashkent, **which is the capital of Uzbekistan**, has over 3 million people.",
          uz: "Oʻzbekiston poytaxti boʻlgan Toshkentda 3 milliondan ortiq aholi bor.",
          why: ["We already know which city → extra information → commas, **which** (not *that*).", "Qaysi shahar ekanini bilamiz → qoʻshimcha maʼlumot → vergul, **which** (*that* emas)."],
        },
      ],
    },
    {
      id: "more",
      title: ["Leaving out the pronoun", "Olmoshni tushirib qoldirish"],
      blocks: [
        {
          t: "p",
          en: "In **defining** clauses we can leave out *who / which / that* when it is the **object** (there is another subject after it): *The book **(that) I read** was great.* We **can't** leave it out when it is the subject: *The man **who called** you…*",
          uz: "**Aniqlovchi** gaplarda *who / which / that* **toʻldiruvchi** boʻlsa (undan keyin boshqa ega boʻlsa), uni tushirib qoldirish mumkin: *The book (that) I read was great.* U ega boʻlsa, tushirib boʻlmaydi: *The man who called you…*",
        },
        {
          t: "table",
          head: ["Can you leave it out?", "Example"],
          rows: [
            ["✅ object", "the film (**that**) **we** watched"],
            ["❌ subject", "the film **that won** the Oscar"],
            ["❌ non-defining", "My car, **which** I love, is old."],
          ],
        },
      ],
    },
    {
      id: "exceptions",
      title: ["Tricky cases", "Qiyin holatlar"],
      blocks: [
        {
          t: "p",
          en: "**which about a whole sentence:** *He passed all his exams, **which** surprised everyone.* (which = the fact that he passed)",
          uz: "**Butun gapga oid which:** *He passed all his exams, which surprised everyone.* (which = uning imtihonlardan oʻtgani)",
        },
        {
          t: "p",
          en: "**Prepositions:** in speech they go at the end: *the girl **who** I talked **to***. In formal English before *whom / which*: *the girl **to whom** I talked*, *the house **in which** he lived*. Never *to who* or *in that*.",
          uz: "**Predloglar:** ogʻzaki nutqda oxirida keladi: *the girl who I talked to*. Rasmiy ingliz tilida *whom / which* dan oldin: *the girl to whom I talked, the house in which he lived*. Hech qachon *to who* yoki *in that* emas.",
        },
        {
          t: "note",
          tone: "warn",
          en: "**where = in which.** *the hotel **where** we stayed* = *the hotel **(that) we stayed in***. Not *the hotel where we stayed in*.",
          uz: "**where = in which.** *the hotel where we stayed* = *the hotel (that) we stayed in*. *the hotel where we stayed in* emas.",
        },
      ],
    },
    {
      id: "use",
      title: ["When we use it", "Qachon ishlatamiz"],
      blocks: [
        {
          t: "steps",
          title: ["Common uses", "Keng tarqalgan qoʻllanishlar"],
          en: [
            "**Defining people and things:** *A dentist is a doctor who looks after teeth.*",
            "**Adding facts in writing:** *Navoi, who was born in Herat, wrote in Chagatai.*",
            "**Joining short sentences:** *I met a girl. Her father is a pilot.* → *I met a girl whose father is a pilot.*",
          ],
          uz: [
            "**Odam va narsalarni aniqlash:** *A dentist is a doctor who looks after teeth.*",
            "**Yozuvda fakt qoʻshish:** *Navoi, who was born in Herat, wrote in Chagatai.*",
            "**Qisqa gaplarni birlashtirish:** *I met a girl. Her father is a pilot.* → *I met a girl whose father is a pilot.*",
          ],
        },
      ],
    },
    {
      id: "signals",
      title: ["Signal words", "Belgi soʻzlar"],
      blocks: [
        {
          t: "table",
          head: ["After…", "Think…"],
          rows: [
            ["a person", "who / that"],
            ["a thing or animal", "which / that"],
            ["a name, *my mother*, *Tashkent* (already known)", "non-defining: commas, no *that*"],
            ["a place / a time", "where / when"],
            ["his, her, their idea", "whose"],
          ],
        },
      ],
    },
    {
      id: "uzbek",
      title: ["English vs Uzbek", "Ingliz tili va oʻzbek tili"],
      blocks: [
        {
          t: "table",
          head: ["Uzbek", "English", "Careful"],
          rows: [
            ["men oʻqi**gan** kitob", "the book (**that**) I read", "The noun comes first in English."],
            ["Toshkentda yasha**ydigan** akam", "my brother, **who** lives in Tashkent,", "Extra info → commas."],
            ["biz uchrash**gan** joy", "the place **where** we met", "Place → where."],
            ["otasi uchuvchi **boʻlgan** bola", "the boy **whose** father is a pilot", "*…si* (his / her) → whose."],
          ],
        },
        {
          t: "p",
          en: "Uzbek uses *…gan / …ydigan* before the noun. In English: **noun first**, then the pronoun, then the rest. Build it step by step: *the book* → *that* → *I read*.",
          uz: "Oʻzbek tilida *…gan / …ydigan* otdan oldin keladi. Ingliz tilida: **avval ot**, keyin olmosh, keyin qolgani. Bosqichma-bosqich tuzing: *the book* → *that* → *I read*.",
        },
      ],
    },
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Keng tarqalgan xatolar va ular nega xato"],
      blocks: [
        { t: "mistake", wrong: "The woman which lives here is a nurse.", right: "The woman **who** lives here is a nurse.", why: ["People → who.", "Odamlar → who."] },
        { t: "mistake", wrong: "My father, that is a doctor, works hard.", right: "My father, **who** is a doctor, works hard.", why: ["No *that* with commas.", "Vergul bilan *that* yoʻq."] },
        { t: "mistake", wrong: "This is the bag which I bought it yesterday.", right: "This is the bag which I bought yesterday.", why: ["Don't repeat *it*.", "*it* ni takrorlamang."] },
        { t: "mistake", wrong: "That's the boy who his dog bit me.", right: "That's the boy **whose** dog bit me.", why: ["Possession → whose.", "Egalik → whose."] },
      ],
    },
    {
      id: "summary",
      title: ["Summary: cheat sheet", "Xulosa: qisqa eslatma"],
      blocks: [
        {
          t: "table",
          head: ["Type", "Rules"],
          rows: [
            ["Defining", "no commas; that is OK; object pronoun can be left out"],
            ["Non-defining", "commas; no that; pronoun can't be left out"],
            ["which (whole sentence)", "…, which surprised everyone."],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "who = people; which = things; that = both (defining only).",
            "whose = his / her / their; where = place; when = time.",
            "Extra information → commas, no that.",
            "Don't repeat the noun with *it / him / her*.",
            "Object pronoun in a defining clause can be left out.",
          ],
          uz: [
            "who = odamlar; which = narsalar; that = ikkalasi (faqat aniqlovchida).",
            "whose = his / her / their; where = joy; when = vaqt.",
            "Qoʻshimcha maʼlumot → vergul, that yoʻq.",
            "Otni *it / him / her* bilan takrorlamang.",
            "Aniqlovchi gapdagi toʻldiruvchi olmoshni tushirib qoldirish mumkin.",
          ],
        },
      ],
    },
  ],

  exercises: [
    {
      id: "rc-e1",
      title: ["Choose the pronoun", "Olmoshni tanlang"],
      instr: ["Choose the right word.", "Toʻgʻri soʻzni tanlang."],
      questions: [
        { id: "rc-e1-q1", kind: "choose", prompt: "The girl ___ sits next to me is from Fergana.", options: ["who", "which", "whose"], accepted: ["who", "that"], hint: ["A person.", "Odam."], why: ["Person → **who**.", "Odam → **who**."], tr: "Yonimda oʻtiradigan qiz Fargʻonadan." },
        { id: "rc-e1-q2", kind: "choose", prompt: "Is this the bus ___ goes to the airport?", options: ["which", "who", "where"], accepted: ["which", "that"], hint: ["A thing.", "Narsa."], why: ["Thing → **which / that**.", "Narsa → **which / that**."], tr: "Aeroportga boradigan avtobus shumi?" },
        { id: "rc-e1-q3", kind: "choose", prompt: "That's the restaurant ___ we had our first date.", options: ["where", "which", "when"], accepted: ["where"], hint: ["A place.", "Joy."], why: ["Place → **where**.", "Joy → **where**."], tr: "Bu biz birinchi marta uchrashgan restoran." },
        { id: "rc-e1-q4", kind: "choose", prompt: "I have a friend ___ brother plays for Pakhtakor.", options: ["whose", "who", "which"], accepted: ["whose"], hint: ["his brother.", "uning akasi."], why: ["Possession → **whose**.", "Egalik → **whose**."], tr: "Akasi Paxtakorda oʻynaydigan doʻstim bor." },
        { id: "rc-e1-q5", kind: "choose", prompt: "I'll never forget the day ___ I got my exam results.", options: ["when", "where", "which"], accepted: ["when"], hint: ["A time.", "Vaqt."], why: ["Time → **when**.", "Vaqt → **when**."], tr: "Imtihon natijalarimni olgan kunimni hech qachon unutmayman." },
        { id: "rc-e1-q6", kind: "choose", prompt: "My grandmother, ___ is 85, still walks every day.", options: ["who", "that", "which"], accepted: ["who"], hint: ["Commas = extra information.", "Vergul = qoʻshimcha maʼlumot."], why: ["Non-defining, person → **who** (not *that*).", "Qoʻshimcha, odam → **who** (*that* emas)."], tr: "85 yoshli buvim hali ham har kuni piyoda yuradi." },
        { id: "rc-e1-q7", kind: "choose", prompt: "He failed the test, ___ made his parents angry.", options: ["which", "that", "what"], accepted: ["which"], hint: ["About the whole sentence.", "Butun gapga oid."], why: ["**which** (about the whole idea).", "**which** (butun fikrga oid)."], tr: "U testdan yiqildi, bu esa ota-onasining jahlini chiqardi." },
      ],
    },
    {
      id: "rc-e2",
      title: ["Join the sentences", "Gaplarni birlashtiring"],
      instr: ["Type the missing relative pronoun.", "Tushib qolgan nisbiy olmoshni yozing."],
      questions: [
        { id: "rc-e2-q1", kind: "type", prompt: "I met a man. He speaks six languages. → I met a man ___ speaks six languages.", accepted: ["who", "that"], hint: ["A person, subject.", "Odam, ega."], why: ["**who** / **that**.", "**who** / **that**."], tr: "Olti tilda gapiradigan odam bilan tanishdim." },
        { id: "rc-e2-q2", kind: "type", prompt: "This is the house. I was born in it. → This is the house ___ I was born.", accepted: ["where", "in which"], hint: ["A place.", "Joy."], why: ["**where** (= in which).", "**where** (= in which)."], tr: "Bu men tugʻilgan uy." },
        { id: "rc-e2-q3", kind: "type", prompt: "That's the woman. Her car was stolen. → That's the woman ___ car was stolen.", accepted: ["whose"], hint: ["Her car.", "Uning mashinasi."], why: ["**whose**.", "**whose**."], tr: "Bu mashinasi oʻgʻirlangan ayol." },
        { id: "rc-e2-q4", kind: "type", prompt: "Bukhara is very old. We visited it last year. → Bukhara, ___ we visited last year, is very old.", accepted: ["which"], hint: ["Commas, a thing.", "Vergul, narsa."], why: ["Non-defining → **which**.", "Qoʻshimcha → **which**."], tr: "Biz oʻtgan yili borgan Buxoro juda qadimiy." },
        { id: "rc-e2-q5", kind: "type", prompt: "Mr Karimov is our new teacher. You met him yesterday. → Mr Karimov, ___ you met yesterday, is our new teacher.", accepted: ["who", "whom"], hint: ["Commas, a person.", "Vergul, odam."], why: ["**who** / **whom**.", "**who** / **whom**."], tr: "Kecha tanishgan Karimov domla bizning yangi oʻqituvchimiz." },
        { id: "rc-e2-q6", kind: "type", prompt: "2020 was the year. Everything changed then. → 2020 was the year ___ everything changed.", accepted: ["when", "in which"], hint: ["A time.", "Vaqt."], why: ["**when**.", "**when**."], tr: "2020-yil hamma narsa oʻzgargan yil boʻldi." },
      ],
    },
    {
      id: "rc-e3",
      title: ["Commas or no commas?", "Vergulmi yoki vergulsizmi?"],
      instr: ["Is the sentence correct?", "Gap toʻgʻrimi?"],
      questions: [
        { id: "rc-e3-q1", kind: "rightwrong", prompt: "My mother, that works in a bank, is very organised.", accepted: ["wrong"], hint: ["that with commas?", "Vergul bilan that?"], why: ["→ *My mother, **who** works in a bank, …*", "→ *My mother, who works in a bank, …*"], tr: "Bankda ishlaydigan onam juda tartibli." },
        { id: "rc-e3-q2", kind: "rightwrong", prompt: "The film that we watched last night was boring.", accepted: ["right"], hint: ["Defining: which film?", "Aniqlovchi: qaysi film?"], why: ["Correct.", "Toʻgʻri."], tr: "Kecha kechqurun koʻrgan filmimiz zerikarli edi." },
        { id: "rc-e3-q3", kind: "rightwrong", prompt: "The book I borrowed from you is really good.", accepted: ["right"], hint: ["Can the object pronoun be left out?", "Toʻldiruvchi olmoshni tushirish mumkinmi?"], why: ["Correct: *(that) I borrowed*.", "Toʻgʻri: *(that) I borrowed*."], tr: "Sizdan olgan kitobim haqiqatan ham yaxshi." },
        { id: "rc-e3-q4", kind: "rightwrong", prompt: "The man lives upstairs is very noisy.", accepted: ["wrong"], hint: ["Is the pronoun the subject?", "Olmosh egami?"], why: ["Subject → can't leave out: *The man **who** lives upstairs…*", "Ega → tushirib boʻlmaydi: *The man who lives upstairs…*"], tr: "Yuqori qavatda yashaydigan odam juda shovqinli." },
        { id: "rc-e3-q5", kind: "rightwrong", prompt: "This is the hotel where we stayed in.", accepted: ["wrong"], hint: ["where = in which.", "where = in which."], why: ["→ *the hotel **where** we stayed* or *the hotel we stayed **in***.", "→ *the hotel where we stayed* yoki *the hotel we stayed in*."], tr: "Bu biz toʻxtagan mehmonxona." },
        { id: "rc-e3-q6", kind: "rightwrong", prompt: "Messi, who many people call the best player ever, is from Argentina.", accepted: ["right"], hint: ["Non-defining, person.", "Qoʻshimcha, odam."], why: ["Correct.", "Toʻgʻri."], tr: "Koʻpchilik eng zoʻr futbolchi deb ataydigan Messi Argentinadan." },
      ],
    },
    {
      id: "rc-e4",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing."],
      questions: [
        { id: "rc-e4-q1", kind: "mistake", prompt: "The teacher which taught me English has retired.", badIndex: 2, accepted: ["who", "that"], hint: ["A person.", "Odam."], why: ["*The teacher **who***.", "*The teacher who*."], tr: "Menga ingliz tilini oʻrgatgan oʻqituvchi nafaqaga chiqdi." },
        { id: "rc-e4-q2", kind: "mistake", prompt: "I know a boy who father is a famous singer.", badIndex: 4, accepted: ["whose"], hint: ["his father.", "uning otasi."], why: ["*a boy **whose** father*.", "*a boy whose father*."], tr: "Otasi mashhur qoʻshiqchi boʻlgan bolani bilaman." },
        { id: "rc-e4-q3", kind: "mistake", prompt: "Is this the park which you played as a child?", badIndex: 4, accepted: ["where"], hint: ["A place, and no *in* at the end.", "Joy, oxirida *in* yoʻq."], why: ["*the park **where** you played*.", "*the park where you played*."], tr: "Bolaligingizda oʻynagan bogʻingiz shumi?" },
        { id: "rc-e4-q4", kind: "mistake", prompt: "My phone, that I bought last month, is already broken.", badIndex: 2, accepted: ["which"], hint: ["Commas → no that.", "Vergul → that yoʻq."], why: ["*My phone, **which** I bought…*", "*My phone, which I bought…*"], tr: "Oʻtgan oy sotib olgan telefonim allaqachon buzildi." },
        { id: "rc-e4-q5", kind: "mistake", prompt: "She lost the ring who her grandmother gave her.", badIndex: 4, accepted: ["which", "that"], hint: ["A thing.", "Narsa."], why: ["*the ring **which / that***.", "*the ring which / that*."], tr: "U buvisi bergan uzukni yoʻqotib qoʻydi." },
        { id: "rc-e4-q6", kind: "mistake", prompt: "That's the moment where I decided to become a doctor.", badIndex: 3, accepted: ["when"], hint: ["A time.", "Vaqt."], why: ["*the moment **when***.", "*the moment when*."], tr: "Aynan oʻsha lahzada shifokor boʻlishga qaror qildim." },
      ],
    },
    {
      id: "rc-e5",
      title: ["Put the words in order", "Soʻzlarni tartibga qoʻying"],
      instr: ["Make the sentence.", "Gap tuzing."],
      questions: [
        { id: "rc-e5-q1", kind: "order", prompt: "who / the / won / girl / the race", words: ["the girl", "who", "won", "the race"], accepted: ["the girl who won the race", "The girl who won the race"], hint: ["noun + who + verb.", "ot + who + feʼl."], why: ["**the girl who won the race**", "**the girl who won the race**"], tr: "poygada gʻolib chiqqan qiz" },
        { id: "rc-e5-q2", kind: "order", prompt: "the / where / city / I / up / grew", words: ["the city", "where", "I", "grew", "up"], accepted: ["the city where I grew up", "The city where I grew up"], hint: ["noun + where + subject + verb.", "ot + where + ega + feʼl."], why: ["**the city where I grew up**", "**the city where I grew up**"], tr: "men oʻsgan shahar" },
        { id: "rc-e5-q3", kind: "order", prompt: "whose / the / man / was / car / stolen", words: ["the man", "whose", "car", "was", "stolen"], accepted: ["the man whose car was stolen", "The man whose car was stolen"], hint: ["noun + whose + noun.", "ot + whose + ot."], why: ["**the man whose car was stolen**", "**the man whose car was stolen**"], tr: "mashinasi oʻgʻirlangan odam" },
        { id: "rc-e5-q4", kind: "order", prompt: "I / the book / you / gave / me / read", words: ["I", "read", "the book", "you", "gave", "me"], accepted: ["I read the book you gave me.", "I read the book you gave me"], hint: ["The object pronoun is left out.", "Toʻldiruvchi olmosh tushirib qoldirilgan."], why: ["**I read the book (that) you gave me.**", "**I read the book (that) you gave me.**"], tr: "Siz bergan kitobni oʻqidim." },
        { id: "rc-e5-q5", kind: "order", prompt: "Samarkand, / is / which / very old, / is beautiful", words: ["Samarkand,", "which", "is", "very old,", "is beautiful"], accepted: ["Samarkand, which is very old, is beautiful.", "Samarkand, which is very old, is beautiful"], hint: ["Non-defining in the middle.", "Qoʻshimcha gap oʻrtada."], why: ["**Samarkand, which is very old, is beautiful.**", "**Samarkand, which is very old, is beautiful.**"], tr: "Juda qadimiy boʻlgan Samarqand goʻzal." },
        { id: "rc-e5-q6", kind: "type", prompt: "Is that the man ___ you were talking to?", accepted: ["who", "that", "whom"], hint: ["A person, object.", "Odam, toʻldiruvchi."], why: ["**who / that** (can also be left out).", "**who / that** (tushirib qoldirish ham mumkin)."], tr: "Siz gaplashayotgan odam oʻshami?" },
      ],
    },
    {
      id: "rc-e6",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English.", "Gapni ingliz tilida yozing."],
      questions: [
        { id: "rc-e6-q1", kind: "translate", prompt: "Men oʻqigan kitob juda qiziq edi.", accepted: ["The book I read was very interesting.", "The book that I read was very interesting.", "The book which I read was very interesting.", "The book I read was really interesting.", "The book that I read was really interesting."], hint: ["the book (that) I read …", "the book (that) I read …"], why: ["The book **(that) I read** was very interesting.", "The book **(that) I read** was very interesting."], tr: "The book I read was very interesting." },
        { id: "rc-e6-q2", kind: "translate", prompt: "Bu men tugʻilgan shahar.", accepted: ["This is the city where I was born.", "This is the town where I was born.", "This is the city I was born in.", "This is the town I was born in.", "This is the city in which I was born."], hint: ["the city where …", "the city where …"], why: ["This is the city **where** I was born.", "This is the city **where** I was born."], tr: "This is the city where I was born." },
        { id: "rc-e6-q3", kind: "translate", prompt: "Otasi shifokor boʻlgan bola mening doʻstim.", accepted: ["The boy whose father is a doctor is my friend.", "The boy whose dad is a doctor is my friend.", "The child whose father is a doctor is my friend."], hint: ["whose father …", "whose father …"], why: ["The boy **whose** father is a doctor is my friend.", "The boy **whose** father is a doctor is my friend."], tr: "The boy whose father is a doctor is my friend." },
        { id: "rc-e6-q4", kind: "translate", prompt: "Londonda yashaydigan akam muhandis.", accepted: ["My brother, who lives in London, is an engineer.", "My brother who lives in London is an engineer.", "My older brother, who lives in London, is an engineer."], hint: ["Extra info → commas, who.", "Qoʻshimcha maʼlumot → vergul, who."], why: ["My brother, **who** lives in London, is an engineer.", "My brother, **who** lives in London, is an engineer."], tr: "My brother, who lives in London, is an engineer." },
      ],
    },
    {
      id: "rc-e7",
      title: ["Mixed practice", "Aralash mashq"],
      instr: ["Type the missing word.", "Tushib qolgan soʻzni yozing."],
      questions: [
        { id: "rc-e7-q1", kind: "type", prompt: "A pilot is a person ___ flies planes.", accepted: ["who", "that"], hint: ["A person, subject.", "Odam, ega."], why: ["**who / that**.", "**who / that**."], tr: "Uchuvchi – samolyot boshqaradigan odam." },
        { id: "rc-e7-q2", kind: "type", prompt: "The house ___ windows are painted blue belongs to my uncle.", accepted: ["whose"], hint: ["its windows.", "uning derazalari."], why: ["**whose** (also for things).", "**whose** (narsalar uchun ham)."], tr: "Derazalari koʻkka boʻyalgan uy amakimniki." },
        { id: "rc-e7-q3", kind: "type", prompt: "We stayed in a village ___ there was no internet.", accepted: ["where", "in which"], hint: ["A place.", "Joy."], why: ["**where**.", "**where**."], tr: "Internet boʻlmagan qishloqda qoldik." },
        { id: "rc-e7-q4", kind: "type", prompt: "She sent me a message, ___ I didn't read until the next day.", accepted: ["which"], hint: ["Commas, a thing.", "Vergul, narsa."], why: ["**which**.", "**which**."], tr: "U menga xabar yubordi, men uni ertasi kungacha oʻqimadim." },
        { id: "rc-e7-q5", kind: "type", prompt: "The person to ___ you should write is the manager. (formal)", accepted: ["whom"], hint: ["Preposition + … (formal, person).", "Predlog + … (rasmiy, odam)."], why: ["to **whom**.", "to **whom**."], tr: "Siz yozishingiz kerak boʻlgan odam – menejer." },
        { id: "rc-e7-q6", kind: "type", prompt: "Everything ___ he said was true.", accepted: ["that"], hint: ["After *everything*, use…", "*everything* dan keyin…"], why: ["everything **that** (or nothing).", "everything **that** (yoki hech narsa)."], tr: "U aytgan hamma narsa rost edi." },
      ],
    },
  ],
};
