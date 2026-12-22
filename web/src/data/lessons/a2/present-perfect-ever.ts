import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* A2 · Unit 6 · Present perfect for experience: have / has + past participle, ever / never, been / gone, vs past simple with a time. */

const PP: Pair = ["have / has + past participle (3rd form).", "have / has + past participle (3-shakl)."];
const HAS: Pair = ["he / she / it → *has*; I / you / we / they → *have*.", "he / she / it → *has*; I / you / we / they → *have*."];
const EVER: Pair = ["*ever* = at any time in your life (questions). *never* = not at any time.", "*ever* = hayotingda biror marta (savolda). *never* = hech qachon."];
const WHEN: Pair = ["A finished time (yesterday, in 2023, last week) → past simple.", "Tugagan vaqt (yesterday, in 2023, last week) → past simple."];
const PART: Pair = ["Past participle: regular *-ed*; irregular: *see → seen, eat → eaten, go → been / gone*.", "Past participle: toʻgʻri *-ed*; notoʻgʻri: *see → seen, eat → eaten, go → been / gone*."];

export const lesson: Lesson = {
  id: "a2-present-perfect-ever",
  n: 6,
  title: ["Present perfect: ever and never", "Present perfect: ever va never"],
  summary: [
    "How to talk about experiences in your life: *Have you ever been to Samarkand? I've never flown on a plane.*",
    "Hayotdagi tajribalar haqida gapirishni oʻrganasiz: *Have you ever been to Samarkand? I've never flown on a plane.*",
  ],
  glossary: { experience: "tajriba", "past participle": "oʻtgan zamon sifatdoshi (3-shakl)", ever: "hech, biror marta" },
  sections: [
    sec("what",
      p("The **present perfect** (*have / has* + past participle) talks about experiences: things that happened at some time in your life. We don't say *when*.",
        "**Present perfect** (*have / has* + past participle) tajribalar haqida gapiradi: hayotingizda qachondir boʻlgan narsalar. *Qachon* ekanini aytmaymiz."),
      ex("I**'ve been** to Bukhara three times.", "Buxoroda uch marta boʻlganman.", ["An experience, no time → present perfect.", "Tajriba, vaqt yoʻq → present perfect."]),
      ex("**Have** you **ever eaten** sushi? – No, I**'ve never eaten** it.", "Hech sushi yeganmisan? – Yoʻq, hech qachon yemaganman.", ["*ever* in questions, *never* for 'not at any time'.", "Savolda *ever*, 'hech qachon' uchun *never*."])),
    sec("built",
      formula(["have / has + past participle", "have / has + past participle"], [
        { form: "+", formula: "I / you / we / they have ('ve) + participle", example: "We**'ve visited** Khiva.", uz: "Biz Xivaga borganmiz." },
        { form: "+", formula: "he / she / it has ('s) + participle", example: "She**'s seen** the sea.", uz: "U dengizni koʻrgan." },
        { form: "-", formula: "haven't / hasn't + participle · have / has never + participle", example: "He **hasn't** / **has never flown** on a plane.", uz: "U hech qachon samolyotda uchmagan." },
        { form: "?", formula: "Have / Has + subject + (ever) + participle?", example: "**Has** your dad **ever been** abroad?", uz: "Dadang hech chet elda boʻlganmi?" }])),
    sec("forms",
      table(["Past participles you need", "Kerakli 3-shakllar"], ["Verb", "Past simple", "Past participle"], [["be", "was / were", "been"], ["go", "went", "gone / been"], ["see", "saw", "seen"], ["eat", "ate", "eaten"], ["fly", "flew", "flown"], ["meet", "met", "met"], ["try", "tried", "tried"], ["visit", "visited", "visited"]]),
      tip("Regular verbs: the participle = the past simple (*visited, tried, played*).", "Toʻgʻri feʼllar: 3-shakl = past simple (*visited, tried, played*).")),
    sec("more",
      p("Answer short: *Have you ever…? – Yes, I **have**. / No, I **haven't**.* Then give details in the **past simple**: *Yes, I have. I **went** there last summer.*",
        "Qisqa javob: *Have you ever…? – Yes, I **have**. / No, I **haven't**.* Keyin tafsilotlarni **past simple** da bering: *Yes, I have. I **went** there last summer.*"),
      ex("Have you ever been to Tashkent? – Yes, I have. I **went** there in May.", "Toshkentda boʻlganmisan? – Ha. May oyida borganman.", ["Experience → present perfect; details with a time → past simple.", "Tajriba → present perfect; vaqtli tafsilot → past simple."])),
    sec("exceptions",
      warn("Never use the present perfect with a finished time: *I **went** to Samarkand last year*, not *I have been to Samarkand last year*.", "Tugagan vaqt bilan present perfect ishlatilmaydi: *I **went** to Samarkand last year*, *I have been… last year* emas."),
      p("*been* vs *gone*: *She's **been** to London* (she went and came back). *She's **gone** to London* (she is there now).", "*been* va *gone*: *She's **been** to London* (borib qaytgan). *She's **gone** to London* (hozir oʻsha yerda).")),
    sec("use",
      table(["Talking about travel", "Sayohat haqida gapirish"], ["Question", "Answer"], [["Have you ever been on a plane?", "Yes, I have. / No, never."], ["Have you ever travelled abroad?", "No, I haven't, but I'd like to."], ["How many times have you been to Tashkent?", "I've been there twice."], ["Has your family ever been to the sea?", "Yes, we went to Turkey in 2024."]])),
    sec("signals",
      words(["ever", "hech, biror marta"], ["never", "hech qachon"], ["once / twice", "bir marta / ikki marta"], ["three times", "uch marta"], ["before", "ilgari"], ["in my life", "hayotimda"])),
    sec("uzbek",
      diff(["Uzbek: *-gan* for experiences: *borganman, koʻrganman*.", "English: *have / has* + past participle: *I've been, I've seen*.", "Uzbek *hech … -maganman* → English *I've never …* (one negative only: *never*, not *haven't never*)."],
        ["Oʻzbekcha: tajriba uchun *-gan*: *borganman, koʻrganman*.", "Inglizcha: *have / has* + 3-shakl: *I've been, I've seen*.", "Oʻzbekcha *hech … -maganman* → inglizcha *I've never …* (bitta inkor: *never*, *haven't never* emas)."])),
    sec("mistakes",
      mistake("Have you ever went to Khiva?", "Have you ever **been** to Khiva?", PART),
      mistake("I haven't never seen snow.", "I've **never** seen snow. / I **haven't ever** seen snow.", EVER),
      mistake("I have visited Bukhara last year.", "I **visited** Bukhara last year.", WHEN)),
    sec("summary",
      rule("Experience, no time → have / has + participle (I've been, she's seen). Questions: Have you ever…? Negatives: I've never… A finished time → past simple.",
        "Tajriba, vaqtsiz → have / has + 3-shakl (I've been, she's seen). Savol: Have you ever…? Inkor: I've never… Tugagan vaqt → past simple.")),
  ],
  exercises: [
    exercise("a2pp-e1", 1, ["Past participles", "3-shakllar"], ["Write the past participle.", "3-shaklni yozing."], [
      t("a2pp-e1-q1", "see → ___", ["seen"], PART, ["*see → saw → **seen***.", "*see → saw → **seen***."], "koʻrmoq"),
      t("a2pp-e1-q2", "eat → ___", ["eaten"], PART, ["*eat → ate → **eaten***.", "*eat → ate → **eaten***."], "yemoq"),
      t("a2pp-e1-q3", "fly → ___", ["flown"], PART, ["*fly → flew → **flown***.", "*fly → flew → **flown***."], "uchmoq"),
      t("a2pp-e1-q4", "visit → ___", ["visited"], PART, ["Regular → **visited**.", "Toʻgʻri feʼl → **visited**."], "tashrif buyurmoq"),
      t("a2pp-e1-q5", "be → ___", ["been"], PART, ["*be → was → **been***.", "*be → was → **been***."], "boʻlmoq"),
      t("a2pp-e1-q6", "meet → ___", ["met"], PART, ["*meet → met → **met***.", "*meet → met → **met***."], "uchrashmoq"),
    ]),
    exercise("a2pp-e2", 2, ["have or has?", "have yoki has?"], ["Write have or has + the participle.", "have yoki has + 3-shaklni yozing."], [
      t("a2pp-e2-q1", "I ___ to Samarkand twice. (be)", ["have been", "'ve been"], HAS, ["*I* → **have been**.", "*I* → **have been**."], "Samarqandda ikki marta boʻlganman."),
      t("a2pp-e2-q2", "My sister ___ a famous singer. (meet)", ["has met", "'s met"], HAS, ["*My sister* (she) → **has met**.", "*My sister* (she) → **has met**."], "Opam mashhur xonanda bilan uchrashgan."),
      t("a2pp-e2-q3", "We ___ this film before. (see)", ["have seen", "'ve seen"], HAS, ["*We* → **have seen**.", "*We* → **have seen**."], "Biz bu filmni ilgari koʻrganmiz."),
      t("a2pp-e2-q4", "He ___ on a plane. (never / fly)", ["has never flown", "'s never flown"], EVER, ["**has never flown**.", "**has never flown**."], "U hech qachon samolyotda uchmagan."),
      t("a2pp-e2-q5", "They ___ abroad. (never / travel)", ["have never travelled", "'ve never travelled", "have never traveled", "'ve never traveled"], EVER, ["**have never travelled**.", "**have never travelled**."], "Ular hech qachon chet elga sayohat qilmagan."),
      t("a2pp-e2-q6", "My parents ___ the sea. (never / see)", ["have never seen", "'ve never seen"], EVER, ["**have never seen**.", "**have never seen**."], "Ota-onam hech qachon dengizni koʻrmagan."),
    ]),
    exercise("a2pp-e3", 3, ["Questions and answers", "Savol va javoblar"], ["Pick the right answer.", "Toʻgʻri javobni tanlang."], [
      c("a2pp-e3-q1", "___ you ever eaten horse meat?", ["Have", "Did", "Has"], HAS, ["*you* → **Have**.", "*you* → **Have**."], "Hech qazi yeganmisan?"),
      c("a2pp-e3-q2", "Has your brother ever been to Russia? – Yes, he ___ .", ["has", "have", "did"], HAS, ["*Yes, he **has**.*", "*Yes, he **has**.*"], "Akang hech Rossiyada boʻlganmi? – Ha."),
      c("a2pp-e3-q3", "Have you ever tried skiing? – No, I ___ .", ["haven't", "didn't", "hasn't"], HAS, ["*No, I **haven't**.*", "*No, I **haven't**.*"], "Hech changʻi uchib koʻrganmisan? – Yoʻq."),
      c("a2pp-e3-q4", "Have you ever ___ a horse?", ["ridden", "rode", "ride"], PART, ["*ride → rode → **ridden***.", "*ride → rode → **ridden***."], "Hech ot minganmisan?"),
      c("a2pp-e3-q5", "How many times ___ she been to Tashkent?", ["has", "have", "did"], HAS, ["*she* → **has**.", "*she* → **has**."], "U Toshkentda necha marta boʻlgan?"),
    ]),
    exercise("a2pp-e4", 4, ["Present perfect or past simple?", "Present perfect yoki past simple?"], ["Pick the right form.", "Toʻgʻri shaklni tanlang."], [
      c("a2pp-e4-q1", "I ___ to Bukhara last summer.", ["went", "have been", "have gone"], WHEN, ["*last summer* → **went**.", "*last summer* → **went**."], "Oʻtgan yozda Buxoroga bordim."),
      c("a2pp-e4-q2", "I ___ to Bukhara three times.", ["have been", "went", "was going"], PP, ["No time, experience → **have been**.", "Vaqtsiz, tajriba → **have been**."], "Buxoroda uch marta boʻlganman."),
      c("a2pp-e4-q3", "She ___ that book in 2024.", ["read", "has read", "have read"], WHEN, ["*in 2024* → **read** (past).", "*in 2024* → **read** (oʻtgan)."], "U bu kitobni 2024-yilda oʻqigan."),
      c("a2pp-e4-q4", "Have you ever been to Turkey? – Yes, I ___ there in 2023.", ["went", "have gone", "have been"], WHEN, ["Details with a time → **went**.", "Vaqtli tafsilot → **went**."], "Hech Turkiyada boʻlganmisan? – Ha, 2023-yilda borganman."),
      c("a2pp-e4-q5", "Dad isn't here. He ___ to the shop.", ["has gone", "has been", "have gone"], ["*gone* = he is there now.", "*gone* = hozir oʻsha yerda."], ["**has gone**.", "**has gone**."], "Dadam bu yerda emas. U doʻkonga ketgan."),
    ]),
    exercise("a2pp-e5", 5, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a2pp-e5-q1", "Have you ever saw a camel?", 3, ["seen"], PART, ["*saw* → *seen*.", "*saw* → *seen*."], "Hech tuya koʻrganmisan?"),
      m("a2pp-e5-q2", "She have never been to the mountains.", 1, ["has"], HAS, ["*She* → *has*.", "*She* → *has*."], "U hech qachon togʻda boʻlmagan."),
      m("a2pp-e5-q3", "We have eat plov in Samarkand.", 2, ["eaten"], PART, ["*eat* → *eaten*.", "*eat* → *eaten*."], "Biz Samarqandda palov yeganmiz."),
      rw("a2pp-e5-q4", "I've never flown, but I've travelled by train many times.", true, EVER, ["Right!", "Toʻgʻri!"], "Hech qachon samolyotda uchmaganman, lekin poyezdda koʻp marta sayohat qilganman."),
      rw("a2pp-e5-q5", "Did you ever been to Khiva?", false, HAS, ["*Have you ever been to Khiva?*", "*Have you ever been to Khiva?*"], "Hech Xivada boʻlganmisan?"),
    ]),
    exercise("a2pp-e6", 6, ["Make a sentence", "Gap tuzing"], ["Put the words in order.", "Soʻzlarni tartib bilan qoʻying."], [
      o("a2pp-e6-q1", ["ever", "you", "Have", "been", "abroad", "?"], ["Have you ever been abroad?"], EVER, ["*Have you ever been abroad?*", "*Have you ever been abroad?*"], "Hech chet elda boʻlganmisan?"),
      o("a2pp-e6-q2", ["never", "I've", "snow", "seen"], ["I've never seen snow."], EVER, ["*I've never seen snow.*", "*I've never seen snow.*"], "Men hech qachon qor koʻrmaganman."),
    ]),
    exercise("a2pp-e7", 7, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a2pp-e7-q1", "Hech Samarqandda boʻlganmisan?", ["Have you ever been to Samarkand?"], EVER, ["*Have you ever been to Samarkand?*", "*Have you ever been to Samarkand?*"], "Have you ever been to Samarkand?"),
      tl("a2pp-e7-q2", "Men hech qachon samolyotda uchmaganman.", ["I've never flown on a plane.", "I have never flown on a plane.", "I've never flown in a plane.", "I have never flown in a plane.", "I've never been on a plane.", "I have never been on a plane."], EVER, ["*I've never flown on a plane.*", "*I've never flown on a plane.*"], "I've never flown on a plane."),
      tl("a2pp-e7-q3", "U bu filmni ikki marta koʻrgan.", ["She has seen this film twice.", "He has seen this film twice.", "She's seen this film twice.", "He's seen this film twice.", "She has seen this movie twice.", "He has seen this movie twice."], PP, ["*She has seen this film twice.*", "*She has seen this film twice.*"], "She has seen this film twice."),
      tl("a2pp-e7-q4", "Oʻtgan yili Buxoroga bordim.", ["I went to Bukhara last year.", "Last year I went to Bukhara."], WHEN, ["*last year* → past simple: *I went to Bukhara last year.*", "*last year* → past simple: *I went to Bukhara last year.*"], "I went to Bukhara last year."),
      tl("a2pp-e7-q5", "Ha, boʻlganman.", ["Yes, I have."], HAS, ["*Yes, I have.*", "*Yes, I have.*"], "Yes, I have."),
      tl("a2pp-e7-q6", "Ota-onam hech qachon chet elda boʻlmagan.", ["My parents have never been abroad.", "My parents have never travelled abroad.", "My parents have never traveled abroad.", "My parents haven't ever been abroad."], EVER, ["*My parents have never been abroad.*", "*My parents have never been abroad.*"], "My parents have never been abroad."),
    ]),
  ],
};
