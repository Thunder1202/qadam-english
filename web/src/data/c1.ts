/* C1 content (content-map/05-C1.md, plus units 16-17 added so C1 has 18 units like every level).
   Listening is a TED talk, TED-Ed or YouTube video, played on the page; explanations are in English with an Uzbek glossary.
   Grammar lessons live in src/data/lessons/c1. */
import type { B1Unit, WritingType } from "./content-types";

/** C1 writing is 220-260 words (content map). */
export const C1_MIN_WORDS = 220;

export const C1_WRITING_TYPES: Record<string, WritingType> = {
  discussion: {
    name: "Balanced discussion essay", nameUz: "Muvozanatli munozara inshosi",
    plan: ["Introduction: present the issue and why it matters now", "Body 1: the case for one side, with an example", "Body 2: the case for the other side, with an example", "Conclusion: weigh both sides and give your own clear position"],
    planUz: ["Kirish: masalani va nega hozir muhimligini koʻrsating", "1-qism: bir tomon dalillari, misol bilan", "2-qism: ikkinchi tomon dalillari, misol bilan", "Xulosa: ikkala tomonni solishtiring va aniq fikringizni bildiring"],
    phrases: ["It is often claimed that …", "On the one hand, … On the other hand, …", "A case in point is …", "Critics of this view point out that …", "Having weighed both sides, I would argue that …"],
    phrasesUz: ["Koʻpincha … deb daʼvo qilinadi", "Bir tomondan, … Boshqa tomondan, …", "Bunga yaqqol misol – …", "Bu fikrni tanqid qiluvchilar … ekanini taʼkidlaydi", "Ikkala tomonni tortib koʻrib, men … deb hisoblayman"],
    example: {
      task: "Should young people stay in their home town or move to a big city?",
      text: "Every year thousands of young Uzbeks leave their home towns for Tashkent or for cities abroad. Whether this is a loss or an opportunity is a question that divides families.\n\nOn the one hand, big cities offer what small towns often cannot: universities, well-paid jobs and the chance to meet people from very different backgrounds. A young programmer from Nukus, for instance, may find that only a large company can pay for her skills.\n\nOn the other hand, critics of this trend point out that towns which lose their most ambitious young people tend to lose their future as well. Schools struggle to find teachers, and elderly parents are left alone. What is more, life in a capital is expensive, and many newcomers end up spending most of their salary on rent.\n\nHaving weighed both sides, I would argue that moving away is worthwhile, but only if it is not a one-way journey. Those who leave can bring back skills, money and ideas, and it is arguably this return that makes the difference between a drain and an exchange.",
    },
  },
  profile: {
    name: "Inspiring profile", nameUz: "Ilhomlantiruvchi portret (maqola)",
    plan: ["A hook: a striking moment or quotation", "The setback: what went wrong and how it felt", "The comeback: what the person did differently", "The lesson: what readers can learn from this story"],
    planUz: ["Ilmoq: taʼsirli lahza yoki iqtibos", "Toʻsiq: nima notoʻgʻri ketdi va qanday his qilindi", "Qaytish: odam nimani boshqacha qildi", "Saboq: oʻquvchilar bu hikoyadan nima oʻrganishi mumkin"],
    phrases: ["Few people would have predicted that …", "Never had she felt so …", "Not only did he …, but he also …", "It was then that …", "Her story shows that …"],
    phrasesUz: ["Kam odam … boʻlishini oldindan aytgan boʻlardi", "U hech qachon bunchalik … his qilmagan edi", "U nafaqat …, balki … ham", "Aynan oʻshanda …", "Uning hikoyasi … ekanini koʻrsatadi"],
    example: {
      task: "Write a profile of a sportsperson who came back after a serious injury.",
      text: "\"The doctor told me I would never run again,\" says Dilnoza, smiling as she laces up her trainers. Few people who watched her fall during the national championships in 2019 would have predicted that, four years later, she would win a silver medal in the same race.\n\nThe injury was serious: two operations and almost a year in which she could barely walk. Never had she felt so useless, she admits. Friends stopped calling, and her sponsor withdrew.\n\nWhat changed everything was a decision to stop measuring herself against her old times. Not only did she rebuild her strength slowly, swimming before she ran, but she also started studying sports science so that she understood her own body. It was then, she says, that running became a pleasure again rather than a test.\n\nHer story shows that a setback does not have to be the end of a career. Sometimes it is the moment when real determination begins.",
    },
  },
  reflective: {
    name: "Reflective essay", nameUz: "Mulohaza inshosi",
    plan: ["A personal opening: a memory or question that made you think", "Value 1 with evidence (an experience, a study or an example)", "Value 2 and value 3, each with evidence", "Conclusion: what you now believe and how it will change what you do"],
    planUz: ["Shaxsiy kirish: sizni oʻylantirgan xotira yoki savol", "1-qadriyat dalil bilan (tajriba, tadqiqot yoki misol)", "2- va 3-qadriyatlar, har biri dalil bilan", "Xulosa: endi nimaga ishonasiz va bu qilayotgan ishlaringizni qanday oʻzgartiradi"],
    phrases: ["I used to believe that …", "What really matters, I now think, is …", "It was my grandmother who …", "Research suggests that …", "Looking back, I realise that …"],
    phrasesUz: ["Ilgari men … deb oʻylardim", "Endi oʻylaymanki, haqiqatan muhim narsa – …", "Aynan buvim …", "Tadqiqotlar … ekanini koʻrsatadi", "Orqaga qarab, … ekanini tushunaman"],
    example: {
      task: "What have you learned from a difficult year?",
      text: "I used to believe that success meant being busy. In my first year at university I filled every hour with classes, part-time work and online courses, and I was proud of how little I slept.\n\nWhat really matters, I now think, is not how much we do but whether we have people to share it with. It was a winter evening, when I realised that I had not called my parents for three weeks, that I understood how lonely I had become. Research on happiness suggests that this is common: people who invest in close relationships tend to be healthier as well as happier.\n\nThe second thing I learned is the value of rest. When I finally reduced my workload, my marks actually improved. Thirdly, I discovered that small rituals – a weekly meal with friends, a walk without my phone – gave my weeks a shape.\n\nLooking back, I realise that the difficult year was a gift. All I want now is a life that is full, but not crowded.",
    },
  },
  opinion: {
    name: "Argumentative essay", nameUz: "Dalillash inshosi",
    plan: ["Introduction: the statement and your position (hedged)", "Argument 1 with evidence", "Argument 2 with evidence", "Counter-argument and your answer to it", "Conclusion: restate your position more strongly"],
    planUz: ["Kirish: fikr va sizning pozitsiyangiz (ehtiyotkor)", "1-dalil isboti bilan", "2-dalil isboti bilan", "Qarshi fikr va unga javobingiz", "Xulosa: pozitsiyangizni kuchliroq takrorlang"],
    phrases: ["There is considerable debate about whether …", "It could be argued that …", "Evidence suggests that …", "Admittedly, … However, …", "On balance, it seems likely that …"],
    phrasesUz: ["… haqida jiddiy bahs bor", "… deb aytish mumkin", "Dalillar … ekanini koʻrsatadi", "Toʻgʻri, … Biroq, …", "Umuman olganda, … boʻlishi ehtimoli katta"],
    example: {
      task: "\"Online learning will replace traditional schools.\" Do you agree?",
      text: "There is considerable debate about whether the classroom has a future. Since the pandemic, millions of students have learned online, and some commentators predict that schools will soon become obsolete. In my view, this claim is likely to prove exaggerated.\n\nIt could be argued that online courses are cheaper and more flexible, and evidence suggests that motivated adults learn well in this way. However, children tend to need structure, and many parents rely on schools for childcare as well as education.\n\nSecondly, school is arguably as much about social skills as about knowledge. Learning to disagree politely, to work in a team and to make friends with very different people is difficult to do through a screen.\n\nAdmittedly, the best online resources are now better than many textbooks. However, this suggests that technology will change schools rather than replace them.\n\nOn balance, it seems likely that the schools of 2040 will look different, with more digital tools and more independent study, but that they will still be places where young people meet.",
    },
  },
};

