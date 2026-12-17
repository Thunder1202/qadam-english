/* B1 content. Units 1–6 are complete; 7–18 are "coming soon". Copied from app/data/b1.js. */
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
  ]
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
  ]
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
  ]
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
  ]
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
  ]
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
  ]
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
  ]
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
    "ex": "I inherited my grandfather's name."
   },
   {
    "en": "settle down",
    "uz": "oʻrnashib qolmoq",
    "ex": "They settled down in Tashkent in 1995."
   },
   {
    "en": "emigrate",
    "uz": "boshqa mamlakatga koʻchib ketmoq",
    "ex": "His uncle emigrated to Canada."
   },
   {
    "en": "originate",
    "uz": "kelib chiqmoq",
    "ex": "The name originates from Arabic."
   },
   {
    "en": "bring up",
    "uz": "tarbiyalamoq",
    "ex": "I was brought up by my grandparents."
   },
   {
    "en": "look back on",
    "uz": "eslab oʻtmoq",
    "ex": "I look back on my childhood with joy."
   },
   {
    "en": "trace",
    "uz": "izini topmoq",
    "ex": "She traced her family back 200 years."
   },
   {
    "en": "reveal",
    "uz": "ochib bermoq",
    "ex": "The old letter revealed a family secret."
   },
   {
    "en": "pronounce",
    "uz": "talaffuz qilmoq",
    "ex": "How do you pronounce your surname?"
   },
   {
    "en": "adapt",
    "uz": "moslashmoq",
    "ex": "It took years to adapt to a new country."
   },
   {
    "en": "roots",
    "uz": "kelib chiqish, ildiz",
    "ex": "My roots are in Khorezm."
   },
   {
    "en": "heritage",
    "uz": "meros",
    "ex": "We are proud of our heritage."
   },
   {
    "en": "descendant",
    "uz": "avlod, zurriyot",
    "ex": "He is a descendant of a famous poet."
   },
   {
    "en": "migration",
    "uz": "koʻchish, migratsiya",
    "ex": "Migration changed the city."
   },
   {
    "en": "identity",
    "uz": "oʻzlik",
    "ex": "A name is part of your identity."
   },
   {
    "en": "background",
    "uz": "kelib chiqish",
    "ex": "People from different backgrounds live here."
   },
   {
    "en": "upbringing",
    "uz": "tarbiya",
    "ex": "She had a strict upbringing."
   },
   {
    "en": "ancestor",
    "uz": "ajdod",
    "ex": "Our ancestors were farmers."
   },
   {
    "en": "anglicised",
    "uz": "inglizchalashtirilgan",
    "ex": "His name was anglicised in London."
   },
   {
    "en": "memorable",
    "uz": "esda qolarli",
    "ex": "It was a memorable day."
   },
   {
    "en": "distinctive",
    "uz": "oʻziga xos",
    "ex": "She has a distinctive name."
   },
   {
    "en": "significant",
    "uz": "muhim",
    "ex": "It was a significant moment in my life."
   },
   {
    "en": "in honour of",
    "uz": "…ning sharafiga",
    "ex": "He was named in honour of his grandfather."
   },
   {
    "en": "take after",
    "uz": "…ga oʻxshamoq (oila aʼzosiga)",
    "ex": "I take after my father."
   },
   {
    "en": "for the first time in ages",
    "uz": "uzoq vaqtdan beri birinchi marta",
    "ex": "I saw my cousins for the first time in ages."
   }
  ],
  "listen": {
   "title": "The stories behind our names",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2023/ep-230831",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/230831_6_minute_english_the_stories_behind_our_names_download.mp3",
   "questions": [
    {
     "q": "What was the most popular name for baby girls in the UK in 2022?",
     "options": [
      "Olivia",
      "Amelia",
      "Florence"
     ]
    },
    {
     "q": "Sheela's parents moved from British India to…",
     "options": [
      "West London",
      "Manchester",
      "Scotland"
     ]
    },
    {
     "q": "In the episode, what does “anglicised” mean?",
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
    "ex": "I always procrastinate before exams."
   },
   {
    "en": "postpone",
    "uz": "kechiktirmoq",
    "ex": "They postponed the match until Sunday."
   },
   {
    "en": "put off",
    "uz": "keyinga qoldirmoq",
    "ex": "Stop putting off your homework!"
   },
   {
    "en": "get round to",
    "uz": "nihoyat qoʻl urmoq",
    "ex": "I finally got round to cleaning my room."
   },
   {
    "en": "give in to",
    "uz": "berilib ketmoq, taslim boʻlmoq",
    "ex": "I gave in to the temptation and played games."
   },
   {
    "en": "resist",
    "uz": "qarshilik koʻrsatmoq",
    "ex": "It's hard to resist checking my phone."
   },
   {
    "en": "prioritise",
    "uz": "birinchi oʻringa qoʻymoq",
    "ex": "Prioritise the most important tasks."
   },
   {
    "en": "tackle",
    "uz": "hal qilishga kirishmoq",
    "ex": "Let's tackle the hardest problem first."
   },
   {
    "en": "break a habit",
    "uz": "odatni tashlamoq",
    "ex": "It takes time to break a bad habit."
   },
   {
    "en": "stick to",
    "uz": "amal qilmoq",
    "ex": "Try to stick to your plan."
   },
   {
    "en": "motivation",
    "uz": "motivatsiya",
    "ex": "I've lost my motivation."
   },
   {
    "en": "willpower",
    "uz": "iroda kuchi",
    "ex": "You need willpower to study every day."
   },
   {
    "en": "distraction",
    "uz": "chalgʻituvchi narsa",
    "ex": "My phone is my biggest distraction."
   },
   {
    "en": "workload",
    "uz": "ish hajmi",
    "ex": "My workload is heavy this week."
   },
   {
    "en": "deadline",
    "uz": "oxirgi muddat",
    "ex": "The deadline is on Friday."
   },
   {
    "en": "consequence",
    "uz": "oqibat",
    "ex": "Think about the consequences."
   },
   {
    "en": "tendency",
    "uz": "moyillik",
    "ex": "I have a tendency to leave things to the last minute."
   },
   {
    "en": "impulsive",
    "uz": "oʻylamasdan qiladigan",
    "ex": "Impulsive decisions can be expensive."
   },
   {
    "en": "overwhelmed",
    "uz": "(ishga) koʻmilib qolgan",
    "ex": "I felt overwhelmed by all the homework."
   },
   {
    "en": "productive",
    "uz": "samarali",
    "ex": "I'm most productive in the morning."
   },
   {
    "en": "reluctant",
    "uz": "istamaydigan, ikkilanayotgan",
    "ex": "He was reluctant to start."
   },
   {
    "en": "gratification",
    "uz": "qoniqish",
    "ex": "Games give instant gratification."
   },
   {
    "en": "under pressure",
    "uz": "bosim ostida",
    "ex": "Some people work better under pressure."
   },
   {
    "en": "at the last minute",
    "uz": "oxirgi daqiqada",
    "ex": "She always does things at the last minute."
   },
   {
    "en": "used to",
    "uz": "avval …ardi",
    "ex": "I used to put everything off."
   }
  ],
  "listen": {
   "title": "Why do we procrastinate?",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2023/ep-230216",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/200216_6_minute_english_why_do_we_procrastinate_download.mp3",
   "questions": [
    {
     "q": "About what percentage of people procrastinate so much that it affects their daily life?",
     "options": [
      "20 percent",
      "10 percent",
      "30 percent"
     ]
    },
    {
     "q": "Eshaan says he works better…",
     "options": [
      "under pressure",
      "early in the morning",
      "with music"
     ]
    },
    {
     "q": "What does “procrastination” mean?",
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
    "ex": "I scrolled through videos for an hour."
   },
   {
    "en": "swipe",
    "uz": "surmoq (ekranni)",
    "ex": "Swipe left to see more photos."
   },
   {
    "en": "log off",
    "uz": "tizimdan chiqmoq",
    "ex": "Log off when you finish."
   },
   {
    "en": "switch off",
    "uz": "oʻchirmoq",
    "ex": "Switch off your phone at dinner."
   },
   {
    "en": "get hooked on",
    "uz": "qaram boʻlib qolmoq",
    "ex": "He got hooked on a new game."
   },
   {
    "en": "keep up with",
    "uz": "ortda qolmaslik",
    "ex": "It's hard to keep up with all the trends."
   },
   {
    "en": "restrict",
    "uz": "cheklamoq",
    "ex": "Some parents restrict screen time."
   },
   {
    "en": "monitor",
    "uz": "kuzatib bormoq",
    "ex": "The app monitors how long you use your phone."
   },
   {
    "en": "interfere with",
    "uz": "xalaqit bermoq",
    "ex": "Phones interfere with sleep."
   },
   {
    "en": "go viral",
    "uz": "tez tarqalmoq",
    "ex": "The video went viral in one day."
   },
   {
    "en": "addiction",
    "uz": "qaramlik",
    "ex": "Phone addiction is a real problem."
   },
   {
    "en": "screen time",
    "uz": "ekran vaqti",
    "ex": "My screen time was six hours yesterday."
   },
   {
    "en": "notification",
    "uz": "bildirishnoma",
    "ex": "Turn off notifications when you study."
   },
   {
    "en": "peer pressure",
    "uz": "tengdoshlar bosimi",
    "ex": "Peer pressure makes kids want phones early."
   },
   {
    "en": "well-being",
    "uz": "farovonlik, salomatlik",
    "ex": "Sleep is important for your well-being."
   },
   {
    "en": "device",
    "uz": "qurilma",
    "ex": "How many devices are there in your home?"
   },
   {
    "en": "attention span",
    "uz": "diqqat davomiyligi",
    "ex": "Short videos shorten our attention span."
   },
   {
    "en": "drawback",
    "uz": "kamchilik",
    "ex": "The main drawback is the cost."
   },
   {
    "en": "harmful",
    "uz": "zararli",
    "ex": "Too much screen time is harmful."
   },
   {
    "en": "compulsive",
    "uz": "oʻzini tutolmaydigan",
    "ex": "Compulsive checking of the phone is a sign of addiction."
   },
   {
    "en": "anxious",
    "uz": "xavotirli",
    "ex": "I feel anxious without my phone."
   },
   {
    "en": "left out",
    "uz": "chetda qolgan",
    "ex": "Without a phone, she felt left out."
   },
   {
    "en": "torn between",
    "uz": "ikki narsa orasida ikkilangan",
    "ex": "I'm torn between two phones."
   },
   {
    "en": "at the end of the day",
    "uz": "oxir-oqibat",
    "ex": "At the end of the day, it's your choice."
   },
   {
    "en": "screen-free",
    "uz": "ekransiz",
    "ex": "We have a screen-free day every Sunday."
   }
  ],
  "listen": {
   "title": "Keeping kids off smartphones",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2024/ep-240912",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/240912_6_minute_english_keeping_kids_off_smartphones_download.mp3",
   "questions": [
    {
     "q": "How long does the average American 11-to-14-year-old spend looking at a screen every day?",
     "options": [
      "about nine hours",
      "about five hours",
      "about seven hours"
     ]
    },
    {
     "q": "The parents' WhatsApp group said: no smartphone until the age of…",
     "options": [
      "14",
      "12",
      "18"
     ]
    },
    {
     "q": "…and no social media until the age of…",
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
    "ex": "I spotted a strange light over the hills."
   },
   {
    "en": "witness",
    "uz": "guvohi boʻlmoq",
    "ex": "Hundreds of people witnessed the event."
   },
   {
    "en": "investigate",
    "uz": "tekshirmoq",
    "ex": "The police are investigating the case."
   },
   {
    "en": "claim",
    "uz": "daʼvo qilmoq",
    "ex": "He claims he saw a UFO."
   },
   {
    "en": "dismiss",
    "uz": "rad etmoq, eʼtiborsiz qoldirmoq",
    "ex": "Scientists dismissed the story."
   },
   {
    "en": "vanish",
    "uz": "gʻoyib boʻlmoq",
    "ex": "The object vanished in seconds."
   },
   {
    "en": "hover",
    "uz": "havoda muallaq turmoq",
    "ex": "It hovered above the trees."
   },
   {
    "en": "capture",
    "uz": "(kameraga) tushirmoq",
    "ex": "She captured it on her phone."
   },
   {
    "en": "figure out",
    "uz": "anglab olmoq",
    "ex": "We couldn't figure out what it was."
   },
   {
    "en": "make up",
    "uz": "toʻqib chiqarmoq",
    "ex": "I think he made the whole story up."
   },
   {
    "en": "sighting",
    "uz": "kuzatuv (koʻrib qolish holati)",
    "ex": "There were three sightings last month."
   },
   {
    "en": "phenomenon",
    "uz": "hodisa",
    "ex": "It's a natural phenomenon."
   },
   {
    "en": "evidence",
    "uz": "dalil",
    "ex": "There's no evidence of aliens."
   },
   {
    "en": "testimony",
    "uz": "guvohlik",
    "ex": "Their testimony was very detailed."
   },
   {
    "en": "explanation",
    "uz": "izoh, tushuntirish",
    "ex": "There must be a simple explanation."
   },
   {
    "en": "hoax",
    "uz": "soxta xabar, aldov",
    "ex": "The photo turned out to be a hoax."
   },
   {
    "en": "integrity",
    "uz": "halollik",
    "ex": "The pilots are people of integrity."
   },
   {
    "en": "suspicion",
    "uz": "shubha",
    "ex": "I have a suspicion it was a drone."
   },
   {
    "en": "mysterious",
    "uz": "sirli",
    "ex": "A mysterious noise woke us up."
   },
   {
    "en": "unidentified",
    "uz": "aniqlanmagan",
    "ex": "It was an unidentified flying object."
   },
   {
    "en": "reliable",
    "uz": "ishonchli",
    "ex": "Is this source reliable?"
   },
   {
    "en": "sceptical",
    "uz": "shubha bilan qaraydigan",
    "ex": "Most scientists are sceptical."
   },
   {
    "en": "out of nowhere",
    "uz": "qayerdandir paydo boʻlib",
    "ex": "A light appeared out of nowhere."
   },
   {
    "en": "get a handle on",
    "uz": "tushunib olmoq",
    "ex": "Scientists are trying to get a handle on the data."
   },
   {
    "en": "extra-terrestrial",
    "uz": "oʻzga sayyoralik",
    "ex": "Is it extra-terrestrial life?"
   }
  ],
  "listen": {
   "title": "Mystery flying objects",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2023/ep-231116",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/231116_6_minute_english_mystery_flying_objects_download.mp3",
   "questions": [
    {
     "q": "Which country has the highest number of reported UFO sightings?",
     "options": [
      "the USA",
      "Canada",
      "China"
     ]
    },
    {
     "q": "How many UFO sightings have been reported in the USA since 1947?",
     "options": [
      "over 100,000",
      "about 1,000",
      "about 10,000"
     ]
    },
    {
     "q": "The scientists found the mystery object was really moving at…",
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
    "ex": "Robots assist doctors in operations."
   },
   {
    "en": "replace",
    "uz": "oʻrnini egallamoq",
    "ex": "Will robots replace teachers?"
   },
   {
    "en": "interact",
    "uz": "muloqot qilmoq",
    "ex": "The robot can interact with children."
   },
   {
    "en": "respond",
    "uz": "javob bermoq",
    "ex": "It responds to your voice."
   },
   {
    "en": "recognise",
    "uz": "tanimoq",
    "ex": "It recognises faces."
   },
   {
    "en": "programme",
    "uz": "dasturlamoq",
    "ex": "You can programme it to dance."
   },
   {
    "en": "malfunction",
    "uz": "nosoz ishlamoq",
    "ex": "The robot malfunctioned and stopped."
   },
   {
    "en": "rely on",
    "uz": "tayanmoq",
    "ex": "Old people may rely on robot helpers."
   },
   {
    "en": "take over",
    "uz": "egallab olmoq",
    "ex": "Some people fear robots will take over."
   },
   {
    "en": "keep someone company",
    "uz": "hamroh boʻlmoq",
    "ex": "A robot dog keeps my grandma company."
   },
   {
    "en": "companion",
    "uz": "hamroh",
    "ex": "A pet is a great companion."
   },
   {
    "en": "humanoid",
    "uz": "odamsimon",
    "ex": "Humanoid robots look like people."
   },
   {
    "en": "artificial intelligence",
    "uz": "sunʼiy intellekt",
    "ex": "Artificial intelligence is everywhere now."
   },
   {
    "en": "loneliness",
    "uz": "yolgʻizlik",
    "ex": "Loneliness is a big problem for elderly people."
   },
   {
    "en": "household chores",
    "uz": "uy yumushlari",
    "ex": "I'd love a robot to do household chores."
   },
   {
    "en": "feature",
    "uz": "xususiyat, funksiya",
    "ex": "Its best feature is the camera."
   },
   {
    "en": "capability",
    "uz": "imkoniyat, qobiliyat",
    "ex": "The robot's capabilities are amazing."
   },
   {
    "en": "expressive",
    "uz": "ifodali",
    "ex": "It has an expressive face."
   },
   {
    "en": "sassy",
    "uz": "dadil, shoʻx",
    "ex": "The robot gave a sassy answer."
   },
   {
    "en": "realistic",
    "uz": "haqiqatga yaqin",
    "ex": "The robot's voice is very realistic."
   },
   {
    "en": "obedient",
    "uz": "itoatkor",
    "ex": "A robot is always obedient."
   },
   {
    "en": "be taken aback",
    "uz": "hayratga tushmoq",
    "ex": "I was taken aback when it said my name."
   },
   {
    "en": "have a mind of its own",
    "uz": "oʻz bilganini qilmoq",
    "ex": "My old printer has a mind of its own!"
   },
   {
    "en": "would rather",
    "uz": "afzal koʻrardim",
    "ex": "I would rather have a real dog."
   },
   {
    "en": "it's only a matter of time",
    "uz": "faqat vaqt masalasi",
    "ex": "It's only a matter of time before robots drive our cars."
   }
  ],
  "listen": {
   "title": "Would you like a robot companion?",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2025/ep-250918",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/250918_6_minute_english_would_you_like_a_robot_companion_download.mp3",
   "questions": [
    {
     "q": "What is the name of Pixar's robot who picks up rubbish on an empty Earth in 2805?",
     "options": [
      "Wall-E",
      "Roz",
      "R2D2"
     ]
    },
    {
     "q": "What does “humanoid” mean?",
     "options": [
      "looking and behaving like a human",
      "very small and fast",
      "made only of metal"
     ]
    },
    {
     "q": "What does “be taken aback” mean?",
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
    "ex": "The company manufactures phones."
   },
   {
    "en": "assemble",
    "uz": "yigʻmoq",
    "ex": "The cars are assembled in Asaka."
   },
   {
    "en": "design",
    "uz": "loyihalamoq",
    "ex": "She designed a new chair."
   },
   {
    "en": "mould",
    "uz": "qolipga solmoq",
    "ex": "The plastic is moulded into shape."
   },
   {
    "en": "customise",
    "uz": "buyurtmaga moslashtirmoq",
    "ex": "You can customise your trainers online."
   },
   {
    "en": "develop",
    "uz": "ishlab chiqmoq",
    "ex": "They developed a new material."
   },
   {
    "en": "test out",
    "uz": "sinab koʻrmoq",
    "ex": "We tested out the prototype."
   },
   {
    "en": "mass-produce",
    "uz": "ommaviy ishlab chiqarmoq",
    "ex": "These toys are mass-produced in China."
   },
   {
    "en": "muck about with",
    "uz": "ermak qilib oʻynamoq",
    "ex": "We mucked about with the printer all day."
   },
   {
    "en": "replace",
    "uz": "almashtirmoq",
    "ex": "You can replace a broken part easily."
   },
   {
    "en": "prototype",
    "uz": "sinov nusxasi",
    "ex": "This is only a prototype."
   },
   {
    "en": "prosthetics",
    "uz": "protezlar",
    "ex": "3D printers make cheap prosthetics."
   },
   {
    "en": "component",
    "uz": "qism, detal",
    "ex": "Each component is tested."
   },
   {
    "en": "layer",
    "uz": "qatlam",
    "ex": "The printer adds one layer at a time."
   },
   {
    "en": "raw materials",
    "uz": "xomashyo",
    "ex": "Cotton is an important raw material."
   },
   {
    "en": "production line",
    "uz": "konveyer",
    "ex": "He works on a production line."
   },
   {
    "en": "invention",
    "uz": "ixtiro",
    "ex": "The printing press was a great invention."
   },
   {
    "en": "durable",
    "uz": "pishiq, chidamli",
    "ex": "This bag is very durable."
   },
   {
    "en": "time-consuming",
    "uz": "koʻp vaqt oladigan",
    "ex": "Making it by hand is time-consuming."
   },
   {
    "en": "custom-made",
    "uz": "buyurtma asosida yasalgan",
    "ex": "Her shoes are custom-made."
   },
   {
    "en": "affordable",
    "uz": "hamyonbop",
    "ex": "3D printers are now affordable."
   },
   {
    "en": "precise",
    "uz": "aniq",
    "ex": "The machine is very precise."
   },
   {
    "en": "innovative",
    "uz": "innovatsion",
    "ex": "It's an innovative idea."
   },
   {
    "en": "hold on a minute",
    "uz": "bir daqiqa, toʻxta",
    "ex": "Hold on a minute – you printed a house?"
   },
   {
    "en": "made from",
    "uz": "…dan tayyorlangan",
    "ex": "Paper is made from wood."
   }
  ],
  "listen": {
   "title": "3D printers",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2022/ep-221222",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/221222_6_minute_english_3D_printers_DOWNLOAD.mp3",
   "questions": [
    {
     "q": "What was the oldest known text printed with hand-carved wooden blocks?",
     "options": [
      "a religious text",
      "a cooking recipe",
      "a love letter"
     ]
    },
    {
     "q": "What happened to 3D printers after the year 2000?",
     "options": [
      "they got much cheaper",
      "they were banned",
      "they got much bigger"
     ]
    },
    {
     "q": "What are “prosthetics”?",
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
  "open": false
 },
 {
  "n": 8,
  "title": "Secrets",
  "open": false
 },
 {
  "n": 9,
  "title": "Mysteries of Mars",
  "open": false
 },
 {
  "n": 10,
  "title": "Why Prices Go Up",
  "open": false
 },
 {
  "n": 11,
  "title": "Sleep",
  "open": false
 },
 {
  "n": 12,
  "title": "Social Media Then and Now",
  "open": false
 },
 {
  "n": 13,
  "title": "Island Life",
  "open": false
 },
 {
  "n": 14,
  "title": "Learning Languages",
  "open": false
 },
 {
  "n": 15,
  "title": "Friends",
  "open": false
 },
 {
  "n": 16,
  "title": "Life on Other Planets",
  "open": false
 },
 {
  "n": 17,
  "title": "The Footballer's Brain",
  "open": false
 },
 {
  "n": 18,
  "title": "Food Around the World",
  "open": false
 }
];
