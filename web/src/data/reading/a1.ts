import { Q, R, T, type Reading } from "./build";

/* A1 readings: 40 words in unit 1, about 90 by unit 18, only with grammar the student has already met. */
export const A1_READING: Reading[] = [
  R("Two friends", `
Hello! My name is Malika. I am twelve years old. I am from Uzbekistan. My city is Bukhara. It is old and very beautiful.

This is my friend, Tom. He is thirteen. He is from London. London is a big city in England. Tom is a student and I am a student too. We are happy!`,
  "city = shahar; old = qadimiy; beautiful = chiroyli; student = oʻquvchi", [
    Q("What is the text about?", "Matn nima haqida?", ["Two friends", "A teacher", "A big family"]),
    Q("How old is Malika?", "Malika necha yoshda?", ["Twelve", "Thirteen", "Eleven"], "I am twelve years old."),
    T("Tom is from Bukhara.", "Tom Buxorodan.", false, "He is from London."),
    T("Bukhara is an old city.", "Buxoro qadimiy shahar.", true, "It is old and very beautiful."),
    Q("Who is a student?", "Kim oʻquvchi?", ["Tom and Malika", "Tom, but not Malika", "Malika, but not Tom"], "Tom is a student and I am a student too."),
  ]),
  R("My family photo", `
This is a photo of my family. I am Aziz. I have got two sisters and one brother. My brother's name is Sardor. He is a baby. He is one year old.

My mother is a teacher. My father is a driver. My grandmother is sixty-five. She has got a black cat. The cat is in the photo too!`,
  "photo = surat; driver = haydovchi; cat = mushuk; too = ham", [
    Q("What is in the photo?", "Suratda nima bor?", ["Aziz's family", "Aziz's friends", "Aziz's school"], "This is a photo of my family."),
    Q("How many sisters has Aziz got?", "Azizning nechta opa-singlisi bor?", ["Two", "One", "Three"], "I have got two sisters and one brother."),
    T("Sardor is a baby.", "Sardor chaqaloq.", true, "He is a baby."),
    Q("What is his mother's job?", "Uning onasi nima ish qiladi?", ["Teacher", "Doctor", "Driver"], "My mother is a teacher."),
    T("The cat is his sister's.", "Mushuk uning singlisiniki.", false, "She has got a black cat."),
  ]),
  R("My school bag", `
Look! This is my school bag. It is blue and it is new. These are my books: an English book and a maths book. That is my notebook. It is on the desk.

I have got three pens and a pencil in my bag. I have got a ruler too. But where is my phone? It isn't in the bag. Oh no! Those are my keys, and that is my phone. It is under the chair!`,
  "bag = sumka; ruler = chizgʻich; keys = kalitlar; under = tagida", [
    Q("What colour is the bag?", "Sumka qanday rangda?", ["Blue", "Black", "Red"], "It is blue and it is new."),
    Q("How many pens are in the bag?", "Sumkada nechta ruchka bor?", ["Three", "One", "Two"], "I have got three pens and a pencil in my bag."),
    T("The notebook is on the desk.", "Daftar parta ustida.", true, "It is on the desk."),
    Q("Where is the phone?", "Telefon qayerda?", ["Under the chair", "In the bag", "On the desk"], "It is under the chair!"),
    T("The bag is old.", "Sumka eski.", false, "It is blue and it is new."),
  ]),
  R("Our house", `
We live in a house in Fergana. There are five rooms in our house. There is a big kitchen with a white table. There are two bedrooms and one bathroom.

My bed is next to the window. There is a small lamp on my desk, but there isn't a TV in my room. The TV is in the living room.

There is a garden behind the house. There are six apple trees in the garden and there is an old sofa under a tree. It is my favourite place!`,
  "rooms = xonalar; next to = yonida; behind = orqasida; trees = daraxtlar", [
    Q("What is the text about?", "Matn nima haqida?", ["A family's house", "A big city", "A new school"]),
    Q("How many bedrooms are there?", "Nechta yotoqxona bor?", ["Two", "Five", "One"], "There are two bedrooms and one bathroom."),
    Q("Where is the TV?", "Televizor qayerda?", ["In the living room", "In the bedroom", "In the kitchen"], "The TV is in the living room."),
    T("There are apple trees in the garden.", "Bogʻda olma daraxtlari bor.", true, "There are six apple trees in the garden"),
    Q("What is the writer's favourite place?", "Muallifning sevimli joyi qayer?", ["The sofa in the garden", "The bed next to the window", "The white table in the kitchen"], "there is an old sofa under a tree. It is my favourite place!"),
  ]),
  R("A school day", `
I am Kamola and this is my day. I get up at half past six. I have breakfast with my parents at seven o'clock. We have bread, eggs and tea.

My brother and I go to school at half past seven. We don't go by bus. We walk, because our school is near our house. We have lunch at one o'clock.

In the afternoon I do my homework, and my friends and I play in the street. In the evening we have dinner. I go to bed at ten. I don't go to bed late on school days!`,
  "half past six = olti yarim; near = yaqin; homework = uy vazifasi; late = kech", [
    Q("What time does Kamola get up?", "Kamola soat nechada turadi?", ["6:30", "7:00", "7:30"], "I get up at half past six."),
    Q("Why do they walk to school?", "Nega ular maktabga piyoda boradi?", ["The school is near their house", "They are late for the bus", "They like walking in the street"], "We walk, because our school is near our house."),
    T("Kamola has breakfast with her parents.", "Kamola ota-onasi bilan nonushta qiladi.", true, "I have breakfast with my parents at seven o'clock."),
    Q("When does she do her homework?", "U uy vazifasini qachon qiladi?", ["In the afternoon", "In the morning", "At night"], "In the afternoon I do my homework"),
    T("On school days she goes to bed at eleven.", "Maktab kunlari u soat oʻn birda uxlashga yotadi.", false, "I go to bed at ten."),
  ]),
  R("A busy doctor", `
My mother is a doctor. She works in a big hospital in Tashkent. She gets up early, at half past five. She doesn't have breakfast at home. She drinks tea at work.

Her work starts at eight o'clock and it finishes at four. She is always busy. She helps children and old people.

My father is a farmer. He doesn't work in an office. He works in his garden and he has got ten cows. In the evening he cooks dinner, and my mother sits and drinks green tea. She loves his plov!`,
  "early = erta; hospital = kasalxona; busy = band; cows = sigirlar", [
    Q("What is the best name for this text?", "Bu matnga qaysi nom mos?", ["My mother and father at work", "My day at school", "A hospital in the village"]),
    Q("What time does the mother finish work?", "Ona ishni soat nechada tugatadi?", ["At four", "At eight", "At half past five"], "it finishes at four"),
    T("She has breakfast at home.", "U uyda nonushta qiladi.", false, "She doesn't have breakfast at home."),
    Q("Where does the father work?", "Ota qayerda ishlaydi?", ["In his garden", "In an office", "In a hospital"], "He works in his garden"),
    Q("Who cooks dinner?", "Kechki ovqatni kim pishiradi?", ["The father", "The mother", "The children"], "In the evening he cooks dinner"),
  ]),
  R("At the market", `
On Sunday morning, Malika and her father go to the market. It is a big market with a lot of fruit and vegetables. Malika likes the market because it is never boring.

They need some rice, some meat and some carrots for plov. The carrots are cheap, but the meat is expensive. "Have you got any eggs?" her father asks. "No, I haven't got any eggs today," the man says. "But I have got some delicious apples!"

Malika loves apples, but her father doesn't like them. He buys two kilos for Malika and a melon for the family.`,
  "need = kerak; carrots = sabzi; expensive = qimmat; melon = qovun", [
    Q("Why do they need rice, meat and carrots?", "Nega ularga guruch, goʻsht va sabzi kerak?", ["For plov", "For salad", "For soup"], "They need some rice, some meat and some carrots for plov."),
    T("The meat is cheap.", "Goʻsht arzon.", false, "the meat is expensive"),
    Q("What hasn't the man got today?", "Bugun sotuvchida nima yoʻq?", ["Eggs", "Apples", "Carrots"], "No, I haven't got any eggs today"),
    Q("Who are the apples for?", "Olmalar kim uchun?", ["Malika", "Her father", "Her mother"], "He buys two kilos for Malika"),
    T("Malika thinks the market is boring.", "Malika bozorni zerikarli deb oʻylaydi.", false, "Malika likes the market because it is never boring."),
  ]),
  R("My favourite subject", `
Javohir is eleven. He goes to school six days a week. Here are three questions for him.

What is your favourite subject? "It's science! I always do my science homework first. Our teacher is funny and we often go to the garden and look at trees and birds."

Do you like history? "Yes, I do, but the tests are hard. I sometimes get a bad mark."

What do you do in the break? "I usually play football with my class. I never sit in the classroom. When it rains, we play chess." Does your sister go to your school? "Yes, she does, but she is only seven!"`,
  "mark = baho; break = tanaffus; when = qachonki, …ganda; chess = shaxmat", [
    Q("What is Javohir's favourite subject?", "Javohirning sevimli fani qaysi?", ["Science", "History", "Maths"], "It's science!"),
    Q("What is hard for him?", "Unga nima qiyin?", ["History tests", "Science homework", "Chess"], "the tests are hard"),
    T("He sits in the classroom in the break.", "U tanaffusda sinfda oʻtiradi.", false, "I never sit in the classroom."),
    Q("When does he play chess?", "U qachon shaxmat oʻynaydi?", ["On rainy days", "In science lessons", "After every test"], "When it rains, we play chess."),
    T("His sister is at the same school.", "Uning singlisi ham shu maktabda oʻqiydi.", true, "Yes, she does, but she is only seven!"),
  ]),
  R("Four friends, one show", `
Our class has got a show on Friday. Everyone helps, because everyone can do something well.

Aziz can sing very well, but he can't dance. Nodira can dance and she can jump high. She is only ten, but she isn't afraid. Tom can play the guitar. He can speak English, of course, and he can speak a little Uzbek too. He says "Assalomu alaykum" to our parents!

And me? I can't sing, I can't dance and I can't play the guitar. But I can draw. The big pictures behind the children are my work. It is hard, but I love it!`,
  "show = namoyish; high = baland; of course = albatta; a little = ozgina", [
    Q("What is the text about?", "Matn nima haqida?", ["What the children can do", "What the children eat", "Where the children live"]),
    Q("Who can't dance?", "Kim raqsga tusha olmaydi?", ["Aziz", "Nodira", "Everyone"], "Aziz can sing very well, but he can't dance."),
    T("Tom can speak some Uzbek.", "Tom oʻzbekcha ozgina gapira oladi.", true, "he can speak a little Uzbek too"),
    Q("What does the writer do for the show?", "Muallif namoyish uchun nima qiladi?", ["Draws big pictures", "Plays the guitar", "Sings a song"], "The big pictures behind the children are my work."),
    T("The show is on Sunday.", "Namoyish yakshanba kuni.", false, "Our class has got a show on Friday."),
  ]),
  R("What do you do at the weekend?", `
Three students talk about their free time.

Malika: "I love reading. On Saturdays I go to the library with my cousin. I don't like watching TV. I think it's boring."

Javohir: "I like playing chess with my grandfather. He is seventy and he is very good. I never win! I enjoy listening to music too."

Nodira: "I hate sitting at home! I love riding my bike and swimming. On Sundays my friends and I go to the park together. We have a lot of fun. In the evening I am really tired, but I am happy."`,
  "win = yutmoq; hate = yomon koʻrmoq; together = birga; tired = charchagan", [
    Q("What are the students talking about?", "Oʻquvchilar nima haqida gapiryapti?", ["Their hobbies", "Their lessons", "Their homes"], "Three students talk about their free time."),
    Q("What does Malika think about TV?", "Malika televizor haqida nima deb oʻylaydi?", ["It is boring", "It is fun", "It is easy"], "I think it's boring."),
    T("Javohir's grandfather plays chess well.", "Javohirning bobosi shaxmatni yaxshi oʻynaydi.", true, "He is seventy and he is very good."),
    Q("Who doesn't like staying at home?", "Kim uyda oʻtirishni yoqtirmaydi?", ["Nodira", "Malika", "Javohir"], "I hate sitting at home!"),
    Q("Who goes to the library?", "Kutubxonaga kim boradi?", ["Malika and her cousin", "Javohir and his grandfather", "Nodira and her friends"], "On Saturdays I go to the library with my cousin."),
  ]),
  R("How to find my house", `
Hi Tom!

Come to my house on Saturday at three o'clock. It's easy to find. Take bus number 67 and get off at the bus stop near the big mosque.

Go straight on and cross the street. Be careful: there are a lot of cars! Turn left at the bank. You can see a chemist on the corner. Don't turn there. Walk past the library, and then turn right. My house has got a green door. It is across from the post office.

Bring your sister with you. My mother wants to meet her. Call me if you can't find us!

Aziz`,
  "get off = (avtobusdan) tushmoq; careful = ehtiyot; past = yonidan oʻtib; bring = olib kelmoq", [
    Q("Why does Aziz write to Tom?", "Aziz nega Tomga yozyapti?", ["To tell him the way", "To ask for help", "To say sorry"]),
    Q("Where does Tom turn left?", "Tom qayerda chapga buriladi?", ["At the bank", "At the chemist", "At the library"], "Turn left at the bank."),
    T("Aziz's house is across from the post office.", "Azizning uyi pochtaning roʻparasida.", true, "It is across from the post office."),
    Q("Who wants to meet Tom's sister?", "Tomning singlisi bilan kim tanishmoqchi?", ["Aziz's mother", "Aziz's teacher", "Aziz's sister"], "My mother wants to meet her."),
    T("Tom can go there by bus.", "Tom u yerga avtobusda bora oladi.", true, "Take bus number 67"),
  ]),
  R("A rainy Sunday", `
It is Sunday afternoon and it is raining. Dilnoza's family is at home today. They usually go to the park on Sundays, but they aren't walking there now.

Dilnoza is sitting next to the window. She is writing a letter to her friend. Her brother isn't doing his homework. He is playing a game on his phone! Their grandmother is sleeping on the sofa, so everyone is quiet.

Where is Father? He is standing in the kitchen. He is wearing a big white hat and he is making somsa. "Come and help me!" he is calling. The house is warm and it smells good.`,
  "letter = xat; everyone = hamma; quiet = jim; smells = hidi keladi", [
    Q("Why is the family at home today?", "Oila nega bugun uyda?", ["It is raining", "The park is closed", "They are ill"], "It is Sunday afternoon and it is raining."),
    Q("What is Dilnoza doing?", "Dilnoza nima qilyapti?", ["Writing", "Sleeping", "Cooking"], "She is writing a letter to her friend."),
    T("Her brother is doing his homework.", "Uning ukasi uy vazifasini qilyapti.", false, "Her brother isn't doing his homework."),
    Q("Why is everyone quiet?", "Nega hamma jim?", ["Grandmother is sleeping", "Father is angry", "They are watching a film"], "Their grandmother is sleeping on the sofa, so everyone is quiet."),
    Q("What is Father making?", "Ota nima tayyorlayapti?", ["Somsa", "Tea", "A hat"], "he is making somsa"),
  ]),
  R("Who is the new teacher?", `
There is a new teacher at school today. "What does she look like?" asks Malika. "She is tall," says Javohir. "She has got long, straight, black hair and brown eyes. She is wearing glasses."

Malika looks into the classroom. There is a young woman near the board. She is short and she has got curly hair. "Is that her?" Malika asks. "No, that is a student's sister."

Then a tall woman comes in. She is carrying ten books and she is wearing one black shoe and one brown shoe! The children laugh, and the teacher laughs too. "I know, I know!" she says. "My baby wakes me up very early!" She is very funny and really kind.`,
  "hair = soch; glasses = koʻzoynak; laugh = kulmoq; wakes me up = meni uygʻotadi", [
    Q("What does the new teacher look like?", "Yangi oʻqituvchining koʻrinishi qanday?", ["She is tall with straight hair", "She is short with curly hair", "She is old with fair hair"], "She has got long, straight, black hair and brown eyes."),
    T("The woman near the board is the new teacher.", "Doska yonidagi ayol yangi oʻqituvchi.", false, "No, that is a student's sister."),
    Q("Why do the children laugh?", "Bolalar nega kuladi?", ["Her two shoes are different", "Her glasses are very big", "Her ten books are on the floor"], "she is wearing one black shoe and one brown shoe!"),
    T("The teacher is angry.", "Oʻqituvchining jahli chiqqan.", false, "The children laugh, and the teacher laughs too."),
    Q("What is true about the teacher?", "Oʻqituvchi haqida qaysi gap toʻgʻri?", ["She has got a small child", "She has got a son in this class", "She gets up late"], "My baby wakes me up very early!"),
  ]),
  R("Birthdays and Navruz", `
My name is Sardor. My birthday is on the 21st of March. It is the first day of Navruz too! Navruz is a big spring holiday in Uzbekistan, so everyone celebrates on my birthday.

In the morning we visit my grandparents. The women in our street cook sumalak together. They start in the evening and they cook all night. People sing, dance and give food to their neighbours.

In the afternoon my friends come to my party. My sister always makes a chocolate cake with candles. This year there are thirteen candles on it. I like getting presents, but the best present is the holiday. There is no school on my birthday!`,
  "neighbours = qoʻshnilar; all night = tuni bilan; candles = shamlar; best = eng yaxshi", [
    Q("When is Sardor's birthday?", "Sardorning tugʻilgan kuni qachon?", ["In spring", "In autumn", "In winter"], "My birthday is on the 21st of March."),
    Q("When do the women cook sumalak?", "Ayollar sumalakni qachon pishiradi?", ["At night", "In the afternoon", "At lunch time"], "They start in the evening and they cook all night."),
    Q("How old is Sardor this year?", "Sardor bu yil necha yoshga kiradi?", ["Thirteen", "Twenty-one", "Twelve"], "This year there are thirteen candles on it."),
    T("Sardor's sister makes the cake.", "Tortni Sardorning opasi tayyorlaydi.", true, "My sister always makes a chocolate cake with candles."),
    Q("Why is his birthday special?", "Uning tugʻilgan kuni nega alohida?", ["It is a holiday for everyone", "It is on the first day of school", "It is his sister's birthday too"], "everyone celebrates on my birthday"),
  ]),
  R("A day at the museum", `
Yesterday I was at the museum with my class. We were there for three hours. At first I wasn't happy, because old things were always boring for me. But this museum was different!

There was a room about life in our city a hundred years ago. The houses were small and there were no cars. There were only horses in the streets. The old school was interesting too. There were forty children in one small class, and there weren't any computers.

It was cold and rainy last week, but the weather was great yesterday. We were hungry and tired in the evening, but it was an amazing day.`,
  "at first = avvaliga; different = boshqacha; horses = otlar; amazing = ajoyib", [
    Q("What does the writer think about the museum now?", "Muallif endi muzey haqida qanday fikrda?", ["It is very interesting", "It is too small", "It is always boring"], "it was an amazing day"),
    Q("How long were they there?", "Ular u yerda qancha boʻlishdi?", ["Three hours", "All day", "One hour"], "We were there for three hours."),
    T("A hundred years ago there were a lot of cars in the city.", "Yuz yil oldin shaharda mashina koʻp edi.", false, "there were no cars"),
    Q("What was the weather like yesterday?", "Kecha ob-havo qanday edi?", ["Very good", "Cold", "Rainy"], "the weather was great yesterday"),
    T("There were forty children in the old class.", "Eski sinfda qirqta bola bor edi.", true, "There were forty children in one small class"),
  ]),
  R("The first bike ride", `
Last weekend my cousin Aziz visited us. He is eight and he wanted to ride a bike. "I am afraid," he said. "Bikes are for big boys."

On Saturday we walked to the park with my old red bike. I helped Aziz, and we practised for two hours. He tried and he stopped, and he tried and he stopped again. He was nervous, but he didn't cry.

On Sunday it rained, so we stayed at home and played chess. But on Monday morning we went to the park again, and finally it happened! Aziz passed me on the bike and he didn't stop. "Look at me!" he shouted. All the people in the park smiled.`,
  "again = yana; cry = yigʻlamoq; shouted = baqirdi; smiled = jilmaydi", [
    Q("What is the story about?", "Hikoya nima haqida?", ["A boy who learns something new", "A boy who loses his bike", "A boy who hates sport"]),
    Q("Why didn't Aziz want to ride at first?", "Aziz avvaliga nega velosiped haydashni istamadi?", ["He was afraid", "He was tired", "The bike was old"], "I am afraid"),
    Q("What did they do on Sunday?", "Ular yakshanba kuni nima qilishdi?", ["They played chess", "They walked to the park", "They practised for two hours"], "On Sunday it rained, so we stayed at home and played chess."),
    T("Aziz cried in the park.", "Aziz bogʻda yigʻladi.", false, "he didn't cry"),
    Q("When did he ride the bike without help?", "U velosipedni yordamsiz qachon haydadi?", ["On Monday", "On Saturday", "On Sunday"], "on Monday morning we went to the park again, and finally it happened!"),
  ]),
  R("Our trip to Samarkand", `
Last spring my family went to Samarkand by train. The train was fast and it took only two hours. We got to our hotel at ten, had some tea and went out.

First we saw the Registan. It was big and blue, and I took fifty photos! Then we met a kind old man there. He told us about the history of the city. When he was a child, he played football in front of the old school buildings.

For lunch we ate Samarkand plov. It was different from our plov in Tashkent. In the afternoon my mother bought bread at the Siyob market. It was very good, and we ate one on the street. We came home at night. I didn't sleep on the train. I looked at my photos!`,
  "took = (vaqt) oldi; told = aytib berdi; in front of = oldida; buildings = binolar", [
    Q("How did they go to Samarkand?", "Ular Samarqandga qanday borishdi?", ["By train", "By car", "By bus"], "my family went to Samarkand by train"),
    Q("What did the old man talk about?", "Chol nima haqida gapirdi?", ["The city's history", "The best hotel", "The market"], "He told us about the history of the city."),
    T("The old man played football near the Registan when he was a child.", "Chol bolaligida Registon yonida futbol oʻynagan.", true, "When he was a child, he played football in front of the old school buildings."),
    Q("What did the mother buy?", "Ona nima sotib oldi?", ["Bread", "Photos", "Tea"], "my mother bought bread at the Siyob market"),
    T("The writer slept on the train home.", "Muallif uyga qaytishda poyezdda uxladi.", false, "I didn't sleep on the train."),
  ]),
  R("Two summer plans", `
Summer is coming and the holidays start next week. Nodira and Tom are talking about their plans.

"I'm going to visit my grandmother in the village," says Nodira. "She is going to teach me to cook. I'm going to learn five new dishes! In the future I want to become a cook. My brother isn't going to come with us, because he is going to study for his exams."

"My family is going to go to Turkey," says Tom. "We are going to stay at a small camping place near the beach. I'm not going to take my phone. I'm going to read, swim and sleep a lot!"

"No phone for two weeks? Are you ready for that?" asks Nodira. Tom thinks for a minute. "OK," he says. "I'm going to take it, but I'm only going to use it in the evening!"`,
  "dishes = taomlar; exams = imtihonlar; beach = sohil; use = ishlatmoq", [
    Q("What does Nodira want to do in the village?", "Nodira qishloqda nima qilmoqchi?", ["Learn to cook", "Study for exams", "Teach her brother"], "She is going to teach me to cook."),
    Q("Why isn't Nodira's brother going to the village?", "Nodiraning akasi nega qishloqqa bormaydi?", ["He is going to study", "He is going to Turkey", "He doesn't like cooking"], "he is going to study for his exams"),
    T("Tom's family is going to stay in a big hotel.", "Tomning oilasi katta mehmonxonada yashaydi.", false, "We are going to stay at a small camping place near the beach."),
    Q("What does Tom say at the end?", "Tom oxirida nima deydi?", ["He is going to take his phone", "He is going to buy a new phone", "He is going to stay at home"], "I'm going to take it"),
    T("Nodira wants to be a cook in the future.", "Nodira kelajakda oshpaz boʻlmoqchi.", true, "In the future I want to become a cook."),
  ]),
];
