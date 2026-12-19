import type { Lesson } from "../../../lib/types";

/* B2 · Lesson 5 · have / get something done (causative). */

export const lesson: Lesson = {
  id: "b2-have-something-done",
  n: 5,
  title: ["have / get something done", "have / get something done (birovga qildirish)"],
  summary: [
    "Say that someone else does a job for you: *I **had my hair cut**. We're **getting the car repaired**.*",
    "Ishni siz uchun boshqa birov qilishini aytasiz: *I had my hair cut. We're getting the car repaired.*",
  ],

  glossary: {
    causative: "birovga qildirish shakli",
    service: "xizmat",
    repair: "taʼmirlamoq",
    "object": "toʻldiruvchi (narsa)",
    "past participle (V3)": "feʼlning 3-shakli (V3)",
    "steal": "oʻgʻirlamoq",
  },

  sections: [
    {
      id: "what",
      title: ["What is it? (the big idea)", "Bu nima? (asosiy gʻoya)"],
      blocks: [
        { t: "words", items: [["service", "xizmat"], ["repair", "taʼmirlamoq"], ["causative", "birovga qildirish"]] },
        {
          t: "p",
          en: "When **you** don't do a job yourself but **pay or ask someone else** to do it, English says **have something done**. In Uzbek this is the *…tir / …dir* form: *sochimni oldirdim*, *mashinani tuzattirdim*.",
          uz: "Ishni **oʻzingiz** qilmay, **birovga pul toʻlab yoki iltimos qilib** qildirganingizda, ingliz tilida **have something done** deyiladi. Oʻzbekchada bu *…tir / …dir* shakli: *sochimni oldirdim*, *mashinani tuzattirdim*.",
        },
        {
          t: "table",
          caption: ["Compare", "Solishtiring"],
          head: ["Sentence", "Who did it?"],
          rows: [
            ["I **cut** my hair.", "I did it myself."],
            ["I **had my hair cut**.", "A hairdresser did it for me."],
          ],
        },
      ],
    },
    {
      id: "built",
      title: ["How it's built", "Qanday tuziladi"],
      blocks: [
        {
          t: "formula",
          title: ["The formula", "Formula"],
          rows: [
            { form: "+", formula: "subject + **have** + object + **V3**", example: "She **has** her nails **done** every month.", uz: "ega + have + narsa + V3" },
            { form: "-", formula: "subject + **don't / didn't have** + object + V3", example: "We **didn't have** the house **painted**.", uz: "ega + didn't have + narsa + V3" },
            { form: "?", formula: "**Did** + subject + **have** + object + V3?", example: "**Did** you **have** your eyes **tested**?", uz: "Did + ega + have + narsa + V3?" },
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**The order is important:** have + **THING** + V3. *I had my car repaired* (someone repaired it). *I had repaired my car* (= past perfect: I did it myself!).",
          uz: "**Tartib muhim:** have + **NARSA** + V3. *I had my car repaired* (kimdir taʼmirladi). *I had repaired my car* (= past perfect: oʻzim qildim!).",
        },
      ],
    },
    {
      id: "forms",
      title: ["In every tense", "Har bir zamonda"],
      blocks: [
        {
          t: "p",
          en: "Only **have** changes. The thing and the V3 stay the same.",
          uz: "Faqat **have** oʻzgaradi. Narsa va V3 oʻzgarmaydi.",
        },
        {
          t: "table",
          head: ["Tense", "Example"],
          rows: [
            ["Present simple", "I **have** my car **washed** every week."],
            ["Present continuous", "I'm **having** my car **washed** now."],
            ["Past simple", "I **had** my car **washed** yesterday."],
            ["Present perfect", "I've just **had** my car **washed**."],
            ["Future", "I'm going to **have** my car **washed** / I'll **have** it **washed**."],
            ["After a modal", "You should **have** your car **washed**."],
          ],
        },
      ],
    },
    {
      id: "more",
      title: ["get something done", "get something done"],
      blocks: [
        { t: "words", items: [["informal", "norasmiy, ogʻzaki"], ["get", "qildirmoq (bu yerda)"]] },
        {
          t: "p",
          en: "**get** + object + V3 means the same, but it is more **informal** (used more in speaking): *I need to **get** my phone **fixed**.*",
          uz: "**get** + narsa + V3 xuddi shu maʼnoni beradi, lekin **norasmiyroq** (koʻproq ogʻzaki nutqda): *I need to get my phone fixed.*",
        },
        {
          t: "example",
          en: "We're **getting** a new kitchen **put in** next month.",
          uz: "Keyingi oy bizga yangi oshxona oʻrnattiramiz.",
          why: ["get + thing + V3, in the present continuous for a plan.", "Reja uchun present continuous da get + narsa + V3."],
        },
      ],
    },
    {
      id: "exceptions",
      title: ["Tricky cases", "Qiyin holatlar"],
      blocks: [
        {
          t: "p",
          en: "**Bad things that happen to you:** the same form can mean something bad happened (you didn't want it): *He **had his phone stolen** on the bus.* (= someone stole his phone).",
          uz: "**Sizga boʻlgan yomon voqealar:** xuddi shu shakl yomon voqea boʻlganini ham bildiradi (siz buni xohlamagansiz): *He had his phone stolen on the bus.* (= kimdir uning telefonini oʻgʻirladi).",
        },
        {
          t: "note",
          tone: "warn",
          en: "**Don't forget the V3.** *I had my hair ~~cutting~~ / ~~to cut~~* → *I had my hair **cut**.* Many V3 forms are irregular: *cut → cut, steal → stolen, take → taken*.",
          uz: "**V3 ni unutmang.** *I had my hair cut.* Koʻp V3 shakllari notoʻgʻri: *cut → cut, steal → stolen, take → taken*.",
        },
      ],
    },
    {
      id: "use",
      title: ["When we use it", "Qachon ishlatamiz"],
      blocks: [
        {
          t: "steps",
          title: ["Common uses", "Keng tarqalgan qoʻllanishlar"],
          en: [
            "**Services:** *I'm having my teeth checked tomorrow.*",
            "**Repairs and work at home:** *We had the roof repaired last year.*",
            "**Bad experiences:** *She had her bag stolen at the market.*",
          ],
          uz: [
            "**Xizmatlar:** *I'm having my teeth checked tomorrow.*",
            "**Uydagi taʼmir va ishlar:** *We had the roof repaired last year.*",
            "**Yomon voqealar:** *She had her bag stolen at the market.*",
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
          head: ["Signal", "Think…"],
          rows: [
            ["hairdresser, mechanic, dentist, photographer", "have something done (a service)"],
            ["stolen, broken into, damaged", "have something done (a bad experience)"],
            ["**myself**", "you did it: no causative"],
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
            ["sochimni **oldirdim**", "I **had my hair cut**", "*…dir / …tir* = have + thing + V3."],
            ["kompyuterni **tuzattiraman**", "I'll **get** the computer **fixed**", "*get* is more informal."],
            ["telefonim **oʻgʻirlandi**", "I **had my phone stolen**", "Also possible: *My phone was stolen*."],
          ],
        },
        {
          t: "p",
          en: "Uzbek puts the *…dir / …tir* on the verb. English needs three parts in this order: **have + thing + V3**.",
          uz: "Oʻzbek tilida *…dir / …tir* feʼlga qoʻshiladi. Ingliz tilida esa shu tartibda uch qism kerak: **have + narsa + V3**.",
        },
      ],
    },
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Keng tarqalgan xatolar va ular nega xato"],
      blocks: [
        { t: "mistake", wrong: "I cut my hair at the hairdresser's.", right: "I **had my hair cut** at the hairdresser's.", why: ["Someone else did it.", "Buni boshqa birov qildi."] },
        { t: "mistake", wrong: "She had repaired her car at the garage.", right: "She had her car **repaired** at the garage.", why: ["have + thing + V3.", "have + narsa + V3."] },
        { t: "mistake", wrong: "We're having painted the house.", right: "We're having **the house painted**.", why: ["The thing comes before the V3.", "Narsa V3 dan oldin keladi."] },
        { t: "mistake", wrong: "He had his wallet steal.", right: "He had his wallet **stolen**.", why: ["V3: steal → stolen.", "V3: steal → stolen."] },
      ],
    },
    {
      id: "summary",
      title: ["Summary: cheat sheet", "Xulosa: qisqa eslatma"],
      blocks: [
        {
          t: "table",
          head: ["Pattern", "Example"],
          rows: [
            ["have + thing + V3", "I had my eyes tested."],
            ["get + thing + V3 (informal)", "I got my bike fixed."],
            ["bad experience", "He had his car broken into."],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "have something done = someone does it for you.",
            "Order: have + thing + V3.",
            "Only *have* changes tense.",
            "get = the same, more informal.",
            "It can also mean something bad happened to you.",
          ],
          uz: [
            "have something done = buni siz uchun birov qiladi.",
            "Tartib: have + narsa + V3.",
            "Faqat *have* zamon boʻyicha oʻzgaradi.",
            "get = xuddi shunday, norasmiyroq.",
            "U sizga yomon narsa boʻlganini ham bildiradi.",
          ],
        },
      ],
    },
  ],

  exercises: [
    {
      id: "hd-e1",
      title: ["Make have something done", "have something done tuzing"],
      instr: ["Type have + thing + V3 in the right tense.", "Toʻgʻri zamonda have + narsa + V3 yozing."],
      questions: [
        { id: "hd-e1-q1", kind: "type", prompt: "I ___ (my hair / cut) yesterday.", accepted: ["had my hair cut", "got my hair cut"], hint: ["Past: had + thing + V3.", "Oʻtmish: had + narsa + V3."], why: ["**had my hair cut**.", "**had my hair cut**."], tr: "Kecha sochimni oldirdim." },
        { id: "hd-e1-q2", kind: "type", prompt: "We ___ (the house / paint) next week. (going to)", accepted: ["are going to have the house painted", "'re going to have the house painted", "are going to get the house painted"], hint: ["going to have + thing + V3.", "going to have + narsa + V3."], why: ["**are going to have the house painted**.", "**are going to have the house painted**."], tr: "Keyingi hafta uyni boʻyattiramiz." },
        { id: "hd-e1-q3", kind: "type", prompt: "She ___ (her nails / do) every two weeks.", accepted: ["has her nails done", "gets her nails done"], hint: ["Present simple, she → has.", "Present simple, she → has."], why: ["**has her nails done**.", "**has her nails done**."], tr: "U har ikki haftada tirnoqlariga ishlov berdiradi." },
        { id: "hd-e1-q4", kind: "type", prompt: "I can't drive today. I ___ (my car / repair) at the moment.", accepted: ["am having my car repaired", "'m having my car repaired", "am getting my car repaired", "'m getting my car repaired"], hint: ["Now → am having.", "Hozir → am having."], why: ["**am having my car repaired**.", "**am having my car repaired**."], tr: "Bugun mashina hayday olmayman. Hozir mashinamni taʼmirlatyapman." },
        { id: "hd-e1-q5", kind: "type", prompt: "They've just ___ (a new door / fit).", accepted: ["had a new door fitted", "got a new door fitted"], hint: ["Present perfect: have had + thing + V3.", "Present perfect: have had + narsa + V3."], why: ["**had a new door fitted**.", "**had a new door fitted**."], tr: "Ular hozirgina yangi eshik oʻrnattirishdi." },
        { id: "hd-e1-q6", kind: "type", prompt: "You should ___ (your eyes / test).", accepted: ["have your eyes tested", "get your eyes tested", "have your eyes checked"], hint: ["should + have + thing + V3.", "should + have + narsa + V3."], why: ["**have your eyes tested**.", "**have your eyes tested**."], tr: "Koʻzingizni tekshirtirishingiz kerak." },
      ],
    },
    {
      id: "hd-e2",
      title: ["Who did it?", "Buni kim qildi?"],
      instr: ["Choose the right sentence.", "Toʻgʻri gapni tanlang."],
      questions: [
        { id: "hd-e2-q1", kind: "choose", prompt: "A mechanic fixed my bike. → I ___.", options: ["had my bike fixed", "fixed my bike", "had fixed my bike"], accepted: ["had my bike fixed"], hint: ["Someone else did it.", "Boshqa birov qildi."], why: ["**had my bike fixed**.", "**had my bike fixed**."], tr: "Velosipedimni tuzattirdim." },
        { id: "hd-e2-q2", kind: "choose", prompt: "I painted my room myself. → I ___.", options: ["painted my room", "had my room painted", "got painted my room"], accepted: ["painted my room"], hint: ["*myself*.", "*myself* (oʻzim)."], why: ["You did it → **painted my room**.", "Oʻzingiz qildingiz → **painted my room**."], tr: "Xonamni oʻzim boʻyadim." },
        { id: "hd-e2-q3", kind: "choose", prompt: "Someone stole Ali's phone. → Ali ___.", options: ["had his phone stolen", "stole his phone", "had stolen his phone"], accepted: ["had his phone stolen"], hint: ["A bad experience.", "Yomon voqea."], why: ["**had his phone stolen**.", "**had his phone stolen**."], tr: "Alining telefoni oʻgʻirlandi." },
        { id: "hd-e2-q4", kind: "choose", prompt: "A photographer will take our photo. → We'll ___.", options: ["have our photo taken", "take our photo", "have taken our photo"], accepted: ["have our photo taken"], hint: ["have + thing + V3.", "have + narsa + V3."], why: ["**have our photo taken**.", "**have our photo taken**."], tr: "Bizni suratga oldiramiz." },
        { id: "hd-e2-q5", kind: "rightwrong", prompt: "I had my teeth cleaned at the dentist's yesterday.", accepted: ["right"], hint: ["have + thing + V3?", "have + narsa + V3?"], why: ["Correct.", "Toʻgʻri."], tr: "Kecha tish shifokorida tishlarimni tozalattirdim." },
        { id: "hd-e2-q6", kind: "rightwrong", prompt: "We had cleaned the carpets by a company.", accepted: ["wrong"], hint: ["Check the word order.", "Soʻz tartibini tekshiring."], why: ["→ *We had the carpets cleaned by a company.*", "→ *We had the carpets cleaned by a company.*"], tr: "Gilamlarni kompaniyaga yuvdirdik." },
      ],
    },
    {
      id: "hd-e3",
      title: ["Put the words in order", "Soʻzlarni tartibga qoʻying"],
      instr: ["Make the sentence.", "Gap tuzing."],
      questions: [
        { id: "hd-e3-q1", kind: "order", prompt: "cut / I / my / had / hair", words: ["I", "had", "my", "hair", "cut"], accepted: ["I had my hair cut."], hint: ["have + thing + V3.", "have + narsa + V3."], why: ["**I had my hair cut.**", "**I had my hair cut.**"], tr: "Sochimni oldirdim." },
        { id: "hd-e3-q2", kind: "order", prompt: "having / is / she / dress / her / made", words: ["She", "is", "having", "her", "dress", "made"], accepted: ["She is having her dress made.", "She's having her dress made."], hint: ["is having + thing + V3.", "is having + narsa + V3."], why: ["**She is having her dress made.**", "**She is having her dress made.**"], tr: "U koʻylagini tikdiryapti." },
        { id: "hd-e3-q3", kind: "order", prompt: "get / need / to / I / fixed / my / laptop", words: ["I", "need", "to", "get", "my", "laptop", "fixed"], accepted: ["I need to get my laptop fixed."], hint: ["need to get + thing + V3.", "need to get + narsa + V3."], why: ["**I need to get my laptop fixed.**", "**I need to get my laptop fixed.**"], tr: "Noutbukimni tuzattirishim kerak." },
        { id: "hd-e3-q4", kind: "order", prompt: "the / we / roof / had / repaired", words: ["We", "had", "the", "roof", "repaired"], accepted: ["We had the roof repaired."], hint: ["had + thing + V3.", "had + narsa + V3."], why: ["**We had the roof repaired.**", "**We had the roof repaired.**"], tr: "Tomni taʼmirlattirdik." },
        { id: "hd-e3-q5", kind: "order", prompt: "you / did / have / checked / car / your", words: ["Did", "you", "have", "your", "car", "checked"], accepted: ["Did you have your car checked?"], hint: ["Did + you + have + thing + V3?", "Did + you + have + narsa + V3?"], why: ["**Did you have your car checked?**", "**Did you have your car checked?**"], tr: "Mashinangizni tekshirtirdingizmi?" },
        { id: "hd-e3-q6", kind: "order", prompt: "into / their / had / they / house / broken", words: ["They", "had", "their", "house", "broken", "into"], accepted: ["They had their house broken into."], hint: ["A bad experience: had + thing + V3.", "Yomon voqea: had + narsa + V3."], why: ["**They had their house broken into.**", "**They had their house broken into.**"], tr: "Ularning uyiga oʻgʻri tushdi." },
      ],
    },
    {
      id: "hd-e4",
      title: ["Choose the tense", "Zamonni tanlang"],
      instr: ["Choose the right form of have.", "have ning toʻgʻri shaklini tanlang."],
      questions: [
        { id: "hd-e4-q1", kind: "choose", prompt: "I ___ my car serviced every year.", options: ["have", "am having", "had had"], accepted: ["have", "get"], hint: ["every year = a habit.", "every year = odat."], why: ["Habit → **have**.", "Odat → **have**."], tr: "Har yili mashinamga texnik xizmat koʻrsattiraman." },
        { id: "hd-e4-q2", kind: "choose", prompt: "Look! We ___ our windows cleaned right now.", options: ["are having", "have", "had"], accepted: ["are having"], hint: ["right now.", "right now (hozir)."], why: ["**are having**.", "**are having**."], tr: "Qarang! Hozir derazalarimizni yuvdiryapmiz." },
        { id: "hd-e4-q3", kind: "choose", prompt: "She ___ her phone screen replaced last week.", options: ["had", "has", "is having"], accepted: ["had", "got"], hint: ["last week.", "last week (oʻtgan hafta)."], why: ["**had**.", "**had**."], tr: "Oʻtgan hafta u telefoni ekranini almashtirtirdi." },
        { id: "hd-e4-q4", kind: "choose", prompt: "I've ___ my passport photo taken. Here it is.", options: ["just had", "just have", "just having"], accepted: ["just had"], hint: ["Present perfect: have + had.", "Present perfect: have + had."], why: ["**just had**.", "**just had**."], tr: "Hozirgina pasport uchun suratga tushdim. Mana." },
        { id: "hd-e4-q5", kind: "choose", prompt: "Where ___ you get your jacket cleaned?", options: ["did", "had", "have"], accepted: ["did"], hint: ["Past question with *get*.", "*get* bilan oʻtgan zamon savoli."], why: ["**did** you get…?", "**did** you get…?"], tr: "Kurtkangizni qayerda tozalatdingiz?" },
        { id: "hd-e4-q6", kind: "choose", prompt: "We're going to ___ a swimming pool built.", options: ["have", "having", "had"], accepted: ["have", "get"], hint: ["going to + base verb.", "going to + asosiy feʼl."], why: ["**have**.", "**have**."], tr: "Biz suzish havzasi qurdiramiz." },
      ],
    },
    {
      id: "hd-e5",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing."],
      questions: [
        { id: "hd-e5-q1", kind: "mistake", prompt: "I had my car wash at the garage.", badIndex: 4, accepted: ["washed"], hint: ["have + thing + V3.", "have + narsa + V3."], why: ["*my car **washed***.", "*my car washed*."], tr: "Mashinamni garajda yuvdirdim." },
        { id: "hd-e5-q2", kind: "mistake", prompt: "She is have her hair dyed today.", badIndex: 2, accepted: ["having"], hint: ["Present continuous.", "Present continuous."], why: ["*She is **having***.", "*She is having*."], tr: "U bugun sochini boʻyatyapti." },
        { id: "hd-e5-q3", kind: "mistake", prompt: "He had his bike steal from the school.", badIndex: 4, accepted: ["stolen"], hint: ["steal → stole → stolen.", "steal → stole → stolen."], why: ["*his bike **stolen***.", "*his bike stolen*."], tr: "Uning velosipedi maktabdan oʻgʻirlandi." },
        { id: "hd-e5-q4", kind: "mistake", prompt: "We got our kitchen paint last month.", badIndex: 4, accepted: ["painted"], hint: ["get + thing + V3.", "get + narsa + V3."], why: ["*our kitchen **painted***.", "*our kitchen painted*."], tr: "Oʻtgan oy oshxonamizni boʻyattirdik." },
        { id: "hd-e5-q5", kind: "mistake", prompt: "Do you has your shoes repaired here?", badIndex: 2, accepted: ["have"], hint: ["Do + you + have.", "Do + you + have."], why: ["*Do you **have***.", "*Do you have*."], tr: "Poyabzalingizni shu yerda taʼmirlatasizmi?" },
        { id: "hd-e5-q6", kind: "rightwrong", prompt: "I'm getting my phone fixed tomorrow.", accepted: ["right"], hint: ["get + thing + V3?", "get + narsa + V3?"], why: ["Correct.", "Toʻgʻri."], tr: "Ertaga telefonimni tuzattiraman." },
      ],
    },
    {
      id: "hd-e6",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English.", "Gapni ingliz tilida yozing."],
      questions: [
        { id: "hd-e6-q1", kind: "translate", prompt: "Kecha sochimni oldirdim.", accepted: ["I had my hair cut yesterday.", "I got my hair cut yesterday.", "Yesterday I had my hair cut.", "Yesterday I got my hair cut."], hint: ["had + my hair + V3.", "had + my hair + V3."], why: ["I **had my hair cut** yesterday.", "I **had my hair cut** yesterday."], tr: "I had my hair cut yesterday." },
        { id: "hd-e6-q2", kind: "translate", prompt: "Telefonimni tuzattirishim kerak.", accepted: ["I need to have my phone fixed.", "I need to get my phone fixed.", "I need to have my phone repaired.", "I need to get my phone repaired.", "I have to get my phone fixed.", "I have to have my phone fixed.", "I have to get my phone repaired."], hint: ["need to get + thing + V3.", "need to get + narsa + V3."], why: ["I need to **get my phone fixed**.", "I need to **get my phone fixed**."], tr: "I need to get my phone fixed." },
        { id: "hd-e6-q3", kind: "translate", prompt: "Uning sumkasi oʻgʻirlandi.", accepted: ["She had her bag stolen.", "He had his bag stolen.", "Her bag was stolen.", "His bag was stolen."], hint: ["had + her bag + V3.", "had + her bag + V3."], why: ["She **had her bag stolen**.", "She **had her bag stolen**."], tr: "She had her bag stolen." },
        { id: "hd-e6-q4", kind: "translate", prompt: "Biz uyni boʻyattiryapmiz.", accepted: ["We are having the house painted.", "We're having the house painted.", "We are getting the house painted.", "We're getting the house painted.", "We are having our house painted.", "We're having our house painted.", "We are getting our house painted.", "We're getting our house painted."], hint: ["Now → are having + thing + V3.", "Hozir → are having + narsa + V3."], why: ["We **are having the house painted**.", "We **are having the house painted**."], tr: "We are having the house painted." },
      ],
    },
    {
      id: "hd-e7",
      title: ["Mixed practice", "Aralash mashq"],
      instr: ["Type the missing words.", "Tushib qolgan soʻzlarni yozing."],
      questions: [
        { id: "hd-e7-q1", kind: "type", prompt: "My watch is broken. I must ___ (it / repair).", accepted: ["have it repaired", "get it repaired", "have it fixed", "get it fixed"], hint: ["must + have + it + V3.", "must + have + it + V3."], why: ["**have it repaired**.", "**have it repaired**."], tr: "Soatim buzilgan. Uni taʼmirlatishim kerak." },
        { id: "hd-e7-q2", kind: "type", prompt: "We ___ (our photo / take) at the wedding last Saturday.", accepted: ["had our photo taken", "got our photo taken", "had our photos taken", "got our photos taken"], hint: ["Past: had + thing + V3.", "Oʻtmish: had + narsa + V3."], why: ["**had our photo taken**.", "**had our photo taken**."], tr: "Oʻtgan shanba toʻyda suratga tushdik." },
        { id: "hd-e7-q3", kind: "type", prompt: "How often do you ___ (your hair / cut)?", accepted: ["have your hair cut", "get your hair cut"], hint: ["do you + have + thing + V3.", "do you + have + narsa + V3."], why: ["**have your hair cut**.", "**have your hair cut**."], tr: "Sochingizni qanchalik tez-tez oldirasiz?" },
        { id: "hd-e7-q4", kind: "type", prompt: "Malika ___ (her purse / steal) on the metro yesterday.", accepted: ["had her purse stolen", "got her purse stolen"], hint: ["A bad experience, past.", "Yomon voqea, oʻtmish."], why: ["**had her purse stolen**.", "**had her purse stolen**."], tr: "Kecha metroda Malikaning hamyoni oʻgʻirlandi." },
        { id: "hd-e7-q5", kind: "type", prompt: "I'm ___ (a cake / make) for my mum's birthday.", accepted: ["having a cake made", "getting a cake made"], hint: ["am having + thing + V3.", "am having + narsa + V3."], why: ["**having a cake made**.", "**having a cake made**."], tr: "Onamning tugʻilgan kuni uchun tort buyurtma qildim (tayyorlatyapman)." },
        { id: "hd-e7-q6", kind: "type", prompt: "Have you ever ___ (your car / break into)?", accepted: ["had your car broken into", "got your car broken into"], hint: ["Present perfect: had + thing + V3.", "Present perfect: had + narsa + V3."], why: ["**had your car broken into**.", "**had your car broken into**."], tr: "Hech mashinangizga oʻgʻri tushganmi?" },
      ],
    },
  ],
};
