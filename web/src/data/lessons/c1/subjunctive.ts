import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* C1 · Unit 8 · Subjunctive and unreal past: insist / suggest / recommend / demand that + base verb; It is essential / vital that + base verb; It's (high) time + past; would rather + past; as if / as though; If I were. */

const SUBJ: Pair = ["*suggest / insist / recommend / demand / propose + that + subject + **base verb***, even with *he / she*: *They insisted that he **be** present.*", "*suggest / insist / recommend / demand + that + ega + oddiy feʼl*, hatto *he / she* bilan ham: *They insisted that he be present.*"];
const ESS: Pair = ["*It is essential / vital / important / crucial that + subject + base verb*: *It is vital that every child **learn** to read.*", "*It is essential / vital / important that + ega + oddiy feʼl*."];
const TIME: Pair = ["*It's (high / about) time + subject + **past** form* (meaning present): *It's high time we **learned** more languages.*", "*It's (high) time + ega + oʻtgan shakl* (hozirgi maʼnoda)."];
const RATHER: Pair = ["*would rather + another person + past*: *I'd rather you **didn't** tell anyone.* Same person → base verb: *I'd rather **stay**.*", "*would rather + boshqa odam + oʻtgan shakl*; oʻzi uchun → oddiy feʼl."];
const WERE: Pair = ["Unreal situations: *If I **were** you…, as if he **were** the boss, I wish she **were** here*.", "Haqiqiy boʻlmagan holatlar: *If I were you…, as if he were the boss*."];

