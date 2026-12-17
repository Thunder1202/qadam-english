/* B1 content. All 18 units have words, listening and writing. Copied from app/data/b1.js. */
import type { B1Unit, WritingType } from "./content-types";

export const B1_MIN_WORDS = 100;

export const WRITING_TYPES: Record<string, WritingType> = {
 "email": {
  "nameUz": "Doʻstga email",
  "name": "Email to a friend",
  "plan": [
   "Greeting and why you're writing",
   "Answer every point in the task – one paragraph each",
   "Ask a question or suggest something",
   "Friendly ending (Best wishes, …)"
  ],
  "phrases": [
   "Thanks for your email!",
   "Guess what?",
   "Anyway, …",
   "Write back soon!"
  ],
  "planUz": [
   "Salomlashish va nega yozayotganingiz",
   "Topshiriqdagi har bir savolga javob – har biriga bitta xatboshi",
   "Savol bering yoki biror narsa taklif qiling",
   "Doʻstona yakun (Best wishes, …)"
  ],
  "phrasesUz": [
   "Emailing uchun rahmat!",
   "Bilasanmi nima boʻldi?",
   "Xullas, …",
   "Tezroq javob yoz!"
  ],
  "example": {
   "task": "Your English friend Tom asked what you did last weekend. Write him an email.",
   "text": "Hi Tom,\n\nThanks for your email! It was great to hear about your football match. Guess what? I had an amazing weekend too.\n\nOn Saturday my family drove to Chimgan, in the mountains near Tashkent. The air was fresh and cool, and we walked for almost three hours. My little brother complained a lot at first, but he stopped when he saw a waterfall. We had a picnic next to it with bread, fruit and my mum's famous samsa.\n\nOn Sunday I stayed at home and finished a long book about space. I couldn't put it down!\n\nAnyway, what are your plans for the summer? Maybe you could visit us and we could go to Chimgan together.\n\nWrite back soon!\nAziz"
  }
 },
 "formal": {
  "nameUz": "Rasmiy email",
  "name": "Formal email",
  "plan": [
   "Dear Sir or Madam,",
   "First sentence: why you are writing",
   "Details, questions or the problem",
   "What you want them to do",
   "I look forward to hearing from you. Yours faithfully, + your name"
  ],
  "phrases": [
   "I am writing to…",
   "I would be grateful if…",
   "Could you please let me know…?",
   "Thank you for your time."
  ],
  "planUz": [
   "Hurmatli janob yoki xonim,",
   "Birinchi gap: nega yozayotganingiz",
   "Tafsilotlar, savollar yoki muammo",
   "Ulardan nima qilishlarini xohlaysiz",
   "Javobingizni kutaman. Hurmat bilan, + ismingiz"
  ],
  "phrasesUz": [
   "Men … uchun yozyapman",
   "Agar … boʻlsa, minnatdor boʻlardim",
   "Iltimos, … haqida xabar bera olasizmi?",
   "Vaqtingiz uchun rahmat."
  ],
  "example": {
   "task": "Write to a sports centre to ask about their summer football camp.",
   "text": "Dear Sir or Madam,\n\nI am writing to ask for more information about your summer football camp, which I saw advertised on your website.\n\nI am fifteen years old and I have played football for my school team for three years. I would like to improve my skills during the holidays, so your camp sounds perfect for me.\n\nCould you please let me know the exact dates of the camp and how much it costs? I would also be grateful if you could tell me whether lunch is included, and what equipment I need to bring.\n\nFinally, is it possible to join for only one week instead of the whole month?\n\nThank you for your time. I look forward to hearing from you.\n\nYours faithfully,\nMalika Karimova"
  }
 },
 "story": {
  "nameUz": "Hikoya",
  "name": "Story",
  "plan": [
   "Set the scene: who, where, when",
   "Something happens – a problem or surprise",
   "What happened next (2–3 events)",
   "The ending and how the character felt"
  ],
  "phrases": [
   "Suddenly, …",
   "At first …, but then …",
   "After that, …",
   "In the end, …"
  ],
  "planUz": [
   "Sahnani tasvirlang: kim, qayerda, qachon",
   "Biror narsa yuz beradi – muammo yoki kutilmagan holat",
   "Keyin nima boʻldi (2–3 voqea)",
   "Yakun va qahramon nimani his qildi"
  ],
  "phrasesUz": [
   "Toʻsatdan, …",
   "Avvaliga …, lekin keyin …",
   "Shundan soʻng, …",
   "Oxirida, …"
  ],
  "example": {
   "task": "Write a story called “The day I got lost”.",
   "text": "The Day I Got Lost\n\nIt was a hot Saturday morning, and I was at Chorsu Bazaar with my grandmother. The bazaar was full of people, colours and noise. I was looking at a stall with old coins when I suddenly realised that my grandmother had disappeared.\n\nAt first I wasn't worried, but then I couldn't see her anywhere. My phone was at home, so I couldn't call her. I started to panic.\n\nAfter that, I remembered what my dad always says: \"If you get lost, stay in one place and ask for help.\" I walked to the bread seller next to the main gate and explained the problem. He was very kind and gave me some water.\n\nIn the end, my grandmother found me twenty minutes later. She hugged me and laughed. I felt embarrassed, but I learned an important lesson."
  }
 },
 "article": {
  "nameUz": "Maqola",
  "name": "Article",
  "plan": [
   "A catchy title",
   "Opening: ask the reader a question",
   "Two paragraphs with ideas and examples",
   "Ending: speak to the reader directly"
  ],
  "phrases": [
   "Have you ever …?",
   "Let me tell you …",
   "The best thing is …",
   "So why not try …?"
  ],
  "planUz": [
   "Eʼtiborni tortadigan sarlavha",
   "Kirish: oʻquvchiga savol bering",
   "Gʻoyalar va misollar bilan ikkita xatboshi",
   "Yakun: oʻquvchiga bevosita murojaat qiling"
  ],
  "phrasesUz": [
   "Hech … qilganmisiz?",
   "Sizga … haqida aytib beray",
   "Eng yaxshi tomoni …",
   "Nega … ni sinab koʻrmaysiz?"
  ],
  "example": {
   "task": "Write an article for a school magazine: “Why you should try a new sport”.",
   "text": "Why You Should Try a New Sport\n\nHave you ever felt bored with the same activities every week? Then it might be time to try a new sport!\n\nLet me tell you about my experience. Last year I joined a table tennis club at school, although I had never played before. At first I was terrible, but after a few weeks I started to win some games. The best thing is that I made three new friends there, and now we practise together every Friday.\n\nA new sport is also good for your brain. You have to learn new rules and think quickly, and that helps you concentrate in lessons too. Moreover, you don't need to be the best. You just need to enjoy it.\n\nSo why not try something different this month? You might discover a new passion!"
  }
 },
 "essay": {
  "nameUz": "Fikr bildiruvchi insho",
  "name": "Opinion essay",
  "plan": [
   "Introduction: the topic and your opinion",
   "Reason 1 with an example",
   "Reason 2 with an example",
   "The other view – and why you disagree",
   "Conclusion: your opinion again, in new words"
  ],
  "phrases": [
   "In my opinion, …",
   "Firstly, … / Secondly, …",
   "For example, …",
   "On the other hand, …",
   "In conclusion, …"
  ],
  "planUz": [
   "Kirish: mavzu va sizning fikringiz",
   "1-sabab va misol",
   "2-sabab va misol",
   "Boshqa fikr – va nega unga qoʻshilmaysiz",
   "Xulosa: fikringizni yana, boshqa soʻzlar bilan"
  ],
  "phrasesUz": [
   "Mening fikrimcha, …",
   "Birinchidan, … / Ikkinchidan, …",
   "Masalan, …",
   "Boshqa tomondan, …",
   "Xulosa qilib aytganda, …"
  ],
  "example": {
   "task": "“All students should wear a school uniform.” Write an essay giving your opinion.",
   "text": "Many schools in Uzbekistan ask students to wear a uniform. In my opinion, this is a good rule, and I will explain why.\n\nFirstly, uniforms make life easier in the morning. Students don't need to think about what to wear, so they have more time for breakfast and are less likely to be late. For example, my cousin's school has no uniform, and she often spends twenty minutes choosing clothes.\n\nSecondly, uniforms help students feel equal. When everyone wears the same clothes, nobody is laughed at for wearing cheap or old things.\n\nOn the other hand, some people say that uniforms stop students from showing their personality. I understand this, but students can still show who they are through their ideas, hobbies and friendships.\n\nIn conclusion, I believe uniforms bring more advantages than problems, so every school should have one."
  }
 },
 "review": {
  "nameUz": "Taqriz",
  "name": "Review",
  "plan": [
   "What it is (name, type, where)",
   "What is good about it",
   "What is not so good",
   "Your recommendation (and stars ⭐)"
  ],
  "phrases": [
   "It's well worth …",
   "The best part is …",
   "However, …",
   "I'd recommend it to …"
  ],
  "planUz": [
   "Bu nima (nomi, turi, qayerda)",
   "Uning yaxshi tomonlari",
   "Unchalik yaxshi boʻlmagan tomonlari",
   "Tavsiyangiz (va yulduzlar ⭐)"
  ],
  "phrasesUz": [
   "… ga albatta arziydi",
   "Eng yaxshi qismi …",
   "Biroq, …",
   "Men uni … ga tavsiya qilardim"
  ],
  "example": {
   "task": "Write a review of a café or restaurant you have been to.",
   "text": "Café Lola, Yunusabad ⭐⭐⭐⭐\n\nCafé Lola is a small family café near Yunusabad metro station. I went there last Sunday with my parents and my sister for lunch.\n\nThe best part is definitely the food. We ordered lagman, a salad and fresh bread, and everything tasted homemade. The portions were big, and the prices were reasonable: lunch for four people cost less than two hundred thousand som. The waiters were friendly and brought our food quickly, even though the café was busy.\n\nHowever, the café is quite noisy, especially at weekends, so it is not a good place if you want a quiet conversation. Also, there is no space to park a car nearby.\n\nOverall, it's well worth a visit. I'd recommend it to families and groups of friends who want tasty food at a fair price."
  }
 },
 "report": {
  "nameUz": "Hisobot",
  "name": "Report",
  "plan": [
   "Title + Introduction: the aim of the report",
   "Heading: the situation or problems",
   "Heading: what people think / the effects",
   "Recommendations"
  ],
  "phrases": [
   "The aim of this report is to …",
   "It was found that …",
   "I would recommend that …",
   "To sum up, …"
  ],
  "planUz": [
   "Sarlavha + Kirish: hisobotning maqsadi",
   "Sarlavha: vaziyat yoki muammolar",
   "Sarlavha: odamlar nima deb oʻylaydi / taʼsiri",
   "Tavsiyalar"
  ],
  "phrasesUz": [
   "Ushbu hisobotning maqsadi – …",
   "… ekani aniqlandi",
   "Men … ni tavsiya qilaman",
   "Xulosa qilib aytganda, …"
  ],
  "example": {
   "task": "Your head teacher wants a report on the school library and how to improve it.",
   "text": "Report: Our School Library\n\nIntroduction\nThe aim of this report is to describe the school library and to suggest ways to make it better. I asked thirty students in Years 7 to 9 for their opinions.\n\nThe current situation\nThe library is open every day from 9 a.m. to 2 p.m. It has about two thousand books, but most of them are more than fifteen years old. There are only two computers, and one of them does not work.\n\nWhat students think\nIt was found that most students like the quiet atmosphere. However, many of them said the library closes too early and that there are very few books in English.\n\nRecommendations\nI would recommend that the library stays open until 5 p.m. and buys more modern books, especially English readers. To sum up, these small changes would encourage more students to read."
  }
 }
};

