import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* C1 · Unit 7 · Passive reporting (It is said that…, He is said to be / to have been…, There is thought to be…) and nominalisation (decide → decision; crime increased → the increase in crime). */

const ITIS: Pair = ["*It is + said / believed / thought / known / reported + that + clause*: *It is widely believed **that** prison stops crime.*", "*It is + said / believed / thought / known / reported + that + gap*."];
const TOBE: Pair = ["Subject + *is said / believed* + **to** + verb (same time): *He **is said to be** innocent.*", "Ega + *is said / believed* + to + feʼl (bir vaqt): *He is said to be innocent.*"];
const TOHAVE: Pair = ["Earlier action → *to have* + past participle: *She **is believed to have left** the country.*", "Oldingi ish → *to have* + 3-shakl: *She is believed to have left the country.*"];
const THERE: Pair = ["*There is / are + said / thought + to be*: *There **are thought to be** 2,000 prisoners.*", "*There is / are + said / thought + to be*."];
const NOUN: Pair = ["Nominalisation = verb / adjective → noun: *punish → punishment, decide → decision, fair → fairness*. It makes writing formal and compact.", "Nominalizatsiya = feʼl / sifat → ot: *punish → punishment, decide → decision*. Yozuvni rasmiy va ixcham qiladi."];

export const lesson: Lesson = {
  id: "c1-passive-reporting",
  n: 7,
  title: ["Passive reporting and nominalisation", "Majhul xabar va otlashtirish"],
  summary: [
    "Write like a newspaper or a formal report: ***It is widely believed that** harsh punishment stops crime. The man **is said to have been** in prison for 30 years. **The rehabilitation of** young offenders should be a priority.*",
    "Gazeta yoki rasmiy hisobotdagidek yozing: *It is widely believed that harsh punishment stops crime. The man is said to have been in prison for 30 years.*",
  ],
  glossary: { "passive reporting": "majhul xabar berish", nominalisation: "otlashtirish", injustice: "adolatsizlik", rehabilitation: "qayta tarbiyalash, jamiyatga qaytarish", sentence: "jazo muddati" },
  sections: [
    sec("what",
      p("When we don't know or don't want to say **who** said or believes something, we use **passive reporting**. It sounds objective and is typical of news, reports and essays. **Nominalisation** – using nouns instead of verbs – makes the same texts more formal.",
        "Kim aytgani yoki ishonishini bilmaganda yoki aytmoqchi boʻlmaganda **majhul xabar** ishlatamiz. U xolis eshitiladi va yangilik, hisobot va inshoga xos. **Otlashtirish** – feʼl oʻrniga ot ishlatish – bu matnlarni rasmiyroq qiladi."),
      ex("People say that the prisoner is innocent. → **The prisoner is said to be** innocent. / **It is said that** the prisoner is innocent.", "Odamlar mahbusni aybsiz deyishadi.", ["Two patterns with the same meaning.", "Bir xil maʼnodagi ikki qolip."])),
    sec("built",
      formula(["Passive reporting patterns", "Majhul xabar qoliplari"], [
        { form: "+", formula: "It + is / was + said / believed … + that + clause", example: "**It is reported that** crime has fallen.", uz: "Jinoyatchilik kamaygani xabar qilinmoqda." },
        { form: "+", formula: "Subject + is said … + to + verb", example: "The judge **is thought to be** fair.", uz: "Sudya adolatli deb hisoblanadi." },
        { form: "+", formula: "Subject + is said … + to have + V3", example: "He **is known to have stolen** the car.", uz: "U mashinani oʻgʻirlagani maʼlum." },
        { form: "+", formula: "There + is / are + said … + to be", example: "**There is said to be** a problem with the system.", uz: "Tizimda muammo bor deyishadi." }])),
    sec("forms",
      table(["Nominalisation", "Otlashtirish"], ["Verb style (spoken)", "Noun style (formal)"], [
        ["Crime increased sharply.", "There was a sharp increase in crime."],
        ["They decided to free him.", "The decision to free him…"],
        ["If we punish young people harshly…", "Harsh punishment of young people…"],
        ["Prisons fail to rehabilitate people.", "The failure of prisons to rehabilitate people…"],
        ["People are unfair to the poor.", "Unfairness towards the poor…"]])),
    sec("more",
      p("Verbs used this way: *say, believe, think, know, report, consider, expect, allege, claim, estimate, understand*. *Allege* is common in crime reports: *He **is alleged to have** taken the money.*",
        "Shu tarzda ishlatiladigan feʼllar: *say, believe, think, know, report, consider, expect, allege, claim, estimate*. *Allege* jinoyat xabarlarida koʻp: *He is alleged to have taken the money.*"),
      tip("Common suffixes for nouns: *-tion, -ment, -ness, -ity, -ance, -ure, -al*: *arrest → arrest, fail → failure, approve → approval*.", "Ot yasovchi qoʻshimchalar: *-tion, -ment, -ness, -ity, -ance, -ure, -al*.")),
    sec("exceptions",
      warn("Use *to have* + V3 for an **earlier** action: *He is said to **have escaped** last year*, not *is said to escape last year*.", "**Oldingi** ish uchun *to have* + V3: *He is said to have escaped last year*."),
      p("Don't mix the patterns: *It is said **that** he is rich* ✓, *He is said **to be** rich* ✓, *It is said him to be rich* ✗.", "Qoliplarni aralashtirmang: *It is said that he is rich* ✓, *He is said to be rich* ✓, *It is said him to be rich* ✗.")),
    sec("use",
      table(["Writing about justice", "Adolat haqida yozish"], ["Purpose", "Sentence"], [
        ["a common view", "It is widely believed that longer sentences reduce crime."],
        ["a report", "Thousands of prisoners are thought to be innocent."],
        ["a past event", "The man is said to have spent 30 years on death row."],
        ["a formal argument", "The rehabilitation of offenders reduces reoffending."]])),
    sec("signals",
      words(["It is widely believed that", "keng tarqalgan fikrga koʻra"], ["is said to", "…ekan deyishadi"], ["is alleged to have", "…gan deb gumon qilinadi"], ["injustice", "adolatsizlik"], ["punishment", "jazo"], ["rehabilitation", "qayta tarbiyalash"])),
    sec("uzbek",
      diff(["Uzbek reports with *deyishadi, deb hisoblanadi, …ekan, maʼlum qilinishicha*.", "English uses *It is said that… / He is said to…*.", "Uzbek official style also loves nouns (*jinoyatchilikning oshishi*) – the same as English nominalisation (*the increase in crime*)."],
        ["Oʻzbek tilida *deyishadi, deb hisoblanadi, …ekan, maʼlum qilinishicha* bilan xabar beriladi.", "Ingliz tili *It is said that… / He is said to…* ishlatadi.", "Oʻzbek rasmiy uslubi ham otlarni yaxshi koʻradi (*jinoyatchilikning oshishi*) – inglizcha otlashtirishning xuddi oʻzi."])),
    sec("mistakes",
      mistake("He is said being very rich.", "He is said **to be** very rich.", TOBE),
      mistake("She is believed to leave the country last week.", "She is believed **to have left** the country last week.", TOHAVE),
      mistake("It is thought what the system is unfair.", "It is thought **that** the system is unfair.", ITIS)),
    sec("summary",
      rule("It is said / believed that + clause. Subject + is said to + verb (now) / to have + V3 (earlier). There is said to be. Nominalisation: verbs → nouns (decide → decision) for formal writing.",
        "It is said / believed that + gap. Ega + is said to + feʼl (hozir) / to have + V3 (oldin). There is said to be. Otlashtirish: feʼl → ot (decide → decision) rasmiy yozuv uchun.")),
  ],
  exercises: [
    exercise("c1pr-e1", 1, ["Complete the report", "Xabarni toʻldiring"], ["Write the missing word(s).", "Tushib qolgan soʻz(lar)ni yozing."], [
      t("c1pr-e1-q1", "It is widely ___ that harsh punishment stops crime. (believe)", ["believed"], ITIS, ["*It is widely **believed***.", "*It is widely believed*."], "Qattiq jazo jinoyatchilikni toʻxtatadi, degan fikr keng tarqalgan."),
      t("c1pr-e1-q2", "The prisoner is said ___ be innocent.", ["to"], TOBE, ["*is said **to** be*.", "*is said to be*."], "Mahbus aybsiz ekan deyishadi."),
      t("c1pr-e1-q3", "He is believed to ___ escaped last night. (have)", ["have"], TOHAVE, ["Earlier → *to **have** escaped*.", "Oldin → *to have escaped*."], "U kecha tunda qochgan deb taxmin qilinadi."),
      t("c1pr-e1-q4", "There ___ thought to be 2,000 people in the prison. (be)", ["are"], THERE, ["Plural → **are** thought.", "Koʻplik → **are** thought."], "Qamoqxonada 2000 kishi bor deb hisoblanadi."),
      t("c1pr-e1-q5", "It ___ reported yesterday that crime had fallen. (be)", ["was"], ITIS, ["Past → **was** reported.", "Oʻtmish → **was** reported."], "Kecha jinoyatchilik kamaygani xabar qilindi."),
      t("c1pr-e1-q6", "The judge's ___ to free him surprised everyone. (decide)", ["decision"], NOUN, ["Noun → **decision**.", "Ot → **decision**."], "Sudyaning uni ozod qilish haqidagi qarori hammani hayratga soldi."),
      t("c1pr-e1-q7", "Prisons should focus on ___ , not just punishment. (rehabilitate)", ["rehabilitation"], NOUN, ["Noun → **rehabilitation**.", "Ot → **rehabilitation**."], "Qamoqxonalar faqat jazoga emas, qayta tarbiyalashga eʼtibor qaratishi kerak."),
      t("c1pr-e1-q8", "There has been a sharp ___ in youth crime. (increase)", ["increase"], NOUN, ["*a sharp **increase** in*.", "*a sharp increase in*."], "Yoshlar jinoyatchiligi keskin oshdi."),
    ]),
    exercise("c1pr-e2", 2, ["Choose the right form", "Toʻgʻri shaklni tanlang"], ["Pick the best answer.", "Eng toʻgʻri javobni tanlang."], [
      c("c1pr-e2-q1", "The man is alleged ___ the money last year.", ["to have stolen", "to steal", "stealing"], TOHAVE, ["Earlier → **to have stolen**.", "Oldin → **to have stolen**."], "Bu odam oʻtgan yili pulni oʻgʻirlagan deb ayblanmoqda."),
      c("c1pr-e2-q2", "It ___ that the new law will reduce crime.", ["is expected", "expects", "is expecting"], ITIS, ["Passive → **is expected**.", "Majhul → **is expected**."], "Yangi qonun jinoyatchilikni kamaytirishi kutilmoqda."),
      c("c1pr-e2-q3", "She is known ___ a very fair judge.", ["to be", "being", "that she is"], TOBE, ["**to be**.", "**to be**."], "U juda adolatli sudya ekani maʼlum."),
      c("c1pr-e2-q4", "There ___ to be a serious problem with the system.", ["is said", "says", "is saying"], THERE, ["**There is said to be**.", "**There is said to be**."], "Tizimda jiddiy muammo bor deyishadi."),
      c("c1pr-e2-q5", "The ___ of the prison cost millions.", ["construction", "construct", "constructive"], NOUN, ["Noun → **construction**.", "Ot → **construction**."], "Qamoqxona qurilishi millionlarga tushdi."),
      c("c1pr-e2-q6", "Thousands of prisoners ___ to be innocent.", ["are thought", "think", "are thinking"], TOBE, ["**are thought** to be.", "**are thought** to be."], "Minglab mahbuslar aybsiz deb hisoblanadi."),
      c("c1pr-e2-q7", "The ___ of the system worries many lawyers.", ["unfairness", "unfair", "unfairly"], NOUN, ["Noun → **unfairness**.", "Ot → **unfairness**."], "Tizimning adolatsizligi koʻp advokatlarni xavotirga solmoqda."),
      c("c1pr-e2-q8", "He is reported ___ in prison for 30 years.", ["to have been", "to be being", "having"], TOHAVE, ["**to have been**.", "**to have been**."], "Xabar qilinishicha, u 30 yil qamoqda boʻlgan."),
    ]),
    exercise("c1pr-e3", 3, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("c1pr-e3-q1", "He is said being very rich.", 3, ["to be"], TOBE, ["*is said to be*.", "*is said to be*."], "U juda boy ekan deyishadi."),
      m("c1pr-e3-q2", "It is thought what the system is unfair.", 3, ["that"], ITIS, ["*It is thought that*.", "*It is thought that*."], "Tizim adolatsiz deb hisoblanadi."),
      m("c1pr-e3-q3", "She is believed to have leave the country.", 5, ["left"], TOHAVE, ["*to have left*.", "*to have left*."], "U mamlakatni tark etgan deb taxmin qilinadi."),
      m("c1pr-e3-q4", "There is said to be many problems.", 1, ["are"], THERE, ["*many problems* → *are*.", "*many problems* → *are*."], "Koʻp muammolar bor deyishadi."),
      m("c1pr-e3-q5", "The punish of children should be fair.", 1, ["punishment"], NOUN, ["Noun → *punishment*.", "Ot → *punishment*."], "Bolalarni jazolash adolatli boʻlishi kerak."),
      m("c1pr-e3-q6", "It was report that two men had escaped.", 2, ["reported"], ITIS, ["*It was reported*.", "*It was reported*."], "Ikki kishi qochgani xabar qilindi."),
      rw("c1pr-e3-q7", "The man is thought to have spent 30 years in prison.", true, TOHAVE, ["Right!", "Toʻgʻri!"], "Bu odam 30 yil qamoqda oʻtirgan deb hisoblanadi."),
      rw("c1pr-e3-q8", "It is said him to be innocent.", false, TOBE, ["*He is said to be innocent.* / *It is said that he is innocent.*", "*He is said to be innocent.*"], "U aybsiz ekan deyishadi."),
    ]),
    exercise("c1pr-e4", 4, ["Rewrite formally", "Rasmiy qilib qayta yozing"], ["Start with the words given.", "Berilgan soʻzlardan boshlang."], [
      f("c1pr-e4-q1", "People say that the judge is very strict. (The judge …)", ["The judge is said to be very strict."], TOBE, ["*The judge is said to be very strict.*", "*The judge is said to be very strict.*"], "Sudya juda qattiqqoʻl ekan deyishadi."),
      f("c1pr-e4-q2", "People believe that the prisoner escaped last night. (The prisoner …)", ["The prisoner is believed to have escaped last night."], TOHAVE, ["*The prisoner is believed to have escaped last night.*", "*The prisoner is believed to have escaped last night.*"], "Mahbus kecha tunda qochgan deb taxmin qilinadi."),
      f("c1pr-e4-q3", "People think that there are 500 prisoners. (There …)", ["There are thought to be 500 prisoners."], THERE, ["*There are thought to be 500 prisoners.*", "*There are thought to be 500 prisoners.*"], "500 mahbus bor deb hisoblanadi."),
      f("c1pr-e4-q4", "Everybody knows that prison doesn't work for children. (It …)", ["It is known that prison doesn't work for children.", "It is known that prison does not work for children.", "It is widely known that prison doesn't work for children."], ITIS, ["*It is known that prison doesn't work for children.*", "*It is known that prison doesn't work for children.*"], "Qamoq bolalar uchun ish bermasligi maʼlum."),
      o("c1pr-e4-q5", ["It is", "widely believed", "harsh punishment", "that", "stops crime"], ["It is widely believed that harsh punishment stops crime."], ITIS, ["*It is widely believed that harsh punishment stops crime.*", "*It is widely believed that harsh punishment stops crime.*"], "Qattiq jazo jinoyatchilikni toʻxtatadi, degan fikr keng tarqalgan."),
      o("c1pr-e4-q6", ["of young offenders", "The rehabilitation", "should be", "a priority"], ["The rehabilitation of young offenders should be a priority."], NOUN, ["*The rehabilitation of young offenders should be a priority.*", "*The rehabilitation of young offenders should be a priority.*"], "Yosh huquqbuzarlarni qayta tarbiyalash ustuvor boʻlishi kerak."),
    ]),
    exercise("c1pr-e5", 5, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in formal English.", "Gapni rasmiy inglizcha yozing."], [
      tl("c1pr-e5-q1", "Qattiq jazo jinoyatchilikni toʻxtatadi, degan fikr keng tarqalgan.", ["It is widely believed that harsh punishment stops crime.", "It is widely believed that strict punishment stops crime.", "It is widely believed that harsh punishment prevents crime."], ITIS, ["*It is widely believed that harsh punishment stops crime.*", "*It is widely believed that harsh punishment stops crime.*"], "It is widely believed that harsh punishment stops crime."),
      tl("c1pr-e5-q2", "Mahbus aybsiz ekan deyishadi.", ["The prisoner is said to be innocent.", "It is said that the prisoner is innocent."], TOBE, ["*The prisoner is said to be innocent.*", "*The prisoner is said to be innocent.*"], "The prisoner is said to be innocent."),
      tl("c1pr-e5-q3", "U mamlakatni tark etgan deb taxmin qilinadi.", ["He is believed to have left the country.", "She is believed to have left the country.", "He is thought to have left the country.", "She is thought to have left the country."], TOHAVE, ["*He is believed to have left the country.*", "*He is believed to have left the country.*"], "He is believed to have left the country."),
      tl("c1pr-e5-q4", "Qamoqxonada 2000 kishi bor deb hisoblanadi.", ["There are thought to be 2,000 people in the prison.", "There are thought to be 2000 people in the prison.", "There are believed to be 2,000 people in the prison.", "There are believed to be 2000 people in the prison."], THERE, ["*There are thought to be 2,000 people in the prison.*", "*There are thought to be 2,000 people in the prison.*"], "There are thought to be 2,000 people in the prison."),
      tl("c1pr-e5-q5", "Jinoyatchilik kamaygani xabar qilindi.", ["It was reported that crime had fallen.", "It was reported that crime had decreased.", "It was reported that crime has fallen.", "It has been reported that crime has fallen."], ITIS, ["*It was reported that crime had fallen.*", "*It was reported that crime had fallen.*"], "It was reported that crime had fallen."),
      tl("c1pr-e5-q6", "Qamoqxonalar qayta tarbiyalashga eʼtibor qaratishi kerak.", ["Prisons should focus on rehabilitation."], NOUN, ["*Prisons should focus on rehabilitation.*", "*Prisons should focus on rehabilitation.*"], "Prisons should focus on rehabilitation."),
      tl("c1pr-e5-q7", "Yoshlar jinoyatchiligi keskin oshdi.", ["There has been a sharp increase in youth crime.", "There was a sharp increase in youth crime.", "Youth crime has increased sharply.", "Youth crime has risen sharply."], NOUN, ["*There has been a sharp increase in youth crime.*", "*There has been a sharp increase in youth crime.*"], "There has been a sharp increase in youth crime."),
      tl("c1pr-e5-q8", "U 30 yil qamoqda boʻlgan ekan.", ["He is said to have been in prison for 30 years.", "He is said to have been in prison for thirty years.", "She is said to have been in prison for 30 years.", "He is reported to have been in prison for 30 years."], TOHAVE, ["*He is said to have been in prison for 30 years.*", "*He is said to have been in prison for 30 years.*"], "He is said to have been in prison for 30 years."),
      tl("c1pr-e5-q9", "Sudyaning qarori hammani hayratga soldi.", ["The judge's decision surprised everyone.", "The decision of the judge surprised everyone.", "The judge's decision surprised everybody."], NOUN, ["*The judge's decision surprised everyone.*", "*The judge's decision surprised everyone.*"], "The judge's decision surprised everyone."),
      tl("c1pr-e5-q10", "Sudya adolatli deb hisoblanadi.", ["The judge is thought to be fair.", "The judge is considered to be fair.", "The judge is believed to be fair.", "The judge is considered fair.", "It is thought that the judge is fair."], TOBE, ["*The judge is thought to be fair.*", "*The judge is thought to be fair.*"], "The judge is thought to be fair."),
    ]),
  ],
};
