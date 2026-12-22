import { Q, R, T, type Reading } from "./build";

/* A2 readings: about 100 words in unit 1, about 150 by unit 18. */
export const A2_READING: Reading[] = [
  R("The new boy", `
There is a new boy in our class this week. His name is Daniel and he comes from Canada. His father is an engineer and he is working in Tashkent this year.

On Monday Daniel was very quiet. He didn't talk to anyone in the break. "He's rude," my friend Javohir said. But I didn't agree. I thought he was just shy.

On Tuesday I sat next to him and shared my somsa. He smiled and asked, "What is this? It's great!" Now we talk every day. Daniel is really funny and clever. He is learning Uzbek, and I am helping him.

Today he is sitting with Javohir. They are laughing at a photo on Daniel's phone. "I was wrong," Javohir tells me. "He isn't rude. He is one of the friendliest people in our class!"`,
  "shared = boʻlishdi; smiled = jilmaydi; laughing = kulishyapti; wrong = nohaq", [
    Q("What does this story teach us?", "Bu hikoya bizga nimani oʻrgatadi?", ["Quiet people are not always rude", "New students are always funny", "It is hard to learn Uzbek"]),
    Q("Why is Daniel living in Tashkent?", "Daniel nega Toshkentda yashayapti?", ["His father has work there", "He wants to learn Uzbek", "His mother was born there"], "he is working in Tashkent this year"),
    T("The writer thought Daniel was rude.", "Muallif Danielni qoʻpol deb oʻyladi.", false, "I thought he was just shy."),
    Q("How did the writer make friends with him?", "Muallif u bilan qanday doʻstlashdi?", ["By giving him some food", "By showing him a photo", "By playing football with him"], "I sat next to him and shared my somsa"),
    T("Javohir and Daniel are friendly now.", "Javohir va Daniel endi yaxshi munosabatda.", true, "Today he is sitting with Javohir."),
  ]),
  R("City or village?", `
My cousin Kamola lives in Tashkent and I live in a village near Jizzakh. Last month she stayed with us for a week, and we talked a lot about our homes.

"Your village is quieter than my city," she said on the first day. "The air is cleaner and the people are friendlier." But on the third day she was bored. "There isn't a cinema here, and the nearest shop is two kilometres away!"

In spring I visited her. The capital was more modern and more exciting than my village. The streets were wider, and the buildings were taller. But the traffic was terrible! It took an hour to get to the centre, and everything was more expensive.

So which is better? Kamola and I have the same answer: the village for the summer and the city for the winter!`,
  "air = havo; nearest = eng yaqin; terrible = dahshatli; which = qaysi", [
    Q("What is the text about?", "Matn nima haqida?", ["Two different places to live", "The history of Tashkent", "A week without a phone"]),
    Q("Why was Kamola bored?", "Kamola nega zerikdi?", ["There was little to do in the village", "The people were not friendly", "The village was noisy and crowded"], "There isn't a cinema here"),
    T("Things cost more in the city.", "Shaharda narsalar qimmatroq.", true, "everything was more expensive"),
    Q("What was the problem in the capital?", "Poytaxtda qanday muammo bor edi?", ["There were too many cars", "The streets were narrow", "The buildings were old"], "But the traffic was terrible!"),
    Q("What do the cousins agree about?", "Amakivachchalar nimaga rozi boʻlishadi?", ["Both places are good at different times", "The city is always better", "The village is much better in the winter"], "the village for the summer and the city for the winter!"),
  ]),
  R("The lake that is a sea", `
Do you know the name of the biggest lake in the world? It is the Caspian Sea! People call it a sea because it is so big and its water is salty. Five countries are around it, and Kazakhstan is one of them.

The deepest lake in the world is Baikal in Russia. It is more than 1,600 metres deep. It is also the oldest lake. In winter the ice is so thick that cars can drive on it.

Uzbekistan has beautiful lakes too. One of the most popular is Charvak, in the mountains near Tashkent. People made it about fifty years ago, when they built a wall across the river. Today it is one of the best places for a summer trip. Go in June: it is less crowded than in July, and the water is the bluest of all!`,
  "salty = shoʻr; thick = qalin; ice = muz; built = qurdi", [
    Q("What is the best title for this text?", "Bu matnga eng mos sarlavha qaysi?", ["Three famous lakes", "How to swim in a lake", "The oldest sea in Asia"]),
    Q("Why do people call the Caspian a sea?", "Odamlar nega Kaspiyni dengiz deb ataydi?", ["It is very big and has salty water", "It is near an ocean", "It is the deepest in the world"], "People call it a sea because it is so big and its water is salty."),
    T("Cars can drive on Baikal in winter.", "Qishda Baykal ustida mashinalar yura oladi.", true, "In winter the ice is so thick that cars can drive on it."),
    Q("What is different about Charvak?", "Chorvoqning farqi nimada?", ["People made it", "It is older than Baikal", "Its water is salty"], "People made it about fifty years ago"),
    Q("Why does the writer say 'Go in June'?", "Muallif nega “Iyunda boring” deydi?", ["There are fewer people", "The trip is free", "The water is hot and clean"], "it is less crowded than in July"),
  ]),
  R("A noise in the night", `
Last Friday I was at home alone. My parents were visiting my aunt, and I was reading in bed. Outside there was a storm, and it was raining hard.

Suddenly the light went off. The room was very dark. While I was looking for my phone, I heard a strange noise in the kitchen. Something was moving! I was scared, but I took my heavy English book and walked slowly down the stairs.

I opened the kitchen door. A plate fell and broke. I nearly shouted! Then the light came on again, and I saw two green eyes. It was a small wet cat. It was sitting on the table and eating our chicken.

The window was open. I forgot to close it after dinner! When my parents came home, the cat was sleeping on my bed. We called it Storm, and now it lives with us.`,
  "alone = yolgʻiz; went off = oʻchdi; wet = hoʻl; heavy = ogʻir", [
    Q("What was the noise in the kitchen?", "Oshxonadagi shovqin nima edi?", ["A cat", "The rain", "The writer's father"], "It was a small wet cat."),
    Q("What was the writer doing when the light went off?", "Chiroq oʻchganda muallif nima qilayotgan edi?", ["Reading", "Sleeping", "Cooking"], "I was reading in bed"),
    Q("How did the cat get in?", "Mushuk uyga qanday kirdi?", ["Through the window", "Through the front door", "With the parents"], "The window was open."),
    T("Something broke in the kitchen.", "Oshxonada nimadir sindi.", true, "I opened the kitchen door. A plate fell and broke."),
    Q("Why is the cat's name Storm?", "Nega mushukning ismi Storm (Boʻron)?", ["It came on a stormy night", "It is a very noisy cat", "It is big and strong"], "Outside there was a storm, and it was raining hard."),
  ]),
  R("Grandmother's non", `
My grandmother bakes the best non in our street. I asked her for the recipe. "It's easy!" she said. "You only need a few ingredients: some flour, a little salt, some water and some yeast."

First, she mixes everything in a big bowl. She doesn't measure anything! "How much water do you add?" I asked. "Enough," she answered. Then she covers the bowl and waits for two hours.

After that she makes round breads. She puts a little oil and a few seeds on top. Finally, she bakes them in a very hot oven for about fifteen minutes.

Last Sunday I tried it alone. I added too much water and too many seeds, and I forgot the salt! My bread was flat and hard. My grandmother ate a small slice, smiled and said, "My first bread was worse. Try again tomorrow!"`,
  "yeast = xamirturush; covers = ustini yopadi; seeds = urugʻlar; flat = yassi", [
    Q("What does the grandmother NOT do?", "Buvi nimani qilmaydi?", ["Measure the ingredients", "Cover the bowl", "Put seeds on the bread"], "She doesn't measure anything!"),
    Q("How long is the bread in the oven?", "Non pechda qancha turadi?", ["About fifteen minutes", "About two hours", "About an hour"], "she bakes them in a very hot oven for about fifteen minutes"),
    T("The writer's bread was good.", "Muallifning noni yaxshi chiqdi.", false, "My bread was flat and hard."),
    Q("What did the writer forget?", "Muallif nimani unutdi?", ["The salt", "The water", "The oil"], "I forgot the salt!"),
    Q("How does the grandmother help at the end?", "Oxirida buvi qanday yordam beradi?", ["She tells the writer not to give up", "She bakes new bread", "She writes the recipe down for the writer"], "My first bread was worse. Try again tomorrow!"),
  ]),
  R("Have you ever slept in a yurt?", `
Have you ever slept in the desert? Last year I did, and it was the best experience of my life.

I have been abroad twice, but I have never seen a place like the Kyzylkum. We left Bukhara early in the morning with our guide, Sardor. The journey took four hours. We drove past an old castle and through a small village.

In the afternoon we arrived at a camp. There were ten yurts: round, warm tents. We put our luggage inside and went for a ride on camels. I was scared at first, because a camel is taller than you think!

At night we sat around a fire and Sardor told us stories. "Have you ever seen so many stars?" he asked. I have lived in a big city all my life, so my answer was easy: never!`,
  "desert = choʻl; camp = lager; camels = tuyalar; stars = yulduzlar", [
    Q("What is the text about?", "Matn nima haqida?", ["A trip to the desert", "A holiday abroad", "A long flight"]),
    Q("What is a yurt?", "Yurt (oʻtov) nima?", ["A kind of tent", "A kind of camel", "A kind of food"], "There were ten yurts: round, warm tents."),
    T("The writer has never been to another country.", "Muallif hech qachon boshqa davlatda boʻlmagan.", false, "I have been abroad twice"),
    Q("Why was the writer scared?", "Muallif nega qoʻrqdi?", ["The camel was very tall", "The desert was dark", "The stories were strange"], "a camel is taller than you think!"),
    Q("Why has the writer never seen so many stars?", "Nega muallif hech qachon buncha koʻp yulduz koʻrmagan?", ["There are too many lights in a big city", "The writer goes to bed early", "It always rains in the city at night"], "I have lived in a big city all my life"),
  ]),
  R("School in 2060", `
What will school be like in 2060? We asked some students for their ideas.

"I think there won't be any paper books," says Aziz. "We will read everything on thin screens. Our bags will be very light!"

Nodira doesn't agree. "Paper books are nice, and they don't need a battery. Perhaps we'll use both. But I'm sure that teachers will still be people. A robot can explain maths, but it won't notice when you are sad."

"We probably won't go to school every day," says Javohir. "On some days we will study at home with a computer. I hope we will still play football together after lessons, because that is the best part of school!"

What about you? Will school be better or worse in the future? Write to us and tell us your idea. We will put the best answers on our website.`,
  "thin = yupqa; both = ikkalasi ham; still = hali ham; notice = sezmoq", [
    Q("What are the students talking about?", "Oʻquvchilar nima haqida gapiryapti?", ["Schools in the future", "The history of schools", "How to make a robot"], "What will school be like in 2060?"),
    Q("Why does Nodira think teachers will be people?", "Nodira nega oʻqituvchilar odam boʻladi deb oʻylaydi?", ["Robots don't understand feelings", "Robots are too expensive", "Robots can't explain maths or science"], "it won't notice when you are sad"),
    T("Aziz thinks school bags will be heavier.", "Aziz sumkalar ogʻirroq boʻladi deb oʻylaydi.", false, "Our bags will be very light!"),
    Q("What does Javohir like most about school?", "Javohirga maktabda eng koʻp nima yoqadi?", ["Playing football with friends", "Working on a computer at home", "Reading on thin screens"], "that is the best part of school!"),
    Q("What does the writer want readers to do?", "Muallif oʻquvchilardan nima istaydi?", ["Send their ideas", "Buy a new book", "Build a website"], "Write to us and tell us your idea."),
  ]),
  R("Rules of the science museum", `
Welcome to the City Science Museum! Please read our rules before you go in.

You must buy a ticket at the entrance. Children under seven don't have to pay, but they must come with an adult.

You must leave big bags in the garage room next to the exit. You don't have to leave your phone. Photos are allowed, but you mustn't use a flash, because bright light is bad for old things.

Food and drinks are forbidden in all the rooms. There is a cafe on the second floor. You can take the lift or the stairs.

You can touch everything in the Robot Room! In the other rooms, you mustn't touch anything. If something breaks, don't try to fix it. Tell one of our guides, please.

We close at six o'clock, and the last guests must leave at a quarter to six. Have fun!`,
  "adult = katta yoshli odam; flash = chaqnoq (fotoda); bright = yorqin; touch = tegmoq", [
    Q("Where can you see this text?", "Bu matnni qayerda koʻrish mumkin?", ["At a museum", "At a hospital", "At a station"], "Welcome to the City Science Museum!"),
    Q("Who doesn't have to pay?", "Kim pul toʻlashi shart emas?", ["A child of six", "A child of nine", "A teacher"], "Children under seven don't have to pay"),
    T("You can take photos in the museum.", "Muzeyda suratga olish mumkin.", true, "Photos are allowed"),
    Q("Where can you touch things?", "Narsalarga qayerda tegish mumkin?", ["In the Robot Room", "In every room", "Near the exit"], "You can touch everything in the Robot Room!"),
    Q("Something breaks. What should you do?", "Biror narsa sinib qoldi. Nima qilish kerak?", ["Tell a guide", "Fix it", "Leave quickly"], "Tell one of our guides, please."),
  ]),
  R("Ask Nurse Nilufar", `
**Dear Nurse Nilufar,** I'm thirteen and I'm always tired. I often have a headache at school. I don't have a fever or a cough, so I'm not ill. I go to bed at midnight because I play games on my phone. I never have breakfast. What should I do? **Tired Tom**

**Dear Tom,** I don't think you need medicine. I think you need sleep! Teenagers should sleep for eight to ten hours. You shouldn't use your phone in bed, because the bright screen keeps you awake. Put it in another room at nine o'clock.

You should have a healthy breakfast too. Eggs, bread and fruit are better than sweet snacks. Drink more water, because a headache often means that you are thirsty.

Finally, get some exercise. You don't have to run ten kilometres! Walk to school with a friend. If you still have headaches in two weeks, you should see a doctor.`,
  "midnight = yarim tun; keeps you awake = uxlatmaydi; thirsty = chanqagan; means = bildiradi", [
    Q("What is Tom's biggest problem?", "Tomning eng katta muammosi nima?", ["He doesn't sleep enough", "He eats too much at night", "He has a fever"], "I think you need sleep!"),
    Q("Why shouldn't Tom use his phone in bed?", "Nega Tom yotoqda telefondan foydalanmasligi kerak?", ["The light makes it hard to sleep", "The battery can break", "The games are bad for his ears"], "the bright screen keeps you awake"),
    T("The nurse tells Tom to take medicine.", "Hamshira Tomga dori ichishni aytadi.", false, "I don't think you need medicine."),
    Q("Why should he drink more water?", "Nega u koʻproq suv ichishi kerak?", ["It can stop headaches", "It is better than breakfast", "It helps with a cough"], "a headache often means that you are thirsty"),
    Q("When should Tom see a doctor?", "Tom qachon shifokorga borishi kerak?", ["If the headaches don't stop", "If he feels hungry at school", "Before he goes to bed"], "If you still have headaches in two weeks, you should see a doctor."),
  ]),
  R("A pilot at last", `
Dilnoza is a pilot. She flies big planes to Istanbul, Seoul and London. But it wasn't an easy job to get.

"When I was ten, I told my class about my dream," she says. "Some boys laughed. They said that girls can't fly planes. But my father said, 'Choose the job you like, not the job other people like.'"

Lessons at flying school cost a lot of money. Dilnoza worked in a cafe at weekends and saved for three years. She learned English too, because pilots all over the world speak it.

"What would you like to do next?" we asked her. "I'd like to teach," she answered. "I'm going to visit twenty schools this year. I want to tell girls about my job. You don't have to be a man to be a pilot. You need good eyes, a calm head and a lot of practice!"`,
  "laughed = kulishdi; cost = narxi … edi; calm = xotirjam; all over the world = butun dunyoda", [
    Q("What is the main idea of the text?", "Matnning asosiy fikri nima?", ["Work hard for the job you want", "Flying is dangerous", "Girls should work in cafes"]),
    Q("How did Dilnoza pay for flying school?", "Dilnoza uchish maktabiga qanday pul topdi?", ["She worked and saved", "Her father paid", "She won a prize"], "Dilnoza worked in a cafe at weekends and saved for three years."),
    T("Her father wanted her to choose a different job.", "Otasi uning boshqa kasb tanlashini xohladi.", false, "Choose the job you like, not the job other people like."),
    Q("Why did she learn English?", "U nega ingliz tilini oʻrgandi?", ["Pilots use it everywhere", "She wants to live in London", "Her teachers were English"], "pilots all over the world speak it"),
    Q("What is she going to do this year?", "U bu yil nima qilmoqchi?", ["Talk to girls at schools", "Buy a small plane", "Open a cafe near a school"], "I'm going to visit twenty schools this year."),
  ]),
  R("The slowest runner", `
Our school has a big race every May. Last year I came last. I ran badly, because I started too fast and I was tired after one minute.

My coach didn't get angry. "You aren't too slow," he said. "You just don't train enough. Run slowly first, and then a little more quickly every week."

So I practised four times a week. In winter it was too cold to run outside, so I ran up and down the stairs. My brother thought I was crazy!

This May I stood at the start again. I ran carefully for the first five hundred metres. The other players were in front of me, but I didn't worry. In the last minute I ran as fast as I could. I passed one boy, then two more. I didn't win the race. I came fourth, but I was happier than the champion!`,
  "race = poyga; crazy = aqldan ozgan; carefully = ehtiyotkorlik bilan; as fast as I could = qoʻlimdan kelgancha tez", [
    Q("Why did the writer come last a year ago?", "Bir yil oldin muallif nega oxirgi keldi?", ["He started too quickly", "He started late", "He was ill on that day"], "I started too fast"),
    Q("What was the coach's advice?", "Murabbiyning maslahati nima edi?", ["Train more, step by step", "Choose another sport", "Buy better shoes"], "Run slowly first, and then a little more quickly every week."),
    T("In winter he ran inside.", "Qishda u ichkarida yugurdi.", true, "I ran up and down the stairs"),
    Q("What happened in the race this May?", "Bu may oyidagi poygada nima boʻldi?", ["He came fourth", "He won", "He came last again"], "I came fourth"),
    Q("Why was he so happy?", "U nega bunchalik xursand edi?", ["He was much better than before", "He got a big prize", "The champion was his brother"], "I was happier than the champion!"),
  ]),
  R("Seven days without a phone", `
Last month our teacher gave us strange homework: seven days without a phone! I agreed to try, but I was sure I would give up on the first day.

Day one was terrible. I kept looking for my phone. I couldn't message my friends or listen to music, and I didn't know what time it was!

On day three I decided to visit my grandfather. We enjoyed talking and playing chess. He showed me old family photos: not on a screen, but in a big book. I had never asked to see them before.

On day six I finished reading a long book. I slept well too, because there were no messages at night.

On day eight I turned my phone on. There were 214 messages, but only three were important! I still like using my phone, but now I turn it off at nine every evening.`,
  "strange = gʻalati; kept looking = qidiraverdim; showed = koʻrsatdi; important = muhim", [
    Q("What did the writer learn?", "Muallif nimani oʻrgandi?", ["Life is good with less phone time", "Phones are always bad", "Homework should be easier for students"]),
    Q("How did the writer feel on day one?", "Birinchi kuni muallif oʻzini qanday his qildi?", ["Bad", "Calm", "Proud"], "Day one was terrible."),
    T("The grandfather showed photos on a phone.", "Bobo suratlarni telefonda koʻrsatdi.", false, "not on a screen, but in a big book"),
    Q("Why did the writer sleep better?", "Muallif nega yaxshiroq uxladi?", ["No messages came at night", "The days were very busy", "The bed was new"], "there were no messages at night"),
    Q("What does the writer do differently now?", "Muallif endi nimani boshqacha qiladi?", ["Turns the phone off in the evening", "Never uses a phone", "Answers every message before he sleeps"], "now I turn it off at nine every evening"),
  ]),
  R("Messages about a picnic", `
**Malika:** Hi Tom! What are you doing this Saturday? We're having a picnic near the river. Would you like to come?

**Tom:** I'd love to, but I'm busy in the morning. I'm playing in a football match at ten.

**Malika:** That's OK! We're leaving at one o'clock. Javohir's father is driving us. We're meeting in front of the school.

**Tom:** Great! What should I bring?

**Malika:** Nodira is making sandwiches and I'm bringing fruit. Can you bring some drinks? And pack a warm jacket, because we're staying until eight. We're having a barbecue in the evening!

**Tom:** Sounds fun! What about Sunday? I'm going to a concert with my sister, and we have a free ticket.

**Malika:** Oh, I can't! My cousin is getting married on Sunday. I'm wearing my new dress. But thank you!

**Tom:** Have a great time at the wedding! See you on Saturday at one.`,
  "until = …gacha; sounds fun = qiziq ekan; free = bepul; getting married = turmush quryapti", [
    Q("Why are they writing to each other?", "Ular nega bir-biriga yozyapti?", ["To plan the weekend", "To talk about homework", "To say sorry"]),
    Q("What is Tom doing on Saturday morning?", "Tom shanba ertalab nima qiladi?", ["Playing football", "Making sandwiches", "Going to a concert"], "I'm playing in a football match at ten."),
    Q("What should Tom bring?", "Tom nima olib kelishi kerak?", ["Drinks and a jacket", "Fruit and a tent", "Sandwiches and a ball"], "Can you bring some drinks? And pack a warm jacket"),
    T("They are going to the picnic by bus.", "Ular piknikka avtobusda borishadi.", false, "Javohir's father is driving us."),
    Q("Why can't Malika go to the concert?", "Malika nega konsertga bora olmaydi?", ["She is going to a wedding", "She doesn't have a ticket", "She has a football match"], "My cousin is getting married on Sunday."),
  ]),
  R("Clean the path!", `
Last Sunday twenty students from School 12 went hiking in the mountains near Charvak. But they weren't there for the view. They were there for the rubbish!

"I love walking here, but the path was full of litter," says Javohir. "There were bottles in the grass and plastic bags in the trees. If animals eat plastic, they get ill. Sheep and cows die every year because of it."

The students collected thirty bags of rubbish in four hours. They will recycle the bottles, and the school will use the money to buy young trees. "If we plant fifty trees this autumn, the birds will come back," says their teacher.

What can you do? It's simple. If you take food to the countryside, take your rubbish home. If you see one bottle, pick it up. If everyone does this, nature will say thank you!`,
  "litter = axlat; collected = yigʻishdi; bottles = butilkalar; simple = oddiy", [
    Q("Why did the students go to the mountains?", "Oʻquvchilar nega togʻga borishdi?", ["To collect rubbish", "To see the view", "To watch birds"], "They were there for the rubbish!"),
    Q("Why is plastic dangerous for animals?", "Plastik hayvonlar uchun nega xavfli?", ["They eat it and get ill", "They can't see it in the grass", "It makes the water cold"], "If animals eat plastic, they get ill."),
    Q("What will the school do with the money?", "Maktab pulga nima qiladi?", ["Buy trees", "Buy bags", "Go on a trip"], "the school will use the money to buy young trees"),
    T("The students worked for four hours.", "Oʻquvchilar toʻrt soat ishlashdi.", true, "The students collected thirty bags of rubbish in four hours."),
    Q("What does the writer ask us to do?", "Muallif bizdan nimani soʻraydi?", ["Take our rubbish home", "Stop eating in the countryside", "Go to Charvak every Sunday"], "If you take food to the countryside, take your rubbish home."),
  ]),
  R("The school play", `
On Friday our class did a play for the whole school. For me it was the most frightening day of the year.

I am not good at speaking in front of people. A week before, I was so worried that I couldn't sleep. "Your part is longer than mine," said my friend Nodira, "but you know it better. Everyone is nervous. Even actors!"

At four o'clock I stood behind the door. My hands were cold. The room was full, and I could see my grandparents in the first row. Were they bored? Were they tired after the long journey?

Then I walked out and said my first words. People laughed in the right places! After five minutes I wasn't frightened. I was excited! The hour was over too quickly.

"That was the most interesting play of my life," said my grandfather. I have never felt so proud. The best part? He asked me for my autograph!`,
  "play = spektakl; row = qator; over = tugadi; autograph = dastxat", [
    Q("How did the writer's feelings change?", "Muallifning hissiyoti qanday oʻzgardi?", ["From frightened to proud", "From happy to angry", "From excited to bored"], "I have never felt so proud."),
    Q("What did Nodira do?", "Nodira nima qildi?", ["She made the writer feel better", "She took the writer's part", "She laughed at the writer on the stage"], "Everyone is nervous. Even actors!"),
    T("The writer's part was short.", "Muallifning roli qisqa edi.", false, "Your part is longer than mine"),
    Q("What does 'The room was full' mean?", "“The room was full” nimani bildiradi?", ["There were a lot of people", "It was very hot", "There were many chairs"], "The room was full, and I could see my grandparents in the first row."),
    T("The grandfather liked the play.", "Boboga spektakl yoqdi.", true, "That was the most interesting play of my life"),
  ]),
  R("The wrong shoes", `
Two weeks ago Aziz ordered some shoes online. They were black, they were on sale, and there was a 30% discount. "I don't need to try them on," he thought. "I know my size!"

The parcel arrived on Monday. Aziz opened it and put the shoes on. They didn't fit! They were size 34, not 43. He looked at his order again. It wasn't the shop's mistake. It was his.

He called the shop. "Could I give them back, please?" he asked. "Of course," said the shop assistant. "Could you send them back in the same box with the receipt? We will send you a bigger size. The delivery is free, but you have to wait a week."

Aziz nearly said yes. Then his little sister picked up the shoes and put them on. They were perfect! "Could I keep them?" she asked. So Aziz paid for two pairs of shoes that month.`,
  "fit = mos kelmoq; mistake = xato; keep = olib qolmoq; pairs = juftlar", [
    Q("What was the problem with the shoes?", "Poyabzal bilan qanday muammo boʻldi?", ["The wrong size", "The wrong colour", "The high price"], "They were size 34, not 43."),
    Q("Who made the mistake?", "Kim xato qildi?", ["Aziz", "The shop", "The delivery man"], "It wasn't the shop's mistake. It was his."),
    T("Aziz tried the shoes on before he bought them.", "Aziz sotib olishdan oldin poyabzalni kiyib koʻrdi.", false, "I don't need to try them on"),
    Q("What does the shop need from Aziz?", "Doʻkonga Azizdan nima kerak?", ["The box and the receipt", "More money", "A photo of the shoes"], "Could you send them back in the same box with the receipt?"),
    Q("What happened to the small shoes?", "Kichik poyabzal nima boʻldi?", ["His sister kept them", "He sent them back", "He sold them online"], "So Aziz paid for two pairs of shoes that month."),
  ]),
  R("My hero is a librarian", `
When people talk about heroes, they often talk about kings, singers or inventors. My hero is a woman who lives in our street. Her name is Zulfiya, and she is seventy-two.

Zulfiya was a teacher who loved books. When she stopped working, there was no library in our area. So she opened one in her garage! At first there were only fifty books, which were all her own. Then neighbours brought books that they didn't need. Today there are more than three thousand.

It is a place that is always full of children. Zulfiya reads to the little ones and helps the older ones with their homework. She doesn't get any money for it. "A book that sits on a shelf is sad," she says. "It needs a reader!"

I admire her because she saw a problem and didn't wait for somebody else. She is an example for all of us.`,
  "neighbours = qoʻshnilar; shelf = tokcha; needs = muhtoj; somebody else = boshqa birov", [
    Q("Why is Zulfiya the writer's hero?", "Zulfiya nega muallifning qahramoni?", ["She saw a problem and did something", "She was a famous singer many years ago", "She has a lot of money"], "she saw a problem and didn't wait for somebody else"),
    Q("Where is the library?", "Kutubxona qayerda?", ["In her garage", "In a school", "In the city centre"], "So she opened one in her garage!"),
    Q("Where did most of the books come from?", "Kitoblarning koʻpi qayerdan keldi?", ["From people in the area", "From a big shop", "From other libraries"], "Then neighbours brought books that they didn't need."),
    T("Children have to pay in Zulfiya's library.", "Zulfiyaning kutubxonasida bolalar pul toʻlaydi.", false, "She doesn't get any money for it."),
    Q("'A book that sits on a shelf is sad.' What does she mean?", "“A book that sits on a shelf is sad” degani nima?", ["People should read books, not just keep them", "Her shelves are too old", "Most books in the library have sad stories"], "It needs a reader!"),
  ]),
  R("One hour before the party", `
It is Saturday, five o'clock. In one hour my grandparents will arrive for their fiftieth wedding anniversary. They think it is just a family dinner. They don't know that sixty guests are coming!

Is everything ready? My sister has already decorated the garden with balloons. My father has just cooked a huge plov, and it smells delicious. My mother has already called all the relatives. But we have a problem: the cake hasn't arrived yet! And my brother, who has the music, has just sent a message. He has missed his bus.

Half past five. The cake has just come, but they have written the wrong name on it! It says "Happy birthday, Tom!" There is no time to change it.

Six o'clock. The door opens. "Surprise!" we all shout. My grandmother starts to cry, and my grandfather looks at the cake. "Who is Tom?" he asks. We have already told this story a hundred times!`,
  "anniversary = yillik; huge = juda katta; shout = baqirmoq; surprise = kutilmagan sovgʻa", [
    Q("What is the family celebrating?", "Oila nimani nishonlayapti?", ["Fifty years of marriage", "Tom's birthday", "A new house"], "their fiftieth wedding anniversary"),
    Q("What don't the grandparents know?", "Buvi va bobo nimani bilmaydi?", ["That many guests are coming", "That there will be a dinner", "That it is Saturday"], "They don't know that sixty guests are coming!"),
    T("At five o'clock the food is ready, but the cake isn't there.", "Soat beshda ovqat tayyor, lekin tort hali yoʻq.", true, "the cake hasn't arrived yet!"),
    Q("What is wrong with the cake?", "Tortning nimasi notoʻgʻri?", ["It has another person's name on it", "It is too small for sixty guests", "It is broken"], "they have written the wrong name on it!"),
    Q("Why has the family told this story so often?", "Oila bu voqeani nega koʻp aytib beradi?", ["The mistake was funny", "The party was boring", "The grandparents were angry"], "\"Who is Tom?\" he asks."),
  ]),
];
