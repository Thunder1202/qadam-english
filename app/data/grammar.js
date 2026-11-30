/* Grammar & Verbs — the core rules of English, for review at B1–B2.
   Exercise format: ["sentence with ___", "answer|other accepted answer"]  → type the answer
                    ["sentence with ___", ["CORRECT", "wrong", "wrong"]] → choose (first = correct, the app shuffles)
   Uzbek must be checked by a native speaker. */
window.GRAMMAR = [

{ t: "To be: am / is / are / was / were",
  uz: "to be = boʻlmoq. Oʻzbekchada “-man, -san, -dir” qoʻshimchalari oʻrnida keladi. Hozirgi: I am, he/she/it is, you/we/they are. Oʻtgan: I/he/she/it was, you/we/they were.",
  rules: ["Positive: I am a student. They were at home.", "Negative: She isn't here. We weren't late.", "Question: Are you ready? Was he at school?", "Never leave it out: “She very kind” ❌ → “She is very kind” ✅"],
  x: [["My parents ___ teachers.", "are"], ["I ___ (not) hungry now.", "am not|'m not"], ["___ your brother at school yesterday?", "Was"], ["We ___ in Bukhara last summer.", "were"], ["It ___ very cold today.", "is|'s"],
      ["There ___ a lot of people at the bazaar yesterday.", ["were", "was", "are"]], ["___ you tired?", "Are"], ["She ___ (not) at the party last night.", "wasn't|was not"], ["Where ___ you born?", ["were", "was", "are"]], ["My friend and I ___ in the same class.", "are"]] },

{ t: "Present simple",
  uz: "Har doim, odatda boʻladigan ishlar va faktlar. he/she/it bilan feʼlga -s/-es qoʻshiladi. Inkor: don't/doesn't + feʼl. Savol: Do/Does + ega + feʼl?",
  rules: ["I/you/we/they play · he/she/it plays", "Spelling: watch → watches, go → goes, study → studies", "Negative: He doesn't like fish. (not “doesn't likes”)", "Question: Do you live here? Does she speak English?", "Signal words: always, usually, often, sometimes, never, every day"],
  x: [["She ___ (go) to school by bus.", "goes"], ["My dad ___ (not/drink) coffee.", "doesn't drink|does not drink"], ["___ you like football?", "Do"], ["Water ___ (boil) at 100°C.", "boils"], ["He ___ (study) English every day.", "studies"],
      ["They ___ (not/live) in Tashkent.", "don't live|do not live"], ["My sister ___ TV in the morning.", ["never watches", "watches never", "never watch"]], ["What time ___ the lesson start?", "does"], ["Babies ___ (cry) a lot.", "cry"], ["How often ___ you play chess?", ["do", "does", "are"]]] },

{ t: "Present continuous",
  uz: "Ayni paytda yoki shu kunlarda davom etayotgan ish: am/is/are + feʼl-ing. Yaqin kelajakdagi kelishilgan reja uchun ham ishlatiladi.",
  rules: ["I am reading. She is working. They are playing.", "Spelling: run → running, make → making, lie → lying", "Negative: He isn't listening.", "Question: What are you doing?", "Signal words: now, right now, at the moment, Look!, Listen!, this week"],
  x: [["Look! It ___ (rain).", "is raining|'s raining"], ["I ___ (read) a great book this week.", "am reading|'m reading"], ["They ___ (not/listen) to the teacher.", "aren't listening|are not listening"], ["What ___ she doing?", "is"], ["We ___ (have) dinner at the moment.", "are having|'re having"],
      ["He is ___ in the park.", ["running", "runing", "runnning"]], ["My brother ___ (sit) next to me.", "is sitting|'s sitting"], ["Why ___ you laughing?", ["are", "do", "is"]], ["I ___ (meet) my friends tonight.", "am meeting|'m meeting"], ["Shh! The baby ___.", ["is sleeping", "sleeps", "sleep"]]] },

{ t: "Present simple vs present continuous",
  uz: "Odat va faktlar → present simple. Hozir yoki vaqtincha → present continuous. Holat feʼllari (know, like, want, understand, believe, need) odatda -ing olmaydi.",
  rules: ["I usually walk to school, but today I'm taking the bus.", "State verbs: know, like, love, hate, want, need, understand, believe, seem, belong", "“I am knowing” ❌ → “I know” ✅"],
  x: [["I usually ___ (walk) to school.", "walk"], ["Today I ___ (take) the bus.", "am taking|'m taking"], ["I ___ what you mean.", ["understand", "am understanding", "understands"]], ["She ___ a new phone.", ["wants", "is wanting", "want"]], ["Listen! Someone ___ (knock) at the door.", "is knocking|'s knocking"],
      ["He ___ (play) tennis every Saturday.", "plays"], ["This soup ___ delicious.", ["tastes", "is tasting", "taste"]], ["Right now we ___ (wait) for the bus.", "are waiting|'re waiting"], ["How often ___ she visit her grandmother?", ["does", "is", "do"]], ["I ___ (not/believe) him.", "don't believe|do not believe"]] },

{ t: "Past simple",
  uz: "Oʻtmishda tugagan ish (yesterday, last week, in 2020, ago). Toʻgʻri feʼllar -ed oladi, notoʻgʻri feʼllarni yodlash kerak (go → went). Inkor va savolda did + feʼlning 1-shakli.",
  rules: ["Regular: play → played, stop → stopped, study → studied", "Irregular: go → went, see → saw, buy → bought (see the verbs table)", "Negative: I didn't go. (not “didn't went”)", "Question: Did you see it?"],
  x: [["Yesterday I ___ (visit) my uncle.", "visited"], ["We ___ (go) to Samarkand last year.", "went"], ["She ___ (not/come) to school.", "didn't come|did not come"], ["___ you see the match?", "Did"], ["He ___ (buy) a new bike.", "bought"],
      ["They ___ (stop) at a café.", "stopped"], ["I didn't ___ my homework.", ["do", "did", "done"]], ["When ___ you arrive?", "did"], ["My grandfather ___ (be) a pilot.", "was"], ["She ___ a letter last week.", ["wrote", "writed", "written"]]] },

{ t: "Past continuous",
  uz: "Oʻtmishda maʼlum paytda davom etayotgan ish: was/were + -ing. Koʻpincha fon boʻladi, qisqa voqea esa past simple bilan beriladi.",
  rules: ["I was walking home when it started to rain.", "While we were watching TV, the lights went out.", "At 8 pm yesterday I was doing my homework."],
  x: [["I ___ (walk) home when it started to rain.", "was walking"], ["They ___ (play) football at 5 pm yesterday.", "were playing"], ["What ___ you doing at 8 o'clock?", "were"], ["While she ___ (cook), the phone rang.", "was cooking"], ["When I arrived, they ___ dinner.", ["were having", "had having", "was have"]],
      ["He ___ (not/listen) when the teacher explained.", "wasn't listening|was not listening"], ["The sun ___ (shine) and the birds were singing.", "was shining"], ["I ___ my leg while I was skiing.", ["broke", "was breaking", "break"]], ["We ___ (watch) TV when the lights went out.", "were watching"], ["___ it raining when you left?", ["Was", "Were", "Did"]]] },

{ t: "Present perfect",
  uz: "have/has + feʼlning 3-shakli. Hayotiy tajriba (ever, never), natijasi hozir koʻrinadigan ish (just, already, yet) va hozirgacha davom etayotgan holat (for, since).",
  rules: ["I have been to Khiva. Have you ever eaten sushi?", "She has just finished. I haven't done it yet.", "for + period (for 5 years), since + start (since 2020)"],
  x: [["I ___ (never/be) to London.", "have never been|'ve never been"], ["She ___ (just/finish) her homework.", "has just finished|'s just finished"], ["Have you finished ___?", ["yet", "already", "since"]], ["We ___ (live) here since 2018.", "have lived|'ve lived"], ["He ___ (lose) his keys.", "has lost|'s lost"],
      ["I've known him ___ five years.", ["for", "since", "ago"]], ["She has lived here ___ 2020.", ["since", "for", "from"]], ["They ___ (not/see) the new film yet.", "haven't seen|have not seen"], ["___ you ever eaten horse meat?", ["Have", "Did", "Has"]], ["My parents ___ (buy) a new car.", "have bought|'ve bought"]] },

{ t: "Present perfect vs past simple",
  uz: "Aniq oʻtgan vaqt aytilsa (yesterday, in 2022, ago, last…) → past simple. Vaqt aytilmasa yoki hozir bilan bogʻliq boʻlsa → present perfect.",
  rules: ["I went to Khiva in 2022. (when? → past simple)", "I have been to Khiva three times. (experience → present perfect)", "When did you…? (never “When have you…?”)"],
  x: [["I ___ to Khiva in 2022.", ["went", "have gone", "have been"]], ["I ___ to Khiva three times.", ["have been", "went", "was"]], ["She ___ (lose) her phone yesterday.", "lost"], ["She ___ (lose) her phone, so she can't call you.", "has lost|'s lost"], ["When ___ you start learning English?", ["did", "have", "has"]],
      ["We ___ (not/see) him since Monday.", "haven't seen|have not seen"], ["Shakespeare ___ many plays.", ["wrote", "has written", "writes"]], ["I ___ (already/eat), thanks.", "have already eaten|'ve already eaten"], ["Last night I ___ a great film.", ["watched", "have watched", "watch"]], ["How long ___ you known your best friend?", ["have", "did", "do"]]] },

{ t: "Future: will / going to / present continuous",
  uz: "will — bashorat, va'da, shu zahoti qilingan qaror. going to — oldindan reja yoki aniq belgi. Present continuous — kelishilgan (aniq vaqtli) reja. Jadval boʻyicha → present simple (The train leaves at 7).",
  rules: ["Prediction: I think it will rain. · Promise: I'll help you.", "Plan: I'm going to study medicine. · Evidence: Look at the clouds – it's going to rain!", "Arrangement: I'm meeting Ali at 5 tomorrow."],
  x: [["Look at those clouds! It ___ rain.", ["is going to", "will", "rains"]], ["“I'm cold.” “I ___ close the window.”", ["will", "am going to", "close"]], ["I think robots ___ (do) most jobs in the future.", "will do|'ll do"], ["What ___ you going to study at university?", ["are", "will", "do"]], ["I promise I ___ (not/tell) anyone.", "won't tell|will not tell"],
      ["We ___ football at 4 pm tomorrow – it's in my diary.", ["are playing", "will play", "play"]], ["Perhaps she ___ come later.", ["will", "is going", "comes"]], ["He ___ (be) 15 next month.", "will be|'ll be"], ["The film ___ at 7:30 tonight.", ["starts", "will be start", "is start"]], ["I ___ (visit) my grandmother on Sunday – I've already bought the ticket.", "am visiting|'m visiting|am going to visit|'m going to visit"]] },

{ t: "Comparatives and superlatives",
  uz: "Solishtirish: qisqa sifat + -er / the -est; uzun sifat: more / the most. Istisnolar: good → better → the best, bad → worse → the worst, far → further → the furthest.",
  rules: ["big → bigger → the biggest · easy → easier → the easiest", "beautiful → more beautiful → the most beautiful", "as … as: He's as tall as his father.", "less / the least: less expensive"],
  x: [["Tashkent is ___ (big) than Bukhara.", "bigger"], ["This is the ___ (good) plov I've ever eaten.", "best"], ["English is ___ (easy) than Chinese.", "easier"], ["Samarkand is ___ (beautiful) than my town.", "more beautiful"], ["It was the ___ (bad) day of my life.", "worst"],
      ["He's as tall ___ his father.", ["as", "than", "like"]], ["Khazret Sultan is the ___ (high) mountain in Uzbekistan.", "highest"], ["My phone is ___ expensive than yours.", ["less", "least", "fewer"]], ["This test was ___ (difficult) than the last one.", "more difficult"], ["Who is the ___ (funny) person in your class?", "funniest"]] },

{ t: "Modal verbs: can, could, must, have to, should",
  uz: "can/could — qila olish, ruxsat; must — qatʼiy shart (gapiruvchi fikri); have to — majburiyat (qoida); mustn't — mumkin emas; don't have to — shart emas; should — maslahat. Modaldan keyin feʼl “to”siz keladi.",
  rules: ["You mustn't smoke here. (forbidden) · You don't have to come. (not necessary)", "Could you help me? (polite) · You should rest. (advice)", "“I can to swim” ❌ → “I can swim” ✅"],
  x: [["You ___ smoke here. It's forbidden.", ["mustn't", "don't have to", "can"]], ["Tomorrow is Sunday, so I ___ get up early.", ["don't have to", "mustn't", "can't"]], ["___ you help me, please?", ["Could", "Must", "Should"]], ["You look tired. You ___ go to bed.", ["should", "mustn't", "can"]], ["When I was five, I ___ (can) swim.", "could"],
      ["In Uzbekistan, children ___ go to school.", ["have to", "shouldn't", "could"]], ["I ___ speak three languages.", ["can", "must", "should"]], ["You ___ (should/not) eat so many sweets.", "shouldn't|should not"], ["___ I open the window?", ["May", "Must", "Have"]], ["Students ___ wear a uniform at my school – it's a rule.", ["must", "could", "might"]]] },

{ t: "Articles: a / an / the / no article",
  uz: "Oʻzbek tilida artikl yoʻq, shuning uchun bu juda muhim! a/an — birinchi marta tilga olingan, bitta, umumiy narsa. the — maʼlum, ikkinchi marta yoki yagona narsa. Artiklsiz — umumiy maʼnodagi koʻplik va sanalmaydigan otlar.",
  rules: ["a + consonant sound (a book), an + vowel sound (an apple, an hour)", "the: the sun, the door (we both know which), the second time", "No article: I love music. Cats are clever. Tashkent is big.", "Jobs: She's a doctor. Instruments: He plays the piano."],
  x: [["I saw ___ elephant at the zoo.", ["an", "a", "the"]], ["___ sun is very hot today.", ["The", "A", "— (no article)"]], ["She's ___ doctor.", ["a", "the", "— (no article)"]], ["I love ___ music.", ["— (no article)", "the", "a"]], ["Can you close ___ door, please?", ["the", "a", "— (no article)"]],
      ["He plays ___ piano.", ["the", "a", "— (no article)"]], ["We had ___ great time.", ["a", "the", "— (no article)"]], ["___ Tashkent is the capital of Uzbekistan.", ["— (no article)", "The", "A"]], ["It's ___ honour to meet you.", ["an", "a", "the"]], ["I bought a book and a pen. ___ book was expensive.", ["The", "A", "— (no article)"]]] },

{ t: "Countable and uncountable: much, many, some, any",
  uz: "Sanaladigan otlar (apple, friend) koʻplik oladi: many, a few. Sanalmaydigan otlar (water, money, advice, information) koʻplik olmaydi: much, a little. some — darak gapda, any — inkor va savolda.",
  rules: ["How many friends? · How much money?", "a few apples · a little milk · a lot of (both)", "Uncountable: advice, information, news, homework, furniture, bread", "some in requests: Can I have some water?"],
  x: [["How ___ money do you have?", ["much", "many", "a few"]], ["How ___ brothers do you have?", ["many", "much", "little"]], ["There isn't ___ milk left.", ["any", "some", "many"]], ["Can I have ___ water, please?", ["some", "any", "a"]], ["I have ___ friends in this city – only two.", ["a few", "a little", "much"]],
      ["We have very ___ time. Let's hurry!", ["little", "few", "many"]], ["There are ___ people at the bazaar today.", ["a lot of", "much", "a little"]], ["Give me ___ advice, please.", ["some", "an", "many"]], ["Is there ___ sugar in my tea?", ["any", "many", "a"]], ["I need ___ information about the course.", ["some", "an", "many"]]] },

{ t: "Conditionals: zero, first, second, third",
  uz: "0: har doim rost (If + present, present). 1: real ehtimol (If + present, will). 2: xayoliy hozir/kelajak (If + past, would). 3: xayoliy oʻtmish (If + had + 3-shakl, would have + 3-shakl).",
  rules: ["0: If you heat ice, it melts.", "1: If it rains, we'll stay at home.", "2: If I had a car, I would drive to Samarkand.", "3: If I had studied, I would have passed.", "No “will” after if: “If it will rain” ❌"],
  x: [["If you heat ice, it ___ (melt).", "melts"], ["If it rains tomorrow, we ___ (stay) at home.", "will stay|'ll stay"], ["If I ___ (have) a million dollars, I would travel.", "had"], ["If I ___ (be) you, I'd study more.", "were"], ["If she had studied, she ___ (pass).", "would have passed"],
      ["If you ___ late, the teacher will be angry.", ["are", "will be", "were"]], ["What would you do if you ___ a lion?", ["saw", "see", "will see"]], ["Unless you hurry, you ___ (miss) the bus.", "will miss|'ll miss"], ["If I had known, I ___ you.", ["would have told", "will tell", "told"]], ["If people ___ more trees, the air would be cleaner.", ["planted", "plant", "will plant"]]] },

{ t: "Passive voice",
  uz: "Kim qilgani emas, ishning oʻzi muhim boʻlsa: be + feʼlning 3-shakli. Zamon “be” orqali koʻrsatiladi: is made, was made, has been made, will be made.",
  rules: ["Present: English is spoken everywhere.", "Past: The house was built in 1900.", "Present perfect: My phone has been stolen!", "Future: A new school will be built.", "by + who did it: The Mona Lisa was painted by Leonardo."],
  x: [["English ___ (speak) all over the world.", "is spoken"], ["This house ___ (build) in 1900.", "was built"], ["The letters ___ (send) yesterday.", "were sent"], ["A new school ___ (build) next year.", "will be built"], ["My phone ___ (steal)! I can't find it.", "has been stolen"],
      ["The Mona Lisa ___ by Leonardo da Vinci.", ["was painted", "painted", "is painting"]], ["Cars ___ in Asaka.", ["are made", "make", "are making"]], ["The winner ___ (announce) tomorrow.", "will be announced"], ["The room ___ every day.", ["is cleaned", "cleans", "is cleaning"]], ["Rice ___ in many parts of Uzbekistan.", ["is grown", "grows by", "is growing by"]]] },

{ t: "Irregular verbs",
  uz: "Notoʻgʻri feʼllarning oʻtgan (2-shakl) va sifatdosh (3-shakl) shakllari -ed bilan yasalmaydi, ularni yodlash kerak. Jadvalni oʻrganing, keyin “Verbs quiz” ni bajaring.",
  rules: ["go – went – gone · see – saw – seen · take – took – taken", "2nd form → past simple: I went.", "3rd form → present perfect and passive: I have gone. It was taken."],
  x: [["Yesterday I ___ (see) a famous footballer.", "saw"], ["Have you ever ___ (eat) horse meat?", "eaten"], ["She has ___ (write) three books.", "written"], ["We ___ (begin) the lesson at 9.", "began"], ["He has ___ (forget) my name.", "forgotten"],
      ["I ___ (take) a lot of photos in Khiva.", "took"], ["The bell has already ___ (ring).", "rung"], ["They ___ (choose) the red one.", "chose"], ["My bike was ___ (steal).", "stolen"], ["I ___ (feel) sick yesterday.", "felt"]] }

];

