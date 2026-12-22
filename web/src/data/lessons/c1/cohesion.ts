import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* C1 · Unit 15 · Cohesion and academic style: linkers of addition, contrast, cause and result (moreover, however, consequently, therefore), this/these + summary noun, impersonal style. */

const ADD: Pair = ["Addition: *Moreover, Furthermore, In addition, What is more* – at the start, followed by a comma.", "Qoʻshimcha: *Moreover, Furthermore, In addition* – boshida, vergul bilan."];
const CONTRAST: Pair = ["Contrast: *However, Nevertheless, On the other hand* start a new sentence. *whereas / while* join two clauses.", "Qarama-qarshilik: *However, Nevertheless* yangi gap boshlaydi; *whereas / while* ikki qismni bogʻlaydi."];
const RESULT: Pair = ["Result: *Therefore, Consequently, As a result, Thus* + comma. Cause: *because of / due to* + noun.", "Natija: *Therefore, Consequently, As a result* + vergul. Sabab: *because of / due to* + ot."];
const THIS: Pair = ["*this / these* + summary noun links back: *Algorithms choose our news. **This process** is invisible.*", "*this / these* + umumlashtiruvchi ot oldingi fikrga bogʻlaydi."];
const STYLE: Pair = ["Academic style: avoid *I think, a lot of, get, things*. Use *It can be argued that, a great deal of, obtain, factors*.", "Akademik uslub: *I think, a lot of, get* oʻrniga *It can be argued that, a great deal of, obtain*."];

