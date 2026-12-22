/* B2 content. All 18 units have words, listening and writing. Copied from app/data/b2.js (node scripts/convert-unit.cjs b2 …);
   the Uzbek writing tasks were written by hand. Grammar lessons live in src/data/lessons/b2. */
import type { B1Unit } from "./content-types";

/** B2 writing is longer than B1 (the old app also asked for 140 words). */
export const B2_MIN_WORDS = 140;

export const B2: B1Unit[] = [
 {
  "n": 1,
  "title": "Optimists and Pessimists",
  "open": true,
  "words": [
   {
    "en": "dwell on",
    "uz": "oʻylayverib qolmoq",
    "ex": "Don't dwell on your mistakes."
   },
   {
    "en": "bounce back",
    "uz": "tezda oʻzini tiklamoq",
    "ex": "She bounced back after losing the final."
   },
   {
    "en": "look on the bright side",
    "uz": "yaxshi tomonini koʻrmoq",
    "ex": "Look on the bright side – we learned a lot."
   },
   {
    "en": "sugarcoat",
    "uz": "boʻyab-bejab koʻrsatmoq",
    "ex": "Don't sugarcoat it. Tell me the truth."
   },
   {
    "en": "foresee",
    "uz": "oldindan koʻrmoq",
    "ex": "Nobody could foresee the problem."
   },
   {
    "en": "overcome",
    "uz": "yengib oʻtmoq",
    "ex": "He overcame his fear of speaking in public."
   },
   {
    "en": "despair",
    "uz": "umidsizlanmoq",
    "ex": "Don't despair – you'll pass next time."
   },
   {
    "en": "reassure",
    "uz": "tinchlantirmoq, ishontirmoq",
    "ex": "The doctor reassured me it was nothing serious."
   },
   {
    "en": "underestimate",
    "uz": "past baholamoq",
    "ex": "Never underestimate your opponent."
   },
   {
    "en": "thrive",
    "uz": "gullab-yashnamoq",
    "ex": "Some people thrive under pressure."
   },
   {
    "en": "outlook",
    "uz": "dunyoqarash",
    "ex": "She has a positive outlook on life."
   },
   {
    "en": "mindset",
    "uz": "fikrlash tarzi",
    "ex": "A growth mindset helps you learn."
   },
   {
    "en": "resilience",
    "uz": "chidamlilik, bardosh",
    "ex": "Resilience is more important than talent."
   },
   {
    "en": "setback",
    "uz": "toʻsiq, muvaffaqiyatsizlik",
    "ex": "One setback won't stop me."
   },
   {
    "en": "adversity",
    "uz": "qiyinchilik, kulfat",
    "ex": "They stayed positive in the face of adversity."
   },
   {
    "en": "self-esteem",
    "uz": "oʻzini qadrlash",
    "ex": "Praise helps children's self-esteem."
   },
   {
    "en": "disposition",
    "uz": "tabiat, xarakter",
    "ex": "He has a cheerful disposition."
   },
   {
    "en": "upbeat",
    "uz": "kayfiyati baland",
    "ex": "The team was upbeat before the match."
   },
   {
    "en": "gloomy",
    "uz": "maʼyus",
    "ex": "Don't be so gloomy!"
   },
   {
    "en": "cynical",
    "uz": "hech narsaga ishonmaydigan",
    "ex": "He's cynical about politicians."
   },
   {
    "en": "naive",
    "uz": "sodda, goʻl",
    "ex": "It's naive to think everything will be easy."
   },
   {
    "en": "grumpy",
    "uz": "qovogʻi soliq",
    "ex": "Grandpa is grumpy before breakfast."
   },
   {
    "en": "hit rock bottom",
    "uz": "eng past nuqtaga tushmoq",
    "ex": "After the injury, he hit rock bottom."
   },
   {
    "en": "glass-half-full",
    "uz": "nikbin",
    "ex": "My mum is a glass-half-full person."
   },
   {
    "en": "every cloud has a silver lining",
    "uz": "har yomonlikda yaxshilik bor",
    "ex": "I missed the bus, but every cloud has a silver lining – I met an old friend."
   }
  ],
  "listen": {
   "title": "Optimists vs Pessimists",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2022/ep-220331",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/220331_6_min_english_pessimism_vs_optimism_download.mp3",
   "questions": [
    {
     "q": "What proportion of British people describe themselves as optimistic?",
     "qUz": "Britaniyaliklarning qancha qismi oʻzini optimist deb hisoblaydi?",
     "options": [
      "80 percent",
      "20 percent",
      "50 percent"
     ]
    },
    {
     "q": "What is a “glass-half-full person”?",
     "qUz": "“Glass-half-full person” kim?",
     "options": [
      "someone who expects good things to happen",
      "someone who is always thirsty",
      "someone who worries a lot"
     ]
    },
    {
     "q": "What does “sugarcoat” mean?",
     "qUz": "“Sugarcoat” nimani anglatadi?",
     "options": [
      "make something seem better than it really is",
      "add sugar to food",
      "hide something"
     ]
    }
   ],
   "words": [
    {
     "en": "glass-half-full person",
     "uz": "nikbin odam"
    },
    {
     "en": "Debbie Downer",
     "uz": "hammaning kayfiyatini buzadigan odam"
    },
    {
     "en": "sugarcoat",
     "uz": "boʻyab-bejab koʻrsatmoq"
    },
    {
     "en": "hyper-",
     "uz": "haddan tashqari"
    },
    {
     "en": "rock bottom",
     "uz": "eng past nuqta"
    },
    {
     "en": "grumpy old man",
     "uz": "toʻngʻillaydigan odam"
    }
   ]
  },
  "writing": {
   "type": "essay",
   "prompt": "“Being optimistic is the key to success in life.” Write an essay giving your opinion. Support it with reasons and examples, and mention the opposite view.",
   "promptUz": "“Optimist boʻlish – hayotda muvaffaqiyat kaliti.” Fikringizni bildiruvchi insho yozing. Uni sabablar va misollar bilan asoslang hamda qarama-qarshi fikrni ham eslatib oʻting."
  }
 },
 {
  "n": 2,
  "title": "Saying Sorry and Regrets",
  "open": true,
  "words": [
   {
    "en": "apologise",
    "uz": "uzr soʻramoq",
    "ex": "He apologised for being late."
   },
   {
    "en": "acknowledge",
    "uz": "tan olmoq",
    "ex": "She acknowledged her mistake."
   },
   {
    "en": "reconcile",
    "uz": "yarashmoq, yarashtirmoq",
    "ex": "The brothers finally reconciled."
   },
   {
    "en": "forgive",
    "uz": "kechirmoq",
    "ex": "I can't forgive him for lying."
   },
   {
    "en": "resent",
    "uz": "ichida gina saqlamoq",
    "ex": "She resented being ignored."
   },
   {
    "en": "offend",
    "uz": "xafa qilmoq",
    "ex": "I didn't mean to offend you."
   },
   {
    "en": "make amends",
    "uz": "xatoni tuzatmoq, koʻnglini olmoq",
    "ex": "He tried to make amends by buying flowers."
   },
   {
    "en": "own up to",
    "uz": "tan olmoq (aybni)",
    "ex": "Nobody owned up to breaking the window."
   },
   {
    "en": "back down",
    "uz": "chekinmoq, oʻz fikridan qaytmoq",
    "ex": "Neither of them wanted to back down."
   },
   {
    "en": "take back",
    "uz": "(gapini) qaytarib olmoq",
    "ex": "I take back what I said."
   },
   {
    "en": "grudge",
    "uz": "gina, adovat",
    "ex": "Don't hold a grudge."
   },
   {
    "en": "remorse",
    "uz": "pushaymonlik",
    "ex": "He showed no remorse."
   },
   {
    "en": "sincerity",
    "uz": "samimiylik",
    "ex": "I didn't doubt her sincerity."
   },
   {
    "en": "gesture",
    "uz": "imo-ishora; harakat (yaxshi niyat)",
    "ex": "Flowers are a kind gesture."
   },
   {
    "en": "misunderstanding",
    "uz": "tushunmovchilik",
    "ex": "It was all a misunderstanding."
   },
   {
    "en": "humility",
    "uz": "kamtarlik",
    "ex": "Saying sorry takes humility."
   },
   {
    "en": "sorrow",
    "uz": "qaygʻu",
    "ex": "She expressed her sorrow."
   },
   {
    "en": "upfront",
    "uz": "ochiq, toʻgʻri",
    "ex": "Be upfront about your feelings."
   },
   {
    "en": "cheeky",
    "uz": "shoʻx, biroz beadab",
    "ex": "That was a cheeky answer!"
   },
   {
    "en": "honorific",
    "uz": "hurmat bildiruvchi",
    "ex": "“Aka” is an honorific in Uzbek."
   },
   {
    "en": "contrite",
    "uz": "pushaymon, tavba qilgan",
    "ex": "He looked genuinely contrite."
   },
   {
    "en": "defensive",
    "uz": "oʻzini himoya qiladigan",
    "ex": "Don't get defensive – I'm only asking."
   },
   {
    "en": "let bygones be bygones",
    "uz": "oʻtgan ishga salavat",
    "ex": "Let's let bygones be bygones."
   },
   {
    "en": "bury the hatchet",
    "uz": "yarashmoq",
    "ex": "After years of arguing, they buried the hatchet."
   },
   {
    "en": "it's not every day",
    "uz": "har kuni boʻlavermaydi",
    "ex": "It's not every day you meet a celebrity."
   }
  ],
  "listen": {
   "title": "How do you say sorry?",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2025/ep-250703",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/250703_6_minute_english_how_do_you_say_sorry_download.mp3",
   "questions": [
    {
     "q": "What might someone from India do to say sorry?",
     "qUz": "Hindistonlik kishi uzr soʻrash uchun nima qilishi mumkin?",
     "options": [
      "pull their earlobes",
      "offer a gift",
      "bow down"
     ]
    },
    {
     "q": "What does “be upfront about something” mean?",
     "qUz": "“Be upfront about something” nimani anglatadi?",
     "options": [
      "be open and honest about it",
      "be first in the queue",
      "be rude about it"
     ]
    },
    {
     "q": "What does “honorific” mean?",
     "qUz": "“Honorific” nimani anglatadi?",
     "options": [
      "showing respect and honour",
      "very funny",
      "very angry"
     ]
    }
   ],
   "words": [
    {
     "en": "it's not every day",
     "uz": "har kuni boʻlavermaydi"
    },
    {
     "en": "expressive",
     "uz": "ifodali"
    },
    {
     "en": "cheeky",
     "uz": "shoʻx, biroz beadab"
    },
    {
     "en": "be upfront about",
     "uz": "ochiq aytmoq"
    },
    {
     "en": "sorrow",
     "uz": "qaygʻu"
    },
    {
     "en": "honorific",
     "uz": "hurmat bildiruvchi"
    }
   ]
  },
  "writing": {
   "type": "email",
   "prompt": "You forgot your best friend's birthday party and didn't reply to their messages. Write an email to your friend: apologise, explain what happened, and suggest how you can make amends.",
   "promptUz": "Siz eng yaqin doʻstingizning tugʻilgan kun bazmini unutib qoʻydingiz va uning xabarlariga javob bermadingiz. Doʻstingizga email yozing: kechirim soʻrang, nima boʻlganini tushuntiring va aybingizni qanday yuvishingiz mumkinligini taklif qiling."
  }
 },
 {
  "n": 3,
  "title": "Nudges and Choices",
  "open": true,
  "words": [
   {
    "en": "nudge",
    "uz": "turtki bermoq",
    "ex": "The app nudges you to drink water."
   },
   {
    "en": "persuade",
    "uz": "koʻndirmoq",
    "ex": "She persuaded me to join the club."
   },
   {
    "en": "manipulate",
    "uz": "manipulyatsiya qilmoq",
    "ex": "Some ads manipulate our emotions."
   },
   {
    "en": "incentivise",
    "uz": "ragʻbatlantirmoq",
    "ex": "The school incentivises reading with prizes."
   },
   {
    "en": "deter",
    "uz": "toʻxtatib qolmoq (qoʻrqitib)",
    "ex": "Cameras deter thieves."
   },
   {
    "en": "comply",
    "uz": "boʻysunmoq, rioya qilmoq",
    "ex": "Most people comply with the rules."
   },
   {
    "en": "infantilise",
    "uz": "boladay muomala qilmoq",
    "ex": "Too many rules infantilise people."
   },
   {
    "en": "opt out",
    "uz": "voz kechmoq",
    "ex": "You can opt out of the programme."
   },
   {
    "en": "steer",
    "uz": "yoʻnaltirmoq",
    "ex": "Shops steer us towards expensive products."
   },
   {
    "en": "influence",
    "uz": "taʼsir qilmoq",
    "ex": "Friends influence our choices."
   },
   {
    "en": "autonomy",
    "uz": "mustaqillik",
    "ex": "Teenagers want more autonomy."
   },
   {
    "en": "incentive",
    "uz": "ragʻbat",
    "ex": "A discount is a good incentive."
   },
   {
    "en": "deterrent",
    "uz": "toʻxtatuvchi omil",
    "ex": "High fines are a deterrent."
   },
   {
    "en": "behaviour change",
    "uz": "xulq-atvor oʻzgarishi",
    "ex": "Small nudges can cause behaviour change."
   },
   {
    "en": "default option",
    "uz": "standart tanlov",
    "ex": "Most people keep the default option."
   },
   {
    "en": "antisocial behaviour",
    "uz": "jamiyatga zid xatti-harakat",
    "ex": "Antisocial behaviour fell after the pictures appeared."
   },
   {
    "en": "vandalism",
    "uz": "buzgʻunchilik",
    "ex": "Vandalism costs the city millions."
   },
   {
    "en": "behavioural science",
    "uz": "xulq-atvor fani",
    "ex": "Behavioural science studies why we make choices."
   },
   {
    "en": "paternalistic",
    "uz": "vasiylik qiluvchi",
    "ex": "The new law is too paternalistic."
   },
   {
    "en": "subtle",
    "uz": "sezilmas, nozik",
    "ex": "The change was very subtle."
   },
   {
    "en": "profitable",
    "uz": "daromadli",
    "ex": "Selling bottled water is very profitable."
   },
   {
    "en": "manky",
    "uz": "iflos (slang)",
    "ex": "The bus stop was manky."
   },
   {
    "en": "ethical",
    "uz": "axloqiy",
    "ex": "Is it ethical to nudge people?"
   },
   {
    "en": "intrusive",
    "uz": "aralashuvchan, bezovta qiluvchi",
    "ex": "Pop-up ads are intrusive."
   },
   {
    "en": "in someone's best interests",
    "uz": "…ning manfaatiga mos",
    "ex": "It's in your best interests to save money."
   }
  ],
  "listen": {
   "title": "Nudges: The secrets of persuasion",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2024/ep-240411",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/240411_6_minute_english_nudges_the_secrets_of_persuasion_download.mp3",
   "questions": [
    {
     "q": "In 2011, what did the council in Woolwich, London paint on shop windows to stop antisocial behaviour?",
     "qUz": "2011-yilda Londonning Woolwich tumani kengashi yomon xulq-atvorning oldini olish uchun doʻkon oynalariga nimaning rasmini chizdirgan?",
     "options": [
      "babies' faces",
      "cute kittens",
      "barking dogs"
     ]
    },
    {
     "q": "Critics say nudging is “paternalistic”. What does that mean?",
     "qUz": "Tanqidchilar “nudging”ni “paternalistic” deyishadi. Bu nimani anglatadi?",
     "options": [
      "making decisions for people instead of letting them decide",
      "very kind and caring",
      "against the law"
     ]
    },
    {
     "q": "What does “autonomy” mean?",
     "qUz": "“Autonomy” nimani anglatadi?",
     "options": [
      "the ability to make your own decisions",
      "a type of car",
      "a machine that works alone"
     ]
    }
   ],
   "words": [
    {
     "en": "profitable",
     "uz": "daromadli"
    },
    {
     "en": "manky",
     "uz": "iflos (slang)"
    },
    {
     "en": "in someone's best interests",
     "uz": "…ning manfaatiga mos"
    },
    {
     "en": "paternalistic",
     "uz": "vasiylik qiluvchi"
    },
    {
     "en": "infantilize",
     "uz": "boladay muomala qilmoq"
    },
    {
     "en": "autonomy",
     "uz": "mustaqillik"
    }
   ]
  },
  "writing": {
   "type": "essay",
   "prompt": "“Governments should use small ‘nudges’ to make people live healthier lives.” Write an essay discussing both sides of this idea and giving your own opinion.",
   "promptUz": "“Hukumatlar odamlarni sogʻlomroq yashashga undash uchun kichik ‘turtki’lardan foydalanishi kerak.” Bu gʻoyaning ikki tomonini muhokama qiluvchi va oʻz fikringizni bildiruvchi insho yozing."
  }
 },
 {
  "n": 4,
  "title": "Detective Stories",
  "open": true,
  "words": [
   {
    "en": "deduce",
    "uz": "xulosa chiqarmoq",
    "ex": "Poirot deduced who the killer was."
   },
   {
    "en": "investigate",
    "uz": "tergov qilmoq",
    "ex": "The police investigated the murder."
   },
   {
    "en": "interrogate",
    "uz": "soʻroq qilmoq",
    "ex": "The detective interrogated every passenger."
   },
   {
    "en": "suspect",
    "uz": "gumon qilmoq",
    "ex": "I suspect the gardener."
   },
   {
    "en": "frame",
    "uz": "tuhmat qilib ayblamoq",
    "ex": "He was framed for a crime he didn't commit."
   },
   {
    "en": "confess",
    "uz": "iqror boʻlmoq",
    "ex": "In the end, she confessed."
   },
   {
    "en": "uncover",
    "uz": "fosh qilmoq",
    "ex": "The journalist uncovered the truth."
   },
   {
    "en": "piece together",
    "uz": "bir butunga keltirmoq",
    "ex": "She pieced together the clues."
   },
   {
    "en": "get away with",
    "uz": "jazosiz qutulmoq",
    "ex": "He almost got away with it."
   },
   {
    "en": "rule out",
    "uz": "istisno qilmoq",
    "ex": "The police ruled out the butler."
   },
   {
    "en": "alibi",
    "uz": "alibi",
    "ex": "Everyone had an alibi."
   },
   {
    "en": "motive",
    "uz": "niyat, sabab",
    "ex": "What was the motive?"
   },
   {
    "en": "culprit",
    "uz": "aybdor",
    "ex": "The culprit was the doctor."
   },
   {
    "en": "whodunnit",
    "uz": "detektiv hikoya",
    "ex": "I love a good whodunnit."
   },
   {
    "en": "clue",
    "uz": "iz, ishora",
    "ex": "The broken watch was the key clue."
   },
   {
    "en": "red herring",
    "uz": "chalgʻituvchi iz",
    "ex": "The letter was just a red herring."
   },
   {
    "en": "foible",
    "uz": "gʻalati odat",
    "ex": "Poirot has many foibles."
   },
   {
    "en": "telltale",
    "uz": "fosh qiluvchi",
    "ex": "There were telltale signs of a fight."
   },
   {
    "en": "perplexed",
    "uz": "dovdirab qolgan",
    "ex": "The police were perplexed."
   },
   {
    "en": "ingenious",
    "uz": "zukko, mohirona",
    "ex": "It was an ingenious plan."
   },
   {
    "en": "far-fetched",
    "uz": "ishonib boʻlmaydigan",
    "ex": "The ending was a bit far-fetched."
   },
   {
    "en": "grind to a halt",
    "uz": "batamom toʻxtab qolmoq",
    "ex": "The train ground to a halt in the snow."
   },
   {
    "en": "must have",
    "uz": "…gan boʻlsa kerak",
    "ex": "He must have known the victim."
   },
   {
    "en": "can't have",
    "uz": "…gan boʻlishi mumkin emas",
    "ex": "She can't have been there."
   },
   {
    "en": "might have",
    "uz": "…gan boʻlishi mumkin",
    "ex": "Someone might have seen the killer."
   }
  ],
  "listen": {
   "title": "The world of Agatha Christie",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2022/ep-220324",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/220324_6min_english_agatha_christie_download.mp3",
   "questions": [
    {
     "q": "Poirot is Agatha Christie's most famous detective. Who is her other famous detective?",
     "qUz": "Puaro – Agata Kristining eng mashhur izquvari. Uning yana bir mashhur izquvari kim?",
     "options": [
      "Miss Marple",
      "Jessica Fletcher",
      "Hetty Wainthropp"
     ]
    },
    {
     "q": "How many copies of Agatha Christie's crime novels have been sold?",
     "qUz": "Agata Kristining detektiv romanlaridan necha nusxa sotilgan?",
     "options": [
      "over 2 billion",
      "about 2 million",
      "about 200 million"
     ]
    },
    {
     "q": "In how many of her books does Hercule Poirot appear?",
     "qUz": "Erkyul Puaro uning nechta kitobida uchraydi?",
     "options": [
      "33",
      "3",
      "103"
     ]
    }
   ],
   "words": [
    {
     "en": "whodunnit",
     "uz": "detektiv hikoya"
    },
    {
     "en": "a grinding halt",
     "uz": "batamom toʻxtash"
    },
    {
     "en": "telltale",
     "uz": "fosh qiluvchi"
    },
    {
     "en": "alibi",
     "uz": "alibi"
    },
    {
     "en": "perplexed",
     "uz": "dovdirab qolgan"
    },
    {
     "en": "foible",
     "uz": "gʻalati odat"
    }
   ]
  },
  "writing": {
   "type": "story",
   "prompt": "Write a short detective story for an English magazine. It must include a crime, at least two clues, a red herring and a surprise ending.",
   "promptUz": "Ingliz tilidagi jurnal uchun qisqa detektiv hikoya yozing. Unda jinoyat, kamida ikkita iz (dalil), chalgʻituvchi iz va kutilmagan yakun boʻlishi shart."
  }
 },
 {
  "n": 5,
  "title": "Old Tech That Won't Die",
  "open": true,
  "words": [
   {
    "en": "outlast",
    "uz": "uzoqroq xizmat qilmoq",
    "ex": "Old Nokia phones outlast modern ones."
   },
   {
    "en": "phase out",
    "uz": "bosqichma-bosqich toʻxtatmoq",
    "ex": "Petrol cars will be phased out."
   },
   {
    "en": "upgrade",
    "uz": "yangilamoq",
    "ex": "It's time to upgrade your phone."
   },
   {
    "en": "refurbish",
    "uz": "yangilab taʼmirlamoq",
    "ex": "They refurbish old laptops and sell them."
   },
   {
    "en": "break down",
    "uz": "buzilib qolmoq",
    "ex": "Our car broke down on the motorway."
   },
   {
    "en": "discard",
    "uz": "tashlab yubormoq",
    "ex": "Don't discard old phones in the bin."
   },
   {
    "en": "tinker with",
    "uz": "kavlashtirmoq (tuzatmoqchi boʻlib)",
    "ex": "He loves tinkering with old radios."
   },
   {
    "en": "stick with",
    "uz": "…dan voz kechmaslik",
    "ex": "I'll stick with my old laptop."
   },
   {
    "en": "wind up",
    "uz": "(prujinani) burab qoʻymoq",
    "ex": "You have to wind up this watch every day."
   },
   {
    "en": "replace",
    "uz": "almashtirmoq",
    "ex": "We replaced the battery."
   },
   {
    "en": "obsolescence",
    "uz": "eskirish",
    "ex": "Fast obsolescence creates e-waste."
   },
   {
    "en": "durability",
    "uz": "chidamlilik",
    "ex": "Durability matters more than design."
   },
   {
    "en": "spare parts",
    "uz": "ehtiyot qismlar",
    "ex": "It's hard to find spare parts for old cars."
   },
   {
    "en": "clockwork",
    "uz": "soat mexanizmi",
    "ex": "The toy runs on clockwork."
   },
   {
    "en": "e-waste",
    "uz": "elektron chiqindi",
    "ex": "E-waste is a growing problem."
   },
   {
    "en": "throwaway culture",
    "uz": "tashlab yuborish madaniyati",
    "ex": "We live in a throwaway culture."
   },
   {
    "en": "verbatim",
    "uz": "soʻzma-soʻz",
    "ex": "He repeated my words verbatim."
   },
   {
    "en": "obsolete",
    "uz": "eskirgan",
    "ex": "Fax machines are almost obsolete."
   },
   {
    "en": "outdated",
    "uz": "eskirgan (modadan chiqqan)",
    "ex": "The software is outdated."
   },
   {
    "en": "robust",
    "uz": "mustahkam",
    "ex": "This laptop is very robust."
   },
   {
    "en": "cutting-edge",
    "uz": "eng zamonaviy",
    "ex": "They use cutting-edge technology."
   },
   {
    "en": "mechanical",
    "uz": "mexanik",
    "ex": "It's a mechanical watch."
   },
   {
    "en": "if it ain't broke, don't fix it",
    "uz": "buzilmagan narsani tuzatma",
    "ex": "Why change the system? If it ain't broke, don't fix it."
   },
   {
    "en": "have something repaired",
    "uz": "birovga tuzattirmoq",
    "ex": "I had my laptop repaired."
   },
   {
    "en": "planned obsolescence",
    "uz": "rejalashtirilgan eskirish",
    "ex": "Some say phones are designed with planned obsolescence."
   }
  ],
  "listen": {
   "title": "Tech that refuses to die",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2024/ep-241017",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/241017_6_minute_english_tech_that_refuses_to_die_download.mp3",
   "questions": [
    {
     "q": "What was the first home computer released in the UK?",
     "qUz": "Buyuk Britaniyada chiqarilgan birinchi uy kompyuteri qaysi edi?",
     "options": [
      "the Sinclair ZX80",
      "the Commodore 64",
      "the BBC Micro"
     ]
    },
    {
     "q": "How long is one night on Venus?",
     "qUz": "Venerada bir tun qancha davom etadi?",
     "options": [
      "about 60 days",
      "about 6 hours",
      "about one year"
     ]
    },
    {
     "q": "NASA's HAR-V rover is powered by…",
     "qUz": "NASAning HAR-V roveri nimadan quvvat oladi?",
     "options": [
      "Venus's winds (clockwork)",
      "solar panels",
      "batteries"
     ]
    }
   ],
   "words": [
    {
     "en": "obsolete",
     "uz": "eskirgan"
    },
    {
     "en": "if it ain't broke, don't fix it",
     "uz": "buzilmagan narsani tuzatma"
    },
    {
     "en": "clockwork",
     "uz": "soat mexanizmi"
    },
    {
     "en": "QWERTY",
     "uz": "standart klaviatura"
    },
    {
     "en": "verbatim",
     "uz": "soʻzma-soʻz"
    },
    {
     "en": "stick with",
     "uz": "…dan voz kechmaslik"
    }
   ]
  },
  "writing": {
   "type": "formal",
   "prompt": "You had your phone repaired at a shop, but a week later it stopped working again. Write a formal email of complaint: explain what you had done, describe the problem now, and say what you want the shop to do.",
   "promptUz": "Telefoningizni ustaxonada taʼmirlatdingiz, lekin bir haftadan keyin u yana ishlamay qoldi. Rasmiy shikoyat emaili yozing: nimani taʼmirlatganingizni tushuntiring, hozirgi muammoni tasvirlang va ustaxona nima qilishini xohlayotganingizni ayting."
  }
 },
 {
  "n": 6,
  "title": "The Future of Work",
  "open": true,
  "words": [
   {
    "en": "automate",
    "uz": "avtomatlashtirmoq",
    "ex": "Many factory jobs have been automated."
   },
   {
    "en": "outsource",
    "uz": "tashqi ijrochiga bermoq",
    "ex": "The company outsources its IT work."
   },
   {
    "en": "reskill",
    "uz": "qayta oʻqitmoq",
    "ex": "Workers will need to reskill."
   },
   {
    "en": "displace",
    "uz": "oʻrnidan siqib chiqarmoq",
    "ex": "AI may displace millions of workers."
   },
   {
    "en": "boost",
    "uz": "oshirmoq",
    "ex": "A shorter week boosted productivity."
   },
   {
    "en": "implement",
    "uz": "joriy qilmoq",
    "ex": "The company implemented a four-day week."
   },
   {
    "en": "predict",
    "uz": "bashorat qilmoq",
    "ex": "Nobody can predict the future perfectly."
   },
   {
    "en": "crop up",
    "uz": "kutilmaganda paydo boʻlmoq",
    "ex": "New jobs will crop up."
   },
   {
    "en": "get rid of",
    "uz": "qutulmoq",
    "ex": "Let's get rid of pointless meetings."
   },
   {
    "en": "adapt",
    "uz": "moslashmoq",
    "ex": "Workers must adapt to new technology."
   },
   {
    "en": "workforce",
    "uz": "ishchi kuchi",
    "ex": "Half the workforce works remotely."
   },
   {
    "en": "productivity",
    "uz": "samaradorlik",
    "ex": "Productivity went up."
   },
   {
    "en": "flexibility",
    "uz": "moslashuvchanlik",
    "ex": "Workers want more flexibility."
   },
   {
    "en": "gig economy",
    "uz": "vaqtinchalik ishlar iqtisodiyoti",
    "ex": "Taxi apps are part of the gig economy."
   },
   {
    "en": "job security",
    "uz": "ish barqarorligi",
    "ex": "Young people worry about job security."
   },
   {
    "en": "trial",
    "uz": "sinov",
    "ex": "The trial lasted six months."
   },
   {
    "en": "track record",
    "uz": "oʻtmishdagi natijalar",
    "ex": "He has a good track record."
   },
   {
    "en": "prediction",
    "uz": "bashorat",
    "ex": "His prediction came true."
   },
   {
    "en": "dystopian",
    "uz": "qorongʻi kelajak haqidagi",
    "ex": "It's a dystopian film about robots."
   },
   {
    "en": "redundant",
    "uz": "ishdan qisqartirilgan; keraksiz",
    "ex": "Hundreds of workers were made redundant."
   },
   {
    "en": "unprecedented",
    "uz": "misli koʻrilmagan",
    "ex": "AI is changing work at an unprecedented speed."
   },
   {
    "en": "come to pass",
    "uz": "roʻy bermoq",
    "ex": "His predictions never came to pass."
   },
   {
    "en": "take something with a pinch of salt",
    "uz": "ishonqiramay qabul qilmoq",
    "ex": "Take his advice with a pinch of salt."
   },
   {
    "en": "will have changed",
    "uz": "oʻzgargan boʻladi",
    "ex": "By 2040, work will have changed completely."
   },
   {
    "en": "work-life balance",
    "uz": "ish va hayot muvozanati",
    "ex": "A good work-life balance is important."
   }
  ],
  "listen": {
   "title": "What is the future of work?",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2024/ep-240201",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/240201_6_minute_english_future_of_work_download.mp3",
   "questions": [
    {
     "q": "In the 2023 UK trial, what percentage of companies planned to keep the four-day working week?",
     "qUz": "2023-yilgi Britaniya sinovida kompaniyalarning necha foizi toʻrt kunlik ish haftasini saqlab qolmoqchi boʻlgan?",
     "options": [
      "92%",
      "52%",
      "72%"
     ]
    },
    {
     "q": "What does “take something with a pinch of salt” mean?",
     "qUz": "“Take something with a pinch of salt” nimani anglatadi?",
     "options": [
      "not completely believe it",
      "add flavour to food",
      "do something slowly"
     ]
    },
    {
     "q": "What does “track record” mean?",
     "qUz": "“Track record” nimani anglatadi?",
     "options": [
      "someone's past achievements and failures",
      "a sports race",
      "a music album"
     ]
    }
   ],
   "words": [
    {
     "en": "take with a pinch of salt",
     "uz": "ishonqiramay qabul qilmoq"
    },
    {
     "en": "track record",
     "uz": "oʻtmishdagi natijalar"
    },
    {
     "en": "come to pass",
     "uz": "roʻy bermoq"
    },
    {
     "en": "dystopian",
     "uz": "qorongʻi kelajakni tasavvur qiluvchi"
    },
    {
     "en": "get rid of",
     "uz": "qutulmoq"
    },
    {
     "en": "crop up",
     "uz": "kutilmaganda paydo boʻlmoq"
    }
   ]
  },
  "writing": {
   "type": "essay",
   "prompt": "“In the future, machines will do most jobs, so young people don't need to go to university.” Write an essay: to what extent do you agree?",
   "promptUz": "“Kelajakda ishlarning koʻpini mashinalar bajaradi, shuning uchun yoshlarga universitetga borish shart emas.” Insho yozing: bunga qay darajada qoʻshilasiz?"
  }
 },
 {
  "n": 7,
  "title": "Advertising Tricks",
  "open": true,
  "words": [
   {
    "en": "promote",
    "uz": "targʻib qilmoq",
    "ex": "Famous players promote the drink."
   },
   {
    "en": "endorse",
    "uz": "(reklamada) tavsiya qilmoq",
    "ex": "The singer endorses a phone brand."
   },
   {
    "en": "target",
    "uz": "moʻljalga olmoq",
    "ex": "These ads target teenagers."
   },
   {
    "en": "upsell",
    "uz": "qimmatroq sotmoq",
    "ex": "They tried to upsell me a bigger phone."
   },
   {
    "en": "exploit",
    "uz": "suiisteʼmol qilmoq",
    "ex": "Some ads exploit our fears."
   },
   {
    "en": "lure",
    "uz": "aldab jalb qilmoq",
    "ex": "Low prices lure customers into the shop."
   },
   {
    "en": "mislead",
    "uz": "chalgʻitmoq",
    "ex": "The advert misled customers."
   },
   {
    "en": "claim",
    "uz": "daʼvo qilmoq",
    "ex": "They claim it's the healthiest drink."
   },
   {
    "en": "entice",
    "uz": "vasvasaga solmoq",
    "ex": "Free gifts entice children."
   },
   {
    "en": "fall for",
    "uz": "aldanib qolmoq",
    "ex": "Don't fall for that trick!"
   },
   {
    "en": "consumer",
    "uz": "isteʼmolchi",
    "ex": "Consumers want low prices."
   },
   {
    "en": "brand loyalty",
    "uz": "brendga sodiqlik",
    "ex": "Apple has strong brand loyalty."
   },
   {
    "en": "mental shortcut",
    "uz": "fikriy qisqa yoʻl",
    "ex": "Brands are mental shortcuts."
   },
   {
    "en": "basket spend",
    "uz": "bir xarid summasi",
    "ex": "Shops want to increase basket spend."
   },
   {
    "en": "impulse purchase",
    "uz": "oʻylamay qilingan xarid",
    "ex": "Sweets at the checkout are impulse purchases."
   },
   {
    "en": "marketing campaign",
    "uz": "marketing kampaniyasi",
    "ex": "The marketing campaign was a huge success."
   },
   {
    "en": "nudge theory",
    "uz": "turtki nazariyasi",
    "ex": "Shops use nudge theory to sell more."
   },
   {
    "en": "persuasive",
    "uz": "ishonarli",
    "ex": "The advert was very persuasive."
   },
   {
    "en": "misleading",
    "uz": "chalgʻituvchi",
    "ex": "The label is misleading."
   },
   {
    "en": "irresistible",
    "uz": "chidab boʻlmas",
    "ex": "The offer was irresistible."
   },
   {
    "en": "judged",
    "uz": "baholangan",
    "ex": "People hate feeling judged."
   },
   {
    "en": "subliminal",
    "uz": "ongosti",
    "ex": "Subliminal messages are banned in many countries."
   },
   {
    "en": "think outside the box",
    "uz": "ijodiy fikrlamoq",
    "ex": "Good ads think outside the box."
   },
   {
    "en": "model behaviour",
    "uz": "namuna koʻrsatmoq",
    "ex": "Influencers model behaviour for young people."
   },
   {
    "en": "too good to be true",
    "uz": "ishonib boʻlmaydigan darajada yaxshi",
    "ex": "If an offer looks too good to be true, it probably is."
   }
  ],
  "listen": {
   "title": "How advertisers make us spend money",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2026/ep-260611",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/260611_6_minute_english_how_advertisers_make_us_spend_money_download.mp3",
   "questions": [
    {
     "q": "What is the name of the theory that says people respond to small prompts?",
     "qUz": "Odamlar kichik turtkilarga javob beradi, degan nazariya qanday nomlanadi?",
     "options": [
      "nudge theory",
      "push theory",
      "pull theory"
     ]
    },
    {
     "q": "What does “upsell” mean?",
     "qUz": "“Upsell” nimani anglatadi?",
     "options": [
      "sell extra or more expensive products",
      "sell at a lower price",
      "buy something back"
     ]
    },
    {
     "q": "What does “basket spend” mean?",
     "qUz": "“Basket spend” nimani anglatadi?",
     "options": [
      "the money spent in one transaction",
      "the price of a basket",
      "a weekly salary"
     ]
    }
   ],
   "words": [
    {
     "en": "mental shortcut",
     "uz": "fikriy qisqa yoʻl"
    },
    {
     "en": "judged",
     "uz": "baholanayotgandek his qilish"
    },
    {
     "en": "upsell",
     "uz": "qimmatroq sotish"
    },
    {
     "en": "basket spend",
     "uz": "bir xarid summasi"
    },
    {
     "en": "think outside the box",
     "uz": "ijodiy fikrlamoq"
    },
    {
     "en": "model (behaviour)",
     "uz": "namuna koʻrsatmoq"
    }
   ]
  },
  "writing": {
   "type": "article",
   "prompt": "Write an article for a teen magazine called “How adverts trick us into spending money”. Describe three tricks, report what experts say about them, and give readers advice.",
   "promptUz": "Oʻsmirlar jurnali uchun “Reklamalar bizni qanday aldab pul sarflatadi” nomli maqola yozing. Uchta hiylani tasvirlang, mutaxassislar ular haqida nima deyishini yetkazing va oʻquvchilarga maslahat bering."
  }
 },
 {
  "n": 8,
  "title": "Reading and the Brain",
  "open": true,
  "words": [
   {
    "en": "skim",
    "uz": "koʻz yugurtirmoq",
    "ex": "Skim the article first."
   },
   {
    "en": "scan",
    "uz": "kerakli joyni izlab oʻqimoq",
    "ex": "Scan the page for dates."
   },
   {
    "en": "absorb",
    "uz": "oʻzlashtirmoq",
    "ex": "Children absorb information quickly."
   },
   {
    "en": "decode",
    "uz": "(matnni) yechmoq",
    "ex": "Young readers decode words letter by letter."
   },
   {
    "en": "co-opt",
    "uz": "oʻz maqsadiga jalb qilmoq",
    "ex": "Reading co-opts parts of the brain used for vision."
   },
   {
    "en": "rewire",
    "uz": "qayta shakllantirmoq",
    "ex": "Learning to read rewires the brain."
   },
   {
    "en": "retain",
    "uz": "xotirada saqlamoq",
    "ex": "We retain more when we read on paper."
   },
   {
    "en": "stimulate",
    "uz": "ragʻbatlantirmoq",
    "ex": "Good books stimulate the imagination."
   },
   {
    "en": "lose yourself in",
    "uz": "(kitobga) berilib ketmoq",
    "ex": "I lose myself in fantasy novels."
   },
   {
    "en": "process",
    "uz": "qayta ishlamoq",
    "ex": "The brain processes words very fast."
   },
   {
    "en": "literacy",
    "uz": "savodxonlik",
    "ex": "Literacy changes people's lives."
   },
   {
    "en": "circuit",
    "uz": "zanjir",
    "ex": "Reading builds new circuits in the brain."
   },
   {
    "en": "attention span",
    "uz": "diqqat davomiyligi",
    "ex": "Short videos shorten our attention span."
   },
   {
    "en": "comprehension",
    "uz": "tushunish",
    "ex": "Reading on paper improves comprehension."
   },
   {
    "en": "neuroscience",
    "uz": "neyrofan",
    "ex": "Neuroscience studies the brain."
   },
   {
    "en": "empathy",
    "uz": "hamdardlik",
    "ex": "Reading stories builds empathy."
   },
   {
    "en": "imagination",
    "uz": "tasavvur",
    "ex": "Books grow your imagination."
   },
   {
    "en": "dedicated",
    "uz": "maxsus moʻljallangan",
    "ex": "There's no dedicated reading area in the brain."
   },
   {
    "en": "inevitably",
    "uz": "muqarrar ravishda",
    "ex": "Inevitably, screens change how we read."
   },
   {
    "en": "intricate",
    "uz": "murakkab, nozik",
    "ex": "Chinese characters are intricate."
   },
   {
    "en": "in-depth",
    "uz": "chuqur",
    "ex": "It's an in-depth article."
   },
   {
    "en": "digital",
    "uz": "raqamli",
    "ex": "Digital books are cheaper."
   },
   {
    "en": "bookworm",
    "uz": "kitobxon",
    "ex": "My sister is a real bookworm."
   },
   {
    "en": "page-turner",
    "uz": "qoʻydan qoʻymay oʻqiladigan kitob",
    "ex": "That novel is a real page-turner."
   },
   {
    "en": "can't put it down",
    "uz": "qoʻyib boʻlmaydi (kitobni)",
    "ex": "The story is so good that I can't put it down."
   }
  ],
  "listen": {
   "title": "How reading shapes your brain",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2026/ep-260514",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/260514_6_minute_english_how_reading_shapes_your_brain_download.mp3",
   "questions": [
    {
     "q": "How many words does Marcel Proust's very long novel contain?",
     "qUz": "Marsel Prustning juda uzun romanida nechta soʻz bor?",
     "options": [
      "about 1.3 million",
      "about 130,000",
      "about 13 million"
     ]
    },
    {
     "q": "The book has one very long sentence. How many words does it have?",
     "qUz": "Kitobda bitta juda uzun gap bor. Unda nechta soʻz bor?",
     "options": [
      "over 900",
      "over 90",
      "over 9,000"
     ]
    },
    {
     "q": "What does “intricate” mean?",
     "qUz": "“Intricate” nimani anglatadi?",
     "options": [
      "having lots of detail",
      "very easy",
      "very old"
     ]
    }
   ],
   "words": [
    {
     "en": "natural",
     "uz": "tugʻma, tabiiy"
    },
    {
     "en": "dedicated",
     "uz": "maxsus moʻljallangan"
    },
    {
     "en": "co-opt",
     "uz": "oʻz maqsadiga jalb qilmoq"
    },
    {
     "en": "circuit",
     "uz": "zanjir (miyada)"
    },
    {
     "en": "inevitably",
     "uz": "muqarrar ravishda"
    },
    {
     "en": "intricate",
     "uz": "murakkab, nozik"
    }
   ]
  },
  "writing": {
   "type": "essay",
   "prompt": "“Young people should read books on paper, not on screens.” Write an essay discussing the advantages of both and giving your own opinion.",
   "promptUz": "“Yoshlar kitobni ekrandan emas, qogʻozdan oʻqishi kerak.” Ikkalasining afzalliklarini muhokama qiluvchi va oʻz fikringizni bildiruvchi insho yozing."
  }
 },
 {
  "n": 9,
  "title": "Saving Water",
  "open": true,
  "words": [
   {
    "en": "conserve",
    "uz": "tejamoq, saqlamoq",
    "ex": "We must conserve water."
   },
   {
    "en": "irrigate",
    "uz": "sugʻormoq",
    "ex": "Farmers irrigate their fields."
   },
   {
    "en": "drain",
    "uz": "quritmoq, suvini chiqarmoq",
    "ex": "The rivers were drained for cotton."
   },
   {
    "en": "evaporate",
    "uz": "bugʻlanmoq",
    "ex": "Water evaporates quickly in the heat."
   },
   {
    "en": "soak up",
    "uz": "shimib olmoq",
    "ex": "The clay soaks up water like a sponge."
   },
   {
    "en": "cling",
    "uz": "yopishmoq",
    "ex": "The clay clings to the sand."
   },
   {
    "en": "kick-start",
    "uz": "tez boshlab yubormoq",
    "ex": "The project kick-started farming in the desert."
   },
   {
    "en": "manipulate",
    "uz": "mohirlik bilan boshqarmoq",
    "ex": "They manipulate the soil to hold water."
   },
   {
    "en": "deplete",
    "uz": "(zaxirani) tugatmoq",
    "ex": "We are depleting our water supplies."
   },
   {
    "en": "restore",
    "uz": "tiklamoq",
    "ex": "Can we restore the Aral Sea?"
   },
   {
    "en": "drought",
    "uz": "qurgʻoqchilik",
    "ex": "The drought destroyed the harvest."
   },
   {
    "en": "scarcity",
    "uz": "tanqislik",
    "ex": "Water scarcity is a global problem."
   },
   {
    "en": "irrigation",
    "uz": "sugʻorish",
    "ex": "Cotton needs a lot of irrigation."
   },
   {
    "en": "reservoir",
    "uz": "suv ombori",
    "ex": "The reservoir is almost empty."
   },
   {
    "en": "desertification",
    "uz": "choʻllanish",
    "ex": "Desertification is spreading."
   },
   {
    "en": "harvest",
    "uz": "hosil",
    "ex": "This year's harvest was poor."
   },
   {
    "en": "innovation",
    "uz": "innovatsiya",
    "ex": "It's a simple but clever innovation."
   },
   {
    "en": "down the line",
    "uz": "kelajakda",
    "ex": "Problems might appear down the line."
   },
   {
    "en": "sustainable",
    "uz": "barqaror",
    "ex": "We need sustainable farming."
   },
   {
    "en": "arid",
    "uz": "qurgʻoqchil",
    "ex": "Much of Central Asia is arid."
   },
   {
    "en": "scarce",
    "uz": "kamyob",
    "ex": "Water is scarce in summer."
   },
   {
    "en": "long-term",
    "uz": "uzoq muddatli",
    "ex": "What are the long-term effects?"
   },
   {
    "en": "only time will tell",
    "uz": "vaqt koʻrsatadi",
    "ex": "Will it work? Only time will tell."
   },
   {
    "en": "it is believed that",
    "uz": "…deb hisoblanadi",
    "ex": "It is believed that the method is safe."
   },
   {
    "en": "is said to",
    "uz": "…ekan (deyishadi)",
    "ex": "The lake is said to have been huge."
   }
  ],
  "listen": {
   "title": "Saving water in the driest place on Earth",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2024/ep-240919",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/240919_6_minute_english_saving_water__in_the_driest_place_on_earth_download.mp3",
   "questions": [
    {
     "q": "What is a modern use for clay, according to the quiz?",
     "qUz": "Viktorinaga koʻra, loyning zamonaviy qoʻllanishlaridan biri qaysi?",
     "options": [
      "smoothing the skin on your face",
      "curing headaches",
      "digesting food"
     ]
    },
    {
     "q": "What does Ole's team's liquid clay do to sandy desert soil?",
     "qUz": "Ole jamoasining suyuq loyi qumli choʻl tuprogʻiga qanday taʼsir qiladi?",
     "options": [
      "turns it into a sponge that holds water",
      "turns it into glass",
      "makes it hard like concrete"
     ]
    },
    {
     "q": "What does “only time will tell” mean?",
     "qUz": "“Only time will tell” nimani anglatadi?",
     "options": [
      "we won't know the results until the future",
      "time is very important",
      "it's very late"
     ]
    }
   ],
   "words": [
    {
     "en": "drain",
     "uz": "suvini chiqarmoq"
    },
    {
     "en": "cling",
     "uz": "yopishib olmoq"
    },
    {
     "en": "kick-start",
     "uz": "tez boshlab yubormoq"
    },
    {
     "en": "manipulate",
     "uz": "mohirlik bilan boshqarmoq"
    },
    {
     "en": "down the line",
     "uz": "kelajakda"
    },
    {
     "en": "only time will tell",
     "uz": "vaqt koʻrsatadi"
    }
   ]
  },
  "writing": {
   "type": "report",
   "prompt": "Your town council wants ideas to save water. Write a report: describe how water is wasted in your town or school, and make three recommendations. Use headings.",
   "promptUz": "Shahar kengashi suvni tejash boʻyicha gʻoyalar soʻrayapti. Hisobot yozing: shahringiz yoki maktabingizda suv qanday isrof boʻlishini tasvirlang va uchta tavsiya bering. Sarlavhalardan foydalaning."
  }
 },
 {
  "n": 10,
  "title": "Happy and Unhappy at Work",
  "open": true,
  "words": [
   {
    "en": "burn out",
    "uz": "ruhan charchab qolmoq",
    "ex": "If you work too hard, you'll burn out."
   },
   {
    "en": "resign",
    "uz": "ishdan ketmoq",
    "ex": "He resigned after ten years."
   },
   {
    "en": "hand in your notice",
    "uz": "ishdan ketish arizasini bermoq",
    "ex": "She handed in her notice on Monday."
   },
   {
    "en": "get promoted",
    "uz": "lavozimi oshmoq",
    "ex": "He got promoted to manager."
   },
   {
    "en": "delegate",
    "uz": "vazifani boshqalarga bermoq",
    "ex": "A good boss knows how to delegate."
   },
   {
    "en": "juggle",
    "uz": "bir vaqtda eplamoq",
    "ex": "She juggles work and family."
   },
   {
    "en": "micromanage",
    "uz": "mayda-chuydagacha nazorat qilmoq",
    "ex": "My boss micromanages everything."
   },
   {
    "en": "commute",
    "uz": "ishga qatnamoq",
    "ex": "I commute for an hour every day."
   },
   {
    "en": "overwork",
    "uz": "haddan ziyod ishlamoq",
    "ex": "Many doctors are overworked."
   },
   {
    "en": "negotiate",
    "uz": "kelishmoq, muzokara qilmoq",
    "ex": "She negotiated a higher salary."
   },
   {
    "en": "burnout",
    "uz": "ruhiy charchoq",
    "ex": "Burnout is common among teachers."
   },
   {
    "en": "workload",
    "uz": "ish hajmi",
    "ex": "My workload is too heavy."
   },
   {
    "en": "presenteeism",
    "uz": "kasal holda ishga kelish",
    "ex": "Presenteeism doesn't help anyone."
   },
   {
    "en": "job satisfaction",
    "uz": "ishdan qoniqish",
    "ex": "Job satisfaction matters more than money."
   },
   {
    "en": "colleague",
    "uz": "hamkasb",
    "ex": "My colleagues are very friendly."
   },
   {
    "en": "deadline",
    "uz": "oxirgi muddat",
    "ex": "We missed the deadline."
   },
   {
    "en": "demanding",
    "uz": "ogʻir, talabchan",
    "ex": "Nursing is a demanding job."
   },
   {
    "en": "rewarding",
    "uz": "mamnuniyat beruvchi",
    "ex": "Teaching is a rewarding job."
   },
   {
    "en": "win-win",
    "uz": "ikki tomonga foydali",
    "ex": "It's a win-win situation."
   },
   {
    "en": "flexible",
    "uz": "moslashuvchan",
    "ex": "I'd like flexible working hours."
   },
   {
    "en": "breathe down someone's neck",
    "uz": "ensasida turmoq",
    "ex": "My boss is always breathing down my neck."
   },
   {
    "en": "take on",
    "uz": "oʻz zimmasiga olmoq",
    "ex": "I took on too many tasks."
   },
   {
    "en": "call in sick",
    "uz": "kasalligini aytib ishga chiqmaslik",
    "ex": "He called in sick on Monday."
   },
   {
    "en": "climb the career ladder",
    "uz": "martaba pogʻonasidan koʻtarilmoq",
    "ex": "She climbed the career ladder quickly."
   },
   {
    "en": "workaholic",
    "uz": "ishga berilib ketgan odam",
    "ex": "My dad is a workaholic."
   }
  ],
  "listen": {
   "title": "Are you unhappy at work?",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2023/ep-230817",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/230817_6_minute_english_unhappy_at_work_download.mp3",
   "questions": [
    {
     "q": "According to a Forbes survey, what was voted the worst job in the UK?",
     "qUz": "Forbes soʻroviga koʻra, Buyuk Britaniyada eng yomon ish deb qaysi kasb tanlangan?",
     "options": [
      "call centre worker",
      "bartender",
      "traffic warden"
     ]
    },
    {
     "q": "What is “presenteeism”?",
     "qUz": "“Presenteeism” nima?",
     "options": [
      "going to work when ill or staying late to look hard-working",
      "being present at school",
      "giving presents to colleagues"
     ]
    },
    {
     "q": "What is “burnout”?",
     "qUz": "“Burnout” nima?",
     "options": [
      "having no energy because of working too hard",
      "a kitchen fire",
      "a short holiday"
     ]
    }
   ],
   "words": [
    {
     "en": "burnout",
     "uz": "ruhiy charchoq"
    },
    {
     "en": "deadline",
     "uz": "oxirgi muddat"
    },
    {
     "en": "breathe down someone's neck",
     "uz": "ensasida turmoq"
    },
    {
     "en": "presenteeism",
     "uz": "kasal boʻlsa ham ishga kelish"
    },
    {
     "en": "work-life balance",
     "uz": "ish va hayot muvozanati"
    },
    {
     "en": "win-win",
     "uz": "ikki tomonga foydali"
    }
   ]
  },
  "writing": {
   "type": "article",
   "prompt": "A careers website for young people asks: “What would your dream job be like?” Write an article describing the job, the working conditions you would want, and what would make you unhappy at work.",
   "promptUz": "Yoshlar uchun kasb sayti soʻrayapti: “Orzuingizdagi ish qanday boʻlardi?” Shu ishni, siz xohlagan ish sharoitlarini va ishda sizni nima baxtsiz qilishini tasvirlovchi maqola yozing."
  }
 },
 {
  "n": 11,
  "title": "Noisy and Quiet Cities",
  "open": true,
  "words": [
   {
    "en": "soundproof",
    "uz": "tovushdan himoyalamoq",
    "ex": "We soundproofed the bedroom."
   },
   {
    "en": "drown out",
    "uz": "(ovozni) bosib ketmoq",
    "ex": "The traffic drowned out our voices."
   },
   {
    "en": "muffle",
    "uz": "(ovozni) boʻgʻmoq",
    "ex": "Thick curtains muffle the noise."
   },
   {
    "en": "tolerate",
    "uz": "chidamoq",
    "ex": "I can't tolerate loud music at night."
   },
   {
    "en": "handle",
    "uz": "eplamoq",
    "ex": "How do you handle the noise?"
   },
   {
    "en": "pedestrianise",
    "uz": "piyodalar uchun qilmoq",
    "ex": "The city pedestrianised the old street."
   },
   {
    "en": "regenerate",
    "uz": "qayta jonlantirmoq",
    "ex": "They regenerated the old factory area."
   },
   {
    "en": "relocate",
    "uz": "koʻchib oʻtmoq",
    "ex": "The family relocated to a quieter area."
   },
   {
    "en": "dress loud",
    "uz": "yorqin kiyinmoq",
    "ex": "Some people like to dress loud."
   },
   {
    "en": "enforce",
    "uz": "majburan joriy qilmoq",
    "ex": "The police enforce the noise rules."
   },
   {
    "en": "congestion",
    "uz": "tirbandlik",
    "ex": "Congestion is terrible in the morning."
   },
   {
    "en": "urban",
    "uz": "shaharga oid",
    "ex": "Urban life is fast and noisy."
   },
   {
    "en": "decibel",
    "uz": "detsibel",
    "ex": "Traffic noise is about 85 decibels."
   },
   {
    "en": "noise pollution",
    "uz": "shovqin ifloslanishi",
    "ex": "Noise pollution affects our health."
   },
   {
    "en": "green space",
    "uz": "yashil hudud",
    "ex": "Cities need more green spaces."
   },
   {
    "en": "art installation",
    "uz": "art-installyatsiya",
    "ex": "There's a new art installation in the square."
   },
   {
    "en": "infrastructure",
    "uz": "infratuzilma",
    "ex": "The city's infrastructure is old."
   },
   {
    "en": "urban planning",
    "uz": "shaharsozlik",
    "ex": "Good urban planning reduces noise."
   },
   {
    "en": "residents",
    "uz": "aholi (yashovchilar)",
    "ex": "Residents complained about the noise."
   },
   {
    "en": "counterintuitive",
    "uz": "kutilmagan",
    "ex": "It's counterintuitive, but some sounds make us calmer."
   },
   {
    "en": "squeaky",
    "uz": "gʻichirlaydigan",
    "ex": "The old door is squeaky."
   },
   {
    "en": "overcrowded",
    "uz": "odam gavjum",
    "ex": "The metro is overcrowded at 8 am."
   },
   {
    "en": "deafening",
    "uz": "quloqni qomatga keltiradigan",
    "ex": "The music was deafening."
   },
   {
    "en": "tranquil",
    "uz": "sokin, osuda",
    "ex": "The garden is tranquil."
   },
   {
    "en": "whose",
    "uz": "kimning",
    "ex": "The man whose car alarm rang all night apologised."
   }
  ],
  "listen": {
   "title": "Making cities feel quieter",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2026/ep-260521",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/260521_6_minute_english_making_cities_feel_quieter_download.mp3",
   "questions": [
    {
     "q": "How many decibels is the sound of a whisper?",
     "qUz": "Shivirlash ovozi necha detsibel?",
     "options": [
      "30 decibels",
      "3 decibels",
      "13 decibels"
     ]
    },
    {
     "q": "What does “counterintuitive” mean?",
     "qUz": "“Counterintuitive” nimani anglatadi?",
     "options": [
      "happening differently from what you would expect",
      "very loud",
      "very clever"
     ]
    },
    {
     "q": "What does “dress loud” mean?",
     "qUz": "“Dress loud” nimani anglatadi?",
     "options": [
      "wear bright, bold clothes",
      "shout a lot",
      "wear headphones"
     ]
    }
   ],
   "words": [
    {
     "en": "decibel",
     "uz": "detsibel"
    },
    {
     "en": "dress loud",
     "uz": "yorqin kiyinmoq"
    },
    {
     "en": "handle (a problem)",
     "uz": "eplamoq"
    },
    {
     "en": "art installation",
     "uz": "art-installyatsiya"
    },
    {
     "en": "squeaky",
     "uz": "gʻichirlaydigan"
    },
    {
     "en": "counterintuitive",
     "uz": "kutilmagan, mantiqqa zid tuyuladigan"
    }
   ]
  },
  "writing": {
   "type": "report",
   "prompt": "Write a report for your local hokimiyat about noise in your neighbourhood. Describe the main sources of noise, how they affect residents, and recommend solutions. Use headings.",
   "promptUz": "Mahallangizdagi shovqin haqida mahalliy hokimiyat uchun hisobot yozing. Shovqinning asosiy manbalarini, ular aholiga qanday taʼsir qilishini tasvirlang va yechimlarni tavsiya qiling. Sarlavhalardan foydalaning."
  }
 },
 {
  "n": 12,
  "title": "Table Manners Around the World",
  "open": true,
  "words": [
   {
    "en": "offend",
    "uz": "xafa qilmoq",
    "ex": "Refusing food can offend the host."
   },
   {
    "en": "insult",
    "uz": "haqorat qilmoq",
    "ex": "He didn't mean to insult anyone."
   },
   {
    "en": "reciprocate",
    "uz": "javob qaytarmoq (xuddi shunday)",
    "ex": "If someone invites you, you should reciprocate."
   },
   {
    "en": "host",
    "uz": "mezbonlik qilmoq",
    "ex": "We hosted a dinner for our neighbours."
   },
   {
    "en": "toast",
    "uz": "qadah koʻtarmoq",
    "ex": "We toasted the bride and groom."
   },
   {
    "en": "clink glasses",
    "uz": "qadah urishtirmoq",
    "ex": "We clinked glasses and said “cheers”."
   },
   {
    "en": "slurp",
    "uz": "shopillatib ichmoq",
    "ex": "Don't slurp your soup."
   },
   {
    "en": "burp",
    "uz": "kekirmoq",
    "ex": "In some countries, burping is a compliment."
   },
   {
    "en": "frown upon",
    "uz": "yomon koʻrmoq, maʼqullamaslik",
    "ex": "Using phones at the table is frowned upon."
   },
   {
    "en": "adhere to",
    "uz": "rioya qilmoq",
    "ex": "Guests should adhere to local customs."
   },
   {
    "en": "etiquette",
    "uz": "odob qoidalari",
    "ex": "Dining etiquette varies from country to country."
   },
   {
    "en": "hospitality",
    "uz": "mehmondoʻstlik",
    "ex": "Uzbek hospitality is famous."
   },
   {
    "en": "custom",
    "uz": "urf-odat",
    "ex": "It's a local custom to take off your shoes."
   },
   {
    "en": "cutlery",
    "uz": "vilka-pichoq",
    "ex": "Put the cutlery on the left."
   },
   {
    "en": "dos and don'ts",
    "uz": "qilish va qilmaslik kerak boʻlgan ishlar",
    "ex": "Learn the dos and don'ts before you visit."
   },
   {
    "en": "first impression",
    "uz": "birinchi taassurot",
    "ex": "Table manners create a first impression."
   },
   {
    "en": "cultural norm",
    "uz": "madaniy meʼyor",
    "ex": "Eating with your hands is a cultural norm here."
   },
   {
    "en": "faux pas",
    "uz": "nojoʻya xatti-harakat",
    "ex": "Pointing with chopsticks is a faux pas."
   },
   {
    "en": "picky",
    "uz": "injiq",
    "ex": "My brother is a picky eater."
   },
   {
    "en": "a no-no",
    "uz": "mumkin boʻlmagan narsa",
    "ex": "Putting bread upside down is a no-no."
   },
   {
    "en": "courteous",
    "uz": "xushmuomala",
    "ex": "He was courteous to everyone."
   },
   {
    "en": "inappropriate",
    "uz": "nomaqbul",
    "ex": "Loud jokes at dinner are inappropriate."
   },
   {
    "en": "whereas",
    "uz": "holbuki",
    "ex": "I like spicy food, whereas my sister doesn't."
   },
   {
    "en": "even though",
    "uz": "garchi",
    "ex": "Even though I was full, I ate more."
   },
   {
    "en": "nevertheless",
    "uz": "shunga qaramay",
    "ex": "It was strange. Nevertheless, I tried it."
   }
  ],
  "listen": {
   "title": "Do you have good dining etiquette?",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2025/ep-251120",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/251120_6_minute_english_do_you_have_good_dining_etiquette_download.mp3",
   "questions": [
    {
     "q": "What was the most common complaint from listeners about eating manners in their country?",
     "qUz": "Tinglovchilar oʻz mamlakatidagi ovqatlanish odatlari haqida eng koʻp nimadan shikoyat qilishgan?",
     "options": [
      "people eating noisily",
      "people eating with their hands",
      "people burping at the table"
     ]
    },
    {
     "q": "What does “a no-no” mean?",
     "qUz": "“A no-no” nimani anglatadi?",
     "options": [
      "something socially unacceptable",
      "a double “no” answer",
      "something very good"
     ]
    },
    {
     "q": "What does “clink glasses” mean?",
     "qUz": "“Clink glasses” nimani anglatadi?",
     "options": [
      "touch glasses together as a friendly gesture",
      "break glasses",
      "wash glasses"
     ]
    }
   ],
   "words": [
    {
     "en": "dos and don'ts",
     "uz": "qilish va qilmaslik kerak boʻlgan ishlar"
    },
    {
     "en": "first impression",
     "uz": "birinchi taassurot"
    },
    {
     "en": "picky",
     "uz": "injiq"
    },
    {
     "en": "clink glasses",
     "uz": "qadah urishtirmoq"
    },
    {
     "en": "toast",
     "uz": "qadah soʻzi"
    },
    {
     "en": "a no-no",
     "uz": "mumkin emas narsa"
    }
   ]
  },
  "writing": {
   "type": "email",
   "prompt": "An English friend is coming to stay with your family in Uzbekistan. Write an email: invite them to a family dinner, explain the most important table manners and customs, and tell them what they shouldn't do.",
   "promptUz": "Ingliz doʻstingiz Oʻzbekistonga kelib, oilangiznikida turmoqchi. Email yozing: uni oilaviy kechki ovqatga taklif qiling, eng muhim dasturxon odoblari va urf-odatlarni tushuntiring hamda nima qilmasligi kerakligini ayting."
  }
 },
 {
  "n": 13,
  "title": "Fair Play and Doping",
  "open": true,
  "words": [
   {
    "en": "cheat",
    "uz": "aldamoq, firibgarlik qilmoq",
    "ex": "Athletes who cheat should be punished."
   },
   {
    "en": "ban",
    "uz": "taqiqlamoq",
    "ex": "He was banned for four years."
   },
   {
    "en": "suspend",
    "uz": "vaqtincha chetlatmoq",
    "ex": "She was suspended from the team."
   },
   {
    "en": "strip of",
    "uz": "…dan mahrum qilmoq",
    "ex": "He was stripped of his medals."
   },
   {
    "en": "test positive",
    "uz": "testi ijobiy chiqmoq",
    "ex": "Two players tested positive for drugs."
   },
   {
    "en": "enhance",
    "uz": "kuchaytirmoq",
    "ex": "These drugs enhance strength."
   },
   {
    "en": "normalise",
    "uz": "oddiy holga aylantirmoq",
    "ex": "We shouldn't normalise cheating."
   },
   {
    "en": "cross the line",
    "uz": "chegaradan oshmoq",
    "ex": "Using drugs crosses the line."
   },
   {
    "en": "set an example",
    "uz": "namuna boʻlmoq",
    "ex": "Stars should set a good example."
   },
   {
    "en": "be caught out",
    "uz": "qoʻlga tushmoq",
    "ex": "He was finally caught out in 2012."
   },
   {
    "en": "doping",
    "uz": "doping",
    "ex": "Doping ruins the spirit of sport."
   },
   {
    "en": "integrity",
    "uz": "halollik",
    "ex": "Sport needs integrity."
   },
   {
    "en": "reputation",
    "uz": "obroʻ",
    "ex": "The scandal ruined his reputation."
   },
   {
    "en": "scandal",
    "uz": "janjal, mojaro",
    "ex": "It was the biggest scandal in cycling."
   },
   {
    "en": "performance-enhancing drugs",
    "uz": "natijani oshiruvchi dorilar",
    "ex": "Performance-enhancing drugs are banned."
   },
   {
    "en": "level playing field",
    "uz": "teng sharoit",
    "ex": "Rules create a level playing field."
   },
   {
    "en": "regulation",
    "uz": "qoida, tartibga solish",
    "ex": "We need stricter regulation."
   },
   {
    "en": "divisive",
    "uz": "bahsli, boʻluvchi",
    "ex": "The new games are divisive."
   },
   {
    "en": "consecutive",
    "uz": "ketma-ket",
    "ex": "He won seven consecutive races."
   },
   {
    "en": "controversial",
    "uz": "munozarali",
    "ex": "It was a controversial decision."
   },
   {
    "en": "unfair advantage",
    "uz": "nohaq ustunlik",
    "ex": "Drugs give an unfair advantage."
   },
   {
    "en": "it's fair to say",
    "uz": "aytish oʻrinliki",
    "ex": "It's fair to say most fans were angry."
   },
   {
    "en": "should have",
    "uz": "…ishi kerak edi",
    "ex": "He should have told the truth."
   },
   {
    "en": "needn't have",
    "uz": "…ishi shart emas edi",
    "ex": "You needn't have bought it."
   },
   {
    "en": "what's the point?",
    "uz": "nima keragi bor?",
    "ex": "If you cheat to win, what's the point?"
   }
  ],
  "listen": {
   "title": "The Enhanced Games",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2026/ep-260730",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/260730_6_minute_english_the_enhanced_games_download.mp3",
   "questions": [
    {
     "q": "How many times did Lance Armstrong win the Tour de France before he was caught doping?",
     "qUz": "Lens Armstrong doping bilan qoʻlga tushgunicha “Tur de Frans”da necha marta gʻolib boʻlgan?",
     "options": [
      "seven",
      "five",
      "six"
     ]
    },
    {
     "q": "Between which years did he win?",
     "qUz": "U qaysi yillar oraligʻida gʻolib boʻlgan?",
     "options": [
      "1999 and 2005",
      "1990 and 1996",
      "2005 and 2011"
     ]
    },
    {
     "q": "What does “divisive” mean?",
     "qUz": "“Divisive” nimani anglatadi?",
     "options": [
      "causing disagreement between people",
      "very fast",
      "easy to understand"
     ]
    }
   ],
   "words": [
    {
     "en": "doping",
     "uz": "doping"
    },
    {
     "en": "it's fair to say",
     "uz": "aytish oʻrinliki"
    },
    {
     "en": "divisive",
     "uz": "bahs-munozarali"
    },
    {
     "en": "cross the line",
     "uz": "chegaradan oshmoq"
    },
    {
     "en": "set a good/bad example",
     "uz": "yaxshi/yomon namuna boʻlmoq"
    },
    {
     "en": "normalise",
     "uz": "oddiy holga aylantirmoq"
    }
   ]
  },
  "writing": {
   "type": "essay",
   "prompt": "“Athletes caught using banned drugs should be banned from sport for life.” Write an essay: to what extent do you agree?",
   "promptUz": "“Taqiqlangan dori ishlatgani aniqlangan sportchilar sportdan umrbod chetlatilishi kerak.” Insho yozing: bunga qay darajada qoʻshilasiz?"
  }
 },
 {
  "n": 14,
  "title": "Following Your Dreams",
  "open": true,
  "words": [
   {
    "en": "aspire",
    "uz": "intilmoq",
    "ex": "He aspires to play for the national team."
   },
   {
    "en": "pursue",
    "uz": "ortidan quvmoq, intilmoq",
    "ex": "She decided to pursue a career in music."
   },
   {
    "en": "fulfil",
    "uz": "amalga oshirmoq",
    "ex": "He fulfilled his dream of becoming a pilot."
   },
   {
    "en": "accomplish",
    "uz": "erishmoq, uddalamoq",
    "ex": "You can accomplish anything with hard work."
   },
   {
    "en": "give up on",
    "uz": "…dan voz kechmoq",
    "ex": "Never give up on your dreams."
   },
   {
    "en": "conquer",
    "uz": "zabt etmoq, yengmoq",
    "ex": "She conquered her fear of flying."
   },
   {
    "en": "struggle with",
    "uz": "…bilan qiynalmoq",
    "ex": "I struggle with motivation in winter."
   },
   {
    "en": "take the plunge",
    "uz": "jurʼat qilmoq, tavakkal qilmoq",
    "ex": "He finally took the plunge and started his own business."
   },
   {
    "en": "follow your heart",
    "uz": "yuragingga quloq solmoq",
    "ex": "My grandfather told me to follow my heart."
   },
   {
    "en": "settle for",
    "uz": "(kamiga) rozi boʻlmoq",
    "ex": "Don't settle for less than you deserve."
   },
   {
    "en": "ambition",
    "uz": "orzu-maqsad, intilish",
    "ex": "Her ambition is to become a surgeon."
   },
   {
    "en": "passion",
    "uz": "ishtiyoq",
    "ex": "Football is his passion."
   },
   {
    "en": "aspiration",
    "uz": "intilish",
    "ex": "Young people have high aspirations."
   },
   {
    "en": "bucket list",
    "uz": "hayotda qilmoqchi boʻlgan ishlar roʻyxati",
    "ex": "Visiting Japan is on my bucket list."
   },
   {
    "en": "utopia",
    "uz": "utopiya, ideal jamiyat",
    "ex": "A perfect society is a utopia."
   },
   {
    "en": "commune",
    "uz": "kommuna",
    "ex": "They live in a commune where everything is shared."
   },
   {
    "en": "priority",
    "uz": "ustuvorlik",
    "ex": "Family is my top priority."
   },
   {
    "en": "terminally ill",
    "uz": "davosiz kasal",
    "ex": "She cared for terminally ill patients."
   },
   {
    "en": "outlandish",
    "uz": "gʻalati",
    "ex": "People thought his idea was outlandish."
   },
   {
    "en": "humble",
    "uz": "kamtar",
    "ex": "Despite his success, he stayed humble."
   },
   {
    "en": "courageous",
    "uz": "jasur",
    "ex": "It was a courageous decision."
   },
   {
    "en": "unconventional",
    "uz": "gʻayrioddiy",
    "ex": "She chose an unconventional career."
   },
   {
    "en": "a grain of sand",
    "uz": "kichik, lekin muhim qism",
    "ex": "Each of us is a grain of sand in the world."
   },
   {
    "en": "if I had…, I would be…",
    "uz": "agar …ganimda, hozir …ardim",
    "ex": "If I had practised, I would be better now."
   },
   {
    "en": "there's no time like the present",
    "uz": "hozir eng yaxshi vaqt",
    "ex": "Want to learn guitar? There's no time like the present."
   }
  ],
  "listen": {
   "title": "Are you following your dreams?",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2022/ep-220908",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/220908_6min_english_dreams_download.mp3",
   "questions": [
    {
     "q": "According to nurse Bronnie Ware's book, what was the top regret of dying people?",
     "qUz": "Hamshira Bronni Veyrning kitobiga koʻra, oʻlim oldidagi odamlar eng koʻp nimadan afsuslanadi?",
     "options": [
      "“I wish I had followed my dreams.”",
      "“I wish I hadn't worked so hard.”",
      "“I wish I'd made more money.”"
     ]
    },
    {
     "q": "Where was Daisy, who lives in the Riverside community, born?",
     "qUz": "Riverside jamoasida yashaydigan Deyzi qayerda tugʻilgan?",
     "options": [
      "East Germany",
      "Poland",
      "Russia"
     ]
    },
    {
     "q": "What does “outlandish” mean?",
     "qUz": "“Outlandish” nimani anglatadi?",
     "options": [
      "strange and unusual",
      "outside the country",
      "very large"
     ]
    }
   ],
   "words": [
    {
     "en": "utopia",
     "uz": "utopiya, ideal jamiyat"
    },
    {
     "en": "struggle with",
     "uz": "qiynalmoq"
    },
    {
     "en": "outlandish",
     "uz": "gʻalati"
    },
    {
     "en": "conquer",
     "uz": "zabt etmoq"
    },
    {
     "en": "humble",
     "uz": "kamtar"
    },
    {
     "en": "a grain of sand",
     "uz": "kichik, lekin muhim qism"
    }
   ]
  },
  "writing": {
   "type": "story",
   "prompt": "Write a story that begins: “It was the hardest decision of my life…” Include what the character chose, what happened next, and how they feel about it now.",
   "promptUz": "“Bu hayotimdagi eng qiyin qaror edi…” deb boshlanadigan hikoya yozing. Qahramon nimani tanlaganini, keyin nima boʻlganini va hozir bu haqda nima his qilishini yozing."
  }
 },
 {
  "n": 15,
  "title": "Health Myths",
  "open": true,
  "words": [
   {
    "en": "debunk",
    "uz": "(afsonani) fosh qilmoq",
    "ex": "Scientists debunked the myth."
   },
   {
    "en": "skip",
    "uz": "tashlab ketmoq",
    "ex": "I often skip breakfast."
   },
   {
    "en": "regulate",
    "uz": "tartibga solmoq",
    "ex": "Sleep helps regulate your appetite."
   },
   {
    "en": "metabolise",
    "uz": "hazm qilmoq (modda almashinuvi)",
    "ex": "The body metabolises sugar quickly."
   },
   {
    "en": "fuel",
    "uz": "kuch bermoq",
    "ex": "Food fuels your body."
   },
   {
    "en": "spike",
    "uz": "keskin oshmoq",
    "ex": "Sweet drinks make your blood sugar spike."
   },
   {
    "en": "cut out",
    "uz": "(ratsiondan) chiqarmoq",
    "ex": "I cut out fizzy drinks."
   },
   {
    "en": "overindulge",
    "uz": "haddan oshirmoq (yeyishda)",
    "ex": "It's easy to overindulge at weddings."
   },
   {
    "en": "burn (calories)",
    "uz": "(kaloriya) yoqmoq",
    "ex": "Walking burns calories."
   },
   {
    "en": "snack",
    "uz": "tamaddi qilmoq",
    "ex": "Try not to snack late at night."
   },
   {
    "en": "myth",
    "uz": "notoʻgʻri tushuncha, afsona",
    "ex": "It's a myth that eating late makes you fat."
   },
   {
    "en": "misconception",
    "uz": "notoʻgʻri tushuncha",
    "ex": "It's a common misconception."
   },
   {
    "en": "metabolism",
    "uz": "modda almashinuvi",
    "ex": "Exercise speeds up your metabolism."
   },
   {
    "en": "appetite control",
    "uz": "ishtahani boshqarish",
    "ex": "Protein helps appetite control."
   },
   {
    "en": "nutritionist",
    "uz": "dietolog",
    "ex": "The nutritionist gave us advice."
   },
   {
    "en": "portion",
    "uz": "porsiya",
    "ex": "The portions are too big."
   },
   {
    "en": "pauper",
    "uz": "qashshoq",
    "ex": "“Dinner like a pauper” is an old saying."
   },
   {
    "en": "blood sugar",
    "uz": "qondagi qand",
    "ex": "Sugar raises blood sugar."
   },
   {
    "en": "lean",
    "uz": "yogʻsiz",
    "ex": "Chicken is lean meat."
   },
   {
    "en": "balanced",
    "uz": "muvozanatli",
    "ex": "Eat a balanced breakfast."
   },
   {
    "en": "nutritious",
    "uz": "toʻyimli",
    "ex": "Lentils are cheap and nutritious."
   },
   {
    "en": "processed",
    "uz": "qayta ishlangan",
    "ex": "Avoid processed food."
   },
   {
    "en": "evidence suggests",
    "uz": "dalillar shuni koʻrsatadiki",
    "ex": "Evidence suggests it's not that simple."
   },
   {
    "en": "contrary to popular belief",
    "uz": "keng tarqalgan fikrga zid ravishda",
    "ex": "Contrary to popular belief, carrots don't improve your night vision."
   },
   {
    "en": "it is … that",
    "uz": "aynan …",
    "ex": "It is sugar that causes the problem."
   }
  ],
  "listen": {
   "title": "Is breakfast the most important meal of the day?",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2025/ep-251030",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/251030_6_minute_english_is_breakfast_the_most_important_meal_of_the_day_download.mp3",
   "questions": [
    {
     "q": "According to a survey, what is the most popular breakfast in the UK as a whole?",
     "qUz": "Soʻrovga koʻra, butun Buyuk Britaniyada eng ommabop nonushta qaysi?",
     "options": [
      "cereal",
      "toast",
      "eggs"
     ]
    },
    {
     "q": "Toast was the most popular breakfast in which city?",
     "qUz": "Qaysi shaharda tost eng ommabop nonushta boʻlgan?",
     "options": [
      "London",
      "Manchester",
      "Edinburgh"
     ]
    },
    {
     "q": "What does “skip” (a meal) mean?",
     "qUz": "“Skip” (ovqat haqida) nimani anglatadi?",
     "options": [
      "deliberately miss it",
      "cook it quickly",
      "eat it twice"
     ]
    }
   ],
   "words": [
    {
     "en": "pauper",
     "uz": "qashshoq (eskirgan soʻz)"
    },
    {
     "en": "spike",
     "uz": "keskin oshish"
    },
    {
     "en": "metabolism",
     "uz": "modda almashinuvi"
    },
    {
     "en": "skip",
     "uz": "tashlab ketmoq"
    },
    {
     "en": "lean",
     "uz": "yogʻsiz"
    },
    {
     "en": "appetite control",
     "uz": "ishtahani boshqarish"
    }
   ]
  },
  "writing": {
   "type": "article",
   "prompt": "Write an article for your school website called “The truth about a health myth”. Choose a myth you have heard, explain why people believe it, and show what the evidence says.",
   "promptUz": "Maktabingiz sayti uchun “Bir sogʻliq afsonasi haqidagi haqiqat” nomli maqola yozing. Oʻzingiz eshitgan bir afsonani tanlang, odamlar nega unga ishonishini tushuntiring va dalillar nima deyishini koʻrsating."
  }
 },
 {
  "n": 16,
  "title": "Artistic Brains",
  "open": true,
  "words": [
   {
    "en": "compose",
    "uz": "bastalamoq",
    "ex": "He composed his first song at twelve."
   },
   {
    "en": "perform",
    "uz": "ijro etmoq",
    "ex": "They performed at the festival."
   },
   {
    "en": "sketch",
    "uz": "chizgi qilmoq",
    "ex": "She sketched the old mosque."
   },
   {
    "en": "exhibit",
    "uz": "koʻrgazmaga qoʻymoq",
    "ex": "His paintings are exhibited in Tashkent."
   },
   {
    "en": "interpret",
    "uz": "talqin qilmoq",
    "ex": "Everyone interprets the painting differently."
   },
   {
    "en": "perceive",
    "uz": "idrok qilmoq",
    "ex": "Artists perceive colours differently."
   },
   {
    "en": "process",
    "uz": "qayta ishlamoq",
    "ex": "The brain processes images very fast."
   },
   {
    "en": "get the gist",
    "uz": "asosiy mazmunini tushunmoq",
    "ex": "I didn't understand every word, but I got the gist."
   },
   {
    "en": "nurture",
    "uz": "rivojlantirmoq, tarbiyalamoq",
    "ex": "Good teachers nurture talent."
   },
   {
    "en": "inspire",
    "uz": "ilhomlantirmoq",
    "ex": "Nature inspires many artists."
   },
   {
    "en": "child prodigy",
    "uz": "vunderkind",
    "ex": "Mozart was a child prodigy."
   },
   {
    "en": "masterpiece",
    "uz": "shoh asar",
    "ex": "It's considered a masterpiece."
   },
   {
    "en": "composer",
    "uz": "bastakor",
    "ex": "Who is your favourite composer?"
   },
   {
    "en": "creativity",
    "uz": "ijodkorlik",
    "ex": "Art lessons develop creativity."
   },
   {
    "en": "inspiration",
    "uz": "ilhom",
    "ex": "Where do you get your inspiration?"
   },
   {
    "en": "perspective",
    "uz": "nuqtai nazar; perspektiva",
    "ex": "The painting shows a new perspective."
   },
   {
    "en": "tips",
    "uz": "foydali maslahatlar",
    "ex": "He gave me some drawing tips."
   },
   {
    "en": "innate",
    "uz": "tugʻma",
    "ex": "Is talent innate or learned?"
   },
   {
    "en": "trainable",
    "uz": "oʻrgatsa boʻladigan",
    "ex": "Drawing is a trainable skill."
   },
   {
    "en": "blown away",
    "uz": "hayratda qolgan",
    "ex": "I was blown away by the concert."
   },
   {
    "en": "gifted",
    "uz": "isteʼdodli",
    "ex": "She's a gifted musician."
   },
   {
    "en": "abstract",
    "uz": "mavhum",
    "ex": "I don't understand abstract art."
   },
   {
    "en": "having finished",
    "uz": "…ni tugatgach",
    "ex": "Having finished the drawing, she signed it."
   },
   {
    "en": "inspired by",
    "uz": "…dan ilhomlanib",
    "ex": "Inspired by Navoi, he wrote poems."
   },
   {
    "en": "practice makes perfect",
    "uz": "mashq kamolga yetkazadi",
    "ex": "Keep playing – practice makes perfect."
   }
  ],
  "listen": {
   "title": "Are artistic brains different?",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2022/ep-221006",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/221006_6min_english_artistic_brain_download.mp3",
   "questions": [
    {
     "q": "How old was Mozart when he composed his first piece of music?",
     "qUz": "Motsart birinchi musiqa asarini yozganida necha yoshda edi?",
     "options": [
      "five",
      "ten",
      "fifteen"
     ]
    },
    {
     "q": "By the age of six, who had Mozart performed for (twice)?",
     "qUz": "Olti yoshgacha Motsart kimning oldida (ikki marta) chiqish qilgan?",
     "options": [
      "the Emperor of Austria",
      "the Pope",
      "the Queen of England"
     ]
    },
    {
     "q": "What does “trainable” mean?",
     "qUz": "“Trainable” nimani anglatadi?",
     "options": [
      "can be taught",
      "very tired",
      "very fast"
     ]
    }
   ],
   "words": [
    {
     "en": "child prodigy",
     "uz": "vunderkind"
    },
    {
     "en": "processing",
     "uz": "qayta ishlash (miya)"
    },
    {
     "en": "gist",
     "uz": "asosiy mazmun"
    },
    {
     "en": "tips",
     "uz": "foydali maslahatlar"
    },
    {
     "en": "blown away",
     "uz": "hayratda qolgan"
    },
    {
     "en": "trainable",
     "uz": "oʻrgatsa boʻladigan"
    }
   ]
  },
  "writing": {
   "type": "review",
   "prompt": "Write a review for an English website of a concert, exhibition, film or album that impressed you. Describe it, say what was special about it, mention one weakness, and say who you would recommend it to.",
   "promptUz": "Ingliz tilidagi sayt uchun sizni hayratga solgan konsert, koʻrgazma, film yoki albom haqida taqriz yozing. Uni tasvirlang, nimasi alohida ekanini ayting, bitta kamchiligini eslating va uni kimlarga tavsiya qilishingizni yozing."
  }
 },
 {
  "n": 17,
  "title": "The Best Schools in the World",
  "open": true,
  "words": [
   {
    "en": "assess",
    "uz": "baholamoq",
    "ex": "Teachers assess students every term."
   },
   {
    "en": "rank",
    "uz": "oʻrin egallamoq",
    "ex": "Ireland ranked second for reading."
   },
   {
    "en": "outperform",
    "uz": "ortda qoldirmoq (natijada)",
    "ex": "Girls outperformed boys in reading."
   },
   {
    "en": "outpace",
    "uz": "tezlikda ortda qoldirmoq",
    "ex": "Asian countries outpace Europe in maths."
   },
   {
    "en": "segregate",
    "uz": "ajratmoq",
    "ex": "Some schools segregate pupils by ability."
   },
   {
    "en": "standardise",
    "uz": "standartlashtirmoq",
    "ex": "They standardised the exams across the country."
   },
   {
    "en": "cram",
    "uz": "(imtihonga) shoshib yodlamoq",
    "ex": "I crammed all night before the test."
   },
   {
    "en": "excel",
    "uz": "ustun boʻlmoq",
    "ex": "She excels at maths."
   },
   {
    "en": "drop out",
    "uz": "oʻqishni tashlamoq",
    "ex": "He dropped out of university."
   },
   {
    "en": "fall behind",
    "uz": "ortda qolmoq",
    "ex": "If you miss lessons, you'll fall behind."
   },
   {
    "en": "curriculum",
    "uz": "oʻquv dasturi",
    "ex": "The curriculum is too full."
   },
   {
    "en": "ranking",
    "uz": "reyting",
    "ex": "Singapore is top of the rankings."
   },
   {
    "en": "attainment",
    "uz": "erishilgan daraja",
    "ex": "Attainment in maths improved."
   },
   {
    "en": "numeracy",
    "uz": "hisob savodxonligi",
    "ex": "Numeracy is as important as literacy."
   },
   {
    "en": "knowledge economy",
    "uz": "bilimga asoslangan iqtisod",
    "ex": "IT is part of the knowledge economy."
   },
   {
    "en": "rival",
    "uz": "raqib",
    "ex": "The two schools are old rivals."
   },
   {
    "en": "contentious",
    "uz": "munozarali",
    "ex": "School uniforms are a contentious issue."
   },
   {
    "en": "rigorous",
    "uz": "qatʼiy, talabchan",
    "ex": "The training is rigorous."
   },
   {
    "en": "equitable",
    "uz": "adolatli",
    "ex": "We need a more equitable system."
   },
   {
    "en": "regardless of",
    "uz": "…dan qatʼi nazar",
    "ex": "Every child should learn, regardless of background."
   },
   {
    "en": "moreover",
    "uz": "bundan tashqari",
    "ex": "Moreover, it's free."
   },
   {
    "en": "on the other hand",
    "uz": "boshqa tomondan",
    "ex": "On the other hand, it's very stressful."
   },
   {
    "en": "in conclusion",
    "uz": "xulosa qilib aytganda",
    "ex": "In conclusion, both sides have a point."
   },
   {
    "en": "tend to",
    "uz": "…ga moyil boʻlmoq",
    "ex": "Rich countries tend to do better."
   },
   {
    "en": "arguably",
    "uz": "aytish mumkinki",
    "ex": "Arguably, teachers matter more than buildings."
   }
  ],
  "listen": {
   "title": "Which country has the best schools?",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2025/ep-250116",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/250116_6_minute_english_which_country_has_the_best_schools_download.mp3",
   "questions": [
    {
     "q": "In 2022, Singapore was top for reading. Which country came second?",
     "qUz": "2022-yilda oʻqish boʻyicha Singapur birinchi oʻrinda edi. Qaysi davlat ikkinchi boʻlgan?",
     "options": [
      "Ireland",
      "the USA",
      "the UK"
     ]
    },
    {
     "q": "What does “contentious” mean?",
     "qUz": "“Contentious” nimani anglatadi?",
     "options": [
      "argued about, controversial",
      "very happy",
      "full of content"
     ]
    },
    {
     "q": "What does “regardless” mean?",
     "qUz": "“Regardless” nimani anglatadi?",
     "options": [
      "without being influenced by something",
      "with a lot of attention",
      "only sometimes"
     ]
    }
   ],
   "words": [
    {
     "en": "contentious",
     "uz": "munozarali"
    },
    {
     "en": "outpace",
     "uz": "ortda qoldirmoq"
    },
    {
     "en": "rival",
     "uz": "raqib"
    },
    {
     "en": "knowledge economy",
     "uz": "bilimga asoslangan iqtisod"
    },
    {
     "en": "regardless",
     "uz": "…dan qatʼi nazar"
    },
    {
     "en": "segregate",
     "uz": "ajratmoq"
    }
   ]
  },
  "writing": {
   "type": "essay",
   "prompt": "“Homework should be banned in all schools.” Write an essay discussing both sides and giving your own opinion.",
   "promptUz": "“Barcha maktablarda uy vazifasi taqiqlanishi kerak.” Ikkala tomonni muhokama qiluvchi va oʻz fikringizni bildiruvchi insho yozing."
  }
 },
 {
  "n": 18,
  "title": "The Power of Persuasion",
  "open": true,
  "words": [
   {
    "en": "sway",
    "uz": "fikrini oʻzgartirmoq",
    "ex": "His speech swayed many voters."
   },
   {
    "en": "rally",
    "uz": "birlashtirmoq",
    "ex": "She rallied people around one goal."
   },
   {
    "en": "deceive",
    "uz": "aldamoq",
    "ex": "Good rhetoric can also deceive."
   },
   {
    "en": "appeal to",
    "uz": "…ga murojaat qilmoq",
    "ex": "The speech appealed to our emotions."
   },
   {
    "en": "refute",
    "uz": "(dalil bilan) rad etmoq",
    "ex": "He refuted every argument."
   },
   {
    "en": "emphasise",
    "uz": "taʼkidlamoq",
    "ex": "She emphasised the main point."
   },
   {
    "en": "undermine",
    "uz": "obroʻsini toʻkmoq, zaiflashtirmoq",
    "ex": "Lies undermine trust."
   },
   {
    "en": "exaggerate",
    "uz": "boʻrttirmoq",
    "ex": "Politicians often exaggerate."
   },
   {
    "en": "convince",
    "uz": "ishontirmoq",
    "ex": "You've convinced me!"
   },
   {
    "en": "captivate",
    "uz": "maftun etmoq",
    "ex": "The speaker captivated the audience."
   },
   {
    "en": "rhetoric",
    "uz": "notiqlik sanʼati",
    "ex": "Politicians study rhetoric."
   },
   {
    "en": "soundbite",
    "uz": "qisqa iqtibos",
    "ex": "The soundbite went viral."
   },
   {
    "en": "premise",
    "uz": "asos",
    "ex": "The premise of the argument is wrong."
   },
   {
    "en": "conclusion",
    "uz": "xulosa",
    "ex": "What's your conclusion?"
   },
   {
    "en": "counter-argument",
    "uz": "qarshi dalil",
    "ex": "Always answer the counter-argument."
   },
   {
    "en": "credibility",
    "uz": "ishonchlilik",
    "ex": "The scandal damaged his credibility."
   },
   {
    "en": "polemical",
    "uz": "keskin bahsli",
    "ex": "It was a polemical article."
   },
   {
    "en": "persuasive",
    "uz": "ishonarli",
    "ex": "Her speech was very persuasive."
   },
   {
    "en": "compelling",
    "uz": "ishonarli, jalb qiluvchi",
    "ex": "He made a compelling argument."
   },
   {
    "en": "manipulative",
    "uz": "manipulyativ",
    "ex": "The advert was manipulative."
   },
   {
    "en": "pull the wool over someone's eyes",
    "uz": "koʻz boʻyamoq",
    "ex": "Don't let them pull the wool over your eyes."
   },
   {
    "en": "what's more",
    "uz": "buning ustiga",
    "ex": "What's more, it's free."
   },
   {
    "en": "that said",
    "uz": "shunday boʻlsa-da",
    "ex": "That said, it isn't easy."
   },
   {
    "en": "in other words",
    "uz": "boshqacha aytganda",
    "ex": "In other words, practise every day."
   },
   {
    "en": "ultimately",
    "uz": "oxir-oqibat",
    "ex": "Ultimately, it's your decision."
   }
  ],
  "listen": {
   "title": "Rhetoric: How persuasive are you?",
   "page": "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2022/ep-220414",
   "mp3": "https://downloads.bbc.co.uk/learningenglish/features/6min/220414_6min_english_rhetoric_download.mp3",
   "questions": [
    {
     "q": "What did the Roman “argumentum ad baculum” mean?",
     "qUz": "Qadimgi Rimdagi “argumentum ad baculum” nimani anglatgan?",
     "options": [
      "an argument based on the stick (hitting someone until they agree)",
      "an argument based on logic",
      "an argument based on emotion"
     ]
    },
    {
     "q": "What is a “soundbite”?",
     "qUz": "“Soundbite” nima?",
     "options": [
      "a short, memorable phrase used by politicians",
      "a sound effect in a film",
      "a small snack"
     ]
    },
    {
     "q": "What does “pull the wool over someone's eyes” mean?",
     "qUz": "“Pull the wool over someone's eyes” nimani anglatadi?",
     "options": [
      "trick or deceive someone",
      "knit a hat",
      "help someone see"
     ]
    }
   ],
   "words": [
    {
     "en": "soundbite",
     "uz": "qisqa esda qoladigan ibora"
    },
    {
     "en": "rally",
     "uz": "birlashtirmoq"
    },
    {
     "en": "pull the wool over someone's eyes",
     "uz": "koʻz boʻyamoq"
    },
    {
     "en": "premise",
     "uz": "asosiy gʻoya, asos"
    },
    {
     "en": "conclusion",
     "uz": "xulosa"
    },
    {
     "en": "polemical",
     "uz": "keskin bahsli"
    }
   ]
  },
  "writing": {
   "type": "article",
   "prompt": "Write an article for a student magazine called “Why everyone should learn a foreign language”. Try to persuade your readers, and answer one counter-argument.",
   "promptUz": "Talabalar jurnali uchun “Nega hamma chet tilini oʻrganishi kerak” nomli maqola yozing. Oʻquvchilarni ishontirishga harakat qiling va bitta qarshi fikrga javob bering."
  }
 }
];
