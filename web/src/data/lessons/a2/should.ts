import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* A2 · Unit 9 · should / shouldn't for advice; Should I …?; I think you should / I don't think you should. */

const SH: Pair = ["should + verb (no *to*, no *-s*): it's a good idea.", "should + feʼl (*to* siz, *-s* siz): bu yaxshi fikr."];
const SHNT: Pair = ["shouldn't + verb: it's a bad idea.", "shouldn't + feʼl: bu yomon fikr."];
const Q: Pair = ["Ask for advice: *Should I …?* / *What should I do?*", "Maslahat soʻrash: *Should I …?* / *What should I do?*"];
const THINK: Pair = ["*I think you should …* / *I don't think you should …*", "*I think you should …* / *I don't think you should …*"];

export const lesson: Lesson = {
  id: "a2-should",
  n: 9,
  title: ["should and shouldn't", "should va shouldn't"],
  summary: [
    "How to give and ask for advice: *You should drink more water. You shouldn't eat so many sweets. What should I do?*",
    "Maslahat berish va soʻrashni oʻrganasiz: *You should drink more water. You shouldn't eat so many sweets. What should I do?*",
  ],
  glossary: { advice: "maslahat", healthy: "sogʻlom", habit: "odat" },
  sections: [
    sec("what",
      p("Use **should** to say something is a good idea and **shouldn't** to say it's a bad idea. It's softer than *must*: it is advice, not a rule.",
        "**should** biror narsa yaxshi fikr ekanini, **shouldn't** esa yomon fikr ekanini aytish uchun ishlatiladi. U *must* dan yumshoqroq: bu qoida emas, maslahat."),
      ex("You look tired. You **should** go to bed early.", "Charchagan koʻrinasan. Erta yotishing kerak.", ["Advice.", "Maslahat."]),
      ex("You **shouldn't** eat so much sugar.", "Buncha koʻp shakar yemasliging kerak.", ["A bad idea.", "Yomon fikr."])),
    sec("built",
      formula(["should for everyone", "Hamma uchun should"], [
        { form: "+", formula: "subject + should + verb", example: "He **should see** a doctor.", uz: "U shifokorga koʻrinishi kerak." },
        { form: "-", formula: "subject + shouldn't + verb", example: "You **shouldn't stay** up late.", uz: "Kech yotmasliging kerak." },
        { form: "?", formula: "Should + subject + verb?", example: "**Should** I **take** an umbrella?", uz: "Soyabon olsammikan?" }]),
      tip("Like *will* and *must*: no *to*, no *-s*: *she should go*.", "*will* va *must* kabi: *to* yoʻq, *-s* yoʻq: *she should go*.")),
    sec("forms",
      table(["Health advice", "Sogʻliq boʻyicha maslahatlar"], ["You should…", "You shouldn't…"], [["drink a lot of water", "drink too much cola"], ["eat fruit and vegetables", "eat too many sweets"], ["sleep eight or nine hours", "use your phone in bed"], ["do sport or walk every day", "sit in front of a screen all day"]])),
    sec("more",
      p("Soften advice with **I think** or **I don't think**: *I think you **should** rest.* *I don't think you **should** go out today.*", "Maslahatni **I think** yoki **I don't think** bilan yumshating: *I think you **should** rest.* *I don't think you **should** go out today.*"),
      p("Ask for advice: *What **should** I do? **Should** I tell my teacher?*", "Maslahat soʻrash: *What **should** I do? **Should** I tell my teacher?*")),
    sec("exceptions",
      warn("*should* is advice; *must* is a strong rule or a strong feeling: *You **should** wear a coat* (good idea). *You **must** wear a seat belt* (the law).", "*should* – maslahat; *must* – qatʼiy qoida: *You **should** wear a coat* (yaxshi fikr). *You **must** wear a seat belt* (qonun)."),
      p("*I don't think you should…* is more natural than *I think you shouldn't…*", "*I don't think you should…* *I think you shouldn't…* dan tabiiyroq.")),
    sec("use",
      table(["Problem → advice", "Muammo → maslahat"], ["Problem", "Advice"], [["I've got a headache.", "You should take some medicine and rest."], ["I've got a cold.", "You should drink hot tea with honey."], ["I can't sleep.", "You shouldn't drink coffee in the evening."], ["I'm always tired.", "You should go to bed earlier."]])),
    sec("signals",
      words(["advice", "maslahat"], ["I think you should…", "menimcha, …ing kerak"], ["What should I do?", "Nima qilsam ekan?"], ["healthy / unhealthy", "foydali / zararli"], ["too much / too many", "haddan tashqari koʻp"], ["instead", "oʻrniga"])),
    sec("uzbek",
      diff(["Uzbek: *-ing kerak*, *-sang yaxshi boʻladi*: *dam olsang yaxshi boʻladi*.", "English: *should* + verb: *You should rest.*", "Uzbek *nima qilsam ekan?* → English *What should I do?*"],
        ["Oʻzbekcha: *-ing kerak*, *-sang yaxshi boʻladi*: *dam olsang yaxshi boʻladi*.", "Inglizcha: *should* + feʼl: *You should rest.*", "Oʻzbekcha *nima qilsam ekan?* → inglizcha *What should I do?*"])),
    sec("mistakes",
      mistake("You should to drink more water.", "You should **drink** more water.", SH),
      mistake("She shoulds go to the doctor.", "She **should** go to the doctor.", SH),
      mistake("Do I should call him?", "**Should I** call him?", Q)),
    sec("summary",
      rule("should / shouldn't + verb = advice (a good / bad idea). Should I …? What should I do? I (don't) think you should…",
        "should / shouldn't + feʼl = maslahat (yaxshi / yomon fikr). Should I …? What should I do? I (don't) think you should…")),
  ],
  exercises: [
    exercise("a2sh-e1", 1, ["should or shouldn't?", "should yoki shouldn't?"], ["Write should or shouldn't.", "should yoki shouldn't ni yozing."], [
      t("a2sh-e1-q1", "You've got a cold. You ___ go to school today.", ["shouldn't", "should not"], SHNT, ["Bad idea → **shouldn't**.", "Yomon fikr → **shouldn't**."], "Shamollagansan. Bugun maktabga bormaganing maʼqul."),
      t("a2sh-e1-q2", "You ___ eat more fruit and vegetables.", ["should"], SH, ["Good idea → **should**.", "Yaxshi fikr → **should**."], "Koʻproq meva va sabzavot yeyishing kerak."),
      t("a2sh-e1-q3", "Children ___ play computer games all day.", ["shouldn't", "should not"], SHNT, ["Bad idea → **shouldn't**.", "Yomon fikr → **shouldn't**."], "Bolalar kun boʻyi kompyuter oʻyini oʻynamasligi kerak."),
      t("a2sh-e1-q4", "It's very hot. You ___ wear a hat.", ["should"], SH, ["Good idea → **should**.", "Yaxshi fikr → **should**."], "Juda issiq. Shlyapa kiyishing kerak."),
      t("a2sh-e1-q5", "You ___ drink coffee before bed.", ["shouldn't", "should not"], SHNT, ["Bad idea → **shouldn't**.", "Yomon fikr → **shouldn't**."], "Yotishdan oldin qahva ichmasliging kerak."),
      t("a2sh-e1-q6", "He's got toothache. He ___ see a dentist.", ["should"], SH, ["Good idea → **should**.", "Yaxshi fikr → **should**."], "Uning tishi ogʻriyapti. U tish shifokoriga borishi kerak."),
      t("a2sh-e1-q7", "We ___ waste water.", ["shouldn't", "should not"], SHNT, ["Bad idea → **shouldn't**.", "Yomon fikr → **shouldn't**."], "Suvni isrof qilmasligimiz kerak."),
    ]),
    exercise("a2sh-e2", 2, ["Give advice", "Maslahat bering"], ["Pick the best advice.", "Eng yaxshi maslahatni tanlang."], [
      c("a2sh-e2-q1", "I'm always tired in the morning.", ["You should go to bed earlier.", "You should drink more coffee at night.", "You shouldn't sleep."], SH, ["**You should go to bed earlier.**", "**You should go to bed earlier.**"], "Ertalab doim charchagan boʻlaman."),
      c("a2sh-e2-q2", "I've got a headache.", ["You should rest.", "You should play loud music.", "You shouldn't drink water."], SH, ["**You should rest.**", "**You should rest.**"], "Boshim ogʻriyapti."),
      c("a2sh-e2-q3", "My English is not very good.", ["You should practise every day.", "You shouldn't speak English.", "You should stop learning."], SH, ["**You should practise every day.**", "**You should practise every day.**"], "Ingliz tilim unchalik yaxshi emas."),
      c("a2sh-e2-q4", "I eat a lot of sweets.", ["You shouldn't eat so many sweets.", "You should eat more cake.", "You should buy more sweets."], SHNT, ["**You shouldn't eat so many sweets.**", "**You shouldn't eat so many sweets.**"], "Men koʻp shirinlik yeyman."),
      c("a2sh-e2-q5", "I want to be healthy.", ["You should do sport.", "You should sit all day.", "You shouldn't walk."], SH, ["**You should do sport.**", "**You should do sport.**"], "Sogʻlom boʻlishni xohlayman."),
    ]),
    exercise("a2sh-e3", 3, ["Questions", "Savollar"], ["Pick the right answer.", "Toʻgʻri javobni tanlang."], [
      c("a2sh-e3-q1", "___ I take an umbrella?", ["Should", "Do", "Am"], Q, ["**Should** I…?", "**Should** I…?"], "Soyabon olsammikan?"),
      c("a2sh-e3-q2", "What ___ I do? I've lost my phone.", ["should", "do", "am"], Q, ["*What **should** I do?*", "*What **should** I do?*"], "Nima qilsam ekan? Telefonimni yoʻqotib qoʻydim."),
      c("a2sh-e3-q3", "Should we wait for him? – Yes, we ___ .", ["should", "do", "are"], Q, ["*Yes, we **should**.*", "*Yes, we **should**.*"], "Uni kutishimiz kerakmi? – Ha."),
      c("a2sh-e3-q4", "Should I tell the teacher? – No, I don't think you ___ .", ["should", "shouldn't", "do"], THINK, ["*I don't think you **should**.*", "*I don't think you **should**.*"], "Oʻqituvchiga aytaymi? – Yoʻq, menimcha aytmaganing maʼqul."),
      c("a2sh-e3-q5", "Where ___ we go for dinner?", ["should", "do we should", "we should"], Q, ["*Where **should** we go…?*", "*Where **should** we go…?*"], "Kechki ovqatga qayerga borsak ekan?"),
    ]),
    exercise("a2sh-e4", 4, ["should or must?", "should yoki must?"], ["Pick the best word.", "Eng mos soʻzni tanlang."], [
      c("a2sh-e4-q1", "You ___ stop at a red light. It's the law.", ["must", "should", "shouldn't"], ["A law → *must*.", "Qonun → *must*."], ["A law → **must**.", "Qonun → **must**."], "Qizil chiroqda toʻxtashing shart. Bu qonun."),
      c("a2sh-e4-q2", "You ___ try the plov here. It's really good!", ["should", "must not", "have to"], SH, ["Friendly advice → **should**.", "Doʻstona maslahat → **should**."], "Bu yerdagi palovni tatib koʻr. Juda mazali!"),
      c("a2sh-e4-q3", "Passengers ___ show their tickets.", ["must", "should not", "shouldn't"], ["A rule → *must*.", "Qoida → *must*."], ["A rule → **must**.", "Qoida → **must**."], "Yoʻlovchilar chiptalarini koʻrsatishi shart."),
    ]),
    exercise("a2sh-e5", 5, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      rw("a2sh-e5-q1", "You should to sleep more.", false, SH, ["No *to*: *should sleep*.", "*to* yoʻq: *should sleep*."], "Koʻproq uxlashing kerak."),
      m("a2sh-e5-q2", "He shoulds eat breakfast.", 1, ["should"], SH, ["No *-s*: *should*.", "*-s* yoʻq: *should*."], "U nonushta qilishi kerak."),
      m("a2sh-e5-q3", "You shouldn't eats so much.", 2, ["eat"], SHNT, ["*shouldn't* + *eat*.", "*shouldn't* + *eat*."], "Buncha koʻp yemasliging kerak."),
      rw("a2sh-e5-q4", "I don't think you should go out in this rain.", true, THINK, ["Right!", "Toʻgʻri!"], "Menimcha, bu yomgʻirda tashqariga chiqmaganing maʼqul."),
      rw("a2sh-e5-q5", "Do I should take the bus?", false, Q, ["*Should I take the bus?*", "*Should I take the bus?*"], "Avtobusga chiqsammikan?"),
      rw("a2sh-e5-q6", "You should drink a lot of water when it's hot.", true, SH, ["Right!", "Toʻgʻri!"], "Issiqda koʻp suv ichishing kerak."),
    ]),
    exercise("a2sh-e6", 6, ["Make a sentence", "Gap tuzing"], ["Put the words in order.", "Soʻzlarni tartib bilan qoʻying."], [
      o("a2sh-e6-q1", ["should", "You", "a doctor", "see"], ["You should see a doctor."], SH, ["*You should see a doctor.*", "*You should see a doctor.*"], "Shifokorga koʻrinishing kerak."),
      o("a2sh-e6-q2", ["What", "I", "do", "should", "?"], ["What should I do?"], Q, ["*What should I do?*", "*What should I do?*"], "Nima qilsam ekan?"),
      o("a2sh-e6-q3", ["shouldn't", "We", "so much", "sugar", "eat"], ["We shouldn't eat so much sugar."], SHNT, ["*We shouldn't eat so much sugar.*", "*We shouldn't eat so much sugar.*"], "Buncha koʻp shakar yemasligimiz kerak."),
    ]),
    exercise("a2sh-e7", 7, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a2sh-e7-q1", "Koʻproq suv ichishing kerak.", ["You should drink more water."], SH, ["*You should drink more water.*", "*You should drink more water.*"], "You should drink more water."),
      tl("a2sh-e7-q2", "Kech yotmasliging kerak.", ["You shouldn't go to bed late.", "You should not go to bed late.", "You shouldn't stay up late.", "You should not stay up late."], SHNT, ["*You shouldn't go to bed late.*", "*You shouldn't go to bed late.*"], "You shouldn't go to bed late."),
      tl("a2sh-e7-q3", "Nima qilsam ekan?", ["What should I do?"], Q, ["*What should I do?*", "*What should I do?*"], "What should I do?"),
      tl("a2sh-e7-q4", "Menimcha, dam olishing kerak.", ["I think you should rest.", "I think you should have a rest.", "I think you should relax."], THINK, ["*I think you should rest.*", "*I think you should rest.*"], "I think you should rest."),
      tl("a2sh-e7-q5", "Oʻqituvchiga aytaymi?", ["Should I tell the teacher?", "Should I tell my teacher?"], Q, ["*Should I tell the teacher?*", "*Should I tell the teacher?*"], "Should I tell the teacher?"),
      tl("a2sh-e7-q6", "U shifokorga borishi kerak.", ["She should go to the doctor.", "He should go to the doctor.", "She should see a doctor.", "He should see a doctor.", "She should go to a doctor.", "He should go to a doctor."], SH, ["*She should see a doctor.*", "*She should see a doctor.*"], "She should see a doctor."),
    ]),
  ],
};
