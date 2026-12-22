import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* C1 · Unit 3 · Cleft sentences beyond B2: What … is / was, It is / was … that / who, All … is, The reason why … is that, What happened was, What I did was + verb, It wasn't until … that, reversed wh-clefts. */

const WHAT: Pair = ["*What* + clause + *is / was* + the focus: *What makes us happy **is** good relationships.* The verb is singular.", "*What* + gap + *is / was* + diqqat markazi: *What makes us happy is good relationships.* Feʼl birlikda."];
const ITC: Pair = ["*It is / was* + focus + *who* (people) / *that* (anything): *It was my grandfather **who** taught me this.*", "*It is / was* + diqqat + *who* (odamlar) / *that* (har narsa): *It was my grandfather who taught me this.*"];
const ALL: Pair = ["*All (that) I want **is** …* = the only thing I want.", "*All (that) I want is …* = men xohlaydigan yagona narsa."];
const DO: Pair = ["Focus on an action: *What I did **was** (to) call her.* / *What you need to do **is** (to) rest.*", "Harakatga diqqat: *What I did was (to) call her.* / *What you need to do is (to) rest.*"];
const UNTIL: Pair = ["*It wasn't until … that …* = only then: *It wasn't until I was 30 **that** I understood.*", "*It wasn't until … that …* = faqat oʻshanda: *It wasn't until I was 30 that I understood.*"];
const REASON: Pair = ["*The reason (why) … is **that** …*, not *is because*.", "*The reason (why) … is that …*, *is because* emas."];

