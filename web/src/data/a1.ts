/* A1 content (Beginner). Units fill in as they are written; a unit opens once its grammar, words, listening and writing exist.
   Plan: docs/superpowers/specs/2026-12-19-a1-a2-levels-design.md
   Listening: VOA Learning English "Let's Learn English – Level 1" (US government work, public domain); mp3 = the lesson's conversation audio. */
import type { B1Unit, WritingType } from "./content-types";

export const A1_TITLES = ["Hello!", "My Family", "My Things", "My Home", "My Day", "His Day, Her Day", "Food and Shopping", "At School", "I Can Swim!", "My Free Time", "Around Town", "What Are You Doing?", "What Do They Look Like?", "Birthdays and Holidays", "Yesterday", "What Did You Do?", "A Trip to Samarkand", "My Plans"];

/** A1 writing types: short texts, a model answer on another topic. */
export const A1_WRITING_TYPES: Record<string, WritingType> = {
  intro: {
    name: "About me", nameUz: "Men haqimda",
    plan: ["Hello and your name", "Your age, city and country", "Your school or class", "One friend or one person in your family"],
    planUz: ["Salom va ismingiz", "Yoshingiz, shahringiz va mamlakatingiz", "Maktabingiz yoki sinfingiz", "Bitta doʻstingiz yoki oilangizdagi bitta odam"],
    phrases: ["Hi! My name is …", "I'm … years old.", "I'm from …", "My best friend is …"],
    phrasesUz: ["Salom! Mening ismim …", "Men … yoshdaman.", "Men …danman.", "Mening eng yaxshi doʻstim …"],
    example: {
      task: "Write about a new student in your class.",
      text: "This is Dilshod. He is a new student in my class. He is thirteen years old. He is from Jizzakh, a city in Uzbekistan. His dad is a doctor and his mum is a teacher. Dilshod is very nice and funny. He is my friend now!",
    },
  },
  describe: {
    name: "Describe people or things", nameUz: "Odamlar yoki narsalarni tasvirlash",
    plan: ["Say who or what you are writing about", "One or two sentences for each person or thing", "Say something nice at the end"],
    planUz: ["Kim yoki nima haqida yozayotganingizni ayting", "Har bir odam yoki narsa uchun bir-ikki gap", "Oxirida yoqimli bir narsa ayting"],
    phrases: ["This is my …", "He's / She's got …", "It's big / small / new …", "I love my …"],
    phrasesUz: ["Bu mening …im", "Uning … bor", "U katta / kichik / yangi …", "Men …imni yaxshi koʻraman"],
    example: {
      task: "Write about your friend's family.",
      text: "This is my friend Kamola. She is twelve. She has got a big family. Her dad is a driver and her mum is a nurse. She has got two brothers and a little sister. Her brothers are very tall. Kamola has got a cat too. Its name is Momo. It is small and white.",
    },
  },
};

