import type { Lesson } from "../../lib/types";

/* B1 · Lesson 11 · Modal verbs: can, could, must, have to, should, may, might.
   Written to the standard of the owner-approved Past Simple sample (plan/samples/b1-05-past-simple.md). */

export const lesson: Lesson = {
  id: "modal-verbs",
  n: 11,
  title: ["Modal verbs: can, must, have to, should, might", "Modal feʼllar: can, must, have to, should, might"],
  summary: [
    "Talk about ability, rules, advice and possibility: *I can swim*, *You must wear a uniform*, *You should rest*, *It might rain*.",
    "Qobiliyat, qoidalar, maslahat va ehtimollik haqida gapirishni oʻrganasiz: *I can swim*, *You must wear a uniform*, *You should rest*, *It might rain*.",
  ],

  glossary: {
    "modal verb": "modal feʼl",
    ability: "qobiliyat",
    permission: "ruxsat",
    obligation: "majburiyat",
    necessary: "zarur",
    advice: "maslahat",
    possibility: "ehtimollik",
    prohibition: "taqiq",
    polite: "odobli, xushmuomala",
    rule: "qoida",
    allowed: "ruxsat berilgan",
    certain: "aniq, ishonchli",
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
            ["modal verb", "modal feʼl"],
            ["ability", "qobiliyat"],
            ["obligation", "majburiyat"],
            ["advice", "maslahat"],
            ["possibility", "ehtimollik"],
          ],
        },
        {
          t: "p",
          en: "**Modal verbs** are small helper verbs that change the meaning of the main verb. They tell us if something is **possible**, **necessary**, **a good idea** or **allowed**. In Uzbek we often use endings or words like *-a olmoq, kerak, -sa boʻladi, -ish shart*.",
          uz: "**Modal feʼllar** – asosiy feʼlning maʼnosini oʻzgartiradigan kichik yordamchi feʼllar. Ular biror narsa **mumkinmi**, **zarurmi**, **yaxshi fikrmi** yoki **ruxsat etilganmi** ekanini bildiradi. Oʻzbek tilida biz koʻpincha *-a olmoq, kerak, -sa boʻladi, -ish shart* kabi qoʻshimcha va soʻzlardan foydalanamiz.",
        },
        {
          t: "table",
          caption: ["The main modal verbs", "Asosiy modal feʼllar"],
          head: ["Modal", "Job", "Example", "🇺🇿"],
          rows: [
            ["**can**", "ability, permission", "I **can** swim.", "Suzishni bilaman / Suza olaman."],
            ["**could**", "past ability, polite request", "**Could** you help me?", "Yordam bera olasizmi?"],
            ["**must**", "strong obligation (from the speaker)", "I **must** study tonight.", "Bugun kechqurun oʻqishim shart."],
            ["**have to**", "obligation (a rule from outside)", "We **have to** wear a uniform.", "Forma kiyishimiz kerak."],
            ["**should**", "advice", "You **should** sleep more.", "Koʻproq uxlashing kerak."],
            ["**may / might**", "possibility (maybe)", "It **might** rain.", "Yomgʻir yogʻishi mumkin."],
          ],
        },
        {
          t: "example",
          en: "My little brother **can** read, but he **can't** write yet.",
          uz: "Ukam oʻqiy oladi, lekin hali yoza olmaydi.",
          why: [
            "**can / can't** = ability: what someone is able to do.",
            "**can / can't** = qobiliyat: kimdir nima qila olishi.",
          ],
        },
        {
          t: "example",
          en: "You **should** drink more water. It's very hot today.",
          uz: "Koʻproq suv ichishing kerak. Bugun juda issiq.",
          why: [
            "**should** = advice: it's a good idea, but you don't *have to*.",
            "**should** = maslahat: bu yaxshi fikr, lekin majburiy emas.",
          ],
        },
      ],
    },

    /* ───────────── 2. How it's built ───────────── */
    {
      id: "built",
      title: ["How it's built: the 3 rules of modals", "Qanday tuziladi: modallarning 3 qoidasi"],
      blocks: [
        {
          t: "words",
          items: [
            ["base form (V1)", "feʼlning 1-shakli"],
            ["helper verb", "yordamchi feʼl"],
          ],
        },
        {
          t: "formula",
          title: ["The formula", "Formula"],
          rows: [
            { form: "+", formula: "Subject + **modal** + **V1** + the rest", example: "She **can speak** three languages.", uz: "Ega + modal + V1 + qolgan qism" },
          ],
        },
        {
          t: "steps",
          title: ["The 3 rules of modal verbs", "Modal feʼllarning 3 qoidasi"],
          en: [
            "**No -s** for he / she / it: *She **can** swim.* (not ~~She cans~~)",
            "**V1 after the modal, no *to***: *You **must go**.* (not ~~must to go~~, not ~~must goes~~)",
            "**No do / does / did**: the modal makes its own negative and question: *I **can't**. **Can** you…?*",
          ],
          uz: [
            "he / she / it uchun **-s yoʻq**: *She can swim.* (~~She cans~~ emas)",
            "**Modaldan keyin V1, *to* yoʻq**: *You must go.* (~~must to go~~ ham, ~~must goes~~ ham emas)",
            "**do / does / did yoʻq**: modal inkor va soʻroqni oʻzi yasaydi: *I can't. Can you…?*",
          ],
        },
        {
          t: "table",
          head: ["Subject", "can", "should", "must"],
          rows: [
            ["I / you / we / they", "I **can** go", "you **should** go", "we **must** go"],
            ["he / she / it", "he **can** go", "she **should** go", "it **must** go"],
          ],
        },
        {
          t: "note",
          tone: "warn",
          en: "**have to is different!** It's not a real modal. It changes like a normal verb: *I **have to**, she **has to**,* and it uses *do / does / did*: *She **doesn't have to**. **Do** you **have to**…?*",
          uz: "**have to boshqacha!** U haqiqiy modal emas. Oddiy feʼl kabi oʻzgaradi: *I have to, she has to*, va *do / does / did* dan foydalanadi: *She doesn't have to. Do you have to…?*",
        },
      ],
    },

    /* ───────────── 3. Positive → Negative → Question ───────────── */
    {
      id: "forms",
      title: ["Positive → Negative → Question", "Darak → Inkor → Soʻroq"],
      blocks: [
        {
          t: "words",
          items: [
            ["positive", "darak gap"],
            ["negative", "inkor gap"],
            ["question", "soʻroq gap"],
          ],
        },
        {
          t: "table",
          caption: ["Real modals: can, should, must, might", "Haqiqiy modallar: can, should, must, might"],
          head: ["", "Formula", "Example"],
          rows: [
            ["➕", "Subject + modal + V1", "You **should** go."],
            ["➖", "Subject + modal + **not** + V1", "You **shouldn't** go. / I **can't** go."],
            ["❓", "**Modal** + subject + V1?", "**Should** I go? / **Can** you go?"],
            ["Short answer", "Yes, you **should**. / No, I **can't**.", ""],
          ],
        },
        {
          t: "table",
          caption: ["Short negative forms", "Qisqa inkor shakllar"],
          head: ["Long", "Short"],
          rows: [
            ["cannot", "**can't**"],
            ["could not", "**couldn't**"],
            ["should not", "**shouldn't**"],
            ["must not", "**mustn't** (the first *t* is silent: *masnt*)"],
            ["might not", "might not (*mightn't* is rare)"],
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "**cannot** is written as **one word**. ~~can not~~ is rare.",
          uz: "**cannot** **bitta soʻz** qilib yoziladi. ~~can not~~ kam uchraydi.",
        },
        {
          t: "table",
          caption: ["have to (like a normal verb)", "have to (oddiy feʼl kabi)"],
          head: ["", "Example"],
          rows: [
            ["➕", "She **has to** get up early."],
            ["➖", "She **doesn't have to** get up early."],
            ["❓", "**Does** she **have to** get up early?"],
            ["Past", "She **had to** get up early yesterday."],
          ],
        },
        {
          t: "steps",
          title: ["Step by step: a question with can", "Qadamma-qadam: can bilan savol"],
          en: [
            "Take the positive: *Aziz **can** play the guitar.*",
            "Move **can** to the front: ***Can** Aziz play the guitar?*",
            "The verb stays V1. No *does*!",
          ],
          uz: [
            "Darak gapni oling: *Aziz can play the guitar.*",
            "**can** ni boshiga chiqaring: *Can Aziz play the guitar?*",
            "Feʼl V1 boʻlib qoladi. *does* yoʻq!",
          ],
        },
      ],
    },

    /* ───────────── 4. More: requests, permission, the past ───────────── */
    {
      id: "more",
      title: ["Requests, permission and the past", "Iltimos, ruxsat va oʻtgan zamon"],
      blocks: [
        {
          t: "words",
          items: [
            ["request", "iltimos"],
            ["permission", "ruxsat"],
            ["polite", "odobli, xushmuomala"],
          ],
        },
        {
          t: "table",
          caption: ["Asking: from friendly to very polite", "Soʻrash: doʻstonadan juda odobligacha"],
          head: ["Job", "Friendly", "More polite"],
          rows: [
            ["Ask someone to do something", "**Can** you open the door?", "**Could** you open the door, please?"],
            ["Ask for permission", "**Can** I use your phone?", "**May** I / **Could** I use your phone?"],
          ],
        },
        {
          t: "example",
          en: "**Could** you speak more slowly, please?",
          uz: "Sekinroq gapira olasizmi, iltimos?",
          why: [
            "Here *could* is not the past. It's just a **more polite** *can*. Good for teachers and older people.",
            "Bu yerda *could* oʻtgan zamon emas. Bu shunchaki **odobliroq** *can*. Oʻqituvchilar va kattalar bilan gaplashish uchun mos.",
          ],
        },
        {
          t: "example",
          en: "**May** I come in?",
          uz: "Kirsam maylimi?",
          why: [
            "**May I…?** = very polite permission. Great for school: *May I go out?*",
            "**May I…?** = juda odobli ruxsat soʻrash. Maktab uchun juda mos: *May I go out?*",
          ],
        },
        {
          t: "table",
          caption: ["Modals in the past", "Oʻtgan zamondagi modallar"],
          head: ["Present", "Past", "Example"],
          rows: [
            ["can", "**could**", "I **could** swim when I was six."],
            ["can't", "**couldn't**", "I **couldn't** sleep last night."],
            ["must / have to", "**had to**", "We **had to** wait for an hour."],
            ["don't have to", "**didn't have to**", "I **didn't have to** pay."],
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**must has no past form.** For a past obligation use **had to**: *Yesterday I **had to** clean my room.* (not ~~I musted~~).",
          uz: "**must ning oʻtgan zamon shakli yoʻq.** Oʻtmishdagi majburiyat uchun **had to** ishlating: *Yesterday I had to clean my room.* (~~I musted~~ emas).",
        },
      ],
    },

    /* ───────────── 5. Exceptions: mustn't vs don't have to ───────────── */
    {
      id: "exceptions",
      title: ["⚠️ The big trap: mustn't vs don't have to", "⚠️ Katta tuzoq: mustn't va don't have to"],
      blocks: [
        {
          t: "words",
          items: [
            ["prohibition", "taqiq"],
            ["necessary", "zarur"],
            ["allowed", "ruxsat berilgan"],
          ],
        },
        {
          t: "p",
          en: "In the positive, *must* and *have to* are almost the same. But in the **negative** they are **completely different**!",
          uz: "Darak gapda *must* va *have to* deyarli bir xil. Lekin **inkor** gapda ular **butunlay boshqacha**!",
        },
        {
          t: "table",
          head: ["", "Meaning", "Example", "🇺🇿"],
          rows: [
            ["**mustn't**", "it's **forbidden**: don't do it!", "You **mustn't** use phones in the exam.", "Imtihonda telefon ishlatish mumkin emas (taqiqlangan)."],
            ["**don't have to**", "it's **not necessary**: you can if you want", "You **don't have to** come on Saturday.", "Shanba kuni kelishing shart emas (xohlasang kelaver)."],
          ],
        },
        {
          t: "example",
          en: "You **mustn't** touch that. It's hot!",
          uz: "Unga tegma. U issiq!",
          why: [
            "**mustn't** = a stop sign. It's dangerous or against the rules.",
            "**mustn't** = toʻxtash belgisi. Bu xavfli yoki qoidaga zid.",
          ],
        },
        {
          t: "example",
          en: "It's Sunday tomorrow. I **don't have to** get up early.",
          uz: "Ertaga yakshanba. Erta turishim shart emas.",
          why: [
            "**don't have to** = there's no need. I can get up early if I want, but nobody makes me.",
            "**don't have to** = zarurat yoʻq. Xohlasam erta turaman, lekin hech kim majburlamaydi.",
          ],
        },
        {
          t: "p",
          en: "**must vs have to (positive).** *must* is often the **speaker's own** feeling: *I **must** call Grandma. I miss her.* *have to* is often a **rule from outside**: *I **have to** wear a uniform at school.* (the school says so). At B1, both are fine in most sentences.",
          uz: "**must va have to (darak gap).** *must* koʻpincha **gapiruvchining oʻz** hissi: *I must call Grandma. I miss her.* *have to* koʻpincha **tashqaridan kelgan qoida**: *I have to wear a uniform at school.* (maktab shunday deydi). B1 darajasida koʻp gaplarda ikkalasi ham toʻgʻri.",
        },
        {
          t: "p",
          en: "**must for being sure.** *must* can also mean 'I'm sure it's true': *You've worked all day. You **must** be tired.* The opposite is **can't**: *That **can't** be Aziz. He's in Moscow.*",
          uz: "**Ishonch uchun must.** *must* 'bu toʻgʻri ekaniga ishonaman' maʼnosini ham beradi: *You've worked all day. You must be tired.* Teskarisi – **can't**: *That can't be Aziz. He's in Moscow.*",
        },
      ],
    },

    /* ───────────── 6. When we use it ───────────── */
    {
      id: "use",
      title: ["When we use each one", "Qaysi birini qachon ishlatamiz"],
      blocks: [
        {
          t: "table",
          head: ["I want to say…", "Use", "Example"],
          rows: [
            ["I'm able to", "**can / could**", "She **can** run 5 km."],
            ["It's allowed / Is it allowed?", "**can / may**", "**Can** I sit here?"],
            ["It's necessary", "**must / have to**", "I **have to** finish this today."],
            ["It's forbidden", "**mustn't / can't**", "You **can't** park here."],
            ["It's not necessary", "**don't have to**", "You **don't have to** bring anything."],
            ["It's a good idea", "**should**", "You **should** see a doctor."],
            ["It's a bad idea", "**shouldn't**", "You **shouldn't** eat so much sugar."],
            ["Maybe (50%)", "**may / might / could**", "I **might** go to the party."],
          ],
        },
        {
          t: "example",
          en: "– I have a terrible toothache. – You **should** go to the dentist.",
          uz: "– Tishim qattiq ogʻriyapti. – Tish shifokoriga borishing kerak.",
          why: ["Advice → **should**.", "Maslahat → **should**."],
        },
        {
          t: "example",
          en: "I'm not sure. I **might** go to the cinema, or I **might** stay at home.",
          uz: "Aniq bilmayman. Kinoga borishim ham, uyda qolishim ham mumkin.",
          why: [
            "**might** = maybe (50%). *may* is the same, a little more formal.",
            "**might** = balki (50%). *may* ham xuddi shunday, biroz rasmiyroq.",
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
          head: ["Signal", "Often with", "Example"],
          rows: [
            ["I think / I don't think", "should", "I think you **should** apologise."],
            ["maybe / perhaps / I'm not sure", "might / may", "Perhaps it **might** snow."],
            ["the rules / the law / at school", "have to / mustn't", "At school we **have to** stand up when the teacher comes in."],
            ["please / excuse me", "could / may", "Excuse me, **could** you…?"],
            ["when I was … / last year", "could / had to", "When I was five, I **couldn't** read."],
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "**ought to** = should (more formal, rare in speaking): *You **ought to** rest.* You will see it in books; you can use *should* instead.",
          uz: "**ought to** = should (rasmiyroq, ogʻzaki nutqda kam): *You ought to rest.* Uni kitoblarda koʻrasiz; oʻrniga *should* ishlatsangiz boʻladi.",
        },
      ],
    },

    /* ───────────── 8. English vs Uzbek ───────────── */
    {
      id: "uzbek",
      title: ["English vs Uzbek", "Ingliz tili va oʻzbek tili"],
      blocks: [
        {
          t: "words",
          items: [
            ["ending", "qoʻshimcha"],
          ],
        },
        {
          t: "table",
          head: ["Uzbek", "English", "Careful"],
          rows: [
            ["suz**a olaman** / suzishni **bilaman**", "I **can** swim.", "*bilaman* here = *can*, not ~~I know swim~~."],
            ["borishim **kerak**", "I **have to** / **must** go.", "*kerak* = need / have to."],
            ["borishing **kerak** (maslahat)", "You **should** go.", "When *kerak* is advice → **should**."],
            ["borish**ing shart emas**", "You **don't have to** go.", "*shart emas* = don't have to, NOT mustn't."],
            ["bor**ish mumkin emas**", "You **mustn't** / **can't** go.", "*mumkin emas* = forbidden."],
            ["yomgʻir yogʻ**ishi mumkin**", "It **might** rain.", "*mumkin* = possibility → might / may."],
          ],
        },
        {
          t: "p",
          en: "**kerak has two meanings.** Uzbek *kerak* can be **necessary** (*Pasport olib kelishing kerak* → *You **have to** bring your passport*) or just **advice** (*Dam olishing kerak* → *You **should** rest*). Ask yourself: is it a rule, or a friendly idea?",
          uz: "**kerak ning ikki maʼnosi bor.** Oʻzbekcha *kerak* **zarurat** (*Pasport olib kelishing kerak* → *You have to bring your passport*) yoki shunchaki **maslahat** (*Dam olishing kerak* → *You should rest*) boʻlishi mumkin. Oʻzingizdan soʻrang: bu qoidami yoki doʻstona fikrmi?",
        },
        {
          t: "p",
          en: "**mumkin also has two meanings.** *Kirsam mumkinmi?* = permission → ***Can / May** I come in?* *Ertaga yomgʻir yogʻishi mumkin* = possibility → *It **might** rain tomorrow.*",
          uz: "**mumkin ning ham ikki maʼnosi bor.** *Kirsam mumkinmi?* = ruxsat → *Can / May I come in?* *Ertaga yomgʻir yogʻishi mumkin* = ehtimollik → *It might rain tomorrow.*",
        },
      ],
    },

    /* ───────────── 9. Common mistakes ───────────── */
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Keng tarqalgan xatolar va ular nega xato"],
      blocks: [
        { t: "mistake", wrong: "She cans speak English.", right: "She **can** speak English.", why: ["Modals never take *-s*.", "Modallar hech qachon *-s* olmaydi."] },
        { t: "mistake", wrong: "You must to wear a helmet.", right: "You must **wear** a helmet.", why: ["No *to* after a modal (but *have to* has *to*).", "Modaldan keyin *to* yoʻq (lekin *have to* da *to* bor)."] },
        { t: "mistake", wrong: "Do you can help me?", right: "**Can** you help me?", why: ["Modals make their own questions. No *do*.", "Modallar soʻroqni oʻzi yasaydi. *do* yoʻq."] },
        { t: "mistake", wrong: "You mustn't come tomorrow. It's a holiday, so there are no lessons.", right: "You **don't have to** come tomorrow.", why: ["Not necessary ≠ forbidden. → **don't have to**.", "Shart emas ≠ taqiqlangan. → **don't have to**."] },
        { t: "mistake", wrong: "She don't have to work on Sundays.", right: "She **doesn't** have to work on Sundays.", why: ["*have to* is a normal verb: she → **doesn't**.", "*have to* – oddiy feʼl: she → **doesn't**."] },
        { t: "mistake", wrong: "Yesterday I must stay at home.", right: "Yesterday I **had to** stay at home.", why: ["*must* has no past → **had to**.", "*must* ning oʻtgan zamoni yoʻq → **had to**."] },
        { t: "mistake", wrong: "I can to play the piano.", right: "I can **play** the piano.", why: ["can + V1, no *to*.", "can + V1, *to* yoʻq."] },
      ],
    },

    /* ───────────── 10. Summary ───────────── */
    {
      id: "summary",
      title: ["Summary: cheat sheet", "Xulosa: qisqa eslatma"],
      blocks: [
        {
          t: "table",
          head: ["Modal", "Meaning", "Negative", "Past"],
          rows: [
            ["can", "ability, permission", "can't", "could / couldn't"],
            ["could", "polite request, maybe", "couldn't", "—"],
            ["must", "strong obligation, sure", "mustn't = forbidden", "had to"],
            ["have to", "obligation (rule)", "don't have to = not necessary", "had to"],
            ["should", "advice", "shouldn't", "—"],
            ["may / might", "maybe, polite permission", "may not / might not", "—"],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "Modal + V1. No *-s*, no *to*.",
            "No *do / does / did* with real modals.",
            "*have to* is a normal verb: *has to, doesn't have to, had to*.",
            "*mustn't* = forbidden. *don't have to* = not necessary.",
            "*kerak* as advice → **should**. *mumkin* as maybe → **might**.",
          ],
          uz: [
            "Modal + V1. *-s* yoʻq, *to* yoʻq.",
            "Haqiqiy modallar bilan *do / does / did* yoʻq.",
            "*have to* – oddiy feʼl: *has to, doesn't have to, had to*.",
            "*mustn't* = taqiqlangan. *don't have to* = shart emas.",
            "Maslahat maʼnosidagi *kerak* → **should**. Ehtimol maʼnosidagi *mumkin* → **might**.",
          ],
        },
      ],
    },
  ],

  exercises: [
    /* ───────────── Exercise 1 ───────────── */
    {
      id: "mv-e1",
      title: ["can, can't, could, couldn't", "can, can't, could, couldn't"],
      instr: ["Choose the right answer.", "Toʻgʻri javobni tanlang."],
      questions: [
        { id: "mv-e1-q1", kind: "choose", prompt: "My grandmother ___ use a smartphone very well. She sends us videos every day.", options: ["can", "can't", "couldn't"], accepted: ["can"], hint: ["She sends videos every day: is she able to?", "U har kuni video yuboradi: u buni qila oladimi?"], why: ["Ability now → **can**.", "Hozirgi qobiliyat → **can**."], tr: "Buvim smartfonni juda yaxshi ishlata oladi. U har kuni bizga video yuboradi." },
        { id: "mv-e1-q2", kind: "choose", prompt: "I ___ swim when I was five, but now I can.", options: ["couldn't", "can't", "mustn't"], accepted: ["couldn't"], hint: ["*when I was five* = the past.", "*when I was five* = oʻtmish."], why: ["Past ability (negative) → **couldn't**.", "Oʻtmishdagi qobiliyat (inkor) → **couldn't**."], tr: "Besh yoshimda suza olmasdim, lekin hozir suza olaman." },
        { id: "mv-e1-q3", kind: "choose", prompt: "___ you pass me the salt, please?", options: ["Could", "Must", "Should"], accepted: ["Could", "Can"], hint: ["A polite request.", "Odobli iltimos."], why: ["Polite request → **Could** you…?", "Odobli iltimos → **Could** you…?"], tr: "Tuzni uzatib yubora olasizmi, iltimos?" },
        { id: "mv-e1-q4", kind: "choose", prompt: "I'm sorry, I ___ come to your party. I'm ill.", options: ["can't", "can", "could"], accepted: ["can't"], hint: ["I'm ill: am I able to come?", "Men kasalman: kela olamanmi?"], why: ["Not able → **can't**.", "Qila olmaslik → **can't**."], tr: "Kechirasan, ziyofatingga kela olmayman. Kasalman." },
        { id: "mv-e1-q5", kind: "choose", prompt: "___ I go to the toilet, please? (to a teacher)", options: ["May", "Must", "Should"], accepted: ["May", "Can", "Could"], hint: ["Very polite permission.", "Juda odobli ruxsat soʻrash."], why: ["Polite permission → **May I…?**", "Odobli ruxsat → **May I…?**"], tr: "Hojatxonaga chiqsam maylimi?" },
      ],
    },

    /* ───────────── Exercise 2 ───────────── */
    {
      id: "mv-e2",
      title: ["must, have to, mustn't, don't have to", "must, have to, mustn't, don't have to"],
      instr: ["Choose the right answer. Think: forbidden or not necessary?", "Toʻgʻri javobni tanlang. Oʻylang: taqiqlanganmi yoki shart emasmi?"],
      questions: [
        { id: "mv-e2-q1", kind: "choose", prompt: "You ___ smoke in the hospital. It's against the rules.", options: ["mustn't", "don't have to", "should"], accepted: ["mustn't"], hint: ["*against the rules* = forbidden.", "*against the rules* = taqiqlangan."], why: ["Forbidden → **mustn't**.", "Taqiqlangan → **mustn't**."], tr: "Kasalxonada chekish mumkin emas. Bu qoidaga zid." },
        { id: "mv-e2-q2", kind: "choose", prompt: "The museum is free. You ___ pay.", options: ["don't have to", "mustn't", "can't"], accepted: ["don't have to"], hint: ["It's free: is paying forbidden or just not necessary?", "U bepul: toʻlash taqiqlanganmi yoki shunchaki shart emasmi?"], why: ["Not necessary → **don't have to**.", "Shart emas → **don't have to**."], tr: "Muzey bepul. Toʻlashingiz shart emas." },
        { id: "mv-e2-q3", kind: "choose", prompt: "Drivers ___ stop at a red light.", options: ["have to", "don't have to", "might"], accepted: ["have to", "must"], hint: ["It's the law.", "Bu qonun."], why: ["A rule → **have to**.", "Qoida → **have to**."], tr: "Haydovchilar qizil chiroqda toʻxtashi shart." },
        { id: "mv-e2-q4", kind: "choose", prompt: "My brother ___ wear a uniform at his school. He can wear jeans.", options: ["doesn't have to", "mustn't", "doesn't must"], accepted: ["doesn't have to"], hint: ["He can wear jeans: so the uniform is not necessary.", "U jinsi kiyishi mumkin: demak forma shart emas."], why: ["Not necessary → **doesn't have to** (he → *doesn't*).", "Shart emas → **doesn't have to** (he → *doesn't*)."], tr: "Akam maktabida forma kiyishi shart emas. U jinsi kiyishi mumkin." },
        { id: "mv-e2-q5", kind: "choose", prompt: "You ___ tell anyone. It's a secret!", options: ["mustn't", "don't have to", "couldn't"], accepted: ["mustn't"], hint: ["It's a secret: telling is not OK.", "Bu sir: aytish mumkin emas."], why: ["Forbidden → **mustn't**.", "Taqiqlangan → **mustn't**."], tr: "Hech kimga aytmasligingiz kerak. Bu sir!" },
        { id: "mv-e2-q6", kind: "choose", prompt: "Yesterday we ___ walk home because there were no buses.", options: ["had to", "must", "have to"], accepted: ["had to"], hint: ["*Yesterday* = the past. Does *must* have a past form?", "*Yesterday* = oʻtmish. *must* ning oʻtgan zamon shakli bormi?"], why: ["Past obligation → **had to**.", "Oʻtmishdagi majburiyat → **had to**."], tr: "Kecha avtobus boʻlmagani uchun uyga piyoda borishga majbur boʻldik." },
      ],
    },

    /* ───────────── Exercise 3 ───────────── */
    {
      id: "mv-e3",
      title: ["Give advice with should / shouldn't", "should / shouldn't bilan maslahat bering"],
      instr: ["Type should or shouldn't + the verb in brackets.", "should yoki shouldn't + qavs ichidagi feʼlni yozing."],
      questions: [
        { id: "mv-e3-q1", kind: "type", prompt: "You look tired. You ___ (go) to bed early.", accepted: ["should go"], hint: ["Good idea or bad idea?", "Yaxshi fikrmi yoki yomonmi?"], why: ["Good idea → **should go**.", "Yaxshi fikr → **should go**."], tr: "Charchagan koʻrinasan. Erta yotishing kerak." },
        { id: "mv-e3-q2", kind: "type", prompt: "You ___ (eat) so many sweets. They're bad for your teeth.", accepted: ["shouldn't eat", "should not eat"], hint: ["*bad for your teeth* → good idea or bad idea?", "*bad for your teeth* → yaxshi fikrmi yoki yomonmi?"], why: ["Bad idea → **shouldn't eat**.", "Yomon fikr → **shouldn't eat**."], tr: "Buncha koʻp shirinlik yemasliging kerak. Ular tishlaringga zarar." },
        { id: "mv-e3-q3", kind: "type", prompt: "He ___ (practise) speaking every day if he wants to pass IELTS.", accepted: ["should practise", "should practice"], hint: ["Advice for *he*: is there *-s* on the modal?", "*he* uchun maslahat: modalga *-s* qoʻshiladimi?"], why: ["**should practise** (no -s on *should*).", "**should practise** (*should* ga -s qoʻshilmaydi)."], tr: "Agar IELTS dan oʻtmoqchi boʻlsa, u har kuni gapirishni mashq qilishi kerak." },
        { id: "mv-e3-q4", kind: "type", prompt: "You ___ (play) games until 2 am. You have school tomorrow.", accepted: ["shouldn't play", "should not play"], hint: ["School tomorrow → good idea?", "Ertaga maktab → yaxshi fikrmi?"], why: ["Bad idea → **shouldn't play**.", "Yomon fikr → **shouldn't play**."], tr: "Tungi soat 2 gacha oʻyin oʻynamasliging kerak. Ertaga maktabga borasan." },
        { id: "mv-e3-q5", kind: "full", prompt: "Make a question: I / should / take / an umbrella", accepted: ["Should I take an umbrella?"], hint: ["Move *should* to the front.", "*should* ni boshiga chiqaring."], why: ["**Should I take** an umbrella?", "**Should I take** an umbrella?"], tr: "Soyabon olsammikan?" },
      ],
    },

    /* ───────────── Exercise 4 ───────────── */
    {
      id: "mv-e4",
      title: ["might, may, must (sure), can't (sure)", "might, may, must (ishonch), can't (ishonch)"],
      instr: ["Choose the best answer.", "Eng toʻgʻri javobni tanlang."],
      questions: [
        { id: "mv-e4-q1", kind: "choose", prompt: "Take a jacket. It ___ get cold later.", options: ["might", "must", "can't"], accepted: ["might", "may", "could"], hint: ["Maybe, not sure.", "Balki, aniq emas."], why: ["Possibility → **might**.", "Ehtimollik → **might**."], tr: "Kurtka ol. Keyinroq sovuq boʻlishi mumkin." },
        { id: "mv-e4-q2", kind: "choose", prompt: "You haven't eaten all day. You ___ be hungry!", options: ["must", "might not", "can't"], accepted: ["must"], hint: ["I'm almost sure.", "Men deyarli ishonaman."], why: ["Sure it's true → **must** be.", "Toʻgʻriligiga ishonch → **must** be."], tr: "Kun boʻyi hech narsa yemading. Qorning och boʻlsa kerak!" },
        { id: "mv-e4-q3", kind: "choose", prompt: "That ___ be Malika. She's in London this week.", options: ["can't", "must", "might"], accepted: ["can't"], hint: ["I'm sure it's NOT her.", "Men bu u EMASligiga ishonaman."], why: ["Sure it's not true → **can't** be.", "Toʻgʻri emasligiga ishonch → **can't** be."], tr: "Bu Malika boʻlishi mumkin emas. U bu hafta Londonda." },
        { id: "mv-e4-q4", kind: "choose", prompt: "I'm not sure about the weekend. We ___ visit my uncle.", options: ["may", "must", "have to"], accepted: ["may", "might"], hint: ["*I'm not sure*.", "*I'm not sure* (aniq emas)."], why: ["Not sure → **may** / might.", "Aniq emas → **may** / might."], tr: "Dam olish kunlari haqida aniq bilmayman. Amakimnikiga borishimiz mumkin." },
        { id: "mv-e4-q5", kind: "choose", prompt: "Aziz has been running for two hours. He ___ be very tired.", options: ["must", "can't", "mustn't"], accepted: ["must"], hint: ["Two hours of running: are you almost sure?", "Ikki soat yugurish: deyarli ishonasizmi?"], why: ["Almost sure it's true → **must** be.", "Toʻgʻriligiga deyarli ishonch → **must** be."], tr: "Aziz ikki soatdan beri yuguryapti. U juda charchagan boʻlsa kerak." },
        { id: "mv-e4-q6", kind: "choose", prompt: "Take your phone. Your mum ___ call you.", options: ["might", "must", "has to"], accepted: ["might", "may", "could"], hint: ["Maybe she will, maybe not.", "Balki qoʻngʻiroq qiladi, balki yoʻq."], why: ["Possibility → **might** call.", "Ehtimollik → **might** call."], tr: "Telefoningni ol. Onang qoʻngʻiroq qilishi mumkin." },
      ],
    },

    /* ───────────── Exercise 5 ───────────── */
    {
      id: "mv-e5",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one. For 'right or wrong', choose.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing. 'Toʻgʻri yoki xato' savollarida tanlang."],
      questions: [
        { id: "mv-e5-q1", kind: "mistake", prompt: "My sister cans cook very well.", badIndex: 2, accepted: ["can"], hint: ["Do modals take *-s*?", "Modallar *-s* oladimi?"], why: ["No *-s*: **can**.", "*-s* yoʻq: **can**."], tr: "Opam juda yaxshi ovqat pishira oladi." },
        { id: "mv-e5-q2", kind: "mistake", prompt: "She should goes to bed earlier.", badIndex: 2, accepted: ["go"], hint: ["After *should*: which form of the verb? Does it take *-s*?", "*should* dan keyin feʼlning qaysi shakli keladi? Unga *-s* qoʻshiladimi?"], why: ["should + **V1**: *She should go to bed earlier.*", "should + **V1**: *She should go to bed earlier.*"], tr: "U ertaroq yotishi kerak." },
        { id: "mv-e5-q3", kind: "mistake", prompt: "He don't have to wear glasses.", badIndex: 1, accepted: ["doesn't"], hint: ["*have to* is a normal verb. *he* + ?", "*have to* – oddiy feʼl. *he* + ?"], why: ["he → **doesn't** have to.", "he → **doesn't** have to."], tr: "U koʻzoynak taqishi shart emas." },
        { id: "mv-e5-q4", kind: "mistake", prompt: "Last year I must study for my exams every night.", badIndex: 3, accepted: ["had to"], hint: ["*Last year* = past. *must* has no past form.", "*Last year* = oʻtmish. *must* ning oʻtgan zamon shakli yoʻq."], why: ["Past → **had to**.", "Oʻtmish → **had to**."], tr: "Oʻtgan yili har kecha imtihonlarga tayyorlanishim kerak edi." },
        { id: "mv-e5-q5", kind: "rightwrong", prompt: "Can you speak more slowly, please?", accepted: ["right"], hint: ["*Can* at the front + V1?", "Boshida *Can* + V1?"], why: ["**Can** you + **speak**? Correct (*Could* is more polite).", "**Can** you + **speak**? Toʻgʻri (*Could* odobliroq)."], tr: "Sekinroq gapira olasizmi, iltimos?" },
        { id: "mv-e5-q6", kind: "rightwrong", prompt: "Does she can play chess?", accepted: ["wrong"], hint: ["Does *can* need *does*?", "*can* ga *does* kerakmi?"], why: ["No *does* with *can*: ***Can** she play chess?*", "*can* bilan *does* yoʻq: *Can she play chess?*"], tr: "U shaxmat oʻynay oladimi?" },
      ],
    },

    /* ───────────── Exercise 6 ───────────── */
    {
      id: "mv-e6",
      title: ["Word order", "Soʻz tartibi"],
      instr: ["Put the words in the right order.", "Soʻzlarni toʻgʻri tartibda joylashtiring."],
      questions: [
        { id: "mv-e6-q1", kind: "order", prompt: "help / you / could / me / please", words: ["help", "you", "could", "me", "please"], accepted: ["Could you help me please?", "Could you help me, please?", "Could you please help me?"], hint: ["A question: the modal comes first.", "Soʻroq: modal birinchi keladi."], why: ["**Could you help me, please?**", "**Could you help me, please?**"], tr: "Menga yordam bera olasizmi, iltimos?" },
        { id: "mv-e6-q2", kind: "order", prompt: "have / do / to / we / today / go", words: ["have", "do", "to", "we", "today", "go"], accepted: ["Do we have to go today?"], hint: ["*have to* uses *do* in questions.", "*have to* soʻroqda *do* ishlatadi."], why: ["**Do we have to go today?**", "**Do we have to go today?**"], tr: "Bugun borishimiz shartmi?" },
        { id: "mv-e6-q3", kind: "order", prompt: "might / tomorrow / it / snow", words: ["might", "tomorrow", "it", "snow"], accepted: ["It might snow tomorrow.", "Tomorrow it might snow."], hint: ["Subject + modal + V1 + time.", "Ega + modal + V1 + vaqt."], why: ["**It might snow tomorrow.**", "**It might snow tomorrow.**"], tr: "Ertaga qor yogʻishi mumkin." },
        { id: "mv-e6-q4", kind: "order", prompt: "mustn't / in / you / the / run / corridor", words: ["mustn't", "in", "you", "the", "run", "corridor"], accepted: ["You mustn't run in the corridor."], hint: ["Subject + mustn't + V1 + place.", "Ega + mustn't + V1 + joy."], why: ["**You mustn't run in the corridor.**", "**You mustn't run in the corridor.**"], tr: "Yoʻlakda yugurish mumkin emas." },
      ],
    },

    /* ───────────── Exercise 7 ───────────── */
    {
      id: "mv-e7",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English. Think about the meaning of kerak and mumkin.", "Gapni ingliz tilida yozing. kerak va mumkin maʼnosi haqida oʻylang."],
      questions: [
        { id: "mv-e7-q1", kind: "translate", prompt: "Men suzishni bilaman.", accepted: ["I can swim.", "I know how to swim."], hint: ["*bilaman* here = I'm able to.", "Bu yerda *bilaman* = qila olaman."], why: ["**I can swim.** (not ~~I know swim~~)", "**I can swim.** (~~I know swim~~ emas)"], tr: "I can swim." },
        { id: "mv-e7-q2", kind: "translate", prompt: "Ertaga kelishing shart emas.", accepted: ["You don't have to come tomorrow.", "You do not have to come tomorrow.", "Tomorrow you don't have to come."], hint: ["*shart emas* = not necessary.", "*shart emas* = zarur emas."], why: ["**You don't have to come** tomorrow. Not *mustn't*!", "**You don't have to come** tomorrow. *mustn't* emas!"], tr: "You don't have to come tomorrow." },
        { id: "mv-e7-q3", kind: "translate", prompt: "Shifokorga borishing kerak. (maslahat)", accepted: ["You should go to the doctor.", "You should see a doctor.", "You should go to a doctor.", "You should see the doctor."], hint: ["Advice → which modal?", "Maslahat → qaysi modal?"], why: ["Advice → **You should go to the doctor.**", "Maslahat → **You should go to the doctor.**"], tr: "You should go to the doctor." },
        { id: "mv-e7-q4", kind: "translate", prompt: "Kirsam maylimi?", accepted: ["May I come in?", "Can I come in?", "Could I come in?"], hint: ["Polite permission.", "Odobli ruxsat soʻrash."], why: ["**May I come in?**", "**May I come in?**"], tr: "May I come in?" },
        { id: "mv-e7-q5", kind: "translate", prompt: "Ertaga yomgʻir yogʻishi mumkin.", accepted: ["It might rain tomorrow.", "It may rain tomorrow.", "It could rain tomorrow.", "Tomorrow it might rain.", "Tomorrow it may rain."], hint: ["*mumkin* here = maybe.", "Bu yerda *mumkin* = balki."], why: ["Possibility → **It might rain** tomorrow.", "Ehtimollik → **It might rain** tomorrow."], tr: "It might rain tomorrow." },
      ],
    },

    /* ───────────── Exercise 8 ───────────── */
    {
      id: "mv-e8",
      title: ["have to in all forms", "have to ning barcha shakllari"],
      instr: ["Type the right form of have to (has to, doesn't have to, had to…).", "have to ning toʻgʻri shaklini yozing (has to, doesn't have to, had to…)."],
      questions: [
        { id: "mv-e8-q1", kind: "type", prompt: "My dad ___ (have to) work on Saturdays.", accepted: ["has to"], hint: ["*my dad* = he.", "*my dad* = he."], why: ["he → **has to**.", "he → **has to**."], tr: "Dadam shanba kunlari ishlashi kerak." },
        { id: "mv-e8-q2", kind: "type", prompt: "___ you have to clean your room every day?", accepted: ["Do"], hint: ["A question with *have to* needs a helper verb. *you* + ?", "*have to* bilan savolga yordamchi feʼl kerak. *you* + ?"], why: ["**Do** you **have to**…?", "**Do** you **have to**…?"], tr: "Har kuni xonangni yigʻishtirishing kerakmi?" },
        { id: "mv-e8-q3", kind: "type", prompt: "We ___ (not / have to) hurry. The film starts at 9.", accepted: ["don't have to", "do not have to"], hint: ["There's time: not necessary.", "Vaqt bor: shart emas."], why: ["**don't have to**.", "**don't have to**."], tr: "Shoshilishimiz shart emas. Film soat 9 da boshlanadi." },
        { id: "mv-e8-q4", kind: "type", prompt: "Last week she ___ (have to) stay in bed because she was ill.", accepted: ["had to"], hint: ["*Last week* = past.", "*Last week* = oʻtmish."], why: ["Past → **had to**.", "Oʻtmish → **had to**."], tr: "Oʻtgan hafta u kasal boʻlgani uchun yotishiga toʻgʻri keldi." },
      ],
    },
  ],
};