export const lesson: Lesson = {
  id: "c1-cleft-sentences",
  n: 3,
  title: ["Cleft sentences", "Ajratilgan (cleft) gaplar"],
  summary: [
    "Put the spotlight on what really matters: ***What** keeps us healthy **is** good relationships. **It was** my grandmother **who** taught me this. **All** I want **is** a quiet life.*",
    "Eng muhim narsaga eʼtiborni qarating: *What keeps us healthy is good relationships. It was my grandmother who taught me this.*",
  ],
  glossary: { "cleft sentence": "ajratilgan gap (taʼkid uchun)", focus: "diqqat markazi", fulfilment: "qoniqish hissi", wellbeing: "farovonlik", loneliness: "yolgʻizlik" },
  sections: [
    sec("what",
      p("A **cleft sentence** splits one sentence into two parts to put the **focus** on one piece of information – usually something new, surprising or contrasting. It is very common in speeches and essays.",
        "**Cleft gap** bitta gapni ikki qismga ajratib, bitta maʼlumotga **eʼtibor** qaratadi – odatda yangi, kutilmagan yoki qarama-qarshi narsaga. U nutq va inshoda juda koʻp ishlatiladi."),
      ex("Good relationships keep us happy. → **What** keeps us happy **is** good relationships.", "Yaxshi munosabatlar bizni baxtli qiladi. → Bizni baxtli qiladigan narsa – yaxshi munosabatlar.", ["The focus moves to the end: *good relationships*.", "Diqqat oxirga koʻchadi: *good relationships*."])),
    sec("built",
      formula(["Main patterns", "Asosiy qoliplar"], [
        { form: "+", formula: "What + clause + is / was + focus", example: "**What** surprised me **was** the result.", uz: "Meni hayratga solgan narsa – natija edi." },
        { form: "+", formula: "It is / was + focus + who / that + clause", example: "**It was** money **that** caused the problem.", uz: "Muammoga sabab boʻlgan narsa – pul edi." },
        { form: "+", formula: "All (that) + clause + is / was + focus", example: "**All** I need **is** a good night's sleep.", uz: "Menga kerak boʻlgan yagona narsa – yaxshi uyqu." },
        { form: "+", formula: "What + subject + did / does + was / is + (to) verb", example: "**What** she **did was** start her own company.", uz: "U nima qildi – oʻz kompaniyasini ochdi." }])),
    sec("forms",
      table(["More cleft patterns", "Yana cleft qoliplar"], ["Pattern", "Example"], [
        ["The reason (why) … is that", "The reason why I left is that I wanted a change."],
        ["The person / place / thing (that) … is", "The person I admire most is my teacher."],
        ["What happened was (that)", "What happened was that the train broke down."],
        ["It wasn't until … that", "It wasn't until I lost my health that I valued it."],
        ["Reversed: focus + is what …", "Good relationships are what keep us healthy."]])),
    sec("more",
      p("With a **wh-cleft** about an action, use *do*: *I called the police.* → ***What I did was** call the police.* The *to* before the verb is optional.",
        "Harakat haqidagi **wh-cleft** da *do* ishlatiladi: *I called the police.* → *What I did was call the police.* Feʼldan oldingi *to* ixtiyoriy."),
      tip("In *It*-clefts, the tense of *be* follows the story: *It **is** you who decide. / It **was** in 1938 that the study began.*", "*It*-cleftlarda *be* zamoni hikoyaga mos: *It is you who decide. / It was in 1938 that the study began.*")),
    sec("exceptions",
      warn("Don't add a second subject: *What I need **is** rest*, not *What I need it is rest*.", "Ikkinchi ega qoʻshmang: *What I need is rest*, *What I need it is rest* emas."),
      p("*The reason … is **that** …* is the safe written form. *The reason … is because …* is common in speech but avoided in formal essays.", "*The reason … is that …* – yozuvdagi xavfsiz shakl. *The reason … is because …* ogʻzaki nutqda koʻp, lekin rasmiy inshoda ishlatilmaydi.")),
    sec("use",
      table(["What makes a good life?", "Yaxshi hayot nima?"], ["Idea", "Cleft sentence"], [
        ["relationships", "What keeps people healthy is not money but good relationships."],
        ["loneliness", "It is loneliness, not age, that harms us most."],
        ["family", "It was my grandparents who showed me what really matters."],
        ["simplicity", "All most people really want is to feel close to others."]])),
    sec("signals",
      words(["fulfilment", "qoniqish hissi"], ["wellbeing", "farovonlik"], ["loneliness", "yolgʻizlik"], ["What … is …", "…gan narsa – bu …"], ["It was … who …", "aynan … edi"], ["All I want is …", "men xohlaydigan yagona narsa – …"])),
    sec("uzbek",
      diff(["Uzbek shows focus with word order and *aynan*, *-gina*: *Bizni aynan munosabatlar baxtli qiladi.*", "English uses a special frame: *It is relationships that make us happy.*", "Uzbek *…gan narsa – bu …* is very close to English *What … is …*"],
        ["Oʻzbek tilida diqqat soʻz tartibi va *aynan*, *-gina* bilan koʻrsatiladi: *Bizni aynan munosabatlar baxtli qiladi.*", "Ingliz tili maxsus ramka ishlatadi: *It is relationships that make us happy.*", "Oʻzbekcha *…gan narsa – bu …* inglizcha *What … is …* ga juda yaqin."])),
    sec("mistakes",
      mistake("What I need it is a holiday.", "What I need **is** a holiday.", WHAT),
      mistake("It was my sister which helped me.", "It was my sister **who** helped me.", ITC),
      mistake("The reason I'm late is because the bus broke down.", "The reason I'm late is **that** the bus broke down.", REASON)),
    sec("summary",
      rule("What … is / was + focus. It is / was + focus + who / that. All … is. What I did was + verb. The reason … is that. It wasn't until … that.",
        "What … is / was + diqqat. It is / was + diqqat + who / that. All … is. What I did was + feʼl. The reason … is that. It wasn't until … that.")),
  ],
  exercises: [
    exercise("c1cl-e1", 1, ["Complete the cleft", "Cleft gapni toʻldiring"], ["Write the missing word.", "Tushib qolgan soʻzni yozing."], [
      t("c1cl-e1-q1", "___ makes us happy is good relationships.", ["What"], WHAT, ["**What** … is.", "**What** … is."], "Bizni baxtli qiladigan narsa – yaxshi munosabatlar."),
      t("c1cl-e1-q2", "It was my grandfather ___ taught me to play chess.", ["who", "that"], ITC, ["A person → **who**.", "Odam → **who**."], "Menga shaxmat oʻynashni aynan bobom oʻrgatgan."),
      t("c1cl-e1-q3", "All I want ___ a quiet weekend.", ["is"], ALL, ["*All I want **is**…*", "*All I want is…*"], "Men xohlaydigan yagona narsa – tinch dam olish kunlari."),
      t("c1cl-e1-q4", "What she did ___ start her own business.", ["was"], DO, ["*What she did **was** start…*", "*What she did was start…*"], "U nima qildi – oʻz biznesini boshladi."),
      t("c1cl-e1-q5", "It wasn't until I left home ___ I appreciated my parents.", ["that"], UNTIL, ["*It wasn't until … **that***.", "*It wasn't until … that*."], "Uydan ketgunimcha ota-onamning qadriga yetmagan ekanman."),
      t("c1cl-e1-q6", "The reason why I study English is ___ I want to work abroad.", ["that"], REASON, ["*The reason … is **that***.", "*The reason … is that*."], "Ingliz tilini oʻrganishimning sababi – chet elda ishlashni xohlayman."),
      t("c1cl-e1-q7", "It is loneliness, not age, ___ harms our health most.", ["that", "which"], ITC, ["Not a person → **that**.", "Odam emas → **that**."], "Sogʻligʻimizga eng koʻp zarar yetkazadigan narsa – yosh emas, yolgʻizlik."),
      t("c1cl-e1-q8", "What happened ___ that the train broke down.", ["was"], WHAT, ["*What happened **was** that…*", "*What happened was that…*"], "Nima boʻldi – poyezd buzilib qoldi."),
    ]),
    exercise("c1cl-e2", 2, ["Choose the best cleft", "Eng yaxshi cleftni tanlang"], ["Pick the best answer.", "Eng toʻgʻri javobni tanlang."], [
      c("c1cl-e2-q1", "___ surprised me most was how kind everyone was.", ["What", "That", "Which"], WHAT, ["**What** … was.", "**What** … was."], "Meni eng koʻp hayratga solgan narsa – hammaning mehribonligi edi."),
      c("c1cl-e2-q2", "It was in 1938 ___ the study began.", ["that", "when it", "which"], ITC, ["*It was* + time + **that**.", "*It was* + vaqt + **that**."], "Tadqiqot aynan 1938-yilda boshlangan."),
      c("c1cl-e2-q3", "What you need to do ___ get more sleep.", ["is", "it is", "are"], DO, ["*What you need to do **is** get…*", "*What you need to do is get…*"], "Sizga kerak boʻlgan narsa – koʻproq uxlash."),
      c("c1cl-e2-q4", "Good friends are ___ make life worth living.", ["what", "which", "that what"], WHAT, ["Reversed cleft → **what**.", "Teskari cleft → **what**."], "Hayotni yashashga arziydigan qiladigan narsa – yaxshi doʻstlar."),
      c("c1cl-e2-q5", "The person ___ I admire most is my mother.", ["that", "what", "whose"], ITC, ["*The person that I admire…*", "*The person that I admire…*"], "Men eng koʻp hurmat qiladigan odam – onam."),
      c("c1cl-e2-q6", "It wasn't until she was forty ___ she found her real passion.", ["that", "when", "then"], UNTIL, ["*It wasn't until … **that***.", "*It wasn't until … that*."], "U qirq yoshga kirgandan keyingina oʻzining haqiqiy ishtiyoqini topdi."),
      c("c1cl-e2-q7", "All ___ is a little more time.", ["we need", "what we need", "we need it"], ALL, ["*All **we need** is…*", "*All we need is…*"], "Bizga kerak boʻlgan yagona narsa – biroz koʻproq vaqt."),
      c("c1cl-e2-q8", "It's not the money ___ matters, it's the experience.", ["that", "what", "who"], ITC, ["*It's not … **that** matters*.", "*It's not … that matters*."], "Muhimi pul emas, tajriba."),
    ]),
    exercise("c1cl-e3", 3, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("c1cl-e3-q1", "It was my sister which helped me most.", 4, ["who", "that"], ITC, ["A person → *who*.", "Odam → *who*."], "Menga eng koʻp yordam bergan – opam edi."),
      m("c1cl-e3-q2", "The reason I left is because I wanted a change. (formal English)", 5, ["that"], REASON, ["*The reason … is that*.", "*The reason … is that*."], "Ketishimning sababi – oʻzgarish xohlaganim edi."),
      m("c1cl-e3-q3", "What I did were call my parents.", 3, ["was"], DO, ["*What I did **was**…*", "*What I did was…*"], "Nima qildim – ota-onamga qoʻngʻiroq qildim."),
      m("c1cl-e3-q4", "It wasn't until midnight when she finally arrived.", 4, ["that"], UNTIL, ["*It wasn't until … that*.", "*It wasn't until … that*."], "U faqat yarim tunda yetib keldi."),
      m("c1cl-e3-q5", "Which I love about this city is its history.", 0, ["What"], WHAT, ["*What I love…*", "*What I love…*"], "Bu shaharda menga yoqadigan narsa – uning tarixi."),
      m("c1cl-e3-q6", "All I wants is a cup of tea.", 2, ["want"], ALL, ["*I want*.", "*I want*."], "Menga kerak boʻlgan yagona narsa – bir piyola choy."),
      rw("c1cl-e3-q7", "What keeps us healthy is good relationships.", true, WHAT, ["Right!", "Toʻgʻri!"], "Bizni sogʻlom saqlaydigan narsa – yaxshi munosabatlar."),
      rw("c1cl-e3-q8", "What I need it is more time.", false, WHAT, ["*What I need is more time.*", "*What I need is more time.*"], "Menga kerak boʻlgan narsa – koʻproq vaqt."),
    ]),
    exercise("c1cl-e4", 4, ["Rewrite as a cleft", "Cleft gap qilib qayta yozing"], ["Start with the words given.", "Berilgan soʻzlardan boshlang."], [
      f("c1cl-e4-q1", "Good relationships keep us healthy. (What …)", ["What keeps us healthy is good relationships.", "What keeps us healthy are good relationships."], WHAT, ["*What keeps us healthy is good relationships.*", "*What keeps us healthy is good relationships.*"], "Bizni sogʻlom saqlaydigan narsa – yaxshi munosabatlar."),
      f("c1cl-e4-q2", "My teacher changed my life. (It was …)", ["It was my teacher who changed my life.", "It was my teacher that changed my life."], ITC, ["*It was my teacher who changed my life.*", "*It was my teacher who changed my life.*"], "Hayotimni oʻzgartirgan – oʻqituvchim edi."),
      f("c1cl-e4-q3", "I only want some peace and quiet. (All …)", ["All I want is some peace and quiet.", "All that I want is some peace and quiet."], ALL, ["*All I want is some peace and quiet.*", "*All I want is some peace and quiet.*"], "Men xohlaydigan yagona narsa – biroz tinchlik."),
      f("c1cl-e4-q4", "I only understood the problem when I was older. (It wasn't until …)", ["It wasn't until I was older that I understood the problem.", "It was not until I was older that I understood the problem."], UNTIL, ["*It wasn't until I was older that I understood the problem.*", "*It wasn't until I was older that I understood the problem.*"], "Muammoni faqat kattaroq boʻlganimda tushundim."),
      o("c1cl-e4-q5", ["What", "was", "she did", "move to the countryside"], ["What she did was move to the countryside."], DO, ["*What she did was move to the countryside.*", "*What she did was move to the countryside.*"], "U nima qildi – qishloqqa koʻchib ketdi."),
      o("c1cl-e4-q6", ["The reason", "is that", "I moved", "I wanted a change"], ["The reason I moved is that I wanted a change."], REASON, ["*The reason I moved is that I wanted a change.*", "*The reason I moved is that I wanted a change.*"], "Koʻchishimning sababi – oʻzgarish xohlaganim."),
    ]),
    exercise("c1cl-e5", 5, ["Say it in English", "Inglizcha ayting"], ["Write a cleft sentence in English.", "Inglizcha cleft gap yozing."], [
      tl("c1cl-e5-q1", "Bizni baxtli qiladigan narsa – yaxshi munosabatlar.", ["What makes us happy is good relationships.", "What makes us happy are good relationships."], WHAT, ["*What makes us happy is good relationships.*", "*What makes us happy is good relationships.*"], "What makes us happy is good relationships."),
      tl("c1cl-e5-q2", "Menga buni aynan bobom oʻrgatgan.", ["It was my grandfather who taught me this.", "It was my grandfather that taught me this.", "It was my grandpa who taught me this."], ITC, ["*It was my grandfather who taught me this.*", "*It was my grandfather who taught me this.*"], "It was my grandfather who taught me this."),
      tl("c1cl-e5-q3", "Menga kerak boʻlgan yagona narsa – yaxshi uyqu.", ["All I need is a good sleep.", "All I need is good sleep.", "All I need is a good night's sleep.", "All that I need is a good sleep."], ALL, ["*All I need is a good night's sleep.*", "*All I need is a good night's sleep.*"], "All I need is a good night's sleep."),
      tl("c1cl-e5-q4", "Pul baxt keltirmaydi – baxtni odamlar keltiradi.", ["It is not money that brings happiness, it is people.", "It's not money that brings happiness, it's people.", "It isn't money that brings happiness, it's people.", "It is not money that makes us happy, it is people.", "It's not money that makes us happy, it's people."], ITC, ["*It's not money that brings happiness, it's people.*", "*It's not money that brings happiness, it's people.*"], "It's not money that brings happiness, it's people."),
      tl("c1cl-e5-q5", "Kechikishimning sababi – avtobus buzilib qoldi.", ["The reason I am late is that the bus broke down.", "The reason I'm late is that the bus broke down.", "The reason why I'm late is that the bus broke down.", "The reason why I am late is that the bus broke down.", "The reason I was late is that the bus broke down.", "The reason I was late was that the bus broke down."], REASON, ["*The reason I'm late is that the bus broke down.*", "*The reason I'm late is that the bus broke down.*"], "The reason I'm late is that the bus broke down."),
      tl("c1cl-e5-q6", "Uydan ketgunimcha ota-onamning qadriga yetmagan ekanman.", ["It wasn't until I left home that I appreciated my parents.", "It was not until I left home that I appreciated my parents.", "It wasn't until I left home that I valued my parents."], UNTIL, ["*It wasn't until I left home that I appreciated my parents.*", "*It wasn't until I left home that I appreciated my parents.*"], "It wasn't until I left home that I appreciated my parents."),
      tl("c1cl-e5-q7", "Sizga kerak boʻlgan narsa – dam olish.", ["What you need is a rest.", "What you need is rest.", "What you need is to rest.", "What you need to do is rest.", "What you need to do is to rest."], WHAT, ["*What you need is rest.*", "*What you need is rest.*"], "What you need is rest."),
      tl("c1cl-e5-q8", "Men eng koʻp hurmat qiladigan odam – onam.", ["The person I admire most is my mother.", "The person who I admire most is my mother.", "The person that I admire most is my mother.", "The person I respect most is my mother.", "The person I admire most is my mum.", "The person I respect the most is my mother."], ITC, ["*The person I admire most is my mother.*", "*The person I admire most is my mother.*"], "The person I admire most is my mother."),
      tl("c1cl-e5-q9", "Meni hayratga solgan narsa – uning mehribonligi edi.", ["What surprised me was his kindness.", "What surprised me was her kindness.", "What surprised me was how kind he was.", "What surprised me was how kind she was."], WHAT, ["*What surprised me was her kindness.*", "*What surprised me was her kindness.*"], "What surprised me was her kindness."),
      tl("c1cl-e5-q10", "U nima qildi – ishini tashlab, sayohatga ketdi.", ["What she did was leave her job and go travelling.", "What he did was leave his job and go travelling.", "What she did was quit her job and go travelling.", "What he did was quit his job and go travelling.", "What she did was leave her job and travel.", "What he did was leave his job and travel."], DO, ["*What she did was leave her job and go travelling.*", "*What she did was leave her job and go travelling.*"], "What she did was leave her job and go travelling."),
    ]),
  ],
};