export const lesson: Lesson = {
  id: "c1-subjunctive",
  n: 8,
  title: ["Subjunctive and It's high time", "Subjunktiv va It's high time"],
  summary: [
    "Make strong formal recommendations and talk about what should already be happening: *It is essential that every child **learn** a second language. **It's high time** schools **took** languages seriously. I'd rather we **started** now.*",
    "Kuchli rasmiy tavsiyalar bering va allaqachon boʻlishi kerak boʻlgan narsalar haqida gapiring: *It's high time schools took languages seriously.*",
  ],
  glossary: { subjunctive: "subjunktiv (istak / talab mayli)", "base verb": "feʼlning oddiy shakli", fluent: "ravon", perceive: "idrok qilmoq", insist: "talab qilmoq, turib olmoq" },
  sections: [
    sec("what",
      p("The **subjunctive** is a special form used after words of **demanding, suggesting and importance**. It looks like the base verb: *be, go, learn* – with **no -s** even after *he / she*. It is formal and very common in proposals, rules and essays.",
        "**Subjunktiv** – **talab, taklif va muhimlik** soʻzlaridan keyin ishlatiladigan maxsus shakl. U oddiy feʼlga oʻxshaydi: *be, go, learn* – *he / she* dan keyin ham **-s siz**. Rasmiy va taklif, qoida va inshoda juda koʻp uchraydi."),
      ex("The teacher insisted that Aziz **be** on time.", "Oʻqituvchi Aziz vaqtida kelishini talab qildi.", ["Not *is* or *was*: the subjunctive *be*.", "*is* yoki *was* emas: subjunktiv *be*."])),
    sec("built",
      formula(["Patterns", "Qoliplar"], [
        { form: "+", formula: "suggest / insist / recommend / demand + that + subject + base verb", example: "The doctor recommended that she **rest** for a week.", uz: "Shifokor unga bir hafta dam olishni tavsiya qildi." },
        { form: "+", formula: "It is essential / vital / crucial + that + subject + base verb", example: "It is crucial that he **not miss** the exam.", uz: "Uning imtihonni oʻtkazib yubormasligi juda muhim." },
        { form: "+", formula: "It's (high / about) time + subject + past", example: "It's about time you **found** a job.", uz: "Ish topadigan vaqting allaqachon keldi." },
        { form: "+", formula: "would rather + subject + past", example: "I'd rather you **came** tomorrow.", uz: "Ertaga kelganingni afzal koʻrardim." }])),
    sec("forms",
      table(["Normal form vs subjunctive", "Oddiy shakl va subjunktiv"], ["Normal", "Subjunctive (formal)"], [
        ["He is present.", "They insisted that he be present."],
        ["She learns Chinese.", "It's vital that she learn Chinese."],
        ["He doesn't go.", "I suggest that he not go."],
        ["We learn more languages.", "It's high time we learned more languages."],
        ["You don't smoke here.", "I'd rather you didn't smoke here."]])),
    sec("more",
      p("The negative subjunctive is just *not* + base verb: *We recommend that students **not use** phones in class.* In British English, *should* + verb is also correct: *We recommend that students **should not use** phones.*",
        "Inkor subjunktiv – shunchaki *not* + oddiy feʼl: *We recommend that students not use phones.* Britaniya inglizchasida *should* + feʼl ham toʻgʻri."),
      tip("*It's high time* means it should have happened already – there's a feeling of criticism: *It's high time you **cleaned** your room!*", "*It's high time* – bu allaqachon boʻlishi kerak edi degani, tanqid ohangi bor.")),
    sec("exceptions",
      warn("After *It's time* use the **past** (*It's time we **went***), but after *It's time **to*** use the base verb (*It's time **to go***).", "*It's time* dan keyin **oʻtgan** shakl (*It's time we went*), lekin *It's time to* dan keyin oddiy feʼl (*It's time to go*)."),
      p("Don't add *-s* or *to* in the subjunctive: *suggest that he **go*** ✓ / *goes* ✗ (in formal writing) / *to go* ✗.", "Subjunktivda *-s* yoki *to* qoʻshmang: *suggest that he go* ✓.")),
    sec("use",
      table(["Language and thought: an essay", "Til va tafakkur: insho"], ["Purpose", "Sentence"], [
        ["thesis", "It is essential that every child in Uzbekistan learn three languages."],
        ["criticism", "It's high time schools stopped teaching grammar only from books."],
        ["proposal", "I would suggest that English be taught through science and art."],
        ["preference", "Many parents would rather their children studied abroad."]])),
    sec("signals",
      words(["insist that", "talab qilmoq, turib olmoq"], ["It is essential that", "…ishi shart"], ["It's high time", "…vaqti allaqachon keldi"], ["would rather", "afzal koʻrardi"], ["fluent", "ravon"], ["perceive", "idrok qilmoq"])),
    sec("uzbek",
      diff(["Uzbek uses *-sin / -shi kerak*: *U vaqtida kelsin, deb talab qildi.*", "English formal style uses the base verb: *They insisted that he be on time.*", "Uzbek *…vaqti keldi* = *It's time …*, but English needs the **past** after it: *It's time we left.*"],
        ["Oʻzbek tilida *-sin / -shi kerak*: *U vaqtida kelsin, deb talab qildi.*", "Ingliz rasmiy uslubi oddiy feʼldan foydalanadi: *They insisted that he be on time.*", "*…vaqti keldi* = *It's time …*, lekin inglizchada undan keyin **oʻtgan** shakl kerak: *It's time we left.*"])),
    sec("mistakes",
      mistake("They insisted that he is present.", "They insisted that he **be** present.", SUBJ),
      mistake("It's high time we learn more languages.", "It's high time we **learned** more languages.", TIME),
      mistake("I'd rather you don't tell anyone.", "I'd rather you **didn't** tell anyone.", RATHER)),
    sec("summary",
      rule("suggest / insist / recommend / demand that + base verb (no -s). It is essential / vital that + base verb. It's (high) time + past. would rather + someone + past. If I were / as if he were.",
        "suggest / insist / recommend / demand that + oddiy feʼl (-s siz). It is essential / vital that + oddiy feʼl. It's (high) time + oʻtgan shakl. would rather + kimdir + oʻtgan. If I were / as if he were.")),
  ],
  exercises: [
    exercise("c1sj-e1", 1, ["The right form", "Toʻgʻri shakl"], ["Write the verb in the right form.", "Feʼlni toʻgʻri shaklda yozing."], [
      t("c1sj-e1-q1", "They insisted that he ___ (be) present at the meeting.", ["be"], SUBJ, ["Subjunctive → **be**.", "Subjunktiv → **be**."], "Ular uning yigʻilishda boʻlishini talab qilishdi."),
      t("c1sj-e1-q2", "It is vital that every child ___ (learn) to read.", ["learn"], ESS, ["Base verb, no *-s* → **learn**.", "Oddiy feʼl, *-s* siz → **learn**."], "Har bir bola oʻqishni oʻrganishi juda muhim."),
      t("c1sj-e1-q3", "It's high time we ___ (learn) more languages.", ["learned", "learnt"], TIME, ["*It's high time* + past → **learned**.", "*It's high time* + oʻtgan → **learned**."], "Koʻproq til oʻrganish vaqti allaqachon keldi."),
      t("c1sj-e1-q4", "I'd rather you ___ (not tell) anyone about this.", ["didn't tell", "did not tell"], RATHER, ["*would rather you* + past → **didn't tell**.", "*would rather you* + oʻtgan → **didn't tell**."], "Bu haqda hech kimga aytmasligingni afzal koʻrardim."),
      t("c1sj-e1-q5", "The doctor recommended that she ___ (rest) for a week.", ["rest"], SUBJ, ["**rest**.", "**rest**."], "Shifokor unga bir hafta dam olishni tavsiya qildi."),
      t("c1sj-e1-q6", "If I ___ (be) you, I would study abroad.", ["were"], WERE, ["*If I **were** you*.", "*If I were you*."], "Men sening oʻrningda boʻlsam, chet elda oʻqirdim."),
      t("c1sj-e1-q7", "It's time ___ go home.", ["to"], TIME, ["*It's time **to** go*.", "*It's time to go*."], "Uyga ketish vaqti boʻldi."),
      t("c1sj-e1-q8", "He talks as if he ___ (be) the boss.", ["were", "was"], WERE, ["Unreal → **were**.", "Haqiqiy emas → **were**."], "U oʻzini xuddi boshliqdek tutib gapiradi."),
    ]),
    exercise("c1sj-e2", 2, ["Choose the right form", "Toʻgʻri shaklni tanlang"], ["Pick the best answer.", "Eng toʻgʻri javobni tanlang."], [
      c("c1sj-e2-q1", "The school demands that every student ___ a uniform.", ["wear", "wears", "to wear"], SUBJ, ["Subjunctive → **wear**.", "Subjunktiv → **wear**."], "Maktab har bir oʻquvchidan forma kiyishni talab qiladi."),
      c("c1sj-e2-q2", "It's about time you ___ a job.", ["found", "find", "will find"], TIME, ["Past → **found**.", "Oʻtgan → **found**."], "Ish topadigan vaqting allaqachon keldi."),
      c("c1sj-e2-q3", "I suggest that he ___ the exam next year instead.", ["take", "takes", "took"], SUBJ, ["**take**.", "**take**."], "Uning imtihonni kelasi yil topshirishini taklif qilaman."),
      c("c1sj-e2-q4", "I'd rather ___ at home tonight.", ["stay", "stayed", "to stay"], RATHER, ["Same person → base verb **stay**.", "Oʻzi uchun → oddiy feʼl **stay**."], "Bugun kechqurun uyda qolishni afzal koʻraman."),
      c("c1sj-e2-q5", "It is essential that she ___ late again.", ["not be", "isn't", "not to be"], ESS, ["Negative subjunctive → **not be**.", "Inkor subjunktiv → **not be**."], "Uning yana kechikmasligi shart."),
      c("c1sj-e2-q6", "I wish my brother ___ here.", ["were", "is", "be"], WERE, ["*I wish* + **were**.", "*I wish* + **were**."], "Akam shu yerda boʻlishini xohlardim."),
      c("c1sj-e2-q7", "My parents would rather I ___ medicine.", ["studied", "study", "will study"], RATHER, ["Another person → past **studied**.", "Boshqa odam → oʻtgan **studied**."], "Ota-onam tibbiyot oʻqishimni afzal koʻrardi."),
      c("c1sj-e2-q8", "They proposed that the meeting ___ postponed.", ["be", "is", "was being"], SUBJ, ["**be** postponed.", "**be** postponed."], "Ular yigʻilishni keyinga qoldirishni taklif qilishdi."),
    ]),
    exercise("c1sj-e3", 3, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("c1sj-e3-q1", "They insisted that he is present. (formal English)", 4, ["be"], SUBJ, ["Subjunctive → *be*.", "Subjunktiv → *be*."], "Ular uning hozir boʻlishini talab qilishdi."),
      m("c1sj-e3-q2", "It's high time we learn more languages.", 4, ["learned", "learnt"], TIME, ["Past → *learned*.", "Oʻtgan → *learned*."], "Koʻproq til oʻrganish vaqti allaqachon keldi."),
      m("c1sj-e3-q3", "It is vital that she learns to swim. (formal English)", 5, ["learn"], ESS, ["No *-s* → *learn*.", "*-s* siz → *learn*."], "Uning suzishni oʻrganishi juda muhim."),
      m("c1sj-e3-q4", "I'd rather you don't smoke here.", 3, ["didn't"], RATHER, ["Past → *didn't*.", "Oʻtgan → *didn't*."], "Bu yerda chekmasligingizni afzal koʻrardim."),
      m("c1sj-e3-q5", "If I was you, I'd take the job. (formal English)", 2, ["were"], WERE, ["Formal → *were*.", "Rasmiy → *were*."], "Men sizning oʻrningizda boʻlsam, ishni olardim."),
      m("c1sj-e3-q6", "The teacher recommended that he reads more. (formal English)", 5, ["read"], SUBJ, ["Formal subjunctive, no *-s* → *read*.", "Rasmiy subjunktiv, *-s* siz → *read*."], "Oʻqituvchi unga koʻproq oʻqishni tavsiya qildi."),
      rw("c1sj-e3-q7", "It's time to go home.", true, TIME, ["Right!", "Toʻgʻri!"], "Uyga ketish vaqti boʻldi."),
      rw("c1sj-e3-q8", "It's time we go home.", false, TIME, ["*It's time we went home.*", "*It's time we went home.*"], "Uyga ketadigan vaqtimiz boʻldi."),
    ]),
    exercise("c1sj-e4", 4, ["Rewrite formally", "Rasmiy qilib qayta yozing"], ["Use the words given.", "Berilgan soʻzlardan foydalaning."], [
      f("c1sj-e4-q1", "He must be on time – they insisted. (They insisted that …)", ["They insisted that he be on time."], SUBJ, ["*They insisted that he be on time.*", "*They insisted that he be on time.*"], "Ular uning vaqtida kelishini talab qilishdi."),
      f("c1sj-e4-q2", "We should start now – we're already late. (It's high time …)", ["It's high time we started.", "It is high time we started.", "It's high time we started now."], TIME, ["*It's high time we started.*", "*It's high time we started.*"], "Boshlash vaqti allaqachon keldi."),
      f("c1sj-e4-q3", "Every child must learn English – that's essential. (It is essential that …)", ["It is essential that every child learn English.", "It is essential that every child should learn English."], ESS, ["*It is essential that every child learn English.*", "*It is essential that every child learn English.*"], "Har bir bolaning ingliz tilini oʻrganishi shart."),
      f("c1sj-e4-q4", "Please don't call me after ten. (I'd rather you …)", ["I'd rather you didn't call me after ten.", "I would rather you didn't call me after ten.", "I'd rather you did not call me after ten."], RATHER, ["*I'd rather you didn't call me after ten.*", "*I'd rather you didn't call me after ten.*"], "Soat oʻndan keyin qoʻngʻiroq qilmasligingni afzal koʻrardim."),
      o("c1sj-e4-q5", ["I suggest", "that she", "for a scholarship", "apply"], ["I suggest that she apply for a scholarship."], SUBJ, ["*I suggest that she apply for a scholarship.*", "*I suggest that she apply for a scholarship.*"], "Uning grantga hujjat topshirishini taklif qilaman."),
      o("c1sj-e4-q6", ["It's high time", "took", "schools", "languages seriously"], ["It's high time schools took languages seriously."], TIME, ["*It's high time schools took languages seriously.*", "*It's high time schools took languages seriously.*"], "Maktablar tillarga jiddiy qarashi vaqti allaqachon keldi."),
    ]),
    exercise("c1sj-e5", 5, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("c1sj-e5-q1", "Koʻproq til oʻrganish vaqti allaqachon keldi.", ["It's high time we learned more languages.", "It is high time we learned more languages.", "It's high time we learnt more languages.", "It is high time we learnt more languages."], TIME, ["*It's high time we learned more languages.*", "*It's high time we learned more languages.*"], "It's high time we learned more languages."),
      tl("c1sj-e5-q2", "Ular uning yigʻilishda boʻlishini talab qilishdi.", ["They insisted that he be present at the meeting.", "They insisted that she be present at the meeting.", "They insisted that he be at the meeting.", "They insisted that she be at the meeting.", "They demanded that he be present at the meeting."], SUBJ, ["*They insisted that he be present at the meeting.*", "*They insisted that he be present at the meeting.*"], "They insisted that he be present at the meeting."),
      tl("c1sj-e5-q3", "Har bir bola ikkinchi til oʻrganishi shart.", ["It is essential that every child learn a second language.", "It's essential that every child learn a second language.", "It is vital that every child learn a second language.", "It is essential that every child should learn a second language."], ESS, ["*It is essential that every child learn a second language.*", "*It is essential that every child learn a second language.*"], "It is essential that every child learn a second language."),
      tl("c1sj-e5-q4", "Bu haqda hech kimga aytmasligingni afzal koʻrardim.", ["I'd rather you didn't tell anyone about this.", "I would rather you didn't tell anyone about this.", "I'd rather you did not tell anyone about this.", "I'd rather you didn't tell anybody about this."], RATHER, ["*I'd rather you didn't tell anyone about this.*", "*I'd rather you didn't tell anyone about this.*"], "I'd rather you didn't tell anyone about this."),
      tl("c1sj-e5-q5", "Shifokor unga dam olishni tavsiya qildi.", ["The doctor recommended that she rest.", "The doctor recommended that he rest.", "The doctor recommended that she should rest.", "The doctor recommended that he should rest."], SUBJ, ["*The doctor recommended that she rest.*", "*The doctor recommended that she rest.*"], "The doctor recommended that she rest."),
      tl("c1sj-e5-q6", "Men sening oʻrningda boʻlsam, chet elda oʻqirdim.", ["If I were you, I would study abroad.", "If I were you, I'd study abroad."], WERE, ["*If I were you, I'd study abroad.*", "*If I were you, I'd study abroad.*"], "If I were you, I'd study abroad."),
      tl("c1sj-e5-q7", "Ish topadigan vaqting allaqachon keldi.", ["It's about time you found a job.", "It's high time you found a job.", "It is about time you found a job.", "It is high time you found a job."], TIME, ["*It's about time you found a job.*", "*It's about time you found a job.*"], "It's about time you found a job."),
      tl("c1sj-e5-q8", "Ota-onam tibbiyot oʻqishimni afzal koʻrardi.", ["My parents would rather I studied medicine.", "My parents would prefer me to study medicine.", "My parents would rather that I studied medicine."], RATHER, ["*My parents would rather I studied medicine.*", "*My parents would rather I studied medicine.*"], "My parents would rather I studied medicine."),
      tl("c1sj-e5-q9", "U oʻzini xuddi boshliqdek tutib gapiradi.", ["He talks as if he were the boss.", "She talks as if she were the boss.", "He talks as if he was the boss.", "She talks as if she was the boss.", "He speaks as if he were the boss.", "He talks as though he were the boss."], WERE, ["*He talks as if he were the boss.*", "*He talks as if he were the boss.*"], "He talks as if he were the boss."),
      tl("c1sj-e5-q10", "Uning imtihonni oʻtkazib yubormasligi juda muhim.", ["It is crucial that he not miss the exam.", "It is vital that he not miss the exam.", "It is essential that he not miss the exam.", "It is crucial that she not miss the exam.", "It is very important that he not miss the exam.", "It is crucial that he should not miss the exam."], ESS, ["*It is crucial that he not miss the exam.*", "*It is crucial that he not miss the exam.*"], "It is crucial that he not miss the exam."),
    ]),
  ],
};
