import type { Lesson } from "../../../lib/types";

/* B2 · Lesson 13 · Mixed conditionals (past → present, present → past), with a review of the 0-3 conditionals. */

export const lesson: Lesson = {
  id: "b2-mixed-conditionals",
  n: 13,
  title: ["Mixed conditionals", "Aralash shart gaplar"],
  summary: [
    "Mix past and present in one *if*-sentence: *If I **had taken** the job, I **would be** rich now. If I **spoke** English, I **would have got** the job.*",
    "Bitta *if* gapida oʻtmish va hozirni aralashtirasiz: *If I had taken the job, I would be rich now. If I spoke English, I would have got the job.*",
  ],

  glossary: {
    "mixed conditional": "aralash shart gap",
    "past cause": "oʻtmishdagi sabab",
    "present result": "hozirgi natija",
    "permanent": "doimiy",
    "imaginary": "xayoliy",
  },

  sections: [
    {
      id: "what",
      title: ["What is it? (the big idea)", "Bu nima? (asosiy gʻoya)"],
      blocks: [
        { t: "words", items: [["mixed conditional", "aralash shart gap"], ["past cause", "oʻtmishdagi sabab"], ["present result", "hozirgi natija"]] },
        {
          t: "p",
          en: "The 2nd conditional is about the present (*If I had money, I would buy…*), the 3rd about the past (*If I had studied, I would have passed*). Real life often **mixes** them: a past action changes the **present**, or a present fact changed the **past**.",
          uz: "2-shart gap hozir haqida (*If I had money, I would buy…*), 3-shart gap oʻtmish haqida (*If I had studied, I would have passed*). Hayotda esa ular koʻpincha **aralashadi**: oʻtmishdagi harakat **hozirni** oʻzgartiradi yoki hozirgi fakt **oʻtmishni** oʻzgartirgan.",
        },
        {
          t: "example",
          en: "If I **hadn't missed** the flight, I **would be** in Istanbul now.",
          uz: "Reysdan qolib ketmaganimda, hozir Istanbulda boʻlardim.",
          why: ["Past cause (missed the flight) → present result (not in Istanbul now).", "Oʻtmishdagi sabab (reysdan qoldim) → hozirgi natija (hozir Istanbulda emasman)."],
        },
      ],
    },
    {
      id: "built",
      title: ["How it's built", "Qanday tuziladi"],
      blocks: [
        {
          t: "formula",
          title: ["Type A: past → present", "A turi: oʻtmish → hozir"],
          rows: [
            { form: "+", formula: "If + **had + V3**, … **would + verb** (now)", example: "If I **had slept** well, I **wouldn't be** tired now.", uz: "If + had + V3, would + feʼl (hozir)" },
          ],
        },
        {
          t: "formula",
          title: ["Type B: present → past", "B turi: hozir → oʻtmish"],
          rows: [
            { form: "+", formula: "If + **past simple** (always true), … **would have + V3**", example: "If I **were** taller, I **would have joined** the team.", uz: "If + past simple (doim rost), would have + V3" },
          ],
        },
        {
          t: "note",
          tone: "rule",
          en: "**Ask two questions:** When is the *if*-part (past or now)? When is the result (past or now)? Then choose the forms.",
          uz: "**Ikki savol bering:** *if* qismi qachon (oʻtmish yoki hozir)? Natija qachon (oʻtmish yoki hozir)? Keyin shakllarni tanlang.",
        },
      ],
    },
    {
      id: "forms",
      title: ["All the conditionals together", "Barcha shart gaplar birga"],
      blocks: [
        {
          t: "table",
          head: ["Type", "If-part", "Result", "Example"],
          rows: [
            ["0 (always true)", "present", "present", "If you heat ice, it melts."],
            ["1 (real future)", "present", "will + verb", "If it rains, we'll stay in."],
            ["2 (unreal now)", "past simple", "would + verb", "If I had a car, I'd drive."],
            ["3 (unreal past)", "had + V3", "would have + V3", "If I'd known, I'd have come."],
            ["mixed A", "had + V3", "would + verb", "If I'd saved, I'd have money now."],
            ["mixed B", "past simple", "would have + V3", "If I knew him, I'd have invited him."],
          ],
        },
      ],
    },
    {
      id: "more",
      title: ["Time words help", "Vaqt soʻzlari yordam beradi"],
      blocks: [
        { t: "words", items: [["permanent", "doimiy"], ["imaginary", "xayoliy"]] },
        {
          t: "p",
          en: "Words like **now, today, still** point to a present result (**would + verb**). Words like **yesterday, last year, then** point to a past result (**would have + V3**).",
          uz: "**now, today, still** kabi soʻzlar hozirgi natijani (**would + feʼl**) koʻrsatadi. **yesterday, last year, then** kabi soʻzlar oʻtmishdagi natijani (**would have + V3**) koʻrsatadi.",
        },
        {
          t: "p",
          en: "**Type B** usually describes **who someone is** (a permanent fact): *If she **weren't** so shy, she **would have spoken** to him at the party.*",
          uz: "**B turi** odatda **kimdir qanday odam ekanini** (doimiy fakt) tasvirlaydi: *If she weren't so shy, she would have spoken to him at the party.*",
        },
      ],
    },
    {
      id: "exceptions",
      title: ["Tricky cases", "Qiyin holatlar"],
      blocks: [
        {
          t: "note",
          tone: "warn",
          en: "**No would in the if-part**, in any conditional: *If I ~~would have~~ had listened…*",
          uz: "**If qismida would yoʻq**, hech qaysi shart gapda: *If I had listened…*",
        },
        {
          t: "p",
          en: "**could / might** can replace *would*: *If I'd practised more, I **might be** in the team now.*",
          uz: "*would* oʻrniga **could / might** ham boʻladi: *If I'd practised more, I might be in the team now.*",
        },
        {
          t: "p",
          en: "**unless = if … not:** *I wouldn't be here **unless** you had invited me* (= if you hadn't invited me).",
          uz: "**unless = if … not:** *I wouldn't be here unless you had invited me* (= agar taklif qilmaganingizda).",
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
            "**Life choices:** *If I had studied medicine, I would be a doctor now.*",
            "**Personality and the past:** *If he wasn't so lazy, he would have finished on time.*",
            "**Regrets with present results:** *If we hadn't sold the house, we would still live in Khiva.*",
          ],
          uz: [
            "**Hayotiy tanlovlar:** *If I had studied medicine, I would be a doctor now.*",
            "**Feʼl-atvor va oʻtmish:** *If he wasn't so lazy, he would have finished on time.*",
            "**Hozirgi natijali afsuslar:** *If we hadn't sold the house, we would still live in Khiva.*",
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
          head: ["Signal", "Result form"],
          rows: [
            ["now, today, still, these days", "would + verb"],
            ["yesterday, last week, at the party, then", "would have + V3"],
            ["a past action in the if-part", "had + V3"],
            ["a permanent fact in the if-part (tall, shy, speak English)", "past simple"],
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
            ["oʻqiganimda edi, hozir shifokor **boʻlardim**", "If I had studied, I **would be** a doctor now", "Present result → would + verb."],
            ["ingliz tilini **bilganimda**, ishga olingan **boʻlardim**", "If I **knew** English, I **would have got** the job", "Permanent fact → past simple."],
          ],
        },
        {
          t: "p",
          en: "Uzbek uses *…sa edi / …ganimda edi* for both. In English, check **when** each part is.",
          uz: "Oʻzbek tilida ikkalasi uchun ham *…sa edi / …ganimda edi* ishlatiladi. Ingliz tilida har bir qism **qachon** ekanini tekshiring.",
        },
      ],
    },
    {
      id: "mistakes",
      title: ["Common mistakes, and why they're wrong", "Keng tarqalgan xatolar va ular nega xato"],
      blocks: [
        { t: "mistake", wrong: "If I had taken the job, I would have been rich now.", right: "If I had taken the job, I **would be** rich now.", why: ["*now* → would + verb.", "*now* → would + feʼl."] },
        { t: "mistake", wrong: "If I would have saved money, I would have a car now.", right: "If I **had saved** money, I would have a car now.", why: ["No *would* in the if-part.", "If qismida *would* yoʻq."] },
        { t: "mistake", wrong: "If she had been taller, she would have become a model.", right: "If she **were** taller, she would have become a model.", why: ["Height is permanent → past simple (*had been* is possible, but *were* shows the fact is still true).", "Boʻy doimiy → past simple (*had been* ham mumkin, lekin *were* fakt hali ham rostligini koʻrsatadi)."] },
        { t: "mistake", wrong: "If I hadn't eaten so much, I don't feel sick now.", right: "If I hadn't eaten so much, I **wouldn't feel** sick now.", why: ["Imaginary present → would.", "Xayoliy hozir → would."] },
      ],
    },
    {
      id: "summary",
      title: ["Summary: cheat sheet", "Xulosa: qisqa eslatma"],
      blocks: [
        {
          t: "table",
          head: ["Mixed type", "Form", "Example"],
          rows: [
            ["past → present", "If + had + V3, would + verb", "If I'd gone to bed early, I wouldn't be tired."],
            ["present → past", "If + past simple, would have + V3", "If I were brave, I'd have said something."],
          ],
        },
        {
          t: "steps",
          title: ["5 golden rules", "5 ta oltin qoida"],
          en: [
            "Ask: when is the if-part? When is the result?",
            "Past if-part → had + V3.",
            "Present result → would + verb.",
            "Past result → would have + V3.",
            "Never *would* in the if-part.",
          ],
          uz: [
            "Soʻrang: if qismi qachon? Natija qachon?",
            "Oʻtmishdagi if qismi → had + V3.",
            "Hozirgi natija → would + feʼl.",
            "Oʻtmishdagi natija → would have + V3.",
            "If qismida hech qachon *would* yoʻq.",
          ],
        },
      ],
    },
  ],

  exercises: [
    {
      id: "mc-e1",
      title: ["Past → present", "Oʻtmish → hozir"],
      instr: ["Type would + verb for the present result.", "Hozirgi natija uchun would + feʼl yozing."],
      questions: [
        { id: "mc-e1-q1", kind: "type", prompt: "If I had studied harder at school, I ___ (have) a better job now.", accepted: ["would have", "'d have"], hint: ["now → would + verb.", "now → would + feʼl."], why: ["**would have** (= would + have, the verb *have*).", "**would have** (= would + have feʼli)."], tr: "Maktabda koʻproq oʻqiganimda edi, hozir yaxshiroq ishim boʻlardi." },
        { id: "mc-e1-q2", kind: "type", prompt: "If she hadn't moved to London, she ___ (live) in Tashkent now.", accepted: ["would live", "'d live", "would be living", "would still live"], hint: ["now → would + verb.", "now → would + feʼl."], why: ["**would live**.", "**would live**."], tr: "Londonga koʻchmaganida edi, hozir Toshkentda yashardi." },
        { id: "mc-e1-q3", kind: "type", prompt: "If we had bought that house, we ___ (be) rich today.", accepted: ["would be", "'d be"], hint: ["today → would + verb.", "today → would + feʼl."], why: ["**would be**.", "**would be**."], tr: "Oʻsha uyni sotib olganimizda edi, bugun boy boʻlardik." },
        { id: "mc-e1-q4", kind: "type", prompt: "If you had taken the medicine, you ___ (not feel) ill now.", accepted: ["wouldn't feel", "would not feel", "wouldn't be feeling"], hint: ["Negative present result.", "Inkor hozirgi natija."], why: ["**wouldn't feel**.", "**wouldn't feel**."], tr: "Dorini ichganingizda edi, hozir oʻzingizni yomon his qilmasdingiz." },
        { id: "mc-e1-q5", kind: "type", prompt: "If I ___ (not lose) my phone, I could call her now.", accepted: ["hadn't lost", "had not lost"], hint: ["Past if-part → had + V3.", "Oʻtmishdagi if qismi → had + V3."], why: ["**hadn't lost**.", "**hadn't lost**."], tr: "Telefonimni yoʻqotmaganimda edi, hozir unga qoʻngʻiroq qila olardim." },
        { id: "mc-e1-q6", kind: "type", prompt: "If he ___ (accept) the offer last year, he would be the manager now.", accepted: ["had accepted", "'d accepted"], hint: ["last year → had + V3.", "last year → had + V3."], why: ["**had accepted**.", "**had accepted**."], tr: "Oʻtgan yili taklifni qabul qilganida edi, hozir menejer boʻlardi." },
      ],
    },
    {
      id: "mc-e2",
      title: ["Present → past", "Hozir → oʻtmish"],
      instr: ["Type the missing form.", "Tushib qolgan shaklni yozing."],
      questions: [
        { id: "mc-e2-q1", kind: "type", prompt: "If I ___ (be) good at maths, I would have passed the test yesterday.", accepted: ["were", "was"], hint: ["A permanent fact → past simple.", "Doimiy fakt → past simple."], why: ["**were** (or *was*).", "**were** (yoki *was*)."], tr: "Matematikani yaxshi bilganimda, kecha testdan oʻtgan boʻlardim." },
        { id: "mc-e2-q2", kind: "type", prompt: "If he weren't so shy, he ___ (ask) her to dance at the party.", accepted: ["would have asked", "'d have asked", "would've asked"], hint: ["at the party → past result.", "at the party → oʻtmishdagi natija."], why: ["**would have asked**.", "**would have asked**."], tr: "Bunchalik uyatchan boʻlmaganida, bazmda uni raqsga taklif qilgan boʻlardi." },
        { id: "mc-e2-q3", kind: "type", prompt: "If I ___ (speak) Russian, I would have understood the film.", accepted: ["spoke", "could speak"], hint: ["A permanent ability → past simple.", "Doimiy qobiliyat → past simple."], why: ["**spoke**.", "**spoke**."], tr: "Rus tilini bilganimda, filmni tushungan boʻlardim." },
        { id: "mc-e2-q4", kind: "type", prompt: "If she didn't love animals, she ___ (not become) a vet.", accepted: ["wouldn't have become", "would not have become"], hint: ["Past result, negative.", "Oʻtmishdagi natija, inkor."], why: ["**wouldn't have become**.", "**wouldn't have become**."], tr: "Hayvonlarni yaxshi koʻrmaganida, veterinar boʻlmagan boʻlardi." },
        { id: "mc-e2-q5", kind: "type", prompt: "If Aziz ___ (not be) so lazy, he would have finished the project last week.", accepted: ["weren't", "wasn't", "were not", "was not"], hint: ["A permanent fact, negative.", "Doimiy fakt, inkor."], why: ["**weren't** / **wasn't**.", "**weren't** / **wasn't**."], tr: "Aziz bunchalik dangasa boʻlmaganida, loyihani oʻtgan hafta tugatgan boʻlardi." },
        { id: "mc-e2-q6", kind: "type", prompt: "If I didn't have a car, I ___ (not drive) you to the airport yesterday.", accepted: ["couldn't have driven", "wouldn't have driven", "could not have driven", "would not have driven"], hint: ["Past result.", "Oʻtmishdagi natija."], why: ["**couldn't / wouldn't have driven**.", "**couldn't / wouldn't have driven**."], tr: "Mashinam boʻlmaganida, kecha sizni aeroportga olib bora olmagan boʻlardim." },
      ],
    },
    {
      id: "mc-e3",
      title: ["Which conditional?", "Qaysi shart gap?"],
      instr: ["Choose the right form.", "Toʻgʻri shaklni tanlang."],
      questions: [
        { id: "mc-e3-q1", kind: "choose", prompt: "If I had gone to bed earlier, I ___ so tired now.", options: ["wouldn't be", "wouldn't have been", "won't be"], accepted: ["wouldn't be"], hint: ["now.", "now (hozir)."], why: ["Present result → **wouldn't be**.", "Hozirgi natija → **wouldn't be**."], tr: "Ertaroq yotganimda edi, hozir bunchalik charchagan boʻlmasdim." },
        { id: "mc-e3-q2", kind: "choose", prompt: "If I had gone to bed earlier, I ___ late this morning.", options: ["wouldn't have been", "wouldn't be", "won't be"], accepted: ["wouldn't have been"], hint: ["this morning (past).", "this morning (oʻtgan)."], why: ["Past result → **wouldn't have been**.", "Oʻtmishdagi natija → **wouldn't have been**."], tr: "Ertaroq yotganimda edi, bugun ertalab kechikmagan boʻlardim." },
        { id: "mc-e3-q3", kind: "choose", prompt: "If it rains tomorrow, we ___ the picnic.", options: ["will cancel", "would cancel", "would have cancelled"], accepted: ["will cancel", "'ll cancel"], hint: ["A real future.", "Haqiqiy kelajak."], why: ["1st conditional → **will cancel**.", "1-shart gap → **will cancel**."], tr: "Ertaga yomgʻir yogʻsa, piknikni bekor qilamiz." },
        { id: "mc-e3-q4", kind: "choose", prompt: "If you ___ to me, you wouldn't be in trouble now.", options: ["had listened", "listened", "would listen"], accepted: ["had listened"], hint: ["A past action.", "Oʻtmishdagi harakat."], why: ["**had listened**.", "**had listened**."], tr: "Gapimga quloq solganingizda edi, hozir muammoga duch kelmasdingiz." },
        { id: "mc-e3-q5", kind: "choose", prompt: "If I ___ you, I'd take the job.", options: ["were", "had been", "am"], accepted: ["were", "was"], hint: ["Advice, unreal present.", "Maslahat, xayoliy hozir."], why: ["2nd conditional → **were**.", "2-shart gap → **were**."], tr: "Men siz boʻlganimda, ishni qabul qilardim." },
        { id: "mc-e3-q6", kind: "choose", prompt: "If he were more organised, he ___ his passport at home last week.", options: ["wouldn't have left", "wouldn't leave", "didn't leave"], accepted: ["wouldn't have left"], hint: ["last week → past result.", "last week → oʻtmishdagi natija."], why: ["**wouldn't have left**.", "**wouldn't have left**."], tr: "Tartibliroq boʻlganida, oʻtgan hafta pasportini uyda qoldirmagan boʻlardi." },
      ],
    },
    {
      id: "mc-e4",
      title: ["Make a mixed conditional", "Aralash shart gap tuzing"],
      instr: ["Type the missing words.", "Tushib qolgan soʻzlarni yozing."],
      questions: [
        { id: "mc-e4-q1", kind: "type", prompt: "I didn't learn to swim, so I'm scared of water now. → If I ___ to swim, I wouldn't be scared of water now.", accepted: ["had learned", "had learnt", "'d learned", "'d learnt"], hint: ["Past → had + V3.", "Oʻtmish → had + V3."], why: ["**had learned**.", "**had learned**."], tr: "Suzishni oʻrganganimda edi, hozir suvdan qoʻrqmasdim." },
        { id: "mc-e4-q2", kind: "type", prompt: "He missed the train, so he isn't here. → If he hadn't missed the train, he ___ here.", accepted: ["would be", "'d be"], hint: ["Now → would + verb.", "Hozir → would + feʼl."], why: ["**would be**.", "**would be**."], tr: "Poyezddan qolmaganida edi, hozir shu yerda boʻlardi." },
        { id: "mc-e4-q3", kind: "type", prompt: "I'm not rich, so I didn't buy the car. → If I ___ rich, I would have bought the car.", accepted: ["were", "was"], hint: ["A permanent fact → past simple.", "Doimiy fakt → past simple."], why: ["**were**.", "**were**."], tr: "Boy boʻlganimda, mashinani sotib olgan boʻlardim." },
        { id: "mc-e4-q4", kind: "type", prompt: "She doesn't like spicy food, so she didn't order the curry. → If she liked spicy food, she ___ the curry.", accepted: ["would have ordered", "'d have ordered", "would've ordered"], hint: ["Past result.", "Oʻtmishdagi natija."], why: ["**would have ordered**.", "**would have ordered**."], tr: "Achchiq ovqatni yoqtirganida, karri buyurtma qilgan boʻlardi." },
        { id: "mc-e4-q5", kind: "type", prompt: "We didn't book a table, so we're waiting outside. → If we had booked a table, we ___ outside.", accepted: ["wouldn't be waiting", "would not be waiting", "wouldn't wait"], hint: ["Now, an activity → would be + -ing.", "Hozir, faoliyat → would be + -ing."], why: ["**wouldn't be waiting**.", "**wouldn't be waiting**."], tr: "Stol band qilganimizda, tashqarida kutmayotgan boʻlardik." },
        { id: "mc-e4-q6", kind: "order", prompt: "would / I / be / now / a doctor / if I had studied medicine,", words: ["If I had studied medicine,", "I", "would", "be", "a doctor", "now"], accepted: ["If I had studied medicine, I would be a doctor now.", "If I had studied medicine, I would be a doctor now"], hint: ["Past if-part, present result.", "Oʻtmishdagi if qismi, hozirgi natija."], why: ["**If I had studied medicine, I would be a doctor now.**", "**If I had studied medicine, I would be a doctor now.**"], tr: "Tibbiyotni oʻqiganimda edi, hozir shifokor boʻlardim." },
      ],
    },
    {
      id: "mc-e5",
      title: ["Find the mistake", "Xatoni toping"],
      instr: ["Tap the wrong word, then type the right one. For 'right or wrong', choose.", "Xato soʻzni bosing, keyin toʻgʻrisini yozing. 'Toʻgʻri yoki xato' savollarida tanlang."],
      questions: [
        { id: "mc-e5-q1", kind: "mistake", prompt: "If I had saved money, I will have a car now.", badIndex: 6, accepted: ["would"], hint: ["Imaginary present.", "Xayoliy hozir."], why: ["*I **would** have a car now*.", "*I would have a car now*."], tr: "Pul yigʻganimda edi, hozir mashinam boʻlardi." },
        { id: "mc-e5-q2", kind: "mistake", prompt: "If she has listened, she would understand it now.", badIndex: 2, accepted: ["had"], hint: ["Past if-part.", "Oʻtmishdagi if qismi."], why: ["*If she **had** listened*.", "*If she had listened*."], tr: "U tinglaganida edi, hozir buni tushungan boʻlardi." },
        { id: "mc-e5-q3", kind: "mistake", prompt: "If I spoke French, I would have understand the guide.", badIndex: 7, accepted: ["understood"], hint: ["would have + V3.", "would have + V3."], why: ["*would have **understood***.", "*would have understood*."], tr: "Fransuz tilini bilganimda, gidni tushungan boʻlardim." },
        { id: "mc-e5-q4", kind: "mistake", prompt: "If he has taken the job last year, he would be in Dubai now.", badIndex: 2, accepted: ["had"], hint: ["last year → had + V3.", "last year → had + V3."], why: ["*If he **had** taken the job…*", "*If he had taken the job…*"], tr: "Oʻtgan yili ishni qabul qilganida edi, hozir Dubayda boʻlardi." },
        { id: "mc-e5-q5", kind: "rightwrong", prompt: "If I hadn't broken my leg, I would be playing in the final now.", accepted: ["right"], hint: ["Past cause, present result?", "Oʻtmishdagi sabab, hozirgi natija?"], why: ["Correct.", "Toʻgʻri."], tr: "Oyogʻimni sindirmaganimda edi, hozir finalda oʻynayotgan boʻlardim." },
        { id: "mc-e5-q6", kind: "rightwrong", prompt: "If I had been you, I would apologise now.", accepted: ["wrong"], hint: ["Advice about now.", "Hozir haqida maslahat."], why: ["→ *If I **were** you, I would apologise.*", "→ *If I were you, I would apologise.*"], tr: "Men siz boʻlganimda, hozir uzr soʻragan boʻlardim." },
      ],
    },
    {
      id: "mc-e6",
      title: ["Translate into English", "Ingliz tiliga tarjima qiling"],
      instr: ["Write the sentence in English.", "Gapni ingliz tilida yozing."],
      questions: [
        { id: "mc-e6-q1", kind: "translate", prompt: "Agar nonushta qilganimda, hozir och boʻlmasdim.", accepted: ["If I had had breakfast, I wouldn't be hungry now.", "If I had eaten breakfast, I wouldn't be hungry now.", "If I'd had breakfast, I wouldn't be hungry now.", "If I had had breakfast, I would not be hungry now."], hint: ["had + V3 …, wouldn't + verb now.", "had + V3 …, wouldn't + feʼl now."], why: ["If I **had had** breakfast, I **wouldn't be** hungry now.", "If I **had had** breakfast, I **wouldn't be** hungry now."], tr: "If I had had breakfast, I wouldn't be hungry now." },
        { id: "mc-e6-q2", kind: "translate", prompt: "Agar ingliz tilini bilganimda, u ishga olingan boʻlardim.", accepted: ["If I knew English, I would have got that job.", "If I spoke English, I would have got that job.", "If I knew English, I would have gotten that job.", "If I spoke English, I would have gotten that job.", "If I knew English, I would have got the job.", "If I spoke English, I would have got the job."], hint: ["past simple …, would have + V3.", "past simple …, would have + V3."], why: ["If I **knew** English, I **would have got** that job.", "If I **knew** English, I **would have got** that job."], tr: "If I knew English, I would have got that job." },
        { id: "mc-e6-q3", kind: "translate", prompt: "Agar u avtobusdan qolmaganida, hozir shu yerda boʻlardi.", accepted: ["If he hadn't missed the bus, he would be here now.", "If she hadn't missed the bus, she would be here now.", "If he had not missed the bus, he would be here now.", "If she had not missed the bus, she would be here now."], hint: ["hadn't + V3 …, would be now.", "hadn't + V3 …, would be now."], why: ["If he **hadn't missed** the bus, he **would be** here now.", "If he **hadn't missed** the bus, he **would be** here now."], tr: "If he hadn't missed the bus, he would be here now." },
        { id: "mc-e6-q4", kind: "translate", prompt: "Agar men uyatchan boʻlmaganimda, unga gapirgan boʻlardim.", accepted: ["If I weren't shy, I would have spoken to her.", "If I wasn't shy, I would have spoken to her.", "If I weren't so shy, I would have spoken to her.", "If I wasn't so shy, I would have spoken to her.", "If I weren't shy, I would have talked to her.", "If I wasn't shy, I would have talked to her.", "If I weren't shy, I would have spoken to him.", "If I wasn't shy, I would have spoken to him."], hint: ["Permanent fact → past simple; past result → would have + V3.", "Doimiy fakt → past simple; oʻtmishdagi natija → would have + V3."], why: ["If I **weren't** shy, I **would have spoken** to her.", "If I **weren't** shy, I **would have spoken** to her."], tr: "If I weren't shy, I would have spoken to her." },
      ],
    },
    {
      id: "mc-e7",
      title: ["Mixed practice", "Aralash mashq"],
      instr: ["Type the right form of the verb.", "Feʼlning toʻgʻri shaklini yozing."],
      questions: [
        { id: "mc-e7-q1", kind: "type", prompt: "If you ___ (heat) water to 100°C, it boils.", accepted: ["heat"], hint: ["Always true → zero conditional.", "Doim rost → nol shart gap."], why: ["**heat** (present simple).", "**heat** (present simple)."], tr: "Suvni 100°C gacha qizdirsangiz, u qaynaydi." },
        { id: "mc-e7-q2", kind: "type", prompt: "If I ___ (win) the lottery, I'd travel the world.", accepted: ["won"], hint: ["Unreal now → past simple.", "Xayoliy hozir → past simple."], why: ["**won**.", "**won**."], tr: "Lotereya yutsam, dunyo boʻylab sayohat qilardim." },
        { id: "mc-e7-q3", kind: "type", prompt: "If they had left on time, they ___ (be) here by now.", accepted: ["would be", "'d be"], hint: ["by now → present result.", "by now → hozirgi natija."], why: ["**would be**.", "**would be**."], tr: "Oʻz vaqtida chiqqanlarida edi, hozirgacha shu yerda boʻlardilar." },
        { id: "mc-e7-q4", kind: "type", prompt: "If I ___ (know) you were coming, I'd have cooked something.", accepted: ["had known", "'d known"], hint: ["Past → had + V3.", "Oʻtmish → had + V3."], why: ["**had known**.", "**had known**."], tr: "Kelishingizni bilganimda edi, biror narsa pishirgan boʻlardim." },
        { id: "mc-e7-q5", kind: "type", prompt: "If you study hard, you ___ (pass) the exam next month.", accepted: ["will pass", "'ll pass"], hint: ["A real future.", "Haqiqiy kelajak."], why: ["**will pass**.", "**will pass**."], tr: "Yaxshi oʻqisangiz, kelasi oy imtihondan oʻtasiz." },
        { id: "mc-e7-q6", kind: "type", prompt: "If my grandfather ___ (not teach) me chess, I wouldn't be the school champion now.", accepted: ["hadn't taught", "had not taught"], hint: ["teach → taught → taught.", "teach → taught → taught."], why: ["**hadn't taught**.", "**hadn't taught**."], tr: "Bobom menga shaxmat oʻrgatmaganida edi, hozir maktab chempioni boʻlmasdim." },
      ],
    },
  ],
};
