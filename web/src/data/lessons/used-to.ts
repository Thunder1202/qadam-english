import type { Lesson } from "../../lib/types";

/* B1 · Lesson 14 · used to (past habits and states), be / get used to.
   Written to the standard of the owner-approved Past Simple sample (plan/samples/b1-05-past-simple.md). */

export const lesson: Lesson = {
  id: "used-to",
  n: 14,
  title: ["used to", "used to (oldin … edi)"],
  summary: [
    "Talk about the past that is different now: *I **used to** live in a village. I **didn't use to** like vegetables. **Did** you **use to** play football?*",
    "Hozir boshqacha boʻlgan oʻtmish haqida gapirishni oʻrganasiz: *I used to live in a village. I didn't use to like vegetables. Did you use to play football?*",
  ],

  glossary: {
    habit: "odat",
    state: "holat",
    "not any more": "endi … emas",
    "any longer": "endi (inkorda)",
    childhood: "bolalik",
    "be used to": "… ga oʻrganib qolgan boʻlmoq",
    "get used to": "… ga oʻrganmoq (koʻnikmoq)",
    "signal word": "belgi soʻz",
  },

  sections: [
    /* ───────────── 1. What is it? ───────────── */
    {
      id: "what",
      title: ["What is it? (the big idea)", "Bu nima? (asosiy gʻoya)"],
      blocks: [
        {
          t: "words",
          items: [
            ["habit", "odat"],
            ["state", "holat"],
            ["childhood", "bolalik"],
            ["not any more", "endi … emas"],
          ],
        },
        {
          t: "p",
          en: "**used to + verb** talks about something that was true **again and again** or **for a long time** in the past, and **is not true now**. It's like the Uzbek *…ar edi / …ardim*: *Men qishloqda yashar edim* (but now I don't).",
          uz: "**used to + feʼl** oʻtmishda **qayta-qayta** yoki **uzoq vaqt** davomida rost boʻlgan, lekin **hozir rost boʻlmagan** narsa haqida gapiradi. Bu oʻzbekchadagi *…ar edi / …ardim* ga oʻxshaydi: *Men qishloqda yashar edim* (lekin hozir unday emas).",
        },
        {
          t: "example",
          en: "I **used to** live in Samarkand. Now I live in Tashkent.",
          uz: "Men oldin Samarqandda yashardim. Hozir Toshkentda yashayman.",
          why: [
            "A long situation in the past that is finished now.",
            "Oʻtmishdagi uzoq holat, hozir tugagan.",
          ],
        },
        {
          t: "example",
          en: "My grandpa **used to** walk five kilometres to school every day.",
          uz: "Bobom har kuni maktabga besh kilometr piyoda borar edi.",
          why: [
            "A repeated action (a habit) in the past.",
            "Oʻtmishda takrorlangan harakat (odat).",
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "**The feeling of used to:** *then* vs *now*. When you say *I used to…*, the listener understands: *…but not now*.",
          uz: "**used to ning hissi:** *oʻshanda* va *hozir*. *I used to…* desangiz, tinglovchi tushunadi: *…lekin hozir emas*.",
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
            { form: "+", formula: "subject + **used to** + verb (base form)", example: "She **used to** play the piano.", uz: "ega + used to + feʼl (asosiy shakl)" },
            { form: "-", formula: "subject + **didn't use to** + verb", example: "She **didn't use to** play the piano.", uz: "ega + didn't use to + feʼl" },
            { form: "?", formula: "**Did** + subject + **use to** + verb?", example: "**Did** she **use to** play the piano?", uz: "Did + ega + use to + feʼl?" },
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**used** with a **d** in positive sentences. **use** without **d** after *did / didn't*, just like any verb: *did go*, not ~~did went~~ → *did **use** to*, not ~~did used to~~.",
          uz: "Darak gapda **d** bilan **used**. *did / didn't* dan keyin **d** siz **use**, boshqa har qanday feʼl kabi: *did go*, ~~did went~~ emas → *did use to*, ~~did used to~~ emas.",
        },
        {
          t: "p",
          en: "**used to is the same for every person:** *I / you / he / she / we / they **used to***. There is no ~~uses to~~ and no present form: for present habits, use the Present Simple (*I usually…*).",
          uz: "**used to hamma shaxs uchun bir xil:** *I / you / he / she / we / they used to*. ~~uses to~~ yoʻq va hozirgi zamon shakli yoʻq: hozirgi odatlar uchun Present Simple ishlating (*I usually…*).",
        },
        {
          t: "p",
          en: "**Pronunciation:** *used to* sounds like **/juːstə/** (*yustə*). The *d* is silent.",
          uz: "**Talaffuz:** *used to* **/juːstə/** (*yustə*) kabi oʻqiladi. *d* eshitilmaydi.",
        },
      ],
    },

    /* ───────────── 3. Forms ───────────── */
    {
      id: "forms",
      title: ["Positive → Negative → Question", "Darak → Inkor → Soʻroq"],
      blocks: [
        {
          t: "table",
          head: ["", "Example", "Uzbek"],
          rows: [
            ["➕", "We **used to** have a dog.", "Bizning itimiz bor edi."],
            ["➖", "We **didn't use to** have a dog.", "Bizning itimiz yoʻq edi."],
            ["❓", "**Did** you **use to** have a dog?", "Sizning itingiz bormidi?"],
            ["Short answers", "Yes, I **did**. / No, I **didn't**.", "Ha. / Yoʻq."],
            ["Wh-question", "Where **did** you **use to** live?", "Oldin qayerda yashar edingiz?"],
          ],
        },
        {
          t: "example",
          en: "I **didn't use to** like vegetables, but now I love them.",
          uz: "Oldin sabzavotlarni yoqtirmas edim, lekin hozir ularni yaxshi koʻraman.",
          why: [
            "*didn't* + *use* (no d) + *to* + *like*.",
            "*didn't* + *use* (d siz) + *to* + *like*.",
          ],
        },
        {
          t: "p",
          en: "**Another negative:** *I **never used to** eat fish.* With *never*, keep **used** (there's no *did*).",
          uz: "**Yana bir inkor:** *I never used to eat fish.* *never* bilan **used** qoladi (*did* yoʻq).",
        },
      ],
    },

    /* ───────────── 4. used to vs Past Simple, would ───────────── */
    {
      id: "more",
      title: ["used to or Past Simple?", "used to mi yoki Past Simple mi?"],
      blocks: [
        {
          t: "table",
          head: ["", "used to", "Past Simple"],
          rows: [
            ["one action, one time", "✗", "✓ *I **went** to Bukhara last summer.*"],
            ["a habit or long state, not true now", "✓ *I **used to** go to Bukhara every summer.*", "✓ also OK: *I **went** to Bukhara every summer.*"],
            ["how many times / how long exactly", "✗ ~~I used to go there three times~~", "✓ *I **went** there three times.*"],
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**A number of times = Past Simple.** *I **visited** London twice.* **A repeated habit, now finished = used to.** *I **used to** visit my aunt every Sunday.*",
          uz: "**Necha marta ekani = Past Simple.** *I visited London twice.* **Takroriy odat, hozir tugagan = used to.** *I used to visit my aunt every Sunday.*",
        },
        {
          t: "p",
          en: "**would** for past habits (stories): *When I was small, my grandma **would** tell me stories every night.* **would** works only for **actions**, not states: ~~I would have long hair~~ → *I **used to** have long hair.* At B1, **used to** is always safe.",
          uz: "Oʻtmishdagi odatlar uchun **would** (hikoyalarda): *When I was small, my grandma would tell me stories every night.* **would** faqat **harakatlar** uchun, holatlar uchun emas: ~~I would have long hair~~ → *I used to have long hair.* B1 darajasida **used to** har doim xavfsiz.",
        },
        {
          t: "example",
          en: "There **used to** be a cinema here. Now it's a shop.",
          uz: "Bu yerda oldin kinoteatr bor edi. Hozir doʻkon.",
          why: [
            "**There used to be** = there was in the past, but not now.",
            "**There used to be** = oʻtmishda bor edi, hozir yoʻq.",
          ],
        },
      ],
    },

    /* ───────────── 5. Exceptions: be used to / get used to ───────────── */
    {
      id: "exceptions",
      title: ["The trap: be used to and get used to", "Tuzoq: be used to va get used to"],
      blocks: [
        {
          t: "words",
          items: [
            ["be used to", "… ga oʻrganib qolgan boʻlmoq"],
            ["get used to", "… ga oʻrganmoq (koʻnikmoq)"],
          ],
        },
        {
          t: "p",
          en: "These look the same but mean something different! **be used to + noun / -ing** = it's normal for me, not strange. **get used to + noun / -ing** = it's becoming normal for me.",
          uz: "Bular bir xil koʻrinadi, lekin maʼnosi boshqa! **be used to + ot / -ing** = bu men uchun odatiy, gʻalati emas. **get used to + ot / -ing** = bu men uchun odatiy boʻlib bormoqda.",
        },
        {
          t: "table",
          head: ["", "Meaning", "Example"],
          rows: [
            ["**used to** + verb", "past habit, not now", "I **used to get up** at 9. (Not now.)"],
            ["**be used to** + -ing", "it's normal for me now", "I'**m used to getting up** at 6. (It's easy for me.)"],
            ["**get used to** + -ing", "it's becoming normal", "I'**m getting used to getting up** at 6. (It's still hard.)"],
          ],
        },
        {
          t: "example",
          en: "Life in London was strange at first, but I **got used to** it.",
          uz: "Londondagi hayot avvaliga gʻalati edi, lekin men unga koʻnikdim.",
          why: [
            "**get used to** + noun (*it*): it became normal.",
            "**get used to** + ot (*it*): odatiy boʻlib qoldi.",
          ],
        },
        {
          t: "note",
          tone: "warn",
          en: "After **be / get used to**, use **-ing**, not the base verb: *I'm used to **driving***, not ~~I'm used to drive~~. Here *to* is a preposition (like *about*, *of*).",
          uz: "**be / get used to** dan keyin asosiy feʼl emas, **-ing** ishlating: *I'm used to driving*, ~~I'm used to drive~~ emas. Bu yerda *to* – predlog (*about*, *of* kabi).",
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
          title: ["Three uses", "Uchta qoʻllanish"],
          en: [
            "**Past habits:** *I used to play football after school.*",
            "**Past states** (be, have, live, like, know): *She used to have long hair.*",
            "**Comparing then and now:** *Phones used to be big. Now they're thin.*",
          ],
          uz: [
            "**Oʻtmishdagi odatlar:** *I used to play football after school.*",
            "**Oʻtmishdagi holatlar** (be, have, live, like, know): *She used to have long hair.*",
            "**Oʻshanda va hozirni solishtirish:** *Phones used to be big. Now they're thin.*",
          ],
        },
        {
          t: "example",
          en: "People **used to** write letters. Now they send messages.",
          uz: "Odamlar oldin xat yozar edi. Hozir xabar yuborishadi.",
          why: [
            "Then vs now: a big change in life.",
            "Oʻshanda va hozir: hayotdagi katta oʻzgarish.",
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
            ["**when I was a child / small / young**", "*When I was small, I used to be afraid of dogs.*"],
            ["**in the past, years ago**", "*Years ago, people used to travel by horse.*"],
            ["**…, but now / not any more / any longer**", "*I used to smoke, but I don't any more.*"],
            ["**every day / always / often** (in the past)", "*We used to visit Grandma every Friday.*"],
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "**now / these days** often come in the next sentence to show the contrast: *I used to hate maths. **Now** it's my favourite.*",
          uz: "Qarama-qarshilikni koʻrsatish uchun keyingi gapda koʻpincha **now / these days** keladi: *I used to hate maths. Now it's my favourite.*",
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
            ["qishloqda **yashar edim**", "I **used to** live in a village.", "*…ar edi* = used to + verb."],
            ["**oldin** futbol oʻynardim", "I **used to** play football.", "Don't translate *oldin* as ~~before~~ at the start: *Before I played…* sounds unfinished."],
            ["choy **ichmas edim**", "I **didn't use to** drink tea.", "*…mas edi* = didn't use to."],
            ["bunga **oʻrganib qolganman**", "I'**m used to** it.", "*oʻrganib qolgan* = be used to (not *used to* alone)."],
          ],
        },
        {
          t: "p",
          en: "**Careful with oʻrganmoq!** *Men ingliz tilini oʻrgandim* = *I **learned** English.* But *Men bunga oʻrgandim (koʻnikdim)* = *I **got used to** it.* Two different meanings, two different English verbs.",
          uz: "**oʻrganmoq bilan ehtiyot boʻling!** *Men ingliz tilini oʻrgandim* = *I learned English.* Lekin *Men bunga oʻrgandim (koʻnikdim)* = *I got used to it.* Ikki xil maʼno, ingliz tilida ikki xil feʼl.",
        },
      ],
    },

    /* ───────────── 9. Common mistakes ───────────── */
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Keng tarqalgan xatolar va ular nega xato"],
      blocks: [
        { t: "mistake", wrong: "Did you used to live here?", right: "Did you **use** to live here?", why: ["After *did*, no *d*.", "*did* dan keyin *d* yoʻq."] },
        { t: "mistake", wrong: "I use to play football when I was small.", right: "I **used** to play football when I was small.", why: ["Positive past → **used** (with d).", "Darak oʻtmish → **used** (d bilan)."] },
        { t: "mistake", wrong: "She uses to get up early.", right: "She **usually gets** up early.", why: ["Present habits: Present Simple, not *used to*.", "Hozirgi odatlar: *used to* emas, Present Simple."] },
        { t: "mistake", wrong: "I used to went to the park.", right: "I used to **go** to the park.", why: ["*used to* + base verb.", "*used to* + asosiy feʼl."] },
        { t: "mistake", wrong: "I'm used to wake up early.", right: "I'm used to **waking** up early.", why: ["*be used to* + -ing.", "*be used to* + -ing."] },
        { t: "mistake", wrong: "I used to visit Bukhara three times.", right: "I **visited** Bukhara three times.", why: ["An exact number of times → Past Simple.", "Aniq necha marta → Past Simple."] },
      ],
    },

    /* ───────────── 10. Summary ───────────── */
    {
      id: "summary",
      title: ["Summary: cheat sheet", "Xulosa: qisqa eslatma"],
      blocks: [
        {
          t: "table",
          head: ["", "Form", "Example"],
          rows: [
            ["➕", "used to + verb", "I used to swim."],
            ["➖", "didn't use to + verb", "I didn't use to swim."],
            ["❓", "Did … use to + verb?", "Did you use to swim?"],
            ["normal for me", "be used to + -ing", "I'm used to swimming."],
            ["becoming normal", "get used to + -ing", "I'm getting used to swimming."],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "used to = a past habit or state that is not true now.",
            "used to + base verb: used to go, used to be.",
            "After did / didn't: use to (no d).",
            "An exact number of times → Past Simple, not used to.",
            "be / get used to + -ing = normal for me / becoming normal.",
          ],
          uz: [
            "used to = hozir rost boʻlmagan oʻtmishdagi odat yoki holat.",
            "used to + asosiy feʼl: used to go, used to be.",
            "did / didn't dan keyin: use to (d siz).",
            "Aniq necha marta → used to emas, Past Simple.",
            "be / get used to + -ing = men uchun odatiy / odatiy boʻlib bormoqda.",
          ],
        },
      ],
    },
  ],

  exercises: [
    {
      id: "ut-e1",
      title: ["Make sentences with used to", "used to bilan gap tuzing"],
      instr: ["Type the missing words: used to + the verb.", "Tushib qolgan soʻzlarni yozing: used to + feʼl."],
      questions: [
        { id: "ut-e1-q1", kind: "type", prompt: "I ___ (live) in a small village. Now I live in Tashkent.", accepted: ["used to live"], hint: ["used to + base verb.", "used to + asosiy feʼl."], why: ["**used to live**: a past state, not true now.", "**used to live**: oʻtmishdagi holat, hozir unday emas."], tr: "Men oldin kichik qishloqda yashardim. Hozir Toshkentda yashayman." },
        { id: "ut-e1-q2", kind: "type", prompt: "My dad ___ (play) football every weekend when he was young.", accepted: ["used to play"], hint: ["A past habit.", "Oʻtmishdagi odat."], why: ["**used to play**: same form for *he*.", "**used to play**: *he* uchun ham bir xil."], tr: "Dadam yoshligida har dam olish kuni futbol oʻynardi." },
        { id: "ut-e1-q3", kind: "type", prompt: "There ___ (be) a big tree in our yard, but they cut it down.", accepted: ["used to be"], hint: ["There + used to + be.", "There + used to + be."], why: ["**There used to be** = there was, not now.", "**There used to be** = bor edi, hozir yoʻq."], tr: "Hovlimizda katta daraxt bor edi, lekin uni kesib tashlashdi." },
        { id: "ut-e1-q4", kind: "type", prompt: "My sister ___ (have) very long hair. Now it's short.", accepted: ["used to have"], hint: ["A past state.", "Oʻtmishdagi holat."], why: ["**used to have**.", "**used to have**."], tr: "Opamning sochi juda uzun edi. Hozir kalta." },
        { id: "ut-e1-q5", kind: "type", prompt: "We ___ (go) to the river every summer when we were kids.", accepted: ["used to go"], hint: ["A repeated past action.", "Oʻtmishda takrorlangan harakat."], why: ["**used to go**.", "**used to go**."], tr: "Bolaligimizda har yozda daryoga borardik." },
        { id: "ut-e1-q6", kind: "type", prompt: "People ___ (send) letters. Now they send messages.", accepted: ["used to send"], hint: ["Then vs now.", "Oʻshanda va hozir."], why: ["**used to send**.", "**used to send**."], tr: "Odamlar oldin xat yuborar edi. Hozir xabar yuborishadi." },
      ],
    },
    {
      id: "ut-e2",
      title: ["Negatives and questions", "Inkor va soʻroq"],
      instr: ["Type the missing words.", "Tushib qolgan soʻzlarni yozing."],
      questions: [
        { id: "ut-e2-q1", kind: "type", prompt: "I ___ (not like) vegetables, but now I eat them every day.", accepted: ["didn't use to like", "did not use to like", "never used to like"], hint: ["didn't + use (no d) + to.", "didn't + use (d siz) + to."], why: ["**didn't use to like**.", "**didn't use to like**."], tr: "Oldin sabzavotlarni yoqtirmas edim, lekin hozir har kuni yeyman." },
        { id: "ut-e2-q2", kind: "type", prompt: "___ you use to walk to school?", accepted: ["Did"], hint: ["Question helper for the past.", "Oʻtmish uchun soʻroq yordamchisi."], why: ["**Did** you use to…?", "**Did** you use to…?"], tr: "Maktabga piyoda borarmidingiz?" },
        { id: "ut-e2-q3", kind: "type", prompt: "Where did you ___ to live before you moved here?", accepted: ["use"], hint: ["After *did*: d or no d?", "*did* dan keyin: d bilanmi yoki d sizmi?"], why: ["After *did* → **use**.", "*did* dan keyin → **use**."], tr: "Bu yerga koʻchib kelishdan oldin qayerda yashar edingiz?" },
        { id: "ut-e2-q4", kind: "type", prompt: "She ___ (not be) shy. She was very confident.", accepted: ["didn't use to be", "did not use to be", "never used to be"], hint: ["didn't use to + be.", "didn't use to + be."], why: ["**didn't use to be**.", "**didn't use to be**."], tr: "U uyatchan emas edi. Juda oʻziga ishongan edi." },
        { id: "ut-e2-q5", kind: "order", prompt: "use / did / to / your / grandpa / work / farm / on / a", words: ["Did", "your", "grandpa", "use", "to", "work", "on", "a", "farm"], accepted: ["Did your grandpa use to work on a farm?"], hint: ["Did + subject + use to + verb?", "Did + ega + use to + feʼl?"], why: ["**Did your grandpa use to work on a farm?**", "**Did your grandpa use to work on a farm?**"], tr: "Bobongiz fermada ishlar edimi?" },
        { id: "ut-e2-q6", kind: "choose", prompt: "Did you use to play chess? – Yes, I ___.", options: ["did", "used", "use to"], accepted: ["did"], hint: ["Short answer with the helper.", "Yordamchi bilan qisqa javob."], why: ["Short answer: **Yes, I did.**", "Qisqa javob: **Yes, I did.**"], tr: "Shaxmat oʻynarmidingiz? – Ha." },
      ],
    },
    {
      id: "ut-e3",
      title: ["used to or Past Simple?", "used to mi yoki Past Simple mi?"],
      instr: ["Choose the best answer.", "Eng toʻgʻri javobni tanlang."],
      questions: [
        { id: "ut-e3-q1", kind: "choose", prompt: "I ___ to Bukhara last weekend.", options: ["went", "used to go"], accepted: ["went"], hint: ["One time, a specific weekend.", "Bir marta, aniq dam olish kuni."], why: ["One finished action → **went**.", "Bitta tugagan harakat → **went**."], tr: "Oʻtgan dam olish kuni Buxoroga bordim." },
        { id: "ut-e3-q2", kind: "choose", prompt: "When I was little, I ___ afraid of the dark.", options: ["used to be", "was used to be"], accepted: ["used to be", "was"], hint: ["A past state, not now.", "Oʻtmishdagi holat, hozir emas."], why: ["**used to be** afraid.", "**used to be** afraid."], tr: "Kichikligimda qorongʻidan qoʻrqardim." },
        { id: "ut-e3-q3", kind: "choose", prompt: "We ___ that film three times.", options: ["watched", "used to watch"], accepted: ["watched"], hint: ["An exact number of times.", "Aniq necha marta."], why: ["Number of times → Past Simple: **watched**.", "Necha marta → Past Simple: **watched**."], tr: "Biz u filmni uch marta koʻrdik." },
        { id: "ut-e3-q4", kind: "choose", prompt: "My mum ___ in a bank, but now she's a teacher.", options: ["used to work", "uses to work"], accepted: ["used to work", "worked"], hint: ["There is no *uses to*.", "*uses to* degan shakl yoʻq."], why: ["**used to work**.", "**used to work**."], tr: "Onam oldin bankda ishlardi, lekin hozir oʻqituvchi." },
        { id: "ut-e3-q5", kind: "choose", prompt: "I usually ___ my homework after dinner.", options: ["do", "use to do", "used to do"], accepted: ["do"], hint: ["*usually* now = present habit.", "*usually* hozir = hozirgi odat."], why: ["Present habit → Present Simple: **do**.", "Hozirgi odat → Present Simple: **do**."], tr: "Men odatda uy vazifamni kechki ovqatdan keyin qilaman." },
        { id: "ut-e3-q6", kind: "choose", prompt: "Last night I ___ a strange noise outside.", options: ["heard", "used to hear"], accepted: ["heard"], hint: ["One moment, last night.", "Bir lahza, kecha kechqurun."], why: ["One action → **heard**.", "Bitta harakat → **heard**."], tr: "Kecha kechqurun tashqarida gʻalati shovqin eshitdim." },
      ],
    },
    {
      id: "ut-e4",
      title: ["be used to / get used to", "be used to / get used to"],
      instr: ["Choose the right answer.", "Toʻgʻri javobni tanlang."],
      questions: [
        { id: "ut-e4-q1", kind: "choose", prompt: "I live near the airport, so I'm used to the ___.", options: ["noise", "hear the noise"], accepted: ["noise"], hint: ["be used to + noun / -ing.", "be used to + ot / -ing."], why: ["*be used to* + noun: **the noise**.", "*be used to* + ot: **the noise**."], tr: "Aeroport yonida yashayman, shuning uchun shovqinga oʻrganib qolganman." },
        { id: "ut-e4-q2", kind: "choose", prompt: "She's from Moscow, so she's used to ___ in cold weather.", options: ["living", "live"], accepted: ["living"], hint: ["After *be used to*: -ing.", "*be used to* dan keyin: -ing."], why: ["**be used to living**.", "**be used to living**."], tr: "U Moskvadan, shuning uchun sovuq havoda yashashga oʻrganib qolgan." },
        { id: "ut-e4-q3", kind: "choose", prompt: "The new school was hard at first, but I'm ___ used to it.", options: ["getting", "use"], accepted: ["getting"], hint: ["It's becoming normal.", "Odatiy boʻlib bormoqda."], why: ["**getting used to** = becoming normal.", "**getting used to** = odatiy boʻlib bormoqda."], tr: "Yangi maktab avvaliga qiyin edi, lekin unga koʻnikib bormoqdaman." },
        { id: "ut-e4-q4", kind: "rightwrong", prompt: "I'm used to get up at six.", accepted: ["wrong"], hint: ["What comes after *be used to*?", "*be used to* dan keyin nima keladi?"], why: ["*I'm used to **getting** up at six.*", "*I'm used to getting up at six.*"], tr: "Soat oltida turishga oʻrganib qolganman." },
        { id: "ut-e4-q5", kind: "rightwrong", prompt: "I used to get up at six, but now I get up at eight.", accepted: ["right"], hint: ["A past habit that changed.", "Oʻzgargan oʻtmish odati."], why: ["**used to + get**: correct.", "**used to + get**: toʻgʻri."], tr: "Oldin soat oltida turardim, lekin hozir sakkizda turaman." },
        { id: "ut-e4-q6", kind: "choose", prompt: "Don't worry about the new teacher. You'll soon get used to ___.", options: ["her", "like her"], accepted: ["her"], hint: ["get used to + noun / pronoun.", "get used to + ot / olmosh."], why: ["*get used to* **her**.", "*get used to* **her**."], tr: "Yangi oʻqituvchidan tashvishlanma. Tez orada unga koʻnikasan." },
      ],
    },
    {
      id: "ut-e5",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing."],
      questions: [
        { id: "ut-e5-q1", kind: "mistake", prompt: "Did you used to have a bike?", badIndex: 2, accepted: ["use"], hint: ["After *did*…", "*did* dan keyin…"], why: ["*Did you **use** to…?*", "*Did you use to…?*"], tr: "Velosipeding bormidi?" },
        { id: "ut-e5-q2", kind: "mistake", prompt: "My brother use to be very naughty.", badIndex: 2, accepted: ["used"], hint: ["Positive past sentence.", "Darak oʻtmish gap."], why: ["Positive → **used** to.", "Darak → **used** to."], tr: "Ukam juda shoʻx edi." },
        { id: "ut-e5-q3", kind: "mistake", prompt: "We used to went fishing with Dad.", badIndex: 3, accepted: ["go"], hint: ["used to + base verb.", "used to + asosiy feʼl."], why: ["*used to **go***.", "*used to go*."], tr: "Dadam bilan baliq oviga borardik." },
        { id: "ut-e5-q4", kind: "mistake", prompt: "She didn't used to like coffee.", badIndex: 2, accepted: ["use"], hint: ["After *didn't*…", "*didn't* dan keyin…"], why: ["*didn't **use** to*.", "*didn't use to*."], tr: "U qahvani yoqtirmas edi." },
        { id: "ut-e5-q5", kind: "mistake", prompt: "I'm getting used to speak English every day.", badIndex: 4, accepted: ["speaking"], hint: ["get used to + -ing.", "get used to + -ing."], why: ["*getting used to **speaking***.", "*getting used to speaking*."], tr: "Har kuni ingliz tilida gapirishga koʻnikib bormoqdaman." },
        { id: "ut-e5-q6", kind: "rightwrong", prompt: "There used to be a market here.", accepted: ["right"], hint: ["There + used to + be.", "There + used to + be."], why: ["Correct: **There used to be**.", "Toʻgʻri: **There used to be**."], tr: "Bu yerda oldin bozor bor edi." },
      ],
    },
    {
      id: "ut-e6",
      title: ["Then and now", "Oʻshanda va hozir"],
      instr: ["Read and choose the right answer.", "Oʻqing va toʻgʻri javobni tanlang."],
      questions: [
        { id: "ut-e6-q1", kind: "choose", prompt: "Aziz played computer games every day, but he stopped last year. → Aziz ___ computer games.", options: ["used to play", "plays", "is used to play"], accepted: ["used to play"], hint: ["A habit that stopped.", "Toʻxtagan odat."], why: ["Stopped habit → **used to play**.", "Toʻxtagan odat → **used to play**."], tr: "Aziz oldin kompyuter oʻyinlarini oʻynardi." },
        { id: "ut-e6-q2", kind: "choose", prompt: "Malika didn't wear glasses before. Now she does. → Malika ___ glasses.", options: ["didn't use to wear", "doesn't use to wear", "didn't used to wear"], accepted: ["didn't use to wear"], hint: ["Negative past + *use* without d.", "Inkor oʻtmish + d siz *use*."], why: ["**didn't use to wear**.", "**didn't use to wear**."], tr: "Malika oldin koʻzoynak taqmas edi." },
        { id: "ut-e6-q3", kind: "type", prompt: "Phones ___ (be) big and heavy. Now they're small and thin.", accepted: ["used to be"], hint: ["Then vs now.", "Oʻshanda va hozir."], why: ["**used to be**.", "**used to be**."], tr: "Telefonlar oldin katta va ogʻir edi. Hozir kichik va yupqa." },
        { id: "ut-e6-q4", kind: "type", prompt: "My grandma ___ (bake) bread in a tandoor every Friday.", accepted: ["used to bake"], hint: ["A past habit.", "Oʻtmishdagi odat."], why: ["**used to bake**.", "**used to bake**."], tr: "Buvim har juma tandirda non yopardi." },
        { id: "ut-e6-q5", kind: "type", prompt: "This street ___ (be) very quiet. Now there are cafes everywhere.", accepted: ["used to be"], hint: ["Then vs now.", "Oʻshanda va hozir."], why: ["**used to be**.", "**used to be**."], tr: "Bu koʻcha oldin juda tinch edi. Hozir hamma joyda kafe." },
        { id: "ut-e6-q6", kind: "choose", prompt: "When we were kids, Grandpa ___ us stories every night.", options: ["would tell", "would told", "was used to tell"], accepted: ["would tell", "used to tell"], hint: ["*would* + base verb for past habits in stories.", "Hikoyadagi oʻtmish odatlari uchun *would* + asosiy feʼl."], why: ["**would tell** = used to tell (an action).", "**would tell** = used to tell (harakat)."], tr: "Biz bolaligimizda bobom har kecha bizga ertak aytib berardi." },
      ],
    },
    {
      id: "ut-e7",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English. Use used to.", "Gapni ingliz tilida yozing. used to ishlating."],
      questions: [
        { id: "ut-e7-q1", kind: "translate", prompt: "Men oldin Namanganda yashardim.", accepted: ["I used to live in Namangan."], hint: ["*yashardim* = used to live.", "*yashardim* = used to live."], why: ["**I used to live** in Namangan.", "**I used to live** in Namangan."], tr: "I used to live in Namangan." },
        { id: "ut-e7-q2", kind: "translate", prompt: "Men oldin baliq yemas edim.", accepted: ["I didn't use to eat fish.", "I did not use to eat fish.", "I never used to eat fish."], hint: ["*…mas edim* = didn't use to.", "*…mas edim* = didn't use to."], why: ["**I didn't use to eat** fish.", "**I didn't use to eat** fish."], tr: "I didn't use to eat fish." },
        { id: "ut-e7-q3", kind: "translate", prompt: "Siz bolaligingizda futbol oʻynarmidingiz?", accepted: ["Did you use to play football when you were a child?", "Did you use to play football when you were small?", "Did you use to play football when you were young?", "Did you use to play football as a child?", "When you were a child, did you use to play football?"], hint: ["Did + you + use to + play…?", "Did + you + use to + play…?"], why: ["**Did you use to play** football when you were a child?", "**Did you use to play** football when you were a child?"], tr: "Did you use to play football when you were a child?" },
        { id: "ut-e7-q4", kind: "translate", prompt: "Men bu ob-havoga oʻrganib qolganman.", accepted: ["I'm used to this weather.", "I am used to this weather.", "I've got used to this weather.", "I have got used to this weather.", "I have gotten used to this weather."], hint: ["*oʻrganib qolgan* = be used to.", "*oʻrganib qolgan* = be used to."], why: ["**I'm used to** this weather.", "**I'm used to** this weather."], tr: "I'm used to this weather." },
        { id: "ut-e7-q5", kind: "translate", prompt: "Bu yerda oldin maktab bor edi.", accepted: ["There used to be a school here.", "There was a school here."], hint: ["There + used to + be.", "There + used to + be."], why: ["**There used to be** a school here.", "**There used to be** a school here."], tr: "There used to be a school here." },
      ],
    },
  ],
};
