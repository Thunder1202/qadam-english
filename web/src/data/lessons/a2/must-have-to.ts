import type { Lesson, Pair } from "@/lib/types";
import { p, ex, tip, warn, rule, words, table, formula, mistake, diff, sec, t, c, rw, m, o, f, tl, exercise } from "../a1/build";

/* A2 · Unit 8 · must / mustn't, have to / don't have to, can / can't for rules. Builds on A1 unit 9 (can). */

const MUST: Pair = ["must + verb (no *to*, no *-s*): it's very important / a rule.", "must + feʼl (*to* siz, *-s* siz): juda muhim / qoida."];
const MUSTNT: Pair = ["mustn't = it is not allowed. Don't do it!", "mustn't = mumkin emas. Qilma!"];
const HAVE: Pair = ["have to / has to + verb: it's necessary (a rule or a fact).", "have to / has to + feʼl: zarur (qoida yoki fakt)."];
const DONT: Pair = ["don't have to = it isn't necessary, but you can.", "don't have to = shart emas, lekin mumkin."];
const HAS: Pair = ["he / she / it → *has to*, *doesn't have to*.", "he / she / it → *has to*, *doesn't have to*."];

export const lesson: Lesson = {
  id: "a2-must-have-to",
  n: 8,
  title: ["must and have to", "must va have to"],
  summary: [
    "How to talk about rules at home and at school: *You must be on time. We have to wear a uniform. You mustn't use your phone. You don't have to come.*",
    "Uy va maktab qoidalari haqida gapirishni oʻrganasiz: *You must be on time. We have to wear a uniform. You mustn't use your phone. You don't have to come.*",
  ],
  glossary: { rule: "qoida", necessary: "zarur", "not allowed": "ruxsat etilmagan" },
  sections: [
    sec("what",
      p("**must** and **have to** both mean something is necessary. **mustn't** means *it's not allowed*. **don't have to** means *it isn't necessary*. These two negatives are very different!",
        "**must** va **have to** ikkalasi ham biror narsa zarurligini bildiradi. **mustn't** – *mumkin emas*. **don't have to** – *shart emas*. Bu ikki inkor juda farq qiladi!"),
      ex("You **mustn't** run in the corridor.", "Yoʻlakda yugurish mumkin emas.", ["Not allowed.", "Ruxsat yoʻq."]),
      ex("You **don't have to** wear a uniform on Saturday.", "Shanba kuni forma kiyish shart emas.", ["Not necessary – you can if you want.", "Shart emas – xohlasang kiyishing mumkin."])),
    sec("built",
      formula(["must and have to", "must va have to"], [
        { form: "+", formula: "must + verb (everyone)", example: "You **must** listen to the teacher.", uz: "Oʻqituvchini tinglashing kerak." },
        { form: "+", formula: "have to / has to + verb", example: "She **has to** get up at six.", uz: "U soat oltida turishi kerak." },
        { form: "-", formula: "mustn't / don't (doesn't) have to + verb", example: "You **mustn't** shout. He **doesn't have to** pay.", uz: "Baqirish mumkin emas. U pul toʻlashi shart emas." },
        { form: "?", formula: "Do / Does … have to …?", example: "**Do** we **have to** finish today?", uz: "Bugun tugatishimiz shartmi?" }])),
    sec("forms",
      table(["Which one?", "Qaysi biri?"], ["Words", "Meaning", "Example"], [["must / have to", "necessary", "You **must / have to** bring a pen."], ["mustn't", "not allowed", "You **mustn't** cheat in the test."], ["don't have to", "not necessary", "You **don't have to** buy a new book."], ["can", "allowed", "You **can** use a dictionary."], ["can't", "not allowed", "You **can't** eat in class."]])),
    sec("more",
      p("**must** often shows the speaker's own feeling: *I **must** call Grandma – I haven't called for a week.* **have to** often shows a rule from someone else: *We **have to** wear a uniform* (the school's rule).",
        "**must** koʻpincha gapiruvchining oʻz fikrini bildiradi: *I **must** call Grandma.* **have to** koʻpincha boshqalar qoʻygan qoidani bildiradi: *We **have to** wear a uniform* (maktab qoidasi)."),
      tip("For the past, use *had to*: *Yesterday I **had to** stay at school until five.*", "Oʻtgan zamon uchun *had to*: *Yesterday I **had to** stay at school until five.*")),
    sec("exceptions",
      warn("*must* has no past and no *-s*: *he must*, not *he musts*; yesterday → *had to*.", "*must* oʻtgan zamon va *-s* olmaydi: *he must*, *he musts* emas; kecha → *had to*."),
      p("Questions with *have to* need *do / does*: *Does he **have to** work?*, not *Has he to work?*", "*have to* bilan savolga *do / does* kerak: *Does he **have to** work?*, *Has he to work?* emas.")),
    sec("use",
      table(["House rules", "Uy qoidalari"], ["You have to…", "You mustn't…"], [["clean your room", "leave dirty dishes"], ["wash the dishes after dinner", "play loud music at night"], ["be home by nine", "use the phone at dinner"], ["help with the shopping", "be rude to guests"]])),
    sec("signals",
      words(["rule", "qoida"], ["allowed", "ruxsat etilgan"], ["necessary", "zarur"], ["uniform", "maktab formasi"], ["on time", "oʻz vaqtida"], ["had to", "…ga toʻgʻri keldi"])),
    sec("uzbek",
      diff(["Uzbek: *-ish kerak*: *borishim kerak*.", "English: *must / have to* + verb: *I must go / I have to go*.", "Uzbek *kerak emas* = *don't have to*; *mumkin emas* = *mustn't*. Don't mix them!"],
        ["Oʻzbekcha: *-ish kerak*: *borishim kerak*.", "Inglizcha: *must / have to* + feʼl: *I must go / I have to go*.", "Oʻzbekcha *shart emas* = *don't have to*; *mumkin emas* = *mustn't*. Adashtirmang!"])),
    sec("mistakes",
      mistake("You must to wear a uniform.", "You must **wear** a uniform.", MUST),
      mistake("He have to get up early.", "He **has** to get up early.", HAS),
      mistake("You mustn't come tomorrow – it's a holiday.", "You **don't have to** come tomorrow – it's a holiday.", DONT)),
    sec("summary",
      rule("must / have to = necessary. mustn't = not allowed. don't have to = not necessary. he has to / doesn't have to. Past: had to.",
        "must / have to = zarur. mustn't = mumkin emas. don't have to = shart emas. he has to / doesn't have to. Oʻtgan: had to.")),
  ],
  exercises: [
    exercise("a2mh-e1", 1, ["have to or has to?", "have to yoki has to?"], ["Write have to, has to, don't have to or doesn't have to.", "have to, has to, don't have to yoki doesn't have to ni yozing."], [
      t("a2mh-e1-q1", "My brother ___ get up at six for work.", ["has to"], HAS, ["*My brother* (he) → **has to**.", "*My brother* (he) → **has to**."], "Akam ish uchun soat oltida turishi kerak."),
      t("a2mh-e1-q2", "We ___ wear a uniform at our school.", ["have to"], HAVE, ["*We* → **have to**.", "*We* → **have to**."], "Maktabimizda forma kiyishimiz kerak."),
      t("a2mh-e1-q3", "It's Sunday, so I ___ go to school. (not necessary)", ["don't have to", "do not have to"], DONT, ["Not necessary → **don't have to**.", "Shart emas → **don't have to**."], "Bugun yakshanba, shuning uchun maktabga borishim shart emas."),
      t("a2mh-e1-q4", "She ___ cook today – her mum is cooking. (not necessary)", ["doesn't have to", "does not have to"], HAS, ["*She* → **doesn't have to**.", "*She* → **doesn't have to**."], "Bugun u ovqat pishirishi shart emas – onasi pishiryapti."),
      t("a2mh-e1-q5", "Yesterday I ___ stay at school until five. (past)", ["had to"], ["Past → *had to*.", "Oʻtgan zamon → *had to*."], ["**had to**.", "**had to**."], "Kecha maktabda soat beshgacha qolishimga toʻgʻri keldi."),
      t("a2mh-e1-q6", "Doctors ___ work at night sometimes.", ["have to"], HAVE, ["*Doctors* (they) → **have to**.", "*Doctors* (they) → **have to**."], "Shifokorlar baʼzan kechasi ishlashlari kerak."),
    ]),
    exercise("a2mh-e2", 2, ["mustn't or don't have to?", "mustn't yoki don't have to?"], ["Pick the right answer.", "Toʻgʻri javobni tanlang."], [
      c("a2mh-e2-q1", "You ___ talk during the test.", ["mustn't", "don't have to", "must"], MUSTNT, ["Not allowed → **mustn't**.", "Mumkin emas → **mustn't**."], "Test paytida gaplashish mumkin emas."),
      c("a2mh-e2-q2", "You ___ bring food. We have a lot.", ["don't have to", "mustn't", "must"], DONT, ["Not necessary → **don't have to**.", "Shart emas → **don't have to**."], "Ovqat olib kelishing shart emas. Bizda koʻp."),
      c("a2mh-e2-q3", "You ___ touch that dog. It bites!", ["mustn't", "don't have to", "have to"], MUSTNT, ["Dangerous, not allowed → **mustn't**.", "Xavfli, mumkin emas → **mustn't**."], "U itga tegma. U tishlaydi!"),
      c("a2mh-e2-q4", "The museum is free. You ___ pay.", ["don't have to", "mustn't", "has to"], DONT, ["Not necessary → **don't have to**.", "Shart emas → **don't have to**."], "Muzey bepul. Pul toʻlashing shart emas."),
      c("a2mh-e2-q5", "Players ___ touch the ball with their hands in football.", ["mustn't", "don't have to", "must"], MUSTNT, ["A rule: not allowed → **mustn't**.", "Qoida: mumkin emas → **mustn't**."], "Futbolda oʻyinchilar toʻpga qoʻl tekkizmasligi kerak."),
      c("a2mh-e2-q6", "I ___ wear glasses. My eyes are fine.", ["don't have to", "mustn't", "must"], DONT, ["Not necessary → **don't have to**.", "Shart emas → **don't have to**."], "Koʻzoynak taqishim shart emas. Koʻzlarim yaxshi."),
    ]),
    exercise("a2mh-e3", 3, ["School rules", "Maktab qoidalari"], ["Pick the right word.", "Toʻgʻri soʻzni tanlang."], [
      c("a2mh-e3-q1", "You ___ be on time for lessons.", ["must", "mustn't", "don't have to"], MUST, ["Necessary → **must**.", "Zarur → **must**."], "Darslarga oʻz vaqtida kelishing kerak."),
      c("a2mh-e3-q2", "You ___ use your phone in class.", ["can't", "can", "have to"], MUSTNT, ["Not allowed → **can't**.", "Mumkin emas → **can't**."], "Darsda telefondan foydalanib boʻlmaydi."),
      c("a2mh-e3-q3", "You ___ use a dictionary in the English lesson. It's OK.", ["can", "mustn't", "can't"], ["Allowed → *can*.", "Ruxsat → *can*."], ["**can**.", "**can**."], "Ingliz tili darsida lugʻatdan foydalanish mumkin."),
      c("a2mh-e3-q4", "___ we have to do this homework for tomorrow?", ["Do", "Must", "Have"], HAVE, ["*Do* we have to…?", "*Do* we have to…?"], "Bu uy vazifasini ertaga qilishimiz kerakmi?"),
      c("a2mh-e3-q5", "Does Aziz have to wear a tie? – No, he ___ .", ["doesn't", "mustn't", "don't"], HAS, ["*No, he **doesn't**.*", "*No, he **doesn't**.*"], "Aziz galstuk taqishi kerakmi? – Yoʻq."),
      c("a2mh-e3-q6", "My dad ___ work on Sundays. He's free.", ["doesn't have to", "mustn't", "don't have to"], HAS, ["Not necessary, *he* → **doesn't have to**.", "Shart emas, *he* → **doesn't have to**."], "Dadam yakshanba kunlari ishlashi shart emas. U boʻsh."),
    ]),
    exercise("a2mh-e4", 4, ["Find the mistake", "Xatoni toping"], ["Tap the wrong word and write the right one. In some questions, just choose: right or wrong?", "Notoʻgʻri soʻzni bosing va toʻgʻrisini yozing. Baʼzi savollarda faqat tanlang: toʻgʻrimi yoki notoʻgʻri?"], [
      m("a2mh-e4-q1", "She have to clean her room every day.", 1, ["has"], HAS, ["*She* → *has*.", "*She* → *has*."], "U har kuni xonasini yigʻishtirishi kerak."),
      m("a2mh-e4-q2", "You must wearing a helmet on a bike.", 2, ["wear"], MUST, ["*must* + *wear*.", "*must* + *wear*."], "Velosipedda dubulgʻa kiyishing kerak."),
      m("a2mh-e4-q3", "Yesterday we must walk home because there was no bus.", 2, ["had to"], ["Past → *had to*.", "Oʻtgan zamon → *had to*."], ["*must* has no past: *had to*.", "*must* oʻtgan zamonga ega emas: *had to*."], "Kecha avtobus yoʻq edi, shuning uchun uyga piyoda borishimizga toʻgʻri keldi."),
      rw("a2mh-e4-q4", "Do I have to bring my passport?", true, HAVE, ["*Do I have to…?* Right!", "*Do I have to…?* Toʻgʻri!"], "Pasportimni olib kelishim kerakmi?"),
      rw("a2mh-e4-q5", "He musts finish his homework.", false, MUST, ["*He must finish his homework.*", "*He must finish his homework.*"], "U uy vazifasini tugatishi kerak."),
      m("a2mh-e4-q6", "Do you has to go now?", 2, ["have"], HAVE, ["*Do you **have** to…?*", "*Do you **have** to…?*"], "Hozir ketishing kerakmi?"),
      rw("a2mh-e4-q7", "You don't have to shout. I can hear you.", true, DONT, ["Not necessary → *don't have to*. Right!", "Shart emas → *don't have to*. Toʻgʻri!"], "Baqirishing shart emas. Seni eshitayapman."),
    ]),
    exercise("a2mh-e5", 5, ["Make a sentence", "Gap tuzing"], ["Put the words in order.", "Soʻzlarni tartib bilan qoʻying."], [
      o("a2mh-e5-q1", ["have to", "We", "a uniform", "wear"], ["We have to wear a uniform."], HAVE, ["*We have to wear a uniform.*", "*We have to wear a uniform.*"], "Forma kiyishimiz kerak."),
      o("a2mh-e5-q2", ["mustn't", "You", "in the library", "shout"], ["You mustn't shout in the library."], MUSTNT, ["*You mustn't shout in the library.*", "*You mustn't shout in the library.*"], "Kutubxonada baqirish mumkin emas."),
      o("a2mh-e5-q3", ["she", "Does", "work", "have to", "on Saturday", "?"], ["Does she have to work on Saturday?"], HAS, ["*Does she have to work on Saturday?*", "*Does she have to work on Saturday?*"], "U shanba kuni ishlashi kerakmi?"),
      o("a2mh-e5-q4", ["had to", "We", "the bus", "wait for"], ["We had to wait for the bus."], ["Past → *had to*.", "Oʻtgan zamon → *had to*."], ["*We had to wait for the bus.*", "*We had to wait for the bus.*"], "Avtobusni kutishimizga toʻgʻri keldi."),
    ]),
    exercise("a2mh-e6", 6, ["Say it in English", "Inglizcha ayting"], ["Write the sentence in English.", "Gapni inglizcha yozing."], [
      tl("a2mh-e6-q1", "Darsda telefondan foydalanish mumkin emas.", ["You mustn't use your phone in class.", "You can't use your phone in class.", "You must not use your phone in class.", "You cannot use your phone in class.", "You mustn't use your phone in the lesson.", "You can't use your phone in the lesson."], MUSTNT, ["*You mustn't use your phone in class.*", "*You mustn't use your phone in class.*"], "You mustn't use your phone in class."),
      tl("a2mh-e6-q2", "Ertaga kelishing shart emas.", ["You don't have to come tomorrow.", "You do not have to come tomorrow."], DONT, ["*You don't have to come tomorrow.*", "*You don't have to come tomorrow.*"], "You don't have to come tomorrow."),
      tl("a2mh-e6-q3", "Men soat oltida turishim kerak.", ["I have to get up at six.", "I must get up at six.", "I have to get up at six o'clock.", "I must get up at six o'clock.", "I have to wake up at six.", "I must wake up at six."], HAVE, ["*I have to get up at six.*", "*I have to get up at six.*"], "I have to get up at six."),
      tl("a2mh-e6-q4", "U har kuni idish yuvishi kerak.", ["She has to wash the dishes every day.", "He has to wash the dishes every day.", "She has to do the dishes every day.", "He has to do the dishes every day."], HAS, ["*She has to wash the dishes every day.*", "*She has to wash the dishes every day.*"], "She has to wash the dishes every day."),
      tl("a2mh-e6-q5", "Kecha uyda qolishimga toʻgʻri keldi.", ["I had to stay at home yesterday.", "Yesterday I had to stay at home.", "I had to stay home yesterday.", "Yesterday I had to stay home."], ["Past → *had to*.", "Oʻtgan zamon → *had to*."], ["*I had to stay at home yesterday.*", "*I had to stay at home yesterday.*"], "I had to stay at home yesterday."),
      tl("a2mh-e6-q6", "Forma kiyishimiz kerakmi?", ["Do we have to wear a uniform?", "Must we wear a uniform?", "Do we have to wear uniforms?"], HAVE, ["*Do we have to wear a uniform?*", "*Do we have to wear a uniform?*"], "Do we have to wear a uniform?"),
    ]),
  ],
};
