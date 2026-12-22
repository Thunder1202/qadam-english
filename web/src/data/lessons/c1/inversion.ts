import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* C1 · Unit 2 · Inversion after negative and limiting words: Never have I…, Not only did…, Rarely / Seldom…, Hardly … when, No sooner … than, Only then / Only when…, Little did…, Under no circumstances…, Not until… */

const INV: Pair = ["After a negative word at the start, use question order: auxiliary + subject + verb. *Never **have I** seen…*", "Boshida inkor soʻz boʻlsa, savol tartibi: yordamchi feʼl + ega + feʼl. *Never have I seen…*"];
const DID: Pair = ["Present / past simple have no auxiliary, so add *do / does / did*: *Not only **did she** win…*", "Present / past simple da yordamchi feʼl yoʻq, shuning uchun *do / does / did* qoʻshiladi: *Not only did she win…*"];
const PAIRS: Pair = ["Fixed pairs: *Hardly / Scarcely … **when**; No sooner … **than**; Not only … **but also***.", "Qatʼiy juftliklar: *Hardly / Scarcely … when; No sooner … than; Not only … but also*."];
const ONLY: Pair = ["*Only when / Only after / Not until* + clause, then inversion in the **main** clause: *Only when I left **did I** understand.*", "*Only when / Only after / Not until* + gap, keyin **bosh** gapda inversiya: *Only when I left did I understand.*"];
const NOINV: Pair = ["No inversion when the negative word is not at the start: *I have **never** seen…*", "Inkor soʻz boshida boʻlmasa, inversiya yoʻq: *I have never seen…*"];

