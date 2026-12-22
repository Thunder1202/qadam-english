import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "./build";

/* A1 · Unit 17 · Past simple of irregular verbs (the 20 most useful), with did / didn't from unit 16. */

const IRR: Pair = ["This verb is irregular: learn its past form.", "Bu feʼl notoʻgʻri: oʻtgan shaklini yodlang."];
const irr = (v: string, out: string): Pair => [`*${v}* → **${out}**.`, `*${v}* → **${out}**.`];
const DID: Pair = ["After *did / didn't*, use the first form: *go, see, eat*.", "*did / didn't* dan keyin birinchi shakl: *go, see, eat*."];

export const lesson: Lesson = {
  id: "a1-past-simple-irregular",
  n: 17,
  title: ["Past simple: irregular verbs", "Oʻtgan zamon: notoʻgʻri feʼllar"],
  summary: [
    "The most useful irregular verbs, to tell the story of a trip: *We went to Samarkand. We saw the Registan and ate plov.*",
    "Sayohat haqida gapirish uchun eng kerakli notoʻgʻri feʼllar: *We went to Samarkand. We saw the Registan and ate plov.*",
  ],
  glossary: { irregular: "notoʻgʻri (feʼl)", story: "hikoya", trip: "sayohat" },
  sections: [
    sec("what",
      p("Many common verbs don't add *-ed*. They change: *go → **went**, see → **saw**, eat → **ate***. You learn them one by one.",
        "Koʻp ishlatiladigan feʼllar *-ed* olmaydi. Ular oʻzgaradi: *go → **went**, see → **saw**, eat → **ate***. Ularni bittalab yodlaysiz."),
      ex("We **went** to Samarkand last summer.", "Oʻtgan yozda Samarqandga bordik.", ["*go* → *went*.", "*go* → *went*."]),
      ex("I **saw** the Registan.", "Men Registonni koʻrdim.", ["*see* → *saw*.", "*see* → *saw*."])),
    sec("built",
      table(["The 20 you need", "Kerakli 20 ta feʼl"], ["Verb", "Past", "Uzbek"], [["go", "went", "bordi"], ["see", "saw", "koʻrdi"], ["eat", "ate", "yedi"], ["drink", "drank", "ichdi"], ["have", "had", "…i bor edi; yedi"], ["get", "got", "oldi"], ["take", "took", "oldi; olib ketdi"], ["buy", "bought", "sotib oldi"], ["make", "made", "yasadi"], ["come", "came", "keldi"]]),
      table(["…and ten more", "…yana oʻntasi"], ["Verb", "Past", "Uzbek"], [["do", "did", "qildi"], ["give", "gave", "berdi"], ["find", "found", "topdi"], ["meet", "met", "uchratdi"], ["sleep", "slept", "uxladi"], ["write", "wrote", "yozdi"], ["read", "read (/red/)", "oʻqidi"], ["swim", "swam", "suzdi"], ["leave", "left", "ketdi"], ["say", "said", "aytdi"]])),
    sec("forms",
      formula(["Negative and question: like unit 16", "Inkor va soʻroq: 16-darsdagidek"], [
        { form: "-", formula: "didn't + first form", example: "We **didn't go** to Bukhara.", uz: "Biz Buxoroga bormadik." },
        { form: "?", formula: "Did + subject + first form?", example: "**Did** you **see** the mountains?", uz: "Togʻlarni koʻrdingmi?" }]),
      tip("Only the **+** sentence uses *went, saw, ate*. With *did / didn't*: *go, see, eat*.", "Faqat **+** gapda *went, saw, ate*. *did / didn't* bilan: *go, see, eat*.")),
    sec("more",
      p("To tell a story in order, use **First… Then… After that… Finally…**", "Hikoyani tartib bilan aytish uchun **First… Then… After that… Finally…** ishlating."),
      ex("**First** we went to the Registan. **Then** we ate plov. **Finally** we bought presents.", "Avval Registonga bordik. Keyin palov yedik. Oxirida sovgʻalar sotib oldik.", ["Order words + past verbs.", "Tartib soʻzlari + oʻtgan zamon feʼllari."])),
    sec("exceptions",
      warn("*read* looks the same in the past but sounds different: /riːd/ → /red/.", "*read* oʻtgan zamonda bir xil yoziladi, lekin boshqacha oʻqiladi: /riːd/ → /red/."),
      p("*I wanted to be…* talks about past dreams: *I wanted to be a pilot.*", "*I wanted to be…* – oʻtmishdagi orzu: *I wanted to be a pilot.*")),
    sec("use",
      table(["A trip", "Sayohat"], ["English", "Uzbek"], [["went by train", "poyezdda bordi"], ["took photos", "rasmga oldi"], ["stayed in a hotel", "mehmonxonada qoldi"], ["bought presents", "sovgʻalar sotib oldi"], ["had a great time", "ajoyib vaqt oʻtkazdi"], ["came back home", "uyga qaytdi"]])),
    sec("signals",
      words(["first", "avval"], ["then", "keyin"], ["after that", "shundan soʻng"], ["finally", "nihoyat, oxirida"], ["last summer", "oʻtgan yoz"], ["two years ago", "ikki yil oldin"])),
    sec("uzbek",
      diff(["Uzbek: every verb takes *-di*: *bordi, koʻrdi, yedi*.", "English: some verbs change completely: *went, saw, ate*.", "Uzbek *bormadim* → English *I didn't go* (not *didn't went*)."],
        ["Oʻzbekcha: har bir feʼl *-di* oladi: *bordi, koʻrdi, yedi*.", "Inglizcha: baʼzi feʼllar butunlay oʻzgaradi: *went, saw, ate*.", "Oʻzbekcha *bormadim* → inglizcha *I didn't go* (*didn't went* emas)."])),
    sec("mistakes",
      mistake("We goed to the park.", "We **went** to the park.", ["*go* is irregular: *went*.", "*go* – notoʻgʻri: *went*."]),
      mistake("I didn't saw him.", "I didn't **see** him.", ["After *didn't*: first form.", "*didn't* dan keyin: birinchi shakl."]),
      mistake("Did you bought a hat?", "Did you **buy** a hat?", ["After *did*: first form.", "*did* dan keyin: birinchi shakl."])),
    sec("summary",
      rule("Irregular past: went, saw, ate, had, got, took, bought, made, came… Negative and question: did / didn't + first form. First… Then… Finally…",
        "Notoʻgʻri oʻtgan shakl: went, saw, ate, had, got, took, bought, made, came… Inkor va soʻroq: did / didn't + birinchi shakl. First… Then… Finally…")),
  ],
  exercises: [
    exercise("a1pi-e1", 1, ["Write the past", "Oʻtgan shaklni yozing"], ["Write the verb in the past simple.", "Feʼlni past simple da yozing."], [
      t("a1pi-e1-q1", "We ___ to Samarkand by train. (go)", ["went"], IRR, irr("go", "went"), "Biz Samarqandga poyezdda bordik."),
      t("a1pi-e1-q2", "I ___ the Registan. (see)", ["saw"], IRR, irr("see", "saw"), "Men Registonni koʻrdim."),
      t("a1pi-e1-q3", "We ___ plov for lunch. (eat)", ["ate", "had"], IRR, irr("eat", "ate"), "Tushlikka palov yedik."),
      t("a1pi-e1-q4", "My dad ___ a lot of photos. (take)", ["took"], IRR, irr("take", "took"), "Dadam koʻp rasmga oldi."),
      t("a1pi-e1-q5", "I ___ a hat at the market. (buy)", ["bought"], IRR, irr("buy", "bought"), "Men bozordan shlyapa sotib oldim."),
      t("a1pi-e1-q6", "We ___ a great time. (have)", ["had"], IRR, irr("have", "had"), "Biz ajoyib vaqt oʻtkazdik."),
      t("a1pi-e1-q7", "My cousin ___ to our house. (come)", ["came"], IRR, irr("come", "came"), "Amakivachcham uyimizga keldi."),
      t("a1pi-e1-q8", "She ___ a cake for my birthday. (make)", ["made"], IRR, irr("make", "made"), "U tugʻilgan kunimga tort tayyorladi."),
      t("a1pi-e1-q9", "I ___ my keys under the bed. (find)", ["found"], IRR, irr("find", "found"), "Kalitlarimni karavot tagidan topdim."),
      t("a1pi-e1-q10", "We ___ some green tea. (drink)", ["drank", "had"], IRR, irr("drink", "drank"), "Biz koʻk choy ichdik."),
    ]),
    exercise("a1pi-e2", 2, ["Negative and questions", "Inkor va soʻroq"], ["Pick the right answer.", "Toʻgʻri javobni tanlang."], [
      c("a1pi-e2-q1", "We didn't ___ to the museum.", ["go", "went", "goed"], DID, ["*didn't* + **go**.", "*didn't* + **go**."], "Biz muzeyga bormadik."),
      c("a1pi-e2-q2", "Did you ___ the mountains?", ["see", "saw", "seen"], DID, ["*Did* + **see**.", "*Did* + **see**."], "Togʻlarni koʻrdingmi?"),
      c("a1pi-e2-q3", "She ___ her friend at the bus stop.", ["met", "meet", "meeted"], IRR, irr("meet", "met"), "U doʻstini avtobus bekatida uchratdi."),
      c("a1pi-e2-q4", "What did you ___ for lunch?", ["eat", "ate", "eated"], DID, ["*did* + **eat**.", "*did* + **eat**."], "Tushlikka nima yeding?"),
      c("a1pi-e2-q5", "Did your brother come with you? – No, ___.", ["he didn't", "he came", "he wasn't"], DID, ["*No, he didn't.*", "*No, he didn't.*"], "Akang sen bilan keldimi? – Yoʻq."),
      c("a1pi-e2-q6", "I ___ a letter to my grandma.", ["wrote", "writed", "write"], IRR, irr("write", "wrote"), "Buvimga xat yozdim."),
    ]),
    exercise("a1pi-e3", 3, ["Make a sentence", "Gap tuzing"], ["Put the words in order.", "Soʻzlarni tartib bilan qoʻying."], [
      o("a1pi-e3-q1", ["went", "First", "we", "to the Registan"], ["First we went to the Registan.", "First, we went to the Registan."], ["*First* starts the story.", "*First* hikoyani boshlaydi."], ["*First we went to the Registan.*", "*First we went to the Registan.*"], "Avval Registonga bordik."),
      o("a1pi-e3-q2", ["didn't", "I", "anything", "buy"], ["I didn't buy anything."], DID, ["*didn't* + *buy*.", "*didn't* + *buy*."], "Men hech narsa sotib olmadim."),
      o("a1pi-e3-q3", ["you", "Did", "any photos", "take", "?"], ["Did you take any photos?"], DID, ["*Did you take any photos?*", "*Did you take any photos?*"], "Rasmga oldingmi?"),
      o("a1pi-e3-q4", ["came", "we", "Finally", "home"], ["Finally we came home.", "Finally, we came home."], ["*Finally* ends the story.", "*Finally* hikoyani tugatadi."], ["*Finally we came home.*", "*Finally we came home.*"], "Oxirida uyga qaytdik."),
    ]),
    exercise("a1pi-e4", 4, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a1pi-e4-q1", "We goed to the park on Sunday.", 1, ["went"], IRR, irr("go", "went"), "Yakshanba kuni parkka bordik."),
      m("a1pi-e4-q2", "I didn't saw the film.", 2, ["see"], DID, ["After *didn't*: *see*.", "*didn't* dan keyin: *see*."], "Men filmni koʻrmadim."),
      m("a1pi-e4-q3", "Did you bought a present?", 2, ["buy"], DID, ["After *did*: *buy*.", "*did* dan keyin: *buy*."], "Sovgʻa sotib oldingmi?"),
      m("a1pi-e4-q4", "My sister maked a cake.", 2, ["made"], IRR, irr("make", "made"), "Singlim tort tayyorladi."),
      rw("a1pi-e4-q5", "We had a great time in Bukhara.", true, IRR, ["*have* → *had*. Right!", "*have* → *had*. Toʻgʻri!"], "Buxoroda ajoyib vaqt oʻtkazdik."),
      rw("a1pi-e4-q6", "Did you went to school yesterday?", false, DID, ["After *did*: *go*: *Did you go to school yesterday?*", "*did* dan keyin *go*: *Did you go to school yesterday?*"], "Kecha maktabga bordingmi?"),
    ]),
    exercise("a1pi-e5", 5, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a1pi-e5-q1", "Oʻtgan yozda Samarqandga bordik.", ["We went to Samarkand last summer.", "Last summer we went to Samarkand."], IRR, ["*We went to Samarkand last summer.*", "*We went to Samarkand last summer.*"], "We went to Samarkand last summer."),
      tl("a1pi-e5-q2", "Men uni koʻrmadim.", ["I didn't see him.", "I didn't see her.", "I didn't see it.", "I did not see him.", "I did not see her.", "I did not see it."], DID, ["*I didn't see him / her / it.*", "*I didn't see him / her / it.*"], "I didn't see him."),
      tl("a1pi-e5-q3", "Tushlikka nima yeding?", ["What did you eat for lunch?", "What did you have for lunch?"], DID, ["*What did you eat for lunch?*", "*What did you eat for lunch?*"], "What did you eat for lunch?"),
      tl("a1pi-e5-q4", "Men sovgʻa sotib oldim.", ["I bought a present.", "I bought a gift.", "I bought presents.", "I bought gifts."], IRR, ["*I bought a present.*", "*I bought a present.*"], "I bought a present."),
    ]),
  ],
};
