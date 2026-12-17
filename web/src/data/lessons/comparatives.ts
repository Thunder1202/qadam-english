import type { Lesson } from "../../lib/types";

/* B1 · Lesson 10 · Comparatives and superlatives.
   Written to the standard of the owner-approved Past Simple sample (plan/samples/b1-05-past-simple.md). */

export const lesson: Lesson = {
  id: "comparatives",
  n: 10,
  title: ["Comparatives and superlatives", "Qiyosiy va orttirma daraja"],
  summary: [
    "Compare people and things: *taller than*, *more expensive than*, *the best*, *as fast as*, *not as big as*.",
    "Odamlar va narsalarni solishtirishni oʻrganasiz: *taller than*, *more expensive than*, *the best*, *as fast as*, *not as big as*.",
  ],

  glossary: {
    adjective: "sifat",
    compare: "solishtirmoq",
    comparative: "qiyosiy daraja (…roq)",
    superlative: "orttirma daraja (eng …)",
    syllable: "boʻgʻin",
    "short adjective": "qisqa sifat",
    "long adjective": "uzun sifat",
    consonant: "undosh",
    vowel: "unli",
    double: "ikkilantirmoq",
    irregular: "notoʻgʻri (qoidasiz)",
    equal: "teng",
    "a bit": "biroz",
    "much / far": "ancha, juda",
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
            ["adjective", "sifat"],
            ["compare", "solishtirmoq"],
            ["comparative", "qiyosiy daraja (…roq)"],
            ["superlative", "orttirma daraja (eng …)"],
          ],
        },
        {
          t: "p",
          en: "An **adjective** describes a person or a thing: *tall, cheap, beautiful*. When we **compare two** things, we use the **comparative**: *taller, cheaper, more beautiful*. When we say one thing is at the top of a **group** (three or more), we use the **superlative**: *the tallest, the cheapest, the most beautiful*.",
          uz: "**Sifat** odam yoki narsani tasvirlaydi: *tall, cheap, beautiful*. **Ikki** narsani **solishtirganda** **qiyosiy daraja** ishlatamiz: *taller, cheaper, more beautiful* (…roq). Biror narsa **guruhda** (uch yoki undan koʻp) eng yuqorida ekanini aytganda **orttirma daraja** ishlatamiz: *the tallest, the cheapest, the most beautiful* (eng …).",
        },
        {
          t: "table",
          caption: ["Three steps", "Uch bosqich"],
          head: ["", "Uzbek", "English"],
          rows: [
            ["Adjective", "baland", "tall"],
            ["Comparative (2 things)", "baland**roq**", "tall**er** (than)"],
            ["Superlative (the top of a group)", "**eng** baland", "**the** tall**est**"],
          ],
        },
        {
          t: "example",
          en: "Aziz is **taller than** his brother.",
          uz: "Aziz akasidan balandroq.",
          why: [
            "Two people are compared → comparative **taller** + **than**.",
            "Ikki odam solishtirilyapti → qiyosiy daraja **taller** + **than**.",
          ],
        },
        {
          t: "example",
          en: "Aziz is **the tallest** boy in our class.",
          uz: "Aziz sinfimizdagi eng baland bola.",
          why: [
            "He is at the top of a group (the class) → superlative **the tallest**.",
            "U guruhda (sinfda) eng yuqorida → orttirma daraja **the tallest**.",
          ],
        },
      ],
    },

    /* ───────────── 2. How it's built ───────────── */
    {
      id: "built",
      title: ["How it's built: short and long adjectives", "Qanday tuziladi: qisqa va uzun sifatlar"],
      blocks: [
        {
          t: "words",
          items: [
            ["syllable", "boʻgʻin"],
            ["short adjective", "qisqa sifat"],
            ["long adjective", "uzun sifat"],
          ],
        },
        {
          t: "p",
          en: "The rule depends on the **number of syllables** (parts you hear when you say the word). *tall* = 1 syllable. *hap-py* = 2. *beau-ti-ful* = 3.",
          uz: "Qoida **boʻgʻinlar soniga** bogʻliq (soʻzni aytganda eshitiladigan qismlar). *tall* = 1 boʻgʻin. *hap-py* = 2. *beau-ti-ful* = 3.",
        },
        {
          t: "formula",
          title: ["The formulas", "Formulalar"],
          rows: [
            { form: "+", formula: "Short (1 syllable): adjective + **-er** (than) / **the** + adjective + **-est**", example: "cheap → **cheaper** → **the cheapest**", uz: "Qisqa (1 boʻgʻin): sifat + -er (than) / the + sifat + -est" },
            { form: "+", formula: "2 syllables ending in **-y**: **-y → -ier / -iest**", example: "happy → **happier** → **the happiest**", uz: "-y bilan tugaydigan 2 boʻgʻinli: -y → -ier / -iest" },
            { form: "+", formula: "Long (2+ syllables): **more** + adjective (than) / **the most** + adjective", example: "expensive → **more expensive** → **the most expensive**", uz: "Uzun (2+ boʻgʻin): more + sifat (than) / the most + sifat" },
          ],
        },
        {
          t: "table",
          head: ["Adjective", "Comparative", "Superlative"],
          rows: [
            ["old", "old**er**", "the old**est**"],
            ["fast", "fast**er**", "the fast**est**"],
            ["easy", "eas**ier**", "the eas**iest**"],
            ["busy", "bus**ier**", "the bus**iest**"],
            ["famous", "**more** famous", "**the most** famous"],
            ["difficult", "**more** difficult", "**the most** difficult"],
            ["interesting", "**more** interesting", "**the most** interesting"],
          ],
        },
        {
          t: "note",
          tone: "warn",
          en: "**Never both!** ~~more taller~~, ~~the most biggest~~ are wrong. Use **-er** OR **more**, never both together.",
          uz: "**Hech qachon ikkalasi birga emas!** ~~more taller~~, ~~the most biggest~~ – xato. **-er** YOKI **more** ishlating, ikkalasini birga emas.",
        },
      ],
    },

    /* ───────────── 3. Forms: than, the, as … as ───────────── */
    {
      id: "forms",
      title: ["Three ways to compare: -er than, the -est, as … as", "Solishtirishning uch yoʻli: -er than, the -est, as … as"],
      blocks: [
        {
          t: "words",
          items: [
            ["equal", "teng"],
            ["than", "…dan (solishtirishda)"],
          ],
        },
        {
          t: "formula",
          title: ["The three patterns", "Uchta qolip"],
          rows: [
            { form: "+", formula: "A + be + **comparative + than** + B", example: "Tashkent is **bigger than** Bukhara.", uz: "A + be + qiyosiy daraja + than + B" },
            { form: "+", formula: "A + be + **the + superlative** (+ in / of …)", example: "Tashkent is **the biggest** city **in** Uzbekistan.", uz: "A + be + the + orttirma daraja (+ in / of …)" },
            { form: "+", formula: "A + be + **as + adjective + as** + B (equal)", example: "My bag is **as heavy as** yours.", uz: "A + be + as + sifat + as + B (teng)" },
            { form: "-", formula: "A + be + **not as + adjective + as** + B", example: "Bukhara is **not as big as** Tashkent.", uz: "A + be + not as + sifat + as + B" },
          ],
        },
        {
          t: "example",
          en: "Chess is **more difficult than** draughts.",
          uz: "Shaxmat shashkadan qiyinroq.",
          why: [
            "*difficult* is long (3 syllables) → **more difficult than**.",
            "*difficult* – uzun (3 boʻgʻin) → **more difficult than**.",
          ],
        },
        {
          t: "example",
          en: "My phone is **as old as** yours.",
          uz: "Mening telefonim seniki bilan bir xil eski.",
          why: [
            "The two phones are **equal** → **as old as**. With *as … as* the adjective doesn't change: not ~~as older as~~.",
            "Ikki telefon **teng** → **as old as**. *as … as* bilan sifat oʻzgarmaydi: ~~as older as~~ emas.",
          ],
        },
        {
          t: "example",
          en: "This test is**n't as hard as** the last one.",
          uz: "Bu test oldingisidek qiyin emas.",
          why: [
            "**not as … as** = less: this test is easier.",
            "**not as … as** = kamroq: bu test osonroq.",
          ],
        },
        {
          t: "p",
          en: "**Questions:** *Which is **bigger**, the sun or the moon? Who is **the oldest** in your family? Is Samarkand **as old as** Bukhara?*",
          uz: "**Savollar:** *Which is bigger, the sun or the moon? Who is the oldest in your family? Is Samarkand as old as Bukhara?*",
        },
        {
          t: "diff",
          en: [
            "**comparative + than**: two things, one is more.",
            "**the + superlative**: one thing is the top of a group. It always has **the** (or *my, his*: *my best friend*).",
            "**as … as**: two things are equal. **not as … as**: the first is less.",
          ],
          uz: [
            "**qiyosiy daraja + than**: ikki narsa, biri koʻproq.",
            "**the + orttirma daraja**: bitta narsa guruhda eng yuqorida. Unda doim **the** boʻladi (yoki *my, his*: *my best friend*).",
            "**as … as**: ikki narsa teng. **not as … as**: birinchisi kamroq.",
          ],
        },
      ],
    },

    /* ───────────── 4. More: much, a bit, less, the least ───────────── */
    {
      id: "more",
      title: ["How much bigger? much, a bit, less, the least", "Qanchalik kattaroq? much, a bit, less, the least"],
      blocks: [
        {
          t: "words",
          items: [
            ["a bit", "biroz"],
            ["much / far", "ancha, juda"],
            ["less", "kamroq"],
            ["the least", "eng kam"],
          ],
        },
        {
          t: "p",
          en: "To say **how big the difference** is, put a word before the comparative: **much / far / a lot** (big difference), **a bit / a little / slightly** (small difference).",
          uz: "**Farq qanchalik katta** ekanini aytish uchun qiyosiy darajadan oldin soʻz qoʻying: **much / far / a lot** (katta farq), **a bit / a little / slightly** (kichik farq).",
        },
        {
          t: "example",
          en: "A plane is **much faster than** a train.",
          uz: "Samolyot poyezddan ancha tezroq.",
          why: ["A big difference → **much** + comparative.", "Katta farq → **much** + qiyosiy daraja."],
        },
        {
          t: "example",
          en: "My sister is **a bit older than** me.",
          uz: "Opam mendan biroz kattaroq.",
          why: ["A small difference → **a bit** + comparative.", "Kichik farq → **a bit** + qiyosiy daraja."],
        },
        {
          t: "note",
          tone: "warn",
          en: "Not ~~very bigger~~! **very** goes only with the normal adjective (*very big*). With a comparative, use **much**: *much bigger*.",
          uz: "~~very bigger~~ emas! **very** faqat oddiy sifat bilan keladi (*very big*). Qiyosiy daraja bilan **much** ishlating: *much bigger*.",
        },
        {
          t: "p",
          en: "**less / the least** are the opposite of *more / the most*: *This phone is **less expensive** than that one. It's **the least expensive** phone in the shop.* In everyday English, *cheaper / not as expensive as* is more common.",
          uz: "**less / the least** – *more / the most* ning teskarisi: *This phone is less expensive than that one. It's the least expensive phone in the shop.* Kundalik ingliz tilida *cheaper / not as expensive as* koʻproq ishlatiladi.",
        },
        {
          t: "p",
          en: "**the + superlative + I've ever + V3.** A very common pattern (remember lesson 7!): *It's **the best** film **I've ever seen**. She's **the funniest** person **I've ever met**.*",
          uz: "**the + orttirma daraja + I've ever + V3.** Juda keng tarqalgan qolip (7-darsni eslang!): *It's the best film I've ever seen. She's the funniest person I've ever met.*",
        },
      ],
    },

    /* ───────────── 5. Exceptions and spelling ───────────── */
    {
      id: "exceptions",
      title: ["Exceptions and spelling", "Istisnolar va imlo"],
      blocks: [
        {
          t: "words",
          items: [
            ["irregular", "notoʻgʻri (qoidasiz)"],
            ["consonant", "undosh"],
            ["vowel", "unli"],
            ["double", "ikkilantirmoq"],
          ],
        },
        {
          t: "table",
          caption: ["⚠️ Irregular: learn these by heart", "⚠️ Notoʻgʻri: bularni yod oling"],
          head: ["Adjective", "Comparative", "Superlative"],
          rows: [
            ["good", "**better**", "**the best**"],
            ["bad", "**worse**", "**the worst**"],
            ["far", "**further / farther**", "**the furthest / farthest**"],
            ["many / much", "**more**", "**the most**"],
            ["little (amount)", "**less**", "**the least**"],
          ],
        },
        {
          t: "table",
          caption: ["Spelling rules for -er / -est", "-er / -est uchun imlo qoidalari"],
          head: ["Rule", "Examples"],
          rows: [
            ["ends in **-e** → add **-r / -st**", "nice → nice**r** → the nice**st**; large → large**r**"],
            ["consonant + vowel + consonant → **double** the last letter", "big → bi**gg**er; hot → ho**tt**est; thin → thi**nn**er"],
            ["consonant + **-y** → **-ier / -iest**", "easy → eas**ier**; funny → funn**iest**; dry → dr**ier**"],
            ["but **w, x, y** are never doubled", "new → newer; low → lowest"],
          ],
        },
        {
          t: "p",
          en: "**Some 2-syllable adjectives can take both forms:** *clever → cleverer / more clever, quiet → quieter / more quiet, simple → simpler / more simple*. Both are fine.",
          uz: "**Baʼzi 2 boʻgʻinli sifatlar ikkala shaklni ham oladi:** *clever → cleverer / more clever, quiet → quieter / more quiet, simple → simpler / more simple*. Ikkalasi ham toʻgʻri.",
        },
        {
          t: "note",
          tone: "rule",
          en: "**Words ending in -ed, -ing, -ful, -ous always take more / most**, even if they are short: *bored → **more** bored, tired → **more** tired, useful → **more** useful*.",
          uz: "**-ed, -ing, -ful, -ous bilan tugaydigan soʻzlar qisqa boʻlsa ham doim more / most oladi**: *bored → more bored, tired → more tired, useful → more useful*.",
        },
      ],
    },

    /* ───────────── 6. When we use it ───────────── */
    {
      id: "use",
      title: ["When we use each pattern", "Har bir qolipni qachon ishlatamiz"],
      blocks: [
        {
          t: "table",
          head: ["Situation", "Pattern", "Example"],
          rows: [
            ["two things, one is more", "-er / more … **than**", "Summer is **hotter than** spring."],
            ["one thing is the top of three or more", "**the** -est / **the most** … (**in / of**)", "July is **the hottest** month **of** the year."],
            ["two things are the same", "**as** … **as**", "Ali is **as tall as** his dad now."],
            ["the first is less", "**not as** … **as**", "Winter here is**n't as cold as** in Russia."],
            ["changing more and more", "comparative **and** comparative", "It's getting **colder and colder**."],
          ],
        },
        {
          t: "p",
          en: "**in or of after a superlative?** Use **in** with places and groups (*in the world, in my class, in the family*). Use **of** with periods and numbers (*of the year, of my life, of all, of the three*).",
          uz: "**Orttirma darajadan keyin in mi yoki of mi?** Joylar va guruhlar bilan **in** (*in the world, in my class, in the family*). Davrlar va sonlar bilan **of** (*of the year, of my life, of all, of the three*).",
        },
        {
          t: "example",
          en: "It was **the happiest** day **of** my life.",
          uz: "Bu hayotimdagi eng baxtli kun edi.",
          why: ["*my life* is a period → **of**.", "*my life* – davr → **of**."],
        },
        {
          t: "example",
          en: "Our city is getting **bigger and bigger**.",
          uz: "Shahrimiz tobora kattalashib boryapti.",
          why: [
            "Something changes more and more → **comparative and comparative**. With long adjectives: *more and more expensive*.",
            "Narsa tobora oʻzgaryapti → **qiyosiy daraja and qiyosiy daraja**. Uzun sifatlar bilan: *more and more expensive*.",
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
          head: ["If you see…", "You need…"],
          rows: [
            ["**than**", "a comparative: *bigger than, more famous than*"],
            ["**the** … **in / of**", "a superlative: *the biggest in, the best of*"],
            ["**ever** (I've ever…)", "a superlative: *the best I've ever had*"],
            ["**as** … **as**", "the normal adjective: *as big as*"],
            ["**much / far / a bit**", "a comparative: *much better*"],
            ["**very**", "the normal adjective: *very good*"],
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "**than** is not *then*! **than** = for comparing (*bigger than*). **then** = after that (*and then we left*).",
          uz: "**than** – bu *then* emas! **than** = solishtirish uchun (*bigger than*). **then** = keyin (*and then we left*).",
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
            ["word order", "soʻz tartibi"],
          ],
        },
        {
          t: "table",
          head: ["Uzbek", "English", "What's different"],
          rows: [
            ["Aziz **akasidan** baland**roq**.", "Aziz is taller **than his brother**.", "Uzbek *-dan* is a word in English: **than**, and it comes **before** the person."],
            ["Aziz **eng** baland.", "Aziz is **the** tallest.", "Uzbek *eng* → *-est* or *most*, and English needs **the**."],
            ["Aziz **akasidek** baland.", "Aziz is **as** tall **as** his brother.", "Uzbek *-dek* → **as … as**."],
            ["Aziz **baland**.", "Aziz **is** tall.", "Don't forget **is** (lesson 1)."],
          ],
        },
        {
          t: "p",
          en: "**Word order trap.** In Uzbek the compared person comes **first**: *Akamdan balandroqman*. In English the order is: **I am taller than my brother.** Subject → be → comparative → *than* → the other person.",
          uz: "**Soʻz tartibi tuzogʻi.** Oʻzbekchada solishtirilayotgan odam **birinchi** keladi: *Akamdan balandroqman*. Inglizchada tartib: **I am taller than my brother.** Ega → be → qiyosiy daraja → *than* → boshqa odam.",
        },
        {
          t: "p",
          en: "**-roq is not always a comparative!** In Uzbek *-roq* can also mean 'a little': *kattaroq xona* can be just 'quite a big room'. In English, *bigger* always needs a comparison (*bigger than what?*). If you mean 'a little', say ***quite** big* or ***a bit** big*.",
          uz: "**-roq har doim ham qiyosiy daraja emas!** Oʻzbekchada *-roq* 'biroz' maʼnosini ham beradi: *kattaroq xona* shunchaki 'ancha katta xona' boʻlishi mumkin. Inglizchada *bigger* doim solishtirishni talab qiladi (*nimadan kattaroq?*). 'Biroz' demoqchi boʻlsangiz, *quite big* yoki *a bit big* deng.",
        },
      ],
    },

    /* ───────────── 9. Common mistakes ───────────── */
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Keng tarqalgan xatolar va ular nega xato"],
      blocks: [
        { t: "mistake", wrong: "My brother is more taller than me.", right: "My brother is **taller** than me.", why: ["Short adjective → only **-er**. Never *more* + *-er*.", "Qisqa sifat → faqat **-er**. Hech qachon *more* + *-er* emas."] },
        { t: "mistake", wrong: "This book is interestinger than that one.", right: "This book is **more interesting** than that one.", why: ["Long adjective → **more** + adjective.", "Uzun sifat → **more** + sifat."] },
        { t: "mistake", wrong: "She is the most good student.", right: "She is **the best** student.", why: ["*good* is irregular: good → better → **the best**.", "*good* – notoʻgʻri: good → better → **the best**."] },
        { t: "mistake", wrong: "Tashkent is bigger then Samarkand.", right: "Tashkent is bigger **than** Samarkand.", why: ["For comparing → **than**, not *then*.", "Solishtirish uchun → **than**, *then* emas."] },
        { t: "mistake", wrong: "He is tallest boy in the class.", right: "He is **the** tallest boy in the class.", why: ["A superlative needs **the**.", "Orttirma darajaga **the** kerak."] },
        { t: "mistake", wrong: "My bag is as heavier as yours.", right: "My bag is as **heavy** as yours.", why: ["*as … as* + the normal adjective.", "*as … as* + oddiy sifat."] },
        { t: "mistake", wrong: "Today is very hotter than yesterday.", right: "Today is **much** hotter than yesterday.", why: ["With a comparative use **much**, not *very*.", "Qiyosiy daraja bilan *very* emas, **much** ishlating."] },
      ],
    },

    /* ───────────── 10. Summary ───────────── */
    {
      id: "summary",
      title: ["Summary: cheat sheet", "Xulosa: qisqa eslatma"],
      blocks: [
        {
          t: "table",
          head: ["", "Comparative", "Superlative"],
          rows: [
            ["Short: *cheap*", "cheap**er than**", "**the** cheap**est**"],
            ["-y: *easy*", "eas**ier than**", "**the** eas**iest**"],
            ["Long: *famous*", "**more** famous **than**", "**the most** famous"],
            ["Irregular", "better, worse, further", "the best, the worst, the furthest"],
            ["Equal", "**as** big **as** / **not as** big **as**", ""],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "Short → -er / -est. Long → more / most. Never both.",
            "Comparative + **than**. Superlative + **the**.",
            "good → better → the best; bad → worse → the worst.",
            "as + normal adjective + as.",
            "much / a bit + comparative. very + normal adjective.",
          ],
          uz: [
            "Qisqa → -er / -est. Uzun → more / most. Hech qachon ikkalasi birga emas.",
            "Qiyosiy daraja + **than**. Orttirma daraja + **the**.",
            "good → better → the best; bad → worse → the worst.",
            "as + oddiy sifat + as.",
            "much / a bit + qiyosiy daraja. very + oddiy sifat.",
          ],
        },
      ],
    },
  ],

  exercises: [
    /* ───────────── Exercise 1 ───────────── */
    {
      id: "cmp-e1",
      title: ["Make the comparative", "Qiyosiy darajani yasang"],
      instr: ["Type the comparative of the adjective in brackets (one or two words).", "Qavs ichidagi sifatning qiyosiy darajasini yozing (bir yoki ikki soʻz)."],
      questions: [
        { id: "cmp-e1-q1", kind: "type", prompt: "A car is ___ (fast) than a bike.", accepted: ["faster"], hint: ["*fast* has one syllable.", "*fast* – bir boʻgʻinli."], why: ["Short → **faster**.", "Qisqa → **faster**."], tr: "Mashina velosipeddan tezroq." },
        { id: "cmp-e1-q2", kind: "type", prompt: "Gold is ___ (expensive) than silver.", accepted: ["more expensive"], hint: ["*ex-pen-sive*: how many syllables?", "*ex-pen-sive*: nechta boʻgʻin?"], why: ["Long → **more expensive**.", "Uzun → **more expensive**."], tr: "Oltin kumushdan qimmatroq." },
        { id: "cmp-e1-q3", kind: "type", prompt: "This exercise is ___ (easy) than the last one.", accepted: ["easier"], hint: ["Consonant + *y* at the end.", "Oxirida undosh + *y*."], why: ["*-y* → **-ier**: easier.", "*-y* → **-ier**: easier."], tr: "Bu mashq oldingisidan osonroq." },
        { id: "cmp-e1-q4", kind: "type", prompt: "Summer in Termez is ___ (hot) than in Tashkent.", accepted: ["hotter"], hint: ["*hot*: consonant + vowel + consonant.", "*hot*: undosh + unli + undosh."], why: ["Double the *t*: **hotter**.", "*t* ikkilanadi: **hotter**."], tr: "Termizda yoz Toshkentdagidan issiqroq." },
        { id: "cmp-e1-q5", kind: "type", prompt: "My English is ___ (good) now than last year.", accepted: ["better"], hint: ["*good* is irregular.", "*good* – notoʻgʻri sifat."], why: ["good → **better**.", "good → **better**."], tr: "Ingliz tilim oʻtgan yilgidan hozir yaxshiroq." },
        { id: "cmp-e1-q6", kind: "type", prompt: "The weather today is ___ (bad) than yesterday.", accepted: ["worse"], hint: ["*bad* is irregular.", "*bad* – notoʻgʻri sifat."], why: ["bad → **worse**.", "bad → **worse**."], tr: "Bugun havo kechagidan yomonroq." },
        { id: "cmp-e1-q7", kind: "type", prompt: "Our new flat is ___ (large) than the old one.", accepted: ["larger"], hint: ["*large* ends in *-e*.", "*large* *-e* bilan tugaydi."], why: ["*-e* → add only **-r**: larger.", "*-e* → faqat **-r** qoʻshiladi: larger."], tr: "Yangi kvartiramiz eskisidan kattaroq." },
      ],
    },

    /* ───────────── Exercise 2 ───────────── */
    {
      id: "cmp-e2",
      title: ["Make the superlative", "Orttirma darajani yasang"],
      instr: ["Type the superlative with the (the …est / the most …).", "Orttirma darajani the bilan yozing (the …est / the most …)."],
      questions: [
        { id: "cmp-e2-q1", kind: "type", prompt: "Everest is ___ (high) mountain in the world.", accepted: ["the highest"], hint: ["*the* + short adjective + ?", "*the* + qisqa sifat + ?"], why: ["**the highest**.", "**the highest**."], tr: "Everest dunyodagi eng baland togʻ." },
        { id: "cmp-e2-q2", kind: "type", prompt: "This is ___ (beautiful) place I know.", accepted: ["the most beautiful"], hint: ["*beau-ti-ful* is long.", "*beau-ti-ful* – uzun."], why: ["**the most beautiful**.", "**the most beautiful**."], tr: "Bu men biladigan eng goʻzal joy." },
        { id: "cmp-e2-q3", kind: "type", prompt: "Malika is ___ (good) student in our group.", accepted: ["the best"], hint: ["*good* is irregular.", "*good* – notoʻgʻri sifat."], why: ["good → better → **the best**.", "good → better → **the best**."], tr: "Malika guruhimizdagi eng yaxshi oʻquvchi." },
        { id: "cmp-e2-q4", kind: "type", prompt: "That was ___ (funny) film I've ever seen!", accepted: ["the funniest"], hint: ["*funny*: consonant + *y*.", "*funny*: undosh + *y*."], why: ["**the funniest**.", "**the funniest**."], tr: "Bu men koʻrgan eng kulgili film edi!" },
        { id: "cmp-e2-q5", kind: "type", prompt: "Monday is ___ (busy) day of the week for me.", accepted: ["the busiest"], hint: ["*busy*: consonant + *y*.", "*busy*: undosh + *y*."], why: ["**the busiest**.", "**the busiest**."], tr: "Dushanba men uchun haftaning eng band kuni." },
        { id: "cmp-e2-q6", kind: "type", prompt: "It was ___ (bad) day of my life.", accepted: ["the worst"], hint: ["*bad* is irregular.", "*bad* – notoʻgʻri sifat."], why: ["bad → worse → **the worst**.", "bad → worse → **the worst**."], tr: "Bu hayotimdagi eng yomon kun edi." },
      ],
    },

    /* ───────────── Exercise 3 ───────────── */
    {
      id: "cmp-e3",
      title: ["Choose the right form", "Toʻgʻri shaklni tanlang"],
      instr: ["Choose the right answer.", "Toʻgʻri javobni tanlang."],
      questions: [
        { id: "cmp-e3-q1", kind: "choose", prompt: "My sister is ___ than me.", options: ["older", "more old", "oldest"], accepted: ["older"], hint: ["Two people + *than*. Short adjective.", "Ikki odam + *than*. Qisqa sifat."], why: ["**older** than.", "**older** than."], tr: "Opam mendan katta." },
        { id: "cmp-e3-q2", kind: "choose", prompt: "This is the ___ restaurant in town.", options: ["most popular", "more popular", "popularest"], accepted: ["most popular"], hint: ["*the* + a long adjective.", "*the* + uzun sifat."], why: ["**the most popular**.", "**the most popular**."], tr: "Bu shahardagi eng mashhur restoran." },
        { id: "cmp-e3-q3", kind: "choose", prompt: "Ali runs ___ fast as Javohir.", options: ["as", "than", "more"], accepted: ["as"], hint: ["They are equal.", "Ular teng."], why: ["Equal → **as** fast **as**.", "Teng → **as** fast **as**."], tr: "Ali Javohir kabi tez yuguradi." },
        { id: "cmp-e3-q4", kind: "choose", prompt: "The test was ___ easier than I thought.", options: ["much", "very", "more"], accepted: ["much"], hint: ["A word before a comparative.", "Qiyosiy darajadan oldingi soʻz."], why: ["**much** + comparative. *very* only with *easy*.", "**much** + qiyosiy daraja. *very* faqat *easy* bilan."], tr: "Test men oʻylagandan ancha oson edi." },
        { id: "cmp-e3-q5", kind: "choose", prompt: "It's the coldest month ___ the year.", options: ["of", "in", "than"], accepted: ["of"], hint: ["*the year* is a period.", "*the year* – davr."], why: ["A period → **of** the year.", "Davr → **of** the year."], tr: "Bu yilning eng sovuq oyi." },
        { id: "cmp-e3-q6", kind: "choose", prompt: "Who is the tallest ___ your family?", options: ["in", "of", "than"], accepted: ["in"], hint: ["*your family* is a group.", "*your family* – guruh."], why: ["A group → **in** your family.", "Guruh → **in** your family."], tr: "Oilangizda kim eng baland?" },
      ],
    },

    /* ───────────── Exercise 4 ───────────── */
    {
      id: "cmp-e4",
      title: ["Rewrite with as … as", "as … as bilan qayta yozing"],
      instr: ["Rewrite the sentence with (not) as … as. Keep the meaning.", "Gapni (not) as … as bilan qayta yozing. Maʼnosi saqlansin."],
      questions: [
        { id: "cmp-e4-q1", kind: "full", prompt: "Bukhara is smaller than Tashkent. → Bukhara isn't …", accepted: ["Bukhara isn't as big as Tashkent.", "Bukhara is not as big as Tashkent.", "Bukhara isn't as large as Tashkent.", "Bukhara is not as large as Tashkent."], hint: ["*smaller* = *not as big*.", "*smaller* = *not as big*."], why: ["Bukhara **isn't as big as** Tashkent.", "Bukhara **isn't as big as** Tashkent."], tr: "Buxoro Toshkentdek katta emas." },
        { id: "cmp-e4-q2", kind: "full", prompt: "My phone and your phone are both old. → My phone is …", accepted: ["My phone is as old as your phone.", "My phone is as old as yours."], hint: ["They are equal.", "Ular teng."], why: ["Equal → **as old as**.", "Teng → **as old as**."], tr: "Mening telefonim seniki kabi eski." },
        { id: "cmp-e4-q3", kind: "full", prompt: "Football is more popular than tennis. → Tennis isn't …", accepted: ["Tennis isn't as popular as football.", "Tennis is not as popular as football."], hint: ["Turn it around: tennis is less popular.", "Teskari aylantiring: tennis kamroq mashhur."], why: ["Tennis **isn't as popular as** football.", "Tennis **isn't as popular as** football."], tr: "Tennis futboldek mashhur emas." },
        { id: "cmp-e4-q4", kind: "full", prompt: "Aziz is 15. His cousin is 15 too. → Aziz is …", accepted: ["Aziz is as old as his cousin."], hint: ["Same age → equal.", "Bir xil yosh → teng."], why: ["**as old as** his cousin.", "**as old as** his cousin."], tr: "Aziz amakivachchasi bilan tengdosh." },
      ],
    },

    /* ───────────── Exercise 5 ───────────── */
    {
      id: "cmp-e5",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one. For 'right or wrong', choose.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing. 'Toʻgʻri yoki xato' savollarida tanlang."],
      questions: [
        { id: "cmp-e5-q1", kind: "mistake", prompt: "Samarkand is older then Tashkent.", badIndex: 3, accepted: ["than"], hint: ["Which word is for comparing?", "Qaysi soʻz solishtirish uchun?"], why: ["Comparing → **than**, not *then*.", "Solishtirish → **than**, *then* emas."], tr: "Samarqand Toshkentdan qadimiyroq." },
        { id: "cmp-e5-q2", kind: "mistake", prompt: "This is the goodest plov I've ever eaten.", badIndex: 3, accepted: ["best"], hint: ["*good* is irregular.", "*good* – notoʻgʻri sifat."], why: ["good → **best**.", "good → **best**."], tr: "Bu men yegan eng mazali palov." },
        { id: "cmp-e5-q3", kind: "mistake", prompt: "My room is biger than my sister's room.", badIndex: 3, accepted: ["bigger"], hint: ["Check the spelling: *big* is consonant + vowel + consonant.", "Imloni tekshiring: *big* – undosh + unli + undosh."], why: ["Double the *g*: **bigger**.", "*g* ikkilanadi: **bigger**."], tr: "Mening xonam opamning xonasidan kattaroq." },
        { id: "cmp-e5-q4", kind: "mistake", prompt: "Maths is more harder than English for me.", badIndex: 2, accepted: ["much"], hint: ["*harder* already means 'more hard'. What word can show the difference is big?", "*harder* ning oʻzi 'more hard' degani. Farq katta ekanini qaysi soʻz koʻrsatadi?"], why: ["*more* + *-er* is wrong. Use **much** harder.", "*more* + *-er* – xato. **much** harder ishlating."], tr: "Men uchun matematika ingliz tilidan ancha qiyin." },
        { id: "cmp-e5-q5", kind: "rightwrong", prompt: "She is the most intelligent girl in the school.", accepted: ["right"], hint: ["Long adjective + *the most*?", "Uzun sifat + *the most*?"], why: ["**the most intelligent** … **in** the school. Correct.", "**the most intelligent** … **in** the school. Toʻgʻri."], tr: "U maktabdagi eng aqlli qiz." },
        { id: "cmp-e5-q6", kind: "rightwrong", prompt: "It's getting more and more cold.", accepted: ["wrong"], hint: ["*cold* is short.", "*cold* – qisqa."], why: ["Short adjective → **colder and colder**.", "Qisqa sifat → **colder and colder**."], tr: "Havo tobora sovib boryapti." },
      ],
    },

    /* ───────────── Exercise 6 ───────────── */
    {
      id: "cmp-e6",
      title: ["Word order", "Soʻz tartibi"],
      instr: ["Put the words in the right order.", "Soʻzlarni toʻgʻri tartibda joylashtiring."],
      questions: [
        { id: "cmp-e6-q1", kind: "order", prompt: "than / is / Ali / me / taller", words: ["than", "is", "Ali", "me", "taller"], accepted: ["Ali is taller than me."], hint: ["Subject + is + comparative + than + …", "Ega + is + qiyosiy daraja + than + …"], why: ["**Ali is taller than me.**", "**Ali is taller than me.**"], tr: "Ali mendan balandroq." },
        { id: "cmp-e6-q2", kind: "order", prompt: "best / my / is / Aziz / friend", words: ["best", "my", "is", "Aziz", "friend"], accepted: ["Aziz is my best friend.", "My best friend is Aziz."], hint: ["*my* + superlative + noun.", "*my* + orttirma daraja + ot."], why: ["**Aziz is my best friend.** *my* replaces *the*.", "**Aziz is my best friend.** *my* *the* oʻrnini bosadi."], tr: "Aziz – mening eng yaqin doʻstim." },
        { id: "cmp-e6-q3", kind: "order", prompt: "as / isn't / it / hot / as / yesterday", words: ["as", "isn't", "it", "hot", "as", "yesterday"], accepted: ["It isn't as hot as yesterday."], hint: ["Subject + isn't + as + adjective + as + …", "Ega + isn't + as + sifat + as + …"], why: ["**It isn't as hot as yesterday.**", "**It isn't as hot as yesterday.**"], tr: "Bugun kechagidek issiq emas." },
        { id: "cmp-e6-q4", kind: "order", prompt: "film / the / I've / seen / best / ever / it's", words: ["film", "the", "I've", "seen", "best", "ever", "it's"], accepted: ["It's the best film I've ever seen."], hint: ["*It's the* + superlative + noun + *I've ever* + V3.", "*It's the* + orttirma daraja + ot + *I've ever* + V3."], why: ["**It's the best film I've ever seen.**", "**It's the best film I've ever seen.**"], tr: "Bu men koʻrgan eng yaxshi film." },
      ],
    },

    /* ───────────── Exercise 7 ───────────── */
    {
      id: "cmp-e7",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English.", "Gapni ingliz tilida yozing."],
      questions: [
        { id: "cmp-e7-q1", kind: "translate", prompt: "Men akamdan balandroqman.", accepted: ["I am taller than my brother.", "I'm taller than my brother."], hint: ["Start with *I am*. Where does *than* go?", "*I am* bilan boshlang. *than* qayerga qoʻyiladi?"], why: ["**I'm taller than my brother.** *-dan* → *than*, before the person.", "**I'm taller than my brother.** *-dan* → *than*, odamdan oldin."], tr: "I'm taller than my brother." },
        { id: "cmp-e7-q2", kind: "translate", prompt: "Bu dunyodagi eng uzun daryo.", accepted: ["This is the longest river in the world.", "It is the longest river in the world.", "It's the longest river in the world."], hint: ["*eng* → *the* + -est. *dunyodagi* → in or of?", "*eng* → *the* + -est. *dunyodagi* → in mi yoki of mi?"], why: ["**the longest** river **in** the world.", "**the longest** river **in** the world."], tr: "This is the longest river in the world." },
        { id: "cmp-e7-q3", kind: "translate", prompt: "Ingliz tili rus tilidan osonroq.", accepted: ["English is easier than Russian."], hint: ["*easy* + consonant-y rule.", "*easy* + undosh-y qoidasi."], why: ["**English is easier than Russian.**", "**English is easier than Russian.**"], tr: "English is easier than Russian." },
        { id: "cmp-e7-q4", kind: "translate", prompt: "Mening telefonim senikidek qimmat emas.", accepted: ["My phone isn't as expensive as yours.", "My phone is not as expensive as yours.", "My phone isn't as expensive as your phone.", "My phone is not as expensive as your phone."], hint: ["*-dek … emas* → not as … as.", "*-dek … emas* → not as … as."], why: ["**not as expensive as** yours.", "**not as expensive as** yours."], tr: "My phone isn't as expensive as yours." },
      ],
    },
    /* ───────────── Exercise 8 ───────────── */
    {
      id: "cmp-e8",
      title: ["very, much, a bit, and -er and -er", "very, much, a bit va -er and -er"],
      instr: ["Type one or two words to complete the sentence.", "Gapni toʻldirish uchun bir yoki ikki soʻz yozing."],
      questions: [
        { id: "cmp-e8-q1", kind: "choose", prompt: "This box is ___ heavy. I can't lift it.", options: ["very", "much", "more"], accepted: ["very"], hint: ["*heavy* is the normal adjective here, not a comparative.", "Bu yerda *heavy* oddiy sifat, qiyosiy daraja emas."], why: ["**very** + normal adjective.", "**very** + oddiy sifat."], tr: "Bu quti juda ogʻir. Uni koʻtara olmayman." },
        { id: "cmp-e8-q2", kind: "choose", prompt: "Your bag is only ___ bigger than mine. Almost the same.", options: ["a bit", "much", "very"], accepted: ["a bit", "a little"], hint: ["*Almost the same* = a small difference.", "*Almost the same* = kichik farq."], why: ["Small difference → **a bit** bigger.", "Kichik farq → **a bit** bigger."], tr: "Sening sumkang menikidan atigi biroz kattaroq. Deyarli bir xil." },
        { id: "cmp-e8-q3", kind: "type", prompt: "Prices are getting ___ (high: use -er and -er).", accepted: ["higher and higher"], hint: ["The same comparative two times.", "Bir xil qiyosiy daraja ikki marta."], why: ["**higher and higher** = more and more high.", "**higher and higher** = tobora balandroq."], tr: "Narxlar tobora oshib boryapti." },
        { id: "cmp-e8-q4", kind: "type", prompt: "The film was ___ (bad) than the book.", accepted: ["worse", "much worse", "far worse", "a lot worse"], hint: ["*bad* is irregular.", "*bad* – notoʻgʻri sifat."], why: ["bad → **worse**.", "bad → **worse**."], tr: "Film kitobdan yomonroq edi." },
        { id: "cmp-e8-q5", kind: "type", prompt: "Which is ___ (far) from Tashkent: Nukus or Termez?", accepted: ["further", "farther"], hint: ["*far* is irregular.", "*far* – notoʻgʻri sifat."], why: ["far → **further / farther**.", "far → **further / farther**."], tr: "Qaysi biri Toshkentdan uzoqroq: Nukusmi yoki Termizmi?" },
      ],
    },
  ],
};
