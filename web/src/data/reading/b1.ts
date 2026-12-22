import { Q, R, T3, type Reading } from "./build";

/* B1 readings: about 170 words in unit 1, about 230 by unit 18. Questions: main idea, facts, True / False / Not given, a word in context, reading between the lines. */
export const B1_READING: Reading[] = [
  R("A name with a story", `
My full name is Bakhtiyor, but nobody calls me that. At home I am Baxa, and at school I am "Lucky", because my name means "lucky man" and I once found a phone on the way to an exam.

I am named after my grandfather. He grew up in a small village near Khiva and he was one of nine children. When he was a teenager, he moved to Tashkent alone with one suitcase. At first life was hard. He was a cleaner in the day and a student at night. Later he became an engineer, got married and settled down. He built the house where we live now.

When I was younger, I was not proud of my name. It is long, and foreign visitors can never pronounce it. Then my grandmother gave me an old letter. My grandfather wrote it in the week I was born. "I am happy that the boy has my name," it says. "I hope he has an easier childhood than mine."

He died when I was two, so I don't remember his voice. But every time a teacher reads my full name from a list, I sit up a little straighter.`,
  "named after = sharafiga nomlangan; settled down = oʻrnashib qoldi; proud of = faxrlanadigan; childhood = bolalik; pronounce = talaffuz qilmoq", [
    Q("What is the main idea of the text?", "Matnning asosiy fikri nima?", ["Why a name became important to the writer", "How to choose a name for a baby", "Why people move from villages to cities"]),
    Q("Why do his friends call him 'Lucky'?", "Nega doʻstlari uni “Lucky” deb ataydi?", ["His name has that meaning, and he found a phone", "He always gets the best marks in every exam he takes", "His grandfather was a lucky man too"], "because my name means \"lucky man\" and I once found a phone"),
    T3("His grandfather worked and studied at the same time.", "Bobosi bir vaqtda ham ishlagan, ham oʻqigan.", "T", "He was a cleaner in the day and a student at night."),
    T3("His grandfather wrote letters to all his grandchildren.", "Bobosi hamma nevaralariga xat yozgan.", "NG"),
    Q("'I sit up a little straighter.' What does this show?", "“I sit up a little straighter” nimani koʻrsatadi?", ["He is proud of his name now", "He is afraid of his teachers", "His chair is not comfortable"], "I sit up a little straighter"),
  ]),
  R("I'll do it tomorrow", `
Kamola has an English project for Friday. It is Monday, so she has plenty of time. On Tuesday she cleans her desk instead. On Wednesday she watches "just one" video about how to write a good project, and then nine more about cats. On Thursday night she drinks three cups of tea, works until 2 a.m. and hates every minute of it.

Does this sound like you? Many people think that students like Kamola are lazy, but that isn't always true. We often put off a task because it makes us feel worried or bored. We avoid the feeling, not the work. For a short time we feel better. Then the deadline comes closer and we feel much worse.

So what helps? First, make the start very small. Don't write "do my project" on your list. Write "open the notebook and write one sentence". When you begin, it usually becomes easier to continue. Second, put your phone in another room, because it is hard to resist something that is next to your hand. Third, tell a friend your plan. We don't like breaking our promises.

And don't be too angry with yourself. Studies show that students who forgive themselves after a bad week often start earlier the next time.`,
  "plenty of = koʻp; put off = keyinga surmoq; resist = oʻzini tiymoq; promises = vaʼdalar; forgive = kechirmoq", [
    Q("What does the writer want to do?", "Muallifning maqsadi nima?", ["Explain why we delay work and give advice", "Show that Kamola is a lazy student", "Help students choose a good project for their class"]),
    Q("Why do people often put off a task?", "Odamlar nega koʻpincha vazifani keyinga suradi?", ["It gives them an unpleasant feeling", "They have too many other tasks to do", "They don't understand it"], "because it makes us feel worried or bored"),
    T3("Kamola got a bad mark for her project.", "Kamola loyihasi uchun yomon baho oldi.", "NG"),
    Q("Which is the best first step, in the writer's opinion?", "Muallif fikricha, eng yaxshi birinchi qadam qaysi?", ["Write one sentence", "Watch a video about projects", "Write a long list of tasks"], "Write \"open the notebook and write one sentence\"."),
    T3("It can help students to forgive themselves after a bad week.", "Yomon haftadan keyin oʻzini kechirish oʻquvchiga yordam berishi mumkin.", "T", "students who forgive themselves after a bad week often start earlier the next time"),
  ]),
  R("The phone basket", `
It is seven o'clock in the evening. The Yusupov family are having dinner, and something is missing: nobody is looking at a screen. Four phones are lying in a basket near the door.

"It was my idea," says the mother. "We were sitting at the same table, but we weren't together. My son was scrolling through videos, my daughter was answering messages, and my husband was reading the news. I was talking to myself!"

So the family set a rule. From seven to nine, all phones go into the basket. The children argued about it for a week. "I was anxious," says Sardor, fifteen. "I thought my friends were writing something important, and I was missing it. In fact, they were only sending funny pictures."

Now, two months later, things are changing. Sardor is learning to cook. His sister is reading more, and she is sleeping better too. The father has a different problem. "I'm losing every game of chess," he laughs. "My daughter is getting too good."

Not every evening is perfect. Sometimes a phone rings and somebody jumps up. "Then we all shout 'Basket!'" says the mother. "We are not against phones. We just want two hours a day when we pay attention to each other."`,
  "missing = yetishmayapti; scrolling through = (ekranda) surib koʻrmoq; set a rule = qoida oʻrnatdi; anxious = xavotirda; pay attention to = eʼtibor bermoq", [
    Q("What is the best title for this text?", "Bu matnga eng mos sarlavha qaysi?", ["Two hours without screens", "Why children need new phones", "How to win at chess"]),
    Q("Why did the mother want a rule?", "Ona nega qoida oʻrnatmoqchi boʻldi?", ["The family weren't really talking", "The phones were too expensive", "The children had bad marks"], "We were sitting at the same table, but we weren't together."),
    T3("Sardor's friends were writing about something important.", "Sardorning doʻstlari muhim narsa haqida yozishgan.", "F", "In fact, they were only sending funny pictures."),
    T3("The family wants to stop using phones completely.", "Oila telefondan butunlay voz kechmoqchi.", "F", "We are not against phones."),
    Q("Why is the father losing at chess?", "Ota nega shaxmatda yutqazyapti?", ["His daughter is playing better and better", "He is always thinking about the news he has read", "He doesn't know the rules well"], "My daughter is getting too good."),
  ]),
  R("Lights over the lake", `
On a clear night last August, Javohir and his cousin were fishing at a lake when they spotted something strange. Four bright lights appeared above the mountains. They were flying in a perfect line, and they made no sound. A minute later they vanished.

"I don't usually believe in aliens," says Javohir, "but I couldn't think of any other explanation. My hands were shaking!"

He posted a video, and by the morning thousands of people were discussing it. Some claimed that it was a visit from another world. Others said that Javohir made up the whole story. Then a teacher called Ms Rahimova wrote a short comment: "I know what this is. Look at the sky at the same time tomorrow."

The next evening, a small crowd was waiting at the lake. The lights came back! Ms Rahimova smiled and showed everyone an app on her phone. The lights were satellites: machines that travel around the Earth and send internet signals. People can see them after sunset, because the sun is still shining on them high above us. When they fly into the Earth's shadow, they seem to disappear.

"I'm a little sad," says Javohir. "I wanted a mystery. But now I look up every night, and I understand what I see. Maybe that is even better."`,
  "spotted = koʻrib qoldi; vanished = gʻoyib boʻldi; claimed = daʼvo qildi; satellites = sunʼiy yoʻldoshlar; shadow = soya", [
    Q("What is the text about?", "Matn nima haqida?", ["A strange sight that had a simple answer", "A teacher who believes in aliens", "The best place to go fishing at night"]),
    Q("What were the lights?", "Chiroqlar nima edi?", ["Machines that send internet signals", "Lights from houses in the mountains", "Planes from a city airport"], "The lights were satellites: machines that travel around the Earth and send internet signals."),
    Q("In the text, 'made up' means…", "Matnda “made up” … degani.", ["invented something that isn't true", "wrote something for a newspaper", "forgot an important part"], "Others said that Javohir made up the whole story."),
    T3("Ms Rahimova teaches science.", "Ms Rahimova tabiiy fanlardan dars beradi.", "NG"),
    Q("How does Javohir feel at the end?", "Oxirida Javohir oʻzini qanday his qiladi?", ["A bit sad, but interested in the sky", "Angry with the teacher who wrote to him", "Afraid of going back to the lake"], "I'm a little sad"),
  ]),
  R("A robot called Bunyod", `
Last year a hospital in Seoul bought six robots. They didn't look like people. They looked like small cupboards on wheels! Their task was simple: they carried medicine and clean sheets from one floor to another.

Nurse Dilfuza, who moved to Korea from Samarkand, remembers the first week. "I didn't trust them," she says. "I thought they came to replace us. One robot stopped in front of the lift and didn't move for an hour. An old man asked it for tea!"

Then things improved. The robots learned the map of the building and they never got tired. The nurses walked about four kilometres less every day, so they spent more time with sick people. Dilfuza gave one robot a name, Bunyod, and put a small Uzbek hat on it. Children stopped crying when they saw it.

But one night the electricity went off and the robots stopped. The nurses switched on their torches and carried out all the work by hand. A woman who couldn't sleep held Dilfuza's hand until the morning.

"That night I understood something," says Dilfuza. "Bunyod is a helpful machine, and I would rather have it than not. It can carry a hundred sheets. But it can't hold anyone's hand."`,
  "sheets = choyshablar; trust = ishonmoq; replace = oʻrnini bosmoq; torches = qoʻl chiroqlari; would rather have = afzal koʻraman", [
    Q("What is the main message?", "Asosiy xulosa nima?", ["Robots can help people but not replace them", "Hospitals don't need robots at all", "Robots are better workers than most of the nurses"]),
    Q("What did the robots do?", "Robotlar nima ish qildi?", ["They moved things around the building", "They gave medicine to children at night", "They cleaned the floors at night"], "they carried medicine and clean sheets from one floor to another"),
    T3("At first Dilfuza was worried about her job.", "Avvaliga Dilfuza ishi haqida xavotirlangan.", "T", "I thought they came to replace us."),
    T3("The robots cost more than the hospital wanted to pay.", "Robotlar kasalxona oʻylaganidan qimmatga tushgan.", "NG"),
    Q("What happened when the electricity went off?", "Elektr oʻchganda nima boʻldi?", ["The nurses did all the work themselves", "The robots worked more slowly", "Everybody had to leave the hospital"], "carried out all the work by hand"),
  ]),
  R("Before it was a scarf", `
In the market in Margilan, a silk scarf was lying on a table. A tourist was looking at the price. "It's only a scarf," he said. "Why is it so expensive?" The old man who was selling it smiled and offered him a cup of tea. While they were drinking it, he told him this story.

A few months ago, this scarf was thousands of tiny white eggs. In spring, small worms came out of them. For a month they did nothing but eat. While families in the villages were sleeping, somebody was always getting up to give them fresh leaves from mulberry trees.

Then each worm made a white ball around itself, a cocoon, from one long thread. That thread can be almost a kilometre long! Workers put the cocoons in hot water and pulled the threads out carefully by hand.

After that, artists tied the threads and coloured them, again and again, with a different colour each time. While one woman was preparing the red, another was drying the yellow. Finally a weaver sat down at a wooden machine and made the cloth. On a good day she finished two or three metres.

The tourist put down his empty cup. He was quiet for a moment. Then he bought two scarves.`,
  "silk = ipak; worms = qurtlar; mulberry = tut; thread = ip; weaver = toʻquvchi; cloth = mato", [
    Q("Why does the old man tell the story?", "Chol bu hikoyani nega aytib beradi?", ["To explain the price", "To teach the tourist to make silk", "To sell him some tea"], "Why is it so expensive?"),
    Q("What do the worms eat?", "Qurtlar nima yeydi?", ["Leaves", "Cocoons", "Eggs"], "fresh leaves from mulberry trees"),
    T3("The threads get all their colours at the same time.", "Iplar hamma rangni bir vaqtda oladi.", "F", "with a different colour each time"),
    T3("The old man made the scarf himself.", "Sharfni cholning oʻzi toʻqigan.", "NG"),
    Q("Why did the tourist buy two scarves?", "Turist nega ikkita sharf sotib oldi?", ["He understood how much work was in them", "The old man gave him a lower price", "He wanted to give one to the weaver"], "He was quiet for a moment. Then he bought two scarves."),
  ]),
  R("One bag at a time", `
Every year people throw away millions of tonnes of plastic, and a lot of it ends up in rivers and seas. Sea animals eat it because it looks like food. Scientists have found plastic in the stomachs of birds, turtles and whales. They have even found tiny pieces in the water that we drink.

Nigora, a student from Nukus, has decided to do something about it. For the last two years she has refused every plastic bag that a shop has offered her. She has kept a small notebook too. So far she has written down 1,140 bags.

"One bag is nothing," people have told her many times. But the idea has spread. Her mother has made cotton bags from old curtains, and her neighbours have started to use them. The baker on their street has not given out a plastic bag since March. He puts bread in paper now.

Has Nigora saved the planet? No, and she knows it. "Big companies make most of the packaging," she says, "so they have to change too. I have written to three of them. Only one has answered." She laughs. "But they have promised to use less plastic next year. I've put the letter on my wall."`,
  "ends up in = oxiri … ga tushadi; turtles = toshbaqalar; refused = rad etdi; curtains = pardalar; packaging = qadoq; promised = vaʼda berdi", [
    Q("What is the best title for this text?", "Bu matnga eng mos boshqa sarlavha qaysi?", ["A small change that spreads", "How to make bags from curtains", "Animals that live in the sea"]),
    Q("Why do sea animals eat plastic?", "Dengiz hayvonlari nega plastik yeydi?", ["They think it is food", "There are no fish left", "They like the colours"], "Sea animals eat it because it looks like food."),
    Q("What does Nigora write in her notebook?", "Nigora daftariga nima yozadi?", ["How many bags she has said no to", "Which shops sell plastic bags", "How much money she has saved"], "So far she has written down 1,140 bags."),
    T3("The baker uses paper now.", "Nonvoy endi qogʻoz ishlatadi.", "T", "He puts bread in paper now."),
    T3("All three companies answered Nigora's letters.", "Uchala kompaniya ham Nigoraning xatlariga javob berdi.", "F", "Only one has answered."),
  ]),
  R("The surprise that wasn't", `
Have you ever kept a secret from your best friend? I have, and it nearly ended our friendship.

Last month our class planned a surprise party for Malika. She has been my best friend since we were six, so I had to keep quiet about it for two whole weeks. That was harder than I thought. Every time she asked, "What are you doing on Saturday?", I said, "Nothing," and my face went red.

By the second week Malika knew that something was wrong. She saw me whispering with two girls in the corridor. When she came closer, we stopped talking. That evening she sent me a message: "You have never lied to me before. Have I done something bad?"

I felt terrible. I didn't know what to do. I couldn't tell the truth, but I couldn't lose my friend either. In the end I wrote, "You haven't done anything wrong. I promise. Trust me until Saturday."

On Saturday she opened the door and thirty people shouted, "Surprise!" Malika cried and laughed at the same time. Then she hugged me and whispered, "I guessed on Tuesday. You are the worst liar in the world, and I love you for it."

I have kept many secrets since then. But I have never tried to keep one from Malika.`,
  "whispering = shivirlashayotgan; corridor = yoʻlak; trust = ishonmoq; hugged = quchoqladi; liar = yolgʻonchi", [
    Q("What was the secret?", "Sir nima edi?", ["A party for Malika", "A bad mark in an exam", "A new friend in class"], "our class planned a surprise party for Malika"),
    Q("Why did Malika get worried?", "Malika nega xavotirlandi?", ["Her friend was acting strangely", "Nobody remembered her birthday", "She heard about the party"], "When she came closer, we stopped talking."),
    T3("The writer told Malika about the party before Saturday.", "Muallif Malikaga ziyofat haqida shanbadan oldin aytib qoʻydi.", "F", "I couldn't tell the truth"),
    T3("Malika knew about the party a few days before it.", "Malika ziyofat haqida bir necha kun oldin bilgan.", "T", "I guessed on Tuesday."),
    Q("Why does Malika love that her friend is a bad liar?", "Doʻsti yolgʻon gapira olmasligi Malikaga nega yoqadi?", ["It means she is honest", "It makes parties more fun", "It helps her to win games"], "You are the worst liar in the world, and I love you for it."),
  ]),
  R("Your first day on Mars", `
Imagine that it is the year 2075 and you are going to spend your first day on Mars. What will it be like?

You won't wake up to a blue sky. The sky on Mars is usually a dusty orange, but at sunset it turns blue. Rust gives the ground its red colour. You must put on your spacesuit before you go outside, because there is almost no oxygen. The average temperature is about 60 degrees below zero, so you will need a very good heater.

There is some good news. Gravity on Mars is much weaker than on Earth. If you weigh 60 kilos here, you will feel like 23 kilos there. You will jump higher than any champion! Your day will also be about forty minutes longer, so you can stay in bed a little.

But don't send a message to your family and wait for a quick reply. Mars is so far away that a message takes between three and twenty-two minutes to arrive. "How are you?" "Fine!" That short conversation may take more than half an hour.

And how long is the journey? With the spacecraft we have today, it takes about seven months. So choose your travel friends carefully. You are going to see their faces every single day.`,
  "dusty = changli; rust = zang; spacesuit = skafandr; heater = isitgich; gravity = tortishish kuchi; weigh = vazni … boʻlmoq", [
    Q("What is the text mainly about?", "Matn asosan nima haqida?", ["What life on Mars would be like", "How to build a spacecraft", "Why people want to leave Earth"], "What will it be like?"),
    Q("When is the sky on Mars blue?", "Marsda osmon qachon koʻk boʻladi?", ["When the sun goes down", "In the middle of the day", "When it is very cold"], "at sunset it turns blue"),
    T3("A day on Mars is shorter than a day on Earth.", "Marsda bir kun Yerdagidan qisqaroq.", "F", "Your day will also be about forty minutes longer"),
    T3("People have already chosen the first team for Mars.", "Marsga birinchi jamoa allaqachon tanlangan.", "NG"),
    Q("Why should you choose your travel friends carefully?", "Nega hamrohlarni ehtiyotkorlik bilan tanlash kerak?", ["You will be together for months", "They will need to be very strong", "They must speak many languages"], "it takes about seven months"),
  ]),
  R("The price of a cup of tea", `
My grandfather likes to tell me that everything was cheaper when he was young. "For the price of your sandwich," he says, "I could buy lunch for the whole class!" He is right. But was life really easier then?

Let's look at a simple example. Imagine a small cafe that sells tea for 5,000 soums. One winter the weather is terrible, and farmers grow less tea. The tea leaves become more expensive. Then the price of gas goes up, so boiling the water costs more. The cafe owner has two choices: she can earn less money, or she can ask for 6,000 soums. This is happening in thousands of shops at the same time. We call it inflation.

Is it always bad? Not exactly. If prices go up slowly and salaries go up faster, people can afford more than before. That is what happened to my family. My grandfather paid less for his lunch, but his salary was much smaller too. He saved for eleven months to buy his first bicycle. My father bought one after a week of work.

The most difficult time is when prices rise more quickly than salaries. Then even careful people have to cut back on things they need.

I explained all this to my grandfather. He thought about it. "Fine," he said. "But the tea was better."`,
  "owner = egasi; earn = ishlab topmoq; inflation = inflyatsiya; afford = qurbi yetmoq; rise = koʻtarilmoq; cut back on = tejamoq, kamaytirmoq", [
    Q("What does the writer explain?", "Muallif nimani tushuntiradi?", ["Why prices change and what it means for people", "How to open a small cafe and earn a lot of money", "Why old people don't like modern food"]),
    Q("Why does the cafe owner ask for more money?", "Kafe egasi nega koʻproq pul soʻraydi?", ["Her costs are higher", "Her tea is better now", "She wants to buy a bicycle"], "The tea leaves become more expensive."),
    T3("The writer's father needed less time than the grandfather to buy a bicycle.", "Velosiped olish uchun otasiga bobosidan kamroq vaqt kerak boʻldi.", "T", "My father bought one after a week of work."),
    Q("When is inflation the biggest problem?", "Inflyatsiya qachon eng katta muammo boʻladi?", ["When salaries grow more slowly than prices", "When salaries grow faster than prices", "When prices don't change for a long time"], "prices rise more quickly than salaries"),
    Q("What does the grandfather's last sentence show?", "Boboning oxirgi gapi nimani koʻrsatadi?", ["He still loves the old days", "He doesn't believe the writer", "He never drinks tea now"], "But the tea was better."),
  ]),
  R("Why teenagers can't get up", `
"You must go to bed earlier!" Many teenagers hear this every day. But should we blame them? Scientists say that it might not be their fault.

When it gets dark, our brain makes something that tells us, "It's time to sleep." In children this happens at about eight or nine in the evening. In teenagers it happens up to two hours later. So a fifteen-year-old who isn't sleepy at ten o'clock may be completely normal. The problem is the alarm. If school starts at eight, teenagers have to wake up while their body still thinks it is night.

Some schools have tried something new. They let students start an hour later. The results were interesting: students slept more, came late less often and felt happier. But it isn't simple. Buses, teachers and parents have to change their plans too, so many schools can't do it.

What can you do if your school doesn't change? You should get some sunlight in the morning, because it wakes your brain up. You shouldn't drink coffee or strong tea after four o'clock. You don't have to go to bed at the same minute every night, but try to keep a routine. And you mustn't believe that you can "save up" sleep on Sunday. If you sleep until noon, Monday morning will be even harder!`,
  "blame = ayblamoq; fault = ayb; completely = butunlay; let = ruxsat berdi; sunlight = quyosh nuri; noon = tush payti", [
    Q("What is the writer's main point?", "Muallifning asosiy fikri nima?", ["Teenagers' bodies have a later sleep time", "Teenagers are lazier than children", "Teenagers sleep too much when they have no school"], "In teenagers it happens up to two hours later."),
    Q("What happened when schools started later?", "Maktablar kechroq boshlanganda nima boʻldi?", ["Students felt better", "Students went to bed at midnight", "Teachers were late more often"], "students slept more, came late less often and felt happier"),
    T3("For many schools it is impossible to start later.", "Koʻp maktablar kechroq boshlay olmaydi.", "T", "many schools can't do it"),
    Q("What helps your brain to wake up?", "Miyaning uygʻonishiga nima yordam beradi?", ["Light", "Strong tea", "A loud alarm"], "You should get some sunlight in the morning, because it wakes your brain up."),
    T3("Sleeping until noon on Sunday makes Monday easier.", "Yakshanba tushgacha uxlash dushanbani osonlashtiradi.", "F", "Monday morning will be even harder!"),
  ]),
  R("A letter that took nine days", `
In 1995 my mother moved to a different city to study. She couldn't send a photo or a message. If she wanted to speak to her parents, she went to the post office, paid the woman at the desk and waited for a phone line. The call lasted three minutes. Usually she wrote letters. A letter took nine days to arrive.

Last week I asked her a question. "Was it terrible?"

"Not at all," she said. "When the letter came, the whole family sat down together. Your grandfather read it aloud, twice. Then the neighbours came and he read it again!" She still has a box with sixty letters in it. She knows some of them by heart.

I looked at my own phone. I am in fourteen group chats. Yesterday I got 312 messages, and I can't remember one of them. I have an account on three platforms and 800 "friends", but only five of them know the name of my cat.

I don't want to go back to 1995. I like seeing my cousin's face when she calls from Korea. The internet is a wonderful invention. But last night I took a piece of paper and an envelope, and I wrote a letter to my grandmother. It was difficult: I couldn't delete anything! It will arrive on Friday. I am sure the neighbours will hear about it.`,
  "lasted = davom etdi; aloud = ovoz chiqarib; by heart = yoddan; wonderful = ajoyib; envelope = konvert", [
    Q("What is the writer comparing?", "Muallif nimani taqqoslayapti?", ["Keeping in touch then and now", "Life in Korea and Uzbekistan", "Post offices and schools"]),
    Q("What did the family do when a letter arrived?", "Xat kelganda oila nima qilardi?", ["They listened to it together", "They put it in a box unread", "They answered it the same day"], "the whole family sat down together"),
    T3("The writer remembers most of yesterday's messages.", "Muallif kechagi xabarlarning koʻpini eslaydi.", "F", "I can't remember one of them"),
    Q("Why does the writer mention the cat?", "Muallif nega mushukni eslatadi?", ["To show that few online friends are close", "To show that people love pets online", "To explain why he needs a new phone"], "only five of them know the name of my cat"),
    T3("The writer thinks the internet is a bad thing.", "Muallif internetni yomon narsa deb oʻylaydi.", "F", "The internet is a wonderful invention."),
  ]),
  R("The island that lost its water", `
Far out in the Indian Ocean there is a small island where about four hundred people live. There aren't many cars, there isn't much noise, and there are lots of palm trees. For tourists it looks like a perfect place. For the locals life is not so simple.

Ten years ago a big storm sent the sea over the land. The flood lasted only a few hours, but the salt water went deep into the ground. Suddenly there was very little drinking water, and hardly any vegetables could grow. A few families moved to the mainland. The rest had to depend on a boat that brought water once a week.

"We had two choices," says Amina, a teacher. "We could leave, or we could learn." The community collected some money and rebuilt every roof on the island. Now, when it rains, the roofs collect the water and send it into big tanks. People planted new trees along the beach too, because the roots hold the sand and slow down the waves.

There is still a lot of work to do. The sea level is rising a few millimetres every year, and nobody knows how much time the island has. "How many years? Fifty? A hundred?" says Amina. "I don't know. But my students are planting trees today, and some of those trees will live longer than me."`,
  "locals = mahalliy aholi; flood = suv toshqini; hardly any = deyarli hech qanday; depend on = bogʻliq boʻlmoq; roots = ildizlar; waves = toʻlqinlar", [
    Q("What is the text mainly about?", "Matn asosan nima haqida?", ["People who found a way to stay on their island", "Tourists who visited a perfect island", "Scientists who study storms and waves in the Indian Ocean"]),
    Q("What was the biggest problem after the flood?", "Toshqindan keyin eng katta muammo nima edi?", ["Salt in the ground", "Too many tourists", "Broken cars"], "the salt water went deep into the ground"),
    Q("How do people get drinking water now?", "Odamlar endi ichimlik suvini qanday oladi?", ["From the rain", "From a river", "From the sea"], "when it rains, the roofs collect the water"),
    T3("Some families left the island after the storm.", "Boʻrondan keyin ayrim oilalar oroldan ketdi.", "T", "A few families moved to the mainland."),
    T3("The government paid for the new roofs.", "Yangi tomlar uchun hukumat pul toʻladi.", "F", "The community collected some money and rebuilt every roof on the island."),
  ]),
  R("Mistakes I am proud of", `
I used to hate speaking English. I knew a lot of grammar and I used to get good marks in tests, but when a foreign visitor asked me a question, I smiled and ran away. I was afraid of making a mistake.

Everything changed because of a chicken. Two summers ago I was working in my aunt's guest house in Khiva. A woman from Ireland asked me what was for dinner. I wanted to say, "We have chicken in the kitchen." But I mispronounced both words, and I said, "We have a kitchen in the chicken." She looked at me. Then we both started to laugh, and we couldn't stop. After that I wasn't afraid of her any more. We talked for an hour.

That night I started a list called "Mistakes I am proud of". Now there are 214 mistakes in it. I revise them every month, and I don't usually make the same one twice.

I didn't use to understand why my teacher said, "Speak more!" Now I do. Grammar and vocabulary are like the parts of a bicycle. You need them, but you don't learn to ride by looking at them. You have to get on and fall off a few times.

My accent isn't perfect, and I still look words up every day. But last week a tourist asked me the way, and I didn't run away. I walked there with him.`,
  "used to = ilgari … edi; guest house = mehmon uyi; mispronounced = notoʻgʻri talaffuz qildim; revise = takrorlamoq; look words up = lugʻatdan qidirmoq", [
    Q("What is the writer's advice for learners?", "Muallif til oʻrganuvchilarga nima maslahat beradi?", ["Speak, even if you make mistakes", "Learn all the grammar rules first", "Write a new list of words every day"], "You have to get on and fall off a few times."),
    Q("Why didn't the writer talk to visitors before?", "Muallif avval mehmonlar bilan nega gaplashmasdi?", ["She was afraid of being wrong", "Her marks in tests were bad", "Her aunt didn't allow it"], "I was afraid of making a mistake."),
    T3("The woman from Ireland was angry about the mistake.", "Irlandiyalik ayolning xatodan jahli chiqdi.", "F", "we both started to laugh"),
    Q("Why does the writer talk about a bicycle?", "Muallif nega velosiped haqida gapiradi?", ["Practice is as important as knowledge", "It is the best way to see Khiva", "She fell and couldn't go to class"], "you don't learn to ride by looking at them"),
    T3("The writer wants to become an English teacher.", "Muallif ingliz tili oʻqituvchisi boʻlmoqchi.", "NG"),
  ]),
  R("If a friend is in trouble", `
Every week readers send us questions about friendship. This week two of them are about the same problem.

**"My best friend and I fell out three weeks ago,"** writes Tom. "I forgot his birthday. He didn't say anything, but now he sits with other people. If I say sorry, he will laugh at me. What should I do?"

If you wait for the perfect moment, it will never come. When people are hurt, they often keep quiet, and quiet can look like anger. Go to him and say three things: what you did, why it was wrong and what you will do next time. Don't start with "but". If he needs time, give him time. A good friend won't laugh.

**"My friend has changed,"** writes Nodira. "She is always sad and she doesn't hang out with us any more. If I ask what is wrong, she says 'nothing'."

If someone says "nothing" with a sad face, it usually means "I don't know how to tell you". Don't ask the same question again and again. Go for a walk with her instead. People open up more easily if they don't have to look at each other. If she talks, listen and don't give advice too soon. And if you think that she is in danger, tell an adult you trust. That isn't breaking a promise. It is taking care of her.`,
  "fell out = urishib qoldik; hurt = xafa boʻlgan; hang out = birga vaqt oʻtkazmoq; open up = koʻnglini ochmoq; danger = xavf", [
    Q("What kind of text is this?", "Bu qanday matn?", ["An advice page", "A story for children", "A news report"], "Every week readers send us questions about friendship."),
    Q("Why hasn't Tom said sorry?", "Tom nega kechirim soʻramagan?", ["He thinks his friend will laugh at him", "He thinks he did nothing wrong", "He has already found new friends at school"], "If I say sorry, he will laugh at me."),
    Q("What should Tom NOT do?", "Tom nima qilmasligi kerak?", ["Begin with 'but'", "Explain what was wrong", "Give his friend time"], "Don't start with \"but\"."),
    T3("Nodira should ask her friend the same question every day.", "Nodira doʻstiga har kuni bir xil savol berishi kerak.", "F", "Don't ask the same question again and again."),
    Q("Why is a walk a good idea?", "Nega sayr qilish yaxshi fikr?", ["It is easier to talk side by side", "Exercise makes people hungry", "Nobody can hear you outside"], "People open up more easily if they don't have to look at each other."),
  ]),
  R("If they called us", `
If a signal arrived from another planet tomorrow, what would we do? It sounds like a question for a film, but some scientists have thought about it seriously.

First, they would check it. Telescopes pick up strange signals every year, and so far every one has had an ordinary explanation. Once, scientists searched for a long time for a mysterious signal that only came at lunchtime. It was the microwave oven in their own kitchen! If a new signal looked real, other telescopes would have to confirm it before anyone told the news.

Then would come the hard question. Should we answer? Some people think we should say hello. If we were alone in the universe, they say, it would be a terrible waste of space. Others disagree. If the aliens were much more intelligent than us, how would we know that they were friendly?

There is another problem: distance. Imagine that the signal came from a star a hundred light-years away. It would be a hundred years old when we heard it. If we replied today, they would get our answer in a century. Our great-great-grandchildren would read the next message.

"What would you say to them?" I asked my little sister. She thought carefully. "If I had only one message," she said, "I would ask them, 'What are you afraid of?' Because if they are afraid of something too, then they are like us."`,
  "pick up = tutib olmoq; so far = hozirgacha; microwave oven = mikrotoʻlqinli pech; confirm = tasdiqlamoq; universe = koinot; century = asr", [
    Q("What does the text discuss?", "Matnda nima muhokama qilinadi?", ["What people would do after a signal from space", "How scientists found life on another planet", "Why films about aliens are so popular"], "what would we do?"),
    Q("Where did the lunchtime signal come from?", "Tushlik paytidagi signal qayerdan kelgan edi?", ["A kitchen", "A star", "A film studio"], "It was the microwave oven in their own kitchen!"),
    T3("Some people think that answering could be dangerous.", "Ayrimlar javob berish xavfli boʻlishi mumkin deb oʻylaydi.", "T", "how would we know that they were friendly?"),
    T3("Scientists have already chosen the words for the first answer.", "Olimlar birinchi javob soʻzlarini tanlab boʻlgan.", "NG"),
    Q("Why would a conversation be so slow?", "Nega suhbat juda sekin boʻlar edi?", ["The planets are very far from each other", "Scientists would need to learn the language", "The telescopes are too old and weak"], "There is another problem: distance."),
  ]),
  R("Half a second", `
A penalty is taken from eleven metres. The ball reaches the goal in less than half a second. So how can a goalkeeper ever save it?

The answer is that the decision is made before the ball is kicked. Goalkeepers are trained to read small signs: the direction of the player's hips, the position of the standing foot, even the player's eyes. All this information is collected by the brain in a moment, and most of it is never noticed by the goalkeeper himself. "I just felt it," they say later.

This skill isn't given to anyone at birth. It is built by practice. In one test, a video of a player was shown to experts and beginners, and it was stopped just before the kick. The experts guessed the direction correctly much more often. Their eyes were not better. Their brains knew where to look.

But the brain can also be beaten by feelings. When a player is very tense, he starts to think about every movement, and actions that are normally automatic become slow. That is why famous players sometimes fail in front of a full stadium. Many teams are now helped by coaches who teach players to breathe slowly and concentrate on one simple thing.

So the next time a penalty is missed, don't shout at the screen too loudly. The hardest match is often played inside the player's head.`,
  "penalty = penalti; direction = yoʻnalish; hips = son va bel qismi; experts = mutaxassislar; tense = asabiy; breathe = nafas olmoq", [
    Q("What is the text about?", "Matn nima haqida?", ["How the brain works in sport", "The history of the penalty", "Famous goalkeepers' lives"]),
    Q("How do goalkeepers know where to jump?", "Darvozabonlar qayerga sakrashni qanday biladi?", ["They notice how the player's body moves", "They wait until the ball is in the air", "They ask their coach before the match"], "Goalkeepers are trained to read small signs"),
    T3("The experts in the test had better eyes than the beginners.", "Sinovdagi mutaxassislarning koʻzi yangi boshlovchilarnikidan yaxshiroq edi.", "F", "Their eyes were not better."),
    Q("Why do famous players sometimes miss?", "Mashhur oʻyinchilar nega baʼzan gol urolmaydi?", ["They think too much", "They train too little", "They kick too hard"], "he starts to think about every movement"),
    T3("Goalkeepers earn more money than other players.", "Darvozabonlar boshqa oʻyinchilardan koʻproq pul oladi.", "NG"),
  ]),
  R("The guest who said no to plov", `
When my cousin's Italian friend came to stay with us, my mother cooked for two days. On the first evening she put a huge dish of plov in the middle of the table. Marco ate a full plate, and my mother asked if he wanted some more. He said that it was delicious, but that he was full. My mother looked at me and asked me what was wrong with her plov!

I explained to Marco that in our culture a good guest is never full after one plate. He laughed and told us that his grandmother was exactly the same. She said that people who left food on the plate had a sad heart.

The next day Marco said that he wanted to cook for us. He asked where he could find good tomatoes, and he told me to buy the freshest ones, not the most beautiful ones. He rolled out the dough by hand, stuffed it with pumpkin and served it with a little butter. My father, who doesn't trust food without meat, asked if there was any lamb in it. Marco told him that there wasn't. My father was silent. Then he asked if he could have some more.

On the last day my mother gave Marco five kilos of rice and some yellow carrots. He told her that it was too heavy for the plane. She told him not to argue. Yesterday he sent us a photo of his grandmother with an enormous dish of plov. The message said that nobody was allowed to stop after one plate.`,
  "full = toʻygan; dough = xamir; stuffed = ichini toʻldirdi; pumpkin = qovoq; lamb = qoʻy goʻshti; enormous = ulkan", [
    Q("What does the story show?", "Hikoya nimani koʻrsatadi?", ["Families in different countries are alike", "Italian food is better than Uzbek food", "Guests should always bring presents"], "his grandmother was exactly the same"),
    Q("Why was the mother worried on the first evening?", "Birinchi oqshom ona nega xavotirlandi?", ["Marco didn't want a second plate", "Marco said the rice was too heavy", "Marco arrived two days late"], "My mother looked at me and asked me what was wrong with her plov!"),
    T3("Marco's food had no meat in it.", "Markoning taomida goʻsht yoʻq edi.", "T", "Marco told him that there wasn't."),
    Q("How do we know the father liked Marco's food?", "Otaga Markoning taomi yoqqanini qayerdan bilamiz?", ["He wanted another plate", "He gave Marco a present", "He asked for the recipe"], "Then he asked if he could have some more."),
    T3("Marco's grandmother cooked plov herself.", "Markoning buvisi plovni oʻzi pishirgan.", "NG"),
  ]),
];
