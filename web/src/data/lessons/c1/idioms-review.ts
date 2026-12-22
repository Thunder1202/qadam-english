import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* C1 · Unit 18 · Review and idioms: leadership idioms (lead by example, go the extra mile, call the shots, on the same page, get the ball rolling, think outside the box, a tall order, take the lead) + mixed review of C1 grammar. */

const IDIOM: Pair = ["An idiom's meaning is not the sum of its words: *call the shots* = be the one who decides.", "Iboraning maʼnosi soʻzlar yigʻindisi emas: *call the shots* = qaror qabul qiluvchi boʻlmoq."];
const FIXED: Pair = ["Idioms are fixed: don't change the words – *go the extra mile*, not *go the additional mile*.", "Iboralar qatʼiy: soʻzlarni oʻzgartirmang."];
const INV: Pair = ["Review: negative word first → inversion: ***Never have I** seen such a leader.*", "Takrorlash: inkor soʻz oldinda → inversiya."];
const CLEFT: Pair = ["Review: cleft sentence for focus: ***What** great leaders do **is** start with why.*", "Takrorlash: urgʻu uchun ajratma gap: *What great leaders do is …*"];
const MIX: Pair = ["Review: C1 structures – inversion, cleft, passive reporting, subjunctive, the more…the more.", "Takrorlash: C1 tuzilmalari."];