export const B1: B1Unit[] = [
 {
  "n": 1,
  "title": "Names and Life Stories",
  "open": true,
  "words": [
   {
    "en": "inherit",
    "uz": "meros qilib olmoq",
    "ex": "I inherited my grandfather's name.",
    "exUz": "Menga bobomning ismi meros boʻlib qolgan."
   },
   {
    "en": "settle down",
    "uz": "oʻrnashib qolmoq",
    "ex": "They settled down in Tashkent in 1995.",
    "exUz": "Ular 1995-yilda Toshkentda oʻrnashib qolishdi."
   },
   {
    "en": "emigrate",
    "uz": "boshqa mamlakatga koʻchib ketmoq",
    "ex": "His uncle emigrated to Canada.",
    "exUz": "Uning amakisi Kanadaga koʻchib ketgan."
   },
   {
    "en": "originate",
    "uz": "kelib chiqmoq",
    "ex": "The name originates from Arabic.",
    "exUz": "Bu ism arab tilidan kelib chiqqan."
   },
   {
    "en": "bring up",
    "uz": "tarbiyalamoq",
    "ex": "I was brought up by my grandparents.",
    "exUz": "Meni bobom va buvim tarbiyalashgan."
   },
   {
    "en": "look back on",
    "uz": "eslab oʻtmoq",
    "ex": "I look back on my childhood with joy.",
    "exUz": "Bolaligimni quvonch bilan eslayman."
   },
   {
    "en": "trace",
    "uz": "izini topmoq",
    "ex": "She traced her family back 200 years.",
    "exUz": "U oilasining 200 yillik tarixini izlab topdi."
   },
   {
    "en": "reveal",
    "uz": "ochib bermoq",
    "ex": "The old letter revealed a family secret.",
    "exUz": "Eski xat oilaviy sirni ochib berdi."
   },
   {
    "en": "pronounce",
    "uz": "talaffuz qilmoq",
    "ex": "How do you pronounce your surname?",
    "exUz": "Familiyangiz qanday talaffuz qilinadi?"
   },
   {
    "en": "adapt",
    "uz": "moslashmoq",
    "ex": "It took years to adapt to a new country.",
    "exUz": "Yangi mamlakatga moslashish uchun yillar kerak boʻldi."
   },
   {
    "en": "roots",
    "uz": "kelib chiqish, ildiz",
    "ex": "My roots are in Khorezm.",
    "exUz": "Mening ildizlarim Xorazmdan."
   },
   {
    "en": "heritage",
    "uz": "meros",
    "ex": "We are proud of our heritage.",
    "exUz": "Biz merosimiz bilan faxrlanamiz."
   },
   {
    "en": "descendant",
    "uz": "avlod, zurriyot",
    "ex": "He is a descendant of a famous poet.",
    "exUz": "U mashhur shoirning avlodi."
   },
   {
    "en": "migration",
    "uz": "koʻchish, migratsiya",
    "ex": "Migration changed the city.",
    "exUz": "Migratsiya shaharni oʻzgartirib yubordi."
   },
   {
    "en": "identity",
    "uz": "oʻzlik",
    "ex": "A name is part of your identity.",
    "exUz": "Ism – oʻzligingizning bir qismi."
   },
   {
    "en": "background",
    "uz": "kelib chiqish",
    "ex": "People from different backgrounds live here.",
    "exUz": "Bu yerda turli millat va kelib chiqishdagi odamlar yashaydi."
   },
   {
    "en": "upbringing",
    "uz": "tarbiya",
    "ex": "She had a strict upbringing.",
    "exUz": "U qattiqqoʻl tarbiya koʻrgan."
   },
   {
    "en": "ancestor",
    "uz": "ajdod",
    "ex": "Our ancestors were farmers.",
    "exUz": "Ajdodlarimiz dehqon boʻlgan."
   },
   {
    "en": "anglicised",
    "uz": "inglizchalashtirilgan",
    "ex": "His name was anglicised in London.",
    "exUz": "Londonda uning ismi inglizchalashtirildi."
   },
   {
    "en": "memorable",
    "uz": "esda qolarli",
    "ex": "It was a memorable day.",
    "exUz": "Bu esda qolarli kun edi."
   },
   {
    "en": "distinctive",
    "uz": "oʻziga xos",
    "ex": "She has a distinctive name.",
    "exUz": "Uning ismi oʻziga xos."
   },
   {
    "en": "significant",
    "uz": "muhim",
    "ex": "It was a significant moment in my life.",
    "exUz": "Bu hayotimdagi muhim lahza edi."
   },
   {
    "en": "in honour of",
    "uz": "…ning sharafiga",
    "ex": "He was named in honour of his grandfather.",
    "exUz": "Unga bobosi sharafiga ism qoʻyishgan."
   },
   {
    "en": "take after",
    "uz": "…ga oʻxshamoq (oila aʼzosiga)",
    "ex": "I take after my father.",
    "exUz": "Men dadamga oʻxshayman."
   },
   {
    "en": "for the first time in ages",
    "uz": "uzoq vaqtdan beri birinchi marta",
    "ex": "I saw my cousins for the first time in ages.",
    "exUz": "Amakivachchalarimni uzoq vaqtdan beri birinchi marta koʻrdim."
   }
  ],
  "listen": {
   "title": "The stories behind our names",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2023/ep-230831",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/230831_6_minute_english_the_stories_behind_our_names_download.mp3",
   "questions": [
    {
     "q": "What was the most popular name for baby girls in the UK in 2022?",
     "qUz": "2022-yilda Buyuk Britaniyada qiz bolalarga eng koʻp qoʻyilgan ism qaysi edi?",
     "options": [
      "Olivia",
      "Amelia",
      "Florence"
     ]
    },
    {
     "q": "Sheela's parents moved from British India to…",
     "qUz": "Shilaning ota-onasi Britaniya Hindistonidan qayerga koʻchib kelgan?",
     "options": [
      "West London",
      "Manchester",
      "Scotland"
     ]
    },
    {
     "q": "In the episode, what does “anglicised” mean?",
     "qUz": "Epizodda “anglicised” soʻzi nimani anglatadi?",
     "options": [
      "changed to sound English",
      "translated into Hindi",
      "made shorter"
     ]
    }
   ],
   "words": [
    {
     "en": "typical",
     "uz": "odatiy"
    },
    {
     "en": "mass migration",
     "uz": "ommaviy koʻchish"
    },
    {
     "en": "anglicised",
     "uz": "inglizchalashtirilgan"
    },
    {
     "en": "can't be bothered",
     "uz": "erinmoq"
    },
    {
     "en": "tricky",
     "uz": "chalkash"
    }
   ]
  },
  "writing": {
   "type": "email",
   "prompt": "You have a new English-speaking pen friend called Sam. Write an email to Sam. Introduce yourself, tell the story of your name (who chose it and why), and describe one interesting thing about your family's history.",
   "promptUz": "Sizda Sam ismli yangi ingliz tilida gaplashadigan doʻst bor. Samga email yozing: oʻzingizni tanishtiring, ismingiz tarixini aytib bering (uni kim va nima uchun tanlagan) va oilangiz tarixidan bitta qiziq narsani yozing."
  }
 },
 {
  "n": 2,
  "title": "Habits and Putting Things Off",
  "open": true,
  "words": [
   {
    "en": "procrastinate",
    "uz": "paysalga solmoq",
    "ex": "I always procrastinate before exams.",
    "exUz": "Imtihonlardan oldin doim ishni paysalga solaman."
   },
   {
    "en": "postpone",
    "uz": "kechiktirmoq",
    "ex": "They postponed the match until Sunday.",
    "exUz": "Ular oʻyinni yakshanbagacha kechiktirishdi."
   },
   {
    "en": "put off",
    "uz": "keyinga qoldirmoq",
    "ex": "Stop putting off your homework!",
    "exUz": "Uy vazifangni keyinga qoldirishni bas qil!"
   },
   {
    "en": "get round to",
    "uz": "nihoyat qoʻl urmoq",
    "ex": "I finally got round to cleaning my room.",
    "exUz": "Nihoyat xonamni yigʻishtirishga qoʻl urdim."
   },
   {
    "en": "give in to",
    "uz": "berilib ketmoq, taslim boʻlmoq",
    "ex": "I gave in to the temptation and played games.",
    "exUz": "Vasvasaga berilib, oʻyin oʻynadim."
   },
   {
    "en": "resist",
    "uz": "qarshilik koʻrsatmoq",
    "ex": "It's hard to resist checking my phone.",
    "exUz": "Telefonimni tekshirmaslikka chidash qiyin."
   },
   {
    "en": "prioritise",
    "uz": "birinchi oʻringa qoʻymoq",
    "ex": "Prioritise the most important tasks.",
    "exUz": "Eng muhim vazifalarni birinchi oʻringa qoʻying."
   },
   {
    "en": "tackle",
    "uz": "hal qilishga kirishmoq",
    "ex": "Let's tackle the hardest problem first.",
    "exUz": "Keling, avval eng qiyin muammoni hal qilishga kirishaylik."
   },
   {
    "en": "break a habit",
    "uz": "odatni tashlamoq",
    "ex": "It takes time to break a bad habit.",
    "exUz": "Yomon odatni tashlash uchun vaqt kerak."
   },
   {
    "en": "stick to",
    "uz": "amal qilmoq",
    "ex": "Try to stick to your plan.",
    "exUz": "Rejangizga amal qilishga harakat qiling."
   },
   {
    "en": "motivation",
    "uz": "motivatsiya",
    "ex": "I've lost my motivation.",
    "exUz": "Motivatsiyamni yoʻqotib qoʻydim."
   },
   {
    "en": "willpower",
    "uz": "iroda kuchi",
    "ex": "You need willpower to study every day.",
    "exUz": "Har kuni oʻqish uchun iroda kuchi kerak."
   },
   {
    "en": "distraction",
    "uz": "chalgʻituvchi narsa",
    "ex": "My phone is my biggest distraction.",
    "exUz": "Eng katta chalgʻituvchi narsam – telefonim."
   },
   {
    "en": "workload",
    "uz": "ish hajmi",
    "ex": "My workload is heavy this week.",
    "exUz": "Bu hafta ishim juda koʻp."
   },
   {
    "en": "deadline",
    "uz": "oxirgi muddat",
    "ex": "The deadline is on Friday.",
    "exUz": "Oxirgi muddat – juma kuni."
   },
   {
    "en": "consequence",
    "uz": "oqibat",
    "ex": "Think about the consequences.",
    "exUz": "Oqibatlari haqida oʻylang."
   },
   {
    "en": "tendency",
    "uz": "moyillik",
    "ex": "I have a tendency to leave things to the last minute.",
    "exUz": "Ishlarni oxirgi daqiqaga qoldirishga moyilligim bor."
   },
   {
    "en": "impulsive",
    "uz": "oʻylamasdan qiladigan",
    "ex": "Impulsive decisions can be expensive.",
    "exUz": "Oʻylamasdan qilingan qarorlar qimmatga tushishi mumkin."
   },
   {
    "en": "overwhelmed",
    "uz": "(ishga) koʻmilib qolgan",
    "ex": "I felt overwhelmed by all the homework.",
    "exUz": "Shuncha uy vazifasidan koʻmilib qolgandek his qildim."
   },
   {
    "en": "productive",
    "uz": "samarali",
    "ex": "I'm most productive in the morning.",
    "exUz": "Ertalab eng samarali ishlayman."
   },
   {
    "en": "reluctant",
    "uz": "istamaydigan, ikkilanayotgan",
    "ex": "He was reluctant to start.",
    "exUz": "U boshlashni istamadi."
   },
   {
    "en": "gratification",
    "uz": "qoniqish",
    "ex": "Games give instant gratification.",
    "exUz": "Oʻyinlar tezkor qoniqish beradi."
   },
   {
    "en": "under pressure",
    "uz": "bosim ostida",
    "ex": "Some people work better under pressure.",
    "exUz": "Baʼzi odamlar bosim ostida yaxshiroq ishlaydi."
   },
   {
    "en": "at the last minute",
    "uz": "oxirgi daqiqada",
    "ex": "She always does things at the last minute.",
    "exUz": "U har doim ishlarni oxirgi daqiqada qiladi."
   },
   {
    "en": "used to",
    "uz": "avval …ardi",
    "ex": "I used to put everything off.",
    "exUz": "Avval hamma narsani keyinga qoldirardim."
   }
  ],
  "listen": {
   "title": "Why do we procrastinate?",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2023/ep-230216",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/200216_6_minute_english_why_do_we_procrastinate_download.mp3",
   "questions": [
    {
     "q": "About what percentage of people procrastinate so much that it affects their daily life?",
     "qUz": "Taxminan necha foiz odamlar ishni shunchalik koʻp keyinga qoldiradiki, bu ularning kundalik hayotiga taʼsir qiladi?",
     "options": [
      "20 percent",
      "10 percent",
      "30 percent"
     ]
    },
    {
     "q": "Eshaan says he works better…",
     "qUz": "Eshaan qanday sharoitda yaxshiroq ishlashini aytadi?",
     "options": [
      "under pressure",
      "early in the morning",
      "with music"
     ]
    },
    {
     "q": "What does “procrastination” mean?",
     "qUz": "“Procrastination” nimani anglatadi?",
     "options": [
      "delaying things until later",
      "working very fast",
      "planning carefully"
     ]
    }
   ],
   "words": [
    {
     "en": "procrastination",
     "uz": "ishni paysalga solish"
    },
    {
     "en": "without a shadow of a doubt",
     "uz": "hech shubhasiz"
    },
    {
     "en": "under pressure",
     "uz": "bosim ostida"
    },
    {
     "en": "impulsive",
     "uz": "oʻylamasdan harakat qiladigan"
    },
    {
     "en": "gratification",
     "uz": "qoniqish"
    }
   ]
  },
  "writing": {
   "type": "article",
   "prompt": "Your school website wants articles called “How I beat procrastination”. Write an article: explain why students put things off, describe one of your own bad habits, and give readers three practical tips.",
   "promptUz": "Maktab saytingiz “Ishni keyinga qoldirishni qanday yengdim” nomli maqolalar yigʻyapti. Maqola yozing: oʻquvchilar nega ishni keyinga qoldirishini tushuntiring, oʻzingizning bitta yomon odatingizni yozing va oʻquvchilarga uchta foydali maslahat bering."
  }
 },
 {
  "n": 3,
  "title": "Screen Time",
  "open": true,
  "words": [
   {
    "en": "scroll through",
    "uz": "aylantirib koʻrib chiqmoq",
    "ex": "I scrolled through videos for an hour.",
    "exUz": "Bir soat davomida videolarni aylantirib koʻrdim."
   },
   {
    "en": "swipe",
    "uz": "surmoq (ekranni)",
    "ex": "Swipe left to see more photos.",
    "exUz": "Koʻproq rasm koʻrish uchun chapga suring."
   },
   {
    "en": "log off",
    "uz": "tizimdan chiqmoq",
    "ex": "Log off when you finish.",
    "exUz": "Tugatgach, tizimdan chiqing."
   },
   {
    "en": "switch off",
    "uz": "oʻchirmoq",
    "ex": "Switch off your phone at dinner.",
    "exUz": "Kechki ovqat paytida telefoningizni oʻchiring."
   },
   {
    "en": "get hooked on",
    "uz": "qaram boʻlib qolmoq",
    "ex": "He got hooked on a new game.",
    "exUz": "U yangi oʻyinga qaram boʻlib qoldi."
   },
   {
    "en": "keep up with",
    "uz": "ortda qolmaslik",
    "ex": "It's hard to keep up with all the trends.",
    "exUz": "Barcha trendlardan ortda qolmaslik qiyin."
   },
   {
    "en": "restrict",
    "uz": "cheklamoq",
    "ex": "Some parents restrict screen time.",
    "exUz": "Baʼzi ota-onalar ekran vaqtini cheklaydi."
   },
   {
    "en": "monitor",
    "uz": "kuzatib bormoq",
    "ex": "The app monitors how long you use your phone.",
    "exUz": "Ilova telefoningizdan qancha vaqt foydalanishingizni kuzatib boradi."
   },
   {
    "en": "interfere with",
    "uz": "xalaqit bermoq",
    "ex": "Phones interfere with sleep.",
    "exUz": "Telefonlar uyquga xalaqit beradi."
   },
   {
    "en": "go viral",
    "uz": "tez tarqalmoq",
    "ex": "The video went viral in one day.",
    "exUz": "Video bir kunda tez tarqalib ketdi."
   },
   {
    "en": "addiction",
    "uz": "qaramlik",
    "ex": "Phone addiction is a real problem.",
    "exUz": "Telefonga qaramlik – haqiqiy muammo."
   },
   {
    "en": "screen time",
    "uz": "ekran vaqti",
    "ex": "My screen time was six hours yesterday.",
    "exUz": "Kecha ekran vaqtim olti soat boʻldi."
   },
   {
    "en": "notification",
    "uz": "bildirishnoma",
    "ex": "Turn off notifications when you study.",
    "exUz": "Dars qilayotganingizda bildirishnomalarni oʻchiring."
   },
   {
    "en": "peer pressure",
    "uz": "tengdoshlar bosimi",
    "ex": "Peer pressure makes kids want phones early.",
    "exUz": "Tengdoshlar bosimi bolalarni erta telefon xohlashga undaydi."
   },
   {
    "en": "well-being",
    "uz": "farovonlik, salomatlik",
    "ex": "Sleep is important for your well-being.",
    "exUz": "Uyqu salomatligingiz uchun muhim."
   },
   {
    "en": "device",
    "uz": "qurilma",
    "ex": "How many devices are there in your home?",
    "exUz": "Uyingizda nechta qurilma bor?"
   },
   {
    "en": "attention span",
    "uz": "diqqat davomiyligi",
    "ex": "Short videos shorten our attention span.",
    "exUz": "Qisqa videolar diqqatimizni qisqartiradi."
   },
   {
    "en": "drawback",
    "uz": "kamchilik",
    "ex": "The main drawback is the cost.",
    "exUz": "Asosiy kamchiligi – narxi."
   },
   {
    "en": "harmful",
    "uz": "zararli",
    "ex": "Too much screen time is harmful.",
    "exUz": "Ekran oldida haddan tashqari koʻp vaqt oʻtkazish zararli."
   },
   {
    "en": "compulsive",
    "uz": "oʻzini tutolmaydigan",
    "ex": "Compulsive checking of the phone is a sign of addiction.",
    "exUz": "Telefonni oʻzini tutolmay tekshiraverish – qaramlik belgisi."
   },
   {
    "en": "anxious",
    "uz": "xavotirli",
    "ex": "I feel anxious without my phone.",
    "exUz": "Telefonimsiz xavotirga tushaman."
   },
   {
    "en": "left out",
    "uz": "chetda qolgan",
    "ex": "Without a phone, she felt left out.",
    "exUz": "Telefoni boʻlmagani uchun u oʻzini chetda qolgandek his qildi."
   },
   {
    "en": "torn between",
    "uz": "ikki narsa orasida ikkilangan",
    "ex": "I'm torn between two phones.",
    "exUz": "Ikkita telefon orasida ikkilanib turibman."
   },
   {
    "en": "at the end of the day",
    "uz": "oxir-oqibat",
    "ex": "At the end of the day, it's your choice.",
    "exUz": "Oxir-oqibat, tanlov sizniki."
   },
   {
    "en": "screen-free",
    "uz": "ekransiz",
    "ex": "We have a screen-free day every Sunday.",
    "exUz": "Har yakshanba bizda ekransiz kun boʻladi."
   }
  ],
  "listen": {
   "title": "Keeping kids off smartphones",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2024/ep-240912",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/240912_6_minute_english_keeping_kids_off_smartphones_download.mp3",
   "questions": [
    {
     "q": "How long does the average American 11-to-14-year-old spend looking at a screen every day?",
     "qUz": "11–14 yoshli oʻrtacha amerikalik har kuni ekranga qancha vaqt qaraydi?",
     "options": [
      "about nine hours",
      "about five hours",
      "about seven hours"
     ]
    },
    {
     "q": "The parents' WhatsApp group said: no smartphone until the age of…",
     "qUz": "Ota-onalarning WhatsApp guruhi: necha yoshgacha smartfon yoʻq, deb kelishib oldi?",
     "options": [
      "14",
      "12",
      "18"
     ]
    },
    {
     "q": "…and no social media until the age of…",
     "qUz": "…va necha yoshgacha ijtimoiy tarmoqlar yoʻq?",
     "options": [
      "16",
      "13",
      "21"
     ]
    }
   ],
   "words": [
    {
     "en": "at the end of the day",
     "uz": "oxir-oqibat"
    },
    {
     "en": "bestie",
     "uz": "eng yaqin doʻst"
    },
    {
     "en": "torn between",
     "uz": "ikki narsa orasida ikkilangan"
    },
    {
     "en": "nightmare",
     "uz": "dahshatli holat"
    },
    {
     "en": "go viral",
     "uz": "tez tarqalmoq"
    }
   ]
  },
  "writing": {
   "type": "essay",
   "prompt": "“Children under 14 should not have smartphones.” Write an essay for your English teacher. Give your opinion, with two reasons and examples.",
   "promptUz": "“14 yoshgacha boʻlgan bolalarda smartfon boʻlmasligi kerak.” Ingliz tili oʻqituvchingiz uchun insho yozing. Fikringizni ikkita sabab va misollar bilan bildiring."
  }
 },
 {
  "n": 4,
  "title": "Mysteries in the Sky",
  "open": true,
  "words": [
   {
    "en": "spot",
    "uz": "koʻrib qolmoq",
    "ex": "I spotted a strange light over the hills.",
    "exUz": "Tepaliklar ustida gʻalati yorugʻlikni koʻrib qoldim."
   },
   {
    "en": "witness",
    "uz": "guvohi boʻlmoq",
    "ex": "Hundreds of people witnessed the event.",
    "exUz": "Yuzlab odamlar bu voqeaning guvohi boʻldi."
   },
   {
    "en": "investigate",
    "uz": "tekshirmoq",
    "ex": "The police are investigating the case.",
    "exUz": "Politsiya bu ishni tekshiryapti."
   },
   {
    "en": "claim",
    "uz": "daʼvo qilmoq",
    "ex": "He claims he saw a UFO.",
    "exUz": "U NUJ koʻrganini daʼvo qilyapti."
   },
   {
    "en": "dismiss",
    "uz": "rad etmoq, eʼtiborsiz qoldirmoq",
    "ex": "Scientists dismissed the story.",
    "exUz": "Olimlar bu hikoyani rad etishdi."
   },
   {
    "en": "vanish",
    "uz": "gʻoyib boʻlmoq",
    "ex": "The object vanished in seconds.",
    "exUz": "Obyekt bir necha soniyada gʻoyib boʻldi."
   },
   {
    "en": "hover",
    "uz": "havoda muallaq turmoq",
    "ex": "It hovered above the trees.",
    "exUz": "U daraxtlar ustida havoda muallaq turdi."
   },
   {
    "en": "capture",
    "uz": "(kameraga) tushirmoq",
    "ex": "She captured it on her phone.",
    "exUz": "U buni telefoniga tushirib oldi."
   },
   {
    "en": "figure out",
    "uz": "anglab olmoq",
    "ex": "We couldn't figure out what it was.",
    "exUz": "Bu nima ekanini anglay olmadik."
   },
   {
    "en": "make up",
    "uz": "toʻqib chiqarmoq",
    "ex": "I think he made the whole story up.",
    "exUz": "Menimcha, u butun hikoyani toʻqib chiqargan."
   },
   {
    "en": "sighting",
    "uz": "kuzatuv (koʻrib qolish holati)",
    "ex": "There were three sightings last month.",
    "exUz": "Oʻtgan oy uchta kuzatuv qayd etildi."
   },
   {
    "en": "phenomenon",
    "uz": "hodisa",
    "ex": "It's a natural phenomenon.",
    "exUz": "Bu tabiiy hodisa."
   },
   {
    "en": "evidence",
    "uz": "dalil",
    "ex": "There's no evidence of aliens.",
    "exUz": "Oʻzga sayyoraliklar borligiga hech qanday dalil yoʻq."
   },
   {
    "en": "testimony",
    "uz": "guvohlik",
    "ex": "Their testimony was very detailed.",
    "exUz": "Ularning guvohligi juda batafsil edi."
   },
   {
    "en": "explanation",
    "uz": "izoh, tushuntirish",
    "ex": "There must be a simple explanation.",
    "exUz": "Buning oddiy izohi boʻlsa kerak."
   },
   {
    "en": "hoax",
    "uz": "soxta xabar, aldov",
    "ex": "The photo turned out to be a hoax.",
    "exUz": "Rasm soxta boʻlib chiqdi."
   },
   {
    "en": "integrity",
    "uz": "halollik",
    "ex": "The pilots are people of integrity.",
    "exUz": "Uchuvchilar – halol odamlar."
   },
   {
    "en": "suspicion",
    "uz": "shubha",
    "ex": "I have a suspicion it was a drone.",
    "exUz": "Bu dron boʻlgan, degan shubham bor."
   },
   {
    "en": "mysterious",
    "uz": "sirli",
    "ex": "A mysterious noise woke us up.",
    "exUz": "Sirli shovqin bizni uygʻotib yubordi."
   },
   {
    "en": "unidentified",
    "uz": "aniqlanmagan",
    "ex": "It was an unidentified flying object.",
    "exUz": "Bu aniqlanmagan uchuvchi obyekt edi."
   },
   {
    "en": "reliable",
    "uz": "ishonchli",
    "ex": "Is this source reliable?",
    "exUz": "Bu manba ishonchlimi?"
   },
   {
    "en": "sceptical",
    "uz": "shubha bilan qaraydigan",
    "ex": "Most scientists are sceptical.",
    "exUz": "Olimlarning koʻpchiligi bunga shubha bilan qaraydi."
   },
   {
    "en": "out of nowhere",
    "uz": "qayerdandir paydo boʻlib",
    "ex": "A light appeared out of nowhere.",
    "exUz": "Qayerdandir yorugʻlik paydo boʻldi."
   },
   {
    "en": "get a handle on",
    "uz": "tushunib olmoq",
    "ex": "Scientists are trying to get a handle on the data.",
    "exUz": "Olimlar maʼlumotlarni tushunib olishga harakat qilyapti."
   },
   {
    "en": "extra-terrestrial",
    "uz": "oʻzga sayyoralik",
    "ex": "Is it extra-terrestrial life?",
    "exUz": "Bu oʻzga sayyoralik hayotmi?"
   }
  ],
  "listen": {
   "title": "Mystery flying objects",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2023/ep-231116",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/231116_6_minute_english_mystery_flying_objects_download.mp3",
   "questions": [
    {
     "q": "Which country has the highest number of reported UFO sightings?",
     "qUz": "Qaysi mamlakatda NUJ (UFO) koʻrilgani haqida eng koʻp xabar berilgan?",
     "options": [
      "the USA",
      "Canada",
      "China"
     ]
    },
    {
     "q": "How many UFO sightings have been reported in the USA since 1947?",
     "qUz": "1947-yildan beri AQShda NUJ koʻrilgani haqida qancha xabar berilgan?",
     "options": [
      "over 100,000",
      "about 1,000",
      "about 10,000"
     ]
    },
    {
     "q": "The scientists found the mystery object was really moving at…",
     "qUz": "Olimlar sirli obyekt aslida qanday tezlikda harakatlanganini aniqlashdi?",
     "options": [
      "40 miles an hour",
      "400 miles an hour",
      "4,000 miles an hour"
     ]
    }
   ],
   "words": [
    {
     "en": "UAP",
     "uz": "nomaʼlum hodisa (NUJ)"
    },
    {
     "en": "flying saucer",
     "uz": "uchar likopcha"
    },
    {
     "en": "integrity",
     "uz": "halollik"
    },
    {
     "en": "personal testimony",
     "uz": "shaxsiy guvohlik"
    },
    {
     "en": "extra-terrestrial",
     "uz": "oʻzga sayyoralik"
    }
   ]
  },
  "writing": {
   "type": "story",
   "prompt": "Write a story for an English magazine that begins: “I was walking home when I saw a strange light in the sky…”",
   "promptUz": "Ingliz tilidagi jurnal uchun hikoya yozing. Hikoya shunday boshlansin: “I was walking home when I saw a strange light in the sky…” (Uyga ketayotgan edim, toʻsatdan osmonda gʻalati yorugʻlikni koʻrdim…)"
  }
 },
 {
  "n": 5,
  "title": "Robots and Me",
  "open": true,
  "words": [
   {
    "en": "assist",
    "uz": "yordam bermoq",
    "ex": "Robots assist doctors in operations.",
    "exUz": "Robotlar operatsiyalarda shifokorlarga yordam beradi."
   },
   {
    "en": "replace",
    "uz": "oʻrnini egallamoq",
    "ex": "Will robots replace teachers?",
    "exUz": "Robotlar oʻqituvchilarning oʻrnini egallaydimi?"
   },
   {
    "en": "interact",
    "uz": "muloqot qilmoq",
    "ex": "The robot can interact with children.",
    "exUz": "Robot bolalar bilan muloqot qila oladi."
   },
   {
    "en": "respond",
    "uz": "javob bermoq",
    "ex": "It responds to your voice.",
    "exUz": "U ovozingizga javob beradi."
   },
   {
    "en": "recognise",
    "uz": "tanimoq",
    "ex": "It recognises faces.",
    "exUz": "U yuzlarni taniydi."
   },
   {
    "en": "programme",
    "uz": "dasturlamoq",
    "ex": "You can programme it to dance.",
    "exUz": "Uni raqsga tushadigan qilib dasturlashingiz mumkin."
   },
   {
    "en": "malfunction",
    "uz": "nosoz ishlamoq",
    "ex": "The robot malfunctioned and stopped.",
    "exUz": "Robot nosoz ishlab, toʻxtab qoldi."
   },
   {
    "en": "rely on",
    "uz": "tayanmoq",
    "ex": "Old people may rely on robot helpers.",
    "exUz": "Keksalar robot yordamchilarga tayanishi mumkin."
   },
   {
    "en": "take over",
    "uz": "egallab olmoq",
    "ex": "Some people fear robots will take over.",
    "exUz": "Baʼzi odamlar robotlar hamma narsani egallab olishidan qoʻrqadi."
   },
   {
    "en": "keep someone company",
    "uz": "hamroh boʻlmoq",
    "ex": "A robot dog keeps my grandma company.",
    "exUz": "Robot it buvimga hamroh boʻladi."
   },
   {
    "en": "companion",
    "uz": "hamroh",
    "ex": "A pet is a great companion.",
    "exUz": "Uy hayvoni – ajoyib hamroh."
   },
   {
    "en": "humanoid",
    "uz": "odamsimon",
    "ex": "Humanoid robots look like people.",
    "exUz": "Odamsimon robotlar odamlarga oʻxshaydi."
   },
   {
    "en": "artificial intelligence",
    "uz": "sunʼiy intellekt",
    "ex": "Artificial intelligence is everywhere now.",
    "exUz": "Hozir sunʼiy intellekt hamma joyda."
   },
   {
    "en": "loneliness",
    "uz": "yolgʻizlik",
    "ex": "Loneliness is a big problem for elderly people.",
    "exUz": "Yolgʻizlik keksalar uchun katta muammo."
   },
   {
    "en": "household chores",
    "uz": "uy yumushlari",
    "ex": "I'd love a robot to do household chores.",
    "exUz": "Uy yumushlarini robot qilsa, juda xursand boʻlardim."
   },
   {
    "en": "feature",
    "uz": "xususiyat, funksiya",
    "ex": "Its best feature is the camera.",
    "exUz": "Uning eng yaxshi xususiyati – kamerasi."
   },
   {
    "en": "capability",
    "uz": "imkoniyat, qobiliyat",
    "ex": "The robot's capabilities are amazing.",
    "exUz": "Robotning imkoniyatlari ajoyib."
   },
   {
    "en": "expressive",
    "uz": "ifodali",
    "ex": "It has an expressive face.",
    "exUz": "Uning yuzi juda ifodali."
   },
   {
    "en": "sassy",
    "uz": "dadil, shoʻx",
    "ex": "The robot gave a sassy answer.",
    "exUz": "Robot shoʻx javob berdi."
   },
   {
    "en": "realistic",
    "uz": "haqiqatga yaqin",
    "ex": "The robot's voice is very realistic.",
    "exUz": "Robotning ovozi haqiqiyga juda yaqin."
   },
   {
    "en": "obedient",
    "uz": "itoatkor",
    "ex": "A robot is always obedient.",
    "exUz": "Robot doim itoatkor."
   },
   {
    "en": "be taken aback",
    "uz": "hayratga tushmoq",
    "ex": "I was taken aback when it said my name.",
    "exUz": "U ismimni aytganda hayratga tushdim."
   },
   {
    "en": "have a mind of its own",
    "uz": "oʻz bilganini qilmoq",
    "ex": "My old printer has a mind of its own!",
    "exUz": "Eski printerim oʻz bilganini qiladi!"
   },
   {
    "en": "would rather",
    "uz": "afzal koʻrardim",
    "ex": "I would rather have a real dog.",
    "exUz": "Men haqiqiy itni afzal koʻrardim."
   },
   {
    "en": "it's only a matter of time",
    "uz": "faqat vaqt masalasi",
    "ex": "It's only a matter of time before robots drive our cars.",
    "exUz": "Robotlar mashinalarimizni haydashi faqat vaqt masalasi."
   }
  ],
  "listen": {
   "title": "Would you like a robot companion?",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2025/ep-250918",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/250918_6_minute_english_would_you_like_a_robot_companion_download.mp3",
   "questions": [
    {
     "q": "What is the name of Pixar's robot who picks up rubbish on an empty Earth in 2805?",
     "qUz": "Pixar multfilmidagi, 2805-yilda boʻm-boʻsh Yerda axlat teradigan robotning ismi nima?",
     "options": [
      "Wall-E",
      "Roz",
      "R2D2"
     ]
    },
    {
     "q": "What does “humanoid” mean?",
     "qUz": "“Humanoid” nimani anglatadi?",
     "options": [
      "looking and behaving like a human",
      "very small and fast",
      "made only of metal"
     ]
    },
    {
     "q": "What does “be taken aback” mean?",
     "qUz": "“Be taken aback” nimani anglatadi?",
     "options": [
      "be surprised or shocked",
      "go back home",
      "be very angry"
     ]
    }
   ],
   "words": [
    {
     "en": "humanoid",
     "uz": "odamsimon"
    },
    {
     "en": "sassy",
     "uz": "dadil, shoʻx"
    },
    {
     "en": "be taken aback",
     "uz": "hayratga tushmoq"
    },
    {
     "en": "has a mind of its own",
     "uz": "oʻz bilganini qiladi"
    },
    {
     "en": "expressive",
     "uz": "ifodali"
    }
   ]
  },
  "writing": {
   "type": "article",
   "prompt": "An English magazine for teenagers asks: “If you could invent any robot, what would it do?” Write an article describing your robot, how it would help people, and one problem it might cause.",
   "promptUz": "Oʻsmirlar uchun ingliz tilidagi jurnal soʻrayapti: “Istalgan robotni ixtiro qila olsangiz, u nima qilardi?” Maqola yozing: robotingizni tasvirlang, u odamlarga qanday yordam berishini va qanday bitta muammo keltirib chiqarishi mumkinligini yozing."
  }
 },
 {
  "n": 6,
  "title": "How Things Are Made",
  "open": true,
  "words": [
   {
    "en": "manufacture",
    "uz": "ishlab chiqarmoq",
    "ex": "The company manufactures phones.",
    "exUz": "Kompaniya telefonlar ishlab chiqaradi."
   },
   {
    "en": "assemble",
    "uz": "yigʻmoq",
    "ex": "The cars are assembled in Asaka.",
    "exUz": "Mashinalar Asakada yigʻiladi."
   },
   {
    "en": "design",
    "uz": "loyihalamoq",
    "ex": "She designed a new chair.",
    "exUz": "U yangi stul loyihalab chiqdi."
   },
   {
    "en": "mould",
    "uz": "qolipga solmoq",
    "ex": "The plastic is moulded into shape.",
    "exUz": "Plastik qolipga solinib, shaklga keltiriladi."
   },
   {
    "en": "customise",
    "uz": "buyurtmaga moslashtirmoq",
    "ex": "You can customise your trainers online.",
    "exUz": "Krossovkangizni internetda oʻzingizga moslashtirishingiz mumkin."
   },
   {
    "en": "develop",
    "uz": "ishlab chiqmoq",
    "ex": "They developed a new material.",
    "exUz": "Ular yangi material ishlab chiqishdi."
   },
   {
    "en": "test out",
    "uz": "sinab koʻrmoq",
    "ex": "We tested out the prototype.",
    "exUz": "Biz sinov nusxasini sinab koʻrdik."
   },
   {
    "en": "mass-produce",
    "uz": "ommaviy ishlab chiqarmoq",
    "ex": "These toys are mass-produced in China.",
    "exUz": "Bu oʻyinchoqlar Xitoyda ommaviy ishlab chiqariladi."
   },
   {
    "en": "muck about with",
    "uz": "ermak qilib oʻynamoq",
    "ex": "We mucked about with the printer all day.",
    "exUz": "Butun kun printer bilan ermak qilib oʻynadik."
   },
   {
    "en": "replace",
    "uz": "almashtirmoq",
    "ex": "You can replace a broken part easily.",
    "exUz": "Singan qismni osongina almashtirish mumkin."
   },
   {
    "en": "prototype",
    "uz": "sinov nusxasi",
    "ex": "This is only a prototype.",
    "exUz": "Bu faqat sinov nusxasi."
   },
   {
    "en": "prosthetics",
    "uz": "protezlar",
    "ex": "3D printers make cheap prosthetics.",
    "exUz": "3D printerlar arzon protezlar yasaydi."
   },
   {
    "en": "component",
    "uz": "qism, detal",
    "ex": "Each component is tested.",
    "exUz": "Har bir detal tekshiriladi."
   },
   {
    "en": "layer",
    "uz": "qatlam",
    "ex": "The printer adds one layer at a time.",
    "exUz": "Printer bir vaqtda bitta qatlam qoʻshadi."
   },
   {
    "en": "raw materials",
    "uz": "xomashyo",
    "ex": "Cotton is an important raw material.",
    "exUz": "Paxta – muhim xomashyo."
   },
   {
    "en": "production line",
    "uz": "konveyer",
    "ex": "He works on a production line.",
    "exUz": "U konveyerda ishlaydi."
   },
   {
    "en": "invention",
    "uz": "ixtiro",
    "ex": "The printing press was a great invention.",
    "exUz": "Kitob bosish dastgohi buyuk ixtiro edi."
   },
   {
    "en": "durable",
    "uz": "pishiq, chidamli",
    "ex": "This bag is very durable.",
    "exUz": "Bu sumka juda pishiq."
   },
   {
    "en": "time-consuming",
    "uz": "koʻp vaqt oladigan",
    "ex": "Making it by hand is time-consuming.",
    "exUz": "Uni qoʻlda yasash koʻp vaqt oladi."
   },
   {
    "en": "custom-made",
    "uz": "buyurtma asosida yasalgan",
    "ex": "Her shoes are custom-made.",
    "exUz": "Uning poyabzali buyurtma asosida tikilgan."
   },
   {
    "en": "affordable",
    "uz": "hamyonbop",
    "ex": "3D printers are now affordable.",
    "exUz": "Hozir 3D printerlar hamyonbop."
   },
   {
    "en": "precise",
    "uz": "aniq",
    "ex": "The machine is very precise.",
    "exUz": "Bu mashina juda aniq ishlaydi."
   },
   {
    "en": "innovative",
    "uz": "innovatsion",
    "ex": "It's an innovative idea.",
    "exUz": "Bu innovatsion gʻoya."
   },
   {
    "en": "hold on a minute",
    "uz": "bir daqiqa, toʻxta",
    "ex": "Hold on a minute – you printed a house?",
    "exUz": "Bir daqiqa toʻxta – sen uyni bosib chiqardingmi?"
   },
   {
    "en": "made from",
    "uz": "…dan tayyorlangan",
    "ex": "Paper is made from wood.",
    "exUz": "Qogʻoz yogʻochdan tayyorlanadi."
   }
  ],
  "listen": {
   "title": "3D printers",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2022/ep-221222",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/221222_6_minute_english_3D_printers_DOWNLOAD.mp3",
   "questions": [
    {
     "q": "What was the oldest known text printed with hand-carved wooden blocks?",
     "qUz": "Qoʻlda oʻyilgan yogʻoch qoliplar bilan bosilgan eng qadimgi maʼlum matn qanday matn edi?",
     "options": [
      "a religious text",
      "a cooking recipe",
      "a love letter"
     ]
    },
    {
     "q": "What happened to 3D printers after the year 2000?",
     "qUz": "2000-yildan keyin 3D printerlarga nima boʻldi?",
     "options": [
      "they got much cheaper",
      "they were banned",
      "they got much bigger"
     ]
    },
    {
     "q": "What are “prosthetics”?",
     "qUz": "“Prosthetics” nima?",
     "options": [
      "artificial body parts",
      "printing machines",
      "medicines"
     ]
    }
   ],
   "words": [
    {
     "en": "mucking about with",
     "uz": "ermak qilib oʻynamoq"
    },
    {
     "en": "prototype",
     "uz": "sinov nusxasi"
    },
    {
     "en": "Hold on a minute!",
     "uz": "Bir daqiqa, toʻxta!"
    },
    {
     "en": "prosthetics",
     "uz": "protezlar"
    },
    {
     "en": "custom-made",
     "uz": "buyurtma asosida yasalgan"
    },
    {
     "en": "time-consuming",
     "uz": "koʻp vaqt oladigan"
    }
   ]
  },
  "writing": {
   "type": "email",
   "prompt": "Your English teacher from the UK is leaving, and you want to give her a present made in Uzbekistan (for example silk, ceramics or a suzani). Write an email to a friend: describe the present, explain how it is made, and ask for their opinion.",
   "promptUz": "Buyuk Britaniyadan kelgan ingliz tili oʻqituvchingiz ketyapti va siz unga Oʻzbekistonda yasalgan sovgʻa bermoqchisiz (masalan, ipak, kulolchilik buyumi yoki soʻzana). Doʻstingizga email yozing: sovgʻani tasvirlang, u qanday yasalishini tushuntiring va doʻstingizning fikrini soʻrang."
  }
 },
 {
  "n": 7,
  "title": "Plastic Planet",
  "open": true,
  "words": [
   {
    "en": "dispose of",
    "uz": "yoʻq qilmoq, tashlamoq",
    "ex": "How do you dispose of old batteries?",
    "exUz": "Eski batareyalarni qanday tashlaysiz?"
   },
   {
    "en": "break down",
    "uz": "parchalanmoq",
    "ex": "Plastic takes centuries to break down.",
    "exUz": "Plastik parchalanishi uchun asrlar kerak."
   },
   {
    "en": "decompose",
    "uz": "chirimoq",
    "ex": "Food waste decomposes quickly.",
    "exUz": "Oziq-ovqat chiqindilari tez chiriydi."
   },
   {
    "en": "recycle",
    "uz": "qayta ishlamoq",
    "ex": "We recycle paper and glass.",
    "exUz": "Biz qogʻoz va shishani qayta ishlaymiz."
   },
   {
    "en": "reuse",
    "uz": "qayta ishlatmoq",
    "ex": "Reuse jars instead of throwing them away.",
    "exUz": "Bankalarni tashlab yubormasdan, qayta ishlating."
   },
   {
    "en": "pollute",
    "uz": "ifloslantirmoq",
    "ex": "Factories pollute the rivers.",
    "exUz": "Zavodlar daryolarni ifloslantiradi."
   },
   {
    "en": "contaminate",
    "uz": "zaharlamoq, ifloslantirmoq",
    "ex": "Plastic contaminates our food.",
    "exUz": "Plastik oziq-ovqatimizni zaharlaydi."
   },
   {
    "en": "ban",
    "uz": "taqiqlamoq",
    "ex": "Some countries ban plastic bags.",
    "exUz": "Baʼzi mamlakatlar plastik paketlarni taqiqlaydi."
   },
   {
    "en": "cut down on",
    "uz": "kamaytirmoq",
    "ex": "Let's cut down on plastic at home.",
    "exUz": "Keling, uyda plastikni kamaytiraylik."
   },
   {
    "en": "get rid of",
    "uz": "qutulmoq",
    "ex": "How can we get rid of all this rubbish?",
    "exUz": "Bu axlatning hammasidan qanday qutulamiz?"
   },
   {
    "en": "single-use",
    "uz": "bir martalik",
    "ex": "Avoid single-use cups.",
    "exUz": "Bir martalik stakanlardan foydalanmang."
   },
   {
    "en": "microplastics",
    "uz": "mikroplastik",
    "ex": "Microplastics have been found in fish.",
    "exUz": "Baliqlarda mikroplastik topilgan."
   },
   {
    "en": "packaging",
    "uz": "qadoq",
    "ex": "There's too much packaging on food.",
    "exUz": "Oziq-ovqatda qadoq juda koʻp."
   },
   {
    "en": "landfill",
    "uz": "chiqindi poligoni",
    "ex": "Most plastic ends up in landfill.",
    "exUz": "Plastikning koʻp qismi chiqindi poligoniga tushadi."
   },
   {
    "en": "waste",
    "uz": "chiqindi",
    "ex": "We produce too much waste.",
    "exUz": "Biz juda koʻp chiqindi chiqaramiz."
   },
   {
    "en": "marine life",
    "uz": "dengiz hayvonlari",
    "ex": "Plastic kills marine life.",
    "exUz": "Plastik dengiz hayvonlarini oʻldiradi."
   },
   {
    "en": "alternative",
    "uz": "muqobil",
    "ex": "Paper bags are an alternative to plastic.",
    "exUz": "Qogʻoz paketlar – plastikka muqobil."
   },
   {
    "en": "biodegradable",
    "uz": "tabiiy parchalanadigan",
    "ex": "These cups are biodegradable.",
    "exUz": "Bu stakanlar tabiiy ravishda parchalanadi."
   },
   {
    "en": "synthetic",
    "uz": "sunʼiy",
    "ex": "Many clothes are made of synthetic fibres.",
    "exUz": "Koʻp kiyimlar sunʼiy toladan tikilgan."
   },
   {
    "en": "unsightly",
    "uz": "xunuk",
    "ex": "Rubbish makes the park unsightly.",
    "exUz": "Axlat bogʻni xunuk qilib qoʻyadi."
   },
   {
    "en": "sustainable",
    "uz": "barqaror",
    "ex": "We need a sustainable way of living.",
    "exUz": "Bizga barqaror turmush tarzi kerak."
   },
   {
    "en": "toxic",
    "uz": "zaharli",
    "ex": "Burning plastic is toxic.",
    "exUz": "Plastikni yoqish zaharli."
   },
   {
    "en": "few and far between",
    "uz": "juda kam",
    "ex": "Recycling bins are few and far between in my town.",
    "exUz": "Shahrimizda qayta ishlash qutilari juda kam."
   },
   {
    "en": "in the long run",
    "uz": "uzoq muddatda",
    "ex": "In the long run, it saves money.",
    "exUz": "Uzoq muddatda bu pulni tejaydi."
   },
   {
    "en": "make a difference",
    "uz": "oʻzgarish yasamoq",
    "ex": "Small changes can make a difference.",
    "exUz": "Kichik oʻzgarishlar ham katta farq yaratishi mumkin."
   }
  ],
  "listen": {
   "title": "Can we live without plastic?",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2023/ep-231214",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/231214_6_minute_english_living_without_plastic_download.mp3",
   "questions": [
    {
     "q": "Which items did plastic first replace?",
     "qUz": "Plastik birinchi boʻlib qaysi buyumlarning oʻrnini egalladi?",
     "options": [
      "snooker balls",
      "shopping bags",
      "hairbrushes"
     ]
    },
    {
     "q": "When was the first plastic-moulding machine used?",
     "qUz": "Plastik quyish mashinasi birinchi marta qachon ishlatilgan?",
     "options": [
      "1872",
      "1952",
      "1990"
     ]
    },
    {
     "q": "Where are microbeads found?",
     "qUz": "Mikrozarrachalar (microbeads) qayerda uchraydi?",
     "options": [
      "in toothpaste and body scrubs",
      "in bread",
      "in clothes"
     ]
    }
   ],
   "words": [
    {
     "en": "single-use plastic",
     "uz": "bir martalik plastik"
    },
    {
     "en": "microbeads",
     "uz": "mikrozarrachalar"
    },
    {
     "en": "synthetic",
     "uz": "sunʼiy"
    },
    {
     "en": "biodegrade",
     "uz": "tabiiy parchalanmoq"
    },
    {
     "en": "few and far between",
     "uz": "juda kam"
    },
    {
     "en": "unsightly",
     "uz": "xunuk"
    }
   ]
  },
  "writing": {
   "type": "formal",
   "prompt": "Write an email to your school director. Explain why there is too much plastic at school, suggest two changes (for example, water fountains or a ban on plastic bottles), and explain how these changes will help.",
   "promptUz": "Maktab direktoringizga email yozing. Maktabda nega plastik juda koʻpligini tushuntiring, ikkita oʻzgarish taklif qiling (masalan, ichimlik suvi favvoralari yoki plastik butilkalarni taqiqlash) va bu oʻzgarishlar qanday yordam berishini tushuntiring."
  }
 },
 {
  "n": 8,
  "title": "Secrets",
  "open": true,
  "words": [
   {
    "en": "confide in",
    "uz": "ishonib sirini aytmoq",
    "ex": "I confide in my older sister.",
    "exUz": "Men opamga ishonib sirlarimni aytaman."
   },
   {
    "en": "reveal",
    "uz": "oshkor qilmoq",
    "ex": "He refused to reveal his secret.",
    "exUz": "U sirini oshkor qilishdan bosh tortdi."
   },
   {
    "en": "spill the beans",
    "uz": "sirni ochib qoʻymoq",
    "ex": "My brother spilled the beans about the party.",
    "exUz": "Ukam bazm haqidagi sirni ochib qoʻydi."
   },
   {
    "en": "let slip",
    "uz": "ogʻzidan chiqib ketmoq",
    "ex": "She let slip that she was moving.",
    "exUz": "Uning ogʻzidan koʻchib ketayotgani chiqib ketdi."
   },
   {
    "en": "keep quiet about",
    "uz": "…haqida jim turmoq",
    "ex": "Can you keep quiet about this?",
    "exUz": "Bu haqda jim tura olasanmi?"
   },
   {
    "en": "gossip",
    "uz": "gʻiybat qilmoq",
    "ex": "They love to gossip about teachers.",
    "exUz": "Ular oʻqituvchilar haqida gʻiybat qilishni yaxshi koʻradi."
   },
   {
    "en": "whisper",
    "uz": "pichirlamoq",
    "ex": "He whispered the answer to me.",
    "exUz": "U javobni menga pichirlab aytdi."
   },
   {
    "en": "deny",
    "uz": "inkor qilmoq",
    "ex": "She denied telling anyone.",
    "exUz": "U hech kimga aytmaganini inkor qildi."
   },
   {
    "en": "admit",
    "uz": "tan olmoq",
    "ex": "He admitted he had read my diary.",
    "exUz": "U kundaligimni oʻqiganini tan oldi."
   },
   {
    "en": "betray",
    "uz": "xiyonat qilmoq",
    "ex": "I felt betrayed when he told everyone.",
    "exUz": "U hammaga aytib qoʻyganida, menga xiyonat qilgandek tuyuldi."
   },
   {
    "en": "trust",
    "uz": "ishonch",
    "ex": "Trust is hard to win back.",
    "exUz": "Ishonchni qayta qozonish qiyin."
   },
   {
    "en": "rumour",
    "uz": "mish-mish",
    "ex": "There's a rumour that the school will close.",
    "exUz": "Maktab yopilarmish, degan mish-mish bor."
   },
   {
    "en": "burden",
    "uz": "ogʻir yuk",
    "ex": "Keeping a secret can be a burden.",
    "exUz": "Sir saqlash ogʻir yuk boʻlishi mumkin."
   },
   {
    "en": "guilt",
    "uz": "aybdorlik hissi",
    "ex": "She felt guilt for lying.",
    "exUz": "U yolgʻon gapirgani uchun oʻzini aybdor his qildi."
   },
   {
    "en": "superstition",
    "uz": "irim",
    "ex": "Not sharing good news early is a superstition.",
    "exUz": "Yaxshi xabarni erta aytmaslik – irim."
   },
   {
    "en": "confidential",
    "uz": "maxfiy",
    "ex": "This information is confidential.",
    "exUz": "Bu maʼlumot maxfiy."
   },
   {
    "en": "trustworthy",
    "uz": "ishonchli",
    "ex": "A good friend is trustworthy.",
    "exUz": "Yaxshi doʻst ishonchli boʻladi."
   },
   {
    "en": "tempting",
    "uz": "vasvasali",
    "ex": "It was tempting to tell everyone.",
    "exUz": "Hammaga aytib yuborish juda vasvasali edi."
   },
   {
    "en": "awkward",
    "uz": "noqulay",
    "ex": "There was an awkward silence.",
    "exUz": "Noqulay jimlik choʻkdi."
   },
   {
    "en": "guilty pleasure",
    "uz": "uyalsa ham yoqadigan narsa",
    "ex": "Cartoons are my guilty pleasure.",
    "exUz": "Multfilmlar – uyalsam ham yoqadigan narsam."
   },
   {
    "en": "the whole point of",
    "uz": "…ning asosiy maqsadi",
    "ex": "The whole point of a surprise is that nobody knows.",
    "exUz": "Syurprizning asosiy maqsadi – hech kim bilmasligi."
   },
   {
    "en": "behind someone's back",
    "uz": "orqasidan",
    "ex": "Don't talk about people behind their back.",
    "exUz": "Odamlar haqida orqasidan gapirmang."
   },
   {
    "en": "between you and me",
    "uz": "oramizda qolsin",
    "ex": "Between you and me, I don't like his plan.",
    "exUz": "Oramizda qolsin, uning rejasi menga yoqmaydi."
   },
   {
    "en": "come out",
    "uz": "oshkor boʻlmoq",
    "ex": "In the end, the truth came out.",
    "exUz": "Oxir-oqibat haqiqat oshkor boʻldi."
   },
   {
    "en": "find out",
    "uz": "bilib qolmoq",
    "ex": "How did you find out?",
    "exUz": "Qanday bilib qolding?"
   }
  ],
  "listen": {
   "title": "Can you keep a secret?",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2024/ep-240516",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/240516_6_minute_english_can_you_keep_a_secret_download.mp3",
   "questions": [
    {
     "q": "What secret ingredient in Coca-Cola does Joanna Lumley believe she discovered?",
     "qUz": "Joanna Lamli Coca-Colaning qaysi sirli tarkibiy qismini topgan deb hisoblaydi?",
     "options": [
      "nutmeg",
      "cinnamon",
      "ginger"
     ]
    },
    {
     "q": "Where was Joanna Lumley travelling?",
     "qUz": "Joanna Lamli qayerda sayohat qilayotgan edi?",
     "options": [
      "Indonesia",
      "India",
      "Mexico"
     ]
    },
    {
     "q": "What does “spill the beans” mean?",
     "qUz": "“Spill the beans” nimani anglatadi?",
     "options": [
      "tell people a secret",
      "cook dinner",
      "make a mess"
     ]
    }
   ],
   "words": [
    {
     "en": "spill the beans",
     "uz": "sirni ochib qoʻymoq"
    },
    {
     "en": "guilty pleasure",
     "uz": "uyalsa ham yoqadigan narsa"
    },
    {
     "en": "marriage proposal",
     "uz": "turmush taklifi"
    },
    {
     "en": "the whole point of",
     "uz": "asosiy maqsadi"
    },
    {
     "en": "evil eye",
     "uz": "koʻz tegishi"
    },
    {
     "en": "burdensome",
     "uz": "ogʻir, tashvishli"
    }
   ]
  },
  "writing": {
   "type": "story",
   "prompt": "Write a story that begins: “I promised to keep the secret, but…” Include what the secret was, what happened, and how it ended.",
   "promptUz": "“Sirni saqlashga vaʼda bergan edim, lekin…” deb boshlanadigan hikoya yozing. Sir nima ekanini, nima boʻlganini va hammasi qanday tugaganini yozing."
  }
 },
 {
  "n": 9,
  "title": "Mysteries of Mars",
  "open": true,
  "words": [
   {
    "en": "explore",
    "uz": "tadqiq qilmoq",
    "ex": "Robots explore the surface of Mars.",
    "exUz": "Robotlar Mars yuzasini tadqiq qiladi."
   },
   {
    "en": "orbit",
    "uz": "aylanib chiqmoq",
    "ex": "Two moons orbit Mars.",
    "exUz": "Mars atrofida ikkita yoʻldosh aylanadi."
   },
   {
    "en": "land",
    "uz": "qoʻnmoq",
    "ex": "The spacecraft landed safely.",
    "exUz": "Kosmik kema eson-omon qoʻndi."
   },
   {
    "en": "launch",
    "uz": "uchirmoq",
    "ex": "The rocket was launched in July.",
    "exUz": "Raketa iyulda uchirildi."
   },
   {
    "en": "survive",
    "uz": "omon qolmoq",
    "ex": "Could humans survive on Mars?",
    "exUz": "Odamlar Marsda omon qola oladimi?"
   },
   {
    "en": "adapt",
    "uz": "moslashmoq",
    "ex": "Life can adapt to extreme places.",
    "exUz": "Hayot eng ogʻir sharoitlarga ham moslasha oladi."
   },
   {
    "en": "colonise",
    "uz": "oʻzlashtirmoq (mustamlaka qilmoq)",
    "ex": "Some people want to colonise Mars.",
    "exUz": "Baʼzi odamlar Marsni oʻzlashtirmoqchi."
   },
   {
    "en": "detect",
    "uz": "aniqlamoq",
    "ex": "Scientists detected water ice.",
    "exUz": "Olimlar suv muzini aniqlashdi."
   },
   {
    "en": "analyse",
    "uz": "tahlil qilmoq",
    "ex": "The rover analyses rocks.",
    "exUz": "Rover toshlarni tahlil qiladi."
   },
   {
    "en": "evolve",
    "uz": "rivojlanmoq, evolyutsiyalashmoq",
    "ex": "Life may have evolved there long ago.",
    "exUz": "U yerda hayot qadim zamonlarda rivojlangan boʻlishi mumkin."
   },
   {
    "en": "astronomer",
    "uz": "astronom",
    "ex": "Astronomers study the planets.",
    "exUz": "Astronomlar sayyoralarni oʻrganadi."
   },
   {
    "en": "atmosphere",
    "uz": "atmosfera",
    "ex": "Mars has a very thin atmosphere.",
    "exUz": "Marsning atmosferasi juda siyrak."
   },
   {
    "en": "surface",
    "uz": "sirt, yuza",
    "ex": "The surface is covered in red dust.",
    "exUz": "Yuzasi qizil chang bilan qoplangan."
   },
   {
    "en": "rust",
    "uz": "zang",
    "ex": "Rust gives Mars its colour.",
    "exUz": "Marsga rangini zang beradi."
   },
   {
    "en": "mission",
    "uz": "missiya",
    "ex": "The mission cost billions of dollars.",
    "exUz": "Missiya milliardlab dollarga tushdi."
   },
   {
    "en": "rover",
    "uz": "planetaxod (rover)",
    "ex": "The rover has been working for years.",
    "exUz": "Rover yillardan beri ishlab kelmoqda."
   },
   {
    "en": "gravity",
    "uz": "tortishish kuchi",
    "ex": "Gravity on Mars is weaker than on Earth.",
    "exUz": "Marsda tortishish kuchi Yerdagidan kuchsizroq."
   },
   {
    "en": "habitable",
    "uz": "yashashga yaroqli",
    "ex": "Is Mars habitable?",
    "exUz": "Mars yashashga yaroqlimi?"
   },
   {
    "en": "distinctive",
    "uz": "oʻziga xos",
    "ex": "Mars has a distinctive red colour.",
    "exUz": "Marsning oʻziga xos qizil rangi bor."
   },
   {
    "en": "immutable",
    "uz": "oʻzgarmas",
    "ex": "People thought the sky was immutable.",
    "exUz": "Odamlar osmonni oʻzgarmas deb oʻylashgan."
   },
   {
    "en": "adaptable",
    "uz": "moslashuvchan",
    "ex": "Life is amazingly adaptable.",
    "exUz": "Hayot hayratlanarli darajada moslashuvchan."
   },
   {
    "en": "hostile",
    "uz": "noqulay, xavfli (muhit)",
    "ex": "Mars is a hostile place for humans.",
    "exUz": "Mars odamlar uchun xavfli joy."
   },
   {
    "en": "remote",
    "uz": "olis",
    "ex": "It's a remote and empty planet.",
    "exUz": "Bu olis va boʻm-boʻsh sayyora."
   },
   {
    "en": "must be",
    "uz": "…boʻlsa kerak",
    "ex": "It must be freezing at night.",
    "exUz": "Kechasi qattiq sovuq boʻlsa kerak."
   },
   {
    "en": "can't be",
    "uz": "…boʻlishi mumkin emas",
    "ex": "That can't be a real photo!",
    "exUz": "Bu haqiqiy rasm boʻlishi mumkin emas!"
   }
  ],
  "listen": {
   "title": "Mars: Mysteries of the Red Planet",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2022/ep-220317",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/220317_6min_english_mars_download.mp3",
   "questions": [
    {
     "q": "The ancient Romans thought Mars was the god of…",
     "qUz": "Qadimgi rimliklar Marsni qaysi narsaning xudosi deb bilishgan?",
     "options": [
      "war",
      "love",
      "fire"
     ]
    },
    {
     "q": "What gives Mars its red colour?",
     "qUz": "Marsga qizil rangni nima beradi?",
     "options": [
      "rust",
      "sand",
      "fire"
     ]
    },
    {
     "q": "What does “habitable” mean?",
     "qUz": "“Habitable” nimani anglatadi?",
     "options": [
      "good enough to live in",
      "very hot",
      "impossible to see"
     ]
    }
   ],
   "words": [
    {
     "en": "astronomer",
     "uz": "astronom"
    },
    {
     "en": "distinctive",
     "uz": "oʻziga xos"
    },
    {
     "en": "rust",
     "uz": "zang"
    },
    {
     "en": "immutable",
     "uz": "oʻzgarmas"
    },
    {
     "en": "adaptable",
     "uz": "moslashuvchan"
    },
    {
     "en": "habitable",
     "uz": "yashashga yaroqli"
    }
   ]
  },
  "writing": {
   "type": "essay",
   "prompt": "“Space travel is a waste of money. We should solve problems on Earth first.” Write an essay giving your opinion, with reasons and examples.",
   "promptUz": "“Kosmosga sayohat – pulni behuda sarflash. Avval Yerdagi muammolarni hal qilishimiz kerak.” Shu fikr haqida oʻz fikringizni bildiring va sabablar hamda misollar bilan insho yozing."
  }
 },
 {
  "n": 10,
  "title": "Why Prices Go Up",
  "open": true,
  "words": [
   {
    "en": "afford",
    "uz": "qurbi yetmoq",
    "ex": "We can't afford a holiday this year.",
    "exUz": "Bu yil dam olishga qurbimiz yetmaydi."
   },
   {
    "en": "budget",
    "uz": "byudjet tuzmoq",
    "ex": "I budget my pocket money every week.",
    "exUz": "Har hafta choʻntak pulimni rejalashtiraman."
   },
   {
    "en": "save up",
    "uz": "yigʻib qoʻymoq",
    "ex": "I'm saving up for a new laptop.",
    "exUz": "Yangi noutbuk uchun pul yigʻyapman."
   },
   {
    "en": "splash out",
    "uz": "pulni sovurmoq",
    "ex": "He splashed out on expensive trainers.",
    "exUz": "U qimmat krossovkaga pulni sovurdi."
   },
   {
    "en": "cut back on",
    "uz": "qisqartirmoq",
    "ex": "We need to cut back on spending.",
    "exUz": "Xarajatlarni qisqartirishimiz kerak."
   },
   {
    "en": "owe",
    "uz": "qarzdor boʻlmoq",
    "ex": "I owe my brother 20,000 so'm.",
    "exUz": "Akamdan 20 000 soʻm qarzman."
   },
   {
    "en": "borrow",
    "uz": "qarz olmoq",
    "ex": "Can I borrow some money?",
    "exUz": "Biroz qarz bera olasanmi?"
   },
   {
    "en": "lend",
    "uz": "qarz bermoq",
    "ex": "I never lend money to strangers.",
    "exUz": "Men notanish odamlarga hech qachon qarz bermayman."
   },
   {
    "en": "invest",
    "uz": "sarmoya kiritmoq",
    "ex": "They invested in gold.",
    "exUz": "Ular oltinga sarmoya kiritishdi."
   },
   {
    "en": "pay off",
    "uz": "(qarzni) toʻlab boʻlmoq",
    "ex": "It took years to pay off the loan.",
    "exUz": "Kreditni toʻlab boʻlish uchun yillar ketdi."
   },
   {
    "en": "inflation",
    "uz": "inflyatsiya",
    "ex": "Inflation makes everything more expensive.",
    "exUz": "Inflyatsiya hamma narsani qimmatlashtiradi."
   },
   {
    "en": "interest rate",
    "uz": "foiz stavkasi",
    "ex": "The bank raised its interest rate.",
    "exUz": "Bank foiz stavkasini oshirdi."
   },
   {
    "en": "income",
    "uz": "daromad",
    "ex": "Their income is not very high.",
    "exUz": "Ularning daromadi unchalik yuqori emas."
   },
   {
    "en": "expense",
    "uz": "xarajat",
    "ex": "Rent is our biggest expense.",
    "exUz": "Ijara haqi – eng katta xarajatimiz."
   },
   {
    "en": "debt",
    "uz": "qarz",
    "ex": "He is in debt.",
    "exUz": "U qarzga botgan."
   },
   {
    "en": "demand",
    "uz": "talab",
    "ex": "Demand for phones is high.",
    "exUz": "Telefonlarga talab yuqori."
   },
   {
    "en": "supply",
    "uz": "taklif",
    "ex": "When supply falls, prices rise.",
    "exUz": "Taklif kamayganda narxlar oshadi."
   },
   {
    "en": "volatile",
    "uz": "beqaror",
    "ex": "Prices are very volatile.",
    "exUz": "Narxlar juda beqaror."
   },
   {
    "en": "sustained",
    "uz": "uzoq davom etgan",
    "ex": "There has been a sustained rise in prices.",
    "exUz": "Narxlar uzoq vaqtdan beri oshib bormoqda."
   },
   {
    "en": "effective",
    "uz": "samarali",
    "ex": "What is the most effective way to save?",
    "exUz": "Pul tejashning eng samarali yoʻli qaysi?"
   },
   {
    "en": "cost of living",
    "uz": "yashash narxi",
    "ex": "The cost of living has gone up.",
    "exUz": "Yashash narxi oshdi."
   },
   {
    "en": "hit in the pocket",
    "uz": "choʻntakka urmoq",
    "ex": "Families are being hit in the pocket.",
    "exUz": "Oilalar choʻntagiga urilmoqda."
   },
   {
    "en": "value for money",
    "uz": "narxiga arziydigan",
    "ex": "This phone is good value for money.",
    "exUz": "Bu telefon narxiga arziydi."
   },
   {
    "en": "broke",
    "uz": "pulsiz qolgan",
    "ex": "I'm broke until the end of the month.",
    "exUz": "Oy oxirigacha pulsiz qoldim."
   },
   {
    "en": "on a tight budget",
    "uz": "pulni tejab",
    "ex": "Students often live on a tight budget.",
    "exUz": "Talabalar koʻpincha pulni tejab yashaydi."
   }
  ],
  "listen": {
   "title": "Why are prices going up?",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2022/ep-220929",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/220929_6min_%20english_inflation_download.mp3",
   "questions": [
    {
     "q": "According to one study, what was Venezuela's inflation rate in the 12 months to November 2018?",
     "qUz": "Bir tadqiqotga koʻra, 2018-yil noyabrigacha boʻlgan 12 oyda Venesuelada inflyatsiya darajasi qancha boʻlgan?",
     "options": [
      "1,300,000%",
      "1,300%",
      "130%"
     ]
    },
    {
     "q": "What does “inflation” mean?",
     "qUz": "“Inflation” nimani anglatadi?",
     "options": [
      "prices increasing over time",
      "prices falling",
      "banks closing"
     ]
    },
    {
     "q": "According to the economist, what is the most effective way to control inflation?",
     "qUz": "Iqtisodchining fikricha, inflyatsiyani nazorat qilishning eng samarali yoʻli qaysi?",
     "options": [
      "slowing down demand (higher interest rates)",
      "printing more money",
      "closing shops"
     ]
    }
   ],
   "words": [
    {
     "en": "inflation",
     "uz": "inflyatsiya"
    },
    {
     "en": "hit in the pocket",
     "uz": "choʻntakka urmoq"
    },
    {
     "en": "volatile",
     "uz": "beqaror"
    },
    {
     "en": "sustained",
     "uz": "uzoq davom etgan"
    },
    {
     "en": "effective",
     "uz": "samarali"
    },
    {
     "en": "interest rates",
     "uz": "foiz stavkalari"
    }
   ]
  },
  "writing": {
   "type": "article",
   "prompt": "Write an article for a teen website called “How to save money as a teenager”. Explain why it's hard to save, and give your readers four useful tips with examples.",
   "promptUz": "Oʻsmirlar uchun sayt uchun “Oʻsmir qanday qilib pul tejashi mumkin” nomli maqola yozing. Nega pul tejash qiyinligini tushuntiring va oʻquvchilarga misollar bilan toʻrtta foydali maslahat bering."
  }
 },
 {
  "n": 11,
  "title": "Sleep",
  "open": true,
  "words": [
   {
    "en": "doze off",
    "uz": "mudrab qolmoq",
    "ex": "I dozed off during the film.",
    "exUz": "Film paytida mudrab qoldim."
   },
   {
    "en": "nod off",
    "uz": "uxlab qolmoq (oʻtirib)",
    "ex": "Grandpa nodded off in his chair.",
    "exUz": "Bobom kreslosida oʻtirgancha uxlab qoldi."
   },
   {
    "en": "oversleep",
    "uz": "uxlab qolib kechikmoq",
    "ex": "I overslept and missed the bus.",
    "exUz": "Uxlab qolib, avtobusga ulgurmadim."
   },
   {
    "en": "toss and turn",
    "uz": "u yon-bu yonga agʻdarilmoq",
    "ex": "I tossed and turned all night.",
    "exUz": "Tun boʻyi u yon-bu yonga agʻdarilib chiqdim."
   },
   {
    "en": "wind down",
    "uz": "tinchlanmoq (uxlashdan oldin)",
    "ex": "Read a book to wind down.",
    "exUz": "Uxlashdan oldin tinchlanish uchun kitob oʻqing."
   },
   {
    "en": "recharge",
    "uz": "kuch toʻplamoq",
    "ex": "Sleep helps your brain recharge.",
    "exUz": "Uyqu miyangizga kuch toʻplashga yordam beradi."
   },
   {
    "en": "restore",
    "uz": "tiklamoq",
    "ex": "Sleep restores your energy.",
    "exUz": "Uyqu kuchingizni tiklaydi."
   },
   {
    "en": "disturb",
    "uz": "bezovta qilmoq",
    "ex": "The noise disturbed my sleep.",
    "exUz": "Shovqin uyqumni buzdi."
   },
   {
    "en": "deprive",
    "uz": "mahrum qilmoq",
    "ex": "Phones deprive teenagers of sleep.",
    "exUz": "Telefonlar oʻsmirlarni uyqudan mahrum qiladi."
   },
   {
    "en": "sleep on it",
    "uz": "ertalabgacha oʻylab koʻrmoq",
    "ex": "Don't decide now – sleep on it.",
    "exUz": "Hozir qaror qilma – ertalabgacha oʻylab koʻr."
   },
   {
    "en": "insomnia",
    "uz": "uyqusizlik",
    "ex": "She suffers from insomnia.",
    "exUz": "U uyqusizlikdan aziyat chekadi."
   },
   {
    "en": "deprivation",
    "uz": "yetishmovchilik",
    "ex": "Sleep deprivation affects your memory.",
    "exUz": "Uyqu yetishmasligi xotirangizga taʼsir qiladi."
   },
   {
    "en": "routine",
    "uz": "kun tartibi",
    "ex": "A bedtime routine helps you sleep.",
    "exUz": "Uxlash oldidan kun tartibi tez uxlashga yordam beradi."
   },
   {
    "en": "nap",
    "uz": "qisqa uyqu",
    "ex": "I take a short nap after lunch.",
    "exUz": "Tushlikdan keyin biroz uxlab olaman."
   },
   {
    "en": "fatigue",
    "uz": "holsizlik",
    "ex": "Fatigue makes it hard to concentrate.",
    "exUz": "Holsizlik diqqatni jamlashni qiyinlashtiradi."
   },
   {
    "en": "concentration",
    "uz": "diqqat",
    "ex": "Lack of sleep affects concentration.",
    "exUz": "Uyqu yetishmasligi diqqatga taʼsir qiladi."
   },
   {
    "en": "immune system",
    "uz": "immunitet",
    "ex": "Sleep makes your immune system stronger.",
    "exUz": "Uyqu immunitetingizni mustahkamlaydi."
   },
   {
    "en": "exhausted",
    "uz": "holdan toygan",
    "ex": "I was exhausted after the exam.",
    "exUz": "Imtihondan keyin holdan toydim."
   },
   {
    "en": "drowsy",
    "uz": "uyqusiragan",
    "ex": "This medicine can make you drowsy.",
    "exUz": "Bu dori uyquni keltirishi mumkin."
   },
   {
    "en": "restless",
    "uz": "bezovta, tinim bilmaydigan",
    "ex": "I had a restless night.",
    "exUz": "Tunni bezovta oʻtkazdim."
   },
   {
    "en": "vulnerable",
    "uz": "zaif, himoyasiz",
    "ex": "Tired people are more vulnerable to illness.",
    "exUz": "Charchagan odamlar kasalliklarga zaifroq boʻladi."
   },
   {
    "en": "knock-on effect",
    "uz": "zanjir taʼsiri",
    "ex": "Bad sleep has a knock-on effect on your mood.",
    "exUz": "Yomon uyqu kayfiyatingizga zanjir taʼsir qiladi."
   },
   {
    "en": "catch forty winks",
    "uz": "mizgʻib olmoq",
    "ex": "I caught forty winks on the bus.",
    "exUz": "Avtobusda biroz mizgʻib oldim."
   },
   {
    "en": "get some shut-eye",
    "uz": "biroz uxlab olmoq",
    "ex": "You should get some shut-eye.",
    "exUz": "Biroz uxlab olishing kerak."
   },
   {
    "en": "fight-or-flight response",
    "uz": "kurash yoki qochish reaksiyasi",
    "ex": "Stress triggers the fight-or-flight response.",
    "exUz": "Stress kurash yoki qochish reaksiyasini uygʻotadi."
   }
  ],
  "listen": {
   "title": "Why you need a good night's sleep",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2024/ep-241031",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/241031_6_min_eng_why_you_need_a_good_night%27s_sleep_download.mp3",
   "questions": [
    {
     "q": "How much of the average person's life is spent asleep?",
     "qUz": "Oʻrtacha odam hayotining qancha qismini uyquda oʻtkazadi?",
     "options": [
      "about a third",
      "about a half",
      "about a quarter"
     ]
    },
    {
     "q": "What does “sleep on it” mean?",
     "qUz": "“Sleep on it” nimani anglatadi?",
     "options": [
      "wait before you make a decision",
      "sleep on the floor",
      "sleep all day"
     ]
    },
    {
     "q": "What does “sleep deprivation” mean?",
     "qUz": "“Sleep deprivation” nimani anglatadi?",
     "options": [
      "not getting enough sleep",
      "sleeping too much",
      "dreaming a lot"
     ]
    }
   ],
   "words": [
    {
     "en": "catch forty winks / take a nap",
     "uz": "mizgʻib olmoq"
    },
    {
     "en": "take in",
     "uz": "tushunmoq"
    },
    {
     "en": "sleep on it",
     "uz": "ertalabgacha oʻylab koʻrmoq"
    },
    {
     "en": "deprivation",
     "uz": "yetishmovchilik"
    },
    {
     "en": "fight-or-flight response",
     "uz": "kurash yoki qochish reaksiyasi"
    },
    {
     "en": "knock-on effect",
     "uz": "zanjir taʼsiri"
    }
   ]
  },
  "writing": {
   "type": "article",
   "prompt": "Your school magazine is writing about student health. Write an article called “Sleep: the secret to better grades”. Explain why teenagers don't sleep enough and give advice.",
   "promptUz": "Maktab jurnalingiz oʻquvchilar salomatligi haqida yozmoqda. “Uyqu – yaxshi baholarning siri” nomli maqola yozing. Nega oʻsmirlar yetarlicha uxlamasligini tushuntiring va maslahatlar bering."
  }
 },
 {
  "n": 12,
  "title": "Social Media Then and Now",
  "open": true,
  "words": [
   {
    "en": "keep in touch",
    "uz": "aloqada boʻlmoq",
    "ex": "Social media helps me keep in touch with cousins abroad.",
    "exUz": "Ijtimoiy tarmoqlar chet eldagi amakivachchalarim bilan aloqada boʻlishimga yordam beradi."
   },
   {
    "en": "connect",
    "uz": "bogʻlamoq",
    "ex": "The app connects people with the same hobbies.",
    "exUz": "Ilova bir xil qiziqishli odamlarni bogʻlaydi."
   },
   {
    "en": "comment",
    "uz": "izoh qoldirmoq",
    "ex": "Thousands of people commented on the post.",
    "exUz": "Postga minglab odamlar izoh qoldirdi."
   },
   {
    "en": "unfollow",
    "uz": "obunani bekor qilmoq",
    "ex": "I unfollowed accounts that made me feel bad.",
    "exUz": "Kayfiyatimni tushiradigan sahifalarga obunani bekor qildim."
   },
   {
    "en": "block",
    "uz": "bloklamoq",
    "ex": "Block anyone who is rude to you.",
    "exUz": "Sizga qoʻpollik qilgan har kimni bloklang."
   },
   {
    "en": "gravitate towards",
    "uz": "…ga intilmoq",
    "ex": "Young people gravitate towards new apps.",
    "exUz": "Yoshlar yangi ilovalarga intiladi."
   },
   {
    "en": "take off",
    "uz": "ommalashib ketmoq",
    "ex": "The app really took off in 2020.",
    "exUz": "Ilova 2020-yilda rosa ommalashib ketdi."
   },
   {
    "en": "fade away",
    "uz": "asta yoʻqolib ketmoq",
    "ex": "Some platforms faded away.",
    "exUz": "Baʼzi platformalar asta-sekin yoʻqolib ketdi."
   },
   {
    "en": "upload",
    "uz": "yuklamoq",
    "ex": "She uploads a video every day.",
    "exUz": "U har kuni video yuklaydi."
   },
   {
    "en": "share",
    "uz": "ulashmoq",
    "ex": "Think before you share personal photos.",
    "exUz": "Shaxsiy rasmlarni ulashishdan oldin oʻylang."
   },
   {
    "en": "platform",
    "uz": "platforma",
    "ex": "Which platform do you use most?",
    "exUz": "Qaysi platformadan eng koʻp foydalanasiz?"
   },
   {
    "en": "algorithm",
    "uz": "algoritm",
    "ex": "The algorithm decides what you see.",
    "exUz": "Nimani koʻrishingizni algoritm hal qiladi."
   },
   {
    "en": "content",
    "uz": "kontent",
    "ex": "He creates gaming content.",
    "exUz": "U oʻyinlar haqida kontent yaratadi."
   },
   {
    "en": "behemoth",
    "uz": "ulkan kompaniya",
    "ex": "The tech behemoths control our data.",
    "exUz": "Ulkan texnologiya kompaniyalari maʼlumotlarimizni nazorat qiladi."
   },
   {
    "en": "novelty",
    "uz": "yangilik, gʻaroyib narsa",
    "ex": "The novelty soon wears off.",
    "exUz": "Yangilik zavqi tez oʻtib ketadi."
   },
   {
    "en": "privacy",
    "uz": "shaxsiy daxlsizlik",
    "ex": "Check your privacy settings.",
    "exUz": "Maxfiylik sozlamalaringizni tekshiring."
   },
   {
    "en": "influencer",
    "uz": "influenser",
    "ex": "Influencers are paid to advertise.",
    "exUz": "Influenserlarga reklama uchun pul toʻlanadi."
   },
   {
    "en": "feed",
    "uz": "lenta",
    "ex": "My feed is full of football videos.",
    "exUz": "Lentam futbol videolariga toʻla."
   },
   {
    "en": "engagement",
    "uz": "faollik (layk, izoh)",
    "ex": "Funny videos get more engagement.",
    "exUz": "Kulgili videolar koʻproq layk va izoh oladi."
   },
   {
    "en": "addictive",
    "uz": "qaram qiladigan",
    "ex": "Short videos are very addictive.",
    "exUz": "Qisqa videolar juda qaram qiladi."
   },
   {
    "en": "anonymous",
    "uz": "anonim, nomaʼlum",
    "ex": "Anonymous accounts can be cruel.",
    "exUz": "Anonim akkauntlar shafqatsiz boʻlishi mumkin."
   },
   {
    "en": "outdated",
    "uz": "eskirgan",
    "ex": "That app feels outdated now.",
    "exUz": "Bu ilova hozir eskirgandek tuyuladi."
   },
   {
    "en": "fake",
    "uz": "soxta",
    "ex": "Many accounts are fake.",
    "exUz": "Koʻp akkauntlar soxta."
   },
   {
    "en": "shatter an illusion",
    "uz": "xayolni puchga chiqarmoq",
    "ex": "The news shattered the illusion that the app was safe.",
    "exUz": "Bu yangilik ilova xavfsiz, degan xayolni puchga chiqardi."
   },
   {
    "en": "cultural happening",
    "uz": "madaniy hodisa",
    "ex": "The video became a cultural happening.",
    "exUz": "Video madaniy hodisaga aylandi."
   }
  ],
  "listen": {
   "title": "Is social media dead?",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2026/ep-260108",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/260108_6_minute_english_is_social_media_dead_download.mp3",
   "questions": [
    {
     "q": "The first electronic message was sent in 1844. What was this new form of communication called?",
     "qUz": "Birinchi elektron xabar 1844-yilda yuborilgan. Bu yangi aloqa turi qanday atalgan?",
     "options": [
      "Morse code",
      "semaphore",
      "dial-up"
     ]
    },
    {
     "q": "What does “behemoth” mean?",
     "qUz": "“Behemoth” nimani anglatadi?",
     "options": [
      "an extremely large and powerful company",
      "a small new app",
      "an old phone"
     ]
    },
    {
     "q": "What does “novelty” mean?",
     "qUz": "“Novelty” nimani anglatadi?",
     "options": [
      "something new, unusual and exciting",
      "a long book",
      "a mistake"
     ]
    }
   ],
   "words": [
    {
     "en": "shatter an illusion",
     "uz": "xayolni puchga chiqarmoq"
    },
    {
     "en": "cultural happening",
     "uz": "madaniy hodisa"
    },
    {
     "en": "behemoth",
     "uz": "ulkan kompaniya"
    },
    {
     "en": "novelty",
     "uz": "yangilik, gʻaroyib narsa"
    },
    {
     "en": "gravitate towards",
     "uz": "…ga intilmoq"
    }
   ]
  },
  "writing": {
   "type": "review",
   "prompt": "Write a review of an app or website you use every day for an English website. Describe what it does, what you like, what you don't like, and whether you would recommend it.",
   "promptUz": "Ingliz tilidagi sayt uchun har kuni foydalanadigan ilovangiz yoki saytingiz haqida sharh yozing. U nima qilishini, sizga nimasi yoqishini va nimasi yoqmasligini yozing hamda uni boshqalarga tavsiya qilasizmi, ayting."
  }
 },
 {
  "n": 13,
  "title": "Island Life",
  "open": true,
  "words": [
   {
    "en": "recover",
    "uz": "tiklanmoq",
    "ex": "The island took years to recover.",
    "exUz": "Orol tiklanishi uchun yillar kerak boʻldi."
   },
   {
    "en": "rebuild",
    "uz": "qayta qurmoq",
    "ex": "They rebuilt their homes after the storm.",
    "exUz": "Boʻrondan keyin ular uylarini qayta qurishdi."
   },
   {
    "en": "evacuate",
    "uz": "evakuatsiya qilmoq",
    "ex": "Thousands of people were evacuated.",
    "exUz": "Minglab odamlar evakuatsiya qilindi."
   },
   {
    "en": "flood",
    "uz": "suv bosmoq",
    "ex": "The river flooded the village.",
    "exUz": "Daryo qishloqni suv bosdi."
   },
   {
    "en": "threaten",
    "uz": "tahdid qilmoq",
    "ex": "Rising seas threaten small islands.",
    "exUz": "Dengiz sathining koʻtarilishi kichik orollarga tahdid soladi."
   },
   {
    "en": "depend on",
    "uz": "…ga bogʻliq boʻlmoq",
    "ex": "The island depends on tourism.",
    "exUz": "Orol turizmga bogʻliq."
   },
   {
    "en": "export",
    "uz": "eksport qilmoq",
    "ex": "They export fish and fruit.",
    "exUz": "Ular baliq va meva eksport qiladi."
   },
   {
    "en": "preserve",
    "uz": "saqlab qolmoq",
    "ex": "They want to preserve their culture.",
    "exUz": "Ular oʻz madaniyatini saqlab qolishni xohlaydi."
   },
   {
    "en": "struggle",
    "uz": "qiynalmoq, kurashmoq",
    "ex": "Many families struggle to find work.",
    "exUz": "Koʻp oilalar ish topishda qiynaladi."
   },
   {
    "en": "get back on your feet",
    "uz": "oyoqqa turib olmoq",
    "ex": "It took them a year to get back on their feet.",
    "exUz": "Ularga oyoqqa turib olish uchun bir yil kerak boʻldi."
   },
   {
    "en": "tsunami",
    "uz": "sunami",
    "ex": "A tsunami hit the coast.",
    "exUz": "Qirgʻoqqa sunami urildi."
   },
   {
    "en": "earthquake",
    "uz": "zilzila",
    "ex": "Tashkent had a big earthquake in 1966.",
    "exUz": "1966-yilda Toshkentda kuchli zilzila boʻlgan."
   },
   {
    "en": "handicrafts",
    "uz": "hunarmandchilik buyumlari",
    "ex": "Tourists buy local handicrafts.",
    "exUz": "Sayyohlar mahalliy hunarmandchilik buyumlarini sotib oladi."
   },
   {
    "en": "food security",
    "uz": "oziq-ovqat xavfsizligi",
    "ex": "Food security is a problem on remote islands.",
    "exUz": "Olis orollarda oziq-ovqat xavfsizligi muammo hisoblanadi."
   },
   {
    "en": "sea level",
    "uz": "dengiz sathi",
    "ex": "Sea levels are rising.",
    "exUz": "Dengiz sathi koʻtarilmoqda."
   },
   {
    "en": "community",
    "uz": "jamoa, mahalla",
    "ex": "The whole community helped.",
    "exUz": "Butun mahalla yordam berdi."
   },
   {
    "en": "tourism",
    "uz": "turizm",
    "ex": "Tourism brings money to the island.",
    "exUz": "Turizm orolga pul olib keladi."
   },
   {
    "en": "coastline",
    "uz": "qirgʻoq chizigʻi",
    "ex": "The coastline is beautiful.",
    "exUz": "Qirgʻoq chizigʻi juda goʻzal."
   },
   {
    "en": "isolated",
    "uz": "ajralib qolgan",
    "ex": "The village is very isolated.",
    "exUz": "Qishloq dunyodan ancha ajralib qolgan."
   },
   {
    "en": "vulnerable",
    "uz": "zaif, himoyasiz",
    "ex": "Small islands are vulnerable to storms.",
    "exUz": "Kichik orollar boʻronlar oldida himoyasiz."
   },
   {
    "en": "heartbreaking",
    "uz": "yurakni ezadigan",
    "ex": "The photos were heartbreaking.",
    "exUz": "Rasmlar yurakni ezardi."
   },
   {
    "en": "remote",
    "uz": "olis",
    "ex": "They live on a remote island.",
    "exUz": "Ular olis orolda yashaydi."
   },
   {
    "en": "tropical",
    "uz": "tropik",
    "ex": "It has a tropical climate.",
    "exUz": "U yerning iqlimi tropik."
   },
   {
    "en": "despite",
    "uz": "…ga qaramay",
    "ex": "Despite the danger, they stayed.",
    "exUz": "Xavfga qaramay, ular qolishdi."
   },
   {
    "en": "although",
    "uz": "garchi",
    "ex": "Although life is hard, they are happy.",
    "exUz": "Garchi hayot ogʻir boʻlsa ham, ular baxtli."
   }
  ],
  "listen": {
   "title": "Island life: Is it paradise?",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2022/ep-220616",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/220623_6min_pacific_island_download.mp3",
   "questions": [
    {
     "q": "What percentage of the world's population lives on an island?",
     "qUz": "Dunyo aholisining necha foizi orollarda yashaydi?",
     "options": [
      "11 percent",
      "15 percent",
      "20 percent"
     ]
    },
    {
     "q": "How many people is that?",
     "qUz": "Bu qancha odam degani?",
     "options": [
      "over 730 million",
      "about 73 million",
      "about 7 billion"
     ]
    },
    {
     "q": "Which islands are mentioned as looking like paradise?",
     "qUz": "Qaysi orollar jannatga oʻxshaydi deb aytiladi?",
     "options": [
      "Fiji, Tonga and Tahiti",
      "Malta and Cyprus",
      "Iceland and Ireland"
     ]
    }
   ],
   "words": [
    {
     "en": "tsunami",
     "uz": "sunami"
    },
    {
     "en": "handicrafts",
     "uz": "hunarmandchilik buyumlari"
    },
    {
     "en": "vulnerable",
     "uz": "zaif, himoyasiz"
    },
    {
     "en": "food security",
     "uz": "oziq-ovqat xavfsizligi"
    },
    {
     "en": "heartbreaking",
     "uz": "yurakni ezadigan"
    },
    {
     "en": "get back on your feet",
     "uz": "oyoqqa turib olmoq"
    }
   ]
  },
  "writing": {
   "type": "article",
   "prompt": "An international travel website wants articles called “The most beautiful place in my country”. Write about a place in nature in Uzbekistan: describe it, say what visitors can do there, and mention one problem visitors should know about.",
   "promptUz": "Xalqaro sayohat sayti “Mamlakatimdagi eng goʻzal joy” nomli maqolalar soʻrayapti. Oʻzbekistondagi bir tabiat goʻshasi haqida yozing: uni tasvirlang, mehmonlar u yerda nima qila olishini ayting va mehmonlar bilishi kerak boʻlgan bitta muammoni eslatib oʻting."
  }
 },
 {
  "n": 14,
  "title": "Learning Languages",
  "open": true,
  "words": [
   {
    "en": "acquire",
    "uz": "oʻzlashtirmoq",
    "ex": "Children acquire languages quickly.",
    "exUz": "Bolalar tillarni tez oʻzlashtiradi."
   },
   {
    "en": "master",
    "uz": "mukammal egallamoq",
    "ex": "It takes years to master a language.",
    "exUz": "Tilni mukammal egallash uchun yillar kerak."
   },
   {
    "en": "memorise",
    "uz": "yod olmoq",
    "ex": "I memorise ten words a day.",
    "exUz": "Kuniga oʻnta soʻz yod olaman."
   },
   {
    "en": "revise",
    "uz": "takrorlamoq",
    "ex": "I revise grammar before tests.",
    "exUz": "Testlardan oldin grammatikani takrorlayman."
   },
   {
    "en": "pick up",
    "uz": "oʻrganib olmoq (oʻz-oʻzidan)",
    "ex": "I picked up some Turkish from TV series.",
    "exUz": "Seriallardan biroz turkcha oʻrganib oldim."
   },
   {
    "en": "brush up on",
    "uz": "bilimni yangilamoq",
    "ex": "I need to brush up on my Russian.",
    "exUz": "Rus tilimni yangilab olishim kerak."
   },
   {
    "en": "get by",
    "uz": "eplab ketmoq",
    "ex": "I can get by in English when I travel.",
    "exUz": "Sayohat qilganimda ingliz tilida eplab ketaman."
   },
   {
    "en": "mispronounce",
    "uz": "notoʻgʻri talaffuz qilmoq",
    "ex": "People often mispronounce my name.",
    "exUz": "Odamlar koʻpincha ismimni notoʻgʻri talaffuz qiladi."
   },
   {
    "en": "translate",
    "uz": "tarjima qilmoq",
    "ex": "Try not to translate every word.",
    "exUz": "Har bir soʻzni tarjima qilmaslikka harakat qiling."
   },
   {
    "en": "immerse yourself",
    "uz": "(tilga) shoʻngʻimoq",
    "ex": "Immerse yourself in English films.",
    "exUz": "Ingliz tilidagi filmlarga shoʻngʻing."
   },
   {
    "en": "fluency",
    "uz": "ravonlik",
    "ex": "Reading improves fluency.",
    "exUz": "Kitob oʻqish nutq ravonligini oshiradi."
   },
   {
    "en": "immersion",
    "uz": "til muhiti",
    "ex": "Immersion is the fastest way to learn.",
    "exUz": "Til muhitiga tushish – oʻrganishning eng tez yoʻli."
   },
   {
    "en": "native speaker",
    "uz": "ona tili sohibi",
    "ex": "I practise with a native speaker online.",
    "exUz": "Internetda ona tili ingliz tili boʻlgan odam bilan mashq qilaman."
   },
   {
    "en": "accent",
    "uz": "talaffuz uslubi",
    "ex": "She has a British accent.",
    "exUz": "Uning talaffuzi britancha."
   },
   {
    "en": "key finding",
    "uz": "asosiy natija",
    "ex": "The key finding surprised everyone.",
    "exUz": "Asosiy natija hammani hayratda qoldirdi."
   },
   {
    "en": "proficiency",
    "uz": "bilim darajasi",
    "ex": "You need B2 proficiency for this course.",
    "exUz": "Bu kurs uchun B2 darajadagi bilim kerak."
   },
   {
    "en": "implicit",
    "uz": "bilvosita",
    "ex": "Children learn grammar in an implicit way.",
    "exUz": "Bolalar grammatikani bilvosita oʻrganadi."
   },
   {
    "en": "explicit",
    "uz": "aniq, ochiq",
    "ex": "Adults need explicit grammar rules.",
    "exUz": "Kattalarga aniq grammatika qoidalari kerak."
   },
   {
    "en": "promising",
    "uz": "umidli",
    "ex": "The results are promising.",
    "exUz": "Natijalar umidli."
   },
   {
    "en": "bilingual",
    "uz": "ikki tilli",
    "ex": "Many people in Uzbekistan are bilingual.",
    "exUz": "Oʻzbekistonda koʻp odamlar ikki tilli."
   },
   {
    "en": "fluent",
    "uz": "ravon",
    "ex": "He's fluent in three languages.",
    "exUz": "U uchta tilda ravon gapiradi."
   },
   {
    "en": "one particular",
    "uz": "aynan bitta",
    "ex": "The study looked at one particular app.",
    "exUz": "Tadqiqot aynan bitta ilovani oʻrgandi."
   },
   {
    "en": "make progress",
    "uz": "oʻsishga erishmoq",
    "ex": "I've made a lot of progress this year.",
    "exUz": "Bu yil ancha oʻsishga erishdim."
   },
   {
    "en": "get the hang of",
    "uz": "koʻnikib olmoq",
    "ex": "I'm getting the hang of English tenses.",
    "exUz": "Ingliz tili zamonlariga koʻnikib boryapman."
   },
   {
    "en": "be fluent in",
    "uz": "…ni ravon bilmoq",
    "ex": "My aunt is fluent in German.",
    "exUz": "Xolam nemis tilini ravon biladi."
   }
  ],
  "listen": {
   "title": "Can apps teach you a language?",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2026/ep-260910",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/260910_6_minute_english_can_apps_teach_you_a_language_download.mp3",
   "questions": [
    {
     "q": "Which of these is NOT a language you can learn on Duolingo?",
     "qUz": "Quyidagilardan qaysi biri Duolingoda oʻrganib boʻlmaydigan til?",
     "options": [
      "Elvish",
      "Latin",
      "Klingon"
     ]
    },
    {
     "q": "In the study, the app learners improved more in…",
     "qUz": "Tadqiqotda ilova orqali oʻrganganlar qaysi sohada koʻproq oʻsishdi?",
     "options": [
      "written grammar tests",
      "listening tests",
      "speaking tests"
     ]
    },
    {
     "q": "Klingon is a language from which TV series?",
     "qUz": "Klingon tili qaysi teleserialdan olingan?",
     "options": [
      "Star Trek",
      "Star Wars",
      "Doctor Who"
     ]
    }
   ],
   "words": [
    {
     "en": "implicit",
     "uz": "bilvosita"
    },
    {
     "en": "explicit",
     "uz": "aniq, ochiq"
    },
    {
     "en": "immersion",
     "uz": "til muhitiga shoʻngʻish"
    },
    {
     "en": "key finding",
     "uz": "asosiy natija"
    },
    {
     "en": "promising",
     "uz": "umidli"
    },
    {
     "en": "one particular",
     "uz": "aynan bitta"
    }
   ]
  },
  "writing": {
   "type": "formal",
   "prompt": "You want to join an English summer course in the UK. Write an email to the language school. Introduce yourself, ask about the course (dates, level, price), and ask where students live during the course.",
   "promptUz": "Siz Buyuk Britaniyadagi yozgi ingliz tili kursiga yozilmoqchisiz. Til maktabiga email yozing. Oʻzingizni tanishtiring, kurs haqida soʻrang (sanalar, daraja, narx) va kurs davomida oʻquvchilar qayerda yashashini soʻrang."
  }
 },
 {
  "n": 15,
  "title": "Friends",
  "open": true,
  "words": [
   {
    "en": "get on with",
    "uz": "til topishmoq",
    "ex": "I get on with my new classmates.",
    "exUz": "Yangi sinfdoshlarim bilan til topishib ketyapman."
   },
   {
    "en": "fall out",
    "uz": "urishib qolmoq",
    "ex": "We fell out over a football game.",
    "exUz": "Futbol oʻyini tufayli urishib qoldik."
   },
   {
    "en": "make up",
    "uz": "yarashmoq",
    "ex": "We made up the next day.",
    "exUz": "Ertasi kuni yarashib oldik."
   },
   {
    "en": "drift apart",
    "uz": "uzoqlashib ketmoq",
    "ex": "We drifted apart after he moved.",
    "exUz": "U koʻchib ketgach, bir-birimizdan uzoqlashib ketdik."
   },
   {
    "en": "get through",
    "uz": "(qiyinchilikdan) oʻtmoq",
    "ex": "My friends helped me get through a hard year.",
    "exUz": "Doʻstlarim ogʻir yildan oʻtishimga yordam berishdi."
   },
   {
    "en": "count on",
    "uz": "tayanmoq",
    "ex": "You can always count on me.",
    "exUz": "Har doim menga tayanishing mumkin."
   },
   {
    "en": "look up to",
    "uz": "hurmat qilmoq, havas qilmoq",
    "ex": "I look up to my older cousin.",
    "exUz": "Katta amakivachchamga havas qilaman."
   },
   {
    "en": "stand by",
    "uz": "yonida turmoq",
    "ex": "A true friend stands by you.",
    "exUz": "Haqiqiy doʻst doim yoningda turadi."
   },
   {
    "en": "hang out",
    "uz": "vaqt oʻtkazmoq",
    "ex": "We hang out at the park after school.",
    "exUz": "Darsdan keyin bogʻda vaqt oʻtkazamiz."
   },
   {
    "en": "open up",
    "uz": "dilini ochmoq",
    "ex": "It's hard for some boys to open up.",
    "exUz": "Baʼzi bolalarga dilini ochish qiyin."
   },
   {
    "en": "friendship",
    "uz": "doʻstlik",
    "ex": "Our friendship started in first grade.",
    "exUz": "Doʻstligimiz birinchi sinfda boshlangan."
   },
   {
    "en": "acquaintance",
    "uz": "tanish",
    "ex": "He's an acquaintance, not a close friend.",
    "exUz": "U yaqin doʻst emas, shunchaki tanish."
   },
   {
    "en": "companionship",
    "uz": "hamrohlik",
    "ex": "Old people need companionship.",
    "exUz": "Keksalarga hamrohlik kerak."
   },
   {
    "en": "support network",
    "uz": "qoʻllab-quvvatlovchi davra",
    "ex": "Friends and family are my support network.",
    "exUz": "Doʻstlarim va oilam – meni qoʻllab-quvvatlovchi davra."
   },
   {
    "en": "wellbeing",
    "uz": "farovonlik",
    "ex": "Friends are good for your wellbeing.",
    "exUz": "Doʻstlar farovonligingiz uchun foydali."
   },
   {
    "en": "outgoing",
    "uz": "kirishimli",
    "ex": "My sister is very outgoing.",
    "exUz": "Opam juda kirishimli."
   },
   {
    "en": "loyal",
    "uz": "sodiq",
    "ex": "Dogs are loyal animals.",
    "exUz": "Itlar sodiq hayvonlar."
   },
   {
    "en": "supportive",
    "uz": "qoʻllab-quvvatlovchi",
    "ex": "My parents are very supportive.",
    "exUz": "Ota-onam meni doim qoʻllab-quvvatlaydi."
   },
   {
    "en": "dependable",
    "uz": "ishonsa boʻladigan",
    "ex": "He's a dependable friend.",
    "exUz": "U ishonsa boʻladigan doʻst."
   },
   {
    "en": "double-edged sword",
    "uz": "ikki tomonlama qilich",
    "ex": "Social media is a double-edged sword.",
    "exUz": "Ijtimoiy tarmoqlar – ikki tomonlama qilich."
   },
   {
    "en": "Billy No-Mates",
    "uz": "doʻsti yoʻq odam",
    "ex": "Don't be a Billy No-Mates – join a club!",
    "exUz": "Doʻstsiz qolma – biror toʻgarakka yozil!"
   },
   {
    "en": "times are tough",
    "uz": "zamonlar ogʻir",
    "ex": "When times are tough, friends help.",
    "exUz": "Zamonlar ogʻir boʻlganda doʻstlar yordam beradi."
   },
   {
    "en": "third space",
    "uz": "uchinchi joy (uy va ishdan tashqari)",
    "ex": "A sports club is a great third space.",
    "exUz": "Sport klubi – ajoyib uchinchi joy."
   },
   {
    "en": "have a lot in common",
    "uz": "umumiy jihatlari koʻp boʻlmoq",
    "ex": "We have a lot in common.",
    "exUz": "Bizning umumiy jihatlarimiz koʻp."
   },
   {
    "en": "on the same wavelength",
    "uz": "fikrlari mos",
    "ex": "We're always on the same wavelength.",
    "exUz": "Fikrlarimiz doim bir-biriga mos keladi."
   }
  ],
  "listen": {
   "title": "Making male friends",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2023/ep-230914",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/230914_6_minute_english_making_male_friends_download.mp3",
   "questions": [
    {
     "q": "How many close friends do we need for our mental wellbeing, according to Oxford research?",
     "qUz": "Oksford tadqiqotiga koʻra, ruhiy salomatligimiz uchun nechta yaqin doʻst kerak?",
     "options": [
      "five",
      "ten",
      "twenty"
     ]
    },
    {
     "q": "What is the title of Max's book?",
     "qUz": "Maksning kitobi qanday nomlanadi?",
     "options": [
      "Billy No-Mates",
      "Best Friends Forever",
      "The Lonely Man"
     ]
    },
    {
     "q": "Where does Max think men should meet people?",
     "qUz": "Maksning fikricha, erkaklar odamlar bilan qayerda tanishishi kerak?",
     "options": [
      "in ‘third spaces’ like sports clubs",
      "only online",
      "only at work"
     ]
    }
   ],
   "words": [
    {
     "en": "times are tough",
     "uz": "zamonlar ogʻir"
    },
    {
     "en": "get through",
     "uz": "(qiyinchilikdan) oʻtmoq"
    },
    {
     "en": "drift away",
     "uz": "asta uzoqlashmoq"
    },
    {
     "en": "Billy No-Mates",
     "uz": "doʻsti yoʻq odam"
    },
    {
     "en": "double-edged sword",
     "uz": "ikki tomonlama qilich"
    },
    {
     "en": "outgoing",
     "uz": "kirishimli"
    }
   ]
  },
  "writing": {
   "type": "story",
   "prompt": "Write a story for an English magazine called “The day my friend helped me”. Describe what went wrong, how your friend helped, and what you learned.",
   "promptUz": "Ingliz tilidagi jurnal uchun “Doʻstim menga yordam bergan kun” nomli hikoya yozing. Nima notoʻgʻri ketganini, doʻstingiz qanday yordam berganini va nimani oʻrganganingizni tasvirlang."
  }
 },
 {
  "n": 16,
  "title": "Life on Other Planets",
  "open": true,
  "words": [
   {
    "en": "discover",
    "uz": "kashf qilmoq",
    "ex": "They discovered a new planet.",
    "exUz": "Ular yangi sayyora kashf qilishdi."
   },
   {
    "en": "observe",
    "uz": "kuzatmoq",
    "ex": "Astronomers observe the sky every night.",
    "exUz": "Astronomlar har kecha osmonni kuzatadi."
   },
   {
    "en": "search for",
    "uz": "qidirmoq",
    "ex": "Scientists are searching for signs of life.",
    "exUz": "Olimlar hayot belgilarini qidirmoqda."
   },
   {
    "en": "rule out",
    "uz": "istisno qilmoq",
    "ex": "We can't rule out life on other planets.",
    "exUz": "Boshqa sayyoralarda hayot borligini istisno qila olmaymiz."
   },
   {
    "en": "confirm",
    "uz": "tasdiqlamoq",
    "ex": "The data confirmed the discovery.",
    "exUz": "Maʼlumotlar kashfiyotni tasdiqladi."
   },
   {
    "en": "estimate",
    "uz": "taxmin qilmoq",
    "ex": "Scientists estimate there are billions of planets.",
    "exUz": "Olimlarning taxminicha, milliardlab sayyoralar bor."
   },
   {
    "en": "expand",
    "uz": "kengaymoq",
    "ex": "The universe is expanding.",
    "exUz": "Olam kengaymoqda."
   },
   {
    "en": "transmit",
    "uz": "uzatmoq",
    "ex": "The rover transmits photos to Earth.",
    "exUz": "Rover Yerga rasmlar uzatadi."
   },
   {
    "en": "host",
    "uz": "(hayotni) koʻtara olmoq",
    "ex": "Could this planet host life?",
    "exUz": "Bu sayyorada hayot boʻlishi mumkinmi?"
   },
   {
    "en": "dominate",
    "uz": "ustunlik qilmoq",
    "ex": "Nitrogen dominates Earth's atmosphere.",
    "exUz": "Yer atmosferasida azot ustunlik qiladi."
   },
   {
    "en": "universe",
    "uz": "olam",
    "ex": "The universe is 13.8 billion years old.",
    "exUz": "Olam 13,8 milliard yoshda."
   },
   {
    "en": "galaxy",
    "uz": "galaktika",
    "ex": "Our galaxy is the Milky Way.",
    "exUz": "Bizning galaktikamiz – Somon yoʻli."
   },
   {
    "en": "telescope",
    "uz": "teleskop",
    "ex": "The new telescope is in space.",
    "exUz": "Yangi teleskop kosmosda joylashgan."
   },
   {
    "en": "exoplanet",
    "uz": "ekzosayyora",
    "ex": "Thousands of exoplanets have been found.",
    "exUz": "Minglab ekzosayyoralar topilgan."
   },
   {
    "en": "zone",
    "uz": "hudud",
    "ex": "It's in the habitable zone.",
    "exUz": "U yashashga yaroqli hududda joylashgan."
   },
   {
    "en": "potential",
    "uz": "ehtimoliy",
    "ex": "It's a potential home for life.",
    "exUz": "Bu hayot uchun ehtimoliy makon."
   },
   {
    "en": "light-year",
    "uz": "yorugʻlik yili",
    "ex": "The planet is 40 light-years away.",
    "exUz": "Sayyora 40 yorugʻlik yili uzoqlikda."
   },
   {
    "en": "discovery",
    "uz": "kashfiyot",
    "ex": "It was an amazing discovery.",
    "exUz": "Bu ajoyib kashfiyot edi."
   },
   {
    "en": "breakthrough",
    "uz": "katta kashfiyot, yutuq",
    "ex": "It could be a scientific breakthrough.",
    "exUz": "Bu ilmiy yutuq boʻlishi mumkin."
   },
   {
    "en": "massive",
    "uz": "ulkan",
    "ex": "Jupiter is a massive planet.",
    "exUz": "Yupiter – ulkan sayyora."
   },
   {
    "en": "distant",
    "uz": "uzoq",
    "ex": "They studied a distant star.",
    "exUz": "Ular uzoq yulduzni oʻrganishdi."
   },
   {
    "en": "capable of",
    "uz": "…ga qodir",
    "ex": "Is the planet capable of supporting life?",
    "exUz": "Sayyora hayotni saqlab turishga qodirmi?"
   },
   {
    "en": "fingers crossed",
    "uz": "omad tilaymiz",
    "ex": "Fingers crossed they find water!",
    "exUz": "Suv topishlarini tilab qolamiz!"
   },
   {
    "en": "in theory",
    "uz": "nazariy jihatdan",
    "ex": "In theory, we could travel there.",
    "exUz": "Nazariy jihatdan u yerga sayohat qilishimiz mumkin."
   },
   {
    "en": "has been discovered",
    "uz": "kashf qilingan",
    "ex": "Water has been discovered on Mars.",
    "exUz": "Marsda suv kashf qilingan."
   }
  ],
  "listen": {
   "title": "Searching for life on another planet",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2026/ep-260507",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/260507_searching_for_life_on_another_planet_download.mp3",
   "questions": [
    {
     "q": "How long would it take to drive to the Sun at 100 km an hour?",
     "qUz": "Soatiga 100 km tezlikda Quyoshgacha mashinada borish qancha vaqt oladi?",
     "options": [
      "about 170 years",
      "about 70 years",
      "about 1,700 years"
     ]
    },
    {
     "q": "What is the name of the planet the scientists are studying?",
     "qUz": "Olimlar oʻrganayotgan sayyora qanday nomlanadi?",
     "options": [
      "TRAPPIST-1e",
      "Kepler-22",
      "Proxima-5"
     ]
    },
    {
     "q": "What does “rule out” mean?",
     "qUz": "“Rule out” nimani anglatadi?",
     "options": [
      "decide that something is not possible",
      "draw a line",
      "agree with someone"
     ]
    }
   ],
   "words": [
    {
     "en": "habitable",
     "uz": "yashashga yaroqli"
    },
    {
     "en": "zone",
     "uz": "hudud"
    },
    {
     "en": "potential",
     "uz": "ehtimoliy"
    },
    {
     "en": "rule out",
     "uz": "istisno qilmoq"
    },
    {
     "en": "dominated",
     "uz": "ustunlik qilgan"
    },
    {
     "en": "fingers crossed",
     "uz": "omad tilaymiz"
    }
   ]
  },
  "writing": {
   "type": "essay",
   "prompt": "“Robots should explore space instead of people.” Write an essay for your teacher: do you agree or disagree? Give reasons and examples.",
   "promptUz": "“Kosmosni odamlar emas, robotlar oʻrganishi kerak.” Oʻqituvchingiz uchun insho yozing: bunga qoʻshilasizmi yoki yoʻqmi? Sabablar va misollar keltiring."
  }
 },
 {
  "n": 17,
  "title": "The Footballer's Brain",
  "open": true,
  "words": [
   {
    "en": "anticipate",
    "uz": "oldindan sezmoq",
    "ex": "Good goalkeepers anticipate the shot.",
    "exUz": "Yaxshi darvozabonlar zarbani oldindan sezadi."
   },
   {
    "en": "react",
    "uz": "munosabat bildirmoq",
    "ex": "He reacted too slowly.",
    "exUz": "U juda sekin munosabat bildirdi."
   },
   {
    "en": "concentrate",
    "uz": "diqqatni jamlamoq",
    "ex": "Concentrate on the ball.",
    "exUz": "Diqqatingizni toʻpga jamlang."
   },
   {
    "en": "perform",
    "uz": "natija koʻrsatmoq",
    "ex": "She performs best under pressure.",
    "exUz": "U bosim ostida eng yaxshi natija koʻrsatadi."
   },
   {
    "en": "score",
    "uz": "gol urmoq",
    "ex": "He scored in the last minute.",
    "exUz": "U soʻnggi daqiqada gol urdi."
   },
   {
    "en": "defend",
    "uz": "himoya qilmoq",
    "ex": "We defended well in the second half.",
    "exUz": "Ikkinchi boʻlimda yaxshi himoyalandik."
   },
   {
    "en": "intercept",
    "uz": "(toʻpni) olib qolmoq",
    "ex": "He intercepted the pass.",
    "exUz": "U uzatmani olib qoldi."
   },
   {
    "en": "cope with",
    "uz": "eplamoq",
    "ex": "How do players cope with stress?",
    "exUz": "Futbolchilar stressni qanday eplaydi?"
   },
   {
    "en": "choke",
    "uz": "(hayajondan) eplay olmay qolmoq",
    "ex": "He choked in the final.",
    "exUz": "Finalda u hayajondan eplay olmay qoldi."
   },
   {
    "en": "miss",
    "uz": "oʻtkazib yubormoq",
    "ex": "He missed an easy chance.",
    "exUz": "U oson imkoniyatni boy berdi."
   },
   {
    "en": "expertise",
    "uz": "mahorat",
    "ex": "Neymar's expertise is amazing.",
    "exUz": "Neymarning mahorati ajoyib."
   },
   {
    "en": "precision",
    "uz": "aniqlik",
    "ex": "Penalties need precision.",
    "exUz": "Penaltilar aniqlikni talab qiladi."
   },
   {
    "en": "composure",
    "uz": "vazminlik",
    "ex": "He showed great composure.",
    "exUz": "U katta vazminlik koʻrsatdi."
   },
   {
    "en": "opponent",
    "uz": "raqib",
    "ex": "Our opponent was very strong.",
    "exUz": "Raqibimiz juda kuchli edi."
   },
   {
    "en": "penalty",
    "uz": "penalti",
    "ex": "They won on penalties.",
    "exUz": "Ular penaltilar seriyasida gʻalaba qozonishdi."
   },
   {
    "en": "margin",
    "uz": "kichik farq",
    "ex": "Small margins decide big games.",
    "exUz": "Katta oʻyinlarni kichik farqlar hal qiladi."
   },
   {
    "en": "instinct",
    "uz": "instinkt, ichki sezgi",
    "ex": "Goalkeepers act on instinct.",
    "exUz": "Darvozabonlar ichki sezgiga tayanib harakat qiladi."
   },
   {
    "en": "conscious",
    "uz": "ongli",
    "ex": "Top players move without conscious effort.",
    "exUz": "Eng yaxshi futbolchilar ongli harakat qilmasdan harakatlanadi."
   },
   {
    "en": "driven by",
    "uz": "…ga bogʻliq, …dan kuch olgan",
    "ex": "Performance is driven by emotions.",
    "exUz": "Natija hissiyotlarga bogʻliq."
   },
   {
    "en": "all over the place",
    "uz": "tartibsiz, sarosimada",
    "ex": "After the goal, our defence was all over the place.",
    "exUz": "Goldan keyin himoyamiz sarosimaga tushdi."
   },
   {
    "en": "confident",
    "uz": "oʻziga ishongan",
    "ex": "Confident players take penalties.",
    "exUz": "Oʻziga ishongan futbolchilar penalti tepadi."
   },
   {
    "en": "tense",
    "uz": "tarang",
    "ex": "The atmosphere was tense.",
    "exUz": "Muhit tarang edi."
   },
   {
    "en": "something going on",
    "uz": "nimadir boʻlyapti",
    "ex": "There's something going on in his head.",
    "exUz": "Uning boshida nimadir boʻlyapti."
   },
   {
    "en": "so … that",
    "uz": "shunchalik … ki",
    "ex": "It was so loud that I couldn't think.",
    "exUz": "Shunchalik shovqin ediki, oʻylay olmadim."
   },
   {
    "en": "such a … that",
    "uz": "shunday … ki",
    "ex": "It was such a good game that I watched it twice.",
    "exUz": "Oʻyin shunchalik yaxshi ediki, uni ikki marta koʻrdim."
   }
  ],
  "listen": {
   "title": "What's in a footballer's brain?",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2026/ep-260716",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/260716_6_minute_english_what%27s_in_a_footballer%27s_brain_download.mp3",
   "questions": [
    {
     "q": "Which part of the brain is best known for processing fear?",
     "qUz": "Miyaning qaysi qismi qoʻrquvni qayta ishlashi bilan mashhur?",
     "options": [
      "the amygdala",
      "the brain stem",
      "the cerebellum"
     ]
    },
    {
     "q": "In 2014, Japanese scientists studied the brain of which football star?",
     "qUz": "2014-yilda yapon olimlari qaysi futbol yulduzining miyasini oʻrganishgan?",
     "options": [
      "Neymar",
      "Messi",
      "Ronaldo"
     ]
    },
    {
     "q": "What did they find about his brain when he moved his feet?",
     "qUz": "U oyoqlarini qimirlatganda olimlar uning miyasi haqida nimani aniqlashdi?",
     "options": [
      "it was much less active than other players'",
      "it was much more active",
      "it was the same as everyone's"
     ]
    }
   ],
   "words": [
    {
     "en": "something going on",
     "uz": "nimadir boʻlyapti"
    },
    {
     "en": "expertise",
     "uz": "mahorat"
    },
    {
     "en": "conscious",
     "uz": "ongli"
    },
    {
     "en": "driven by",
     "uz": "…ga bogʻliq"
    },
    {
     "en": "all over the place",
     "uz": "tartibsiz, sarosimada"
    },
    {
     "en": "margin",
     "uz": "kichik farq"
    }
   ]
  },
  "writing": {
   "type": "review",
   "prompt": "Write a match report for your school's English website about the most exciting football match you have watched or played. Describe what happened, the key moments and your opinion of the players.",
   "promptUz": "Maktabingizning ingliz tilidagi sayti uchun siz koʻrgan yoki oʻynagan eng qiziqarli futbol oʻyini haqida hisobot yozing. Nima boʻlganini, muhim lahzalarni va oʻyinchilar haqidagi fikringizni yozing."
  }
 },
 {
  "n": 18,
  "title": "Food Around the World",
  "open": true,
  "words": [
   {
    "en": "steam",
    "uz": "bugʻda pishirmoq",
    "ex": "Manti are steamed for 40 minutes.",
    "exUz": "Manti 40 daqiqa bugʻda pishiriladi."
   },
   {
    "en": "boil",
    "uz": "qaynatmoq",
    "ex": "Boil the chuchvara in salty water.",
    "exUz": "Chuchvarani tuzli suvda qaynating."
   },
   {
    "en": "fry",
    "uz": "qovurmoq",
    "ex": "Fry the onions until golden.",
    "exUz": "Piyozni tilla rangga kirguncha qovuring."
   },
   {
    "en": "knead",
    "uz": "(xamir) qormoq",
    "ex": "Knead the dough for ten minutes.",
    "exUz": "Xamirni oʻn daqiqa qoring."
   },
   {
    "en": "stuff",
    "uz": "ichiga solmoq",
    "ex": "Stuff the peppers with rice and meat.",
    "exUz": "Qalampirlarni guruch va goʻsht bilan toʻldiring."
   },
   {
    "en": "season",
    "uz": "ziravor qoʻshmoq",
    "ex": "Season the meat with cumin and pepper.",
    "exUz": "Goʻshtga zira va murch qoʻshing."
   },
   {
    "en": "chop",
    "uz": "toʻgʻramoq",
    "ex": "Chop the onions finely.",
    "exUz": "Piyozni mayda toʻgʻrang."
   },
   {
    "en": "simmer",
    "uz": "past olovda qaynatmoq",
    "ex": "Let the soup simmer for an hour.",
    "exUz": "Shoʻrva bir soat past olovda qaynab tursin."
   },
   {
    "en": "serve",
    "uz": "dasturxonga tortmoq",
    "ex": "Serve the plov hot.",
    "exUz": "Palovni issiqligida torting."
   },
   {
    "en": "dig in",
    "uz": "ovqatga kirishmoq",
    "ex": "Dinner's ready – dig in!",
    "exUz": "Kechki ovqat tayyor – oling, olinglar!"
   },
   {
    "en": "staple food",
    "uz": "asosiy oziq-ovqat",
    "ex": "Bread is a staple food in Uzbekistan.",
    "exUz": "Non – Oʻzbekistonda asosiy oziq-ovqat."
   },
   {
    "en": "comfort food",
    "uz": "koʻngilni koʻtaradigan taom",
    "ex": "Mum's soup is my comfort food.",
    "exUz": "Onamning shoʻrvasi koʻnglimni koʻtaradi."
   },
   {
    "en": "filling",
    "uz": "ichlik, qiyma",
    "ex": "The filling is lamb and onion.",
    "exUz": "Ichligi qoʻy goʻshti va piyoz."
   },
   {
    "en": "dough",
    "uz": "xamir",
    "ex": "Roll the dough very thin.",
    "exUz": "Xamirni juda yupqa qilib yoying."
   },
   {
    "en": "flavour",
    "uz": "taʼm",
    "ex": "Cumin gives plov its flavour.",
    "exUz": "Palovga taʼmni zira beradi."
   },
   {
    "en": "texture",
    "uz": "tuzilish, mayinlik",
    "ex": "I don't like the texture of jelly.",
    "exUz": "Jeleyning mayinligi menga yoqmaydi."
   },
   {
    "en": "cuisine",
    "uz": "milliy taomlar, oshxona",
    "ex": "Uzbek cuisine is famous for plov.",
    "exUz": "Oʻzbek oshxonasi palovi bilan mashhur."
   },
   {
    "en": "recipe",
    "uz": "retsept",
    "ex": "This is my grandmother's recipe.",
    "exUz": "Bu buvimning retsepti."
   },
   {
    "en": "savoury",
    "uz": "shoʻr-achchiq (shirin emas)",
    "ex": "I prefer savoury snacks to sweets.",
    "exUz": "Shirinlikdan koʻra shoʻr gazaklarni afzal koʻraman."
   },
   {
    "en": "bland",
    "uz": "taʼmsiz",
    "ex": "Hospital food is often bland.",
    "exUz": "Kasalxona ovqati koʻpincha taʼmsiz boʻladi."
   },
   {
    "en": "mouth-watering",
    "uz": "ogʻiz suvini keltiradigan",
    "ex": "The smell was mouth-watering.",
    "exUz": "Hidi ogʻiz suvini keltirardi."
   },
   {
    "en": "homemade",
    "uz": "uyda tayyorlangan",
    "ex": "Homemade bread is the best.",
    "exUz": "Uyda yopilgan non eng mazalisi."
   },
   {
    "en": "hit the spot",
    "uz": "aynan kerakli boʻlmoq",
    "ex": "A hot bowl of shurpa really hits the spot.",
    "exUz": "Bir kosa issiq shoʻrva aynan kerakli narsa boʻladi."
   },
   {
    "en": "whereas",
    "uz": "holbuki",
    "ex": "I like sweet food, whereas my dad likes spicy food.",
    "exUz": "Men shirin ovqatni yaxshi koʻraman, holbuki dadam achchiq ovqatni yaxshi koʻradi."
   },
   {
    "en": "both … and",
    "uz": "ham …, ham …",
    "ex": "Both children and adults love samsa.",
    "exUz": "Somsani ham bolalar, ham kattalar yaxshi koʻradi."
   }
  ],
  "listen": {
   "title": "Why we love dumplings",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2024/ep-240822",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/240822_6_minute_english_why_we_love_dumplings_download.mp3",
   "questions": [
    {
     "q": "What is suet (used in British dumplings) made from?",
     "qUz": "Suet (Britaniya chuchvaralarida ishlatiladi) nimadan tayyorlanadi?",
     "options": [
      "animal fat",
      "wheat",
      "potato"
     ]
    },
    {
     "q": "What are dumplings called in Nepal?",
     "qUz": "Nepalda chuchvara nima deb ataladi?",
     "options": [
      "momos",
      "gyoza",
      "pierogi"
     ]
    },
    {
     "q": "What does “comfort food” mean?",
     "qUz": "“Comfort food” nimani anglatadi?",
     "options": [
      "food that makes you happy or reminds you of home",
      "very healthy food",
      "very expensive food"
     ]
    }
   ],
   "words": [
    {
     "en": "hits the spot",
     "uz": "aynan kerakli narsa"
    },
    {
     "en": "staple food",
     "uz": "asosiy oziq-ovqat"
    },
    {
     "en": "yum yum!",
     "uz": "mazza!"
    },
    {
     "en": "dig in!",
     "uz": "olinglar, boshlanglar!"
    },
    {
     "en": "comfort food",
     "uz": "koʻngilni koʻtaradigan taom"
    },
    {
     "en": "tummy",
     "uz": "qorin"
    }
   ]
  },
  "writing": {
   "type": "article",
   "prompt": "An international food website asks: “What dish from your country should everyone try?” Write an article about one Uzbek dish: how it is made, when people eat it, and why visitors love it. Compare it with a dish from another country.",
   "promptUz": "Xalqaro taomlar sayti soʻrayapti: “Mamlakatingizning qaysi taomini hamma tatib koʻrishi kerak?” Bitta oʻzbek taomi haqida maqola yozing: u qanday tayyorlanadi, odamlar uni qachon yeydi va nega mehmonlarga yoqadi. Uni boshqa mamlakatning bir taomi bilan solishtiring."
  }
 }
];