export const lesson: Lesson = {
  id: "c1-cohesion",
  n: 15,
  title: ["Cohesion and academic style", "Bogʻlanish va akademik uslub"],
  summary: [
    "Link ideas clearly: *Algorithms personalise our news. **As a result**, we see only what we already agree with. **This process**, **moreover**, is invisible. **However**, it can be changed.*",
    "Fikrlarni aniq bogʻlang: *As a result · This process · moreover · However*.",
  ],
  glossary: { algorithm: "algoritm", "filter bubble": "filtr pufagi", personalise: "shaxsiylashtirmoq", bias: "tarafkashlik", reliable: "ishonchli" },
  sections: [
    sec("what",
      p("A **cohesive** text guides the reader from one idea to the next. Linking words show the relationship (addition, contrast, result), and *this / these* + noun refers back to what came before. Academic style is also more **impersonal** and precise.",
        "**Bogʻlangan** matn oʻquvchini bir fikrdan ikkinchisiga yetaklaydi. Bogʻlovchi soʻzlar munosabatni (qoʻshimcha, qarama-qarshilik, natija) koʻrsatadi, *this / these* + ot esa oldingi fikrga ishora qiladi. Akademik uslub **shaxssizroq** va aniqroq."),
      ex("Facebook removed conservative links from his feed. **Consequently**, he no longer saw the other side. **This problem** affects millions of users.", "Facebook uning lentasidan konservativ havolalarni olib tashladi. Natijada u boshqa tomonni koʻrmay qoldi. Bu muammo millionlab foydalanuvchilarga taʼsir qiladi.", ["*Consequently* = result; *This problem* links back.", "*Consequently* = natija; *This problem* oldingi fikrga bogʻlaydi."]),
    ),
    sec("built",
      formula(["Linkers", "Bogʻlovchilar"], [
        { form: "+", formula: "Sentence. Moreover / Furthermore, + sentence.", example: "Fake news spreads fast. **Moreover**, it is hard to correct.", uz: "Soxta yangiliklar tez tarqaladi. Bundan tashqari, ularni tuzatish qiyin." },
        { form: "+", formula: "Sentence. However / Nevertheless, + sentence.", example: "The internet connects us. **However**, it can also divide us.", uz: "Internet bizni bogʻlaydi. Biroq u bizni ajratishi ham mumkin." },
        { form: "+", formula: "clause, whereas / while + clause", example: "Older people read newspapers, **whereas** teenagers use TikTok.", uz: "Keksalar gazeta oʻqiydi, oʻsmirlar esa TikTokdan foydalanadi." },
        { form: "+", formula: "Sentence. Therefore / Consequently / As a result, + sentence.", example: "We click on what we like. **As a result**, we see more of it.", uz: "Yoqqan narsamizni bosamiz. Natijada uni koʻproq koʻramiz." },
        { form: "+", formula: "due to / because of + noun", example: "**Due to** personalisation, two people get different results.", uz: "Shaxsiylashtirish tufayli ikki kishi turli natijalar oladi." }])),
    sec("forms",
      table(["Informal → academic", "Norasmiy → akademik"], ["Informal", "Academic"], [
        ["I think social media is bad.", "It can be argued that social media is harmful."],
        ["a lot of people", "a large number of people / many people"],
        ["get information", "obtain information"],
        ["things that cause it", "factors that cause it"],
        ["So, …", "Therefore, … / Consequently, …"],
        ["But …", "However, …"]])),
    sec("more",
      p("Summary nouns pack the previous idea into one word: *this **process / trend / problem / issue / approach / view***. They make long texts easier to follow.",
        "Umumlashtiruvchi otlar oldingi fikrni bir soʻzga jamlaydi: *this process / trend / problem / issue*."),
      tip("Don't overuse linkers. One per two or three sentences is usually enough.", "Bogʻlovchilarni haddan tashqari koʻp ishlatmang.")),
    sec("exceptions",
      warn("*However* can't join two clauses with a comma: *It's useful, however it's dangerous* ✗. Use a full stop or semicolon: *It's useful; however, it's dangerous.*", "*However* ikki qismni vergul bilan bogʻlay olmaydi; nuqta yoki nuqtali vergul kerak."),
      warn("*Despite / In spite of* + noun or *-ing*, not a clause: *Despite **the risks***, not *Despite it is risky*.", "*Despite* + ot yoki *-ing*: *Despite the risks*.")),
    sec("use",
      table(["Filter bubbles", "Filtr pufaklari"], ["Function", "Sentence"], [
        ["claim", "It can be argued that algorithms now act as editors."],
        ["evidence", "When two friends searched for \"Egypt\", they obtained very different results."],
        ["result", "Consequently, users may never see opposing views."],
        ["solution", "Nevertheless, companies could give users more control."]])),
    sec("signals",
      words(["Moreover", "bundan tashqari"], ["However", "biroq"], ["Consequently", "natijada"], ["whereas", "… esa"], ["due to", "… tufayli"], ["this trend", "bu tendensiya"])),
    sec("uzbek",
      diff(["Uzbek *biroq, ammo* = *however*; *bundan tashqari* = *moreover*; *natijada* = *as a result*.", "English puts a comma after these linkers at the start of a sentence.", "Uzbek *… esa* in contrast = English *whereas*."],
        ["*biroq, ammo* = *however*; *bundan tashqari* = *moreover*; *natijada* = *as a result*.", "Ingliz tilida bu bogʻlovchilardan keyin vergul qoʻyiladi.", "*… esa* = *whereas*."])),
    sec("mistakes",
      mistake("Despite it is useful, social media can be harmful.", "Despite **being** useful, social media can be harmful.", CONTRAST),
      mistake("We click on what we like. Because of, we see more of it.", "We click on what we like. **As a result**, we see more of it.", RESULT),
      mistake("I think a lot of things cause fake news.", "It can be argued that **many factors** cause fake news.", STYLE)),
    sec("summary",
      rule("Add: Moreover, Furthermore. Contrast: However, Nevertheless; whereas. Result: Therefore, Consequently, As a result. Cause: due to + noun. Link back with this + noun. Be impersonal.",
        "Qoʻshish: Moreover, Furthermore. Qarama-qarshilik: However, Nevertheless; whereas. Natija: Therefore, Consequently. Sabab: due to + ot. this + ot bilan bogʻlang. Shaxssiz yozing.")),
  ],
  exercises: [
    exercise("c1co-e1", 1, ["Complete with a linker", "Bogʻlovchi bilan toʻldiring"], ["Write the missing word.", "Tushib qolgan soʻzni yozing."], [
      t("c1co-e1-q1", "Fake news spreads fast. ___, it is hard to correct. (addition)", ["Moreover", "Furthermore", "Additionally"], ADD, ["**Moreover**.", "**Moreover**."], "Soxta yangiliklar tez tarqaladi. Bundan tashqari, ularni tuzatish qiyin."),
      t("c1co-e1-q2", "The internet connects us. ___, it can also divide us. (contrast)", ["However", "Nevertheless", "Nonetheless", "Yet", "Still"], CONTRAST, ["**However**.", "**However**."], "Internet bizni bogʻlaydi. Biroq u bizni ajratishi ham mumkin."),
      t("c1co-e1-q3", "We click on what we like. As a ___, we see more of it.", ["result"], RESULT, ["*As a **result***.", "*As a result*."], "Yoqqan narsamizni bosamiz. Natijada uni koʻproq koʻramiz."),
      t("c1co-e1-q4", "Older people read newspapers, ___ teenagers use TikTok.", ["whereas", "while"], CONTRAST, ["**whereas**.", "**whereas**."], "Keksalar gazeta oʻqiydi, oʻsmirlar esa TikTokdan foydalanadi."),
      t("c1co-e1-q5", "___ to personalisation, two people get different results.", ["Due", "Thanks", "Owing"], RESULT, ["**Due** to + noun.", "**Due** to + ot."], "Shaxsiylashtirish tufayli ikki kishi turli natijalar oladi."),
      t("c1co-e1-q6", "Algorithms decide what we see. ___ process is invisible.", ["This"], THIS, ["**This** process.", "**This** process."], "Biz nimani koʻrishimizni algoritmlar hal qiladi. Bu jarayon koʻrinmas."),
      t("c1co-e1-q7", "It can be ___ that algorithms act as editors. (argue)", ["argued"], STYLE, ["*It can be **argued***.", "*It can be argued*."], "Algoritmlar muharrir vazifasini bajaradi, deyish mumkin."),
      t("c1co-e1-q8", "In ___ of the risks, many people share news without checking it.", ["spite"], CONTRAST, ["*In **spite** of*.", "*In spite of*."], "Xavflarga qaramay, koʻp odamlar yangiliklarni tekshirmay ulashadi."),
    ]),
    exercise("c1co-e2", 2, ["Choose the best linker", "Eng mos bogʻlovchini tanlang"], ["Pick the best answer.", "Eng toʻgʻri javobni tanlang."], [
      c("c1co-e2-q1", "He clicked mostly on liberal links. ___, conservatives disappeared from his feed.", ["Consequently", "However", "Whereas"], RESULT, ["Result → **Consequently**.", "Natija → **Consequently**."], "U asosan liberal havolalarni bosardi. Natijada konservatorlar lentasidan yoʻqoldi."),
      c("c1co-e2-q2", "Personalisation is convenient. ___, it limits what we learn.", ["Nevertheless", "Therefore", "Moreover"], CONTRAST, ["Contrast → **Nevertheless**.", "Qarama-qarshilik → **Nevertheless**."], "Shaxsiylashtirish qulay. Shunga qaramay, u biz oʻrganadigan narsani cheklaydi."),
      c("c1co-e2-q3", "News sites are personalised. ___, search engines are too.", ["Furthermore", "However", "Consequently"], ADD, ["Addition → **Furthermore**.", "Qoʻshimcha → **Furthermore**."], "Yangiliklar saytlari shaxsiylashtirilgan. Bundan tashqari, qidiruv tizimlari ham."),
      c("c1co-e2-q4", "___ the bad weather, the match was cancelled.", ["Because of", "Because", "Therefore"], RESULT, ["*Because of* + noun.", "*Because of* + ot."], "Yomon ob-havo tufayli oʻyin bekor qilindi."),
      c("c1co-e2-q5", "Which sentence is the most academic?", ["Many factors contribute to the problem.", "Lots of things make the problem.", "I think loads of stuff causes it."], STYLE, ["Impersonal and precise.", "Shaxssiz va aniq."], "Muammoga koʻplab omillar sabab boʻladi."),
      c("c1co-e2-q6", "Some users want more control. ___ view is shared by many experts.", ["This", "These", "That's"], THIS, ["Singular → **This** view.", "Birlik → **This** view."], "Baʼzi foydalanuvchilar koʻproq nazoratni xohlaydi. Bu fikrni koʻp mutaxassislar qoʻllaydi."),
      c("c1co-e2-q7", "___ being free, the app collects a lot of personal data.", ["Despite", "Although", "However"], CONTRAST, ["*Despite* + *-ing*.", "*Despite* + *-ing*."], "Bepul boʻlishiga qaramay, ilova koʻp shaxsiy maʼlumot yigʻadi."),
      c("c1co-e2-q8", "The data was unreliable; ___, the results were rejected.", ["therefore", "whereas", "despite"], RESULT, ["Result → **therefore**.", "Natija → **therefore**."], "Maʼlumotlar ishonchsiz edi; shuning uchun natijalar rad etildi."),
    ]),
    exercise("c1co-e3", 3, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("c1co-e3-q1", "The app collects your data. Despite, people love it.", 5, ["However", "Nevertheless", "Still"], CONTRAST, ["Contrast at the start → *However*.", "Boshida qarama-qarshilik → *However*."], "Ilova maʼlumotlaringizni yigʻadi. Biroq odamlar uni yaxshi koʻradi."),
      m("c1co-e3-q2", "Because the rain, the match was cancelled.", 0, ["Because of", "Due to"], RESULT, ["*Because **of*** + noun.", "*Because of* + ot."], "Yomgʻir tufayli oʻyin bekor qilindi."),
      m("c1co-e3-q3", "Algorithms filter our news. These process is invisible.", 4, ["This"], THIS, ["Singular → *This process*.", "Birlik → *This process*."], "Algoritmlar yangiliklarimizni filtrlaydi. Bu jarayon koʻrinmas."),
      m("c1co-e3-q4", "Older people read newspapers, moreover teenagers use TikTok.", 4, ["whereas", "while"], CONTRAST, ["Contrast between clauses → *whereas*.", "Qismlar orasida → *whereas*."], "Keksalar gazeta oʻqiydi, oʻsmirlar esa TikTokdan foydalanadi."),
      m("c1co-e3-q5", "Although the risks, people share news without checking.", 0, ["Despite"], CONTRAST, ["*Although* + clause; noun → *Despite the risks*.", "Ot bilan → *Despite the risks*."], "Xavflarga qaramay, odamlar yangiliklarni tekshirmay ulashadi."),
      m("c1co-e3-q6", "It can be argue that algorithms act as editors.", 3, ["argued"], STYLE, ["*It can be **argued***.", "*It can be argued*."], "Algoritmlar muharrir vazifasini bajaradi, deyish mumkin."),
      rw("c1co-e3-q7", "Social media is useful, however it is also dangerous.", false, CONTRAST, ["*Social media is useful; however, it is also dangerous.*", "*Social media is useful; however, it is also dangerous.*"], "Ijtimoiy tarmoqlar foydali, biroq ular xavfli ham."),
      rw("c1co-e3-q8", "Due to personalisation, two people may obtain different results.", true, RESULT, ["Right!", "Toʻgʻri!"], "Shaxsiylashtirish tufayli ikki kishi turli natijalar olishi mumkin."),
    ]),
    exercise("c1co-e4", 4, ["Rewrite in academic style", "Akademik uslubda qayta yozing"], ["Use the word given.", "Berilgan soʻzdan foydalaning."], [
      f("c1co-e4-q1", "I think social media is harmful. (It can be argued …)", ["It can be argued that social media is harmful."], STYLE, ["*It can be argued that social media is harmful.*", "*It can be argued that social media is harmful.*"], "Ijtimoiy tarmoqlar zararli, deyish mumkin."),
      f("c1co-e4-q2", "We click on what we like, so we see more of it. (As a result)", ["We click on what we like. As a result, we see more of it.", "We click on what we like; as a result, we see more of it."], RESULT, ["*We click on what we like. As a result, we see more of it.*", "*We click on what we like. As a result, we see more of it.*"], "Yoqqan narsamizni bosamiz. Natijada uni koʻproq koʻramiz."),
      f("c1co-e4-q3", "The weather was bad, so the match was cancelled. (Due to …)", ["Due to the bad weather, the match was cancelled.", "Due to bad weather, the match was cancelled.", "Due to the bad weather, the match was canceled."], RESULT, ["*Due to the bad weather, the match was cancelled.*", "*Due to the bad weather, the match was cancelled.*"], "Yomon ob-havo tufayli oʻyin bekor qilindi."),
      f("c1co-e4-q4", "Although it is free, the app collects data. (Despite …)", ["Despite being free, the app collects data.", "Despite being free, the app collects a lot of data."], CONTRAST, ["*Despite being free, the app collects data.*", "*Despite being free, the app collects data.*"], "Bepul boʻlishiga qaramay, ilova maʼlumot yigʻadi."),
      o("c1co-e4-q5", ["This", "trend", "is", "likely", "to continue"], ["This trend is likely to continue."], THIS, ["*This trend is likely to continue.*", "*This trend is likely to continue.*"], "Bu tendensiya davom etishi ehtimoli katta."),
      o("c1co-e4-q6", ["Older people", "read newspapers,", "whereas", "teenagers", "use apps"], ["Older people read newspapers, whereas teenagers use apps."], CONTRAST, ["*Older people read newspapers, whereas teenagers use apps.*", "*Older people read newspapers, whereas teenagers use apps.*"], "Keksalar gazeta oʻqiydi, oʻsmirlar esa ilovalardan foydalanadi."),
    ]),
    exercise("c1co-e5", 5, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("c1co-e5-q1", "Biroq u bizni ajratishi ham mumkin. (However)", ["However, it can also divide us.", "However, it may also divide us.", "However, it can divide us too."], CONTRAST, ["*However, it can also divide us.*", "*However, it can also divide us.*"], "However, it can also divide us."),
      tl("c1co-e5-q2", "Natijada biz faqat rozi boʻladigan narsalarimizni koʻramiz.", ["As a result, we only see what we agree with.", "As a result, we see only what we agree with.", "Consequently, we only see what we agree with.", "Consequently, we see only what we agree with."], RESULT, ["*As a result, we only see what we agree with.*", "*As a result, we only see what we agree with.*"], "As a result, we only see what we agree with."),
      tl("c1co-e5-q3", "Bu jarayon koʻrinmas.", ["This process is invisible."], THIS, ["*This process is invisible.*", "*This process is invisible.*"], "This process is invisible."),
      tl("c1co-e5-q4", "Bundan tashqari, soxta yangiliklarni tuzatish qiyin.", ["Moreover, fake news is hard to correct.", "Furthermore, fake news is hard to correct.", "Moreover, fake news is difficult to correct.", "In addition, fake news is hard to correct."], ADD, ["*Moreover, fake news is hard to correct.*", "*Moreover, fake news is hard to correct.*"], "Moreover, fake news is hard to correct."),
      tl("c1co-e5-q5", "Keksalar gazeta oʻqiydi, oʻsmirlar esa telefondan foydalanadi.", ["Older people read newspapers, whereas teenagers use their phones.", "Older people read newspapers, whereas teenagers use phones.", "Older people read newspapers, while teenagers use their phones.", "Old people read newspapers, whereas teenagers use phones."], CONTRAST, ["*Older people read newspapers, whereas teenagers use their phones.*", "*Older people read newspapers, whereas teenagers use their phones.*"], "Older people read newspapers, whereas teenagers use their phones."),
      tl("c1co-e5-q6", "Yomon ob-havo tufayli oʻyin bekor qilindi. (Due to)", ["Due to the bad weather, the match was cancelled.", "Due to bad weather, the match was cancelled.", "Due to the bad weather, the game was cancelled.", "Due to bad weather, the game was cancelled."], RESULT, ["*Due to the bad weather, the match was cancelled.*", "*Due to the bad weather, the match was cancelled.*"], "Due to the bad weather, the match was cancelled."),
      tl("c1co-e5-q7", "Ijtimoiy tarmoqlar zararli, deyish mumkin.", ["It can be argued that social media is harmful.", "It could be argued that social media is harmful.", "It can be argued that social networks are harmful."], STYLE, ["*It can be argued that social media is harmful.*", "*It can be argued that social media is harmful.*"], "It can be argued that social media is harmful."),
      tl("c1co-e5-q8", "Bepul boʻlishiga qaramay, ilova koʻp maʼlumot yigʻadi. (Despite)", ["Despite being free, the app collects a lot of data.", "Despite being free, the app collects lots of data.", "Despite being free, the app collects a great deal of data.", "Despite being free, the app collects much data."], CONTRAST, ["*Despite being free, the app collects a lot of data.*", "*Despite being free, the app collects a lot of data.*"], "Despite being free, the app collects a lot of data."),
      tl("c1co-e5-q9", "Shuning uchun natijalar rad etildi. (Therefore)", ["Therefore, the results were rejected."], RESULT, ["*Therefore, the results were rejected.*", "*Therefore, the results were rejected.*"], "Therefore, the results were rejected."),
      tl("c1co-e5-q10", "Bu tendensiya davom etishi ehtimoli katta.", ["This trend is likely to continue."], THIS, ["*This trend is likely to continue.*", "*This trend is likely to continue.*"], "This trend is likely to continue."),
    ]),
  ],
};
