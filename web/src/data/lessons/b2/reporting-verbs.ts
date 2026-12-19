import type { Lesson } from "../../../lib/types";

/* B2 · Lesson 7 · Reporting verbs (advise, promise, refuse, deny, suggest, apologise for…). */

export const lesson: Lesson = {
  id: "b2-reporting-verbs",
  n: 7,
  title: ["Reporting verbs", "Xabar feʼllari"],
  summary: [
    "Report what people said with exact verbs, not just *said*: *She **advised me to rest**. He **denied taking** the money. They **suggested going** out.*",
    "Odamlar aytgan gapni faqat *said* bilan emas, aniq feʼllar bilan yetkazasiz: *She advised me to rest. He denied taking the money. They suggested going out.*",
  ],

  glossary: {
    "reporting verb": "xabar feʼli (birovning gapini yetkazuvchi feʼl)",
    advise: "maslahat bermoq",
    refuse: "rad etmoq",
    deny: "inkor qilmoq",
    admit: "tan olmoq",
    "accuse (of)": "ayblamoq",
    "apologise (for)": "uzr soʻramoq",
    "pattern": "qolip, tuzilish",
  },

  sections: [
    {
      id: "what",
      title: ["What is it? (the big idea)", "Bu nima? (asosiy gʻoya)"],
      blocks: [
        { t: "words", items: [["reporting verb", "xabar feʼli"], ["pattern", "qolip, tuzilish"]] },
        {
          t: "p",
          en: "In B1 you learned *He **said** that…* and *She **told** me…*. At B2 we use more exact verbs that show **what kind** of speech it was: a promise, advice, a refusal, an apology. Each verb has its own **pattern**.",
          uz: "B1 da *He said that…* va *She told me…* ni oʻrgandingiz. B2 da gapning **qanday turda** ekanini koʻrsatadigan aniqroq feʼllar ishlatiladi: vaʼda, maslahat, rad etish, uzr. Har bir feʼlning oʻz **qolipi** bor.",
        },
        {
          t: "example",
          en: "\"I'll help you tomorrow.\" → He **promised to help** me the next day.",
          uz: "\"Ertaga senga yordam beraman.\" → U ertasi kuni menga yordam berishga vaʼda berdi.",
          why: ["The words were a promise → **promise + to + verb**.", "Soʻzlar vaʼda edi → **promise + to + feʼl**."],
        },
      ],
    },
    {
      id: "built",
      title: ["How it's built: the four patterns", "Qanday tuziladi: toʻrt qolip"],
      blocks: [
        {
          t: "table",
          head: ["Pattern", "Verbs", "Example"],
          rows: [
            ["verb + **to + verb**", "agree, offer, promise, refuse, threaten, decide", "She **refused to answer**."],
            ["verb + **person + to + verb**", "advise, ask, tell, warn, remind, invite, encourage, persuade", "He **advised me to wait**."],
            ["verb + **-ing**", "admit, deny, suggest, recommend", "They **denied breaking** it."],
            ["verb + **preposition + -ing**", "apologise for, insist on, accuse sb of, blame sb for, congratulate sb on", "I **apologised for being** late."],
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**After a preposition always -ing:** *accuse him **of** stealing, apologise **for** forgetting, insist **on** paying.*",
          uz: "**Predlogdan keyin har doim -ing:** *accuse him of stealing, apologise for forgetting, insist on paying.*",
        },
      ],
    },
    {
      id: "forms",
      title: ["Verbs with that", "that bilan ishlatiladigan feʼllar"],
      blocks: [
        {
          t: "p",
          en: "Many verbs can also take **that + clause**: *admit, deny, agree, promise, explain, complain, suggest, insist, warn*.",
          uz: "Koʻp feʼllardan keyin **that + gap** ham kelishi mumkin: *admit, deny, agree, promise, explain, complain, suggest, insist, warn*.",
        },
        {
          t: "table",
          head: ["-ing / to", "that"],
          rows: [
            ["He **admitted taking** the money.", "He **admitted that** he **had taken** the money."],
            ["She **promised to call**.", "She **promised that** she **would call**."],
            ["They **suggested meeting** at 6.", "They **suggested that** we **(should) meet** at 6."],
          ],
        },
      ],
    },
    {
      id: "more",
      title: ["suggest and recommend", "suggest va recommend"],
      blocks: [
        { t: "words", items: [["suggest", "taklif qilmoq"], ["recommend", "tavsiya qilmoq"]] },
        {
          t: "note",
          tone: "warn",
          en: "**suggest never takes person + to.** *She suggested ~~me to go~~* ✗. Say: *She **suggested going*** or *She **suggested that I (should) go***.",
          uz: "**suggest dan keyin hech qachon *kishi + to* kelmaydi.** *She suggested me to go* ✗. Toʻgʻrisi: *She suggested going* yoki *She suggested that I (should) go*.",
        },
        {
          t: "example",
          en: "\"Why don't we take a taxi?\" → Aziz **suggested taking** a taxi.",
          uz: "\"Nega taksi olmaymiz?\" → Aziz taksi olishni taklif qildi.",
          why: ["A suggestion → **suggest + -ing**.", "Taklif → **suggest + -ing**."],
        },
      ],
    },
    {
      id: "exceptions",
      title: ["Tricky cases", "Qiyin holatlar"],
      blocks: [
        {
          t: "p",
          en: "**Negative:** put **not** before the *to* or the *-ing*: *He warned me **not to touch** it. She regretted **not going**.*",
          uz: "**Inkor:** **not** ni *to* yoki *-ing* dan oldin qoʻying: *He warned me not to touch it. She regretted not going.*",
        },
        {
          t: "p",
          en: "**deny + -ing** means 'say you didn't do it'. Don't add *not*: *He denied ~~not~~ taking it.*",
          uz: "**deny + -ing** – 'buni qilmadim' demoq. *not* qoʻshmang: *He denied taking it.*",
        },
        {
          t: "p",
          en: "**explain is never explain me:** *He explained **to me** that…* or *He explained the rule.*",
          uz: "**explain me emas:** *He explained to me that…* yoki *He explained the rule.*",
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
            "**Stories and news:** *The minister refused to comment.*",
            "**Essays and reports:** *Many experts recommend reducing screen time.*",
            "**Telling someone what happened:** *My teacher reminded me to bring my book.*",
          ],
          uz: [
            "**Hikoya va yangiliklar:** *The minister refused to comment.*",
            "**Insho va hisobotlar:** *Many experts recommend reducing screen time.*",
            "**Kimgadir nima boʻlganini aytish:** *My teacher reminded me to bring my book.*",
          ],
        },
      ],
    },
    {
      id: "signals",
      title: ["Which verb? (from the words people say)", "Qaysi feʼl? (aytilgan soʻzlarga qarab)"],
      blocks: [
        {
          t: "table",
          head: ["They said…", "Report with"],
          rows: [
            ["\"I'll…\" / \"I promise…\"", "promise to"],
            ["\"No, I won't.\"", "refuse to"],
            ["\"You should…\" / \"If I were you…\"", "advise sb to"],
            ["\"Don't forget to…\"", "remind sb to"],
            ["\"Let's…\" / \"Why don't we…\"", "suggest + -ing"],
            ["\"Yes, I did it.\"", "admit + -ing"],
            ["\"No, I didn't do it!\"", "deny + -ing"],
            ["\"I'm sorry I…\"", "apologise for + -ing"],
            ["\"You stole it!\"", "accuse sb of + -ing"],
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
            ["menga dam olishni **maslahat berdi**", "she **advised me to** rest", "person + to + verb."],
            ["borishni **taklif qildi**", "he **suggested going**", "Not *suggested me to go*."],
            ["olganini **inkor qildi**", "he **denied taking** it", "No *not* after deny."],
            ["kechikkani uchun **uzr soʻradi**", "she **apologised for being** late", "for + -ing."],
          ],
        },
        {
          t: "p",
          en: "Uzbek often uses *…ishni* (*borishni, olishni*) for all of these. English chooses between **to + verb** and **-ing**, so learn each verb with its pattern.",
          uz: "Oʻzbek tilida bularning hammasi uchun koʻpincha *…ishni* (*borishni, olishni*) ishlatiladi. Ingliz tilida esa **to + feʼl** va **-ing** orasida tanlanadi, shuning uchun har bir feʼlni qolipi bilan birga yodlang.",
        },
      ],
    },
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Keng tarqalgan xatolar va ular nega xato"],
      blocks: [
        { t: "mistake", wrong: "She suggested me to see a doctor.", right: "She **suggested seeing** a doctor. / She suggested **that I see** a doctor.", why: ["suggest: -ing or that.", "suggest: -ing yoki that."] },
        { t: "mistake", wrong: "He denied to take the money.", right: "He denied **taking** the money.", why: ["deny + -ing.", "deny + -ing."] },
        { t: "mistake", wrong: "They accused him for cheating.", right: "They accused him **of** cheating.", why: ["accuse sb **of** + -ing.", "accuse sb **of** + -ing."] },
        { t: "mistake", wrong: "I apologised for be late.", right: "I apologised for **being** late.", why: ["After a preposition → -ing.", "Predlogdan keyin → -ing."] },
      ],
    },
    {
      id: "summary",
      title: ["Summary: cheat sheet", "Xulosa: qisqa eslatma"],
      blocks: [
        {
          t: "table",
          head: ["Pattern", "Verbs"],
          rows: [
            ["+ to + verb", "agree, offer, promise, refuse, threaten"],
            ["+ person + to + verb", "advise, ask, tell, warn, remind, encourage, persuade"],
            ["+ -ing", "admit, deny, suggest, recommend"],
            ["+ preposition + -ing", "apologise for, insist on, accuse sb of, blame sb for"],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "Choose the verb that shows what kind of speech it was.",
            "Learn every verb with its pattern.",
            "suggest + -ing or that, never *suggest me to*.",
            "After a preposition → -ing.",
            "Negative: not + to / not + -ing.",
          ],
          uz: [
            "Gap qanday turda boʻlganini koʻrsatuvchi feʼlni tanlang.",
            "Har bir feʼlni qolipi bilan yodlang.",
            "suggest + -ing yoki that, hech qachon *suggest me to* emas.",
            "Predlogdan keyin → -ing.",
            "Inkor: not + to / not + -ing.",
          ],
        },
      ],
    },
  ],

  exercises: [
    {
      id: "rv-e1",
      title: ["to + verb or -ing?", "to + feʼlmi yoki -ing?"],
      instr: ["Choose the right form.", "Toʻgʻri shaklni tanlang."],
      questions: [
        { id: "rv-e1-q1", kind: "choose", prompt: "He refused ___ the question.", options: ["to answer", "answering", "answer"], accepted: ["to answer"], hint: ["refuse + ?", "refuse + ?"], why: ["refuse + **to answer**.", "refuse + **to answer**."], tr: "U savolga javob berishdan bosh tortdi." },
        { id: "rv-e1-q2", kind: "choose", prompt: "She admitted ___ the window.", options: ["breaking", "to break", "break"], accepted: ["breaking", "having broken"], hint: ["admit + ?", "admit + ?"], why: ["admit + **-ing**.", "admit + **-ing**."], tr: "U derazani sindirganini tan oldi." },
        { id: "rv-e1-q3", kind: "choose", prompt: "My friend offered ___ me with the move.", options: ["to help", "helping", "me to help"], accepted: ["to help"], hint: ["offer + ?", "offer + ?"], why: ["offer + **to help**.", "offer + **to help**."], tr: "Doʻstim koʻchishda yordam berishni taklif qildi." },
        { id: "rv-e1-q4", kind: "choose", prompt: "They suggested ___ to the cinema.", options: ["going", "to go", "us to go"], accepted: ["going"], hint: ["suggest + ?", "suggest + ?"], why: ["suggest + **-ing**.", "suggest + **-ing**."], tr: "Ular kinoga borishni taklif qilishdi." },
        { id: "rv-e1-q5", kind: "choose", prompt: "The boy denied ___ the cake.", options: ["eating", "to eat", "not eating"], accepted: ["eating", "having eaten"], hint: ["deny + ?", "deny + ?"], why: ["deny + **-ing** (no *not*).", "deny + **-ing** (*not* yoʻq)."], tr: "Bola tortni yeganini inkor qildi." },
        { id: "rv-e1-q6", kind: "choose", prompt: "We agreed ___ at the station.", options: ["to meet", "meeting", "meet"], accepted: ["to meet"], hint: ["agree + ?", "agree + ?"], why: ["agree + **to meet**.", "agree + **to meet**."], tr: "Vokzalda uchrashishga kelishdik." },
      ],
    },
    {
      id: "rv-e2",
      title: ["Report with the right verb", "Toʻgʻri feʼl bilan yetkazing"],
      instr: ["Choose the reporting verb.", "Xabar feʼlini tanlang."],
      questions: [
        { id: "rv-e2-q1", kind: "choose", prompt: "\"Don't forget to lock the door.\" → Mum ___ me to lock the door.", options: ["reminded", "suggested", "promised"], accepted: ["reminded"], hint: ["Don't forget = …", "Don't forget = …"], why: ["**reminded** me to.", "**reminded** me to."], tr: "Onam menga eshikni qulflashni eslatdi." },
        { id: "rv-e2-q2", kind: "choose", prompt: "\"I'm sorry I'm late.\" → He ___ for being late.", options: ["apologised", "admitted", "refused"], accepted: ["apologised", "apologized"], hint: ["I'm sorry = …", "I'm sorry = …"], why: ["**apologised** for.", "**apologised** for."], tr: "U kechikkani uchun uzr soʻradi." },
        { id: "rv-e2-q3", kind: "choose", prompt: "\"If I were you, I'd study more.\" → The teacher ___ me to study more.", options: ["advised", "suggested", "admitted"], accepted: ["advised"], hint: ["If I were you = advice.", "If I were you = maslahat."], why: ["**advised** me to.", "**advised** me to."], tr: "Oʻqituvchi menga koʻproq oʻqishni maslahat berdi." },
        { id: "rv-e2-q4", kind: "choose", prompt: "\"You cheated in the test!\" → She ___ him of cheating.", options: ["accused", "blamed", "denied"], accepted: ["accused"], hint: ["… sb **of** + -ing.", "… sb **of** + -ing."], why: ["**accused** him of.", "**accused** him of."], tr: "U uni imtihonda koʻchirishda aybladi." },
        { id: "rv-e2-q5", kind: "choose", prompt: "\"No, I won't lend you my car.\" → Dad ___ to lend me his car.", options: ["refused", "denied", "warned"], accepted: ["refused"], hint: ["No, I won't = …", "No, I won't = …"], why: ["**refused** to.", "**refused** to."], tr: "Dadam menga mashinasini berishdan bosh tortdi." },
        { id: "rv-e2-q6", kind: "choose", prompt: "\"Be careful, the floor is wet.\" → She ___ us that the floor was wet.", options: ["warned", "offered", "agreed"], accepted: ["warned"], hint: ["Be careful = …", "Be careful = …"], why: ["**warned** us.", "**warned** us."], tr: "U bizni pol hoʻl ekanligi haqida ogohlantirdi." },
      ],
    },
    {
      id: "rv-e3",
      title: ["Complete the report", "Xabarni toʻldiring"],
      instr: ["Type the missing words.", "Tushib qolgan soʻzlarni yozing."],
      questions: [
        { id: "rv-e3-q1", kind: "type", prompt: "\"I'll call you later.\" → She promised ___ me later.", accepted: ["to call"], hint: ["promise + to + verb.", "promise + to + feʼl."], why: ["promised **to call**.", "promised **to call**."], tr: "U menga keyinroq qoʻngʻiroq qilishga vaʼda berdi." },
        { id: "rv-e3-q2", kind: "type", prompt: "\"Let's have a picnic.\" → Ali suggested ___ a picnic.", accepted: ["having"], hint: ["suggest + -ing.", "suggest + -ing."], why: ["suggested **having**.", "suggested **having**."], tr: "Ali piknik qilishni taklif qildi." },
        { id: "rv-e3-q3", kind: "type", prompt: "\"I didn't steal it!\" → He denied ___ it.", accepted: ["stealing", "having stolen"], hint: ["deny + -ing.", "deny + -ing."], why: ["denied **stealing**.", "denied **stealing**."], tr: "U buni oʻgʻirlaganini inkor qildi." },
        { id: "rv-e3-q4", kind: "type", prompt: "\"Please come to my party.\" → Malika invited me ___ to her party.", accepted: ["to come"], hint: ["invite sb + to + verb.", "invite sb + to + feʼl."], why: ["invited me **to come**.", "invited me **to come**."], tr: "Malika meni bazmiga taklif qildi." },
        { id: "rv-e3-q5", kind: "type", prompt: "\"I'll pay. I insist!\" → He insisted ___ paying.", accepted: ["on"], hint: ["insist + preposition.", "insist + predlog."], why: ["insisted **on** paying.", "insisted **on** paying."], tr: "U toʻlashni talab qildi (oʻzi toʻlashni qatʼiy aytdi)." },
        { id: "rv-e3-q6", kind: "type", prompt: "\"Don't touch the wire!\" → The electrician warned us ___ the wire.", accepted: ["not to touch"], hint: ["Negative: not + to.", "Inkor: not + to."], why: ["warned us **not to touch**.", "warned us **not to touch**."], tr: "Elektrik bizni simga tegmaslik haqida ogohlantirdi." },
      ],
    },
    {
      id: "rv-e4",
      title: ["Prepositions", "Predloglar"],
      instr: ["Type the missing preposition.", "Tushib qolgan predlogni yozing."],
      questions: [
        { id: "rv-e4-q1", kind: "type", prompt: "She apologised ___ forgetting my birthday.", accepted: ["for"], hint: ["apologise … + -ing.", "apologise … + -ing."], why: ["apologised **for**.", "apologised **for**."], tr: "U tugʻilgan kunimni unutgani uchun uzr soʻradi." },
        { id: "rv-e4-q2", kind: "type", prompt: "They accused the driver ___ causing the accident.", accepted: ["of"], hint: ["accuse sb … + -ing.", "accuse sb … + -ing."], why: ["accused **of**.", "accused **of**."], tr: "Ular haydovchini avariyaga sabab boʻlganlikda ayblashdi." },
        { id: "rv-e4-q3", kind: "type", prompt: "We congratulated Aziz ___ winning the competition.", accepted: ["on"], hint: ["congratulate sb … + -ing.", "congratulate sb … + -ing."], why: ["congratulated **on**.", "congratulated **on**."], tr: "Azizni musobaqada gʻolib chiqqani bilan tabrikladik." },
        { id: "rv-e4-q4", kind: "type", prompt: "Don't blame me ___ losing the keys!", accepted: ["for"], hint: ["blame sb … + -ing.", "blame sb … + -ing."], why: ["blame me **for**.", "blame me **for**."], tr: "Kalitlarni yoʻqotganim uchun meni ayblamang!" },
        { id: "rv-e4-q5", kind: "type", prompt: "He thanked us ___ helping him.", accepted: ["for"], hint: ["thank sb … + -ing.", "thank sb … + -ing."], why: ["thanked **for**.", "thanked **for**."], tr: "U bizga yordam berganimiz uchun minnatdorchilik bildirdi." },
        { id: "rv-e4-q6", kind: "rightwrong", prompt: "My mother insisted on me wearing a coat.", accepted: ["right"], hint: ["insist on + (sb) + -ing?", "insist on + (kishi) + -ing?"], why: ["Correct (also: *insisted that I wear*).", "Toʻgʻri (yana: *insisted that I wear*)."], tr: "Onam palto kiyishimni talab qildi." },
      ],
    },
    {
      id: "rv-e5",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one. For 'right or wrong', choose.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing. 'Toʻgʻri yoki xato' savollarida tanlang."],
      questions: [
        { id: "rv-e5-q1", kind: "mistake", prompt: "He denied break the vase.", badIndex: 2, accepted: ["breaking"], hint: ["deny + -ing.", "deny + -ing."], why: ["*denied **breaking***.", "*denied breaking*."], tr: "U vazani sindirganini inkor qildi." },
        { id: "rv-e5-q2", kind: "mistake", prompt: "She refused helping us with the project.", badIndex: 2, accepted: ["to help"], hint: ["refuse + to + verb.", "refuse + to + feʼl."], why: ["*refused **to help***.", "*refused to help*."], tr: "U loyihada bizga yordam berishdan bosh tortdi." },
        { id: "rv-e5-q3", kind: "mistake", prompt: "They accused me for lying to them.", badIndex: 3, accepted: ["of"], hint: ["accuse sb … + -ing.", "accuse sb … + -ing."], why: ["*accused me **of***.", "*accused me of*."], tr: "Ular meni yolgʻon gapirishda ayblashdi." },
        { id: "rv-e5-q4", kind: "mistake", prompt: "I apologised for be rude to her.", badIndex: 3, accepted: ["being"], hint: ["After a preposition.", "Predlogdan keyin."], why: ["*for **being***.", "*for being*."], tr: "Unga qoʻpollik qilganim uchun uzr soʻradim." },
        { id: "rv-e5-q5", kind: "mistake", prompt: "The doctor advised me take more rest.", badIndex: 4, accepted: ["to take"], hint: ["advise sb + to + verb.", "advise sb + to + feʼl."], why: ["*advised me **to take***.", "*advised me to take*."], tr: "Shifokor menga koʻproq dam olishni maslahat berdi." },
        { id: "rv-e5-q6", kind: "rightwrong", prompt: "My friend suggested me to buy a new phone.", accepted: ["wrong"], hint: ["suggest + person + to?", "suggest + kishi + to?"], why: ["→ *suggested **buying*** / *suggested **that I buy***.", "→ *suggested buying* / *suggested that I buy*."], tr: "Doʻstim yangi telefon sotib olishni taklif qildi." },
        { id: "rv-e5-q7", kind: "rightwrong", prompt: "He admitted making a mistake.", accepted: ["right"], hint: ["admit + -ing?", "admit + -ing?"], why: ["Correct.", "Toʻgʻri."], tr: "U xato qilganini tan oldi." },
      ],
    },
    {
      id: "rv-e6",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English.", "Gapni ingliz tilida yozing."],
      questions: [
        { id: "rv-e6-q1", kind: "translate", prompt: "U menga yordam berishga vaʼda berdi.", accepted: ["He promised to help me.", "She promised to help me."], hint: ["promise + to + verb.", "promise + to + feʼl."], why: ["She **promised to help** me.", "She **promised to help** me."], tr: "She promised to help me." },
        { id: "rv-e6-q2", kind: "translate", prompt: "Oʻqituvchi bizga koʻproq oʻqishni maslahat berdi.", accepted: ["The teacher advised us to read more.", "The teacher advised us to study more.", "Our teacher advised us to read more.", "Our teacher advised us to study more."], hint: ["advise + us + to + verb.", "advise + us + to + feʼl."], why: ["The teacher **advised us to read** more.", "The teacher **advised us to read** more."], tr: "The teacher advised us to read more." },
        { id: "rv-e6-q3", kind: "translate", prompt: "U pulni olganini inkor qildi.", accepted: ["He denied taking the money.", "She denied taking the money.", "He denied having taken the money.", "She denied having taken the money.", "He denied that he had taken the money.", "She denied that she had taken the money.", "He denied stealing the money.", "She denied stealing the money."], hint: ["deny + -ing.", "deny + -ing."], why: ["He **denied taking** the money.", "He **denied taking** the money."], tr: "He denied taking the money." },
        { id: "rv-e6-q4", kind: "translate", prompt: "Men kechikkanim uchun uzr soʻradim.", accepted: ["I apologised for being late.", "I apologized for being late.", "I apologised for coming late.", "I apologized for coming late."], hint: ["apologise for + -ing.", "apologise for + -ing."], why: ["I **apologised for being** late.", "I **apologised for being** late."], tr: "I apologised for being late." },
      ],
    },
    {
      id: "rv-e7",
      title: ["Mixed practice", "Aralash mashq"],
      instr: ["Type the right form of the verb in brackets.", "Qavsdagi feʼlning toʻgʻri shaklini yozing."],
      questions: [
        { id: "rv-e7-q1", kind: "type", prompt: "The manager threatened ___ (call) the police.", accepted: ["to call"], hint: ["threaten + to + verb.", "threaten + to + feʼl."], why: ["threatened **to call**.", "threatened **to call**."], tr: "Menejer politsiya chaqirish bilan qoʻrqitdi." },
        { id: "rv-e7-q2", kind: "type", prompt: "I recommend ___ (visit) Samarkand in spring.", accepted: ["visiting"], hint: ["recommend + -ing.", "recommend + -ing."], why: ["recommend **visiting**.", "recommend **visiting**."], tr: "Samarqandga bahorda borishni tavsiya qilaman." },
        { id: "rv-e7-q3", kind: "type", prompt: "She persuaded her parents ___ (let) her go on the trip.", accepted: ["to let"], hint: ["persuade sb + to + verb.", "persuade sb + to + feʼl."], why: ["persuaded her parents **to let**.", "persuaded her parents **to let**."], tr: "U ota-onasini sayohatga borishga ruxsat berishga koʻndirdi." },
        { id: "rv-e7-q4", kind: "type", prompt: "He admitted ___ (not do) his homework.", accepted: ["not doing", "not having done"], hint: ["Negative -ing: not + -ing.", "Inkor -ing: not + -ing."], why: ["admitted **not doing**.", "admitted **not doing**."], tr: "U uy vazifasini qilmaganini tan oldi." },
        { id: "rv-e7-q5", kind: "type", prompt: "They encouraged me ___ (enter) the competition.", accepted: ["to enter"], hint: ["encourage sb + to + verb.", "encourage sb + to + feʼl."], why: ["encouraged me **to enter**.", "encouraged me **to enter**."], tr: "Ular meni musobaqaga qatnashishga undashdi." },
        { id: "rv-e7-q6", kind: "type", prompt: "She blamed her brother for ___ (break) her phone.", accepted: ["breaking", "having broken"], hint: ["After *for*.", "*for* dan keyin."], why: ["for **breaking**.", "for **breaking**."], tr: "U telefonini sindirgani uchun ukasini aybladi." },
      ],
    },
  ],
};
