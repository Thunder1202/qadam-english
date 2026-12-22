import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* C1 · Unit 6 · Speculation beyond B2: may / might / could well, continuous and perfect-continuous modals (must be lying, can't have been telling), there's a good chance that, I doubt (whether), it's highly unlikely that. */

const WELL: Pair = ["*may / might / could **well** + verb* = quite probable (stronger than *may* alone): *He **may well** be lying.*", "*may / might / could well + feʼl* = ancha ehtimol (*may* ning oʻzidan kuchliroq)."];
const MUST: Pair = ["Certain it's true → *must*; certain it's not → *can't / couldn't*: *She **must** be joking. He **can't** be serious.*", "Aniq rost → *must*; aniq rost emas → *can't / couldn't*."];
const CONT: Pair = ["Action in progress → modal + *be* + -ing (now) or *have been* + -ing (past): *He **must be lying**. She **can't have been telling** the truth.*", "Davom etayotgan ish → modal + *be* + -ing (hozir) yoki *have been* + -ing (oʻtmish)."];
const PERF: Pair = ["Past → modal + *have* + past participle: *She **might have forgotten**. They **can't have seen** us.*", "Oʻtmish → modal + *have* + 3-shakl: *She might have forgotten.*"];
const PHR: Pair = ["Phrases: *There's a good chance (that)…, I doubt (that / whether)…, It's highly unlikely (that)…, I wouldn't be surprised if…*", "Iboralar: *There's a good chance (that)…, I doubt…, It's highly unlikely…, I wouldn't be surprised if…*"];

export const lesson: Lesson = {
  id: "c1-speculation",
  n: 6,
  title: ["Speculation: may well, must have been", "Taxmin: may well, must have been"],
  summary: [
    "Talk precisely about how sure you are, like a detective: *He **may well be lying**. She **can't have been telling** the truth – her story keeps changing. **I wouldn't be surprised if** the whole advert was fake.*",
    "Qanchalik ishonchingiz komil ekanini aniq ifodalang: *He may well be lying. She can't have been telling the truth.*",
  ],
  glossary: { speculate: "taxmin qilmoq", deceive: "aldamoq", "body language": "tana tili", suspicious: "shubhali", detect: "aniqlamoq" },
  sections: [
    sec("what",
      p("At B2 you learned *must / might / can't (have)*. At C1 you add **degrees of probability** (*may well*, *there's a good chance*), **continuous forms** for actions in progress, and **phrases** that sound natural in discussion.",
        "B2 da *must / might / can't (have)* ni oʻrgandingiz. C1 da **ehtimollik darajalari** (*may well*, *there's a good chance*), davom etayotgan ishlar uchun **davomiy shakllar** va munozarada tabiiy eshitiladigan **iboralar** qoʻshiladi."),
      ex("He keeps touching his face. He **may well be** nervous – or he **could be hiding** something.", "U yuzini tinmay ushlayapti. U ancha ehtimol hayajonda – yoki biror narsani yashirayotgan boʻlishi mumkin.", ["*may well* = quite likely; *could be hiding* = an action in progress.", "*may well* – ancha ehtimol; *could be hiding* – davom etayotgan ish."])),
    sec("built",
      formula(["Speculation patterns", "Taxmin qoliplari"], [
        { form: "+", formula: "may / might / could (well) + verb", example: "The price **could well** rise.", uz: "Narx oshishi ancha ehtimol." },
        { form: "+", formula: "must / can't + be + -ing (now)", example: "You **must be joking**!", uz: "Hazillashayotgan boʻlsang kerak!" },
        { form: "+", formula: "modal + have + past participle (past)", example: "She **can't have meant** it.", uz: "U buni jiddiy aytgan boʻlishi mumkin emas." },
        { form: "+", formula: "modal + have been + -ing (past, in progress)", example: "He **must have been waiting** for hours.", uz: "U soatlab kutgan boʻlsa kerak." }])),
    sec("forms",
      table(["How sure are you?", "Qanchalik ishonchingiz komil?"], ["Certainty", "Present", "Past"], [
        ["~100% yes", "She must be lying.", "She must have been lying."],
        ["quite likely", "He may well be right. / There's a good chance he's right.", "He may well have known."],
        ["possible", "They might / could be at home.", "They might / could have left."],
        ["unlikely", "I doubt (that) he's telling the truth.", "It's highly unlikely that she saw it."],
        ["~100% no", "It can't be true.", "He can't / couldn't have done it."]])),
    sec("more",
      p("*Could have done* has two meanings: **possibility** (*He could have taken the money – we're not sure*) and **unreal past** (*You could have told me!* = you didn't). Context decides.",
        "*Could have done* ikki maʼnoga ega: **ehtimol** va **amalga oshmagan oʻtmish** (*You could have told me!* = aytmading). Kontekst hal qiladi."),
      tip("*I wouldn't be surprised if* + past form is a polite, natural way to suggest something is likely: *I wouldn't be surprised if he **lied**.*", "*I wouldn't be surprised if* + oʻtgan shakl – biror narsa ehtimol ekanini xushmuomala aytish.")),
    sec("exceptions",
      warn("For a negative certain guess use *can't*, not *mustn't*: *It **can't** be true* ✓ / *It mustn't be true* ✗.", "Salbiy aniq taxmin uchun *mustn't* emas, *can't*: *It can't be true* ✓."),
      p("*May well* is not the same as *may as well* (= there's no better option): *We **may as well** go home.*", "*May well* va *may as well* (= boshqa yaxshi variant yoʻq) bir xil emas: *We may as well go home.*")),
    sec("use",
      table(["Is he telling the truth?", "U rost gapiryaptimi?"], ["Clue", "Speculation"], [
        ["He answers too quickly.", "He may well have practised his answer."],
        ["His story changed twice.", "He can't have been telling the truth the first time."],
        ["He freezes his upper body.", "He could be hiding something."],
        ["He has an alibi.", "It's highly unlikely that he was there."]])),
    sec("signals",
      words(["may well", "ancha ehtimol"], ["there's a good chance", "katta ehtimol bor"], ["I doubt whether", "… ekaniga shubham bor"], ["highly unlikely", "juda dargumon"], ["suspicious", "shubhali"], ["deceive", "aldamoq"])),
    sec("uzbek",
      diff(["Uzbek speculates with endings and words: *-sa kerak, -gandir, ehtimol, boʻlishi mumkin emas*.", "English uses modal verbs + *have* for the past: *must have gone, can't have known*.", "Uzbek *ketgan boʻlsa kerak* = *must have left*; *bilmagandir* = *may not have known*."],
        ["Oʻzbek tilida taxmin qoʻshimcha va soʻzlar bilan: *-sa kerak, -gandir, ehtimol, boʻlishi mumkin emas*.", "Ingliz tili oʻtmish uchun modal feʼl + *have* ishlatadi: *must have gone, can't have known*.", "*ketgan boʻlsa kerak* = *must have left*; *bilmagandir* = *may not have known*."])),
    sec("mistakes",
      mistake("He mustn't be serious – that's a crazy idea.", "He **can't** be serious – that's a crazy idea.", MUST),
      mistake("She must have been lie to us.", "She must have been **lying** to us.", CONT),
      mistake("They might have forget the meeting.", "They might have **forgotten** the meeting.", PERF)),
    sec("summary",
      rule("may / might / could (well) = possible / likely. must = sure yes; can't = sure no. Now in progress: modal + be + -ing. Past: modal + have + V3. Past in progress: modal + have been + -ing. Phrases: there's a good chance, I doubt, highly unlikely.",
        "may / might / could (well) – mumkin / ehtimol. must – aniq ha; can't – aniq yoʻq. Hozir davom etayotgan: modal + be + -ing. Oʻtmish: modal + have + V3. Oʻtmishda davom etgan: modal + have been + -ing.")),
  ],
  exercises: [
    exercise("c1sp-e1", 1, ["Complete the speculation", "Taxminni toʻldiring"], ["Write the missing word(s).", "Tushib qolgan soʻz(lar)ni yozing."], [
      t("c1sp-e1-q1", "He keeps changing his story. He ___ be lying. (sure)", ["must"], MUST, ["Sure → **must**.", "Aniq → **must**."], "U hikoyasini tinmay oʻzgartiryapti. U yolgʻon gapirayotgan boʻlsa kerak."),
      t("c1sp-e1-q2", "That ___ be true! I saw her five minutes ago. (sure not)", ["can't", "cannot"], MUST, ["Sure not → **can't**.", "Aniq emas → **can't**."], "Bu rost boʻlishi mumkin emas! Men uni besh daqiqa oldin koʻrdim."),
      t("c1sp-e1-q3", "She looks tired. She may ___ have been working all night.", ["well"], WELL, ["*may **well***.", "*may well*."], "U charchagan koʻrinadi. Ehtimol, u tun boʻyi ishlagandir."),
      t("c1sp-e1-q4", "He must have ___ (wait) for hours – he looks so bored.", ["been waiting"], CONT, ["*must have **been waiting***.", "*must have been waiting*."], "U soatlab kutgan boʻlsa kerak – juda zerikkan koʻrinadi."),
      t("c1sp-e1-q5", "They might have ___ (forget) about the meeting.", ["forgotten"], PERF, ["*might have **forgotten***.", "*might have forgotten*."], "Ular uchrashuvni unutgan boʻlishi mumkin."),
      t("c1sp-e1-q6", "There's a good ___ that the advert is misleading.", ["chance"], PHR, ["*There's a good **chance***.", "*There's a good chance*."], "Reklama chalgʻituvchi boʻlishi ehtimoli katta."),
      t("c1sp-e1-q7", "I ___ whether he's telling us everything. (not sure)", ["doubt"], PHR, ["*I **doubt** whether…*", "*I doubt whether…*"], "U bizga hamma narsani aytayotganiga shubham bor."),
      t("c1sp-e1-q8", "You ___ be joking! That's impossible. (sure)", ["must"], MUST, ["*You **must** be joking!*", "*You must be joking!*"], "Hazillashayotgan boʻlsang kerak! Bu imkonsiz."),
    ]),
    exercise("c1sp-e2", 2, ["Choose the best guess", "Eng yaxshi taxminni tanlang"], ["Pick the best answer.", "Eng toʻgʻri javobni tanlang."], [
      c("c1sp-e2-q1", "The lights are off. They ___ gone to bed.", ["must have", "can't have", "must"], PERF, ["Past, sure → **must have**.", "Oʻtmish, aniq → **must have**."], "Chiroqlar oʻchiq. Ular yotib qolgan boʻlsa kerak."),
      c("c1sp-e2-q2", "She ___ have seen us – she was looking the other way.", ["can't", "must", "mustn't"], MUST, ["Sure not → **can't**.", "Aniq emas → **can't**."], "U bizni koʻrgan boʻlishi mumkin emas – boshqa tomonga qarab turgan edi."),
      c("c1sp-e2-q3", "Why is he smiling? He ___ be hiding something.", ["could", "could to", "coulds"], CONT, ["**could** + be + -ing.", "**could** + be + -ing."], "Nega u jilmayyapti? Biror narsani yashirayotgan boʻlishi mumkin."),
      c("c1sp-e2-q4", "It's ___ that he'll admit the truth.", ["highly unlikely", "high unlikely", "highly unlike"], PHR, ["**highly unlikely**.", "**highly unlikely**."], "U haqiqatni tan olishi juda dargumon."),
      c("c1sp-e2-q5", "I wouldn't be surprised if the photo ___ fake.", ["was", "will be", "is being"], PHR, ["*if* + past → **was**.", "*if* + oʻtgan → **was**."], "Surat soxta boʻlsa, hayron boʻlmasdim."),
      c("c1sp-e2-q6", "Her eyes are red. She ___ crying.", ["must have been", "must have", "can't have been"], CONT, ["Past, in progress, sure → **must have been**.", "Oʻtmish, davomiy, aniq → **must have been**."], "Uning koʻzlari qizil. U yigʻlagan boʻlsa kerak."),
      c("c1sp-e2-q7", "The company ___ well lose money this year.", ["could", "must", "can't"], WELL, ["*could **well***.", "*could well*."], "Kompaniya bu yil pul yoʻqotishi ancha ehtimol."),
      c("c1sp-e2-q8", "There's nothing else to do here. We ___ go home.", ["may as well", "may well", "must have"], WELL, ["No better option → **may as well**.", "Boshqa variant yoʻq → **may as well**."], "Bu yerda qiladigan boshqa ish yoʻq. Uyga ketaqolaylik."),
    ]),
    exercise("c1sp-e3", 3, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("c1sp-e3-q1", "He mustn't be serious – that's a crazy idea.", 1, ["can't", "cannot"], MUST, ["Sure not → *can't*.", "Aniq emas → *can't*."], "U jiddiy boʻlishi mumkin emas – bu telbalarcha gʻoya."),
      m("c1sp-e3-q2", "She must have been lie to us all along.", 4, ["lying"], CONT, ["*have been lying*.", "*have been lying*."], "U boshidan beri bizga yolgʻon gapirgan boʻlsa kerak."),
      m("c1sp-e3-q3", "They might have forget about the meeting.", 3, ["forgotten"], PERF, ["*have forgotten*.", "*have forgotten*."], "Ular uchrashuvni unutgan boʻlishi mumkin."),
      m("c1sp-e3-q4", "He may good be right about the price.", 2, ["well"], WELL, ["*may well*.", "*may well*."], "Narx haqida u ancha ehtimol haq."),
      m("c1sp-e3-q5", "You can't has seen him – he's in London.", 2, ["have"], PERF, ["*can't have seen*.", "*can't have seen*."], "Sen uni koʻrgan boʻlishing mumkin emas – u Londonda."),
      m("c1sp-e3-q6", "I doubt that he tell the truth yesterday.", 4, ["told"], PHR, ["Past → *told*.", "Oʻtmish → *told*."], "Kecha u rost gapirganiga shubham bor."),
      rw("c1sp-e3-q7", "He can't have been telling the truth – his story changed twice.", true, CONT, ["Right!", "Toʻgʻri!"], "U rost gapirayotgan boʻlishi mumkin emas – hikoyasi ikki marta oʻzgardi."),
      rw("c1sp-e3-q8", "It mustn't be true.", false, MUST, ["*It can't be true.*", "*It can't be true.*"], "Bu rost boʻlishi mumkin emas."),
    ]),
    exercise("c1sp-e4", 4, ["Rewrite the guess", "Taxminni qayta yozing"], ["Use the word in brackets.", "Qavsdagi soʻzdan foydalaning."], [
      f("c1sp-e4-q1", "I'm sure he was lying. (must)", ["He must have been lying."], CONT, ["*He must have been lying.*", "*He must have been lying.*"], "Ishonchim komil, u yolgʻon gapirgan."),
      f("c1sp-e4-q2", "I'm sure she didn't see us. (can't)", ["She can't have seen us.", "She cannot have seen us."], PERF, ["*She can't have seen us.*", "*She can't have seen us.*"], "Ishonchim komil, u bizni koʻrmagan."),
      f("c1sp-e4-q3", "It's quite likely that prices will rise. (may well)", ["Prices may well rise."], WELL, ["*Prices may well rise.*", "*Prices may well rise.*"], "Narxlar oshishi ancha ehtimol."),
      f("c1sp-e4-q4", "Perhaps they forgot the meeting. (might)", ["They might have forgotten the meeting.", "They might have forgotten about the meeting."], PERF, ["*They might have forgotten the meeting.*", "*They might have forgotten the meeting.*"], "Ehtimol, ular uchrashuvni unutishgan."),
      o("c1sp-e4-q5", ["There's", "a good chance", "is fake", "that the photo"], ["There's a good chance that the photo is fake."], PHR, ["*There's a good chance that the photo is fake.*", "*There's a good chance that the photo is fake.*"], "Surat soxta boʻlishi ehtimoli katta."),
      o("c1sp-e4-q6", ["He", "can't", "been telling", "have", "the truth"], ["He can't have been telling the truth."], CONT, ["*He can't have been telling the truth.*", "*He can't have been telling the truth.*"], "U rost gapirayotgan boʻlishi mumkin emas edi."),
    ]),
    exercise("c1sp-e5", 5, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("c1sp-e5-q1", "U yolgʻon gapirayotgan boʻlsa kerak.", ["He must be lying.", "She must be lying."], CONT, ["*He must be lying.*", "*He must be lying.*"], "He must be lying."),
      tl("c1sp-e5-q2", "Bu rost boʻlishi mumkin emas.", ["It can't be true.", "That can't be true.", "It cannot be true.", "That cannot be true."], MUST, ["*It can't be true.*", "*It can't be true.*"], "It can't be true."),
      tl("c1sp-e5-q3", "U bizni koʻrgan boʻlishi mumkin emas.", ["He can't have seen us.", "She can't have seen us.", "He couldn't have seen us.", "She couldn't have seen us."], PERF, ["*She can't have seen us.*", "*She can't have seen us.*"], "She can't have seen us."),
      tl("c1sp-e5-q4", "U soatlab kutgan boʻlsa kerak.", ["He must have been waiting for hours.", "She must have been waiting for hours."], CONT, ["*He must have been waiting for hours.*", "*He must have been waiting for hours.*"], "He must have been waiting for hours."),
      tl("c1sp-e5-q5", "U ancha ehtimol haq.", ["He may well be right.", "She may well be right.", "He might well be right.", "She might well be right.", "He could well be right.", "She could well be right."], WELL, ["*He may well be right.*", "*He may well be right.*"], "He may well be right."),
      tl("c1sp-e5-q6", "Ular yoʻlni unutgan boʻlishi mumkin.", ["They might have forgotten the way.", "They may have forgotten the way.", "They could have forgotten the way."], PERF, ["*They might have forgotten the way.*", "*They might have forgotten the way.*"], "They might have forgotten the way."),
      tl("c1sp-e5-q7", "Reklama chalgʻituvchi boʻlishi ehtimoli katta.", ["There's a good chance that the advert is misleading.", "There is a good chance that the advert is misleading.", "There's a good chance the advert is misleading.", "The advert may well be misleading.", "The ad may well be misleading."], PHR, ["*There's a good chance that the advert is misleading.*", "*There's a good chance that the advert is misleading.*"], "There's a good chance that the advert is misleading."),
      tl("c1sp-e5-q8", "U haqiqatni tan olishi juda dargumon.", ["It's highly unlikely that he will admit the truth.", "It is highly unlikely that he will admit the truth.", "It's highly unlikely that she will admit the truth.", "It is highly unlikely that she will admit the truth.", "He is highly unlikely to admit the truth.", "She is highly unlikely to admit the truth."], PHR, ["*It's highly unlikely that he will admit the truth.*", "*It's highly unlikely that he will admit the truth.*"], "It's highly unlikely that he will admit the truth."),
      tl("c1sp-e5-q9", "Hazillashayotgan boʻlsang kerak!", ["You must be joking!", "You must be joking."], MUST, ["*You must be joking!*", "*You must be joking!*"], "You must be joking!"),
      tl("c1sp-e5-q10", "U rost gapirayotgan boʻlishi mumkin emas edi.", ["He can't have been telling the truth.", "She can't have been telling the truth.", "He couldn't have been telling the truth.", "She couldn't have been telling the truth."], CONT, ["*He can't have been telling the truth.*", "*He can't have been telling the truth.*"], "He can't have been telling the truth."),
    ]),
  ],
};
