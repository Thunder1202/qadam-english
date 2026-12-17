import type { Lesson } from "../../lib/types";

/* B1 · Lesson 16 · Second conditional (if + past, would + verb).
   Written to the standard of the owner-approved Past Simple sample (plan/samples/b1-05-past-simple.md). */

export const lesson: Lesson = {
  id: "second-conditional",
  n: 16,
  title: ["Second conditional", "Second conditional (agar … boʻlganda edi)"],
  summary: [
    "Talk about imaginary or unlikely situations: *If I **had** a million dollars, I**'d buy** a house. If I **were** you, I**'d say** sorry.*",
    "Xayoliy yoki ehtimoli kam vaziyatlar haqida gapirishni oʻrganasiz: *If I had a million dollars, I'd buy a house. If I were you, I'd say sorry.*",
  ],

  glossary: {
    imaginary: "xayoliy",
    unlikely: "ehtimoli kam",
    unreal: "haqiqiy boʻlmagan",
    advice: "maslahat",
    would: "…ar edi (shart natijasi)",
    could: "… olar edi",
    "If I were you": "Sening oʻrningda boʻlsam",
    wish: "istak",
    "signal word": "belgi soʻz",
  },

  sections: [
    /* ───────────── 1. What is it? ───────────── */
    {
      id: "what",
      title: ["What is it? (the big idea)", "Bu nima? (asosiy gʻoya)"],
      blocks: [
        {
          t: "note",
          tone: "tip",
          en: "**Before you start:** remember lesson 15. *If it rains tomorrow, we'll stay home* is a **real** possibility. This lesson is about situations that are **not real** or **not likely**.",
          uz: "**Boshlashdan oldin:** 15-darsni eslang. *If it rains tomorrow, we'll stay home* – bu **real** imkoniyat. Bu dars esa **haqiqiy boʻlmagan** yoki **ehtimoli kam** vaziyatlar haqida.",
        },
        {
          t: "words",
          items: [
            ["imaginary", "xayoliy"],
            ["unlikely", "ehtimoli kam"],
            ["unreal", "haqiqiy boʻlmagan"],
          ],
        },
        {
          t: "p",
          en: "The **second conditional** is for dreams and imagination: *What would you do if…?* It's like the Uzbek *…sa edi, …ar edim* or *…ganda edi*: *Pulim **boʻlsa edi**, mashina **olar edim***.",
          uz: "**Second conditional** orzular va tasavvur uchun: *What would you do if…?* Bu oʻzbekchadagi *…sa edi, …ar edim* yoki *…ganda edi* ga oʻxshaydi: *Pulim boʻlsa edi, mashina olar edim*.",
        },
        {
          t: "example",
          en: "If I **had** wings, I **would fly** to the moon.",
          uz: "Qanotlarim boʻlganda edi, oyga uchib ketardim.",
          why: [
            "Impossible → second conditional. Past form, but **not** about the past!",
            "Imkonsiz → second conditional. Oʻtgan zamon shakli, lekin oʻtmish haqida **emas**!",
          ],
        },
        {
          t: "example",
          en: "If I **won** the lottery, I**'d travel** around the world.",
          uz: "Lotereyada yutsam edi, butun dunyo boʻylab sayohat qilardim.",
          why: [
            "Possible but very unlikely → second conditional.",
            "Mumkin, lekin ehtimoli juda kam → second conditional.",
          ],
        },
      ],
    },

    /* ───────────── 2. How it's built ───────────── */
    {
      id: "built",
      title: ["How it's built", "Qanday tuziladi"],
      blocks: [
        {
          t: "formula",
          title: ["The formula", "Formula"],
          rows: [
            { form: "+", formula: "**If** + Past Simple, **would** + verb", example: "If I **knew** the answer, I **would tell** you.", uz: "If + Past Simple, would + feʼl" },
            { form: "-", formula: "**If** + didn't + verb, **wouldn't** + verb", example: "If I **didn't have** homework, I **wouldn't stay** home.", uz: "If + didn't + feʼl, wouldn't + feʼl" },
            { form: "?", formula: "What **would** you **do** if + Past Simple?", example: "What **would** you **do** if you **saw** a ghost?", uz: "What would you do if + Past Simple?" },
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**The past form is not about the past.** *If I had a car* means *now or in the future, but I don't have one*. The past form shows **distance from reality**.",
          uz: "**Oʻtgan zamon shakli oʻtmish haqida emas.** *If I had a car* – *hozir yoki kelajakda, lekin menda mashina yoʻq* degani. Oʻtgan zamon shakli **haqiqatdan uzoqlikni** koʻrsatadi.",
        },
        {
          t: "p",
          en: "**Short forms:** *I would* = *I'd*, *she would* = *she'd*, *would not* = *wouldn't*. Careful: *I'd* can also be *I had*. The verb after it shows which one: *I'd **go*** (would) / *I'd **gone*** (had).",
          uz: "**Qisqa shakllar:** *I would* = *I'd*, *she would* = *she'd*, *would not* = *wouldn't*. Ehtiyot boʻling: *I'd* *I had* ham boʻlishi mumkin. Undan keyingi feʼl qaysi ekanini koʻrsatadi: *I'd go* (would) / *I'd gone* (had).",
        },
        {
          t: "p",
          en: "**No would after if**, just like no *will* in lesson 15: ~~If I would have money~~ → *If I **had** money*.",
          uz: "15-darsdagi *will* kabi, **if dan keyin would yoʻq**: ~~If I would have money~~ → *If I had money*.",
        },
      ],
    },

    /* ───────────── 3. were, could, might ───────────── */
    {
      id: "forms",
      title: ["were for all people; could and might", "Hamma shaxslar uchun were; could va might"],
      blocks: [
        {
          t: "p",
          en: "**be** in the *if* part: we usually use **were** for every person: *If I **were** rich… If she **were** here…* (*was* is also used in everyday speech, but **were** is correct in exams).",
          uz: "*if* qismida **be**: odatda har bir shaxs uchun **were** ishlatiladi: *If I were rich… If she were here…* (kundalik nutqda *was* ham ishlatiladi, lekin imtihonda **were** toʻgʻri).",
        },
        {
          t: "table",
          head: ["", "Example", "Uzbek"],
          rows: [
            ["**If I were you**, I'd…", "**If I were you**, I'd apologise.", "Sening oʻrningda boʻlsam, kechirim soʻrardim."],
            ["**could** = would be able to", "If I had a car, I **could** drive you.", "Mashinam boʻlganda, seni olib bora olardim."],
            ["**might** = would maybe", "If you asked him, he **might** help.", "Undan soʻrasang, balki yordam berardi."],
          ],
        },
        {
          t: "example",
          en: "**If I were you**, I**'d talk** to the teacher.",
          uz: "Sening oʻrningda boʻlsam, oʻqituvchi bilan gaplashardim.",
          why: [
            "**If I were you** = the most common way to give **advice**.",
            "**If I were you** = **maslahat** berishning eng keng tarqalgan usuli.",
          ],
        },
        {
          t: "example",
          en: "If I **spoke** Chinese, I **could** work in Beijing.",
          uz: "Xitoy tilida gapirganimda, Pekinda ishlay olardim.",
          why: [
            "**could** = would be able to.",
            "**could** = would be able to (… olardim).",
          ],
        },
      ],
    },

    /* ───────────── 4. First or second? ───────────── */
    {
      id: "more",
      title: ["First or second conditional?", "First mi yoki second conditional mi?"],
      blocks: [
        {
          t: "table",
          head: ["", "First", "Second"],
          rows: [
            ["How real?", "**real**, likely", "**imaginary** or very unlikely"],
            ["Form", "If + present, **will**", "If + past, **would**"],
            ["Example", "If I **pass**, I**'ll have** a party.", "If I **became** president, I**'d build** more schools."],
          ],
        },
        {
          t: "p",
          en: "**The same situation can be either, depending on how you see it.** *If I **see** Ali, I'll tell him.* (I'll probably see him.) / *If I **saw** a famous footballer, I'd ask for a photo.* (It's not likely.)",
          uz: "**Bir xil vaziyat qanday koʻrishingizga qarab ikkalasi ham boʻlishi mumkin.** *If I see Ali, I'll tell him.* (Ehtimol koʻraman.) / *If I saw a famous footballer, I'd ask for a photo.* (Ehtimoli kam.)",
        },
        {
          t: "example",
          en: "If you **lent** me your bike, I**'d be** very careful.",
          uz: "Velosipedingni menga berib tursang, juda ehtiyot boʻlardim.",
          why: [
            "A polite request: the past form sounds softer than *If you lend me…*",
            "Xushmuomala iltimos: oʻtgan zamon shakli *If you lend me…* dan yumshoqroq eshitiladi.",
          ],
        },
      ],
    },

    /* ───────────── 5. Exceptions ───────────── */
    {
      id: "exceptions",
      title: ["Tricky cases", "Qiyin holatlar"],
      blocks: [
        {
          t: "p",
          en: "**Irregular verbs:** the *if* part uses V2: *If I **knew**… If he **had**… If we **went**… If you **saw**…* (look at the Irregular verbs page).",
          uz: "**Notoʻgʻri feʼllar:** *if* qismida V2 ishlatiladi: *If I knew… If he had… If we went… If you saw…* (Notoʻgʻri feʼllar sahifasiga qarang).",
        },
        {
          t: "p",
          en: "**would + base verb, always:** *would **go***, not ~~would went~~, ~~would goes~~, ~~would to go~~.",
          uz: "**would + asosiy feʼl, har doim:** *would go*, ~~would went~~, ~~would goes~~, ~~would to go~~ emas.",
        },
        {
          t: "p",
          en: "**I wish + past** is close to the second conditional: *I wish I **had** a dog* (= I don't have one, and I'd like one). *I wish I **were** taller.* We look at this more in B2.",
          uz: "**I wish + oʻtgan zamon** second conditional ga yaqin: *I wish I had a dog* (= menda it yoʻq va boʻlishini xohlardim). *I wish I were taller.* Buni B2 da batafsilroq koʻramiz.",
        },
        {
          t: "note",
          tone: "warn",
          en: "**Real past ≠ second conditional.** *If I **had** time **yesterday**, I…* is wrong for a real past situation. For an unreal past (*Kecha vaqtim boʻlganda edi…*) English uses the third conditional, which comes at B2.",
          uz: "**Haqiqiy oʻtmish ≠ second conditional.** Haqiqiy oʻtmishdagi vaziyat uchun *If I had time yesterday, I…* notoʻgʻri. Haqiqiy boʻlmagan oʻtmish uchun (*Kecha vaqtim boʻlganda edi…*) ingliz tilida third conditional ishlatiladi, u B2 da keladi.",
        },
      ],
    },

    /* ───────────── 6. When we use it ───────────── */
    {
      id: "use",
      title: ["When we use it", "Qachon ishlatamiz"],
      blocks: [
        {
          t: "steps",
          title: ["Common uses", "Keng tarqalgan qoʻllanishlar"],
          en: [
            "**Dreams and imagination:** *If I could fly, I'd go to Japan.*",
            "**Things that are not true now:** *If I lived near school, I wouldn't be late.* (I live far away.)",
            "**Advice:** *If I were you, I'd go to bed early.*",
            "**Polite requests:** *Would you mind if I opened the window?*",
          ],
          uz: [
            "**Orzu va tasavvur:** *If I could fly, I'd go to Japan.*",
            "**Hozir rost boʻlmagan narsalar:** *If I lived near school, I wouldn't be late.* (Uzoqda yashayman.)",
            "**Maslahat:** *If I were you, I'd go to bed early.*",
            "**Xushmuomala iltimoslar:** *Would you mind if I opened the window?*",
          ],
        },
        {
          t: "example",
          en: "If I **lived** near school, I **wouldn't be** late every day.",
          uz: "Maktab yaqinida yashaganimda, har kuni kechikmasdim.",
          why: [
            "The truth: I live far away. The sentence imagines the opposite.",
            "Haqiqat: men uzoqda yashayman. Gap teskarisini tasavvur qiladi.",
          ],
        },
      ],
    },

    /* ───────────── 7. Signal words ───────────── */
    {
      id: "signals",
      title: ["Signal words", "Belgi soʻzlar"],
      blocks: [
        {
          t: "table",
          head: ["Signal", "Example"],
          rows: [
            ["**What would you do if…?**", "*What would you do if you found a wallet?*"],
            ["**If I were you…**", "*If I were you, I'd call her.*"],
            ["impossible things: *wings, invisible, a million dollars, president*", "*If I were invisible, I'd…*"],
            ["**…but I don't / I can't / I'm not**", "*I'd help you, but I can't.*"],
          ],
        },
      ],
    },

    /* ───────────── 8. English vs Uzbek ───────────── */
    {
      id: "uzbek",
      title: ["English vs Uzbek", "Ingliz tili va oʻzbek tili"],
      blocks: [
        {
          t: "table",
          head: ["Uzbek", "English", "Careful"],
          rows: [
            ["Pulim **boʻlsa edi**…", "If I **had** money…", "*…sa edi* = If + Past Simple."],
            ["…mashina **olar edim**.", "…I **would buy** a car.", "*…ar edim* = would + verb."],
            ["**Sening oʻrningda boʻlsam**…", "**If I were you**…", "Always **were**."],
            ["Kela **olardim**.", "I **could** come.", "*…a olardim* = could."],
          ],
        },
        {
          t: "p",
          en: "**The time trap.** In Uzbek, *…sa edi* sounds like the past, so students think the second conditional is about yesterday. It isn't: *If I **had** a car (now), I'd drive you (now / tomorrow).*",
          uz: "**Zamon tuzogʻi.** Oʻzbek tilida *…sa edi* oʻtmishdek eshitiladi, shuning uchun oʻquvchilar second conditional kecha haqida deb oʻylashadi. Unday emas: *If I had a car (hozir), I'd drive you (hozir / ertaga).*",
        },
      ],
    },

    /* ───────────── 9. Common mistakes ───────────── */
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Keng tarqalgan xatolar va ular nega xato"],
      blocks: [
        { t: "mistake", wrong: "If I would have money, I would buy a car.", right: "If I **had** money, I would buy a car.", why: ["No *would* in the *if* part.", "*if* qismida *would* yoʻq."] },
        { t: "mistake", wrong: "If I was you, I'd call her.", right: "If I **were** you, I'd call her.", why: ["*If I were you* is a fixed phrase.", "*If I were you* – qotib qolgan ibora."] },
        { t: "mistake", wrong: "If I had time, I will help you.", right: "If I had time, I **would** help you.", why: ["Past in the *if* part → *would*, not *will*.", "*if* qismida oʻtgan zamon → *will* emas, *would*."] },
        { t: "mistake", wrong: "If she knew, she would told me.", right: "If she knew, she would **tell** me.", why: ["*would* + base verb.", "*would* + asosiy feʼl."] },
        { t: "mistake", wrong: "If I have wings, I would fly.", right: "If I **had** wings, I would fly.", why: ["Imaginary → past form.", "Xayoliy → oʻtgan zamon shakli."] },
      ],
    },

    /* ───────────── 10. Summary ───────────── */
    {
      id: "summary",
      title: ["Summary: cheat sheet", "Xulosa: qisqa eslatma"],
      blocks: [
        {
          t: "table",
          head: ["", "If part", "Result part"],
          rows: [
            ["Zero (always true)", "Present", "Present"],
            ["First (real, likely)", "Present", "will + verb"],
            ["**Second (imaginary, unlikely)**", "**Past Simple / were**", "**would / could / might + verb**"],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "Second conditional = imaginary or very unlikely, now or in the future.",
            "If + Past Simple, would + base verb.",
            "No would in the if part.",
            "If I were you… for advice. were for every person.",
            "could = would be able to; might = would maybe.",
          ],
          uz: [
            "Second conditional = hozir yoki kelajakda xayoliy yoki ehtimoli juda kam.",
            "If + Past Simple, would + asosiy feʼl.",
            "if qismida would yoʻq.",
            "Maslahat uchun If I were you… Har bir shaxs uchun were.",
            "could = would be able to; might = balki … edi.",
          ],
        },
      ],
    },
  ],

  exercises: [
    {
      id: "sc-e1",
      title: ["The if part", "if qismi"],
      instr: ["Type the verb in the Past Simple (or were).", "Feʼlni Past Simple da (yoki were) yozing."],
      questions: [
        { id: "sc-e1-q1", kind: "type", prompt: "If I ___ (have) a million dollars, I'd buy a big house.", accepted: ["had"], hint: ["have → V2.", "have → V2."], why: ["**had**: imaginary.", "**had**: xayoliy."], tr: "Bir million dollarim boʻlganda edi, katta uy sotib olardim." },
        { id: "sc-e1-q2", kind: "type", prompt: "If I ___ (be) you, I'd say sorry.", accepted: ["were", "was"], hint: ["The advice phrase.", "Maslahat iborasi."], why: ["**If I were you**.", "**If I were you**."], tr: "Sening oʻrningda boʻlsam, kechirim soʻrardim." },
        { id: "sc-e1-q3", kind: "type", prompt: "If she ___ (know) his number, she would call him.", accepted: ["knew"], hint: ["know → irregular V2.", "know → notoʻgʻri feʼl V2."], why: ["**knew**.", "**knew**."], tr: "Uning raqamini bilganda edi, unga qoʻngʻiroq qilardi." },
        { id: "sc-e1-q4", kind: "type", prompt: "If we ___ (live) by the sea, we'd swim every day.", accepted: ["lived"], hint: ["Regular verb + -ed.", "Toʻgʻri feʼl + -ed."], why: ["**lived**: we don't live by the sea.", "**lived**: biz dengiz boʻyida yashamaymiz."], tr: "Dengiz boʻyida yashaganimizda, har kuni suzardik." },
        { id: "sc-e1-q5", kind: "type", prompt: "If I ___ (not have) so much homework, I'd come to the party.", accepted: ["didn't have", "did not have"], hint: ["Negative Past Simple.", "Inkor Past Simple."], why: ["**didn't have**.", "**didn't have**."], tr: "Uy vazifam bunchalik koʻp boʻlmaganda, bazmga kelardim." },
        { id: "sc-e1-q6", kind: "type", prompt: "If my brother ___ (be) older, he could drive.", accepted: ["were", "was"], hint: ["*be* in the *if* part.", "*if* qismida *be*."], why: ["**were** (or *was* in everyday English).", "**were** (kundalik nutqda *was*)."], tr: "Akam kattaroq boʻlganda, mashina hayday olardi." },
      ],
    },
    {
      id: "sc-e2",
      title: ["The result part", "Natija qismi"],
      instr: ["Type would / wouldn't + the verb.", "would / wouldn't + feʼl yozing."],
      questions: [
        { id: "sc-e2-q1", kind: "type", prompt: "If I had wings, I ___ (fly) to Paris.", accepted: ["would fly", "'d fly"], hint: ["would + base verb.", "would + asosiy feʼl."], why: ["**would fly**.", "**would fly**."], tr: "Qanotlarim boʻlganda, Parijga uchib borardim." },
        { id: "sc-e2-q2", kind: "type", prompt: "If he studied more, he ___ (get) better marks.", accepted: ["would get", "'d get"], hint: ["would + get.", "would + get."], why: ["**would get**.", "**would get**."], tr: "Koʻproq oʻqiganda, yaxshiroq baho olardi." },
        { id: "sc-e2-q3", kind: "type", prompt: "If it wasn't so cold, we ___ (not stay) inside.", accepted: ["wouldn't stay", "would not stay"], hint: ["Negative: wouldn't.", "Inkor: wouldn't."], why: ["**wouldn't stay**.", "**wouldn't stay**."], tr: "Havo bunchalik sovuq boʻlmaganda, ichkarida qolmasdik." },
        { id: "sc-e2-q4", kind: "type", prompt: "What ___ you do if you found a wallet in the street?", accepted: ["would"], hint: ["Question in the result part.", "Natija qismidagi savol."], why: ["What **would** you do…?", "What **would** you do…?"], tr: "Koʻchada hamyon topib olsang, nima qilarding?" },
        { id: "sc-e2-q5", kind: "type", prompt: "If I were invisible, I ___ (go) into the cinema for free.", accepted: ["would go", "'d go", "could go"], hint: ["would + base verb.", "would + asosiy feʼl."], why: ["**would go**.", "**would go**."], tr: "Koʻrinmas boʻlganimda, kinoteatrga bepul kirardim." },
        { id: "sc-e2-q6", kind: "type", prompt: "If you asked her nicely, she ___ (might / help) you.", accepted: ["might help"], hint: ["might + base verb.", "might + asosiy feʼl."], why: ["**might help** = would maybe help.", "**might help** = balki yordam berardi."], tr: "Undan chiroyli soʻrasang, balki yordam berardi." },
        { id: "sc-e2-q7", kind: "type", prompt: "If my phone worked, I ___ (send) you a photo.", accepted: ["would send", "'d send", "could send"], hint: ["would + base verb.", "would + asosiy feʼl."], why: ["**would send**: my phone doesn't work.", "**would send**: telefonim ishlamaydi."], tr: "Telefonim ishlaganda, senga rasm yuborardim." },
      ],
    },
    {
      id: "sc-e3",
      title: ["First or second?", "First mi yoki second mi?"],
      instr: ["Choose the best answer.", "Eng toʻgʻri javobni tanlang."],
      questions: [
        { id: "sc-e3-q1", kind: "choose", prompt: "If I ___ the president, I'd make school shorter.", options: ["were", "am", "will be"], accepted: ["were", "was"], hint: ["Very unlikely.", "Ehtimoli juda kam."], why: ["Imaginary → **were**.", "Xayoliy → **were**."], tr: "Prezident boʻlganimda, maktab vaqtini qisqartirardim." },
        { id: "sc-e3-q2", kind: "choose", prompt: "If it rains tomorrow, we ___ the match.", options: ["'ll cancel", "'d cancel", "cancelled"], accepted: ["'ll cancel", "will cancel"], hint: ["*rains* (present) → which conditional?", "*rains* (hozirgi) → qaysi shart gap?"], why: ["Real → first: **'ll cancel**.", "Real → first: **'ll cancel**."], tr: "Ertaga yomgʻir yogʻsa, oʻyinni bekor qilamiz." },
        { id: "sc-e3-q3", kind: "choose", prompt: "If I saw a lion in the street, I ___ very scared.", options: ["would be", "will be", "am"], accepted: ["would be"], hint: ["*saw* (past) → would.", "*saw* (oʻtgan) → would."], why: ["**would be**.", "**would be**."], tr: "Koʻchada sher koʻrsam, juda qoʻrqib ketardim." },
        { id: "sc-e3-q4", kind: "choose", prompt: "I'd help you if I ___ how.", options: ["knew", "know", "would know"], accepted: ["knew"], hint: ["*I'd* → second conditional.", "*I'd* → second conditional."], why: ["**knew**.", "**knew**."], tr: "Qanday qilishni bilganimda, senga yordam berardim." },
        { id: "sc-e3-q5", kind: "choose", prompt: "If you ___ hard, you'll pass the exam next week.", options: ["study", "studied", "would study"], accepted: ["study"], hint: ["*you'll* → first conditional.", "*you'll* → first conditional."], why: ["Real → **study**.", "Real → **study**."], tr: "Qattiq oʻqisang, kelasi hafta imtihondan oʻtasan." },
        { id: "sc-e3-q6", kind: "choose", prompt: "If I had a car, I ___ drive you home. (I would be able to.)", options: ["could", "can", "will"], accepted: ["could"], hint: ["would be able to = ?", "would be able to = ?"], why: ["**could**.", "**could**."], tr: "Mashinam boʻlganda, seni uyga olib borardim." },
      ],
    },
    {
      id: "sc-e4",
      title: ["Advice: If I were you", "Maslahat: If I were you"],
      instr: ["Choose the best advice.", "Eng yaxshi maslahatni tanlang."],
      questions: [
        { id: "sc-e4-q1", kind: "choose", prompt: "I have a terrible headache. – If I were you, I ___ some rest.", options: ["'d get", "'ll get", "got"], accepted: ["'d get", "would get"], hint: ["If I were you + would.", "If I were you + would."], why: ["**I'd get** some rest.", "**I'd get** some rest."], tr: "Boshim qattiq ogʻriyapti. – Sening oʻrningda boʻlsam, dam olardim." },
        { id: "sc-e4-q2", kind: "choose", prompt: "I broke my mum's vase. – If I ___ you, I'd tell her the truth.", options: ["were", "am", "would be"], accepted: ["were", "was"], hint: ["The fixed phrase.", "Qotib qolgan ibora."], why: ["**If I were you**.", "**If I were you**."], tr: "Onamning guldonini sindirib qoʻydim. – Sening oʻrningda boʻlsam, unga rostini aytardim." },
        { id: "sc-e4-q3", kind: "order", prompt: "were / I / you / if / I'd / harder / study", words: ["If", "I", "were", "you", "I'd", "study", "harder"], accepted: ["If I were you, I'd study harder."], hint: ["If I were you, + I'd…", "If I were you, + I'd…"], why: ["**If I were you, I'd study harder.**", "**If I were you, I'd study harder.**"], tr: "Sening oʻrningda boʻlsam, qattiqroq oʻqirdim." },
        { id: "sc-e4-q4", kind: "order", prompt: "do / would / what / you / you / if / won / the lottery", words: ["What", "would", "you", "do", "if", "you", "won", "the", "lottery"], accepted: ["What would you do if you won the lottery?"], hint: ["What would you do + if + past?", "What would you do + if + oʻtgan?"], why: ["**What would you do if you won the lottery?**", "**What would you do if you won the lottery?**"], tr: "Lotereyada yutsang, nima qilarding?" },
        { id: "sc-e4-q5", kind: "choose", prompt: "I always feel tired. – If I were you, I ___ to bed so late.", options: ["wouldn't go", "won't go", "don't go"], accepted: ["wouldn't go", "would not go"], hint: ["Negative advice: wouldn't.", "Inkor maslahat: wouldn't."], why: ["**I wouldn't go** to bed so late.", "**I wouldn't go** to bed so late."], tr: "Doim charchoq his qilaman. – Sening oʻrningda boʻlsam, bunchalik kech yotmasdim." },
      ],
    },
    {
      id: "sc-e5",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one. For 'right or wrong', choose.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing. 'Toʻgʻri yoki xato' savollarida tanlang."],
      questions: [
        { id: "sc-e5-q1", kind: "mistake", prompt: "If I have more time, I would learn Japanese.", badIndex: 2, accepted: ["had"], hint: ["*would* in the result → past in the *if* part.", "Natijada *would* → *if* qismida oʻtgan zamon."], why: ["*If I **had** more time…*", "*If I had more time…*"], tr: "Koʻproq vaqtim boʻlganda, yapon tilini oʻrganardim." },
        { id: "sc-e5-q2", kind: "mistake", prompt: "If she was rich, she will buy a castle.", badIndex: 5, accepted: ["would"], hint: ["Past in the *if* part → ?", "*if* qismida oʻtgan zamon → ?"], why: ["*she **would** buy*.", "*she would buy*."], tr: "U boy boʻlganda, qasr sotib olardi." },
        { id: "sc-e5-q3", kind: "mistake", prompt: "If we lived in London, we would went to museums.", badIndex: 7, accepted: ["go"], hint: ["*would* + base verb.", "*would* + asosiy feʼl."], why: ["*would **go***.", "*would go*."], tr: "Londonda yashaganimizda, muzeylarga borardik." },
        { id: "sc-e5-q4", kind: "mistake", prompt: "If I were you, I would calls him.", badIndex: 6, accepted: ["call"], hint: ["*would* + base verb, no -s.", "*would* + asosiy feʼl, -s yoʻq."], why: ["*I would **call** him.*", "*I would call him.*"], tr: "Sening oʻrningda boʻlsam, unga qoʻngʻiroq qilardim." },
        { id: "sc-e5-q5", kind: "mistake", prompt: "If he speak English, he could work abroad.", badIndex: 2, accepted: ["spoke"], hint: ["speak → V2.", "speak → V2."], why: ["*If he **spoke** English…*", "*If he spoke English…*"], tr: "U ingliz tilida gapirganda, chet elda ishlay olardi." },
        { id: "sc-e5-q6", kind: "rightwrong", prompt: "If I would know the answer, I would tell you.", accepted: ["wrong"], hint: ["*would* in both parts?", "Ikki qismda ham *would*?"], why: ["*If I **knew** the answer, I would tell you.*", "*If I knew the answer, I would tell you.*"], tr: "Javobni bilganimda, senga aytardim." },
        { id: "sc-e5-q7", kind: "rightwrong", prompt: "If I were taller, I could play basketball.", accepted: ["right"], hint: ["were + could.", "were + could."], why: ["Correct.", "Toʻgʻri."], tr: "Boʻyim balandroq boʻlganda, basketbol oʻynay olardim." },
      ],
    },
    {
      id: "sc-e6",
      title: ["Real or imaginary?", "Real mi yoki xayoliy mi?"],
      instr: ["Read the true situation and choose the right sentence.", "Haqiqiy vaziyatni oʻqing va toʻgʻri gapni tanlang."],
      questions: [
        { id: "sc-e6-q1", kind: "choose", prompt: "I don't have a dog, so I don't go for walks. → If I ___ a dog, I'd go for walks.", options: ["had", "have", "would have"], accepted: ["had"], hint: ["Imagine the opposite.", "Teskarisini tasavvur qiling."], why: ["**had**.", "**had**."], tr: "Itim boʻlganda, sayrga chiqardim." },
        { id: "sc-e6-q2", kind: "choose", prompt: "I can't swim, so I don't go to the pool. → If I could swim, I ___ to the pool.", options: ["would go", "go", "will go"], accepted: ["would go"], hint: ["could → would.", "could → would."], why: ["**would go**.", "**would go**."], tr: "Suza olganimda, basseynga borardim." },
        { id: "sc-e6-q3", kind: "type", prompt: "Ali is ill, so he isn't at school. → If Ali ___ (not be) ill, he would be at school.", accepted: ["weren't", "wasn't", "were not", "was not"], hint: ["Negative of *were*.", "*were* ning inkori."], why: ["**weren't / wasn't**.", "**weren't / wasn't**."], tr: "Ali kasal boʻlmaganda, maktabda boʻlardi." },
        { id: "sc-e6-q4", kind: "type", prompt: "I live far from school, so I'm often late. → If I lived near school, I ___ (not be) late.", accepted: ["wouldn't be", "would not be"], hint: ["wouldn't + be.", "wouldn't + be."], why: ["**wouldn't be**.", "**wouldn't be**."], tr: "Maktab yaqinida yashaganimda, kechikmasdim." },
        { id: "sc-e6-q5", kind: "choose", prompt: "I don't know Malika's address, so I can't visit her. → If I ___ her address, I would visit her.", options: ["knew", "know", "known"], accepted: ["knew"], hint: ["know → V2.", "know → V2."], why: ["**knew**.", "**knew**."], tr: "Malikaning manzilini bilganimda, uni koʻrgani borardim." },
      ],
    },
    {
      id: "sc-e7",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English.", "Gapni ingliz tilida yozing."],
      questions: [
        { id: "sc-e7-q1", kind: "translate", prompt: "Pulim boʻlganda edi, yangi telefon olardim.", accepted: ["If I had money, I would buy a new phone.", "If I had money, I'd buy a new phone.", "If I had the money, I'd buy a new phone.", "If I had the money, I would buy a new phone.", "I would buy a new phone if I had money.", "I'd buy a new phone if I had money."], hint: ["If + had, would + buy.", "If + had, would + buy."], why: ["**If I had** money, **I'd buy** a new phone.", "**If I had** money, **I'd buy** a new phone."], tr: "If I had money, I'd buy a new phone." },
        { id: "sc-e7-q2", kind: "translate", prompt: "Sening oʻrningda boʻlsam, uyga borardim.", accepted: ["If I were you, I would go home.", "If I were you, I'd go home.", "If I was you, I'd go home.", "I'd go home if I were you.", "I would go home if I were you."], hint: ["If I were you, I'd…", "If I were you, I'd…"], why: ["**If I were you, I'd go** home.", "**If I were you, I'd go** home."], tr: "If I were you, I'd go home." },
        { id: "sc-e7-q3", kind: "translate", prompt: "Qanotlaring boʻlsa, qayerga uchib borarding?", accepted: ["If you had wings, where would you fly?", "Where would you fly if you had wings?", "If you had wings, where would you fly to?", "Where would you fly to if you had wings?"], hint: ["Where would you + verb + if + past?", "Where would you + feʼl + if + oʻtgan?"], why: ["**Where would you fly if you had** wings?", "**Where would you fly if you had** wings?"], tr: "Where would you fly if you had wings?" },
        { id: "sc-e7-q4", kind: "translate", prompt: "Ingliz tilini yaxshi bilganimda, Londonda ishlay olardim.", accepted: ["If I knew English well, I could work in London.", "If I spoke English well, I could work in London.", "If I knew English well, I would be able to work in London.", "I could work in London if I knew English well.", "I could work in London if I spoke English well."], hint: ["If + knew / spoke, could + work.", "If + knew / spoke, could + work."], why: ["**If I knew** English well, **I could work** in London.", "**If I knew** English well, **I could work** in London."], tr: "If I knew English well, I could work in London." },
        { id: "sc-e7-q5", kind: "translate", prompt: "Agar men boy boʻlganimda, kambagʻallarga yordam berardim.", accepted: ["If I were rich, I would help poor people.", "If I were rich, I'd help poor people.", "If I was rich, I would help poor people.", "If I was rich, I'd help poor people.", "If I were rich, I would help the poor.", "If I were rich, I'd help the poor.", "I would help poor people if I were rich.", "I'd help poor people if I were rich."], hint: ["If I were + adjective, would + verb.", "If I were + sifat, would + feʼl."], why: ["**If I were rich, I'd help** poor people.", "**If I were rich, I'd help** poor people."], tr: "If I were rich, I'd help poor people." },
      ],
    },
  ],
};
