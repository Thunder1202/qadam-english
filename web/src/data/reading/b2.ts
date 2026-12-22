import { Q, R, T3, type Reading } from "./build";

/* B2 readings: about 250–310 words. Questions also test inference, the writer's opinion and words in context. */
export const B2_READING: Reading[] = [
  R("In defence of the pessimist", `
For the last thirty years, bookshops have been telling us to look on the bright side. Optimists, we hear, are healthier, richer and more popular. There is some truth in this. People who believe that a setback is temporary usually bounce back faster than those who dwell on it. But is it always wise to expect the best?

Psychologists have been studying a group they call "defensive pessimists". Before an exam or a job interview, these people imagine everything that could go wrong: the bus is late, the first question is impossible, the computer crashes. It sounds exhausting. Yet instead of falling into despair, they use their worry as a plan. They leave home earlier, prepare for the impossible question and save their work twice. When researchers asked them to "think positive" instead, they actually did worse.

The opposite mistake is common too. Optimists tend to underestimate how long a task will take. Ask anyone who has been renovating a kitchen "for just two more weeks" since last spring.

Perhaps the useful question is not whether the glass is half full or half empty, but what you intend to do about it. An optimist who never prepares is simply lucky for a while. A pessimist who never tries is safe but stuck. The people who thrive seem to borrow from both sides: they hope for a good result, and they pack an umbrella.

So if you have a gloomy friend who keeps asking "But what if…?", don't tell them to cheer up. Invite them to your next planning meeting.`,
  "temporary = vaqtinchalik; bounce back = qaddini tiklamoq; dwell on = (yomon narsani) oʻylayvermoq; despair = umidsizlik; stuck = joyidan jilmaydigan; gloomy = tushkun kayfiyatli", [
    Q("What is the writer's main argument?", "", ["Some pessimism can be useful", "Pessimists live longer than optimists", "Positive thinking never works"]),
    Q("What do defensive pessimists do with their worry?", "", ["They turn it into preparation", "They hide it from other people", "They let it stop them from trying"], "they use their worry as a plan"),
    Q("Why does the writer mention a kitchen?", "", ["To show that optimists misjudge time", "To show that home repairs are expensive", "To show that pessimists are practical"], "Optimists tend to underestimate how long a task will take."),
    T3("Telling defensive pessimists to think positively had a bad effect.", "", "T", "they actually did worse"),
    Q("'They pack an umbrella' means that successful people…", "", ["prepare for problems", "expect the worst", "travel a lot"], "they hope for a good result, and they pack an umbrella"),
  ]),
  R("The letter in the drawer", `
By the time Rustam found the letter, his brother had been living abroad for eleven years. They had not spoken for nine of them.

The quarrel itself had been almost nothing. Their father had left them a small workshop, and Rustam had sold the old machines without asking. His brother had said something unforgivable on the phone, and Rustam had said something worse. After that each of them had waited for the other to apologise. Birthdays had passed. A niece had been born, and Rustam had learned about it from a neighbour.

He was looking for a passport when he pulled the drawer too hard and it fell. Behind it lay an envelope with his own name on it, in his father's careful handwriting. It had clearly been there since before the funeral.

"I know you will want to sell the machines," his father had written. "Do it. They are worth nothing, and I kept them only because I am sentimental. But tell your brother first. He learned to walk holding on to the blue one."

Rustam read it four times. All those years he had thought of himself as the practical one, the one who had been insulted. It had never occurred to him that his brother had not been angry about money at all.

He didn't write a clever message. He had made that mistake before, explaining so much that the apology disappeared. Instead he took a photo of the letter and typed two lines underneath: "I should have told you. I'm sorry about the blue one."

The reply came before he had put the drawer back. It was a photo too: a small girl, not quite two, standing up with both hands on a blue chair.`,
  "quarrel = janjal; workshop = ustaxona; sentimental = xotiralarga bogʻlanib qolgan; insulted = haqoratlangan; occurred to = xayoliga keldi; funeral = dafn marosimi", [
    Q("What did Rustam finally understand?", "", ["The machines had been full of memories for his brother", "The machines had been worth a lot of money", "His father had always wanted him to keep the workshop"], "He learned to walk holding on to the blue one."),
    Q("What had happened before the drawer fell?", "", ["The brothers had been silent for nine years", "The brothers had met and argued at the funeral", "Rustam had written several apologies"], "They had not spoken for nine of them."),
    T3("The father had agreed with selling the machines.", "", "T", "Do it. They are worth nothing"),
    Q("Why did Rustam keep his message so short?", "", ["Long explanations can hide an apology", "He was still angry with his brother", "He had to find his passport quickly"], "explaining so much that the apology disappeared"),
    Q("What does the brother's reply suggest?", "", ["He is ready to forgive", "He wants his money back", "He hasn't understood the message"], "a small girl, not quite two, standing up with both hands on a blue chair"),
  ]),
  R("The staircase that played music", `
In a busy underground station in Stockholm, almost everybody used to take the escalator. Then, one night, a team turned the stairs next to it into a giant piano. Each step played a note. The next day many more people than usual chose to climb. Nobody had ordered them to. Nobody had offered them money. They had simply been nudged.

A nudge is a small change that steers our behaviour without taking away our freedom to choose. Put fruit at eye level in a school canteen, and more children will probably take it. The cakes are still there; they are just harder to notice. In some countries people become organ donors automatically unless they opt out, and the difference this makes must have saved some lives.

Not everyone is delighted. Critics say that nudges treat adults like children. If a government can quietly influence what we eat, they ask, what else might it influence? There is also the question of who is doing the nudging. A shop that puts sweets next to the till can't be thinking about our health. The same technique that helps us can empty our pockets.

Then there is a more practical doubt. The piano was fun, but how many of those travellers were still climbing a month later? Novelty wears off, and a clever trick can't replace a serious policy.

Defenders reply that there is no such thing as a neutral choice. Something has to be at eye level. Something has to happen if you never fill in the form. If we are being pushed anyway, they argue, it might as well be in a direction that we would choose for ourselves, and it should always be done in the open.`,
  "escalator = eskalator; canteen = oshxona; organ donors = aʼzo donorlari; opt out = rad etmoq; till = kassa; novelty wears off = yangilik zavqi oʻtib ketadi", [
    Q("What is the purpose of the text?", "", ["To present both sides of nudging", "To persuade people to use the stairs", "To warn readers about governments"]),
    Q("What makes a nudge different from an order?", "", ["People can still choose freely", "People are paid for it", "People always notice it at once"], "without taking away our freedom to choose"),
    Q("Why are the sweets next to the till mentioned?", "", ["Nudges are not always for our own good", "Shops sell more fruit than sweets now", "Children should not go shopping alone"], "The same technique that helps us can empty our pockets."),
    T3("Travellers in Stockholm were still using the piano stairs a month later.", "", "NG"),
    Q("What do defenders of nudges believe?", "", ["Every choice is arranged in some way", "Adults behave like children", "Nudges work best when they are kept secret"], "there is no such thing as a neutral choice"),
  ]),
  R("The case of the missing trophy", `
On the morning of the school's fiftieth anniversary, the silver chess trophy vanished from its glass case. The lock hadn't been broken. Whoever had taken it must have had a key.

There were three keys. One belonged to the headteacher, who had been in Bukhara since Thursday, so she couldn't have done it. The second belonged to Mr Sodiqov, the caretaker. The third hung in the chess club room, where anybody might have borrowed it.

Two fifteen-year-olds, Laylo and Tom, decided to investigate. Suspicion quickly fell on Mr Sodiqov. He had been seen near the case on Friday evening, and when Laylo asked him about it, he turned red and looked at his shoes. "He's hiding something," Tom whispered.

"He is," said Laylo. "But look at the case. What do you notice?"

"Nothing. It's empty."

"It's *clean*. Every other case in this corridor is covered in dust. A thief might have wiped away his fingerprints, but would he have polished the inside of the glass as well?"

They went back to the caretaker's room and knocked. There was a strong smell of chemicals. On the table, on an old newspaper, stood the trophy, and it was shining like a mirror. Mr Sodiqov sighed.

"I wanted it to look right for today," he said. "Then I saw what was written underneath, and I didn't know what to do. Look."

Laylo turned the cup over. Under fifty years of dirt, a line of tiny letters had appeared: *First champion, 1975: A. Sodiqov.*

"My sister," he said. "Nobody remembers that a girl won it. I must have sat here for an hour."

If they hadn't asked, he would have put it back without a word. Instead, that afternoon, Laylo read the name aloud to four hundred people.`,
  "trophy = kubok; caretaker = maktab qorovuli; suspicion = shubha; dust = chang; fingerprints = barmoq izlari; polished = yaltiratib tozalagan", [
    Q("Why couldn't the headteacher have taken the trophy?", "", ["She was in another city", "She didn't have a key", "She was with the students"], "who had been in Bukhara since Thursday"),
    Q("Which clue changed Laylo's mind about a theft?", "", ["The inside of the case was clean", "The lock of the case was broken", "The third key had disappeared"], "would he have polished the inside of the glass as well?"),
    Q("Why did Mr Sodiqov turn red?", "", ["He was keeping a personal discovery to himself", "He had broken the glass of the case by accident", "He was planning to sell the trophy"], "Then I saw what was written underneath, and I didn't know what to do."),
    T3("Mr Sodiqov's sister still plays chess.", "", "NG"),
    Q("What does the ending suggest about the school?", "", ["It had forgotten part of its own history", "It didn't allow girls in the chess club", "It planned to buy a new trophy"], "Nobody remembers that a girl won it."),
  ]),
  R("The repair cafe", `
On the first Saturday of every month, a queue forms outside a community centre in Tashkent. People are holding toasters, lamps, headphones and, in one case, a talking doll that has stopped talking. They have come to have them repaired, for nothing.

The idea of the repair cafe started in Amsterdam in 2009 and has spread to thousands of places since. Volunteers bring tools and patience. Visitors bring broken things and, usually, a cake. But there is one rule: you don't just hand over your kettle and leave. You sit down next to the volunteer and help.

"People think these objects are magic boxes," says Farrukh, a retired engineer. "Then we open one up, and there is a loose wire. You can see their faces change." He reckons that about two thirds of the things on his table can be saved. The rest have been designed so that nobody can get inside: glued instead of screwed, or built around a battery that can't be replaced.

That makes him angry. "My mother had the same sewing machine for fifty-one years. She had it serviced twice. Now a phone is considered old after three." He has little time for the argument that new models use less energy. Making a device, he points out, often does more damage than using it.

Of course, a few volunteers with screwdrivers won't stop the mountain of e-waste. Several governments are now passing "right to repair" laws, which force companies to sell spare parts. Farrukh welcomes them, but he thinks the cafe does something a law can't.

At the next table an eight-year-old presses a button. "I'm hungry!" shouts the doll. The whole room applauds.`,
  "volunteers = koʻngillilar; loose wire = boʻshab qolgan sim; reckons = deb hisoblaydi; glued = yelimlangan; spare parts = ehtiyot qismlar; e-waste = elektron chiqindi", [
    Q("What is special about the repair cafe?", "", ["Visitors take part in the repair", "Visitors pay with old machines", "Visitors can buy spare parts there"], "You sit down next to the volunteer and help."),
    Q("Why can't some objects be saved?", "", ["They were made to be impossible to open", "They are too old for modern tools", "Their owners don't want to wait for new parts"], "The rest have been designed so that nobody can get inside"),
    T3("Farrukh agrees that buying new models is better for the planet.", "", "F", "Making a device, he points out, often does more damage than using it."),
    Q("'He has little time for the argument' means that Farrukh…", "", ["doesn't accept it", "is too busy to hear it", "hasn't thought about it"], "He has little time for the argument that new models use less energy."),
    Q("What does Farrukh probably think the cafe can do that a law can't?", "", ["Change how people see their things", "Make companies lower their prices", "Reduce the number of volunteers"], "You can see their faces change."),
  ]),
  R("What will your job be called?", `
In 1995 nobody was training to become an app designer, a drone pilot or a social media manager. The words barely existed. So when a careers adviser asks a fourteen-year-old "What do you want to be?", the honest answer may be: "I don't know yet, and neither do you."

By 2040, experts predict, many routine tasks will have been automated. That doesn't mean that robots will be sitting at every desk. History suggests something messier. When cash machines appeared, people were sure that bank clerks would disappear. In fact, in many countries the number of clerks went on growing for years, because branches became cheaper to run. What changed was the work itself: less counting, more talking.

The same thing is probably happening again. A machine can already compare two thousand X-rays before a doctor has finished her coffee. It can't sit down with a frightened family and explain what the shadow on the picture means. In ten years' time doctors will still be doing that, and perhaps they will be doing more of it.

It would be dishonest, though, to pretend that everyone will win. Some workers will have lost jobs they were good at, and telling a fifty-year-old driver to "just reskill" is easier than paying for his lessons. How countries deal with this will matter more than any new invention.

What should students do, then? Predictions about particular jobs ought to be taken with a pinch of salt. Predictions about people are safer. Employers will still be looking for somebody who can learn quickly, work with others and notice when the machine is wrong.

That last skill may turn out to be the most valuable of all. After all, somebody has to know enough to disagree.`,
  "barely = zoʻrgʻa; routine = bir xil, kundalik; clerks = xizmatchilar; messier = chalkashroq; reskill = yangi kasb oʻrganmoq; valuable = qimmatli", [
    Q("What is the best summary of the text?", "", ["Jobs will change, and human skills will still matter", "Most people will be unemployed by 2040", "Students should choose their job as early as possible"]),
    Q("What does the example of cash machines show?", "", ["Technology can change a job without ending it", "Banks made a mistake when they bought them", "Bank clerks refused to learn new skills"], "What changed was the work itself: less counting, more talking."),
    T3("The writer believes that no one will suffer from automation.", "", "F", "It would be dishonest, though, to pretend that everyone will win."),
    Q("What is the writer's attitude to telling drivers to 'just reskill'?", "", ["Critical: it is easy to say but costly to do", "Positive: it is the simplest solution", "Neutral: it is a problem for the drivers themselves"], "telling a fifty-year-old driver to \"just reskill\" is easier than paying for his lessons"),
    Q("Why does somebody have to 'know enough to disagree'?", "", ["Machines can make mistakes", "Employers like arguments", "Predictions are always wrong"], "notice when the machine is wrong"),
  ]),
  R("How a supermarket reads your mind", `
You went in for milk. You came out with milk, two chocolate bars, a candle and a plant. What happened?

Very little in a supermarket is there by accident. Designers admit that they put the milk at the back on purpose: to reach it, you have to walk past everything else. Fresh bread is baked near the entrance, because the smell makes us hungry, and hungry people buy more. Slow music encourages us to walk slowly. The most expensive brands sit at eye level, while the cheaper ones are waiting down by your knees.

Then there are the numbers. We know perfectly well that 9,990 is the same as 10,000, but our brain reads from the left and stops early. "Three for the price of two" persuades us to buy two more than we needed. "Only four left!" is supposed to make us act before we think, and online the same trick appears next to every hotel room.

Do these tricks mislead us? Companies deny doing anything wrong. They claim that they are simply helping customers to find what they like. Consumer groups accuse them of exploiting mental shortcuts that nobody can switch off. Both sides have a point. No one forces you to pick up the candle. On the other hand, no one mentions why it is there.

Researchers recommend three simple defences. Write a list and stick to it. Never shop when you are hungry. And before you fall for a bargain, ask yourself a question: "Would I want this at the full price?" If the answer is no, you haven't saved money. You have just spent it more cheerfully.`,
  "on purpose = ataylab; brands = brendlar; mislead = chalgʻitmoq; accuse = ayblamoq; exploiting = foydalanib qolish; bargain = arzon xarid", [
    Q("Why is the milk at the back of the shop?", "", ["So that customers see more products", "So that it stays cold and fresh", "So that it is near the bread"], "to reach it, you have to walk past everything else"),
    Q("What does the writer say about the price 9,990?", "", ["It looks smaller than it really is", "It is usually a mistake by the shop", "It helps poor customers"], "our brain reads from the left and stops early"),
    T3("Supermarkets sell more candles than plants.", "", "NG"),
    Q("What is the writer's view of the companies and the consumer groups?", "", ["Each of them is partly right", "Only the companies are honest", "Neither of them understands shoppers"], "Both sides have a point."),
    Q("What does the last sentence suggest?", "", ["A discount on something useless is still a waste", "Cheerful customers usually save the most money", "People should only buy things at full price"], "You have just spent it more cheerfully."),
  ]),
  R("The brain was never meant to read", `
Nobody is born with a reading brain. Speaking comes naturally: put a baby among people who talk, and it will talk too. Reading is different. Writing was invented only about five thousand years ago, which is far too recent for evolution to have built a "reading centre". So every child who learns to read has to do something remarkable: borrow parts of the brain that were meant for recognising faces and objects, and teach them to recognise letters instead.

Once those circuits exist, they are astonishingly fast. A skilled reader can't look at the word "lemon" without understanding it. Many will even feel their mouth water.

But not all reading is the same. When we skim a page on a phone, we tend to jump: the first line, half of the second, then straight down the left side. That is an excellent way to find a train time. It is a poor way to follow an argument, or to feel what a character is feeling. Several studies have found that people remember the order of events in a story less well after reading it on a screen, although the difference is usually small and not every experiment agrees.

Some researchers worry that if we only practise skimming, we will forget how to do anything else. One of them admitted trying to reread a novel she had loved as a student and failing to get past the first pages. She didn't give up reading it. She forced herself to spend twenty minutes a day on it, and after two weeks her old concentration started to come back.

That is the encouraging part. The brain that learned to rush can learn to slow down. It just needs a chair, a book, and a phone in another room.`,
  "evolution = evolyutsiya; remarkable = hayratlanarli; circuits = (miyadagi) zanjirlar; skim = tez koʻz yugurtirmoq; character = qahramon; concentration = diqqatni jamlash", [
    Q("What is the main idea of the text?", "", ["Deep reading is a learned skill that needs practice", "Reading on screens damages the brain for ever", "Children should learn to read before they speak"]),
    Q("Why has the brain got no natural 'reading centre'?", "", ["Writing is too new", "Reading is too easy", "Letters look like faces"], "which is far too recent for evolution to have built a \"reading centre\""),
    T3("Studies of reading on screens have not all had the same result.", "", "T", "not every experiment agrees"),
    Q("According to the writer, skimming is…", "", ["useful for some purposes", "always a bad habit", "the best way to read stories"], "That is an excellent way to find a train time."),
    Q("What does the researcher's experience show?", "", ["Lost concentration can be trained again", "Some novels are too hard to read twice", "Two weeks is too short to change a habit"], "after two weeks her old concentration started to come back"),
  ]),
  R("Water from the fog", `
In parts of Morocco's Anti-Atlas mountains it hardly ever rains. For generations, women and girls spent up to four hours a day carrying water home from distant wells. Yet for much of the year the mountains above their villages are wrapped in thick fog, which is nothing but water that has not yet fallen.

Today that fog is being harvested. Huge nets have been put up on the mountain tops. When the wind blows the fog through them, tiny drops are caught in the mesh, run together and drip into a pipe. No electricity is needed. On a good day, thousands of litres are collected, cleaned and sent down to taps in people's homes.

The idea is an old one. Certain desert beetles are known to drink in a similar way: they stand on a sand dune before sunrise, let the fog settle on their backs and wait for it to run down to their mouths. It is believed that people on some dry islands once collected water that dripped from trees.

Fog nets are not a miracle. They only work where there are both mountains and regular fog, and the first ones were often torn apart by storms. The model that is being used now had to be redesigned several times before it survived the winter.

What has changed is not only the water supply. Since the taps were installed, girls have had time for school. Women, who had always managed the water, were given mobile phones and trained to report problems with the system. "We used to count the day in trips to the well," one of them is quoted as saying. "Now I have to think about what to do with the morning."`,
  "wells = quduqlar; fog = tuman; mesh = toʻr; beetles = qoʻngʻizlar; sand dune = qum tepaligi; torn apart = yirtib tashlangan", [
    Q("What problem did the villages have?", "", ["Water had to be carried a long way", "The wells were full of salt", "It rained too heavily in winter"], "women and girls spent up to four hours a day carrying water home from distant wells"),
    Q("What moves the fog through the nets?", "", ["The wind", "An electric machine", "A system of pipes"], "When the wind blows the fog through them"),
    Q("Why are beetles mentioned?", "", ["They get water in a similar way", "They damage the nets", "They live in wells near the villages"], "Certain desert beetles are known to drink in a similar way"),
    T3("Fog nets are only useful in certain places.", "", "T", "They only work where there are both mountains and regular fog"),
    Q("What does the woman's comment at the end show?", "", ["She now has free time she never had", "She misses the walk to the well", "She finds the new system confusing"], "Now I have to think about what to do with the morning."),
  ]),
  R("The four-day experiment", `
When Dilorom, who runs a small design company, told her staff that they would be working four days a week for the same salary, there was a long silence. "They thought it was a joke," she says. "Then they thought I was about to fire someone."

She had her reasons. The year before, two of her best designers had burned out. One, whose desk had been the tidiest in the office, simply stopped opening his emails. "He was the person who never said no," she remembers. "I should have noticed that that was the problem."

The experiment, which lasted six months, had one condition: the work still had to be done. So the team looked hard at where their time was going. The Monday meeting, which nobody had ever enjoyed, was cut from ninety minutes to twenty. Messages that weren't urgent had to wait until the afternoon. People who needed quiet put a small red flag on their desk.

The results were better than anyone had expected, although not perfect. The company finished as many projects as before, and only one person called in sick. However, two clients who were used to getting an answer on Fridays complained, and one designer said that the four days had become so intense that she missed chatting in the kitchen.

Dilorom has kept the system, with changes. Somebody is now always available on Friday, and there is an hour on Wednesday when working is not allowed.

Would it suit every business? She doubts it. A hospital can't close for a day, and shops whose customers come at weekends would struggle. "It isn't really about four days," she says. "It's about asking which part of the week is work, and which part is just theatre."`,
  "staff = xodimlar; burned out = holdan toygan; urgent = shoshilinch; intense = zich, ogʻir; available = (aloqada) boʻlgan; struggle = qiynalmoq", [
    Q("Why did Dilorom start the experiment?", "", ["Good workers had become exhausted", "The company was losing a lot of money", "Her staff had asked for it"], "two of her best designers had burned out"),
    Q("How did the team manage to do the same work in less time?", "", ["They cut time that was being wasted", "They worked late every evening", "They took on fewer projects than before"], "the team looked hard at where their time was going"),
    T3("Other companies in the city have copied Dilorom's idea.", "", "NG"),
    Q("What was one disadvantage of the four-day week?", "", ["There was less time to be sociable", "More people were calling in sick", "Meetings became longer"], "she missed chatting in the kitchen"),
    Q("By 'just theatre' Dilorom means activities that…", "", ["look like work but achieve little", "are creative and entertaining", "take place outside the office"], "which part of the week is work, and which part is just theatre"),
  ]),
  R("A city that turned the volume down", `
Although we can close our eyes, we can't close our ears. That may be why noise is the kind of pollution we complain about most and measure least.

Its effects are more serious than many people imagine. Even when we sleep through the traffic, our body doesn't: the heart beats a little faster every time a motorbike passes. Over many years, this adds up. Health experts now link constant traffic noise not only to poor sleep but also to heart disease.

Some cities have decided to act. In Barcelona, groups of nine blocks have been turned into "superblocks", where most cars have to go around rather than through. Inside, the speed limit is about walking pace. Where there used to be parking spaces, there are now trees, benches and ping-pong tables. Despite early protests from shop owners, who feared losing customers, many residents now say they can hear birds and, more surprisingly, their neighbours' conversations.

The change has not pleased everyone. Streets just outside the superblocks can be busier than before. Prices are another worry: a street that is quiet and green soon becomes a street that is expensive, and the people who fought for it may not be able to stay.

Nevertheless, quiet doesn't always need a grand plan. In some towns a smoother road surface has made a clear difference. Others have replaced loud leaf blowers with brooms.

And silence, it turns out, is not what most of us want anyway. When people are asked to describe a pleasant street, they rarely mention an empty one. They talk about water, leaves, children playing, somebody practising the piano badly behind an open window. However noisy a city is, the trick is not to switch the sound off. It is to choose what we hear.`,
  "measure = oʻlchamoq; adds up = yigʻilib boradi; residents = aholi; benches = oʻrindiqlar; brooms = supurgilar; grand plan = ulkan reja", [
    Q("Why does the writer say noise affects us even at night?", "", ["The body reacts while we sleep", "Most accidents happen at night", "Motorbikes are louder in the dark"], "the heart beats a little faster every time a motorbike passes"),
    Q("What is a 'superblock'?", "", ["An area that most cars must go round", "A very tall block of flats", "A street with a large car park under it"], "where most cars have to go around rather than through"),
    Q("Why were shop owners against the idea at first?", "", ["They thought fewer people would come", "They didn't like the ping-pong tables", "They had to pay for the trees"], "who feared losing customers"),
    T3("The superblocks have caused some new problems.", "", "T", "Streets just outside the superblocks can be busier than before."),
    Q("What does the writer think a good city should sound like?", "", ["Full of pleasant, human sounds", "Completely silent", "Exactly as noisy as it is now"], "It is to choose what we hear."),
  ]),
  R("The guest who said no three times", `
On his first evening in Tehran, a Canadian student took a taxi. When he asked how much it was, the driver smiled and said, "It is nothing. Be my guest." Delighted, the student thanked him warmly and walked away. He shouldn't have done that. The driver ran after him down the street.

What the student had met was *taarof*, a system of politeness in which people offer things they may not expect you to accept. He should have insisted on paying, perhaps two or three times. He needn't have felt too embarrassed, though: almost every visitor has a similar story.

Every culture has rules like this, and the people who follow them hardly ever notice that they exist. In parts of China, an empty plate may suggest that your host hasn't fed you enough. In many European families, a full one suggests that you didn't like the food. In Japan it is perfectly acceptable to slurp your noodles, whereas in Britain the same sound would stop the conversation. Uzbek hosts fill a guest's tea bowl only a little way, so that they can pour again and again. A visitor who doesn't know this might think that the family is short of tea!

Should we learn all the rules before we travel? It would be impossible, and rules are changing all the time: young people in every country break half of them. It is also worth remembering that a list of "dos and don'ts" describes a habit, not a person.

What nearly always works is attention. Watch what others do, wait a second longer than you normally would, and if you get it wrong, laugh at yourself before anyone else has to. The Canadian student did exactly that. He and the driver ended up drinking tea together, and he paid for it. The driver only refused twice.`,
  "politeness = xushmuomalalik; insisted on = turib oldi; host = mezbon; slurp = shoʻpillatib ichmoq; short of = yetishmaydigan; refused = rad etdi", [
    Q("What mistake did the student make in the taxi?", "", ["He believed that the ride was really free", "He offered the driver too much money", "He forgot to say thank you"], "Delighted, the student thanked him warmly and walked away."),
    Q("Why might a visitor misunderstand an Uzbek host?", "", ["The bowl is not filled to the top", "The tea is served without food", "The host drinks before the guest"], "Uzbek hosts fill a guest's tea bowl only a little way"),
    T3("A sound that is fine in Japan would be rude in Britain.", "", "T", "In Japan it is perfectly acceptable to slurp your noodles"),
    Q("What is the writer's opinion of lists of 'dos and don'ts'?", "", ["They have limits", "They should be learned by heart", "They are full of lies"], "describes a habit, not a person"),
    Q("How do we know the student had learned something?", "", ["He understood that the first 'no' wasn't final", "He took a different taxi the next day", "He decided never to drink tea with strangers again"], "The driver only refused twice."),
  ]),
  R("Second place", `
Imagine that you have trained for twelve years. You get up at five, you miss weddings and birthdays, and one summer afternoon you come second in the biggest race of your life. Eight years later a letter arrives. The winner cheated. The medal is yours.

This happens more often than people think. Samples from big competitions are now kept for up to ten years and tested again with better methods. As a result, dozens of athletes have received their medals long after the event, sometimes in an office, once in the food court of an airport.

"I was glad, of course," says one runner who was moved from fourth to third. "But if they had caught her then, I would have stood on that podium with my father in the crowd. He died in the meantime. If they had caught her then, I might have a different career today." Nobody gives you back the sponsors, the photographs or the moment.

It is easy to say that cheats should be banned for life. The reality is more complicated. Some athletes were teenagers whose coaches told them that they were taking vitamins. Others took a common medicine for a cold without checking the list. If the rules were less strict, everybody would claim to be innocent; if they were stricter, somebody innocent would certainly be punished.

There is also a question that fans prefer not to ask. We demand new records every year. We pay to see the impossible. If we didn't, would so many people risk their health to give it to us?

The runner has hung her medal in the kitchen, not in the living room. "It's real," she says, "and I earned it. But I look at it the way you look at a letter that was sent to your old address."`,
  "cheated = aldadi, qoidani buzdi; samples = namunalar; podium = shohsupa; in the meantime = shu orada; sponsors = homiylar; strict = qattiqqoʻl", [
    Q("Why do some athletes receive medals years later?", "", ["Old samples are tested again", "Competitions run out of medals", "Winners give their medals away"], "tested again with better methods"),
    Q("What does the runner regret most?", "", ["Losing a moment that can't be repeated", "Losing the prize money", "Training for so many years"], "I would have stood on that podium with my father in the crowd"),
    Q("What is the writer's view of punishing cheats?", "", ["Any rule will sometimes be unfair", "Every cheat should be banned for life", "Punishments should be removed"], "The reality is more complicated."),
    T3("The writer thinks fans are partly responsible.", "", "T", "We demand new records every year."),
    Q("Why does she compare the medal to a letter sent to an old address?", "", ["It came too late to have its full meaning", "It was lost by the post office for eight years", "It had the wrong name on it"], "a letter that was sent to your old address"),
  ]),
  R("The list on the fridge", `
When Madina was nineteen, she wrote a bucket list. It had forty things on it: see the northern lights, learn to dive, run a marathon, speak five languages. She stuck it on the fridge and felt wonderful for about a week.

Ten years later, most of the forty boxes were still empty. If she had been braver, she thought, she would be a different person now. Then one evening her four-year-old asked what the paper was. "Things I'd like to do before I get old," said Madina. The boy studied it. "Where is making soup with me?" he asked.

She laughed, but the question stayed with her. She took a pen and started a second list, of things she had done without planning them. She had taught her grandmother to use a phone. She had taken a job she was afraid of, and stayed. She had given up on the marathon but got into the habit of walking to work with a neighbour who had recently lost his wife. None of it had been on the fridge.

Lists like Madina's have become a kind of industry. There are books of a thousand places you must see before you die, and influencers who look forward to tomorrow's adventure while filming today's. There's nothing wrong with ambition: someone who never aims at anything rarely hits it. The danger comes when we put off living until the boxes are ticked, or choose dreams because they would look good in a photo.

Madina hasn't thrown the old list away. She crossed out twenty-six lines that, she realised, belonged to somebody else. She has kept the northern lights. She has booked a diving lesson. And at the bottom, in wobbly capital letters, there is a new line that she ticks off every Sunday.`,
  "northern lights = shimol yogʻdusi; dive = suvga shoʻngʻimoq; bucket list = orzular roʻyxati; aims at = nishonga oladi; crossed out = oʻchirib tashladi; wobbly = qiyshiq", [
    Q("What did the boy's question make Madina do?", "", ["Think again about what matters", "Stop having any dreams", "Learn to cook a better kind of soup"], "the question stayed with her"),
    Q("What was on the second list?", "", ["Valuable things she had never planned", "Places she had visited with her son", "Mistakes she wanted to forget"], "things she had done without planning them"),
    T3("The writer believes that ambition is harmful.", "", "F", "There's nothing wrong with ambition"),
    Q("Why did she cross out twenty-six lines?", "", ["They weren't really her own dreams", "They were too expensive for her family", "She had already done them"], "belonged to somebody else"),
    Q("What is probably the 'new line' at the bottom?", "", ["Making soup with her son", "Running a marathon", "Seeing the northern lights"], "there is a new line that she ticks off every Sunday"),
  ]),
  R("Eight glasses and other stories", `
You should drink eight glasses of water a day. Sugar makes children hyperactive. Cold weather gives you a cold. Most of us have heard these "facts" so often that we have never asked where they come from.

Take the eight glasses. One popular explanation goes back to a report from the 1940s, which said that adults needed about two and a half litres a day. So many people repeated this that hardly anyone noticed the next sentence: most of that water is already in our food. For a healthy person, thirst is usually a good enough guide, although on a very hot day, or during sport, it makes sense to drink before you feel it.

The sugar story is such a strong belief that it survives even when it is tested. In one experiment, all the children were given a drink with no sugar in it. Half of the mothers were told that it was full of sugar. Those mothers described their children as wilder, and watched and criticised them more closely. The sugar was not in the glass. It was in the parents' heads.

Why do such myths last? Partly because they contain a grain of truth. We do catch more colds in winter, but mainly because we spend more time indoors, close to other people and their viruses. Partly because the truth is too dull to share. "Eat a variety of things, not too much, and sleep enough" will never get a million views.

And there is money in it. A myth can be put on a bottle and sold.

So when somebody tells you that a single food will burn fat or "clean" your body, ask two questions: who found this out, and who is selling it? If it is the same person, keep your wallet closed.`,
  "hyperactive = haddan tashqari serharakat; litres = litr; thirst = chanqoq; grain of truth = zarracha haqiqat; dull = zerikarli; wallet = hamyon", [
    Q("What did people miss in the 1940s report?", "", ["Food gives us a lot of the water we need", "Adults need more water than children", "Thirst can be dangerous for athletes"], "most of that water is already in our food"),
    Q("What did the experiment with mothers show?", "", ["Expectations change what we see", "Sugar makes children wild", "Children don't like sugar-free drinks"], "It was in the parents' heads."),
    T3("Cold air is the main cause of winter colds.", "", "F", "mainly because we spend more time indoors"),
    Q("Why, according to the writer, does good advice not spread?", "", ["It isn't exciting", "It is hard to understand", "It costs too much"], "the truth is too dull to share"),
    Q("What does the writer want readers to be?", "", ["Suspicious of people who profit from a claim", "Careful about how much water they drink", "Afraid of reading about health online"], "who found this out, and who is selling it?"),
  ]),
  R("The other ten thousand hours", `
Having watched a six-year-old play a difficult piece on the piano, most people say the same thing: "What a gift!" Few ask how many hours are hidden behind those four minutes.

Interviewed about their childhood, successful musicians rarely describe magic. They describe a parent who sat next to them, a teacher who was kind at the right moment, and a great many boring Tuesdays. A well-known study of violin students found that the best players had practised thousands of hours more than the others by the age of twenty. Inspired by this, journalists invented a "rule": ten thousand hours of practice will make anyone an expert.

The researchers themselves never said that. Looking at later studies, scientists have concluded that practice explains part of the difference between people, but by no means all of it. Some learn faster from the start. The kind of practice matters too. Playing the same easy tune for ten years, you will become very good at one easy tune.

What surprises many people is how the brain responds. Trained musicians show stronger connections between the areas for hearing and movement. However, this doesn't prove that music makes you better at maths, as some advertisements promise. Having looked carefully at the evidence, most experts are cautious: learning music chiefly makes you better at music.

Is that so disappointing? Asked why she still practises at eighty-one, a retired teacher in Samarkand looked puzzled. She started the dutar at sixty-seven, knowing that she would never perform in a concert hall. "My fingers are slow and my neighbours are patient," she says. "But yesterday, for about ten seconds, it sounded exactly the way I had heard it in my head."

There is no rule about how many hours that takes.`,
  "gift = tugʻma isteʼdod; violin = skripka; concluded = xulosa qildi; by no means = aslo; cautious = ehtiyotkor; dutar = dutor", [
    Q("What does the writer say about the 'ten thousand hours' rule?", "", ["It was a simplification by journalists", "It was proved by several later studies", "It only works for people who play the violin"], "journalists invented a \"rule\""),
    Q("What does the 'easy tune' example show?", "", ["Practice must be challenging to be useful", "Easy music is the best for beginners", "Ten years is not enough to learn a tune"], "The kind of practice matters too."),
    T3("Most experts believe that music lessons improve maths results.", "", "F", "learning music chiefly makes you better at music"),
    Q("Why does the woman in Samarkand play?", "", ["For the joy of getting it right", "To prepare for a concert in a big hall", "To annoy her neighbours"], "it sounded exactly the way I had heard it in my head"),
    T3("She learned the dutar from a professional musician.", "", "NG"),
  ]),
  R("The school without a timetable", `
It is on Friday afternoons that the difference is easiest to see. In most schools, students are watching the clock. In this one, a small state school on the edge of a Finnish town, a group of thirteen-year-olds is arguing about a bridge.

They have been given a problem, not a subject. The town needs a footbridge over a railway line. What should it be made of? Who will pay? What will it look like in snow? In order to answer, they need physics, maths, art and the ability to write a letter to the council that will actually be read. What they don't get is a lesson called "maths" followed by a lesson called "art".

Finnish schools are regularly praised abroad, and visitors often go home with a shopping list: no uniforms, little homework, short days. It is not these things that make the system work, says one headteacher. "What people don't copy is the boring part. Our teachers study for five years. It is they who decide how to teach. And the school in a rich area is much the same as the school in a poor one."

Nor is everything perfect. The country's results in international tests have been falling for more than a decade, and nobody is quite sure why. Critics believe that projects like the bridge suit confident students and leave quieter ones behind. What worries others is that teenagers simply read less than they used to.

Perhaps the lesson is that a school system can't be ordered from a catalogue. What works in a town of nine thousand people may fail in a class of forty. But a good question can travel anywhere.

Back in the classroom, the argument has been settled. The bridge will be wooden. A girl who has hardly spoken all afternoon points at the drawing. "Where," she asks, "will the wheelchair go?"`,
  "council = shahar kengashi; praised = maqtaladi; decade = oʻn yil; critics = tanqidchilar; settled = hal boʻldi; wheelchair = nogironlar aravachasi", [
    Q("How are the students learning?", "", ["By solving a real problem with several subjects", "By copying the design of a bridge from another town", "By choosing whichever lesson they like"], "They have been given a problem, not a subject."),
    Q("What does the headteacher think makes the system work?", "", ["Well-trained teachers and equal schools", "Short days and little homework", "Modern buildings and the newest computers"], "What people don't copy is the boring part."),
    T3("Finland's test results have been getting better for ten years.", "", "F", "have been falling for more than a decade"),
    Q("What does 'can't be ordered from a catalogue' mean?", "", ["You can't simply copy another country's schools", "School furniture should be made locally", "Good schools cost more money than most towns have"], "What works in a town of nine thousand people may fail in a class of forty."),
    Q("Why does the text end with the girl's question?", "", ["A quiet student noticed something important", "The students had to start their project again", "The girl disagreed with using wood"], "A girl who has hardly spoken all afternoon points at the drawing."),
  ]),
  R("How to change a mind", `
Think of the last time you changed your mind about something important. Was it because somebody shouted at you? Probably not. And yet, when we want to change someone else's mind, that is more or less what we do. We collect facts, raise our voice and wait for the other person to surrender.

It rarely works. To begin with, facts are not received by an empty brain. They arrive in a house that is already furnished. If a new fact doesn't fit, most of us find it easier to throw out the fact than the sofa. What's more, an attack makes people defend themselves, and every time they repeat their argument, they believe it a little more.

So what does work? Studies of long, friendly conversations on the doorstep, in which volunteers mainly asked questions and listened, have found small but lasting changes in opinion. In other words, people don't move because they have been defeated. They move because they have been heard, and because, while explaining their view, they notice the holes in it themselves.

A second method is to agree first. A skilled speaker finds the part of your opinion that she honestly shares and starts from there. That said, there is a thin line between persuasion and manipulation. The test is simple: would she be comfortable if you could see exactly what she was doing?

On the other hand, we should perhaps ask why we are so keen to change others in the first place. Conversations in which only one person is allowed to be wrong are not really conversations. If you go in hoping to persuade, you should be willing to come out persuaded.

Ultimately, the most powerful sentence in any argument may be the one that is hardest to say. It isn't "Let me explain." It is "I hadn't thought of that."`,
  "surrender = taslim boʻlmoq; furnished = jihozlangan; doorstep = ostona; defeated = yengilgan; manipulation = hiyla bilan boshqarish; ultimately = pirovardida", [
    Q("Why does the writer compare the brain to a furnished house?", "", ["New facts must fit what we already believe", "Clever people have more room for new ideas", "It takes a lot of money to change opinions"], "If a new fact doesn't fit, most of us find it easier to throw out the fact than the sofa."),
    Q("What can happen when we attack someone's opinion?", "", ["They become more certain of it", "They quickly agree to end the argument", "They forget what they wanted to say"], "every time they repeat their argument, they believe it a little more"),
    T3("The doorstep conversations changed everybody's opinion completely.", "", "F", "small but lasting changes in opinion"),
    Q("How can we tell persuasion from manipulation?", "", ["Honest persuasion doesn't need to be hidden", "Manipulation is always louder", "Honest persuasion never begins with agreement"], "would she be comfortable if you could see exactly what she was doing?"),
    Q("What attitude does the writer recommend?", "", ["Be ready to change your own mind too", "Avoid talking about important subjects", "Prepare more facts than the other person"], "you should be willing to come out persuaded"),
  ]),
];