/* Irregular verbs table: [base, past, past participle, Uzbek] */
window.VERBS = [
["be","was / were","been","boʻlmoq"],["become","became","become","aylanmoq, boʻlib qolmoq"],["begin","began","begun","boshlamoq"],["break","broke","broken","sindirmoq"],["bring","brought","brought","olib kelmoq"],["build","built","built","qurmoq"],["buy","bought","bought","sotib olmoq"],["catch","caught","caught","tutmoq"],["choose","chose","chosen","tanlamoq"],["come","came","come","kelmoq"],
["cost","cost","cost","turmoq (narx)"],["cut","cut","cut","kesmoq"],["do","did","done","qilmoq"],["draw","drew","drawn","chizmoq"],["drink","drank","drunk","ichmoq"],["drive","drove","driven","haydamoq"],["eat","ate","eaten","yemoq"],["fall","fell","fallen","yiqilmoq"],["feel","felt","felt","his qilmoq"],["fight","fought","fought","urushmoq"],
["find","found","found","topmoq"],["fly","flew","flown","uchmoq"],["forget","forgot","forgotten","unutmoq"],["forgive","forgave","forgiven","kechirmoq"],["get","got","got","olmoq"],["give","gave","given","bermoq"],["go","went","gone","bormoq"],["grow","grew","grown","oʻsmoq"],["have","had","had","ega boʻlmoq"],["hear","heard","heard","eshitmoq"],
["hide","hid","hidden","yashirmoq"],["hit","hit","hit","urmoq"],["hold","held","held","ushlamoq"],["keep","kept","kept","saqlamoq"],["know","knew","known","bilmoq"],["lead","led","led","boshqarmoq"],["leave","left","left","tark etmoq"],["lend","lent","lent","qarz bermoq"],["lose","lost","lost","yoʻqotmoq"],["make","made","made","yasamoq"],
["meet","met","met","uchrashmoq"],["pay","paid","paid","toʻlamoq"],["put","put","put","qoʻymoq"],["read","read","read","oʻqimoq"],["ride","rode","ridden","minmoq"],["ring","rang","rung","jiringlamoq"],["rise","rose","risen","koʻtarilmoq"],["run","ran","run","yugurmoq"],["say","said","said","aytmoq"],["see","saw","seen","koʻrmoq"],
["sell","sold","sold","sotmoq"],["send","sent","sent","yubormoq"],["shine","shone","shone","porlamoq"],["show","showed","shown","koʻrsatmoq"],["sing","sang","sung","qoʻshiq aytmoq"],["sit","sat","sat","oʻtirmoq"],["sleep","slept","slept","uxlamoq"],["speak","spoke","spoken","gapirmoq"],["spend","spent","spent","sarflamoq"],["stand","stood","stood","turmoq"],
["steal","stole","stolen","oʻgʻirlamoq"],["swim","swam","swum","suzmoq"],["take","took","taken","olmoq"],["teach","taught","taught","oʻrgatmoq"],["tell","told","told","aytib bermoq"],["think","thought","thought","oʻylamoq"],["throw","threw","thrown","otmoq"],["understand","understood","understood","tushunmoq"],["wake","woke","woken","uygʻonmoq"],["wear","wore","worn","kiymoq"],
["win","won","won","yutmoq"],["write","wrote","written","yozmoq"]
];
