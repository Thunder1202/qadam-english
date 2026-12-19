import type { Lesson } from "../../../lib/types";

/* B2 · Lesson 14 · Phrasal verbs: meaning, separable vs inseparable, three-part verbs, common B2 list. */

export const lesson: Lesson = {
  id: "b2-phrasal-verbs",
  n: 14,
  title: ["Phrasal verbs", "Frazaviy feʼllar"],
  summary: [
    "Use verb + particle combinations correctly: *She **turned** the offer **down**. I **came across** an old photo. We **ran out of** milk.*",
    "Feʼl + yuklama birikmalarini toʻgʻri ishlatasiz: *She turned the offer down. I came across an old photo. We ran out of milk.*",
  ],

  glossary: {
    "phrasal verb": "frazaviy feʼl (feʼl + yuklama)",
    particle: "yuklama (up, off, out…)",
    separable: "ajraladigan",
    inseparable: "ajralmaydigan",
    pronoun: "olmosh (it, them, him…)",
    "literal": "toʻgʻridan-toʻgʻri maʼnoli",
  },

  sections: [
    {
      id: "what",
      title: ["What is it? (the big idea)", "Bu nima? (asosiy gʻoya)"],
      blocks: [
        { t: "words", items: [["phrasal verb", "frazaviy feʼl"], ["particle", "yuklama (up, off, out…)"]] },
        {
          t: "p",
          en: "A **phrasal verb** = a verb + a **particle** (*up, down, off, out, on, in, over…*). Together they often have a **new meaning** you can't guess from the parts: *give* + *up* = stop doing something.",
          uz: "**Frazaviy feʼl** = feʼl + **yuklama** (*up, down, off, out, on, in, over…*). Birgalikda ular koʻpincha qismlaridan taxmin qilib boʻlmaydigan **yangi maʼno** beradi: *give* + *up* = biror narsani qilishni toʻxtatmoq.",
        },
        {
          t: "table",
          caption: ["Literal vs new meaning", "Toʻgʻri va yangi maʼno"],
          head: ["Sentence", "Meaning"],
          rows: [
            ["He **looked up** at the sky.", "literal: looked upwards"],
            ["He **looked up** the word.", "new: searched in a dictionary"],
            ["The plane **took off**.", "new: left the ground"],
          ],
        },
      ],
    },
    {
      id: "built",
      title: ["How it's built: where does the object go?", "Qanday tuziladi: toʻldiruvchi qayerga qoʻyiladi?"],
      blocks: [
        { t: "words", items: [["separable", "ajraladigan"], ["inseparable", "ajralmaydigan"], ["pronoun", "olmosh"]] },
        {
          t: "table",
          head: ["Type", "Rule", "Example"],
          rows: [
            ["**No object**", "verb + particle", "The car **broke down**. Prices **went up**."],
            ["**Separable**", "object before or after the particle", "**Turn off** the light / **Turn** the light **off**."],
            ["**Separable + pronoun**", "pronoun **must** go in the middle", "**Turn it off**. (not *turn off it*)"],
            ["**Inseparable**", "object always after", "I'm **looking for** my keys. **Look after** them."],
            ["**Three-part**", "verb + 2 particles + object", "We **ran out of** bread. I **look forward to** it."],
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**it / them / him / her go in the middle** of a separable phrasal verb: *Pick **it** up. Write **them** down. Call **her** back.*",
          uz: "**it / them / him / her ajraladigan frazaviy feʼlning oʻrtasiga qoʻyiladi:** *Pick it up. Write them down. Call her back.*",
        },
      ],
    },
    {
      id: "forms",
      title: ["Common B2 phrasal verbs", "B2 dagi keng tarqalgan frazaviy feʼllar"],
      blocks: [
        {
          t: "table",
          head: ["Phrasal verb", "Meaning", "Uzbek"],
          rows: [
            ["give up (sth / -ing)", "stop trying or doing", "tashlamoq, voz kechmoq"],
            ["turn down (sth)", "refuse", "rad etmoq"],
            ["put off (sth / -ing)", "postpone", "keyinga qoldirmoq"],
            ["come across (sth)", "find by chance", "tasodifan duch kelmoq"],
            ["find out (sth)", "discover information", "bilib olmoq"],
            ["get over (sth)", "recover from", "oʻziga kelmoq, yengmoq"],
            ["carry on (-ing)", "continue", "davom ettirmoq"],
            ["set up (sth)", "start (a business)", "tashkil qilmoq"],
            ["take up (sth)", "start a hobby", "(mashgʻulot) boshlamoq"],
            ["run out of (sth)", "have none left", "tugab qolmoq"],
            ["get on with (sb)", "have a good relationship", "chiqishmoq, kelishmoq"],
            ["put up with (sth)", "tolerate", "chidamoq"],
          ],
        },
      ],
    },
    {
      id: "more",
      title: ["Particles have meanings too", "Yuklamalarning ham maʼnosi bor"],
      blocks: [
        {
          t: "table",
          head: ["Particle", "Idea", "Examples"],
          rows: [
            ["**up**", "increase, complete", "go up, speak up, eat up, use up"],
            ["**down**", "decrease, stop", "slow down, calm down, cut down on"],
            ["**off**", "leave, stop working", "take off, set off, switch off"],
            ["**out**", "disappear, outside, find", "run out, find out, go out"],
            ["**on**", "continue", "carry on, go on, keep on"],
            ["**over**", "from start to end, recover", "think over, get over"],
          ],
        },
        {
          t: "note",
          tone: "tip",
          en: "Learn phrasal verbs **in sentences**, not in lists: *I **gave up** sugar last year.* It's easier to remember.",
          uz: "Frazaviy feʼllarni roʻyxatda emas, **gaplar ichida** oʻrganing: *I gave up sugar last year.* Shunda eslab qolish osonroq.",
        },
      ],
    },
    {
      id: "exceptions",
      title: ["Tricky cases", "Qiyin holatlar"],
      blocks: [
        {
          t: "p",
          en: "**One phrasal verb, many meanings:** *take off* = leave the ground (plane) / remove clothes / become successful quickly. Use the context.",
          uz: "**Bitta frazaviy feʼl, koʻp maʼno:** *take off* = havoga koʻtarilmoq (samolyot) / kiyimni yechmoq / tez muvaffaqiyat qozonmoq. Kontekstdan foydalaning.",
        },
        {
          t: "p",
          en: "**After a phrasal verb that ends in a preposition, use -ing:** *give up **smoking**, carry on **working**, look forward to **seeing**.*",
          uz: "**Predlog bilan tugaydigan frazaviy feʼldan keyin -ing ishlating:** *give up smoking, carry on working, look forward to seeing.*",
        },
        {
          t: "note",
          tone: "warn",
          en: "**Three-part verbs never separate:** *We ran out of it* (not *ran it out of*). *I can't put up with him.*",
          uz: "**Uch qismli feʼllar hech qachon ajralmaydi:** *We ran out of it* (*ran it out of* emas). *I can't put up with him.*",
        },
      ],
    },
    {
      id: "use",
      title: ["When we use it", "Qachon ishlatamiz"],
      blocks: [
        {
          t: "steps",
          title: ["Phrasal verb or formal verb?", "Frazaviy feʼlmi yoki rasmiy feʼlmi?"],
          en: [
            "**Speaking and informal writing:** phrasal verbs sound natural. *Can we put off the meeting?*",
            "**Formal essays:** one-word verbs are often better. *The meeting was postponed.*",
            "**At B2** you need both: understand phrasal verbs in listening, use formal verbs in essays.",
          ],
          uz: [
            "**Ogʻzaki va norasmiy yozuv:** frazaviy feʼllar tabiiy eshitiladi. *Can we put off the meeting?*",
            "**Rasmiy insholar:** koʻpincha bir soʻzli feʼllar yaxshiroq. *The meeting was postponed.*",
            "**B2 da** ikkalasi ham kerak: tinglashda frazaviy feʼllarni tushunish, inshoda rasmiy feʼllarni ishlatish.",
          ],
        },
      ],
    },
    {
      id: "signals",
      title: ["Formal equivalents", "Rasmiy muqobillari"],
      blocks: [
        {
          t: "table",
          head: ["Phrasal verb", "Formal verb"],
          rows: [
            ["put off", "postpone"],
            ["turn down", "refuse / reject"],
            ["find out", "discover"],
            ["carry on", "continue"],
            ["set up", "establish"],
            ["go up", "increase"],
            ["cut down on", "reduce"],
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
            ["chekishni **tashladi**", "he **gave up** smoking", "One Uzbek verb = verb + particle."],
            ["uni **oʻchiring**", "**turn it off**", "Pronoun in the middle."],
            ["sut **tugab qoldi**", "we **ran out of** milk", "Three parts, together."],
            ["oʻzim **chiday olmayman**", "I can't **put up with** it", "Learn as one unit."],
          ],
        },
        {
          t: "p",
          en: "Uzbek has compound verbs like *olib kelmoq, yozib olmoq*: two words, one meaning. Phrasal verbs work the same way. Learn the **whole unit**.",
          uz: "Oʻzbek tilida *olib kelmoq, yozib olmoq* kabi qoʻshma feʼllar bor: ikki soʻz, bitta maʼno. Frazaviy feʼllar ham xuddi shunday ishlaydi. **Butun birikmani** oʻrganing.",
        },
      ],
    },
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Keng tarqalgan xatolar va ular nega xato"],
      blocks: [
        { t: "mistake", wrong: "Can you turn off it?", right: "Can you turn **it** off?", why: ["Pronoun goes in the middle.", "Olmosh oʻrtaga qoʻyiladi."] },
        { t: "mistake", wrong: "I'm looking my glasses for.", right: "I'm looking **for** my glasses.", why: ["*look for* doesn't separate.", "*look for* ajralmaydi."] },
        { t: "mistake", wrong: "She gave up to eat meat.", right: "She gave up **eating** meat.", why: ["give up + -ing.", "give up + -ing."] },
        { t: "mistake", wrong: "We've run out sugar.", right: "We've run out **of** sugar.", why: ["*run out of* has three parts.", "*run out of* uch qismdan iborat."] },
      ],
    },
    {
      id: "summary",
      title: ["Summary: cheat sheet", "Xulosa: qisqa eslatma"],
      blocks: [
        {
          t: "table",
          head: ["Type", "Example"],
          rows: [
            ["no object", "The car broke down."],
            ["separable", "Turn the TV off / Turn off the TV / Turn it off."],
            ["inseparable", "Look after your sister / Look after her."],
            ["three-part", "I can't put up with the noise."],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "A phrasal verb is one unit with its own meaning.",
            "Separable + pronoun: pronoun in the middle.",
            "Inseparable and three-part verbs never split.",
            "Preposition at the end → -ing after it.",
            "Formal writing: often use the one-word verb.",
          ],
          uz: [
            "Frazaviy feʼl – oʻz maʼnosiga ega bitta birlik.",
            "Ajraladigan + olmosh: olmosh oʻrtada.",
            "Ajralmaydigan va uch qismli feʼllar hech qachon ajralmaydi.",
            "Oxirida predlog → undan keyin -ing.",
            "Rasmiy yozuvda: koʻpincha bir soʻzli feʼlni ishlating.",
          ],
        },
      ],
    },
  ],

  exercises: [
    {
      id: "pv-e1",
      title: ["Choose the phrasal verb", "Frazaviy feʼlni tanlang"],
      instr: ["Choose the right answer.", "Toʻgʻri javobni tanlang."],
      questions: [
        { id: "pv-e1-q1", kind: "choose", prompt: "I've decided to ___ chocolate for a month.", options: ["give up", "give in", "give out"], accepted: ["give up"], hint: ["= stop eating.", "= yeyishni toʻxtatmoq."], why: ["**give up** = stop.", "**give up** = toʻxtatmoq."], tr: "Bir oy shokolad yemaslikka qaror qildim." },
        { id: "pv-e1-q2", kind: "choose", prompt: "They offered him the job, but he ___ it ___.", options: ["turned … down", "turned … up", "turned … over"], accepted: ["turned … down", "turned ... down"], hint: ["= refused.", "= rad etdi."], why: ["**turned it down** = refused.", "**turned it down** = rad etdi."], tr: "Unga ish taklif qilishdi, lekin u rad etdi." },
        { id: "pv-e1-q3", kind: "choose", prompt: "I ___ an old letter from my grandmother while I was cleaning.", options: ["came across", "came over", "came up"], accepted: ["came across"], hint: ["= found by chance.", "= tasodifan topdim."], why: ["**came across**.", "**came across**."], tr: "Tozalayotganimda buvimning eski xatini topib oldim." },
        { id: "pv-e1-q4", kind: "choose", prompt: "We've ___ milk. Can you buy some?", options: ["run out of", "run into", "run over"], accepted: ["run out of"], hint: ["= have none left.", "= hech qolmadi."], why: ["**run out of**.", "**run out of**."], tr: "Sutimiz tugab qoldi. Sotib olib kela olasizmi?" },
        { id: "pv-e1-q5", kind: "choose", prompt: "The meeting has been ___ until Friday.", options: ["put off", "put on", "put up"], accepted: ["put off"], hint: ["= postponed.", "= qoldirildi."], why: ["**put off**.", "**put off**."], tr: "Yigʻilish jumagacha qoldirildi." },
        { id: "pv-e1-q6", kind: "choose", prompt: "It took her months to ___ the flu.", options: ["get over", "get on", "get off"], accepted: ["get over"], hint: ["= recover from.", "= tuzalmoq."], why: ["**get over**.", "**get over**."], tr: "Grippdan tuzalishi uchun unga bir necha oy kerak boʻldi." },
        { id: "pv-e1-q7", kind: "choose", prompt: "I really ___ my sister. We never argue.", options: ["get on with", "get away with", "get out of"], accepted: ["get on with"], hint: ["= have a good relationship.", "= yaxshi munosabatda boʻlmoq."], why: ["**get on with**.", "**get on with**."], tr: "Singlim bilan juda yaxshi chiqishaman. Hech qachon janjallashmaymiz." },
      ],
    },
    {
      id: "pv-e2",
      title: ["Where does it go?", "U qayerga qoʻyiladi?"],
      instr: ["Choose the correct word order.", "Toʻgʻri soʻz tartibini tanlang."],
      questions: [
        { id: "pv-e2-q1", kind: "choose", prompt: "The music is too loud. Please ___.", options: ["turn it down", "turn down it", "it turn down"], accepted: ["turn it down"], hint: ["Pronoun + separable.", "Olmosh + ajraladigan."], why: ["**turn it down**.", "**turn it down**."], tr: "Musiqa juda baland. Iltimos, pasaytiring." },
        { id: "pv-e2-q2", kind: "choose", prompt: "Who's going to ___ while you're away?", options: ["look after the dog", "look the dog after", "after look the dog"], accepted: ["look after the dog"], hint: ["*look after* is inseparable.", "*look after* ajralmaydi."], why: ["**look after the dog**.", "**look after the dog**."], tr: "Siz yoʻqligingizda itga kim qaraydi?" },
        { id: "pv-e2-q3", kind: "choose", prompt: "This is my phone number. ___.", options: ["Write it down", "Write down it", "Down write it"], accepted: ["Write it down"], hint: ["Pronoun in the middle.", "Olmosh oʻrtada."], why: ["**Write it down**.", "**Write it down**."], tr: "Bu mening telefon raqamim. Yozib oling." },
        { id: "pv-e2-q4", kind: "choose", prompt: "I can't ___ any longer!", options: ["put up with this noise", "put this noise up with", "put up this noise with"], accepted: ["put up with this noise"], hint: ["Three parts never split.", "Uch qism hech qachon ajralmaydi."], why: ["**put up with this noise**.", "**put up with this noise**."], tr: "Bu shovqinga boshqa chiday olmayman!" },
        { id: "pv-e2-q5", kind: "choose", prompt: "Your shoes are dirty. ___ before you come in.", options: ["Take them off", "Take off them", "Them take off"], accepted: ["Take them off"], hint: ["Pronoun in the middle.", "Olmosh oʻrtada."], why: ["**Take them off**.", "**Take them off**."], tr: "Oyoq kiyimingiz iflos. Kirishdan oldin yeching." },
        { id: "pv-e2-q6", kind: "rightwrong", prompt: "Can you pick up the kids from school today?", accepted: ["right"], hint: ["Noun object: before or after?", "Ot toʻldiruvchi: oldin yoki keyin?"], why: ["Correct (also *pick the kids up*).", "Toʻgʻri (yana *pick the kids up*)."], tr: "Bugun bolalarni maktabdan olib kela olasizmi?" },
      ],
    },
    {
      id: "pv-e3",
      title: ["Type the particle", "Yuklamani yozing"],
      instr: ["Type the missing particle(s).", "Tushib qolgan yuklama(lar)ni yozing."],
      questions: [
        { id: "pv-e3-q1", kind: "type", prompt: "I don't know this word. I'll look it ___ in the dictionary.", accepted: ["up"], hint: ["= search for information.", "= maʼlumot qidirmoq."], why: ["look **up**.", "look **up**."], tr: "Bu soʻzni bilmayman. Lugʻatdan qarab chiqaman." },
        { id: "pv-e3-q2", kind: "type", prompt: "Our car broke ___ on the way to Samarkand.", accepted: ["down"], hint: ["= stopped working.", "= ishlamay qoldi."], why: ["broke **down**.", "broke **down**."], tr: "Samarqandga ketayotganda mashinamiz buzilib qoldi." },
        { id: "pv-e3-q3", kind: "type", prompt: "Don't stop! Carry ___ reading.", accepted: ["on"], hint: ["= continue.", "= davom ettirmoq."], why: ["carry **on**.", "carry **on**."], tr: "Toʻxtamang! Oʻqishni davom ettiring." },
        { id: "pv-e3-q4", kind: "type", prompt: "We need to find ___ what time the train leaves.", accepted: ["out"], hint: ["= discover information.", "= maʼlumot bilib olmoq."], why: ["find **out**.", "find **out**."], tr: "Poyezd soat nechada joʻnashini bilib olishimiz kerak." },
        { id: "pv-e3-q5", kind: "type", prompt: "The plane took ___ two hours late.", accepted: ["off"], hint: ["= left the ground.", "= havoga koʻtarildi."], why: ["took **off**.", "took **off**."], tr: "Samolyot ikki soat kechikib uchdi." },
        { id: "pv-e3-q6", kind: "type", prompt: "My uncle set ___ his own company in 2019.", accepted: ["up"], hint: ["= started a business.", "= biznes boshladi."], why: ["set **up**.", "set **up**."], tr: "Amakim 2019-yilda oʻz kompaniyasini tashkil qildi." },
        { id: "pv-e3-q7", kind: "type", prompt: "I'm trying to cut ___ on sugar.", accepted: ["down"], hint: ["= reduce; *cut … on*.", "= kamaytirmoq; *cut … on*."], why: ["cut **down** on.", "cut **down** on."], tr: "Shakarni kamaytirishga harakat qilyapman." },
      ],
    },
    {
      id: "pv-e4",
      title: ["Phrasal or formal?", "Frazaviymi yoki rasmiymi?"],
      instr: ["Type the phrasal verb with the same meaning (past form if needed).", "Xuddi shu maʼnodagi frazaviy feʼlni yozing (kerak boʻlsa oʻtgan shaklda)."],
      questions: [
        { id: "pv-e4-q1", kind: "type", prompt: "They postponed the match. = They ___ the match.", accepted: ["put off"], hint: ["put + …", "put + …"], why: ["**put off**.", "**put off**."], tr: "Ular oʻyinni qoldirishdi." },
        { id: "pv-e4-q2", kind: "type", prompt: "She refused the invitation. = She ___ the invitation.", accepted: ["turned down"], hint: ["turn + …", "turn + …"], why: ["**turned down**.", "**turned down**."], tr: "U taklifni rad etdi." },
        { id: "pv-e4-q3", kind: "type", prompt: "Prices increased last year. = Prices ___ last year.", accepted: ["went up"], hint: ["go + … (past).", "go + … (oʻtgan)."], why: ["**went up**.", "**went up**."], tr: "Oʻtgan yili narxlar oshdi." },
        { id: "pv-e4-q4", kind: "type", prompt: "Please continue working. = Please ___ working.", accepted: ["carry on", "keep on", "go on"], hint: ["carry + …", "carry + …"], why: ["**carry on**.", "**carry on**."], tr: "Iltimos, ishlashda davom eting." },
        { id: "pv-e4-q5", kind: "type", prompt: "I discovered the truth. = I ___ the truth.", accepted: ["found out"], hint: ["find + … (past).", "find + … (oʻtgan)."], why: ["**found out**.", "**found out**."], tr: "Men haqiqatni bilib oldim." },
        { id: "pv-e4-q6", kind: "type", prompt: "He started playing chess as a hobby. = He ___ chess.", accepted: ["took up"], hint: ["take + … (past).", "take + … (oʻtgan)."], why: ["**took up**.", "**took up**."], tr: "U shaxmat oʻynashni boshladi." },
      ],
    },
    {
      id: "pv-e5",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one. For 'right or wrong', choose.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing. 'Toʻgʻri yoki xato' savollarida tanlang."],
      questions: [
        { id: "pv-e5-q1", kind: "mistake", prompt: "She gave up smoke last year.", badIndex: 3, accepted: ["smoking"], hint: ["give up + -ing.", "give up + -ing."], why: ["*She gave up **smoking***.", "*She gave up smoking*."], tr: "U oʻtgan yili chekishni tashladi." },
        { id: "pv-e5-q2", kind: "mistake", prompt: "We ran out from petrol on the motorway.", badIndex: 3, accepted: ["of"], hint: ["run out …", "run out …"], why: ["*ran out **of***.", "*ran out of*."], tr: "Avtomagistralda benzinimiz tugab qoldi." },
        { id: "pv-e5-q3", kind: "mistake", prompt: "I'm looking forward to meet you.", badIndex: 4, accepted: ["meeting"], hint: ["look forward to + -ing.", "look forward to + -ing."], why: ["*to **meeting***.", "*to meeting*."], tr: "Siz bilan uchrashishni intiqlik bilan kutyapman." },
        { id: "pv-e5-q4", kind: "mistake", prompt: "He finally got on the shock of losing his job.", badIndex: 3, accepted: ["over"], hint: ["= recovered from.", "= oʻziga keldi."], why: ["*got **over***.", "*got over*."], tr: "U nihoyat ishidan ayrilish zarbasidan oʻziga keldi." },
        { id: "pv-e5-q5", kind: "rightwrong", prompt: "This coat is yours. Try on it.", accepted: ["wrong"], hint: ["Pronoun position?", "Olmosh oʻrni?"], why: ["→ *Try **it** on.*", "→ *Try it on.*"], tr: "Bu palto sizniki. Kiyib koʻring." },
        { id: "pv-e5-q6", kind: "rightwrong", prompt: "I came across an interesting article yesterday.", accepted: ["right"], hint: ["come across + noun?", "come across + ot?"], why: ["Correct.", "Toʻgʻri."], tr: "Kecha qiziqarli maqolaga duch keldim." },
      ],
    },
    {
      id: "pv-e6",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English. Use a phrasal verb.", "Gapni ingliz tilida yozing. Frazaviy feʼl ishlating."],
      questions: [
        { id: "pv-e6-q1", kind: "translate", prompt: "Chiroqni oʻchiring.", accepted: ["Turn off the light.", "Turn the light off.", "Switch off the light.", "Switch the light off.", "Please turn off the light.", "Please turn the light off."], hint: ["turn / switch + off.", "turn / switch + off."], why: ["**Turn off** the light.", "**Turn off** the light."], tr: "Turn off the light." },
        { id: "pv-e6-q2", kind: "translate", prompt: "Qogʻozimiz tugab qoldi.", accepted: ["We've run out of paper.", "We have run out of paper.", "We ran out of paper.", "We are out of paper.", "We're out of paper."], hint: ["run out of.", "run out of."], why: ["We've **run out of** paper.", "We've **run out of** paper."], tr: "We've run out of paper." },
        { id: "pv-e6-q3", kind: "translate", prompt: "U ukasiga qaraydi.", accepted: ["She looks after her brother.", "He looks after his brother.", "She looks after her little brother.", "He looks after his little brother.", "She looks after her younger brother.", "He looks after his younger brother."], hint: ["look after.", "look after."], why: ["She **looks after** her brother.", "She **looks after** her brother."], tr: "She looks after her brother." },
        { id: "pv-e6-q4", kind: "translate", prompt: "Taslim boʻlmang!", accepted: ["Don't give up!", "Do not give up!", "Don't give up"], hint: ["give up.", "give up."], why: ["Don't **give up**!", "Don't **give up**!"], tr: "Don't give up!" },
      ],
    },
    {
      id: "pv-e7",
      title: ["Mixed practice", "Aralash mashq"],
      instr: ["Type the phrasal verb in the right form.", "Frazaviy feʼlni toʻgʻri shaklda yozing."],
      questions: [
        { id: "pv-e7-q1", kind: "type", prompt: "Calm ___! Everything will be fine.", accepted: ["down"], hint: ["= relax.", "= tinchlaning."], why: ["Calm **down**.", "Calm **down**."], tr: "Tinchlaning! Hammasi yaxshi boʻladi." },
        { id: "pv-e7-q2", kind: "type", prompt: "We ___ (set off) at 5 am yesterday to avoid the traffic.", accepted: ["set off"], hint: ["set → set → set.", "set → set → set."], why: ["**set off** (past = set).", "**set off** (oʻtgan = set)."], tr: "Tirbandlikdan qochish uchun kecha soat 5 da yoʻlga chiqdik." },
        { id: "pv-e7-q3", kind: "type", prompt: "I ___ (bring up) by my grandparents in Namangan. (passive)", accepted: ["was brought up"], hint: ["Passive past: was + V3 + up.", "Majhul oʻtgan: was + V3 + up."], why: ["**was brought up**.", "**was brought up**."], tr: "Meni Namanganda buvim va bobom tarbiyalagan." },
        { id: "pv-e7-q4", kind: "type", prompt: "Can you fill ___ this form, please?", accepted: ["in", "out"], hint: ["= complete (a form).", "= (anketani) toʻldirmoq."], why: ["fill **in** / fill **out**.", "fill **in** / fill **out**."], tr: "Iltimos, bu anketani toʻldira olasizmi?" },
        { id: "pv-e7-q5", kind: "type", prompt: "The fire alarm went ___ in the middle of the night.", accepted: ["off"], hint: ["= started ringing.", "= jiringlab ketdi."], why: ["went **off**.", "went **off**."], tr: "Yarim tunda yongʻin signali chalinib ketdi." },
        { id: "pv-e7-q6", kind: "type", prompt: "He ran ___ an old friend at the market.", accepted: ["into"], hint: ["= met by chance.", "= tasodifan uchratdi."], why: ["ran **into**.", "ran **into**."], tr: "U bozorda eski doʻstini tasodifan uchratib qoldi." },
      ],
    },
  ],
};