export const lesson: Lesson = {
  id: "c1-idioms-review",
  n: 18,
  title: ["Review and idioms", "Takrorlash va iboralar"],
  summary: [
    "Use idioms naturally and bring your C1 grammar together: *Great leaders **lead by example** and **go the extra mile**. **What** they do **is** start with why. **Never have I** felt so inspired.*",
    "Iboralarni tabiiy ishlating va C1 grammatikasini birlashtiring: *lead by example · go the extra mile · What they do is … · Never have I …*",
  ],
  glossary: { leadership: "yetakchilik", inspire: "ilhomlantirmoq", purpose: "maqsad", loyalty: "sadoqat", vision: "orzu, kelajak tasavvuri" },
  sections: [
    sec("what",
      p("**Idioms** are fixed phrases whose meaning you can't guess from the words. C1 speakers use them to sound natural – but only a few, in the right place. This unit also **reviews** the key C1 structures from units 1–17.",
        "**Iboralar** – maʼnosini soʻzlardan taxmin qilib boʻlmaydigan qatʼiy birikmalar. C1 darajadagi soʻzlovchilar ularni tabiiy eshitilish uchun ishlatadi – lekin oz va oʻrinli. Bu boʻlim 1–17-boʻlimlardagi asosiy C1 tuzilmalarini ham **takrorlaydi**."),
      ex("A good captain doesn't just **call the shots** – she **leads by example**.", "Yaxshi sardor faqat buyruq bermaydi – u oʻrnak boʻlib yetaklaydi.", ["Two leadership idioms.", "Yetakchilik haqida ikki ibora."])),
    sec("built",
      formula(["Leadership idioms", "Yetakchilik iboralari"], [
        { form: "+", formula: "lead by example", example: "Our coach **leads by example** – he trains with us.", uz: "Murabbiyimiz oʻrnak boʻlib yetaklaydi – biz bilan birga mashq qiladi." },
        { form: "+", formula: "go the extra mile", example: "She always **goes the extra mile** for her students.", uz: "U oʻquvchilari uchun doim koʻproq harakat qiladi." },
        { form: "+", formula: "call the shots", example: "In this project, the client **calls the shots**.", uz: "Bu loyihada mijoz qaror qabul qiladi." },
        { form: "+", formula: "be on the same page", example: "Before we start, let's make sure we're **on the same page**.", uz: "Boshlashdan oldin bir xil fikrda ekanimizga ishonch hosil qilaylik." },
        { form: "+", formula: "get the ball rolling", example: "I'll **get the ball rolling** with a short introduction.", uz: "Qisqa kirish soʻzi bilan ishni boshlab beraman." }])),
    sec("forms",
      table(["More idioms", "Yana iboralar"], ["Idiom", "Meaning", "Example"], [
        ["think outside the box", "think creatively", "We need to think outside the box."],
        ["a tall order", "a very difficult task", "Finishing by Friday is a tall order."],
        ["take the lead", "start leading", "Aziza took the lead in the group project."],
        ["bite off more than you can chew", "try to do too much", "Don't bite off more than you can chew."],
        ["the bottom line", "the most important fact", "The bottom line is: people follow why, not what."],
        ["pull your weight", "do your fair share of work", "Everyone has to pull their weight."]])),
    sec("more",
      p("Grammar review: **inversion** (*Never have I…*), **cleft** (*What matters is…*), **passive reporting** (*He is said to…*), **subjunctive** (*It's essential that he be…*), **the more…the more**, **inverted conditionals** (*Had I known…*), **concession** (*Despite…*).",
        "Grammatika takrori: inversiya, ajratma gap, majhul xabar, subjunktiv, the more…the more, inversiyali shart, toʻsiqsizlik."),
      tip("Use one or two idioms per text, not ten. Too many sound unnatural.", "Bir matnda bir-ikkita ibora yetarli.")),
    sec("exceptions",
      warn("Idioms keep their form: *go the extra mile*, *call the shots* (plural *shots*), *on the same page* (not *on one page*).", "Iboralar shaklini saqlaydi: *call the shots* (koʻplik)."),
      warn("Many idioms are informal. In an academic essay, prefer plain words: *a very difficult task* instead of *a tall order*.", "Koʻp iboralar norasmiy; akademik inshoda oddiy soʻzlarni afzal koʻring.")),
    sec("use",
      table(["Start with why", "\"Nega\"dan boshlang"], ["Idea", "Sentence"], [
        ["cleft", "What great leaders do is start with why."],
        ["the more", "The clearer your purpose, the more people will follow you."],
        ["passive reporting", "The Wright brothers are said to have inspired their team with a dream."],
        ["idiom", "Inspiring leaders lead by example."]])),
    sec("signals",
      words(["lead by example", "oʻrnak boʻlib yetaklamoq"], ["go the extra mile", "koʻproq harakat qilmoq"], ["call the shots", "qaror qabul qilmoq"], ["on the same page", "bir xil fikrda"], ["a tall order", "juda qiyin vazifa"], ["pull your weight", "oʻz ulushini bajarmoq"])),
    sec("uzbek",
      diff(["Uzbek has its own idioms: *qoʻli gul* (skilful), *koʻz tegmasin*.", "Translate the meaning, not the words: *call the shots* ≠ *oʻq otmoq*.", "*oʻrnak boʻlmoq* = *lead by example*."],
        ["Oʻzbek tilining oʻz iboralari bor: *qoʻli gul*, *koʻz tegmasin*.", "Soʻzni emas, maʼnoni tarjima qiling: *call the shots* ≠ *oʻq otmoq*.", "*oʻrnak boʻlmoq* = *lead by example*."])),
    sec("mistakes",
      mistake("She always goes the additional mile.", "She always goes the **extra** mile.", FIXED),
      mistake("Never I have seen such a leader.", "Never **have I** seen such a leader.", INV),
      mistake("What great leaders do it is start with why.", "What great leaders do **is** start with why.", CLEFT)),
    sec("summary",
      rule("Idioms are fixed and mostly informal: lead by example, go the extra mile, call the shots, on the same page, a tall order. Review: Never have I…, What … is…, is said to…, Had I…, Despite…",
        "Iboralar qatʼiy va koʻpincha norasmiy. Takrorlash: Never have I…, What … is…, is said to…, Had I…, Despite…")),
  ],
  exercises: [
    exercise("c1id-e1", 1, ["Complete the idiom", "Iborani toʻldiring"], ["Write the missing word.", "Tushib qolgan soʻzni yozing."], [
      t("c1id-e1-q1", "Our coach leads by ___ – he trains with us every day.", ["example"], IDIOM, ["*lead by **example***.", "*lead by example*."], "Murabbiyimiz oʻrnak boʻlib yetaklaydi – har kuni biz bilan mashq qiladi."),
      t("c1id-e1-q2", "She always goes the extra ___ for her students.", ["mile"], FIXED, ["*the extra **mile***.", "*the extra mile*."], "U oʻquvchilari uchun doim koʻproq harakat qiladi."),
      t("c1id-e1-q3", "In this team, the captain calls the ___ .", ["shots"], FIXED, ["*call the **shots***.", "*call the shots*."], "Bu jamoada qarorlarni sardor qabul qiladi."),
      t("c1id-e1-q4", "Let's make sure we're all on the same ___ .", ["page"], FIXED, ["*on the same **page***.", "*on the same page*."], "Hammamiz bir xil fikrda ekanimizga ishonch hosil qilaylik."),
      t("c1id-e1-q5", "Finishing the whole project by Friday is a tall ___ .", ["order"], IDIOM, ["*a tall **order***.", "*a tall order*."], "Butun loyihani jumagacha tugatish – juda qiyin vazifa."),
      t("c1id-e1-q6", "Never ___ I seen such an inspiring speech. (inversion)", ["have"], INV, ["*Never **have** I*.", "*Never have I*."], "Hech qachon bunday ilhomlantiruvchi nutqni koʻrmaganman."),
      t("c1id-e1-q7", "What great leaders do ___ start with why. (cleft)", ["is"], CLEFT, ["*What … do **is***.", "*What … do is*."], "Buyuk yetakchilar \"nega\"dan boshlaydi."),
      t("c1id-e1-q8", "Everyone in the group has to pull their ___ .", ["weight"], IDIOM, ["*pull their **weight***.", "*pull their weight*."], "Guruhdagi har kim oʻz ulushini bajarishi kerak."),
    ]),
    exercise("c1id-e2", 2, ["Choose the best answer", "Eng yaxshi javobni tanlang"], ["Pick the best answer.", "Eng toʻgʻri javobni tanlang."], [
      c("c1id-e2-q1", "\"Think outside the box\" means …", ["think creatively", "think about boxes", "stay at home"], IDIOM, ["Creative thinking.", "Ijodiy fikrlash."], "Ijodiy fikrlamoq."),
      c("c1id-e2-q2", "I'll get the ball ___ with a short introduction.", ["rolling", "running", "moving on"], FIXED, ["*get the ball **rolling***.", "*get the ball rolling*."], "Qisqa kirish bilan ishni boshlab beraman."),
      c("c1id-e2-q3", "Don't bite off more than you can ___ .", ["chew", "eat", "bite"], FIXED, ["*more than you can **chew***.", "*more than you can chew*."], "Kuchingiz yetmaydigan ishni boʻyningizga olmang."),
      c("c1id-e2-q4", "Rarely ___ a leader inspire so many people.", ["does", "is", "has it"], INV, ["*Rarely **does** a leader inspire*.", "*Rarely does a leader inspire*."], "Yetakchi kamdan-kam shuncha odamni ilhomlantiradi."),
      c("c1id-e2-q5", "The Wright brothers are said ___ inspired their team with a dream.", ["to have", "that they", "having"], MIX, ["Passive reporting → **to have** + pp.", "Majhul xabar → **to have** + III."], "Aytishlaricha, aka-uka Raytlar jamoasini orzu bilan ilhomlantirgan."),
      c("c1id-e2-q6", "The clearer your purpose, ___ people will follow you.", ["the more", "more", "the most"], MIX, ["**the more**.", "**the more**."], "Maqsadingiz qanchalik aniq boʻlsa, odamlar sizga shunchalik koʻp ergashadi."),
      c("c1id-e2-q7", "Aziza ___ the lead in the group project.", ["took", "made", "did"], FIXED, ["*take the lead*.", "*take the lead*."], "Aziza guruh loyihasida yetakchilikni oʻz qoʻliga oldi."),
      c("c1id-e2-q8", "It's essential that every member ___ heard.", ["be", "is being", "will be"], MIX, ["Subjunctive → **be**.", "Subjunktiv → **be**."], "Har bir aʼzoning fikri tinglanishi shart."),
    ]),
    exercise("c1id-e3", 3, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("c1id-e3-q1", "She always goes the additional mile.", 4, ["extra"], FIXED, ["*the **extra** mile*.", "*the extra mile*."], "U doim koʻproq harakat qiladi."),
      m("c1id-e3-q2", "In this project, the client calls the shot.", 7, ["shots"], FIXED, ["*call the **shots***.", "*call the shots*."], "Bu loyihada qarorni mijoz qabul qiladi."),
      m("c1id-e3-q3", "Our coach leads by examples.", 4, ["example"], FIXED, ["*lead by **example***.", "*lead by example*."], "Murabbiyimiz oʻrnak boʻlib yetaklaydi."),
      m("c1id-e3-q4", "Had I know about the meeting, I would have come.", 2, ["known"], MIX, ["*Had I **known***.", "*Had I known*."], "Majlis haqida bilganimda, kelgan boʻlardim."),
      rw("c1id-e3-q5", "Despite of the problems, the team kept going.", false, MIX, ["*Despite the problems* or *In spite of the problems*.", "*In spite of the problems*."], "Muammolarga qaramay, jamoa davom etdi."),
      m("c1id-e3-q6", "Not only did she leads the team, but she also taught.", 4, ["lead"], INV, ["*Not only did she **lead** …*", "*Not only did she lead …*"], "U nafaqat jamoani boshqardi, balki dars ham berdi."),
      rw("c1id-e3-q7", "What great leaders do it is start with why.", false, CLEFT, ["*What great leaders do is start with why.*", "*What great leaders do is start with why.*"], "Buyuk yetakchilar \"nega\"dan boshlaydi."),
      rw("c1id-e3-q8", "Before we start, let's make sure we're on the same page.", true, IDIOM, ["Right!", "Toʻgʻri!"], "Boshlashdan oldin bir xil fikrda ekanimizga ishonch hosil qilaylik."),
    ]),
    exercise("c1id-e4", 4, ["Rewrite with C1 grammar", "C1 grammatikasi bilan qayta yozing"], ["Use the words given.", "Berilgan soʻzlardan foydalaning."], [
      f("c1id-e4-q1", "I have never seen such a leader. (Never …)", ["Never have I seen such a leader."], INV, ["*Never have I seen such a leader.*", "*Never have I seen such a leader.*"], "Hech qachon bunday yetakchini koʻrmaganman."),
      f("c1id-e4-q2", "Great leaders start with why. (What great leaders do …)", ["What great leaders do is start with why.", "What great leaders do is to start with why."], CLEFT, ["*What great leaders do is start with why.*", "*What great leaders do is start with why.*"], "Buyuk yetakchilar \"nega\"dan boshlaydi."),
      f("c1id-e4-q3", "People say that he is a great leader. (He is said …)", ["He is said to be a great leader."], MIX, ["*He is said to be a great leader.*", "*He is said to be a great leader.*"], "Aytishlaricha, u buyuk yetakchi."),
      f("c1id-e4-q4", "This task is very difficult. (tall order)", ["This task is a tall order.", "This is a tall order."], IDIOM, ["*This task is a tall order.*", "*This task is a tall order.*"], "Bu vazifa juda qiyin."),
      o("c1id-e4-q5", ["People", "don't buy", "what you do;", "they buy", "why you do it"], ["People don't buy what you do; they buy why you do it."], CLEFT, ["*People don't buy what you do; they buy why you do it.*", "*People don't buy what you do; they buy why you do it.*"], "Odamlar siz nima qilishingizni emas, nega qilishingizni sotib oladi."),
      o("c1id-e4-q6", ["Not only", "did she", "lead by example,", "but she also", "went the extra mile"], ["Not only did she lead by example, but she also went the extra mile."], INV, ["*Not only did she lead by example, but she also went the extra mile.*", "*Not only did she lead by example, but she also went the extra mile.*"], "U nafaqat oʻrnak boʻldi, balki koʻproq harakat ham qildi."),
    ]),
    exercise("c1id-e5", 5, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("c1id-e5-q1", "Murabbiyimiz oʻrnak boʻlib yetaklaydi.", ["Our coach leads by example."], IDIOM, ["*Our coach leads by example.*", "*Our coach leads by example.*"], "Our coach leads by example."),
      tl("c1id-e5-q2", "U oʻquvchilari uchun doim koʻproq harakat qiladi. (extra mile)", ["She always goes the extra mile for her students.", "He always goes the extra mile for his students.", "She always goes the extra mile for her pupils.", "He always goes the extra mile for his pupils."], FIXED, ["*She always goes the extra mile for her students.*", "*She always goes the extra mile for her students.*"], "She always goes the extra mile for her students."),
      tl("c1id-e5-q3", "Hech qachon bunday yetakchini koʻrmaganman. (Never …)", ["Never have I seen such a leader.", "Never have I seen a leader like this."], INV, ["*Never have I seen such a leader.*", "*Never have I seen such a leader.*"], "Never have I seen such a leader."),
      tl("c1id-e5-q4", "Buyuk yetakchilar \"nega\"dan boshlaydi. (What …)", ["What great leaders do is start with why.", "What great leaders do is to start with why."], CLEFT, ["*What great leaders do is start with why.*", "*What great leaders do is start with why.*"], "What great leaders do is start with why."),
      tl("c1id-e5-q5", "Bu jamoada qarorlarni sardor qabul qiladi. (shots)", ["In this team, the captain calls the shots.", "The captain calls the shots in this team.", "In this team the captain calls the shots."], FIXED, ["*In this team, the captain calls the shots.*", "*In this team, the captain calls the shots.*"], "In this team, the captain calls the shots."),
      tl("c1id-e5-q6", "Hammamiz bir xil fikrda ekanimizga ishonch hosil qilaylik.", ["Let's make sure we're all on the same page.", "Let's make sure we are all on the same page.", "Let's make sure that we're all on the same page.", "Let's make sure we're on the same page."], FIXED, ["*Let's make sure we're all on the same page.*", "*Let's make sure we're all on the same page.*"], "Let's make sure we're all on the same page."),
      tl("c1id-e5-q7", "Maqsadingiz qanchalik aniq boʻlsa, odamlar shunchalik koʻp ergashadi.", ["The clearer your purpose, the more people will follow you.", "The clearer your purpose is, the more people will follow you.", "The clearer your purpose, the more people follow you."], MIX, ["*The clearer your purpose, the more people will follow you.*", "*The clearer your purpose, the more people will follow you.*"], "The clearer your purpose, the more people will follow you."),
      tl("c1id-e5-q8", "Aytishlaricha, u buyuk yetakchi. (is said)", ["He is said to be a great leader.", "She is said to be a great leader."], MIX, ["*He is said to be a great leader.*", "*He is said to be a great leader.*"], "He is said to be a great leader."),
      tl("c1id-e5-q9", "Guruhdagi har kim oʻz ulushini bajarishi kerak. (weight)", ["Everyone in the group has to pull their weight.", "Everyone in the group must pull their weight.", "Everyone in the group should pull their weight.", "Everybody in the group has to pull their weight."], IDIOM, ["*Everyone in the group has to pull their weight.*", "*Everyone in the group has to pull their weight.*"], "Everyone in the group has to pull their weight."),
      tl("c1id-e5-q10", "Butun loyihani jumagacha tugatish – juda qiyin vazifa. (tall order)", ["Finishing the whole project by Friday is a tall order.", "Finishing the entire project by Friday is a tall order.", "Finishing the whole project by Friday is quite a tall order."], IDIOM, ["*Finishing the whole project by Friday is a tall order.*", "*Finishing the whole project by Friday is a tall order.*"], "Finishing the whole project by Friday is a tall order."),
    ]),
  ],
};
