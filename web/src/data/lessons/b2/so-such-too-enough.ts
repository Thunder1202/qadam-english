import type { Lesson } from "../../../lib/types";

/* B2 · Lesson 15 · so / such … that, too / enough (+ for sb + to). */

export const lesson: Lesson = {
  id: "b2-so-such-too-enough",
  n: 15,
  title: ["so / such … that, too / enough", "so / such … that, too / enough"],
  summary: [
    "Show results and limits: *It was **so** hot **that** we stayed in. It was **such** a hot day. The tea is **too** hot **to** drink. She isn't old **enough to** drive.*",
    "Natija va chegaralarni koʻrsatasiz: *It was so hot that we stayed in. It was such a hot day. The tea is too hot to drink. She isn't old enough to drive.*",
  ],

  glossary: {
    result: "natija",
    "more than needed": "keragidan ortiq",
    "as much as needed": "kerakli miqdorda",
    "uncountable": "sanalmaydigan",
    adjective: "sifat",
    adverb: "ravish",
  },

  sections: [
    {
      id: "what",
      title: ["What is it? (the big idea)", "Bu nima? (asosiy gʻoya)"],
      blocks: [
        { t: "words", items: [["result", "natija"], ["more than needed", "keragidan ortiq"], ["as much as needed", "kerakli miqdorda"]] },
        {
          t: "p",
          en: "**so / such** make an adjective stronger, and **that** shows the **result**. **too** = more than is good or possible. **enough** = as much as is needed.",
          uz: "**so / such** sifatni kuchaytiradi, **that** esa **natijani** koʻrsatadi. **too** = yaxshi yoki mumkin boʻlganidan ortiq. **enough** = kerakli miqdorda.",
        },
        {
          t: "table",
          caption: ["One situation, four ways", "Bitta vaziyat, toʻrt usul"],
          head: ["Sentence", "Idea"],
          rows: [
            ["The box was **so** heavy **that** I couldn't lift it.", "very + result"],
            ["It was **such** a heavy box **that** I couldn't lift it.", "very + noun + result"],
            ["The box was **too** heavy **to** lift.", "more than possible"],
            ["I wasn't strong **enough to** lift it.", "not as much as needed"],
          ],
        },
      ],
    },
    {
      id: "built",
      title: ["How it's built: so and such", "Qanday tuziladi: so va such"],
      blocks: [
        {
          t: "table",
          head: ["Word", "+", "Example"],
          rows: [
            ["**so**", "adjective / adverb", "The film was **so boring** that I fell asleep."],
            ["**so**", "many / much / few / little + noun", "There were **so many people** that we couldn't move."],
            ["**such**", "a / an + (adjective) + singular noun", "It was **such a boring film** that I fell asleep."],
            ["**such**", "(adjective) + plural / uncountable noun", "They are **such nice people**. It was **such good weather**."],
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**Look at what comes next:** adjective alone → **so**. A noun (with or without an adjective) → **such**. *so ~~a~~ nice* ✗ → *such a nice day* / *so nice*.",
          uz: "**Keyin nima kelishiga qarang:** faqat sifat → **so**. Ot (sifat bilan yoki sifatsiz) → **such**. *such a nice day* / *so nice*.",
        },
      ],
    },
    {
      id: "forms",
      title: ["too and enough", "too va enough"],
      blocks: [
        {
          t: "table",
          head: ["Word", "Position", "Example"],
          rows: [
            ["**too**", "**before** adjective / adverb", "It's **too expensive**. He drives **too fast**."],
            ["**too much / too many**", "before a noun", "**too much** sugar, **too many** cars"],
            ["**enough**", "**after** adjective / adverb", "Are you **warm enough**? She didn't run **fast enough**."],
            ["**enough**", "**before** a noun", "We have **enough time**. There aren't **enough chairs**."],
          ],
        },
        {
          t: "formula",
          title: ["+ (for somebody) + to + verb", "+ (for somebody) + to + feʼl"],
          rows: [
            { form: "+", formula: "too + adjective + (for sb) + **to** + verb", example: "This book is **too difficult for me to understand**.", uz: "too + sifat + (for kimdir) + to + feʼl" },
            { form: "+", formula: "adjective + enough + (for sb) + **to** + verb", example: "The water is **warm enough for us to swim**.", uz: "sifat + enough + (for kimdir) + to + feʼl" },
          ],
        },
      ],
    },
    {
      id: "more",
      title: ["too vs very", "too va very"],
      blocks: [
        {
          t: "p",
          en: "**very** = a lot (neutral). **too** = a problem (more than you want). *The dress is **very** expensive, but I'll buy it.* / *The dress is **too** expensive. I can't buy it.*",
          uz: "**very** = juda (neytral). **too** = muammo (xohlaganingizdan ortiq). *The dress is very expensive, but I'll buy it.* / *The dress is too expensive. I can't buy it.*",
        },
        {
          t: "note",
          tone: "tip",
          en: "In speech, **that** is often left out: *I was so tired (that) I went straight to bed.*",
          uz: "Ogʻzaki nutqda **that** koʻpincha tushirib qoldiriladi: *I was so tired (that) I went straight to bed.*",
        },
      ],
    },
    {
      id: "exceptions",
      title: ["Tricky cases", "Qiyin holatlar"],
      blocks: [
        {
          t: "p",
          en: "**No object pronoun at the end:** *The soup is too hot to eat ~~it~~.* The subject (*soup*) is already the thing you eat.",
          uz: "**Oxirida toʻldiruvchi olmosh yoʻq:** *The soup is too hot to eat.* (*it* yoʻq). Ega (*soup*) allaqachon yeyiladigan narsa.",
        },
        {
          t: "p",
          en: "**enough comes AFTER adjectives:** *He isn't ~~enough tall~~ tall enough.* But **before** nouns: *enough money*.",
          uz: "**enough sifatdan KEYIN keladi:** *He isn't tall enough.* Lekin otdan **oldin**: *enough money*.",
        },
        {
          t: "note",
          tone: "warn",
          en: "**such + a lot of:** *There was **such a lot of** traffic.* But **so much** traffic (not *so a lot of*).",
          uz: "**such + a lot of:** *There was such a lot of traffic.* Lekin **so much** traffic (*so a lot of* emas).",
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
            "**Strong feelings and stories:** *It was such an amazing trip that I want to go again.*",
            "**Explaining why not:** *I'm too tired to go out tonight.*",
            "**Rules and ability:** *You aren't old enough to vote.*",
          ],
          uz: [
            "**Kuchli his-tuygʻular va hikoyalar:** *It was such an amazing trip that I want to go again.*",
            "**Nega yoʻq ekanini tushuntirish:** *I'm too tired to go out tonight.*",
            "**Qoidalar va qobiliyat:** *You aren't old enough to vote.*",
          ],
        },
      ],
    },
    {
      id: "signals",
      title: ["Choosing the word", "Soʻzni tanlash"],
      blocks: [
        {
          t: "table",
          head: ["After the gap…", "Use"],
          rows: [
            ["adjective / adverb + that", "so"],
            ["a / an + noun, or a noun phrase + that", "such"],
            ["adjective + to (a problem)", "too"],
            ["adjective + enough / enough + noun", "enough"],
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
            ["**shunchalik** charchadimki, …", "I was **so** tired **that** …", "*…ki* = that."],
            ["**shunday** yaxshi kun ediki, …", "It was **such a** nice day **that** …", "Noun → such a."],
            ["ichish uchun **juda** issiq", "**too** hot **to** drink", "*juda* = too here (a problem)."],
            ["haydash uchun **yetarlicha** katta emas", "not old **enough to** drive", "enough after the adjective."],
          ],
        },
        {
          t: "p",
          en: "Uzbek *juda* can be **very** or **too**. If it is a problem (you can't do something), choose **too**.",
          uz: "Oʻzbekchadagi *juda* **very** yoki **too** boʻlishi mumkin. Agar bu muammo boʻlsa (biror narsani qila olmasangiz), **too** ni tanlang.",
        },
      ],
    },
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Keng tarqalgan xatolar va ular nega xato"],
      blocks: [
        { t: "mistake", wrong: "It was so a beautiful day.", right: "It was **such** a beautiful day.", why: ["a + noun → such.", "a + ot → such."] },
        { t: "mistake", wrong: "She isn't enough old to drive.", right: "She isn't **old enough** to drive.", why: ["enough after the adjective.", "enough sifatdan keyin."] },
        { t: "mistake", wrong: "The coffee is too hot to drink it.", right: "The coffee is too hot to drink.", why: ["No *it* at the end.", "Oxirida *it* yoʻq."] },
        { t: "mistake", wrong: "This bag is very heavy for me to carry.", right: "This bag is **too** heavy for me to carry.", why: ["A problem + to → too.", "Muammo + to → too."] },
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
            ["so + adjective + that", "so cold that…"],
            ["such (a) + adjective + noun + that", "such a cold day that…"],
            ["too + adjective + (for sb) + to", "too cold (for us) to swim"],
            ["adjective + enough + to / enough + noun", "warm enough to swim / enough money"],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "Adjective alone → so; with a noun → such.",
            "that shows the result (can be left out in speech).",
            "too = a problem; very = just a lot.",
            "enough after adjectives, before nouns.",
            "No *it* at the end of *too … to* sentences.",
          ],
          uz: [
            "Faqat sifat → so; ot bilan → such.",
            "that natijani koʻrsatadi (ogʻzaki nutqda tushirib qoldirilishi mumkin).",
            "too = muammo; very = shunchaki juda.",
            "enough sifatdan keyin, otdan oldin.",
            "*too … to* gaplari oxirida *it* yoʻq.",
          ],
        },
      ],
    },
  ],

  exercises: [
    {
      id: "st-e1",
      title: ["so or such?", "so mi yoki such mi?"],
      instr: ["Choose so or such.", "so yoki such ni tanlang."],
      questions: [
        { id: "st-e1-q1", kind: "choose", prompt: "The exam was ___ difficult that nobody finished it.", options: ["so", "such"], accepted: ["so"], hint: ["Adjective alone.", "Faqat sifat."], why: ["**so** + adjective.", "**so** + sifat."], tr: "Imtihon shunchalik qiyin ediki, hech kim uni tugatmadi." },
        { id: "st-e1-q2", kind: "choose", prompt: "It was ___ a difficult exam that nobody finished it.", options: ["such", "so"], accepted: ["such"], hint: ["a + adjective + noun.", "a + sifat + ot."], why: ["**such** a…", "**such** a…"], tr: "Bu shunday qiyin imtihon ediki, hech kim uni tugatmadi." },
        { id: "st-e1-q3", kind: "choose", prompt: "They are ___ kind people. Everyone loves them.", options: ["such", "so"], accepted: ["such"], hint: ["adjective + plural noun.", "sifat + koʻplikdagi ot."], why: ["**such** kind people.", "**such** kind people."], tr: "Ular shunday mehribon odamlar. Hamma ularni yaxshi koʻradi." },
        { id: "st-e1-q4", kind: "choose", prompt: "There were ___ many people that we couldn't get in.", options: ["so", "such"], accepted: ["so"], hint: ["… many + noun.", "… many + ot."], why: ["**so** many.", "**so** many."], tr: "Odamlar shunchalik koʻp ediki, ichkariga kira olmadik." },
        { id: "st-e1-q5", kind: "choose", prompt: "He speaks ___ quickly that I can't understand him.", options: ["so", "such"], accepted: ["so"], hint: ["Adverb.", "Ravish."], why: ["**so** + adverb.", "**so** + ravish."], tr: "U shunchalik tez gapiradiki, uni tushuna olmayman." },
        { id: "st-e1-q6", kind: "choose", prompt: "We had ___ good weather that we stayed outside all day.", options: ["such", "so"], accepted: ["such"], hint: ["adjective + uncountable noun.", "sifat + sanalmaydigan ot."], why: ["**such** good weather.", "**such** good weather."], tr: "Havo shunday yaxshi ediki, kun boʻyi tashqarida boʻldik." },
        { id: "st-e1-q7", kind: "choose", prompt: "I have ___ much homework that I can't go out.", options: ["so", "such"], accepted: ["so"], hint: ["… much + noun.", "… much + ot."], why: ["**so** much.", "**so** much."], tr: "Uy vazifam shunchalik koʻpki, tashqariga chiqa olmayman." },
      ],
    },
    {
      id: "st-e2",
      title: ["too or enough?", "too mi yoki enough mi?"],
      instr: ["Choose the right answer.", "Toʻgʻri javobni tanlang."],
      questions: [
        { id: "st-e2-q1", kind: "choose", prompt: "He's only 15. He's ___ to drive a car.", options: ["too young", "young enough", "enough young"], accepted: ["too young"], hint: ["A problem.", "Muammo."], why: ["**too young**.", "**too young**."], tr: "U endigina 15 yoshda. Mashina haydash uchun juda yosh." },
        { id: "st-e2-q2", kind: "choose", prompt: "Is the room ___ for 30 students?", options: ["big enough", "enough big", "too big"], accepted: ["big enough"], hint: ["Is it as big as needed?", "Kerakli darajada kattami?"], why: ["**big enough**.", "**big enough**."], tr: "Xona 30 ta oʻquvchi uchun yetarlicha kattami?" },
        { id: "st-e2-q3", kind: "choose", prompt: "We don't have ___ to buy a new car.", options: ["enough money", "money enough", "too much money"], accepted: ["enough money"], hint: ["enough + noun.", "enough + ot."], why: ["**enough money**.", "**enough money**."], tr: "Yangi mashina sotib olishga pulimiz yetarli emas." },
        { id: "st-e2-q4", kind: "choose", prompt: "There's ___ sugar in this tea. I can't drink it.", options: ["too much", "too many", "enough"], accepted: ["too much"], hint: ["Uncountable, a problem.", "Sanalmaydigan, muammo."], why: ["**too much** sugar.", "**too much** sugar."], tr: "Bu choyda shakar juda koʻp. Uni icha olmayman." },
        { id: "st-e2-q5", kind: "choose", prompt: "There are ___ cars in the city centre.", options: ["too many", "too much", "enough much"], accepted: ["too many"], hint: ["Countable plural, a problem.", "Sanaladigan koʻplik, muammo."], why: ["**too many** cars.", "**too many** cars."], tr: "Shahar markazida mashinalar juda koʻp." },
        { id: "st-e2-q6", kind: "choose", prompt: "She didn't study ___ to pass.", options: ["hard enough", "enough hard", "too hard"], accepted: ["hard enough"], hint: ["enough after the adverb.", "enough ravishdan keyin."], why: ["**hard enough**.", "**hard enough**."], tr: "U imtihondan oʻtish uchun yetarlicha oʻqimadi." },
      ],
    },
    {
      id: "st-e3",
      title: ["Rewrite the sentence", "Gapni qayta yozing"],
      instr: ["Type the missing words.", "Tushib qolgan soʻzlarni yozing."],
      questions: [
        { id: "st-e3-q1", kind: "type", prompt: "The film was so funny that we laughed all night. → It was ___ funny film that we laughed all night.", accepted: ["such a"], hint: ["… a + adjective + noun.", "… a + sifat + ot."], why: ["**such a**.", "**such a**."], tr: "Bu shunday kulgili film ediki, butun kecha kuldik." },
        { id: "st-e3-q2", kind: "type", prompt: "The water is very cold. We can't swim. → The water is ___ cold to swim in.", accepted: ["too"], hint: ["A problem + to.", "Muammo + to."], why: ["**too** cold.", "**too** cold."], tr: "Suv suzish uchun juda sovuq." },
        { id: "st-e3-q3", kind: "type", prompt: "He is very short. He can't reach the shelf. → He isn't ___ to reach the shelf.", accepted: ["tall enough"], hint: ["opposite adjective + enough.", "teskari sifat + enough."], why: ["**tall enough**.", "**tall enough**."], tr: "U javonga yetish uchun yetarlicha baland emas." },
        { id: "st-e3-q4", kind: "type", prompt: "It was such a hot day that we stayed in. → The day was ___ hot that we stayed in.", accepted: ["so"], hint: ["Adjective alone.", "Faqat sifat."], why: ["**so** hot.", "**so** hot."], tr: "Kun shunchalik issiq ediki, ichkarida qoldik." },
        { id: "st-e3-q5", kind: "type", prompt: "The box is too heavy for me. → I'm not strong ___ to carry the box.", accepted: ["enough"], hint: ["adjective + …", "sifat + …"], why: ["strong **enough**.", "strong **enough**."], tr: "Qutini koʻtarish uchun yetarlicha kuchli emasman." },
        { id: "st-e3-q6", kind: "type", prompt: "This question is difficult. I can't answer it. → This question is too difficult ___ me to answer.", accepted: ["for"], hint: ["too + adjective + … sb + to.", "too + sifat + … kimdir + to."], why: ["too difficult **for** me.", "too difficult **for** me."], tr: "Bu savol men javob berishim uchun juda qiyin." },
      ],
    },
    {
      id: "st-e4",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing."],
      questions: [
        { id: "st-e4-q1", kind: "mistake", prompt: "It was so an exciting match that everyone was shouting.", badIndex: 2, accepted: ["such"], hint: ["an + noun.", "an + ot."], why: ["*It was **such** an exciting match*.", "*It was such an exciting match*."], tr: "Bu shunday hayajonli oʻyin ediki, hamma baqirayotgan edi." },
        { id: "st-e4-q2", kind: "mistake", prompt: "This bag is too heavy carry.", badIndex: 5, accepted: ["to carry"], hint: ["too + adjective + … + verb.", "too + sifat + … + feʼl."], why: ["*too heavy **to carry***.", "*too heavy to carry*."], tr: "Bu sumka koʻtarish uchun juda ogʻir." },
        { id: "st-e4-q3", kind: "mistake", prompt: "There are too much people in this room.", badIndex: 3, accepted: ["many"], hint: ["*people* is countable.", "*people* sanaladigan."], why: ["*too **many** people*.", "*too many people*."], tr: "Bu xonada odamlar juda koʻp." },
        { id: "st-e4-q4", kind: "mistake", prompt: "She was very tired to finish her homework.", badIndex: 2, accepted: ["too"], hint: ["A problem + to.", "Muammo + to."], why: ["*She was **too** tired to finish*.", "*She was too tired to finish*."], tr: "U uy vazifasini tugatish uchun juda charchagan edi." },
        { id: "st-e4-q5", kind: "mistake", prompt: "It was such cold that the lake froze.", badIndex: 2, accepted: ["so"], hint: ["Adjective alone.", "Faqat sifat."], why: ["*It was **so** cold*.", "*It was so cold*."], tr: "Shunchalik sovuq ediki, koʻl muzlab qoldi." },
        { id: "st-e4-q6", kind: "rightwrong", prompt: "The shoes are too small for me to wear them.", accepted: ["wrong"], hint: ["Look at the end.", "Oxiriga qarang."], why: ["→ *…too small for me to wear.* (no *them*)", "→ *…too small for me to wear.* (*them* yoʻq)"], tr: "Tufli men kiyishim uchun juda kichkina." },
      ],
    },
    {
      id: "st-e5",
      title: ["Right or wrong?", "Toʻgʻrimi yoki xato?"],
      instr: ["Is the sentence correct?", "Gap toʻgʻrimi?"],
      questions: [
        { id: "st-e5-q1", kind: "rightwrong", prompt: "It was such a long journey that we slept in the car.", accepted: ["right"], hint: ["such a + adjective + noun?", "such a + sifat + ot?"], why: ["Correct.", "Toʻgʻri."], tr: "Bu shunday uzoq yoʻl ediki, mashinada uxladik." },
        { id: "st-e5-q2", kind: "rightwrong", prompt: "Do we have enough chairs for everyone?", accepted: ["right"], hint: ["enough + noun?", "enough + ot?"], why: ["Correct.", "Toʻgʻri."], tr: "Hamma uchun stullar yetarlimi?" },
        { id: "st-e5-q3", kind: "rightwrong", prompt: "The test was so easy that everyone passed.", accepted: ["right"], hint: ["so + adjective + that?", "so + sifat + that?"], why: ["Correct.", "Toʻgʻri."], tr: "Test shunchalik oson ediki, hamma oʻtdi." },
        { id: "st-e5-q4", kind: "rightwrong", prompt: "He has such many books that he needs a new bookcase.", accepted: ["wrong"], hint: ["… many + noun.", "… many + ot."], why: ["→ *so many books*.", "→ *so many books*."], tr: "Uning kitoblari shunchalik koʻpki, yangi kitob javoni kerak." },
        { id: "st-e5-q5", kind: "rightwrong", prompt: "The music was too loud for us to hear each other.", accepted: ["right"], hint: ["too + adjective + for sb + to?", "too + sifat + for kimdir + to?"], why: ["Correct.", "Toʻgʻri."], tr: "Musiqa bir-birimizni eshitishimiz uchun juda baland edi." },
        { id: "st-e5-q6", kind: "rightwrong", prompt: "You're not enough old to watch this film.", accepted: ["wrong"], hint: ["enough position?", "enough ning oʻrni?"], why: ["→ *You're not **old enough**…*", "→ *You're not old enough…*"], tr: "Siz bu filmni koʻrish uchun yetarlicha katta emassiz." },
      ],
    },
    {
      id: "st-e6",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English.", "Gapni ingliz tilida yozing."],
      questions: [
        { id: "st-e6-q1", kind: "translate", prompt: "Choy ichish uchun juda issiq.", accepted: ["The tea is too hot to drink.", "Tea is too hot to drink.", "This tea is too hot to drink.", "The tea is too hot for me to drink."], hint: ["too + adjective + to.", "too + sifat + to."], why: ["The tea is **too hot to** drink.", "The tea is **too hot to** drink."], tr: "The tea is too hot to drink." },
        { id: "st-e6-q2", kind: "translate", prompt: "U haydash uchun yetarlicha katta emas.", accepted: ["He isn't old enough to drive.", "She isn't old enough to drive.", "He is not old enough to drive.", "She is not old enough to drive.", "He's not old enough to drive.", "She's not old enough to drive."], hint: ["adjective + enough + to.", "sifat + enough + to."], why: ["He isn't **old enough to** drive.", "He isn't **old enough to** drive."], tr: "He isn't old enough to drive." },
        { id: "st-e6-q3", kind: "translate", prompt: "Shunchalik charchadimki, darhol uxlab qoldim.", accepted: ["I was so tired that I fell asleep immediately.", "I was so tired I fell asleep immediately.", "I was so tired that I fell asleep at once.", "I was so tired that I fell asleep straight away.", "I was so tired that I immediately fell asleep."], hint: ["so + adjective + that.", "so + sifat + that."], why: ["I was **so** tired **that** I fell asleep immediately.", "I was **so** tired **that** I fell asleep immediately."], tr: "I was so tired that I fell asleep immediately." },
        { id: "st-e6-q4", kind: "translate", prompt: "Bu shunday yaxshi kitob ediki, uni ikki marta oʻqidim.", accepted: ["It was such a good book that I read it twice.", "It was such a good book I read it twice.", "This was such a good book that I read it twice.", "It was such a great book that I read it twice."], hint: ["such a + adjective + noun + that.", "such a + sifat + ot + that."], why: ["It was **such a** good book **that** I read it twice.", "It was **such a** good book **that** I read it twice."], tr: "It was such a good book that I read it twice." },
      ],
    },
    {
      id: "st-e7",
      title: ["Mixed practice", "Aralash mashq"],
      instr: ["Type one or two words.", "Bir yoki ikki soʻz yozing."],
      questions: [
        { id: "st-e7-q1", kind: "type", prompt: "I've eaten ___ much. I feel sick.", accepted: ["too"], hint: ["A problem.", "Muammo."], why: ["**too** much.", "**too** much."], tr: "Juda koʻp yeb qoʻydim. Koʻnglim aynayapti." },
        { id: "st-e7-q2", kind: "type", prompt: "Is your coffee sweet ___?", accepted: ["enough"], hint: ["As much as needed.", "Kerakli darajada."], why: ["sweet **enough**.", "sweet **enough**."], tr: "Qahvangiz yetarlicha shirinmi?" },
        { id: "st-e7-q3", kind: "type", prompt: "Navoi wrote ___ beautiful poems that people still read them today.", accepted: ["such"], hint: ["adjective + plural noun.", "sifat + koʻplikdagi ot."], why: ["**such** beautiful poems.", "**such** beautiful poems."], tr: "Navoiy shunday goʻzal sheʼrlar yozganki, odamlar ularni bugun ham oʻqiydi." },
        { id: "st-e7-q4", kind: "type", prompt: "The bus was ___ late that we missed the start of the film.", accepted: ["so"], hint: ["Adjective alone.", "Faqat sifat."], why: ["**so** late.", "**so** late."], tr: "Avtobus shunchalik kechikdiki, filmning boshidan qoldik." },
        { id: "st-e7-q5", kind: "type", prompt: "There weren't ___ seats, so some people stood.", accepted: ["enough"], hint: ["… + noun.", "… + ot."], why: ["**enough** seats.", "**enough** seats."], tr: "Oʻrindiqlar yetarli emas edi, shuning uchun baʼzi odamlar turib qoldi." },
        { id: "st-e7-q6", kind: "type", prompt: "There was ___ a lot of traffic that we were an hour late.", accepted: ["such"], hint: ["… a lot of.", "… a lot of."], why: ["**such** a lot of.", "**such** a lot of."], tr: "Tirbandlik shunchalik koʻp ediki, bir soat kechikdik." },
      ],
    },
  ],
};