export const lesson: Lesson = {
  id: "c1-inversion",
  n: 2,
  title: ["Inversion after negative words", "Inkor soʻzlardan keyingi inversiya"],
  summary: [
    "A dramatic, formal way to stress an achievement or a surprise: ***Never have I** worked so hard. **Not only did** she win, but she **also** broke the record. **Little did** we know what was coming.*",
    "Yutuq yoki kutilmagan voqeani taʼkidlashning taʼsirli, rasmiy usuli: *Never have I worked so hard. Not only did she win, but she also broke the record.*",
  ],
  glossary: { inversion: "inversiya (soʻz tartibini almashtirish)", emphasis: "taʼkid", auxiliary: "yordamchi feʼl", formal: "rasmiy", perseverance: "sabot, matonat" },
  sections: [
    sec("what",
      p("**Inversion** means putting the auxiliary verb **before** the subject, as in a question, but in a statement. We do it after a **negative or limiting word** placed at the start for emphasis. It sounds strong and is common in speeches, writing and storytelling.",
        "**Inversiya** – yordamchi feʼlni egadan **oldin** qoʻyish, xuddi savoldagidek, lekin darak gapda. Taʼkid uchun boshida turgan **inkor yoki cheklovchi soʻz**dan keyin qilinadi. U kuchli eshitiladi va nutq, yozuv va hikoyalarda koʻp uchraydi."),
      ex("**Never have I** met anyone with so much determination.", "Hech qachon bunchalik qatʼiyatli odamni uchratmaganman.", ["Normal order: *I have never met…* – Inversion: *Never have I met…*", "Oddiy tartib: *I have never met…* – Inversiya: *Never have I met…*"])),
    sec("built",
      formula(["How to build it", "Qanday tuziladi"], [
        { form: "+", formula: "Negative word + auxiliary + subject + verb", example: "**Rarely do** we see such talent.", uz: "Bunday isteʼdodni kamdan-kam koʻramiz." },
        { form: "+", formula: "Not only + aux + subject …, but (subject) also …", example: "**Not only did** she pass, **but** she **also** got the top mark.", uz: "U nafaqat imtihondan oʻtdi, balki eng yuqori bahoni ham oldi." },
        { form: "+", formula: "Hardly / Scarcely + had + subject + V3 … when …", example: "**Hardly had** I sat down **when** the phone rang.", uz: "Endigina oʻtirgan edim, telefon jiringladi." },
        { form: "+", formula: "No sooner + had + subject + V3 … than …", example: "**No sooner had** we arrived **than** it started to rain.", uz: "Yetib kelishimiz bilan yomgʻir yogʻa boshladi." }])),
    sec("forms",
      table(["Words that trigger inversion", "Inversiyani keltirib chiqaradigan soʻzlar"], ["Word", "Meaning", "Example"], [
        ["Never / Rarely / Seldom", "hech qachon / kamdan-kam", "Seldom does he complain."],
        ["Little", "umuman (bilmaslik)", "Little did she know that her life was about to change."],
        ["Not only … but also", "nafaqat … balki", "Not only is it cheap, but it is also fast."],
        ["Hardly / Scarcely … when", "endigina … edi, …", "Scarcely had we started when it began to snow."],
        ["No sooner … than", "… bilanoq", "No sooner had he left than she called."],
        ["Only when / Only after / Only then", "faqat …dagina", "Only then did I realise my mistake."],
        ["Not until", "…gunga qadar emas", "Not until I failed did I start working hard."],
        ["Under no circumstances / On no account", "hech qanday holatda", "Under no circumstances should you give up."]])),
    sec("more",
      p("With *Only when / Only after / Not until*, the inversion is in the **second** (main) clause: *Only after she had failed three times **did she** succeed.*",
        "*Only when / Only after / Not until* bilan inversiya **ikkinchi** (bosh) gapda boʻladi: *Only after she had failed three times did she succeed.*"),
      tip("With *be*, just swap: *Not only **is she** talented, but she is also hard-working.*", "*be* bilan shunchaki joyini almashtiring: *Not only is she talented, but she is also hard-working.*")),
    sec("exceptions",
      warn("No inversion if the negative word is not at the start: *I have **never** worked so hard* ✓ / *Never I have worked* ✗.", "Inkor soʻz boshida boʻlmasa, inversiya yoʻq: *I have never worked so hard* ✓ / *Never I have worked* ✗."),
      p("Don't forget *did / does* in simple tenses: *Rarely **does** he **smile**,* not *Rarely smiles he*.", "Oddiy zamonlarda *did / does* ni unutmang: *Rarely does he smile*, *Rarely smiles he* emas.")),
    sec("use",
      table(["Telling an achievement story", "Yutuq haqida hikoya"], ["Stage", "Sentence"], [
        ["the setback", "Never had I felt so disappointed as when I failed my first exam."],
        ["the effort", "Not only did I study every evening, but I also found a tutor."],
        ["the turning point", "Only when I stopped comparing myself with others did I start to improve."],
        ["the result", "Little did I know that a year later I would win a scholarship."]])),
    sec("signals",
      words(["determination", "qatʼiyat"], ["perseverance", "sabot, matonat"], ["setback", "toʻsiq, muvaffaqiyatsizlik"], ["Never have I…", "Hech qachon … emasman"], ["Not only … but also", "nafaqat … balki"], ["Little did I know", "Bilmagan ekanman"])),
    sec("uzbek",
      diff(["Uzbek can move words around freely for emphasis: *Hech qachon bunday ishlamaganman.*", "English word order is fixed, so emphasis needs a special pattern: negative word first + question order.", "Uzbek *…ishi bilanoq* = *No sooner had … than*; *nafaqat … balki* = *Not only … but also*."],
        ["Oʻzbek tilida taʼkid uchun soʻzlarni erkin surish mumkin: *Hech qachon bunday ishlamaganman.*", "Ingliz tilida soʻz tartibi qatʼiy, shuning uchun taʼkidga maxsus qolip kerak: avval inkor soʻz + savol tartibi.", "*…ishi bilanoq* = *No sooner had … than*; *nafaqat … balki* = *Not only … but also*."])),
    sec("mistakes",
      mistake("Never I have seen such a view.", "Never **have I** seen such a view.", INV),
      mistake("Not only she won the race, but she also broke the record.", "Not only **did she win** the race, but she also broke the record.", DID),
      mistake("No sooner had we arrived when it started to rain.", "No sooner had we arrived **than** it started to rain.", PAIRS)),
    sec("summary",
      rule("Negative / limiting word at the start + auxiliary + subject + verb. Add do / does / did in simple tenses. Pairs: Hardly … when, No sooner … than, Not only … but also. Only when / Not until → inversion in the main clause.",
        "Boshida inkor / cheklovchi soʻz + yordamchi feʼl + ega + feʼl. Oddiy zamonlarda do / does / did qoʻshing. Juftliklar: Hardly … when, No sooner … than, Not only … but also. Only when / Not until → bosh gapda inversiya.")),
  ],
  exercises: [
    exercise("c1in-e1", 1, ["Complete the inversion", "Inversiyani toʻldiring"], ["Write the missing words.", "Tushib qolgan soʻzlarni yozing."], [
      t("c1in-e1-q1", "Never ___ I worked so hard in my life. (have)", ["have"], INV, ["*Never **have** I worked…*", "*Never have I worked…*"], "Hayotimda hech qachon bunchalik qattiq ishlamaganman."),
      t("c1in-e1-q2", "Not only ___ she win the race, but she also broke the record.", ["did"], DID, ["Past simple → **did**.", "Past simple → **did**."], "U nafaqat poygada gʻolib boʻldi, balki rekordni ham yangiladi."),
      t("c1in-e1-q3", "Rarely ___ he complain, even when things go wrong.", ["does"], DID, ["Present simple, *he* → **does**.", "Present simple, *he* → **does**."], "Ishlar yomon ketganda ham u kamdan-kam shikoyat qiladi."),
      t("c1in-e1-q4", "Hardly had I sat down ___ the phone rang.", ["when"], PAIRS, ["*Hardly … **when***.", "*Hardly … when*."], "Endigina oʻtirgan edim, telefon jiringladi."),
      t("c1in-e1-q5", "No sooner had we arrived ___ it started to rain.", ["than"], PAIRS, ["*No sooner … **than***.", "*No sooner … than*."], "Yetib kelishimiz bilan yomgʻir yogʻa boshladi."),
      t("c1in-e1-q6", "Little ___ we know that our lives were about to change.", ["did"], DID, ["*Little **did** we know…*", "*Little did we know…*"], "Hayotimiz oʻzgarishi arafasida ekanini bilmagan edik."),
      t("c1in-e1-q7", "Only when I left home ___ I understand my parents.", ["did"], ONLY, ["Inversion in the main clause → **did** I understand.", "Bosh gapda inversiya → **did** I understand."], "Uydan ketganimdagina ota-onamni tushundim."),
      t("c1in-e1-q8", "Under no circumstances ___ you give up now. (should)", ["should"], INV, ["*Under no circumstances **should** you…*", "*Under no circumstances should you…*"], "Hech qanday holatda hozir taslim boʻlmasligingiz kerak."),
    ]),
    exercise("c1in-e2", 2, ["Choose the right form", "Toʻgʻri shaklni tanlang"], ["Pick the best answer.", "Eng toʻgʻri javobni tanlang."], [
      c("c1in-e2-q1", "Seldom ___ such a talented young player.", ["have we seen", "we have seen", "we saw"], INV, ["**have we seen**.", "**have we seen**."], "Bunday isteʼdodli yosh oʻyinchini kamdan-kam koʻrganmiz."),
      c("c1in-e2-q2", "Not until she failed ___ to take her studies seriously.", ["did she start", "she started", "she did start"], ONLY, ["Main clause inverted → **did she start**.", "Bosh gap invertlangan → **did she start**."], "Imtihondan yiqilgandan keyingina u oʻqishiga jiddiy qaray boshladi."),
      c("c1in-e2-q3", "Not only ___ fast, but it is also very cheap.", ["is it", "it is", "does it"], INV, ["With *be*: **is it**.", "*be* bilan: **is it**."], "U nafaqat tez, balki juda arzon ham."),
      c("c1in-e2-q4", "Scarcely had the match begun ___ it started to snow.", ["when", "than", "that"], PAIRS, ["*Scarcely … **when***.", "*Scarcely … when*."], "Oʻyin endigina boshlangan edi, qor yogʻa boshladi."),
      c("c1in-e2-q5", "Only after years of practice ___ win a medal.", ["did he", "he did", "he"], ONLY, ["**did he** win.", "**did he** win."], "Yillar davom etgan mashqlardan keyingina u medal yutdi."),
      c("c1in-e2-q6", "I have ___ felt so proud of my team.", ["never", "never have", "have never"], NOINV, ["Not at the start → normal order: *I have **never** felt*.", "Boshida emas → oddiy tartib: *I have never felt*."], "Jamoam bilan hech qachon bunchalik faxrlanmaganman."),
      c("c1in-e2-q7", "No sooner ___ the door than the dog ran out.", ["had I opened", "I had opened", "did I open"], PAIRS, ["*No sooner **had I opened** … than*.", "*No sooner had I opened … than*."], "Eshikni ochishim bilan it yugurib chiqib ketdi."),
      c("c1in-e2-q8", "On no account ___ this door be left open.", ["must", "it must", "must it"], INV, ["*On no account **must** this door be…*", "*On no account must this door be…*"], "Bu eshik hech qachon ochiq qoldirilmasligi kerak."),
    ]),
    exercise("c1in-e3", 3, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("c1in-e3-q1", "No sooner had she left when he arrived.", 5, ["than"], PAIRS, ["*No sooner … than*.", "*No sooner … than*."], "U ketishi bilan u keldi."),
      m("c1in-e3-q2", "Hardly had I closed my eyes than the alarm went off.", 6, ["when"], PAIRS, ["*Hardly … when*.", "*Hardly … when*."], "Koʻzimni endigina yumgan edim, budilnik jiringladi."),
      m("c1in-e3-q3", "Rarely do she take a day off.", 1, ["does"], DID, ["*she* → *does*.", "*she* → *does*."], "U kamdan-kam dam oladi."),
      m("c1in-e3-q4", "Not only did he lost his job, but he also lost his home.", 4, ["lose"], DID, ["*did* + *lose*.", "*did* + *lose*."], "U nafaqat ishini, balki uyini ham yoʻqotdi."),
      rw("c1in-e3-q5", "Only when I read the letter I did understand.", false, ONLY, ["*Only when I read the letter did I understand.*", "*Only when I read the letter did I understand.*"], "Xatni oʻqiganimdagina tushundim."),
      m("c1in-e3-q6", "Little did we knew how hard it would be.", 3, ["know"], DID, ["*did* + *know*.", "*did* + *know*."], "Bu qanchalik qiyin boʻlishini bilmagan edik."),
      rw("c1in-e3-q7", "Never have I been so happy.", true, INV, ["Right!", "Toʻgʻri!"], "Hech qachon bunchalik baxtli boʻlmaganman."),
      rw("c1in-e3-q8", "Seldom we go to the cinema these days.", false, DID, ["*Seldom do we go to the cinema these days.*", "*Seldom do we go to the cinema these days.*"], "Bugungi kunda kinoga kamdan-kam boramiz."),
    ]),
    exercise("c1in-e4", 4, ["Rewrite with inversion", "Inversiya bilan qayta yozing"], ["Start with the words given.", "Berilgan soʻzlardan boshlang."], [
      f("c1in-e4-q1", "I have never seen such a beautiful sunset. (Never …)", ["Never have I seen such a beautiful sunset."], INV, ["*Never have I seen such a beautiful sunset.*", "*Never have I seen such a beautiful sunset.*"], "Hech qachon bunday chiroyli quyosh botishini koʻrmaganman."),
      f("c1in-e4-q2", "She didn't only pass the exam; she also got the top mark. (Not only …)", ["Not only did she pass the exam, but she also got the top mark.", "Not only did she pass the exam but she also got the top mark.", "Not only did she pass the exam, she also got the top mark."], DID, ["*Not only did she pass the exam, but she also got the top mark.*", "*Not only did she pass the exam, but she also got the top mark.*"], "U nafaqat imtihondan oʻtdi, balki eng yuqori bahoni ham oldi."),
      f("c1in-e4-q3", "As soon as we arrived, it started to rain. (No sooner …)", ["No sooner had we arrived than it started to rain.", "No sooner had we arrived than it started raining.", "No sooner had we arrived than it began to rain."], PAIRS, ["*No sooner had we arrived than it started to rain.*", "*No sooner had we arrived than it started to rain.*"], "Yetib kelishimiz bilan yomgʻir yogʻa boshladi."),
      f("c1in-e4-q4", "I didn't realise how lucky I was until I moved abroad. (Not until …)", ["Not until I moved abroad did I realise how lucky I was.", "Not until I moved abroad did I realize how lucky I was."], ONLY, ["*Not until I moved abroad did I realise how lucky I was.*", "*Not until I moved abroad did I realise how lucky I was.*"], "Chet elga koʻchgunimcha qanchalik omadli ekanimni tushunmagan ekanman."),
      o("c1in-e4-q5", ["Rarely", "such", "do we see", "determination", "in someone so young"], ["Rarely do we see such determination in someone so young."], INV, ["*Rarely do we see such determination in someone so young.*", "*Rarely do we see such determination in someone so young.*"], "Bunchalik yosh odamda bunday qatʼiyatni kamdan-kam koʻramiz."),
      o("c1in-e4-q6", ["Little", "she know", "that she would", "did", "become famous"], ["Little did she know that she would become famous."], DID, ["*Little did she know that she would become famous.*", "*Little did she know that she would become famous.*"], "U mashhur boʻlishini bilmagan edi."),
    ]),
    exercise("c1in-e5", 5, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English using inversion.", "Gapni inversiya bilan inglizcha yozing."], [
      tl("c1in-e5-q1", "Hech qachon bunchalik qattiq ishlamaganman.", ["Never have I worked so hard.", "Never have I worked this hard.", "Never before have I worked so hard."], INV, ["*Never have I worked so hard.*", "*Never have I worked so hard.*"], "Never have I worked so hard."),
      tl("c1in-e5-q2", "U nafaqat gʻolib boʻldi, balki rekordni ham yangiladi.", ["Not only did she win, but she also broke the record.", "Not only did he win, but he also broke the record.", "Not only did she win but she also broke the record.", "Not only did he win but he also broke the record.", "Not only did she win, she also broke the record.", "Not only did he win, he also broke the record."], DID, ["*Not only did she win, but she also broke the record.*", "*Not only did she win, but she also broke the record.*"], "Not only did she win, but she also broke the record."),
      tl("c1in-e5-q3", "Kelajak bizga nima tayyorlab qoʻyganini bilmagan edik.", ["Little did we know what the future held for us.", "Little did we know what the future had for us.", "Little did we know what the future held.", "Little did we know what the future would bring."], DID, ["*Little did we know what the future held for us.*", "*Little did we know what the future held for us.*"], "Little did we know what the future held for us."),
      tl("c1in-e5-q4", "Uyga kelishim bilan telefon jiringladi.", ["No sooner had I got home than the phone rang.", "No sooner had I come home than the phone rang.", "No sooner had I arrived home than the phone rang.", "No sooner had I gotten home than the phone rang.", "Hardly had I got home when the phone rang.", "Hardly had I come home when the phone rang."], PAIRS, ["*No sooner had I got home than the phone rang.*", "*No sooner had I got home than the phone rang.*"], "No sooner had I got home than the phone rang."),
      tl("c1in-e5-q5", "Faqat oʻshanda xatoimni tushundim.", ["Only then did I realise my mistake.", "Only then did I realize my mistake.", "Only then did I understand my mistake."], ONLY, ["*Only then did I realise my mistake.*", "*Only then did I realise my mistake.*"], "Only then did I realise my mistake."),
      tl("c1in-e5-q6", "U kamdan-kam shikoyat qiladi.", ["Rarely does he complain.", "Rarely does she complain.", "Seldom does he complain.", "Seldom does she complain."], DID, ["*Rarely does he complain.*", "*Rarely does he complain.*"], "Rarely does he complain."),
      tl("c1in-e5-q7", "Hech qanday holatda taslim boʻlmang.", ["Under no circumstances should you give up.", "On no account should you give up.", "Under no circumstances must you give up."], INV, ["*Under no circumstances should you give up.*", "*Under no circumstances should you give up.*"], "Under no circumstances should you give up."),
      tl("c1in-e5-q8", "Imtihondan yiqilgandan keyingina u jiddiy oʻqiy boshladi.", ["Only after she failed the exam did she start studying seriously.", "Only after he failed the exam did he start studying seriously.", "Only after she had failed the exam did she start studying seriously.", "Only after he had failed the exam did he start studying seriously.", "Only after she failed the exam did she start to study seriously.", "Only after he failed the exam did he start to study seriously.", "Not until she failed the exam did she start studying seriously.", "Not until he failed the exam did he start studying seriously."], ONLY, ["*Only after she failed the exam did she start studying seriously.*", "*Only after she failed the exam did she start studying seriously.*"], "Only after she failed the exam did she start studying seriously."),
      tl("c1in-e5-q9", "Bu nafaqat arzon, balki juda tez ham.", ["Not only is it cheap, but it is also very fast.", "Not only is it cheap, but it's also very fast.", "Not only is it cheap but it is also very fast.", "Not only is it cheap, it is also very fast.", "Not only is it cheap, but it is also really fast."], INV, ["*Not only is it cheap, but it is also very fast.*", "*Not only is it cheap, but it is also very fast.*"], "Not only is it cheap, but it is also very fast."),
      tl("c1in-e5-q10", "Bunday isteʼdodni kamdan-kam koʻramiz.", ["Rarely do we see such talent.", "Seldom do we see such talent.", "Rarely do we see talent like this.", "Seldom do we see talent like this."], DID, ["*Rarely do we see such talent.*", "*Rarely do we see such talent.*"], "Rarely do we see such talent."),
    ]),
  ],
};
