import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* A2 · Unit 12 · Verb + -ing (enjoy, finish, stop, mind, spend time) or verb + to (want, decide, need, hope, learn, forget, try); like / love / hate + both. Builds on A1 unit 10 (like + -ing). */

const ING: Pair = ["*enjoy, finish, stop, don't mind, spend time, be good at* + verb-ing.", "*enjoy, finish, stop, don't mind, spend time, be good at* + feʼl-ing."];
const TO: Pair = ["*want, need, decide, hope, learn, forget, try, plan* + to + verb.", "*want, need, decide, hope, learn, forget, try, plan* + to + feʼl."];
const BOTH: Pair = ["*like, love, hate, start* can take both: *I like reading / to read*.", "*like, love, hate, start* ikkalasini ham oladi: *I like reading / to read*."];
const PREP: Pair = ["After a preposition (at, about, of, for) → -ing: *good at drawing*.", "Predlogdan keyin (at, about, of, for) → -ing: *good at drawing*."];

export const lesson: Lesson = {
  id: "a2-ing-or-to",
  n: 12,
  title: ["Verb + -ing or verb + to", "Feʼl + -ing yoki feʼl + to"],
  summary: [
    "Which verbs take *-ing* and which take *to*: *I enjoy chatting online. I need to charge my phone. I decided to stop scrolling.*",
    "Qaysi feʼllar *-ing*, qaysilari *to* oladi: *I enjoy chatting online. I need to charge my phone. I decided to stop scrolling.*",
  ],
  glossary: { "-ing form": "-ing shakli", infinitive: "noaniq shakl (to + feʼl)", habit: "odat" },
  sections: [
    sec("what",
      p("When a verb follows another verb, the second verb is either **-ing** (*enjoy **playing***) or **to + verb** (*want **to play***). It depends on the first verb, so learn them in groups.",
        "Feʼldan keyin boshqa feʼl kelsa, ikkinchisi yo **-ing** (*enjoy **playing***), yo **to + feʼl** (*want **to play***) boʻladi. Bu birinchi feʼlga bogʻliq, shuning uchun ularni guruh qilib oʻrganing."),
      ex("I **enjoy watching** videos, but I **need to do** my homework.", "Video koʻrishni yoqtiraman, lekin uy vazifamni qilishim kerak.", ["*enjoy* + -ing; *need* + to.", "*enjoy* + -ing; *need* + to."])),
    sec("built",
      table(["Two groups", "Ikki guruh"], ["+ -ing", "+ to + verb"], [["enjoy", "want"], ["finish", "need"], ["stop", "decide"], ["don't mind", "hope"], ["spend time", "learn"], ["be good at / be interested in", "forget, try, plan"]])),
    sec("forms",
      formula(["Patterns", "Qoliplar"], [
        { form: "+", formula: "enjoy / finish / stop + -ing", example: "I **stopped playing** games at ten.", uz: "Soat oʻnda oʻyin oʻynashni toʻxtatdim." },
        { form: "+", formula: "want / need / decide + to + verb", example: "She **decided to turn off** her phone.", uz: "U telefonini oʻchirishga qaror qildi." },
        { form: "-", formula: "don't + enjoy -ing / want to", example: "I **don't enjoy waiting**. I **don't want to wait**.", uz: "Kutishni yoqtirmayman. Kutishni xohlamayman." },
        { form: "?", formula: "Do you enjoy -ing? / Do you want to …?", example: "**Do** you **want to** watch a film?", uz: "Film koʻrishni xohlaysanmi?" }])),
    sec("more",
      p("**like, love, hate** and **start** can take both, with almost the same meaning: *I love **taking** photos = I love **to take** photos.*", "**like, love, hate** va **start** ikkalasini ham oladi, maʼno deyarli bir xil: *I love **taking** photos = I love **to take** photos.*"),
      p("But **would like** always takes **to**: *I'd like **to buy** a new phone.* (unit 10)", "Lekin **would like** doim **to** oladi: *I'd like **to buy** a new phone.* (10-dars)")),
    sec("exceptions",
      warn("After a preposition (*at, in, of, about, for, without*) always use **-ing**: *I'm good **at drawing**. Thanks **for helping** me.*", "Predlogdan keyin (*at, in, of, about, for, without*) doim **-ing**: *I'm good **at drawing**. Thanks **for helping** me.*"),
      p("*stop + -ing* = finish doing it: *I stopped **eating** sweets.* (no more sweets)", "*stop + -ing* = qilishni toʻxtatmoq: *I stopped **eating** sweets.* (boshqa shirinlik yemayman)")),
    sec("use",
      table(["Phone habits", "Telefon odatlari"], ["I enjoy / spend time…", "I need / want / try…"], [["chatting with friends", "to turn off notifications"], ["watching short videos", "to spend less time online"], ["taking photos", "to stop scrolling at night"], ["playing games", "to charge my phone every night"]])),
    sec("signals",
      words(["enjoy", "zavqlanmoq, yoqtirmoq"], ["finish", "tugatmoq"], ["stop", "toʻxtatmoq"], ["decide", "qaror qilmoq"], ["hope", "umid qilmoq"], ["forget", "unutmoq"])),
    sec("uzbek",
      diff(["Uzbek: *-ish*: *oʻynashni yoqtiraman, oʻynashni xohlayman* – the same ending.", "English: different forms: *I enjoy **playing**, I want **to play**.*", "So learn the verb together with its form: *enjoy + -ing*, *want + to*."],
        ["Oʻzbekcha: *-ish*: *oʻynashni yoqtiraman, oʻynashni xohlayman* – bir xil qoʻshimcha.", "Inglizcha: har xil shakl: *I enjoy **playing**, I want **to play**.*", "Shuning uchun feʼlni shakli bilan birga oʻrganing: *enjoy + -ing*, *want + to*."])),
    sec("mistakes",
      mistake("I enjoy to play chess.", "I enjoy **playing** chess.", ING),
      mistake("I want going home.", "I want **to go** home.", TO),
      mistake("She's good at draw.", "She's good at **drawing**.", PREP)),
    sec("summary",
      rule("enjoy, finish, stop, don't mind, spend time + -ing. want, need, decide, hope, learn, forget, try + to. like, love, hate, start + both. Preposition + -ing.",
        "enjoy, finish, stop, don't mind, spend time + -ing. want, need, decide, hope, learn, forget, try + to. like, love, hate, start + ikkalasi. Predlog + -ing.")),
  ],
  exercises: [
    exercise("a2it-e1", 1, ["-ing or to?", "-ing yoki to?"], ["Write the verb in the right form.", "Feʼlni toʻgʻri shaklda yozing."], [
      t("a2it-e1-q1", "I enjoy ___ photos. (take)", ["taking"], ING, ["*enjoy* + **taking**.", "*enjoy* + **taking**."], "Men surat olishni yoqtiraman."),
      t("a2it-e1-q2", "I need ___ my phone. (charge)", ["to charge"], TO, ["*need* + **to charge**.", "*need* + **to charge**."], "Telefonimni quvvatlashim kerak."),
      t("a2it-e1-q3", "She decided ___ her notifications. (turn off)", ["to turn off"], TO, ["*decide* + **to turn off**.", "*decide* + **to turn off**."], "U bildirishnomalarini oʻchirishga qaror qildi."),
      t("a2it-e1-q4", "Have you finished ___ your homework? (do)", ["doing"], ING, ["*finish* + **doing**.", "*finish* + **doing**."], "Uy vazifangni qilib boʻldingmi?"),
      t("a2it-e1-q5", "I hope ___ you soon. (see)", ["to see"], TO, ["*hope* + **to see**.", "*hope* + **to see**."], "Seni tez orada koʻrishga umid qilaman."),
      t("a2it-e1-q6", "Please stop ___ ! I'm trying to work. (talk)", ["talking"], ING, ["*stop* + **talking**.", "*stop* + **talking**."], "Iltimos, gapirishni toʻxtat! Ishlashga harakat qilyapman."),
      t("a2it-e1-q7", "My brother is learning ___ . (drive)", ["to drive"], TO, ["*learn* + **to drive**.", "*learn* + **to drive**."], "Akam mashina haydashni oʻrganyapti."),
      t("a2it-e1-q8", "I don't mind ___ the dishes. (wash)", ["washing"], ING, ["*don't mind* + **washing**.", "*don't mind* + **washing**."], "Idish yuvishga qarshi emasman."),
    ]),
    exercise("a2it-e2", 2, ["Pick the right form", "Toʻgʻri shaklni tanlang"], ["Pick the right answer.", "Toʻgʻri javobni tanlang."], [
      c("a2it-e2-q1", "Don't forget ___ your grandma.", ["to call", "calling", "call"], TO, ["*forget* + **to call**.", "*forget* + **to call**."], "Buvingga qoʻngʻiroq qilishni unutma."),
      c("a2it-e2-q2", "I spend a lot of time ___ with my friends online.", ["chatting", "to chat", "chat"], ING, ["*spend time* + **chatting**.", "*spend time* + **chatting**."], "Doʻstlarim bilan onlayn suhbatlashishga koʻp vaqt sarflayman."),
      c("a2it-e2-q3", "He's interested in ___ apps.", ["making", "to make", "make"], PREP, ["*in* + **making**.", "*in* + **making**."], "U ilova yaratishga qiziqadi."),
      c("a2it-e2-q4", "We want ___ a new laptop.", ["to buy", "buying", "buy"], TO, ["*want* + **to buy**.", "*want* + **to buy**."], "Biz yangi noutbuk sotib olmoqchimiz."),
      c("a2it-e2-q5", "Thank you for ___ me.", ["helping", "to help", "help"], PREP, ["*for* + **helping**.", "*for* + **helping**."], "Menga yordam berganing uchun rahmat."),
      c("a2it-e2-q6", "I'm trying ___ less time on my phone.", ["to spend", "spending", "spend"], TO, ["*try* + **to spend**.", "*try* + **to spend**."], "Telefonimga kamroq vaqt sarflashga harakat qilyapman."),
      c("a2it-e2-q7", "My sister is very good at ___ .", ["singing", "to sing", "sing"], PREP, ["*at* + **singing**.", "*at* + **singing**."], "Opam juda yaxshi kuylaydi."),
    ]),
    exercise("a2it-e3", 3, ["Both are right?", "Ikkalasi ham toʻgʻrimi?"], ["Is the sentence right?", "Gap toʻgʻrimi?"], [
      rw("a2it-e3-q1", "I love watching football.", true, BOTH, ["*love* + -ing. Right!", "*love* + -ing. Toʻgʻri!"], "Futbol koʻrishni yaxshi koʻraman."),
      rw("a2it-e3-q2", "I love to watch football.", true, BOTH, ["*love* + to. Also right!", "*love* + to. Bu ham toʻgʻri!"], "Futbol koʻrishni yaxshi koʻraman."),
      rw("a2it-e3-q3", "It started raining.", true, BOTH, ["*start* + -ing. Right!", "*start* + -ing. Toʻgʻri!"], "Yomgʻir yogʻa boshladi."),
      rw("a2it-e3-q4", "I enjoy to swim in the sea.", false, ING, ["*I enjoy swimming in the sea.*", "*I enjoy swimming in the sea.*"], "Dengizda suzishni yoqtiraman."),
      rw("a2it-e3-q5", "She decided going to bed early.", false, TO, ["*She decided to go to bed early.*", "*She decided to go to bed early.*"], "U erta yotishga qaror qildi."),
    ]),
    exercise("a2it-e4", 4, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one.", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing."], [
      m("a2it-e4-q1", "I finished read the book last night.", 2, ["reading"], ING, ["*finish* + *reading*.", "*finish* + *reading*."], "Kecha kechqurun kitobni oʻqib tugatdim."),
      m("a2it-e4-q2", "We need buying some bread.", 2, ["to buy"], TO, ["*need* + *to buy*.", "*need* + *to buy*."], "Biz non sotib olishimiz kerak."),
      m("a2it-e4-q3", "He's afraid of fly.", 3, ["flying"], PREP, ["*of* + *flying*.", "*of* + *flying*."], "U uchishdan qoʻrqadi."),
      m("a2it-e4-q4", "I hope passing the exam.", 2, ["to pass"], TO, ["*hope* + *to pass*.", "*hope* + *to pass*."], "Imtihondan oʻtishga umid qilaman."),
    ]),
    exercise("a2it-e5", 5, ["Make a sentence", "Gap tuzing"], ["Put the words in order.", "Soʻzlarni tartib bilan qoʻying."], [
      o("a2it-e5-q1", ["playing", "I", "games", "enjoy"], ["I enjoy playing games."], ING, ["*I enjoy playing games.*", "*I enjoy playing games.*"], "Men oʻyin oʻynashni yoqtiraman."),
      o("a2it-e5-q2", ["to learn", "She", "French", "wants"], ["She wants to learn French."], TO, ["*She wants to learn French.*", "*She wants to learn French.*"], "U fransuz tilini oʻrganmoqchi."),
    ]),
    exercise("a2it-e6", 6, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a2it-e6-q1", "Men surat olishni yoqtiraman.", ["I enjoy taking photos.", "I like taking photos.", "I like to take photos.", "I love taking photos.", "I love to take photos.", "I enjoy taking pictures.", "I like taking pictures."], ING, ["*I enjoy taking photos.*", "*I enjoy taking photos.*"], "I enjoy taking photos."),
      tl("a2it-e6-q2", "Telefonimni quvvatlashim kerak.", ["I need to charge my phone."], TO, ["*I need to charge my phone.*", "*I need to charge my phone.*"], "I need to charge my phone."),
      tl("a2it-e6-q3", "Kitob oʻqishni tugatdim.", ["I finished reading the book.", "I've finished reading the book.", "I have finished reading the book.", "I finished reading my book."], ING, ["*I finished reading the book.*", "*I finished reading the book.*"], "I finished reading the book."),
      tl("a2it-e6-q4", "U telefonini oʻchirishga qaror qildi.", ["She decided to turn off her phone.", "He decided to turn off his phone.", "She decided to switch off her phone.", "He decided to switch off his phone.", "She decided to turn her phone off.", "He decided to turn his phone off."], TO, ["*She decided to turn off her phone.*", "*She decided to turn off her phone.*"], "She decided to turn off her phone."),
      tl("a2it-e6-q5", "Kechqurun telefonni koʻrishni toʻxtatdim.", ["I stopped using my phone in the evening.", "I stopped looking at my phone in the evening.", "I stopped using my phone at night.", "I stopped looking at my phone at night."], ING, ["*I stopped using my phone in the evening.*", "*I stopped using my phone in the evening.*"], "I stopped using my phone in the evening."),
      tl("a2it-e6-q6", "Uy vazifamni qilishni unutdim.", ["I forgot to do my homework."], TO, ["*I forgot to do my homework.*", "*I forgot to do my homework.*"], "I forgot to do my homework."),
      tl("a2it-e6-q7", "U rasm chizishni yaxshi biladi.", ["She is good at drawing.", "He is good at drawing.", "She's good at drawing.", "He's good at drawing."], PREP, ["*She is good at drawing.*", "*She is good at drawing.*"], "She is good at drawing."),
      tl("a2it-e6-q8", "Seni tez orada koʻrishga umid qilaman.", ["I hope to see you soon."], TO, ["*I hope to see you soon.*", "*I hope to see you soon.*"], "I hope to see you soon."),
      tl("a2it-e6-q9", "Ular futbol oʻynashni yaxshi koʻradi.", ["They love playing football.", "They love to play football.", "They like playing football.", "They like to play football.", "They enjoy playing football."], BOTH, ["*They love playing football.*", "*They love playing football.*"], "They love playing football."),
    ]),
  ],
};