const UNITS: Omit<B1Unit, "title" | "open">[] = [
  {
    n: 1,
    words: [
      { en: "hello", uz: "salom", ex: "Hello! I'm Aziz.", exUz: "Salom! Men Azizman." },
      { en: "name", uz: "ism", ex: "My name is Malika.", exUz: "Mening ismim Malika." },
      { en: "age", uz: "yosh", ex: "What is your age? I'm twelve.", exUz: "Yoshingiz nechada? Men oʻn ikki yoshdaman." },
      { en: "country", uz: "mamlakat", ex: "Uzbekistan is my country.", exUz: "Oʻzbekiston – mening mamlakatim." },
      { en: "city", uz: "shahar", ex: "Tashkent is a big city.", exUz: "Toshkent – katta shahar." },
      { en: "meet", uz: "tanishmoq", ex: "Nice to meet you!", exUz: "Tanishganimdan xursandman!" },
      { en: "friend", uz: "doʻst", ex: "This is my friend Bobur.", exUz: "Bu mening doʻstim Bobur." },
      { en: "student", uz: "oʻquvchi, talaba", ex: "I am a student at School 12.", exUz: "Men 12-maktab oʻquvchisiman." },
      { en: "teacher", uz: "oʻqituvchi", ex: "Our teacher is very nice.", exUz: "Oʻqituvchimiz juda yoqimli." },
      { en: "old", uz: "keksa; …yoshda", ex: "How old are you?", exUz: "Necha yoshdasiz?" },
      { en: "young", uz: "yosh (navqiron)", ex: "My aunt is young.", exUz: "Xolam yosh." },
      { en: "happy", uz: "xursand", ex: "I am happy today.", exUz: "Bugun men xursandman." },
      { en: "tired", uz: "charchagan", ex: "Are you tired?", exUz: "Charchadingizmi?" },
      { en: "hungry", uz: "och (qorni)", ex: "We are hungry.", exUz: "Biz ochmiz." },
      { en: "nice", uz: "yoqimli, yaxshi", ex: "Your city is very nice.", exUz: "Shahringiz juda chiroyli." },
    ],
    listen: {
      title: "Lesson 2: Hello, I'm Anna!",
      page: "https://learningenglish.voanews.com/a/lets-learn-english-lesson-2-hello/3113733.html",
      mp3: "https://voa-audio.voanews.eu/vle/2016/02/10/56246d7b-5fa4-42d2-90b0-d403e6b46227_hq.mp3",
      questions: [
        { q: "Where is Anna from?", qUz: "Anna qayerdan?", options: ["a small town", "a big city", "Washington, D.C."] },
        { q: "What is Anna's apartment?", qUz: "Annaning kvartirasi qaysi?", options: ["C2", "B4", "D7"] },
        { q: "Who is Anna's roommate?", qUz: "Anna bilan birga yashaydigan qiz kim?", options: ["Marsha", "Pete", "Jonathan"] },
        { q: "Who is in apartment D7?", qUz: "D7 kvartirada kim yashaydi?", options: ["Pete", "Jonathan", "Marsha"] },
        { q: "Where is Marsha now?", qUz: "Marsha hozir qayerda?", options: ["at work", "at home", "at school"] },
      ],
      words: [{ en: "apartment", uz: "kvartira" }, { en: "roommate", uz: "xonadosh, birga yashaydigan odam" }, { en: "small town", uz: "kichik shaharcha" }, { en: "new to", uz: "…ga yangi kelgan" }],
    },
    writing: {
      type: "intro",
      prompt: "Write about yourself: your name, your age, your city and country, and your best friend.",
      promptUz: "Oʻzingiz haqingizda yozing: ismingiz, yoshingiz, shahringiz va mamlakatingiz hamda eng yaxshi doʻstingiz.",
    },
  },
  {
    n: 2,
    words: [
      { en: "family", uz: "oila", ex: "My family is big.", exUz: "Mening oilam katta." },
      { en: "mother", uz: "ona", ex: "My mother is a teacher.", exUz: "Onam oʻqituvchi." },
      { en: "father", uz: "ota", ex: "My father is a driver.", exUz: "Otam haydovchi." },
      { en: "parents", uz: "ota-ona", ex: "My parents are from Fergana.", exUz: "Ota-onam Fargʻonadan." },
      { en: "brother", uz: "aka, uka", ex: "I've got two brothers.", exUz: "Mening ikkita akam bor." },
      { en: "sister", uz: "opa, singil", ex: "My sister is ten.", exUz: "Singlim oʻn yoshda." },
      { en: "grandmother", uz: "buvi", ex: "My grandmother has got a garden.", exUz: "Buvimning bogʻi bor." },
      { en: "grandfather", uz: "bobo", ex: "My grandfather is seventy.", exUz: "Bobom yetmish yoshda." },
      { en: "aunt", uz: "xola, amma", ex: "My aunt is a doctor.", exUz: "Xolam shifokor." },
      { en: "uncle", uz: "amaki, togʻa", ex: "My uncle has got a car.", exUz: "Amakimning mashinasi bor." },
      { en: "cousin", uz: "amakivachcha, xolavachcha", ex: "My cousin is my best friend.", exUz: "Amakivachcham – eng yaxshi doʻstim." },
      { en: "son", uz: "oʻgʻil", ex: "They have got a son and a daughter.", exUz: "Ularning bir oʻgʻli va bir qizi bor." },
      { en: "daughter", uz: "qiz (farzand)", ex: "Their daughter is a student.", exUz: "Ularning qizi talaba." },
      { en: "baby", uz: "chaqaloq", ex: "The baby is very small.", exUz: "Chaqaloq juda kichkina." },
      { en: "child", uz: "bola", ex: "My aunt has got one child.", exUz: "Xolamning bitta bolasi bor." },
    ],
    listen: {
      title: "Lesson 12: Meet My Family",
      page: "https://learningenglish.voanews.com/a/lets-learn-english-lesson-12-meet-my-family/3301733.html",
      mp3: "https://voa-audio.voanews.eu/vle/2016/04/28/d1527ef7-587d-45b5-b3cc-fecbe37167ab_hq.mp3",
      questions: [
        { q: "What are Anna's mother and father?", qUz: "Annaning onasi va otasi kim boʻlib ishlaydi?", options: ["rodeo clowns", "teachers", "doctors"] },
        { q: "What does Aunt Lavender make?", qUz: "Lavender xola nima yasaydi?", options: ["spoons", "guitars", "cakes"] },
        { q: "Uncle John has got chickens. What else does he make?", qUz: "Jon amakining tovuqlari bor. U yana nima yasaydi?", options: ["guitars", "spoons", "cakes"] },
        { q: "What animals have Anna's cousins got?", qUz: "Annaning amakivachchalarida qanday hayvonlar bor?", options: ["sheep", "horses", "cats"] },
        { q: "Where are her father's parents from?", qUz: "Otasining ota-onasi qayerdan?", options: ["Italy", "California", "Washington, D.C."] },
      ],
      words: [{ en: "rodeo clown", uz: "rodeo masxarabozi (odamlarni kuldiradi)" }, { en: "homesick", uz: "uyini sogʻingan" }, { en: "spoon", uz: "qoshiq" }, { en: "guitar", uz: "gitara" }, { en: "raise sheep", uz: "qoʻy boqmoq" }],
    },
    writing: {
      type: "describe",
      prompt: "Write about your family. Write one or two sentences about each person.",
      promptUz: "Oilangiz haqida yozing. Har bir odam haqida bir-ikki gap yozing.",
    },
  },
  {
    n: 3,
    words: [
      { en: "bag", uz: "sumka", ex: "My book is in my bag.", exUz: "Kitobim sumkamda." },
      { en: "pen", uz: "ruchka", ex: "Have you got a pen?", exUz: "Ruchkang bormi?" },
      { en: "pencil", uz: "qalam", ex: "These pencils are new.", exUz: "Bu qalamlar yangi." },
      { en: "book", uz: "kitob", ex: "This is an English book.", exUz: "Bu ingliz tili kitobi." },
      { en: "notebook", uz: "daftar", ex: "I've got three notebooks.", exUz: "Menda uchta daftar bor." },
      { en: "ruler", uz: "chizgʻich", ex: "Is this your ruler?", exUz: "Bu sening chizgʻichingmi?" },
      { en: "key", uz: "kalit", ex: "Where are my keys?", exUz: "Kalitlarim qayerda?" },
      { en: "map", uz: "xarita", ex: "This is a map of Uzbekistan.", exUz: "Bu Oʻzbekiston xaritasi." },
      { en: "phone", uz: "telefon", ex: "My phone is new.", exUz: "Telefonim yangi." },
      { en: "box", uz: "quti", ex: "Those boxes are big.", exUz: "Ana u qutilar katta." },
      { en: "desk", uz: "parta, yozuv stoli", ex: "My desk is near the window.", exUz: "Partam deraza yonida." },
      { en: "chair", uz: "stul", ex: "That chair is very old.", exUz: "Ana u stul juda eski." },
      { en: "clock", uz: "soat (devor soati)", ex: "The clock is on the wall.", exUz: "Soat devorda." },
      { en: "picture", uz: "rasm", ex: "This is a picture of my family.", exUz: "Bu oilamning rasmi." },
      { en: "umbrella", uz: "soyabon", ex: "Is that an umbrella?", exUz: "Ana u soyabonmi?" },
    ],
    listen: {
      title: "Lesson 4: What Is It?",
      page: "https://learningenglish.voanews.com/a/lets-learn-english-lesson-4/3168920.html",
      mp3: "https://voa-audio.voanews.eu/vle/2016/02/26/af0324f6-67c5-4c0c-ab42-abb0cd33817c_hq.mp3",
      questions: [
        { q: "Where is Anna's pen?", qUz: "Annaning ruchkasi qayerda?", options: ["in her bag", "on the table", "at home"] },
        { q: "What does Pete say first? It's …", qUz: "Pit avval nima deydi? Bu …", options: ["a big book", "a lamp", "a map"] },
        { q: "What does Marsha say first? It's …", qUz: "Marsha avval nima deydi? Bu …", options: ["a toy", "a big book", "a lamp"] },
        { q: "What map is it?", qUz: "Bu qanday xarita?", options: ["a map of the world", "a map of D.C.", "a map of Uzbekistan"] },
        { q: "What does Anna want at the end?", qUz: "Oxirida Anna nima xohlaydi?", options: ["coffee", "a pen", "a map"] },
      ],
      words: [{ en: "pillow", uz: "yostiq" }, { en: "lamp", uz: "chiroq" }, { en: "toy", uz: "oʻyinchoq" }, { en: "the world", uz: "dunyo" }],
    },
    writing: {
      type: "describe",
      prompt: "What is in your school bag and on your desk? Write about your things: what they are, how many, and what they are like.",
      promptUz: "Maktab sumkangizda va partangizda nima bor? Narsalaringiz haqida yozing: ular nima, nechta va qanday.",
    },
  },
];

export const A1: B1Unit[] = A1_TITLES.map((title, i) => ({ n: i + 1, title, open: false, ...UNITS.find(u => u.n === i + 1) }));
