import type { Lesson } from "../../../lib/types";

/* B2 · Lesson 8 · Verb + -ing or to + verb (including remember / stop / try / forget / regret). */

export const lesson: Lesson = {
  id: "b2-ing-or-to",
  n: 8,
  title: ["Verb + -ing or to + verb", "Feʼl + -ing yoki to + feʼl"],
  summary: [
    "Know which form follows a verb, and how the meaning can change: *I **enjoy reading**. I **want to read**. I **stopped to buy** water ≠ I **stopped buying** water.*",
    "Feʼldan keyin qaysi shakl kelishini va maʼno qanday oʻzgarishini bilib olasiz: *I enjoy reading. I want to read. I stopped to buy water ≠ I stopped buying water.*",
  ],

  glossary: {
    "gerund (-ing)": "-ing shakli (harakat nomi)",
    "infinitive (to + verb)": "infinitiv (to + feʼl)",
    "can't stand": "chiday olmaslik, yomon koʻrmoq",
    "avoid": "qochmoq, chetlab oʻtmoq",
    "mind": "qarshi boʻlmoq",
    "manage": "uddalamoq",
    "regret": "afsuslanmoq",
  },

  sections: [
    {
      id: "what",
      title: ["What is it? (the big idea)", "Bu nima? (asosiy gʻoya)"],
      blocks: [
        { t: "words", items: [["gerund (-ing)", "-ing shakli"], ["infinitive (to + verb)", "to + feʼl"]] },
        {
          t: "p",
          en: "When one verb follows another, the second verb is either **-ing** (*enjoy swimming*) or **to + verb** (*want to swim*). The first verb decides. A few verbs take both, and some of them **change meaning**.",
          uz: "Bir feʼldan keyin boshqa feʼl kelsa, ikkinchisi yo **-ing** (*enjoy swimming*), yo **to + feʼl** (*want to swim*) boʻladi. Buni birinchi feʼl hal qiladi. Baʼzi feʼllardan keyin ikkalasi ham keladi, ularning baʼzilarida esa **maʼno oʻzgaradi**.",
        },
        {
          t: "example",
          en: "I **enjoy cooking**, but I **want to learn** to make plov.",
          uz: "Ovqat pishirishni yoqtiraman, lekin plov qilishni oʻrganmoqchiman.",
          why: ["enjoy → **-ing**; want → **to + verb**.", "enjoy → **-ing**; want → **to + feʼl**."],
        },
      ],
    },
    {
      id: "built",
      title: ["How it's built: the lists", "Qanday tuziladi: roʻyxatlar"],
      blocks: [
        {
          t: "table",
          head: ["+ -ing", "+ to + verb"],
          rows: [
            ["enjoy, finish, mind, avoid, keep, miss", "want, decide, hope, plan, need, learn"],
            ["can't stand, can't help, suggest, consider", "agree, refuse, promise, offer, manage, afford"],
            ["practise, imagine, deny, admit, give up, look forward to", "expect, seem, pretend, choose, would like / love / prefer"],
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**After a preposition always -ing:** *interested **in** learning, good **at** drawing, tired **of** waiting, **before** leaving, **without** saying.*",
          uz: "**Predlogdan keyin har doim -ing:** *interested in learning, good at drawing, tired of waiting, before leaving, without saying.*",
        },
        {
          t: "note",
          tone: "warn",
          en: "**look forward to + -ing:** here *to* is a preposition! *I'm looking forward to **seeing** you* (not *to see*).",
          uz: "**look forward to + -ing:** bu yerda *to* – predlog! *I'm looking forward to seeing you* (*to see* emas).",
        },
      ],
    },
    {
      id: "forms",
      title: ["Both forms, same meaning", "Ikkala shakl, bir xil maʼno"],
      blocks: [
        {
          t: "p",
          en: "**like, love, hate, prefer, start, begin, continue** take both with little change: *It started **raining** / **to rain**.* *I love **swimming** / **to swim**.*",
          uz: "**like, love, hate, prefer, start, begin, continue** dan keyin ikkalasi ham keladi, maʼno deyarli oʻzgarmaydi: *It started raining / to rain. I love swimming / to swim.*",
        },
        {
          t: "note",
          tone: "tip",
          en: "But **would like / would love / would prefer** always take **to**: *I'd like **to go**.*",
          uz: "Lekin **would like / would love / would prefer** dan keyin har doim **to**: *I'd like to go.*",
        },
      ],
    },
    {
      id: "more",
      title: ["Both forms, different meaning", "Ikkala shakl, har xil maʼno"],
      blocks: [
        { t: "words", items: [["regret", "afsuslanmoq"], ["remember", "eslamoq; esdan chiqarmaslik"]] },
        {
          t: "table",
          head: ["Verb", "+ -ing (the action happened before)", "+ to (the action comes after)"],
          rows: [
            ["**remember**", "I **remember meeting** him. (I met him; I have the memory)", "**Remember to lock** the door. (don't forget; do it next)"],
            ["**forget**", "I'll never **forget seeing** the sea. (a memory)", "I **forgot to buy** milk. (I didn't buy it)"],
            ["**stop**", "He **stopped smoking**. (no more smoking)", "He **stopped to smoke**. (he stopped walking in order to smoke)"],
            ["**try**", "**Try drinking** tea with lemon. (an experiment)", "I **tried to open** it, but I couldn't. (an effort)"],
            ["**regret**", "I **regret saying** that. (I said it; I'm sorry)", "We **regret to inform** you… (formal bad news)"],
          ],
        },
      ],
    },
    {
      id: "exceptions",
      title: ["Tricky cases", "Qiyin holatlar"],
      blocks: [
        {
          t: "p",
          en: "**make and let take the verb without to:** *My mum **made me clean** my room. They **let us leave** early.* (But passive: *I was made **to clean** it.*)",
          uz: "**make va let dan keyin to siz feʼl:** *My mum made me clean my room. They let us leave early.* (Lekin majhul nisbatda: *I was made to clean it.*)",
        },
        {
          t: "p",
          en: "**Negative:** *not* goes before the -ing or the to: *I decided **not to go**. I regret **not studying**.*",
          uz: "**Inkor:** *not* -ing yoki to dan oldin keladi: *I decided not to go. I regret not studying.*",
        },
        {
          t: "p",
          en: "**need + -ing** can be passive in meaning: *The car **needs washing*** (= needs to be washed).",
          uz: "**need + -ing** majhul maʼnoda boʻlishi mumkin: *The car needs washing* (= yuvilishi kerak).",
        },
      ],
    },
    {
      id: "use",
      title: ["When we use it", "Qachon ishlatamiz"],
      blocks: [
        {
          t: "steps",
          title: ["How to choose", "Qanday tanlash kerak"],
          en: [
            "**Is the first verb on a list?** Learn the common ones by heart.",
            "**Is there a preposition before it?** → -ing.",
            "**remember / forget / stop / try / regret?** → ask: did the action happen before, or does it come after?",
          ],
          uz: [
            "**Birinchi feʼl roʻyxatdami?** Eng koʻp ishlatiladiganlarini yodlang.",
            "**Undan oldin predlog bormi?** → -ing.",
            "**remember / forget / stop / try / regret?** → soʻrang: harakat oldin boʻlganmi yoki keyin boʻladimi?",
          ],
        },
      ],
    },
    {
      id: "signals",
      title: ["Signal words", "Belgi soʻzlar"],
      blocks: [
        {
          t: "table",
          head: ["You see…", "Think…"],
          rows: [
            ["in, at, of, about, for, without, before, after + verb", "-ing"],
            ["look forward to, be used to, get used to", "to + **-ing**"],
            ["would like, would love, would prefer", "to + verb"],
            ["make sb / let sb", "verb (no to)"],
          ],
        },
      ],
    },
    {
      id: "uzbek",
      title: ["English vs Uzbek", "Ingliz tili va oʻzbek tili"],
      blocks: [
        {
          t: "table",
          head: ["Uzbek", "English", "Careful"],
          rows: [
            ["suzish**ni** yoqtiraman", "I **enjoy swimming**", "enjoy → -ing."],
            ["suz**moqchiman**", "I **want to swim**", "want → to."],
            ["eshikni qulflash**ni** unutma", "don't **forget to lock** the door", "Not *forget locking*."],
            ["uni uchratgan**im** esimda", "I **remember meeting** him", "A memory → -ing."],
          ],
        },
        {
          t: "p",
          en: "Uzbek *…ish(ni)* can be either form in English. Translate the idea, then check the first verb's pattern.",
          uz: "Oʻzbekchadagi *…ish(ni)* inglizchada ikkala shaklga ham toʻgʻri kelishi mumkin. Fikrni tarjima qiling, keyin birinchi feʼlning qolipini tekshiring.",
        },
      ],
    },
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Keng tarqalgan xatolar va ular nega xato"],
      blocks: [
        { t: "mistake", wrong: "I enjoy to play football.", right: "I enjoy **playing** football.", why: ["enjoy + -ing.", "enjoy + -ing."] },
        { t: "mistake", wrong: "She decided going to Tashkent.", right: "She decided **to go** to Tashkent.", why: ["decide + to.", "decide + to."] },
        { t: "mistake", wrong: "I'm looking forward to see you.", right: "I'm looking forward to **seeing** you.", why: ["*to* here is a preposition → -ing.", "Bu yerda *to* – predlog → -ing."] },
        { t: "mistake", wrong: "My dad made me to wash the car.", right: "My dad made me **wash** the car.", why: ["make sb + verb (no to).", "make sb + feʼl (to siz)."] },
      ],
    },
    {
      id: "summary",
      title: ["Summary: cheat sheet", "Xulosa: qisqa eslatma"],
      blocks: [
        {
          t: "table",
          head: ["Group", "Examples"],
          rows: [
            ["+ -ing", "enjoy, finish, mind, avoid, keep, can't stand, suggest"],
            ["+ to", "want, decide, hope, plan, agree, refuse, manage, afford"],
            ["both, same", "like, love, hate, start, begin, continue"],
            ["both, different", "remember, forget, stop, try, regret"],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "The first verb decides: -ing or to.",
            "Preposition + -ing, always.",
            "look forward to + -ing.",
            "remember / forget / stop / try: -ing = before, to = after.",
            "make / let + verb without to.",
          ],
          uz: [
            "Birinchi feʼl hal qiladi: -ing yoki to.",
            "Predlog + -ing, har doim.",
            "look forward to + -ing.",
            "remember / forget / stop / try: -ing = oldin, to = keyin.",
            "make / let + to siz feʼl.",
          ],
        },
      ],
    },
  ],

  exercises: [
    {
      id: "it-e1",
      title: ["-ing or to?", "-ing mi yoki to mi?"],
      instr: ["Choose the right form.", "Toʻgʻri shaklni tanlang."],
      questions: [
        { id: "it-e1-q1", kind: "choose", prompt: "I really enjoy ___ to music.", options: ["listening", "to listen"], accepted: ["listening"], hint: ["enjoy + ?", "enjoy + ?"], why: ["enjoy + **-ing**.", "enjoy + **-ing**."], tr: "Musiqa tinglashni juda yoqtiraman." },
        { id: "it-e1-q2", kind: "choose", prompt: "We hope ___ you again soon.", options: ["to see", "seeing"], accepted: ["to see"], hint: ["hope + ?", "hope + ?"], why: ["hope + **to**.", "hope + **to**."], tr: "Sizni tez orada yana koʻrishga umid qilamiz." },
        { id: "it-e1-q3", kind: "choose", prompt: "Have you finished ___ your essay?", options: ["writing", "to write"], accepted: ["writing"], hint: ["finish + ?", "finish + ?"], why: ["finish + **-ing**.", "finish + **-ing**."], tr: "Inshoingizni yozib tugatdingizmi?" },
        { id: "it-e1-q4", kind: "choose", prompt: "I can't afford ___ a new laptop.", options: ["to buy", "buying"], accepted: ["to buy"], hint: ["afford + ?", "afford + ?"], why: ["afford + **to**.", "afford + **to**."], tr: "Yangi noutbuk sotib olishga pulim yetmaydi." },
        { id: "it-e1-q5", kind: "choose", prompt: "Would you mind ___ the window?", options: ["opening", "to open"], accepted: ["opening"], hint: ["mind + ?", "mind + ?"], why: ["mind + **-ing**.", "mind + **-ing**."], tr: "Derazani ochib yuborsangiz maylimi?" },
        { id: "it-e1-q6", kind: "choose", prompt: "She managed ___ the exam in the end.", options: ["to pass", "passing"], accepted: ["to pass"], hint: ["manage + ?", "manage + ?"], why: ["manage + **to**.", "manage + **to**."], tr: "Oxir-oqibat u imtihondan oʻta oldi." },
        { id: "it-e1-q7", kind: "choose", prompt: "Try to avoid ___ too much sugar.", options: ["eating", "to eat"], accepted: ["eating"], hint: ["avoid + ?", "avoid + ?"], why: ["avoid + **-ing**.", "avoid + **-ing**."], tr: "Haddan tashqari koʻp shakar yeyishdan qoching." },
      ],
    },
    {
      id: "it-e2",
      title: ["Type the right form", "Toʻgʻri shaklni yozing"],
      instr: ["Type -ing or to + verb.", "-ing yoki to + feʼl yozing."],
      questions: [
        { id: "it-e2-q1", kind: "type", prompt: "I'm interested in ___ (learn) Korean.", accepted: ["learning"], hint: ["After a preposition.", "Predlogdan keyin."], why: ["in **learning**.", "in **learning**."], tr: "Koreys tilini oʻrganishga qiziqaman." },
        { id: "it-e2-q2", kind: "type", prompt: "They decided ___ (move) to Samarkand.", accepted: ["to move"], hint: ["decide + ?", "decide + ?"], why: ["decided **to move**.", "decided **to move**."], tr: "Ular Samarqandga koʻchishga qaror qilishdi." },
        { id: "it-e2-q3", kind: "type", prompt: "I'm looking forward to ___ (meet) your family.", accepted: ["meeting"], hint: ["look forward to + ?", "look forward to + ?"], why: ["to **meeting**.", "to **meeting**."], tr: "Oilangiz bilan tanishishni intiqlik bilan kutyapman." },
        { id: "it-e2-q4", kind: "type", prompt: "He left without ___ (say) goodbye.", accepted: ["saying"], hint: ["without + ?", "without + ?"], why: ["without **saying**.", "without **saying**."], tr: "U xayrlashmasdan ketib qoldi." },
        { id: "it-e2-q5", kind: "type", prompt: "I'd like ___ (order) a coffee, please.", accepted: ["to order"], hint: ["would like + ?", "would like + ?"], why: ["'d like **to order**.", "'d like **to order**."], tr: "Bitta qahva buyurtma qilmoqchiman, iltimos." },
        { id: "it-e2-q6", kind: "type", prompt: "She can't stand ___ (wait) in queues.", accepted: ["waiting"], hint: ["can't stand + ?", "can't stand + ?"], why: ["can't stand **waiting**.", "can't stand **waiting**."], tr: "U navbatda turishga chiday olmaydi." },
        { id: "it-e2-q7", kind: "type", prompt: "My parents let me ___ (stay) up late on Fridays.", accepted: ["stay"], hint: ["let sb + verb.", "let sb + feʼl."], why: ["let me **stay** (no to).", "let me **stay** (to siz)."], tr: "Ota-onam juma kunlari kech yotishimga ruxsat berishadi." },
      ],
    },
    {
      id: "it-e3",
      title: ["remember, forget, stop, try", "remember, forget, stop, try"],
      instr: ["Choose the form that matches the meaning.", "Maʼnoga mos shaklni tanlang."],
      questions: [
        { id: "it-e3-q1", kind: "choose", prompt: "Please remember ___ the lights before you leave.", options: ["to turn off", "turning off"], accepted: ["to turn off"], hint: ["Do it next.", "Keyin qiling."], why: ["Don't forget → **to turn off**.", "Unutmang → **to turn off**."], tr: "Ketishdan oldin chiroqlarni oʻchirishni unutmang." },
        { id: "it-e3-q2", kind: "choose", prompt: "I remember ___ to Bukhara when I was six.", options: ["going", "to go"], accepted: ["going"], hint: ["A memory.", "Xotira."], why: ["A memory → **going**.", "Xotira → **going**."], tr: "Olti yoshimda Buxoroga borganimni eslayman." },
        { id: "it-e3-q3", kind: "choose", prompt: "He stopped ___ junk food and lost 10 kilos.", options: ["eating", "to eat"], accepted: ["eating"], hint: ["No more junk food.", "Boshqa zararli ovqat yoʻq."], why: ["He gave it up → **eating**.", "U tashladi → **eating**."], tr: "U zararli ovqat yeyishni toʻxtatdi va 10 kilo ozdi." },
        { id: "it-e3-q4", kind: "choose", prompt: "We were tired, so we stopped ___ a rest.", options: ["to have", "having"], accepted: ["to have"], hint: ["Why did we stop?", "Nega toʻxtadik?"], why: ["In order to → **to have**.", "Maqsad → **to have**."], tr: "Charchagan edik, shuning uchun dam olish uchun toʻxtadik." },
        { id: "it-e3-q5", kind: "choose", prompt: "I tried ___ the box, but it was too heavy.", options: ["to lift", "lifting"], accepted: ["to lift"], hint: ["An effort that failed.", "Muvaffaqiyatsiz urinish."], why: ["Effort → **to lift**.", "Urinish → **to lift**."], tr: "Qutini koʻtarishga urindim, lekin u juda ogʻir edi." },
        { id: "it-e3-q6", kind: "choose", prompt: "Can't sleep? Try ___ a warm glass of milk.", options: ["drinking", "to drink"], accepted: ["drinking"], hint: ["An experiment: see if it helps.", "Tajriba: yordam beradimi?"], why: ["Experiment → **drinking**.", "Tajriba → **drinking**."], tr: "Uxlay olmayapsizmi? Bir stakan iliq sut ichib koʻring." },
        { id: "it-e3-q7", kind: "choose", prompt: "Oh no! I forgot ___ my homework.", options: ["to bring", "bringing"], accepted: ["to bring"], hint: ["You didn't bring it.", "Siz uni olib kelmadingiz."], why: ["**to bring**.", "**to bring**."], tr: "Voy! Uy vazifamni olib kelishni unutibman." },
      ],
    },
    {
      id: "it-e4",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing."],
      questions: [
        { id: "it-e4-q1", kind: "mistake", prompt: "I enjoy swim in the sea in summer.", badIndex: 2, accepted: ["swimming"], hint: ["enjoy + -ing.", "enjoy + -ing."], why: ["*enjoy **swimming***.", "*enjoy swimming*."], tr: "Yozda dengizda suzishni yoqtiraman." },
        { id: "it-e4-q2", kind: "mistake", prompt: "She is good at draw animals.", badIndex: 4, accepted: ["drawing"], hint: ["at + -ing.", "at + -ing."], why: ["*good at **drawing***.", "*good at drawing*."], tr: "U hayvonlarni chizishda mohir." },
        { id: "it-e4-q3", kind: "mistake", prompt: "We plan visiting our grandparents this weekend.", badIndex: 2, accepted: ["to visit"], hint: ["plan + to.", "plan + to."], why: ["*plan **to visit***.", "*plan to visit*."], tr: "Bu dam olish kunlari buvimiz va bobomiznikiga borishni rejalashtiryapmiz." },
        { id: "it-e4-q4", kind: "mistake", prompt: "The teacher made us rewriting the essay.", badIndex: 4, accepted: ["rewrite"], hint: ["make sb + verb.", "make sb + feʼl."], why: ["*made us **rewrite***.", "*made us rewrite*."], tr: "Oʻqituvchi bizga inshoni qayta yozdirdi." },
        { id: "it-e4-q5", kind: "mistake", prompt: "I'm looking forward to visit London next year.", badIndex: 4, accepted: ["visiting"], hint: ["look forward to + -ing.", "look forward to + -ing."], why: ["*to **visiting***.", "*to visiting*."], tr: "Kelasi yil Londonga borishni intiqlik bilan kutyapman." },
        { id: "it-e4-q6", kind: "mistake", prompt: "He refused answering my question.", badIndex: 2, accepted: ["to answer"], hint: ["refuse + to.", "refuse + to."], why: ["*refused **to answer***.", "*refused to answer*."], tr: "U savolimga javob berishdan bosh tortdi." },
      ],
    },
    {
      id: "it-e5",
      title: ["Right or wrong?", "Toʻgʻrimi yoki xato?"],
      instr: ["Is the sentence correct?", "Gap toʻgʻrimi?"],
      questions: [
        { id: "it-e5-q1", kind: "rightwrong", prompt: "It started to rain, so we went inside.", accepted: ["right"], hint: ["start + to / -ing?", "start + to / -ing?"], why: ["Correct (also *started raining*).", "Toʻgʻri (yana *started raining*)."], tr: "Yomgʻir yogʻa boshladi, shuning uchun ichkariga kirdik." },
        { id: "it-e5-q2", kind: "rightwrong", prompt: "I'd love going to the concert with you.", accepted: ["wrong"], hint: ["would love + ?", "would love + ?"], why: ["→ *I'd love **to go***.", "→ *I'd love to go*."], tr: "Siz bilan konsertga borishni juda xohlardim." },
        { id: "it-e5-q3", kind: "rightwrong", prompt: "I regret not studying harder at school.", accepted: ["right"], hint: ["regret + not + -ing?", "regret + not + -ing?"], why: ["Correct.", "Toʻgʻri."], tr: "Maktabda koʻproq oʻqimaganimdan afsusdaman." },
        { id: "it-e5-q4", kind: "rightwrong", prompt: "My phone needs charging.", accepted: ["right"], hint: ["need + -ing (passive meaning)?", "need + -ing (majhul maʼno)?"], why: ["Correct (= needs to be charged).", "Toʻgʻri (= quvvatlanishi kerak)."], tr: "Telefonimni quvvatlash kerak." },
        { id: "it-e5-q5", kind: "rightwrong", prompt: "He suggested to go to the park.", accepted: ["wrong"], hint: ["suggest + ?", "suggest + ?"], why: ["→ *suggested **going***.", "→ *suggested going*."], tr: "U bogʻga borishni taklif qildi." },
        { id: "it-e5-q6", kind: "rightwrong", prompt: "They kept talking during the film.", accepted: ["right"], hint: ["keep + -ing?", "keep + -ing?"], why: ["Correct.", "Toʻgʻri."], tr: "Ular film davomida gapirishda davom etishdi." },
      ],
    },
    {
      id: "it-e6",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English.", "Gapni ingliz tilida yozing."],
      questions: [
        { id: "it-e6-q1", kind: "translate", prompt: "Men kitob oʻqishni yoqtiraman.", accepted: ["I enjoy reading books.", "I like reading books.", "I like to read books.", "I love reading books.", "I enjoy reading.", "I like reading."], hint: ["enjoy / like + -ing.", "enjoy / like + -ing."], why: ["I **enjoy reading** books.", "I **enjoy reading** books."], tr: "I enjoy reading books." },
        { id: "it-e6-q2", kind: "translate", prompt: "Non olishni unutma.", accepted: ["Don't forget to buy bread.", "Do not forget to buy bread.", "Don't forget to buy some bread.", "Don't forget to get bread.", "Don't forget to get some bread.", "Remember to buy bread."], hint: ["forget + to (do it next).", "forget + to (keyin qiling)."], why: ["Don't **forget to buy** bread.", "Don't **forget to buy** bread."], tr: "Don't forget to buy bread." },
        { id: "it-e6-q3", kind: "translate", prompt: "U chekishni tashladi.", accepted: ["He stopped smoking.", "She stopped smoking.", "He gave up smoking.", "She gave up smoking.", "He quit smoking.", "She quit smoking."], hint: ["stop + -ing.", "stop + -ing."], why: ["He **stopped smoking**.", "He **stopped smoking**."], tr: "He stopped smoking." },
        { id: "it-e6-q4", kind: "translate", prompt: "Sizni koʻrishni intiqlik bilan kutyapman.", accepted: ["I'm looking forward to seeing you.", "I am looking forward to seeing you.", "I look forward to seeing you."], hint: ["look forward to + -ing.", "look forward to + -ing."], why: ["I'm looking forward to **seeing** you.", "I'm looking forward to **seeing** you."], tr: "I'm looking forward to seeing you." },
      ],
    },
    {
      id: "it-e7",
      title: ["Mixed practice", "Aralash mashq"],
      instr: ["Type the right form of the verb.", "Feʼlning toʻgʻri shaklini yozing."],
      questions: [
        { id: "it-e7-q1", kind: "type", prompt: "I miss ___ (live) near the sea.", accepted: ["living"], hint: ["miss + ?", "miss + ?"], why: ["miss **living**.", "miss **living**."], tr: "Dengiz yaqinida yashashni sogʻinaman." },
        { id: "it-e7-q2", kind: "type", prompt: "She pretended ___ (be) asleep.", accepted: ["to be"], hint: ["pretend + ?", "pretend + ?"], why: ["pretended **to be**.", "pretended **to be**."], tr: "U uxlayotgandek koʻrsatdi." },
        { id: "it-e7-q3", kind: "type", prompt: "Have you considered ___ (study) abroad?", accepted: ["studying"], hint: ["consider + ?", "consider + ?"], why: ["considered **studying**.", "considered **studying**."], tr: "Chet elda oʻqishni oʻylab koʻrganmisiz?" },
        { id: "it-e7-q4", kind: "type", prompt: "I'll never forget ___ (see) the mountains for the first time.", accepted: ["seeing"], hint: ["A memory.", "Xotira."], why: ["forget **seeing** (a memory).", "forget **seeing** (xotira)."], tr: "Togʻlarni birinchi marta koʻrganimni hech qachon unutmayman." },
        { id: "it-e7-q5", kind: "type", prompt: "We agreed ___ (not tell) anyone.", accepted: ["not to tell"], hint: ["Negative: not + to.", "Inkor: not + to."], why: ["agreed **not to tell**.", "agreed **not to tell**."], tr: "Hech kimga aytmaslikka kelishdik." },
        { id: "it-e7-q6", kind: "type", prompt: "He's tired of ___ (do) the same thing every day.", accepted: ["doing"], hint: ["of + ?", "of + ?"], why: ["of **doing**.", "of **doing**."], tr: "U har kuni bir xil ishni qilishdan charchagan." },
      ],
    },
  ],
};
