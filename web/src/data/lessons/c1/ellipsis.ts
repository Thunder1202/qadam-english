import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* C1 · Unit 11 · Ellipsis and substitution: one / ones, do so, so / not (I think so, I hope not), leaving out repeated words, auxiliary ellipsis (I have, she didn't). */

const ONE: Pair = ["*one / ones* replaces a countable noun: *I like the red bag more than the blue **one**.*", "*one / ones* sanaladigan otning oʻrnini bosadi: *the blue one*."];
const DOSO: Pair = ["*do so* replaces a verb phrase (formal): *Schools should teach art, but few **do so**.*", "*do so* feʼl birikmasining oʻrnini bosadi (rasmiy)."];
const SONOT: Pair = ["*so / not* replaces a clause after *think, hope, expect, suppose, afraid*: *I hope **so**. I'm afraid **not**.*", "*so / not* *think, hope, expect, afraid* dan keyin gapning oʻrnini bosadi."];
const AUX: Pair = ["Keep only the auxiliary: *She hasn't finished, but I **have**.* · *He said he'd help, and he **did**.*", "Faqat yordamchi feʼl qoladi: *She hasn't finished, but I have.*"];
const LEAVE: Pair = ["Leave out repeated words after *and / but / or* and after *to*: *I wanted to go, but I couldn't (go). · I'd like **to**.*", "*and / but / or* va *to* dan keyin takrorlangan soʻzlar tushiriladi: *I'd like to.*"];

export const lesson: Lesson = {
  id: "c1-ellipsis",
  n: 11,
  title: ["Ellipsis and substitution", "Ellipsis va almashtirish"],
  summary: [
    "Avoid repeating words: *Children aren't afraid of being wrong, but adults **are**. · Schools should encourage creativity, yet few **do so**. · Will things change? I **hope so**.*",
    "Soʻzlarni takrorlamang: *…but adults are. · …yet few do so. · I hope so.*",
  ],
  glossary: { creativity: "ijodkorlik", curriculum: "oʻquv dasturi", "academic ability": "akademik qobiliyat", hierarchy: "ierarxiya, darajalar tartibi", original: "oʻziga xos, original" },
  sections: [
    sec("what",
      p("Good writers don't repeat words. **Substitution** puts a short word (*one, do so, so, not*) in place of a longer phrase. **Ellipsis** simply leaves the repeated words out, often keeping only the auxiliary.",
        "Yaxshi muallif soʻzlarni takrorlamaydi. **Almashtirish** uzun birikma oʻrniga qisqa soʻz (*one, do so, so, not*) qoʻyadi. **Ellipsis** takrorlangan soʻzlarni shunchaki tushiradi, koʻpincha faqat yordamchi feʼl qoladi."),
      ex("Children will take a chance. Adults, on the whole, **won't**.", "Bolalar tavakkal qiladi. Kattalar esa, odatda, yoʻq.", ["*won't* = *won't take a chance*.", "*won't* = *won't take a chance*."])),
    sec("built",
      formula(["Tools", "Vositalar"], [
        { form: "+", formula: "the / a + adjective + one / ones", example: "Which talk did you watch? – The **funny one**.", uz: "Qaysi maʼruzani koʻrding? – Kulgilisini." },
        { form: "+", formula: "subject + do / does / did so", example: "Students were told to leave, and they **did so** quietly.", uz: "Oʻquvchilarga chiqib ketish aytildi va ular jimgina chiqdi." },
        { form: "+", formula: "think / hope / expect / suppose / be afraid + so / not", example: "Is the exam hard? – **I'm afraid so.**", uz: "Imtihon qiyinmi? – Afsuski, ha." },
        { form: "+", formula: "subject + auxiliary (am / have / did / can / will …)", example: "I can't draw, but my sister **can**.", uz: "Men chiza olmayman, lekin singlim chiza oladi." }])),
    sec("forms",
      table(["so and not", "so va not"], ["Verb", "Yes", "No"], [
        ["think", "I think so.", "I don't think so."],
        ["hope", "I hope so.", "I hope not."],
        ["expect", "I expect so.", "I don't expect so. / I expect not."],
        ["suppose", "I suppose so.", "I suppose not."],
        ["be afraid", "I'm afraid so.", "I'm afraid not."]])),
    sec("more",
      p("After *to*, keep *to* and drop the verb: *Do you want to come? – I'd love **to**.* After modals, keep the modal: *You should apologise. – I know I **should**.*",
        "*to* dan keyin *to* qoladi, feʼl tushadi: *I'd love to.* Modallardan keyin modal qoladi: *I know I should.*"),
      tip("*one / ones* is only for countable nouns. For uncountable nouns, use *some* or leave it out: *I need some water – do you have **some**?*", "*one / ones* faqat sanaladigan otlar uchun.")),
    sec("exceptions",
      warn("Don't say *I hope it* or *I think it*: use *I hope so / I think so*.", "*I hope it* demang: *I hope so*."),
      warn("With *hope* and *be afraid*, the negative is *not*: *I hope not*, not *I don't hope so*.", "*hope* va *be afraid* bilan inkor – *not*: *I hope not*.")),
    sec("use",
      table(["Talking about school", "Maktab haqida"], ["Idea", "Sentence"], [
        ["contrast", "Children aren't frightened of being wrong, but most adults are."],
        ["formal", "Schools could give dance the same time as maths, but very few do so."],
        ["answer", "Will education change? I think so, but slowly."],
        ["choice", "Of all the subjects, the creative ones get the least time."]])),
    sec("signals",
      words(["do so", "shunday qilmoq"], ["I hope so / not", "umid qilaman (ha / yoʻq)"], ["the … one(s)", "…i (otsiz)"], ["I'm afraid not", "afsuski, yoʻq"], ["I'd love to", "bajonidil"], ["neither / nor do I", "men ham yoʻq"])),
    sec("uzbek",
      diff(["Uzbek also drops words: *Men chiza olmayman, singlim esa oladi.*", "English must keep the auxiliary: *…but my sister **can***.", "Uzbek *menimcha, ha* = *I think so*; *umid qilamanki, yoʻq* = *I hope not*."],
        ["Oʻzbekcha ham soʻz tushiradi: *Men chiza olmayman, singlim esa oladi.*", "Inglizcha yordamchi feʼlni saqlaydi: *…but my sister can*.", "*menimcha, ha* = *I think so*; *umid qilamanki, yoʻq* = *I hope not*."])),
    sec("mistakes",
      mistake("Will it rain? – I hope it.", "Will it rain? – I hope **so**.", SONOT),
      mistake("I don't like the red shirt; I prefer the blue.", "I don't like the red shirt; I prefer the blue **one**.", ONE),
      mistake("She hasn't finished, but I finished.", "She hasn't finished, but I **have**.", AUX)),
    sec("summary",
      rule("one / ones for countable nouns. do so for a verb phrase. think / hope / expect so – not. Keep only the auxiliary or to: I have. I'd love to.",
        "Sanaladigan otga one / ones. Feʼl birikmasiga do so. think / hope / expect so – not. Faqat yordamchi feʼl yoki to qoladi: I have. I'd love to.")),
  ],
  exercises: [
    exercise("c1el-e1", 1, ["Complete with one word", "Bitta soʻz bilan toʻldiring"], ["Write the missing word.", "Tushib qolgan soʻzni yozing."], [
      t("c1el-e1-q1", "Will the exam be easy? – I hope ___ .", ["so"], SONOT, ["*I hope **so***.", "*I hope so*."], "Imtihon oson boʻladimi? – Umid qilaman."),
      t("c1el-e1-q2", "Is it going to rain? – I hope ___ . I forgot my umbrella.", ["not"], SONOT, ["*I hope **not***.", "*I hope not*."], "Yomgʻir yogʻadimi? – Yoʻq deb umid qilaman. Soyabonimni unutdim."),
      t("c1el-e1-q3", "I don't like the black phone; I prefer the white ___ .", ["one"], ONE, ["*the white **one***.", "*the white one*."], "Qora telefon yoqmaydi; oqini afzal koʻraman."),
      t("c1el-e1-q4", "These shoes are too small. Do you have bigger ___ ?", ["ones"], ONE, ["Plural → **ones**.", "Koʻplik → **ones**."], "Bu tuflilar kichik. Kattaroqlari bormi?"),
      t("c1el-e1-q5", "She hasn't seen the talk, but I ___ .", ["have"], AUX, ["*… but I **have***.", "*… but I have*."], "U maʼruzani koʻrmagan, lekin men koʻrganman."),
      t("c1el-e1-q6", "Do you want to join us? – I'd love ___ .", ["to"], LEAVE, ["*I'd love **to***.", "*I'd love to*."], "Bizga qoʻshilasanmi? – Bajonidil."),
      t("c1el-e1-q7", "Schools should value creativity, but few ___ so.", ["do"], DOSO, ["*few **do** so*.", "*few do so*."], "Maktablar ijodkorlikni qadrlashi kerak, lekin kamdan-kami shunday qiladi."),
      t("c1el-e1-q8", "Did they win? – I'm afraid ___ . They lost 3–0.", ["not"], SONOT, ["*I'm afraid **not***.", "*I'm afraid not*."], "Ular yutdimi? – Afsuski, yoʻq. 3–0 hisobida yutqazishdi."),
    ]),
    exercise("c1el-e2", 2, ["Choose the best answer", "Eng yaxshi javobni tanlang"], ["Pick the best answer.", "Eng toʻgʻri javobni tanlang."], [
      c("c1el-e2-q1", "Children aren't afraid of being wrong, but adults ___ .", ["are", "do", "aren't"], AUX, ["*… but adults **are** (afraid)*.", "*… but adults are*."], "Bolalar xato qilishdan qoʻrqmaydi, kattalar esa qoʻrqadi."),
      c("c1el-e2-q2", "Is he coming tonight? – I don't think ___ .", ["so", "it", "not"], SONOT, ["*I don't think **so***.", "*I don't think so*."], "U bugun kechqurun keladimi? – Menimcha, yoʻq."),
      c("c1el-e2-q3", "He promised to call, and he ___ .", ["did", "called it", "was"], AUX, ["*and he **did***.", "*and he did*."], "U qoʻngʻiroq qilishga vaʼda berdi va qildi."),
      c("c1el-e2-q4", "Which essay is better? – The second ___ .", ["one", "ones", "it"], ONE, ["Singular → **one**.", "Birlik → **one**."], "Qaysi insho yaxshiroq? – Ikkinchisi."),
      c("c1el-e2-q5", "Visitors may take photos, but those who ___ must not use a flash.", ["do so", "make so", "do it so"], DOSO, ["**do so**.", "**do so**."], "Tashrif buyuruvchilar suratga olishi mumkin, lekin shunday qilganlar chiroqdan foydalanmasligi kerak."),
      c("c1el-e2-q6", "I can't play the piano, but my brother ___ .", ["can", "does", "plays"], AUX, ["Modal → **can**.", "Modal → **can**."], "Men pianino chala olmayman, akam esa chala oladi."),
      c("c1el-e2-q7", "Is the shop open on Sunday? – I expect ___ . Most shops are.", ["so", "it", "yes"], SONOT, ["*I expect **so***.", "*I expect so*."], "Doʻkon yakshanba kuni ochiqmi? – Menimcha, ha. Koʻp doʻkonlar ochiq."),
      c("c1el-e2-q8", "You should apologise to her. – I know I ___ .", ["should", "should to", "do"], AUX, ["Keep the modal: *I know I **should***.", "Modal qoladi: *I know I should*."], "Undan kechirim soʻrashing kerak. – Bilaman."),
    ]),
    exercise("c1el-e3", 3, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("c1el-e3-q1", "Will it be sunny? – I hope it.", 7, ["so"], SONOT, ["*I hope **so***.", "*I hope so*."], "Quyoshli boʻladimi? – Umid qilaman."),
      m("c1el-e3-q2", "The red apples are better than the green one.", 7, ["ones"], ONE, ["Plural → *ones*.", "Koʻplik → *ones*."], "Qizil olmalar yashillaridan yaxshiroq."),
      m("c1el-e3-q3", "She hasn't read the book, but I did.", 7, ["have"], AUX, ["*hasn't … but I **have***.", "*hasn't … but I have*."], "U kitobni oʻqimagan, lekin men oʻqiganman."),
      m("c1el-e3-q4", "Can you come? – I'm afraid no.", 6, ["not"], SONOT, ["*I'm afraid **not***.", "*I'm afraid not*."], "Kela olasanmi? – Afsuski, yoʻq."),
      m("c1el-e3-q5", "Schools could teach dance, but few make so.", 6, ["do"], DOSO, ["*few **do** so*.", "*few do so*."], "Maktablar raqs oʻrgatishi mumkin, lekin kamdan-kami shunday qiladi."),
      m("c1el-e3-q6", "I didn't enjoy the film, but my friends was.", 8, ["did"], AUX, ["*didn't … but my friends **did***.", "*didn't … but my friends did*."], "Menga film yoqmadi, doʻstlarimga esa yoqdi."),
      rw("c1el-e3-q7", "Is it going to snow? – I don't hope so.", false, SONOT, ["*I hope not.*", "*I hope not.*"], "Qor yogʻadimi? – Yoʻq deb umid qilaman."),
      rw("c1el-e3-q8", "I wanted to go to the concert, but I couldn't.", true, LEAVE, ["Right!", "Toʻgʻri!"], "Konsertga bormoqchi edim, lekin bora olmadim."),
    ]),
    exercise("c1el-e4", 4, ["Make it shorter", "Qisqartiring"], ["Rewrite without repeating words.", "Soʻzlarni takrorlamay qayta yozing."], [
      f("c1el-e4-q1", "I don't like the red bag. I like the blue bag.", ["I don't like the red bag. I like the blue one.", "I don't like the red bag, I like the blue one."], ONE, ["*… I like the blue one.*", "*… I like the blue one.*"], "Qizil sumka yoqmaydi. Koʻki yoqadi."),
      f("c1el-e4-q2", "Tom can swim, but Ali can't swim.", ["Tom can swim, but Ali can't.", "Tom can swim but Ali can't.", "Tom can swim, but Ali cannot."], AUX, ["*Tom can swim, but Ali can't.*", "*Tom can swim, but Ali can't.*"], "Tom suzishni biladi, Ali esa bilmaydi."),
      f("c1el-e4-q3", "Do you want to come? – Yes, I'd love to come.", ["Yes, I'd love to.", "Yes, I would love to."], LEAVE, ["*Yes, I'd love to.*", "*Yes, I'd love to.*"], "Kelishni xohlaysanmi? – Ha, bajonidil."),
      f("c1el-e4-q4", "Will she pass? – I think she will pass.", ["I think so."], SONOT, ["*I think so.*", "*I think so.*"], "U oʻtadimi? – Menimcha, ha."),
      o("c1el-e4-q5", ["Children", "take risks,", "but", "adults", "rarely do"], ["Children take risks, but adults rarely do."], AUX, ["*Children take risks, but adults rarely do.*", "*Children take risks, but adults rarely do.*"], "Bolalar tavakkal qiladi, kattalar esa kamdan-kam."),
      o("c1el-e4-q6", ["Few", "teachers", "allow mistakes,", "but", "the best ones", "do so"], ["Few teachers allow mistakes, but the best ones do so."], DOSO, ["*Few teachers allow mistakes, but the best ones do so.*", "*Few teachers allow mistakes, but the best ones do so.*"], "Xatoga yoʻl qoʻyadigan oʻqituvchilar kam, lekin eng yaxshilari shunday qiladi."),
    ]),
    exercise("c1el-e5", 5, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("c1el-e5-q1", "Umid qilaman. (javob: ha)", ["I hope so."], SONOT, ["*I hope so.*", "*I hope so.*"], "I hope so."),
      tl("c1el-e5-q2", "Afsuski, yoʻq.", ["I'm afraid not.", "I am afraid not."], SONOT, ["*I'm afraid not.*", "*I'm afraid not.*"], "I'm afraid not."),
      tl("c1el-e5-q3", "Menimcha, yoʻq.", ["I don't think so.", "I do not think so."], SONOT, ["*I don't think so.*", "*I don't think so.*"], "I don't think so."),
      tl("c1el-e5-q4", "Men chiza olmayman, lekin singlim chiza oladi.", ["I can't draw, but my sister can.", "I cannot draw, but my sister can.", "I can't draw but my sister can."], AUX, ["*I can't draw, but my sister can.*", "*I can't draw, but my sister can.*"], "I can't draw, but my sister can."),
      tl("c1el-e5-q5", "Bu tuflilar kichik. Kattaroqlari bormi?", ["These shoes are too small. Do you have bigger ones?", "These shoes are small. Do you have bigger ones?", "These shoes are too small. Have you got bigger ones?", "These shoes are too small. Do you have any bigger ones?"], ONE, ["*… Do you have bigger ones?*", "*… Do you have bigger ones?*"], "These shoes are too small. Do you have bigger ones?"),
      tl("c1el-e5-q6", "U maʼruzani koʻrmagan, lekin men koʻrganman.", ["She hasn't seen the talk, but I have.", "He hasn't seen the talk, but I have.", "She hasn't watched the talk, but I have.", "He hasn't watched the talk, but I have."], AUX, ["*She hasn't seen the talk, but I have.*", "*She hasn't seen the talk, but I have.*"], "She hasn't seen the talk, but I have."),
      tl("c1el-e5-q7", "Bajonidil. (Kelishni xohlaysanmi? savoliga javob)", ["I'd love to.", "I would love to."], LEAVE, ["*I'd love to.*", "*I'd love to.*"], "I'd love to."),
      tl("c1el-e5-q8", "Bolalar xato qilishdan qoʻrqmaydi, kattalar esa qoʻrqadi.", ["Children aren't afraid of being wrong, but adults are.", "Children aren't afraid of making mistakes, but adults are.", "Children are not afraid of being wrong, but adults are.", "Children aren't frightened of being wrong, but adults are."], AUX, ["*Children aren't afraid of being wrong, but adults are.*", "*Children aren't afraid of being wrong, but adults are.*"], "Children aren't afraid of being wrong, but adults are."),
      tl("c1el-e5-q9", "U qoʻngʻiroq qilishga vaʼda berdi va qildi.", ["He promised to call, and he did.", "She promised to call, and she did.", "He promised to call and he did.", "She promised to call and she did."], AUX, ["*He promised to call, and he did.*", "*He promised to call, and he did.*"], "He promised to call, and he did."),
      tl("c1el-e5-q10", "Maktablar ijodkorlikni qadrlashi kerak, lekin kamdan-kami shunday qiladi.", ["Schools should value creativity, but few do so.", "Schools should value creativity, but few do.", "Schools should value creativity but few do so."], DOSO, ["*Schools should value creativity, but few do so.*", "*Schools should value creativity, but few do so.*"], "Schools should value creativity, but few do so."),
    ]),
  ],
};
