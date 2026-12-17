import type { Lesson } from "../../lib/types";

/* B1 · Lesson 13 · Much, many, some, any, a lot of, a few, a little.
   Written to the standard of the owner-approved Past Simple sample (plan/samples/b1-05-past-simple.md). */

export const lesson: Lesson = {
  id: "quantifiers",
  n: 13,
  title: ["Much, many, some, any", "Much, many, some, any (miqdor soʻzlari)"],
  summary: [
    "Say how much or how many: *some bread*, *any eggs?*, *not much time*, *many friends*, *a lot of money*, *a few apples*, *a little sugar*.",
    "Qancha ekanini aytishni oʻrganasiz: *some bread*, *any eggs?*, *not much time*, *many friends*, *a lot of money*, *a few apples*, *a little sugar*.",
  ],

  glossary: {
    quantity: "miqdor",
    countable: "sanaladigan",
    uncountable: "sanalmaydigan",
    plural: "koʻplik",
    offer: "taklif",
    request: "iltimos",
    enough: "yetarli",
    "too much": "juda koʻp (keragidan ortiq)",
    "a few": "bir nechta",
    "a little": "ozgina",
    amount: "miqdor (sanalmaydigan)",
    number: "son (sanaladigan)",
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
          en: "**Before you start:** remember lesson 12. Nouns are **countable** (*an apple, two apples*) or **uncountable** (*water, money, bread*). This lesson is built on that difference.",
          uz: "**Boshlashdan oldin:** 12-darsni eslang. Otlar **sanaladigan** (*an apple, two apples*) yoki **sanalmaydigan** (*water, money, bread*) boʻladi. Bu dars aynan shu farqqa asoslangan.",
        },
        {
          t: "words",
          items: [
            ["quantity", "miqdor"],
            ["countable", "sanaladigan"],
            ["uncountable", "sanalmaydigan"],
            ["plural", "koʻplik"],
          ],
        },
        {
          t: "p",
          en: "In Uzbek, *koʻp* and *biroz* work with every noun: *koʻp olma, koʻp suv*. In English, the word often **changes**: *many apples* but *much water*. So before you choose, ask: **can I count it?**",
          uz: "Oʻzbek tilida *koʻp* va *biroz* har qanday ot bilan ishlaydi: *koʻp olma, koʻp suv*. Ingliz tilida esa soʻz koʻpincha **oʻzgaradi**: *many apples*, lekin *much water*. Shuning uchun tanlashdan oldin soʻrang: **buni sanay olamanmi?**",
        },
        {
          t: "table",
          caption: ["The big picture", "Umumiy manzara"],
          head: ["", "Countable (plural)", "Uncountable"],
          rows: [
            ["some / any (an amount, not exact)", "**some** apples / **any** apples", "**some** water / **any** water"],
            ["a big amount", "**many** apples / **a lot of** apples", "**much** water / **a lot of** water"],
            ["a small amount", "**a few** apples", "**a little** water"],
            ["How…?", "**How many** apples?", "**How much** water?"],
          ],
        },
        {
          t: "example",
          en: "We have **some** bread, but we don't have **any** eggs.",
          uz: "Bizda biroz non bor, lekin tuxum yoʻq.",
          why: [
            "**some** in a positive sentence, **any** in a negative. Both can go with countable and uncountable nouns.",
            "Darak gapda **some**, inkorda **any**. Ikkalasi ham sanaladigan va sanalmaydigan otlar bilan keladi.",
          ],
        },
        {
          t: "example",
          en: "How **many** brothers have you got? – Not **many**. Just one.",
          uz: "Nechta akang bor? – Koʻp emas. Faqat bitta.",
          why: [
            "*brothers* can be counted → **many**.",
            "*brothers* ni sanasa boʻladi → **many**.",
          ],
        },
      ],
    },

    /* ───────────── 2. How it's built ───────────── */
    {
      id: "built",
      title: ["How it's built: which word goes with which noun", "Qanday tuziladi: qaysi soʻz qaysi ot bilan keladi"],
      blocks: [
        {
          t: "words",
          items: [
            ["amount", "miqdor (sanalmaydigan)"],
            ["number", "son (sanaladigan)"],
          ],
        },
        {
          t: "formula",
          title: ["The formulas", "Formulalar"],
          rows: [
            { form: "+", formula: "**many / a few / How many** + plural countable noun", example: "**many** friends, **a few** days", uz: "many / a few / How many + koʻplikdagi sanaladigan ot" },
            { form: "+", formula: "**much / a little / How much** + uncountable noun", example: "**much** time, **a little** milk", uz: "much / a little / How much + sanalmaydigan ot" },
            { form: "+", formula: "**some / any / a lot of / lots of** + both", example: "**a lot of** friends, **a lot of** time", uz: "some / any / a lot of / lots of + ikkalasi" },
          ],
        },
        {
          t: "table",
          caption: ["Common uncountable nouns: no -s, no a / an", "Keng tarqalgan sanalmaydigan otlar: -s yoʻq, a / an yoʻq"],
          head: ["Food and drink", "School and ideas", "Other"],
          rows: [
            ["water, milk, tea, bread, rice, sugar, meat", "information, advice, homework, news, knowledge", "money, time, music, furniture, weather, traffic"],
          ],
        },
        {
          t: "note",
          tone: "warn",
          en: "**news, advice, information, homework, money** are uncountable in English, even if in Uzbek you can count them (*ikkita maslahat*). Say ***much** homework*, ***some** advice*, never ~~many homeworks~~ or ~~an advice~~.",
          uz: "**news, advice, information, homework, money** ingliz tilida sanalmaydi, oʻzbekchada ularni sanash mumkin boʻlsa ham (*ikkita maslahat*). ***much** homework*, ***some** advice* deng, hech qachon ~~many homeworks~~ yoki ~~an advice~~ emas.",
        },
        {
          t: "p",
          en: "**To count uncountable things**, use a container or a piece: *a bottle of water, a cup of tea, a loaf of bread, a piece of advice, two kilos of rice*.",
          uz: "**Sanalmaydigan narsalarni sanash uchun** idish yoki boʻlak soʻzidan foydalaning: *a bottle of water, a cup of tea, a loaf of bread, a piece of advice, two kilos of rice*.",
        },
      ],
    },

    /* ───────────── 3. some / any in + − ? ───────────── */
    {
      id: "forms",
      title: ["some and any: positive, negative, question", "some va any: darak, inkor, soʻroq"],
      blocks: [
        {
          t: "words",
          items: [
            ["positive", "darak gap"],
            ["negative", "inkor gap"],
            ["question", "soʻroq gap"],
            ["offer", "taklif"],
            ["request", "iltimos"],
          ],
        },
        {
          t: "table",
          head: ["", "Rule", "Example"],
          rows: [
            ["➕", "**some**", "There are **some** cakes on the table."],
            ["➖", "**any** (with *not*)", "There aren't **any** cakes left."],
            ["❓", "**any**", "Are there **any** cakes?"],
            ["❓ offer / request", "**some**", "Would you like **some** cake? Can I have **some** water?"],
          ],
        },
        {
          t: "example",
          en: "Would you like **some** tea?",
          uz: "Choy ichasizmi?",
          why: [
            "It's a question, but it's an **offer**. We expect *yes*, so we use **some**.",
            "Bu savol, lekin bu **taklif**. Biz *ha* javobini kutamiz, shuning uchun **some** ishlatamiz.",
          ],
        },
        {
          t: "example",
          en: "I didn't buy **any** bread.",
          uz: "Men non sotib olmadim.",
          why: [
            "Negative with *didn't* → **any**.",
            "*didn't* bilan inkor → **any**.",
          ],
        },
        {
          t: "p",
          en: "**no = not any.** *There **aren't any** chairs* = *There **are no** chairs.* Don't use both: ~~There aren't no chairs~~.",
          uz: "**no = not any.** *There aren't any chairs* = *There are no chairs.* Ikkalasini birga ishlatmang: ~~There aren't no chairs~~.",
        },
        {
          t: "table",
          caption: ["The same rule for some- and any- words", "some- va any- soʻzlari uchun ham shu qoida"],
          head: ["", "+", "− and ?"],
          rows: [
            ["people", "**someone / somebody**", "**anyone / anybody**"],
            ["things", "**something**", "**anything**"],
            ["places", "**somewhere**", "**anywhere**"],
          ],
        },
        {
          t: "example",
          en: "Is there **anything** in the fridge? – No, there's **nothing**.",
          uz: "Muzlatkichda biror narsa bormi? – Yoʻq, hech narsa yoʻq.",
          why: [
            "Question → **anything**. *nothing* = *not anything*.",
            "Soʻroq → **anything**. *nothing* = *not anything*.",
          ],
        },
      ],
    },

    /* ───────────── 4. much, many, a lot of ───────────── */
    {
      id: "more",
      title: ["much, many, a lot of, too much, enough", "much, many, a lot of, too much, enough"],
      blocks: [
        {
          t: "words",
          items: [
            ["enough", "yetarli"],
            ["too much", "juda koʻp (keragidan ortiq)"],
            ["lots of", "koʻp (ogʻzaki)"],
          ],
        },
        {
          t: "p",
          en: "**much / many** are most common in **negatives and questions**: *I don't have **much** time. Do you have **many** friends?* In **positive** sentences, English usually says **a lot of / lots of**: *I have **a lot of** friends.* (~~I have much time~~ sounds strange.)",
          uz: "**much / many** koʻpincha **inkor va soʻroq** gaplarda ishlatiladi: *I don't have much time. Do you have many friends?* **Darak** gaplarda ingliz tilida odatda **a lot of / lots of** deyiladi: *I have a lot of friends.* (~~I have much time~~ gʻalati eshitiladi.)",
        },
        {
          t: "table",
          head: ["", "Countable", "Uncountable"],
          rows: [
            ["➕", "There are **a lot of** cars.", "There's **a lot of** traffic."],
            ["➖", "There aren't **many** cars.", "There isn't **much** traffic."],
            ["❓", "Are there **many** cars?", "Is there **much** traffic?"],
          ],
        },
        {
          t: "p",
          en: "**too much / too many** = more than we want (a problem). **enough** = as much as we need. **not enough** = less than we need.",
          uz: "**too much / too many** = biz xohlaganimizdan koʻp (muammo). **enough** = qancha kerak boʻlsa, shuncha. **not enough** = kerakligidan kam.",
        },
        {
          t: "example",
          en: "There's **too much** sugar in this tea. I can't drink it.",
          uz: "Bu choyda shakar juda koʻp. Icha olmayman.",
          why: [
            "*sugar* is uncountable → **too much**. It's a problem.",
            "*sugar* sanalmaydi → **too much**. Bu muammo.",
          ],
        },
        {
          t: "example",
          en: "We don't have **enough** chairs for all the guests.",
          uz: "Hamma mehmonlar uchun stullar yetarli emas.",
          why: [
            "**enough** goes **before** a noun: *enough chairs, enough money*.",
            "**enough** otdan **oldin** keladi: *enough chairs, enough money*.",
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "**enough after an adjective:** *The room is big **enough**.* (not ~~enough big~~). Before a noun, after an adjective.",
          uz: "**Sifatdan keyin enough:** *The room is big enough.* (~~enough big~~ emas). Otdan oldin, sifatdan keyin.",
        },
      ],
    },

    /* ───────────── 5. Exceptions: a few vs few ───────────── */
    {
      id: "exceptions",
      title: ["Tricky cases: a few vs few, a little vs little", "Qiyin holatlar: a few va few, a little va little"],
      blocks: [
        {
          t: "words",
          items: [
            ["a few", "bir nechta"],
            ["a little", "ozgina"],
            ["few / little", "juda kam (deyarli yoʻq)"],
          ],
        },
        {
          t: "table",
          head: ["", "Meaning", "Example"],
          rows: [
            ["**a few** (countable)", "some, not many: a **positive** idea 🙂", "I have **a few** friends here. (I'm not alone.)"],
            ["**few** (countable)", "almost none: a **negative** idea 🙁", "**Few** people came. (It was nearly empty.)"],
            ["**a little** (uncountable)", "some, not much 🙂", "I have **a little** money. (I can buy a snack.)"],
            ["**little** (uncountable)", "almost none 🙁", "There's **little** hope. (Almost no hope.)"],
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**The small word a changes the feeling.** With **a** it's a glass half full. Without **a** it's a glass almost empty. At B1, use *a few / a little* most of the time; *few / little* are more formal.",
          uz: "**Kichkina a soʻzi hissiyotni oʻzgartiradi.** **a** bilan – stakan yarmi toʻla. **a** siz – stakan deyarli boʻsh. B1 darajasida koʻpincha *a few / a little* ishlating; *few / little* rasmiyroq.",
        },
        {
          t: "p",
          en: "**a lot of vs lots of:** same meaning; *lots of* is more informal. Both work with countable and uncountable nouns. Don't forget **of**: ~~a lot friends~~ → *a lot **of** friends*. But at the end of a sentence, no *of*: *I like it **a lot**.*",
          uz: "**a lot of va lots of:** maʼnosi bir xil; *lots of* norasmiyroq. Ikkalasi ham sanaladigan va sanalmaydigan otlar bilan ishlaydi. **of** ni unutmang: ~~a lot friends~~ → *a lot of friends*. Lekin gap oxirida *of* yoʻq: *I like it a lot.*",
        },
        {
          t: "p",
          en: "**Some nouns are both**, with different meanings: *a **chicken*** (an animal) / ***chicken*** (meat); *a **paper*** (a newspaper) / ***paper*** (material); *a **time*** (an occasion) / ***time*** (minutes, hours).",
          uz: "**Baʼzi otlar ikkala xil ham boʻladi**, maʼnosi boshqacha: *a chicken* (hayvon) / *chicken* (goʻsht); *a paper* (gazeta) / *paper* (qogʻoz); *a time* (marta) / *time* (vaqt).",
        },
      ],
    },

    /* ───────────── 6. When we use it ───────────── */
    {
      id: "use",
      title: ["How to choose", "Qanday tanlash kerak"],
      blocks: [
        {
          t: "steps",
          title: ["Three questions", "Uchta savol"],
          en: [
            "**Can I count it?** Yes → many, a few, How many. No → much, a little, How much.",
            "**What kind of sentence?** Positive → some, a lot of. Negative / question → any, much / many.",
            "**Is it an offer or a request?** → some, even in a question.",
          ],
          uz: [
            "**Buni sanay olamanmi?** Ha → many, a few, How many. Yoʻq → much, a little, How much.",
            "**Gap qanday?** Darak → some, a lot of. Inkor / soʻroq → any, much / many.",
            "**Bu taklif yoki iltimosmi?** → soʻroq boʻlsa ham some.",
          ],
        },
        {
          t: "example",
          en: "– How **much** money do you need? – Just **a little**. About 10,000 som.",
          uz: "– Senga qancha pul kerak? – Ozgina. Taxminan 10 000 soʻm.",
          why: [
            "*money* is uncountable (*som* can be counted, *money* can't) → **How much**, **a little**.",
            "*money* sanalmaydi (*soʻm* ni sanash mumkin, *money* ni emas) → **How much**, **a little**.",
          ],
        },
        {
          t: "example",
          en: "There were **a lot of** people at the concert, but not **many** of them were young.",
          uz: "Konsertda odamlar koʻp edi, lekin ularning koʻpi yosh emas edi.",
          why: [
            "Positive → **a lot of**. Negative → **many**.",
            "Darak → **a lot of**. Inkor → **many**.",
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
          head: ["If you see…", "Think…"],
          rows: [
            ["a plural noun (-s): *apples, people, children*", "many, a few, How many"],
            ["no plural: *water, money, homework, advice*", "much, a little, How much"],
            ["*not, n't, never* in the sentence", "any, much / many"],
            ["*Would you like…? Can I have…?*", "some"],
            ["*There is* + uncountable / *There are* + plural", "There **is** some milk / There **are** some eggs"],
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "**people** is plural: *How **many** people? There **are** a lot of people.* (not ~~How much people~~, not ~~people is~~).",
          uz: "**people** – koʻplik: *How many people? There are a lot of people.* (~~How much people~~ ham, ~~people is~~ ham emas).",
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
            ["**koʻp** odam / **koʻp** pul", "**a lot of** people / **a lot of** money", "*koʻp* = many OR much: check if you can count."],
            ["**nechta** olma?", "**How many** apples?", "*nechta* = How many + plural."],
            ["**qancha** suv / pul?", "**How much** water / money?", "*qancha* for uncountable → How much."],
            ["**biroz** non", "**some / a little** bread", "*biroz* = a little (uncountable), a few (countable)."],
            ["**hech** tuxum **yoʻq**", "There **aren't any** eggs / There are **no** eggs.", "One negative only in English."],
          ],
        },
        {
          t: "p",
          en: "**Singular after numbers in Uzbek, plural in English!** *uchta olma* has no plural ending, but English needs **-s**: *three apple**s***. And after *many / a few* too: *many friend**s***, *a few day**s***.",
          uz: "**Oʻzbekchada sondan keyin birlik, inglizchada koʻplik!** *uchta olma* da koʻplik qoʻshimchasi yoʻq, lekin ingliz tilida **-s** kerak: *three apples*. *many / a few* dan keyin ham: *many friends*, *a few days*.",
        },
        {
          t: "p",
          en: "**The double negative trap.** Uzbek uses two negative words: *Hech kim **kelmadi***. English uses only one: ***Nobody** came* or *There **wasn't** anybody*. Never ~~Nobody didn't come~~.",
          uz: "**Ikki inkor tuzogʻi.** Oʻzbek tilida ikkita inkor soʻz ishlatiladi: *Hech kim kelmadi*. Ingliz tilida faqat bittasi: *Nobody came* yoki *There wasn't anybody*. Hech qachon ~~Nobody didn't come~~ emas.",
        },
      ],
    },

    /* ───────────── 9. Common mistakes ───────────── */
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Keng tarqalgan xatolar va ular nega xato"],
      blocks: [
        { t: "mistake", wrong: "How much brothers do you have?", right: "How **many** brothers do you have?", why: ["*brothers* can be counted → many.", "*brothers* sanaladi → many."] },
        { t: "mistake", wrong: "I have many homeworks today.", right: "I have **a lot of homework** today.", why: ["*homework* is uncountable: no *-s*, no *many*.", "*homework* sanalmaydi: *-s* yoʻq, *many* yoʻq."] },
        { t: "mistake", wrong: "There aren't some eggs.", right: "There aren't **any** eggs.", why: ["Negative → any.", "Inkor → any."] },
        { t: "mistake", wrong: "She gave me an advice.", right: "She gave me **some advice / a piece of advice**.", why: ["*advice* is uncountable.", "*advice* sanalmaydi."] },
        { t: "mistake", wrong: "I have a lot friends.", right: "I have a lot **of** friends.", why: ["*a lot* + **of** + noun.", "*a lot* + **of** + ot."] },
        { t: "mistake", wrong: "Nobody didn't help me.", right: "Nobody **helped** me.", why: ["Only one negative in English.", "Ingliz tilida faqat bitta inkor."] },
        { t: "mistake", wrong: "I bought three apple.", right: "I bought three **apples**.", why: ["After a number bigger than one → plural -s.", "Birdan katta sondan keyin → koʻplik -s."] },
      ],
    },

    /* ───────────── 10. Summary ───────────── */
    {
      id: "summary",
      title: ["Summary: cheat sheet", "Xulosa: qisqa eslatma"],
      blocks: [
        {
          t: "table",
          head: ["", "Countable (apples)", "Uncountable (water)"],
          rows: [
            ["➕", "some / a lot of / a few", "some / a lot of / a little"],
            ["➖", "not any / not many", "not any / not much"],
            ["❓", "any? / How many?", "any? / How much?"],
            ["Too / enough", "too many / enough", "too much / enough"],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "Can you count it? many / a few. Can't? much / a little.",
            "some in positives, offers and requests; any in negatives and questions.",
            "In positive sentences say a lot of, not much / many.",
            "homework, advice, information, news, money: uncountable.",
            "One negative only: There isn't any… = There is no…",
          ],
          uz: [
            "Sanasa boʻladimi? many / a few. Boʻlmaydimi? much / a little.",
            "Darak, taklif va iltimosda some; inkor va soʻroqda any.",
            "Darak gapda much / many emas, a lot of deng.",
            "homework, advice, information, news, money: sanalmaydi.",
            "Faqat bitta inkor: There isn't any… = There is no…",
          ],
        },
      ],
    },
  ],

  exercises: [
    {
      id: "qn-e1",
      title: ["Countable or uncountable?", "Sanaladimi yoki yoʻqmi?"],
      instr: ["Choose much or many.", "much yoki many ni tanlang."],
      questions: [
        { id: "qn-e1-q1", kind: "choose", prompt: "How ___ students are there in your class?", options: ["many", "much"], accepted: ["many"], hint: ["Can you count students?", "Oʻquvchilarni sanasa boʻladimi?"], why: ["*students* = countable plural → **many**.", "*students* = sanaladigan koʻplik → **many**."], tr: "Sinfingizda nechta oʻquvchi bor?" },
        { id: "qn-e1-q2", kind: "choose", prompt: "How ___ water do you drink every day?", options: ["much", "many"], accepted: ["much"], hint: ["Can you count water?", "Suvni sanasa boʻladimi?"], why: ["*water* = uncountable → **much**.", "*water* = sanalmaydi → **much**."], tr: "Har kuni qancha suv ichasiz?" },
        { id: "qn-e1-q3", kind: "choose", prompt: "I don't have ___ homework today.", options: ["much", "many"], accepted: ["much"], hint: ["Is *homework* countable in English?", "Ingliz tilida *homework* sanaladimi?"], why: ["*homework* is uncountable → **much**.", "*homework* sanalmaydi → **much**."], tr: "Bugun uy vazifam koʻp emas." },
        { id: "qn-e1-q4", kind: "choose", prompt: "There aren't ___ shops in our village.", options: ["many", "much"], accepted: ["many"], hint: ["*shops* has -s.", "*shops* da -s bor."], why: ["Countable plural → **many**.", "Sanaladigan koʻplik → **many**."], tr: "Qishlogʻimizda doʻkonlar koʻp emas." },
        { id: "qn-e1-q5", kind: "choose", prompt: "How ___ money did you spend?", options: ["much", "many"], accepted: ["much"], hint: ["*money*: can you say *two moneys*?", "*money*: *two moneys* deya olasizmi?"], why: ["*money* = uncountable → **much**.", "*money* = sanalmaydi → **much**."], tr: "Qancha pul sarfladingiz?" },
        { id: "qn-e1-q6", kind: "choose", prompt: "How ___ people came to the wedding?", options: ["many", "much"], accepted: ["many"], hint: ["*people* is the plural of *person*.", "*people* – *person* ning koʻplik shakli."], why: ["*people* = plural → **many**.", "*people* = koʻplik → **many**."], tr: "Toʻyga qancha odam keldi?" },
        { id: "qn-e1-q7", kind: "choose", prompt: "We didn't get ___ information from the website.", options: ["much", "many"], accepted: ["much"], hint: ["Is *information* countable in English?", "Ingliz tilida *information* sanaladimi?"], why: ["*information* is uncountable → **much**.", "*information* sanalmaydi → **much**."], tr: "Saytdan koʻp maʼlumot olmadik." },
      ],
    },
    {
      id: "qn-e2",
      title: ["some or any?", "some mi yoki any mi?"],
      instr: ["Type some or any.", "some yoki any ni yozing."],
      questions: [
        { id: "qn-e2-q1", kind: "type", prompt: "There are ___ letters for you on the table.", accepted: ["some"], hint: ["Positive sentence.", "Darak gap."], why: ["Positive → **some**.", "Darak → **some**."], tr: "Stolda senga bir nechta xat bor." },
        { id: "qn-e2-q2", kind: "type", prompt: "I didn't see ___ animals in the park.", accepted: ["any"], hint: ["Look for *not / n't*.", "*not / n't* ni qidiring."], why: ["Negative → **any**.", "Inkor → **any**."], tr: "Bogʻda hech qanday hayvon koʻrmadim." },
        { id: "qn-e2-q3", kind: "type", prompt: "Have you got ___ brothers or sisters?", accepted: ["any"], hint: ["A real question, not an offer.", "Haqiqiy savol, taklif emas."], why: ["Question → **any**.", "Soʻroq → **any**."], tr: "Aka-ukang yoki opa-singling bormi?" },
        { id: "qn-e2-q4", kind: "type", prompt: "Would you like ___ juice?", accepted: ["some"], hint: ["*Would you like…?* = an offer.", "*Would you like…?* = taklif."], why: ["Offer → **some**, even in a question.", "Taklif → soʻroq boʻlsa ham **some**."], tr: "Sharbat ichasizmi?" },
        { id: "qn-e2-q5", kind: "type", prompt: "Can I have ___ water, please?", accepted: ["some"], hint: ["A request: you expect *yes*.", "Iltimos: *ha* javobini kutasiz."], why: ["Request → **some**.", "Iltimos → **some**."], tr: "Biroz suv bersangiz, iltimos?" },
        { id: "qn-e2-q6", kind: "type", prompt: "Is there ___ milk in the fridge?", accepted: ["any"], hint: ["A question: you don't know the answer.", "Savol: javobni bilmaysiz."], why: ["Question → **any**.", "Soʻroq → **any**."], tr: "Muzlatkichda sut bormi?" },
        { id: "qn-e2-q7", kind: "type", prompt: "I'm hungry. I want ___ to eat.", accepted: ["something"], hint: ["some- or any- + *thing*? Positive sentence.", "some- yoki any- + *thing*? Darak gap."], why: ["Positive → **something**.", "Darak → **something**."], tr: "Qornim och. Biror narsa yegim keladi." },
        { id: "qn-e2-q8", kind: "type", prompt: "Did ___ call me while I was out?", accepted: ["anyone", "anybody"], hint: ["A question about a person.", "Odam haqida savol."], why: ["Question + person → **anyone / anybody**.", "Soʻroq + odam → **anyone / anybody**."], tr: "Men yoʻqligimda kimdir qoʻngʻiroq qildimi?" },
      ],
    },
    {
      id: "qn-e3",
      title: ["a few or a little?", "a few mi yoki a little mi?"],
      instr: ["Choose the right answer.", "Toʻgʻri javobni tanlang."],
      questions: [
        { id: "qn-e3-q1", kind: "choose", prompt: "Add ___ salt to the soup.", options: ["a little", "a few"], accepted: ["a little"], hint: ["Can you count salt?", "Tuzni sanasa boʻladimi?"], why: ["Uncountable → **a little**.", "Sanalmaydi → **a little**."], tr: "Shoʻrvaga ozgina tuz soling." },
        { id: "qn-e3-q2", kind: "choose", prompt: "I'll be ready in ___ minutes.", options: ["a few", "a little"], accepted: ["a few"], hint: ["*minutes* has -s.", "*minutes* da -s bor."], why: ["Countable plural → **a few**.", "Sanaladigan koʻplik → **a few**."], tr: "Bir necha daqiqada tayyor boʻlaman." },
        { id: "qn-e3-q3", kind: "choose", prompt: "She speaks ___ English, but not much.", options: ["a little", "a few"], accepted: ["a little"], hint: ["A language is uncountable.", "Til sanalmaydi."], why: ["Uncountable → **a little**.", "Sanalmaydi → **a little**."], tr: "U ozgina inglizcha gapiradi, lekin koʻp emas." },
        { id: "qn-e3-q4", kind: "choose", prompt: "Only ___ people came because of the rain. The hall was almost empty.", options: ["a few", "a little", "much"], accepted: ["a few", "few"], hint: ["*people* is plural.", "*people* – koʻplik."], why: ["Countable plural → (a) **few**.", "Sanaladigan koʻplik → (a) **few**."], tr: "Yomgʻir sabab bir necha kishigina keldi. Zal deyarli boʻsh edi." },
        { id: "qn-e3-q5", kind: "choose", prompt: "Can you lend me ___ money? I'll pay you back tomorrow.", options: ["a little", "a few"], accepted: ["a little", "some"], hint: ["*money* is uncountable.", "*money* sanalmaydi."], why: ["Uncountable → **a little**.", "Sanalmaydi → **a little**."], tr: "Menga ozgina qarz berib tura olasanmi? Ertaga qaytaraman." },
      ],
    },
    {
      id: "qn-e4",
      title: ["too much, too many, enough", "too much, too many, enough"],
      instr: ["Choose the right answer.", "Toʻgʻri javobni tanlang."],
      questions: [
        { id: "qn-e4-q1", kind: "choose", prompt: "There are ___ cars in the city centre. The air is dirty.", options: ["too many", "too much", "enough"], accepted: ["too many"], hint: ["A problem + countable plural.", "Muammo + sanaladigan koʻplik."], why: ["**too many** cars.", "**too many** cars."], tr: "Shahar markazida mashinalar juda koʻp. Havo iflos." },
        { id: "qn-e4-q2", kind: "choose", prompt: "I spend ___ time on my phone. I should stop.", options: ["too much", "too many", "enough"], accepted: ["too much"], hint: ["A problem + uncountable.", "Muammo + sanalmaydigan."], why: ["**too much** time.", "**too much** time."], tr: "Telefonimda juda koʻp vaqt oʻtkazaman. Toʻxtashim kerak." },
        { id: "qn-e4-q3", kind: "choose", prompt: "Do we have ___ bread for breakfast?", options: ["enough", "too many", "a few"], accepted: ["enough"], hint: ["As much as we need?", "Qancha kerak boʻlsa, shunchami?"], why: ["**enough** = as much as we need.", "**enough** = qancha kerak boʻlsa, shuncha."], tr: "Nonushta uchun non yetarlimi?" },
        { id: "qn-e4-q4", kind: "order", prompt: "enough / isn't / big / the / room", words: ["enough", "isn't", "big", "the", "room"], accepted: ["The room isn't big enough."], hint: ["*enough* goes after an adjective.", "*enough* sifatdan keyin keladi."], why: ["**The room isn't big enough.**", "**The room isn't big enough.**"], tr: "Xona yetarlicha katta emas." },
      ],
    },
    {
      id: "qn-e5",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one. For 'right or wrong', choose.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing. 'Toʻgʻri yoki xato' savollarida tanlang."],
      questions: [
        { id: "qn-e5-q1", kind: "mistake", prompt: "How much eggs do we need for the cake?", badIndex: 1, accepted: ["many"], hint: ["Can you count eggs?", "Tuxumni sanasa boʻladimi?"], why: ["*eggs* = countable → **many**.", "*eggs* = sanaladi → **many**."], tr: "Tort uchun nechta tuxum kerak?" },
        { id: "qn-e5-q2", kind: "mistake", prompt: "There isn't some sugar left.", badIndex: 2, accepted: ["any"], hint: ["Negative sentence.", "Inkor gap."], why: ["Negative → **any**.", "Inkor → **any**."], tr: "Shakar qolmadi." },
        { id: "qn-e5-q3", kind: "mistake", prompt: "My teacher gave me many advice about the exam.", badIndex: 4, accepted: ["some", "a lot of", "much"], hint: ["Is *advice* countable?", "*advice* sanaladimi?"], why: ["*advice* is uncountable: **some / a lot of** advice.", "*advice* sanalmaydi: **some / a lot of** advice."], tr: "Oʻqituvchim menga imtihon haqida koʻp maslahat berdi." },
        { id: "qn-e5-q4", kind: "mistake", prompt: "I have a few money in my pocket.", badIndex: 3, accepted: ["little"], hint: ["*money* is uncountable. *a few* or *a little*?", "*money* sanalmaydi. *a few* mi yoki *a little* mi?"], why: ["**a little** money.", "**a little** money."], tr: "Choʻntagimda ozgina pul bor." },
        { id: "qn-e5-q5", kind: "rightwrong", prompt: "There were a lot of people at the bazaar.", accepted: ["right"], hint: ["Positive sentence + plural.", "Darak gap + koʻplik."], why: ["**a lot of** + *people*. Correct.", "**a lot of** + *people*. Toʻgʻri."], tr: "Bozorda odam koʻp edi." },
        { id: "qn-e5-q6", kind: "rightwrong", prompt: "Nobody didn't answer the phone.", accepted: ["wrong"], hint: ["How many negatives?", "Nechta inkor bor?"], why: ["One negative only: *Nobody **answered** the phone.*", "Faqat bitta inkor: *Nobody answered the phone.*"], tr: "Hech kim telefonga javob bermadi." },
        { id: "qn-e5-q7", kind: "rightwrong", prompt: "How many informations do you need?", accepted: ["wrong"], hint: ["Can *information* have -s?", "*information* -s oladimi?"], why: ["*How **much** information do you need?*", "*How much information do you need?*"], tr: "Sizga qancha maʼlumot kerak?" },
      ],
    },
    {
      id: "qn-e6",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English.", "Gapni ingliz tilida yozing."],
      questions: [
        { id: "qn-e6-q1", kind: "translate", prompt: "Senda nechta kitob bor?", accepted: ["How many books do you have?", "How many books have you got?"], hint: ["*nechta* + plural noun.", "*nechta* + koʻplikdagi ot."], why: ["**How many books** do you have?", "**How many books** do you have?"], tr: "How many books do you have?" },
        { id: "qn-e6-q2", kind: "translate", prompt: "Muzlatkichda sut yoʻq.", accepted: ["There isn't any milk in the fridge.", "There is no milk in the fridge.", "There's no milk in the fridge.", "There is not any milk in the fridge."], hint: ["*milk* is uncountable. One negative only.", "*milk* sanalmaydi. Faqat bitta inkor."], why: ["**There isn't any milk** / **There's no milk** in the fridge.", "**There isn't any milk** / **There's no milk** in the fridge."], tr: "There isn't any milk in the fridge." },
        { id: "qn-e6-q3", kind: "translate", prompt: "Bugun uy vazifam koʻp.", accepted: ["I have a lot of homework today.", "I've got a lot of homework today.", "Today I have a lot of homework.", "I have lots of homework today."], hint: ["Positive sentence, uncountable noun.", "Darak gap, sanalmaydigan ot."], why: ["**a lot of homework** (no -s).", "**a lot of homework** (-s yoʻq)."], tr: "I have a lot of homework today." },
        { id: "qn-e6-q4", kind: "translate", prompt: "Bir nechta doʻstim keldi.", accepted: ["A few friends came.", "A few of my friends came.", "Some friends came.", "Some of my friends came."], hint: ["*bir nechta* + countable.", "*bir nechta* + sanaladigan."], why: ["**A few** friends came.", "**A few** friends came."], tr: "A few friends came." },
      ],
    },
    {
      id: "qn-e7",
      title: ["Mixed practice", "Aralash mashq"],
      instr: ["Type one word or phrase that fits.", "Mos keladigan bitta soʻz yoki birikmani yozing."],
      questions: [
        { id: "qn-e7-q1", kind: "type", prompt: "How ___ does this phone cost?", accepted: ["much"], hint: ["A question about price = money.", "Narx haqida savol = pul."], why: ["Price → **How much** (money is uncountable).", "Narx → **How much** (pul sanalmaydi)."], tr: "Bu telefon qancha turadi?" },
        { id: "qn-e7-q2", kind: "type", prompt: "There's no milk. = There isn't ___ milk.", accepted: ["any"], hint: ["no = not ___", "no = not ___"], why: ["**no = not any**.", "**no = not any**."], tr: "Sut yoʻq." },
        { id: "qn-e7-q3", kind: "type", prompt: "I'm bored. There's ___ to do here. (= not anything)", accepted: ["nothing"], hint: ["not anything = one word.", "not anything = bitta soʻz."], why: ["**nothing** = not anything.", "**nothing** = not anything."], tr: "Zerikdim. Bu yerda qiladigan hech narsa yoʻq." },
        { id: "qn-e7-q4", kind: "choose", prompt: "Can you give me ___ piece of advice?", options: ["a", "an", "many"], accepted: ["a"], hint: ["*piece* is countable.", "*piece* sanaladi."], why: ["**a piece of** advice: the word *piece* makes it countable.", "**a piece of** advice: *piece* soʻzi uni sanaladigan qiladi."], tr: "Menga bitta maslahat bera olasanmi?" },
        { id: "qn-e7-q5", kind: "choose", prompt: "I bought two ___ of bread.", options: ["loaves", "breads", "pieces bread"], accepted: ["loaves"], hint: ["*a loaf of bread*, plural?", "*a loaf of bread*, koʻpligi?"], why: ["**two loaves of bread**.", "**two loaves of bread**."], tr: "Ikkita non sotib oldim." },
        { id: "qn-e7-q6", kind: "translate", prompt: "Choyga ozgina shakar solaman.", accepted: ["I put a little sugar in my tea.", "I put a little sugar in tea.", "I add a little sugar to my tea.", "I put some sugar in my tea.", "I put a little sugar in the tea."], hint: ["*shakar* is uncountable.", "*shakar* sanalmaydi."], why: ["**a little sugar**.", "**a little sugar**."], tr: "I put a little sugar in my tea." },
      ],
    },
  ],
};