export const C1_TITLES = ["Identity", "Achievement", "What Really Matters", "The Future of Work", "Mind and Motivation", "Persuasion and Deception", "Justice", "Language and Thought", "Wealth and Inequality", "Science and Ethics", "Art and Society", "Global Cities", "History and the Silk Road", "Risk", "Media and Truth", "Exploration and Space", "Climate and the Planet", "Leadership"];

const TED = "https://www.ted.com/talks/";
const TED_EMBED = "https://embed.ted.com/talks/";
const YT = "https://www.youtube.com/watch?v=";
const YT_EMBED = "https://www.youtube-nocookie.com/embed/";

const UNITS: Omit<B1Unit, "title" | "open">[] = [
  {
    n: 1,
    words: [
      { en: "identity", uz: "oʻzlik, shaxsiyat", ex: "Language is an important part of our identity.", exUz: "Til – oʻzligimizning muhim qismi." },
      { en: "heritage", uz: "meros", ex: "Samarkand is part of the world's cultural heritage.", exUz: "Samarqand – jahon madaniy merosining bir qismi." },
      { en: "belong", uz: "mansub boʻlmoq, oʻzini … qismi deb his qilmoq", ex: "After two years abroad, I felt I didn't belong anywhere.", exUz: "Chet elda ikki yil yashagach, oʻzimni hech qayerga mansub emasdek his qildim." },
      { en: "perception", uz: "tasavvur, idrok", ex: "Films shape our perception of other countries.", exUz: "Filmlar boshqa mamlakatlar haqidagi tasavvurimizni shakllantiradi." },
      { en: "stereotype", uz: "qolip fikr, stereotip", ex: "A single story creates stereotypes.", exUz: "Yagona hikoya stereotiplarni keltirib chiqaradi." },
      { en: "assumption", uz: "taxmin, oldindan qilingan xulosa", ex: "She made assumptions about me before we had even spoken.", exUz: "U hali gaplashmasimizdan oldin men haqimda xulosa chiqarib boʻlgan edi." },
      { en: "upbringing", uz: "tarbiya", ex: "My upbringing in a big family taught me to share.", exUz: "Katta oilada olgan tarbiyam meni boʻlishishga oʻrgatdi." },
      { en: "roots", uz: "ildizlar, kelib chiqish", ex: "Although he lives in London, he has never forgotten his roots.", exUz: "U Londonda yashasa ham, ildizlarini hech qachon unutmagan." },
      { en: "diverse", uz: "turli-tuman, xilma-xil", ex: "Tashkent is a diverse city with many languages.", exUz: "Toshkent – koʻp tilli, turli-tuman shahar." },
      { en: "prejudice", uz: "xurofot, oldindan salbiy munosabat", ex: "Education is the best weapon against prejudice.", exUz: "Taʼlim – xurofotga qarshi eng yaxshi qurol." },
      { en: "label", uz: "yorliq; yorliq yopishtirmoq", ex: "People are more than the labels we give them.", exUz: "Odamlar biz ularga yopishtiradigan yorliqlardan kattaroq." },
      { en: "generalise", uz: "umumlashtirmoq", ex: "It is dangerous to generalise about a whole nation.", exUz: "Butun bir xalq haqida umumlashtirish xavfli." },
      { en: "portray", uz: "tasvirlamoq", ex: "The media often portray Africa as a place of disaster.", exUz: "OAV koʻpincha Afrikani falokatlar joyi sifatida tasvirlaydi." },
      { en: "dignity", uz: "qadr-qimmat", ex: "Every person deserves to be treated with dignity.", exUz: "Har bir inson qadr-qimmat bilan munosabatga loyiq." },
      { en: "empathy", uz: "hamdardlik, boshqaning holatini his qilish", ex: "Reading novels can develop empathy.", exUz: "Roman oʻqish hamdardlikni rivojlantirishi mumkin." },
      { en: "nuanced", uz: "nozik jihatlarni hisobga olgan", ex: "Real people are more nuanced than characters in a cartoon.", exUz: "Haqiqiy odamlar multfilm qahramonlaridan ancha murakkab." },
      { en: "represent", uz: "vakillik qilmoq, ifodalamoq", ex: "No single person can represent a whole culture.", exUz: "Hech bir odam butun bir madaniyatni ifodalay olmaydi." },
      { en: "mainstream", uz: "asosiy oqim, keng tarqalgan", ex: "Her books challenge mainstream ideas about Africa.", exUz: "Uning kitoblari Afrika haqidagi keng tarqalgan fikrlarga qarshi chiqadi." },
      { en: "shape", uz: "shakllantirmoq", ex: "The stories we hear as children shape who we become.", exUz: "Bolalikda eshitgan hikoyalarimiz kim boʻlishimizni shakllantiradi." },
      { en: "global culture", uz: "global madaniyat", ex: "Some people fear that global culture will replace local traditions.", exUz: "Baʼzilar global madaniyat mahalliy anʼanalarni siqib chiqarishidan qoʻrqadi." },
    ],
    listen: {
      title: "The danger of a single story (Chimamanda Ngozi Adichie)",
      page: `${TED}chimamanda_ngozi_adichie_the_danger_of_a_single_story`,
      mp3: null,
      video: `${TED_EMBED}chimamanda_ngozi_adichie_the_danger_of_a_single_story`,
      questions: [
        { q: "What were the characters like in the stories she wrote as a child?", qUz: "U bolaligida yozgan hikoyalardagi qahramonlar qanday edi?", options: ["white and blue-eyed; they played in the snow and ate apples", "Nigerian children who ate mangoes", "animals living in the forest"] },
        { q: "What confused her American roommate?", qUz: "Amerikalik xonadoshini nima hayron qoldirdi?", options: ["that she spoke English so well", "that she had never seen a computer", "that she didn't like music"] },
        { q: "What music did Adichie play for her roommate?", qUz: "Adichie xonadoshiga qanday musiqa qoʻydi?", options: ["a tape of Mariah Carey", "traditional Nigerian drums", "classical piano music"] },
        { q: "What surprised her when she visited Fide's village?", qUz: "Fidening qishlogʻiga borganida uni nima hayratga soldi?", options: ["his brother had made a beautiful basket", "his family had a big house", "his family spoke three languages"] },
        { q: "According to Adichie, what is the problem with stereotypes?", qUz: "Adichiega koʻra, stereotiplarning muammosi nimada?", options: ["they are incomplete, not that they are untrue", "they are always completely false", "they are only found in old books"] },
      ],
      words: [{ en: "single story", uz: "yagona (bir tomonlama) hikoya" }, { en: "roommate", uz: "xonadosh" }, { en: "catastrophe", uz: "falokat" }, { en: "pity", uz: "achinish" }, { en: "dyed", uz: "boʻyalgan" }, { en: "incomplete", uz: "toʻliq boʻlmagan" }],
    },
    writing: {
      type: "discussion",
      prompt: "\"Heritage or global culture?\" Some people think young Uzbeks should protect their traditions; others think global culture brings more opportunities. Write a balanced discussion essay (220–260 words). Give both sides, then your own clear position, with examples from Uzbekistan.",
      promptUz: "«Meros yoki global madaniyat?» Baʼzilar yosh oʻzbeklar anʼanalarni asrashi kerak deb oʻylaydi; boshqalar global madaniyat koʻproq imkoniyat beradi deb hisoblaydi. Muvozanatli munozara inshosi yozing (220–260 soʻz). Ikkala tomonni, keyin oʻz aniq fikringizni Oʻzbekistondan misollar bilan bering.",
    },
  },
  {
    n: 2,
    words: [
      { en: "determination", uz: "qatʼiyat", ex: "Determination often matters more than talent.", exUz: "Qatʼiyat koʻpincha isteʼdoddan muhimroq." },
      { en: "perseverance", uz: "sabot, matonat", ex: "Learning a language takes years of perseverance.", exUz: "Til oʻrganish yillar davom etadigan sabotni talab qiladi." },
      { en: "setback", uz: "toʻsiq, muvaffaqiyatsizlik", ex: "Losing the final was a setback, not the end.", exUz: "Finalda yutqazish – oxiri emas, vaqtinchalik muvaffaqiyatsizlik edi." },
      { en: "resilience", uz: "chidamlilik, tez oʻzini tiklash", ex: "Children who face small problems develop resilience.", exUz: "Kichik muammolarga duch kelgan bolalarda chidamlilik rivojlanadi." },
      { en: "ambition", uz: "maqsadga intilish, ambitsiya", ex: "Her ambition is to become a surgeon.", exUz: "Uning orzusi – jarroh boʻlish." },
      { en: "long-term", uz: "uzoq muddatli", ex: "Grit means working towards long-term goals.", exUz: "Grit – uzoq muddatli maqsadlar sari ishlash demak." },
      { en: "accomplishment", uz: "yutuq", ex: "Finishing a marathon is a real accomplishment.", exUz: "Marafonni yakunlash – haqiqiy yutuq." },
      { en: "discipline", uz: "intizom", ex: "Self-discipline is what keeps you going on bad days.", exUz: "Yomon kunlarda sizni oldinga undaydigan narsa – oʻz-oʻzini intizomi." },
      { en: "overcome", uz: "yengib oʻtmoq", ex: "She overcame her fear of speaking in public.", exUz: "U koʻpchilik oldida gapirish qoʻrquvini yengdi." },
      { en: "stamina", uz: "chidam, kuch-quvvat", ex: "You need stamina to study for eight hours a day.", exUz: "Kuniga sakkiz soat oʻqish uchun chidam kerak." },
      { en: "passion", uz: "ishtiyoq, qattiq qiziqish", ex: "Passion without effort rarely leads anywhere.", exUz: "Mehnatsiz ishtiyoq kamdan-kam natija beradi." },
      { en: "potential", uz: "salohiyat, imkoniyat", ex: "Every student has the potential to improve.", exUz: "Har bir oʻquvchida yaxshilanish salohiyati bor." },
      { en: "dedication", uz: "fidoyilik, sadoqat", ex: "His dedication to his patients was remarkable.", exUz: "Uning bemorlarga sadoqati hayratlanarli edi." },
      { en: "persistence", uz: "qatʼiyatlilik, toʻxtamaslik", ex: "Persistence paid off: she got the job on her fifth try.", exUz: "Qatʼiyatlilik oʻz natijasini berdi: u beshinchi urinishda ishga kirdi." },
      { en: "outcome", uz: "natija", ex: "Effort is in your control; the outcome is not always.", exUz: "Harakat sizning qoʻlingizda; natija esa har doim emas." },
      { en: "give up", uz: "taslim boʻlmoq, voz kechmoq", ex: "Never have I wanted to give up so badly.", exUz: "Hech qachon taslim boʻlishni bunchalik xohlamaganman." },
      { en: "strive", uz: "intilmoq", ex: "We should strive to do better, not to be perfect.", exUz: "Mukammal boʻlishga emas, yaxshiroq qilishga intilishimiz kerak." },
      { en: "talent", uz: "isteʼdod", ex: "Talent alone doesn't make you successful.", exUz: "Faqat isteʼdod sizni muvaffaqiyatli qilmaydi." },
      { en: "effort", uz: "harakat, mehnat", ex: "Not only did she put in the effort, but she also asked for help.", exUz: "U nafaqat mehnat qildi, balki yordam ham soʻradi." },
      { en: "milestone", uz: "muhim bosqich", ex: "Getting into university was a milestone in my life.", exUz: "Universitetga kirish hayotimdagi muhim bosqich boʻldi." },
    ],
    listen: {
      title: "Grit: the power of passion and perseverance (Angela Lee Duckworth)",
      page: `${TED}angela_lee_duckworth_grit_the_power_of_passion_and_perseverance`,
      mp3: null,
      video: `${TED_EMBED}angela_lee_duckworth_grit_the_power_of_passion_and_perseverance`,
      questions: [
        { q: "What did she do before she became a psychologist?", qUz: "U psixolog boʻlishdan oldin nima ish qilgan?", options: ["she taught maths to seventh graders in New York", "she was a doctor in a hospital", "she coached a football team"] },
        { q: "What did she notice about her best and worst students?", qUz: "Eng yaxshi va eng yomon oʻquvchilari haqida nimani payqadi?", options: ["IQ was not the only difference between them", "the best students always had the highest IQ", "the worst students never did homework"] },
        { q: "Which group of people did she study?", qUz: "U qaysi odamlar guruhini oʻrgandi?", options: ["cadets at West Point Military Academy", "famous film actors", "professional chess players in Russia"] },
        { q: "How does she define grit?", qUz: "U gritni qanday taʼriflaydi?", options: ["passion and perseverance for very long-term goals", "being born with a high IQ", "working fast for a short time"] },
        { q: "Which idea does she mention as a way to build grit in children?", qUz: "Bolalarda grit rivojlantirish usuli sifatida qaysi gʻoyani tilga oladi?", options: ["growth mindset: the ability to learn is not fixed", "giving children more money", "making tests easier"] },
      ],
      words: [{ en: "grit", uz: "qatʼiyat va sabot (uzoq maqsad uchun)" }, { en: "IQ", uz: "aql koeffitsienti" }, { en: "cadet", uz: "kursant" }, { en: "growth mindset", uz: "rivojlanuvchi fikrlash" }, { en: "marathon, not a sprint", uz: "qisqa poyga emas, marafon" }, { en: "stratospheric", uz: "juda yuqori" }],
    },
    writing: {
      type: "profile",
      prompt: "Write an inspiring profile (220–260 words) of a real person – famous or someone you know – who overcame a serious setback. Use at least two inversions (Never had…, Not only did…, Little did…).",
      promptUz: "Jiddiy muvaffaqiyatsizlikni yengib oʻtgan haqiqiy odam – mashhur yoki tanishingiz – haqida ilhomlantiruvchi portret yozing (220–260 soʻz). Kamida ikkita inversiyadan foydalaning (Never had…, Not only did…, Little did…).",
    },
  },
  {
    n: 3,
    words: [
      { en: "fulfilment", uz: "qoniqish hissi", ex: "Money doesn't always bring fulfilment.", exUz: "Pul har doim ham qoniqish hissini bermaydi." },
      { en: "wellbeing", uz: "farovonlik, oʻzini yaxshi his qilish", ex: "Sleep is key to our wellbeing.", exUz: "Uyqu farovonligimizning kaliti." },
      { en: "loneliness", uz: "yolgʻizlik", ex: "Loneliness can be as harmful as smoking.", exUz: "Yolgʻizlik chekish kabi zararli boʻlishi mumkin." },
      { en: "contentment", uz: "qanoat, xotirjamlik", ex: "She found contentment in a simple life.", exUz: "U oddiy hayotda xotirjamlik topdi." },
      { en: "priority", uz: "ustuvor narsa", ex: "Family has always been my top priority.", exUz: "Oila har doim men uchun eng ustuvor boʻlgan." },
      { en: "meaningful", uz: "maʼnoli, mazmunli", ex: "What we want is meaningful work, not just a salary.", exUz: "Bizga kerak boʻlgan narsa – shunchaki maosh emas, mazmunli ish." },
      { en: "isolation", uz: "yakkalanish, ajralib qolish", ex: "Many elderly people live in isolation.", exUz: "Koʻplab keksalar yakka holda yashaydi." },
      { en: "social connection", uz: "ijtimoiy aloqa", ex: "Social connections protect our health.", exUz: "Ijtimoiy aloqalar sogʻligʻimizni himoya qiladi." },
      { en: "longevity", uz: "uzoq umr", ex: "Good relationships are linked to longevity.", exUz: "Yaxshi munosabatlar uzoq umr bilan bogʻliq." },
      { en: "satisfaction", uz: "mamnunlik", ex: "Job satisfaction matters more than a high salary.", exUz: "Ishdan mamnunlik yuqori maoshdan muhimroq." },
      { en: "wealth", uz: "boylik", ex: "Wealth cannot buy true friendship.", exUz: "Boylik haqiqiy doʻstlikni sotib ololmaydi." },
      { en: "fame", uz: "shon-shuhrat", ex: "Fame often brings more stress than happiness.", exUz: "Shuhrat koʻpincha baxtdan koʻra koʻproq stress keltiradi." },
      { en: "conflict", uz: "nizo, ziddiyat", ex: "Living with constant conflict is bad for our health.", exUz: "Doimiy nizo ichida yashash sogʻliqqa zarar." },
      { en: "warmth", uz: "iliqlik, mehr", ex: "It was the warmth of my family that kept me going.", exUz: "Meni oldinga undagan narsa – oilamning mehri edi." },
      { en: "trust", uz: "ishonch; ishonmoq", ex: "Close friendships are built on trust.", exUz: "Yaqin doʻstlik ishonchga quriladi." },
      { en: "lean on", uz: "tayanmoq, suyanmoq", ex: "Everyone needs someone they can lean on.", exUz: "Har kimga suyanadigan odam kerak." },
      { en: "invest (time) in", uz: "(vaqt) sarflamoq, sarmoya kiritmoq", ex: "Invest time in the people you love.", exUz: "Sevgan odamlaringizga vaqt ajrating." },
      { en: "reflect on", uz: "mulohaza qilmoq", ex: "Old age is a time to reflect on your life.", exUz: "Keksalik – hayot haqida mulohaza qilish vaqti." },
      { en: "hindsight", uz: "oʻtmishga qarab tushunish", ex: "With hindsight, I should have spent more time with my grandparents.", exUz: "Hozir qarasam, bobom va buvim bilan koʻproq vaqt oʻtkazishim kerak ekan." },
      { en: "thrive", uz: "gullab-yashnamoq, yaxshi rivojlanmoq", ex: "Children thrive when they feel loved.", exUz: "Bolalar oʻzlarini sevilgan his qilganda yaxshi rivojlanadi." },
    ],
    listen: {
      title: "What makes a good life? Lessons from the longest study on happiness (Robert Waldinger)",
      page: `${TED}robert_waldinger_what_makes_a_good_life_lessons_from_the_longest_study_on_happiness`,
      mp3: null,
      video: `${TED_EMBED}robert_waldinger_what_makes_a_good_life_lessons_from_the_longest_study_on_happiness`,
      questions: [
        { q: "In the survey of millennials, what did over 80% name as a major life goal?", qUz: "Mingyilliklar soʻrovnomasida 80% dan koʻprogʻi qaysi maqsadni asosiy deb atadi?", options: ["to get rich", "to have children", "to travel the world"] },
        { q: "How long had the Harvard study been running at the time of the talk?", qUz: "Nutq paytida Garvard tadqiqoti qancha vaqtdan beri davom etayotgan edi?", options: ["75 years", "15 years", "200 years"] },
        { q: "Who was in the second group of men in the study?", qUz: "Tadqiqotdagi ikkinchi guruh erkaklar kimlar edi?", options: ["boys from Boston's poorest neighbourhoods", "famous sportsmen", "Harvard professors"] },
        { q: "What is the main lesson of the study?", qUz: "Tadqiqotning asosiy saboqi nima?", options: ["good relationships keep us happier and healthier", "money is the key to a long life", "hard work is more important than family"] },
        { q: "Besides our bodies, what do good relationships protect?", qUz: "Yaxshi munosabatlar tanamizdan tashqari yana nimani himoya qiladi?", options: ["our brains and memory", "our money", "our homes"] },
      ],
      words: [{ en: "millennials", uz: "mingyilliklar (1980–90-yillarda tugʻilganlar)" }, { en: "track", uz: "kuzatib bormoq" }, { en: "hindsight", uz: "oʻtmishga qarab tushunish" }, { en: "disadvantaged", uz: "nochor, imkoniyati cheklangan" }, { en: "toxic", uz: "zaharli, zararli" }, { en: "lean in", uz: "koʻproq kuch berib harakat qilmoq" }],
    },
    writing: {
      type: "reflective",
      prompt: "Write a reflective essay (220–260 words) on what matters most in life. Start with a personal angle, discuss three values with evidence, and finish with a conclusion. Use at least two cleft sentences (What … is…, It was … who…).",
      promptUz: "Hayotda eng muhim narsa haqida mulohaza inshosi yozing (220–260 soʻz). Shaxsiy nuqtai nazardan boshlang, uchta qadriyatni dalillar bilan muhokama qiling va xulosa bilan yakunlang. Kamida ikkita cleft gapdan foydalaning (What … is…, It was … who…).",
    },
  },
  {
    n: 4,
    words: [
      { en: "automation", uz: "avtomatlashtirish", ex: "Automation affects routine jobs first.", exUz: "Avtomatlashtirish avvalo oddiy takroriy ishlarga taʼsir qiladi." },
      { en: "obsolete", uz: "eskirgan, keraksiz boʻlib qolgan", ex: "Some jobs will become obsolete.", exUz: "Baʼzi ishlar keraksiz boʻlib qoladi." },
      { en: "reskill", uz: "qayta oʻqimoq (yangi kasbga)", ex: "Millions of workers will need to reskill.", exUz: "Millionlab ishchilar qayta oʻqishi kerak boʻladi." },
      { en: "workforce", uz: "ishchi kuchi", ex: "Women make up half of the country's workforce.", exUz: "Ayollar mamlakat ishchi kuchining yarmini tashkil qiladi." },
      { en: "unemployment", uz: "ishsizlik", ex: "Automation could increase unemployment in some regions.", exUz: "Avtomatlashtirish baʼzi hududlarda ishsizlikni oshirishi mumkin." },
      { en: "productivity", uz: "unumdorlik", ex: "New machines have raised productivity in factories.", exUz: "Yangi mashinalar zavodlarda unumdorlikni oshirdi." },
      { en: "routine", uz: "kundalik, takroriy (ish)", ex: "Routine tasks are the easiest to automate.", exUz: "Takroriy vazifalarni avtomatlashtirish eng oson." },
      { en: "replace", uz: "oʻrnini egallamoq", ex: "Will robots replace teachers?", exUz: "Robotlar oʻqituvchilarning oʻrnini egallaydimi?" },
      { en: "machine learning", uz: "mashinali oʻqitish", ex: "Machine learning lets computers improve by themselves.", exUz: "Mashinali oʻqitish kompyuterlarga oʻzi takomillashish imkonini beradi." },
      { en: "artificial intelligence", uz: "sunʼiy intellekt", ex: "Artificial intelligence is likely to change most jobs.", exUz: "Sunʼiy intellekt koʻp ishlarni oʻzgartirishi ehtimoli bor." },
      { en: "universal basic income", uz: "umumiy asosiy daromad", ex: "Some countries have tested a universal basic income.", exUz: "Baʼzi mamlakatlar umumiy asosiy daromadni sinab koʻrgan." },
      { en: "labour", uz: "mehnat", ex: "Machines have reduced the need for physical labour.", exUz: "Mashinalar jismoniy mehnatga ehtiyojni kamaytirdi." },
      { en: "disrupt", uz: "izdan chiqarmoq, tubdan oʻzgartirmoq", ex: "Online shopping has disrupted traditional shops.", exUz: "Onlayn xarid anʼanaviy doʻkonlarni tubdan oʻzgartirdi." },
      { en: "adapt", uz: "moslashmoq", ex: "Workers who adapt quickly tend to do better.", exUz: "Tez moslashgan ishchilar odatda yaxshiroq natijaga erishadi." },
      { en: "is likely to", uz: "…ehtimoli bor", ex: "Demand for nurses is likely to grow.", exUz: "Hamshiralarga talab oshishi ehtimoli bor." },
      { en: "arguably", uz: "aytish mumkinki", ex: "Arguably, this time is different.", exUz: "Aytish mumkinki, bu safar boshqacha." },
      { en: "tend to", uz: "…ga moyil boʻlmoq", ex: "New technologies tend to create new kinds of jobs.", exUz: "Yangi texnologiyalar yangi turdagi ishlarni yaratishga moyil." },
      { en: "wage", uz: "ish haqi (soatlik / haftalik)", ex: "Wages have not risen as fast as prices.", exUz: "Ish haqi narxlar kabi tez oshmadi." },
      { en: "inevitable", uz: "muqarrar", ex: "Some change is inevitable, but its speed is not.", exUz: "Baʼzi oʻzgarishlar muqarrar, lekin ularning tezligi emas." },
      { en: "job security", uz: "ish barqarorligi", ex: "Young people today have less job security than their parents.", exUz: "Bugungi yoshlarning ish barqarorligi ota-onalarinikidan kamroq." },
    ],
    listen: {
      title: "The Rise of the Machines – Why Automation is Different this Time (Kurzgesagt)",
      page: `${YT}WSKi8HfcxEk`,
      mp3: null,
      video: `${YT_EMBED}WSKi8HfcxEk`,
      questions: [
        { q: "In the past, what usually happened when machines replaced workers?", qUz: "Oʻtmishda mashinalar ishchilarning oʻrnini egallaganda odatda nima boʻlgan?", options: ["new kinds of jobs appeared", "everyone stopped working", "machines were banned"] },
        { q: "Why does the video say this time could be different?", qUz: "Video nega bu safar boshqacha boʻlishi mumkin deydi?", options: ["machines can now learn and do thinking tasks, not only physical ones", "machines have become cheaper to build", "people no longer want to work"] },
        { q: "Which jobs are most at risk?", qUz: "Qaysi ishlar eng katta xavf ostida?", options: ["routine, repetitive jobs", "jobs that need a lot of creativity", "jobs with children"] },
        { q: "What is machine learning, as the video explains it?", qUz: "Video mashinali oʻqitishni qanday tushuntiradi?", options: ["computers learning from lots of data instead of following fixed instructions", "people learning to repair machines", "a new kind of school for engineers"] },
        { q: "Which possible solution does the video discuss?", qUz: "Video qaysi mumkin boʻlgan yechimni muhokama qiladi?", options: ["a universal basic income", "closing all factories", "going back to farming"] },
      ],
      words: [{ en: "industrial revolution", uz: "sanoat inqilobi" }, { en: "algorithm", uz: "algoritm" }, { en: "data", uz: "maʼlumotlar" }, { en: "self-driving", uz: "oʻzi boshqariladigan" }, { en: "unskilled", uz: "malakasiz" }, { en: "basic income", uz: "asosiy daromad" }],
    },
    writing: {
      type: "opinion",
      prompt: "\"Automation will create more jobs than it destroys.\" Write an argumentative essay (220–260 words). Present both sides, then your position. Use hedging: tend to, is likely to, arguably, it could be argued that.",
      promptUz: "«Avtomatlashtirish yoʻq qilganidan koʻra koʻproq ish yaratadi.» Dalillash inshosi yozing (220–260 soʻz). Ikkala tomonni, keyin oʻz pozitsiyangizni bering. Ehtiyotkor iboralardan foydalaning: tend to, is likely to, arguably, it could be argued that.",
    },
  },
];

export const C1: B1Unit[] = C1_TITLES.map((title, i) => ({ n: i + 1, title, open: false, ...UNITS.find(u => u.n === i + 1) }));
